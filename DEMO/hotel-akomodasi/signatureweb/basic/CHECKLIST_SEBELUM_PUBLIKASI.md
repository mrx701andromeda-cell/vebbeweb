# Checklist Sebelum Publikasi — Nirmala Inn (D075)

## 1. Branding & Identitas
- [ ] Ganti seluruh teks nama demo jika berbeda dengan brand resmi pelanggan. — Catatan: `________`
- [ ] Pastikan logo SVG di header, drawer mobile, footer, dan `favicon.svg` sesuai identitas resmi. — Catatan: `________`
- [ ] Cek warna Cobalt (`#1E40AF`), Cloud White (`#F5F7FB`), dan Graphite (`#1F242B`) tetap kontras dan nyaman dibaca. — Catatan: `________`

## 2. Data Khusus Kategori Hotel & Akomodasi
- [ ] Verifikasi nama, luas (`m²`), kapasitas tamu, tipe ranjang, dan tarif per malam untuk 4 kategori kamar di `NIRMALA_ROOMS`. — Catatan: `________`
- [ ] Ganti jam check-in, check-out, dan kebijakan pembatalan contoh dengan aturan resmi hotel. — Catatan: `________`
- [ ] Perbarui jam buka kolam renang, Biru Bistro, Nala Spa, studio kebugaran, dan ruang pertemuan. — Catatan: `________`
- [ ] Ganti daftar menu & harga di `pages/restoran-dining.html` serta 4 paket di `pages/paket-menginap.html`. — Catatan: `________`
- [ ] Ganti seluruh ulasan tamu contoh (`Raka`, `Siti`, `Dimas`) dengan testimoni nyata atau hapus bila belum tersedia. — Catatan: `________`

## 3. Aset Foto (Batas Tepat 10 Foto)
- [ ] Seluruh 10 file JPEG di `assets/images/` sudah diganti dengan foto asli properti atau stok berlisensi terverifikasi. — Catatan: `________`
- [ ] Total foto tetap tepat **10 foto** sesuai batas paket Signature Web Basic. — Catatan: `________`
- [ ] Pastikan tidak ada gambar pecah, terpotong janggal, atau kehilangan `alt` text deskriptif. — Catatan: `________`

## 4. Kontak, Peta & Media Sosial
- [ ] Nomor WhatsApp di `NIRMALA_CONFIG.whatsapp` dan teks tampilan `+62 812-3456-7890` di semua HTML sudah diganti nomor resmi. — Catatan: `________`
- [ ] Email `reservasi@nirmalainn.example` dan alamat `Jl. Setiabudi No. 88` sudah diperbarui. — Catatan: `________`
- [ ] URL `iframe` Google Maps di `index.html` dan `pages/pengalaman-aktivitas.html` sudah mengarah ke lokasi akurat. — Catatan: `________`
- [ ] Tautan Instagram, TikTok, dan Facebook di footer sudah valid. — Catatan: `________`

## 5. Bilingual ID & EN
- [ ] Semua perubahan teks telah diperbarui pada kedua objek `id` dan `en` di `assets/js/translations.js`. — Catatan: `________`
- [ ] Uji pergantian `ID` ↔ `EN` di seluruh 8 halaman; pastikan tidak ada label tertinggal. — Catatan: `________`

## 6. SEO On-Page & Technical SEO
- [ ] `<title>`, `<meta name="description">`, `<link rel="canonical">`, `og:*`, dan `twitter:*` di 8 HTML sudah memakai domain final (bukan `nirmalainn.example`). — Catatan: `________`
- [ ] JSON-LD `Hotel` di `index.html` sudah akurat (alamat, telepon, email, jam check-in/out). — Catatan: `________`
- [ ] `sitemap.xml` dan `robots.txt` sudah diperbarui ke domain final. — Catatan: `________`
- [ ] Pastikan tidak ada `noindex` pada halaman yang harus diindeks. — Catatan: `________`
- [ ] (Opsional pemilik) Verifikasi domain dan kirim `sitemap.xml` ke Google Search Console. — Catatan: `________`

## 7. Pengujian Teknis, Keamanan & Responsivitas
- [ ] Uji tampilan di desktop, tablet, dan HP (tidak ada overflow horizontal atau teks bertumpuk). — Catatan: `________`
- [ ] Uji semua menu dropdown, drawer mobile, filter, tab dining, estimator detail kamar, Lightbox keyboard, accordion FAQ, dan submit form WA. — Catatan: `________`
- [ ] Pastikan Console browser bersih dari error JavaScript dan file 404. — Catatan: `________`
- [ ] Pastikan HTTPS/SSL aktif di hosting produksi dan tidak ada API key/rahasia di frontend. — Catatan: `________`
