# README Teknis — Akar Hunian (D079)

## Peta Struktur Folder Aktual

```text
AKAR_HUNIAN_WEBSITE/
├── index.html
├── pages/
│   ├── profil-developer.html
│   ├── katalog-properti.html
│   ├── detail-properti.html
│   ├── proyek-kawasan.html
│   ├── tipe-unit-denah.html
│   ├── fasilitas-lingkungan.html
│   └── skema-pembelian.html
├── assets/
│   ├── css/
│   │   └── style.css
│   ├── js/
│   │   ├── translations.js
│   │   └── main.js
│   ├── images/
│   │   ├── 01-hero-residensi-modern.jpg
│   │   ├── 02-profil-studio-arsitek.jpg
│   │   ├── 03-katalog-rumah-cempaka.jpg
│   │   ├── 04-katalog-apartemen-senja.jpg
│   │   ├── 05-katalog-kavling-bukit.jpg
│   │   ├── 06-katalog-komersial-atelier.jpg
│   │   ├── 07-proyek-kawasan-utara.jpg
│   │   ├── 08-proyek-kawasan-selatan.jpg
│   │   ├── 09-fasilitas-clubhouse-taman.jpg
│   │   └── 10-fasilitas-interior-lounge.jpg
│   └── icons/
│       └── whatsapp.svg
├── sitemap.xml
├── robots.txt
├── favicon.svg
├── README.md
├── README_PANDUAN_PENGGANTIAN.md
├── README_TEKNIS.md
├── CHECKLIST_SEBELUM_PUBLIKASI.md
└── KONFIGURASI_DAN_INTEGRASI.md
```

## Teknologi & Dependensi
- **HTML5 semantik** tanpa bundler/framework.
- **CSS3 kustom** (`assets/css/style.css`): CSS Custom Properties, Grid, Flexbox, `tabular-nums`, responsif desktop/tablet/HP, dan dukungan `prefers-reduced-motion`.
- **Vanilla JavaScript** (`assets/js/translations.js` + `assets/js/main.js`): nol dependensi NPM.
- **Google Fonts** (eksternal opsional): `Outfit` (500, 600, 700) dan `Source Sans 3` (400, 500, 600). Jika offline, fallback ke `system-ui, -apple-system, sans-serif`.
- **Peta Lokasi**: `iframe` OpenStreetMap + tautan keluar Google Maps (`https://maps.google.com/?q=...`).

## Lokasi Data & Konfigurasi Utama
- `assets/js/translations.js`:
  - `window.AKAR_CONFIG`: nomor WhatsApp, telepon, email, alamat, media sosial, jam operasional, dan tautan peta.
  - `window.AKAR_PROPERTIES`: 6 dossier properti (judul, lokasi, harga contoh, luas, highlight, spesifikasi, dan status dalam ID/EN).
  - `window.AKAR_FLOORPLANS`: 3 data denah skematik SVG (`tipe-96`, `tipe-144`, `tipe-210`).
  - `window.AKAR_I18N`: kamus terjemahan lengkap `id` dan `en`.
- `assets/js/main.js`: logika pengalih bahasa (`localStorage` key: `akar_hunian_lang`), navigasi mobile, Lightbox, filter katalog, renderer detail `?id=`, switcher SVG denah, perbandingan unit, kalkulator KPR anuitas, akordeon, dan validasi formulir.

## Publikasi (Deploy)
Unggah seluruh isi folder `AKAR_HUNIAN_WEBSITE/` ke direktori publik hosting statis (`public_html`, Netlify, Vercel static, Cloudflare Pages, atau GitHub Pages). Tidak diperlukan proses build.

## Batasan Teknis
- Website statis murni: tidak ada database, login, penyimpanan formulir sisi server, atau pengiriman email otomatis.
- Bahasa ID/EN diganti di sisi klien pada URL yang sama; jangan mengklaim dua versi bahasa terindeks terpisah oleh mesin pencari.
- `assets/fonts/` tidak dibuat karena font dimuat dari Google Fonts; buat folder tersebut hanya jika memindahkan file font ke lokal.
