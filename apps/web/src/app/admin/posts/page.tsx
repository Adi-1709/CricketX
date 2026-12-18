'use client';

import { useEffect, useState } from 'react';
import {
  Edit3,
  Plus,
  Search,
  Trash2,
  Upload,
  X,
} from 'lucide-react';
import type { Category, MediaItem, Post } from '@cricketx/shared';
import { AdminShell } from '@/components/AdminShell';

const EMPTY_POST: Partial<Post> = {
  title: '',
  slug: '',
  excerpt: '',
  content: '',
  coverImage: '',
  categoryId: 'cat-ipl',
  categoryName: 'IPL',
  categorySlug: 'ipl',
  section: 'cricket',
  formatTag: 'IPL',
  tags: [],
  authorName: 'CricketX Desk',
  authorRole: 'Editorial',
  readTimeMinutes: 3,
  status: 'published',
  isTopStory: false,
  isTrending: false,
  isBestStory: false,
};

export default function AdminPostsPage() {
  const [posts, setPosts] = useState<Post[]>([]);
  const [categories, setCategories] = useState<Category[]>([]);
  const [media, setMedia] = useState<MediaItem[]>([]);
  const [search, setSearch] = useState('');
  const [editing, setEditing] = useState<Partial<Post> | null>(null);
  const [tagsInput, setTagsInput] = useState('');
  const [saving, setSaving] = useState(false);
  const [uploading, setUploading] = useState(false);

  const loadAll = async () => {
    const [pRes, cRes, mRes] = await Promise.all([
      fetch('/api/admin/posts'),
      fetch('/api/admin/categories'),
      fetch('/api/admin/media'),
    ]);
    const pData = (await pRes.json()) as { posts: Post[] };
    const cData = (await cRes.json()) as { categories: Category[] };
    const mData = (await mRes.json()) as { media: MediaItem[] };
    setPosts(pData.posts || []);
    setCategories(cData.categories || []);
    setMedia(mData.media || []);
  };

  useEffect(() => {
    void loadAll();
    if (typeof window !== 'undefined' && window.location.search.includes('new=1')) {
      setEditing({ ...EMPTY_POST });
      setTagsInput('');
    }
  }, []);

  const openEdit = (post: Post) => {
    setEditing({ ...post });
    setTagsInput((post.tags || []).join(', '));
  };

  const handleUploadCover = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file || !editing) return;
    setUploading(true);
    try {
      const fd = new FormData();
      fd.append('file', file);
      const res = await fetch('/api/admin/media', { method: 'POST', body: fd });
      const data = (await res.json()) as { item?: MediaItem };
      if (data.item) {
        setEditing({ ...editing, coverImage: data.item.url });
        setMedia((prev) => [data.item!, ...prev]);
      }
    } finally {
      setUploading(false);
    }
  };

  const handleUploadInlineImage = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file || !editing) return;
    setUploading(true);
    try {
      const fd = new FormData();
      fd.append('file', file);
      const res = await fetch('/api/admin/media', { method: 'POST', body: fd });
      const data = (await res.json()) as { item?: MediaItem };
      if (data.item) {
        const snippet = `\n\n![${file.name.replace(/\.[^.]+$/, '')}](${data.item.url})\n\n`;
        setEditing({
          ...editing,
          content: `${editing.content || ''}${snippet}`,
        });
        setMedia((prev) => [data.item!, ...prev]);
      }
    } finally {
      setUploading(false);
    }
  };

  const handleSave = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!editing) return;
    setSaving(true);
    try {
      const cat = categories.find((c) => c.id === editing.categoryId);
      const payload: Partial<Post> = {
        ...editing,
        categoryName: cat?.name || editing.categoryName || 'Cricket',
        categorySlug: cat?.slug || editing.categorySlug || 'ipl',
        section: cat?.parentSection === 'politics' ? 'politics' : 'cricket',
        tags: tagsInput
          .split(',')
          .map((t) => t.trim())
          .filter(Boolean),
      };
      await fetch('/api/admin/posts', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(payload),
      });
      setEditing(null);
      await loadAll();
    } finally {
      setSaving(false);
    }
  };

  const handleDelete = async (id: string) => {
    if (!confirm('Delete this story permanently?')) return;
    await fetch(`/api/admin/posts?id=${encodeURIComponent(id)}`, {
      method: 'DELETE',
    });
    await loadAll();
  };

  const filtered = posts.filter(
    (p) =>
      p.title.toLowerCase().includes(search.toLowerCase()) ||
      p.categoryName.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <AdminShell>
      <div className="space-y-6">
        <div className="flex flex-wrap items-center justify-between gap-4">
          <div>
            <h1 className="text-2xl font-extrabold text-white">
              Posts &amp; Stories
            </h1>
            <p className="text-sm text-slate-400">
              Create, edit, publish, and feature stories on the homepage.
            </p>
          </div>
          <button
            type="button"
            onClick={() => {
              setEditing({ ...EMPTY_POST });
              setTagsInput('');
            }}
            className="inline-flex items-center gap-2 rounded-xl bg-emerald-500 px-4 py-2.5 text-sm font-bold text-slate-950 hover:bg-emerald-400"
          >
            <Plus className="h-4 w-4" />
            New Story
          </button>
        </div>

        <div className="relative max-w-md">
          <Search className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-400" />
          <input
            type="text"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            placeholder="Filter stories by title or category..."
            className="w-full rounded-xl border border-white/10 bg-[#0d121b] py-2.5 pl-10 pr-4 text-sm text-white focus:border-emerald-500 focus:outline-none"
          />
        </div>

        <div className="overflow-hidden rounded-2xl border border-white/10 bg-[#0d121b]">
          <table className="w-full text-left text-sm">
            <thead className="border-b border-white/10 bg-white/5 text-xs uppercase text-slate-400">
              <tr>
                <th className="px-4 py-3">Story</th>
                <th className="px-4 py-3">Category</th>
                <th className="px-4 py-3">Placement</th>
                <th className="px-4 py-3">Status</th>
                <th className="px-4 py-3 text-right">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-white/10">
              {filtered.map((post) => (
                <tr key={post.id} className="hover:bg-white/5">
                  <td className="px-4 py-3">
                    <div className="flex items-center gap-3">
                      <img
                        src={post.coverImage}
                        alt={post.title}
                        className="h-10 w-14 rounded-lg object-cover"
                      />
                      <div className="min-w-0 max-w-xs">
                        <p className="truncate font-semibold text-white">
                          {post.title}
                        </p>
                        <p className="text-xs text-slate-400">
                          {post.formatTag} • {post.readTimeMinutes} min
                        </p>
                      </div>
                    </div>
                  </td>
                  <td className="px-4 py-3 text-slate-300">{post.categoryName}</td>
                  <td className="px-4 py-3">
                    <div className="flex flex-wrap gap-1">
                      {post.isTopStory && (
                        <span className="rounded bg-emerald-500/20 px-2 py-0.5 text-[10px] font-bold text-emerald-400">
                          TOP
                        </span>
                      )}
                      {post.isTrending && (
                        <span className="rounded bg-amber-500/20 px-2 py-0.5 text-[10px] font-bold text-amber-300">
                          TRENDING
                        </span>
                      )}
                      {post.isBestStory && (
                        <span className="rounded bg-sky-500/20 px-2 py-0.5 text-[10px] font-bold text-sky-300">
                          BEST
                        </span>
                      )}
                    </div>
                  </td>
                  <td className="px-4 py-3">
                    <span
                      className={`rounded-full px-2.5 py-0.5 text-xs font-bold ${
                        post.status === 'published'
                          ? 'bg-emerald-500/15 text-emerald-400'
                          : 'bg-slate-500/20 text-slate-300'
                      }`}
                    >
                      {post.status}
                    </span>
                  </td>
                  <td className="px-4 py-3 text-right">
                    <div className="inline-flex gap-2">
                      <button
                        type="button"
                        onClick={() => openEdit(post)}
                        className="rounded-lg border border-white/10 p-2 text-slate-300 hover:border-emerald-500 hover:text-emerald-400"
                      >
                        <Edit3 className="h-4 w-4" />
                      </button>
                      <button
                        type="button"
                        onClick={() => handleDelete(post.id)}
                        className="rounded-lg border border-white/10 p-2 text-rose-400 hover:border-rose-500"
                      >
                        <Trash2 className="h-4 w-4" />
                      </button>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      {/* Create / Edit Modal */}
      {editing && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/75 p-4 backdrop-blur-sm">
          <div className="max-h-[92vh] w-full max-w-3xl overflow-y-auto rounded-3xl border border-white/10 bg-[#0d121b] p-6">
            <div className="mb-5 flex items-center justify-between">
              <h2 className="text-xl font-extrabold text-white">
                {editing.id ? 'Edit Story' : 'Create New Story'}
              </h2>
              <button
                type="button"
                onClick={() => setEditing(null)}
                className="rounded-lg p-1.5 text-slate-400 hover:bg-white/10"
              >
                <X className="h-5 w-5" />
              </button>
            </div>

            <form onSubmit={handleSave} className="space-y-4">
              <div>
                <label className="mb-1 block text-xs font-bold uppercase text-slate-400">
                  Headline / Title
                </label>
                <input
                  required
                  type="text"
                  value={editing.title || ''}
                  onChange={(e) => setEditing({ ...editing, title: e.target.value })}
                  className="w-full rounded-xl border border-white/10 bg-white/5 px-4 py-2.5 text-sm text-white focus:border-emerald-500 focus:outline-none"
                />
              </div>

              <div className="grid gap-4 sm:grid-cols-3">
                <div>
                  <label className="mb-1 block text-xs font-bold uppercase text-slate-400">
                    Category
                  </label>
                  <select
                    value={editing.categoryId || ''}
                    onChange={(e) =>
                      setEditing({ ...editing, categoryId: e.target.value })
                    }
                    className="w-full rounded-xl border border-white/10 bg-[#131b28] px-3 py-2.5 text-sm text-white"
                  >
                    {categories.map((c) => (
                      <option key={c.id} value={c.id}>
                        {c.name}
                      </option>
                    ))}
                  </select>
                </div>

                <div>
                  <label className="mb-1 block text-xs font-bold uppercase text-slate-400">
                    Format Tag (ODI / T20 / IPL / Opinion)
                  </label>
                  <input
                    type="text"
                    value={editing.formatTag || ''}
                    onChange={(e) =>
                      setEditing({ ...editing, formatTag: e.target.value })
                    }
                    className="w-full rounded-xl border border-white/10 bg-white/5 px-3 py-2.5 text-sm text-white"
                  />
                </div>

                <div>
                  <label className="mb-1 block text-xs font-bold uppercase text-slate-400">
                    Status
                  </label>
                  <select
                    value={editing.status || 'published'}
                    onChange={(e) =>
                      setEditing({
                        ...editing,
                        status: e.target.value as 'published' | 'draft',
                      })
                    }
                    className="w-full rounded-xl border border-white/10 bg-[#131b28] px-3 py-2.5 text-sm text-white"
                  >
                    <option value="published">Published</option>
                    <option value="draft">Draft</option>
                  </select>
                </div>
              </div>

              {/* Cover Photo */}
              <div className="space-y-2 rounded-2xl border border-white/10 bg-white/5 p-4">
                <label className="block text-xs font-bold uppercase text-slate-400">
                  Cover Photo (Upload, Pick from Library, or Paste URL)
                </label>
                <div className="flex flex-wrap gap-2">
                  <input
                    type="text"
                    value={editing.coverImage || ''}
                    onChange={(e) =>
                      setEditing({ ...editing, coverImage: e.target.value })
                    }
                    placeholder="https://..."
                    className="flex-1 rounded-xl border border-white/10 bg-[#06080c] px-3 py-2 text-sm text-white"
                  />
                  <label className="inline-flex cursor-pointer items-center gap-2 rounded-xl bg-emerald-500 px-4 py-2 text-xs font-bold text-slate-950 hover:bg-emerald-400">
                    <Upload className="h-4 w-4" />
                    {uploading ? 'Uploading...' : 'Upload Photo'}
                    <input
                      type="file"
                      accept="image/*"
                      onChange={handleUploadCover}
                      className="hidden"
                    />
                  </label>
                </div>

                {media.length > 0 && (
                  <div className="flex gap-2 overflow-x-auto pt-2">
                    {media.slice(0, 8).map((m) => (
                      <button
                        key={m.id}
                        type="button"
                        onClick={() => setEditing({ ...editing, coverImage: m.url })}
                        className="shrink-0 overflow-hidden rounded-lg border border-white/10 hover:border-emerald-500"
                      >
                        <img
                          src={m.url}
                          alt={m.name}
                          className="h-12 w-16 object-cover"
                        />
                      </button>
                    ))}
                  </div>
                )}
              </div>

              <div>
                <label className="mb-1 block text-xs font-bold uppercase text-slate-400">
                  Short Excerpt
                </label>
                <textarea
                  rows={2}
                  value={editing.excerpt || ''}
                  onChange={(e) =>
                    setEditing({ ...editing, excerpt: e.target.value })
                  }
                  className="w-full rounded-xl border border-white/10 bg-white/5 px-4 py-2 text-sm text-white"
                />
              </div>

              <div>
                <div className="mb-1 flex items-center justify-between gap-2">
                  <label className="block text-xs font-bold uppercase text-slate-400">
                    Article Content (Markdown supported: ## Heading, - List, &gt; Quote, ![alt](url))
                  </label>
                  <label className="inline-flex cursor-pointer items-center gap-1.5 rounded-lg bg-white/10 px-3 py-1 text-xs font-bold text-emerald-400 hover:bg-white/20">
                    <Upload className="h-3.5 w-3.5" />
                    Insert Image into Content
                    <input
                      type="file"
                      accept="image/*"
                      onChange={handleUploadInlineImage}
                      className="hidden"
                    />
                  </label>
                </div>
                <textarea
                  rows={8}
                  value={editing.content || ''}
                  onChange={(e) =>
                    setEditing({ ...editing, content: e.target.value })
                  }
                  className="w-full rounded-xl border border-white/10 bg-white/5 px-4 py-2 text-sm text-white"
                />
              </div>

              <div className="grid gap-4 sm:grid-cols-3">
                <div>
                  <label className="mb-1 block text-xs font-bold uppercase text-slate-400">
                    Tags (comma separated)
                  </label>
                  <input
                    type="text"
                    value={tagsInput}
                    onChange={(e) => setTagsInput(e.target.value)}
                    placeholder="IPL, Rohit Sharma, Stats"
                    className="w-full rounded-xl border border-white/10 bg-white/5 px-3 py-2 text-sm text-white"
                  />
                </div>
                <div>
                  <label className="mb-1 block text-xs font-bold uppercase text-slate-400">
                    Author Name
                  </label>
                  <input
                    type="text"
                    value={editing.authorName || ''}
                    onChange={(e) =>
                      setEditing({ ...editing, authorName: e.target.value })
                    }
                    className="w-full rounded-xl border border-white/10 bg-white/5 px-3 py-2 text-sm text-white"
                  />
                </div>
                <div>
                  <label className="mb-1 block text-xs font-bold uppercase text-slate-400">
                    Read Time (min)
                  </label>
                  <input
                    type="number"
                    min={1}
                    value={editing.readTimeMinutes || 3}
                    onChange={(e) =>
                      setEditing({
                        ...editing,
                        readTimeMinutes: Number(e.target.value),
                      })
                    }
                    className="w-full rounded-xl border border-white/10 bg-white/5 px-3 py-2 text-sm text-white"
                  />
                </div>
              </div>

              <div className="flex flex-wrap gap-6 pt-1 text-sm">
                <label className="inline-flex items-center gap-2">
                  <input
                    type="checkbox"
                    checked={Boolean(editing.isTopStory)}
                    onChange={(e) =>
                      setEditing({ ...editing, isTopStory: e.target.checked })
                    }
                  />
                  <span>Hero Top Story</span>
                </label>
                <label className="inline-flex items-center gap-2">
                  <input
                    type="checkbox"
                    checked={Boolean(editing.isTrending)}
                    onChange={(e) =>
                      setEditing({ ...editing, isTrending: e.target.checked })
                    }
                  />
                  <span>Trending Now</span>
                </label>
                <label className="inline-flex items-center gap-2">
                  <input
                    type="checkbox"
                    checked={Boolean(editing.isBestStory)}
                    onChange={(e) =>
                      setEditing({ ...editing, isBestStory: e.target.checked })
                    }
                  />
                  <span>Best Stories</span>
                </label>
              </div>

              <div className="flex justify-end gap-3 pt-4">
                <button
                  type="button"
                  onClick={() => setEditing(null)}
                  className="rounded-xl border border-white/10 px-5 py-2.5 text-sm font-semibold text-slate-300"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  disabled={saving}
                  className="rounded-xl bg-emerald-500 px-6 py-2.5 text-sm font-bold text-slate-950 hover:bg-emerald-400 disabled:opacity-60"
                >
                  {saving ? 'Saving...' : 'Save Story'}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </AdminShell>
  );
}
