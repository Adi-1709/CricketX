'use client';

import { useState } from 'react';
import type { Post } from '@cricketx/shared';
import { PostCard } from './PostCard';

export function PostFeed({
  posts,
  pageSize = 6,
  showFormatFilter = true,
}: {
  posts: Post[];
  pageSize?: number;
  showFormatFilter?: boolean;
}) {
  const [format, setFormat] = useState<string>('ALL');
  const [visibleCount, setVisibleCount] = useState<number>(pageSize);

  const formats = Array.from(
    new Set(posts.map((p) => p.formatTag).filter(Boolean))
  );

  const filtered =
    format === 'ALL' ? posts : posts.filter((p) => p.formatTag === format);
  const visible = filtered.slice(0, visibleCount);
  const hasMore = visible.length < filtered.length;

  return (
    <div className="space-y-6">
      {showFormatFilter && formats.length > 1 && (
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div className="flex flex-wrap items-center gap-2">
            <button
              type="button"
              onClick={() => {
                setFormat('ALL');
                setVisibleCount(pageSize);
              }}
              className={`rounded-full px-3.5 py-1.5 text-xs font-bold transition ${
                format === 'ALL'
                  ? 'bg-emerald-500 text-slate-950'
                  : 'border border-slate-200 bg-white text-slate-700 hover:border-emerald-500/40 dark:border-white/10 dark:bg-[#0d121b] dark:text-slate-300'
              }`}
            >
              All ({posts.length})
            </button>
            {formats.map((fmt) => (
              <button
                key={fmt}
                type="button"
                onClick={() => {
                  setFormat(fmt);
                  setVisibleCount(pageSize);
                }}
                className={`rounded-full px-3.5 py-1.5 text-xs font-bold transition ${
                  format === fmt
                    ? 'bg-emerald-500 text-slate-950'
                    : 'border border-slate-200 bg-white text-slate-700 hover:border-emerald-500/40 dark:border-white/10 dark:bg-[#0d121b] dark:text-slate-300'
                }`}
              >
                {fmt}
              </button>
            ))}
          </div>
          <span className="text-xs font-medium text-slate-500 dark:text-slate-400">
            Showing {visible.length} of {filtered.length} stories
          </span>
        </div>
      )}

      {visible.length === 0 ? (
        <p className="rounded-2xl border border-slate-200 bg-white p-10 text-center text-sm text-slate-500 dark:border-white/10 dark:bg-[#0d121b]">
          No stories match this filter yet.
        </p>
      ) : (
        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {visible.map((post) => (
            <PostCard key={post.id} post={post} />
          ))}
        </div>
      )}

      {hasMore && (
        <div className="flex justify-center pt-2">
          <button
            type="button"
            onClick={() => setVisibleCount((c) => c + pageSize)}
            className="rounded-xl border border-slate-200 bg-white px-6 py-2.5 text-sm font-bold text-slate-800 shadow-xs transition hover:border-emerald-500 hover:text-emerald-600 dark:border-white/10 dark:bg-[#0d121b] dark:text-white dark:hover:text-emerald-400"
          >
            Load More Stories ({filtered.length - visible.length} remaining)
          </button>
        </div>
      )}
    </div>
  );
}
