import type { Metadata } from 'next';
import { notFound } from 'next/navigation';
import { buildMetadata } from '@webcraft/seo';
import { BreadcrumbJsonLd, ServiceJsonLd } from '@webcraft/seo/jsonld';
import { RenderBlocks } from '@webcraft/blocks/registry';
import { CtaWaFloating } from '@webcraft/blocks/cta';
import { site } from '../../../content/site.config';
import { ctaWa, footer, services, testimonials } from '../../../content/data/home';

interface PageProps {
  params: Promise<{ slug: string }>;
}

export async function generateStaticParams() {
  return services.items.map((s) => ({ slug: s.slug }));
}

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const { slug } = await params;
  const svc = services.items.find((s) => s.slug === slug);
  if (!svc) return buildMetadata({ site, page: { title: 'Layanan' } });
  return buildMetadata({
    site,
    page: {
      title: svc.name,
      description: svc.description,
      path: `/layanan/${svc.slug}`,
    },
  });
}

export default async function LayananDetailPage({ params }: PageProps) {
  const { slug } = await params;
  const svc = services.items.find((s) => s.slug === slug);
  if (!svc) notFound();

  const dataMap: Record<string, unknown> = {
    hero: {
      eyebrow: svc.category ?? 'Layanan',
      headline: svc.name,
      subheadline: svc.description,
      ctaPrimary: { label: 'Pesan via WhatsApp', href: 'wa:', variant: 'default' as const },
    },
    testimonials,
    ctaWa,
    footer,
  };

  return (
    <>
      <ServiceJsonLd site={site} service={svc} />
      <BreadcrumbJsonLd
        items={[
          { name: 'Beranda', url: `https://${site.domain}` },
          { name: 'Layanan', url: `https://${site.domain}/layanan` },
          { name: svc.name, url: `https://${site.domain}/layanan/${svc.slug}` },
        ]}
      />
      <RenderBlocks
        site={site}
        instances={[
          { block: 'hero', variant: 'split-with-cta', data: 'hero' },
          { block: 'testimonials', variant: 'cards-grid', data: 'testimonials' },
          { block: 'cta', variant: 'banner-simple', data: 'ctaWa' },
          { block: 'footer', variant: 'detailed-multi-column', data: 'footer' },
        ]}
        dataMap={dataMap}
      />
      <CtaWaFloating site={site} />
    </>
  );
}
