# CHECKLIST SEBELUM PUBLIKASI — Kinetik Rental (D052)

Gunakan daftar periksa ini sebelum website diserahkan kepada klien atau dipublikasikan ke domain final.

## 1. Branding & Identitas
- [ ] Nama brand `Kinetik Rental` / `KINETIK` sudah sesuai (atau sudah diganti seluruhnya bila dipakai klien lain).
- [ ] Logo SVG inline di header & footer 8 halaman serta `favicon.svg` tampil tajam.
- [ ] Tidak ada sisa nama placeholder atau referensi "sepeda motor" di seluruh konten (fokus khusus rental mobil).
- Catatan: ________________________________________

## 2. Konten, Data Armada & Kontak Demo
- [ ] Seluruh 6 unit mobil di `assets/js/translations.js` (`KINETIK_FLEET`) sudah sesuai armada asli (nama, tahun, transmisi, kapasitas, fitur, tarif).
- [ ] Seluruh keterangan `(Demo)` / `(Contoh)` telah diperiksa dan diganti dengan data resmi pelanggan.
- [ ] Testimoni contoh di `index.html` dan `translations.js` telah diganti dengan ulasan pelanggan asli yang dapat dipertanggungjawabkan.
- [ ] Nomor WhatsApp `6281200000520`, telepon `+62 812-0000-0520`, dan email `halo@kinetikrental.example` sudah diganti.
- [ ] Alamat pool utama dan jam operasional sudah akurat.
- [ ] URL Google Maps embed dan tautan Google Maps di `pages/antar-jemput.html` dan `pages/panduan-penyewaan.html` menunjuk ke lokasi asli.
- [ ] URL Instagram, TikTok, dan LinkedIn sudah diganti ke akun resmi (atau dihapus jika tidak digunakan).
- Catatan: ________________________________________

## 3. Aset Visual (Tepat 12 Foto WebP)
- [ ] Folder `assets/images/` berisi tepat 12 file `.webp` sesuai kuota paket.
- [ ] Seluruh foto milik pelanggan atau berlisensi komersial sah (tidak ada foto demo tanpa izin).
- [ ] Semua gambar terbuka tanpa error (tidak ada broken image atau 404).
- [ ] Teks alternatif (`alt`) setiap gambar sesuai isi visual asli.
- Catatan: ________________________________________

## 4. Bilingual (ID / EN)
- [ ] Bahasa default saat pertama kali dibuka adalah Bahasa Indonesia (`ID`).
- [ ] Klik tombol `EN` menerjemahkan seluruh 8 halaman tanpa ada teks Indonesia yang tertinggal.
- [ ] Pilihan bahasa tetap tersimpan saat berpindah halaman dan setelah refresh.
- [ ] Tidak ada teks yang memotong layout atau menyebabkan overflow horizontal di kedua bahasa.
- Catatan: ________________________________________

## 5. Fitur & Interaksi Frontend
- [ ] Navigasi desktop & mobile drawer berfungsi di semua 8 halaman dan menandai halaman aktif.
- [ ] Vertical storytelling rail di `index.html` berpindah lancar dan menyorot bab aktif.
- [ ] Filter kategori & mode layanan di `pages/katalog.html` menampilkan unit yang tepat.
- [ ] Halaman `pages/detail-kendaraan.html?unit=...` mengganti unit, foto utama/detail, dan kalkulator estimasi dengan benar.
- [ ] Galeri Lightbox mendukung klik buka, tombol Sebelumnya/Berikutnya, Tutup, dan keyboard (Esc/Arrow).
- [ ] FAQ Accordion membuka/menutup dengan lancar di `pages/panduan-penyewaan.html`.
- [ ] Formulir cek ketersediaan memvalidasi input kosong/tidak valid dan membangun pesan WhatsApp yang benar.
- [ ] Tombol Back to Top dan tombol floating WhatsApp bekerja di semua halaman.
- Catatan: ________________________________________

## 6. SEO On-Page & Technical SEO
- [ ] `<title>` dan `<meta name="description">` unik untuk setiap 8 halaman.
- [ ] Domain `https://kinetikrental.example` sudah diganti dengan domain final di `<link rel="canonical">`, `og:url`, `og:image`, `twitter:image`, dan JSON-LD di seluruh 8 file HTML.
- [ ] `sitemap.xml` berisi tepat 8 URL final dengan domain yang benar.
- [ ] `robots.txt` mengarah ke URL `sitemap.xml` final dan tidak memblokir halaman penting.
- [ ] Struktur heading memiliki tepat satu `<h1>` per halaman dengan hierarki `<h2>` -> `<h3>` rapi.
- [ ] JSON-LD divalidasi dengan Google Rich Results Test / Schema Markup Validator.
- [ ] (Opsional pasca-live) Properti domain diverifikasi di Google Search Console dan `sitemap.xml` dikirim.
- Catatan: ________________________________________

## 7. Keamanan, Performa, Responsivitas & Hosting
- [ ] Tidak ada kunci API privat, password, atau secret key tersimpan di file frontend.
- [ ] Hosting mendukung HTTPS/SSL dan redirect HTTP -> HTTPS aktif.
- [ ] Tidak ada error di Browser DevTools Console.
- [ ] Tampilan rapi tanpa overflow horizontal pada desktop (1440px), laptop (1280px), tablet (768px), dan HP (390px).
- [ ] Catatan legal/syarat penyewaan telah ditinjau dan disetujui pemilik bisnis.
- Catatan: ________________________________________
