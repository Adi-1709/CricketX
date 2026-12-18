import fs from 'node:fs';
import os from 'node:os';
import path from 'node:path';
import {
  collection,
  deleteDoc,
  doc,
  getDoc,
  getDocs,
  increment,
  setDoc,
  updateDoc,
} from 'firebase/firestore';
import { getDownloadURL, ref, uploadBytes } from 'firebase/storage';
import { getFirebaseClients, isFirebaseConfigured } from './firebase';
import { DEFAULT_SEED } from './seed';
import type {
  Category,
  CommentItem,
  ContactMessage,
  DatabaseSchema,
  MediaItem,
  Post,
  SiteSettings,
  StaticPage,
  TickerItem,
} from './types';

function findRepoRoot(): string {
  let dir = process.cwd();
  for (let i = 0; i < 5; i++) {
    if (
      fs.existsSync(path.join(dir, 'package.json')) &&
      fs.existsSync(path.join(dir, 'packages'))
    ) {
      return dir;
    }
    const parent = path.dirname(dir);
    if (parent === dir) break;
    dir = parent;
  }
  return process.cwd();
}

let memoryDb: DatabaseSchema | null = null;

export function getLocalDataDir(): string {
  const preferred = path.join(findRepoRoot(), '.cricketx-data');
  try {
    if (!fs.existsSync(preferred)) fs.mkdirSync(preferred, { recursive: true });
    return preferred;
  } catch {
    const tmp = path.join(os.tmpdir(), 'cricketx-data');
    try {
      if (!fs.existsSync(tmp)) fs.mkdirSync(tmp, { recursive: true });
    } catch {
      // ignore if even tmp is restricted
    }
    return tmp;
  }
}

export function getLocalUploadsDir(): string {
  const dir = path.join(getLocalDataDir(), 'uploads');
  try {
    if (!fs.existsSync(dir)) fs.mkdirSync(dir, { recursive: true });
  } catch {
    // ignore on read-only FS
  }
  return dir;
}

function getLocalDbPath(): string {
  return path.join(getLocalDataDir(), 'db.json');
}

function readLocalDb(): DatabaseSchema {
  if (memoryDb) return memoryDb;
  const dbPath = getLocalDbPath();
  try {
    if (!fs.existsSync(dbPath)) {
      const seed = structuredClone(DEFAULT_SEED);
      memoryDb = seed;
      try {
        fs.writeFileSync(dbPath, JSON.stringify(seed, null, 2), 'utf-8');
      } catch {
        // read-only filesystem fallback uses memoryDb
      }
      return seed;
    }
    const raw = fs.readFileSync(dbPath, 'utf-8');
    memoryDb = JSON.parse(raw) as DatabaseSchema;
    return memoryDb;
  } catch {
    memoryDb = structuredClone(DEFAULT_SEED);
    return memoryDb;
  }
}

function writeLocalDb(data: DatabaseSchema): void {
  memoryDb = data;
  try {
    const dbPath = getLocalDbPath();
    fs.writeFileSync(dbPath, JSON.stringify(data, null, 2), 'utf-8');
  } catch {
    // read-only filesystem fallback keeps data in memoryDb
  }
}

async function ensureFirestoreSeeded(): Promise<void> {
  const clients = getFirebaseClients();
  if (!clients) return;
  const { db } = clients;
  const settingsSnap = await getDoc(doc(db, 'config', 'settings'));
  if (settingsSnap.exists()) return;

  await setDoc(doc(db, 'config', 'settings'), DEFAULT_SEED.settings);
  for (const cat of DEFAULT_SEED.categories) {
    await setDoc(doc(db, 'categories', cat.id), cat);
  }
  for (const post of DEFAULT_SEED.posts) {
    await setDoc(doc(db, 'posts', post.id), post);
  }
  for (const item of DEFAULT_SEED.ticker) {
    await setDoc(doc(db, 'ticker', item.id), item);
  }
  for (const med of DEFAULT_SEED.media) {
    await setDoc(doc(db, 'media', med.id), med);
  }
  for (const cmt of DEFAULT_SEED.comments) {
    await setDoc(doc(db, 'comments', cmt.id), cmt);
  }
  for (const msg of DEFAULT_SEED.messages) {
    await setDoc(doc(db, 'messages', msg.id), msg);
  }
  for (const page of DEFAULT_SEED.pages) {
    await setDoc(doc(db, 'pages', page.slug), page);
  }
}

export async function getStorageMode(): Promise<'firebase' | 'local'> {
  return isFirebaseConfigured() ? 'firebase' : 'local';
}

export async function getSettings(): Promise<SiteSettings> {
  const clients = getFirebaseClients();
  if (!clients) return readLocalDb().settings;
  await ensureFirestoreSeeded();
  const snap = await getDoc(doc(clients.db, 'config', 'settings'));
  return snap.exists() ? (snap.data() as SiteSettings) : DEFAULT_SEED.settings;
}

export async function saveSettings(settings: SiteSettings): Promise<SiteSettings> {
  const clients = getFirebaseClients();
  if (!clients) {
    const db = readLocalDb();
    db.settings = settings;
    writeLocalDb(db);
    return settings;
  }
  await setDoc(doc(clients.db, 'config', 'settings'), settings);
  return settings;
}

export async function getCategories(): Promise<Category[]> {
  const clients = getFirebaseClients();
  if (!clients) {
    return [...readLocalDb().categories].sort((a, b) => a.order - b.order);
  }
  await ensureFirestoreSeeded();
  const snap = await getDocs(collection(clients.db, 'categories'));
  return snap.docs.map((d) => d.data() as Category).sort((a, b) => a.order - b.order);
}

export async function saveCategory(category: Category): Promise<Category> {
  const clients = getFirebaseClients();
  if (!clients) {
    const db = readLocalDb();
    const idx = db.categories.findIndex((c) => c.id === category.id);
    if (idx >= 0) db.categories[idx] = category;
    else db.categories.push(category);
    writeLocalDb(db);
    return category;
  }
  await setDoc(doc(clients.db, 'categories', category.id), category);
  return category;
}

export async function deleteCategory(id: string): Promise<void> {
  const clients = getFirebaseClients();
  if (!clients) {
    const db = readLocalDb();
    db.categories = db.categories.filter((c) => c.id !== id);
    writeLocalDb(db);
    return;
  }
  await deleteDoc(doc(clients.db, 'categories', id));
}

export async function getPosts(opts?: { includeDrafts?: boolean }): Promise<Post[]> {
  const includeDrafts = opts?.includeDrafts ?? false;
  let posts: Post[];
  const clients = getFirebaseClients();
  if (!clients) {
    posts = readLocalDb().posts;
  } else {
    await ensureFirestoreSeeded();
    const snap = await getDocs(collection(clients.db, 'posts'));
    posts = snap.docs.map((d) => d.data() as Post);
  }
  return posts
    .filter((p) => (includeDrafts ? true : p.status === 'published'))
    .sort((a, b) => new Date(b.publishedAt).getTime() - new Date(a.publishedAt).getTime());
}

export async function getPostBySlug(slug: string): Promise<Post | null> {
  const posts = await getPosts({ includeDrafts: true });
  return posts.find((p) => p.slug === slug) ?? null;
}

export async function getPostById(id: string): Promise<Post | null> {
  const posts = await getPosts({ includeDrafts: true });
  return posts.find((p) => p.id === id) ?? null;
}

export async function savePost(post: Post): Promise<Post> {
  const clients = getFirebaseClients();
  if (!clients) {
    const db = readLocalDb();
    const idx = db.posts.findIndex((p) => p.id === post.id);
    if (idx >= 0) db.posts[idx] = post;
    else db.posts.unshift(post);
    writeLocalDb(db);
    return post;
  }
  await setDoc(doc(clients.db, 'posts', post.id), post);
  return post;
}

export async function deletePost(id: string): Promise<void> {
  const clients = getFirebaseClients();
  if (!clients) {
    const db = readLocalDb();
    db.posts = db.posts.filter((p) => p.id !== id);
    writeLocalDb(db);
    return;
  }
  await deleteDoc(doc(clients.db, 'posts', id));
}

export async function incrementPostLikes(id: string): Promise<number> {
  const clients = getFirebaseClients();
  if (!clients) {
    const db = readLocalDb();
    const post = db.posts.find((p) => p.id === id);
    if (!post) return 0;
    post.likes += 1;
    writeLocalDb(db);
    return post.likes;
  }
  const refDoc = doc(clients.db, 'posts', id);
  await updateDoc(refDoc, { likes: increment(1) });
  const snap = await getDoc(refDoc);
  return snap.exists() ? ((snap.data() as Post).likes ?? 0) : 0;
}

export async function incrementPostViews(id: string): Promise<void> {
  const clients = getFirebaseClients();
  if (!clients) {
    const db = readLocalDb();
    const post = db.posts.find((p) => p.id === id);
    if (post) {
      post.views += 1;
      writeLocalDb(db);
    }
    return;
  }
  await updateDoc(doc(clients.db, 'posts', id), { views: increment(1) });
}

export async function getTickerItems(): Promise<TickerItem[]> {
  const clients = getFirebaseClients();
  if (!clients) {
    return [...readLocalDb().ticker].sort((a, b) => a.order - b.order);
  }
  await ensureFirestoreSeeded();
  const snap = await getDocs(collection(clients.db, 'ticker'));
  return snap.docs.map((d) => d.data() as TickerItem).sort((a, b) => a.order - b.order);
}

export async function saveTickerItem(item: TickerItem): Promise<TickerItem> {
  const clients = getFirebaseClients();
  if (!clients) {
    const db = readLocalDb();
    const idx = db.ticker.findIndex((t) => t.id === item.id);
    if (idx >= 0) db.ticker[idx] = item;
    else db.ticker.push(item);
    writeLocalDb(db);
    return item;
  }
  await setDoc(doc(clients.db, 'ticker', item.id), item);
  return item;
}

export async function deleteTickerItem(id: string): Promise<void> {
  const clients = getFirebaseClients();
  if (!clients) {
    const db = readLocalDb();
    db.ticker = db.ticker.filter((t) => t.id !== id);
    writeLocalDb(db);
    return;
  }
  await deleteDoc(doc(clients.db, 'ticker', id));
}

export async function getMediaItems(): Promise<MediaItem[]> {
  const clients = getFirebaseClients();
  if (!clients) {
    return [...readLocalDb().media].sort(
      (a, b) => new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime()
    );
  }
  await ensureFirestoreSeeded();
  const snap = await getDocs(collection(clients.db, 'media'));
  return snap.docs
    .map((d) => d.data() as MediaItem)
    .sort((a, b) => new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime());
}

export async function uploadMediaFile(params: {
  fileName: string;
  mimeType: string;
  buffer: Uint8Array;
  publicBaseUrl?: string;
}): Promise<MediaItem> {
  const cleanName = params.fileName.replace(/[^a-zA-Z0-9._-]/g, '-');
  const uniqueName = `${Date.now()}-${cleanName}`;
  const id = `med-${Date.now()}`;
  const clients = getFirebaseClients();

  if (clients && process.env.NEXT_PUBLIC_FIREBASE_STORAGE_BUCKET) {
    const storageRef = ref(clients.storage, `cricketx-media/${uniqueName}`);
    await uploadBytes(storageRef, params.buffer, { contentType: params.mimeType });
    const url = await getDownloadURL(storageRef);
    const item: MediaItem = {
      id,
      name: params.fileName,
      url,
      mimeType: params.mimeType,
      size: params.buffer.byteLength,
      createdAt: new Date().toISOString(),
    };
    await setDoc(doc(clients.db, 'media', id), item);
    return item;
  }

  const uploadsDir = getLocalUploadsDir();
  fs.writeFileSync(path.join(uploadsDir, uniqueName), params.buffer);
  const url = `/api/media/${encodeURIComponent(uniqueName)}`;
  const item: MediaItem = {
    id,
    name: params.fileName,
    url,
    mimeType: params.mimeType,
    size: params.buffer.byteLength,
    createdAt: new Date().toISOString(),
  };

  if (!clients) {
    const db = readLocalDb();
    db.media.unshift(item);
    writeLocalDb(db);
  } else {
    await setDoc(doc(clients.db, 'media', id), item);
  }
  return item;
}

export async function deleteMediaItem(id: string): Promise<void> {
  const clients = getFirebaseClients();
  if (!clients) {
    const db = readLocalDb();
    db.media = db.media.filter((m) => m.id !== id);
    writeLocalDb(db);
    return;
  }
  await deleteDoc(doc(clients.db, 'media', id));
}

export async function getComments(postId?: string): Promise<CommentItem[]> {
  const clients = getFirebaseClients();
  let items: CommentItem[];
  if (!clients) {
    items = readLocalDb().comments;
  } else {
    await ensureFirestoreSeeded();
    const snap = await getDocs(collection(clients.db, 'comments'));
    items = snap.docs.map((d) => d.data() as CommentItem);
  }
  return items
    .filter((c) => (postId ? c.postId === postId && c.approved : true))
    .sort((a, b) => new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime());
}

export async function addComment(comment: CommentItem): Promise<CommentItem> {
  const clients = getFirebaseClients();
  if (!clients) {
    const db = readLocalDb();
    db.comments.unshift(comment);
    const post = db.posts.find((p) => p.id === comment.postId);
    if (post) post.commentsCount += 1;
    writeLocalDb(db);
    return comment;
  }
  await setDoc(doc(clients.db, 'comments', comment.id), comment);
  await updateDoc(doc(clients.db, 'posts', comment.postId), {
    commentsCount: increment(1),
  });
  return comment;
}

export async function deleteComment(id: string): Promise<void> {
  const clients = getFirebaseClients();
  if (!clients) {
    const db = readLocalDb();
    db.comments = db.comments.filter((c) => c.id !== id);
    writeLocalDb(db);
    return;
  }
  await deleteDoc(doc(clients.db, 'comments', id));
}

export async function getMessages(): Promise<ContactMessage[]> {
  const clients = getFirebaseClients();
  if (!clients) {
    return [...readLocalDb().messages].sort(
      (a, b) => new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime()
    );
  }
  await ensureFirestoreSeeded();
  const snap = await getDocs(collection(clients.db, 'messages'));
  return snap.docs
    .map((d) => d.data() as ContactMessage)
    .sort((a, b) => new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime());
}

export async function addMessage(msg: ContactMessage): Promise<ContactMessage> {
  const clients = getFirebaseClients();
  if (!clients) {
    const db = readLocalDb();
    db.messages.unshift(msg);
    writeLocalDb(db);
    return msg;
  }
  await setDoc(doc(clients.db, 'messages', msg.id), msg);
  return msg;
}

export async function updateMessageStatus(
  id: string,
  status: ContactMessage['status']
): Promise<void> {
  const clients = getFirebaseClients();
  if (!clients) {
    const db = readLocalDb();
    const msg = db.messages.find((m) => m.id === id);
    if (msg) {
      msg.status = status;
      writeLocalDb(db);
    }
    return;
  }
  await updateDoc(doc(clients.db, 'messages', id), { status });
}

export async function deleteMessage(id: string): Promise<void> {
  const clients = getFirebaseClients();
  if (!clients) {
    const db = readLocalDb();
    db.messages = db.messages.filter((m) => m.id !== id);
    writeLocalDb(db);
    return;
  }
  await deleteDoc(doc(clients.db, 'messages', id));
}

export async function getPages(): Promise<StaticPage[]> {
  const clients = getFirebaseClients();
  if (!clients) {
    return readLocalDb().pages;
  }
  await ensureFirestoreSeeded();
  const snap = await getDocs(collection(clients.db, 'pages'));
  return snap.docs.map((d) => d.data() as StaticPage);
}

export async function getPageBySlug(slug: string): Promise<StaticPage | null> {
  const pages = await getPages();
  return pages.find((p) => p.slug === slug) ?? null;
}

export async function savePage(page: StaticPage): Promise<StaticPage> {
  const clients = getFirebaseClients();
  if (!clients) {
    const db = readLocalDb();
    const idx = db.pages.findIndex((p) => p.slug === page.slug);
    if (idx >= 0) db.pages[idx] = page;
    else db.pages.push(page);
    writeLocalDb(db);
    return page;
  }
  await setDoc(doc(clients.db, 'pages', page.slug), page);
  return page;
}
