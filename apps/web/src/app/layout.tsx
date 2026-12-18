import type { Metadata } from 'next';
import {
  DEFAULT_SEED,
  getCategories,
  getSettings,
  getTickerItems,
} from '@cricketx/shared';
import { ThemeProvider } from '@/components/ThemeProvider';
import { SiteChrome } from '@/components/SiteChrome';
import './globals.css';

export const dynamic = 'force-dynamic';

export async function generateMetadata(): Promise<Metadata> {
  try {
    const settings = await getSettings();
    return {
      title: `${settings.siteName} | Cricket & Current Affairs News`,
      description: settings.tagline,
    };
  } catch {
    return {
      title: `${DEFAULT_SEED.settings.siteName} | Cricket & Current Affairs News`,
      description: DEFAULT_SEED.settings.tagline,
    };
  }
}

export default async function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  let settings = DEFAULT_SEED.settings;
  let categories = DEFAULT_SEED.categories;
  let tickerItems = DEFAULT_SEED.ticker;

  try {
    [settings, categories, tickerItems] = await Promise.all([
      getSettings(),
      getCategories(),
      getTickerItems(),
    ]);
  } catch (err) {
    console.error('RootLayout data load failed, using default seed:', err);
  }

  return (
    <html lang="en" className="dark" suppressHydrationWarning>
      <body className="min-h-screen antialiased">
        <ThemeProvider>
          <SiteChrome
            settings={settings}
            categories={categories}
            tickerItems={tickerItems}
          >
            {children}
          </SiteChrome>
        </ThemeProvider>
      </body>
    </html>
  );
}
