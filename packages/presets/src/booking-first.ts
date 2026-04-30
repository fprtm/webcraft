import type { IndustryPresetConfig } from './types';

/**
 * Booking-First preset (PRD BAB 6.5):
 * konsultan, coach, dokter praktek pribadi, terapis, edukasi privat.
 *
 * Decision blocks: Hero (centered) → Booking (calendar-form, hero slot)
 * → Features (cards-elevated, "kenapa pilih kami") → Pricing (cards) →
 * Testimonials (single-spotlight) → FAQ (accordion) → Contact → Footer.
 *
 * Schema target: `Service` (booking offering).
 */
export const bookingFirstPreset: IndustryPresetConfig = {
  id: 'booking-first',
  name: 'Booking First',
  description:
    'Profesional layanan janji temu (konsultan, coach, dokter, terapis). Fokus utama: konversi booking di hero.',
  defaultHomepage: [
    { block: 'hero', variant: 'centered', data: 'hero' },
    { block: 'booking', variant: 'calendar-form', data: 'booking' },
    { block: 'features', variant: 'cards-elevated', data: 'features' },
    { block: 'pricing', variant: 'cards', data: 'pricing' },
    { block: 'testimonials', variant: 'single-spotlight', data: 'testimonials' },
    { block: 'faq', variant: 'accordion', data: 'faqs' },
    { block: 'contact', variant: 'form-with-info', data: 'contact' },
    { block: 'footer', variant: 'simple', data: 'footer' },
  ],
  defaultSchemaType: 'ProfessionalService',
  recommendedPages: ['tentang', 'layanan', 'jadwal', 'faq', 'kontak'],
  requiredData: ['booking', 'features', 'pricing', 'testimonials', 'faqs'],
  optionalData: ['team', 'gallery'],
  recommendedBlocks: [
    'hero',
    'booking',
    'features',
    'pricing',
    'testimonials',
    'faq',
    'contact',
    'footer',
  ],
  recommendedIntegrations: ['whatsapp', 'email', 'analytics'],
};
