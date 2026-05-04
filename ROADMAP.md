# WebCraft Roadmap

> Status saat ini: **v0.5.0 production-ready · 100% PRD complete (177 items).**
> Document ini merangkum apa yang **belum** ada di v0.5.0 dan rencana ke depan.

---

## ⏳ Immediate Next Step — Menunggu Keputusan Anda

### Push ke Remote

Repo masih local-only. Tag `v0.5.0` ada di `main` dan `develop`, tapi **belum di-push** ke GitHub/GitLab/manapun. Saya perlu salah satu opsi berikut sebelum bisa lanjut:

#### Opsi A — Buat Repo GitHub Baru (Manual)

1. Buka [github.com/new](https://github.com/new) → buat repo (private/public)
2. Kasih saya URL: `https://github.com/<user>/webcraft.git`
3. Saya jalankan:
   ```bash
   git remote add origin <url>
   git push -u origin main
   git push origin develop
   git push --tags
   ```

#### Opsi B — Install `gh` CLI Dulu

1. Install: `winget install GitHub.cli` atau dari [cli.github.com](https://cli.github.com/)
2. Login: `gh auth login`
3. Saya jalankan: `gh repo create webcraft --private --source . --push --remote origin`

#### Opsi C — Sudah Ada Repo Existing

Kasih saya URL repo yang sudah ada, saya wire sebagai `origin` dan push.

#### Opsi D — Defer

Push ditunda. Repo tetap local sampai siap setup remote.

---

## 🟡 Audit Follow-Ups (Low/Medium — Tidak Blocking)

Audit security/quality v0.5.0 menemukan beberapa LOW/MEDIUM items yang **belum** difix karena trade-off effort:value. Masing-masing di sini bisa diselesaikan kapan saja sebagai chore commit.

### MEDIUM

- **`dataMap` recreated per render** di pages template-base (`apps/template-base/app/layanan/[slug]/page.tsx:37`, `faq/page.tsx:18`, dll). Module-scope const lebih baik. Refactor jadi 1 commit.
- **`registry.tsx` casts erase data-type safety** — tradeoff dokumented; v1.x bisa diganti dengan typed registry pattern.
- **MDXRemote tetap menerima MDX dari repo-controlled file** — saat Sanity-fed pipeline aktif, perlu MDX sanitizer (rehype-sanitize atau sejenisnya).
- **`booking/calendar-form` doesn't reset on success refresh** — minor UX, gate state via local `submitted`.

### LOW

- **`scripts/new-client.ts` belum escape special chars** di business name yang masuk ke generated TS. `JSON.stringify` di file body sudah safe, tapi belum exhaustive.
- **`localeFromConfig` returns `'id'` untuk locale unknown** — tambah `console.warn` di dev mode supaya tidak silent fallback.
- **i18n hardcoded strings** di `Booking/calendar-form`, `quote-builder`, `treatment-list` — sekitar 30 string Indonesian yang belum disalurkan ke `@webcraft/i18n` dictionary.
- **Heading hierarchy test pakai regex** bukan AST — lewat dynamic levels (`<h${n}>`). Acceptable saat ini.
- **`scripts/deploy-client.ts` no rollback** antara `vercel link` dan `vercel --prod`. Acceptable untuk guided CLI.

---

## 🚀 Phase 6 — Quality of Life (rekomendasi prioritas tinggi)

Bukan PRD requirement, tapi natural next steps yang akan terasa setelah 3-5 klien live.

### Testing Infrastructure

- [ ] **Per-package Vitest** — saat ini hanya `packages/blocks` punya tests. Tambah:
  - `packages/seo` — schema generator output validation (snapshot per generator)
  - `packages/payment` — webhook signature verify edge cases
  - `packages/i18n` — fallback chain test
- [ ] **E2E dengan Playwright** — happy path test untuk:
  - Contact form submission (mock Gmail + Fonnte)
  - Booking flow with date validation
  - Payment redirect (sandbox)
  - Lighthouse mobile ≥90 verifikasi otomatis
- [ ] **Visual regression** — Percy / Chromatic / Playwright screenshot diff. Auto-trigger di PR untuk catch styling regressions.
- [ ] **Performance budget di CI** — bundle size threshold per route, fail PR kalau lewat.

### Developer Experience

- [ ] **Storybook atau block catalog** — visual showcase setiap variant + prop playground. Berguna saat onboard developer baru atau tunjukin opsi ke klien.
- [ ] **Block reference doc auto-generated** dari TypeScript types (TypeDoc atau custom).
- [ ] **`bun new-page` improvements** — auto-add ke sitemap.ts entries, prompt block sequence pilihan.
- [ ] **MCP server custom** untuk Claude/Cursor — generate block dari natural language ("buatkan testimonial cards-grid dengan 3 testimonial dummy").

### Security Hardening

- [ ] **Security headers di middleware**:
  - `Content-Security-Policy` (script-src self + analytics CDNs + Sanity)
  - `Strict-Transport-Security`
  - `X-Frame-Options: DENY`
  - `Referrer-Policy: strict-origin-when-cross-origin`
  - `Permissions-Policy`
- [ ] **Persistent rate limiter** — Postgres RPC recipe sudah ada di `docs/supabase-setup.md` §6, belum diimplementasi. Atau pakai Upstash Redis untuk traffic >1k/hari.
- [ ] **Webhook idempotency** — `unique constraint` di Supabase pada `transactions.transaction_id` supaya double-webhook tidak update 2x.
- [ ] **CSRF token** untuk same-origin requests (Next.js 16 punya built-in helpers).
- [ ] **Subresource Integrity (SRI)** untuk script tag analytics.

---

## 🎨 Phase 7 — Feature Expansion

### Block Library

- [ ] **Newsletter signup block** — integrasi Mailchimp/Brevo/MailerLite
- [ ] **Comparison table block** — feature vs feature (vendor comparison)
- [ ] **Timeline / process block** — step-by-step workflow visual
- [ ] **Pricing calculator** — interactive (sliders + computed estimate)
- [ ] **Stats dashboard block** — embed Supabase live data (orders this month, dll)
- [ ] **Video testimonial block** — multiple video formats + transcript untuk SEO

### Industry Presets Tambahan

- [ ] **`food-delivery`** — restoran dengan delivery (Menu + Order tracking + GoFood/GrabFood links)
- [ ] **`agency-portfolio`** — kreatif/digital agency (Portfolio masonry + Process + Team Spotlight)
- [ ] **`event-venue`** — gedung pernikahan/event (Capacity + Calendar + Tour booking)
- [ ] **`fitness-coach`** — personal trainer/yoga (Class schedule + Membership tiers + Booking)

### Backend Features

- [ ] **Admin dashboard** — Next.js route `/admin` dengan Supabase Auth, view leads/bookings, mark status, export CSV
- [ ] **CRM-lite** — kanban board untuk leads (new → contacted → qualified → won/lost)
- [ ] **Email templates package** — `@webcraft/email-templates` dengan React Email, transactional email yang konsisten
- [ ] **Cron jobs / scheduled tasks** — Vercel Cron + Supabase, e.g. "kirim reminder booking H-1"
- [ ] **Multi-tenancy mode** — opsional alternatif fork-per-klien: single deploy, many sites resolved by domain

### Marketing & Growth

- [ ] **A/B testing framework** — Vercel Edge Config atau GrowthBook integration
- [ ] **Conversion tracking dashboard** — link events GA4 + Pixel + Supabase ke 1 view
- [ ] **Referral program** — link tracking + komisi
- [ ] **Live chat widget** — Tawk.to / Crisp / native dengan Supabase Realtime
- [ ] **Web push notifications** — service worker + VAPID keys + opt-in

---

## 🌐 Phase 8 — Internationalization Done Right

i18n sekarang opt-in dengan dictionary, tapi tidak ada route localization (`/en/about` vs `/about`).

- [ ] **Route-level localization** dengan `app/[locale]/` pattern
- [ ] **Middleware redirect** berdasarkan `Accept-Language` header
- [ ] **`hreflang` tags** auto di metadata
- [ ] **Sitemap include semua locale variants**
- [ ] **JSON-LD `inLanguage`** field per halaman
- [ ] **Studio support** di Sanity — multi-locale field types
- [ ] **Currency switcher** untuk produk yang sell internasional

---

## 🤖 Phase 9 — AI-Native Features

WebCraft sudah AEO-ready (llms.txt + AI bot allowlist). Next level:

- [ ] **AI-generated content draft** — klien fill brief, OpenAI/Claude generate hero copy + FAQ + service descriptions berdasarkan preset content templates
- [ ] **AI image generation** untuk hero/gallery placeholder (DALL-E 3 / Stable Diffusion)
- [ ] **AI chatbot** dengan context dari `site.config.ts` + content (RAG pattern)
- [ ] **Visual editor mode** — klien edit copy in-place (mirip Sanity Live Preview tapi minus studio)
- [ ] **Smart image alt generation** — auto-generate `imageAlt` saat upload (Vision API)

---

## 📊 Phase 10 — Productize

Saat ada >10 klien aktif, transisi dari "developer-as-service" ke "product":

- [ ] **WebCraft-as-a-service** — hosted version, klien sign up, edit via web UI, deploy auto
- [ ] **Pricing tiers SaaS-style** — Rp 99k/bulan template dasar, Rp 299k dengan custom domain, dll
- [ ] **White-label option** — agensi pakai WebCraft jadi backbone mereka, custom branding
- [ ] **Plugin marketplace** — third-party block + integration (revenue share)
- [ ] **Documentation site (Docusaurus / Nextra)** — public-facing docs.webcraft.id
- [ ] **Discord / Slack community** untuk klien + developer

---

## 🏗 Long-term Ideas (Tidak Time-bound)

- [ ] **WebCraft Mobile** — React Native companion app untuk klien (lihat leads, balas WA, edit jadwal)
- [ ] **Marketplace template antar-klien** — klien yang punya block design bagus bisa share/sell
- [ ] **WebCraft Academy** — kursus berbayar buat freelancer yang mau pakai stack ini
- [ ] **Open-source community version** vs private agency version (dual licensing)
- [ ] **Acquisition / exit option** — Vercel / Sanity / agency Indonesia

---

## Bagaimana Kontribusi ke Roadmap

1. Open issue di repo (begitu remote di-setup) dengan label `roadmap`
2. PR ke `develop` dengan branch `feature/<phase>-<scope>`
3. Update `ROADMAP.md` dengan check `[x]` saat merge

---

## Metrics yang Drive Prioritas

Phase mana yang dieksekusi duluan tergantung sinyal nyata dari klien:

| Sinyal                            | Implikasi                                 |
| --------------------------------- | ----------------------------------------- |
| 3+ klien minta admin dashboard    | Prioritas Phase 7 admin dashboard         |
| Klien expat / fashion ekspor naik | Prioritas Phase 8 i18n route              |
| Lighthouse score drop di 1 klien  | Prioritas Phase 6 perf budget CI          |
| Spam form report >3 klien         | Prioritas Phase 6 persistent rate limiter |
| Sales lead minta SaaS option      | Prioritas Phase 10 hosted version         |

Iterate based on demand — jangan build phase 9-10 sebelum phase 6-7 punya ROI nyata.

---

_Last updated: 2026-05-04 (sync dengan v0.5.0)_
