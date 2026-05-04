# Phase 4 — Marketing Checklist

WebCraft sudah matang sebagai produk. Saatnya pasarkan WebCraft itu sendiri menggunakan WebCraft.
"Eat own dogfood" — build landing page WebCraft dengan WebCraft boilerplate.

---

## 1. Build WebCraft Landing Page

**Halaman yang dibutuhkan:**

- [ ] Home: hero + features + pricing + testimonials (dari klien nyata) + FAQ + CTA
- [ ] Cara Kerja: step-by-step process 1-2-3
- [ ] Portfolio: showcase website klien yang sudah live
- [ ] Blog: artikel tentang "bikin website UMKM", "tips SEO lokal", dll
- [ ] Kontak / Booking Discovery Call

**Block sequence yang direkomendasikan:**

```typescript
// Home page WebCraft
pages.home = [
  { block: 'hero', variant: 'split-with-cta' },
  { block: 'logo-cloud', variant: 'marquee' }, // klien yang sudah ada
  { block: 'features', variant: 'alternating-image' }, // 3 keunggulan utama
  { block: 'pricing', variant: 'cards' },
  { block: 'testimonials', variant: 'carousel' },
  { block: 'faq', variant: 'accordion' },
  { block: 'cta', variant: 'banner-split' },
  { block: 'footer', variant: 'detailed-multi-column' },
];
```

---

## 2. SEO & Content Marketing

**Target keywords:**

- "jasa bikin website umkm [kota]"
- "website murah profesional indonesia"
- "website klinik jakarta"
- "website salon [kota]"
- "webcraft indonesia"

**Content calendar (bulan 1–3):**

- [ ] "Kenapa Website UMKM Sering Gagal di Google (dan Cara Fixnya)"
- [ ] "Berapa Biaya Bikin Website Profesional di Indonesia 2025?"
- [ ] "10 Fitur Website yang Wajib Ada untuk Klinik Kecantikan"
- [ ] "Cara Setup Google Business Profile untuk UMKM"
- [ ] "Studi Kasus: Klinik XYZ Dapat 50 Klien Baru dari Google dalam 3 Bulan"

---

## 3. Social Media Presence

**Instagram (@webcraft.id atau nama yang tersedia):**

- [ ] Setup profil bisnis
- [ ] Content pillars: before-after website, tips SEO, client spotlight, proses kerja
- [ ] 3× posting per minggu: 2 edukasi + 1 portfolio/testimonial
- [ ] Reels: screen recording sebelum-sesudah website klien

**LinkedIn (untuk B2B):**

- [ ] Personal branding sebagai founder
- [ ] Case study posts dengan angka nyata
- [ ] Connect dengan owner UMKM menengah ke atas

---

## 4. Lead Generation

- [ ] Free audit landing page: form sederhana → kirim laporan Lighthouse score + 3 rekomendasi
- [ ] Download template: "Checklist Website UMKM 2025" (PDF) → email capture
- [ ] Webinar/workshop gratis 1× per bulan: "Cara Website Anda Muncul di Google"
- [ ] Referral program aktif: Rp 500.000 per klien yang direferral (setelah bayar lunas)

---

## 5. Partnership & Distribution

- [ ] Partnership dengan agensi digital marketing yang tidak punya kapabilitas web dev
- [ ] Partnership dengan fotografer produk (mereka sering ditanya klien soal website)
- [ ] Masuk ke komunitas UMKM: HIPMI, komunitas Instagram bisnis, dll
- [ ] Daftar ke marketplace freelancer (Sribulancer, Projects.co.id) sebagai proof of concept

---

## 6. Metrics & KPI Phase 4

| Metric                       | Target Bulan 3 | Target Bulan 6 |
| ---------------------------- | -------------- | -------------- |
| Website visitors/bulan       | 500            | 2.000          |
| Leads dari website           | 10             | 40             |
| Conversion rate lead → klien | 20%            | 25%            |
| Active paying clients        | 10             | 25             |
| MRR dari retainer            | Rp 5jt         | Rp 15jt        |
| Referral klien               | 2              | 8              |

---

## 7. Toolstack Marketing (free tier)

| Tool                  | Fungsi              | Tier                  |
| --------------------- | ------------------- | --------------------- |
| Google Search Console | SEO monitoring      | Gratis                |
| Google Analytics 4    | Traffic analytics   | Gratis                |
| Meta Business Suite   | Instagram/Facebook  | Gratis                |
| Canva                 | Social media design | Free/Pro              |
| Notion                | Content calendar    | Free                  |
| Mailchimp             | Email newsletter    | Free (500 subscriber) |
| Tally.so              | Lead capture form   | Free                  |
