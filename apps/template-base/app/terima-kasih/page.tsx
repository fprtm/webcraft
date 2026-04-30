import type { Metadata } from 'next';
import Link from 'next/link';
import { buildMetadata } from '@webcraft/seo';
import { RenderBlocks } from '@webcraft/blocks/registry';
import { site } from '../../content/site.config';
import { footer } from '../../content/data/home';

export const metadata: Metadata = {
  ...buildMetadata({
    site,
    page: {
      title: 'Terima kasih',
      description: 'Permintaan kamu sudah kami terima.',
      path: '/terima-kasih',
    },
  }),
  robots: { index: false, follow: false },
};

const dataMap: Record<string, unknown> = {
  hero: {
    eyebrow: 'Terkirim',
    headline: 'Terima kasih, kami segera menghubungi kamu',
    subheadline:
      'Tim kami akan membalas via WhatsApp atau email dalam waktu singkat. Kamu bisa kembali ke beranda sambil menunggu.',
  },
  footer,
};

export default function ThanksPage() {
  return (
    <>
      <RenderBlocks
        site={site}
        instances={[
          { block: 'hero', variant: 'minimal', data: 'hero' },
          { block: 'footer', variant: 'detailed-multi-column', data: 'footer' },
        ]}
        dataMap={dataMap}
      />
      <div className="container mx-auto px-4 pb-16 text-center">
        <Link
          href="/"
          className="inline-flex items-center justify-center rounded-md bg-primary px-6 py-3 text-sm font-medium text-primary-foreground"
        >
          Kembali ke beranda
        </Link>
      </div>
    </>
  );
}
