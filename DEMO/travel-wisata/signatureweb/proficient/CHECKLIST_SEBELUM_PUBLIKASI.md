# CHECKLIST SEBELUM PUBLIKASI — Rona Rimba Tour (D089)

Gunakan daftar periksa ini sebelum website dipublikasikan ke domain resmi dan diserahkan kepada pemilik bisnis.

## 1. Identitas & Branding
- [ ] Nama brand "Rona Rimba Tour" sudah sesuai atau diganti menyeluruh bila memakai nama pelanggan baru.
- [ ] Logo SVG di header, mobile drawer, footer, dan `favicon.svg` sudah sesuai merek final.
- [ ] Warna brand (`--teal-deep`, `--clay`, `--cream`) di `assets/css/style.css` sudah disetujui.
- [ ] Tidak ada label "(Demo)", "Contoh", atau "D089" yang tersisa di tampilan publik.
- Catatan: ___________________________________________

## 2. Konten & Bahasa (ID / EN)
- [ ] Seluruh judul, paragraf, profil operator, tim, visi, misi, dan komitmen sudah memakai fakta asli.
- [ ] Seluruh harga paket, kapasitas, durasi, fasilitas termasuk/tidak termasuk, dan syarat sudah terverifikasi.
- [ ] Seluruh testimoni yang tampil adalah ulasan asli yang sudah disetujui pemberi ulasan.
- [ ] Seluruh teks Bahasa Indonesia (`id`) dan Bahasa Inggris (`en`) di `assets/js/translations.js` sudah dicocokkan dan bebas salah ketik.
- [ ] Pengalih bahasa ID/EN diuji di seluruh 10 halaman dan tidak ada teks yang tertinggal dalam bahasa lain.
- Catatan: ___________________________________________

## 3. Foto & Aset Visual (Maks. 14 Foto)
- [ ] Seluruh 14 file (`foto-01.webp` s/d `foto-14.webp`) di `assets/images/` sudah diganti dengan foto asli berlisensi/milik pelanggan.
- [ ] Rasio aspek dan resolusi foto tidak pecah maupun terpotong janggal di kartu, hero, dan Lightbox.
- [ ] Seluruh `alt` text (HTML & `translations.js`) sudah menggambarkan foto yang benar.
- [ ] Tidak ada gambar gagal muat (*broken image*) di Console maupun tampilan.
- Catatan: ___________________________________________

## 4. Kontak, Lokasi & Tautan
- [ ] Nomor WhatsApp di `assets/js/main.js` (`WA_NUMBER`) dan seluruh tautan `wa.me` sudah diganti ke nomor aktif.
- [ ] Email `halo@ronarimbatour.example` di 10 HTML, `translations.js`, dan JSON-LD sudah diganti.
- [ ] Alamat lengkap & jam operasional di footer dan `pages/panduan.html` sudah sesuai.
- [ ] Koordinat Google Maps embed dan tautan arah di `pages/detail-destinasi.html` & `pages/panduan.html` sudah benar.
- [ ] Tautan Instagram, TikTok, dan YouTube mengarah ke profil asli.
- Catatan: ___________________________________________

## 5. Pengujian 10 Halaman & Fitur Interaktif
- [ ] `index.html` — Hero, filter paket, slider testimoni, CTA WhatsApp berfungsi.
- [ ] `pages/tentang.html` — Tata letak profil, visi/misi, tim, komitmen rapi.
- [ ] `pages/destinasi.html` — Filter destinasi & galeri Lightbox 14 foto berfungsi (klik, panah, Escape).
- [ ] `pages/detail-destinasi.html` — 3 tab destinasi & peta embed berfungsi.
- [ ] `pages/paket.html` — Filter paket, tabel perbandingan, fasilitas & syarat terbaca jelas.
- [ ] `pages/detail-paket.html` — Tab filter hari itinerary 01–05 berfungsi.
- [ ] `pages/aktivitas.html` — Filter aktivitas berfungsi.
- [ ] `pages/transportasi.html` — Tab Transportasi & Akomodasi + tabel kelas berfungsi.
- [ ] `pages/privat-grup.html` — Validasi error & ringkasan WhatsApp formulir berfungsi (dan notice frontend-only dipahami).
- [ ] `pages/panduan.html` — Accordion FAQ, checklist panduan, kontak, dan peta berfungsi.
- Catatan: ___________________________________________

## 6. SEO On-Page & Technical SEO
- [ ] `<title>` unik pada seluruh 10 halaman sesuai isi halaman final.
- [ ] `<meta name="description">` unik pada seluruh 10 halaman.
- [ ] `<link rel="canonical">`, `og:url`, `og:image`, dan `twitter:image` sudah memakai domain final (bukan `GANTI-DOMAIN-FINAL.com`).
- [ ] `<meta name="robots" content="index, follow">` aktif di halaman yang ingin diindeks.
- [ ] JSON-LD `TravelAgency` (`index.html`), `TouristTrip` (`pages/detail-paket.html`), dan `FAQPage` (`pages/panduan.html`) sudah sesuai data asli dan diuji di Rich Results Test.
- [ ] `sitemap.xml` dan `robots.txt` sudah diperbarui ke domain final.
- [ ] Properti Google Search Console diverifikasi & `sitemap.xml` dikirim (oleh pemilik domain).
- Catatan: ___________________________________________

## 7. Responsivitas, Keamanan & Publikasi
- [ ] Tidak ada *horizontal overflow*, teks terpotong, atau tombol bertumpuk pada Desktop (1440px), Tablet (768px), dan HP (375px–414px).
- [ ] Tidak ada error JavaScript atau 404 aset pada DevTools Console/Network.
- [ ] Tidak ada kunci API privat, password, atau kredensial rahasia di dalam kode frontend.
- [ ] SSL/HTTPS aktif pada domain produksi dan redirect HTTP → HTTPS berjalan.
- [ ] Backup ZIP final disimpan di lokasi aman.
- Catatan: ___________________________________________
