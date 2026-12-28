# Avara Boutique — Website Demo Portofolio VEBBEWEB (D039)

Website statis murni **HTML5, CSS3, dan Vanilla JavaScript** untuk **Avara Boutique** (Kategori: Hotel & Akomodasi · Paket: Business Web Basic · Multi-page 6 Halaman · 8 Foto).

## Ringkasan Paket & Cakupan
- **Jumlah Halaman HTML**: Tepat **6 halaman** (`index.html` + 5 file di folder `pages/`)
- **Jumlah Aset Foto Lokal**: Tepat **8 foto** di `assets/images/` (seluruhnya tersimpan lokal dan siap dijalankan offline)
- **Bahasa**: Bilingual penuh **Bahasa Indonesia (ID — default)** & **English (EN)** dengan penyimpanan pilihan di `localStorage`
- **Arah Visual D039**: Editorial cinematic storytelling · palet **terakota (`#9E4A30`)**, **pasir (`#F5EFE6`)**, dan **zaitun gelap (`#232A1E`)** · tipografi *Cormorant Garamond* + *Plus Jakarta Sans* · *vertical storytelling rail* dan nomor indeks bab berukuran besar.

## Pemetaan Halaman & Menu Utama
| No | Menu ID / EN | File HTML Aktual | Fungsi Utama |
|---|---|---|---|
| 01 | Beranda / Home | `index.html` | Hero properti, prolog arsitektur, ringkasan kamar, fasilitas, penawaran musiman, galeri dasar 8 foto, ulasan contoh, CTA |
| 02 | Tentang / About | `pages/tentang.html` | Cerita properti, visi & misi, nilai layanan, alamat demo, embed Google Maps |
| 03 | Tipe Kamar / Rooms | `pages/tipe-kamar.html` | Filter kategori kamar, daftar 4 tipe kamar, tabel perbandingan luas/kapasitas/tarif contoh |
| 04 | Detail Kamar / Room Detail | `pages/detail-kamar.html` | Switcher kamar (`?room=...`), foto & spesifikasi lengkap, accordion kebijakan, formulir pertanyaan reservasi demo |
| 05 | Fasilitas / Facilities | `pages/fasilitas.html` | Kolam renang courtyard, ruang perawatan botani, daftar fasilitas lengkap beserta jam layanan |
| 06 | Restoran / Dining | `pages/restoran-dining.html` | Profil Senja Dining, jam layanan, tab filter menu ringkas, layanan makan di kamar |

## Cara Menjalankan secara Lokal
1. Ekstrak seluruh isi folder `Avara_Boutique_WEBSITE` ke komputer Anda.
2. **Cara paling mudah**: klik dua kali `index.html` untuk membukanya langsung di browser modern (Chrome, Firefox, Safari, Edge). Seluruh aset CSS, JS, dan foto memakai path relatif sehingga berjalan tanpa instalasi tambahan.
3. **Dengan server lokal (disarankan untuk pengujian SEO/URL)**:
   ```bash
   python3 -m http.server 8080
   ```
   Lalu buka `http://localhost:8080/index.html`.

## Fitur yang Bekerja & Batasan Paket Basic
- **Sudah berfungsi (frontend-only)**: Navigasi multi-halaman dengan indikator halaman aktif, menu drawer mobile, pengalih bahasa ID/EN persisten (`localStorage`), vertical chapter rail scrollspy, filter kategori kamar, switcher detail kamar + parameter URL, tab kategori menu restoran, accordion kebijakan menginap, validasi sisi klien pada formulir pertanyaan reservasi + tautan WhatsApp otomatis, tombol kembali ke atas, peta Google Maps embed, SEO dasar, `sitemap.xml`, `robots.txt`, dan `favicon.svg`.
- **Tidak termasuk / memerlukan integrasi pihak ketiga**: Backend, database, CMS/blog dinamis, dashboard admin, login pengguna, sistem booking otomatis/ketersediaan real-time, payment gateway, dan penyimpanan formulir di server.

## Dokumentasi Lengkap Lainnya
- `README_PANDUAN_PENGGANTIAN.md` — Panduan rinci mengganti brand, konten, 8 foto, kontak, data kamar/menu, dan **potongan kode HTML asli** untuk setiap item SEO di ke-6 halaman.
- `README_TEKNIS.md` — Arsitektur folder, fungsi setiap file, teknologi, dan cara deploy.
- `KONFIGURASI_DAN_INTEGRASI.md` — Daftar status fitur, WhatsApp, Google Maps, email, domain, serta layanan eksternal.
- `CHECKLIST_SEBELUM_PUBLIKASI.md` — Daftar periksa akhir sebelum dipublikasikan.
