'use client';

import Link from 'next/link';
import { usePathname, useRouter } from 'next/navigation';
import {
  ExternalLink,
  FileText,
  FolderKanban,
  Image as ImageIcon,
  Inbox,
  LayoutDashboard,
  LogOut,
  Newspaper,
  Radio,
  Settings,
} from 'lucide-react';

const NAV = [
  { href: '/admin', label: 'Dashboard', icon: LayoutDashboard },
  { href: '/admin/posts', label: 'Posts & Stories', icon: Newspaper },
  { href: '/admin/media', label: 'Photos & Media', icon: ImageIcon },
  { href: '/admin/ticker', label: 'Breaking Ticker', icon: Radio },
  { href: '/admin/categories', label: 'Categories', icon: FolderKanban },
  { href: '/admin/pages', label: 'Pages & Policies', icon: FileText },
  { href: '/admin/settings', label: 'Settings & Stats', icon: Settings },
  { href: '/admin/inbox', label: 'Inbox & Comments', icon: Inbox },
];

export function AdminShell({ children }: { children: React.ReactNode }) {
  const pathname = usePathname();
  const router = useRouter();

  const handleLogout = async () => {
    await fetch('/api/auth/logout', { method: 'POST' });
    router.push('/admin/login');
    router.refresh();
  };

  return (
    <div className="flex min-h-screen bg-[#06080c] text-slate-100">
      <aside className="hidden w-64 shrink-0 flex-col border-r border-white/10 bg-[#0b1018] p-4 md:flex">
        <div className="mb-6 flex items-center gap-3 px-2">
          <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-gradient-to-br from-emerald-500 to-teal-600 font-black text-white">
            CX
          </div>
          <div>
            <p className="text-sm font-extrabold tracking-tight text-white">
              CricketX CMS
            </p>
            <p className="text-[11px] text-emerald-400">Admin Console (/admin)</p>
          </div>
        </div>

        <nav className="flex-1 space-y-1">
          {NAV.map((item) => {
            const Icon = item.icon;
            const active = pathname === item.href;
            return (
              <Link
                key={item.href}
                href={item.href}
                className={`flex items-center gap-3 rounded-xl px-3 py-2.5 text-sm font-semibold transition ${
                  active
                    ? 'bg-emerald-500 text-slate-950 shadow-lg shadow-emerald-500/20'
                    : 'text-slate-300 hover:bg-white/5 hover:text-white'
                }`}
              >
                <Icon className="h-4 w-4" />
                {item.label}
              </Link>
            );
          })}
        </nav>

        <div className="space-y-2 border-t border-white/10 pt-4">
          <Link
            href="/"
            target="_blank"
            className="flex items-center justify-between rounded-xl border border-white/10 bg-white/5 px-3 py-2.5 text-xs font-semibold text-slate-200 transition hover:border-emerald-500/50"
          >
            <span>Open Main Site</span>
            <ExternalLink className="h-3.5 w-3.5 text-emerald-400" />
          </Link>
          <button
            type="button"
            onClick={handleLogout}
            className="flex w-full items-center gap-2 rounded-xl px-3 py-2.5 text-xs font-semibold text-rose-400 transition hover:bg-rose-500/10"
          >
            <LogOut className="h-4 w-4" />
            Sign Out
          </button>
        </div>
      </aside>

      <div className="flex-1 min-w-0">
        <div className="flex items-center justify-between border-b border-white/10 bg-[#0b1018] px-4 py-3 md:hidden">
          <span className="font-extrabold text-white">CricketX Admin</span>
          <div className="flex items-center gap-2 overflow-x-auto">
            {NAV.slice(0, 5).map((n) => (
              <Link
                key={n.href}
                href={n.href}
                className={`rounded-lg px-2.5 py-1 text-xs font-semibold ${
                  pathname === n.href
                    ? 'bg-emerald-500 text-slate-950'
                    : 'bg-white/5 text-slate-300'
                }`}
              >
                {n.label.split(' ')[0]}
              </Link>
            ))}
          </div>
        </div>
        <main className="mx-auto max-w-6xl p-6 sm:p-8">{children}</main>
      </div>
    </div>
  );
}
