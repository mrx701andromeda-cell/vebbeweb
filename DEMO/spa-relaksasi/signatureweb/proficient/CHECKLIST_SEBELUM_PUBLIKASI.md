# CHECKLIST_SEBELUM_PUBLIKASI — Ritme Spa (D096)

Gunakan daftar periksa ini sebelum website diserahkan kepada pelanggan atau dipublikasikan ke domain final.

## 1. Branding & Identitas
- [ ] Nama brand, tagline, dan deskripsi sesuai bisnis pelanggan (bukan nama demo bila diganti). — Catatan: ________
- [ ] Favicon `favicon.svg` dan emblem `assets/icons/emblem.svg` sesuai identitas brand. — Catatan: ________
- [ ] Palet warna (`assets/css/style.css` blok `:root`) sesuai panduan brand. — Catatan: ________

## 2. Konten & Data Bisnis
- [ ] Seluruh judul, paragraf, manfaat, catatan layanan, kebijakan, FAQ, dan teks footer sudah diverifikasi pemilik bisnis. — Catatan: ________
- [ ] Testimoni demo di `index.html` sudah diganti dengan ulasan nyata yang disetujui pelanggan (atau dihapus bila belum ada). — Catatan: ________
- [ ] Profil terapis demo di `pages/terapis.html` sudah diganti dengan tim asli & pelatihan yang terverifikasi. — Catatan: ________
- [ ] Promo musiman di `index.html` sesuai penawaran yang benar-benar berlaku (atau disesuaikan/dinonaktifkan). — Catatan: ________
- [ ] Seluruh harga layanan tunggal, paket, dan add-on sesuai tarif terbaru di `pages/treatment.html`, `pages/detail-treatment.html`, `pages/paket.html`, `pages/harga.html`, dan `assets/js/translations.js`. — Catatan: ________

## 3. Aset Foto (Batas Paket: Tepat 14 Foto)
- [ ] Total file foto di `assets/images/` tepat **14 file** (tanpa foto tersisa/duplikat). — Catatan: ________
- [ ] Seluruh foto demo Unsplash sudah ditinjau lisensinya atau diganti dengan foto asli milik bisnis. — Catatan: ________
- [ ] Tidak ada gambar pecah, kosong, terpotong janggal, atau rasio melar di desktop, tablet, dan HP. — Catatan: ________
- [ ] Seluruh `alt` text akurat menggambarkan isi gambar dalam Bahasa Indonesia & Inggris. — Catatan: ________

## 4. Kontak, Lokasi & Media Sosial
- [ ] Nomor WhatsApp `6281234567890` sudah diganti di `assets/js/translations.js` dan di seluruh tautan `wa.me` pada 10 file HTML. — Catatan: ________
- [ ] Email `reservasi@ritmespa.example`, telepon tampilan `+62 812-3456-7890`, dan alamat Kemang Timur sudah diganti ke data asli. — Catatan: ________
- [ ] Peta embed Google Maps & link arah di `pages/harga.html` sudah menunjuk titik lokasi bisnis asli. — Catatan: ________
- [ ] Akun Instagram dan TikTok di footer seluruh 10 halaman sudah mengarah ke akun resmi. — Catatan: ________

## 5. Bilingual (ID / EN)
- [ ] Bahasa Indonesia (ID) tampil sebagai default saat situs pertama dibuka. — Catatan: ________
- [ ] Tombol `EN` mengubah seluruh teks di semua 10 halaman (menu, dropdown, drawer mobile, filter, tab, slider, FAQ, form, validation, caption galeri, lightbox, footer, metadata title/description). — Catatan: ________
- [ ] Pilihan bahasa bertahan saat berpindah halaman dan setelah refresh. — Catatan: ________
- [ ] Tidak ada teks bahasa campuran yang tertinggal maupun overflow tombol/navbar dalam Bahasa Inggris. — Catatan: ________

## 6. Fungsi Interaktif & 10 Halaman
- [ ] Semua 10 halaman HTML dapat dibuka tanpa error 404 atau Console error JavaScript. — Catatan: ________
- [ ] Menu desktop, dropdown `Tentang` & `Treatment`, menu mobile 10 halaman, dan persistent rail berfungsi. — Catatan: ________
- [ ] Filter kategori berjalan di `treatment.html`, `paket.html`, dan `galeri.html`. — Catatan: ________
- [ ] Tab durasi di `treatment.html` dan tab spesifikasi di `detail-treatment.html` (termasuk `?item=tr01` s.d. `tr04`) berfungsi. — Catatan: ________
- [ ] Lightbox di `galeri.html` berfungsi dengan klik, panah layar, dan tombol keyboard `ArrowLeft`/`ArrowRight`/`Escape`. — Catatan: ________
- [ ] Slider testimoni (`index.html`) dan FAQ accordion (`pages/harga.html`) berfungsi. — Catatan: ________
- [ ] Formulir demo (`pages/harga.html#reservasi`) memvalidasi input kosong dan menghasilkan ringkasan WhatsApp. (Catat kepada pemilik bahwa formulir bersifat frontend-only kecuali diintegrasikan ke backend.) — Catatan: ________

## 7. SEO On-Page & Technical SEO
- [ ] `<title>` dan `<meta name="description">` unik & relevan di seluruh 10 halaman. — Catatan: ________
- [ ] Domain placeholder `https://ritmespa.example` sudah diganti dengan domain final di canonical, `og:url`, `og:image`, `twitter:image`, JSON-LD, `sitemap.xml`, dan `robots.txt`. — Catatan: ________
- [ ] Setiap halaman memiliki tepat satu `<h1>` dan hierarki heading logis (`H2`/`H3`). — Catatan: ________
- [ ] JSON-LD `DaySpa` pada `index.html` dan `pages/harga.html` sudah diisi data bisnis asli dan diuji di Rich Results Test / Schema Validator. — Catatan: ________
- [ ] `<meta name="robots" content="index, follow">` terpasang (tidak sengaja `noindex`). — Catatan: ________
- [ ] (Setelah live) Domain diverifikasi di Google Search Console dan `sitemap.xml` sudah dikirim. — Catatan: ________

## 8. Keamanan, Privasi, Performa & Responsivitas
- [ ] Tidak ada API key, password, token privat, atau kredensial rahasia di file HTML/CSS/JS. — Catatan: ________
- [ ] Website disajikan melalui HTTPS/SSL di hosting produksi. — Catatan: ________
- [ ] Tampilan dicek pada desktop (~1440px), tablet (~768px), dan HP (~375px) tanpa overflow horizontal. — Catatan: ________
- [ ] Folder ZIP final bersih dari file sementara, `node_modules`, cache, atau duplikat versi. — Catatan: ________
