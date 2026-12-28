# Checklist Sebelum Publikasi — Lembayung Villa

Gunakan daftar periksa ini sebelum mengunggah paket `LEMBAYUNG_VILLA_WEBSITE` ke hosting produksi.

## A. Identitas, Kontak, & Data Bisnis
- [ ] Ganti nama demo `Lembayung Villa` (jika menggunakan merek lain) pada seluruh 8 halaman HTML, `favicon.svg`, `translations.js`, dan dokumentasi.
- [ ] Ganti nomor WhatsApp demo `6281200000780` / `+62 812-0000-0780 (Contoh)` di `assets/js/translations.js` serta di seluruh footer/FAB 8 halaman HTML.
- [ ] Ganti email demo `reservasi@lembayungvilla.example` di semua halaman HTML dan `translations.js`.
- [ ] Ganti alamat demo `Jl. Sayan Ridge No. 19, Ubud, Gianyar, Bali 80571` dan embed Google Maps pada `pages/tentang-villa.html`.
- [ ] Perbarui seluruh tarif unit (`LV-01` s.d. `LV-04`), tarif paket, dan tarif layanan tambahan dengan harga resmi; hapus penanda `(demo)` / `(indikatif demo)` / `(Contoh)`.

## B. Aset Foto & Integritas Jumlah
- [ ] Pastikan 10 foto di `assets/images/` sudah diganti dengan foto asli properti (nama file tetap sama atau perbarui juga atribut `src`, `data-lightbox-src`, `og:image`, `twitter:image`, JSON-LD, dan `translations.js`).
- [ ] Optimalkan foto ke format JPEG progresif (`<= 1280px` atau WebP sesuai kebutuhan hosting) agar ukuran file ringan.
- [ ] Verifikasi setiap foto memiliki teks `alt` yang akurat dalam Bahasa Indonesia dan Inggris (`translations.js`).

## C. SEO & Domain Produksi
- [ ] Ganti seluruh URL placeholder `https://lembayungvilla.example` di `<link rel="canonical">`, `og:url`, `og:image`, `twitter:image`, dan skema JSON-LD (`index.html`).
- [ ] Perbarui `robots.txt` dan `sitemap.xml` dengan domain HTTPS produksi.
- [ ] Periksa ulang `<title>`, `<meta name="description">`, dan satu `<h1>` unik di setiap halaman HTML.
- [ ] Validasi skema `LodgingBusiness` JSON-LD di `index.html` menggunakan Rich Results Test setelah tayang.

## D. Pengujian Fungsional & Responsif
- [ ] Uji navigasi rel kiri di desktop (`>= 961px`) serta menu drawer di tablet/HP (`<= 960px`).
- [ ] Uji sakelar bahasa `ID / EN` di setiap halaman dan pastikan pilihan bertahan setelah refresh.
- [ ] Uji filter unit di `pages/tipe-villa.html` (`Semua Unit`, `1–2 Kamar`, `3–4 Kamar`).
- [ ] Uji switcher unit dinamis di `pages/detail-unit.html?id=LV-01` s.d. `LV-04` dan tombol `Tanyakan Tanggal Unit Ini`.
- [ ] Uji tab di `pages/pengalaman-menginap.html`, akordeon FAQ di `pages/layanan-tambahan.html`, dan modal Lightbox foto (`Esc` untuk menutup).
- [ ] Uji validasi formulir `#lv-inquiry-form` di `pages/paket-penawaran.html` dan pastikan tautan draf WhatsApp menuju nomor yang benar.
- [ ] Pastikan tidak ada tautan rusak (`404`), kesalahan konsol JavaScript, atau teks `overflow` pada layar `375px`, `768px`, dan `1440px`.
