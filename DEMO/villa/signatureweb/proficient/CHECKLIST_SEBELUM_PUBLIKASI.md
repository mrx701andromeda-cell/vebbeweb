# CHECKLIST_SEBELUM_PUBLIKASI — Telaga House (D090)

Gunakan daftar periksa ini sebelum mempublikasikan website ke domain produksi.

## Branding & Identitas
- [ ] Seluruh nama demo `Telaga House` telah diganti (header, footer, judul tab, body, metadata, JSON-LD, `translations.js`).
- [ ] `assets/icons/brand-mark.svg` dan `favicon.svg` sudah memakai logo resmi pelanggan.
- [ ] Warna dan tipografi sesuai panduan merek pelanggan.

## Konten & Data Kategori Villa
- [ ] Cerita properti, visi, misi, dan fakta kunci pada `pages/tentang.html` telah diverifikasi.
- [ ] Tipe unit, jumlah kamar, kapasitas, luas, dan fasilitas di `pages/tipe-unit.html` & `pages/detail-unit.html` akurat.
- [ ] Harga paket dan tarif layanan tambahan sudah sesuai tarif resmi (bukan tarif contoh demo).
- [ ] Testimoni tamu merupakan ulasan asli yang disetujui untuk ditampilkan.
- [ ] Kebijakan check-in/out, parkir, anak-anak, dan pembatalan sudah disetujui pemilik villa.

## Foto & Aset (Maksimal 14 Foto)
- [ ] Seluruh 14 file di `assets/images/` telah diganti dengan foto properti resmi berlisensi sah.
- [ ] Tidak ada gambar pecah, rasio terpotong janggal, atau file tidak terpakai.
- [ ] Semua `alt` text di 10 HTML & `translations.js` mendeskripsikan foto final.

## Kontak, Peta & Fitur
- [ ] Nomor WhatsApp `6281200000090` sudah diganti di semua halaman, footer, dan `assets/js/main.js`.
- [ ] Alamat email, alamat jalan, dan tautan sosial media sudah aktif & diuji.
- [ ] Iframe peta dan tautan Google Maps menunjuk titik koordinat properti yang benar.
- [ ] Formulir di `pages/lokasi-atraksi.html` telah diuji (validasi + ringkasan + tombol WhatsApp).
- [ ] Galeri 14 foto, filter kategori, dan Lightbox (Next/Prev/Escape) bekerja tanpa error.

## Bilingual (ID & EN)
- [ ] Seluruh 10 halaman telah diuji dalam mode Bahasa Indonesia dan Bahasa Inggris.
- [ ] Tidak ada teks yang tertinggal dalam bahasa yang salah saat berpindah halaman.
- [ ] `localStorage` mempertahankan bahasa pilihan saat halaman di-refresh.

## SEO On-Page & Technical SEO
- [ ] Semua `<title>`, `meta description`, `canonical`, `og:*`, dan `twitter:*` sudah unik dan tanpa `GANTI-DOMAIN-FINAL.com`.
- [ ] JSON-LD di `index.html` dan `pages/lokasi-atraksi.html` sudah divalidasi dengan data nyata.
- [ ] `sitemap.xml` dan `robots.txt` sudah menggunakan domain HTTPS final.
- [ ] Google Search Console sudah diverifikasi & sitemap dikirim oleh pemilik (bila diinginkan).

## Responsivitas, Performa & Keamanan
- [ ] Diuji pada Desktop (1440px / 1280px), Tablet (768px), dan HP (390px) tanpa overflow horizontal.
- [ ] Tidak ada error JavaScript di Console browser dan tidak ada aset 404.
- [ ] SSL/HTTPS aktif di domain final dan redirect HTTP → HTTPS berjalan.
- [ ] Tidak ada API key, password, atau token privat yang tersimpan di kode frontend.

## Catatan Pemeriksaan Akhir
| Tanggal | Diperiksa Oleh | Catatan |
|---|---|---|
| | | |
