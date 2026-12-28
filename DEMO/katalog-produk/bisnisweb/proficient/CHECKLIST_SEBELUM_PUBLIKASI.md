# Checklist Sebelum Publikasi — Arunika Supply (D057)

Gunakan daftar periksa ini sebelum mengunggah folder `ARUNIKA_SUPPLY_WEBSITE/` ke hosting atau domain produksi.

## 1. Branding & Konten Bisnis
- [ ] Ganti seluruh label **(Demo)** pada teks, harga, status stok, periode promo, dan testimoni di `assets/js/translations.js` serta ke-8 file HTML.
- [ ] Verifikasi nama brand **Arunika Supply**, tagline, serta cerita di `pages/tentang.html` sesuai profil usaha asli.
- [ ] Pastikan seluruh SKU, dimensi (mm/cm), material, dan panduan perawatan sudah disetujui tim produk.
- [ ] Pastikan testimoni kolektor diganti ulasan pelanggan asli (atau dihapus jika belum tersedia).
- Catatan: ________________________________________

## 2. Aset Visual & Foto (Tepat 12 WebP)
- [ ] Ganti 12 foto demo di `assets/images/` dengan foto produk asli berformat WebP (usahakan ukuran < 150 KB per file).
- [ ] Pertahankan nama file atau perbarui seluruh referensi di HTML & `assets/js/main.js` (`PLATES`).
- [ ] Periksa `favicon.svg` tampil tajam di tab desktop dan shortcut HP.
- [ ] Pastikan setiap gambar memiliki atribut `alt` deskriptif di versi ID dan EN.
- Catatan: ________________________________________

## 3. Kontak, WhatsApp & Peta
- [ ] Ganti nomor demo `6281200000570` di `assets/js/main.js` dan semua atribut `href="https://wa.me/..."` di 8 file HTML.
- [ ] Ganti email demo `halo@arunikasupply-demo.id` dengan email bisnis aktif.
- [ ] Ganti alamat `Jl. Cisangkuy No. 48 (Demo)` dan jam operasional di `assets/js/translations.js` & JSON-LD `index.html`.
- [ ] Ganti koordinat peta OpenStreetMap dan tautan Google Maps di `pages/promo.html`.
- [ ] Ganti URL Instagram demo (`arunikasupply.demo`) dengan akun resmi.
- Catatan: ________________________________________

## 4. Pengujian Fungsional & Dwi-Bahasa (ID / EN)
- [ ] Buka seluruh 8 halaman HTML tanpa error di Console peramban.
- [ ] Uji saklar `ID` / `EN` di setiap halaman dan muat ulang browser (status tersimpan di `localStorage`).
- [ ] Uji filter kategori, pencarian SKU, pengurutan harga, dan tombol *Atur Ulang Filter* di `pages/katalog.html`.
- [ ] Uji switcher thumbnail, swatch finishing/konfigurasi, dan tab Spesifikasi/Material/Perawatan di `pages/detail-produk.html`.
- [ ] Uji filter koleksi dan Lightbox ke-12 foto (termasuk tombol `ESC`, `←`, `→`) di `pages/koleksi.html`.
- [ ] Uji FAQ Accordion dan pembuatan ringkasan formulir konsultasi di `pages/promo.html`.
- Catatan: ________________________________________

## 5. SEO On-Page, Technical SEO & Schema
- [ ] Ganti semua URL `https://arunikasupply-demo.id` dengan domain HTTPS produksi (lihat `README_PANDUAN_PENGGANTIAN.md`).
- [ ] Pastikan `<title>`, `<meta name="description">`, `og:title`, `og:description`, dan `og:image` unik dan akurat di ke-8 file HTML.
- [ ] Validasi JSON-LD (`Organization`, `BreadcrumbList`, `Product`, `FAQPage`) menggunakan Google Rich Results Test.
- [ ] Perbarui `sitemap.xml` dan `robots.txt` sesuai domain final.
- [ ] Daftarkan domain ke Google Search Console dan kirimkan `sitemap.xml`.
- Catatan: ________________________________________

## 6. Responsivitas, Keamanan, Privasi & Performa
- [ ] Uji tampilan di desktop (1440px, 1280px), tablet (768px), dan ponsel (375px–430px) tanpa scroll horizontal.
- [ ] Pastikan tidak ada kata sandi, API key, atau data pribadi rahasia di file HTML/CSS/JS.
- [ ] Pastikan hosting produksi mengaktifkan HTTPS (SSL) dan kompresi Brotli/Gzip.
- [ ] Jika nanti memasang Google Analytics / Pixel, tambahkan pemberitahuan privasi atau persetujuan cookie sesuai regulasi.
- [ ] Uji skor Lighthouse (Performance, Accessibility, Best Practices, SEO) setelah deploy.
- Catatan: ________________________________________
