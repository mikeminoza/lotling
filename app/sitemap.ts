import type { MetadataRoute } from 'next';

import { POLICY_UPDATED } from '@/lib/legal';
import { SITE_URL } from '@/lib/site';

export default function sitemap(): MetadataRoute.Sitemap {
  return [
    { url: SITE_URL, changeFrequency: 'monthly', priority: 1 },
    { url: `${SITE_URL}/privacy`, lastModified: new Date(POLICY_UPDATED), changeFrequency: 'yearly', priority: 0.3 },
    { url: `${SITE_URL}/delete-account`, lastModified: new Date(POLICY_UPDATED), changeFrequency: 'yearly', priority: 0.3 },
  ];
}
