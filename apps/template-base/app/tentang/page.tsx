import type { Metadata } from 'next';
import { buildMetadata } from '@webcraft/seo';
import { RenderBlocks } from '@webcraft/blocks/registry';
import { CtaWaFloating } from '@webcraft/blocks/cta';
import { site } from '../../content/site.config';
import { footer, services, testimonials } from '../../content/data/home';
import { stats, team, values } from '../../content/data/about';

export const metadata: Metadata = buildMetadata({
  site,
  page: {
    title: `Tentang ${site.name}`,
    description: `Cerita dan tim di balik ${site.name} — komitmen kami untuk pelayanan terbaik.`,
    path: '/tentang',
  },
});

const dataMap: Record<string, unknown> = {
  hero: {
    eyebrow: 'Tentang Kami',
    headline: `Mengapa ${site.name}?`,
    subheadline: site.description,
  },
  values,
  stats,
  team,
  testimonials,
  footer,
  services,
};

export default function TentangPage() {
  return (
    <>
      <RenderBlocks
        site={site}
        instances={[
          { block: 'hero', variant: 'minimal', data: 'hero' },
          { block: 'stats', variant: 'counter-row', data: 'stats' },
          { block: 'features', variant: 'cards-elevated', data: 'values' },
          { block: 'team', variant: 'grid-photos', data: 'team' },
          { block: 'testimonials', variant: 'cards-grid', data: 'testimonials' },
          { block: 'footer', variant: 'detailed-multi-column', data: 'footer' },
        ]}
        dataMap={dataMap}
      />
      <CtaWaFloating site={site} />
    </>
  );
}
