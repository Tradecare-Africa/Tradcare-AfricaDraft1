import { EMAIL_RE, clean, forward, json, readJson } from '@/lib/forward';

export async function POST(req: Request) {
  const data = await readJson(req);
  if (!data) return json({ ok: false, error: 'Invalid request.' }, 400);
  if (clean(data.website, 200)) return json({ ok: true }, 200);

  const email = clean(data.email, 200);
  if (!EMAIL_RE.test(email)) return json({ ok: false, error: 'Please enter a valid email address.', fields: { email: 'Please enter a valid email address.' } }, 400);

  return forward('NEWSLETTER_WEBHOOK_URL', { type: 'newsletter', email });
}
