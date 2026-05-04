/**
 * Default UI string dictionaries for the two locales WebCraft ships out of
 * the box. Clients can extend or override these via `siteI18n` in their
 * site.config.ts (PRD BAB 6.7 i18n optional add-on).
 *
 * Keys follow `<scope>.<intent>` dotted convention so clients can scope
 * extra strings (e.g. `klinik.treatmentName`) without colliding with
 * shared blocks.
 */

export type Locale = 'id' | 'en';

export type Dictionary = Record<string, string>;

// ─── Indonesian (default) ────────────────────────────────────────────────
export const idDictionary: Dictionary = {
  // Navigation
  'nav.home': 'Beranda',
  'nav.about': 'Tentang',
  'nav.services': 'Layanan',
  'nav.products': 'Produk',
  'nav.gallery': 'Galeri',
  'nav.blog': 'Blog',
  'nav.faq': 'FAQ',
  'nav.contact': 'Kontak',

  // CTAs
  'cta.bookNow': 'Booking Sekarang',
  'cta.consultFree': 'Konsultasi Gratis',
  'cta.contactWa': 'Hubungi via WhatsApp',
  'cta.learnMore': 'Pelajari Lebih Lanjut',
  'cta.viewAll': 'Lihat Semua',
  'cta.send': 'Kirim',
  'cta.submit': 'Submit',

  // Form labels
  'form.name': 'Nama',
  'form.email': 'Email',
  'form.phone': 'No. WhatsApp',
  'form.message': 'Pesan',
  'form.date': 'Tanggal',
  'form.time': 'Jam',
  'form.optional': '(opsional)',
  'form.required': 'Wajib diisi',
  'form.sending': 'Mengirim…',
  'form.success': 'Pesan terkirim. Tim kami akan menghubungi Anda segera.',
  'form.error': 'Gagal mengirim. Silakan coba lagi.',

  // Status / generic
  'status.loading': 'Memuat…',
  'status.empty': 'Belum ada data.',
  'status.error': 'Terjadi kesalahan.',
};

// ─── English ─────────────────────────────────────────────────────────────
export const enDictionary: Dictionary = {
  'nav.home': 'Home',
  'nav.about': 'About',
  'nav.services': 'Services',
  'nav.products': 'Products',
  'nav.gallery': 'Gallery',
  'nav.blog': 'Blog',
  'nav.faq': 'FAQ',
  'nav.contact': 'Contact',

  'cta.bookNow': 'Book Now',
  'cta.consultFree': 'Free Consultation',
  'cta.contactWa': 'Chat on WhatsApp',
  'cta.learnMore': 'Learn More',
  'cta.viewAll': 'View All',
  'cta.send': 'Send',
  'cta.submit': 'Submit',

  'form.name': 'Name',
  'form.email': 'Email',
  'form.phone': 'WhatsApp number',
  'form.message': 'Message',
  'form.date': 'Date',
  'form.time': 'Time',
  'form.optional': '(optional)',
  'form.required': 'Required',
  'form.sending': 'Sending…',
  'form.success': 'Message sent. Our team will reach out shortly.',
  'form.error': 'Failed to send. Please try again.',

  'status.loading': 'Loading…',
  'status.empty': 'No data yet.',
  'status.error': 'Something went wrong.',
};

export const dictionaries: Record<Locale, Dictionary> = {
  id: idDictionary,
  en: enDictionary,
};
