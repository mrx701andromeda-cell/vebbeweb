# Checklist Sebelum Publikasi — Sora Objects (D105)

## 1. Domain & SEO
- [ ] Ganti seluruh placeholder `https://GANTI_DENGAN_DOMAIN_FINAL` dengan domain produksi final di semua **12 file HTML**, `sitemap.xml`, dan `robots.txt`.
- [ ] Perbarui `<title>`, `<meta name="description">`, Open Graph (`og:*`), dan Twitter Card di semua 12 halaman sesuai `README_PANDUAN_PENGGANTIAN.md`.
- [ ] Perbarui nilai `meta.*.title` dan `meta.*.desc` di `assets/js/translations.js` agar bahasa ID dan EN selaras dengan tag HTML statis.
- [ ] Sesuaikan data JSON-LD `Organization` (`index.html`), `Product` (`pages/detail-produk.html`), dan `FAQPage` (`pages/pengiriman-pengembalian.html`).

## 2. Identitas, Kontak & Harga
- [ ] Ganti nomor WhatsApp demo `6281345678910` di `assets/js/main.js` (`WA_NUMBER`) dan semua tautan `wa.me/` di HTML.
- [ ] Ganti email `halo@soraobjects.example`, alamat showroom, jam operasional, serta tautan Instagram/Pinterest.
- [ ] Perbarui harga IDR di `pages/katalog-produk.html`, `pages/produk-unggulan.html`, `pages/promo-penawaran.html`, `PRODUCT_DATA` (`assets/js/main.js`), dan dropdown `#inqSku` di `pages/panduan-pemesanan.html`.
- [ ] Ganti koordinat iframe Google Maps (`-6.2565,106.8147`) dengan lokasi showroom sebenarnya.
- [ ] Ganti profil tim dan ulasan pelanggan demo dengan data asli serta izin publikasi.

## 3. Aset Media (18 Foto)
- [ ] Pastikan seluruh 18 file di `assets/images/` sudah diganti dengan foto final klien (nama file tetap sama agar path HTML & JS tidak rusak).
- [ ] Periksa keterbacaan rasio foto (16:9 untuk hero, 4:3 untuk kartu produk dan galeri) dan ukuran file (< 400 KB direkomendasikan saat produksi).

## 4. Pengujian Akhir
- [ ] Uji pergantian bahasa ID ↔ EN di setiap halaman.
- [ ] Uji filter kategori di `pages/katalog-produk.html` dan `pages/galeri-produk.html`.
- [ ] Uji lightbox galeri (klik, tombol panah, tombol Esc).
- [ ] Uji formulir permintaan di `pages/panduan-pemesanan.html` hingga modal ringkasan dan tautan WhatsApp terbuka benar.
- [ ] Validasi `sitemap.xml` di Google Search Console setelah domain aktif.
