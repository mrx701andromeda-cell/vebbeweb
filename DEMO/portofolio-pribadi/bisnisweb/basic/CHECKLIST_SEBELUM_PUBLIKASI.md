# Checklist Sebelum Publikasi — Alif Mahendra (D046)

## Branding & Konten
- [ ] Ganti seluruh label contoh `(demo)`, `(Alamat contoh demo)`, dan `Demo portofolio VEBBEWEB D046`.
- [ ] Perbarui nama pemilik, profesi, biografi, riwayat kerja (`pages/tentang.html`), tingkat penguasaan & alat (`pages/keahlian.html`), serta cakupan layanan (`pages/layanan.html`).
- [ ] Ganti keempat studi kasus di `assets/js/translations.js` (`window.ALIF_PROJECTS`) dengan proyek nyata milik pemilik.

## Kontak & Tautan Eksternal
- [ ] Ganti nomor WhatsApp `6281234567890` / `+62 812-3456-7890` di `translations.js` dan seluruh 6 file HTML.
- [ ] Ganti alamat surel `halo@alifmahendra.id` dengan surel aktif.
- [ ] Ganti tautan LinkedIn, Instagram, dan Dribbble demo di footer seluruh halaman.
- [ ] Perbarui iframe peta & tautan Google Maps pada `index.html`.

## Aset Foto (Batas Maksimal 8 Foto)
- [ ] Ganti seluruh 8 foto di `assets/images/` dengan foto asli pemilik dan karya dengan nama file yang sama (atau perbarui seluruh path di HTML & `translations.js`).
- [ ] Pastikan jumlah foto tetap **8 file** (tidak melebihi batas paket).
- [ ] Periksa keterbacaan dan rasio gambar di desktop, tablet, dan ponsel.

## SEO & Domain Final
- [ ] Ganti semua `https://GANTI_DENGAN_DOMAIN_FINAL.com` dengan domain final HTTPS di **6 file HTML**, **`sitemap.xml`**, dan **`robots.txt`**.
- [ ] Perbarui `<title>`, `<meta name="description">`, `og:*`, dan `twitter:*` sesuai potongan verbatim di `README_PANDUAN_PENGGANTIAN.md`.
- [ ] Perbarui JSON-LD `Person` di `index.html` sesuai identitas asli pemilik.
- [ ] Selaraskan blok `meta` (`id` & `en`) di `assets/js/translations.js`.

## Pengujian Fungsional & Responsivitas
- [ ] Uji seluruh link navigasi atas, drawer mobile, breadcrumb, dan footer.
- [ ] Uji pengalih bahasa **ID / EN** di ke-6 halaman dan pastikan pilihan bertahan setelah *refresh*.
- [ ] Uji filter kategori (`Semua`, `Produk Digital`, `Identitas Brand`, `Website Statis`) di `pages/portofolio.html`.
- [ ] Uji perpindahan tab studi kasus dan parameter URL `?case=<id>` di `pages/studi-kasus.html`.
- [ ] Uji akordeon FAQ di `pages/layanan.html`.
- [ ] Uji validasi formulir demo (modal & inline) serta tautan WhatsApp yang dihasilkan.
- [ ] Cek tampilan pada desktop (`≥1280px`), tablet (`~768px`), dan HP (`~390px`) tanpa *horizontal scroll*.
- [ ] Periksa *DevTools Console* untuk memastikan 0 galat JavaScript dan 0 aset 404.

## Catatan Penguji
- Tanggal uji: `____________________`
- Domain final: `____________________`
- Status akhir: `[ ] Siap Publikasi  [ ] Perlu Perbaikan`
