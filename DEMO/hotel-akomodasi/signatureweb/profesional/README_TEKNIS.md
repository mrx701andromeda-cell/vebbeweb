# Dokumentasi Teknis — Omah Svarna (D099)

## Struktur Folder Akhir
```text
Omah_Svarna_WEBSITE/
├── index.html
├── favicon.svg
├── robots.txt
├── sitemap.xml
├── README.md
├── README_PANDUAN_PENGGANTIAN.md
├── README_TEKNIS.md
├── CHECKLIST_SEBELUM_PUBLIKASI.md
├── KONFIGURASI_DAN_INTEGRASI.md
├── pages/
│   ├── tentang.html
│   ├── tipe-kamar.html
│   ├── detail-kamar.html
│   ├── fasilitas.html
│   ├── restoran-dining.html
│   ├── paket-menginap.html
│   ├── pengalaman-aktivitas.html
│   ├── galeri-properti.html
│   ├── penawaran-khusus.html
│   ├── ulasan-tamu.html
│   └── panduan-menginap.html
└── assets/
    ├── css/style.css
    ├── js/translations.js
    ├── js/main.js
    ├── icons/blueprint-grid.svg
    └── images/ (18 file WebP: 01-...webp s.d. 18-...webp)
```

## Sistem Desain
- **Font:** `Barlow Condensed` (display), `DM Sans` (body), `JetBrains Mono` (spesifikasi & indeks).
- **Layout:** Flex app-shell dengan fixed left rail `256px` pada viewport `>= 1024px`, dan topbar kompak `60px` + slide-over drawer pada tablet/HP.
- **Motif:** Bingkai foto lengkung `.arch-frame` & garis grid blueprint `.blueprint-surface`.

## Modul JavaScript (`assets/js/main.js`)
- Pengontrol bahasa `ID / EN` dengan penyimpanan `localStorage` (`omah_svarna_lang`).
- Drawer navigasi mobile (`#sideRail`, `#menuTrigger`, `#railBackdrop`).
- Filter kategori generik (`data-filter-group` untuk kamar & galeri).
- Tab interaktif dengan dukungan hash URL (`detail-kamar.html#twin`, `#suite`, `#exec`).
- Lightbox layar penuh dengan navigasi klik & keyboard (`Escape`, `ArrowLeft`, `ArrowRight`).
- Slider testimoni, akordeon FAQ, salin kode voucher ke clipboard, kalkulator estimasi menginap cepat, dan validasi formulir demo frontend.
- Penghormatan `prefers-reduced-motion` untuk aksesibilitas.

## Hosting & Build
Paket ini murni **HTML/CSS/JS statis** tanpa langkah build atau server Node.js. Cukup unggah seluruh isi folder `Omah_Svarna_WEBSITE/` ke Apache, Nginx, Cloudflare Pages, Netlify, atau Vercel.
