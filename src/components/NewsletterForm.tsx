'use client';

import { useState } from 'react';
import { Loader2 } from 'lucide-react';
import { postForm } from '@/lib/postForm';
import { UI_STRINGS, useLanguage } from '@/lib/i18n';

type Status = { state: 'idle' | 'loading' | 'success' } | { state: 'error'; message: string };

/** Footer newsletter form. Posts to /api/newsletter, which forwards to NEWSLETTER_WEBHOOK_URL. */
export function NewsletterForm() {
  const [status, setStatus] = useState<Status>({ state: 'idle' });
  const { lang } = useLanguage();
  const t = UI_STRINGS[lang];

  if (status.state === 'success') {
    return <p role="status" className="text-sm text-white">{t.newsletterThanks}</p>;
  }

  async function onSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const fd = new FormData(e.currentTarget);
    setStatus({ state: 'loading' });
    const r = await postForm('/api/newsletter', { email: fd.get('email'), website: fd.get('website') });
    setStatus(r.ok ? { state: 'success' } : { state: 'error', message: r.error });
  }

  const loading = status.state === 'loading';
  return (
    <form onSubmit={onSubmit} className="space-y-3" noValidate={false}>
      <p className="text-sm">{t.newsletterIntro}</p>
      <label htmlFor="newsletter-email" className="sr-only">Email address</label>
      <input id="newsletter-email" name="email" type="email" required autoComplete="email" placeholder={t.newsletterPlaceholder}
        aria-invalid={status.state === 'error' || undefined} aria-describedby={status.state === 'error' ? 'newsletter-error' : undefined}
        className="min-h-11 w-full rounded-md border border-white/30 bg-white/10 px-4 py-3 text-sm text-white placeholder:text-link-light/70 transition focus:border-primary" />
      <input type="text" name="website" tabIndex={-1} autoComplete="off" aria-hidden="true" className="hidden" />
      <button type="submit" disabled={loading} className="btn-primary w-full gap-2 disabled:opacity-70">
        {loading && <Loader2 className="h-4 w-4 animate-spin" aria-hidden="true" />}
        {loading ? t.newsletterSubscribing : t.newsletterSubscribe}
      </button>
      {status.state === 'error' && <p id="newsletter-error" role="alert" className="text-sm text-wheat">{status.message}</p>}
    </form>
  );
}
