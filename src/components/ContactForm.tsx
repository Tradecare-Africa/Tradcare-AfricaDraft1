'use client';

import { useState } from 'react';
import { useSearchParams } from 'next/navigation';
import { CheckCircle2, Loader2 } from 'lucide-react';
import { ecosystemList } from '@/lib/site';
import { postForm } from '@/lib/postForm';

const TOPICS = [...ecosystemList.map((d) => d.detail.uniqueCta.formCategory), 'Partnership or programme', 'General inquiry'];
const field = 'w-full rounded-md border border-body-light bg-white min-h-11 px-4 py-3 text-base text-ink sm:text-sm transition focus:border-primary aria-[invalid=true]:border-[#b42318]';

type Status = { state: 'idle' | 'loading' | 'success' } | { state: 'error'; message: string; fields?: Record<string, string> };

/** Contact form. Posts to /api/contact, which validates and forwards to CONTACT_WEBHOOK_URL. */
export function ContactForm({ heading = 'Send us a message' }: { heading?: string }) {
  const topic = useSearchParams().get('topic');
  const [status, setStatus] = useState<Status>({ state: 'idle' });

  if (status.state === 'success') {
    return (
      <div role="status" className="rounded-lg bg-white p-10 text-center text-body shadow-md">
        <CheckCircle2 className="mx-auto mb-4 h-12 w-12 text-secondary" aria-hidden="true" />
        <h3 className="mb-2 text-2xl">Thank you</h3>
        <p>We have received your message and will get back to you soon.</p>
      </div>
    );
  }

  async function onSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const fd = new FormData(e.currentTarget);
    setStatus({ state: 'loading' });
    const r = await postForm('/api/contact', Object.fromEntries(fd.entries()));
    setStatus(r.ok ? { state: 'success' } : { state: 'error', message: r.error, fields: r.fields });
  }

  const loading = status.state === 'loading';
  const fieldErr = (k: string) => (status.state === 'error' ? status.fields?.[k] : undefined);
  const errProps = (k: string) => (fieldErr(k) ? { 'aria-invalid': true as const, 'aria-describedby': `${k}-error` } : {});
  const ErrText = ({ k }: { k: string }) => (fieldErr(k) ? <p id={`${k}-error`} className="mt-1 text-xs font-bold text-[#b42318]">{fieldErr(k)}</p> : null);

  return (
    <form onSubmit={onSubmit} className="space-y-5 rounded-lg bg-white p-5 text-body shadow-md sm:p-8">
      <h3 className="text-2xl">{heading}</h3>
      <div className="grid gap-5 sm:grid-cols-2">
        <div><label htmlFor="cf-name" className="mb-1.5 block text-sm font-bold text-ink">Full name</label><input id="cf-name" name="name" required autoComplete="name" className={field} {...errProps('name')} /><ErrText k="name" /></div>
        <div><label htmlFor="cf-org" className="mb-1.5 block text-sm font-bold text-ink">Organisation</label><input id="cf-org" name="organisation" autoComplete="organization" className={field} /></div>
        <div><label htmlFor="cf-email" className="mb-1.5 block text-sm font-bold text-ink">Email</label><input id="cf-email" name="email" type="email" required autoComplete="email" className={field} {...errProps('email')} /><ErrText k="email" /></div>
        <div><label htmlFor="cf-phone" className="mb-1.5 block text-sm font-bold text-ink">Phone / WhatsApp (optional)</label><input id="cf-phone" name="phone" type="tel" autoComplete="tel" placeholder="+254 7..." className={field} /></div>
      </div>
      <div>
        <label htmlFor="cf-topic" className="mb-1.5 block text-sm font-bold text-ink">I am interested in</label>
        <select id="cf-topic" name="topic" defaultValue={topic && TOPICS.includes(topic) ? topic : TOPICS[TOPICS.length - 1]} className={field}>
          {TOPICS.map((t) => <option key={t}>{t}</option>)}
        </select>
      </div>
      <div><label htmlFor="cf-msg" className="mb-1.5 block text-sm font-bold text-ink">Message</label><textarea id="cf-msg" name="message" rows={5} required minLength={10} placeholder="Tell us about your value chain and what you need." className={field} {...errProps('message')} /><ErrText k="message" /></div>
      <input type="text" name="website" tabIndex={-1} autoComplete="off" aria-hidden="true" className="hidden" />
      {status.state === 'error' && <p role="alert" className="rounded-md bg-[#fdecea] p-3 text-sm font-bold text-[#b42318]">{status.message}</p>}
      <button type="submit" disabled={loading} className="btn-primary w-full gap-2 disabled:opacity-70">
        {loading && <Loader2 className="h-4 w-4 animate-spin" aria-hidden="true" />}
        {loading ? 'Sending…' : 'Send message'}
      </button>
    </form>
  );
}
