# Checklist Sebelum Publikasi — KotaKita Realty (D067)

## 1. Branding & Kontak
- [ ] Ganti `window.KOTAKITA_CONFIG` di `assets/js/translations.js` (nama brand, WhatsApp, telepon, email, alamat, domain).
- [ ] Perbarui seluruh alamat, telepon, email, dan handle `@kotakitarealty.demo` di header/footer 10 halaman HTML.
- [ ] Perbarui `favicon.svg` dan logo segel monogram `KK` bila nama perusahaan berbeda.

## 2. Data Properti & Legalitas
- [ ] Ganti seluruh 6 listing contoh pada `window.KOTAKITA_PROPERTIES` di `assets/js/translations.js` dan kartu HTML di `index.html` & `pages/katalog.html`.
- [ ] Pastikan harga, luas tanah/bangunan, jumlah kamar, dan status sertifikat (SHM/HGB/SHMSRS/IMB) sudah terverifikasi.
- [ ] Hapus/ganti seluruh label `(Contoh)` / `(Demo)` dan catatan simulasi portofolio.
- [ ] Perbarui progres pembangunan pada `pages/proyek.html` serta gambar denah kerja resmi di `pages/tipe-unit.html`.

## 3. Foto & Media
- [ ] Pastikan tetap berjumlah tepat sesuai kebutuhan proyek (versi paket ini: 14 file JPG unik di `assets/images/`).
- [ ] Ganti foto placeholder dengan dokumentasi properti asli dan pastikan teks `alt` akurat di HTML dan `translations.js` (`img_01_alt`–`img_14_alt`).

## 4. Bilingual (ID / EN)
- [ ] Uji tombol `ID / EN` di setiap halaman.
- [ ] Pastikan setiap teks baru ditambahkan ke `KOTAKITA_I18N.id` dan `KOTAKITA_I18N.en` secara berpasangan.

## 5. SEO & Structured Data
- [ ] Ganti seluruh `<title>`, `<meta name="description">`, `<link rel="canonical">`, Open Graph, Twitter Card, dan JSON-LD di 10 halaman mengikuti `README_PANDUAN_PENGGANTIAN.md`.
- [ ] Ganti domain `https://kotakitarealty-demo.example` di `sitemap.xml` dan `robots.txt`.

## 6. Fungsionalitas & Responsivitas
- [ ] Uji filter ganda di `pages/katalog.html` (Tipe + Lokasi).
- [ ] Uji kalkulator KPR di `index.html` dan `pages/skema.html`.
- [ ] Uji Lightbox 14 foto (klik, panah kiri/kanan, Escape) di `pages/galeri.html`.
- [ ] Uji validasi form & link WhatsApp di `pages/detail-properti.html` dan `pages/lokasi.html`.
- [ ] Uji tampilan di desktop (1440px), tablet (768px), dan HP (375px).
- [ ] Perbarui koordinat peta OpenStreetMap di `pages/lokasi.html`.
