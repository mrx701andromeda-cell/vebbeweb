# CHECKLIST SEBELUM PUBLIKASI — KATALOG KARSA

Gunakan daftar periksa ini sebelum mengunggah website ke domain produksi dan menyerahkannya kepada pelanggan.

## 1. Branding & Identitas
- [ ] Nama brand `Katalog Karsa` sudah sesuai atau diganti dengan nama bisnis pelanggan di semua 8 HTML, `translations.js`, `sitemap.xml`, dan JSON-LD. — Catatan: `__________`
- [ ] Favicon (`favicon.svg`) sudah memakai logo/monogram final pelanggan. — Catatan: `__________`
- [ ] Palet warna (`assets/css/style.css` blok `:root`) sesuai identitas merek. — Catatan: `__________`

## 2. Konten & Bilingual (ID / EN)
- [ ] Seluruh teks contoh dan klaim ilustrasi di `assets/js/translations.js` sudah diganti dengan fakta bisnis asli pelanggan. — Catatan: `__________`
- [ ] Semua 6 produk di `KARSA_PRODUCTS` sudah memiliki nama, SKU, harga, varian, ukuran, spesifikasi teknis, dan cara perawatan akurat. — Catatan: `__________`
- [ ] Tidak ada teks Indonesia tertinggal saat tombol `EN` aktif, dan tidak ada teks Inggris tertinggal saat `ID` aktif di seluruh 8 halaman. — Catatan: `__________`
- [ ] Status stok dan periode promo di `pages/promo.html` sudah diperbarui atau disembunyikan jika tidak dipakai. — Catatan: `__________`

## 3. Foto & Aset Visual (Batas 10 Foto)
- [ ] Jumlah total foto di `assets/images/` tetap **10 file** (sesuai kuota paket). — Catatan: `__________`
- [ ] Seluruh foto demo sudah diganti foto produk pelanggan atau stok berlisensi sah. — Catatan: `__________`
- [ ] Tidak ada foto buram, terpotong canggung, atau gagal dimuat di 8 halaman. — Catatan: `__________`
- [ ] Atribut `alt` pada setiap `<img>` dan `KARSA_PRODUCTS` menggambarkan produk sebenarnya. — Catatan: `__________`

## 4. Kontak, WhatsApp & Lokasi
- [ ] Nomor demo `6281200000081` sudah diganti di `assets/js/translations.js` dan seluruh 8 file HTML (footer & floating button). — Catatan: `__________`
- [ ] Email demo `halo@katalogkarsa.example` sudah diganti di semua footer & `pages/promo.html`. — Catatan: `__________`
- [ ] Alamat contoh Bandung & `iframe` Google Maps di `pages/promo.html` sudah diganti ke lokasi pelanggan. — Catatan: `__________`
- [ ] Jam operasional sesuai jadwal buka sebenarnya. — Catatan: `__________`

## 5. Pengujian Fungsi & Responsivitas
- [ ] Semua 8 halaman dapat dibuka tanpa error di Console browser (F12). — Catatan: `__________`
- [ ] Seluruh tautan menu desktop, drawer mobile, breadcrumb, dan footer menuju halaman benar. — Catatan: `__________`
- [ ] Filter kategori, pencarian SKU, pengurutan harga, dan tombol reset di `pages/katalog.html` bekerja. — Catatan: `__________`
- [ ] Pemilih produk, thumbnail, swatch finishing, ukuran, dan accordion di `pages/detail-produk.html` bekerja. — Catatan: `__________`
- [ ] Lightbox galeri berfungsi lewat klik dan keyboard (`ArrowLeft`, `ArrowRight`, `Esc`). — Catatan: `__________`
- [ ] Formulir di `pages/promo.html` tervalidasi benar dan sudah diputuskan apakah cukup via WhatsApp atau disambungkan layanan form eksternal. — Catatan: `__________`
- [ ] Diuji pada lebar layar desktop (1440px), tablet (768px), dan HP (375px) tanpa scroll horizontal. — Catatan: `__________`

## 6. SEO On-Page, Technical SEO & Publikasi
- [ ] Semua `GANTI_DENGAN_DOMAIN_FINAL` sudah diganti pada 8 file HTML, `sitemap.xml`, `robots.txt`, dan `translations.js`. — Catatan: `__________`
- [ ] `<title>` dan `<meta name="description">` unik pada setiap halaman dan sudah diverifikasi melalui panduan di `README_PANDUAN_PENGGANTIAN.md`. — Catatan: `__________`
- [ ] JSON-LD (`<script type="application/ld+json">`) di setiap halaman cocok dengan data nyata bisnis. — Catatan: `__________`
- [ ] `robots.txt` tidak memblokir halaman utama (`Allow: /`). — Catatan: `__________`
- [ ] Hosting aktif dengan HTTPS/SSL dan redirect HTTP ke HTTPS. — Catatan: `__________`
- [ ] Setelah tayang: verifikasi Google Search Console & kirim `sitemap.xml` (jika pelanggan memiliki akun Google). — Catatan: `__________`

## 7. Keamanan & Privasi
- [ ] Tidak ada API key, password, atau kredensial rahasia di file HTML/CSS/JS publik. — Catatan: `__________`
- [ ] Jika nanti menambahkan formulir server/analytics, cantumkan pemberitahuan privasi sesuai kebutuhan hukum bisnis pelanggan. — Catatan: `__________`
