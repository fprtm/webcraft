# Onboarding Form Template

Formulir intake klien baru. Kirim via WhatsApp atau Google Form sebelum kick-off call.

---

## Bagian 1 — Identitas Bisnis

| Field                                  | Jawaban Klien |
| -------------------------------------- | ------------- |
| Nama bisnis resmi                      |               |
| Tagline / slogan (opsional)            |               |
| Deskripsi singkat bisnis (1–2 kalimat) |               |
| Industri / niche                       |               |
| Kota & provinsi operasional            |               |
| Website lama (jika ada)                |               |
| Domain yang diinginkan                 |               |

---

## Bagian 2 — Kontak & Sosial Media

| Field                               | Jawaban Klien |
| ----------------------------------- | ------------- |
| No. WhatsApp utama (format: 628xxx) |               |
| Telepon kantor (opsional)           |               |
| Email bisnis                        |               |
| Alamat lengkap + kode pos           |               |
| Koordinat Google Maps (lat, lng)    |               |
| Instagram                           |               |
| TikTok                              |               |
| Facebook                            |               |
| YouTube                             |               |

**Jam Operasional:**

| Hari          | Jam Buka | Jam Tutup |
| ------------- | -------- | --------- |
| Senin – Jumat |          |           |
| Sabtu         |          |           |
| Minggu        |          |           |

---

## Bagian 3 — Brand Identity

| Field                                   | Jawaban Klien |
| --------------------------------------- | ------------- |
| Warna utama (hex atau referensi brand)  |               |
| Warna sekunder                          |               |
| Font pilihan (atau "bebas")             |               |
| Radius sudut: sharp / rounded / playful |               |
| Logo (kirim file SVG/PNG transparan)    |               |
| Favicon (opsional, bisa dari logo)      |               |

---

## Bagian 4 — Konten & Fitur

| Field                                        | Jawaban Klien |
| -------------------------------------------- | ------------- |
| Layanan / produk utama (list 3–10)           |               |
| Harga (bisa range atau "hubungi kami")       |               |
| Foto produk/layanan tersedia? (ya/tidak)     |               |
| Testimoni pelanggan (min. 3)                 |               |
| Tim / dokter / staff yang ingin ditampilkan? |               |
| Fitur blog diaktifkan?                       |               |
| Booking online diaktifkan?                   |               |
| Galeri foto diaktifkan?                      |               |
| WhatsApp floating button?                    |               |

---

## Bagian 5 — SEO & Marketing

| Field                                   | Jawaban Klien |
| --------------------------------------- | ------------- |
| 3–5 kata kunci target                   |               |
| Kompetitor yang ingin disaingi          |               |
| Google Analytics sudah ada? (ID: G-xxx) |               |
| Meta Pixel sudah ada? (ID: xxx)         |               |
| Google Tag Manager? (ID: GTM-xxx)       |               |

---

## Bagian 6 — Referensi & Preferensi

| Field                                          | Jawaban Klien |
| ---------------------------------------------- | ------------- |
| Contoh website yang disukai (1–3 URL)          |               |
| Hal yang TIDAK disukai dari website sebelumnya |               |
| Deadline go-live                               |               |
| Budget yang dialokasikan untuk maintenance?    |               |

---

## Checklist Developer Setelah Onboarding

- [ ] Copy `apps/template-base/` ke folder klien
- [ ] Jalankan `bun new-client` untuk generate `site.config.ts`
- [ ] Upload aset brand (logo, foto) ke `/public/`
- [ ] Isi `content/data/*.ts` dengan konten klien
- [ ] Setup `.env` dengan credentials klien (GA, GTM, Pixel, Fonnte, Gmail)
- [ ] `bun dev` — verifikasi di localhost
- [ ] Deploy ke Vercel, point domain
- [ ] Submit sitemap ke Google Search Console
- [ ] Setup Google Business Profile (GBP)
