# Rumah Sela — Website Statis Multipage (Signature Web Basic / D080)

Website demo statis murni berbasis **HTML5, CSS3, dan JavaScript (Vanilla)** untuk kategori bisnis **Rumah Kos** dengan identitas visual **D080 — Organic Biophilic Design** (palet cloud white, graphite, dan cobalt, tipografi Outfit + Plus Jakarta Sans, motif pembatas lengkung kontinu, dan panah arah organik).

## Ringkasan Paket & Batasan
- **Nama brand**: Rumah Sela
- **Kategori bisnis**: Rumah Kos
- **Paket**: Signature Web Basic (Premium Multipage Website)
- **Jumlah halaman HTML**: **8 halaman terpisah** (`index.html` + 7 halaman di `pages/`)
- **Navigasi utama desktop**: **6 menu utama** (sesuai batas maksimal paket)
- **Jumlah total foto**: **10 foto lokal** di `assets/images/` (tepat sesuai batas `maksimal 10 foto`)
- **Bahasa**: Bilingual **Bahasa Indonesia (ID, default)** dan **Bahasa Inggris (EN)** tersimpan di `localStorage`

## Peta 8 Halaman HTML
| No | Nama File | Judul Halaman | Fungsi Utama | Menu Header |
|---|---|---|---|---|
| 01 | `index.html` | Beranda Kos | Hero monumental terpusat, metrik utama, filosofi ruang, Room Highlights, Facility Information, cuplikan galeri Lightbox, CTA survei | Ya (`Beranda`) |
| 02 | `pages/tentang.html` | Tentang Hunian | Profil pengelola, konsep hunian biofilik, 4 prinsip tinggal bersama, dan keunggulan lokasi | Ya (`Tentang`) |
| 03 | `pages/tipe-kamar.html` | Tipe Kamar | Daftar tipe kamar dengan filter interaktif & tabel perbandingan spesifikasi | Ya (`Tipe Kamar`) |
| 04 | `pages/detail-kamar.html` | Detail Kamar | Switcher kamar dinamis (`?room=...`), galeri thumbnail + Lightbox, fasilitas dalam kamar, harga, deposit, status berbasis konfirmasi | Via kartu kamar, footer & menu mobile |
| 05 | `pages/fasilitas.html` | Fasilitas Bersama | Dapur bersama, parkir berkanopi, teras komunal, laundry, Wi-Fi fiber, keamanan, dan galeri penuh **10 foto Lightbox** | Ya (`Fasilitas`) |
| 06 | `pages/harga.html` | Harga & Periode Sewa | Simulasi estimasi sewa (bulanan/6 bulan/tahunan, penghuni kedua, parkir mobil, deposit) & rincian biaya termasuk/terpisah | Ya (`Harga`) |
| 07 | `pages/lokasi.html` | Lokasi & Lingkungan | Peta lokasi embed OpenStreetMap + tautan Google Maps, jarak akses sekitar, dan formulir jadwal survei (mode demo frontend) | Ya (`Lokasi`) |
| 08 | `pages/aturan.html` | Aturan Penghuni | Accordion tata tertib penghuni (jam bertamu, jam tenang, kebersihan, keamanan, parkir/rokok/hewan, pembayaran & deposit) | Via Tentang, Harga, footer & menu mobile |

## Cara Menjalankan di Komputer Lokal
1. Ekstrak file ZIP `080_Rumah_Sela_WEBSITE_FINAL.zip` ke folder pilihan Anda.
2. Buka folder `Rumah_Sela_WEBSITE/`.
3. Klik dua kali `index.html` untuk membuka langsung di browser modern (Chrome, Edge, Firefox, Safari), **atau** jalankan server lokal ringan (opsional, direkomendasikan agar pengalaman `localStorage` dan navigasi konsisten):
   ```bash
   python3 -m http.server 8000
   ```
   lalu buka `http://localhost:8000`.

## Dokumen Pendamping Wajib
- `README_PANDUAN_PENGGANTIAN.md` — panduan lengkap mengganti identitas, konten, 10 foto, kontak, bilingual ID/EN, dan **SEO beserta potongan kode HTML asli**.
- `README_TEKNIS.md` — penjelasan arsitektur folder, CSS, JS, aset, dependensi, dan cara deploy.
- `KONFIGURASI_DAN_INTEGRASI.md` — status setiap fitur (aktif frontend-only vs butuh layanan eksternal).
- `CHECKLIST_SEBELUM_PUBLIKASI.md` — daftar centang QA akhir sebelum website dipublikasikan.

## Catatan Penting Demo
Seluruh alamat, nomor WhatsApp, email, tarif sewa, ketersediaan unit, dan tautan media sosial pada website ini adalah **contoh demo**. Formulir survei pada `pages/lokasi.html` dan kalkulator sewa pada `pages/harga.html` bekerja di sisi browser (**frontend-only**, tidak terhubung ke database atau server email).
