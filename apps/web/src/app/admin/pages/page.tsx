'use client';

import { useEffect, useState } from 'react';
import { Save } from 'lucide-react';
import type { StaticPage } from '@cricketx/shared';
import { AdminShell } from '@/components/AdminShell';

export default function AdminPagesPage() {
  const [pages, setPages] = useState<StaticPage[]>([]);
  const [selected, setSelected] = useState<StaticPage | null>(null);
  const [saving, setSaving] = useState(false);
  const [savedMsg, setSavedMsg] = useState('');

  useEffect(() => {
    fetch('/api/admin/pages')
      .then((r) => r.json())
      .then((data: { pages: StaticPage[] }) => {
        setPages(data.pages || []);
        if (data.pages?.length) setSelected(data.pages[0]);
      });
  }, []);

  const handleSave = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!selected) return;
    setSaving(true);
    setSavedMsg('');
    try {
      await fetch('/api/admin/pages', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(selected),
      });
      setPages((prev) =>
        prev.map((p) => (p.slug === selected.slug ? selected : p))
      );
      setSavedMsg('Page saved!');
      setTimeout(() => setSavedMsg(''), 2000);
    } finally {
      setSaving(false);
    }
  };

  return (
    <AdminShell>
      <div className="space-y-6">
        <div>
          <h1 className="text-2xl font-extrabold text-white">
            Pages &amp; Policies
          </h1>
          <p className="text-sm text-slate-400">
            Edit About Us, Privacy Policy, Editorial Policy, Terms, and Legal pages.
          </p>
        </div>

        <div className="grid gap-6 lg:grid-cols-12">
          <div className="lg:col-span-4 space-y-2">
            {pages.map((p) => (
              <button
                key={p.slug}
                type="button"
                onClick={() => setSelected(p)}
                className={`w-full rounded-xl border px-4 py-3 text-left text-sm font-semibold transition ${
                  selected?.slug === p.slug
                    ? 'border-emerald-500 bg-emerald-500/15 text-emerald-400'
                    : 'border-white/10 bg-[#0d121b] text-slate-300 hover:bg-white/5'
                }`}
              >
                <p>{p.title}</p>
                <p className="text-xs font-normal text-slate-400">/{p.slug}</p>
              </button>
            ))}
          </div>

          {selected && (
            <form
              onSubmit={handleSave}
              className="lg:col-span-8 space-y-4 rounded-2xl border border-white/10 bg-[#0d121b] p-6"
            >
              <div>
                <label className="mb-1 block text-xs font-bold uppercase text-slate-400">
                  Page Title
                </label>
                <input
                  type="text"
                  value={selected.title}
                  onChange={(e) =>
                    setSelected({ ...selected, title: e.target.value })
                  }
                  className="w-full rounded-xl border border-white/10 bg-white/5 px-4 py-2.5 text-sm text-white"
                />
              </div>

              <div>
                <label className="mb-1 block text-xs font-bold uppercase text-slate-400">
                  Subtitle
                </label>
                <input
                  type="text"
                  value={selected.subtitle}
                  onChange={(e) =>
                    setSelected({ ...selected, subtitle: e.target.value })
                  }
                  className="w-full rounded-xl border border-white/10 bg-white/5 px-4 py-2.5 text-sm text-white"
                />
              </div>

              <div>
                <label className="mb-1 block text-xs font-bold uppercase text-slate-400">
                  Content
                </label>
                <textarea
                  rows={12}
                  value={selected.content}
                  onChange={(e) =>
                    setSelected({ ...selected, content: e.target.value })
                  }
                  className="w-full rounded-xl border border-white/10 bg-white/5 px-4 py-2.5 text-sm text-white"
                />
              </div>

              <div className="flex items-center justify-between">
                <span className="text-xs font-semibold text-emerald-400">
                  {savedMsg}
                </span>
                <button
                  type="submit"
                  disabled={saving}
                  className="inline-flex items-center gap-2 rounded-xl bg-emerald-500 px-5 py-2.5 text-sm font-bold text-slate-950 hover:bg-emerald-400"
                >
                  <Save className="h-4 w-4" />
                  {saving ? 'Saving...' : 'Save Page'}
                </button>
              </div>
            </form>
          )}
        </div>
      </div>
    </AdminShell>
  );
}
