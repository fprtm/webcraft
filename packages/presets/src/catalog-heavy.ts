import type { IndustryPresetConfig } from './types';

/**
 * Catalog-Heavy preset (PRD BAB 6.5):
 * properti, mobil bekas, sparepart, B2B distributor, marketplace mini.
 *
 * Decision blocks: Hero (minimal) → Listing (grid-with-filter, primary)
 * → Stats (bento-style) → Features (icons-grid) → Map (embed-with-info) →
 * CTA (banner-simple) → Footer.
 *
 * Schema target: `Organization` (catalog brand). Per-listing schema is
 * emitted by the detail page when wired.
 */
export const catalogHeavyPreset: IndustryPresetConfig = {
  id: 'catalog-heavy',
  name: 'Catalog Heavy',
  description:
    'Bisnis dengan banyak inventory perlu filter & lokasi (properti, mobil, sparepart, distributor).',
  defaultHomepage: [
    { block: 'hero', variant: 'minimal', data: 'hero' },
    { block: 'listing', variant: 'grid-with-filter', data: 'listings' },
    { block: 'stats', variant: 'bento-style', data: 'stats' },
    { block: 'features', variant: 'icons-grid', data: 'features' },
    { block: 'map', variant: 'embed-with-info', data: 'map' },
    { block: 'cta', variant: 'banner-simple', data: 'ctaWa' },
    { block: 'footer', variant: 'detailed-multi-column', data: 'footer' },
  ],
  defaultSchemaType: 'LocalBusiness',
  recommendedPages: ['tentang', 'listing', 'kontak'],
  requiredData: ['listings', 'features', 'stats'],
  optionalData: ['testimonials', 'gallery', 'faqs'],
  recommendedBlocks: ['hero', 'listing', 'stats', 'features', 'map', 'cta', 'footer', 'contact'],
  recommendedIntegrations: ['whatsapp', 'email', 'analytics'],
  contentTemplates: {
    faqPatterns: [
      'Apakah {brand} punya {kategori} di range harga {harga}?',
      'Bagaimana cara survey unit / sample dari {brand}?',
      'Apakah {brand} terima konsinyasi / kerja sama dealer?',
      'Bagaimana proses pembelian {kategori utama} di {brand}?',
      'Apakah harga di website {brand} sudah final atau bisa nego?',
      'Apakah {brand} menyediakan kredit / cicilan?',
      'Berapa lama proses pengiriman ke {kota lain}?',
      'Apakah ada minimum order untuk B2B?',
    ],
    heroPatterns: [
      '{kategori} terlengkap di {kota}, harga distributor.',
      'Cari {kategori}? Filter ratusan unit langsung di sini.',
      'Mitra {kategori} terpercaya untuk {target B2B}.',
    ],
    trustPatterns: [
      '{jumlah}+ unit terjual setiap bulan',
      'Mitra {jumlah}+ dealer di seluruh Indonesia',
      'Layanan after-sales {tahun}+ tahun',
    ],
  },
};
