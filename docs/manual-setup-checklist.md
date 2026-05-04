# Manual Setup Checklist

Master checklist semua hal yang **harus disetup manual** sebelum WebCraft
boilerplate berfungsi penuh di production. Ikuti urutan ini saat onboard
klien baru.

> Setiap item di sini punya doc setup terpisah yang lebih detail. List ini
> adalah index — open the linked doc untuk step-by-step instructions.

---

## ✅ Phase 1 — Wajib Sebelum Go-Live (semua klien)

### 1. Domain & Hosting

- [ ] Beli domain klien di Niagahoster/IDwebhost/Cloudflare (Rp 150-300rb/tahun)
- [ ] Setup Vercel project (free tier cukup) — `vercel link` lalu `vercel --prod`
- [ ] Point domain ke Vercel via A record / CNAME
- [ ] Verifikasi SSL aktif (auto via Vercel Let's Encrypt)
- [ ] Lihat: [`docs/development-timeline-checklist.md`](development-timeline-checklist.md) Day 7

### 2. Email Notifications (Gmail SMTP)

- [ ] Aktifkan 2-Step Verification di Google Account klien
- [ ] Buat App Password di [myaccount.google.com/apppasswords](https://myaccount.google.com/apppasswords)
- [ ] Set env vars di Vercel: `GMAIL_USER`, `GMAIL_APP_PASSWORD`, `EMAIL_FROM`, `EMAIL_TO`
- [ ] Test: kirim form contact, verifikasi email diterima
- [ ] Catatan: Gmail SMTP free tier = 500 email/hari, cukup untuk kebanyakan UMKM

### 3. WhatsApp Notifications (Fonnte)

- [ ] Daftar di [fonnte.com](https://fonnte.com), beli paket starter (Rp 50-100rb/bulan)
- [ ] Pair device WhatsApp klien (scan QR code dari dashboard Fonnte)
- [ ] Set env var di Vercel: `FONNTE_TOKEN`
- [ ] Test: kirim booking, verifikasi WA notif masuk
- [ ] Lihat: PRD BAB 6.7

### 4. SEO Submission

- [ ] Daftar [Google Search Console](https://search.google.com/search-console) dengan akun klien
- [ ] Verifikasi domain (DNS TXT record)
- [ ] Submit sitemap: `https://<domain>/sitemap.xml`
- [ ] Tunggu indexing (1-7 hari) — cek di Coverage report
- [ ] Setup [Bing Webmaster Tools](https://www.bing.com/webmasters) (opsional, ~5% traffic)

### 5. Google Business Profile (Local SEO)

- [ ] Klaim atau buat profil di [google.com/business](https://google.com/business)
- [ ] Lengkapi NAP: nama, alamat, telepon — **harus identik dengan website**
- [ ] Set kategori utama spesifik (e.g. "Klinik Kecantikan", bukan "Kesehatan")
- [ ] Upload minimal 15 foto (logo, eksterior, interior, tim, layanan)
- [ ] Verifikasi alamat fisik (postcard 5-14 hari)
- [ ] Lihat: [`docs/google-business-profile-setup.md`](google-business-profile-setup.md)

### 6. Visual + Functional QA

- [ ] **Lighthouse mobile**: jalankan `bun lighthouse-check https://<domain>` — semua gate hijau
- [ ] **Zero console error**: buka DevTools, kunjungi semua halaman, pastikan tidak ada error/warning kritikal
- [ ] **FAQ schema valid**: paste URL ke [Google Rich Results Test](https://search.google.com/test/rich-results) → "FAQPage" detected
- [ ] **No horizontal scroll @ 375px**: Chrome DevTools mobile viewport iPhone SE, scroll seluruh halaman
- [ ] **Accessibility quick check**: tab keyboard navigation berjalan, semua image punya alt text
- [ ] Semua test ini di [`docs/development-timeline-checklist.md`](development-timeline-checklist.md) Day 5-6

---

## 🔵 Phase 2 — Tergantung Paket (Growth/Pro klien)

### 7. Google Analytics 4 (Growth+)

- [ ] Buat property di [analytics.google.com](https://analytics.google.com) dengan akun klien
- [ ] Copy Measurement ID (`G-XXXXXX`)
- [ ] Set env: `NEXT_PUBLIC_GA_MEASUREMENT_ID=G-XXXXXX`
- [ ] Verifikasi: realtime tab tampil saat ada visitor
- [ ] Setup events: lead form submission, WA click, booking submission

### 8. Meta Pixel (Growth+)

- [ ] Buat Pixel di [business.facebook.com](https://business.facebook.com) → Events Manager
- [ ] Copy Pixel ID (15-16 digit)
- [ ] Set env: `NEXT_PUBLIC_META_PIXEL_ID=<id>`
- [ ] Verifikasi via Meta Pixel Helper extension

### 9. Google Tag Manager (Pro)

- [ ] Buat container di [tagmanager.google.com](https://tagmanager.google.com)
- [ ] Copy Container ID (`GTM-XXXXX`)
- [ ] Set env: `NEXT_PUBLIC_GTM_CONTAINER_ID=GTM-XXXXX`
- [ ] Setup tags: GA4 config, conversion tracking

### 10. OG Image Custom (Pro)

- [ ] Generate OG image custom 1200×630 untuk halaman utama (Canva/Figma)
- [ ] Upload ke `apps/template-base/public/og-default.jpg`
- [ ] Verifikasi: paste URL ke [opengraph.xyz](https://www.opengraph.xyz/)

---

## 🟣 Phase 3 — Backend Integrations (Pro / Custom)

### 11. Supabase (Database & Leads Persistence)

- [ ] Buat project di [supabase.com](https://supabase.com), region Singapore
- [ ] Run SQL dari [`docs/supabase-setup.md`](supabase-setup.md) §2 di SQL Editor
- [ ] Enable Row Level Security (§3)
- [ ] Set env: `SUPABASE_URL`, `SUPABASE_SERVICE_ROLE_KEY`
- [ ] Verifikasi: kirim test contact, cek row muncul di Table Editor → leads
- [ ] (Opsional) Persistent rate limiter Postgres RPC (§6)

### 12. Sanity CMS (Self-Service Content)

- [ ] Buat project di [sanity.io](https://sanity.io)
- [ ] Bootstrap studio: `apps/studio` dengan `bunx sanity init`
- [ ] Copy schemas dari `@webcraft/cms/schemas` ke studio
- [ ] Set env: `NEXT_PUBLIC_SANITY_PROJECT_ID`, `NEXT_PUBLIC_SANITY_DATASET`
- [ ] (Opsional) `SANITY_API_TOKEN` untuk preview/draft access
- [ ] Migrate konten existing dari `content/data/*.ts` ke Sanity (§4)
- [ ] Add `cdn.sanity.io` ke `next.config.js` images.remotePatterns
- [ ] Deploy studio (`bunx sanity deploy`)
- [ ] Invite klien sebagai editor + kirim Loom walkthrough
- [ ] Lihat: [`docs/sanity-setup.md`](sanity-setup.md)

### 13. Payment Gateway (Midtrans atau Xendit)

- [ ] Pilih provider (Midtrans default; Xendit untuk B2B)
- [ ] Daftar + lengkapi dokumen perusahaan klien
- [ ] Sandbox mode dulu — test flow end-to-end
- [ ] Set env keys (server-only, **bukan** `NEXT_PUBLIC_*`)
- [ ] Configure webhook URL di provider dashboard
- [ ] Test: tx Rp 1.000 dengan kartu test, verifikasi webhook + WA notif
- [ ] Switch ke production mode setelah klien acknowledge
- [ ] Lihat: [`docs/payment-setup.md`](payment-setup.md)

---

## 🟢 Phase 4 — Marketing & Growth (Retainer Aktif)

### 14. Privacy Policy + Terms (Wajib UU PDP 2022)

- [ ] Buat halaman `/privacy` dan `/terms` di app
- [ ] Mention semua data processor: Google (Analytics), Meta (Pixel), Supabase, Fonnte
- [ ] Cantumkan kontak DPO klien (atau pemilik bisnis)
- [ ] Cantumkan retention policy (lihat [`docs/post-launch-care-schedule.md`](post-launch-care-schedule.md))

### 15. Cookie Banner (kalau tracking analytics aktif)

- [ ] Implementasi cookie consent — bisa pakai cookie-banner library atau custom
- [ ] Hold GA4/Pixel firing sampai user accept (compliance UU PDP)
- [ ] Tidak wajib UU PDP saat ini, tapi best practice

### 16. Plausible (Optional Privacy-First Alternative ke GA)

- [ ] Buat akun di [plausible.io](https://plausible.io) ($9/bulan untuk 10k pageviews)
- [ ] Set env: `NEXT_PUBLIC_PLAUSIBLE_DOMAIN=<bare-domain>`
- [ ] Cocok untuk klien yang mau anti-Google atau punya audience EU

### 17. Backup & Disaster Recovery

- [ ] Pastikan repo di GitHub klien (bukan akun developer)
- [ ] Vercel project owned by akun klien
- [ ] Supabase backup harian aktif (default free tier)
- [ ] Document credentials di password manager klien (1Password/Bitwarden)
- [ ] Tulis "kalau saya dipecat, ini cara handover" di internal note

---

## ⚙️ Per-Project Configuration Files (Edit Manual)

Setelah `bun new-client`, edit file-file ini untuk klien yang spesifik:

- `apps/template-base/content/site.config.ts` — main config (sudah auto-generated)
- `apps/template-base/content/data/home.ts` — block data (services, testimonials, faqs)
- `apps/template-base/public/` — upload aset: logo SVG, hero image, gallery photos, favicon, og-default.jpg, apple-touch-icon.png
- `apps/template-base/content/blog/*.mdx` — artikel blog (kalau Growth+)

---

## 🔐 Environment Variables Summary

Centralized list semua env vars. Salin dari `.env.example`, set di Vercel
Dashboard → Project → Settings → Environment Variables.

| Variable                            | Where  | Required For                      |
| ----------------------------------- | ------ | --------------------------------- |
| `GMAIL_USER`                        | Server | Email notifications               |
| `GMAIL_APP_PASSWORD`                | Server | Email notifications               |
| `EMAIL_FROM`                        | Server | Email "from" address              |
| `EMAIL_TO`                          | Server | Email recipient (owner)           |
| `FONNTE_TOKEN`                      | Server | WhatsApp notifications            |
| `NEXT_PUBLIC_GA_MEASUREMENT_ID`     | Client | Google Analytics 4                |
| `NEXT_PUBLIC_META_PIXEL_ID`         | Client | Meta Pixel                        |
| `NEXT_PUBLIC_GTM_CONTAINER_ID`      | Client | Google Tag Manager                |
| `SUPABASE_URL`                      | Server | Leads/booking persistence         |
| `SUPABASE_SERVICE_ROLE_KEY`         | Server | Leads/booking persistence         |
| `NEXT_PUBLIC_SANITY_PROJECT_ID`     | Client | Sanity CMS                        |
| `NEXT_PUBLIC_SANITY_DATASET`        | Client | Sanity CMS (default `production`) |
| `SANITY_API_TOKEN`                  | Server | Sanity drafts/preview (opsional)  |
| `MIDTRANS_SERVER_KEY`               | Server | Midtrans payments                 |
| `MIDTRANS_IS_PRODUCTION`            | Server | Midtrans sandbox/prod toggle      |
| `XENDIT_SECRET_KEY`                 | Server | Xendit payments                   |
| `XENDIT_WEBHOOK_VERIFICATION_TOKEN` | Server | Xendit webhook auth               |

> **CRITICAL:** Server keys (anything without `NEXT_PUBLIC_` prefix) NEVER
> di-commit ke git, NEVER expose di client bundle. Verifikasi via:
> `bun run build` — search build output untuk leaked secret strings.

---

## 📋 Final Pre-Launch Manual QA Gates

Sebelum tell klien "live", verifikasi semua ini manual:

- [ ] Lighthouse mobile: Performance ≥90, SEO ≥95, A11y ≥90, BP ≥95
- [ ] Zero console error di semua halaman (mobile + desktop)
- [ ] FAQ schema valid (Google Rich Results Test)
- [ ] No horizontal scroll @ 375px
- [ ] All forms work end-to-end (contact + booking + WA notif diterima)
- [ ] All CTAs lead to right URLs (no broken `wa:` resolves, no 404s)
- [ ] OG preview tampil benar (cek [opengraph.xyz](https://www.opengraph.xyz/))
- [ ] Sitemap menyertakan semua route (kunjungi `/sitemap.xml` manual)
- [ ] robots.txt tidak block accidentally (kunjungi `/robots.txt`)
- [ ] llms.txt valid (kunjungi `/llms.txt`)
- [ ] Mobile QA: iPhone SE (375), iPhone 14 (390), Android (360)
- [ ] Slow network test: throttle 3G di DevTools, scroll loading smooth

Setelah semua ✓, kirim laporan go-live ke klien dengan screenshot Lighthouse
score sebagai baseline.

---

## 📞 Support Saat Ada Issue

- **GitHub Issues**: gunakan repo issue tracker untuk bug report
- **WhatsApp**: 6281234567890 (response 2-4 jam kerja)
- **Email**: hello@webcraft.id (response 1-24 jam)
- **Documentation**: [`docs/`](.) — start dari [`README.md`](../README.md)
