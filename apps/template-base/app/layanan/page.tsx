import type { Metadata } from 'next';
import { buildMetadata } from '@webcraft/seo';
import { RenderBlocks } from '@webcraft/blocks/registry';
import { CtaWaFloating } from '@webcraft/blocks/cta';
import { site } from '../../content/site.config';
import { ctaWa, footer, services } from '../../content/data/home';

export const metadata: Metadata = buildMetadata({
  site,
  page: {
    title: 'Layanan',
    description: `Daftar lengkap layanan ${site.name}. Pilih treatment yang paling cocok untukmu.`,
    path: '/layanan',
  },
});

const dataMap: Record<string, unknown> = {
  hero: {
    eyebrow: 'Layanan',
    headline: 'Apa yang bisa kami bantu?',
    subheadline:
      'Setiap layanan dilakukan oleh tim bersertifikat dengan alat medis terbaru.',
  },
  services,
  ctaWa,
  footer,
};

export default function LayananPage() {
  return (
    <>
      <RenderBlocks
        site={site}
        instances={[
          { block: 'hero', variant: 'minimal', data: 'hero' },
          { block: 'catalog', variant: 'list-detailed', data: 'services' },
          { block: 'cta', variant: 'banner-simple', data: 'ctaWa' },
          { block: 'footer', variant: 'detailed-multi-column', data: 'footer' },
        ]}
        dataMap={dataMap}
      />
      <CtaWaFloating site={site} />
    </>
  );
}
