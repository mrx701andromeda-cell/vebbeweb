# Klin Laundry — Website Statis Multi-Page (D071)

Paket website statis murni (**HTML5, CSS3, Vanilla JavaScript**) untuk **Klin Laundry** (Kategori: Laundry & Perawatan Pakaian · Paket: Business Web Professional).

## Isi & Spesifikasi Aktual
- **Jumlah Halaman HTML**: **10 halaman** (`index.html` + 9 file di `pages/`).
- **Total Aset Foto**: **14 file WebP** lokal di `assets/images/` (mengikuti batas konservatif paket 14 foto; total ~860 KB).
- **Bahasa**: Bilingual penuh **Bahasa Indonesia (ID — default)** & **Bahasa Inggris (EN)** melalui `assets/js/translations.js` dengan penyimpanan `localStorage` (`klin_lang`).
- **Arah Visual D071**: *Warm contemporary craft with tactile paper cues* — palet Deep Plum (`#4B1E34`), Soft Rose (`#D9A6B2`), Warm Charcoal (`#211C1E`), kertas katun (`#F7F2ED`), tipografi `Fraunces` + `Plus Jakarta Sans` + `JetBrains Mono`, motif garis kontur topografi, dan monogram SVG khusus.

## Pemetaan 10 Halaman & Menu
| No | Menu (ID / EN) | Lokasi File | Fungsi Utama |
|---|---|---|---|
| 01 | Beranda / Home | `index.html` | Hero tipografi, keunggulan, layanan populer, zona jemput, promo, slider testimoni |
| 02 | Tentang / About | `pages/tentang.html` | Profil, filosofi atelier, tab Visi/Misi/Nilai, komitmen operasional |
| 03 | Layanan / Services | `pages/layanan.html` | Katalog 10 layanan dengan filter kategori & pencarian langsung |
| 04 | Perawatan / Care Guide | `pages/detail-perawatan.html` | Tab detail bahan (Sutra/Wol, Katun/Linen, Jas/Gaun, Sepatu/Kulit) & checklist |
| 05 | Harga / Pricing | `pages/harga.html` | Tabel tarif filterable + kalkulator estimasi biaya ke WhatsApp |
| 06 | Alur / Process | `pages/alur-pemesanan.html` | 6 langkah alur kerja + FAQ Accordion |
| 07 | Jemput / Pickup | `pages/pickup-delivery.html` | Pemilih 6 zona kurir, peta Google Maps demo, kontak, formulir jemput frontend |
| 08 | Standar / Standards | `pages/standar-penanganan.html` | Protokol pemisahan, deterjen nabati, tab panduan noda |
| 09 | Langganan / Plans | `pages/paket-langganan.html` | Tab paket Personal/Keluarga & Bisnis/Hospitality + ketentuan |
| 10 | Galeri / Gallery | `pages/galeri.html` | 14 foto lokal WebP + filter + Lightbox keyboard + 3 studi kasus portofolio |

## Cara Menjalankan Secara Lokal
1. Ekstrak `071_KLIN_LAUNDRY_WEBSITE_FINAL.zip`.
2. Buka `KLIN_LAUNDRY_WEBSITE/index.html` langsung di browser modern, **atau** jalankan server lokal agar navigasi dan font berjalan optimal:
   - Python: `python3 -m http.server 8080` di dalam folder `KLIN_LAUNDRY_WEBSITE`, lalu buka `http://localhost:8080`.
   - VS Code: gunakan ekstensi **Live Server** pada `index.html`.

## Status Fitur
- **Aktif di Sisi Klien (Static/Frontend)**: Navigasi 10 halaman, menu seluler drawer, sticky nav, penanda halaman aktif, pengalih bahasa ID/EN persisten, tab interaktif, filter kategori, pencarian layanan, FAQ accordion, slider testimoni, Lightbox galeri (mouse + keyboard), kalkulator estimasi harga, pemilih zona jemput, validasi formulir, tombol kembali ke atas, tautan WhatsApp pre-filled.
- **Memerlukan Layanan/Data Eksternal Sebelum Produksi**: Domain final (`GANTI_DENGAN_DOMAIN_FINAL`), nomor WhatsApp asli (`6281234567890`), alamat & embed Google Maps asli, akun media sosial asli, serta layanan form-backend/email jika ingin menyimpan data formulir ke server (saat ini formulir hanya menyiapkan ringkasan untuk diteruskan ke WhatsApp).
- **Tidak Termasuk Sesuai Paket**: Database, CMS/blog dinamis, dashboard admin, login pengguna, booking otomatis real-time, dan payment gateway.

## Dokumentasi Lengkap di Folder Ini
1. `README_PANDUAN_PENGGANTIAN.md` — Panduan lengkap mengganti demo menjadi data pelanggan + potongan kode HTML SEO asli (`Ctrl+F`).
2. `README_TEKNIS.md` — Struktur folder, dependensi, cara menjalankan, dan batasan teknis.
3. `KONFIGURASI_DAN_INTEGRASI.md` — Tabel integrasi eksternal dan status fitur.
4. `CHECKLIST_SEBELUM_PUBLIKASI.md` — Daftar centang QA akhir sebelum publikasi.
