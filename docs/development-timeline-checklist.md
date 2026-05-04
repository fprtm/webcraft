# Development Timeline Checklist

Template jadwal 7 hari dari onboarding sampai go-live. Sesuaikan berdasarkan scope klien.

---

## Day 0 — Kickoff & Onboarding

- [ ] Terima formulir onboarding yang sudah diisi
- [ ] Kickoff call 30–60 menit (ekspektasi, revisi, deadline)
- [ ] Klien menyerahkan aset: logo (SVG/PNG), foto produk/layanan, testimoni
- [ ] Tentukan preset: `local-service` / `product-showcase` / `booking-first` / `catalog-heavy`
- [ ] Catat domain yang diinginkan, cek ketersediaan

---

## Day 1 — Setup Teknis

- [ ] Clone repo template ke folder klien: `cp -r apps/template-base apps/<nama-klien>`
- [ ] Jalankan `bun new-client` → isi semua field interaktif
- [ ] Copy & edit `content/site.config.ts` dari preset yang sesuai
- [ ] Buat `.env` dengan credentials (GA, Meta Pixel, Fonnte token, Gmail SMTP)
- [ ] Upload semua aset ke `/public/`
- [ ] `bun dev` — verifikasi tidak ada error
- [ ] Commit: `chore(setup): init <nama-klien>`

---

## Day 2 — Konten Halaman Utama

- [ ] Edit `content/data/home.ts`: hero, features, testimonials, FAQ, CTA
- [ ] Edit `content/data/about.ts`: stats, team, values
- [ ] Verifikasi block sequence di `site.config.ts → pages.home`
- [ ] Mobile check di browser (375px viewport)
- [ ] Screenshot untuk progress report ke klien

---

## Day 3 — Halaman Sekunder

- [ ] `content/data/services.ts`: daftar layanan lengkap dengan slug, deskripsi, harga
- [ ] `content/data/gallery.ts`: foto-foto berkualitas (min. 9 foto)
- [ ] `content/data/faqs.ts`: 6–10 FAQ yang relevan (auto-generate FAQ schema)
- [ ] Halaman kontak: verifikasi Google Maps embed URL di `site.config.ts`
- [ ] Test form kontak: pastikan email & WA notifikasi masuk

---

## Day 4 — Blog & SEO

- [ ] Tulis 1–3 artikel blog pertama (MDX di `content/blog/`)
- [ ] Verifikasi `sitemap.xml` di `/sitemap.xml`
- [ ] Verifikasi `robots.txt` di `/robots.txt`
- [ ] Cek JSON-LD di browser DevTools → Application → Structured Data
- [ ] Cek OG image di `/api/og/home`
- [ ] Jalankan `bun run lighthouse-check <localhost-url>` — semua gate hijau?

---

## Day 5 — QA & Review Klien

- [ ] Kirim preview link ke klien (via Vercel preview deploy)
- [ ] Cek semua link tidak broken
- [ ] Cek form booking (jika aktif): notifikasi email + WA masuk
- [ ] Cek WhatsApp floating button
- [ ] Verifikasi tidak ada horizontal scroll di 375px
- [ ] Catat feedback klien (maks. 1 putaran revisi)

---

## Day 6 — Revisi & Polish

- [ ] Implementasi feedback klien
- [ ] Final mobile QA (iPhone SE + Pixel 5 viewport)
- [ ] Cek accessibility: heading hierarchy (H1→H2→H3), alt text semua gambar
- [ ] Cek console: zero error di production build
- [ ] `bun run build` — build sukses tanpa error/warning

---

## Day 7 — Go-Live

- [ ] Deploy final ke Vercel (branch: `main`)
- [ ] Point domain klien ke Vercel
- [ ] Verifikasi SSL certificate aktif
- [ ] Submit sitemap ke Google Search Console
- [ ] Setup Google Business Profile (GBP) — cek docs/onboarding-form-template.md
- [ ] Kirim laporan go-live ke klien: URL live, login GSC, next steps
- [ ] Tawarkan paket maintenance (docs/retainer-tiers.md)

---

## Post-Launch (Week 2)

- [ ] Cek Google Search Console: tidak ada crawl error
- [ ] Pastikan indexing sudah berjalan (Search → URL Inspection)
- [ ] Screenshot Lighthouse score sebagai baseline
- [ ] Follow up klien: ada pertanyaan / update konten?
