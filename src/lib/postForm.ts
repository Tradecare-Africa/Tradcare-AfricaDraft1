export type FormResult = { ok: true } | { ok: false; error: string; fields?: Record<string, string> };

/** POST a JSON body to one of our route handlers and normalise the result. */
export async function postForm(url: string, body: Record<string, unknown>): Promise<FormResult> {
  try {
    const res = await fetch(url, { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify(body) });
    const data = (await res.json().catch(() => null)) as FormResult | null;
    if (res.ok && data?.ok) return { ok: true };
    return { ok: false, error: data && !data.ok ? data.error : 'Something went wrong. Please try again.', fields: data && !data.ok ? data.fields : undefined };
  } catch {
    return { ok: false, error: 'Network error. Check your connection and try again.' };
  }
}
