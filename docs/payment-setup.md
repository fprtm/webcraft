# Payment Gateway Setup (Manual)

WebCraft ships dua adapter pembayaran: **Midtrans** dan **Xendit**. Keduanya
hosted-checkout (klien diarahkan ke halaman gateway, bukan input kartu di
website kita) — paling sederhana untuk compliance dan keamanan.

> **Opsional.** Kalau klien hanya jual jasa konsultasi atau treatment (bukan
> e-commerce / booking berbayar), skip payment. Mereka bisa terima manual
> transfer bank dan konfirmasi via WhatsApp.

---

## Midtrans atau Xendit?

| Faktor                   | Midtrans                     | Xendit                          |
| ------------------------ | ---------------------------- | ------------------------------- |
| Penetration di Indonesia | Sangat tinggi (Gojek group)  | Tinggi (B2B-friendly)           |
| Setup simplicity         | Snap UI plug-and-play        | Invoice link, lebih fleksibel   |
| Fee per transaksi        | ~2.9% credit card, 0.7% QRIS | Mirip, sedikit lebih murah QRIS |
| Settlement               | T+1 hari kerja               | T+1 hari kerja                  |
| Free / sandbox           | Ya, full                     | Ya, full                        |

**Default rekomendasi: Midtrans** untuk klien retail/F&B/klinik.
Pakai Xendit untuk B2B atau marketplace yang butuh API yang lebih raw.

---

## A. Midtrans Setup

### A.1. Buat Akun

1. Daftar di [midtrans.com](https://midtrans.com) (sandbox dulu)
2. Lengkapi data perusahaan (NPWP, akta, KTP direktur) untuk production
3. Tunggu approval ~3-5 hari kerja

### A.2. Ambil Credentials

1. Login → Settings → Access Keys
2. Copy **Server Key** dan **Client Key**
3. Sandbox: Settings → Sandbox Mode → Server Key

### A.3. Set Environment Variables (Vercel)

```bash
MIDTRANS_SERVER_KEY=SB-Mid-server-xxxxx       # sandbox
MIDTRANS_IS_PRODUCTION=false                  # set true saat go-live
```

### A.4. Configure Notification URL

Dashboard → Settings → Configuration:

```
Payment Notification URL: https://<domain>/api/payment/midtrans-webhook
Finish Redirect URL:      https://<domain>/terima-kasih?type=payment
```

### A.5. Test Sandbox

```bash
curl -X POST https://<domain>/api/payment/create \
  -H "Content-Type: application/json" \
  -d '{
    "provider": "midtrans",
    "orderId": "ord_test_001",
    "amount": 100000,
    "items": [{ "id": "svc1", "name": "Konsultasi", "price": 100000 }],
    "customer": { "firstName": "Test", "email": "test@example.com", "phone": "081234567890" }
  }'
```

Response: `{ ok: true, paymentUrl: "https://app.sandbox.midtrans.com/snap/v3/redirection/..." }`.
Buka `paymentUrl` → pilih payment method → gunakan kartu test:

- Card: `4811 1111 1111 1114`
- CVV: `123`, Exp: `01/25`
- OTP: `112233`

Verifikasi webhook masuk: cek server log `[payment:midtrans] ord_test_001 → paid`.

### A.6. Go Production

1. Aktifkan production mode di Midtrans dashboard
2. Update env: `MIDTRANS_SERVER_KEY=Mid-server-xxxxx` (no SB- prefix), `MIDTRANS_IS_PRODUCTION=true`
3. Re-deploy Vercel
4. Test dengan kartu real (refundable transaction Rp 1.000)

---

## B. Xendit Setup

### B.1. Buat Akun

1. Daftar di [xendit.co](https://xendit.co)
2. Verifikasi email + dokumen perusahaan
3. Approval 1-3 hari kerja

### B.2. Ambil Credentials

1. Dashboard → Settings → Developers → API Keys
2. Copy **Secret Key** (private API key, mulai dengan `xnd_development_` atau `xnd_production_`)

### B.3. Set Environment Variables

```bash
XENDIT_SECRET_KEY=xnd_development_xxxxx
XENDIT_WEBHOOK_VERIFICATION_TOKEN=<from-webhook-settings>
```

### B.4. Configure Webhook

Dashboard → Settings → Webhooks → Invoices:

```
URL: https://<domain>/api/payment/xendit-webhook
Events: invoice.paid, invoice.expired
Verification Token: <generate, copy ke env XENDIT_WEBHOOK_VERIFICATION_TOKEN>
```

### B.5. Test Sandbox

Sama seperti Midtrans, panggil `/api/payment/create` dengan `"provider": "xendit"`.

---

## C. Common Patterns

### C.1. Booking + Payment Flow

Untuk klien yang booking + bayar di muka (kursus, paket wedding):

1. User isi BookingForm di `/booking`
2. Server-side: insert ke Supabase `bookings` (status: pending)
3. Server-side: panggil `/api/payment/create` dengan `metadata: { bookingId }`
4. Redirect user ke `paymentUrl`
5. Webhook diterima → update booking status: confirmed
6. User redirected ke `/terima-kasih?type=payment`

Contoh integrasi di booking handler:

```typescript
// apps/template-base/app/api/booking/route.ts (extend)
const bookingResult = await saveBooking({
  /* ... */
});
if (bookingResult.ok && bookingResult.id) {
  const payment = await fetch(`${origin}/api/payment/create`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({
      provider: 'midtrans',
      orderId: `bk_${bookingResult.id}`,
      amount: servicePrice,
      items: [{ id: serviceId, name: serviceName, price: servicePrice }],
      customer: { firstName: name, email, phone },
      metadata: { bookingId: bookingResult.id },
    }),
  });
  const { paymentUrl } = await payment.json();
  return Response.redirect(paymentUrl, 303);
}
```

### C.2. E-commerce Catalog Checkout

Pakai cart state di client (e.g. zustand), POST cart ke `/api/payment/create`,
dapatkan `paymentUrl`, redirect.

### C.3. Konfirmasi Pembayaran ke Klien

Webhook handler (`midtrans-webhook` / `xendit-webhook`) udah:

- Save lead ke Supabase
- Email notif ke pemilik (Gmail SMTP)
- WhatsApp notif ke pemilik (Fonnte)

Tinggal extend untuk update booking row → `confirmed`, kirim WA confirmation
ke customer (template booking confirmed), dll.

---

## D. Security Checklist

- [ ] Server keys NEVER exposed di client bundle (jangan prefix `NEXT_PUBLIC_`)
- [ ] Webhook signature/token verification di setiap callback (sudah by default)
- [ ] HTTPS only — webhook URL must be `https://`
- [ ] Idempotency: kalau webhook dipanggil 2x, jangan double-update database
      (tambahkan `unique constraint` di `transactions.transaction_id`)
- [ ] Amount validation: server compute `items.sum`, reject kalau klien kirim mismatch
      (sudah implemented di `/api/payment/create`)
- [ ] Rate limit endpoint create-payment (sudah, 20/min per IP)
- [ ] Log semua payment events ke Supabase untuk audit trail

---

## E. Troubleshooting

**Webhook tidak masuk di lokal dev:**

- Webhook butuh public URL, bukan `localhost:3000`
- Pakai `ngrok http 3000` lalu set webhook URL ke `https://<ngrok-url>.ngrok.io/api/payment/midtrans-webhook` di sandbox dashboard
- Setelah test, jangan lupa balik webhook URL ke production domain

**Signature mismatch (Midtrans):**

- Cek `MIDTRANS_SERVER_KEY` benar (sandbox vs production)
- Verifikasi `MIDTRANS_IS_PRODUCTION` flag konsisten dengan key yang dipakai

**Invoice expired tapi user sudah bayar:**

- Race condition — set `invoice_duration` minimal 24h
- Cek manual via dashboard, refund kalau perlu

**Settlement delay >2 hari:**

- Hubungi support gateway langsung; bukan masalah code

---

## F. Pricing Considerations untuk Klien

Tambahkan ke proposal:

> "Biaya gateway pembayaran ~2.9% per transaksi (kartu kredit) atau 0.7% (QRIS).
> Ini biaya gateway, bukan kami. Akan dipotong langsung oleh Midtrans/Xendit
> sebelum dana masuk ke rekening Anda."

Add-on integrasi payment biasanya Rp 1.5-3jt untuk setup awal (lihat
`docs/add-ons-list.md`).
