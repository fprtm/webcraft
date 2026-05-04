# Changelog

All notable changes to this project will be documented in this file.

The format is based on [Keep a Changelog](https://keepachangelog.com/en/1.1.0/) and this project adheres to [Semantic Versioning](https://semver.org/spec/v2.0.0.html).

## [0.4.0] — 2026-05-04

Phase 4 release. Closes out every actionable PRD item BAB 1–10 except the
explicitly Phase-5-deferred backend integrations (Sanity, Supabase,
Payment).

### Added

- **Motion applied to blocks** (`@webcraft/blocks`)
  - Primitives wired into Hero (centered, split-with-cta), Features
    (cards-elevated), Stats (counter-row, with new `<CountUp>` for the
    number animation), and Testimonials (cards-grid).
  - New `<StaggerItem>` wrapper for orchestrated children reveal.
- **`@webcraft/i18n`** package — `id`/`en` default dictionaries (~30
  shared UI keys: nav, cta, form, status), `t()` lookup with fallback
  chain, `makeTranslator(locale)` curried helper, `localeFromConfig`
  normaliser. `SiteConfig.i18n` optional override field.
- **`@webcraft/seo/jsonld`** — JSX wrappers for every schema generator
  (`<LocalBusinessJsonLd>`, `<FaqPageJsonLd>`, `<BreadcrumbJsonLd>`,
  `<ServiceJsonLd>`, `<ProductJsonLd>`, `<ReviewJsonLd>`,
  `<EventJsonLd>`, `<ArticleJsonLd>`, `<PersonJsonLd>`).
- **`personSchema`** + `EducationalOccupationalCredential` for YMYL niches
  (medical, legal, finance) — drives E-E-A-T signals.
- **`@webcraft/integrations/analytics`** — `<PlausibleAnalytics>` and
  `<VercelAnalytics>` wired into template-base layout via conditional
  rendering.
- **`@webcraft/presets`** — `contentTemplates.faqPatterns` /
  `heroPatterns` / `trustPatterns` for all 4 presets.
- **Plop scaffold** — `bun gen:block`, `bun gen:page` generators with
  handlebars templates (`plop-templates/`).
- **`scripts/seed-content.ts`** — `bun seed-content [--preset <id>]
[--force]` generates starter `content/data/*.ts` per preset.
- **`scripts/deploy-client.ts`** — `bun deploy-client [--skip-build]`
  guided Vercel deploy with post-deploy checklist.
- **Image SEO** — `next.config.js` AVIF/WebP formats + tuned device sizes;
  optional `imageAlt`/`imageAlts`/`photoAlt` data fields with name-based
  fallback.
- **Heading hierarchy enforcement** — Vitest scans block sources to
  guarantee only hero blocks use `<h1>` and non-hero use only h2/h3.
- **Docs**: `google-business-profile-setup.md`, `premium-standards-guide.md`,
  `i18n-setup.md`.
- **Examples**: `apps/template-base/content/examples/fashion-product-showcase.config.ts`
  — second client config showing full brand override (palette, fonts,
  radius, schema).

### Changed

- `map/index.tsx` — replaced `<h4>` with `<p>` for "Jam Operasional"
  label (caught by new heading hierarchy test).
- `IntegrationsConfig` — added optional `plausibleDomain` and
  `vercelAnalytics` fields.
- `apps/template-base/app/layout.tsx` — wires Plausible + Vercel analytics
  conditionally.

## [0.3.0] — 2026-05-04

Phase 3 release. Completes the industry-specific block grid, upgrades all forms
to React Hook Form + Zod, ships Framer Motion animation primitives, enables
`exactOptionalPropertyTypes`, wires Vitest, and delivers the full business
documentation suite.

### Added

- `@webcraft/blocks`
  - **Industry blocks**: Course Curriculum (×2 — modules-list,
    accordion-with-outcomes), Treatment List (×2 — cards-with-duration,
    list-with-price), Quote Builder (×2 — form-step, instant-estimate).
  - **Motion primitives** (`@webcraft/blocks/motion`): `FadeIn`, `SlideIn`,
    `StaggerContainer`, `ScaleOnHover` — all respect `useReducedMotion`.
  - **React Hook Form + Zod** form validation on `ContactForm`,
    `BookingCalendarForm`, `BookingInlineForm`, and `QuoteBuilderFormStep`.
  - **Vitest** test suite (`vitest.config.ts` + `src/__tests__/`): format
    utilities + course curriculum data shape tests (6 tests, 2 files).
- `@webcraft/types`
  - `CourseCurriculumVariant`, `TreatmentListVariant`, `QuoteBuilderVariant`
    union types + `BlockInstance` extended with 3 new industry blocks.
- `@webcraft/typescript-config`
  - `exactOptionalPropertyTypes: true` enabled; all 21 affected block files
    and `IntegrationsConfig` updated to comply.
- `docs/` (9 new files):
  - `onboarding-form-template.md`
  - `development-timeline-checklist.md`
  - `post-launch-care-schedule.md`
  - `pricing-packages.md`
  - `add-ons-list.md`
  - `retainer-tiers.md`
  - `sales-framing.md`
  - `phase-0-sales-playbook.md`
  - `phase-4-marketing-checklist.md`

### Changed

- `apps/template-base/app/layout.tsx`: analytics components
  (`GoogleAnalytics`, `GoogleTagManager`, `MetaPixel`) now rendered
  conditionally — fixes `exactOptionalPropertyTypes` violation and avoids
  mounting analytics components when IDs are undefined.
- `@webcraft/types` `IntegrationsConfig`: optional string props now typed as
  `string | undefined` to satisfy `exactOptionalPropertyTypes`.
- `packages/blocks/package.json`: added `test`/`test:watch` scripts.

### Dependencies

- `framer-motion` ^12 added to `@webcraft/blocks`
- `react-hook-form` ^7, `@hookform/resolvers` ^5, `zod` ^4 added to
  `@webcraft/blocks`
- `vitest`, `@vitejs/plugin-react`, `jsdom`, `@testing-library/react`,
  `@testing-library/jest-dom`, `@testing-library/user-event` added as
  devDependencies

## [0.2.0]

Phase 2 release. Completes the universal + industry block grid, ships the
remaining three industry presets, adds the recommended marketing pages to
the template, and closes out the SEO/AEO extras.

### Added

- `@webcraft/blocks`
  - **Universal**: Gallery (×3 — masonry, grid-uniform, lightbox-carousel),
    Stats (×2 — counter-row, bento-style), Team (×2 — grid-photos,
    list-detailed), Pricing (×2 — cards, table), Map (×2 — embed-google,
    embed-with-info), Logo Cloud (×2 — grid, marquee).
  - **Industry**: Booking (calendar-form / inline-form), Before-After
    (slider with pointer-driven divider / side-by-side), Menu (category-tabs
    / list-grouped), Listing (grid-with-filter / map-with-list).
  - All variants registered in the block registry with `DEFAULT_VARIANTS`
    and exposed via subpath exports.
- `@webcraft/presets`: `product-showcase`, `booking-first`, `catalog-heavy`
  added; `getPreset()` now resolves all four PRD archetypes.
- `@webcraft/seo`: `eventSchema()` for wedding/course/workshop pages;
  `buildRobots()` now explicitly allows GPTBot, ClaudeBot, PerplexityBot,
  and Google-Extended.
- `apps/template-base`: `/tentang`, `/layanan`, `/layanan/[slug]`,
  `/galeri`, `/faq`, `/kontak` pages plus an edge-runtime `/api/og/[slug]`
  generator that renders brand-coloured social cards.
- `scripts/lighthouse-check.ts` (`bun run lighthouse-check`): enforces the
  PRD BAB 8 Core Web Vitals gates against any URL.

### Changed

- Block registry no longer requires apps to import individual block
  components; all variants are resolvable through `RenderBlocks`.

## [0.1.0] — 2024-12

First public alpha. The boilerplate now ships an end-to-end Local Service site config rendered through a config-driven block registry.

### Added

- **Monorepo foundation** — Bun 1.3 workspaces + Turborepo 2.9 + Next.js 16 + React 19 + TypeScript 5.9 + Tailwind v4.
- **`@webcraft/types`** — `SiteConfig`, `BlockInstance` discriminated union (18 block names), `IndustryPreset`, schema/business types, and content shapes (`Service`, `Product`, `Testimonial`, `Faq`, `OperationalHours`).
- **`@webcraft/tailwind-config`** — CSS-first design tokens (oklch + `@theme`), preset, base, with `@source` scanning of workspace UI/blocks.
- **`@webcraft/ui`** — shadcn-style primitives: Button, Card, Input, Dialog, Accordion (+ `cn()`).
- **`@webcraft/seo`** — `buildMetadata`, sitemap/robots/llms.txt builders, JSON-LD schema generators (LocalBusiness, FAQ, Service, Product, Breadcrumb, Review).
- **`@webcraft/integrations`** — free-tier defaults: `buildWaLink` / `fonnteSend` (WhatsApp), `createGmailTransport` / `sendLeadEmail` (Nodemailer + Gmail SMTP), `<GoogleAnalytics>` / `<GoogleTagManager>` / `<MetaPixel>`.
- **`@webcraft/blocks`** — universal blocks: Hero ×4, Features ×3, Catalog ×3, CTA ×4 (incl. floating WA), Footer ×2, Contact ×3, FAQ accordion, Testimonials ×3, plus a `RenderBlocks` registry consuming `BlockInstance[]` + `dataMap`.
- **`@webcraft/presets`** — `IndustryPresetConfig` interface and the first preset (`local-service`) defining default homepage block sequence, schema type, and recommended integrations.
- **`apps/template-base`** — config-driven home page rendered through the registry, `/sitemap.xml`, `/robots.txt`, `/llms.txt`, and `POST /api/contact` (Gmail + Fonnte). LocalBusiness + FAQPage JSON-LD embedded by default.
- **`scripts/new-client.ts`** — `bun new-client` interactive scaffolder targeting < 5 minute onboarding (PRD BAB 4.4).
- **PRD checklist** — `PRD.md` tracks shipped vs pending features with file links.

### Notes

- Industry presets `product-showcase`, `booking-first`, `catalog-heavy` are stubbed in the type system but not yet implemented.
- Industry-specific blocks (Booking, Before-After, Menu, Listing, Course, Treatment, Quote Builder), Gallery, Stats, Team, Pricing, Map, Logo Cloud variants are pending Phase 2.
- Marketing sub-pages (`/tentang`, `/layanan`, `/produk`, `/galeri`, `/blog`, `/faq`, `/kontak`) and the Booking / OG Image API routes are pending.
