'use client';

import { useEffect, useState } from 'react';
import { Plus, Trash2 } from 'lucide-react';
import type { TickerItem } from '@cricketx/shared';
import { AdminShell } from '@/components/AdminShell';

export default function AdminTickerPage() {
  const [items, setItems] = useState<TickerItem[]>([]);
  const [label, setLabel] = useState('');
  const [href, setHref] = useState('/cricket');
  const [badge, setBadge] = useState('HOT');

  const load = async () => {
    const res = await fetch('/api/admin/ticker');
    const data = (await res.json()) as { items: TickerItem[] };
    setItems(data.items || []);
  };

  useEffect(() => {
    void load();
  }, []);

  const handleAdd = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!label.trim()) return;
    await fetch('/api/admin/ticker', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        label,
        href,
        badge,
        active: true,
        order: items.length + 1,
      }),
    });
    setLabel('');
    await load();
  };

  const toggleActive = async (item: TickerItem) => {
    await fetch('/api/admin/ticker', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ ...item, active: !item.active }),
    });
    await load();
  };

  const handleDelete = async (id: string) => {
    await fetch(`/api/admin/ticker?id=${encodeURIComponent(id)}`, {
      method: 'DELETE',
    });
    await load();
  };

  return (
    <AdminShell>
      <div className="space-y-6">
        <div>
          <h1 className="text-2xl font-extrabold text-white">Breaking Ticker</h1>
          <p className="text-sm text-slate-400">
            Manage scrolling headlines in the top breaking news bar.
          </p>
        </div>

        <form
          onSubmit={handleAdd}
          className="grid gap-3 rounded-2xl border border-white/10 bg-[#0d121b] p-5 sm:grid-cols-12"
        >
          <input
            required
            type="text"
            value={label}
            onChange={(e) => setLabel(e.target.value)}
            placeholder="Ticker headline..."
            className="sm:col-span-6 rounded-xl border border-white/10 bg-white/5 px-4 py-2.5 text-sm text-white"
          />
          <input
            type="text"
            value={href}
            onChange={(e) => setHref(e.target.value)}
            placeholder="/category/ipl"
            className="sm:col-span-3 rounded-xl border border-white/10 bg-white/5 px-4 py-2.5 text-sm text-white"
          />
          <input
            type="text"
            value={badge}
            onChange={(e) => setBadge(e.target.value)}
            placeholder="HOT"
            className="sm:col-span-1 rounded-xl border border-white/10 bg-white/5 px-3 py-2.5 text-sm text-white"
          />
          <button
            type="submit"
            className="sm:col-span-2 inline-flex items-center justify-center gap-1.5 rounded-xl bg-emerald-500 px-4 py-2.5 text-sm font-bold text-slate-950 hover:bg-emerald-400"
          >
            <Plus className="h-4 w-4" />
            Add
          </button>
        </form>

        <div className="divide-y divide-white/10 rounded-2xl border border-white/10 bg-[#0d121b]">
          {items.map((item) => (
            <div key={item.id} className="flex items-center justify-between gap-4 p-4">
              <div className="min-w-0">
                <div className="flex items-center gap-2">
                  {item.badge && (
                    <span className="rounded bg-amber-500/20 px-2 py-0.5 text-[10px] font-bold text-amber-300">
                      {item.badge}
                    </span>
                  )}
                  <p className="truncate text-sm font-semibold text-white">
                    {item.label}
                  </p>
                </div>
                <p className="text-xs text-slate-400">{item.href}</p>
              </div>
              <div className="flex items-center gap-2">
                <button
                  type="button"
                  onClick={() => toggleActive(item)}
                  className={`rounded-lg px-3 py-1.5 text-xs font-bold ${
                    item.active
                      ? 'bg-emerald-500/20 text-emerald-400'
                      : 'bg-white/10 text-slate-400'
                  }`}
                >
                  {item.active ? 'Active' : 'Hidden'}
                </button>
                <button
                  type="button"
                  onClick={() => handleDelete(item.id)}
                  className="rounded-lg border border-white/10 p-2 text-rose-400 hover:border-rose-500"
                >
                  <Trash2 className="h-4 w-4" />
                </button>
              </div>
            </div>
          ))}
        </div>
      </div>
    </AdminShell>
  );
}
