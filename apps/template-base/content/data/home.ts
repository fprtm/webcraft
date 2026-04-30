import type { HeroData } from '@webcraft/blocks/hero';
import type { CtaData } from '@webcraft/blocks/cta';
import type { FooterData } from '@webcraft/blocks/footer';
import type { Faq, Service, Testimonial } from '@webcraft/types';

/** Hero block payload. */
export const hero: HeroData = {
  eyebrow: 'Sejak 2015',
  headline: 'Kulit sehat & glowing tanpa drama',
  subheadline:
    'Treatment kulit oleh dokter bersertifikat, alat medis terbaru, dan jadwal fleksibel. Konsultasi gratis untuk pengunjung pertama.',
  ctaPrimary: { label: 'Chat di WhatsApp', href: 'wa:', variant: 'default' },
  ctaSecondary: { label: 'Lihat Layanan', href: '#services', variant: 'outline' },
  image: '/hero.jpg',
};

/** Service catalog (also feeds Features block). */
export const services: { heading?: string; subheading?: string; items: Service[] } = {
  heading: 'Layanan Unggulan',
  subheading: 'Pilih treatment yang paling cocok untuk kulitmu.',
  items: [
    {
      slug: 'facial-glow',
      name: 'Facial Glow',
      description: 'Pembersihan mendalam + ekstraksi + masker hidrasi.',
      price: 350000,
      icon: 'Sparkles',
      category: 'Facial',
    },
    {
      slug: 'laser-pico',
      name: 'Laser Pico',
      description: 'Hilangkan flek hitam & bekas jerawat dengan teknologi pico.',
      price: 1500000,
      icon: 'Zap',
      category: 'Laser',
    },
    {
      slug: 'konsultasi-dokter',
      name: 'Konsultasi Dokter',
      description: 'Sesi 30 menit dengan dokter spesialis kulit kami.',
      price: 200000,
      icon: 'Stethoscope',
      category: 'Konsultasi',
    },
  ],
};

/** Testimonials block payload. */
export const testimonials: { heading?: string; subheading?: string; items: Testimonial[] } = {
  heading: 'Apa kata pelanggan kami',
  items: [
    {
      name: 'Sarah W.',
      role: 'Pelanggan sejak 2022',
      text: 'Hasil facialnya konsisten, dokternya juga sabar jelasin tiap step.',
      rating: 5,
      date: '2024-08-12',
    },
    {
      name: 'Andi P.',
      role: 'Pelanggan sejak 2023',
      text: 'Booking via WA gampang, treatment laser pico bekas jerawatnya nyata banget hasilnya.',
      rating: 5,
      date: '2024-09-03',
    },
    {
      name: 'Mira S.',
      text: 'Tempatnya bersih, alatnya kelihatan baru, harga masih masuk akal.',
      rating: 4,
      date: '2024-09-21',
    },
  ],
};

/** FAQ block payload. */
export const faqs: { heading?: string; subheading?: string; items: Faq[] } = {
  heading: 'Pertanyaan yang sering ditanyakan',
  items: [
    {
      question: 'Apakah bisa booking di hari yang sama?',
      answer:
        'Bisa, asal slot tersedia. Sebaiknya konfirmasi dulu via WhatsApp 1-2 jam sebelum kedatangan.',
      category: 'Booking',
    },
    {
      question: 'Apakah pembayaran bisa dengan kartu kredit?',
      answer:
        'Ya, kami menerima kartu kredit, debit, transfer bank, dan tunai.',
      category: 'Pembayaran',
    },
    {
      question: 'Apakah konsultasi pertama gratis?',
      answer:
        'Ya, konsultasi awal gratis 15 menit untuk menentukan treatment yang cocok.',
      category: 'Konsultasi',
    },
  ],
};

/** Banner-simple CTA payload. */
export const ctaWa: CtaData = {
  heading: 'Siap untuk kulit yang lebih sehat?',
  subheading: 'Chat tim kami sekarang untuk booking atau konsultasi gratis.',
  ctaPrimary: { label: 'Chat WhatsApp', href: 'wa:' },
  ctaSecondary: { label: 'Hubungi via Telepon', href: 'tel:+622112345678' },
};

/** Footer block payload. */
export const footer: FooterData = {
  tagline: 'Klinik perawatan kulit terpercaya di Jakarta Selatan.',
  copyright: `© ${new Date().getFullYear()} Klinik Sehat Bahagia. All rights reserved.`,
  columns: [
    {
      heading: 'Layanan',
      links: [
        { label: 'Facial', href: '/layanan/facial-glow' },
        { label: 'Laser', href: '/layanan/laser-pico' },
        { label: 'Konsultasi', href: '/layanan/konsultasi-dokter' },
      ],
    },
    {
      heading: 'Perusahaan',
      links: [
        { label: 'Tentang', href: '/tentang' },
        { label: 'Kontak', href: '/kontak' },
        { label: 'FAQ', href: '/faq' },
      ],
    },
  ],
};
