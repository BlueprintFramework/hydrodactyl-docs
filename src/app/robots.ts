import type { MetadataRoute } from 'next';

export const dynamic = 'force-static';

const baseUrl = 'https://hydrodactyl.dev';

export default function robots(): MetadataRoute.Robots {
  return {
    rules: [
      {
        userAgent: '*',
        allow: '/',
        disallow: '/api/',
      },
    ],
    sitemap: `${baseUrl}/sitemap.xml`,
  };
}
