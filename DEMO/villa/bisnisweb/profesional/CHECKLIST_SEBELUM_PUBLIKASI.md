# Checklist Sebelum Publikasi — Awan Teduh Villa (D066)

Centang (`[x]`) setiap item setelah diperiksa dan diisi dengan data resmi pelanggan.

## 1. Branding & Konten
- [ ] Nama brand, deskripsi, dan identitas **Awan Teduh Villa** sudah sesuai pemilik asli. _(Catatan: ...)_
- [ ] Seluruh label `(demo)` / `(contoh)` / data fiktif sudah diganti atau dihapus. _(Catatan: ...)_
- [ ] Tarif 4 tipe unit dan 3 paket menginap sudah diverifikasi pemilik. _(Catatan: ...)_
- [ ] Teks testimoni diganti dengan ulasan nyata pelanggan (atau disembunyikan bila belum ada). _(Catatan: ...)_
- [ ] Ketentuan check-in, check-out, deposit, pembatalan, dan hewan peliharaan sudah disetujui pemilik. _(Catatan: ...)_

## 2. Kontak, Lokasi & Media Sosial
- [ ] Nomor WhatsApp `6281234567890` sudah diganti di `assets/js/main.js` dan seluruh file HTML. _(Catatan: ...)_
- [ ] Email `reservasi@awanteduhvilla.example`, telepon `+62 812-3456-7890`, dan alamat demo sudah diganti. _(Catatan: ...)_
- [ ] Embed peta di `pages/lokasi-atraksi.html` sudah menunjuk titik lokasi asli. _(Catatan: ...)_
- [ ] Tautan Instagram dan media sosial resmi sudah diperbarui. _(Catatan: ...)_

## 3. Aset Visual (14 File)
- [ ] 6 foto JPG (`at-01` s.d. `at-06`) sudah diganti foto resmi villa atau diverifikasi izin pakainya. _(Catatan: ...)_
- [ ] 8 ilustrasi denah/diagram SVG (`at-07` s.d. `at-14`) sudah sesuai ukuran dan kondisi asli properti. _(Catatan: ...)_
- [ ] `favicon.svg` tampil benar di tab browser. _(Catatan: ...)_
- [ ] Tidak ada gambar kosong, buram, atau terpotong di desktop/tablet/HP. _(Catatan: ...)_

## 4. Bilingual (ID / EN)
- [ ] Semua 326 kunci teks di `assets/js/translations.js` sudah diperbarui untuk **kedua bahasa**. _(Catatan: ...)_
- [ ] Pilihan bahasa tersimpan saat berpindah antar 10 halaman dan saat reload. _(Catatan: ...)_
- [ ] Tidak ada teks bahasa campur atau overflow tombol saat mode `EN` aktif. _(Catatan: ...)_

## 5. SEO & Teknis
- [ ] Semua `GANTI_DENGAN_DOMAIN_FINAL` sudah diganti di 10 HTML, `sitemap.xml`, dan `robots.txt`. _(Catatan: ...)_
- [ ] Setiap halaman memiliki `<title>`, `<meta name="description">`, `canonical`, `og:*`, `twitter:*`, dan 1 `<h1>`. _(Catatan: ...)_
- [ ] Data JSON-LD `LodgingBusiness` di setiap halaman sudah memakai alamat, telepon, email, dan URL final. _(Catatan: ...)_
- [ ] Validasi schema (Rich Results Test) dan submit `sitemap.xml` ke Search Console dilakukan setelah domain aktif. _(Catatan: ...)_

## 6. Interaksi, Responsivitas & Keamanan
- [ ] Menu desktop, dropdown `Lainnya`, dan drawer mobile berfungsi di semua halaman. _(Catatan: ...)_
- [ ] Filter unit (`tipe-villa.html`), tabs denah (`detail-unit.html`), filter & lightbox galeri (`galeri-villa.html`), slider, accordion, dan form (`lokasi-atraksi.html`) berfungsi tanpa error di Console. _(Catatan: ...)_
- [ ] Tidak ada horizontal overflow pada ukuran layar HP (375px), tablet (768px), laptop (1280px), dan desktop (1440px). _(Catatan: ...)_
- [ ] Tidak ada kredensial/API key rahasia di file frontend. _(Catatan: ...)_
- [ ] Hosting menggunakan HTTPS/SSL aktif. _(Catatan: ...)_
