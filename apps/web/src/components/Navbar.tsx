'use client';

import { useEffect, useState } from 'react';
import Link from 'next/link';
import { usePathname, useRouter } from 'next/navigation';
import {
  ArrowRight,
  ChevronDown,
  Compass,
  Flame,
  Menu,
  Moon,
  Search,
  Sun,
  X,
} from 'lucide-react';
import type { Category, SiteSettings } from '@cricketx/shared';
import { useTheme } from './ThemeProvider';

interface SearchResult {
  id: string;
  title: string;
  slug: string;
  categoryName: string;
  formatTag: string;
  publishedAt: string;
}

export function Navbar({
  settings,
  categories,
}: {
  settings: SiteSettings;
  categories: Category[];
}) {
  const { theme, toggleTheme } = useTheme();
  const pathname = usePathname();
  const router = useRouter();
  const [mobileOpen, setMobileOpen] = useState(false);
  const [searchOpen, setSearchOpen] = useState(false);
  const [query, setQuery] = useState('');
  const [results, setResults] = useState<SearchResult[]>([]);
  const [loadingSearch, setLoadingSearch] = useState(false);

  const cricketCats = categories.filter((c) => c.parentSection === 'cricket');

  const navClass = (active: boolean) =>
    `inline-flex h-9 items-center gap-1 rounded-full px-3.5 text-sm font-semibold transition outline-none ${
      active
        ? 'bg-[var(--fg)] text-[var(--bg)]'
        : 'text-[var(--muted)] hover:bg-[var(--surface-2)] hover:text-[var(--fg)]'
    }`;

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === 'k') {
        e.preventDefault();
        setSearchOpen((v) => !v);
      }
      if (e.key === 'Escape') {
        setSearchOpen(false);
        setMobileOpen(false);
      }
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, []);

  useEffect(() => {
    if (!searchOpen) return;
    const timer = setTimeout(async () => {
      setLoadingSearch(true);
      try {
        const res = await fetch(`/api/search?q=${encodeURIComponent(query)}`);
        const data = (await res.json()) as { results: SearchResult[] };
        setResults(data.results || []);
      } catch {
        setResults([]);
      } finally {
        setLoadingSearch(false);
      }
    }, 180);
    return () => clearTimeout(timer);
  }, [query, searchOpen]);

  const handleSearchSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setSearchOpen(false);
    router.push(`/search?q=${encodeURIComponent(query)}`);
  };

  const brandName = settings.siteName || 'CricketX';
  const isCricketX = brandName.toLowerCase() === 'cricketx';

  return (
    <>
      <header className="sticky top-0 z-40 border-b border-[var(--border)] bg-[var(--bg)]/80 backdrop-blur-xl supports-[backdrop-filter]:bg-[var(--bg)]/65">
        <div className="relative mx-auto flex h-14 max-w-7xl items-center justify-between gap-2 px-3 sm:px-6 lg:h-16">
          {/* Mobile menu trigger */}
          <button
            type="button"
            onClick={() => setMobileOpen((v) => !v)}
            aria-label="Open menu"
            aria-expanded={mobileOpen}
            className="inline-flex h-10 w-10 items-center justify-center rounded-full hover:bg-[var(--surface)] lg:hidden"
          >
            {mobileOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>

          {/* Brand */}
          <Link
            href="/"
            aria-label={`${brandName} home`}
            className="absolute left-1/2 -translate-x-1/2 rounded-lg lg:static lg:translate-x-0"
          >
            <span className="inline-flex items-center gap-2.5">
              {settings.logoUrl ? (
                <img
                  src={settings.logoUrl}
                  alt={brandName}
                  className="h-8 w-8 rounded-[22%] object-cover lg:h-9 lg:w-9"
                />
              ) : (
                <span
                  className="relative inline-flex h-8 w-8 aspect-square shrink-0 items-center justify-center overflow-hidden rounded-[22%] bg-[var(--brand)] font-display text-xs font-black tracking-tighter text-white lg:h-9 lg:w-9 lg:text-sm"
                  style={{
                    backgroundImage:
                      'radial-gradient(120% 90% at 30% 15%, rgb(255 255 255 / 0.24), transparent 55%), linear-gradient(160deg, transparent, rgb(0 0 0 / 0.28))',
                  }}
                >
                  CX
                </span>
              )}
              <span className="font-display text-[0.95rem] font-extrabold tracking-tight whitespace-nowrap text-[var(--fg)] lg:text-lg">
                {isCricketX ? (
                  <>
                    CRICKET <span className="text-[var(--muted)]">X</span>
                  </>
                ) : (
                  brandName.toUpperCase()
                )}
              </span>
            </span>
          </Link>

          {/* Desktop Navigation */}
          <nav aria-label="Main" className="ml-6 hidden items-center gap-0.5 lg:flex xl:ml-8 xl:gap-1">
            <Link href="/" className={navClass(pathname === '/')}>
              Home
            </Link>

            <div className="relative group">
              <Link
                href="/cricket"
                className={navClass(
                  pathname === '/cricket' || pathname.startsWith('/category/')
                )}
              >
                Cricket
                <ChevronDown className="h-3.5 w-3.5 opacity-60 transition-transform group-hover:rotate-180" />
              </Link>
              <div className="invisible absolute left-0 top-full pt-2 opacity-0 transition-all duration-150 group-hover:visible group-hover:opacity-100">
                <div className="w-60 rounded-2xl border border-[var(--border)] bg-[var(--surface)] p-1.5 shadow-xl">
                  <Link
                    href="/cricket"
                    className="block rounded-xl px-3 py-2 text-sm font-bold text-[var(--brand-text)] hover:bg-[var(--surface-2)]"
                  >
                    All Cricket
                  </Link>
                  {cricketCats.map((c) => (
                    <Link
                      key={c.id}
                      href={`/category/${c.slug}`}
                      className="block rounded-xl px-3 py-2 text-sm font-medium text-[var(--fg)] hover:bg-[var(--surface-2)]"
                    >
                      {c.name}
                    </Link>
                  ))}
                </div>
              </div>
            </div>

            <Link href="/politics" className={navClass(pathname === '/politics')}>
              Politics
            </Link>

            <div className="relative group">
              <button
                type="button"
                className={navClass(
                  pathname === '/best-stories' ||
                    pathname === '/blog' ||
                    pathname === '/search'
                )}
              >
                Browse
                <ChevronDown className="h-3.5 w-3.5 opacity-60 transition-transform group-hover:rotate-180" />
              </button>
              <div className="invisible absolute left-0 top-full pt-2 opacity-0 transition-all duration-150 group-hover:visible group-hover:opacity-100">
                <div className="w-52 rounded-2xl border border-[var(--border)] bg-[var(--surface)] p-1.5 shadow-xl">
                  <Link
                    href="/search?sort=trending"
                    className="block rounded-xl px-3 py-2 text-sm font-medium text-[var(--fg)] hover:bg-[var(--surface-2)]"
                  >
                    Trending Now
                  </Link>
                  <Link
                    href="/best-stories"
                    className="block rounded-xl px-3 py-2 text-sm font-medium text-[var(--fg)] hover:bg-[var(--surface-2)]"
                  >
                    Best Stories
                  </Link>
                  <Link
                    href="/blog"
                    className="block rounded-xl px-3 py-2 text-sm font-medium text-[var(--fg)] hover:bg-[var(--surface-2)]"
                  >
                    All Categories
                  </Link>
                  <Link
                    href="/feedback"
                    className="block rounded-xl px-3 py-2 text-sm font-medium text-[var(--fg)] hover:bg-[var(--surface-2)]"
                  >
                    Feedback
                  </Link>
                </div>
              </div>
            </div>

            <Link href="/about" className={navClass(pathname === '/about')}>
              About
            </Link>
            <Link href="/contact" className={navClass(pathname === '/contact')}>
              Contact
            </Link>
          </nav>

          {/* Right Controls */}
          <div className="ml-auto flex items-center gap-2">
            <button
              type="button"
              onClick={() => setSearchOpen(true)}
              className="hidden sm:inline-flex h-9 items-center gap-2.5 rounded-full border border-[var(--border)] bg-[var(--surface)] px-3.5 text-sm text-[var(--muted)] transition hover:text-[var(--fg)]"
            >
              <Search className="h-3.5 w-3.5" />
              <span>Search stories…</span>
              <kbd className="rounded bg-[var(--surface-2)] px-1.5 py-0.5 text-[10px] font-bold text-[var(--muted)]">
                Ctrl K
              </kbd>
            </button>

            <button
              type="button"
              onClick={() => setSearchOpen(true)}
              aria-label="Search"
              className="inline-flex sm:hidden h-9 w-9 items-center justify-center rounded-full border border-[var(--border)] bg-[var(--surface)] text-[var(--fg)]"
            >
              <Search className="h-4 w-4" />
            </button>

            <button
              type="button"
              onClick={toggleTheme}
              aria-label="Toggle theme"
              className="inline-flex h-9 w-9 items-center justify-center rounded-full border border-[var(--border)] bg-[var(--surface)] text-[var(--fg)] transition hover:bg-[var(--surface-2)]"
            >
              {theme === 'dark' ? (
                <Sun className="h-4 w-4" />
              ) : (
                <Moon className="h-4 w-4" />
              )}
            </button>
          </div>
        </div>

        {/* Mobile Drawer */}
        {mobileOpen && (
          <div className="border-t border-[var(--border)] bg-[var(--surface)] px-4 py-4 lg:hidden">
            <div className="grid grid-cols-2 gap-2">
              <Link
                href="/"
                onClick={() => setMobileOpen(false)}
                className="rounded-xl bg-[var(--surface-2)] px-3 py-2.5 text-sm font-semibold"
              >
                Home
              </Link>
              <Link
                href="/cricket"
                onClick={() => setMobileOpen(false)}
                className="rounded-xl bg-[var(--surface-2)] px-3 py-2.5 text-sm font-semibold"
              >
                All Cricket
              </Link>
              <Link
                href="/search?sort=trending"
                onClick={() => setMobileOpen(false)}
                className="rounded-xl bg-[var(--surface-2)] px-3 py-2.5 text-sm font-semibold"
              >
                Trending
              </Link>
              <Link
                href="/politics"
                onClick={() => setMobileOpen(false)}
                className="rounded-xl bg-[var(--surface-2)] px-3 py-2.5 text-sm font-semibold"
              >
                Politics
              </Link>
              <Link
                href="/best-stories"
                onClick={() => setMobileOpen(false)}
                className="rounded-xl bg-[var(--surface-2)] px-3 py-2.5 text-sm font-semibold"
              >
                Best Stories
              </Link>
              <Link
                href="/about"
                onClick={() => setMobileOpen(false)}
                className="rounded-xl bg-[var(--surface-2)] px-3 py-2.5 text-sm font-semibold"
              >
                About
              </Link>
              <Link
                href="/contact"
                onClick={() => setMobileOpen(false)}
                className="rounded-xl bg-[var(--surface-2)] px-3 py-2.5 text-sm font-semibold"
              >
                Contact
              </Link>
              <Link
                href="/blog"
                onClick={() => setMobileOpen(false)}
                className="rounded-xl bg-[var(--surface-2)] px-3 py-2.5 text-sm font-semibold"
              >
                Categories
              </Link>
            </div>
            <div className="mt-3 flex flex-wrap gap-1.5">
              {cricketCats.map((c) => (
                <Link
                  key={c.id}
                  href={`/category/${c.slug}`}
                  onClick={() => setMobileOpen(false)}
                  className="rounded-full border border-[var(--border)] px-3 py-1 text-xs font-medium"
                >
                  {c.name}
                </Link>
              ))}
            </div>
          </div>
        )}
      </header>

      {/* Ctrl+K Search Modal */}
      {searchOpen && (
        <div
          className="fixed inset-0 z-50 flex items-start justify-center bg-black/60 p-4 pt-20 backdrop-blur-sm"
          onClick={() => setSearchOpen(false)}
        >
          <div
            className="w-full max-w-xl overflow-hidden rounded-2xl border border-[var(--border)] bg-[var(--surface)] shadow-2xl"
            onClick={(e) => e.stopPropagation()}
          >
            <form
              onSubmit={handleSearchSubmit}
              className="flex items-center gap-3 border-b border-[var(--border)] px-4 py-3"
            >
              <Search className="h-4 w-4 text-[var(--brand-text)]" />
              <input
                autoFocus
                type="text"
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder="Search cricket stories, IPL, players, stats, politics..."
                className="w-full bg-transparent text-sm text-[var(--fg)] placeholder:text-[var(--muted)] focus:outline-none"
              />
              <button
                type="button"
                onClick={() => setSearchOpen(false)}
                className="rounded-lg px-2 py-1 text-xs font-semibold text-[var(--muted)] hover:text-[var(--fg)]"
              >
                ESC
              </button>
            </form>

            <div className="max-h-96 overflow-y-auto p-2">
              {loadingSearch ? (
                <p className="p-4 text-center text-sm text-[var(--muted)]">
                  Searching...
                </p>
              ) : results.length === 0 ? (
                <p className="p-4 text-center text-sm text-[var(--muted)]">
                  No stories found for &ldquo;{query}&rdquo;
                </p>
              ) : (
                <div className="space-y-1">
                  {results.map((r) => (
                    <Link
                      key={r.id}
                      href={`/posts/${r.slug}`}
                      onClick={() => setSearchOpen(false)}
                      className="flex items-center justify-between gap-3 rounded-xl px-3 py-2.5 transition hover:bg-[var(--surface-2)]"
                    >
                      <div className="min-w-0">
                        <div className="flex items-center gap-2 text-[11px] font-semibold uppercase tracking-wider text-[var(--brand-text)]">
                          <span>{r.categoryName}</span>
                          <span>•</span>
                          <span>{r.formatTag}</span>
                        </div>
                        <p className="truncate text-sm font-semibold text-[var(--fg)]">
                          {r.title}
                        </p>
                      </div>
                      <ArrowRight className="h-4 w-4 shrink-0 text-[var(--muted)]" />
                    </Link>
                  ))}
                </div>
              )}
            </div>

            <div className="flex items-center justify-between border-t border-[var(--border)] bg-[var(--surface-2)] px-4 py-2.5 text-xs text-[var(--muted)]">
              <span>Press Enter for full search results</span>
              <Link
                href="/search?sort=trending"
                onClick={() => setSearchOpen(false)}
                className="font-semibold text-[var(--brand-text)] hover:underline"
              >
                View Trending →
              </Link>
            </div>
          </div>
        </div>
      )}

      {/* Mobile Bottom Quick Bar */}
      <div className="fixed bottom-0 left-0 right-0 z-40 grid grid-cols-4 border-t border-[var(--border)] bg-[var(--bg)]/95 py-1.5 backdrop-blur-lg lg:hidden">
        <Link
          href="/cricket"
          className="flex flex-col items-center gap-0.5 py-1 text-[11px] font-semibold text-[var(--muted)]"
        >
          <Compass className="h-4 w-4" />
          <span>Explore</span>
        </Link>
        <button
          type="button"
          onClick={() => setSearchOpen(true)}
          className="flex flex-col items-center gap-0.5 py-1 text-[11px] font-semibold text-[var(--muted)]"
        >
          <Search className="h-4 w-4" />
          <span>Search</span>
        </button>
        <Link
          href="/search?sort=trending"
          className="flex flex-col items-center gap-0.5 py-1 text-[11px] font-semibold text-[var(--muted)]"
        >
          <Flame className="h-4 w-4" />
          <span>Trending</span>
        </Link>
        <button
          type="button"
          onClick={() => setMobileOpen((v) => !v)}
          className="flex flex-col items-center gap-0.5 py-1 text-[11px] font-semibold text-[var(--muted)]"
        >
          <Menu className="h-4 w-4" />
          <span>Menu</span>
        </button>
      </div>
    </>
  );
}
