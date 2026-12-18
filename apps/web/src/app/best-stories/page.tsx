import Link from 'next/link';
import { Award, Eye, Heart } from 'lucide-react';
import { getPosts } from '@cricketx/shared';
import { PostFeed } from '@/components/PostFeed';

export const dynamic = 'force-dynamic';

export default async function BestStoriesPage() {
  const posts = await getPosts();
  const best = posts
    .filter((p) => p.isBestStory)
    .sort((a, b) => b.views + b.likes * 5 - (a.views + a.likes * 5));
  const list = best.length ? best : posts;
  const topThree = list.slice(0, 3);

  return (
    <div className="mx-auto max-w-7xl px-4 py-10 sm:px-6 lg:px-8 space-y-10">
      <div className="space-y-2">
        <span className="inline-flex items-center gap-1.5 rounded-full bg-amber-500/15 px-3 py-1 text-xs font-bold uppercase tracking-wider text-amber-600 dark:text-amber-400">
          <Award className="h-3.5 w-3.5" />
          Curated &amp; Ranked
        </span>
        <h1 className="font-display text-3xl font-extrabold tracking-tight text-slate-900 dark:text-white sm:text-4xl">
          Best Stories
        </h1>
        <p className="max-w-2xl text-sm text-slate-600 dark:text-slate-400">
          Hand-picked deep dives, editorials, and unforgettable cricket moments ranked by reader impact.
        </p>
      </div>

      {/* Top 3 Ranked Podium */}
      <div className="grid gap-4 md:grid-cols-3">
        {topThree.map((post, idx) => (
          <Link
            key={post.id}
            href={`/posts/${post.slug}`}
            className="group rounded-2xl border border-amber-500/20 bg-white p-5 transition hover:border-amber-500/50 dark:bg-[#0d121b]"
          >
            <div className="flex items-center justify-between">
              <span className="rounded-lg bg-amber-500/15 px-2.5 py-1 font-display text-xs font-black text-amber-600 dark:text-amber-400">
                RANK #{idx + 1}
              </span>
              <span className="text-[11px] font-bold uppercase text-emerald-600 dark:text-emerald-400">
                {post.categoryName}
              </span>
            </div>
            <h2 className="mt-3 line-clamp-2 font-display text-base font-bold text-slate-900 group-hover:text-emerald-500 dark:text-white">
              {post.title}
            </h2>
            <div className="mt-3 flex items-center gap-4 text-xs text-slate-500">
              <span className="inline-flex items-center gap-1">
                <Eye className="h-3.5 w-3.5" />
                {post.views.toLocaleString()}
              </span>
              <span className="inline-flex items-center gap-1">
                <Heart className="h-3.5 w-3.5 text-rose-500" />
                {post.likes}
              </span>
            </div>
          </Link>
        ))}
      </div>

      <PostFeed posts={list} pageSize={6} />
    </div>
  );
}
