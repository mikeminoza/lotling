'use client';

import { useActionState, useEffect, useId, useRef, useState } from 'react';

import { sendMessage } from '@/app/actions';
import { MESSAGE_MAX, needsEmail, needsMessage, type Kind, type SendState } from '@/lib/messages';

const CHOICES: { kind: Kind; label: string; prompt: string }[] = [
  { kind: 'question', label: 'A question', prompt: 'What would you like to know?' },
  { kind: 'idea', label: 'An idea', prompt: 'What would make Lotling better for you?' },
  { kind: 'problem', label: 'A problem', prompt: 'What happened, and on which phone or browser?' },
  { kind: 'early-access', label: 'Early access', prompt: 'Anything you’d like it to do? (optional)' },
];

function thanks(state: Extract<SendState, { status: 'sent' }>): string {
  const at = state.email ? ` at ${state.email}` : '';
  switch (state.kind) {
    case 'early-access':
      return `You’ll hear${at} the day it’s out.`;
    case 'delete-account':
      return `You’ll get an email${at} to check it’s your account before anything is deleted.`;
    case 'idea':
      return 'Thanks for the idea! Every one gets read.';
    default:
      return state.email ? `Sent. You’ll get a reply${at}.` : 'Sent. Thanks! Add your email next time if you’d like a reply.';
  }
}

/**
 * Questions, ideas, problems and early-access sign-ups, or (with `only`) one kind such as a
 * deletion request. `early` offers early access, for things not out yet. A link to #early-access
 * picks it.
 */
export function MessageForm({ only, early = true, soon }: { only?: Kind; early?: boolean; soon?: string }) {
  const [state, send, sending] = useActionState(sendMessage, { status: 'idle' } as SendState);
  const choices = CHOICES.filter((c) => early || c.kind !== 'early-access');
  const [kind, setKind] = useState<Kind>(only ?? 'question');
  // Controlled, so a refused message keeps what was typed (React clears uncontrolled fields after an action).
  const [address, setAddress] = useState('');
  const [text, setText] = useState('');
  // The reply already read: "Send another" goes back to the form until a new one arrives.
  const [dismissed, setDismissed] = useState<SendState | null>(null);
  const email = useRef<HTMLInputElement>(null);
  const id = useId();

  // A link to #early-access (the main button before launch) picks early access.
  useEffect(() => {
    if (only || !early) return;
    const pick = () => {
      if (window.location.hash !== '#early-access') return;
      setKind('early-access');
      window.setTimeout(() => email.current?.focus({ preventScroll: true }), 400);
    };
    pick();
    window.addEventListener('hashchange', pick);
    return () => window.removeEventListener('hashchange', pick);
  }, [only, early]);

  const sent = state.status === 'sent' && state !== dismissed ? state : null;
  const prompt = only === 'delete-account' ? 'Anything we should know? (optional)' : (CHOICES.find((c) => c.kind === kind)?.prompt ?? '');

  if (sent) {
    return (
      <div className="rounded-[1.6rem] border border-rule bg-surface p-6 sm:p-8" role="status">
        <p className="h3 text-gain">
          {sent.kind === 'early-access' ? 'You’re on the list' : sent.kind === 'delete-account' ? 'Request received' : 'Sent'}
        </p>
        <p className="mt-2 text-muted">{thanks(sent)}</p>
        {!only && (
          <button
            type="button"
            className="btn btn-quiet mt-6"
            onClick={() => {
              setDismissed(state);
              setText('');
            }}
          >
            Send another
          </button>
        )}
      </div>
    );
  }

  return (
    <form action={send} className="rounded-[1.6rem] border border-rule bg-surface p-6 sm:p-8">
      {only ? (
        <input type="hidden" name="kind" value={only} />
      ) : (
        <fieldset>
          <legend className="text-sm font-medium text-muted">What’s it about?</legend>
          <div className="mt-3 flex flex-wrap gap-2">
            {choices.map((c) => (
              <label
                key={c.kind}
                className={`cursor-pointer rounded-full px-4 py-2 text-sm font-medium transition-colors has-focus-visible:outline-2 has-focus-visible:outline-visor-glow ${
                  kind === c.kind ? 'bg-ink text-paper' : 'bg-raised text-muted hover:text-ink'
                }`}
              >
                <input type="radio" name="kind" value={c.kind} checked={kind === c.kind} onChange={() => setKind(c.kind)} className="sr-only" />
                {c.label}
              </label>
            ))}
          </div>
          {kind === 'early-access' && soon && <p className="mt-3 text-sm text-muted">Leave your email and you’ll hear when Lotling is out on {soon}.</p>}
        </fieldset>
      )}

      <div className={only ? '' : 'mt-6'}>
        <label htmlFor={`${id}-email`} className="text-sm font-medium">
          {needsEmail(kind) ? 'Your email' : 'Your email, if you’d like a reply'}
        </label>
        <input
          ref={email}
          id={`${id}-email`}
          name="email"
          type="email"
          inputMode="email"
          autoComplete="email"
          required={needsEmail(kind)}
          maxLength={254}
          value={address}
          onChange={(e) => setAddress(e.target.value)}
          placeholder="you@example.com"
          className="mt-2 block w-full rounded-xl border border-rule bg-paper px-4 py-3 text-ink placeholder:text-dim focus:border-gain focus:outline-none"
        />
      </div>

      <div className="mt-5">
        <div className="flex items-baseline justify-between gap-3">
          <label htmlFor={`${id}-message`} className="text-sm font-medium">
            {needsMessage(kind) ? 'Your message' : 'A note'}
          </label>
          {text.length > MESSAGE_MAX * 0.8 && (
            <span className="figures text-xs text-muted">
              {text.length.toLocaleString('en-US')} / {MESSAGE_MAX.toLocaleString('en-US')}
            </span>
          )}
        </div>
        <textarea
          id={`${id}-message`}
          name="message"
          required={needsMessage(kind)}
          minLength={needsMessage(kind) ? 3 : undefined}
          maxLength={MESSAGE_MAX}
          rows={only ? 3 : 5}
          placeholder={prompt}
          value={text}
          onChange={(e) => setText(e.target.value)}
          className="mt-2 block w-full resize-y rounded-xl border border-rule bg-paper px-4 py-3 text-ink placeholder:text-dim focus:border-gain focus:outline-none"
        />
      </div>

      {/* Hidden from people (and screen readers); bots fill it in. */}
      <div aria-hidden="true" className="absolute -left-[9999px] h-px w-px overflow-hidden">
        <label>
          Website
          <input type="text" name="website" tabIndex={-1} autoComplete="off" />
        </label>
      </div>

      <div className="mt-6 flex flex-wrap items-center gap-4">
        <button type="submit" disabled={sending} className="btn btn-primary disabled:opacity-60">
          {sending ? 'Sending…' : only === 'delete-account' ? 'Ask to delete my account' : kind === 'early-access' ? 'Get early access' : 'Send message'}
        </button>
        <p className="text-sm text-loss" role="alert" aria-live="polite">
          {state.status === 'error' ? state.error : ''}
        </p>
      </div>
    </form>
  );
}
