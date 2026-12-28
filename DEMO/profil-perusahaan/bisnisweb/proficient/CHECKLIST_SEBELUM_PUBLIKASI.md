# Checklist Sebelum Publikasi — Nusaforma (D049)

Gunakan daftar periksa ini sebelum menerbitkan website **Nusaforma** ke domain produksi.

## A. Penggantian Identitas & Data Demo
- [ ] Ganti nama badan usaha `PT Nusaforma Ruang Terpadu (Demo)` di `assets/js/translations.js` dan HTML jika berbeda.
- [ ] Ganti nomor WhatsApp demo `6281100000490` di `assets/js/main.js`, `assets/js/translations.js`, serta seluruh 8 file HTML.
- [ ] Ganti email `halo@nusaforma-demo.id`, akun Instagram `@nusaforma.demo`, alamat kantor `Menara Arkadia Lt. 12 (Demo)`, dan jam operasional.
- [ ] Ganti angka pencapaian demo (`42+`, `11 Th`, `96%`), tahun berdiri (`2015`), estimasi biaya `Rp/m²`, nama tim/manajemen, testimoni, serta deskripsi proyek demo dengan data resmi.
- [ ] Verifikasi seluruh 4 teks Q&A FAQ di `pages/keunggulan.html` (HTML, JSON-LD `FAQPage`, dan `translations.js`).

## B. Aset Visual & Hak Pakai
- [ ] Jika ingin mengganti foto, pastikan nama file di `assets/images/` tetap sama (`01-hq-atrium.webp` s.d. `12-lobby-lighting-detail.webp`) agar tidak merusak `src` HTML maupun `PLATES` Lightbox di `main.js`.
- [ ] Periksa ukuran file WebP tetap ringan (<300 KB per foto) dan resolusi tajam di layar Retina.
- [ ] Ganti `favicon.svg` dan SVG logo inline di `<header>` serta `<footer>` seluruh 8 file HTML jika menggunakan logo resmi perusahaan.

## C. Domain, SEO & Metadata
- [ ] Ganti `https://nusaforma-demo.id` dengan domain asli pada seluruh 8 file HTML (`canonical`, `og:url`, `og:image`, `twitter:image`, dan `application/ld+json`).
- [ ] Perbarui seluruh `<loc>` dan `<lastmod>` di `sitemap.xml`, serta baris `Sitemap:` di `robots.txt`.
- [ ] Ikuti langkah rinci di `README_PANDUAN_PENGGANTIAN.md` Bagian 3 untuk setiap blok SEO HTML.
- [ ] Uji pratinjau tautan sosial (OpenGraph/Twitter) dan validasi JSON-LD di Google Rich Results Test.

## D. Pengujian Fungsional & Responsif
- [ ] Uji pergantian bahasa **ID ↔ EN** di semua 8 halaman (pastikan tersimpan saat berpindah halaman dan reload).
- [ ] Uji navigasi desktop, laci menu seluler (*mobile drawer*), tombol **Kembali ke Atas**, dan tombol **WhatsApp**.
- [ ] Uji tab interaktif pada `pages/detail-layanan.html`.
- [ ] Uji accordion FAQ pada `pages/keunggulan.html`.
- [ ] Uji filter kategori & **Lightbox 12 foto** (`ESC`, panah `←`/`→`, tombol tutup) pada `pages/portofolio.html`.
- [ ] Uji peta OpenStreetMap + tautan Google Maps dan validasi formulir frontend-only `#nf-inquiry-form`.
- [ ] Pastikan tampilan rapi tanpa *horizontal overflow* di ukuran layar `375px` (HP), `768px` (tablet), dan `1440px` (desktop).
- [ ] Pastikan tidak ada error pada Console DevTools (`F12`).
