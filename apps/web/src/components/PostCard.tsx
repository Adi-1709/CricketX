import Link from 'next/link';
import { Clock, Heart, MessageCircle } from 'lucide-react';
import type { Post } from '@cricketx/shared';

export function formatPostDate(iso: string): string {
  try {
    return new Date(iso).toLocaleDateString('en-GB', {
      day: '2-digit',
      month: 'short',
      year: 'numeric',
    });
  } catch {
    return iso;
  }
}

export function PostCard({ post }: { post: Post }) {
  return (
    <article className="group relative flex flex-col overflow-hidden rounded-2xl border border-[var(--border)] bg-[var(--surface)] transition-colors hover:border-[var(--brand)]/40">
      <div className="relative aspect-[16/10] w-full overflow-hidden bg-[var(--surface-2)]">
        <img
          src={post.coverImage}
          alt={post.title}
          className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-[1.03]"
        />
        <div className="absolute left-3 top-3 flex items-center gap-1.5">
          <span className="rounded-full bg-[var(--brand)] px-2.5 py-1 text-[11px] font-bold text-[var(--brand-fg)]">
            {post.categoryName}
          </span>
          {post.formatTag && (
            <span className="rounded-full bg-black/65 px-2.5 py-1 text-[11px] font-semibold text-white backdrop-blur-sm">
              {post.formatTag}
            </span>
          )}
        </div>
      </div>

      <div className="flex flex-1 flex-col gap-2 p-4">
        <h3 className="font-display text-[1.05rem] leading-snug font-bold tracking-tight text-pretty text-[var(--fg)] group-hover:text-[var(--brand-text)]">
          <Link href={`/posts/${post.slug}`} className="after:absolute after:inset-0">
            {post.title}
          </Link>
        </h3>

        <p className="line-clamp-2 text-sm leading-relaxed text-[var(--muted)]">
          {post.excerpt}
        </p>

        <p className="mt-auto flex flex-wrap items-center gap-x-3 gap-y-1 pt-1 text-xs font-medium text-[var(--subtle)]">
          <time dateTime={post.publishedAt}>{formatPostDate(post.publishedAt)}</time>
          <span className="inline-flex items-center gap-1">
            <Clock className="h-3 w-3" />
            {post.readTimeMinutes} min
          </span>
          <span className="inline-flex items-center gap-1">
            <Heart className="h-3 w-3" />
            {post.likes}
          </span>
          <span className="inline-flex items-center gap-1">
            <MessageCircle className="h-3 w-3" />
            {post.commentsCount}
          </span>
        </p>
      </div>
    </article>
  );
}
