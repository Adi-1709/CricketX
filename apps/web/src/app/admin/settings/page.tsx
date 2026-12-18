'use client';

import { useEffect, useState } from 'react';
import { Plus, Save, Trash2, Upload } from 'lucide-react';
import type { MediaItem, SiteSettings } from '@cricketx/shared';
import { AdminShell } from '@/components/AdminShell';

export default function AdminSettingsPage() {
  const [settings, setSettings] = useState<SiteSettings | null>(null);
  const [saving, setSaving] = useState(false);
  const [savedMsg, setSavedMsg] = useState('');
  const [uploadingLogo, setUploadingLogo] = useState(false);

  useEffect(() => {
    fetch('/api/admin/settings')
      .then((r) => r.json())
      .then((data: { settings: SiteSettings }) => setSettings(data.settings));
  }, []);

  const handleUploadLogo = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file || !settings) return;
    setUploadingLogo(true);
    try {
      const fd = new FormData();
      fd.append('file', file);
      const res = await fetch('/api/admin/media', { method: 'POST', body: fd });
      const data = (await res.json()) as { item?: MediaItem };
      if (data.item) {
        setSettings({ ...settings, logoUrl: data.item.url });
      }
    } finally {
      setUploadingLogo(false);
    }
  };

  const handleUploadHeroImage = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file || !settings) return;
    setUploadingLogo(true);
    try {
      const fd = new FormData();
      fd.append('file', file);
      const res = await fetch('/api/admin/media', { method: 'POST', body: fd });
      const data = (await res.json()) as { item?: MediaItem };
      if (data.item) {
        setSettings({ ...settings, heroShowcaseImage: data.item.url });
      }
    } finally {
      setUploadingLogo(false);
    }
  };

  const handleSave = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!settings) return;
    setSaving(true);
    setSavedMsg('');
    try {
      await fetch('/api/admin/settings', {
        method: 'PUT',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(settings),
      });
      setSavedMsg('Settings saved! Changes are live on port 3000.');
      setTimeout(() => setSavedMsg(''), 3000);
    } finally {
      setSaving(false);
    }
  };

  if (!settings) {
    return (
      <AdminShell>
        <p className="text-sm text-slate-400">Loading settings...</p>
      </AdminShell>
    );
  }

  return (
    <AdminShell>
      <form onSubmit={handleSave} className="space-y-8">
        <div className="flex flex-wrap items-center justify-between gap-4">
          <div>
            <h1 className="text-2xl font-extrabold text-white">
              Site Settings, Branding &amp; Stats
            </h1>
            <p className="text-sm text-slate-400">
              Update site name, upload your logo, edit community stats, and manage partners.
            </p>
          </div>
          <button
            type="submit"
            disabled={saving}
            className="inline-flex items-center gap-2 rounded-xl bg-emerald-500 px-6 py-2.5 text-sm font-bold text-slate-950 hover:bg-emerald-400"
          >
            <Save className="h-4 w-4" />
            {saving ? 'Saving...' : 'Save All Settings'}
          </button>
        </div>

        {savedMsg && (
          <div className="rounded-xl border border-emerald-500/30 bg-emerald-500/10 px-4 py-3 text-sm font-semibold text-emerald-400">
            {savedMsg}
          </div>
        )}

        {/* Branding */}
        <section className="space-y-4 rounded-2xl border border-white/10 bg-[#0d121b] p-6">
          <h2 className="text-lg font-bold text-white">Branding &amp; Identity</h2>
          <div className="grid gap-4 sm:grid-cols-2">
            <div>
              <label className="mb-1 block text-xs font-bold uppercase text-slate-400">
                Website Name
              </label>
              <input
                type="text"
                value={settings.siteName}
                onChange={(e) =>
                  setSettings({ ...settings, siteName: e.target.value })
                }
                className="w-full rounded-xl border border-white/10 bg-white/5 px-4 py-2.5 text-sm text-white"
              />
            </div>
            <div>
              <label className="mb-1 block text-xs font-bold uppercase text-slate-400">
                Ticker Badge Text
              </label>
              <input
                type="text"
                value={settings.tickerBadgeText}
                onChange={(e) =>
                  setSettings({ ...settings, tickerBadgeText: e.target.value })
                }
                className="w-full rounded-xl border border-white/10 bg-white/5 px-4 py-2.5 text-sm text-white"
              />
            </div>
          </div>

          <div>
            <label className="mb-1 block text-xs font-bold uppercase text-slate-400">
              Logo (Upload Logo or Paste URL)
            </label>
            <div className="flex flex-wrap items-center gap-3">
              <input
                type="text"
                value={settings.logoUrl}
                onChange={(e) =>
                  setSettings({ ...settings, logoUrl: e.target.value })
                }
                placeholder="Leave blank for CX badge, or paste/upload logo..."
                className="flex-1 rounded-xl border border-white/10 bg-white/5 px-4 py-2.5 text-sm text-white"
              />
              <label className="inline-flex cursor-pointer items-center gap-2 rounded-xl bg-white/10 px-4 py-2.5 text-xs font-bold text-white hover:bg-white/20">
                <Upload className="h-4 w-4 text-emerald-400" />
                {uploadingLogo ? 'Uploading...' : 'Upload Logo'}
                <input
                  type="file"
                  accept="image/*"
                  onChange={handleUploadLogo}
                  className="hidden"
                />
              </label>
            </div>
          </div>

          <div>
            <label className="mb-1 block text-xs font-bold uppercase text-slate-400">
              Homepage Hero Centerpiece Photo (Upload or Paste URL)
            </label>
            <div className="flex flex-wrap items-center gap-3">
              <input
                type="text"
                value={settings.heroShowcaseImage || ''}
                onChange={(e) =>
                  setSettings({ ...settings, heroShowcaseImage: e.target.value })
                }
                placeholder="Default cricket stadium photo, or upload/paste URL..."
                className="flex-1 rounded-xl border border-white/10 bg-white/5 px-4 py-2.5 text-sm text-white"
              />
              <label className="inline-flex cursor-pointer items-center gap-2 rounded-xl bg-white/10 px-4 py-2.5 text-xs font-bold text-white hover:bg-white/20">
                <Upload className="h-4 w-4 text-emerald-400" />
                Upload Hero Photo
                <input
                  type="file"
                  accept="image/*"
                  onChange={handleUploadHeroImage}
                  className="hidden"
                />
              </label>
            </div>
          </div>

          <div>
            <label className="mb-1 block text-xs font-bold uppercase text-slate-400">
              Tagline
            </label>
            <input
              type="text"
              value={settings.tagline}
              onChange={(e) =>
                setSettings({ ...settings, tagline: e.target.value })
              }
              className="w-full rounded-xl border border-white/10 bg-white/5 px-4 py-2.5 text-sm text-white"
            />
          </div>

          <div>
            <label className="mb-1 block text-xs font-bold uppercase text-slate-400">
              Homepage About Summary
            </label>
            <textarea
              rows={3}
              value={settings.aboutSummary}
              onChange={(e) =>
                setSettings({ ...settings, aboutSummary: e.target.value })
              }
              className="w-full rounded-xl border border-white/10 bg-white/5 px-4 py-2.5 text-sm text-white"
            />
          </div>

          <div className="grid gap-4 sm:grid-cols-2">
            <div>
              <label className="mb-1 block text-xs font-bold uppercase text-slate-400">
                Contact Email
              </label>
              <input
                type="email"
                value={settings.contactEmail}
                onChange={(e) =>
                  setSettings({ ...settings, contactEmail: e.target.value })
                }
                className="w-full rounded-xl border border-white/10 bg-white/5 px-4 py-2.5 text-sm text-white"
              />
            </div>
            <div>
              <label className="mb-1 block text-xs font-bold uppercase text-slate-400">
                Legal Email
              </label>
              <input
                type="email"
                value={settings.legalEmail}
                onChange={(e) =>
                  setSettings({ ...settings, legalEmail: e.target.value })
                }
                className="w-full rounded-xl border border-white/10 bg-white/5 px-4 py-2.5 text-sm text-white"
              />
            </div>
          </div>
        </section>

        {/* Growth Stats */}
        <section className="space-y-4 rounded-2xl border border-white/10 bg-[#0d121b] p-6">
          <div className="flex items-center justify-between">
            <h2 className="text-lg font-bold text-white">By the Numbers (Growth Stats)</h2>
            <button
              type="button"
              onClick={() =>
                setSettings({
                  ...settings,
                  growthStats: [
                    ...settings.growthStats,
                    { id: `gr-${Date.now()}`, label: 'New Metric', value: '1M+' },
                  ],
                })
              }
              className="inline-flex items-center gap-1 rounded-lg bg-white/10 px-3 py-1.5 text-xs font-bold text-white"
            >
              <Plus className="h-3.5 w-3.5" /> Add Stat
            </button>
          </div>
          <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
            {settings.growthStats.map((g, idx) => (
              <div key={g.id} className="flex items-center gap-2 rounded-xl border border-white/10 bg-white/5 p-3">
                <input
                  type="text"
                  value={g.value}
                  onChange={(e) => {
                    const next = [...settings.growthStats];
                    next[idx] = { ...g, value: e.target.value };
                    setSettings({ ...settings, growthStats: next });
                  }}
                  className="w-24 rounded-lg border border-white/10 bg-[#06080c] px-2 py-1.5 text-sm font-bold text-emerald-400"
                />
                <input
                  type="text"
                  value={g.label}
                  onChange={(e) => {
                    const next = [...settings.growthStats];
                    next[idx] = { ...g, label: e.target.value };
                    setSettings({ ...settings, growthStats: next });
                  }}
                  className="flex-1 rounded-lg border border-white/10 bg-[#06080c] px-2 py-1.5 text-sm text-white"
                />
                <button
                  type="button"
                  onClick={() =>
                    setSettings({
                      ...settings,
                      growthStats: settings.growthStats.filter((x) => x.id !== g.id),
                    })
                  }
                  className="text-rose-400"
                >
                  <Trash2 className="h-4 w-4" />
                </button>
              </div>
            ))}
          </div>
        </section>

        {/* Partners */}
        <section className="space-y-4 rounded-2xl border border-white/10 bg-[#0d121b] p-6">
          <div className="flex items-center justify-between">
            <h2 className="text-lg font-bold text-white">Partners / Collaborated With</h2>
            <button
              type="button"
              onClick={() =>
                setSettings({
                  ...settings,
                  partners: [
                    ...settings.partners,
                    { id: `pt-${Date.now()}`, name: 'New Partner', websiteUrl: '#' },
                  ],
                })
              }
              className="inline-flex items-center gap-1 rounded-lg bg-white/10 px-3 py-1.5 text-xs font-bold text-white"
            >
              <Plus className="h-3.5 w-3.5" /> Add Partner
            </button>
          </div>
          <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
            {settings.partners.map((pt, idx) => (
              <div key={pt.id} className="space-y-2 rounded-xl border border-white/10 bg-white/5 p-3">
                <div className="flex items-center gap-2">
                  <input
                    type="text"
                    value={pt.name}
                    onChange={(e) => {
                      const next = [...settings.partners];
                      next[idx] = { ...pt, name: e.target.value };
                      setSettings({ ...settings, partners: next });
                    }}
                    placeholder="Partner name"
                    className="flex-1 rounded-lg border border-white/10 bg-[#06080c] px-3 py-1.5 text-sm text-white"
                  />
                  <button
                    type="button"
                    onClick={() =>
                      setSettings({
                        ...settings,
                        partners: settings.partners.filter((x) => x.id !== pt.id),
                      })
                    }
                    className="text-rose-400"
                  >
                    <Trash2 className="h-4 w-4" />
                  </button>
                </div>
                <input
                  type="text"
                  value={pt.logoUrl || ''}
                  onChange={(e) => {
                    const next = [...settings.partners];
                    next[idx] = { ...pt, logoUrl: e.target.value };
                    setSettings({ ...settings, partners: next });
                  }}
                  placeholder="Optional logo URL (from Media Library)"
                  className="w-full rounded-lg border border-white/10 bg-[#06080c] px-3 py-1.5 text-xs text-slate-300"
                />
              </div>
            ))}
          </div>
        </section>
      </form>
    </AdminShell>
  );
}
