import type { Metadata } from 'next';
import { buildMetadata } from '@webcraft/seo';
import { RenderBlocks } from '@webcraft/blocks/registry';
import { CtaWaFloating } from '@webcraft/blocks/cta';
import { site } from '../../content/site.config';
import { footer } from '../../content/data/home';
import { gallery } from '../../content/data/gallery';

export const metadata: Metadata = buildMetadata({
  site,
  page: {
    title: 'Galeri',
    description: `Foto fasilitas dan suasana ${site.name}.`,
    path: '/galeri',
  },
});

const dataMap: Record<string, unknown> = {
  hero: {
    eyebrow: 'Galeri',
    headline: 'Lihat lebih dekat',
    subheadline: 'Foto fasilitas, alat, dan tim kami.',
  },
  gallery,
  footer,
};

export default function GaleriPage() {
  return (
    <>
      <RenderBlocks
        site={site}
        instances={[
          { block: 'hero', variant: 'minimal', data: 'hero' },
          { block: 'gallery', variant: 'lightbox-carousel', data: 'gallery' },
          { block: 'footer', variant: 'detailed-multi-column', data: 'footer' },
        ]}
        dataMap={dataMap}
      />
      <CtaWaFloating site={site} />
    </>
  );
}
