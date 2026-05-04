import type { Metadata } from 'next';
import Link from 'next/link';
import { buildMetadata } from '@webcraft/seo';
import { RenderBlocks } from '@webcraft/blocks/registry';
import { CtaWaFloating } from '@webcraft/blocks/cta';
import { site } from '../../content/site.config';
import { footer } from '../../content/data/home';
import { getAllPosts } from '../../lib/blog';

export const metadata: Metadata = buildMetadata({
  site,
  page: {
    title: 'Blog',
    description: `Tips, panduan, dan cerita dari ${site.name}.`,
    path: '/blog',
  },
});

const dataMap: Record<string, unknown> = {
  hero: {
    eyebrow: 'Blog',
    headline: 'Tips & panduan terbaru',
    subheadline: 'Kami berbagi pengalaman dan praktik terbaik agar kamu bisa mengambil keputusan lebih percaya diri.',
  },
  footer,
};

function formatDate(iso: string): string {
  return new Date(iso).toLocaleDateString('id-ID', {
    year: 'numeric',
    month: 'long',
    day: 'numeric',
  });
}

export default async function BlogIndexPage() {
  const posts = await getAllPosts();
  return (
    <>
      <RenderBlocks
        site={site}
        instances={[{ block: 'hero', variant: 'minimal', data: 'hero' }]}
        dataMap={dataMap}
      />
      <section className="container mx-auto px-4 py-12">
        {posts.length === 0 ? (
          <p className="text-muted-foreground text-center">Belum ada artikel.</p>
        ) : (
          <ul className="grid gap-8 md:grid-cols-2 lg:grid-cols-3">
            {posts.map((post) => (
              <li
                key={post.slug}
                className="rounded-lg border bg-card p-6 transition hover:shadow-md"
              >
                <Link href={`/blog/${post.slug}`} className="block">
                  <p className="text-muted-foreground text-xs uppercase tracking-wide">
                    {formatDate(post.date)}
                  </p>
                  <h2 className="mt-2 text-xl font-semibold leading-tight">
                    {post.title}
                  </h2>
                  {post.description ? (
                    <p className="text-muted-foreground mt-3 text-sm">
                      {post.description}
                    </p>
                  ) : null}
                  <span className="text-primary mt-4 inline-block text-sm font-medium">
                    Baca selengkapnya →
                  </span>
                </Link>
              </li>
            ))}
          </ul>
        )}
      </section>
      <RenderBlocks
        site={site}
        instances={[{ block: 'footer', variant: 'detailed-multi-column', data: 'footer' }]}
        dataMap={dataMap}
      />
      <CtaWaFloating site={site} />
    </>
  );
}
