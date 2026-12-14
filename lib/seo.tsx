import type { Metadata } from 'next';

import { AUTHOR } from '@/lib/legal';
import { DESCRIPTION, PHONE_APPS, SITE_URL } from '@/lib/site';

/** The link preview picture made by app/opengraph-image.tsx. */
const PREVIEW = { url: '/opengraph-image', width: 1200, height: 630, alt: 'Lotling: find your leaks, keep more of what you make' };

/**
 * A page's metadata with everything search engines and link previews read: its own title and
 * description in the preview too (not the home page's), and its address as the canonical URL.
 * The preview picture is named here because a page that sets its own preview fields no longer
 * inherits the one from app/opengraph-image.tsx.
 */
export function pageMetadata({ title, description, path, index = true }: { title: string; description: string; path: string; index?: boolean }): Metadata {
  const shared = `${title} | Lotling`;
  return {
    title,
    description,
    alternates: { canonical: path },
    openGraph: { title: shared, description, url: path, siteName: 'Lotling', type: 'website', locale: 'en_US', images: [PREVIEW] },
    twitter: { card: 'summary_large_image', title: shared, description, images: [PREVIEW] },
    ...(index ? {} : { robots: { index: false, follow: true } }),
  };
}

/** A question and its answer as plain text, for the FAQ's structured data. */
export type Answered = { q: string; a: string };

/**
 * What the home page is, for search engines and AI answers: who makes Lotling, the site, the app
 * (free, on Android and iPhone, a finance app) and its questions with their answers.
 */
export function homeStructuredData(faq: Answered[]) {
  const org = `${SITE_URL}/#organization`;
  const stores = PHONE_APPS.flatMap((p) => (p.url ? [p.url] : []));
  return {
    '@context': 'https://schema.org',
    '@graph': [
      {
        '@type': 'Organization',
        '@id': org,
        name: 'Lotling',
        url: SITE_URL,
        logo: `${SITE_URL}/email/mark.png`,
        founder: { '@type': 'Person', name: AUTHOR },
      },
      {
        '@type': 'WebSite',
        '@id': `${SITE_URL}/#website`,
        url: SITE_URL,
        name: 'Lotling',
        inLanguage: 'en',
        publisher: { '@id': org },
      },
      {
        '@type': 'MobileApplication',
        '@id': `${SITE_URL}/#app`,
        name: 'Lotling',
        description: DESCRIPTION,
        url: SITE_URL,
        image: `${SITE_URL}/opengraph-image`,
        operatingSystem: 'Android, iOS',
        applicationCategory: 'FinanceApplication',
        applicationSubCategory: 'Trading journal',
        inLanguage: 'en',
        isAccessibleForFree: true,
        offers: { '@type': 'Offer', price: '0', priceCurrency: 'USD' },
        featureList: [
          'Syncs closed trades from MetaTrader 5 automatically',
          'Imports CSV and Excel exports from any broker, and MT5 history reports',
          'Plain-language insights on what is working and what is costing you',
          'Weekly discipline report card with what your rules would have saved',
          'Daily goal, loss limit and a cooldown after three losses in a row',
          'Pre-market plans and end-of-day reviews',
          'Forex, CFDs, stocks, options, futures and crypto',
        ],
        publisher: { '@id': org },
        ...(stores.length ? { downloadUrl: stores, sameAs: stores } : {}),
      },
      {
        '@type': 'FAQPage',
        '@id': `${SITE_URL}/#faq`,
        mainEntity: faq.map(({ q, a }) => ({ '@type': 'Question', name: q, acceptedAnswer: { '@type': 'Answer', text: a } })),
      },
    ],
  };
}

/** Structured data as a script tag. `<` is escaped so no text in it can close the tag early. */
export function JsonLd({ data }: { data: object }) {
  return <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(data).replace(/</g, '\\u003c') }} />;
}
