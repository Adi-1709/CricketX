import { Mail, ShieldCheck } from 'lucide-react';
import { getSettings } from '@cricketx/shared';
import { ContactForm } from '@/components/ContactForm';

export const dynamic = 'force-dynamic';

export default async function ContactPage({
  searchParams,
}: {
  searchParams: Promise<{ type?: string }>;
}) {
  const sp = await searchParams;
  const settings = await getSettings();
  const defaultType = sp.type === 'work' ? 'work' : 'contact';

  return (
    <div className="mx-auto max-w-4xl px-4 py-12 sm:px-6 lg:px-8 space-y-8">
      <header className="space-y-2">
        <span className="inline-block rounded-full bg-emerald-500/15 px-3 py-1 text-xs font-bold uppercase tracking-wider text-emerald-600 dark:text-emerald-400">
          Get in Touch
        </span>
        <h1 className="font-display text-3xl font-extrabold tracking-tight text-slate-900 dark:text-white sm:text-4xl">
          {defaultType === 'work' ? 'Work With Us' : 'Contact CricketX'}
        </h1>
        <p className="text-sm text-slate-600 dark:text-slate-400">
          Brand partnerships, editorial inquiries, press releases, or general questions.
        </p>
      </header>

      <div className="grid gap-4 sm:grid-cols-2">
        <div className="rounded-2xl border border-slate-200 bg-white p-5 dark:border-white/10 dark:bg-[#0d121b]">
          <Mail className="h-5 w-5 text-emerald-500" />
          <p className="mt-2 text-xs font-bold uppercase tracking-wider text-slate-500">
            Editorial &amp; Partnerships
          </p>
          <p className="mt-1 font-semibold text-slate-900 dark:text-white">
            {settings.contactEmail}
          </p>
        </div>
        <div className="rounded-2xl border border-slate-200 bg-white p-5 dark:border-white/10 dark:bg-[#0d121b]">
          <ShieldCheck className="h-5 w-5 text-emerald-500" />
          <p className="mt-2 text-xs font-bold uppercase tracking-wider text-slate-500">
            Legal &amp; Copyright
          </p>
          <p className="mt-1 font-semibold text-slate-900 dark:text-white">
            {settings.legalEmail}
          </p>
        </div>
      </div>

      <ContactForm defaultType={defaultType} />
    </div>
  );
}
