# Telaga House — Website Demo D090 (Signature Web Proficient)

Website statis multi-page bilingual (Bahasa Indonesia default / English) untuk **Telaga House**, kategori **Villa**, paket **Signature Web Proficient** VEBBEWEB.

## Ringkasan Isi ZIP
- **Jumlah halaman HTML**: **10 halaman** tepat (`index.html` + 9 halaman di `pages/`)
- **Jumlah foto WebP**: **14 file** tepat di `assets/images/` (sesuai batas maksimal 14 foto)
- **Bahasa**: Bilingual penuh ID (default) / EN dengan `localStorage` (`telaga_house_lang`)
- **Arah Desain D090**: Neo-brutalist digital dengan batas tegas, blok bold, tipografi kondensasi (`Barlow Condensed` + `DM Sans` + `IBM Plex Mono`), palet **Deep Forest (#14261E)**, **Limestone (#EFECE4)**, dan **Muted Copper (#B56B45)**, serta aksen potongan organik & siluet botani SVG.

## Pemetaan 10 Halaman & Menu Navigasi
| No | Nama Halaman | File Aktual | Posisi Menu |
|---|---|---|---|
| 01 | Beranda Villa | `index.html` | Menu Utama #1 |
| 02 | Tentang Villa | `pages/tentang.html` | Menu Utama #2 |
| 03 | Tipe Villa & Unit | `pages/tipe-unit.html` | Menu Utama #3 |
| 04 | Detail Unit Villa | `pages/detail-unit.html` | Dropdown "Lainnya" + Footer + Mobile |
| 05 | Fasilitas Villa | `pages/fasilitas.html` | Menu Utama #4 |
| 06 | Pengalaman Menginap | `pages/pengalaman.html` | Dropdown "Lainnya" + Footer + Mobile |
| 07 | Paket & Penawaran | `pages/paket-penawaran.html` | Menu Utama #5 |
| 08 | Layanan Tambahan | `pages/layanan-tambahan.html` | Dropdown "Lainnya" + Footer + Mobile |
| 09 | Galeri Villa | `pages/galeri.html` | Menu Utama #6 |
| 10 | Lokasi & Atraksi Sekitar | `pages/lokasi-atraksi.html` | Menu Utama #7 + Tombol CTA |

*(Navigasi utama desktop berisi 7 tautan langsung + 1 dropdown "Lainnya" = total 8 item menu utama, sesuai batas maksimal 8 menu utama).*

## Fitur Frontend yang Sudah Berfungsi
- Navigasi multi-page sticky dengan penanda halaman aktif
- Menu mobile full-height dengan daftar 10 halaman
- Pengalih bahasa ID / EN penuh di seluruh halaman (tersimpan di `localStorage`)
- Galeri interaktif 14 foto dengan filter kategori & Lightbox (tombol Previous/Next/Escape)
- Penyaring tipe unit (Semua / Pasangan / Keluarga)
- Tab interaktif ruang unit pada `pages/detail-unit.html`
- Testimonial Slider & FAQ Accordion
- Formulir pertanyaan demo dengan validasi sisi klien & tautan handoff ke WhatsApp
- Tombol WhatsApp melayang, Back to Top, dan animasi Scroll Reveal

## Fitur yang Memerlukan Layanan Eksternal / Backend
- Sistem booking/reservasi otomatis & kalender ketersediaan real-time
- Payment gateway / pembayaran online
- Pengiriman & penyimpanan formulir ke database server atau email otomatis
- CMS / dashboard admin
- Peta produksi resmi Google Maps API (saat ini menggunakan embed OpenStreetMap demo tanpa API key + tautan Google Maps)

## Cara Menjalankan Secara Lokal
1. Ekstrak file `D090_TELAGA_HOUSE_WEBSITE_FINAL.zip`.
2. Buka folder `TELAGA_HOUSE_WEBSITE/`.
3. Buka `index.html` langsung di browser modern **atau** jalankan server statis lokal (misalnya ekstensi Live Server VS Code) agar pengalaman navigasi dan font berjalan optimal.
4. Untuk mengganti konten demo dan SEO, baca **`README_PANDUAN_PENGGANTIAN.md`**.

## Dokumentasi Lengkap di Root ZIP
- `README_PANDUAN_PENGGANTIAN.md` — panduan rinci penggantian teks, foto, kontak, bilingual, dan kode SEO aktual per halaman (lengkap dengan Ctrl+F)
- `README_TEKNIS.md` — struktur teknis folder, CSS, JS, aset, dan cara publikasi
- `CHECKLIST_SEBELUM_PUBLIKASI.md` — daftar pemeriksaan akhir sebelum go-live
- `KONFIGURASI_DAN_INTEGRASI.md` — status setiap layanan & konfigurasi eksternal
