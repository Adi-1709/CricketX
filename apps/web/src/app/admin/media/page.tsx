'use client';

import { useEffect, useState } from 'react';
import { Check, Copy, Trash2, Upload } from 'lucide-react';
import type { MediaItem } from '@cricketx/shared';
import { AdminShell } from '@/components/AdminShell';

export default function AdminMediaPage() {
  const [media, setMedia] = useState<MediaItem[]>([]);
  const [uploading, setUploading] = useState(false);
  const [copiedId, setCopiedId] = useState<string | null>(null);

  const loadMedia = async () => {
    const res = await fetch('/api/admin/media');
    const data = (await res.json()) as { media: MediaItem[] };
    setMedia(data.media || []);
  };

  useEffect(() => {
    void loadMedia();
  }, []);

  const handleUpload = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const files = e.target.files;
    if (!files?.length) return;
    setUploading(true);
    try {
      for (const file of Array.from(files)) {
        const fd = new FormData();
        fd.append('file', file);
        await fetch('/api/admin/media', { method: 'POST', body: fd });
      }
      await loadMedia();
    } finally {
      setUploading(false);
    }
  };

  const handleCopy = async (id: string, url: string) => {
    await navigator.clipboard.writeText(url);
    setCopiedId(id);
    setTimeout(() => setCopiedId(null), 1500);
  };

  const handleDelete = async (id: string) => {
    if (!confirm('Remove this media item?')) return;
    await fetch(`/api/admin/media?id=${encodeURIComponent(id)}`, {
      method: 'DELETE',
    });
    await loadMedia();
  };

  return (
    <AdminShell>
      <div className="space-y-6">
        <div className="flex flex-wrap items-center justify-between gap-4">
          <div>
            <h1 className="text-2xl font-extrabold text-white">
              Photos &amp; Media Library
            </h1>
            <p className="text-sm text-slate-400">
              Upload photos for articles, logos, and banners (Firebase Storage or local uploads).
            </p>
          </div>
          <label className="inline-flex cursor-pointer items-center gap-2 rounded-xl bg-emerald-500 px-5 py-2.5 text-sm font-bold text-slate-950 hover:bg-emerald-400">
            <Upload className="h-4 w-4" />
            {uploading ? 'Uploading...' : 'Upload Photos'}
            <input
              type="file"
              accept="image/*"
              multiple
              onChange={handleUpload}
              className="hidden"
            />
          </label>
        </div>

        <div className="grid gap-4 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4">
          {media.map((item) => (
            <div
              key={item.id}
              className="overflow-hidden rounded-2xl border border-white/10 bg-[#0d121b]"
            >
              <img
                src={item.url}
                alt={item.name}
                className="aspect-[16/10] w-full object-cover"
              />
              <div className="space-y-2 p-3">
                <p className="truncate text-xs font-semibold text-white">
                  {item.name}
                </p>
                <div className="flex items-center justify-between gap-2">
                  <button
                    type="button"
                    onClick={() => handleCopy(item.id, item.url)}
                    className="inline-flex flex-1 items-center justify-center gap-1.5 rounded-lg border border-white/10 py-1.5 text-xs font-semibold text-slate-300 hover:border-emerald-500"
                  >
                    {copiedId === item.id ? (
                      <>
                        <Check className="h-3.5 w-3.5 text-emerald-400" />
                        Copied
                      </>
                    ) : (
                      <>
                        <Copy className="h-3.5 w-3.5" />
                        Copy URL
                      </>
                    )}
                  </button>
                  <button
                    type="button"
                    onClick={() => handleDelete(item.id)}
                    className="rounded-lg border border-white/10 p-1.5 text-rose-400 hover:border-rose-500"
                  >
                    <Trash2 className="h-3.5 w-3.5" />
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </AdminShell>
  );
}
