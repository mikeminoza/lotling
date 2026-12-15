import type { Metadata } from 'next';

import { Bullets, DocPage, DocSection, Steps, TextLink } from '@/components/doc';
import { MessageForm } from '@/components/message-form';
import { AUTHOR, BACKUP_DAYS, MESSAGES_KEPT } from '@/lib/legal';
import { pageMetadata } from '@/lib/seo';

export const metadata: Metadata = pageMetadata({
  title: 'Delete your account',
  description: 'How to delete your Lotling account and everything in it, and what’s removed.',
  path: '/delete-account',
});

/**
 * How to delete an account, for the store listings: Google Play asks for a page where people can
 * ask for it without the app. Requests arrive in public.site_messages as kind delete-account; the
 * README's "Landing page" section says how to carry one out. Keep in step with the app's copy
 * (src/app/delete-account.tsx at the repo root).
 */
export default function DeleteAccountPage() {
  return (
    <DocPage title="Delete your account">
      <p className="lede text-muted">
        Lotling, the trading journal made by {AUTHOR}, lets you delete your account and everything in it yourself, at any
        time. It takes effect straight away.
      </p>

      <DocSection title="Delete it in the app">
        <Steps
          items={[
            'Open Lotling on your phone and sign in with the email, Google or Apple account you use.',
            'Open Account, and under Delete data tap Delete account.',
            'Confirm. Your account is deleted straight away and you’re signed out.',
          ]}
        />
        <p className="text-sm">Forgot your password? Choose “Forgot password?” on the sign-in screen to reset it first.</p>
      </DocSection>

      <DocSection title="Can’t get into the app?" id="request">
        <p>
          Ask for it here, from the email address your account uses. You’ll get an email to check the account is yours before
          anything is deleted, and another once it’s done.
        </p>
        <div className="pt-2 text-ink">
          <MessageForm only="delete-account" />
        </div>
      </DocSection>

      <DocSection title="What’s deleted">
        <Bullets
          items={[
            'Your login: email, password, and the link to your Google or Apple account.',
            'Every trade, journal entry and tag, and your daily goal, loss limit and time zone.',
            'Your profile name and photo, and your mascot’s name and costume.',
            'Your buddy card, invite code and pairings. Your buddies stop seeing you.',
            'Your MT5 sync keys and connections. A connected EA stops syncing.',
            'The days you used the app, and Lotling’s notes about your account.',
            'Your saved XP and badges, the notes that keep deleted trades from coming back, and the phones set up for notifications.',
            'The offline copy on the phone you delete from.',
          ]}
        />
      </DocSection>

      <DocSection title="What’s kept">
        <p>
          On Lotling’s servers, only the messages you sent from the website, until they’re cleared after {MESSAGES_KEPT}. Other copies may remain in the database host’s backups for up to {BACKUP_DAYS} days, until
          they’re replaced. Other phones you used keep their offline copy until you delete the app there or sign in with a
          different account. Pictures you shared yourself stay wherever you sent them.
        </p>
      </DocSection>

      <DocSection title="Delete only some data">
        <p>
          Without deleting your account, you can delete single trades, all trades (Account › Delete all trades), your profile
          photo (Account › Edit profile), a buddy, or an MT5 sync key.
        </p>
      </DocSection>

      <p>
        <TextLink href="/privacy">Privacy policy</TextLink>
      </p>
    </DocPage>
  );
}
