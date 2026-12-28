# Kirana Lodging — Website Statis Multi-Page (D063)

Website statis murni (**HTML5, CSS3, Vanilla JavaScript**) untuk demo portofolio **VEBBEWEB — D063: Kirana Lodging** (Hotel & Akomodasi, paket *Business Web Professional*).

## Ringkasan Paket & Batas Aset
- **Total Halaman HTML:** **10 halaman** (`index.html` + 9 file di `pages/`).
- **Total Foto Unik:** **14 foto asli hotel** di `assets/images/` (mengikuti batas konservatif dari catatan konsistensi prompt 14 vs 16).
- **Bilingual:** Bahasa Indonesia (`ID`, default) dan Bahasa Inggris (`EN`), tersimpan di `localStorage`.
- **Teknologi:** HTML5 + CSS3 + Vanilla JS (tanpa React, Tailwind, bundler, atau `node_modules`).

## Pemetaan Halaman & Menu Utama
| No | Menu ID / EN | File HTML | Fungsi Utama |
| :- | :--- | :--- | :--- |
| 01 | Beranda / Home | `index.html` | Magazine cover hero, cek ketersediaan demo, filosofi ruang, Room Chapter Stage interaktif, folio properti, slider testimoni, peta grayscale & kontak |
| 02 | Tentang / About | `pages/tentang.html` | Profil hotel, filosofi arsitektur galeri, visi & misi, tahapan konsep, 4 pilar layanan |
| 03 | Kamar / Rooms | `pages/kamar.html` | Filter kategori kamar, kartu 4 tipe kamar, tabel perbandingan, akordeon kebijakan |
| 04 | Detail Kamar / Room Detail | `pages/detail-kamar.html` | Tab switcher kamar (`?room=`), spesifikasi, foto kamar mandi, fasilitas lengkap, formulir simulasi reservasi demo |
| 05 | Fasilitas / Facilities | `pages/fasilitas.html` | Tab kolam & lobi, spa & gym, ruang rapat, layanan umum, jadwal operasional |
| 06 | Restoran / Dining | `pages/restoran.html` | Svara Dining, Kopi Kala Lounge, tab menu & harga contoh demo |
| 07 | Paket / Packages | `pages/paket.html` | Filter 4 paket menginap, benefit, syarat & ketentuan |
| 08 | Aktivitas / Experiences | `pages/pengalaman.html` | Aktivitas dalam properti, filter area sekitar, tabel estimasi jarak |
| 09 | Galeri / Gallery | `pages/galeri.html` | Seluruh 14 foto hotel dengan filter kategori & Lightbox keyboard |
| 10 | Promo / Offers | `pages/penawaran.html` | 4 promo musiman dengan tombol salin kode + akordeon FAQ lengkap |

## Cara Menjalankan di Lokal
1. Ekstrak folder `Kirana_Lodging_WEBSITE/`.
2. Klik dua kali `index.html` untuk membuka langsung di browser **atau** jalankan server statis lokal:
   - Python: `python3 -m http.server 8080` lalu buka `http://localhost:8080`.
   - VS Code: gunakan ekstensi *Live Server*.

## Fitur yang Berfungsi Langsung (Frontend)
- Navigasi multipage sticky + menu aktif otomatis + drawer mobile 10 tautan
- Pengalih bahasa ID / EN persisten lintas halaman (`localStorage`)
- Galeri interaktif dengan Lightbox (klik, panah `←`/`→`, `Esc`)
- Filter kategori (kamar, paket, pengalaman, galeri)
- Tab interaktif (detail kamar, fasilitas, menu restoran)
- Slider testimoni & akordeon FAQ/kebijakan
- Tombol salin kode promo dengan notifikasi toast
- Validasi formulir simulasi reservasi & ringkasan menuju WhatsApp
- Tombol mengambang WhatsApp & tombol Back to Top
- Embed Google Maps lokasi demo

## Fitur yang Memerlukan Layanan / Backend Eksternal
- Pengiriman formulir otomatis ke email/database (saat ini simulasi front-end menuju WhatsApp)
- Sistem booking real-time & manajemen ketersediaan kamar
- Payment gateway & pembayaran online
- Analitik (GA4/Pixel) & verifikasi Search Console

## Dokumentasi Lengkap
- `README_PANDUAN_PENGGANTIAN.md` — panduan penggantian data demo & kode SEO aktual per halaman
- `README_TEKNIS.md` — struktur folder, sumber foto, & petunjuk deploy
- `CHECKLIST_SEBELUM_PUBLIKASI.md` — daftar cek QA sebelum tayang
- `KONFIGURASI_DAN_INTEGRASI.md` — tabel status layanan & integrasi eksternal
