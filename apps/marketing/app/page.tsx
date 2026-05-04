import { RenderBlocks } from '@webcraft/blocks/registry';
import { CtaWaFloating } from '@webcraft/blocks/cta';
import { FaqPageJsonLd, LocalBusinessJsonLd } from '@webcraft/seo/jsonld';
import { site } from '../content/site.config';
import {
  clients,
  ctaWa,
  faqs,
  features,
  footer,
  hero,
  pricing,
  stats,
  testimonials,
} from '../content/data/home';

const dataMap: Record<string, unknown> = {
  hero,
  clients,
  features,
  stats,
  pricing,
  testimonials,
  faqs,
  ctaWa,
  footer,
};

export default function Home() {
  return (
    <>
      <LocalBusinessJsonLd site={site} />
      <FaqPageJsonLd faqs={faqs.items} />
      <RenderBlocks instances={site.pages.home ?? []} site={site} dataMap={dataMap} />
      <CtaWaFloating site={site} />
    </>
  );
}
