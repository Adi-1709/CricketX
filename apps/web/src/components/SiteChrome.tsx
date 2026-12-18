'use client';

import { usePathname } from 'next/navigation';
import type { Category, SiteSettings, TickerItem } from '@cricketx/shared';
import { Navbar } from './Navbar';
import { BreakingTicker } from './BreakingTicker';
import { Footer } from './Footer';

export function SiteChrome({
  settings,
  categories,
  tickerItems,
  children,
}: {
  settings: SiteSettings;
  categories: Category[];
  tickerItems: TickerItem[];
  children: React.ReactNode;
}) {
  const pathname = usePathname();
  const isAdmin = pathname?.startsWith('/admin');

  if (isAdmin) {
    return <>{children}</>;
  }

  return (
    <>
      <Navbar settings={settings} categories={categories} />
      <BreakingTicker items={tickerItems} settings={settings} />
      <main className="min-h-[70vh]">{children}</main>
      <div className="pb-14 lg:pb-0">
        <Footer settings={settings} categories={categories} />
      </div>
    </>
  );
}
