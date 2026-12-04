import { EMAIL_RE, clean, forward, json, readJson } from '@/lib/forward';

export async function POST(req: Request) {
  const data = await readJson(req);
  if (!data) return json({ ok: false, error: 'Invalid request.' }, 400);

  // Honeypot: real visitors never fill this hidden field.
  if (clean(data.website, 200)) return json({ ok: true }, 200);

  const payload = {
    name: clean(data.name, 120),
    organisation: clean(data.organisation, 160),
    email: clean(data.email, 200),
    phone: clean(data.phone, 40),
    topic: clean(data.topic, 80),
    message: clean(data.message, 5000),
  };

  const errors: Record<string, string> = {};
  if (payload.name.length < 2) errors.name = 'Please enter your name.';
  if (!EMAIL_RE.test(payload.email)) errors.email = 'Please enter a valid email address.';
  if (payload.message.length < 10) errors.message = 'Please write a short message (at least 10 characters).';
  if (Object.keys(errors).length) return json({ ok: false, error: 'Please check the highlighted fields.', fields: errors }, 400);

  return forward('CONTACT_WEBHOOK_URL', { type: 'contact', ...payload });
}
