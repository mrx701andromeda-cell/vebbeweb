# Akar Hunian — Website Properti Statis (D079)

Paket **Signature Web Basic** berupa website statis murni (**HTML5, CSS3, JavaScript**) dengan identitas visual **Editorial Swiss Minimalism** — palet **Ink Black (`#141412`)**, **Warm Ivory (`#F5F1E8`)**, dan **Aged Brass (`#9A7A3A`)**, tipografi **`Outfit`** + **`Source Sans 3`**, garis bingkai tipis (`1px`), dan komposisi *asymmetric split-screen hero* serta *offset content rail*.

## Daftar 8 Halaman HTML & Pemetaan Menu

| No | Halaman | File Aktual | Menu Header | Foto Statis (`<img>`) |
|---|---|---|---|---|
| 01 | Beranda Properti | `index.html` | Klik Logo / Beranda | `01-hero-residensi-modern.jpg` (1) |
| 02 | Profil Developer/Agen | `pages/profil-developer.html` | Profil | `02-profil-studio-arsitek.jpg` (1) |
| 03 | Katalog Properti | `pages/katalog-properti.html` | Katalog | `03`–`06` (4) |
| 04 | Detail Properti | `pages/detail-properti.html` | Tautan Kartu/Baris | 0 *(dinamis via JS `?id=`)* |
| 05 | Proyek & Kawasan | `pages/proyek-kawasan.html` | Proyek | `07`–`08` (2) |
| 06 | Tipe Unit & Denah | `pages/tipe-unit-denah.html` | Denah | 0 *(diagram denah SVG)* |
| 07 | Fasilitas & Lingkungan | `pages/fasilitas-lingkungan.html` | Fasilitas | `09`–`10` (2) |
| 08 | Skema Pembelian | `pages/skema-pembelian.html` | Pembelian | 0 |

**Total foto unik lokal:** tepat **10 file JPEG** di `assets/images/` = tepat **10 tag `<img>` statis** di seluruh 8 halaman HTML (tanpa duplikasi).

## Fitur yang Sudah Bekerja (Frontend Statis)
- Pengalih bahasa **ID (default) / EN** dengan penyimpanan `localStorage` lintas halaman.
- Navigasi *sticky* + penanda halaman aktif + menu laci seluler (*mobile drawer*).
- Filter katalog (tipe rumah/apartemen/tanah/komersial, lokasi, pencarian kata kunci, urutan harga, reset).
- Halaman detail properti dinamis (`?id=`) lengkap **Property Highlights** & **Property Specifications**.
- Diagram denah skematik interaktif (SVG) + matriks perbandingan hingga 3 tipe unit.
- Filter tahap proyek (`Semua`, `Konstruksi`, `Perencanaan`) & filter akses sekitar.
- Simulator angsuran KPR anuitas indikatif + akordeon FAQ & material.
- Galeri **Lightbox** (keyboard `ArrowLeft`/`ArrowRight`/`Escape`), formulir konsultasi demo dengan validasi browser, tombol **WhatsApp** mengambang, dan tombol kembali ke atas.

## Fitur yang Membutuhkan Data / Layanan Eksternal
- Pengiriman formulir konsultasi ke email/CRM/server (*saat ini validasi sisi klien saja — BELUM mengirim pesan ke server*).
- Database stok unit real-time, login, dashboard admin, booking otomatis, dan payment gateway (*tidak termasuk paket Signature Web Basic*).
- Peta OpenStreetMap tersemat aktif; ganti ke embed/tautan Google Maps alamat resmi pelanggan bila diperlukan.

## Cara Menjalankan Secara Lokal
1. Ekstrak `079_AKAR_HUNIAN_WEBSITE_FINAL.zip`.
2. Buka folder `AKAR_HUNIAN_WEBSITE/` dan klik dua kali `index.html`, **atau** jalankan server lokal:
   - Python: `python3 -m http.server 8000` lalu buka `http://localhost:8000`.
   - VS Code: gunakan ekstensi *Live Server* pada `index.html`.
