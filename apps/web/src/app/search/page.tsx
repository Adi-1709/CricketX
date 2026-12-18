import Link from 'next/link';
import { Flame, Search } from 'lucide-react';
import { getCategories, getPosts } from '@cricketx/shared';
import { PostCard } from '@/components/PostCard';

export const dynamic = 'force-dynamic';

export default async function SearchPage({
  searchParams,
}: {
  searchParams: Promise<{ q?: string; sort?: string; category?: string }>;
}) {
  const sp = await searchParams;
  const q = (sp.q || '').trim();
  const sort = sp.sort || 'latest';
  const category = sp.category || '';

  const [posts, categories] = await Promise.all([getPosts(), getCategories()]);

  let filtered = posts.filter((p) => {
    const matchesQ =
      !q ||
      p.title.toLowerCase().includes(q.toLowerCase()) ||
      p.excerpt.toLowerCase().includes(q.toLowerCase()) ||
      p.formatTag.toLowerCase().includes(q.toLowerCase()) ||
      p.tags.some((t) => t.toLowerCase().includes(q.toLowerCase()));
    const matchesCat = !category || p.categorySlug === category;
    return matchesQ && matchesCat;
  });

  if (sort === 'trending') {
    filtered = [...filtered].sort((a, b) => {
      if (a.isTrending !== b.isTrending) return a.isTrending ? -1 : 1;
      return b.views - a.views;
    });
  } else if (sort === 'liked') {
    filtered = [...filtered].sort((a, b) => b.likes - a.likes);
  }

  return (
    <div className="mx-auto max-w-7xl px-4 py-10 sm:px-6 lg:px-8 space-y-8">
      <div className="space-y-4">
        <h1 className="font-display text-3xl font-extrabold tracking-tight text-slate-900 dark:text-white">
          {sort === 'trending' ? 'Trending Stories' : 'Search Stories'}
        </h1>

        <form className="flex flex-wrap gap-3" action="/search" method="GET">
          <div className="relative flex-1 min-w-[240px]">
            <Search className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-400" />
            <input
              type="text"
              name="q"
              defaultValue={q}
              placeholder="Search headlines, players, IPL, stats..."
              className="w-full rounded-xl border border-slate-200 bg-white py-2.5 pl-10 pr-4 text-sm text-slate-900 focus:border-emerald-500 focus:outline-none dark:border-white/10 dark:bg-[#0d121b] dark:text-white"
            />
          </div>

          <select
            name="category"
            defaultValue={category}
            className="rounded-xl border border-slate-200 bg-white px-4 py-2.5 text-sm text-slate-900 focus:border-emerald-500 focus:outline-none dark:border-white/10 dark:bg-[#0d121b] dark:text-white"
          >
            <option value="">All Categories</option>
            {categories.map((c) => (
              <option key={c.id} value={c.slug}>
                {c.name}
              </option>
            ))}
          </select>

          <select
            name="sort"
            defaultValue={sort}
            className="rounded-xl border border-slate-200 bg-white px-4 py-2.5 text-sm text-slate-900 focus:border-emerald-500 focus:outline-none dark:border-white/10 dark:bg-[#0d121b] dark:text-white"
          >
            <option value="latest">Latest</option>
            <option value="trending">Trending</option>
            <option value="liked">Most Liked</option>
          </select>

          <button
            type="submit"
            className="rounded-xl bg-emerald-500 px-5 py-2.5 text-sm font-bold text-slate-950 transition hover:bg-emerald-400"
          >
            Filter
          </button>
        </form>

        <div className="flex flex-wrap items-center gap-2 text-xs">
          <Link
            href="/search?sort=trending"
            className={`inline-flex items-center gap-1 rounded-full px-3 py-1 font-semibold ${
              sort === 'trending'
                ? 'bg-amber-500 text-slate-950'
                : 'border border-slate-200 dark:border-white/10'
            }`}
          >
            <Flame className="h-3.5 w-3.5" />
            Trending
          </Link>
          <Link
            href="/search?sort=liked"
            className={`rounded-full px-3 py-1 font-semibold ${
              sort === 'liked'
                ? 'bg-emerald-500 text-slate-950'
                : 'border border-slate-200 dark:border-white/10'
            }`}
          >
            Most Liked
          </Link>
        </div>
      </div>

      {filtered.length === 0 ? (
        <p className="rounded-2xl border border-slate-200 bg-white p-10 text-center text-sm text-slate-500 dark:border-white/10 dark:bg-[#0d121b]">
          No matching stories found. Try another keyword or filter.
        </p>
      ) : (
        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {filtered.map((post) => (
            <PostCard key={post.id} post={post} />
          ))}
        </div>
      )}
    </div>
  );
}
