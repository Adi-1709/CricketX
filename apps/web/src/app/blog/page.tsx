import Link from 'next/link';
import { ArrowRight, FolderOpen } from 'lucide-react';
import { getCategories, getPosts } from '@cricketx/shared';
import { PostFeed } from '@/components/PostFeed';

export const dynamic = 'force-dynamic';

export default async function BlogPage() {
  const [categories, posts] = await Promise.all([getCategories(), getPosts()]);

  return (
    <div className="mx-auto max-w-7xl px-4 py-10 sm:px-6 lg:px-8 space-y-12">
      <div className="space-y-2">
        <span className="inline-block rounded-full bg-emerald-500/15 px-3 py-1 text-xs font-bold uppercase tracking-wider text-emerald-600 dark:text-emerald-400">
          Category Directory &amp; Archive
        </span>
        <h1 className="font-display text-3xl font-extrabold tracking-tight text-slate-900 dark:text-white sm:text-4xl">
          All Categories &amp; Blog
        </h1>
        <p className="max-w-2xl text-sm text-slate-600 dark:text-slate-400">
          Explore every Cricket and Politics category, or browse the complete chronological archive below.
        </p>
      </div>

      {/* Category Directory */}
      <section className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {categories.map((cat) => {
          const count = posts.filter((p) => p.categorySlug === cat.slug).length;
          const href = cat.slug === 'politics' ? '/politics' : `/category/${cat.slug}`;
          return (
            <Link
              key={cat.id}
              href={href}
              className="group flex flex-col justify-between rounded-2xl border border-slate-200 bg-white p-5 transition hover:border-emerald-500/40 dark:border-white/10 dark:bg-[#0d121b]"
            >
              <div>
                <div className="flex items-center justify-between">
                  <span className="inline-flex items-center gap-1.5 text-xs font-bold uppercase tracking-wider text-emerald-600 dark:text-emerald-400">
                    <FolderOpen className="h-3.5 w-3.5" />
                    {cat.parentSection}
                  </span>
                  <span className="rounded-full bg-slate-100 px-2.5 py-0.5 text-xs font-bold text-slate-600 dark:bg-white/10 dark:text-slate-300">
                    {count} {count === 1 ? 'story' : 'stories'}
                  </span>
                </div>
                <h2 className="mt-2 font-display text-lg font-extrabold text-slate-900 group-hover:text-emerald-600 dark:text-white dark:group-hover:text-emerald-400">
                  {cat.name}
                </h2>
                <p className="mt-1 text-xs leading-relaxed text-slate-500 dark:text-slate-400">
                  {cat.description}
                </p>
              </div>
              <span className="mt-4 inline-flex items-center gap-1 text-xs font-bold text-emerald-600 dark:text-emerald-400">
                Explore {cat.name} <ArrowRight className="h-3.5 w-3.5" />
              </span>
            </Link>
          );
        })}
      </section>

      <section className="space-y-4">
        <h2 className="font-display text-2xl font-extrabold text-slate-900 dark:text-white">
          All Published Stories ({posts.length})
        </h2>
        <PostFeed posts={posts} pageSize={6} />
      </section>
    </div>
  );
}
