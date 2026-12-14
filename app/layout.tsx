import type { Metadata, Viewport } from 'next';
import { Archivo, Inter } from 'next/font/google';

import { DESCRIPTION, SITE_URL, TAGLINE } from '@/lib/site';
import './globals.css';

/** Headlines: Archivo stretched wide and heavy. */
const display = Archivo({
  variable: '--font-archivo',
  subsets: ['latin'],
  axes: ['wdth'],
});

/** Body text and every figure: Inter, as in the app. */
const body = Inter({
  variable: '--font-inter',
  subsets: ['latin'],
});

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: { default: `Lotling: ${TAGLINE}`, template: '%s | Lotling' },
  description: DESCRIPTION,
  applicationName: 'Lotling',
  openGraph: {
    title: 'Lotling, the trading journal that levels up with you',
    description: DESCRIPTION,
    siteName: 'Lotling',
    type: 'website',
  },
  twitter: { card: 'summary_large_image' },
};

export const viewport: Viewport = {
  themeColor: '#0B0B0C',
  colorScheme: 'dark',
};

export default function RootLayout({ children }: LayoutProps<'/'>) {
  return (
    // The inline script adds a class before React loads, so the class list differs on purpose.
    <html lang="en" className={`${display.variable} ${body.variable}`} suppressHydrationWarning>
      <head>
        {/* Lets the CSS hide what the opening animation brings in, only when scripts can run it. */}
        <script dangerouslySetInnerHTML={{ __html: "document.documentElement.classList.add('js')" }} />
      </head>
      <body>{children}</body>
    </html>
  );
}
