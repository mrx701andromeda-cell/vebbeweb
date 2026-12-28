# Purnama Villas — Website Multi-Page (D102)

Website demo **Purnama Villas** (kategori: Villa, paket: **Signature Web Professional**, 12 halaman HTML terpisah, bilingual Bahasa Indonesia & Bahasa Inggris).

## Daftar 12 Halaman HTML
| No | Nama Halaman | Lokasi File | Fungsi Utama |
|---|---|---|---|
| 01 | Beranda Villa | `index.html` | Hero retro-modern, karakter properti, 3 tipe villa, keunggulan, slider ulasan, cuplikan galeri, CTA |
| 02 | Tentang Villa | `pages/tentang.html` | Cerita brand, visi/misi/nilai, profil tim demo |
| 03 | Tipe Villa & Unit | `pages/tipe-villa.html` | Katalog unit dengan filter kategori & tabel perbandingan |
| 04 | Detail Unit Villa | `pages/detail-unit.html` | Switcher dinamis 3 unit, spesifikasi, tab ruang/denah skematik SVG/fasilitas privat |
| 05 | Fasilitas Villa | `pages/fasilitas.html` | Daftar fasilitas dengan filter zona (Kolam & Taman, Ruang Dalam & Dapur, Kenyamanan Tamu) |
| 06 | Pengalaman Menginap | `pages/pengalaman.html` | Timeline ritme harian menginap dari pagi hingga malam |
| 07 | Paket & Penawaran | `pages/paket.html` | Kartu paket harga dengan tombol perbandingan Musim Normal / Musim Ramai (+20%) |
| 08 | Layanan Tambahan | `pages/layanan-tambahan.html` | Katalog layanan opsional dengan filter kategori |
| 09 | Galeri Villa | `pages/galeri.html` | Galeri foto filterable dengan modal Lightbox & navigasi keyboard |
| 10 | Lokasi & Atraksi Sekitar | `pages/lokasi.html` | Embed Google Maps, tautan rute, filter atraksi sekitar |
| 11 | Ulasan Tamu | `pages/ulasan.html` | Slider testimoni interaktif dan arsip cerita tamu demo |
| 12 | Panduan & Kebijakan | `pages/panduan-kebijakan.html` | Aturan properti, FAQ Accordion, formulir permintaan reservasi frontend (estimator + ringkasan + link WhatsApp) |

## Cara Menjalankan Secara Lokal
1. Ekstrak folder `Purnama_Villas_WEBSITE/`.
2. Buka `index.html` langsung di browser modern (Chrome, Firefox, Safari, Edge), **atau** jalankan server lokal statis misalnya `npx serve .` / ekstensi *Live Server* di VS Code agar navigasi dan `localStorage` berjalan optimal.
3. Gunakan tombol `ID | EN` di header untuk mengganti Bahasa Indonesia / Bahasa Inggris. Pilihan bahasa tersimpan otomatis di `localStorage` (`purnama_lang`).

## Fitur Frontend yang Aktif
- Navigasi multi-halaman sticky + dropdown desktop + drawer mobile.
- Sistem bilingual penuh ID/EN (`assets/js/translations.js`) dengan persistensi `localStorage`.
- Filter kategori di `tipe-villa.html`, `fasilitas.html`, `layanan-tambahan.html`, `galeri.html`, dan `lokasi.html`.
- Switcher unit & tab interaktif (termasuk denah skematik SVG) di `detail-unit.html`.
- Simulasi tarif musiman di `paket.html`.
- Lightbox galeri layar penuh dengan panah & keyboard (`ArrowLeft`, `ArrowRight`, `Escape`).
- Slider testimoni di `index.html` dan `ulasan.html`.
- FAQ Accordion & formulir permintaan reservasi demo dengan validasi sisi klien, kalkulasi estimasi, modal ringkasan, dan pembuat tautan WhatsApp di `panduan-kebijakan.html`.
- Tombol WhatsApp mengambang & tombol kembali ke atas.

## Fitur yang Memerlukan Layanan / Backend Eksternal
- Pengiriman & penyimpanan formulir reservasi ke database / email otomatis.
- Sistem booking real-time & sinkronisasi kalender ketersediaan.
- Payment gateway & pembayaran online.
- CMS / dashboard admin & login pengguna.

## Aset Visual (18 Foto — Sesuai Kuota Penuh Paket)
Website ini menggunakan **18 file foto lokal** di `assets/images/` (tepat sesuai kuota penuh **18 foto** paket Signature Web Professional):

**12 Foto Utama (Master):**
- `hero-villa-twilight.jpg` — Fasad lengkung & kolam pantul senja
- `villa-bedroom-suite.jpg` — Kamar tidur utama dengan linen biru pucat
- `villa-living-pavilion.jpg` — Paviliun ruang keluarga berdinding roster lengkung
- `villa-private-pool.jpg` — Kolam renang privat siang hari
- `villa-dining-kitchen.jpg` — Dapur & meja makan terbuka tepi kolam
- `villa-garden-courtyard.jpg` — Jalur taman batu & kolam teratai malam
- `villa-outdoor-bathroom.jpg` — Kamar mandi batu alam & shower taman
- `villa-guest-bedroom.jpg` — Kamar tamu twin jendela lengkung
- `villa-floating-breakfast.jpg` — Sarapan terapung tepi laut
- `villa-spa-pavilion.jpg` — Paviliun spa lengkung & kolam pantul
- `villa-sunset-lounge.jpg` — Teras senja panorama lantai atas
- `villa-coast-sunrise.jpg` — Garis pantai pasir hitam pagi (sekitar properti)

**6 Foto Detail Editorial (Crop Kurasi dari Foto Utama — Siap Diganti Foto Asli Klien):**
- `detail-arched-facade.jpg` — Detail paviliun kaca & perapian tepi laut
- `detail-bedroom-alcove.jpg` — Detail relung kepala ranjang biru tua & lampu perak
- `detail-breeze-block.jpg` — Detail dinding roster lengkung & permainan cahaya
- `detail-pool-loungers.jpg` — Detail lengkungan teras & tangga mosaik kolam
- `detail-dining-table.jpg` — Detail meja makan batu & pulau dapur baja
- `detail-pond-reflection.jpg` — Detail gerbang jati lengkung & refleksi kolam teratai

Untuk panduan penggantian lengkap (termasuk kode HTML asli SEO untuk seluruh 12 halaman), lihat `README_PANDUAN_PENGGANTIAN.md`.
