import type { MetadataRoute } from 'next';
import { getCollections, getResources } from '@/lib/resources';

export const dynamic = 'force-static';

const SITE_URL = 'https://hieudoanm.github.io/awesome-psychology/';

const interactiveUrls = [
  `${SITE_URL}games`,
  `${SITE_URL}games/psychology`,
  ...getResources()
    .map((resource) => resource.url)
    .filter((url) => url.startsWith(SITE_URL))
    .map((url) => url.replace(/\/$/, '')),
];

const sitemap = (): MetadataRoute.Sitemap => [
  { url: `${SITE_URL}`, changeFrequency: 'weekly', priority: 1 },

  { url: `${SITE_URL}collections`, changeFrequency: 'monthly', priority: 0.7 },
  { url: `${SITE_URL}news`, changeFrequency: 'weekly', priority: 0.4 },
  ...[...new Set(interactiveUrls)].map((url) => ({
    url,
    changeFrequency: 'monthly' as const,
    priority: 0.6,
  })),
  ...getCollections().map((collection) => ({
    url: `${SITE_URL}collections/${collection.slug}`,
    changeFrequency: 'monthly' as const,
    priority: 0.6,
  })),
  ...getResources().map((resource) => ({
    url: `${SITE_URL}resources/${resource.slug}`,
    changeFrequency: 'monthly' as const,
    priority: 0.5,
  })),
];

export default sitemap;
