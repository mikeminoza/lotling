import type { Metadata } from 'next';
import Image from 'next/image';
import { Suspense } from 'react';

import { BuddyInvite, InviteCard } from '@/components/buddy-invite';
import { Container, Footer, Nav, StoreButtons } from '@/components/site-chrome';
import { prelaunch } from '@/lib/site';
import { pageMetadata } from '@/lib/seo';

export const metadata: Metadata = pageMetadata({
  title: 'You’re invited to be trading buddies',
  description: 'A friend invited you to keep each other honest on Lotling: you’d see each other’s level, discipline grade and streak, never money.',
  path: '/buddy',
  index: false,
});

/**
 * Where a buddy invite link lands: <site>/buddy?code=K7QM3XRT (inviteLink in src/lib/buddy.ts, with
 * EXPO_PUBLIC_SITE_URL set to this site). Messengers only make web addresses tappable, so the link
 * comes here, and the button opens the app with the code filled in, or shows where to get it.
 */
export default function BuddyPage() {
  return (
    <>
      <Nav />
      <main className="visor-field relative overflow-hidden">
        <Container className="flex flex-col items-center py-16 text-center sm:py-24">
          <Image src="/mascot/hero-happy.svg" alt="" width={120} height={188} priority className="breathe h-auto w-28" />
          <h1 className="display mt-6 max-w-[36rem] text-[clamp(2rem,6vw,3rem)] leading-[1.04]">
            You’re invited to be trading buddies
          </h1>
          <p className="lede mt-5 max-w-[34rem] text-muted">
            On Lotling you’d see each other’s level, discipline grade and streak for the week. Never anyone’s money.
          </p>

          <div className="mt-10 w-full max-w-[26rem]">
            <Suspense fallback={<InviteCard code={null} />}>
              <BuddyInvite />
            </Suspense>
          </div>

          <div className="mt-14 max-w-[34rem]">
            <h2 className="h3">Don’t have Lotling yet?</h2>
            <p className="mt-3 text-muted">
              {prelaunch
                ? 'Lotling is coming soon to Android and iPhone. Ask for early access and you’ll hear the day it’s out. '
                : 'Get it on your phone, then tap the link again, or type the code under Account › Buddies and leaderboard. '}
              An invite lasts 7 days.
            </p>
            <div className="mt-6">
              <StoreButtons center />
            </div>
          </div>
        </Container>
      </main>
      <Footer />
    </>
  );
}
