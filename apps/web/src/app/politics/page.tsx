import { getPosts } from '@cricketx/shared';
import { PostCard } from '@/components/PostCard';

export const dynamic = 'force-dynamic';

export default async function PoliticsPage() {
  const posts = await getPosts();
  const politicsPosts = posts.filter((p) => p.section === 'politics');

  return (
    <div className="mx-auto max-w-7xl px-4 py-10 sm:px-6 lg:px-8 space-y-8">
      <div className="space-y-2">
        <span className="inline-block rounded-full bg-emerald-500/15 px-3 py-1 text-xs font-bold uppercase tracking-wider text-emerald-600 dark:text-emerald-400">
          Current Affairs
        </span>
        <h1 className="font-display text-3xl font-extrabold tracking-tight text-slate-900 dark:text-white sm:text-4xl">
          Politics &amp; Policy
        </h1>
        <p className="max-w-2xl text-sm text-slate-600 dark:text-slate-400">
          Indian politics, global affairs, elections, and opinion analysis.
        </p>
      </div>

      {politicsPosts.length === 0 ? (
        <p className="rounded-2xl border border-slate-200 bg-white p-8 text-center text-sm text-slate-500 dark:border-white/10 dark:bg-[#0d121b]">
          No politics stories published yet.
        </p>
      ) : (
        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {politicsPosts.map((post) => (
            <PostCard key={post.id} post={post} />
          ))}
        </div>
      )}
    </div>
  );
}
