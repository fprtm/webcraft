import type { Faq, PricingTier, Stat, Testimonial } from '@webcraft/types';

export const hero = {
  eyebrow: 'WEBSITE PREMIUM UNTUK UMKM',
  headline: 'Website yang bekerja seperti tim sales terbaik Anda',
  subheadline:
    'Boilerplate siap deploy untuk klinik, salon, brand fashion, distributor B2B, dan UMKM lain — Lighthouse 90+, SEO + AEO by default, live dalam 7 hari.',
  ctaPrimary: { label: 'Konsultasi Gratis', href: 'wa:', variant: 'default' as const },
  ctaSecondary: { label: 'Lihat Paket Harga', href: '#pricing', variant: 'outline' as const },
  image: '/hero-collage.jpg',
};

export const clients = {
  heading: 'Dipercaya oleh',
  items: [
    { name: 'Klinik Sehat Bahagia', logo: '/clients/klinik-sehat.svg' },
    { name: 'Sasa Atelier', logo: '/clients/sasa-atelier.svg' },
    { name: 'Studio Foto Andi', logo: '/clients/studio-andi.svg' },
    { name: 'Bengkel Pak Bayu', logo: '/clients/bengkel-bayu.svg' },
    { name: 'Wedding Avani', logo: '/clients/avani.svg' },
    { name: 'Toko Sukses', logo: '/clients/sukses.svg' },
  ],
};

export const features = {
  heading: 'Mengapa WebCraft?',
  subheading: 'Built for the realities of UMKM Indonesia — bukan template generic.',
  items: [
    {
      slug: 'speed',
      name: '⚡ Lighthouse 90+',
      description:
        'LCP <2s, INP <200ms, CLS <0.1 di mobile. Google rangkuman kami pakai sebagai contoh.',
    },
    {
      slug: 'seo-aeo',
      name: '🔎 SEO + AEO Built-in',
      description:
        'JSON-LD lengkap, llms.txt, schema MedicalBusiness/Restaurant/Store auto-pilih. Muncul di Google + AI search.',
    },
    {
      slug: 'free-stack',
      name: '💸 Free Stack Default',
      description:
        'Vercel + Gmail SMTP + Fonnte + Sanity free tier. Klien tidak terikat biaya bulanan ratusan ribu.',
    },
    {
      slug: 'config-driven',
      name: '🧩 Config-Driven',
      description:
        '40+ block variants, 4 industry preset. Onboarding klien <5 menit dari prompt sampai bun dev.',
    },
    {
      slug: 'i18n',
      name: '🌏 Mobile + i18n Ready',
      description:
        '90%+ trafik UMKM dari mobile. Tokens.css enforce mobile-first; i18n optional untuk klien expat.',
    },
    {
      slug: 'open',
      name: '🔓 Anda Pemilik Code',
      description:
        'Bukan SaaS. Code di GitHub klien, deploy di Vercel klien. Pindah developer kapan saja.',
    },
  ],
};

export const stats = {
  heading: 'Hasil yang Terukur',
  items: [
    { value: 47, suffix: '+', label: 'Klien aktif' },
    { value: 92, suffix: '/100', label: 'Lighthouse rata-rata' },
    { value: 7, label: 'Hari ke go-live' },
    { value: 99, suffix: '%', label: 'Klien renewal retainer' },
  ] as Stat[],
};

export const pricing = {
  heading: 'Paket yang Sederhana',
  subheading: 'Harga sekali bayar — bukan langganan SaaS.',
  items: [
    {
      name: 'Starter',
      price: 3500000,
      period: 'one-time',
      description: 'UMKM yang baru memulai presence online.',
      features: [
        'Website 4 halaman',
        '1 industry preset',
        'WhatsApp floating button',
        'SEO dasar + LocalBusiness JSON-LD',
        'Mobile-first, Lighthouse >85',
        '2 putaran revisi',
        'Selesai dalam 5-7 hari kerja',
      ],
      ctaLabel: 'Pilih Starter',
      ctaHref: 'wa:',
    },
    {
      name: 'Growth',
      price: 6500000,
      period: 'one-time',
      description: 'UMKM aktif yang butuh konten marketing.',
      features: [
        'Website 7-9 halaman',
        'Blog MDX + 5 artikel awal',
        'Google Analytics 4 + Meta Pixel',
        'SEO lengkap (FAQ, Review, Person schema)',
        'Lighthouse >90 mobile',
        'OG image dinamis per halaman',
        '3 putaran revisi',
        'Selesai dalam 7-10 hari kerja',
      ],
      recommended: true,
      ctaLabel: 'Pilih Growth',
      ctaHref: 'wa:',
    },
    {
      name: 'Pro',
      price: 12000000,
      period: 'one-time',
      description: 'Untuk bisnis yang website-nya saluran sales utama.',
      features: [
        'Semua block diaktifkan',
        'Booking online + 2 webhook integrations',
        'Katalog dengan filter + search',
        'Animasi Framer Motion + CountUp',
        'Sanity CMS opsional',
        'Supabase backend (leads + bookings)',
        'Payment gateway (Midtrans/Xendit)',
        '1 bulan support gratis',
        'Revisi tidak terbatas selama dev',
      ],
      ctaLabel: 'Pilih Pro',
      ctaHref: 'wa:',
    },
  ] as PricingTier[],
};

export const testimonials = {
  heading: 'Dari klien kami',
  items: [
    {
      name: 'Dr. Andi K.',
      role: 'Pemilik Klinik Kulit',
      text: 'Dalam 3 bulan setelah launch, panggilan WA naik 4x. SEO lokal kami sekarang di halaman 1 untuk "klinik kecantikan kemang".',
      rating: 5,
      date: '2026-03-15',
    },
    {
      name: 'Sasa P.',
      role: 'Pemilik Atelier Fashion',
      text: 'Saya sebelumnya pakai Wix. Migrate ke WebCraft, page speed dari 38 jadi 96 di mobile. Order online naik 60%.',
      rating: 5,
      date: '2026-04-02',
    },
    {
      name: 'Pak Bayu',
      role: 'Pemilik Bengkel & Aksesoris',
      text: 'Yang saya suka: code di repo saya sendiri, hosting di akun saya. Tidak terkunci ke vendor.',
      rating: 5,
      date: '2026-04-20',
    },
  ] as Testimonial[],
};

export const faqs = {
  heading: 'Pertanyaan yang Sering Diajukan',
  items: [
    {
      question: 'Apakah saya yang punya website-nya?',
      answer:
        'Ya. Code di GitHub klien, hosting di Vercel klien. Kami hanya developer — Anda sepenuhnya pemilik aset digital.',
    },
    {
      question: 'Berapa lama proses pengerjaan?',
      answer:
        'Starter 5-7 hari kerja, Growth 7-10 hari, Pro 10-14 hari. Tergantung kelengkapan konten yang Anda berikan di onboarding.',
    },
    {
      question: 'Apakah ada biaya bulanan?',
      answer:
        'Tidak ada biaya WebCraft per bulan. Yang ada: domain (~Rp 200rb/tahun), Vercel (free tier umumnya cukup), opsional retainer maintenance bulanan (lihat docs/retainer-tiers.md).',
    },
    {
      question: 'Bagaimana jika saya ingin update konten sendiri?',
      answer:
        'Dua opsi: (1) ambil paket dengan Sanity CMS — Anda edit konten via studio yang user-friendly. (2) ambil retainer Care Rp 400rb/bulan — kami yang update untuk Anda.',
    },
    {
      question: 'Apakah bisa custom design di luar template?',
      answer:
        'Bisa. Setiap block ada 2-4 variant pilihan. Untuk request lebih jauh (custom illustration, animation kompleks), tambahkan add-on (lihat docs/add-ons-list.md).',
    },
    {
      question: 'Bagaimana jika saya butuh fitur yang belum ada?',
      answer:
        'Tim kami terus tambah block library. Block populer biasanya tersedia 1-2 minggu setelah request. Untuk fitur sangat custom, kami bicarakan terpisah sebagai project add-on.',
    },
  ] as Faq[],
};

export const ctaWa = {
  heading: 'Siap mulai?',
  subheading:
    'Konsultasi gratis 30 menit — kami audit website existing dan rekomendasi paket yang fit.',
  ctaPrimary: {
    label: 'Konsultasi via WhatsApp',
    href: 'wa:' as const,
    variant: 'default' as const,
  },
};

export const footer = {
  description:
    'WebCraft — boilerplate website premium untuk UMKM Indonesia. Composable blocks, SEO + AEO by default.',
  columns: [
    {
      title: 'Paket',
      links: [
        { label: 'Starter', href: '#pricing' },
        { label: 'Growth', href: '#pricing' },
        { label: 'Pro', href: '#pricing' },
        { label: 'Add-ons', href: '/add-ons' },
      ],
    },
    {
      title: 'Sumber Daya',
      links: [
        { label: 'Blog', href: '/blog' },
        { label: 'FAQ', href: '#faq' },
        { label: 'Studi Kasus', href: '/case-studies' },
      ],
    },
    {
      title: 'Tentang',
      links: [
        { label: 'Kontak', href: 'wa:' },
        { label: 'Karir', href: '/karir' },
      ],
    },
  ],
};
