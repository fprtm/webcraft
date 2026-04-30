import type { IndustryPresetConfig } from './types';

/**
 * Product Showcase preset (PRD BAB 6.5):
 * fashion, F&B, kosmetik, gadget, kerajinan, produk handmade.
 *
 * Decision blocks: Hero (video-bg) → Logo Cloud (brand/partner) → Catalog (masonry)
 * → Gallery (lightbox) → Pricing/CTA → Testimonials → Footer.
 *
 * Schema target: `Product` per item, `Store` for the brand.
 */
export const productShowcasePreset: IndustryPresetConfig = {
  id: 'product-showcase',
  name: 'Product Showcase',
  description:
    'Brand produk fisik atau F&B yang ingin pamer katalog visual + konversi langsung via WA/checkout.',
  defaultHomepage: [
    { block: 'hero', variant: 'video-bg', data: 'hero' },
    { block: 'logo-cloud', variant: 'grid', data: 'partners' },
    { block: 'features', variant: 'icons-grid', data: 'highlights' },
    { block: 'catalog', variant: 'masonry', data: 'products' },
    { block: 'gallery', variant: 'lightbox-carousel', data: 'gallery' },
    { block: 'testimonials', variant: 'cards-grid', data: 'testimonials' },
    { block: 'cta', variant: 'banner-split', data: 'ctaWa' },
    { block: 'footer', variant: 'detailed-multi-column', data: 'footer' },
  ],
  defaultSchemaType: 'Store',
  recommendedPages: ['tentang', 'produk', 'galeri', 'kontak'],
  requiredData: ['products', 'gallery', 'testimonials'],
  optionalData: ['partners', 'highlights', 'faqs'],
  recommendedBlocks: [
    'hero',
    'logo-cloud',
    'features',
    'catalog',
    'gallery',
    'testimonials',
    'cta',
    'footer',
  ],
  recommendedIntegrations: ['whatsapp', 'email', 'analytics'],
};
