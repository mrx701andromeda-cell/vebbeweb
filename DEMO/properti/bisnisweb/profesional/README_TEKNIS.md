# Dokumentasi Teknis — KotaKita Realty (D067)

## Struktur Folder Akhir

```text
KotaKita_Realty_WEBSITE/
├── index.html
├── favicon.svg
├── robots.txt
├── sitemap.xml
├── README.md
├── README_PANDUAN_PENGGANTIAN.md
├── README_TEKNIS.md
├── CHECKLIST_SEBELUM_PUBLIKASI.md
├── KONFIGURASI_DAN_INTEGRASI.md
├── assets/
│   ├── css/
│   │   └── style.css
│   ├── js/
│   │   ├── main.js
│   │   └── translations.js
│   └── images/
│       ├── 01-estate-hero.jpg
│       ├── 02-modern-villa-facade.jpg
│       ├── 03-living-pavilion.jpg
│       ├── 04-timber-facade.jpg
│       ├── 05-master-bedroom.jpg
│       ├── 06-garden-residence.jpg
│       ├── 07-penthouse-apartment.jpg
│       ├── 08-highrise-tower.jpg
│       ├── 09-commercial-arcade.jpg
│       ├── 10-land-plot-green.jpg
│       ├── 11-clubhouse-pool.jpg
│       ├── 12-biophilic-lounge.jpg
│       ├── 13-office-advisory.jpg
│       └── 14-townhouse-street.jpg
└── pages/
    ├── profil.html
    ├── katalog.html
    ├── detail-properti.html
    ├── proyek.html
    ├── tipe-unit.html
    ├── fasilitas.html
    ├── skema.html
    ├── galeri.html
    └── lokasi.html
```

## Token Desain CSS (`assets/css/style.css`)

- Warna utama: `--oxblood: #4e1d21`, `--oxblood-deep: #381216`, `--parchment: #f5efe4`, `--parchment-mid: #ece3d3`, `--ivory: #fbf8f3`, `--gold: #b09158`, `--gold-dark: #856938`.
- Font Google Fonts: `Playfair Display` (serif display + italic) dan `Jost` (sans-serif UI/micro-label).
- Motif identitas: SVG Stamped Circular Seal (`KK` monogram), bingkai arch botani (`border-radius: 280px 280px 0 0`), kartu framed double-line, watermark segel oxblood di footer.
- Breakpoint responsif: `1240px` (header beralih ke drawer mobile), `980px` (tablet 2 kolom), `640px` (HP 1 kolom). Mendukung `prefers-reduced-motion`.

## Arsitektur JavaScript (`assets/js/`)

- `translations.js`:
  - `window.KOTAKITA_CONFIG`: identitas brand, nomor WA, telepon, email, alamat, domain.
  - `window.KOTAKITA_PROPERTIES`: data 6 properti contoh (`ciumbuleuit-pavilion`, `dago-terrace-villa`, `veranda-sky-suite`, `setiabudi-timber-loft`, `braga-commerce-arcade`, `lembang-botanical-plot`).
  - `window.KOTAKITA_I18N.id` & `.en`: kamus bilingual lengkap dengan jumlah key identik.
- `main.js`: Vanilla JS IIFE tanpa dependency eksternal (`localStorage` key `kotakita_lang`).

## Pengemasan ZIP Lokal

Jalankan perintah berikut dari folder induk `KotaKita_Realty_WEBSITE`:

```bash
zip -r 067_KotaKita_Realty_WEBSITE_FINAL.zip KotaKita_Realty_WEBSITE/
```

## Hosting / Deployment

Cocok di-deploy langsung sebagai situs statis di Netlify, Vercel Static, Cloudflare Pages, GitHub Pages, atau cPanel (`public_html`). Pastikan `robots.txt`, `sitemap.xml`, dan `<link rel="canonical">` diperbarui menggunakan domain asli.
