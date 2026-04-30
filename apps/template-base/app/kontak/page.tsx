import type { Metadata } from 'next';
import { buildMetadata } from '@webcraft/seo';
import { RenderBlocks } from '@webcraft/blocks/registry';
import { CtaWaFloating } from '@webcraft/blocks/cta';
import { site } from '../../content/site.config';
import { footer } from '../../content/data/home';

export const metadata: Metadata = buildMetadata({
  site,
  page: {
    title: 'Kontak',
    description: `Hubungi ${site.name} via WhatsApp, telepon, atau kunjungi langsung.`,
    path: '/kontak',
  },
});

const contactData = {
  heading: 'Hubungi kami',
  subheading: 'Tim kami siap membantu pertanyaan kamu.',
};

const mapData = {
  heading: 'Lokasi kami',
};

const dataMap: Record<string, unknown> = {
  hero: {
    eyebrow: 'Kontak',
    headline: 'Mari terhubung',
    subheadline: 'Kami balas WhatsApp di bawah 5 menit pada jam operasional.',
  },
  contact: contactData,
  map: mapData,
  footer,
};

export default function KontakPage() {
  return (
    <>
      <RenderBlocks
        site={site}
        instances={[
          { block: 'hero', variant: 'minimal', data: 'hero' },
          { block: 'contact', variant: 'form-with-info', data: 'contact' },
          { block: 'map', variant: 'embed-with-info', data: 'map' },
          { block: 'footer', variant: 'detailed-multi-column', data: 'footer' },
        ]}
        dataMap={dataMap}
      />
      <CtaWaFloating site={site} />
    </>
  );
}
