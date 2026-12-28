# Checklist Sebelum Publikasi — Langkah Timur (D053)

Gunakan daftar ini sebelum mengunggah website final pelanggan ke domain produksi.

## 1. Branding & Identitas
- [ ] Nama brand demo **Langkah Timur** telah diganti (atau dipertahankan bila disetujui pelanggan) di seluruh 8 halaman, footer, favicon, dan metadata.
- [ ] Monogram `LT` dan `favicon.svg` telah disesuaikan dengan logo resmi pelanggan.
- [ ] Tidak ada kata `(Demo)`, `(Contoh Klien)`, `(Indikatif)`, atau alamat `langkahtimur-demo.id` yang tersisa.
- Catatan: ________________________________________

## 2. Konten & Data Khusus Kategori Travel
- [ ] Profil operator, visi, misi, dan daftar tim di `pages/tentang.html` sesuai fakta bisnis.
- [ ] Daftar destinasi, musim terbaik, dan aktivitas di `pages/destinasi.html` & `pages/detail-destinasi.html` terverifikasi.
- [ ] Nama paket, durasi, harga, termasuk/tidak termasuk, serta syarat di `pages/paket.html` diperbarui.
- [ ] Rundown harian Hari 01–05 di `pages/detail-paket.html` sesuai operasional lapangan.
- [ ] Spesifikasi armada kapal/kendaraan dan penginapan di `pages/transportasi.html` telah diverifikasi.
- [ ] Testimoni demo di `index.html` telah diganti dengan testimoni asli berizin (atau dihapus bila belum tersedia).
- Catatan: ________________________________________

## 3. Aset Foto (Tepat 12 Foto)
- [ ] Seluruh 12 file di `assets/images/` (`01-*.webp` s.d. `12-*.webp`) diganti foto asli pelanggan / stok berlisensi sah.
- [ ] Jumlah total foto di seluruh website tetap tepat 12 file sesuai kuota paket.
- [ ] Tidak ada gambar pecah, rasio terpotong aneh, atau path rusak.
- Catatan: ________________________________________

## 4. Bilingual (ID & EN)
- [ ] Seluruh teks Bahasa Indonesia di `assets/js/translations.js` telah disesuaikan.
- [ ] Seluruh padanan Bahasa Inggris di `assets/js/translations.js` telah disesuaikan.
- [ ] Pengujian pindah halaman & reload mempertahankan pilihan bahasa.
- [ ] Tidak ada teks tertinggal dalam bahasa yang salah saat berpindah ID ↔ EN.
- Catatan: ________________________________________

## 5. Kontak, Maps & Interaksi
- [ ] Nomor WhatsApp `6281234567890` di `assets/js/main.js` dan semua file HTML diganti nomor resmi.
- [ ] Email `halo@langkahtimur-demo.id` dan alamat Makassar diganti data asli.
- [ ] Google Maps iframe dan tautan Google Maps di `pages/transportasi.html` menunjuk lokasi tepat.
- [ ] Tautan media sosial di footer `index.html` mengarah ke akun aktif.
- [ ] Semua filter, tab lokasi, accordion FAQ/itinerari, lightbox 12 foto, drawer mobile, dan tombol Back to Top diuji.
- [ ] Formulir konsultasi dipahami bersifat frontend-only (atau telah disambungkan ke layanan form eksternal).
- Catatan: ________________________________________

## 6. SEO On-Page & Technical SEO
- [ ] `<title>` unik di seluruh 8 file HTML telah diganti.
- [ ] `<meta name="description">` unik di seluruh 8 file HTML telah diganti.
- [ ] `<link rel="canonical">` menunjuk URL domain final di seluruh 8 halaman.
- [ ] `<meta name="robots" content="index, follow">` aktif untuk halaman produksi.
- [ ] Open Graph (`og:*`) dan Twitter Card (`twitter:*`) diperbarui ke domain & gambar final.
- [ ] JSON-LD (`TravelAgency`, `BreadcrumbList`, `TouristTrip`) diverifikasi dengan data nyata.
- [ ] `sitemap.xml` dan `robots.txt` menggunakan domain final dan tidak memblokir crawling.
- [ ] Tidak ada error console, link 404, atau file tidak terpakai.
- Catatan: ________________________________________

## 7. Keamanan, Performa, Responsivitas & Hosting
- [ ] SSL/HTTPS aktif di domain final dan redirect HTTP → HTTPS berjalan.
- [ ] Tidak ada API key, password, atau token privat di file frontend.
- [ ] Tampilan dicek di HP (~375px), tablet (~768px), laptop (~1280px), dan desktop (1440px+) tanpa overflow horizontal.
- [ ] Pemilik website telah meninjau teks syarat & ketentuan demo.
- [ ] Paket ZIP final diekstrak ulang di folder baru dan diuji.
- Catatan: ________________________________________
