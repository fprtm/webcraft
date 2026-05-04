# Premium Standards Guide

PRD BAB 5.1 — 5 Pilar yang membedakan website "premium" dari template generik.
Doc ini operasionalisasi setiap pilar jadi checklist & contoh konkret.

---

## Pilar 1 — Identitas Kuat

> Setiap klien harus terasa **berbeda** dari klien lain, walau pakai blok yang sama.

### Mekanisme Override (sudah tersedia)

Override empat dimensi di `site.config.ts → brand`:

```typescript
brand: {
  primaryColor: 'oklch(0.42 0.08 165)', // deep emerald
  secondaryColor: 'oklch(0.94 0.02 90)', // cream
  accentColor: 'oklch(0.75 0.13 75)',   // warm gold
  fontHeading: 'Cormorant Garamond',     // editorial serif
  fontBody: 'Manrope',                    // modern sans
  radius: 'sharp', // 'sharp' | 'rounded' | 'playful'
}
```

CSS variables di `packages/tailwind-config/src/tokens.css` membaca brand
config ini dan inject ke `--color-primary`, `--font-heading`, dst — semua
blok otomatis ikut.

### Contoh Klien Berbeda

Lihat [`apps/template-base/content/examples/fashion-product-showcase.config.ts`](../apps/template-base/content/examples/fashion-product-showcase.config.ts) — Sasa Atelier dengan palette emerald/cream, font serif, radius sharp.

Bandingkan dengan default klinik (warm brownish + Playfair + rounded). Same blocks, completely different feel.

### Checklist Onboarding

- [ ] Diskusikan palette dengan klien — referensi 3 brand favorit mereka
- [ ] Pilih font yang konsisten dengan industri (lihat tabel di bawah)
- [ ] Pilih `radius` yang match brand personality:
  - `sharp` → editorial, fashion premium, B2B
  - `rounded` → klinik, salon, F&B casual
  - `playful` → mainan, F&B kid-friendly, edukasi anak

### Tabel Font per Industri

| Industri              | Heading                        | Body             |
| --------------------- | ------------------------------ | ---------------- |
| Klinik medis / dental | Playfair Display, EB Garamond  | Inter, Lato      |
| Salon / spa           | Cormorant Garamond, Lora       | Manrope, DM Sans |
| Fashion premium       | Cormorant Garamond, Tenor Sans | Manrope, Karla   |
| F&B casual / kafe     | Fraunces, Outfit               | Inter, Karla     |
| F&B fine dining       | EB Garamond, Cormorant         | Inter, Manrope   |
| B2B / properti        | Manrope, Inter                 | Inter, Manrope   |
| Wedding / event       | Cormorant SC, Italiana         | Inter, Manrope   |
| Edukasi / coach       | Outfit, DM Serif               | Inter, Manrope   |

---

## Pilar 2 — Visual Hierarchy (5-Second Test)

> Pengunjung harus paham 3 hal dalam 5 detik di atas-fold:
>
> 1. **Ini bisnis apa?**
> 2. **Untuk siapa?**
> 3. **Apa next action saya?**

### Audit Hero Block

Setelah build, screenshot hero (mobile + desktop). Tutup dengan jari setelah
5 detik dan tanya 3 pertanyaan di atas. Kalau ragu → perbaiki copy.

### Hero Pattern yang Berhasil (per preset)

Setiap preset di `packages/presets/` punya `contentTemplates.heroPatterns`
sebagai starting point. Contoh local-service:

- "{layanan utama} terpercaya di {kota}."
  → "Treatment laser PicoSure terpercaya di Jakarta Selatan."
- "Hasil nyata, ditangani {kredensial} berpengalaman."
  → "Hasil nyata, ditangani dokter spesialis kulit berpengalaman 10+ tahun."

### Anti-Pattern

❌ "Selamat datang di [Nama Bisnis]" — tidak ada outcome
❌ "Kami adalah [tagline filosofis]" — tidak menjawab "untuk saya?"
❌ Hero tanpa CTA jelas — pengunjung bingung mau klik apa

### Checklist

- [ ] Headline ≤ 12 kata, mention layanan utama atau outcome konkret
- [ ] Subheadline ≤ 25 kata, mention area + diferensiasi
- [ ] Primary CTA action-verb ("Konsultasi Gratis", "Lihat Koleksi")
- [ ] Secondary CTA opsional ("Pelajari Lebih Lanjut")
- [ ] Hero image relevan dengan industri, bukan stock generik

---

## Pilar 3 — Anti-Monoton (Color Rhythm + Layout Variation)

> Halaman jangan berasa flat — variasi background, layout, dan spacing
> bikin scroll terasa "bernafas."

### Rhythm Pattern di Preset

Preset homepage sudah dirancang dengan rhythm:

```
hero (full-bleed)        → break with image/video
features (cards grid)    → bg-muted/30
team (grid photos)       → bg-background
testimonials (carousel)  → bg-muted/20
faq (accordion)          → bg-background
cta (banner)             → bg-primary (high contrast)
footer (dark)            → bg-foreground
```

Block components sudah set background sesuai rhythm. **Jangan override
class `bg-*` di blok kecuali untuk klien spesifik.**

### Layout Alternation

- Hero: split (image kiri/kanan) → bisa di-flip per halaman
- Features: alternating-image variant otomatis flip kiri-kanan tiap row
- Catalog: masonry vs grid uniform — variasi per kategori
- Testimonials: cards-grid (3 kolom) vs single-spotlight (centered) —
  alternasi di halaman berbeda

### Spacing Hierarchy

Semua blok pakai `py-20` atau `py-24` di section padding. Jangan ubah
ke yang lebih kecil tanpa alasan — spacing besar = perceived premium.

### Checklist

- [ ] Tidak ada 3 blok berturut-turut dengan background sama
- [ ] Variasi alignment: center → split → grid → masonry
- [ ] Image:text ratio: minimal 3 dari 7 blok punya gambar
- [ ] CTA blok kontras (background primary) untuk break visual flow

---

## Pilar 4 — Animasi Purposeful

> Animasi bukan sekadar "bling" — harus ada alasan UX (guide attention,
> reveal hierarchy, confirm interaction).

### Primitives Tersedia

`@webcraft/blocks/motion`:

- `<FadeIn>` — scroll into view, 24px slide + opacity
- `<SlideIn direction="left|right|up">` — directional reveal
- `<StaggerContainer>` + `<StaggerItem>` — orchestrated children reveal
- `<ScaleOnHover>` — 1.03 scale on hover (cards/images)
- `<CountUp value={50000}>` — animated counter for stats

Semua respect `prefers-reduced-motion` via `useReducedMotion()`.

### Sudah Diapply

| Blok                    | Animasi                                 |
| ----------------------- | --------------------------------------- |
| Hero centered           | SlideIn (content) + FadeIn (CTA)        |
| Hero split-with-cta     | SlideIn left (content) + FadeIn (image) |
| Features cards-elevated | FadeIn (header) + Stagger (cards)       |
| Stats counter-row       | FadeIn (header) + Stagger + CountUp     |
| Testimonials cards-grid | FadeIn (header) + Stagger (cards)       |

### Anti-Pattern

❌ Animasi infinite loop (selain marquee logo cloud) — distracting
❌ Bounce / spring di scroll-in — terasa "main-main" untuk B2B
❌ Hover effect di blok yang tidak interactive (paragraf body)

### Checklist Saat Apply ke Blok Baru

- [ ] Wajib pakai `useReducedMotion` fallback (atau pakai primitives kita)
- [ ] Durasi 0.4–0.7s, ease-out cubic atau custom ease yang halus
- [ ] Stagger delay 0.05–0.1s antar children, jangan lebih
- [ ] Trigger `whileInView` once (jangan retrigger setiap scroll)

---

## Pilar 5 — Mobile-First (sudah enforced di tokens.css)

> 90%+ trafik UMKM dari mobile. Sketsa harus mobile dulu, desktop nyusul.

### Sudah Diapply Otomatis

- `body { font-size: 16px }` — tidak ada zoom-in iOS
- `touch-action: manipulation` — tap response cepat
- `prefers-reduced-motion: reduce` — animasi auto-disable
- Container max-width responsive: `sm:max-w-screen-sm` … `xl:max-w-7xl`
- Tidak ada horizontal scroll di 375px (verifikasi manual)

### Checklist Per Halaman Sebelum Ship

- [ ] Buka di Chrome DevTools mobile viewport 375×667 (iPhone SE)
- [ ] Scroll seluruh halaman — zero horizontal scroll
- [ ] Test tap target ≥ 44×44px (button, link, form input)
- [ ] Test form di mobile — keyboard tidak menutup field
- [ ] Cek lighthouse mobile: Performance ≥ 90, Accessibility ≥ 95
