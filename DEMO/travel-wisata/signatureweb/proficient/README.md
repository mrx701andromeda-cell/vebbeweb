# Rona Rimba Tour — Website Demo (D089 · Signature Web Proficient)

Website multipage statis (HTML5, CSS3, JavaScript murni) untuk brand demo **Rona Rimba Tour** (kategori Travel & Wisata). Dibangun menggunakan identitas visual retro-modern (*clay*, *cream*, dan *deep teal*) dengan dukungan penuh dua bahasa (**Bahasa Indonesia** default & **Bahasa Inggris**).

## Ringkasan Paket & Isi Folder
- **Total Halaman HTML**: Tepat **10 halaman** (`index.html` + 9 file di `pages/`).
- **Total Aset Foto**: Tepat **14 foto** berformat `.webp` di `assets/images/` (`foto-01.webp` hingga `foto-14.webp`).
- **Sistem Bahasa**: Kamus lengkap ID/EN di `assets/js/translations.js` (disimpan di `localStorage` kunci `rona_rimba_lang`).

## Daftar Halaman & Pemetaan Menu
| No | File | Fungsi Halaman | Menu Navigasi |
|----|------|----------------|---------------|
| 01 | `index.html` | Beranda Travel | Beranda |
| 02 | `pages/tentang.html` | Tentang Operator | Tentang |
| 03 | `pages/destinasi.html` | Destinasi Wisata & Galeri Lightbox (14 Foto) | Destinasi → Daftar Destinasi |
| 04 | `pages/detail-destinasi.html` | Detail Destinasi & Peta Demo | Destinasi → Detail Destinasi |
| 05 | `pages/paket.html` | Paket Perjalanan & Harga Indikatif | Paket → Semua Paket |
| 06 | `pages/detail-paket.html` | Detail Paket & Itinerary 5H4M | Paket → Detail & Itinerary |
| 07 | `pages/aktivitas.html` | Aktivitas & Pengalaman | Aktivitas → Aktivitas & Pengalaman |
| 08 | `pages/transportasi.html` | Transportasi & Akomodasi | Aktivitas → Transportasi & Menginap |
| 09 | `pages/privat-grup.html` | Paket Privat & Grup + Form Demo | Paket → Privat & Grup |
| 10 | `pages/panduan.html` | Panduan Perjalanan, FAQ & Kontak | Panduan |

## Cara Menjalankan Secara Lokal
1. Ekstrak file ZIP `089_Rona_Rimba_Tour_WEBSITE_FINAL.zip`.
2. Buka folder `Rona_Rimba_Tour_WEBSITE/` lalu klik dua kali `index.html` untuk pratinjau cepat, **atau** jalankan server lokal agar `localStorage`, font, dan peta bekerja optimal:
   - Python: `python3 -m http.server 8000` lalu buka `http://localhost:8000`
   - VS Code: ekstensi **Live Server** → klik kanan `index.html` → *Open with Live Server*.

## Catatan Fitur Frontend & Layanan Eksternal
- **Berfungsi langsung**: Navigasi 10 halaman + dropdown, menu mobile drawer, sticky header, pengalih bahasa ID/EN persisten, filter kategori destinasi/paket/aktivitas, tab interaktif, accordion FAQ, slider testimoni, galeri Lightbox 14 foto (klik + panah + keyboard), validasi formulir demo dengan ringkasan WhatsApp, scroll reveal, back-to-top, dan tombol WhatsApp mengambang.
- **Memerlukan layanan/konfigurasi eksternal**: Booking otomatis, database, pembayaran online (payment gateway), pengiriman email form otomatis ke server, akun Google Analytics / Search Console, serta domain & hosting produksi.

## Dokumentasi Lengkap di Root ZIP
- `README_PANDUAN_PENGGANTIAN.md` — Panduan lengkap mengganti branding, konten, foto, kontak, bahasa, dan **potongan kode HTML SEO asli** per halaman.
- `README_TEKNIS.md` — Arsitektur folder, CSS/JS, dependensi, dan cara deployment.
- `KONFIGURASI_DAN_INTEGRASI.md` — Status setiap fitur dan langkah menghubungkan layanan eksternal.
- `CHECKLIST_SEBELUM_PUBLIKASI.md` — Daftar periksa akhir sebelum publikasi.
