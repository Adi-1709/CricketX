import type { Metadata } from 'next';
import { getCategories, getSettings, getTickerItems } from '@cricketx/shared';
import { ThemeProvider } from '@/components/ThemeProvider';
import { SiteChrome } from '@/components/SiteChrome';
import './globals.css';

export const dynamic = 'force-dynamic';

export async function generateMetadata(): Promise<Metadata> {
  const settings = await getSettings();
  return {
    title: `${settings.siteName} | Cricket & Current Affairs News`,
    description: settings.tagline,
  };
}

export default async function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  const [settings, categories, tickerItems] = await Promise.all([
    getSettings(),
    getCategories(),
    getTickerItems(),
  ]);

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
