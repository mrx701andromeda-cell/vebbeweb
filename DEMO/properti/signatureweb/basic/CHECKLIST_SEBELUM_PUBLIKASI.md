# Checklist Sebelum Publikasi — Akar Hunian (D079)

Gunakan daftar periksa ini sebelum menyerahkan atau memublikasikan website ke domain produksi.

## 1. Branding & Identitas
- [ ] Ganti nama brand demo `Akar Hunian` (jika digunakan untuk klien berbeda) di seluruh 8 file HTML, `translations.js`, `favicon.svg`, `sitemap.xml`, dan `robots.txt`.
- [ ] Perbarui logo SVG / monogram bila klien memiliki logo resmi.
- [ ] Pastikan tidak ada placeholder `[Isi nama PT / CV resmi pelanggan]` atau `[Isi nomor NIB / asosiasi bila ada]` tersisa di `pages/profil-developer.html` & `translations.js`.
- [ ] Periksa konsistensi warna (`#141412`, `#F5F1E8`, `#9A7A3A`) dan keterbacaan kontras.

## 2. Konten, Kategori Properti & Bilingual
- [ ] Verifikasi seluruh nama unit, harga, luas tanah/bangunan, kamar, daya listrik, dan status ketersediaan di `pages/katalog-properti.html` serta `window.AKAR_PROPERTIES`.
- [ ] Ganti tonggak tahun 2022–2026 di `pages/profil-developer.html` dengan sejarah asli.
- [ ] Ganti persentase progres proyek (`68%`, `25%`) di `pages/proyek-kawasan.html` dengan laporan resmi.
- [ ] Verifikasi jarak/waktu tempuh sekitar di `pages/fasilitas-lingkungan.html`.
- [ ] Periksa seluruh teks dalam mode **Indonesia (ID)** dan **English (EN)** di 8 halaman agar tidak ada kalimat tertinggal.

## 3. Aset Visual (Batas 10 Foto)
- [ ] Ganti foto demo (`01`–`10`) dengan foto asli proyek/klien yang memiliki izin komersial.
- [ ] Pastikan total file di `assets/images/` tetap **tepat 10 foto** sesuai kuota paket.
- [ ] Pastikan semua foto termuat (tidak 404) dan memiliki `alt` text akurat.

## 4. Kontak, Peta & Media Sosial
- [ ] Ganti nomor WhatsApp `6281200000790` di `translations.js` dan semua file HTML.
- [ ] Ganti alamat `Jl. Wijaya Timur No. 24`, email `halo@akarhunian.example`, dan jam operasional.
- [ ] Perbarui koordinat/embed peta lokasi & tautan Google Maps.
- [ ] Perbarui tautan Instagram, LinkedIn, dan YouTube (hapus yang tidak dimiliki klien).

## 5. SEO On-Page & Technical SEO
- [ ] Ganti seluruh `https://akarhunian.example/` dengan domain final HTTPS di 8 file HTML (`canonical`, `og:url`, `og:image`, `twitter:image`, `JSON-LD`), `sitemap.xml`, dan `robots.txt`.
- [ ] Pastikan tiap halaman memiliki `<title>` dan `<meta name="description">` unik.
- [ ] Pastikan hanya ada satu `<h1>` utama per halaman.
- [ ] Validasi struktur JSON-LD di `index.html` memakai Rich Results Test.
- [ ] Daftarkan domain ke Google Search Console dan kirim `sitemap.xml` setelah live.

## 6. Fitur, Keamanan & QA Akhir
- [ ] Uji navigasi desktop dan menu laci seluler di seluruh 8 halaman.
- [ ] Uji filter katalog, detail properti (`?id=`), switcher denah SVG, perbandingan unit, filter proyek, filter akses, kalkulator KPR, akordeon, dan Lightbox.
- [ ] Uji tampilan di layar HP (~390px), tablet (~768px), dan desktop (~1440px) — pastikan tidak ada scroll horizontal.
- [ ] Hubungkan formulir konsultasi ke layanan pengirim email/CRM bila klien membutuhkan notifikasi otomatis.
- [ ] Pastikan tidak ada kunci API privat/rahasia di kode frontend dan aktifkan SSL/HTTPS di hosting.

| Tanggal QA | Pemeriksa | Catatan |
|---|---|---|
| | | |
