import type { Metadata } from 'next';

import { Bullets, DocPage, DocSection, TextLink } from '@/components/doc';
import { AUTHOR, BACKUP_DAYS, MESSAGES_KEPT, POLICY_UPDATED } from '@/lib/legal';
import { CONTACT_EMAIL } from '@/lib/site';
import { pageMetadata } from '@/lib/seo';

export const metadata: Metadata = pageMetadata({
  title: 'Privacy policy',
  description: 'What Lotling, the trading journal, keeps about you, who handles it, and how to delete it.',
  path: '/privacy',
});

/**
 * The privacy policy, for the store listings. It describes what the code actually stores: keep it in
 * step with the app's copy (src/app/privacy.tsx at the repo root) and with what the app and this
 * site keep.
 */
export default function PrivacyPage() {
  return (
    <DocPage title="Privacy policy" updated={POLICY_UPDATED}>
      <p className="lede text-muted">
        Lotling is a trading journal app for Android and iPhone, made by {AUTHOR}. This page explains what Lotling keeps about you, why, who else handles
        it, and how to delete it. Lotling has no ads and no ad or analytics tools, and your data is never sold.
      </p>

      <DocSection title="What Lotling keeps">
        <Bullets
          items={[
            {
              lead: 'Your login.',
              text: 'Your email address, and your password stored only as a scrambled hash. If you sign in with Google, Google shares your name, email address and the address of your Google profile picture. If you sign in with Apple, Apple shares the name you allow and your email address, or a private relay address if you choose to hide yours.',
            },
            {
              lead: 'Your trades.',
              text: 'Symbol, side, size, prices, stop, fees, the day it closed, and your notes, setups and mistakes, whether typed in, imported from a file or synced from MetaTrader 5.',
            },
            {
              lead: 'Your journal and limits.',
              text: 'Each day’s plan and review, your daily goal and loss limit, and your phone’s time zone, so trades land on the right day.',
            },
            {
              lead: 'Your profile and mascot.',
              text: 'The name you choose, an optional profile photo, and your mascot’s name and costume.',
            },
            {
              lead: 'Buddies.',
              text: 'Your buddy card (mascot, level, this week’s discipline grade, challenges done and disciplined-days streak), your invite code and who you’re paired with.',
            },
            {
              lead: 'MetaTrader 5, if you connect it.',
              text: 'The Lotling EA sends your closed trades from the computer that runs MT5. Each one carries your MT5 account number and position number, so a trade is never saved twice. While you connect, the account number and server name are kept with the code until it expires (15 minutes). Sync keys are stored only as a hash, with when each was made and last used, which version of the EA uses it and which MT5 and Windows versions it runs on, and when its trades last came in.',
            },
            {
              lead: 'When you use the app.',
              text: 'The days you open Lotling, with the app’s version and whether it’s Android or iPhone, so we know how many people use it and which versions still need to work. Kept for 400 days.',
            },
            {
              lead: 'When you ask for help.',
              text: 'Our replies to your messages, and short notes about what you asked, kept with your account so whoever answers next knows what was said.',
            },
            {
              lead: 'Messages you send from this website.',
              text: `What you write, what it’s about (a question, an idea, a problem, early access or deleting an account), when you sent it, and your email address if you give one. They’re kept for ${MESSAGES_KEPT}, then deleted.`,
            },
          ]}
        />
      </DocSection>

      <DocSection title="What stays on your phone">
        <p>
          These never leave your device: a copy of your data so the app works offline, the app lock setting, animation and
          sharing choices, and which level-ups you’ve seen. The app lock uses your phone’s own fingerprint or face unlock;
          Lotling only learns whether it succeeded. Reminders about your goal and loss limit are made on the phone, so no
          notification address is sent anywhere. Pictures you share are made on the phone and go only where you send them.
          The app only sees the one photo you pick for your profile.
        </p>
      </DocSection>

      <DocSection title="How it’s used">
        <p>
          Only to run Lotling for you: to show your stats, insights and progress, to keep your devices in sync, to sign you in,
          and to show your card to the buddies you pair with. A message you send from this website is used to answer it, and
          an early-access email only to tell you when Lotling is out. Nothing is used for advertising or profiling.
        </p>
      </DocSection>

      <DocSection title="Who else sees it">
        <Bullets
          items={[
            {
              lead: 'Your buddies',
              text: 'see your buddy card and when it was last updated. Never your P&L, trades, journal, limits or email.',
            },
            {
              lead: 'Supabase',
              text: 'hosts the database, sign-in, profile photos and the messages sent from this website. Each person can only reach their own rows, and only Lotling’s admins can read the messages.',
            },
            {
              lead: 'Lotling’s admins',
              text: 'see your account’s email, how you sign in and how much it holds (not your trades, journal or P&L, unless you ask for a copy of your data), to help you and keep Lotling running. They can suspend or delete an account that breaks the rules. Everything they do is logged.',
            },
            {
              lead: 'Our email provider',
              text: 'sends sign-in emails and our replies to you.',
            },
            { lead: 'Google', text: 'handles the sign-in when you choose Continue with Google.' },
            { lead: 'Apple', text: 'handles the sign-in when you choose Continue with Apple on an iPhone.' },
            {
              lead: 'Expo',
              text: 'delivers app updates. When the app checks for one, Expo receives the app’s version, your platform and a random ID for this install.',
            },
            {
              lead: 'Vercel',
              text: 'hosts this website, and keeps the usual short-lived server logs (such as IP address and browser) of visits.',
            },
          ]}
        />
        <p>
          Your profile photo is stored at an address with a long random part. The app only shows it to you, but anyone who had
          the exact address could open it. These services may process data in countries other than yours. Lotling shares
          nothing else, except where the law requires it.
        </p>
      </DocSection>

      <DocSection title="Security">
        <p>
          Everything travels over encrypted connections. The database only lets each signed-in person read and change their
          own data, and buddies only each other’s cards. Passwords and sync keys are never stored in readable form.
        </p>
      </DocSection>

      <DocSection title="How long it’s kept">
        <p>
          Your data is kept while you have an account. Deleting your account removes it straight away; it may linger in the
          database host’s backups for up to {BACKUP_DAYS} days until they’re replaced. Unused MT5 connection codes are cleared
          out once they expire, and records of wrong codes typed in are kept for a day to stop guessing. Messages sent from this
          website, and our replies, are kept for {MESSAGES_KEPT}. The days you used the app are kept for 400 days.
        </p>
      </DocSection>

      <DocSection title="Your choices">
        <Bullets
          items={[
            'See and change your trades, journal, limits and profile in the app at any time.',
            'Delete a trade, all trades, your profile photo, a buddy or an MT5 sync key whenever you like.',
            'Delete your account and everything in it from Account › Delete account in the app, or ask for it to be deleted on this website.',
            'Ask for a copy of everything Lotling keeps about you, by sending a message from this website. It’s emailed to your account’s address.',
            'Have a message you sent from this website deleted sooner, or take your email off the early-access list, by sending a message from the same email address.',
          ]}
        />
        <p>
          <TextLink href="/delete-account">How to delete your account</TextLink>
        </p>
      </DocSection>

      <DocSection title="Children">
        <p>Lotling is for adults who trade. It isn’t meant for children under 13, and doesn’t knowingly keep their data.</p>
      </DocSection>

      <DocSection title="Changes and contact">
        <p>If this policy changes, the date at the top changes with it.</p>
        <p>
          For questions about your data or this policy, <TextLink href="/#contact">send a message</TextLink>
          {CONTACT_EMAIL ? (
            <>
              {' '}or email <TextLink href={`mailto:${CONTACT_EMAIL}`}>{CONTACT_EMAIL}</TextLink>
            </>
          ) : null}
          .
        </p>
      </DocSection>
    </DocPage>
  );
}
