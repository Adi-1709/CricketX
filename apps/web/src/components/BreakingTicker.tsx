'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import type { SiteSettings, TickerItem } from '@cricketx/shared';

export function BreakingTicker({
  items,
  settings,
}: {
  items: TickerItem[];
  settings: SiteSettings;
}) {
  const pathname = usePathname();
  const active = items.filter((i) => i.active);
  const isHome = pathname === '/';
  const brandUpper = (settings.siteName || 'CRICKETX').toUpperCase();

  if (isHome) {
    return (
      <section className="relative isolate overflow-hidden bg-[#06080c] text-white">
        <div className="pointer-events-none absolute -top-40 left-1/2 -z-10 h-[520px] w-[820px] -translate-x-1/2 rounded-full bg-[var(--brand)] opacity-25 blur-[120px]" />

        <div className="relative pt-10 pb-4 sm:pt-14">
          <div className="relative flex items-center justify-center overflow-hidden">
            {/* Spinning ring + circular hero visual */}
            <div className="relative grid h-[60vw] max-h-[21rem] w-[60vw] max-w-[21rem] place-items-center sm:h-[21rem] sm:w-[21rem]">
              <div
                className="absolute inset-[8%] rounded-full bg-[radial-gradient(circle,var(--brand)_0%,transparent_68%)] opacity-55 blur-2xl"
                aria-hidden="true"
              />
              <div
                className="absolute inset-[6%] animate-[spin_14s_linear_infinite] rounded-full p-px opacity-80 [background:conic-gradient(from_0deg,transparent_0deg,var(--brand)_70deg,transparent_140deg,transparent_220deg,white_260deg,transparent_300deg)] [mask:linear-gradient(#000_0_0)_content-box_exclude,linear-gradient(#000_0_0)]"
                aria-hidden="true"
              />
              <img
                src={
                  settings.heroShowcaseImage ||
                  'https://images.unsplash.com/photo-1531415074968-036ba1b575da?auto=format&fit=crop&w=600&q=80'
                }
                alt=""
                className="relative h-[86%] w-[86%] rounded-full object-cover mix-blend-screen contrast-125 grayscale [mask-image:radial-gradient(circle_at_50%_45%,black_52%,transparent_71%)]"
              />
            </div>

            {/* Outlined background marquee */}
            <div
              className="animate-marquee pointer-events-none absolute top-1/2 left-0 flex w-max -translate-y-1/2 whitespace-nowrap select-none"
              aria-hidden="true"
            >
              {Array.from({ length: 8 }).map((_, idx) => (
                <span
                  key={idx}
                  className="text-outline-white px-6 font-display text-[17vw] leading-none font-extrabold tracking-tight sm:text-[7.5rem]"
                >
                  {brandUpper}
                </span>
              ))}
            </div>
          </div>

          {/* Reverse marquee ticker strip */}
          {active.length > 0 && (
            <div className="mt-6 overflow-hidden border-y border-white/10 bg-white/[0.03] py-2.5">
              <div className="animate-marquee-reverse flex w-max gap-8 text-xs font-bold tracking-[0.2em] whitespace-nowrap text-white/60 uppercase">
                {[...active, ...active].map((item, idx) => (
                  <Link
                    key={`${item.id}-${idx}`}
                    href={item.href || '/'}
                    className="flex items-center gap-8 transition hover:text-white"
                  >
                    <span>{item.label}</span>
                    <span className="h-1.5 w-1.5 rounded-full bg-[var(--brand)]" />
                  </Link>
                ))}
              </div>
            </div>
          )}
        </div>
      </section>
    );
  }

  if (active.length === 0) return null;

  return (
    <div className="border-b border-[var(--border)] bg-[#06080c] text-white">
      <div className="mx-auto flex max-w-7xl items-center gap-4 px-4 py-2 sm:px-6 lg:px-8">
        <span className="shrink-0 text-[11px] font-bold uppercase tracking-[0.18em] text-[var(--brand-text)]">
          {settings.tickerBadgeText || 'Breaking News'}
        </span>
        <div className="relative flex-1 overflow-hidden">
          <div className="animate-marquee flex w-max items-center gap-8 text-xs font-semibold tracking-wide text-white/70">
            {[...active, ...active].map((item, idx) => (
              <Link
                key={`${item.id}-${idx}`}
                href={item.href || '/'}
                className="flex items-center gap-6 whitespace-nowrap transition hover:text-white"
              >
                <span>{item.label}</span>
                <span className="h-1 w-1 rounded-full bg-[var(--brand)]" />
              </Link>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
