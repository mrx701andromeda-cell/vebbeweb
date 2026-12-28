# Kinetik Rental — Website Statis Rental Mobil (D052)

Website demo statis murni (HTML5, CSS3, JavaScript vanilla) untuk **Kinetik Rental**, dengan fokus penuh pada **layanan rental mobil saja** (sedan eksekutif, SUV touring, MPV korporat, dan mobil listrik — tanpa sepeda motor).

## Spesifikasi Paket & Halaman (Tepat 8 Halaman HTML)
- **Jenis Website**: Multipage Website (statis, tanpa framework/bundler)
- **Total Halaman HTML**: **8 halaman** (`index.html` + 7 halaman di `pages/`)
- **Total Foto**: **12 file `.webp`** lokal di `assets/images/` (tanpa tautan foto eksternal)
- **Bahasa**: Bilingual **Bahasa Indonesia (ID)** default & **English (EN)** tersimpan di `localStorage`

| No | Menu | File | Fungsi |
| :--- | :--- | :--- | :--- |
| 01 | Beranda | `index.html` | Hero sinematik armada, ringkasan 4 unit unggulan, standar inspeksi, paket sewa, galeri interaktif 12 foto (Lightbox), testimoni contoh, CTA |
| 02 | Tentang | `pages/tentang.html` | Profil bisnis, visi & misi, protokol inspeksi 32 titik, area operasional |
| 03 | Katalog | `pages/katalog.html` | 6 unit mobil terkurasi dengan filter kategori (Sedan/SUV/MPV/Elektrik), filter layanan (Lepas Kunci/Sopir), dan arsip galeri Lightbox |
| 04 | Detail | `pages/detail-kendaraan.html` | Halaman dinamis (`?unit=...`) untuk 6 unit mobil, switcher unit, galeri foto utama/detail, spesifikasi lengkap, dan kalkulator estimasi sewa frontend |
| 05 | Paket | `pages/paket-sewa.html` | Skema harian/mingguan/bulanan, tabel perbandingan inklusi, dan rincian biaya tambahan |
| 06 | Syarat | `pages/syarat-penyewaan.html` | Dokumen wajib WNI/WNA/korporat, usia minimum, deposit, aturan bebas rokok, dan larangan penggunaan |
| 07 | Antar-Jemput | `pages/antar-jemput.html` | Zona & estimasi biaya antar-jemput bandara/hotel, alur konfirmasi penerbangan, serta embed Google Maps pool utama |
| 08 | Panduan | `pages/panduan-penyewaan.html` | 5 langkah penyewaan, formulir cek ketersediaan frontend-only + ringkasan WhatsApp, kontak langsung, media sosial, peta, dan FAQ Accordion |

## Cara Menjalankan di Lokal
1. Ekstrak file ZIP sehingga terbentuk folder `Kinetik_Rental_WEBSITE/`.
2. Buka `index.html` langsung di browser modern (Chrome, Firefox, Edge, Safari), **atau** jalankan server lokal ringan agar semua fitur navigasi dan parameter URL berjalan optimal:
   - Python: `python3 -m http.server 8080` (jalankan dari dalam folder `Kinetik_Rental_WEBSITE/`, lalu buka `http://localhost:8080`).
   - Node.js: `npx serve .` atau gunakan ekstensi *Live Server* di VS Code.

## Dokumentasi Pendamping di Folder Utama
- `README_PANDUAN_PENGGANTIAN.md` — Panduan rinci mengganti brand, konten, 12 foto, kontak, data armada, terjemahan ID/EN, dan **kode HTML asli SEO per halaman**.
- `README_TEKNIS.md` — Struktur folder, peran tiap file, dependensi, dan panduan publikasi.
- `KONFIGURASI_DAN_INTEGRASI.md` — Status setiap fitur (aktif frontend vs butuh konfigurasi eksternal).
- `CHECKLIST_SEBELUM_PUBLIKASI.md` — Daftar periksa serah terima sebelum website dipublikasikan.

## Catatan Fitur yang Memerlukan Layanan Eksternal
- Pengiriman formulir otomatis (email/database) **BELUM AKTIF** — formulir di `pages/panduan-penyewaan.html` saat ini memvalidasi input di browser dan mengarahkan ringkasan pesan ke WhatsApp.
- Booking otomatis, payment gateway, login akun, dan dashboard admin **TIDAK TERMASUK** dalam paket website statis ini.
- Seluruh harga, nomor telepon, email, alamat, akun media sosial, dan testimoni adalah **data demo** yang wajib diganti sebelum publikasi komersial.
