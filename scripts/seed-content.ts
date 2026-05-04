#!/usr/bin/env bun
/**
 * `bun seed-content` — generate starter `content/data/*.ts` files for a
 * preset so new clients have something to render before custom content
 * lands. Idempotent: refuses to overwrite existing files unless --force.
 *
 * Usage:
 *   bun seed-content                        # default = local-service
 *   bun seed-content --preset booking-first
 *   bun seed-content --preset catalog-heavy --force
 */
import { existsSync, mkdirSync, writeFileSync } from 'node:fs';
import { dirname, resolve } from 'node:path';

const PRESETS = ['local-service', 'product-showcase', 'booking-first', 'catalog-heavy'] as const;
type PresetId = (typeof PRESETS)[number];

const args = process.argv.slice(2);
const presetArg = args[args.indexOf('--preset') + 1];
const preset: PresetId = (PRESETS as readonly string[]).includes(presetArg ?? '')
  ? (presetArg as PresetId)
  : 'local-service';
const force = args.includes('--force');

const dataDir = resolve(process.cwd(), 'apps/template-base/content/data');

const SEEDS: Record<PresetId, Record<string, string>> = {
  'local-service': {
    'services.ts': `import type { Service } from '@webcraft/types';

export const services: Service[] = [
  {
    slug: 'konsultasi',
    name: 'Konsultasi',
    description: 'Sesi 30 menit untuk memahami kebutuhan Anda dan rekomendasi treatment yang sesuai.',
    priceLabel: 'Gratis',
    category: 'Konsultasi',
  },
  {
    slug: 'treatment-utama',
    name: 'Treatment Utama',
    description: 'Layanan andalan kami dengan teknologi terkini dan tenaga profesional bersertifikat.',
    price: 500000,
    category: 'Treatment',
  },
];
`,
    'testimonials.ts': `import type { Testimonial } from '@webcraft/types';

export const testimonials: Testimonial[] = [
  {
    name: 'Sasa P.',
    role: 'Klien sejak 2024',
    text: 'Pelayanan ramah, hasilnya konsisten. Saya selalu kembali untuk treatment rutin.',
    rating: 5,
    date: '2025-01-15',
  },
];
`,
  },
  'product-showcase': {
    'products.ts': `import type { Product } from '@webcraft/types';

export const products: Product[] = [
  {
    slug: 'produk-andalan',
    name: 'Produk Andalan',
    description: 'Produk best-seller dengan kualitas premium.',
    price: 250000,
    images: ['/products/andalan.jpg'],
    inStock: true,
    category: 'Pilihan',
  },
];
`,
    'testimonials.ts': `import type { Testimonial } from '@webcraft/types';

export const testimonials: Testimonial[] = [
  {
    name: 'Mbak Sasa',
    role: 'Pelanggan',
    text: 'Kualitas barangnya bagus, packaging rapi. Selalu order ulang.',
    rating: 5,
  },
];
`,
  },
  'booking-first': {
    'services.ts': `import type { Service } from '@webcraft/types';

export const services: Service[] = [
  {
    slug: 'paket-utama',
    name: 'Paket Utama',
    description: 'Paket lengkap dengan fasilitas premium dan tim berpengalaman.',
    price: 5000000,
    category: 'Paket',
  },
];
`,
    'booking.ts': `export const booking = {
  heading: 'Booking Sekarang',
  subheading: 'Pilih tanggal dan tim kami akan konfirmasi via WhatsApp.',
  services: [
    { id: 'paket-utama', name: 'Paket Utama', durationMinutes: 120 },
  ],
  timeSlots: ['09:00', '11:00', '14:00', '16:00'],
};
`,
  },
  'catalog-heavy': {
    'products.ts': `import type { Product } from '@webcraft/types';

export const products: Product[] = [
  {
    slug: 'produk-1',
    name: 'Produk 1',
    description: 'Spesifikasi lengkap, garansi resmi, harga distributor.',
    price: 1500000,
    images: ['/products/produk-1.jpg'],
    inStock: true,
    category: 'Kategori A',
  },
];
`,
  },
};

const SHARED_SEEDS: Record<string, string> = {
  'faqs.ts': `import type { Faq } from '@webcraft/types';

export const faqs: Faq[] = [
  {
    question: 'Apakah perlu booking dulu?',
    answer: 'Sangat disarankan. Booking lewat WhatsApp atau form di halaman kontak.',
  },
  {
    question: 'Metode pembayaran apa saja yang diterima?',
    answer: 'Tunai, transfer bank, kartu kredit, GoPay, OVO, DANA, dan QRIS.',
  },
  {
    question: 'Berapa lama biasanya proses berlangsung?',
    answer: 'Tergantung paket — biasanya 30-90 menit. Detail pada deskripsi setiap layanan.',
  },
];
`,
  'gallery.ts': `import type { GalleryItem } from '@webcraft/types';

export const gallery: GalleryItem[] = [
  { src: '/gallery/01.jpg', alt: 'Galeri 1', caption: 'Suasana ruangan' },
  { src: '/gallery/02.jpg', alt: 'Galeri 2', caption: 'Tim kami' },
];
`,
};

function write(file: string, body: string) {
  const target = resolve(dataDir, file);
  mkdirSync(dirname(target), { recursive: true });
  if (existsSync(target) && !force) {
    console.log(`  skip   ${file}  (exists, use --force to overwrite)`);
    return;
  }
  writeFileSync(target, body, 'utf8');
  console.log(`  write  ${file}`);
}

console.log(`\n→ Seeding content for preset "${preset}"…\n`);
const presetSeeds = SEEDS[preset];
for (const [file, body] of Object.entries(presetSeeds)) write(file, body);
for (const [file, body] of Object.entries(SHARED_SEEDS)) write(file, body);

console.log(`\n✓ Done. Edit apps/template-base/content/data/*.ts to customize.\n`);
