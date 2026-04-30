import type { SiteConfig } from '@webcraft/types';

/**
 * Default site config — Local Service preset (PRD BAB 6.5).
 * Replace per-client by editing this file (CLI does this in <5 minutes).
 *
 * The `pages.home` block sequence references `data` keys that resolve in
 * `app/page.tsx` via the `dataMap` passed to `<RenderBlocks>`.
 */
export const site: SiteConfig = {
  // ─── Identity ───────────────────────────────────────────────
  name: 'Klinik Sehat Bahagia',
  tagline: 'Perawatan kulit profesional di Jakarta Selatan',
  description:
    'Klinik kecantikan & perawatan kulit dengan dokter bersertifikat. Treatment laser, facial, dan konsultasi sejak 2015.',
  domain: 'kliniksehatbahagia.com',
  preset: 'local-service',
  locale: 'id-ID',

  // ─── Brand ──────────────────────────────────────────────────
  brand: {
    primaryColor: 'oklch(0.6 0.18 25)',
    secondaryColor: 'oklch(0.7 0.12 200)',
    accentColor: 'oklch(0.8 0.15 80)',
    fontHeading: 'Playfair Display',
    fontBody: 'Inter',
    logoLight: '/logo-light.svg',
    logoDark: '/logo-dark.svg',
    favicon: '/favicon.ico',
    radius: 'rounded',
  },

  // ─── Contact / NAP ──────────────────────────────────────────
  contact: {
    whatsapp: '6281234567890',
    waDefaultMessage: 'Halo, saya tertarik untuk konsultasi treatment.',
    phone: '+62 21 1234 5678',
    email: 'hello@kliniksehatbahagia.com',
    address: 'Jl. Kemang Raya No. 1',
    city: 'Jakarta Selatan',
    province: 'DKI Jakarta',
    postalCode: '12730',
    coordinates: { lat: -6.2615, lng: 106.8133 },
    operationalHours: [
      { day: 'Senin - Jumat', hours: '09:00 - 20:00' },
      { day: 'Sabtu', hours: '09:00 - 17:00' },
      { day: 'Minggu', hours: 'Tutup' },
    ],
  },

  // ─── Social ─────────────────────────────────────────────────
  social: {
    instagram: 'https://instagram.com/kliniksehatbahagia',
    tiktok: 'https://tiktok.com/@kliniksehatbahagia',
  },

  // ─── SEO / AEO ──────────────────────────────────────────────
  seo: {
    keywords: [
      'klinik kecantikan jakarta selatan',
      'facial kemang',
      'laser pico jakarta',
      'dokter kulit kemang',
    ],
    schemaType: 'MedicalBusiness',
    priceRange: '$$',
    paymentAccepted: ['Cash', 'Credit Card', 'Bank Transfer'],
    aeoEnabled: true,
  },

  // ─── Integrations (free tier defaults) ──────────────────────
  integrations: {
    googleAnalytics: process.env.NEXT_PUBLIC_GA_MEASUREMENT_ID,
    metaPixel: process.env.NEXT_PUBLIC_META_PIXEL_ID,
    googleTagManager: process.env.NEXT_PUBLIC_GTM_CONTAINER_ID,
  },

  // ─── Feature flags ──────────────────────────────────────────
  features: {
    blog: false,
    productCatalog: false,
    onlineBooking: false,
    multiLanguage: false,
    darkMode: false,
    floatingWA: true,
  },

  // ─── Page block sequences ───────────────────────────────────
  // Mirrors localServicePreset.defaultHomepage. Customize per client.
  pages: {
    home: [
      { block: 'hero', variant: 'split-with-cta', data: 'hero' },
      { block: 'features', variant: 'cards-elevated', data: 'services' },
      { block: 'testimonials', variant: 'carousel', data: 'testimonials' },
      { block: 'faq', variant: 'accordion', data: 'faqs' },
      { block: 'cta', variant: 'banner-simple', data: 'ctaWa' },
      { block: 'footer', variant: 'detailed-multi-column', data: 'footer' },
    ],
  },
};
