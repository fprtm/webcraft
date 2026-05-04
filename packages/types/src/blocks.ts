/**
 * Block library catalog — see PRD BAB 6.4.
 *
 * Universal blocks are used across all presets; industry-specific blocks
 * are only included in their target preset(s).
 */

// ─── Universal Blocks ───────────────────────────────────────────────────────
export type HeroVariant = 'centered' | 'split-with-cta' | 'video-bg' | 'minimal';
export type FeaturesVariant = 'icons-grid' | 'alternating-image' | 'cards-elevated';
export type CatalogVariant = 'grid' | 'list-detailed' | 'masonry';
export type GalleryVariant = 'masonry' | 'grid-uniform' | 'lightbox-carousel';
export type TestimonialsVariant = 'cards-grid' | 'carousel' | 'single-spotlight';
export type TeamVariant = 'grid-photos' | 'list-detailed';
export type FaqVariant = 'accordion';
export type CtaVariant = 'banner-simple' | 'banner-split' | 'wa-floating' | 'footer-cta';
export type PricingVariant = 'table' | 'cards';
export type StatsVariant = 'counter-row' | 'bento-style';
export type ContactVariant = 'form-with-info' | 'info-only' | 'form-elevated';
export type MapVariant = 'embed-google' | 'embed-with-info';
export type LogoCloudVariant = 'grid' | 'marquee';
export type FooterVariant = 'simple' | 'detailed-multi-column';

// ─── Industry-Specific Blocks ───────────────────────────────────────────────
export type BookingVariant = 'calendar-form' | 'inline-form';
export type BeforeAfterVariant = 'slider' | 'side-by-side';
export type MenuVariant = 'category-tabs' | 'list-grouped';
export type ListingVariant = 'grid-with-filter' | 'map-with-list';
export type CourseCurriculumVariant = 'modules-list' | 'accordion-with-outcomes';
export type TreatmentListVariant = 'cards-with-duration' | 'list-with-price';
export type QuoteBuilderVariant = 'form-step' | 'instant-estimate';

// ─── Discriminated Block Instance Union ─────────────────────────────────────
/** A single rendered block in a page sequence. */
export type BlockInstance =
  | { block: 'hero'; variant?: HeroVariant; data?: string }
  | { block: 'features'; variant?: FeaturesVariant; data?: string }
  | { block: 'catalog'; variant?: CatalogVariant; data?: string }
  | { block: 'gallery'; variant?: GalleryVariant; data?: string }
  | { block: 'testimonials'; variant?: TestimonialsVariant; data?: string }
  | { block: 'team'; variant?: TeamVariant; data?: string }
  | { block: 'faq'; variant?: FaqVariant; data?: string }
  | { block: 'cta'; variant?: CtaVariant; data?: string }
  | { block: 'pricing'; variant?: PricingVariant; data?: string }
  | { block: 'stats'; variant?: StatsVariant; data?: string }
  | { block: 'contact'; variant?: ContactVariant; data?: string }
  | { block: 'map'; variant?: MapVariant; data?: string }
  | { block: 'logo-cloud'; variant?: LogoCloudVariant; data?: string }
  | { block: 'footer'; variant?: FooterVariant; data?: string }
  | { block: 'booking'; variant?: BookingVariant; data?: string }
  | { block: 'before-after'; variant?: BeforeAfterVariant; data?: string }
  | { block: 'menu'; variant?: MenuVariant; data?: string }
  | { block: 'listing'; variant?: ListingVariant; data?: string }
  | { block: 'course-curriculum'; variant?: CourseCurriculumVariant; data?: string }
  | { block: 'treatment-list'; variant?: TreatmentListVariant; data?: string }
  | { block: 'quote-builder'; variant?: QuoteBuilderVariant; data?: string };

export type BlockName = BlockInstance['block'];

/**
 * Generic props shape that every block component accepts.
 * Concrete blocks narrow `data` via a generic parameter.
 */
export interface BlockProps<TData = unknown> {
  variant?: string;
  data?: TData;
}
