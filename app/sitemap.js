const SITE_URL = 'https://www.happyscollisioncenter.com';

export const dynamic = 'force-static';

export default function sitemap() {
  return [
    {
      url: `${SITE_URL}/`,
      lastModified: new Date('2026-12-16'),
      changeFrequency: 'monthly',
      priority: 1,
    },
  ];
}
