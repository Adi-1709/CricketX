'use client';

import { useEffect, useState } from 'react';
import { Check, Trash2 } from 'lucide-react';
import type { CommentItem, ContactMessage } from '@cricketx/shared';
import { AdminShell } from '@/components/AdminShell';

export default function AdminInboxPage() {
  const [messages, setMessages] = useState<ContactMessage[]>([]);
  const [comments, setComments] = useState<CommentItem[]>([]);

  const load = async () => {
    const res = await fetch('/api/admin/inbox');
    const data = (await res.json()) as {
      messages: ContactMessage[];
      comments: CommentItem[];
    };
    setMessages(data.messages || []);
    setComments(data.comments || []);
  };

  useEffect(() => {
    void load();
  }, []);

  const markRead = async (id: string) => {
    await fetch('/api/admin/inbox', {
      method: 'PATCH',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ id, status: 'read' }),
    });
    await load();
  };

  const deleteItem = async (type: 'message' | 'comment', id: string) => {
    await fetch(
      `/api/admin/inbox?type=${type}&id=${encodeURIComponent(id)}`,
      { method: 'DELETE' }
    );
    await load();
  };

  return (
    <AdminShell>
      <div className="space-y-8">
        <div>
          <h1 className="text-2xl font-extrabold text-white">
            Inbox &amp; Comments
          </h1>
          <p className="text-sm text-slate-400">
            Manage Contact, Work With Us, Feedback submissions, and reader comments.
          </p>
        </div>

        <section className="space-y-3">
          <h2 className="text-lg font-bold text-white">
            Contact &amp; Partnership Messages ({messages.length})
          </h2>
          <div className="space-y-3">
            {messages.map((m) => (
              <div
                key={m.id}
                className="rounded-2xl border border-white/10 bg-[#0d121b] p-5"
              >
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <div className="flex items-center gap-2">
                    <span className="rounded bg-emerald-500/20 px-2 py-0.5 text-[10px] font-bold uppercase text-emerald-400">
                      {m.type}
                    </span>
                    <span className="font-bold text-white">{m.name}</span>
                    <span className="text-xs text-slate-400">({m.email})</span>
                  </div>
                  <div className="flex items-center gap-2">
                    {m.status === 'unread' && (
                      <button
                        type="button"
                        onClick={() => markRead(m.id)}
                        className="inline-flex items-center gap-1 rounded-lg bg-white/10 px-2.5 py-1 text-xs font-semibold text-white hover:bg-emerald-500 hover:text-slate-950"
                      >
                        <Check className="h-3.5 w-3.5" />
                        Mark Read
                      </button>
                    )}
                    <button
                      type="button"
                      onClick={() => deleteItem('message', m.id)}
                      className="rounded-lg border border-white/10 p-1.5 text-rose-400 hover:border-rose-500"
                    >
                      <Trash2 className="h-4 w-4" />
                    </button>
                  </div>
                </div>
                <p className="mt-2 text-sm font-semibold text-slate-200">
                  {m.subject}
                </p>
                <p className="mt-1 text-sm text-slate-400">{m.message}</p>
              </div>
            ))}
          </div>
        </section>

        <section className="space-y-3">
          <h2 className="text-lg font-bold text-white">
            Reader Comments ({comments.length})
          </h2>
          <div className="space-y-3">
            {comments.map((c) => (
              <div
                key={c.id}
                className="flex items-start justify-between gap-4 rounded-2xl border border-white/10 bg-[#0d121b] p-4"
              >
                <div>
                  <p className="text-xs text-emerald-400">
                    On: {c.postTitle || c.postId}
                  </p>
                  <p className="mt-1 text-sm font-bold text-white">
                    {c.authorName}
                  </p>
                  <p className="mt-1 text-sm text-slate-300">{c.content}</p>
                </div>
                <button
                  type="button"
                  onClick={() => deleteItem('comment', c.id)}
                  className="rounded-lg border border-white/10 p-2 text-rose-400 hover:border-rose-500"
                >
                  <Trash2 className="h-4 w-4" />
                </button>
              </div>
            ))}
          </div>
        </section>
      </div>
    </AdminShell>
  );
}
