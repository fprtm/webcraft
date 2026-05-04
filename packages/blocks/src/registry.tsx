import type { ComponentType } from 'react';
import type { BlockInstance, SiteConfig } from '@webcraft/types';
import { HeroCentered, HeroMinimal, HeroSplitWithCta, HeroVideoBg } from './hero';
import { FeaturesAlternatingImage, FeaturesCardsElevated, FeaturesIconsGrid } from './features';
import { CatalogGrid, CatalogListDetailed, CatalogMasonry } from './catalog';
import { CtaBannerSimple, CtaBannerSplit, CtaFooterCta, CtaWaFloating } from './cta';
import { FooterDetailedMultiColumn, FooterSimple } from './footer';
import { GalleryGridUniform, GalleryLightboxCarousel, GalleryMasonry } from './gallery';
import { LogoCloudGrid, LogoCloudMarquee } from './logo-cloud';
import { MapEmbedGoogle, MapEmbedWithInfo } from './map';
import { PricingCards, PricingTable } from './pricing';
import { StatsBentoStyle, StatsCounterRow } from './stats';
import { TeamGridPhotos, TeamListDetailed } from './team';
import { BookingCalendarForm, BookingInlineForm } from './booking';
import { BeforeAfterSideBySide, BeforeAfterSlider } from './before-after';
import { MenuCategoryTabs, MenuListGrouped } from './menu';
import { ListingGridWithFilter, ListingMapWithList } from './listing';
import { ContactFormElevated, ContactFormWithInfo, ContactInfoOnly } from './contact';
import { FaqAccordion } from './faq';
import {
  TestimonialsCardsGrid,
  TestimonialsCarousel,
  TestimonialsSingleSpotlight,
} from './testimonials';
import {
  CourseCurriculumModulesList,
  CourseCurriculumAccordionWithOutcomes,
} from './course-curriculum';
import { TreatmentListCardsWithDuration, TreatmentListListWithPrice } from './treatment-list';
import { QuoteBuilderFormStep, QuoteBuilderInstantEstimate } from './quote-builder';
import type { BlockComponentProps } from './shared';

/**
 * Registry: `block:variant` → component.
 *
 * Variant defaults are configured in `DEFAULT_VARIANTS` so a config can
 * leave `variant` undefined and still resolve.
 *
 * Adding a new variant later: register it here AND extend the union in
 * `@webcraft/types`. TypeScript will catch any drift.
 */
type AnyBlockComponent = ComponentType<BlockComponentProps<unknown>>;

const REGISTRY: Record<string, AnyBlockComponent> = {
  'hero:centered': HeroCentered as AnyBlockComponent,
  'hero:split-with-cta': HeroSplitWithCta as AnyBlockComponent,
  'hero:video-bg': HeroVideoBg as AnyBlockComponent,
  'hero:minimal': HeroMinimal as AnyBlockComponent,

  'features:icons-grid': FeaturesIconsGrid as AnyBlockComponent,
  'features:alternating-image': FeaturesAlternatingImage as AnyBlockComponent,
  'features:cards-elevated': FeaturesCardsElevated as AnyBlockComponent,

  'catalog:grid': CatalogGrid as AnyBlockComponent,
  'catalog:list-detailed': CatalogListDetailed as AnyBlockComponent,
  'catalog:masonry': CatalogMasonry as AnyBlockComponent,

  'cta:banner-simple': CtaBannerSimple as AnyBlockComponent,
  'cta:banner-split': CtaBannerSplit as AnyBlockComponent,
  'cta:wa-floating': CtaWaFloating as AnyBlockComponent,
  'cta:footer-cta': CtaFooterCta as AnyBlockComponent,

  'footer:simple': FooterSimple as AnyBlockComponent,
  'footer:detailed-multi-column': FooterDetailedMultiColumn as AnyBlockComponent,

  'gallery:masonry': GalleryMasonry as AnyBlockComponent,
  'gallery:grid-uniform': GalleryGridUniform as AnyBlockComponent,
  'gallery:lightbox-carousel': GalleryLightboxCarousel as AnyBlockComponent,

  'stats:counter-row': StatsCounterRow as AnyBlockComponent,
  'stats:bento-style': StatsBentoStyle as AnyBlockComponent,

  'team:grid-photos': TeamGridPhotos as AnyBlockComponent,
  'team:list-detailed': TeamListDetailed as AnyBlockComponent,

  'pricing:cards': PricingCards as AnyBlockComponent,
  'pricing:table': PricingTable as AnyBlockComponent,

  'map:embed-google': MapEmbedGoogle as AnyBlockComponent,
  'map:embed-with-info': MapEmbedWithInfo as AnyBlockComponent,

  'logo-cloud:grid': LogoCloudGrid as AnyBlockComponent,
  'logo-cloud:marquee': LogoCloudMarquee as AnyBlockComponent,

  'booking:calendar-form': BookingCalendarForm as AnyBlockComponent,
  'booking:inline-form': BookingInlineForm as AnyBlockComponent,

  'before-after:slider': BeforeAfterSlider as AnyBlockComponent,
  'before-after:side-by-side': BeforeAfterSideBySide as AnyBlockComponent,

  'menu:category-tabs': MenuCategoryTabs as AnyBlockComponent,
  'menu:list-grouped': MenuListGrouped as AnyBlockComponent,

  'listing:grid-with-filter': ListingGridWithFilter as AnyBlockComponent,
  'listing:map-with-list': ListingMapWithList as AnyBlockComponent,

  'contact:form-with-info': ContactFormWithInfo as AnyBlockComponent,
  'contact:info-only': ContactInfoOnly as AnyBlockComponent,
  'contact:form-elevated': ContactFormElevated as AnyBlockComponent,

  'faq:accordion': FaqAccordion as AnyBlockComponent,

  'testimonials:cards-grid': TestimonialsCardsGrid as AnyBlockComponent,
  'testimonials:carousel': TestimonialsCarousel as AnyBlockComponent,
  'testimonials:single-spotlight': TestimonialsSingleSpotlight as AnyBlockComponent,

  'course-curriculum:modules-list': CourseCurriculumModulesList as AnyBlockComponent,
  'course-curriculum:accordion-with-outcomes':
    CourseCurriculumAccordionWithOutcomes as AnyBlockComponent,

  'treatment-list:cards-with-duration': TreatmentListCardsWithDuration as AnyBlockComponent,
  'treatment-list:list-with-price': TreatmentListListWithPrice as AnyBlockComponent,

  'quote-builder:form-step': QuoteBuilderFormStep as AnyBlockComponent,
  'quote-builder:instant-estimate': QuoteBuilderInstantEstimate as AnyBlockComponent,
};

const DEFAULT_VARIANTS: Record<string, string> = {
  hero: 'centered',
  features: 'cards-elevated',
  catalog: 'grid',
  gallery: 'masonry',
  stats: 'counter-row',
  team: 'grid-photos',
  pricing: 'cards',
  map: 'embed-with-info',
  'logo-cloud': 'grid',
  booking: 'calendar-form',
  'before-after': 'slider',
  menu: 'category-tabs',
  listing: 'grid-with-filter',
  'course-curriculum': 'modules-list',
  'treatment-list': 'cards-with-duration',
  'quote-builder': 'form-step',
  cta: 'banner-simple',
  footer: 'simple',
  contact: 'form-with-info',
  faq: 'accordion',
  testimonials: 'cards-grid',
};

export interface RenderBlockProps {
  instance: BlockInstance;
  site: SiteConfig;
  /** Resolved data payload — caller looks it up via `instance.data` key. */
  data?: unknown;
}

export function RenderBlock({ instance, site, data }: RenderBlockProps) {
  const variant = instance.variant ?? DEFAULT_VARIANTS[instance.block];
  const key = `${instance.block}:${variant}`;
  const Component = REGISTRY[key];
  if (!Component) {
    if (process.env.NODE_ENV !== 'production') {
      console.warn(`[blocks] no component registered for "${key}"`);
    }
    return null;
  }
  return <Component site={site} data={data} />;
}

export interface RenderBlocksProps {
  instances: BlockInstance[];
  site: SiteConfig;
  /**
   * Map from `instance.data` key (e.g. "services") to the actual payload
   * object the block expects. Pages assemble this once, the renderer
   * just looks each value up.
   */
  dataMap?: Record<string, unknown>;
}

export function RenderBlocks({ instances, site, dataMap }: RenderBlocksProps) {
  return (
    <>
      {instances.map((instance, idx) => {
        const data = instance.data ? dataMap?.[instance.data] : undefined;
        return (
          <RenderBlock
            key={`${instance.block}-${instance.variant ?? 'default'}-${idx}`}
            instance={instance}
            site={site}
            data={data}
          />
        );
      })}
    </>
  );
}
