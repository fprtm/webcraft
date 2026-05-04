# Contributing to WebCraft

Panduan untuk developer yang berkontribusi ke boilerplate (bukan klien akhir).
Klien akhir cukup baca [`README.md`](./README.md) + [`docs/manual-setup-checklist.md`](./docs/manual-setup-checklist.md).

---

## Prasyarat

- **Bun 1.3+** — `curl -fsSL https://bun.sh/install | bash`
- **Node 20+** (untuk fallback) — bun handles bin scripts via Node when needed
- **Git 2.30+**
- **VS Code** (recommended) dengan ESLint + Tailwind CSS IntelliSense extensions

Optional CLIs untuk full workflow:

- **`gh`** ([cli.github.com](https://cli.github.com/)) — `bun new-client` integrates GitHub repo creation
- **`vercel`** (`bun add -g vercel`) — `bun deploy-client` runs `vercel --prod`

---

## Setup Local

```bash
git clone <repo-url>
cd webcraft
bun install        # ~90s on first run, fast cached after
bun run check-types  # verify everything compiles cleanly
bun run test         # 9 vitest tests should pass
bun run dev          # template-base on :3000
```

---

## Repo Structure (Workspaces)

```
webcraft/
├── apps/
│   ├── template-base/     # client-facing template (port 3000)
│   └── marketing/         # WebCraft's own site (port 3001)
└── packages/
    ├── blocks/            # block library + registry + motion + Vitest tests
    ├── ui/                # Shadcn primitives
    ├── types/             # SiteConfig, BlockInstance, data shapes
    ├── seo/               # metadata, JSON-LD, sitemap, robots, llms
    ├── integrations/      # whatsapp, email, analytics
    ├── presets/           # 4 industry presets + contentTemplates
    ├── i18n/              # id/en dictionaries
    ├── db/                # Supabase adapter (optional)
    ├── cms/               # Sanity adapter (optional)
    ├── payment/           # Midtrans + Xendit adapters (optional)
    ├── tailwind-config/   # Tailwind v4 @theme tokens
    ├── eslint-config/     # flat ESLint
    └── typescript-config/ # base / nextjs / react-library
```

Bun workspaces resolve `@webcraft/*` to local paths, no publish needed.

---

## Scripts (Root)

| Command                              | What it does                                  |
| ------------------------------------ | --------------------------------------------- |
| `bun run dev`                        | turbo run dev — all apps in parallel          |
| `bun run dev --filter=template-base` | only template-base                            |
| `bun run dev --filter=marketing`     | only marketing site                           |
| `bun run build`                      | turbo run build — full monorepo build         |
| `bun run check-types`                | turbo run check-types — TS strict per package |
| `bun run lint`                       | turbo run lint — ESLint flat per package      |
| `bun run test`                       | (in `packages/blocks/`) — vitest run          |
| `bun run format`                     | prettier write all `*.{ts,tsx,md,json}`       |
| `bun new-client`                     | interactive scaffold for new client config    |
| `bun seed-content --preset <id>`     | seed `content/data/*.ts` from preset          |
| `bun deploy-client`                  | guided Vercel deploy                          |
| `bun lighthouse-check <url>`         | Core Web Vitals gate check                    |
| `bun gen:block`                      | scaffold new block via Plop                   |
| `bun gen:page`                       | scaffold new page route via Plop              |

---

## Git Workflow

```
main         (tagged: v0.1.0, v0.2.0, v0.5.0)
  ↑
  └── develop  (integration; 1:1 with main post-release)
        ↑
        ├── feature/<scope>     (per-feature branches)
        └── chore/<scope>       (refactor / cleanup)
```

### Adding a feature

```bash
git checkout develop
git pull
git checkout -b feature/my-new-block

# ... make changes ...
bun run check-types   # must pass
bun run lint          # must pass
bun run test          # must pass

git add <files>
git commit -m "feat(blocks): add new feature"
# Conventional Commits required:
#   feat(<scope>): <subject>
#   fix(<scope>): <subject>
#   chore(<scope>): <subject>
#   docs(<scope>): <subject>
#   refactor(<scope>): <subject>

# Open PR to develop (NOT main)
```

### Releasing a version

```bash
# After all features for the version are merged into develop:
git checkout main
git merge --no-ff develop -m "Release vX.Y.0"
git tag -a vX.Y.0 -m "vX.Y.0 release notes"

# Sync develop back to main:
git checkout develop
git merge --ff-only main
```

---

## Adding a New Block

```bash
bun gen:block
# prompts: name (kebab-case), variant
# generates: packages/blocks/src/<name>/{types.ts, <variant>.tsx, index.ts}
# auto-appends to packages/blocks/src/index.ts
```

Then **manually**:

1. Add variant union to [`packages/types/src/blocks.ts`](./packages/types/src/blocks.ts):
   ```typescript
   export type MyNewBlockVariant = 'default' | 'fancy';
   ```
2. Add to `BlockInstance` discriminated union in same file
3. Register in [`packages/blocks/src/registry.tsx`](./packages/blocks/src/registry.tsx):
   ```typescript
   'my-new-block:default': MyNewBlockDefault,
   ```
4. Add subpath export to [`packages/blocks/package.json`](./packages/blocks/package.json):
   ```json
   "./my-new-block": "./src/my-new-block/index.ts"
   ```
5. (Optional) Add Vitest test in `packages/blocks/src/__tests__/`

Block conventions:

- Server component by default; mark `'use client'` only when interactive
- Use `safeHref()` from `../shared` for any user-supplied href
- Section padding: `py-20` (default), `py-24` (large)
- Background rhythm: alternate `bg-background` / `bg-muted/30` between blocks
- Use motion primitives from `@webcraft/blocks/motion` (FadeIn, SlideIn, Stagger…)
- Heading hierarchy: only hero blocks use `<h1>`; others use `<h2>` / `<h3>` (Vitest enforces this — see [`packages/blocks/src/__tests__/heading-hierarchy.test.ts`](./packages/blocks/src/__tests__/heading-hierarchy.test.ts))

---

## Adding a New Page Route

```bash
bun gen:page
# prompts: slug (kebab-case), title, description
# generates: apps/template-base/app/<slug>/page.tsx wired to RenderBlocks
```

Then manually:

1. Define data in `apps/template-base/content/data/<slug>.ts`
2. Add page sequence to `site.config.ts → pages.<slug>`
3. Add to [`apps/template-base/app/sitemap.ts`](./apps/template-base/app/sitemap.ts) entries

---

## Code Style

- **Formatter:** Prettier (auto via lint-staged on commit). Tailwind class sorting via `prettier-plugin-tailwindcss`.
- **Linter:** ESLint flat config (`@webcraft/eslint-config`).
- **TypeScript:** `strict: true`, `noUncheckedIndexedAccess: true`, `exactOptionalPropertyTypes: true`. Optional props use `prop?: T | undefined` to satisfy the strict flag.
- **Comments:** default no comments. Add only when _why_ is non-obvious. Never comment _what_ (good naming covers it).
- **No defensive code** for impossible conditions — trust framework guarantees, validate only at system boundaries.

---

## Testing

```bash
cd packages/blocks
bun run test        # one-shot run
bun run test:watch  # watch mode
```

Add tests in `packages/blocks/src/__tests__/`:

- Pure utility tests (e.g. `format.test.ts`) — fast, run on every save
- Data shape tests (compile-time enforcement via `as const`)
- Heading hierarchy enforcement (scans block source files)

Don't test framework code (router, ORM, etc.). Test your logic.

---

## Security Discipline

Every commit must respect:

1. **No secrets in code.** Server keys never have `NEXT_PUBLIC_` prefix.
2. **Input validation at boundaries.** Use Zod on every API route, both client AND server side.
3. **Rate limit + honeypot** on every public-facing form/API.
4. **Sanitise free-text** before passing to email subjects, WA messages, log lines.
5. **Safe href** (`safeHref()` from `../shared`) for any href derived from user data.
6. **Escape JSON-LD** payloads via `escapeJsonLd` (already done in `<*JsonLd>` wrappers).
7. **Constant-time comparison** for any signature/token verify (use `Buffer.compare`, not `===`).

The full audit findings + fixes are documented in [`CHANGELOG.md`](./CHANGELOG.md) v0.5.0 entry.

---

## Pre-Commit Hook

Husky + lint-staged auto-runs `prettier --write` on staged `.ts/.tsx/.md/.json/.css` files. ESLint runs at CI time (workspace-level) — not pre-commit because individual packages have their own ESLint contexts.

If you ever need to bypass (rare): `git commit --no-verify`. **Don't.**

---

## Common Tasks

### Update a dependency

```bash
cd packages/<name>
bun add <pkg>@latest        # for prod dep
bun add -D <pkg>@latest     # for devDep
cd ../..
bun install                 # sync workspace
bun run check-types         # verify nothing broke
```

### Run only one app's dev server

```bash
bun run dev --filter=template-base
# or
cd apps/template-base && bun run dev
```

### Force re-install (lockfile issues)

```bash
rm -rf node_modules apps/*/node_modules packages/*/node_modules
bun install
```

### Bump version

Edit root `package.json` `version` field. Don't bump per-package versions individually — monorepo uses single root version.

---

## Troubleshooting

**`bun run check-types` fails on freshly-cloned repo:**

- First run `bun install` — Bun workspaces resolve `@webcraft/*` packages on install.

**Tailwind classes not applying in a new block:**

- Verify the block file path is in the `@source` directive in [`apps/template-base/app/globals.css`](./apps/template-base/app/globals.css).

**ESLint "command not found" on commit:**

- ESLint isn't installed at root — only at per-package level. Pre-commit hook only runs prettier. Run `bun run lint` manually before pushing.

**TypeScript errors after editing types:**

- Run `bun run check-types` to see Turbo-cached errors. Bun workspace types refresh automatically.

---

## Releasing

Lihat **[Git Workflow › Releasing a version](#git-workflow)** di atas. Ringkasnya:

1. All features merged ke `develop`, `bun run check-types` + `bun run test` hijau
2. Update `CHANGELOG.md` dengan entry version baru
3. Bump version di root `package.json`
4. Commit `chore(release): vX.Y.0`
5. `git checkout main && git merge --no-ff develop`
6. `git tag -a vX.Y.0 -m "..."`
7. `git checkout develop && git merge --ff-only main` (1:1)
8. Push: `git push origin main develop --tags`

---

## Questions

- Slack / WhatsApp internal team
- Open issue di GitHub (kalau repo ada di GitHub)
- Email founder/maintainer
