# README_TEKNIS — Telaga House (D090)

## Struktur Folder Aktual
```text
TELAGA_HOUSE_WEBSITE/
├── index.html
├── pages/
│   ├── tentang.html
│   ├── tipe-unit.html
│   ├── detail-unit.html
│   ├── fasilitas.html
│   ├── pengalaman.html
│   ├── paket-penawaran.html
│   ├── layanan-tambahan.html
│   ├── galeri.html
│   └── lokasi-atraksi.html
├── assets/
│   ├── css/
│   │   └── style.css
│   ├── js/
│   │   ├── main.js
│   │   └── translations.js
│   ├── images/
│   │   └── 01-hero-telaga-estate.webp ... 14-detail-dapur-tembaga.webp (14 file tepat)
│   └── icons/
│       └── brand-mark.svg
├── sitemap.xml
├── robots.txt
├── favicon.svg
├── README.md
├── README_PANDUAN_PENGGANTIAN.md
├── README_TEKNIS.md
├── CHECKLIST_SEBELUM_PUBLIKASI.md
└── KONFIGURASI_DAN_INTEGRASI.md
```

## Fungsi File Utama
- **`index.html`**: Halaman Beranda dengan komposisi asimetris, mosaik 3 foto hero, horizontal category strip, highlight 3 unit, panel arsitektur berlapis, 4 keunggulan, 4 fasilitas, slider testimoni, dan CTA banner.
- **`pages/*.html`**: 9 halaman terpisah dengan struktur unik sesuai fungsi masing-masing (tentang, tipe unit, detail unit ber-tab, fasilitas, pengalaman timeline, paket & FAQ, layanan tambahan, galeri 14 foto Lightbox, lokasi + form demo + FAQ).
- **`assets/css/style.css`**: Sistem desain neo-brutalist lengkap (Deep Forest `#14261E`, Limestone `#EFECE4`, Muted Copper `#B56B45`), grid responsif desktop/tablet/HP, animasi reveal hemat performa, `prefers-reduced-motion`, Lightbox, slider, tabs, accordion, form, footer, floating buttons.
- **`assets/js/translations.js`**: Kamus terjemahan lengkap ID (default) & EN untuk seluruh teks UI, form, caption, FAQ, dan metadata dinamis.
- **`assets/js/main.js`**: Seluruh interaksi vanilla JS tanpa framework berat maupun build step.

## Teknologi & Dependensi Eksternal
- HTML5 semantik, CSS3 modern (Grid, Flexbox, custom properties, `clip-path`), JavaScript ES5/ES6 vanilla.
- Google Fonts via CDN: `Barlow Condensed`, `DM Sans`, `IBM Plex Mono` (fallback aman ke font sistem bila offline).
- Peta demo via iframe OpenStreetMap (tanpa API key).
- Format gambar: **WebP** teroptimasi (`total ±2.3 MB` untuk seluruh 14 foto).

## Menjalankan Lokal & Publikasi
- Tidak memerlukan `npm install`, bundler, atau database.
- Upload seluruh isi folder `TELAGA_HOUSE_WEBSITE/` langsung ke root directory hosting (`public_html/` di cPanel, Netlify Drop, Vercel Static, atau GitHub Pages).
- Pastikan `index.html` berada tepat di root folder publik.

## Batasan Teknis yang Diketahui
- Penggantian bahasa ID/EN dilakukan di sisi klien pada URL yang sama.
- Formulir pertanyaan tidak menyimpan data ke server backend.
- Pastikan mengganti `https://GANTI-DOMAIN-FINAL.com` di seluruh file HTML, `sitemap.xml`, dan `robots.txt` setelah domain final tersedia.
