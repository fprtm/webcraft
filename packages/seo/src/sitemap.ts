import type { MetadataRoute } from 'next';
import type { SiteConfig } from '@webcraft/types';

interface SitemapEntry {
  /** Path with leading slash, e.g. `/services`. */
  path: string;
  /** Override default priority (0.0 - 1.0). */
  priority?: number;
  /** Override default changeFrequency. */
  changeFrequency?: MetadataRoute.Sitemap[number]['changeFrequency'];
  /** ISO date or Date instance; defaults to build time. */
  lastModified?: Date | string;
}

interface BuildSitemapInput {
  site: SiteConfig;
  /** Routes to include — caller derives from page registry + content lists. */
  entries: SitemapEntry[];
}

/** Build a Next.js MetadataRoute.Sitemap array from a list of paths. */
export function buildSitemap({
  site,
  entries,
}: BuildSitemapInput): MetadataRoute.Sitemap {
  const baseUrl = `https://${site.domain}`;
  const now = new Date();

  return entries.map((entry) => ({
    url: `${baseUrl}${entry.path}`,
    lastModified: entry.lastModified ?? now,
    changeFrequency: entry.changeFrequency ?? 'monthly',
    priority: entry.priority ?? (entry.path === '/' ? 1.0 : 0.7),
  }));
}
