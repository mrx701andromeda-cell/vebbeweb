# README Teknis — Awan Teduh Villa (D066)

## Struktur Folder Aktual
```text
Awan_Teduh_Villa_WEBSITE/
├── index.html
├── pages/
│   ├── tentang-villa.html
│   ├── tipe-villa.html
│   ├── detail-unit.html
│   ├── fasilitas-villa.html
│   ├── pengalaman-menginap.html
│   ├── paket-penawaran.html
│   ├── layanan-tambahan.html
│   ├── galeri-villa.html
│   └── lokasi-atraksi.html
├── assets/
│   ├── css/
│   │   └── style.css
│   ├── js/
│   │   ├── main.js
│   │   └── translations.js
│   └── images/
│       ├── at-01-hero-pavilion.jpg
│       ├── at-02-master-suite.jpg
│       ├── at-03-infinity-pool.jpg
│       ├── at-04-living-dining.jpg
│       ├── at-05-spa-bathroom.jpg
│       ├── at-06-garden-breakfast.jpg
│       ├── at-07-unit-floorplan-1br.svg
│       ├── at-08-unit-floorplan-2br.svg
│       ├── at-09-unit-floorplan-estate.svg
│       ├── at-10-masterplan-site.svg
│       ├── at-11-package-comparison.svg
│       ├── at-12-experience-rhythm.svg
│       ├── at-13-addon-services.svg
│       └── at-14-location-access.svg
├── sitemap.xml
├── robots.txt
├── favicon.svg
├── README.md
├── README_PANDUAN_PENGGANTIAN.md
├── README_TEKNIS.md
├── KONFIGURASI_DAN_INTEGRASI.md
└── CHECKLIST_SEBELUM_PUBLIKASI.md
```

## Fungsi File Inti
- **`assets/css/style.css`**: Sistem desain *Editorial Swiss Minimalism* (variabel warna `:root`, grid 12 kolom, header sticky, panel kaca `backdrop-filter: blur(14px)`, responsif desktop/tablet/HP, dukungan `prefers-reduced-motion`).
- **`assets/js/translations.js`**: Kamus terjemahan terstruktur `window.AT_TRANSLATIONS` berisi 326 kunci Bahasa Indonesia (`id`) dan 326 kunci Bahasa Inggris (`en`).
- **`assets/js/main.js`**: Logika murni tanpa framework (pengalih bahasa + `localStorage` `awan_teduh_lang`, sinkronisasi `document.title` dan `meta description`, sticky header, dropdown, mobile drawer, filter, tab, accordion, slider, lightbox keyboard, validasi form pertanyaan -> link WhatsApp, scroll reveal).
- **`sitemap.xml` & `robots.txt`**: Daftar URL statis dan aturan crawl dengan placeholder domain `https://GANTI_DENGAN_DOMAIN_FINAL`.
- **`favicon.svg`**: Ikon tab browser SVG geometris Awan Teduh Villa.

## Dependensi Eksternal
- **Google Fonts:** `Bodoni Moda` dan `Manrope` (dimuat lewat `<link>` di `<head>`). Bila dijalankan offline, browser otomatis memakai fallback `Georgia` / system sans.
- **OpenStreetMap Embed:** Peta di `pages/lokasi-atraksi.html` (`<iframe>`). Dapat diganti dengan embed Google Maps pelanggan.
- **Tidak ada bundler / Node.js / framework.** Seluruh kode HTML, CSS, JS dapat diunggah langsung ke hosting statis apa pun (cPanel, Netlify, Cloudflare Pages, Vercel, Nginx, Apache).

## Catatan Batasan Teknis
- Perubahan bahasa bekerja di sisi klien pada URL yang sama; dua bahasa tidak diindeks terpisah sebagai URL berbeda tanpa struktur `/id/` dan `/en/`.
- Tidak ada backend, database, CMS, autentikasi, atau payment gateway.
