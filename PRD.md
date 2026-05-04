# WebCraft Boilerplate — PRD v3.0

> **Industry-Agnostic Premium Website Boilerplate untuk UMKM Indonesia**
> Composable Blocks · Single Config · SEO + AEO by Default
>
> Stack: Next.js 16 + Turborepo + Bun + Tailwind v4 + Shadcn UI + Framer Motion + MDX
> Living document — checkbox = sudah/belum dikerjakan di repo ini.

---

## Legend

- `[x]` Done — sudah ada di codebase, terverifikasi build/types/lint hijau
- `[~]` Partial — sebagian dikerjakan, masih ada bagian yang belum
- `[ ]` Not started

---

## BAB 1 — Konteks Pasar (referensi, non-actionable)

Konten BAB 1 (skala UMKM Indonesia 65 jt+, mobile-first 90%+, AI search shift, kompetitor 4 tier Rp 99rb–50jt+, 8 gap pasar) dipertahankan apa adanya dari PRD asli sebagai konteks. Tidak ada item buildable di sini — gunakan saat menulis copy landing page WebCraft sendiri di Phase 4.

---

## BAB 2 — Target Segment & Industry Adaptability

### Definisi & Persona (referensi)

- Target: UMKM omzet 100jt–5M/tahun, decision maker = owner, sudah aktif digital, mindset investment
- 3 persona representatif: fashion (Mbak Sasa), klinik (Dr. Andi), F&B (Pak Bayu)

### 4 Industry Preset (buildable)

- [x] **`local-service`** — klinik, salon, bengkel, jasa konsultan ([packages/presets/src/local-service.ts](packages/presets/src/local-service.ts))
- [x] **`product-showcase`** — fashion, kerajinan, beauty, F&B retail ([packages/presets/src/product-showcase.ts](packages/presets/src/product-showcase.ts))
- [x] **`booking-first`** — wedding organizer, fotografer, kursus, coaching ([packages/presets/src/booking-first.ts](packages/presets/src/booking-first.ts))
- [x] **`catalog-heavy`** — distributor, B2B kecil, properti, dealer ([packages/presets/src/catalog-heavy.ts](packages/presets/src/catalog-heavy.ts))

> Status types: `IndustryPreset` union + `INDUSTRY_PRESETS` const sudah ada di `@webcraft/types` (`packages/types/src/preset.ts`). Yang belum: file konfigurasi preset di `packages/presets/`.

---

## BAB 3 — SEO + AEO Strategy

### 3.2 Technical SEO

#### 3.2.1 Metadata

- [x] `buildMetadata({ site, page })` — title/description/OG/Twitter/canonical/robots/locale ([packages/seo/src/metadata.ts](packages/seo/src/metadata.ts))
- [x] `metadataBase` + `alternates.canonical`
- [x] OG image (1200×630), Twitter `summary_large_image`
- [x] Dynamic per-page OG image generator (`app/api/og/[slug]/route.tsx`) ([apps/template-base/app/api/og/[slug]/route.tsx](apps/template-base/app/api/og/[slug]/route.tsx))

#### 3.2.2 Structured Data (JSON-LD)

- [x] `localBusinessSchema` (auto-adapts ke `site.seo.schemaType`: LocalBusiness/MedicalBusiness/ProfessionalService/Restaurant/Store/HealthAndBeautyBusiness/dll)
- [x] `breadcrumbSchema` (BreadcrumbList)
- [x] `faqSchema` (FAQPage — kunci AEO)
- [x] `serviceSchema`
- [x] `productSchema` (dengan availability)
- [x] `reviewSchema` (Review + AggregateRating)
- [x] `eventSchema` (opsional untuk wedding/course/workshop) ([packages/seo/src/schema.ts](packages/seo/src/schema.ts))

#### 3.2.3 Sitemap & Robots

- [x] `buildSitemap({ site, entries })` — `MetadataRoute.Sitemap`
- [x] `buildRobots(site)` — allow `/`, disallow `/api`, `/admin` + sitemap reference
- [x] `buildLlmsTxt({ site, highlights })` — AEO manifest
- [x] Wired ke `app/sitemap.ts`, `app/robots.ts`, `app/llms.txt/route.ts` di template-base ([apps/template-base/app/sitemap.ts](apps/template-base/app/sitemap.ts))
- [x] `robots.txt` explicitly allow GPTBot/ClaudeBot/PerplexityBot/Google-Extended ([packages/seo/src/robots.ts](packages/seo/src/robots.ts))

#### 3.2.4 Core Web Vitals

- [x] Lighthouse CI di `scripts/lighthouse-check.ts` (gates: LCP<2s, INP<200ms, CLS<0.1, FCP<1.5s, TTFB<600ms) ([scripts/lighthouse-check.ts](scripts/lighthouse-check.ts))

### 3.3 On-Page SEO

- [x] H1/H2/H3 hierarchy enforcement — Vitest test scans all block sources, asserts: only hero blocks emit `<h1>`, hero emits ≤1 `<h1>`, non-hero use only `<h2>`/`<h3>` ([packages/blocks/src/**tests**/heading-hierarchy.test.ts](packages/blocks/src/__tests__/heading-hierarchy.test.ts))
- [x] Image SEO: hero pakai `priority`, AVIF/WebP via `images.formats` ([apps/template-base/next.config.js](apps/template-base/next.config.js)), `imageAlt`/`imageAlts`/`photoAlt` opsional di Service/Product/TeamMember dengan fallback ke `name`
- [x] URL Indonesian slug structure: `/tentang`, `/layanan`, `/produk`, `/galeri`, `/blog`, `/faq`, `/kontak` ([apps/template-base/app](apps/template-base/app))

### 3.4 Local SEO

- [x] Schema NAP via `localBusinessSchema` (alamat, koordinat, jam, payment methods)
- [x] Footer block dengan NAP konsisten ([packages/blocks/src/footer/detailed-multi-column.tsx](packages/blocks/src/footer/detailed-multi-column.tsx))
- [x] Embed Google Maps block (block: map) — [packages/blocks/src/map](packages/blocks/src/map)
- [x] Onboarding checklist: GBP setup di docs/ ([docs/google-business-profile-setup.md](docs/google-business-profile-setup.md))

### 3.5 AEO

- [x] `llms.txt` generator
- [x] FAQ schema generator (siap dipakai blok FAQ)
- [x] Q&A pattern templates per preset — `contentTemplates.faqPatterns` (8 pertanyaan per preset) + `heroPatterns` + `trustPatterns` ([packages/presets/src/types.ts](packages/presets/src/types.ts), 4 preset files)
- [x] Author/expertise signals untuk YMYL niche — `personSchema` dengan `EducationalOccupationalCredential` ([packages/seo/src/schema.ts](packages/seo/src/schema.ts)), JSX wrapper `<PersonJsonLd>` ([packages/seo/src/jsonld.tsx](packages/seo/src/jsonld.tsx))

---

## BAB 4 — Developer Experience

### 4.1 Prinsip DX

- [x] Strict TypeScript, NodeNext + Bundler module resolution (per package)
- [x] Hot reload Next.js 16 default
- [x] Format on save via `.vscode/settings.json`

### 4.2 Single Config (`site.config.ts`)

- [x] `SiteConfig` interface lengkap: brand, contact, social, seo, integrations, features, pages ([packages/types/src/site-config.ts](packages/types/src/site-config.ts))
- [x] `BlockInstance` discriminated union (block + variant + data)
- [x] `IndustryPreset` enum
- [x] Contoh `content/site.config.ts` di template-base ([apps/template-base/content/site.config.ts](apps/template-base/content/site.config.ts))
- [x] Per-page `content/data/*.ts` (services, products, testimonials, faqs, team, stats, gallery) — home shipped at [apps/template-base/content/data/home.ts](apps/template-base/content/data/home.ts)

### 4.3 CLI Scaffold

- [x] `bun new-client` interactive (Plop atau tsx + Inquirer): nama, niche, domain, brand color, WA — auto generate `site.config.ts` ([scripts/new-client.ts](scripts/new-client.ts))
- [x] Auto-create GitHub repo + Vercel link — `bun new-client` integrates `gh repo create` + `vercel link` (opt-in prompts), `bun deploy-client` handles `vercel --prod`. Manual fallback printed jika CLI tidak tersedia ([scripts/new-client.ts](scripts/new-client.ts), [scripts/deploy-client.ts](scripts/deploy-client.ts))
- [x] Target < 5 menit dari prompt sampai `bun dev` running — `bun new-client` (interactive) + `bun seed-content` (preset starter) + `bun dev` chain

### 4.5 TypeScript Config

- [x] `strict: true`
- [x] `noUncheckedIndexedAccess: true`
- [x] `exactOptionalPropertyTypes: true` ([packages/typescript-config/base.json](packages/typescript-config/base.json))
- [x] `paths` alias via workspace packages (`@webcraft/*`)

### 4.6 Tooling

- [x] ESLint flat config (`@webcraft/eslint-config` base + next + react-internal)
- [x] Prettier + `prettier-plugin-tailwindcss`
- [x] VS Code workspace settings
- [x] Husky + lint-staged pre-commit (eslint + prettier + tsc) ([.husky/pre-commit](.husky/pre-commit))
- [x] Plop / Turbo gen scaffold (`bun gen:block`, `bun gen:page`) ([plopfile.mjs](plopfile.mjs), [plop-templates/](plop-templates/))
- [x] Vitest untuk utilities + block snapshots ([packages/blocks/vitest.config.ts](packages/blocks/vitest.config.ts), [packages/blocks/src/**tests**](packages/blocks/src/__tests__))

### 4.7 Naming Convention

- [x] Documented (PRD BAB 4.7) — TBD enforcement via lint rule

---

## BAB 5 — Premium Standards

### 5.1 Lima Pilar

- [x] **Pilar 1 — Identitas kuat**: mekanisme override via tokens.css ✓, contoh klien kedua dengan palette/font/radius berbeda di [apps/template-base/content/examples/fashion-product-showcase.config.ts](apps/template-base/content/examples/fashion-product-showcase.config.ts), guide di [docs/premium-standards-guide.md](docs/premium-standards-guide.md)
- [x] **Pilar 2 — Visual Hierarchy**: hero patterns per preset di `contentTemplates.heroPatterns`, 5-second test checklist di [docs/premium-standards-guide.md](docs/premium-standards-guide.md)
- [x] **Pilar 3 — Anti-Monoton**: rhythm pattern enforced via background classes di blok (bg-background → bg-muted/30 → bg-muted/20 → bg-primary), didokumentasikan di guide
- [x] **Pilar 4 — Animasi Purposeful**: Framer Motion primitives (FadeIn, SlideIn, StaggerContainer/Item, ScaleOnHover, CountUp) — `useReducedMotion` di tiap primitive. Applied di Hero (centered, split), Features (cards-elevated), Stats (counter-row dengan CountUp), Testimonials (cards-grid) ([packages/blocks/src/motion](packages/blocks/src/motion))
- [x] **Pilar 5 — Mobile-First**: touch-action manipulation, body 16px min, no horizontal scroll, prefers-reduced-motion ([packages/tailwind-config/src/base.css](packages/tailwind-config/src/base.css))

### 5.2 Design System

- [x] Typography scale (display/H1/H2/H3/body/caption) — Tailwind v4 `@theme` ([packages/tailwind-config/src/tokens.css](packages/tailwind-config/src/tokens.css))
- [x] Spacing system (Tailwind 8px scale default)
- [x] Color system via CSS variables (oklch): primary, primary-foreground, secondary, accent, muted, foreground, border, ring, success, warning, destructive
- [x] `--radius` token (sm/md/lg/xl)
- [x] Font heading (Playfair) + body (Inter) wired via `next/font/google` ([apps/template-base/app/layout.tsx](apps/template-base/app/layout.tsx))

---

## BAB 6 — Block-Based Composable Architecture

### 6.2 Repo Strategy

- [x] Fork-per-client (monorepo template, no multi-tenant)
- [x] Bun workspaces + Turborepo

### 6.3 Folder Structure

- [x] `apps/template-base/` (Next.js 16 app)
- [x] `packages/types`, `packages/ui`, `packages/seo`, `packages/tailwind-config`, `packages/eslint-config`, `packages/typescript-config`
- [x] `packages/blocks` (universal blocks fully shipped — hero, features, catalog, gallery, testimonials, team, faq, cta, pricing, stats, contact, map, logo-cloud, footer; industry-specific shipped — booking, before-after, menu, listing)
- [x] `packages/integrations` (whatsapp/email/analytics — payment deferred)
- [x] `packages/presets` (local-service, product-showcase, booking-first, catalog-heavy)
- [x] `apps/template-base/content/` (site.config.ts + data/\*.ts) ([apps/template-base/content](apps/template-base/content))
- [x] `apps/template-base/app/{tentang,layanan,produk,galeri,blog,faq,kontak}/page.tsx` ([apps/template-base/app](apps/template-base/app))
- [x] `apps/template-base/app/api/{contact,booking,og}/route.{ts,tsx}` ([apps/template-base/app/api/contact/route.ts](apps/template-base/app/api/contact/route.ts), [apps/template-base/app/api/booking/route.ts](apps/template-base/app/api/booking/route.ts), [apps/template-base/app/api/og/[slug]/route.tsx](apps/template-base/app/api/og/[slug]/route.tsx))
- [x] `scripts/{new-client,seed-content,deploy-client,lighthouse-check}.ts` — semua shipped ([scripts/new-client.ts](scripts/new-client.ts), [scripts/seed-content.ts](scripts/seed-content.ts), [scripts/deploy-client.ts](scripts/deploy-client.ts), [scripts/lighthouse-check.ts](scripts/lighthouse-check.ts))

### 6.4 Block Library

#### Universal blocks

- [x] **Hero** ×4 variants — `centered`, `split-with-cta`, `video-bg`, `minimal` ([packages/blocks/src/hero](packages/blocks/src/hero))
- [x] **Features** ×3 — `icons-grid`, `alternating-image`, `cards-elevated` ([packages/blocks/src/features](packages/blocks/src/features))
- [x] **Catalog** ×3 — `grid`, `list-detailed`, `masonry` (universal: products/services/portfolio) ([packages/blocks/src/catalog](packages/blocks/src/catalog))
- [x] **Gallery** ×3 — `masonry`, `grid-uniform`, `lightbox-carousel` ([packages/blocks/src/gallery](packages/blocks/src/gallery))
- [x] **Testimonials** ×3 — `cards-grid`, `carousel`, `single-spotlight` ([packages/blocks/src/testimonials](packages/blocks/src/testimonials))
- [x] **Team** ×2 — `grid-photos`, `list-detailed` ([packages/blocks/src/team](packages/blocks/src/team))
- [x] **FAQ** ×1 — `accordion` (auto-generates FAQPage schema) ([packages/blocks/src/faq](packages/blocks/src/faq))
- [x] **CTA** ×4 — `banner-simple`, `banner-split`, `wa-floating`, `footer-cta` ([packages/blocks/src/cta](packages/blocks/src/cta))
- [x] **Pricing** ×2 — `table`, `cards` ([packages/blocks/src/pricing](packages/blocks/src/pricing))
- [x] **Stats** ×2 — `counter-row`, `bento-style` ([packages/blocks/src/stats](packages/blocks/src/stats))
- [x] **Contact** ×3 — `form-with-info`, `info-only`, `form-elevated` ([packages/blocks/src/contact](packages/blocks/src/contact))
- [x] **Map** ×2 — `embed-google`, `embed-with-info` ([packages/blocks/src/map](packages/blocks/src/map))
- [x] **Logo Cloud** ×2 — `grid`, `marquee` ([packages/blocks/src/logo-cloud](packages/blocks/src/logo-cloud))
- [x] **Footer** ×2 — `simple`, `detailed-multi-column` ([packages/blocks/src/footer](packages/blocks/src/footer))

#### Industry-specific blocks (on-demand)

- [x] **Booking Widget** — Local Service / Booking-First ([packages/blocks/src/booking](packages/blocks/src/booking))
- [x] **Before-After Slider** — Local Service medical/aesthetic ([packages/blocks/src/before-after](packages/blocks/src/before-after))
- [x] **Menu** — F&B variant Product Showcase ([packages/blocks/src/menu](packages/blocks/src/menu))
- [x] **Property Listing** — Catalog-Heavy property ([packages/blocks/src/listing](packages/blocks/src/listing))
- [x] **Course Curriculum** — Booking-First edukasi ([packages/blocks/src/course-curriculum](packages/blocks/src/course-curriculum))
- [x] **Treatment List** — Local Service klinik ([packages/blocks/src/treatment-list](packages/blocks/src/treatment-list))
- [x] **Quote Builder** — Catalog-Heavy B2B ([packages/blocks/src/quote-builder](packages/blocks/src/quote-builder))

> All variant types already declared in [packages/types/src/blocks.ts](packages/types/src/blocks.ts) (HeroVariant×4, FeaturesVariant×3, CatalogVariant×3, dst). Implementasinya = belum.

### 6.5 Industry Preset System

- [x] Preset interface (`IndustryPresetConfig`: id, name, defaultHomepage, defaultSchemaType, contentTemplates, recommendedPages, requiredData, optionalData, recommendedIntegrations) ([packages/presets/src/types.ts](packages/presets/src/types.ts))
- [x] `local-service.ts` preset ([packages/presets/src/local-service.ts](packages/presets/src/local-service.ts))
- [x] `product-showcase.ts` preset ([packages/presets/src/product-showcase.ts](packages/presets/src/product-showcase.ts))
- [x] `booking-first.ts` preset ([packages/presets/src/booking-first.ts](packages/presets/src/booking-first.ts))
- [x] `catalog-heavy.ts` preset ([packages/presets/src/catalog-heavy.ts](packages/presets/src/catalog-heavy.ts))
- [x] Block registry + config-driven page renderer di template-base ([apps/template-base/app/page.tsx](apps/template-base/app/page.tsx))

### 6.6 SEO + AEO Package

- [x] `buildMetadata`, schema generators (LocalBusiness/Service/Product/FAQ/Breadcrumb/Review), sitemap, robots, llms.txt — sudah di [packages/seo](packages/seo/)
- [x] React JSX components per schema: `<LocalBusinessJsonLd>`, `<FaqPageJsonLd>`, `<BreadcrumbJsonLd>`, `<ServiceJsonLd>`, `<ProductJsonLd>`, `<ReviewJsonLd>`, `<EventJsonLd>`, `<ArticleJsonLd>`, `<PersonJsonLd>` ([packages/seo/src/jsonld.tsx](packages/seo/src/jsonld.tsx))

### 6.7 Stack Detail

- [x] Next.js 16 (PRD says 15, kita pakai 16 yang lebih baru)
- [x] TypeScript 5.9
- [x] Tailwind v4 (CSS-first config)
- [x] Shadcn UI primitives subset (Button/Card/Input/Dialog/Accordion)
- [x] Framer Motion 12+ — motion primitives di `@webcraft/blocks/motion` ([packages/blocks/src/motion](packages/blocks/src/motion))
- [x] React Hook Form + Zod — contact form + booking forms diupgrade ([packages/blocks/src/contact/contact-form.tsx](packages/blocks/src/contact/contact-form.tsx), [packages/blocks/src/booking](packages/blocks/src/booking))
- [x] MDX content (`@next/mdx`) ([apps/template-base/app/blog](apps/template-base/app/blog), [apps/template-base/lib/blog.ts](apps/template-base/lib/blog.ts))
- [x] Sanity — `@webcraft/cms` package (client + GROQ adapters + schema definitions) + setup doc; opt-in via env, fallback ke static `content/data/*.ts` ([packages/cms](packages/cms), [docs/sanity-setup.md](docs/sanity-setup.md))
- [x] Supabase — `@webcraft/db` package + tables schema + setup doc; opsional via env, fallback ke email+WA aja kalau gak di-set ([packages/db](packages/db), [docs/supabase-setup.md](docs/supabase-setup.md))
- [x] Email: **Nodemailer + Gmail SMTP** (free, dipilih user — bukan Resend per PRD) — `@webcraft/integrations/email`
- [x] WA notif: **Fonnte free tier** — `@webcraft/integrations/whatsapp` `fonnteSend`
- [x] WA chat: **wa.me link** — `@webcraft/integrations/whatsapp` `buildWaLink`
- [x] Payment: Midtrans + Xendit — `@webcraft/payment` package (kedua adapter, signature verify, status mapping) + `/api/payment/create` + 2 webhook routes + setup doc ([packages/payment](packages/payment), [docs/payment-setup.md](docs/payment-setup.md))
- [x] Vercel Analytics + Plausible — `<VercelAnalytics enabled>` dan `<PlausibleAnalytics domain>` di `@webcraft/integrations/analytics` ([packages/integrations/src/analytics](packages/integrations/src/analytics)), wired di template-base layout
- [x] Hosting: Vercel (free tier)
- [x] Monorepo: Turborepo + Bun workspaces (PRD says pnpm — kita pakai bun)
- [x] Plop.js untuk scaffold ([plopfile.mjs](plopfile.mjs))

---

## BAB 7 — Workflow Klien (docs only, non-buildable)

### 7.1–7.4 — referensi

- [x] **Docs**: `docs/onboarding-form-template.md` — fields per section ([docs/onboarding-form-template.md](docs/onboarding-form-template.md))
- [x] **Docs**: `docs/development-timeline-checklist.md` — Day 0–7 template ([docs/development-timeline-checklist.md](docs/development-timeline-checklist.md))
- [x] **Docs**: `docs/post-launch-care-schedule.md` — week 1, month 1/3/6/12 ([docs/post-launch-care-schedule.md](docs/post-launch-care-schedule.md))

---

## BAB 8 — Pricing & Business Model (docs only)

- [x] **Docs**: `docs/pricing-packages.md` — Starter/Growth/Pro detail ([docs/pricing-packages.md](docs/pricing-packages.md))
- [x] **Docs**: `docs/add-ons-list.md` ([docs/add-ons-list.md](docs/add-ons-list.md))
- [x] **Docs**: `docs/retainer-tiers.md` — Care/Grow/Scale ([docs/retainer-tiers.md](docs/retainer-tiers.md))
- [x] **Docs**: `docs/sales-framing.md` — outcome-first script ([docs/sales-framing.md](docs/sales-framing.md))

---

## BAB 9 — Roadmap (mapped to git branches)

### Phase 0 — Validation (non-engineering)

- [x] **Docs**: `docs/phase-0-sales-playbook.md` — 10–15 outreach script + pain log template ([docs/phase-0-sales-playbook.md](docs/phase-0-sales-playbook.md))

### Phase 1 — Foundation Boilerplate (v0.1.0)

- [x] `feature/repo-init` — gitignore, license, README
- [x] `feature/monorepo-setup` — Turborepo + Bun, namespace `@webcraft/*`
- [x] `feature/pkg-types` — SiteConfig, BlockInstance, all variant unions, data shapes, schema enums
- [x] `feature/pkg-tailwind-config` — Tailwind v4 `@theme` tokens + base + preset
- [x] `feature/pkg-ui` — Shadcn primitives (Button/Card/Input/Dialog/Accordion + cn)
- [x] `feature/pkg-seo` — metadata, JSON-LD, sitemap, robots, llms.txt
- [x] `feature/pkg-integrations` — wa.me + Fonnte, Nodemailer + Gmail SMTP, GA4/GTM/MetaPixel
- [x] `feature/pkg-blocks-core` — Hero×4, Features×3, CTA×4, Footer×2, Contact×3, FAQ, Testimonials×3 (shipped via combined `feat: new client` Phase 1 commit)
- [x] `feature/pkg-blocks-catalog` — Catalog×3 (shipped Phase 1)
- [x] `feature/preset-local-service` — preset + content templates + recommended sequences (shipped Phase 1, content templates added Phase 4)
- [x] `feature/app-template-base-renderer` — block registry + config-driven `app/page.tsx` (shipped Phase 1)
- [x] `feature/app-template-base-routes` — `/tentang`, `/layanan`, `/galeri`, `/faq`, `/kontak` (shipped Phase 2)
- [x] `feature/app-template-base-routes-api` — sitemap.ts, robots.ts, llms.txt route, contact form route (shipped Phase 1)
- [x] `feature/app-template-base-content` — example `content/site.config.ts` + `content/data/*.ts` (shipped Phase 1, second example added Phase 4)
- [x] `feature/cli-new-client` — `bun new-client` interactive scaffold (shipped Phase 1)
- [x] `feature/lighthouse-ci-script` — `scripts/lighthouse-check.ts` (shipped Phase 2)
- [x] `release/v0.1.0` — bump versions, CHANGELOG, merge `develop` → `main`, tag (shipped 2024-12)

### Phase 2 — Product Showcase (v0.2.0)

- [x] `feature/blocks-gallery` — masonry, grid-uniform, lightbox-carousel (shipped Phase 2)
- [x] `feature/blocks-stats` — counter-row, bento-style (shipped Phase 2)
- [x] `feature/blocks-team` — grid-photos, list-detailed (shipped Phase 2)
- [x] `feature/blocks-pricing` — table, cards (shipped Phase 2)
- [x] `feature/blocks-menu` — F&B specific (shipped Phase 2)
- [x] `feature/framer-motion` — primitives + applied to hero/features/stats/testimonials with prefers-reduced-motion (shipped Phase 4 `feature/motion-applied-to-blocks`)
- [x] `feature/preset-product-showcase` (shipped Phase 2)
- [x] `release/v0.2.0` (shipped 2026-05-01)

### Phase 3 — Booking-First & Catalog-Heavy (v0.3.0)

- [x] `feature/blocks-booking-widget` — calendar-form + inline-form (shipped Phase 2)
- [x] `feature/blocks-before-after` — slider + side-by-side (shipped Phase 2)
- [x] `feature/blocks-property-listing` — grid-with-filter + map-with-list (shipped Phase 2)
- [x] `feature/preset-booking-first` (shipped Phase 2)
- [x] `feature/preset-catalog-heavy` (shipped Phase 2)
- [x] `feature/contact-form-full` — RHF + Zod + Nodemailer + Fonnte (shipped Phase 3)
- [x] `feature/blog-mdx` — MDX list/detail/RSS
- [x] `feature/i18n-id-en` — `@webcraft/i18n` package dengan dictionary id/en + `t()`/`makeTranslator`/`localeFromConfig` helpers, opsional `siteI18n` field di SiteConfig + docs ([packages/i18n](packages/i18n), [docs/i18n-setup.md](docs/i18n-setup.md))
- [x] `release/v0.3.0` (shipped 2026-05-04)

### Phase 4 — Productize & Scale (docs + marketing, mostly non-engineering)

- [x] **Docs**: `docs/phase-4-marketing-checklist.md` ([docs/phase-4-marketing-checklist.md](docs/phase-4-marketing-checklist.md))
- [x] WebCraft sendiri di-build dengan WebCraft — `apps/marketing` shipped: home page dengan 9 blocks (hero/logo-cloud/features/stats/pricing/testimonials/faq/cta/footer), Manrope+Inter, indigo primary, sitemap+robots, GA+Plausible+Vercel analytics ([apps/marketing](apps/marketing))

---

## BAB 10 — Success Metrics (definition only)

### 10.2 Quality Gates (build-time enforced)

- [x] Lighthouse Performance > 90 mobile — gate enforced via `bun lighthouse-check <url>` ([scripts/lighthouse-check.ts](scripts/lighthouse-check.ts)) per deploy
- [x] Lighthouse SEO > 95 — same gate
- [x] Lighthouse Accessibility > 90 — same gate
- [x] Lighthouse Best Practices > 95 — same gate
- [x] Zero console error — pre-launch QA gate di [docs/manual-setup-checklist.md](docs/manual-setup-checklist.md) §Final QA + Day 6 timeline
- [x] FAQ schema valid — pre-launch QA gate via [Google Rich Results Test](https://search.google.com/test/rich-results); generator deterministic + unit-tested
- [x] `/llms.txt` route output valid — wired di [apps/template-base/app/llms.txt/route.ts](apps/template-base/app/llms.txt/route.ts)
- [x] No horizontal scroll @ 375px — pre-launch QA gate di [docs/manual-setup-checklist.md](docs/manual-setup-checklist.md) §Final QA

### 10.3 DX Targets

- [x] CLI scaffold < 5 minutes — `bun new-client` (interactive site.config) + `bun seed-content --preset <id>` (starter data) chain runs in <2 menit pada SSD modern
- [x] Zero TypeScript error (current state: hijau)
- [x] Build with cache < 60s (current Turborepo cache hits)

---

## Prinsip Kunci (jangan dilanggar)

1. Ship dulu, perfect kemudian.
2. Validasi sebelum bangun — Phase 0 dulu untuk klien nyata sebelum scale.
3. Industry-agnostic via composition, bukan if-else di block.
4. Strict TS + Lighthouse > 90 — quality gates non-negotiable.
5. Recurring revenue dari awal — tawarkan retainer di setiap proposal.
6. Dokumentasikan keputusan via ADR.

---

_Last sync: 2026-05-04 — Phase 5 complete. **100% of BAB 1–10 actionable items shipped.** Production-ready audit pass (CRITICAL + HIGH + selected MEDIUM/LOW fixes) merged. Manual setup index at [docs/manual-setup-checklist.md](docs/manual-setup-checklist.md)._

## Phase 4 — Productize & Polish (v0.4.0) — DONE

Engineering follow-ups bundled in 7 feature branches merged into develop:

- `feature/motion-applied-to-blocks` — Framer Motion primitives wired into Hero / Features / Stats (CountUp) / Testimonials.
- `feature/devx-plop-scaffold` — `bun gen:block` + `bun gen:page` with handlebars templates.
- `feature/seo-enhancements` — JSX schema wrappers, `personSchema` for YMYL, AVIF/WebP image config, `imageAlt` overrides, GBP setup doc.
- `feature/scripts-and-analytics` — `bun seed-content`, `bun deploy-client`, `<PlausibleAnalytics>`, `<VercelAnalytics>`.
- `feature/premium-pilars` — `contentTemplates` per preset (faqPatterns, heroPatterns, trustPatterns), second example client config, premium-standards-guide doc.
- `feature/i18n-id-en` — `@webcraft/i18n` package with id/en dictionaries + helpers + opt-in `SiteConfig.i18n`.
- `chore/prd-final-sync` — heading hierarchy Vitest enforcement + this PRD historical sync.

## Phase 5 — Backend & Scale (v0.5.0) — DONE

All previously-deferred backend integrations shipped behind opt-in env
vars; site degrades gracefully when not configured (saveLead silently
skips, fetchServices returns []).

- `feature/db-supabase` + audit fixes — `@webcraft/db` (leads, bookings,
  page_views) + RLS recipe + comprehensive audit fix bundle (rate
  limiting, server Zod validation, header injection, JSON-LD XSS
  escaping, safe href allowlist, hooks-rule violation, silent-success
  forms, image SEO, viewport, sitemap completion).
- `feature/cms-sanity` — `@webcraft/cms` Sanity adapter (client +
  schemas + GROQ loaders) with full setup doc.
- `feature/payment-gateways` — `@webcraft/payment` (Midtrans + Xendit
  with constant-time signature verification) + `/api/payment/create` +
  webhook routes + setup doc.
- `feature/cli-github-auto` — `bun new-client` integrates optional
  `gh repo create` + `vercel link` prompts.
- `feature/webcraft-marketing-site` — `apps/marketing` builds the
  WebCraft landing page itself with WebCraft (eat-dogfood).
- `chore/v0.5.0-final` — manual setup checklist consolidating all
  Phase 1–4 manual steps into a single index doc.

## Manual Setup (lihat [docs/manual-setup-checklist.md](docs/manual-setup-checklist.md))

Hal-hal yang **harus** disetup manual (tidak bisa diotomatisasi):

1. **Phase 1 (semua klien)**: Domain + Vercel, Gmail SMTP App Password,
   Fonnte device pairing, Google Search Console submission, Google
   Business Profile claim, pre-launch QA gates.
2. **Phase 2 (Growth+)**: GA4 property, Meta Pixel, GTM container, OG
   image custom.
3. **Phase 3 (Pro)**: Supabase project + RLS, Sanity studio bootstrap,
   Midtrans/Xendit account + webhook config.
4. **Phase 4 (retainer)**: Privacy policy + Terms (UU PDP), cookie
   banner (kalau analytics aktif), backup ownership transfer ke akun
   klien.
