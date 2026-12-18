import Link from 'next/link';
import { Compass, Handshake, ShieldCheck, Target } from 'lucide-react';
import { getPageBySlug, getSettings } from '@cricketx/shared';

export const dynamic = 'force-dynamic';

export default async function AboutPage() {
  const [page, settings] = await Promise.all([
    getPageBySlug('about'),
    getSettings(),
  ]);

  return (
    <div className="mx-auto max-w-5xl px-4 py-12 sm:px-6 lg:px-8 space-y-12">
      <header className="space-y-3">
        <span className="inline-block rounded-full bg-emerald-500/15 px-3 py-1 text-xs font-bold uppercase tracking-wider text-emerald-600 dark:text-emerald-400">
          About Us
        </span>
        <h1 className="font-display text-3xl font-extrabold tracking-tight text-slate-900 dark:text-white sm:text-5xl">
          {page?.title || `About ${settings.siteName}`}
        </h1>
        <p className="text-lg text-slate-600 dark:text-slate-300">
          {page?.subtitle || settings.tagline}
        </p>
      </header>

      {/* Our Story */}
      <div className="space-y-4 rounded-3xl border border-slate-200 bg-white p-6 sm:p-8 dark:border-white/10 dark:bg-[#0d121b]">
        {(page?.content || settings.aboutSummary).split('\n\n').map((block, i) => {
          if (block.startsWith('### ')) {
            return (
              <h2
                key={i}
                className="pt-4 font-display text-xl font-bold text-slate-900 dark:text-white"
              >
                {block.slice(4)}
              </h2>
            );
          }
          if (block.startsWith('- ')) {
            return (
              <ul key={i} className="list-disc space-y-2 pl-6 text-slate-700 dark:text-slate-300">
                {block.split('\n').map((line, j) => (
                  <li key={j}>{line.slice(2).replace(/\*\*/g, '')}</li>
                ))}
              </ul>
            );
          }
          return (
            <p key={i} className="leading-relaxed text-slate-700 dark:text-slate-300">
              {block}
            </p>
          );
        })}
      </div>

      {/* Mission, Vision & What We Stand For */}
      <section className="grid gap-4 md:grid-cols-3">
        <div className="rounded-2xl border border-slate-200 bg-white p-6 dark:border-white/10 dark:bg-[#0d121b]">
          <Target className="h-6 w-6 text-emerald-500" />
          <h2 className="mt-3 font-display text-lg font-bold text-slate-900 dark:text-white">
            Our Mission
          </h2>
          <p className="mt-2 text-sm leading-relaxed text-slate-600 dark:text-slate-400">
            Deliver fast, accurate, fan-first cricket coverage—blending breaking updates, tactical stats, and community reactions.
          </p>
        </div>

        <div className="rounded-2xl border border-slate-200 bg-white p-6 dark:border-white/10 dark:bg-[#0d121b]">
          <Compass className="h-6 w-6 text-emerald-500" />
          <h2 className="mt-3 font-display text-lg font-bold text-slate-900 dark:text-white">
            Our Vision
          </h2>
          <p className="mt-2 text-sm leading-relaxed text-slate-600 dark:text-slate-400">
            Build the most engaging independent digital sports &amp; current affairs hub for modern cricket supporters worldwide.
          </p>
        </div>

        <div className="rounded-2xl border border-slate-200 bg-white p-6 dark:border-white/10 dark:bg-[#0d121b]">
          <ShieldCheck className="h-6 w-6 text-emerald-500" />
          <h2 className="mt-3 font-display text-lg font-bold text-slate-900 dark:text-white">
            What We Stand For
          </h2>
          <p className="mt-2 text-sm leading-relaxed text-slate-600 dark:text-slate-400">
            Verified reporting, transparent corrections, clear separation of news and opinion, and zero clickbait fabrication.
          </p>
        </div>
      </section>

      {/* Growth & Community Stats */}
      <section className="space-y-6">
        <h2 className="font-display text-2xl font-extrabold text-slate-900 dark:text-white">
          Community &amp; By the Numbers
        </h2>
        <div className="grid grid-cols-2 gap-4 sm:grid-cols-5">
          {settings.growthStats.map((g) => (
            <div
              key={g.id}
              className="rounded-2xl border border-slate-200 bg-white p-4 text-center dark:border-white/10 dark:bg-[#0d121b]"
            >
              <p className="font-display text-2xl font-black text-emerald-600 dark:text-emerald-400">
                {g.value}
              </p>
              <p className="mt-1 text-xs font-medium text-slate-500">{g.label}</p>
            </div>
          ))}
        </div>

        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {settings.socialStats.map((soc) => (
            <a
              key={soc.id}
              href={soc.url}
              target="_blank"
              rel="noreferrer"
              className="rounded-2xl border border-slate-200 bg-white p-5 transition hover:border-emerald-500/40 dark:border-white/10 dark:bg-[#0d121b]"
            >
              <p className="text-xs font-bold uppercase tracking-wider text-slate-500">
                {soc.platform}
              </p>
              <p className="mt-1 font-display text-2xl font-black text-emerald-600 dark:text-emerald-400">
                {soc.count}
              </p>
              <p className="mt-0.5 text-xs text-slate-400">{soc.handle}</p>
            </a>
          ))}
        </div>
      </section>

      {/* Brand Collaborations */}
      <section className="rounded-3xl border border-slate-200 bg-white p-6 sm:p-8 dark:border-white/10 dark:bg-[#0d121b]">
        <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-emerald-600 dark:text-emerald-400">
          <Handshake className="h-4 w-4" />
          Brand Collaborations
        </div>
        <h2 className="mt-2 font-display text-2xl font-extrabold text-slate-900 dark:text-white">
          Trusted by Leading Partners
        </h2>
        <div className="mt-5 grid grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-6">
          {settings.partners.map((p) => (
            <div
              key={p.id}
              className="flex items-center justify-center rounded-xl border border-slate-200 bg-slate-50 px-4 py-3 text-sm font-bold text-slate-700 dark:border-white/10 dark:bg-white/5 dark:text-slate-200"
            >
              {p.name}
            </div>
          ))}
        </div>
      </section>

      <div className="flex flex-wrap gap-3">
        <Link
          href="/contact?type=work"
          className="rounded-xl bg-emerald-500 px-6 py-3 text-sm font-bold text-slate-950 transition hover:bg-emerald-400"
        >
          Collaborate With Us
        </Link>
        <Link
          href="/contact"
          className="rounded-xl border border-slate-200 bg-white px-6 py-3 text-sm font-bold text-slate-800 dark:border-white/10 dark:bg-[#0d121b] dark:text-white"
        >
          Contact Editorial Desk ({settings.contactEmail})
        </Link>
      </div>
    </div>
  );
}
