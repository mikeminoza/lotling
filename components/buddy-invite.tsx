'use client';

import { useSearchParams } from 'next/navigation';

import { appLink } from '@/lib/site';

/** The app's invite codes: 8 letters and numbers, without I, L, O or U (src/lib/buddy.ts). */
const CODE = /^[0-9A-HJKMNP-TV-Z]{8}$/;

/** The code from a buddy link like /buddy?code=K7QM3XRT, or null when it has none that could be right. */
function readCode(raw: string | null): string | null {
  const code = (raw ?? '').toUpperCase().replace(/[^0-9A-Z]/g, '');
  return CODE.test(code) ? code : null;
}

/** "K7QM-3XRT": easier to read out and to type, as the app shows it. */
const formatCode = (code: string) => `${code.slice(0, 4)}-${code.slice(4)}`;

/**
 * The code from the link and a button that opens the app's buddy screen with it filled in. Reads
 * the address in the browser, so the page around it can be built ahead of time.
 */
export function BuddyInvite() {
  const code = readCode(useSearchParams().get('code'));
  return <InviteCard code={code} />;
}

/** What shows before the browser has read the address, and when the link has no code. */
export function InviteCard({ code }: { code: string | null }) {
  return (
    <div className="rounded-[1.6rem] border border-rule bg-surface p-6 text-center sm:p-8">
      {code ? (
        <>
          <p className="text-sm text-muted">Their invite code</p>
          <p className="figures display mt-2 text-[clamp(2rem,9vw,2.8rem)] tracking-[0.06em] text-gain">{formatCode(code)}</p>
        </>
      ) : (
        <p className="text-muted">Ask your friend for their invite code, then type it in the app.</p>
      )}
      <a href={appLink(code ? `buddy?code=${code}` : 'buddy')} className="btn btn-primary mt-6">
        Open in Lotling
      </a>
    </div>
  );
}
