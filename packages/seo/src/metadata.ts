import type { Metadata } from 'next';
import type { SiteConfig } from '@webcraft/types';

interface BuildMetadataInput {
  site: SiteConfig;
  /** Page-specific overrides; falls back to site defaults. */
  page?: {
    title?: string;
    description?: string;
    /** Path with leading slash, e.g. `/services`. */
    path?: string;
    /** Absolute URL or root-relative path to the OG image. */
    image?: string;
    noindex?: boolean;
  };
}

/**
 * Build a Next.js Metadata object from SiteConfig + per-page overrides.
 *
 * Centralises Open Graph, Twitter, canonical, robots, and locale so every
 * page-level `generateMetadata()` only has to pass title/description/path.
 */
export function buildMetadata({ site, page = {} }: BuildMetadataInput): Metadata {
  const baseUrl = `https://${site.domain}`;
  const title = page.title ?? site.name;
  const description = page.description ?? site.description;
  const url = page.path ? `${baseUrl}${page.path}` : baseUrl;
  // Default to the dynamic OG endpoint so missing /og-default.jpg never 404s.
  const image =
    page.image ??
    site.seo.ogImage ??
    `${baseUrl}/api/og/${encodeURIComponent(page.path ?? 'home')}`;
  // OpenGraph wants underscore form (id_ID); SiteConfig.locale uses BCP47 dash (id-ID).
  const ogLocale = (site.locale ?? 'id_ID').replace('-', '_');

  return {
    metadataBase: new URL(baseUrl),
    title: {
      default: title,
      template: `%s | ${site.name}`,
    },
    description,
    keywords: site.seo.keywords,
    alternates: { canonical: url },
    robots: page.noindex ? { index: false, follow: false } : { index: true, follow: true },
    openGraph: {
      title,
      description,
      url,
      siteName: site.name,
      images: [{ url: image, width: 1200, height: 630, alt: title }],
      locale: ogLocale,
      type: 'website',
    },
    twitter: {
      card: 'summary_large_image',
      title,
      description,
      images: [image],
    },
    icons: {
      icon: site.brand.favicon,
      apple: '/apple-touch-icon.png',
    },
  };
}
