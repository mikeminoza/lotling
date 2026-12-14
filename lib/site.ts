/**
 * Addresses the landing page links to. Set them in the Vercel project (and in .env.local to try
 * them locally); see .env.example and the README's "Landing page" section.
 *
 * Lotling is a phone app only, for Android and iPhone: there's no browser version. This site is its
 * home on the web: the store links, the MT5 EA download, buddy invites, the email pictures and the
 * privacy pages. It works before either app is out: a phone without a store link shows as coming
 * soon, and with neither out the main button asks for early access.
 */

const trim = (url: string) => url.replace(/\/+$/, '');
const env = (value: string | undefined) => value?.trim() || null;

/**
 * This site's own address, for share previews, canonical links and the sitemap. The app's
 * EXPO_PUBLIC_SITE_URL is the same. Unset on Vercel, it falls back to the project's production
 * domain, so search engines are never sent to localhost or to a preview deployment.
 */
const vercelDomain = env(process.env.VERCEL_PROJECT_PRODUCTION_URL);
export const SITE_URL = trim(env(process.env.NEXT_PUBLIC_SITE_URL) ?? (vercelDomain ? `https://${vercelDomain}` : 'http://localhost:3000'));

/** Codes from Google Search Console and Bing Webmaster Tools that prove the site is yours. Optional. */
export const GOOGLE_VERIFICATION = env(process.env.GOOGLE_SITE_VERIFICATION);
export const BING_VERIFICATION = env(process.env.BING_SITE_VERIFICATION);

/** The phone apps, Android first, each with where to get it: the Google Play listing (or an APK link)
 * and the App Store listing (or a TestFlight invite while testing). Null until it's out. */
export const PHONE_APPS: { platform: 'Android' | 'iPhone'; url: string | null }[] = [
  { platform: 'Android', url: env(process.env.NEXT_PUBLIC_ANDROID_URL) },
  { platform: 'iPhone', url: env(process.env.NEXT_PUBLIC_IOS_URL) },
];

/** The phone apps that are out, and those still to come. */
export const appsOut = PHONE_APPS.filter((a) => a.url !== null);
export const appsSoon = PHONE_APPS.filter((a) => a.url === null).map((a) => a.platform);

/** Neither app is out yet: the page asks for early access instead. */
export const prelaunch = appsOut.length === 0;

/** The MT5 EA, served from public/ (scripts/build-ea.mjs at the repo root puts it there). The app links here too. */
export const EA_URL = '/LotlingSync.ex5';

/** Opens the installed app at a route, like pnltracker://buddy?code=… (the scheme in app.json). */
export const appLink = (route: string) => `pnltracker://${route.replace(/^\/+/, '')}`;

/** An email for questions, shown beside the form. Unset leaves the form as the only way. */
export const CONTACT_EMAIL = env(process.env.NEXT_PUBLIC_CONTACT_EMAIL);

/** Where the form and the early-access button point. */
export const EARLY_ACCESS = '/#early-access';

/** The home page's title in search results: what people search for first ("trading journal"), under 60 characters. */
export const HOME_TITLE = 'Lotling: free trading journal app with MetaTrader 5 sync';
/** For search results and link previews: kept under about 155 characters, where results cut off. */
export const DESCRIPTION =
  'Lotling is a free trading journal app for Android and iPhone. It syncs with MetaTrader 5 and tells you in plain sentences what your trades say.';
