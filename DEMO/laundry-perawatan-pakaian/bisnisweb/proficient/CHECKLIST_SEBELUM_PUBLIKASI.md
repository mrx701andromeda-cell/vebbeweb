# Checklist Sebelum Publikasi — Rapi Kembali (D059)

Gunakan daftar ini sebelum memublikasikan website ke domain produksi.

## Konten & Legalitas Bisnis
- [ ] Ganti seluruh data demo (`Rapi Kembali`, alamat Tebet demo, `+62 815-0000-0590`, `halo@rapikembali.example`).
- [ ] Perbarui tarif reguler, ekspres, minimum order, dan zona ongkir pada `assets/js/translations.js` (ID & EN).
- [ ] Hapus label `(Demo)` / `(data demonstrasi)` pada footer, tabel zona, dan form pickup setelah data asli terpasang.
- [ ] Pastikan foto di `assets/images/` diganti dengan dokumentasi asli workshop jika diperlukan, tetap tepat **12 file `.webp`** dengan nama yang sama agar tautan tidak rusak.

## SEO & Metadata (8 Halaman HTML + Root)
- [ ] Ganti domain `https://rapikembali.example` dengan domain produksi HTTPS di seluruh `<link rel="canonical">`, `og:url`, `og:image`, `twitter:image`, dan `JSON-LD`.
- [ ] Perbarui `robots.txt` dan `sitemap.xml` ke domain produksi.
- [ ] Periksa kecocokan `<title>` dan `<meta name="description">` pada ke-8 file HTML maupun di `RAPI_I18N.id.meta` / `RAPI_I18N.en.meta`.
- [ ] Pastikan seluruh halaman memiliki tepat **1 tag `<h1>`**.
- [ ] Validasi JSON-LD (termasuk `FAQPage` di `standar-penanganan.html`) melalui Google Rich Results Test.

## Fungsionalitas & Tampilan
- [ ] Uji saklar bahasa **ID / EN** di ke-8 halaman dan pastikan pilihan tetap bertahan saat berpindah halaman.
- [ ] Uji filter kategori di `pages/layanan.html`.
- [ ] Uji penggantian layanan, toggle foto utama/detail, kalkulator biaya, dan tombol WA di `pages/detail-perawatan.html`.
- [ ] Uji modal Lightbox 12 foto (klik + tombol panah + Escape) di `index.html`.
- [ ] Uji validasi form kosong, validasi sukses, dan tautan WhatsApp di `pages/pickup-delivery.html`.
- [ ] Uji buka/tutup FAQ Accordion di `pages/standar-penanganan.html`.
- [ ] Periksa Google Maps embed mengarah ke koordinat workshop yang benar.
- [ ] Uji responsivitas di Desktop (1440px), Tablet (768px), dan HP (390px) termasuk menu drawer seluler.
