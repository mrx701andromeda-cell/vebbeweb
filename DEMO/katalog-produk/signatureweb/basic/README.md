# KATALOG KARSA — Website Demo Statis (D081 · Signature Web Basic)

Website demo **Katalog Karsa** adalah situs statis murni (**HTML5, CSS3, JavaScript**) bergaya editorial industri dengan palet **midnight navy, pale blue, dan brushed silver**, ritme visual diagonal, dan bingkai foto bergaya *contact-sheet*.

## Spesifikasi Paket yang Diimplementasikan
- **Jenis Website:** Premium Multipage Website
- **Jumlah Halaman HTML:** 8 halaman terpisah (`index.html` + 7 file di `pages/`)
- **Menu Navigasi Utama:** 6 menu (Beranda, Tentang, Kategori, Katalog, Unggulan, Promo) + indeks lengkap 8 halaman di drawer mobile & footer
- **Jumlah Foto Total:** Tepat **10 file foto lokal** (`assets/images/01-hero-koleksi-karsa.jpg` s.d. `10-bundel-spesimen-material.jpg`)
- **Bahasa:** Bilingual **Bahasa Indonesia (ID, default)** dan **English (EN)** tersimpan di `localStorage` (`karsa_lang`)
- **Fitur Khusus Kategori:** Featured Products & Product Specifications terstruktur

## Pemetaan 8 Halaman HTML
| No | File | Fungsi Halaman |
|----|------|----------------|
| 01 | `index.html` | Beranda brand, hero panel tumpang tindih, produk unggulan, indeks kategori, keunggulan, sorotan promo, arsip 10 frame *contact-sheet*. |
| 02 | `pages/tentang.html` | Cerita brand, 3 nilai utama, alur produksi & kurasi 4 tahap, catatan transparansi demo. |
| 03 | `pages/kategori.html` | Indeks 5 kategori produk beserta tautan filter langsung ke `katalog.html?kategori=...`. |
| 04 | `pages/katalog.html` | Grid katalog lengkap dengan filter kategori, pencarian nama/SKU, pengurutan harga/nama, dan state kosong. |
| 05 | `pages/detail-produk.html` | Detail produk dinamis (`?produk=...`), pemilih varian finishing & ukuran, galeri thumbnail + lightbox, tabel spesifikasi teknis, accordion perawatan, dan tautan WhatsApp pre-filled. |
| 06 | `pages/koleksi.html` | Eksplorasi interaktif 3 warna anodisasi (Midnight Navy, Brushed Silver, Pale Blue Slate), 3 seri utama, dan matriks perbandingan ukuran. |
| 07 | `pages/unggulan.html` | Sorotan produk prioritas dengan tata letak editorial bergantian dan panduan pasangan ruang. |
| 08 | `pages/promo.html` | Paket bundel demo, tabel stok contoh, accordion syarat & ketentuan, peta Google Maps, dan formulir permintaan katalog (simulasi frontend). |

## Cara Menjalankan Secara Lokal
1. Ekstrak folder `KATALOG_KARSA_WEBSITE/` ke komputer Anda.
2. Buka `index.html` langsung di browser modern (Chrome, Firefox, Safari, Edge).
3. Untuk hasil terbaik saat menguji `localStorage` dan perpindahan antarhalaman, jalankan lewat server statis lokal sederhana, misalnya ekstensi **Live Server** di VS Code atau perintah Python:
   ```bash
   python3 -m http.server 8080
   ```
   Lalu buka `http://localhost:8080`.

## Fitur yang Bekerja vs Memerlukan Layanan Eksternal
- **Sudah bekerja (frontend murni):** navigasi 8 halaman, pengalih bahasa ID/EN persisten, menu mobile drawer, sticky header, back-to-top, scroll reveal, lightbox galeri 10 frame, filter/pencarian/pengurutan katalog, pemilih varian & ukuran produk, accordion perawatan/syarat, pratinjau finishing koleksi, dan validasi formulir sisi klien.
- **Memerlukan data/akun pelanggan atau layanan eksternal:** nomor WhatsApp asli, email tujuan, embed Google Maps lokasi pelanggan, domain final (`GANTI_DENGAN_DOMAIN_FINAL`), penyimpanan/pengiriman otomatis formulir (jika diinginkan di luar WhatsApp), serta verifikasi Google Search Console.

## Daftar Dokumentasi di Root Folder
- `README.md` — Ringkasan proyek ini.
- `README_PANDUAN_PENGGANTIAN.md` — Panduan rinci penggantian identitas, konten, foto, kontak, bilingual, dan potongan kode SEO asli untuk setiap halaman HTML.
- `README_TEKNIS.md` — Struktur teknis, dependensi, dan cara publikasi.
- `KONFIGURASI_DAN_INTEGRASI.md` — Status integrasi & konfigurasi eksternal.
- `CHECKLIST_SEBELUM_PUBLIKASI.md` — Daftar centang pemeriksaan sebelum tayang.
