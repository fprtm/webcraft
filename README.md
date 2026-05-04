# WebCraft

> **Industry-Agnostic Premium Website Boilerplate untuk UMKM Indonesia.**
> Composable Blocks · Single Config · SEO + AEO by Default · Production-Ready.

**Status:** v0.5.0 — production-ready · 100% PRD complete (177 items)
**Stack:** Next.js 16 · React 19 · TypeScript 5.9 (strict + `exactOptionalPropertyTypes`) · Tailwind v4 · Shadcn UI · Framer Motion 12 · MDX
**Package manager:** Bun 1.3+
**Spec:** [`PRD.md`](./PRD.md) · [`CHANGELOG.md`](./CHANGELOG.md) · [`ROADMAP.md`](./ROADMAP.md)

---

## Apa itu WebCraft?

WebCraft adalah boilerplate yang **dipakai sekali, deploy berkali-kali**. Satu monorepo, banyak klien, masing-masing fork dengan brand & content sendiri.

- 🧩 **18 universal block + 7 industry block** (40+ varian) — Hero, Features, Catalog, Gallery, Testimonials, FAQ, Pricing, Stats, Contact, Booking, Treatment List, Course Curriculum, Quote Builder, dst.
- 🎨 **4 industry preset** — `local-service` (klinik/salon), `product-showcase` (fashion/F&B), `booking-first` (wedding/coaching), `catalog-heavy` (B2B/properti).
- 🔍 **SEO + AEO built-in** — JSON-LD lengkap (LocalBusiness, FAQ, Service, Product, Review, Person/EEAT, Event, Article, Breadcrumb), `llms.txt` AEO manifest, Lighthouse CI, OG image dinamis, AVIF/WebP.
- 🛡️ **Production-grade security** — server Zod validation, rate limiting, honeypot, CR/LF header injection prevention, JSON-LD XSS escaping, `safeHref` allowlist, signed payment webhooks.
- 🔌 **Free-tier integrations** — Gmail SMTP, Fonnte WhatsApp, Google Analytics 4, Meta Pixel, GTM, Plausible, Vercel Analytics — semua opt-in via env.
- 💾 **Optional backend** — Supabase (leads/booking persistence), Sanity CMS (self-service content), Midtrans/Xendit (payment) — semua _opt-in_: site jalan tanpa mereka.
- ✨ **Animations + Forms** — Framer Motion primitives (FadeIn, SlideIn, Stagger, CountUp, ScaleOnHover) dengan `useReducedMotion`; React Hook Form + Zod di semua form.
- 🌏 **i18n** — id/en dictionaries opt-in via `siteI18n`.

---

## Quick Start (5 menit dari prompt sampai `bun dev`)

```bash
# 1. Install dependencies
bun install

# 2. Scaffold a new client config (interactive)
bun new-client
# → tanya nama bisnis, niche/preset, domain, brand, dll
# → opsional: gh repo create + vercel link langsung

# 3. Generate starter content for the chosen preset
bun seed-content --preset local-service
# (atau: product-showcase / booking-first / catalog-heavy)

# 4. Run dev server
bun run dev          # template-base di http://localhost:3000
# atau
bun run dev --filter=marketing   # WebCraft's own marketing site di :3001
```

Edit konten klien di [`apps/template-base/content/`](./apps/template-base/content/), buka di browser, iterate.

---

## Quality Gates

```bash
bun run check-types  # TypeScript strict — 12 packages, 0 errors
bun run lint         # ESLint flat config
bun run test         # Vitest (di packages/blocks) — 9 tests
bun run build        # Turborepo full build
bun lighthouse-check https://<url>   # PRD BAB 8 Core Web Vitals gates
```

---

## Repo Layout

```
webcraft/
├── apps/
│   ├── template-base/              # Next.js app yang di-fork per klien
│   │   ├── app/                    # routes: home, tentang, layanan, galeri, faq, kontak, blog, terima-kasih
│   │   │   └── api/                # contact, booking, og/[slug], payment/{create,midtrans-webhook,xendit-webhook}
│   │   ├── content/                # site.config.ts + data/*.ts (single source of truth)
│   │   ├── lib/                    # blog, sanitize, rate-limit
│   │   └── public/                 # logo, og-default.jpg, apple-touch-icon.png
│   └── marketing/                  # WebCraft's own marketing site (eat-dogfood)
├── packages/
│   ├── blocks/                     # 25 block types · registry · motion primitives · Vitest
│   ├── ui/                         # Shadcn primitives (Button, Card, Input, Dialog, Accordion)
│   ├── types/                      # SiteConfig, BlockInstance, data shapes, schema enums
│   ├── seo/                        # buildMetadata + 9 schema generators + JSX wrappers + sitemap + robots + llms.txt
│   ├── integrations/               # WhatsApp, Email, Analytics (GA4 / GTM / Pixel / Plausible / Vercel)
│   ├── presets/                    # 4 industry presets dengan contentTemplates (faq/hero/trust patterns)
│   ├── i18n/                       # id/en dictionaries + t() helper (opsional)
│   ├── db/                         # Supabase adapter (leads/bookings/page_views) — opsional
│   ├── cms/                        # Sanity adapter (client + GROQ + schemas) — opsional
│   ├── payment/                    # Midtrans + Xendit adapters — opsional
│   ├── tailwind-config/            # Tailwind v4 @theme tokens (oklch)
│   ├── eslint-config/              # Flat ESLint
│   └── typescript-config/          # base / nextjs / react-library
├── scripts/
│   ├── new-client.ts               # bun new-client — interactive scaffold + gh + vercel
│   ├── seed-content.ts             # bun seed-content --preset <id> — starter content/data/
│   ├── deploy-client.ts            # bun deploy-client — guided Vercel deploy
│   └── lighthouse-check.ts         # bun lighthouse-check <url> — Core Web Vitals gates
├── plopfile.mjs + plop-templates/  # bun gen:block · bun gen:page
├── docs/                           # 16 docs files (lihat di bawah)
├── PRD.md                          # Product requirements doc (living checklist)
├── CHANGELOG.md                    # Per-version diff
└── package.json + turbo.json       # Bun workspaces + Turborepo
```

---

## Onboarding Klien Baru — Walk-Through

### 1. Scaffold

```bash
bun new-client
```

Prompts: nama bisnis, tagline, deskripsi, domain, preset, kontak, jam operasional, brand color, AEO toggle, floating WA toggle. Optional: `gh repo create` + `vercel link` setelah selesai.

Output: `apps/template-base/content/site.config.ts` pre-filled.

### 2. Seed content

```bash
bun seed-content --preset <local-service|product-showcase|booking-first|catalog-heavy>
```

Generates `content/data/{services,products,testimonials,faqs,gallery,booking}.ts` dengan starter content yang sesuai preset. Aman idempoten (skip kalau file sudah ada, kecuali `--force`).

### 3. Iterate

```bash
bun run dev
# Edit:
#   content/site.config.ts          — brand, contact, NAP, SEO, integrations, page sequences
#   content/data/*.ts                — services, testimonials, FAQ, dll
#   public/                          — logo, hero image, gallery
```

### 4. Manual setup (production)

Lihat **[`docs/manual-setup-checklist.md`](./docs/manual-setup-checklist.md)** — master index 17-langkah yang harus disetup manual:

- **Phase 1** (semua klien): Domain, Vercel, Gmail SMTP, Fonnte WhatsApp, Google Search Console, Google Business Profile, pre-launch QA
- **Phase 2** (Growth+): GA4, Meta Pixel, GTM, OG image custom
- **Phase 3** (Pro): Supabase, Sanity studio, Payment gateway
- **Phase 4** (retainer-active): Privacy policy + UU PDP, cookie banner, backup ownership

### 5. Deploy

```bash
bun deploy-client
# verifies types + lint, prompts for vercel link + vercel --prod
# prints post-deploy checklist (domain DNS, env vars, GSC, GBP, lighthouse)
```

---

## Generators (`bun gen:*`)

```bash
bun gen:block        # scaffold packages/blocks/src/<name>/{types,index,variant}.tsx
bun gen:page         # scaffold apps/template-base/app/<slug>/page.tsx wired ke RenderBlocks
```

Templates di [`plop-templates/`](./plop-templates/). Print follow-up steps untuk wire union types + registry entry.

---

## Environment Variables

Semua env vars tercatat di `.env.example` + dokumentasi: [`docs/manual-setup-checklist.md`](./docs/manual-setup-checklist.md#-environment-variables-summary). Per-paket env yang relevan:

| Variable                                                       | Scope  | Required For                     |
| -------------------------------------------------------------- | ------ | -------------------------------- |
| `GMAIL_USER` / `GMAIL_APP_PASSWORD`                            | server | Email notifications              |
| `EMAIL_FROM` / `EMAIL_TO`                                      | server | Email override addresses         |
| `FONNTE_TOKEN`                                                 | server | WhatsApp notifications           |
| `NEXT_PUBLIC_GA_MEASUREMENT_ID`                                | client | Google Analytics 4               |
| `NEXT_PUBLIC_META_PIXEL_ID`                                    | client | Meta Pixel                       |
| `NEXT_PUBLIC_GTM_CONTAINER_ID`                                 | client | Google Tag Manager               |
| `SUPABASE_URL` / `SUPABASE_SERVICE_ROLE_KEY`                   | server | Leads/booking persistence        |
| `NEXT_PUBLIC_SANITY_PROJECT_ID` / `NEXT_PUBLIC_SANITY_DATASET` | client | Sanity CMS                       |
| `SANITY_API_TOKEN`                                             | server | Sanity drafts/preview (opsional) |
| `MIDTRANS_SERVER_KEY` / `MIDTRANS_IS_PRODUCTION`               | server | Midtrans Snap                    |
| `XENDIT_SECRET_KEY` / `XENDIT_WEBHOOK_VERIFICATION_TOKEN`      | server | Xendit Invoice                   |

> **CRITICAL:** Server keys (anything tanpa `NEXT_PUBLIC_` prefix) NEVER commit ke git, NEVER expose di client bundle.

---

## Documentation Index

Di [`docs/`](./docs/) (16 file):

### 🚀 Onboarding & Workflow

- [`onboarding-form-template.md`](./docs/onboarding-form-template.md) — formulir intake klien
- [`development-timeline-checklist.md`](./docs/development-timeline-checklist.md) — Day 0–7 dev timeline
- [`post-launch-care-schedule.md`](./docs/post-launch-care-schedule.md) — week 1, month 1/3/6/12 maintenance
- **[`manual-setup-checklist.md`](./docs/manual-setup-checklist.md)** ⭐ — master index untuk setup production

### 💰 Sales & Business

- [`pricing-packages.md`](./docs/pricing-packages.md) — Starter / Growth / Pro
- [`add-ons-list.md`](./docs/add-ons-list.md) — fitur tambahan & maintenance
- [`retainer-tiers.md`](./docs/retainer-tiers.md) — Care / Grow / Scale / Enterprise
- [`sales-framing.md`](./docs/sales-framing.md) — outcome-first script + objection handling
- [`phase-0-sales-playbook.md`](./docs/phase-0-sales-playbook.md) — outreach 10–15 prospek/minggu
- [`phase-4-marketing-checklist.md`](./docs/phase-4-marketing-checklist.md) — pemasaran WebCraft sendiri

### 🔧 Setup Integrasi (Manual)

- [`google-business-profile-setup.md`](./docs/google-business-profile-setup.md) — local SEO
- [`supabase-setup.md`](./docs/supabase-setup.md) — leads/booking persistence
- [`sanity-setup.md`](./docs/sanity-setup.md) — CMS untuk klien yang update sendiri
- [`payment-setup.md`](./docs/payment-setup.md) — Midtrans + Xendit gateway
- [`i18n-setup.md`](./docs/i18n-setup.md) — bilingual id/en (opsional)

### 🎨 Standards

- [`premium-standards-guide.md`](./docs/premium-standards-guide.md) — 5 Pilar (identitas, hierarchy, anti-monoton, animasi, mobile-first)

---

## Free Integrations (Default)

| Channel                         | Tool                                   | Free Tier                    |
| ------------------------------- | -------------------------------------- | ---------------------------- |
| Email transaksional             | Nodemailer + Gmail SMTP (App Password) | 500/hari                     |
| WhatsApp notif (server → admin) | Fonnte                                 | Free dengan device pairing   |
| WhatsApp click-to-chat          | `wa.me` link                           | Unlimited                    |
| Analytics                       | Google Analytics 4                     | Unlimited                    |
| Privacy-first analytics         | Plausible                              | $9/bulan untuk 10k pageviews |
| Web Vitals                      | Vercel Analytics                       | Free tier                    |

---

## Git Flow

- `main` — production-ready, tagged `v0.1.0`, `v0.2.0`, `v0.5.0`
- `develop` — integration branch (1:1 with `main` post-release)
- `feature/<scope>` / `chore/<scope>` — per logical unit, off `develop`, merge dengan `--no-ff`

Conventional Commits wajib: `feat(blocks): add hero centered variant` / `fix(api): rate limit on /contact`. Husky + lint-staged jalan prettier pre-commit.

---

## Versioning

Semantic versioning per release:

- **v0.1.0** — Phase 1: foundation, local-service preset, core blocks
- **v0.2.0** — Phase 2: gallery/stats/team/pricing/menu/booking/listing blocks, 4 presets, marketing pages, OG image
- **v0.3.0** — Phase 3: industry blocks (course/treatment/quote), Framer Motion, RHF + Zod, Vitest, 9 docs
- **v0.4.0** — Phase 4: motion applied, Plop, JSX schema wrappers, Person/YMYL schema, image SEO, scripts (seed/deploy), Plausible+Vercel, premium pilars, i18n, heading hierarchy enforcement, brand override examples
- **v0.5.0** — Phase 5: Supabase, Sanity, Payment (Midtrans+Xendit), CLI gh+vercel, marketing app (eat-dogfood), audit fixes (security + a11y + perf)

---

## Contributing

1. Fork + branch off `develop` dengan `feature/<scope>` atau `chore/<scope>`
2. `bun install` di root
3. Lakukan perubahan, pastikan `bun run check-types` + `bun run test` hijau
4. Commit dengan Conventional Commits
5. PR ke `develop` (bukan `main`)
6. Squash merge → `develop`, lalu develop → main saat release

---

## License

MIT — lihat [`LICENSE`](./LICENSE).
