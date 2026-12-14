'use server';

import { EMAIL_PATTERN, MESSAGE_MAX, isKind, needsEmail, needsMessage, type SendState } from '@/lib/messages';

const failed = (error: string): SendState => ({ status: 'error', error });

const NOT_READY = 'Messages can’t be sent from this site yet. Please try again later.';
const TRY_AGAIN = 'Couldn’t send your message. Please try again in a moment.';

/**
 * Sends a message from one of the site's forms to Supabase, where only the dashboard can read it.
 * Anyone can call this, so everything is checked here and again in the database.
 */
export async function sendMessage(_prev: SendState, form: FormData): Promise<SendState> {
  // People never see this field; bots fill in everything. Pretend it worked.
  const kind = form.get('kind');
  if (String(form.get('website') ?? '') !== '') return { status: 'sent', kind: isKind(kind) ? kind : 'question', email: null };

  if (!isKind(kind)) return failed('Choose what your message is about.');
  const message = String(form.get('message') ?? '').trim();
  const email = String(form.get('email') ?? '').trim() || null;
  if (needsMessage(kind) && message.length < 3) return failed('Write a few words first.');
  if (message.length > MESSAGE_MAX) return failed(`Keep it under ${MESSAGE_MAX.toLocaleString('en-US')} characters.`);
  if (needsEmail(kind) && !email) return failed('Add your email address.');
  if (email && (email.length > 254 || !EMAIL_PATTERN.test(email))) return failed('That email address doesn’t look right.');

  const url = process.env.SUPABASE_URL?.trim();
  const key = process.env.SUPABASE_PUBLISHABLE_KEY?.trim();
  if (!url || !key) {
    console.error('sendMessage: SUPABASE_URL and SUPABASE_PUBLISHABLE_KEY are not set');
    return failed(NOT_READY);
  }

  try {
    const res = await fetch(`${url.replace(/\/+$/, '')}/rest/v1/rpc/submit_site_message`, {
      method: 'POST',
      headers: { apikey: key, 'Content-Type': 'application/json' },
      body: JSON.stringify({ p_kind: kind, p_message: message, p_email: email }),
      cache: 'no-store',
    });
    if (res.ok) return { status: 'sent', kind, email };

    const body = (await res.json().catch(() => null)) as { code?: string; message?: string } | null;
    if (body?.message === 'too_many') return failed('That’s a lot of messages for one day. Please try again tomorrow.');
    // The database's own checks: their messages are written for people.
    if (body?.code === '22023' && body.message) return failed(`${body.message}.`);
    // The function isn't there: the migration hasn't been run.
    if (res.status === 404 || body?.code === 'PGRST202') {
      console.error('sendMessage: submit_site_message is missing; run 20261215000000_site_messages.sql');
      return failed(NOT_READY);
    }
    console.error('sendMessage: Supabase answered', res.status, body);
    return failed(TRY_AGAIN);
  } catch (e) {
    console.error('sendMessage: could not reach Supabase', e);
    return failed(TRY_AGAIN);
  }
}
