# README Teknis — Kamar Kawan (D068)

## Peta Struktur Folder Aktual
```text
KAMAR_KAWAN_WEBSITE/
├── index.html
├── pages/
│   ├── aturan-penghuni.html
│   ├── detail-kamar.html
│   ├── fasilitas-bersama.html
│   ├── galeri.html
│   ├── harga-sewa.html
│   ├── ketersediaan.html
│   ├── lokasi-lingkungan.html
│   ├── tentang.html
│   └── tipe-kamar.html
├── assets/
│   ├── css/
│   │   └── style.css
│   ├── js/
│   │   ├── main.js
│   │   ├── translations.js
│   │   └── utils.js
│   └── images/
│       ├── kamar-bathroom-clean.jpg
│       ├── kamar-compact-studio.jpg
│       ├── kamar-courtyard-parking.jpg
│       ├── kamar-hero-facade.jpg
│       ├── kamar-shared-kitchen.jpg
│       └── kamar-suite-interior.jpg
├── favicon.svg
├── sitemap.xml
├── robots.txt
├── README.md
├── README_TEKNIS.md
├── README_PANDUAN_PENGGANTIAN.md
├── KONFIGURASI_DAN_INTEGRASI.md
└── CHECKLIST_SEBELUM_PUBLIKASI.md
```

## Teknologi & Dependensi
- **HTML5 semantik** tanpa framework/bundler.
- **CSS3 murni** (`assets/css/style.css`) dengan variabel `:root`, grid/flexbox responsif, `clip-path` diagonal, dan `prefers-reduced-motion`.
- **JavaScript ES5/ES6 murni**:
  - `assets/js/utils.js`: helper murni (`DEMO_WA_PHONE`, `normalizeLang`, `formatIDR`, `estimateRentCost`, `filterItemsByCategory`, `validateAvailabilityForm`, `buildWhatsAppUrl`).
  - `assets/js/translations.js`: kamus lengkap `window.KAMAR_TRANSLATIONS` pasangan `id` & `en`.
  - `assets/js/main.js`: controller UI (bahasa tersimpan di `localStorage` kunci `kamar_kawan_lang`, dropdown, drawer mobile, filter, tab, accordion, estimator biaya, slider testimoni, Lightbox, validasi form -> ringkasan WhatsApp manual, back-to-top, fallback gambar).
- **Google Fonts:** `Plus Jakarta Sans` (400–700) dan `IBM Plex Mono` (400–500).
- **Google Maps Embed:** `iframe` di `pages/lokasi-lingkungan.html` mengarah ke kawasan Pogung Baru, Sleman, Yogyakarta.

## Cara Publikasi (Hosting Statis)
Website ini tidak membutuhkan proses build. Cukup unggah seluruh isi folder `KAMAR_KAWAN_WEBSITE/` ke root direktori publik hosting (`public_html` pada cPanel, Netlify, Cloudflare Pages, atau Vercel Static). Pastikan SSL/HTTPS aktif dan perbarui domain placeholder `https://kamarkawan.example` di seluruh HTML, `sitemap.xml`, dan `robots.txt`.

## Batasan Teknis yang Diketahui
- Penggantian bahasa ID/EN dilakukan di sisi klien pada URL yang sama (bukan dua folder URL terpisah `/id/` dan `/en/`).
- Formulir di `pages/ketersediaan.html` hanya memvalidasi input dan membuat tautan `wa.me` manual; tidak ada backend penyimpanan data.
- Status ketersediaan unit adalah data statis yang wajib diperbarui manual di HTML.
