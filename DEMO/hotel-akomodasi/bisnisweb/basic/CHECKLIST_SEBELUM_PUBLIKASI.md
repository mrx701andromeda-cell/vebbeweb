# CHECKLIST SEBELUM PUBLIKASI — Avara Boutique

Gunakan daftar periksa ini sebelum website diserahkan atau dipublikasikan ke domain final pelanggan.

## 1. Branding & Identitas
- [ ] Nama brand demo sudah diverifikasi / diganti sesuai nama resmi pelanggan (`Avara Boutique` atau nama klien).
- [ ] Monogram SVG di `<header>`, `<footer>`, dan `favicon.svg` sesuai identitas brand final.
- [ ] Warna utama (`--accent-terracotta`, `--bg-sand`, `--bg-olive`) sudah disetujui pemilik.
- [ ] Tidak ada nama brand demo lain atau teks contoh yang tertinggal di seluruh 6 halaman.

## 2. Konten & Data Khusus Hotel
- [ ] Cerita properti, visi, misi, dan nilai layanan di `pages/tentang.html` sudah sesuai fakta resmi hotel.
- [ ] Daftar 4 kategori kamar, luas (m²), kapasitas, lantai, konfigurasi tempat tidur, fasilitas, dan harga per malam sudah dikonfirmasi di `assets/js/translations.js`.
- [ ] Kebijakan check-in/out, pembatalan, anak, tempat tidur tambahan, merokok, dan hewan peliharaan sudah disetujui manajemen.
- [ ] Daftar menu, deskripsi bahan, alergen, harga, dan jam operasional Senja Dining sudah diperbarui.
- [ ] Ulasan tamu contoh (`Nadia Larasati`, `Daniel Hendrawan`) sudah diganti dengan ulasan nyata yang diizinkan atau dihapus bila belum tersedia.
- [ ] Penawaran musiman (`Jeda Dua Malam`, `Meja Senja untuk Berdua`, `Menginap Tenang di Selatan`) sudah disesuaikan atau diperbarui.

## 3. Foto & Aset Visual (Tepat 8 Foto)
- [ ] Ke-8 file di `assets/images/` telah diganti dengan foto asli berhak pakai resmi milik hotel (atau lisensi terverifikasi).
- [ ] Jumlah total foto tetap tepat **8 file** sesuai batas paket (atau telah disepakati revisi kuota).
- [ ] Tidak ada foto buram, terpotong janggal, atau menampilkan merek hotel lain.
- [ ] Semua gambar tampil utuh tanpa ikon *broken image*.
- [ ] Semua `alt` text sudah akurat menggambarkan foto final dalam ID dan EN.

## 4. Kontak, Maps & Media Sosial
- [ ] Nomor WhatsApp `6281234567890` sudah diganti di `assets/js/translations.js` dan seluruh 6 file HTML.
- [ ] Email `reservations@avaraboutique.example` sudah diganti email aktif hotel.
- [ ] Alamat lengkap & embed Google Maps di `pages/tentang.html` sudah mengarah ke titik lokasi hotel sebenarnya.
- [ ] Tautan Instagram dan Facebook sudah mengarah ke akun resmi hotel.

## 5. Bilingual (ID / EN)
- [ ] Bahasa default (`id`) tampil benar pada saat pertama kali website dibuka.
- [ ] Pengalih bahasa `ID | EN` bekerja di seluruh 6 halaman dan pilihan tersimpan saat berpindah halaman / reload.
- [ ] Tidak ada kalimat Indonesia tertinggal saat mode `EN` aktif, dan sebaliknya.
- [ ] Panjang teks Inggris tidak menyebabkan tombol terpotong atau *horizontal overflow*.

## 6. Fitur & Responsivitas
- [ ] Navigasi utama (6 link) menandai halaman aktif dengan benar di semua halaman.
- [ ] Menu drawer mobile terbuka/tertutup lancar (termasuk tombol ESC) di HP/tablet.
- [ ] *Vertical storytelling rail* di `index.html` menyorot bab saat menggulir di desktop.
- [ ] Filter kategori kamar (`pages/tipe-kamar.html`) dan switcher detail kamar (`pages/detail-kamar.html?room=...`) berfungsi.
- [ ] Tab kategori menu restoran (`pages/restoran-dining.html`) berfungsi.
- [ ] Accordion kebijakan menginap berfungsi.
- [ ] Formulir pertanyaan reservasi memvalidasi input kosong/salah, lalu menghasilkan ringkasan & tautan WhatsApp.
- [ ] Tombol Kembali ke Atas (`back-to-top`) tampil saat menggulir dan berfungsi.
- [ ] Tampilan rapi tanpa overflow horizontal pada desktop (1440px), tablet (768px), dan HP (390px).

## 7. SEO On-Page & Technical SEO
- [ ] `<title>` dan `<meta name="description">` unik sudah diperbarui pada seluruh 6 halaman HTML (serta `meta.*.title` / `meta.*.desc` di `translations.js`).
- [ ] Seluruh `<link rel="canonical">`, `og:url`, `og:image`, `twitter:image` sudah memakai domain final HTTPS (bukan `.example`).
- [ ] Struktur heading memiliki tepat 1 `<h1>` per halaman dengan hierarki `<h2>`/`<h3>` logis.
- [ ] JSON-LD `Hotel` (`index.html`) dan `Restaurant` (`pages/restoran-dining.html`) sudah memakai data resmi hotel.
- [ ] `sitemap.xml` dan `robots.txt` sudah memakai domain final HTTPS.
- [ ] (Opsional) Google Search Console diverifikasi & `sitemap.xml` dikirim oleh pemilik domain.

## 8. Keamanan, Performa, Domain & Hosting
- [ ] Tidak ada API key, token privat, atau kredensial rahasia di file frontend.
- [ ] Hosting menggunakan HTTPS/SSL aktif dengan redirect dari HTTP ke HTTPS.
- [ ] Seluruh URL eksternal (`target="_blank"`) memakai `rel="noopener noreferrer"`.
- [ ] Pemeriksaan Console browser bersih dari error JavaScript dan file 404.
- [ ] Tidak ada folder sementara (`node_modules`, `tests/`, `.playwright-cli/`, file backup) di dalam paket unggahan hosting/ZIP final.

## Catatan Penguji / Tanggal Serah Terima
- **Tanggal QA**: ______________________
- **Diperiksa oleh**: ______________________
- **Domain Final**: ______________________
- **Catatan Tambahan**: ________________________________________________
