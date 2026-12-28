# Kost Pendar — Website Statis Multi-Page (D104)

Website demo **Kost Pendar** (kategori **Rumah Kos**, paket **Signature Web Professional**). Menggunakan arah desain **Art-Directed Cinematic Storytelling** dengan **navigasi rel vertikal kiri**, palet **Slate (`#0F172A`)**, **Glacier White (`#F1F5F9`)**, dan **Electric Lime (`#A3E635`)**, serta tipografi serif `Cormorant Garamond`.

## Ringkasan Paket & Aset
- **Total Halaman HTML:** **12 halaman** (`index.html` + 11 halaman di `pages/`).
- **Total Foto Lokal:** **18 file JPEG** di `assets/images/` (`01-fasad-pendar-hero.jpg` s.d. `18-og-kost-pendar.jpg`).
- **Sistem Bahasa:** Bilingual **ID (default)** & **EN** (`assets/js/translations.js` + `localStorage`).

## Cara Menjalankan Lokal
1. Ekstrak ZIP hingga muncul folder tunggal `Kost_Pendar_WEBSITE/`.
2. Buka `index.html` di browser modern, atau jalankan `python3 -m http.server 8080` di dalam folder tersebut lalu buka `http://localhost:8080`.

## Pemetaan 12 Halaman
| No | Halaman | File Aktual | Status |
|---|---|---|---|
| `01` | 01. Beranda Kos | `index.html` | Aktif |
| `02` | 02. Tentang Hunian | `pages/tentang.html` | Aktif |
| `03` | 03. Tipe Kamar | `pages/tipe-kamar.html` | Aktif |
| `04` | 04. Detail Kamar | `pages/detail-kamar.html` | Aktif |
| `05` | 05. Fasilitas Bersama | `pages/fasilitas.html` | Aktif |
| `06` | 06. Harga & Periode Sewa | `pages/harga.html` | Aktif |
| `07` | 07. Lokasi & Lingkungan | `pages/lokasi.html` | Aktif |
| `08` | 08. Aturan Penghuni | `pages/aturan.html` | Aktif |
| `09` | 09. Galeri Hunian | `pages/galeri.html` | Aktif |
| `10` | 10. Ketersediaan Kamar | `pages/ketersediaan.html` | Aktif |
| `11` | 11. Testimoni Penghuni | `pages/testimoni.html` | Aktif |
| `12` | 12. Panduan Tinggal | `pages/panduan.html` | Aktif |

## Fitur Frontend Aktif
- Navigasi rel vertikal kiri (desktop) + drawer mobile responsif + penanda halaman aktif.
- Pengalih bahasa ID/EN konsisten di seluruh 12 halaman.
- Filter tipe kamar, filter fasilitas, filter galeri 18 foto + Lightbox keyboard.
- Tab detail kamar, tab harga bulanan/tahunan, slider testimoni, akordeon FAQ.
- Formulir konfirmasi unit & survei (validasi klien + draf WhatsApp), embed Google Maps contoh, WhatsApp mengambang, dan tombol kembali ke atas.

## Fitur yang Memerlukan Layanan Eksternal
- Pengiriman otomatis formulir ke database/email, inventori real-time, payment gateway, login/dashboard admin, serta Search Console & Analytics.

## Dokumentasi Pendamping
- `README_PANDUAN_PENGGANTIAN.md`
- `README_TEKNIS.md`
- `CHECKLIST_SEBELUM_PUBLIKASI.md`
- `KONFIGURASI_DAN_INTEGRASI.md`
