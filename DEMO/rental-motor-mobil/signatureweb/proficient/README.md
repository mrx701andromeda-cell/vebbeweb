# JalanJauh Rent — Website Demo (D088 Signature Web Proficient)

Website statis multi-page untuk layanan **Rental Mobil** dengan desain *Playful Modernism · Modular Bento Dashboard* (palet **Oxblood**, **Parchment**, dan **Muted Gold**).

## Ringkasan Paket
- **Nama Brand:** JalanJauh Rent
- **Kategori Bisnis:** Rental Mobil
- **Level Paket:** Signature Web Proficient
- **Total Halaman HTML:** **10 halaman** (`index.html` + 9 file di `pages/`)
- **Total Aset Foto:** **10 foto WebP** (`assets/images/01-...` s/d `14-...`)
- **Bahasa:** Bilingual **Bahasa Indonesia (ID — default)** & **English (EN)** tersimpan di `localStorage`

## Pemetaan 10 Halaman & Menu
| No | File | Fungsi Halaman | Posisi Menu |
|---|---|---|---|
| 01 | `index.html` | Beranda Rental (hero bento, kategori, unit pilihan, keunggulan, paket, galeri 10 foto + lightbox, slider testimoni, CTA) | Beranda |
| 02 | `pages/tentang.html` | Tentang Rental (profil, cerita, visi misi, 4 komitmen layanan, cuplikan foto operasional) | Dropdown *Informasi* |
| 03 | `pages/katalog-kendaraan.html` | Katalog Kendaraan (5 unit dengan filter transmisi interaktif) | Katalog |
| 04 | `pages/detail-kendaraan.html` | Detail Kendaraan (selector unit via `?unit=`, tab spesifikasi/tarif/fitur, lightbox, unit terkait) | Dropdown *Informasi* |
| 05 | `pages/paket-sewa.html` | Paket Sewa (tab harian/mingguan/bulanan + kalkulator estimasi frontend) | Paket Sewa |
| 06 | `pages/syarat-penyewaan.html` | Syarat Penyewaan (tab mobil/korporat, checklist dokumen interaktif, aturan & deposit) | Dropdown *Informasi* |
| 07 | `pages/antar-jemput.html` | Layanan Antar-Jemput (tabel zona biaya, jadwal, alur konfirmasi) | Antar-Jemput |
| 08 | `pages/panduan-penyewaan.html` | Panduan Penyewaan & FAQ (5 tahapan, FAQ accordion, formulir permintaan unit frontend-only) | Dropdown *Informasi* |
| 09 | `pages/asuransi-keamanan.html` | Asuransi & Keamanan (cakupan dasar, tanggung jawab penyewa, daftar inspeksi 24 titik, hotline darurat) | Dropdown *Informasi* |
| 10 | `pages/area-layanan.html` | Area Layanan (wilayah operasional, titik temu, batas jangkauan, embed Google Maps, kontak) | Area Layanan |

## Cara Menjalankan Secara Lokal
1. Ekstrak file ZIP ke komputer Anda.
2. Buka folder `JalanJauhRent_WEBSITE/`.
3. Klik dua kali `index.html` di browser modern (Chrome/Edge/Firefox/Safari), **atau** jalankan server lokal ringan agar navigasi dan parameter URL berjalan optimal:
   - Menggunakan Python: `python3 -m http.server 8080` lalu buka `http://localhost:8080`
   - Menggunakan ekstensi *Live Server* di VS Code.

## Dokumentasi Wajib Lainnya
- `README_PANDUAN_PENGGANTIAN.md` — Panduan rinci mengganti konten demo, foto, kontak, dan **kode HTML SEO spesifik** (lengkap dengan Ctrl+F, kode asli, dan kode pengganti).
- `README_TEKNIS.md` — Peta folder, arsitektur CSS/JS, dependensi, dan cara publikasi.
- `KONFIGURASI_DAN_INTEGRASI.md` — Daftar fitur aktif, frontend-only, dan integrasi eksternal yang memerlukan akun/layanan tambahan.
- `CHECKLIST_SEBELUM_PUBLIKASI.md` — Checklist QA akhir sebelum peluncuran.

## Catatan Aset Visual
Seluruh 10 foto pada folder `assets/images/` merupakan aset gambar sintetis editorial berformat WebP yang dibuat khusus untuk demo ini dan tidak menggunakan tautan eksternal rapuh. Ganti dengan foto asli armada pelanggan sebelum digunakan secara komersial.
