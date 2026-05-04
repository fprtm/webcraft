# Post-Launch Care Schedule

Jadwal perawatan dan update rutin setelah website live. Gunakan ini sebagai acuan untuk retainer klien.

---

## Minggu 1 Setelah Launch

**Tujuan:** Pastikan tidak ada masalah teknis yang terlewat.

- [ ] Verifikasi indexing Google Search Console (GSC) — status "Discovered" / "Indexed"
- [ ] Cek tidak ada 404 error di GSC → Coverage report
- [ ] Pastikan sitemap sudah disubmit dan berstatus OK
- [ ] Cek form kontak + booking: kirim test submission
- [ ] Monitor Core Web Vitals di GSC (tab Enhancement)
- [ ] Kirim laporan singkat ke klien: screenshot GSC + Lighthouse score

---

## Bulan 1

**Tujuan:** Konten berkembang, SEO mulai bekerja.

- [ ] Tambah 1–2 artikel blog baru (topik: FAQ yang sering ditanya klien)
- [ ] Update konten musiman jika relevan (promo, jadwal libur, event)
- [ ] Review kata kunci di GSC: ada query yang unexpected? Optimalkan halaman terkait
- [ ] Cek kecepatan loading (PageSpeed Insights) — target LCP <2s mobile
- [ ] Backup `content/` ke Git (auto via commit)
- [ ] Laporan bulanan ke klien: impressions, clicks, top queries

---

## Bulan 3

**Tujuan:** Konten review, performa stabil.

- [ ] Audit 5 halaman top (dari GSC) — apakah meta description masih relevan?
- [ ] Update testimoni baru (min. 2–3 testimoni terbaru)
- [ ] Update harga layanan/produk jika ada perubahan
- [ ] Cek konten blog: apakah ada artikel yang bisa diperbarui?
- [ ] Cek broken links (via GSC atau tool gratis)
- [ ] Review Google Business Profile: foto terbaru, review dibalas, jam buka akurat
- [ ] Laporan kuartalan: ranking keywords, traffic trend, leads dari form

---

## Bulan 6

**Tujuan:** Evaluasi mid-year, identifikasi peluang baru.

- [ ] Lighthouse audit full — bandingkan dengan baseline bulan 1
- [ ] Review semua halaman: apakah ada informasi yang outdated?
- [ ] Tambah halaman baru jika ada layanan/produk baru
- [ ] Evaluasi blog: artikel mana yang paling banyak dikunjungi?
- [ ] Cek heatmap/Analytics: halaman mana yang high bounce? Perlu dioptimalkan?
- [ ] Apakah fitur baru perlu ditambahkan? (booking, katalog baru, dll)
- [ ] Laporan semi-tahunan: ROI analisis, konversi form vs traffic

---

## Bulan 12

**Tujuan:** Evaluasi tahunan dan renewal.

- [ ] Audit teknis lengkap: semua dependencies, Next.js version, keamanan
- [ ] Review domain + hosting: renewal sebelum expired
- [ ] Review branding: apakah klien sudah rebrand atau update logo?
- [ ] Presentasi laporan tahunan ke klien: growth story, highlight, rekomendasi tahun depan
- [ ] Tawarkan upgrade paket atau tambah fitur (CMS, e-commerce, multi-bahasa)
- [ ] Renewal kontrak retainer

---

## Template Laporan Bulanan

```
=== LAPORAN WEBSITE [NAMA KLIEN] — [BULAN TAHUN] ===

PERFORMA SEO (Google Search Console):
- Impressions: [X] (+/-[X]% vs bulan lalu)
- Clicks: [X] (+/-[X]%)
- CTR rata-rata: [X]%
- Posisi rata-rata: [X]

TOP 5 KATA KUNCI:
1. [kata kunci] — posisi [X]
2. ...

PERFORMA TEKNIS (Lighthouse Mobile):
- Performance: [X]/100
- SEO: [X]/100
- Accessibility: [X]/100

AKTIVITAS BULAN INI:
- [Deskripsi update yang dilakukan]

RENCANA BULAN DEPAN:
- [Rencana update berikutnya]

Pertanyaan atau permintaan perubahan? Balas pesan ini.
```
