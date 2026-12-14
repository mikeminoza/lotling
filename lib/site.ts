/**
 * Addresses the landing page links to. Set them in the Vercel project (and in .env.local to try
 * them locally); see the README's "Landing page" section.
 */

const trim = (url: string) => url.replace(/\/+$/, '');

/** This site's own address, for share previews and the sitemap. */
export const SITE_URL = trim(process.env.NEXT_PUBLIC_SITE_URL ?? 'http://localhost:3000');

/** The Lotling web app (the Expo site): sign-in, the privacy pages and the EA download live there. */
export const APP_URL = trim(process.env.NEXT_PUBLIC_APP_URL ?? 'http://localhost:8081');

/** The Google Play listing, or a direct APK link while there's none. Unset hides the Android button. */
export const ANDROID_URL = process.env.NEXT_PUBLIC_ANDROID_URL || null;

/** Where questions go. Unset hides the contact link. */
export const CONTACT_EMAIL = process.env.NEXT_PUBLIC_CONTACT_EMAIL || null;

export const links = {
  signUp: `${APP_URL}/sign-in`,
  privacy: `${APP_URL}/privacy`,
  deleteAccount: `${APP_URL}/delete-account`,
  ea: `${APP_URL}/LotlingSync.ex5`,
};

export const TAGLINE = 'Log every trade. See what you really made.';
export const DESCRIPTION =
  'Lotling is a trading journal that syncs with MetaTrader 5, tells you in plain sentences what your trades say, and has a little companion that levels up on discipline, not profit.';
