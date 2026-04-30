# Changelog

All notable changes to this project will be documented in this file.

The format is based on [Keep a Changelog](https://keepachangelog.com/en/1.1.0/) and this project adheres to [Semantic Versioning](https://semver.org/spec/v2.0.0.html).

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
