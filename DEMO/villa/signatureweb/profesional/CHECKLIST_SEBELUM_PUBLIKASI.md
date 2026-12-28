# CHECKLIST_SEBELUM_PUBLIKASI — Purnama Villas (D102)

Centang setiap butir sebelum website dipublikasikan ke domain final pelanggan.

## 1. Branding & Identitas
- [ ] Nama brand "Purnama Villas" (atau nama final pelanggan) konsisten di header, footer, title, dan konten.
- [ ] Monogram SVG & `favicon.svg` sesuai identitas merek pelanggan.
- [ ] Palet warna & font sudah disetujui pemilik.
- [ ] Seluruh label "demo", `.demo-note`, dan nama/email contoh (`@purnamavillas.example`) telah dihapus/diganti.

## 2. Konten & Bilingual (ID / EN)
- [ ] Profil bisnis, visi, misi, nilai, dan profil tim (`pages/tentang.html`) sudah memakai data asli.
- [ ] Data unit, kapasitas, luas, kolam, dan tarif (`UNIT_DATA` di `assets/js/main.js`, `translations.js`, `tipe-villa.html`, `detail-unit.html`) sudah final.
- [ ] Paket & penawaran (`paket.html`) serta layanan tambahan (`layanan-tambahan.html`) sesuai layanan aktual.
- [ ] Ulasan tamu (`ulasan.html` & slider `index.html`) sudah disetujui tamu asli.
- [ ] Aturan properti & FAQ (`panduan-kebijakan.html`) sudah diverifikasi pengelola.
- [ ] Tidak ada teks bahasa Indonesia yang tertinggal saat memilih `EN`, dan sebaliknya.

## 3. Foto & Aset Visual
- [ ] Seluruh **18 foto demo** di `assets/images/` (12 foto utama + 6 crop detail editorial) telah diganti foto properti asli atau diverifikasi hak pakainya. Jumlah akhir tepat 18 foto sesuai kuota paket.
- [ ] Seluruh path gambar relatif valid dan tidak ada broken image (error 404).
- [ ] Atribut `alt` gambar akurat sesuai isi foto baru.

## 4. Kontak, Peta & Media Sosial
- [ ] Nomor WhatsApp `6281234567890` di `assets/js/main.js` dan 12 file HTML sudah diganti.
- [ ] Alamat, jam operasional, dan email kontak sudah asli.
- [ ] Embed Google Maps & tautan rute di `pages/lokasi.html` mengarah ke lokasi akurat.
- [ ] Tautan Instagram/Facebook di footer sudah mengarah ke akun aktif.

## 5. SEO On-Page & Technical SEO
- [ ] `<title>` unik di seluruh 12 file HTML sudah disesuaikan.
- [ ] `<meta name="description">` unik di seluruh 12 file HTML sudah disesuaikan.
- [ ] Semua placeholder `https://GANTI_DENGAN_DOMAIN_FINAL` telah diganti di canonical, Open Graph, Twitter Card, JSON-LD, `sitemap.xml`, dan `robots.txt`.
- [ ] Struktur JSON-LD `LodgingBusiness` (`index.html`) dan `FAQPage` (`pages/panduan-kebijakan.html`) cocok dengan data aktual di halaman.
- [ ] `meta name="robots"` tetap `index, follow` untuk halaman publik.
- [ ] Validasi schema di Google Rich Results Test (catatan: lakukan setelah live).
- [ ] Verifikasi domain & kirim `sitemap.xml` di Google Search Console.

## 6. Pengujian Fungsional & Responsivitas
- [ ] Uji navigasi desktop, dropdown, dan mobile drawer di semua 12 halaman.
- [ ] Uji filter kategori, tab unit/denah, toggle musim paket, lightbox galeri (klik + keyboard), slider testimoni, FAQ accordion.
- [ ] Uji formulir reservasi demo (validasi error, kalkulator estimasi, modal ringkasan, tautan WhatsApp).
- [ ] Uji tampilan pada layar HP (±375px), tablet (±768px), laptop (±1280px), dan desktop (±1440px): tidak ada overflow horizontal.
- [ ] Periksa Console browser: tidak ada error JavaScript atau aset 404.

## 7. Domain, Hosting & Keamanan
- [ ] SSL/HTTPS aktif pada domain final.
- [ ] Tidak ada API key, password, atau kredensial privat di dalam file frontend.
- [ ] Pastikan formulir menampilkan penjelasan yang jujur apabila belum dihubungkan ke backend/database.

**Catatan Pemeriksa:**
- Nama Pemeriksa: `____________________`
- Tanggal Uji: `____________________`
- Status: `____________________`
