'use client';

import { useEffect, useState } from 'react';
import { Plus, Trash2 } from 'lucide-react';
import type { Category } from '@cricketx/shared';
import { AdminShell } from '@/components/AdminShell';

export default function AdminCategoriesPage() {
  const [categories, setCategories] = useState<Category[]>([]);
  const [name, setName] = useState('');
  const [parentSection, setParentSection] = useState<'cricket' | 'politics' | 'other'>('cricket');
  const [description, setDescription] = useState('');

  const load = async () => {
    const res = await fetch('/api/admin/categories');
    const data = (await res.json()) as { categories: Category[] };
    setCategories(data.categories || []);
  };

  useEffect(() => {
    void load();
  }, []);

  const handleAdd = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!name.trim()) return;
    await fetch('/api/admin/categories', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        name,
        parentSection,
        description,
        order: categories.length + 1,
      }),
    });
    setName('');
    setDescription('');
    await load();
  };

  const handleDelete = async (id: string) => {
    if (!confirm('Delete this category?')) return;
    await fetch(`/api/admin/categories?id=${encodeURIComponent(id)}`, {
      method: 'DELETE',
    });
    await load();
  };

  return (
    <AdminShell>
      <div className="space-y-6">
        <div>
          <h1 className="text-2xl font-extrabold text-white">Categories</h1>
          <p className="text-sm text-slate-400">
            Organize Cricket, Politics, and special news hubs.
          </p>
        </div>

        <form
          onSubmit={handleAdd}
          className="grid gap-3 rounded-2xl border border-white/10 bg-[#0d121b] p-5 sm:grid-cols-12"
        >
          <input
            required
            type="text"
            value={name}
            onChange={(e) => setName(e.target.value)}
            placeholder="Category name (e.g. Women's Cricket)"
            className="sm:col-span-4 rounded-xl border border-white/10 bg-white/5 px-4 py-2.5 text-sm text-white"
          />
          <select
            value={parentSection}
            onChange={(e) =>
              setParentSection(e.target.value as 'cricket' | 'politics' | 'other')
            }
            className="sm:col-span-2 rounded-xl border border-white/10 bg-[#131b28] px-3 py-2.5 text-sm text-white"
          >
            <option value="cricket">Cricket</option>
            <option value="politics">Politics</option>
            <option value="other">Other</option>
          </select>
          <input
            type="text"
            value={description}
            onChange={(e) => setDescription(e.target.value)}
            placeholder="Short description..."
            className="sm:col-span-4 rounded-xl border border-white/10 bg-white/5 px-4 py-2.5 text-sm text-white"
          />
          <button
            type="submit"
            className="sm:col-span-2 inline-flex items-center justify-center gap-1.5 rounded-xl bg-emerald-500 px-4 py-2.5 text-sm font-bold text-slate-950 hover:bg-emerald-400"
          >
            <Plus className="h-4 w-4" />
            Add
          </button>
        </form>

        <div className="grid gap-4 sm:grid-cols-2">
          {categories.map((cat) => (
            <div
              key={cat.id}
              className="flex items-start justify-between gap-4 rounded-2xl border border-white/10 bg-[#0d121b] p-5"
            >
              <div>
                <div className="flex items-center gap-2">
                  <h3 className="font-bold text-white">{cat.name}</h3>
                  <span className="rounded bg-white/10 px-2 py-0.5 text-[10px] font-bold uppercase text-emerald-400">
                    {cat.parentSection}
                  </span>
                </div>
                <p className="mt-1 text-xs text-slate-400">/{cat.slug}</p>
                <p className="mt-2 text-xs text-slate-300">{cat.description}</p>
              </div>
              <button
                type="button"
                onClick={() => handleDelete(cat.id)}
                className="rounded-lg border border-white/10 p-2 text-rose-400 hover:border-rose-500"
              >
                <Trash2 className="h-4 w-4" />
              </button>
            </div>
          ))}
        </div>
      </div>
    </AdminShell>
  );
}
