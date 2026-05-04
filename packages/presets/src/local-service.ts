import type { IndustryPresetConfig } from './types';

/**
 * Local Service preset (PRD BAB 6.5):
 * salon, klinik, bengkel, plumber, electrician, fotografer, MUA, dst.
 *
 * Decision blocks (from PRD):
 *   Hero (split-with-cta) → Stats (counter-row) → Features (alternating-image / "layanan kami")
 *   → Team (grid-photos) → Testimonials (carousel) → FAQ (accordion) → CTA (banner-simple WA)
 *   → Footer (detailed-multi-column)
 *
 * Schema target: `LocalBusiness` (with subtype overrideable per client via SiteConfig.seo.schemaType).
 */
export const localServicePreset: IndustryPresetConfig = {
  id: 'local-service',
  name: 'Local Service',
  description:
    'Layanan lokal berbasis lokasi & reputasi (salon, klinik, bengkel, jasa rumah). Optimasi: NAP konsisten, rich reviews, FAQ AEO, CTA WhatsApp dominan.',
  defaultHomepage: [
    { block: 'hero', variant: 'split-with-cta', data: 'hero' },
    { block: 'stats', variant: 'counter-row', data: 'stats' },
    { block: 'features', variant: 'alternating-image', data: 'services' },
    { block: 'team', variant: 'grid-photos', data: 'team' },
    { block: 'testimonials', variant: 'carousel', data: 'testimonials' },
    { block: 'faq', variant: 'accordion', data: 'faqs' },
    { block: 'cta', variant: 'banner-simple', data: 'ctaWa' },
    { block: 'footer', variant: 'detailed-multi-column', data: 'footer' },
  ],
  defaultSchemaType: 'LocalBusiness',
  recommendedPages: ['tentang', 'layanan', 'galeri', 'faq', 'kontak'],
  requiredData: ['services', 'testimonials', 'faqs', 'team'],
  optionalData: ['stats', 'gallery', 'priceList'],
  recommendedBlocks: [
    'hero',
    'stats',
    'features',
    'team',
    'testimonials',
    'faq',
    'cta',
    'footer',
    'contact',
    'map',
  ],
  recommendedIntegrations: ['whatsapp', 'email', 'analytics'],
  contentTemplates: {
    faqPatterns: [
      'Apakah {brand} buka di hari Minggu?',
      'Berapa harga {layanan utama} di {brand}?',
      'Apakah perlu booking dulu sebelum datang?',
      'Apakah {brand} menerima BPJS / asuransi?',
      'Berapa lama {layanan utama} berlangsung?',
      'Bagaimana cara konsultasi di {brand}?',
      'Apakah {brand} punya cabang di {kota lain}?',
      'Metode pembayaran apa saja yang diterima di {brand}?',
    ],
    heroPatterns: [
      '{layanan utama} terpercaya di {kota}.',
      'Hasil nyata, ditangani {kredensial} berpengalaman.',
      'Solusi {masalah klien} di {kota} — konsultasi gratis lewat WhatsApp.',
    ],
    trustPatterns: [
      'Dipercaya {jumlah}+ pasien sejak {tahun}',
      'Rating {nilai}/5 dari {jumlah}+ ulasan Google',
      'Tim profesional bersertifikat',
    ],
  },
};
