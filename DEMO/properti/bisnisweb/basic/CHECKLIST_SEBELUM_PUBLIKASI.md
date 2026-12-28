# Checklist Sebelum Publikasi — Titik Huni (D043)

Tandai setiap item sebelum mengarahkan domain resmi ke website ini:

## Konten & Data Bisnis
- [ ] Ganti nama brand/badan hukum demo (`PT Titik Huni Nusantara (Demo)`) dengan nama resmi.
- [ ] Ganti alamat kantor/galeri demo (`Jl. Dharmawangsa Raya No. 22`) di footer semua 6 HTML, `pages/profil.html`, JSON-LD, dan `assets/js/translations.js`.
- [ ] Ganti nomor WhatsApp/telepon demo (`+62 813-9876-5432`) dan email demo (`halo@titikhuni.example`).
- [ ] Perbarui seluruh harga indikatif, status ketersediaan (`Tersedia` / `Terbatas` / `Indent`), luas tanah/bangunan, dan informasi sertifikat/PBG di `assets/js/translations.js`.
- [ ] Perbarui persentase progres proyek di `window.TITIK_PROJECTS`.
- [ ] Ganti seluruh denah SVG ilustratif pada `assets/js/main.js` (atau sisipkan gambar denah resmi) jika diperlukan ukuran konstruksi presisi.
- [ ] Hapus label `(Demo)` dan catatan ilustratif setelah seluruh data resmi terverifikasi.

## Aset Foto (Tetap 8 File Lokal)
- [ ] Periksa ulang atau ganti foto `01` s.d. `06` dengan foto proyek asli klien.
- [ ] Ganti `07-courtyard-louvers.jpg` dan `08-garden-window.jpg` (crop editorial detail) dengan foto aktual tambahan jika tersedia.
- [ ] Pastikan teks `alt` pada HTML dan `assets/js/translations.js` menggambarkan foto pengganti dengan akurat.

## SEO & Domain
- [ ] Ganti `https://www.titikhuni.example` menjadi domain HTTPS final di semua 6 file HTML, `robots.txt`, dan `sitemap.xml`.
- [ ] Validasi JSON-LD di `index.html` dan `pages/profil.html` dengan Rich Results Test.
- [ ] Verifikasi `og:image` dapat diakses publik saat dibagikan ke WhatsApp/media sosial.

## Uji Fungsi & Responsif
- [ ] Uji pergantian bahasa `ID | EN` di ke-6 halaman dan pastikan tetap tersimpan saat berpindah halaman.
- [ ] Uji filter tipe **dan** lokasi pada `pages/katalog.html` (termasuk kondisi kosong & tombol Reset Filter).
- [ ] Uji pemilihan properti `?property=...`, validasi error formulir kosong, serta tautan WhatsApp pada `pages/detail-properti.html`.
- [ ] Uji perpindahan tab denah SVG pada `pages/tipe-unit-denah.html`.
- [ ] Uji tampilan pada desktop (`1440px`), tablet, dan HP (`390px`) tanpa overflow horizontal.
