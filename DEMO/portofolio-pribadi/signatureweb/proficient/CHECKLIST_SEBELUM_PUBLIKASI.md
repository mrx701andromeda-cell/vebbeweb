# CHECKLIST SEBELUM PUBLIKASI — Rafi Wiratama

Gunakan daftar periksa ini sebelum mengunggah website ke domain produksi.

## 1. Branding & Identitas
- [ ] Ganti nama brand / monogram `RW` (jika nama pelanggan berbeda) di `favicon.svg`, `assets/icons/mark-rw.svg`, header, dan footer seluruh 10 halaman.
- [ ] Hapus seluruh kata `demo`, `contoh`, dan alamat email `@rafiwiratama.demo`.
- [ ] Pastikan warna tema (`--bg-teal`, `--accent-clay`, `--bg-cream`) sesuai identitas final di `assets/css/style.css`.

## 2. Konten, Data Kategori & Bilingual
- [ ] Periksa dan perbarui biografi, riwayat pengalaman kerja, pendidikan, sertifikasi, dan daftar klien pada kedua bahasa di `assets/js/translations.js` **serta** teks default di seluruh file HTML.
- [ ] Ganti harga paket kolaborasi demo di `index.html` dan `translations.js`.
- [ ] Periksa testimoni agar hanya menampilkan ulasan asli yang sudah disetujui narasumber.
- [ ] Uji pengalih `ID / EN` di setiap halaman (01–10) untuk memastikan tidak ada teks yang tertinggal dalam bahasa lain.

## 3. Foto & Aset Visual (Batas Paket: Tepat 14 Foto)
- [ ] Ganti 14 file WebP di `assets/images/` sesuai tabel pemetaan di `README_PANDUAN_PENGGANTIAN.md`.
- [ ] Pastikan jumlah foto tetap 14 (tidak melebihi kuota paket) dan rasio aspeknya selaras agar tidak terpotong.
- [ ] Pastikan semua foto memiliki lisensi komersial sah atau milik pribadi pelanggan.
- [ ] Perbarui seluruh `alt` text deskriptif di HTML dan `translations.js`.

## 4. Kontak, Tautan & Integrasi
- [ ] Ganti nomor WhatsApp `6281288904410` di `assets/js/main.js` dan semua file HTML.
- [ ] Ganti alamat email `halo@rafiwiratama.demo` dan alamat fisik studio Kemang demo.
- [ ] Perbarui URL `<iframe>` Google Maps di `pages/tentang.html` dan `pages/klien-kolaborasi.html`.
- [ ] Ganti tautan media sosial (Instagram, LinkedIn, Behance) di footer `index.html`.
- [ ] Hubungkan formulir brief proyek di `pages/klien-kolaborasi.html` ke layanan penerima email aktif (atau cantumkan jelas bahwa kontak dialihkan ke WhatsApp).

## 5. SEO On-Page & Technical SEO
- [ ] Ganti seluruh domain placeholder `https://rafiwiratama.demo` pada `<link rel="canonical">`, `og:url`, `og:image`, `twitter:image`, dan JSON-LD.
- [ ] Periksa `<title>` dan `<meta name="description">` unik untuk masing-masing 10 halaman.
- [ ] Perbarui `sitemap.xml` dan `robots.txt` ke domain final.
- [ ] Validasi JSON-LD pada `index.html`, `pages/tentang.html`, dan `pages/studi-kasus.html` menggunakan Rich Results Test.
- [ ] Daftarkan properti domain di Google Search Console dan kirim `sitemap.xml` setelah website live.

## 6. QA Visual, Performa & Keamanan
- [ ] Uji tampilan di desktop (1440px), tablet (768px), dan ponsel (375px–390px) — tidak ada overflow horizontal.
- [ ] Uji seluruh tautan internal antar 10 halaman (tidak ada error 404).
- [ ] Uji dropdown `Lainnya`, drawer mobile, Filter Portofolio, Lightbox (`ESC` + panah), Tabs, Slider, dan FAQ Accordion.
- [ ] Pastikan Console browser bersih dari error JavaScript.
- [ ] Pastikan hosting mengaktifkan HTTPS/SSL dan redirect dari HTTP ke HTTPS.

**Catatan Pemeriksaan:**
- Diperiksa oleh: ______________________
- Tanggal: ______________________
- Domain Final: ______________________
