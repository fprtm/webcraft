# Supabase Setup (Manual)

Supabase = backend gratis untuk persistensi leads, bookings, dan analytics.
**Opsional** — site tetap berfungsi tanpa Supabase (form hanya kirim email + WA).
Aktifkan jika klien butuh dashboard/CRM untuk leads.

---

## 1. Buat Project Supabase

1. Buka [supabase.com](https://supabase.com) → Sign up dengan akun GitHub klien
2. Klik "New Project":
   - **Name**: `<nama-klien>-prod`
   - **Region**: Singapore (sa-east-1) — closest ke Indonesia
   - **Database Password**: generate strong, simpan di password manager
3. Tunggu ~2 menit sampai project provisioned

---

## 2. Buat Tables (Copy-paste SQL)

Buka **SQL Editor** di Supabase dashboard, jalankan berikut:

```sql
-- ─── leads (contact form, quote builder, newsletter) ────────────────────
create table public.leads (
  id uuid primary key default gen_random_uuid(),
  created_at timestamptz not null default now(),
  source text not null check (source in ('contact', 'booking', 'quote', 'newsletter')),
  name text not null,
  email text,
  phone text,
  message text,
  meta jsonb,
  utm_source text,
  utm_medium text,
  utm_campaign text,
  status text default 'new' check (status in ('new', 'contacted', 'qualified', 'won', 'lost')),
  notes text
);

create index leads_created_at_idx on public.leads (created_at desc);
create index leads_status_idx on public.leads (status);

-- ─── bookings (booking widget) ──────────────────────────────────────────
create table public.bookings (
  id uuid primary key default gen_random_uuid(),
  created_at timestamptz not null default now(),
  service_id text not null,
  service_name text,
  scheduled_at timestamptz not null,
  customer_name text not null,
  customer_phone text not null,
  customer_email text,
  notes text,
  status text default 'pending' check (status in ('pending', 'confirmed', 'completed', 'cancelled'))
);

create index bookings_scheduled_at_idx on public.bookings (scheduled_at);
create index bookings_status_idx on public.bookings (status);

-- ─── page_views (optional server-side analytics) ────────────────────────
create table public.page_views (
  id uuid primary key default gen_random_uuid(),
  created_at timestamptz not null default now(),
  path text not null,
  referrer text,
  user_agent text,
  country text
);

create index page_views_created_at_idx on public.page_views (created_at desc);
create index page_views_path_idx on public.page_views (path);
```

---

## 3. Konfigurasi Row Level Security (RLS)

**WAJIB.** Tanpa RLS, data leads bisa dibaca siapa saja yang tahu URL Supabase.

```sql
-- Enable RLS on all tables
alter table public.leads enable row level security;
alter table public.bookings enable row level security;
alter table public.page_views enable row level security;

-- Service role (server-side only) bypasses RLS automatically.
-- We don't need any policies for client access — all writes go through
-- the API routes which use the service role key.
```

> **Penting:** Service role key punya full access. JANGAN expose ke client
> bundle. Pakai `SUPABASE_SERVICE_ROLE_KEY` (server-only env var, bukan
> `NEXT_PUBLIC_*`).

---

## 4. Set Environment Variables

Di Vercel Dashboard → Project → Settings → Environment Variables:

```bash
SUPABASE_URL=https://<project-ref>.supabase.co
SUPABASE_SERVICE_ROLE_KEY=<service-role-key>  # dari Settings → API
```

Atau lokal di `.env.local`:

```bash
SUPABASE_URL=https://<project-ref>.supabase.co
SUPABASE_SERVICE_ROLE_KEY=<service-role-key>
```

> **JANGAN** commit `.env.local`. Sudah di `.gitignore` by default.

Sekali env var di-set, API routes (`/api/contact`, `/api/booking`) otomatis
mulai persist data ke Supabase. Kalau env var tidak ada, route tetap jalan
(email + WA tetap dikirim) — `saveLead/saveBooking` return `ok:false` silently.

---

## 5. Verifikasi

```bash
# Local — kirim test contact form
curl -X POST http://localhost:3000/api/contact \
  -H "Content-Type: application/json" \
  -d '{"name":"Test","email":"test@example.com","message":"Hello world testing 12345"}'

# Cek di Supabase Dashboard → Table Editor → leads
# Harus muncul row baru
```

---

## 6. Rate Limiter Persistent (opsional, traffic tinggi)

Default rate limiter in-memory di `apps/template-base/lib/rate-limit.ts`
hilang state setiap deploy. Untuk traffic >1k/hari, pakai Supabase RPC:

```sql
create table public.rate_limit_buckets (
  key text primary key,
  count int not null default 0,
  reset_at timestamptz not null
);

create or replace function public.rate_limit_check(
  p_key text,
  p_max int,
  p_window_ms int
) returns boolean
language plpgsql
security definer
as $$
declare
  v_now timestamptz := now();
  v_bucket public.rate_limit_buckets%rowtype;
begin
  select * into v_bucket from public.rate_limit_buckets where key = p_key;

  if not found or v_bucket.reset_at < v_now then
    insert into public.rate_limit_buckets (key, count, reset_at)
    values (p_key, 1, v_now + (p_window_ms || ' milliseconds')::interval)
    on conflict (key) do update set count = 1, reset_at = excluded.reset_at;
    return true;
  end if;

  if v_bucket.count >= p_max then
    return false;
  end if;

  update public.rate_limit_buckets
  set count = count + 1
  where key = p_key;
  return true;
end;
$$;
```

Lalu replace import `rateLimit` di route dengan call ke `client.rpc('rate_limit_check', ...)`.

---

## 7. Dashboard untuk Klien (opsional)

Untuk klien yang mau lihat leads sendiri tanpa Supabase login:

- **Quick win**: pakai Supabase's built-in Table Editor (pakai akun klien sebagai member project)
- **Custom**: build halaman `/admin/leads` di Next.js dengan auth via Supabase Auth (lebih kompleks, biasanya nilai lebih dari Rp 2jt add-on)

Lihat `docs/add-ons-list.md` untuk pricing dashboard custom.

---

## 8. Backup & Retention

Supabase free tier:

- Daily backup 7 hari ke belakang (otomatis)
- Bandwidth: 5GB/bulan (cukup untuk ribuan leads + page views)
- Storage: 500MB DB

Untuk klien besar (>10k leads/bulan), upgrade ke Pro $25/bulan:

- 30 hari backup retention
- 250GB bandwidth
- 8GB DB
- Point-in-time recovery

---

## 9. GDPR / UU PDP Considerations

Indonesia UU PDP 2022 berlaku untuk data pelanggan. Pastikan:

- [ ] Privacy policy di footer mention Supabase sebagai data processor
- [ ] Klien bisa request data deletion (manual via Supabase dashboard)
- [ ] Retention policy jelas (default WebCraft: leads disimpan selama klien aktif berlangganan retainer)
- [ ] Tidak simpan data sensitif (KTP, kredit card, riwayat medis lengkap) — gunakan tools terpisah untuk itu

---

## 10. Troubleshooting

**Leads tidak masuk ke Supabase tapi email + WA terkirim:**

- Cek server logs: `[contact] supabase save failed`
- Verifikasi `SUPABASE_URL` dan `SUPABASE_SERVICE_ROLE_KEY` benar
- Cek RLS sudah enabled (table baru by default RLS off, query gagal kalau policy missing — tapi service role bypasses RLS, jadi seharusnya tetap jalan)

**Error "permission denied for table leads":**

- Pastikan pakai service role key (anon key tidak bisa write tanpa policy)

**Slow query saat traffic naik:**

- Cek index sudah dibuat (lihat SQL di §2)
- Aktifkan Supabase Pooling mode "Transaction" untuk serverless functions
