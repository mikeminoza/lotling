import type { Metadata, Viewport } from 'next';
import localFont from 'next/font/local';

import { AUTHOR } from '@/lib/legal';
import { BING_VERIFICATION, DESCRIPTION, GOOGLE_VERIFICATION, HOME_TITLE, SITE_URL } from '@/lib/site';
import './globals.css';

/*
 * The fonts are cut down to what the site uses (see app/fonts/README.md): Archivo as two fixed
 * styles instead of every weight and width, and Inter to the weights 400 to 700.
 */

/** Headlines: Archivo at weight 800 and 125% wide. Preloaded: the first headline is the largest thing on screen. */
const display = localFont({
  src: './fonts/archivo-800-wide.woff2',
  weight: '800',
  variable: '--font-archivo',
});

/** Smaller titles (.h3): Archivo at weight 700 and 112% wide. Not preloaded: they're further down. */
const title = localFont({
  src: './fonts/archivo-700-semiwide.woff2',
  weight: '700',
  variable: '--font-archivo-title',
  preload: false,
});

/** Body text and every figure: Inter, as in the app. */
const body = localFont({
  src: './fonts/inter-variable-400-700.woff2',
  weight: '400 700',
  variable: '--font-inter',
});

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: { default: HOME_TITLE, template: '%s | Lotling' },
  description: DESCRIPTION,
  applicationName: 'Lotling',
  authors: [{ name: AUTHOR }],
  creator: AUTHOR,
  publisher: 'Lotling',
  alternates: { canonical: '/' },
  openGraph: {
    title: 'Lotling, the trading journal that levels up with you',
    description: DESCRIPTION,
    url: '/',
    siteName: 'Lotling',
    type: 'website',
    locale: 'en_US',
  },
  twitter: { card: 'summary_large_image', title: 'Lotling, the trading journal that levels up with you', description: DESCRIPTION },
  category: 'finance',
  verification: {
    ...(GOOGLE_VERIFICATION ? { google: GOOGLE_VERIFICATION } : {}),
    ...(BING_VERIFICATION ? { other: { 'msvalidate.01': BING_VERIFICATION } } : {}),
  },
};

export const viewport: Viewport = {
  themeColor: '#0B0B0C',
  colorScheme: 'dark',
};

export default function RootLayout({ children }: LayoutProps<'/'>) {
  return (
    <html lang="en" className={`${display.variable} ${title.variable} ${body.variable}`}>
      <body>{children}</body>
    </html>
  );
}
