# Checklist Sebelum Publikasi — Omah Svarna (D099)

Gunakan daftar periksa ini sebelum menerbitkan website ke domain resmi.

## Identitas & Kontak
- [ ] Ganti alamat `Jl. Sudirman Arsitektural No. 99` dengan alamat resmi hotel di seluruh 12 halaman HTML.
- [ ] Ganti nomor telepon `+62 274 555 0990` dan email `halo@omahsvarna-demo.example`.
- [ ] Ganti variabel `WA_NUMBER` di `assets/js/main.js` (format internasional tanpa tanda `+`, mis. `6281234567890`).
- [ ] Ganti `href="https://wa.me/6281200000990"` pada tombol melayang WhatsApp di seluruh 12 file HTML.

## SEO & Domain
- [ ] Ganti domain `https://omahsvarna-demo.example` di `<link rel="canonical">`, `og:url`, `og:image`, `twitter:image`, dan JSON-LD pada seluruh 12 HTML.
- [ ] Perbarui domain di `robots.txt` dan `sitemap.xml` (lihat `README_PANDUAN_PENGGANTIAN.md`).
- [ ] Verifikasi `<title>` dan `<meta name="description">` unik untuk setiap halaman (termasuk kamus `OS_TRANSLATIONS.meta` di `assets/js/translations.js`).

## Konten Bisnis & Demo
- [ ] Perbarui tarif kamar contoh, harga menu restoran, dan ketentuan paket menginap.
- [ ] Ganti kode voucher demo (`SVARNA15`, `KOPIPAGI`, `STAY5X`) dan periode berlakunya.
- [ ] Ganti seluruh ulasan tamu demo dengan testimoni tamu yang terverifikasi.
- [ ] Ganti 18 foto WebP di `assets/images/` menggunakan nama file yang sama bila memakai foto asli properti.
- [ ] Hapus catatan "Status Demo" setelah integrasi data asli selesai.

## Pengujian Teknis
- [ ] Uji tampilan di desktop (`1440px`), tablet (`768px`), dan HP (`390px`) — pastikan tidak ada scroll horizontal.
- [ ] Uji tombol bahasa `ID / EN` di beberapa halaman dan pastikan pilihan tersimpan saat berpindah halaman.
- [ ] Uji filter kamar, tab `detail-kamar.html`, tab menu restoran, Lightbox 18 foto, FAQ, dan salin voucher.
- [ ] Hubungkan formulir reservasi di `pages/panduan-menginap.html` ke email/CRM/booking engine resmi.
