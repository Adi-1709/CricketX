import Link from 'next/link';
import {
  Database,
  Eye,
  Heart,
  Inbox,
  Newspaper,
  Plus,
} from 'lucide-react';
import {
  getComments,
  getMediaItems,
  getMessages,
  getPosts,
  getStorageMode,
} from '@cricketx/shared';
import { AdminShell } from '@/components/AdminShell';

export const dynamic = 'force-dynamic';

export default async function AdminDashboardPage() {
  const [posts, media, messages, comments, mode] = await Promise.all([
    getPosts({ includeDrafts: true }),
    getMediaItems(),
    getMessages(),
    getComments(),
    getStorageMode(),
  ]);

  const published = posts.filter((p) => p.status === 'published').length;
  const totalViews = posts.reduce((sum, p) => sum + p.views, 0);
  const totalLikes = posts.reduce((sum, p) => sum + p.likes, 0);
  const unreadMessages = messages.filter((m) => m.status === 'unread').length;

  return (
    <AdminShell>
      <div className="space-y-8">
        <div className="flex flex-wrap items-center justify-between gap-4">
          <div>
            <h1 className="text-2xl font-extrabold text-white sm:text-3xl">
              Dashboard Overview
            </h1>
            <p className="mt-1 text-sm text-slate-400">
              Manage all articles, photos, breaking ticker, categories, and site settings.
            </p>
          </div>

          <div className="flex items-center gap-3">
            <span
              className={`inline-flex items-center gap-2 rounded-full border px-3 py-1.5 text-xs font-bold ${
                mode === 'firebase'
                  ? 'border-emerald-500/30 bg-emerald-500/10 text-emerald-400'
                  : 'border-amber-500/30 bg-amber-500/10 text-amber-300'
              }`}
            >
              <Database className="h-3.5 w-3.5" />
              {mode === 'firebase'
                ? 'Firebase Connected'
                : 'Local Dev Store (Add Firebase keys in .env.local)'}
            </span>
            <Link
              href="/admin/posts?new=1"
              className="inline-flex items-center gap-2 rounded-xl bg-emerald-500 px-4 py-2 text-sm font-bold text-slate-950 transition hover:bg-emerald-400"
            >
              <Plus className="h-4 w-4" />
              New Story
            </Link>
          </div>
        </div>

        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          <div className="rounded-2xl border border-white/10 bg-[#0d121b] p-5">
            <div className="flex items-center justify-between text-slate-400">
              <span className="text-xs font-bold uppercase tracking-wider">
                Published Stories
              </span>
              <Newspaper className="h-4 w-4 text-emerald-400" />
            </div>
            <p className="mt-3 text-3xl font-black text-white">{published}</p>
            <p className="mt-1 text-xs text-slate-400">
              {posts.length - published} drafts • {media.length} media files
            </p>
          </div>

          <div className="rounded-2xl border border-white/10 bg-[#0d121b] p-5">
            <div className="flex items-center justify-between text-slate-400">
              <span className="text-xs font-bold uppercase tracking-wider">
                Total Views
              </span>
              <Eye className="h-4 w-4 text-sky-400" />
            </div>
            <p className="mt-3 text-3xl font-black text-white">
              {totalViews.toLocaleString()}
            </p>
            <p className="mt-1 text-xs text-slate-400">Across all stories</p>
          </div>

          <div className="rounded-2xl border border-white/10 bg-[#0d121b] p-5">
            <div className="flex items-center justify-between text-slate-400">
              <span className="text-xs font-bold uppercase tracking-wider">
                Likes &amp; Comments
              </span>
              <Heart className="h-4 w-4 text-rose-400" />
            </div>
            <p className="mt-3 text-3xl font-black text-white">{totalLikes}</p>
            <p className="mt-1 text-xs text-slate-400">
              {comments.length} reader comments
            </p>
          </div>

          <div className="rounded-2xl border border-white/10 bg-[#0d121b] p-5">
            <div className="flex items-center justify-between text-slate-400">
              <span className="text-xs font-bold uppercase tracking-wider">
                Unread Inbox
              </span>
              <Inbox className="h-4 w-4 text-amber-400" />
            </div>
            <p className="mt-3 text-3xl font-black text-white">{unreadMessages}</p>
            <p className="mt-1 text-xs text-slate-400">
              {messages.length} total inquiries
            </p>
          </div>
        </div>

        <div className="grid gap-6 lg:grid-cols-2">
          <div className="rounded-2xl border border-white/10 bg-[#0d121b] p-5">
            <div className="mb-4 flex items-center justify-between">
              <h2 className="text-base font-bold text-white">Recent Stories</h2>
              <Link
                href="/admin/posts"
                className="text-xs font-semibold text-emerald-400 hover:underline"
              >
                Manage all →
              </Link>
            </div>
            <div className="divide-y divide-white/10">
              {posts.slice(0, 5).map((p) => (
                <div key={p.id} className="flex items-center justify-between gap-3 py-3">
                  <div className="min-w-0">
                    <p className="truncate text-sm font-semibold text-white">
                      {p.title}
                    </p>
                    <p className="text-xs text-slate-400">
                      {p.categoryName} • {p.status} • {p.views} views
                    </p>
                  </div>
                  {p.isTopStory && (
                    <span className="shrink-0 rounded-full bg-emerald-500/15 px-2.5 py-0.5 text-[10px] font-bold text-emerald-400">
                      TOP STORY
                    </span>
                  )}
                </div>
              ))}
            </div>
          </div>

          <div className="rounded-2xl border border-white/10 bg-[#0d121b] p-5">
            <div className="mb-4 flex items-center justify-between">
              <h2 className="text-base font-bold text-white">Recent Inbox</h2>
              <Link
                href="/admin/inbox"
                className="text-xs font-semibold text-emerald-400 hover:underline"
              >
                Open inbox →
              </Link>
            </div>
            <div className="divide-y divide-white/10">
              {messages.slice(0, 5).map((m) => (
                <div key={m.id} className="py-3">
                  <div className="flex items-center justify-between text-xs">
                    <span className="font-bold text-white">{m.name}</span>
                    <span className="rounded bg-white/10 px-2 py-0.5 uppercase text-amber-300">
                      {m.type}
                    </span>
                  </div>
                  <p className="mt-1 truncate text-xs text-slate-400">{m.subject}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </AdminShell>
  );
}
