import { notFound } from 'next/navigation';
import { getPageBySlug } from '@cricketx/shared';

export const dynamic = 'force-dynamic';

const ALLOWED_LEGAL_SLUGS = new Set([
  'privacy-policy',
  'terms',
  'editorial-policy',
  'fact-check-policy',
  'corrections-policy',
  'copyright',
  'disclaimer',
  'legal',
]);

export default async function LegalPage({
  params,
}: {
  params: Promise<{ legalSlug: string }>;
}) {
  const { legalSlug } = await params;
  if (!ALLOWED_LEGAL_SLUGS.has(legalSlug)) notFound();

  const slugToLoad = legalSlug === 'legal' ? 'terms' : legalSlug;
  const page = await getPageBySlug(slugToLoad);
  if (!page) notFound();

  return (
    <div className="mx-auto max-w-3xl px-4 py-12 sm:px-6 lg:px-8 space-y-6">
      <header className="space-y-2">
        <span className="inline-block rounded-full bg-slate-200 px-3 py-1 text-xs font-bold uppercase tracking-wider text-slate-700 dark:bg-white/10 dark:text-slate-300">
          Policy &amp; Legal
        </span>
        <h1 className="font-display text-3xl font-extrabold tracking-tight text-slate-900 dark:text-white">
          {page.title}
        </h1>
        <p className="text-sm text-slate-500">{page.subtitle}</p>
      </header>

      <div className="space-y-4 rounded-3xl border border-slate-200 bg-white p-6 sm:p-8 dark:border-white/10 dark:bg-[#0d121b]">
        {page.content.split('\n\n').map((p, i) => (
          <p key={i} className="leading-relaxed text-slate-700 dark:text-slate-300">
            {p}
          </p>
        ))}
      </div>
    </div>
  );
}
