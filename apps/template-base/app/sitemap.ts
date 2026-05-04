import type { MetadataRoute } from 'next';
import { buildSitemap } from '@webcraft/seo';
import { site } from '../content/site.config';
import { services } from '../content/data/home';
import { getAllPosts } from '../lib/blog';

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const posts = await getAllPosts();

  return buildSitemap({
    site,
    entries: [
      { path: '/', priority: 1.0, changeFrequency: 'weekly' },
      { path: '/tentang', priority: 0.7 },
      { path: '/layanan', priority: 0.9, changeFrequency: 'monthly' },
      ...services.items.map((s) => ({
        path: `/layanan/${s.slug}`,
        priority: 0.8,
        changeFrequency: 'monthly' as const,
      })),
      { path: '/galeri', priority: 0.6 },
      { path: '/faq', priority: 0.6 },
      { path: '/kontak', priority: 0.7 },
      ...(site.features.blog
        ? [
            { path: '/blog', priority: 0.8, changeFrequency: 'weekly' as const },
            ...posts.map((p) => ({
              path: `/blog/${p.slug}`,
              priority: 0.7,
              changeFrequency: 'monthly' as const,
              lastModified: new Date(p.date),
            })),
          ]
        : []),
    ],
  });
}
