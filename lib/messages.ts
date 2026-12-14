/**
 * The kinds of message the site's forms send to Supabase (public.submit_site_message in
 * supabase/migrations/20261215000000_site_messages.sql, which checks the same rules again).
 */

export const KINDS = ['question', 'idea', 'problem', 'early-access', 'delete-account'] as const;
export type Kind = (typeof KINDS)[number];

export const isKind = (v: unknown): v is Kind => typeof v === 'string' && (KINDS as readonly string[]).includes(v);

/** These need an email: there's nothing to do without one. */
export const needsEmail = (kind: Kind) => kind === 'early-access' || kind === 'delete-account';

/** These need words: an empty question can't be answered. */
export const needsMessage = (kind: Kind) => kind === 'question' || kind === 'idea' || kind === 'problem';

export const MESSAGE_MAX = 4000;

export type SendState =
  | { status: 'idle' }
  | { status: 'sent'; kind: Kind; email: string | null }
  | { status: 'error'; error: string };

export const EMAIL_PATTERN = /^[^@\s]+@[^@\s]+\.[^@\s]+$/;
