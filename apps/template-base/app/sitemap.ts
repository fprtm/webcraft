import type { MetadataRoute } from 'next';
import { buildSitemap } from '@webcraft/seo';
import { site } from '../content/site.config';

export default function sitemap(): MetadataRoute.Sitemap {
  return buildSitemap({
    site,
    entries: [
      { path: '/', priority: 1.0, changeFrequency: 'weekly' },
      { path: '/tentang' },
      { path: '/layanan' },
      { path: '/faq' },
      { path: '/kontak' },
    ],
  });
}
