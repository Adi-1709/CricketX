import { NextResponse } from 'next/server';
import { deletePost, getPosts, savePost, type Post } from '@cricketx/shared';

export async function GET() {
  const posts = await getPosts({ includeDrafts: true });
  return NextResponse.json({ posts });
}

export async function POST(req: Request) {
  const body = (await req.json()) as Partial<Post>;
  if (!body.title?.trim()) {
    return NextResponse.json({ error: 'Title is required.' }, { status: 400 });
  }

  const now = new Date().toISOString();
  const slugBase = (body.slug || body.title)
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/^-|-$/g, '');

  const post: Post = {
    id: body.id || `post-${Date.now()}`,
    title: body.title.trim(),
    slug: slugBase || `post-${Date.now()}`,
    excerpt: body.excerpt?.trim() || '',
    content: body.content || '',
    coverImage:
      body.coverImage?.trim() ||
      'https://images.unsplash.com/photo-1531415074968-036ba1b575da?auto=format&fit=crop&w=1200&q=80',
    categoryId: body.categoryId || 'cat-intl',
    categoryName: body.categoryName || 'International Cricket',
    categorySlug: body.categorySlug || 'international-cricket',
    section: body.section === 'politics' ? 'politics' : 'cricket',
    formatTag: body.formatTag || 'News',
    tags: Array.isArray(body.tags) ? body.tags : [],
    authorName: body.authorName?.trim() || 'CricketX Desk',
    authorRole: body.authorRole?.trim() || 'Editorial',
    readTimeMinutes: Number(body.readTimeMinutes) || 3,
    publishedAt: body.publishedAt || now,
    updatedAt: now,
    status: body.status === 'draft' ? 'draft' : 'published',
    isTopStory: Boolean(body.isTopStory),
    isTrending: Boolean(body.isTrending),
    isBestStory: Boolean(body.isBestStory),
    likes: Number(body.likes) || 0,
    views: Number(body.views) || 0,
    commentsCount: Number(body.commentsCount) || 0,
  };

  await savePost(post);
  return NextResponse.json({ post });
}

export async function DELETE(req: Request) {
  const { searchParams } = new URL(req.url);
  const id = searchParams.get('id');
  if (!id) {
    return NextResponse.json({ error: 'Missing id' }, { status: 400 });
  }
  await deletePost(id);
  return NextResponse.json({ ok: true });
}
