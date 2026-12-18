import Link from 'next/link';
import { getCategories, getPosts } from '@cricketx/shared';
import { PostFeed } from '@/components/PostFeed';

export const dynamic = 'force-dynamic';

export default async function CricketHubPage() {
  const [categories, posts] = await Promise.all([getCategories(), getPosts()]);
  const cricketCats = categories.filter((c) => c.parentSection === 'cricket');
  const cricketPosts = posts.filter((p) => p.section === 'cricket');

  return (
    <div className="mx-auto max-w-7xl px-4 py-10 sm:px-6 lg:px-8 space-y-8">
      <div className="space-y-3">
        <div className="flex items-center gap-2">
          <span className="inline-block rounded-full bg-emerald-500/15 px-3 py-1 text-xs font-bold uppercase tracking-wider text-emerald-600 dark:text-emerald-400">
            Cricket Hub
          </span>
          <span className="text-xs font-semibold text-slate-500">
            {cricketPosts.length} stories
          </span>
        </div>
        <h1 className="font-display text-3xl font-extrabold tracking-tight text-slate-900 dark:text-white sm:text-4xl">
          All Cricket Stories
        </h1>
        <p className="max-w-2xl text-sm text-slate-600 dark:text-slate-400">
          IPL, International Cricket, Records &amp; Stats, Opinions, and Viral Moments.
        </p>

        <div className="flex flex-wrap gap-2 pt-2">
          {cricketCats.map((c) => {
            const count = cricketPosts.filter((p) => p.categorySlug === c.slug).length;
            return (
              <Link
                key={c.id}
                href={`/category/${c.slug}`}
                className="rounded-full border border-slate-200 bg-white px-4 py-1.5 text-xs font-semibold text-slate-700 transition hover:border-emerald-500 dark:border-white/10 dark:bg-[#0d121b] dark:text-slate-300"
              >
                {c.name} ({count})
              </Link>
            );
          })}
        </div>
      </div>

      <PostFeed posts={cricketPosts} pageSize={6} />
    </div>
  );
}
