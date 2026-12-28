# CHECKLIST SEBELUM PUBLIKASI — SAGARA PROPERTI (D091)

Gunakan daftar ini untuk memeriksa kesiapan website sebelum diserahkan kepada klien atau dipublikasikan ke domain produksi.

## 1. Branding & Identitas
- [ ] Nama brand, tagline, dan nama legal perusahaan sesuai dokumen resmi pelanggan.
- [ ] Logo monogram/wordmark SVG pada `<header>` dan `<footer>` sudah sesuai identitas klien.
- [ ] `favicon.svg` tampil dengan benar di tab browser.
- [ ] Tidak ada sisa teks demo (`(Data Demo)`, `(Contoh Demo)`, `(Demo)`, `sagaraproperti-demo.id`, `6281234567890`).

## 2. Konten & Data Kategori Properti
- [ ] Seluruh 6 listing di `assets/js/translations.js` (`SAGARA_PROPERTIES`) telah diperbarui dengan nama, harga, luas tanah/bangunan, kamar, status ketersediaan, dan legalitas terverifikasi.
- [ ] Tidak ada klaim fasilitas, sertifikasi, progres konstruksi, atau testimoni fiktif yang dipublikasikan sebagai fakta.
- [ ] Waktu tempuh dan daftar fasilitas sekitar di `pages/lokasi-akses.html` telah diverifikasi lapangan.
- [ ] Simulasi skema pembayaran & bunga KPR pada `pages/skema-pembelian.html` diberi catatan bahwa angka bersifat indikatif.

## 3. Foto, Denah & Aset (Batas Tepat 14 Aset)
- [ ] Total file gambar di `assets/images/` tetap **14 file** (tidak melebihi kuota paket).
- [ ] Seluruh foto render/demo (`01`–`06`) dan diagram/denah (`07`–`14`) telah diganti atau disetujui klien beserta hak pakai/lisensinya.
- [ ] Tidak ada gambar rusak (`broken image`), terpotong aneh, atau memiliki teks `alt` yang kosong/keliru.

## 4. Bilingual (Bahasa Indonesia & Inggris)
- [ ] Tombol `ID` dan `EN` diuji pada **seluruh 10 halaman HTML**.
- [ ] Tidak ada label, tombol, placeholder, pesan error form, atau caption galeri yang tertinggal dalam bahasa lain.
- [ ] Preferensi bahasa tetap bertahan setelah halaman dimuat ulang dan saat berpindah halaman.

## 5. Kontak, Peta & Integrasi
- [ ] Nomor WhatsApp `6281234567890` telah diganti di `assets/js/translations.js` dan fallback link di 10 file HTML.
- [ ] Embed Google Maps & koordinat di `pages/lokasi-akses.html` mengarah ke lokasi kantor pemasaran/proyek sebenarnya.
- [ ] Tautan Instagram, YouTube, LinkedIn, alamat, jam operasional, dan email sudah valid.
- [ ] Pemilik website memahami bahwa formulir kunjungan masih **frontend-only** (validasi + handoff WhatsApp) hingga dihubungkan ke layanan email/backend.

## 6. SEO On-Page & Technical SEO
- [ ] Semua placeholder `GANTI_DENGAN_DOMAIN_FINAL` telah diganti di 10 file HTML (`canonical`, `og:url`, `og:image`, `twitter:image`, JSON-LD `url`/`image`).
- [ ] `sitemap.xml` dan `robots.txt` sudah memakai domain final HTTPS.
- [ ] Setiap halaman memiliki tepat 1 `<h1>` utama, `<title>` unik, dan `<meta name="description">` unik.
- [ ] JSON-LD `RealEstateAgent` di `index.html` sudah diisi data aktual dan divalidasi dengan Google Rich Results Test.
- [ ] Meta robots tetap `index, follow` pada halaman produksi.

## 7. Kualitas Visual, Responsivitas & Keamanan
- [ ] Diuji pada ukuran desktop (`1440px`), tablet (`768px`), dan ponsel (`390px`) tanpa horizontal overflow.
- [ ] Seluruh navigasi, dropdown filter, tab unit/skema, slider testimoni, accordion FAQ, Lightbox galeri, dan tombol Back to Top bekerja tanpa error di Console browser.
- [ ] Sertifikat SSL/HTTPS aktif pada domain produksi dan HTTP diarahkan otomatis ke HTTPS.
- [ ] Tidak ada password, token privat, atau API key rahasia yang disimpan di file frontend.

---

**Catatan Audit Tambahan:**
- Tanggal pemeriksaan: `___________________`
- Diperiksa oleh: `___________________`
- Catatan revisi minor tersisa (maks. 6x): `___________________`
