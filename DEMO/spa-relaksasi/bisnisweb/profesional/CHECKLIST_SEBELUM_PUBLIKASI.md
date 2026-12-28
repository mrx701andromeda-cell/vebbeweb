# CHECKLIST SEBELUM PUBLIKASI — Nadi Wellness (D072)

Gunakan daftar ini sebelum menyerahkan atau mempublikasikan website ke domain produksi.

## 1. Branding & Identitas
- [ ] Ganti seluruh nama/identitas demo jika digunakan untuk brand pelanggan berbeda.
- [ ] Pastikan logo monogram SVG & `favicon.svg` tampil tajam di tab browser desktop dan HP.
- [ ] Periksa warna brand (`#3D0E14`, `#F4EFE6`, `#B49253`) di `assets/css/style.css` bila diminta penyesuaian minor.
- [ ] Hapus seluruh kata `Demo`, `Contoh`, `nadiwellness-demo.id`, dan `VEBBEWEB (D072)` dari tampilan publik.

## 2. Konten & Data Bisnis
- [ ] Perbarui profil, sejarah, visi, misi (`pages/tentang.html` & `translations.js`).
- [ ] Verifikasi seluruh nama treatment, durasi, manfaat, kontraindikasi, dan tarif.
- [ ] Ganti 4 profil terapis demo (`pages/terapis.html`) dengan data praktisi asli yang sudah disetujui.
- [ ] Ganti 3 ulasan testimoni demo (`index.html` & `translations.js`) dengan ulasan pelanggan asli.
- [ ] Perbarui jam operasional, promo musiman, dan syarat pembatalan.

## 3. Aset Visual (Batas Konservatif: 14 Foto)
- [ ] Pastikan jumlah foto final tidak melebihi batas paket (14 foto dikonfirmasi; konfirmasi ke pemilik paket jika ingin mengesahkan 16 foto).
- [ ] Ganti 14 file `.webp` di `assets/images/` dengan foto asli/berlisensi komersial sah.
- [ ] Pastikan seluruh foto tampil tanpa broken image, tidak buram, dan terpotong wajar di desktop/tablet/HP.

## 4. Kontak, WhatsApp & Peta
- [ ] Ganti nomor WhatsApp `6281234567890` di `assets/js/translations.js` dan semua file HTML.
- [ ] Ganti email `reservasi@nadiwellness-demo.id` dan alamat demo Kemang Selatan.
- [ ] Perbarui iframe Google Maps & link eksternal pada `index.html` dan `pages/harga.html`.
- [ ] Perbarui tautan Instagram, Facebook, dan TikTok di footer `index.html`.

## 5. Bilingual ID / EN
- [ ] Uji pergantian `ID` ↔ `EN` pada **seluruh 10 halaman**.
- [ ] Pastikan tidak ada teks yang tertinggal dalam bahasa lain pada navigasi, modal, tab, accordion, tabel harga, dan Lightbox.
- [ ] Uji konsistensi bahasa setelah pindah halaman dan reload browser (`localStorage`).

## 6. SEO On-Page & Technical SEO
- [ ] Perbarui `<title>`, `<meta name="description">`, `og:title`, `og:description`, `og:image`, dan `twitter:*` di ke-10 file HTML.
- [ ] Ganti domain `https://nadiwellness-demo.id` pada `<link rel="canonical">`, `og:url`, `sitemap.xml`, `robots.txt`, dan JSON-LD di `index.html`.
- [ ] Perbarui `alt` text seluruh foto agar sesuai foto final pelanggan.
- [ ] Verifikasi JSON-LD `DaySpa` dengan Rich Results Test setelah data asli diisi (jangan masukkan rating/ulasan fiktif).
- [ ] Daftarkan domain ke Google Search Console dan kirim `sitemap.xml`.

## 7. Keamanan, Performa & QA Akhir
- [ ] Pastikan tidak ada API key, password, atau kredensial rahasia di file frontend.
- [ ] Pastikan SSL/HTTPS aktif pada hosting produksi.
- [ ] Uji seluruh 10 halaman pada viewport desktop (1440px), tablet (768px), dan mobile (375px) — pastikan tidak ada *horizontal overflow*.
- [ ] Periksa Console browser untuk memastikan **0 error JavaScript** dan **0 file 404**.
- [ ] Uji modal reservasi, validasi error, ringkasan draf, serta tautan kirim ke WhatsApp.
- [ ] Jelaskan kepada pemilik bisnis bahwa formulir saat ini bersifat *frontend-only* (belum mengirim ke database/email otomatis).

**Catatan QA / Pemeriksa:**
- Diperiksa oleh: _______________________
- Tanggal: _____________________________
- Status rilis: [ ] Siap Publish  [ ] Revisi
