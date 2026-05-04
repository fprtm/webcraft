import type { SiteConfig } from '@webcraft/types';

/**
 * WebCraft's own marketing site — built with WebCraft. Eat-own-dogfood
 * (PRD BAB 9 Phase 4) so we hit every block in production.
 */
export const site: SiteConfig = {
  name: 'WebCraft',
  tagline: 'Website premium untuk UMKM Indonesia',
  description:
    'Boilerplate website siap deploy untuk UMKM. Composable blocks, SEO + AEO by default, Lighthouse 90+. Klien Anda online dalam 7 hari.',
  domain: 'webcraft.id',
  preset: 'product-showcase',
  locale: 'id-ID',

  brand: {
    primaryColor: 'oklch(0.55 0.22 264)', // deep indigo
    secondaryColor: 'oklch(0.95 0.02 264)', // pale lavender
    accentColor: 'oklch(0.78 0.18 75)', // warm amber
    fontHeading: 'Manrope',
    fontBody: 'Inter',
    logoLight: '/logo-light.svg',
    logoDark: '/logo-dark.svg',
    favicon: '/favicon.ico',
    radius: 'rounded',
  },

  contact: {
    whatsapp: '628000000000',
    waDefaultMessage: 'Halo WebCraft, saya tertarik dengan paket website untuk bisnis saya.',
    phone: '+62 800 0000 0000',
    email: 'hello@webcraft.id',
    address: 'Jl. Contoh No. 1',
    city: 'Jakarta Selatan',
    province: 'DKI Jakarta',
    coordinates: { lat: -6.2615, lng: 106.8133 },
    operationalHours: [
      { day: 'Senin - Jumat', hours: '09:00 - 18:00 WIB' },
      { day: 'Sabtu', hours: '10:00 - 14:00 WIB (by appointment)' },
      { day: 'Minggu', hours: 'Tutup' },
    ],
  },

  social: {
    instagram: 'https://instagram.com/webcraft.id',
    linkedin: 'https://linkedin.com/company/webcraft-id',
  },

  seo: {
    keywords: [
      'jasa website umkm indonesia',
      'website klinik premium',
      'jasa web development jakarta',
      'next.js website indonesia',
      'website seo umkm',
    ],
    schemaType: 'ProfessionalService',
    priceRange: '$$',
    paymentAccepted: ['Bank Transfer', 'Credit Card'],
    aeoEnabled: true,
  },

  integrations: {
    googleAnalytics: process.env.NEXT_PUBLIC_GA_MEASUREMENT_ID,
    plausibleDomain: 'webcraft.id',
    vercelAnalytics: true,
  },

  features: {
    blog: true,
    productCatalog: false,
    onlineBooking: true,
    multiLanguage: false,
    darkMode: false,
    floatingWA: true,
  },

  pages: {
    home: [
      { block: 'hero', variant: 'split-with-cta', data: 'hero' },
      { block: 'logo-cloud', variant: 'marquee', data: 'clients' },
      { block: 'features', variant: 'cards-elevated', data: 'features' },
      { block: 'stats', variant: 'counter-row', data: 'stats' },
      { block: 'pricing', variant: 'cards', data: 'pricing' },
      { block: 'testimonials', variant: 'carousel', data: 'testimonials' },
      { block: 'faq', variant: 'accordion', data: 'faqs' },
      { block: 'cta', variant: 'banner-split', data: 'ctaWa' },
      { block: 'footer', variant: 'detailed-multi-column', data: 'footer' },
    ],
  },
};
