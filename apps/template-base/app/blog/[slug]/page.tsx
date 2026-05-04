import type { Metadata } from 'next';
import { notFound } from 'next/navigation';
import { MDXRemote } from 'next-mdx-remote/rsc';
import { buildMetadata } from '@webcraft/seo';
import { ArticleJsonLd, BreadcrumbJsonLd } from '@webcraft/seo/jsonld';
import { RenderBlocks } from '@webcraft/blocks/registry';
import { CtaWaFloating } from '@webcraft/blocks/cta';
import { site } from '../../../content/site.config';
import { footer } from '../../../content/data/home';
import { getAllPosts, getPostBySlug } from '../../../lib/blog';

interface RouteParams {
  params: Promise<{ slug: string }>;
}

export async function generateStaticParams() {
  const posts = await getAllPosts();
  return posts.map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({ params }: RouteParams): Promise<Metadata> {
  const { slug } = await params;
  const post = await getPostBySlug(slug);
  if (!post) return {};
  return buildMetadata({
    site,
    page: {
      title: post.title,
      description: post.description ?? site.description,
      path: `/blog/${post.slug}`,
      ...(post.image ? { image: post.image } : {}),
    },
  });
}

const dataMap: Record<string, unknown> = { footer };

// Use a fixed Jakarta timezone so SSR ↔ client hydrate the same string.
const dateFormatter = new Intl.DateTimeFormat('id-ID', {
  year: 'numeric',
  month: 'long',
  day: 'numeric',
  timeZone: 'Asia/Jakarta',
});

function formatDate(iso: string): string {
  return dateFormatter.format(new Date(iso));
}

export default async function BlogPostPage({ params }: RouteParams) {
  const { slug } = await params;
  const post = await getPostBySlug(slug);
  if (!post) notFound();

  return (
    <>
      <ArticleJsonLd
        site={site}
        article={{
          title: post.title,
          slug: post.slug,
          datePublished: post.date,
          ...(post.description ? { description: post.description } : {}),
          ...(post.author ? { authorName: post.author } : {}),
          ...(post.image ? { image: post.image } : {}),
        }}
      />
      <BreadcrumbJsonLd
        items={[
          { name: 'Beranda', url: `https://${site.domain}` },
          { name: 'Blog', url: `https://${site.domain}/blog` },
          { name: post.title, url: `https://${site.domain}/blog/${post.slug}` },
        ]}
      />
      <article className="container mx-auto max-w-3xl px-4 py-16">
        <p className="text-muted-foreground text-sm">{formatDate(post.date)}</p>
        <h1 className="mt-2 text-4xl font-bold leading-tight md:text-5xl">{post.title}</h1>
        {post.description ? (
          <p className="text-muted-foreground mt-4 text-lg">{post.description}</p>
        ) : null}
        <div className="prose prose-neutral dark:prose-invert mt-10 max-w-none">
          {/* Empty components map locks down JSX usage in author MDX —
              no custom React imports executed at render time. */}
          <MDXRemote source={post.content} components={{}} />
        </div>
      </article>
      <RenderBlocks
        site={site}
        instances={[{ block: 'footer', variant: 'detailed-multi-column', data: 'footer' }]}
        dataMap={dataMap}
      />
      <CtaWaFloating site={site} />
    </>
  );
}
