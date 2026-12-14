/**
 * Addresses the landing page links to. Set them in the Vercel project (and in .env.local to try
 * them locally); see .env.example and the README's "Landing page" section. The site works before
 * the web app or either phone app is out: whatever isn't set yet shows as coming soon, and the
 * main button asks for early access instead.
 */

const trim = (url: string) => url.replace(/\/+$/, '');
const env = (value: string | undefined) => value?.trim() || null;

/** This site's own address, for share previews and the sitemap. */
export const SITE_URL = trim(env(process.env.NEXT_PUBLIC_SITE_URL) ?? 'http://localhost:3000');

/** The Lotling web app (the Expo site at the repo root), once it's online. */
const APP_URL = env(process.env.NEXT_PUBLIC_APP_URL);

/** Where the web app's pages are, or null until it's online. */
export const webApp = APP_URL
  ? {
      home: trim(APP_URL),
      signIn: `${trim(APP_URL)}/sign-in`,
      deleteAccount: `${trim(APP_URL)}/delete-account`,
      ea: `${trim(APP_URL)}/LotlingSync.ex5`,
    }
  : null;

/** The phone apps, iPhone first, each with where to get it: the App Store listing (or a TestFlight
 * invite while testing) and the Google Play listing (or an APK link). Null until it's out. */
export const PHONE_APPS: { platform: 'iPhone' | 'Android'; url: string | null }[] = [
  { platform: 'iPhone', url: env(process.env.NEXT_PUBLIC_IOS_URL) },
  { platform: 'Android', url: env(process.env.NEXT_PUBLIC_ANDROID_URL) },
];

/** The phone apps that are out, and those still to come. */
export const appsOut = PHONE_APPS.filter((a) => a.url !== null);
export const appsSoon = PHONE_APPS.filter((a) => a.url === null).map((a) => a.platform);

/** Nothing to download or open yet: the page asks for early access instead. */
export const prelaunch = webApp === null && appsOut.length === 0;

/** An email for questions, shown beside the form. Unset leaves the form as the only way. */
export const CONTACT_EMAIL = env(process.env.NEXT_PUBLIC_CONTACT_EMAIL);

/** Where the form and the early-access button point. */
export const EARLY_ACCESS = '/#early-access';

export const TAGLINE = 'Log every trade. See what you really made.';
export const DESCRIPTION =
  'Lotling is a trading journal that syncs with MetaTrader 5, tells you in plain sentences what your trades say, and has a little companion that levels up on discipline, not profit.';
