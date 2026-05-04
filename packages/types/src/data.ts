/**
 * Domain data shapes referenced from `content/data/*.ts` files.
 * Each shape is intentionally small — UMKM clients won't fill huge structures.
 */

export interface Service {
  /** URL-safe identifier; used for `/layanan/[slug]` routes. */
  slug: string;
  name: string;
  /** 1-2 sentence summary used in catalog cards. */
  description: string;
  /** Long-form description (markdown allowed). Optional for catalog-only listings. */
  longDescription?: string;
  /** Display price in IDR — formatter handles thousands separators. */
  price?: number;
  /** Override price label when number doesn't apply (e.g. "Konsultasi gratis"). */
  priceLabel?: string;
  /** Public path under `/public`. */
  image?: string;
  /** Override the `<img alt>` attribute. Defaults to `name` when omitted. */
  imageAlt?: string;
  /** Lucide icon name (e.g. "Stethoscope"). Falls back to `image` when absent. */
  icon?: string;
  /** Optional grouping label shown as section / tab heading. */
  category?: string;
}

export interface Product {
  slug: string;
  name: string;
  description: string;
  longDescription?: string;
  price: number;
  /** Original price for strike-through display. */
  compareAtPrice?: number;
  images: string[];
  /** Per-image alt text — same length & order as `images`. Falls back to `name`. */
  imageAlts?: string[];
  /** Inventory hint for `availability` schema field. */
  inStock?: boolean;
  category?: string;
  tags?: string[];
}

export interface Testimonial {
  name: string;
  /** Optional role/business label shown under the name. */
  role?: string;
  text: string;
  /** Integer 1-5. */
  rating?: number;
  avatar?: string;
  /** ISO date string for `Review.datePublished`. */
  date?: string;
}

export interface Faq {
  question: string;
  /** Markdown-friendly. Used verbatim in FAQPage JSON-LD. */
  answer: string;
  category?: string;
}

export interface TeamMember {
  name: string;
  role: string;
  bio?: string;
  photo?: string;
  /** Override the `<img alt>` attribute. Defaults to `${name} — ${role}`. */
  photoAlt?: string;
  /** For YMYL niches (medical, legal, finance). */
  credentials?: string[];
  social?: {
    linkedin?: string;
    instagram?: string;
    email?: string;
  };
}

export interface Stat {
  /** Numeric value driving the counter animation. */
  value: number;
  /** Optional unit/suffix (e.g. "+", "%"). */
  suffix?: string;
  label: string;
  /** Lucide icon name. */
  icon?: string;
}

export interface GalleryItem {
  src: string;
  alt: string;
  /** Optional caption shown in lightbox. */
  caption?: string;
  /** For before-after pair gallery. */
  beforeSrc?: string;
  category?: string;
}

export interface PricingTier {
  name: string;
  price: number;
  /** Per "month" / "year" / "one-time". */
  period?: string;
  description?: string;
  features: string[];
  /** Highlights this tier visually. */
  recommended?: boolean;
  ctaLabel?: string;
  ctaHref?: string;
}

export interface OperationalHours {
  /** Free-form day label, e.g. "Senin-Jumat". */
  day: string;
  /** Free-form hours label, e.g. "09:00 - 21:00" or "Tutup". */
  hours: string;
}
