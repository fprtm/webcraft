import type { Metadata } from 'next';
import { buildMetadata } from '@webcraft/seo';
import { FaqPageJsonLd } from '@webcraft/seo/jsonld';
import { RenderBlocks } from '@webcraft/blocks/registry';
import { CtaWaFloating } from '@webcraft/blocks/cta';
import { site } from '../../content/site.config';
import { ctaWa, faqs, footer } from '../../content/data/home';

export const metadata: Metadata = buildMetadata({
  site,
  page: {
    title: 'FAQ',
    description: `Pertanyaan paling sering diajukan ke ${site.name}.`,
    path: '/faq',
  },
});

const dataMap: Record<string, unknown> = {
  hero: {
    eyebrow: 'FAQ',
    headline: 'Hal yang sering ditanyakan',
    subheadline: 'Belum menemukan jawaban? Chat tim kami via WhatsApp untuk respon cepat.',
  },
  faqs,
  ctaWa,
  footer,
};

export default function FaqPage() {
  return (
    <>
      <FaqPageJsonLd faqs={faqs.items} />
      <RenderBlocks
        site={site}
        instances={[
          { block: 'hero', variant: 'minimal', data: 'hero' },
          { block: 'faq', variant: 'accordion', data: 'faqs' },
          { block: 'cta', variant: 'banner-simple', data: 'ctaWa' },
          { block: 'footer', variant: 'detailed-multi-column', data: 'footer' },
        ]}
        dataMap={dataMap}
      />
      <CtaWaFloating site={site} />
    </>
  );
}
