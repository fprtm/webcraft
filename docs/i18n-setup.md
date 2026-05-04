# i18n Setup (id / en)

Optional bilingual support untuk klien yang memang punya audience internasional (resort di Bali, atelier ekspor, klinik untuk expat).

> Sebagian besar UMKM tidak butuh i18n. Skip kecuali klien spesifik ekspor / English-speaking audience.

---

## 1. Aktifkan Feature Flag

Di `site.config.ts`:

```typescript
features: {
  // ...
  multiLanguage: true,
},
i18n: {
  defaultLocale: 'id',
  locales: ['id', 'en'],
  overrides: {
    id: {
      'cta.bookNow': 'Reservasi Sekarang', // override "Booking Sekarang" default
    },
    en: {
      'cta.bookNow': 'Reserve Now',
    },
  },
},
```

---

## 2. Pakai `t()` Helper di Block Components

Untuk halaman atau blok kustom yang perlu translasi:

```tsx
import { makeTranslator, localeFromConfig } from '@webcraft/i18n';
import { site } from '../content/site.config';

export default function Page() {
  const locale = localeFromConfig(site.locale);
  const tr = makeTranslator(locale, site.i18n?.overrides);

  return (
    <button>{tr('cta.bookNow')}</button>
    // → "Booking Sekarang" (id default) atau "Book Now" (en)
  );
}
```

---

## 3. Dictionary Keys yang Tersedia

Lihat `packages/i18n/src/dictionaries.ts` untuk daftar lengkap. Kategori:

- `nav.*` — menu navigasi (home, about, services, products, gallery, blog, faq, contact)
- `cta.*` — call-to-action labels (bookNow, consultFree, contactWa, learnMore, viewAll, send, submit)
- `form.*` — form labels (name, email, phone, message, date, time, optional, required, sending, success, error)
- `status.*` — UI states (loading, empty, error)

---

## 4. Tambah Key Custom

Untuk niche-specific copy:

```typescript
// site.config.ts
i18n: {
  defaultLocale: 'id',
  locales: ['id', 'en'],
  overrides: {
    id: {
      'klinik.treatmentName': 'Treatment Andalan',
      'klinik.warning': 'Konsultasi dengan dokter sebelum treatment',
    },
    en: {
      'klinik.treatmentName': 'Signature Treatment',
      'klinik.warning': 'Consult with a doctor before treatment',
    },
  },
},
```

Pakai di halaman: `tr('klinik.treatmentName')`.

---

## 5. Route Localization (Advanced)

Untuk URL terpisah (`/en/about`, `/about`), restructure ke `app/[locale]/`:

```
app/
  [locale]/
    layout.tsx     ← read params.locale, pass to provider
    page.tsx
    tentang/
    about/         ← duplicate untuk English
    ...
```

Lalu di middleware redirect berdasarkan `Accept-Language` header.

> Implementasi penuh route localization belum di-include sebagai default karena 95% klien hanya butuh single-language. Boilerplate ini menyediakan dictionary helper, sisanya per-klien.

---

## 6. SEO Considerations

Saat aktifkan i18n:

- [ ] Set `<html lang>` sesuai locale aktif (`site.locale` atau dari URL params)
- [ ] Tambah `<link rel="alternate" hreflang="en" href="/en">` di `<head>`
- [ ] `metadataBase.alternates.languages` di `buildMetadata` config
- [ ] Sitemap include semua locale variant
- [ ] JSON-LD `inLanguage` field per halaman

Reference: [Google's hreflang guide](https://developers.google.com/search/docs/specialty/international/localized-versions)

---

## 7. When NOT to Use

Skip i18n jika:

- Audience 100% Indonesian-speaking
- Klien tidak punya bandwidth maintain konten 2 bahasa (translasi kosong = bad UX)
- Budget waktu development pas-pasan — fokus dulu di konten ID berkualitas

UMKM Indonesia rata-rata lebih di-cari Google secara organik dengan kata kunci Indonesian. English version sering jadi maintenance liability tanpa traffic value.
