# Google Business Profile (GBP) Setup

GBP adalah saluran SEO lokal terpenting untuk UMKM Indonesia. Lebih banyak klien datang dari "klinik dekat saya" + Google Maps daripada dari ranking organic biasa.

Lakukan ini segera setelah website live.

---

## 1. Klaim atau Buat Profil

1. Buka [google.com/business](https://google.com/business)
2. Login dengan akun Google klien (BUKAN akun developer Anda — pemilik bisnis harus jadi owner)
3. Cari nama bisnis di Google Maps:
   - **Sudah ada listing**: klik "Klaim bisnis ini" → verifikasi via SMS/postcard
   - **Belum ada**: klik "Tambah bisnis Anda" → isi semua field

---

## 2. Profil Lengkap (semua wajib)

### NAP (Name-Address-Phone) — harus identik dengan website

- **Nama bisnis**: persis sama dengan `site.config.ts → name`
- **Alamat**: persis sama dengan `site.config.ts → contact.address`, `city`, `postalCode`
- **Telepon**: persis sama dengan `site.config.ts → contact.phone`
- **Website**: URL final klien (https://domain.com)

> **Penting:** GBP membandingkan NAP dengan website klien. Inkonsistensi (misal "Jl. Kemang Raya 1" vs "Kemang Raya No. 1") akan menurunkan local SEO ranking.

### Kategori

Pilih kategori utama yang paling spesifik. Jangan generic.

| Niche             | Kategori Utama (Indonesian)      |
| ----------------- | -------------------------------- |
| Klinik kecantikan | Klinik kecantikan / Klinik kulit |
| Salon             | Salon kecantikan                 |
| Wedding organizer | Wedding planner                  |
| Fotografer        | Fotografer                       |
| F&B               | Restoran / Kafe / Toko roti      |
| Toko fashion      | Toko pakaian                     |
| Klinik medis      | Klinik / Praktik dokter umum     |

Tambah 2-3 kategori sekunder untuk menangkap pencarian yang lebih luas.

### Jam Operasional

Persis sama dengan `site.config.ts → contact.operationalHours`. Update saat libur nasional / cuti tahunan.

### Atribut

Centang semua yang relevan:

- "Wanita pemilik bisnis" (jika applicable)
- "Akses kursi roda" (parkir, toilet, masuk)
- "Pembayaran: Tunai / Kartu kredit / GoPay / OVO / DANA / QRIS" — match dengan `site.config.ts → seo.paymentAccepted`
- "Booking online" (jika website punya booking)
- "WhatsApp" (selalu nyalakan)

---

## 3. Foto (kritikal untuk konversi)

Upload **minimal 15 foto berkualitas** dengan resolusi 1024×1024 atau lebih:

1. **Logo** (versi square 1:1 ratio)
2. **Cover** (rasio 16:9 atau 1080×608)
3. **Eksterior toko/klinik** (3-5 foto, berbagai sudut)
4. **Interior** (3-5 foto, area tunggu, ruang treatment, kasir)
5. **Tim** (foto staff/dokter — opsional tapi powerful untuk YMYL)
6. **Produk/layanan** (3-5 foto representatif)
7. **Before-after** (untuk klinik kecantikan, hanya kalau klien sudah izin)

**Tips:**

- Gunakan foto natural light, hindari foto stock generik
- Tag foto dengan deskripsi (alt-like) saat upload
- Update foto setiap 3 bulan supaya GBP signal "active"

---

## 4. Posts (mingguan)

GBP Posts muncul di Knowledge Panel Google. Posting minimal 1× per minggu:

- **Updates**: pengumuman, tips, edukasi singkat
- **Offers**: promo dengan tanggal mulai-selesai
- **Events**: workshop, opening, anniversary

Format ideal: 1 foto + 100-300 kata + CTA button (Pesan, Pelajari Lebih Lanjut, Hubungi).

---

## 5. Reviews (terus-menerus)

- **Minta review** ke setiap pelanggan happy (via WA, struk, follow-up email)
- **Balas SEMUA review**, baik positif maupun negatif:
  - Positif: ucapan terima kasih + invitation untuk kembali
  - Negatif: minta maaf + offer to resolve offline (jangan debat di publik)
- Target: **50+ reviews dengan rating 4.5+** dalam 6 bulan pertama

Template balas review positif:

> "Terima kasih banyak [Nama]! Senang sekali Anda puas dengan [layanan]. Kami tunggu kunjungan berikutnya. Sehat selalu!"

Template balas review negatif:

> "Mohon maaf atas pengalaman yang kurang menyenangkan, [Nama]. Kami ingin memahami lebih dalam dan memperbaiki. Boleh hubungi kami di WA [nomor] supaya bisa kami follow up langsung?"

---

## 6. Sinkronisasi dengan Website

Pastikan link 2 arah:

- Website → GBP: `site.config.ts → social.googleBusinessProfileUrl` (URL profile share)
- GBP → Website: field "Website" diisi dengan domain klien
- Footer website tampilkan link "Lihat di Google Maps" (sudah otomatis via `site.contact.coordinates`)

---

## 7. Insights — Pantau Bulanan

Cek tab "Performance" / "Insights" GBP setiap bulan:

| Metric                             | Target                                               |
| ---------------------------------- | ---------------------------------------------------- |
| Searches (jumlah pencarian profil) | Naik 10-20%/bulan di 3 bulan pertama                 |
| Direction requests                 | Indikator local intent — semakin banyak semakin baik |
| Calls                              | Konversi paling tinggi — track angkanya              |
| Website clicks                     | Korelasi dengan trafik organik                       |

Laporkan ke klien sebagai bagian dari retainer bulanan.

---

## 8. Common Pitfalls

- ❌ Jangan pakai akun Google developer/agency — owner harus akun klien
- ❌ Jangan ubah nama bisnis untuk "stuffing keyword" — bisa dapat suspension
- ❌ Jangan beli review palsu — Google detect dan profile bisa di-banned
- ❌ Jangan biarkan profil tidak ter-update >3 bulan — algoritma turunkan ranking
- ✅ Verifikasi alamat fisik — postcard butuh 5-14 hari, kerjakan di Day 1
- ✅ Update hours saat libur nasional supaya tidak tampil "tutup permanen"
