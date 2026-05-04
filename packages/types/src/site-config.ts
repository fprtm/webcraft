import type { BlockInstance } from './blocks.js';
import type { OperationalHours } from './data.js';
import type { IndustryPreset } from './preset.js';
import type { PaymentMethod, PriceRange, SchemaBusinessType } from './schema.js';

/** Brand identity — drives CSS variables and font loading. */
export interface BrandConfig {
  /** OKLCH or hex; injected into `--color-primary`. */
  primaryColor: string;
  secondaryColor: string;
  accentColor: string;
  /** Google Fonts family name, e.g. "Playfair Display". */
  fontHeading: string;
  fontBody: string;
  /** Public path to logo asset (light variant for light backgrounds). */
  logoLight: string;
  logoDark?: string;
  favicon: string;
  /** Border-radius preset shaping the global feel. */
  radius?: 'sharp' | 'rounded' | 'playful';
}

/** Contact + NAP — also drives LocalBusiness JSON-LD. */
export interface ContactConfig {
  /** International format without `+`, e.g. "6281234567890". */
  whatsapp: string;
  /** Pre-filled message body for `wa.me?text=`. */
  waDefaultMessage?: string;
  phone: string;
  email: string;
  address: string;
  city: string;
  province?: string;
  /** Indonesian postal code. */
  postalCode?: string;
  coordinates: { lat: number; lng: number };
  /** Pre-built embed URL from Google Maps "Share -> Embed". */
  googleMapsEmbedUrl?: string;
  operationalHours: OperationalHours[];
}

export interface SocialConfig {
  instagram?: string;
  tiktok?: string;
  facebook?: string;
  youtube?: string;
  twitter?: string;
  linkedin?: string;
  /** Public Google Business Profile share URL. */
  googleBusinessProfileUrl?: string;
}

export interface SeoConfig {
  /** Long-tail keywords used in metadata + structured data. */
  keywords: string[];
  schemaType: SchemaBusinessType;
  priceRange: PriceRange;
  paymentAccepted: PaymentMethod[];
  /** When true, generate `/llms.txt` and extra AEO metadata (PRD BAB 3.5). */
  aeoEnabled: boolean;
  /** Optional override for default `og:image`. */
  ogImage?: string;
}

export interface IntegrationsConfig {
  /** GA4 measurement ID, e.g. "G-XXXXX". */
  googleAnalytics?: string | undefined;
  metaPixel?: string | undefined;
  googleTagManager?: string | undefined;
  /** Plausible site identifier — usually the bare domain. */
  plausibleDomain?: string | undefined;
  /** Toggle Vercel Analytics — only effective when hosted on Vercel. */
  vercelAnalytics?: boolean | undefined;
  /** Server-only env reference; never leak to client. */
  fonnteToken?: string | undefined;
  /** SMTP / Nodemailer config keys; values come from env. */
  emailFrom?: string | undefined;
  emailTo?: string | undefined;
}

export interface FeatureFlags {
  blog: boolean;
  productCatalog: boolean;
  onlineBooking: boolean;
  multiLanguage: boolean;
  darkMode: boolean;
  floatingWA: boolean;
}

/** Page identifier → ordered block sequence. */
export type PageBlocks = Record<string, BlockInstance[]>;

/**
 * Optional per-site i18n override. Keys layered on top of `@webcraft/i18n`
 * defaults. Activate by setting `features.multiLanguage = true` and
 * picking `defaultLocale`. Each key uses the dotted convention used by
 * `@webcraft/i18n`'s `t()` helper.
 */
export interface I18nConfig {
  defaultLocale: 'id' | 'en';
  /** Locales the site is published in. */
  locales: Array<'id' | 'en'>;
  /** Override or extend default dictionaries. */
  overrides?: {
    id?: Record<string, string>;
    en?: Record<string, string>;
  };
}

/**
 * Single source of truth per client.
 * Lives in `apps/template-base/content/site.config.ts`.
 * See PRD BAB 4.2 for the full anatomy.
 */
export interface SiteConfig {
  // ─── Identity ───────────────────────────────────────────────
  name: string;
  tagline: string;
  description: string;
  /** Naked production domain, e.g. "kliniksehat.com". */
  domain: string;
  preset: IndustryPreset;
  /** ISO locale, defaults to "id-ID". */
  locale?: string;

  // ─── Composed sub-configs ───────────────────────────────────
  brand: BrandConfig;
  contact: ContactConfig;
  social: SocialConfig;
  seo: SeoConfig;
  integrations: IntegrationsConfig;
  features: FeatureFlags;

  // ─── Layout ─────────────────────────────────────────────────
  pages: PageBlocks;

  /** Optional i18n setup. Only honoured when features.multiLanguage = true. */
  i18n?: I18nConfig;
}
