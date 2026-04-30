import type { MetadataRoute } from 'next';
import type { SiteConfig } from '@webcraft/types';

/** Build the standard robots.txt for a SiteConfig. */
export function buildRobots(site: SiteConfig): MetadataRoute.Robots {
  const baseUrl = `https://${site.domain}`;

  return {
    rules: [
      {
        userAgent: '*',
        allow: '/',
        disallow: ['/api/', '/admin/'],
      },
    ],
    sitemap: `${baseUrl}/sitemap.xml`,
    host: baseUrl,
  };
}
