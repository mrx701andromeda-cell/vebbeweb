# Checklist Sebelum Publikasi — Kost Senandika (D044)

Centang seluruh poin berikut sebelum mengunggah folder `KOST_SENANDIKA_WEBSITE/` ke hosting produksi:

## A. Identitas & Data Bisnis
- [ ] Ganti seluruh data contoh `Jl. Senandika Asri No. 14`, nomor `+62 812-0000-0044`, dan email `halo@kostsenandika-demo.example` di `assets/js/translations.js` dan keenam file HTML.
- [ ] Sesuaikan nama tipe kamar, ukuran m², tarif bulanan/tahunan, deposit, serta status ketersediaan di `window.KS_ROOMS`.
- [ ] Hapus label `(Contoh)` / `(Demo)` / `(Simulasi Demo)` setelah data resmi dan/atau backend formulir terpasang.
- [ ] Verifikasi ulang tata tertib rumah kos, jam tenang, kebijakan tamu, dan daftar fasilitas bersama sesuai kondisi aktual di bangunan.

## B. Aset Foto & Visual
- [ ] Ganti 6 foto di `assets/images/` dengan foto asli beresolusi tinggi (nama file tetap sama) atau tambahkan maksimal 2 foto opsional (total tetap ≤ 8 foto).
- [ ] Perbarui `favicon.svg` dengan monogram/logo resmi apabila ada.
- [ ] Periksa keterbacaan teks pada layar ponsel (`<=560px`), tablet, dan desktop.

## C. SEO & File Root
- [ ] Ganti `https://www.kostsenandika-demo.example` di `index.html`, `pages/*.html`, `sitemap.xml`, dan `robots.txt` dengan domain resmi HTTPS.
- [ ] Perbarui `<title>`, `<meta name="description">`, Open Graph, Twitter Card, dan JSON-LD `LodgingBusiness` di `index.html` mengikuti panduan di `README_PANDUAN_PENGGANTIAN.md`.
- [ ] Pastikan tidak ada `aggregateRating` atau ulasan fiktif pada JSON-LD.
- [ ] Perbarui `alt` text foto di HTML dan `assets/js/translations.js`.

## D. Peta, Formulir & Navigasi
- [ ] Ganti embed `<iframe>` Google Maps dan link **Buka di Google Maps** di `pages/harga.html` dengan titik lokasi resmi.
- [ ] Uji seluruh tautan navigasi (Beranda, Tentang, Tipe Kamar, Detail Kamar, Fasilitas, Harga & Kontak) dan tombol WhatsApp.
- [ ] Uji filter di `pages/tipe-kamar.html`, switcher `?id=...` dan kalkulator sewa di `pages/detail-kamar.html`, serta akordeon FAQ di `pages/harga.html`.
- [ ] Hubungkan formulir survei dan kontak ke endpoint nyata (jika diinginkan) dan uji pengiriman masuk.

## E. Deployment & Validasi Akhir
- [ ] Unggah isi folder `KOST_SENANDIKA_WEBSITE/` ke root hosting statis (Netlify / Vercel / Cloudflare Pages / cPanel `public_html`).
- [ ] Aktifkan HTTPS dan pastikan URL `sitemap.xml` serta `robots.txt` dapat dibuka publik.
- [ ] Jalankan uji **Google Rich Results Test** untuk JSON-LD `index.html` dan kirimkan `sitemap.xml` ke **Google Search Console**.
