# CHECKLIST SEBELUM PUBLIKASI — Laras Boutique Stay (D087)

Gunakan daftar periksa ini sebelum menyerahkan atau memublikasikan website ke domain produksi pelanggan.

## 1. Branding & Identitas
- [ ] Nama brand demo `Laras Boutique Stay` sudah diganti (jika untuk klien lain) di seluruh 10 halaman HTML, `translations.js`, `sitemap.xml`, dan JSON-LD. — Catatan:
- [ ] Logo monogram SVG (`favicon.svg`, `assets/icons/laras-monogram.svg`, dan SVG header/footer) sudah sesuai logo resmi. — Catatan:
- [ ] Warna brand (`assets/css/style.css`) sudah disetujui pemilik bisnis. — Catatan:

## 2. Konten & Data Bisnis Hotel
- [ ] Profil hotel, cerita, visi, misi, dan lokasi pada `pages/tentang.html` sudah akurat. — Catatan:
- [ ] Seluruh 4 kategori kamar, luas, kapasitas, konfigurasi ranjang, kebijakan, dan tarif resmi pada `pages/tipe-kamar.html` & `pages/detail-kamar.html` sudah diverifikasi. — Catatan:
- [ ] Daftar fasilitas, jam operasional, dan layanan pendukung pada `pages/fasilitas.html` sesuai kondisi aktual hotel. — Catatan:
- [ ] Menu restoran dan harga pada `pages/restoran.html` sudah diperbarui. — Catatan:
- [ ] Paket menginap, aktivitas tamu, dan penawaran khusus sudah memakai periode berlaku nyata. — Catatan:
- [ ] Ulasan tamu contoh di `index.html` sudah diganti dengan ulasan nyata yang diizinkan (atau dihapus sementara). — Catatan:
- [ ] Catatan demo (`(Demo)`, `(Alamat Demo)`, `(Ulasan Contoh)`) sudah dibersihkan setelah seluruh data asli terpasang. — Catatan:

## 3. Aset Visual (Batas Maksimal 14 Foto)
- [ ] Jumlah file foto di `assets/images/` tetap ≤ 14 foto sesuai spesifikasi paket. — Catatan:
- [ ] Seluruh 14 foto demo sudah diganti dengan foto asli hotel yang memiliki izin/lisensi resmi. — Catatan:
- [ ] Tidak ada gambar pecah, terpotong buruk, atau gagal dimuat di ke-10 halaman. — Catatan:
- [ ] Setiap tag `<img>` memiliki `alt` yang akurat dan relevan. — Catatan:

## 4. Kontak, Peta & Media Sosial
- [ ] Nomor WhatsApp `6281200000870` sudah diganti di `assets/js/main.js`, `pages/restoran.html`, dan footer 10 halaman HTML. — Catatan:
- [ ] Email resmi, alamat lengkap, dan jam resepsionis sudah benar. — Catatan:
- [ ] Peta Google Maps pada `pages/tentang.html` mengarah tepat ke lokasi hotel. — Catatan:
- [ ] Link Instagram / TikTok mengarah ke akun aktif pelanggan. — Catatan:

## 5. Bilingual (ID / EN)
- [ ] Bahasa Indonesia tampil default saat pertama dibuka di mode Incognito. — Catatan:
- [ ] Tombol ID/EN bekerja di seluruh 10 halaman dan menyimpan pilihan saat berpindah halaman/reload. — Catatan:
- [ ] Tidak ada teks demo lama atau bahasa campur yang tertinggal saat memilih ID maupun EN. — Catatan:

## 6. SEO On-Page & Technical SEO
- [ ] `<title>`, `<meta name="description">`, Open Graph, dan Twitter Card unik untuk ke-10 halaman (lihat `README_PANDUAN_PENGGANTIAN.md`). — Catatan:
- [ ] `canonical` dan `hreflang` mengarah ke domain HTTPS final masing-masing halaman. — Catatan:
- [ ] `<meta name="robots">` bernilai `index, follow` di semua halaman publik. — Catatan:
- [ ] `application/ld+json` (`Hotel`) pada `index.html` sudah sesuai data bisnis nyata dan lolos validasi Rich Results Test. — Catatan:
- [ ] Domain pada `sitemap.xml` dan `robots.txt` sudah diganti ke domain final. — Catatan:
- [ ] `sitemap.xml` sudah dikirim ke Google Search Console setelah website online (opsional/tanggung jawab pemilik). — Catatan:

## 7. Fungsi, Responsivitas & Keamanan
- [ ] Semua tautan navigasi desktop, dropdown, mobile drawer (10 halaman), dan footer berfungsi tanpa 404. — Catatan:
- [ ] Filter kamar/galeri/promo, tab detail kamar & menu dining, Lightbox galeri, slider testimoni, FAQ accordion, dan modal reservasi sudah diuji. — Catatan:
- [ ] Tidak ada error JavaScript di Console browser. — Catatan:
- [ ] Tidak ada horizontal overflow pada tampilan HP (390px), tablet (768px), laptop (1280px), dan desktop (1440px). — Catatan:
- [ ] SSL/HTTPS aktif pada hosting produksi dan redirect HTTP → HTTPS berjalan. — Catatan:
- [ ] Tidak ada API key, password, atau kredensial privat di dalam file frontend. — Catatan:

## 8. Serah Terima Paket
- [ ] Pemilik website memahami bahwa formulir reservasi adalah alur frontend ke WhatsApp (tanpa database/payment gateway otomatis). — Catatan:
- [ ] Salinan backup ZIP final sudah disimpan. — Catatan:
