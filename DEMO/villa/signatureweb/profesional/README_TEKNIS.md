# README_TEKNIS — Purnama Villas (D102)

## 1. Struktur Folder Aktual
```text
Purnama_Villas_WEBSITE/
├── index.html                        # Halaman 01: Beranda Villa
├── pages/
│   ├── tentang.html                  # Halaman 02: Tentang Villa & Tim
│   ├── tipe-villa.html               # Halaman 03: Kategori & Perbandingan Unit
│   ├── detail-unit.html              # Halaman 04: Detail Unit & Denah SVG
│   ├── fasilitas.html                # Halaman 05: Fasilitas Villa
│   ├── pengalaman.html               # Halaman 06: Pengalaman Menginap (Timeline)
│   ├── paket.html                    # Halaman 07: Paket & Penawaran Musiman
│   ├── layanan-tambahan.html         # Halaman 08: Layanan Tambahan
│   ├── galeri.html                   # Halaman 09: Galeri & Lightbox
│   ├── lokasi.html                   # Halaman 10: Peta Google Maps & Atraksi
│   ├── ulasan.html                   # Halaman 11: Ulasan Tamu & Slider
│   └── panduan-kebijakan.html        # Halaman 12: Kebijakan, FAQ & Form Reservasi
├── assets/
│   ├── css/
│   │   └── style.css                 # Sistem desain retro-modern (Navy, Pale Blue, Silver)
│   ├── js/
│   │   ├── translations.js           # Kamus terjemahan lengkap ID / EN
│   │   └── main.js                   # Interaksi nav, filter, tab, slider, lightbox, form
│   └── images/                       # 18 foto lokal (tepat kuota paket)
│       ├── hero-villa-twilight.jpg
│       ├── villa-bedroom-suite.jpg
│       ├── villa-living-pavilion.jpg
│       ├── villa-private-pool.jpg
│       ├── villa-dining-kitchen.jpg
│       ├── villa-garden-courtyard.jpg
│       ├── villa-outdoor-bathroom.jpg
│       ├── villa-guest-bedroom.jpg
│       ├── villa-floating-breakfast.jpg
│       ├── villa-spa-pavilion.jpg
│       ├── villa-sunset-lounge.jpg
│       ├── villa-coast-sunrise.jpg
│       ├── detail-arched-facade.jpg      # Crop detail editorial
│       ├── detail-bedroom-alcove.jpg     # Crop detail editorial
│       ├── detail-breeze-block.jpg       # Crop detail editorial
│       ├── detail-pool-loungers.jpg      # Crop detail editorial
│       ├── detail-dining-table.jpg       # Crop detail editorial
│       └── detail-pond-reflection.jpg    # Crop detail editorial
├── sitemap.xml                       # Peta situs XML untuk 12 halaman HTML
├── robots.txt                        # Aturan crawler & referensi sitemap
├── favicon.svg                       # Ikon monogram SVG Purnama Villas
├── README.md
├── README_PANDUAN_PENGGANTIAN.md
├── README_TEKNIS.md
├── CHECKLIST_SEBELUM_PUBLIKASI.md
└── KONFIGURASI_DAN_INTEGRASI.md
```

## 2. Teknologi & Dependensi
- **HTML5 semantik** dengan landmark (`<header>`, `<nav>`, `<main>`, `<footer>`), skip-link, dan atribut ARIA.
- **CSS3 murni** (`assets/css/style.css`) menggunakan CSS Custom Properties (`:root`) tanpa framework eksternal.
- **JavaScript Vanilla (ES6)** (`assets/js/translations.js`, `assets/js/main.js`) tanpa dependensi npm runtime.
- **Google Fonts**: `Fraunces` (editorial serif), `Plus Jakarta Sans` (body & navigasi), `JetBrains Mono` (angka tabular & kode referensi).

## 3. Arsitektur Bilingual (ID/EN)
- Bahasa default: **Bahasa Indonesia (`id`)**.
- Penyimpanan preferensi: `localStorage.getItem('purnama_lang')`.
- Semua teks terikat atribut `data-i18n`, `data-i18n-html`, `data-i18n-placeholder`, `data-i18n-aria`, dan `data-i18n-alt`.
- Saat tombol `ID` / `EN` ditekan, `main.js` memperbarui DOM, `<html lang="...">`, `<title>`, `<meta name="description">`, serta tautan pesan WhatsApp secara langsung.

## 4. Menjalankan & Publikasi
- **Lokal**: Buka `index.html` di browser atau jalankan server statis lokal (misalnya `python3 -m http.server 8000` atau VS Code Live Server) di dalam folder `Purnama_Villas_WEBSITE/`.
- **Hosting Statis**: Unggah seluruh isi folder `Purnama_Villas_WEBSITE/` ke direktori root publik (`public_html`, Netlify, Vercel, Cloudflare Pages, dsb.) sehingga `index.html` berada di akar domain.
- Tidak memerlukan langkah build / kompilasi untuk versi ZIP statis.
- **Catatan Vite Preview (lingkungan AI Studio)**: Di repositori sumber AI Studio, `index.html` berada di root dan `pages/`, `assets/`, `sitemap.xml`, `robots.txt`, serta `favicon.svg` berada di `public/` sehingga server dev/build menyajikan path relatif yang persis sama.

## 5. Batasan Teknis yang Diketahui
- Situs bersifat statis (frontend-only); tidak ada database, server autentikasi, ataupun sistem reservasi otomatis.
- Metadata `<title>` dan `<meta name="description">` berbahasa Inggris diperbarui di sisi klien saat pengguna mengganti bahasa ke `EN`; untuk pengindeksan URL terpisah per bahasa oleh mesin pencari diperlukan halaman URL terpisah (`/en/...`) di luar cakupan demo ini.
- Embed Google Maps membutuhkan koneksi internet agar peta tampil.
