import type { MetadataRoute } from 'next';
import type { SiteConfig } from '@webcraft/types';

/** Build the standard robots.txt for a SiteConfig.
 *
 * Explicitly allows AI crawlers (GPTBot/ClaudeBot/PerplexityBot/Google-Extended)
 * since the AEO strategy depends on inclusion in their indexes.
 */
export function buildRobots(site: SiteConfig): MetadataRoute.Robots {
  const baseUrl = `https://${site.domain}`;

  return {
    rules: [
      {
        userAgent: '*',
        allow: '/',
        disallow: ['/api/', '/admin/'],
      },
      { userAgent: 'GPTBot', allow: '/' },
      { userAgent: 'ClaudeBot', allow: '/' },
      { userAgent: 'PerplexityBot', allow: '/' },
      { userAgent: 'Google-Extended', allow: '/' },
    ],
    sitemap: `${baseUrl}/sitemap.xml`,
    // `host:` deprecated by Google since 2018; some crawlers warn on it.
  };
}
