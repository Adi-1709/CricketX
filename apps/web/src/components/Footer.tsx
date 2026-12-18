import Link from 'next/link';
import type { Category, SiteSettings } from '@cricketx/shared';

export function Footer({
  settings,
  categories,
}: {
  settings: SiteSettings;
  categories: Category[];
}) {
  const brandName = settings.siteName || 'CricketX';
  const isCricketX = brandName.toLowerCase() === 'cricketx';

  return (
    <footer className="mt-16 border-t border-[var(--border)] bg-[var(--surface)]">
      <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8">
        <div className="grid gap-10 md:grid-cols-2 lg:grid-cols-4">
          <div className="space-y-4">
            <div className="flex items-center gap-2.5">
              {settings.logoUrl ? (
                <img
                  src={settings.logoUrl}
                  alt={brandName}
                  className="h-9 w-9 rounded-[22%] object-cover"
                />
              ) : (
                <span
                  className="inline-flex h-9 w-9 items-center justify-center rounded-[22%] bg-[var(--brand)] font-display text-sm font-black text-white"
                  style={{
                    backgroundImage:
                      'radial-gradient(120% 90% at 30% 15%, rgb(255 255 255 / 0.24), transparent 55%), linear-gradient(160deg, transparent, rgb(0 0 0 / 0.28))',
                  }}
                >
                  CX
                </span>
              )}
              <span className="font-display text-lg font-extrabold tracking-tight text-[var(--fg)]">
                {isCricketX ? (
                  <>
                    CRICKET <span className="text-[var(--muted)]">X</span>
                  </>
                ) : (
                  brandName.toUpperCase()
                )}
              </span>
            </div>
            <p className="text-sm leading-relaxed text-[var(--muted)]">
              {settings.tagline}
            </p>
            <div className="flex flex-wrap gap-2">
              {settings.socialStats.map((s) => (
                <a
                  key={s.id}
                  href={s.url}
                  target="_blank"
                  rel="noreferrer"
                  className="rounded-lg border border-[var(--border)] px-2.5 py-1 text-xs font-semibold text-[var(--muted)] transition hover:text-[var(--fg)]"
                >
                  {s.platform}
                </a>
              ))}
            </div>
          </div>

          <div>
            <h4 className="font-display text-xs font-bold uppercase tracking-[0.16em] text-[var(--fg)]">
              Cricket &amp; News
            </h4>
            <ul className="mt-4 space-y-2.5 text-sm text-[var(--muted)]">
              <li>
                <Link href="/cricket" className="hover:text-[var(--fg)]">
                  All Cricket
                </Link>
              </li>
              {categories.slice(0, 5).map((c) => (
                <li key={c.id}>
                  <Link href={`/category/${c.slug}`} className="hover:text-[var(--fg)]">
                    {c.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h4 className="font-display text-xs font-bold uppercase tracking-[0.16em] text-[var(--fg)]">
              Explore
            </h4>
            <ul className="mt-4 space-y-2.5 text-sm text-[var(--muted)]">
              <li>
                <Link href="/search?sort=trending" className="hover:text-[var(--fg)]">
                  Trending Now
                </Link>
              </li>
              <li>
                <Link href="/best-stories" className="hover:text-[var(--fg)]">
                  Best Stories
                </Link>
              </li>
              <li>
                <Link href="/blog" className="hover:text-[var(--fg)]">
                  All Categories
                </Link>
              </li>
              <li>
                <Link href="/about" className="hover:text-[var(--fg)]">
                  About Us
                </Link>
              </li>
              <li>
                <Link href="/contact?type=work" className="hover:text-[var(--fg)]">
                  Work With Us
                </Link>
              </li>
              <li>
                <Link href="/feedback" className="hover:text-[var(--fg)]">
                  Feedback
                </Link>
              </li>
            </ul>
          </div>

          <div>
            <h4 className="font-display text-xs font-bold uppercase tracking-[0.16em] text-[var(--fg)]">
              Policies &amp; Legal
            </h4>
            <ul className="mt-4 space-y-2.5 text-sm text-[var(--muted)]">
              <li>
                <Link href="/editorial-policy" className="hover:text-[var(--fg)]">
                  Editorial Policy
                </Link>
              </li>
              <li>
                <Link href="/fact-check-policy" className="hover:text-[var(--fg)]">
                  Fact-Check Policy
                </Link>
              </li>
              <li>
                <Link href="/corrections-policy" className="hover:text-[var(--fg)]">
                  Corrections Policy
                </Link>
              </li>
              <li>
                <Link href="/privacy-policy" className="hover:text-[var(--fg)]">
                  Privacy Policy
                </Link>
              </li>
              <li>
                <Link href="/terms" className="hover:text-[var(--fg)]">
                  Terms of Use
                </Link>
              </li>
              <li>
                <Link href="/disclaimer" className="hover:text-[var(--fg)]">
                  Disclaimer
                </Link>
              </li>
            </ul>
          </div>
        </div>

        <div className="mt-10 flex flex-col items-center justify-between gap-4 border-t border-[var(--border)] pt-6 text-xs text-[var(--subtle)] sm:flex-row">
          <p>
            © {new Date().getFullYear()} {settings.siteName}. All rights reserved.
          </p>
          <p>Contact: {settings.contactEmail}</p>
        </div>
      </div>
    </footer>
  );
}
