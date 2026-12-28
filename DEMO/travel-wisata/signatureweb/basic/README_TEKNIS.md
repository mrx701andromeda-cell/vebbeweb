# README Teknis — Peta Rasa Travel (D077)

## 1. Peta Struktur Folder Aktual
```text
PETA_RASA_TRAVEL_WEBSITE/
├── index.html
├── pages/
│   ├── tentang-operator.html
│   ├── destinasi-wisata.html
│   ├── detail-destinasi.html
│   ├── paket-perjalanan.html
│   ├── detail-paket.html
│   ├── aktivitas-pengalaman.html
│   └── transportasi-akomodasi.html
├── assets/
│   ├── css/
│   │   └── style.css
│   ├── js/
│   │   ├── translations.js
│   │   └── main.js
│   ├── images/
│   │   ├── 01-hero-archipelago-coast.jpg
│   │   ├── 02-dest-raja-ampat-lagoon.jpg
│   │   ├── 03-dest-dieng-highlands.jpg
│   │   ├── 04-dest-jogja-heritage.jpg
│   │   ├── 05-dest-tanah-lot-coast.jpg
│   │   ├── 06-dest-bedugul-lake.jpg
│   │   ├── 07-dest-culinary-trail.jpg
│   │   ├── 08-about-travel-journal.jpg
│   │   ├── 09-activity-snorkeling-reef.jpg
│   │   └── 10-stay-eco-lodge.jpg
│   └── icons/
│       ├── whatsapp.svg
│       └── arrow-up.svg
├── sitemap.xml
├── robots.txt
├── favicon.svg
├── README.md
├── README_PANDUAN_PENGGANTIAN.md
├── README_TEKNIS.md
├── CHECKLIST_SEBELUM_PUBLIKASI.md
└── KONFIGURASI_DAN_INTEGRASI.md
```

## 2. Teknologi & Dependensi
- **HTML5 semantik** tanpa framework maupun proses build.
- **CSS3 kustom** di `assets/css/style.css` (CSS variables, Grid, Flexbox, media queries `1080px`/`920px`/`640px`, `prefers-reduced-motion`).
- **JavaScript Vanilla (ES6)** tanpa bundler:
  - `assets/js/translations.js`: menyimpan `PETA_RASA_CONFIG`, `PETA_RASA_DESTINATIONS` (6 objek), `PETA_RASA_PACKAGES` (4 objek + itinerary per hari), dan kamus `PETA_RASA_I18N` (`id` & `en`).
  - `assets/js/main.js`: menerapkan translasi, menyimpan pilihan bahasa di `localStorage["peta_rasa_lang"]`, mengelola drawer mobile, filter kategori/durasi, tab, accordion, Lightbox, halaman detail berbasis query string (`?slug=`, `?id=`), validasi form client-side, fallback gambar error, scroll reveal (`IntersectionObserver`), dan tombol kembali ke atas.
- **Google Fonts (eksternal CDN):** `Archivo`, `DM Sans`, dan `IBM Plex Mono` (memiliki fallback font sistem jika dibuka offline).
- **Google Maps Embed (eksternal iframe):** hanya pada `pages/tentang-operator.html`.

## 3. Catatan Arsitektur Penting
- **Path relatif:** seluruh tautan halaman, CSS, JS, dan foto menggunakan path relatif sehingga aman dipindahkan ke komputer/hosting mana pun.
- **Pengelolaan ikon tombol mengambang:** `whatsapp.svg` dan `arrow-up.svg` tersedia di `assets/icons/`, sedangkan tombol mengambang memakai inline SVG agar jumlah tag `<img>` tepat 10 sesuai kuota foto.
- **Batas foto:** halaman `pages/detail-destinasi.html` dan `pages/detail-paket.html` memiliki 0 tag `<img>` statis dan merender gambar terpilih dari `assets/images/` secara dinamis lewat JavaScript.
- **Bilingual SEO:** penggantian bahasa berjalan di sisi klien pada URL yang sama; jangan mengklaim versi ID dan EN terindeks sebagai dua URL terpisah oleh mesin pencari.

## 4. Cara Menjalankan & Publikasi
- **Lokal:** buka `index.html` atau jalankan `python3 -m http.server 8080` di dalam folder `PETA_RASA_TRAVEL_WEBSITE/`.
- **Publikasi (Static Hosting):** unggah seluruh isi folder `PETA_RASA_TRAVEL_WEBSITE/` ke direktori root hosting statis (misalnya `public_html` pada cPanel, Netlify, Cloudflare Pages, atau GitHub Pages). Tidak ada perintah `npm install` maupun `npm run build` yang diperlukan.
- **Setelah domain aktif:** perbarui `https://petarasatravel.example` di seluruh tag `canonical`, `og:url`, `og:image`, `twitter:image`, JSON-LD (`index.html`), `sitemap.xml`, `robots.txt`, serta `PETA_RASA_CONFIG.domain` di `assets/js/translations.js`.
