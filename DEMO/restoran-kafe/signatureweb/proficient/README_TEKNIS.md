# README TEKNIS — Sambal Sore (D086)

## 1. Peta Struktur Folder Aktual
```text
Sambal_Sore_WEBSITE/
├── index.html                        # 01. Beranda
├── pages/
│   ├── tentang.html                  # 02. Tentang Restoran
│   ├── menu-makanan.html             # 03. Menu Makanan
│   ├── detail-menu.html              # 04. Detail Menu
│   ├── menu-minuman.html             # 05. Menu Minuman
│   ├── paket-promo.html              # 06. Paket & Promo
│   ├── suasana-area.html             # 07. Suasana & Area + Galeri Lightbox (14 foto)
│   ├── fasilitas.html                # 08. Fasilitas Restoran
│   ├── reservasi.html                # 09. Reservasi Meja
│   └── catering-acara.html           # 10. Catering & Acara
├── assets/
│   ├── css/
│   │   └── style.css                 # Sistem desain D086 lengkap
│   ├── js/
│   │   ├── translations.js           # Kamus ID/EN & data detail menu
│   │   └── main.js                   # Interaksi navigasi, filter, lightbox, form, i18n
│   ├── images/                       # Tepat 14 file WebP teroptimasi
│   ├── icons/                        # Direktori aset ikon tambahan (opsional)
│   └── fonts/                        # Direktori font lokal (opsional; saat ini via Google Fonts)
├── sitemap.xml                       # Peta situs 10 URL
├── robots.txt                        # Instruksi crawler
├── favicon.svg                       # Ikon cobek geometris Sambal Sore
├── README.md
├── README_PANDUAN_PENGGANTIAN.md
├── README_TEKNIS.md
├── CHECKLIST_SEBELUM_PUBLIKASI.md
└── KONFIGURASI_DAN_INTEGRASI.md
```

## 2. Teknologi & Dependensi
- **HTML5 semantik**: Tanpa framework JS eksternal dan tanpa proses build wajib (`npm run build` tidak diperlukan untuk hosting statis).
- **CSS3 kustom** (`assets/css/style.css`): CSS custom properties (`:root`), CSS Grid/Flexbox, `prefers-reduced-motion` support, responsive breakpoint `640px / 680px / 720px / 960px / 1024px / 1080px`.
- **Vanilla JavaScript ES5/ES6 kompatibel** (`assets/js/translations.js`, `assets/js/main.js`).
- **Tipografi**: `Archivo`, `Plus Jakarta Sans`, dan `IBM Plex Mono` dimuat dari Google Fonts CDN.
- **Gambar**: 14 file format `.webp` lokal (total ±1,4 MB).
- **Peta**: OpenStreetMap embed iframe (tidak memerlukan API key) + tautan keluar Google Maps.

## 3. Cara Menjalankan Lokal & Deploy
- **Langsung dibuka**: Buka `index.html` di browser modern (Chrome, Firefox, Edge, Safari).
- **Server lokal (opsional)**:
  ```bash
  cd Sambal_Sore_WEBSITE
  python3 -m http.server 8000
  ```
  Lalu akses `http://localhost:8000/`.
- **Deployment ke Hosting Statis**: Upload seluruh isi folder `Sambal_Sore_WEBSITE/` ke root direktori publik (`public_html` di cPanel, Netlify Drop, Vercel Static, Cloudflare Pages, atau GitHub Pages). Tidak memerlukan Node.js, PHP, atau database.

## 4. Batasan Teknis yang Diketahui
- Sistem bahasa ID/EN berjalan di sisi klien menggunakan `localStorage` pada URL yang sama; dua versi bahasa tidak menghasilkan dua URL terpisah untuk pengindeksan mesin pencari.
- Formulir `pages/reservasi.html` dan `pages/catering-acara.html` tidak menyimpan data ke database; keduanya melakukan validasi klien lalu membentuk tautan pesan WhatsApp (`wa.me`).
- Jika koneksi internet mati saat membuka lokal, Google Fonts akan fallback ke font sistem (`system-ui` / `monospace`) dan embed peta tidak tampil, tetapi seluruh gambar lokal WebP tetap muncul normal.
