import type { Metadata } from 'next';
import { notFound } from 'next/navigation';
import { MDXRemote } from 'next-mdx-remote/rsc';
import { buildMetadata, articleSchema, breadcrumbSchema } from '@webcraft/seo';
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
      ...(post.image ? { ogImage: post.image } : {}),
    },
  });
}

const dataMap: Record<string, unknown> = { footer };

function formatDate(iso: string): string {
  return new Date(iso).toLocaleDateString('id-ID', {
    year: 'numeric',
    month: 'long',
    day: 'numeric',
  });
}

export default async function BlogPostPage({ params }: RouteParams) {
  const { slug } = await params;
  const post = await getPostBySlug(slug);
  if (!post) notFound();

  const article = articleSchema(site, {
    title: post.title,
    slug: post.slug,
    datePublished: post.date,
    ...(post.description ? { description: post.description } : {}),
    ...(post.author ? { authorName: post.author } : {}),
    ...(post.image ? { image: post.image } : {}),
  });
  const crumbs = breadcrumbSchema([
    { name: 'Beranda', url: `https://${site.domain}` },
    { name: 'Blog', url: `https://${site.domain}/blog` },
    { name: post.title, url: `https://${site.domain}/blog/${post.slug}` },
  ]);

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(article) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(crumbs) }}
      />
      <article className="container mx-auto max-w-3xl px-4 py-16">
        <p className="text-muted-foreground text-sm">{formatDate(post.date)}</p>
        <h1 className="mt-2 text-4xl font-bold leading-tight md:text-5xl">
          {post.title}
        </h1>
        {post.description ? (
          <p className="text-muted-foreground mt-4 text-lg">{post.description}</p>
        ) : null}
        <div className="prose prose-neutral dark:prose-invert mt-10 max-w-none">
          <MDXRemote source={post.content} />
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
