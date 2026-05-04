import type { SiteConfig } from '@webcraft/types';

/**
 * Example client config #2 — Product Showcase preset (PRD BAB 5.1 Pilar 1
 * "Identitas kuat" reference).
 *
 * Demonstrates a complete brand override:
 * - Different oklch palette (deep emerald + cream + warm gold)
 * - Different fonts (Cormorant Garamond + Manrope)
 * - Different radius style ('sharp' for editorial fashion feel)
 * - Different schemaType (Store), pageRange ($$$), audience
 * - Different page block sequence (hero video → catalog → gallery → testimonials)
 *
 * Copy this file to `site.config.ts` (replace) when onboarding a fashion brand.
 */
export const fashionShowcaseSite: SiteConfig = {
  // ─── Identity ───────────────────────────────────────────────
  name: 'Sasa Atelier',
  tagline: 'Modest fashion handmade — slow craft, statement pieces',
  description:
    'Atelier modest wear handmade dari Bandung sejak 2018. Setiap potong dijahit dengan kain pilihan dan detail bordir tangan oleh artisan lokal.',
  domain: 'sasaatelier.id',
  preset: 'product-showcase',
  locale: 'id-ID',

  // ─── Brand (override jelas terlihat di palette + fonts + radius) ─
  brand: {
    primaryColor: 'oklch(0.42 0.08 165)', // deep emerald
    secondaryColor: 'oklch(0.94 0.02 90)', // cream
    accentColor: 'oklch(0.75 0.13 75)', // warm gold
    fontHeading: 'Cormorant Garamond',
    fontBody: 'Manrope',
    logoLight: '/sasa/logo-light.svg',
    logoDark: '/sasa/logo-dark.svg',
    favicon: '/sasa/favicon.ico',
    radius: 'sharp', // editorial / minimal fashion vibe
  },

  // ─── Contact ────────────────────────────────────────────────
  contact: {
    whatsapp: '6281298765432',
    waDefaultMessage: 'Halo Sasa Atelier, saya tertarik dengan koleksi terbaru.',
    phone: '+62 22 8765 4321',
    email: 'studio@sasaatelier.id',
    address: 'Jl. Riau No. 88',
    city: 'Bandung',
    province: 'Jawa Barat',
    postalCode: '40115',
    coordinates: { lat: -6.9032, lng: 107.6196 },
    operationalHours: [
      { day: 'Selasa - Jumat', hours: '11:00 - 19:00' },
      { day: 'Sabtu - Minggu', hours: '10:00 - 20:00' },
      { day: 'Senin', hours: 'Tutup (atelier closed)' },
    ],
  },

  // ─── Social ─────────────────────────────────────────────────
  social: {
    instagram: 'https://instagram.com/sasa.atelier',
    tiktok: 'https://tiktok.com/@sasa.atelier',
  },

  // ─── SEO ────────────────────────────────────────────────────
  seo: {
    keywords: [
      'modest fashion bandung',
      'baju bordir handmade',
      'atelier fashion bandung',
      'gamis premium handmade',
    ],
    schemaType: 'Store',
    priceRange: '$$$',
    paymentAccepted: ['Bank Transfer', 'Credit Card'],
    aeoEnabled: true,
  },

  // ─── Integrations ───────────────────────────────────────────
  integrations: {
    googleAnalytics: process.env.NEXT_PUBLIC_GA_MEASUREMENT_ID,
    metaPixel: process.env.NEXT_PUBLIC_META_PIXEL_ID,
    plausibleDomain: 'sasaatelier.id',
    vercelAnalytics: true,
  },

  // ─── Feature flags ──────────────────────────────────────────
  features: {
    blog: true,
    productCatalog: true,
    onlineBooking: false,
    multiLanguage: false,
    darkMode: false,
    floatingWA: true,
  },

  // ─── Page sequence (matches productShowcasePreset.defaultHomepage) ─
  pages: {
    home: [
      { block: 'hero', variant: 'video-bg', data: 'hero' },
      { block: 'logo-cloud', variant: 'marquee', data: 'partners' },
      { block: 'catalog', variant: 'masonry', data: 'products' },
      { block: 'gallery', variant: 'lightbox-carousel', data: 'gallery' },
      { block: 'testimonials', variant: 'cards-grid', data: 'testimonials' },
      { block: 'cta', variant: 'banner-split', data: 'ctaWa' },
      { block: 'footer', variant: 'detailed-multi-column', data: 'footer' },
    ],
  },
};
