# Rute Cerita — Website Statis Multi-Page (D101)

Website portofolio/demo **Rute Cerita** (kategori **Travel & Wisata**, paket **Signature Web Professional**). Seluruh tampilan menggunakan arah desain **Playful Modernism** dengan komposisi *modular bento*, palet **Cobalt (`#1D4ED8`)**, **Cloud White (`#F4F6FA` / `#FFFFFF`)**, dan **Graphite (`#141820`)**.

## Ringkasan Aset & Halaman
- **Total Halaman HTML:** **12 halaman** (`index.html` + 11 halaman di folder `pages/`).
- **Total Foto Lokal:** **18 file JPEG** di `assets/images/` (`01-raja-ampat-hero.jpg` s.d. `18-og-rute-cerita.jpg`).
- **Sistem Bahasa:** Bilingual **Bahasa Indonesia (ID — default)** dan **English (EN)** tersimpan di `localStorage` dan konsisten di seluruh 12 halaman.

## Cara Menjalankan Secara Lokal
1. Ekstrak file ZIP hingga muncul satu folder utama `Rute_Cerita_WEBSITE/`.
2. Buka `index.html` langsung di browser modern (Chrome, Edge, Firefox, Safari), **atau** jalankan server lokal agar seluruh fitur browser bekerja optimal:
   - Python: `python3 -m http.server 8080` di dalam folder `Rute_Cerita_WEBSITE`, lalu buka `http://localhost:8080`.
   - VS Code: gunakan ekstensi **Live Server** dan klik *Go Live* pada `index.html`.

## Pemetaan 12 Halaman & Navigasi
| No | Halaman | File Aktual | Status |
|---|---|---|---|
| `01` | 01. Beranda Travel | `index.html` | Aktif |
| `02` | 02. Tentang Operator | `pages/tentang.html` | Aktif |
| `03` | 03. Destinasi Wisata | `pages/destinasi.html` | Aktif |
| `04` | 04. Detail Destinasi | `pages/detail-destinasi.html` | Aktif |
| `05` | 05. Paket Perjalanan | `pages/paket.html` | Aktif |
| `06` | 06. Detail Paket & Itinerary | `pages/detail-paket.html` | Aktif |
| `07` | 07. Aktivitas & Pengalaman | `pages/aktivitas.html` | Aktif |
| `08` | 08. Transportasi & Akomodasi | `pages/transportasi.html` | Aktif |
| `09` | 09. Paket Privat & Grup | `pages/privat-grup.html` | Aktif |
| `10` | 10. Panduan Perjalanan | `pages/panduan.html` | Aktif |
| `11` | 11. Galeri Perjalanan | `pages/galeri.html` | Aktif |
| `12` | 12. Testimoni Wisatawan | `pages/testimoni.html` | Aktif |

## Fitur Frontend yang Aktif
- Navigasi sticky desktop + dropdown menu seluruh 12 halaman + drawer mobile responsif.
- Pengalih bahasa ID / EN (`assets/js/translations.js`) dengan penyimpanan `localStorage`.
- Penanda halaman aktif (`aria-current="page"`).
- Filter kategori interaktif (Destinasi, Paket, Aktivitas, Galeri).
- Tab interaktif (Detail Destinasi, Itinerary Hari 1–4, Transportasi/Akomodasi, Panduan Perjalanan).
- Akordeon FAQ (Privat & Grup, Panduan Perjalanan).
- Slider testimoni interaktif dengan tombol navigasi dan titik indikator.
- Galeri **18 foto** dengan Lightbox layar penuh (mendukung tombol panah keyboard & `Escape`).
- Formulir permintaan rute privat/grup dengan validasi sisi klien + generator draf pesan WhatsApp.
- Embed & tautan Google Maps (lokasi contoh), tombol WhatsApp mengambang, dan tombol kembali ke atas.

## Fitur yang Memerlukan Layanan/Backend Eksternal (Belum Aktif di Demo Statis)
- Pengiriman otomatis formulir ke database/email (saat ini hanya validasi frontend & draf WhatsApp).
- Sistem booking/reservasi otomatis, pembayaran online (payment gateway), login/dashboard admin, serta CMS dinamis.
- Google Search Console, Google Analytics 4 / Tag Manager, dan verifikasi domain produksi.

## Dokumentasi Pendamping
- `README_PANDUAN_PENGGANTIAN.md` — panduan lengkap mengganti data demo dan kode SEO aktual per halaman.
- `README_TEKNIS.md` — struktur folder dan detail teknis kode.
- `CHECKLIST_SEBELUM_PUBLIKASI.md` — daftar centang QA sebelum peluncuran.
- `KONFIGURASI_DAN_INTEGRASI.md` — daftar konfigurasi eksternal dan status integrasi.
