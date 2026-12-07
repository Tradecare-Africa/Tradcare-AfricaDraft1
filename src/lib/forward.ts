/**
 * Shared helpers for the form route handlers (app/api/contact, app/api/newsletter).
 * Submissions are validated, then forwarded as JSON to a webhook set in an environment variable
 * (CRM, email platform, Zapier/Make, etc.).
 */
export const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

export function clean(v: unknown, max: number): string {
  return typeof v === 'string' ? v.trim().slice(0, max) : '';
}

export function json(body: Record<string, unknown>, status: number) {
  return Response.json(body, { status });
}

export async function readJson(req: Request): Promise<Record<string, unknown> | null> {
  try {
    const data = await req.json();
    return data && typeof data === 'object' && !Array.isArray(data) ? (data as Record<string, unknown>) : null;
  } catch {
    return null;
  }
}

export async function forward(envVar: 'CONTACT_WEBHOOK_URL' | 'NEWSLETTER_WEBHOOK_URL', payload: Record<string, unknown>) {
  const url = process.env[envVar];
  if (!url) {
    console.error(`[forms] ${envVar} is not set; submission was not delivered.`);
    return json({ ok: false, error: `This form is not connected yet (${envVar} is not configured). Please email us instead.` }, 503);
  }
  try {
    const res = await fetch(url, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ ...payload, submittedAt: new Date().toISOString(), source: 'tradecareafrica.com' }),
      signal: AbortSignal.timeout(10_000),
    });
    if (!res.ok) {
      console.error(`[forms] ${envVar} responded ${res.status}`);
      return json({ ok: false, error: 'We could not send your message right now. Please try again or email us.' }, 502);
    }
    return json({ ok: true }, 200);
  } catch (err) {
    console.error(`[forms] forwarding to ${envVar} failed`, err);
    return json({ ok: false, error: 'We could not send your message right now. Please try again or email us.' }, 502);
  }
}
