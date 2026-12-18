'use client';

import { useState } from 'react';
import { Check, Heart, MessageCircle, Share2 } from 'lucide-react';
import type { CommentItem } from '@cricketx/shared';

export function ArticleInteractions({
  postId,
  initialLikes,
  initialComments,
}: {
  postId: string;
  initialLikes: number;
  initialComments: CommentItem[];
}) {
  const [likes, setLikes] = useState(initialLikes);
  const [liked, setLiked] = useState(false);
  const [copied, setCopied] = useState(false);
  const [comments, setComments] = useState<CommentItem[]>(initialComments);
  const [authorName, setAuthorName] = useState('');
  const [content, setContent] = useState('');
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState('');

  const handleLike = async () => {
    if (liked) return;
    setLiked(true);
    setLikes((n) => n + 1);
    try {
      const res = await fetch(`/api/posts/${postId}/like`, { method: 'POST' });
      const data = (await res.json()) as { likes?: number };
      if (typeof data.likes === 'number') setLikes(data.likes);
    } catch {
      // keep optimistic state
    }
  };

  const handleShare = async () => {
    try {
      await navigator.clipboard.writeText(window.location.href);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      // ignore
    }
  };

  const handleComment = async (e: React.FormEvent) => {
    e.preventDefault();
    setError('');
    if (!authorName.trim() || !content.trim()) {
      setError('Please enter your name and comment.');
      return;
    }
    setSubmitting(true);
    try {
      const res = await fetch(`/api/posts/${postId}/comments`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ authorName, content }),
      });
      const data = (await res.json()) as { comment?: CommentItem; error?: string };
      if (!res.ok || !data.comment) {
        setError(data.error || 'Could not post comment.');
      } else {
        setComments((prev) => [data.comment!, ...prev]);
        setAuthorName('');
        setContent('');
      }
    } catch {
      setError('Network error while posting comment.');
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <div className="space-y-10">
      {/* Action Bar */}
      <div className="flex flex-wrap items-center justify-between gap-4 rounded-2xl border border-slate-200 bg-white p-4 dark:border-white/10 dark:bg-[#0d121b]">
        <div className="flex items-center gap-3">
          <button
            type="button"
            onClick={handleLike}
            className={`inline-flex items-center gap-2 rounded-xl px-4 py-2 text-sm font-bold transition ${
              liked
                ? 'bg-rose-500 text-white shadow-lg shadow-rose-500/25'
                : 'border border-slate-200 bg-slate-50 text-slate-700 hover:border-rose-400 hover:text-rose-500 dark:border-white/10 dark:bg-white/5 dark:text-slate-200'
            }`}
          >
            <Heart className={`h-4 w-4 ${liked ? 'fill-current' : ''}`} />
            <span>{likes}</span>
            <span>{liked ? 'Liked' : 'Like Story'}</span>
          </button>

          <a
            href="#comments"
            className="inline-flex items-center gap-2 rounded-xl border border-slate-200 bg-slate-50 px-4 py-2 text-sm font-semibold text-slate-700 dark:border-white/10 dark:bg-white/5 dark:text-slate-200"
          >
            <MessageCircle className="h-4 w-4 text-sky-500" />
            <span>{comments.length} Comments</span>
          </a>
        </div>

        <div className="flex flex-wrap items-center gap-2">
          <a
            href={`https://twitter.com/intent/tweet?text=${encodeURIComponent(
              typeof window !== 'undefined' ? document.title : 'CricketX Story'
            )}&url=${encodeURIComponent(
              typeof window !== 'undefined' ? window.location.href : ''
            )}`}
            target="_blank"
            rel="noreferrer"
            className="inline-flex items-center gap-1.5 rounded-xl border border-slate-200 bg-slate-50 px-3 py-2 text-xs font-bold text-slate-700 transition hover:border-sky-500 hover:text-sky-500 dark:border-white/10 dark:bg-white/5 dark:text-slate-200"
          >
            Share on X
          </a>
          <a
            href={`https://wa.me/?text=${encodeURIComponent(
              typeof window !== 'undefined' ? window.location.href : ''
            )}`}
            target="_blank"
            rel="noreferrer"
            className="inline-flex items-center gap-1.5 rounded-xl border border-slate-200 bg-slate-50 px-3 py-2 text-xs font-bold text-slate-700 transition hover:border-emerald-500 hover:text-emerald-500 dark:border-white/10 dark:bg-white/5 dark:text-slate-200"
          >
            WhatsApp
          </a>
          <button
            type="button"
            onClick={handleShare}
            className="inline-flex items-center gap-2 rounded-xl border border-slate-200 bg-slate-50 px-4 py-2 text-sm font-semibold text-slate-700 transition hover:border-emerald-500 dark:border-white/10 dark:bg-white/5 dark:text-slate-200"
          >
            {copied ? (
              <>
                <Check className="h-4 w-4 text-emerald-500" />
                <span>Link Copied</span>
              </>
            ) : (
              <>
                <Share2 className="h-4 w-4" />
                <span>Copy Link</span>
              </>
            )}
          </button>
        </div>
      </div>

      {/* Comments Section */}
      <section id="comments" className="space-y-6">
        <h3 className="font-display text-xl font-extrabold text-slate-900 dark:text-white">
          Fan Reactions &amp; Comments ({comments.length})
        </h3>

        <form
          onSubmit={handleComment}
          className="space-y-3 rounded-2xl border border-slate-200 bg-white p-5 dark:border-white/10 dark:bg-[#0d121b]"
        >
          <input
            type="text"
            value={authorName}
            onChange={(e) => setAuthorName(e.target.value)}
            placeholder="Your name"
            className="w-full rounded-xl border border-slate-200 bg-slate-50 px-4 py-2.5 text-sm text-slate-900 focus:border-emerald-500 focus:outline-none dark:border-white/10 dark:bg-white/5 dark:text-white"
          />
          <textarea
            rows={3}
            value={content}
            onChange={(e) => setContent(e.target.value)}
            placeholder="Share your take on this story..."
            className="w-full rounded-xl border border-slate-200 bg-slate-50 px-4 py-2.5 text-sm text-slate-900 focus:border-emerald-500 focus:outline-none dark:border-white/10 dark:bg-white/5 dark:text-white"
          />
          {error && <p className="text-xs font-semibold text-rose-500">{error}</p>}
          <button
            type="submit"
            disabled={submitting}
            className="rounded-xl bg-emerald-500 px-5 py-2.5 text-sm font-bold text-slate-950 transition hover:bg-emerald-400 disabled:opacity-60"
          >
            {submitting ? 'Posting...' : 'Post Comment'}
          </button>
        </form>

        <div className="space-y-3">
          {comments.map((c) => (
            <div
              key={c.id}
              className="rounded-2xl border border-slate-200 bg-white p-4 dark:border-white/10 dark:bg-[#0d121b]"
            >
              <div className="flex items-center justify-between text-xs text-slate-500">
                <span className="font-bold text-slate-900 dark:text-white">
                  {c.authorName}
                </span>
                <time>{new Date(c.createdAt).toLocaleDateString('en-GB')}</time>
              </div>
              <p className="mt-1.5 text-sm leading-relaxed text-slate-700 dark:text-slate-300">
                {c.content}
              </p>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
}
