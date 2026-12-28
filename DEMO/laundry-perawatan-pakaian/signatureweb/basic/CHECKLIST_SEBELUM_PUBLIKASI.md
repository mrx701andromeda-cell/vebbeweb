# Checklist Sebelum Publikasi — Serat Studio (D083)

Gunakan daftar periksa ini sebelum mengunggah `SERAT_STUDIO_WEBSITE/` ke hosting produksi:

- [ ] Seluruh placeholder `https://GANTI_DENGAN_DOMAIN_FINAL` sudah diganti domain asli pada:
  - `index.html` dan 7 file di `pages/` (`canonical`, `og:url`, `og:image`, `twitter:image`, dan `JSON-LD`)
  - `sitemap.xml`
  - `robots.txt`
  - `assets/js/translations.js` (`SERAT_CONFIG.domain`)
- [ ] Nomor WhatsApp demo `6281300000083` dan tampilan `+62 813-0000-0083` sudah diganti nomor asli di seluruh halaman HTML dan `assets/js/translations.js`.
- [ ] Email `halo@seratstudio.example` dan alamat `Jl. Senopati No. 42, Jakarta Selatan` sudah diganti data asli.
- [ ] Tarif demo pada `SERAT_PRICE_TABLES` dan `SERAT_SERVICES` di `assets/js/translations.js` sudah disesuaikan dengan daftar harga resmi.
- [ ] Peta Google Maps pada `pages/jemput.html` sudah mengarah ke titik lokasi usaha yang benar.
- [ ] Tombol ganti bahasa `ID` / `EN` sudah diuji di minimal 2 halaman dan pilihan tersimpan saat pindah halaman.
- [ ] Lightbox galeri, filter & pencarian layanan, pergantian lembar Detail Perawatan (`?layanan=...`), estimator harga, akordeon FAQ/Standar, dan validasi formulir jemput sudah diuji di desktop & mobile.
- [ ] Jika memakai gambar baru di `assets/images/`, ukuran file tetap teroptimasi dan rasio landscape/proporsi tetap rapi tanpa terpotong janggal.
- [ ] Sitemap (`https://domain-anda.com/sitemap.xml`) sudah diuji dapat diakses setelah deploy dan didaftarkan ke Google Search Console.
