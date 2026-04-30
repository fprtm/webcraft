# WebCraft Boilerplate

> Industry-Agnostic Premium Website Boilerplate untuk UMKM Indonesia.
> Composable Blocks · Single Config · SEO + AEO by Default.

**Status:** v0.0.0 — under active development (Phase 1).
**Stack:** Next.js 15 · Turborepo · Tailwind v4 · Shadcn UI · Framer Motion · MDX
**Package manager:** Bun 1.3+
**Spec:** lihat [`webcraft-prd-v3.docx`](./webcraft-prd-v3.docx)

---

## Quick Start

```bash
bun install
bun run dev          # jalankan template-base di http://localhost:3000
bun run build        # build semua packages + apps
bun run typecheck    # TypeScript strict check
bun run lint         # ESLint check
```

## Bikin Klien Baru

```bash
bun run new-client
# interactive prompt: nama, niche, domain, brand color, WA
```

Output: folder klien baru (fork template-base) dengan `site.config.ts` pre-filled.

## Struktur Repo

```
webcraft/
├── apps/
│   └── template-base/       # Base Next.js app (config-driven)
├── packages/
│   ├── blocks/              # Block library (Hero, Features, Catalog, ...)
│   ├── ui/                  # Shadcn primitives
│   ├── types/               # SiteConfig, BlockProps, presets
│   ├── seo/                 # Metadata, JSON-LD, sitemap, llms.txt
│   ├── integrations/        # WhatsApp (Fonnte), Email (Nodemailer), Analytics
│   ├── presets/             # Industry presets (4 awal)
│   └── config/              # Shared Tailwind, TS, ESLint
└── scripts/                 # CLI tools (new-client, lighthouse-check)
```

## Free Integrations (default)

| Channel | Tool | Free Tier |
|---|---|---|
| Email transaksional | Nodemailer + Gmail SMTP (App Password) | 500/hari |
| WhatsApp notif (server → admin) | Fonnte | Free tier dengan device pairing |
| WhatsApp click-to-chat | `wa.me` link | Unlimited |
| Analytics | Google Analytics 4 | Free |

Konfigurasi di `.env.local` (lihat `.env.example` per app).

## Git Flow

- `main` — production-ready, tagged per milestone (`v0.1.0`, `v0.2.0`, `v0.3.0`)
- `develop` — integration branch
- `feature/<scope>` — per logical unit, off `develop`
- `release/v0.x.0` — prep release dari `develop` → `main`

Conventional Commits wajib: `feat(blocks): add hero centered variant`.

## License

MIT — lihat [LICENSE](./LICENSE).
