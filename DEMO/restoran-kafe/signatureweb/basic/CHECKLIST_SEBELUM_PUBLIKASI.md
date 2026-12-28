# CHECKLIST_SEBELUM_PUBLIKASI — Mori Table

Gunakan daftar periksa ini sebelum memublikasikan website dari versi demo menjadi website resmi pelanggan.

## 1. Branding & Identitas
- [ ] Nama brand `Mori Table` diganti (jika dipakai untuk klien lain) pada semua file HTML, `translations.js`, `favicon.svg`, `sitemap.xml`, dan footer. Catatan: `__________`
- [ ] Logo monogram SVG header, footer, dan `favicon.svg` sesuai identitas pelanggan. Catatan: `__________`
- [ ] Palet warna (`:root` di `assets/css/style.css`) sudah sesuai pedoman warna pelanggan. Catatan: `__________`
- [ ] Tulisan `D074 · Signature Web Basic` dan label `Demo Frontend` dibersihkan bila tidak relevan untuk produksi. Catatan: `__________`

## 2. Konten, Harga & Data Restoran
- [ ] Seluruh judul, deskripsi, cerita brand, visi misi, dan catatan tamu/testimoni sudah menggunakan data asli pelanggan (tidak ada testimoni fiktif). Catatan: `__________`
- [ ] Seluruh menu makanan, minuman, ukuran, harga, label populer, dan **informasi alergen** sudah diverifikasi pemilik dapur. Catatan: `__________`
- [ ] Isi 4 hidangan di `window.MORI_DISH_DETAILS` (`assets/js/translations.js`) sesuai menu asli. Catatan: `__________`
- [ ] Paket, promo, periode berlaku, serta syarat & ketentuan promo sudah diperbarui. Catatan: `__________`
- [ ] Kapasitas kursi, suasana area, serta daftar fasilitas (Wi-Fi, parkir, musala, akses kursi roda, pembayaran) sesuai lokasi sebenarnya. Catatan: `__________`

## 3. Aset Foto (Batas Paket: Tepat 10 Foto)
- [ ] Ke-10 file gambar di `assets/images/` sudah memakai foto asli pelanggan atau foto berlisensi resmi. Catatan: `__________`
- [ ] Jumlah total foto tetap **10 foto** (kecuali ada kesepakatan penambahan foto di luar paket). Catatan: `__________`
- [ ] Seluruh foto tampil tajam, tidak pecah, tidak ada broken image, dan ukuran file terkompresi baik. Catatan: `__________`
- [ ] Teks `alt` di HTML dan `window.MORI_GALLERY` (`assets/js/translations.js`) akurat menggambarkan setiap foto. Catatan: `__________`

## 4. Kontak, WhatsApp & Lokasi
- [ ] Nomor WhatsApp demo `6281234567890` sudah diganti di `assets/js/translations.js` dan semua file HTML. Catatan: `__________`
- [ ] Email contoh `halo@moritable.example`, telepon `+62 812-3456-7890`, dan alamat contoh sudah diganti. Catatan: `__________`
- [ ] Embed Google Maps (`<iframe>`) dan tautan arah pada `index.html` & `pages/fasilitas.html` menunjuk ke lokasi asli. Catatan: `__________`
- [ ] Tautan Instagram (`@moritable.jkt`) sudah diganti ke akun media sosial aktif pelanggan. Catatan: `__________`

## 5. Dwibahasa (Indonesia & Inggris)
- [ ] Semua teks pada kedua bahasa (`id` dan `en`) di `assets/js/translations.js` sudah diperbarui dan konsisten. Catatan: `__________`
- [ ] Uji perpindahan `ID` ↔ `EN` di ke-8 halaman; tidak ada teks tertinggal dalam bahasa lain atau layout overflow. Catatan: `__________`
- [ ] Periksa `localStorage`: pilihan bahasa tetap terbawa saat pindah halaman dan saat reload. Catatan: `__________`

## 6. SEO On-Page & Technical SEO
- [ ] `<title>` unik di seluruh 8 file HTML sudah diperbarui (termasuk nilai `seo.*.title` di `assets/js/translations.js`). Catatan: `__________`
- [ ] `<meta name="description">` unik di seluruh 8 file HTML & `translations.js` sudah diperbarui. Catatan: `__________`
- [ ] Domain placeholder `https://moritable.example` sudah diganti ke domain final pada:
  - `<link rel="canonical">` di ke-8 file HTML
  - `og:url`, `og:image`, `twitter:image` di ke-8 file HTML
  - JSON-LD `Restaurant` di `index.html`
  - `sitemap.xml` dan `robots.txt`
- [ ] `<meta name="robots" content="index, follow">` aktif untuk halaman produksi yang ingin diindeks. Catatan: `__________`
- [ ] Validasi JSON-LD di Rich Results Test / Schema Markup Validator setelah domain aktif. Catatan: `__________`
- [ ] Verifikasi domain & kirim `sitemap.xml` di Google Search Console (opsional oleh pemilik). Catatan: `__________`

## 7. Fitur Interaktif, Formulir & Keamanan
- [ ] Menu dropdown desktop, mobile drawer, filter kategori makanan/minuman, toggle Panas/Dingin, kalkulator Detail Menu, accordion promo, Lightbox, dan Back to Top diuji di desktop, tablet, dan HP. Catatan: `__________`
- [ ] Dipahami bersama pelanggan bahwa formulir reservasi saat ini adalah **frontend-only** (mengarahkan ke ringkasan + WhatsApp manual, bukan database). Catatan: `__________`
- [ ] Tidak ada API key, token privat, atau kredensial rahasia di file frontend. Catatan: `__________`
- [ ] Hosting mendukung HTTPS/SSL aktif dan pengalihan HTTP ke HTTPS. Catatan: `__________`

## 8. QA Visual & Performa Akhir
- [ ] Tidak ada horizontal overflow pada lebar layar 360px–390px (HP), 768px (tablet), dan 1280px–1440px (desktop). Catatan: `__________`
- [ ] Console browser bersih dari error JavaScript atau error 404 aset hilang. Catatan: `__________`
- [ ] Kontras teks terbaca jelas di seluruh section terang maupun gelap. Catatan: `__________`
