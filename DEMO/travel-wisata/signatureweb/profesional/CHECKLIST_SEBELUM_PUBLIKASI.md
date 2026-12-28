# Checklist Sebelum Publikasi — Rute Cerita

Gunakan daftar centang ini sebelum menyerahkan atau memublikasikan website ke domain produksi.

## 1. Branding & Identitas
- [ ] Nama demo `Rute Cerita` diganti nama bisnis resmi di 12 file HTML & `assets/js/translations.js`.
- [ ] `favicon.svg` dan `assets/icons/emblem.svg` diganti logo asli klien.
- [ ] Warna brand di `assets/css/style.css` sudah sesuai identitas klien.
- [ ] Catatan demo (`brand.demo_note`, `(contoh)`, `demo`) sudah dibersihkan.

## 2. Konten & Bahasa (ID / EN)
- [ ] Seluruh copy profil, tim, destinasi, paket, harga, itinerary, fasilitas, syarat, dan panduan sudah terverifikasi pemilik.
- [ ] Testimoni contoh pada `pages/testimoni.html` dan `index.html` diganti ulasan asli (atau dihapus bila belum ada).
- [ ] Tombol pengalih `ID` dan `EN` diuji pada seluruh 12 halaman dan pilihan bahasa tetap bertahan saat berpindah halaman & reload.
- [ ] Tidak ada teks yang tertinggal dalam bahasa yang salah.

## 3. Aset Visual (Tepat 18 Foto)
- [ ] Seluruh 18 file di `assets/images/` diganti foto resmi berhak pakai milik klien.
- [ ] Tidak ada gambar pecah, kosong, atau distorsi aspek rasio.
- [ ] Gambar `18-og-rute-cerita.jpg` (1200×630) sesuai branding untuk pratinjau media sosial.

## 4. Kontak, Maps & Interaksi
- [ ] Nomor WhatsApp `6281234567890` diganti di seluruh HTML dan `assets/js/main.js`.
- [ ] Email `halo@rutecerita.example`, alamat, dan jam operasional diganti.
- [ ] Embed Google Maps & tautan arah di `pages/privat-grup.html` mengarah ke lokasi resmi.
- [ ] Tautan media sosial diisi URL profil resmi.
- [ ] Menu dropdown desktop, drawer mobile, filter kategori, tab, akordeon FAQ, slider testimoni, lightbox 18 foto, dan validasi formulir sudah diuji.

## 5. SEO & Technical SEO
- [ ] `<title>`, `<meta name="description">`, `<link rel="canonical">`, Open Graph, Twitter Card, `<h1>`, `alt`, dan JSON-LD sudah diperbarui di seluruh 12 HTML (lihat `README_PANDUAN_PENGGANTIAN.md`).
- [ ] `https://GANTI_DENGAN_DOMAIN_FINAL` sudah diganti domain HTTPS final di semua HTML, `sitemap.xml`, dan `robots.txt`.
- [ ] Schema JSON-LD sudah divalidasi di Google Rich Results Test / Schema Validator tanpa rating fiktif.
- [ ] Sitemap didaftarkan ke Google Search Console setelah domain aktif.

## 6. Kualitas, Performa & Keamanan
- [ ] Diuji di layar desktop (1440px), tablet (768px), dan mobile (360–390px) tanpa overflow horizontal.
- [ ] Console browser bersih dari error JavaScript dan tidak ada file 404.
- [ ] HTTPS/SSL aktif dan tidak ada secret/API key tersimpan di frontend.

---
Catatan Penguji / Tanggal: _______________________________________________
