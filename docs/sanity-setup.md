# Sanity CMS Setup (Manual)

Sanity = headless CMS gratis untuk klien yang mau update konten sendiri tanpa
deploy ulang. **Opsional** — site default pakai `content/data/*.ts` yang
dikomit di repo. Aktifkan Sanity hanya kalau klien butuh self-service update.

> Rekomendasi: skip Sanity untuk klien <Rp 10jt project. Update konten via
> retainer (1× per bulan) lebih murah daripada training klien pakai CMS.

---

## 1. Buat Project Sanity

1. Buka [sanity.io](https://www.sanity.io) → Sign up dengan akun klien
2. Buat project baru:
   - **Project name**: nama bisnis klien
   - **Dataset**: `production` (default)
   - **Project template**: "Clean project with no predefined schemas"
3. Catat **Project ID** dan **Dataset name** dari dashboard

---

## 2. Setup Sanity Studio (Local)

Studio adalah app terpisah yang dipakai klien untuk edit konten. Bisa
di-host di `studio.<domain>` atau di-bundle ke `apps/studio/` dalam monorepo.

```bash
# Di root monorepo
mkdir apps/studio && cd apps/studio
bunx sanity@latest init
# Pilih: Use existing project → pilih project yang dibuat di step 1
# Pilih: production dataset
# Output dir: . (current)
# Project name: <nama-bisnis>-studio
```

Lalu copy schemas dari `@webcraft/cms`:

```bash
# apps/studio/sanity.config.ts
import { defineConfig } from 'sanity';
import { structureTool } from 'sanity/structure';
import { allSchemas } from '@webcraft/cms/schemas';

export default defineConfig({
  name: 'default',
  title: '<Nama Klien> Studio',
  projectId: process.env.SANITY_STUDIO_PROJECT_ID!,
  dataset: process.env.SANITY_STUDIO_DATASET ?? 'production',
  plugins: [structureTool()],
  schema: { types: allSchemas },
});
```

```bash
# apps/studio/.env
SANITY_STUDIO_PROJECT_ID=<projectId>
SANITY_STUDIO_DATASET=production
```

---

## 3. Set Environment Variables di Next.js App

Di Vercel Dashboard → Project (template-base) → Settings → Environment Variables:

```bash
NEXT_PUBLIC_SANITY_PROJECT_ID=<projectId>
NEXT_PUBLIC_SANITY_DATASET=production
# Opsional: untuk preview/draft access
SANITY_API_TOKEN=<read-token>
```

Generate read token di sanity.io/manage → API → Tokens → Add API token →
Permission: "Viewer" (read-only) → simpan.

---

## 4. Migrasi Konten dari `content/data/*.ts` ke Sanity

Klien mau pindah dari static config ke CMS? Pakai migrate script:

```bash
# Buat seed.ndjson dari data static existing
node -e "
const { services } = require('./apps/template-base/content/data/home.ts');
services.items.forEach(s => {
  console.log(JSON.stringify({
    _type: 'service',
    _id: 'service-' + s.slug,
    slug: { current: s.slug },
    name: s.name,
    description: s.description,
    price: s.price,
    category: s.category,
  }));
});
" > seed.ndjson

# Import ke Sanity
bunx sanity dataset import seed.ndjson production --project=<projectId>
```

---

## 5. Wire Up Page Loaders

Replace static imports di pages dengan adapter:

```typescript
// apps/template-base/app/page.tsx (BEFORE — static)
import { services } from '../content/data/home';

// AFTER — Sanity-backed
import { fetchServices } from '@webcraft/cms';

export default async function Home() {
  const services = { items: await fetchServices() };
  // ... rest of page
}
```

`fetchServices()` returns `[]` if Sanity isn't configured, so the page
gracefully degrades.

---

## 6. Image Handling

Sanity images need CDN URL transformation. Add to `next.config.js`:

```js
images: {
  remotePatterns: [
    {
      protocol: 'https',
      hostname: 'cdn.sanity.io',
      pathname: `/images/${process.env.NEXT_PUBLIC_SANITY_PROJECT_ID}/**`,
    },
  ],
}
```

For optimized variants, use `@sanity/image-url`:

```bash
bun add @sanity/image-url
```

```typescript
import imageUrlBuilder from '@sanity/image-url';
import { getSanityClient } from '@webcraft/cms';

const builder = imageUrlBuilder(getSanityClient()!);
const optimized = builder.image(rawSanityImage).width(1200).format('webp').url();
```

---

## 7. Preview Mode (Draft Content)

Untuk preview draft sebelum publish:

```typescript
// apps/template-base/app/api/preview/route.ts
import { draftMode } from 'next/headers';

export async function GET(req: Request) {
  const url = new URL(req.url);
  const secret = url.searchParams.get('secret');
  if (secret !== process.env.SANITY_PREVIEW_SECRET) {
    return new Response('Unauthorized', { status: 401 });
  }
  (await draftMode()).enable();
  return Response.redirect(new URL(url.searchParams.get('redirect') ?? '/', req.url));
}
```

Lalu di sanity.config.ts tambahkan preview link:

```typescript
import { presentationTool } from 'sanity/presentation';

plugins: [
  structureTool(),
  presentationTool({
    previewUrl: { previewMode: { enable: '/api/preview?secret=...' } },
  }),
],
```

---

## 8. Deploy Studio

Dua opsi:

### A. Sanity-hosted (gratis, fastest)

```bash
cd apps/studio
bunx sanity deploy
# Pilih hostname: <slug>.sanity.studio
```

### B. Self-host (kalau mau custom domain)

```bash
cd apps/studio
bunx sanity build
# Output di apps/studio/dist/
# Deploy dist/ folder ke Vercel/Netlify/server, point studio.<domain>.com
```

---

## 9. Pricing & Limits

Free tier (Plan: Free):

- 3 users
- 10K documents
- 5GB asset storage
- 100K API CDN requests/bulan
- 50K API requests/bulan (uncached)

Cocok untuk 95% UMKM. Upgrade ke Growth ($99/bulan) saat:

- > 3 user editors
- Banyak gambar/video besar
- Traffic >50k page views/bulan dengan Sanity content

---

## 10. Klien Onboarding

Setelah studio deploy, kirim ke klien:

1. Link studio (`<slug>.sanity.studio`)
2. Email klien yang sudah di-invite sebagai editor
3. Video walkthrough 3-5 menit (Loom): cara edit Service / Product / Blog
4. Best practice doc:
   - Image: max 2MB, prefer 1600px wide
   - Slug: jangan diubah setelah publish (broken redirects)
   - Date format: YYYY-MM-DD untuk blog post date

---

## 11. Troubleshooting

**Konten gak muncul di production:**

- Cek `useCdn: true` di Sanity client (default). CDN cache ~5 menit, data baru perlu wait.
- Buka Sanity studio → publish (bukan draft only)
- Verifikasi env var `NEXT_PUBLIC_SANITY_PROJECT_ID` di Vercel

**Image broken / 404:**

- Pastikan `next.config.js` punya `cdn.sanity.io` di `remotePatterns`
- Cek image sudah di-publish di studio (kadang assets pending upload)

**Preview tidak menampilkan draft:**

- Token harus punya permission "Editor" atau "Administrator" untuk drafts
- Check `perspective: 'previewDrafts'` di client config saat draft mode aktif
