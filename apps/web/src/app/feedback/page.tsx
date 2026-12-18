import { ContactForm } from '@/components/ContactForm';

export default function FeedbackPage() {
  return (
    <div className="mx-auto max-w-3xl px-4 py-12 sm:px-6 lg:px-8 space-y-8">
      <header className="space-y-2">
        <span className="inline-block rounded-full bg-emerald-500/15 px-3 py-1 text-xs font-bold uppercase tracking-wider text-emerald-600 dark:text-emerald-400">
          Community
        </span>
        <h1 className="font-display text-3xl font-extrabold tracking-tight text-slate-900 dark:text-white sm:text-4xl">
          Send Feedback or Story Tips
        </h1>
        <p className="text-sm text-slate-600 dark:text-slate-400">
          Spotted a correction, want a specific stat deep-dive, or have a suggestion? Let us know.
        </p>
      </header>

      <ContactForm defaultType="feedback" />
    </div>
  );
}
