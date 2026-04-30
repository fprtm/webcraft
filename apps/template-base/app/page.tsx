import { RenderBlocks } from '@webcraft/blocks/registry';
import { CtaWaFloating } from '@webcraft/blocks/cta';
import { faqSchema, localBusinessSchema } from '@webcraft/seo';
import { site } from '../content/site.config';
import { ctaWa, faqs, footer, hero, services, testimonials } from '../content/data/home';

const dataMap: Record<string, unknown> = {
  hero,
  services,
  testimonials,
  faqs,
  ctaWa,
  footer,
};

export default function Home() {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(localBusinessSchema(site)) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(faqSchema(faqs.items)) }}
      />
      <RenderBlocks instances={site.pages.home ?? []} site={site} dataMap={dataMap} />
      <CtaWaFloating site={site} />
    </>
  );
}
