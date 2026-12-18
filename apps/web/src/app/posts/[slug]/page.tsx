import Link from 'next/link';
import { notFound } from 'next/navigation';
import { ArrowLeft, ArrowRight, ChevronRight, Clock, Eye, User } from 'lucide-react';
import {
  getComments,
  getPostBySlug,
  getPosts,
  incrementPostViews,
} from '@cricketx/shared';
import { formatPostDate, PostCard } from '@/components/PostCard';
import { ArticleInteractions } from '@/components/ArticleInteractions';
import { ReadingProgress } from '@/components/ReadingProgress';

export const dynamic = 'force-dynamic';

function renderArticleBlocks(content: string) {
  return content.split('\n\n').map((block, idx) => {
    const trimmed = block.trim();
    if (!trimmed) return null;
    if (trimmed.startsWith('### ')) {
      return (
        <h3
          key={idx}
          className="mt-6 font-display text-xl font-bold text-slate-900 dark:text-white"
        >
          {trimmed.slice(4)}
        </h3>
      );
    }
    if (trimmed.startsWith('## ')) {
      return (
        <h2
          key={idx}
          className="mt-8 font-display text-2xl font-extrabold text-slate-900 dark:text-white"
        >
          {trimmed.slice(3)}
        </h2>
      );
    }
    const imgMatch = trimmed.match(/^!\[([^\]]*)\]\(([^)]+)\)$/);
    if (imgMatch) {
      return (
        <figure key={idx} className="my-6 overflow-hidden rounded-2xl border border-[var(--border)]">
          <img src={imgMatch[2]} alt={imgMatch[1] || 'Article image'} className="w-full object-cover" />
          {imgMatch[1] && (
            <figcaption className="bg-[var(--surface)] px-4 py-2 text-xs text-[var(--muted)]">
              {imgMatch[1]}
            </figcaption>
          )}
        </figure>
      );
    }
    if (trimmed.startsWith('> ')) {
      return (
        <blockquote
          key={idx}
          className="my-5 rounded-r-2xl border-l-4 border-emerald-500 bg-emerald-500/5 px-5 py-4 text-base italic text-slate-700 dark:text-slate-200"
        >
          {trimmed.slice(2)}
        </blockquote>
      );
    }
    if (trimmed.startsWith('- ') || trimmed.startsWith('1. ')) {
      const items = trimmed.split('\n').map((line) => line.replace(/^(-|\d+\.)\s+/, ''));
      return (
        <ul key={idx} className="my-4 list-disc space-y-2 pl-6 text-slate-700 dark:text-slate-300">
          {items.map((item, i) => (
            <li key={i} className="leading-relaxed">
              {item.replace(/\*\*/g, '')}
            </li>
          ))}
        </ul>
      );
    }
    return (
      <p key={idx} className="leading-relaxed text-slate-700 dark:text-slate-300">
        {trimmed.replace(/\*\*/g, '')}
      </p>
    );
  });
}

export default async function PostDetailPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const post = await getPostBySlug(slug);
  if (!post || post.status !== 'published') notFound();

  await incrementPostViews(post.id);
  const [comments, allPosts] = await Promise.all([
    getComments(post.id),
    getPosts(),
  ]);

  const related = allPosts
    .filter((p) => p.id !== post.id && (p.categorySlug === post.categorySlug || p.section === post.section))
    .slice(0, 3);

  const currentIdx = allPosts.findIndex((p) => p.id === post.id);
  const prevPost = currentIdx > 0 ? allPosts[currentIdx - 1] : null;
  const nextPost =
    currentIdx >= 0 && currentIdx < allPosts.length - 1
      ? allPosts[currentIdx + 1]
      : null;

  return (
    <div className="mx-auto max-w-4xl px-4 py-8 sm:px-6 lg:px-8 space-y-10">
      <ReadingProgress />

      {/* Breadcrumbs */}
      <nav
        aria-label="Breadcrumb"
        className="flex flex-wrap items-center gap-1.5 text-xs font-medium text-slate-500 dark:text-slate-400"
      >
        <Link href="/" className="hover:text-emerald-500">
          Home
        </Link>
        <ChevronRight className="h-3.5 w-3.5" />
        <Link
          href={post.section === 'politics' ? '/politics' : '/cricket'}
          className="hover:text-emerald-500"
        >
          {post.section === 'politics' ? 'Politics' : 'Cricket'}
        </Link>
        <ChevronRight className="h-3.5 w-3.5" />
        <Link
          href={`/category/${post.categorySlug}`}
          className="hover:text-emerald-500"
        >
          {post.categoryName}
        </Link>
        <ChevronRight className="h-3.5 w-3.5" />
        <span className="truncate max-w-[220px] text-slate-700 dark:text-slate-200">
          {post.title}
        </span>
      </nav>

      <header className="space-y-4">
        <div className="flex flex-wrap items-center gap-2">
          <Link
            href={`/category/${post.categorySlug}`}
            className="rounded-full bg-emerald-500 px-3 py-1 text-xs font-bold text-slate-950"
          >
            {post.categoryName}
          </Link>
          {post.formatTag && (
            <span className="rounded-full border border-slate-200 px-3 py-1 text-xs font-semibold text-slate-700 dark:border-white/10 dark:text-slate-300">
              {post.formatTag}
            </span>
          )}
        </div>

        <h1 className="font-display text-3xl font-extrabold leading-tight tracking-tight text-slate-900 dark:text-white sm:text-4xl lg:text-5xl">
          {post.title}
        </h1>

        <p className="text-lg leading-relaxed text-slate-600 dark:text-slate-300">
          {post.excerpt}
        </p>

        <div className="flex flex-wrap items-center gap-4 border-y border-slate-200 py-3 text-xs font-medium text-slate-500 dark:border-white/10 dark:text-slate-400">
          <span className="inline-flex items-center gap-1.5 font-semibold text-slate-800 dark:text-slate-200">
            <User className="h-3.5 w-3.5 text-emerald-500" />
            {post.authorName} • {post.authorRole}
          </span>
          <time dateTime={post.publishedAt}>{formatPostDate(post.publishedAt)}</time>
          <span className="inline-flex items-center gap-1">
            <Clock className="h-3.5 w-3.5" />
            {post.readTimeMinutes} min read
          </span>
          <span className="inline-flex items-center gap-1">
            <Eye className="h-3.5 w-3.5" />
            {post.views + 1} views
          </span>
        </div>
      </header>

      <div className="overflow-hidden rounded-3xl border border-slate-200 dark:border-white/10">
        <img
          src={post.coverImage}
          alt={post.title}
          className="max-h-[520px] w-full object-cover"
        />
      </div>

      <article className="space-y-4 text-base sm:text-lg">
        {renderArticleBlocks(post.content)}
      </article>

      {post.tags.length > 0 && (
        <div className="flex flex-wrap items-center gap-2 pt-2">
          {post.tags.map((tag) => (
            <Link
              key={tag}
              href={`/search?q=${encodeURIComponent(tag)}`}
              className="rounded-full border border-slate-200 bg-white px-3 py-1 text-xs font-semibold text-slate-700 transition hover:border-emerald-500 dark:border-white/10 dark:bg-[#0d121b] dark:text-slate-300"
            >
              #{tag}
            </Link>
          ))}
        </div>
      )}

      <ArticleInteractions
        postId={post.id}
        initialLikes={post.likes}
        initialComments={comments}
      />

      {/* Previous / Next Article Navigation */}
      {(prevPost || nextPost) && (
        <div className="grid gap-4 border-t border-slate-200 pt-6 sm:grid-cols-2 dark:border-white/10">
          {prevPost ? (
            <Link
              href={`/posts/${prevPost.slug}`}
              className="group rounded-2xl border border-slate-200 bg-white p-4 transition hover:border-emerald-500/40 dark:border-white/10 dark:bg-[#0d121b]"
            >
              <span className="inline-flex items-center gap-1 text-xs font-bold uppercase tracking-wider text-slate-400">
                <ArrowLeft className="h-3.5 w-3.5" />
                Previous Story
              </span>
              <p className="mt-1 line-clamp-2 font-display text-sm font-bold text-slate-900 group-hover:text-emerald-500 dark:text-white">
                {prevPost.title}
              </p>
            </Link>
          ) : (
            <div />
          )}

          {nextPost && (
            <Link
              href={`/posts/${nextPost.slug}`}
              className="group rounded-2xl border border-slate-200 bg-white p-4 text-right transition hover:border-emerald-500/40 dark:border-white/10 dark:bg-[#0d121b]"
            >
              <span className="inline-flex items-center justify-end gap-1 text-xs font-bold uppercase tracking-wider text-slate-400">
                Next Story
                <ArrowRight className="h-3.5 w-3.5" />
              </span>
              <p className="mt-1 line-clamp-2 font-display text-sm font-bold text-slate-900 group-hover:text-emerald-500 dark:text-white">
                {nextPost.title}
              </p>
            </Link>
          )}
        </div>
      )}

      {related.length > 0 && (
        <section className="pt-6">
          <h2 className="mb-5 font-display text-2xl font-extrabold text-slate-900 dark:text-white">
            More Stories You&apos;ll Like
          </h2>
          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {related.map((item) => (
              <PostCard key={item.id} post={item} />
            ))}
          </div>
        </section>
      )}
    </div>
  );
}
