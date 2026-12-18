import Link from 'next/link';
import { notFound } from 'next/navigation';
import { ArrowLeft } from 'lucide-react';
import { getCategories, getPosts } from '@cricketx/shared';
import { PostFeed } from '@/components/PostFeed';

export const dynamic = 'force-dynamic';

export default async function CategoryPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const [categories, posts] = await Promise.all([getCategories(), getPosts()]);
  const category = categories.find((c) => c.slug === slug);
  if (!category) notFound();

  const filtered = posts.filter((p) => p.categorySlug === slug);

  return (
    <div className="mx-auto max-w-7xl px-4 py-10 sm:px-6 lg:px-8 space-y-8">
      <div className="space-y-3">
        <Link
          href="/cricket"
          className="inline-flex items-center gap-1.5 text-xs font-semibold text-slate-500 hover:text-emerald-500"
        >
          <ArrowLeft className="h-3.5 w-3.5" />
          All Cricket
        </Link>
        <div className="flex items-center gap-2">
          <span className="inline-block rounded-full bg-emerald-500/15 px-3 py-1 text-xs font-bold uppercase tracking-wider text-emerald-600 dark:text-emerald-400">
            Category
          </span>
          <span className="text-xs font-semibold text-slate-500">
            {filtered.length} {filtered.length === 1 ? 'story' : 'stories'}
          </span>
        </div>
        <h1 className="font-display text-3xl font-extrabold tracking-tight text-slate-900 dark:text-white sm:text-4xl">
          {category.name}
        </h1>
        <p className="max-w-2xl text-sm text-slate-600 dark:text-slate-400">
          {category.description}
        </p>
      </div>

      <PostFeed posts={filtered} pageSize={6} />
    </div>
  );
}
