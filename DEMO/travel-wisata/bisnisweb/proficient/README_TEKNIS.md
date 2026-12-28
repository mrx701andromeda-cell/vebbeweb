# README Teknis — Langkah Timur (D053)

## 1. Peta Struktur Website Statis (Target Paket ZIP)

```text
LANGKAH_TIMUR_WEBSITE/
├── index.html                        # 01. Beranda Travel
├── pages/
│   ├── tentang.html                  # 02. Tentang Operator
│   ├── destinasi.html                # 03. Destinasi Wisata
│   ├── detail-destinasi.html         # 04. Detail Destinasi
│   ├── paket.html                    # 05. Paket Perjalanan
│   ├── detail-paket.html             # 06. Detail Paket & Itinerari
│   ├── aktivitas.html                # 07. Aktivitas & Galeri 12 Foto
│   └── transportasi.html             # 08. Transportasi, Akomodasi & Kontak
├── assets/
│   ├── css/
│   │   └── style.css                 # Seluruh token warna, grid Swiss, komponen responsif
│   ├── js/
│   │   ├── translations.js           # Kamus bilingual ID (default) & EN lengkap
│   │   └── main.js                   # Logika bahasa, drawer, filter, tab, accordion, lightbox, form demo
│   ├── images/                       # TEPAT 12 foto WebP teroptimasi
│   │   ├── 01-hero-padar.webp
│   │   ├── 02-misool-karst.webp
│   │   ├── 03-phinisi-deck.webp
│   │   ├── 04-sumba-wairinding.webp
│   │   ├── 05-ikat-sumba.webp
│   │   ├── 06-alor-reef.webp
│   │   ├── 07-padar-phinisi-detail.webp
│   │   ├── 08-padar-ridge-detail.webp
│   │   ├── 09-misool-lagoon-detail.webp
│   │   ├── 10-brass-compass-detail.webp
│   │   ├── 11-sumba-ridge-tree.webp
│   │   └── 12-ikat-motif-detail.webp
│   └── icons/
│       └── pictograms.svg            # Sprite referensi piktogram SVG
├── sitemap.xml                       # Peta situs untuk 8 halaman
├── robots.txt                        # Petunjuk crawler & lokasi sitemap
├── favicon.svg                       # Monogram LT SVG
├── README.md
├── README_PANDUAN_PENGGANTIAN.md
├── README_TEKNIS.md
├── KONFIGURASI_DAN_INTEGRASI.md
└── CHECKLIST_SEBELUM_PUBLIKASI.md
```

> Catatan lingkungan AI Studio: Pada proyek pratinjau ini, `index.html` berada di root proyek, sedangkan folder `pages/`, `assets/`, `sitemap.xml`, `robots.txt`, dan `favicon.svg` diletakkan di dalam `public/` agar server pratinjau maupun `vite build` dapat menyajikannya di path relatif standar (`./pages/...`, `./assets/...`).

## 2. Teknologi & Dependensi
- **HTML5 semantik**: Landmark `header`, `nav`, `main`, `section`, `article`, `footer`, dan atribut aksesibilitas (`aria-current`, `aria-expanded`, `aria-pressed`, `role="dialog"`).
- **CSS3 murni** (`assets/css/style.css`): Tanpa framework CSS eksternal atau preprocessor. Menggunakan CSS Custom Properties (`--lt-ink`, `--lt-ivory`, `--lt-brass`).
- **JavaScript murni** (`assets/js/translations.js` dan `assets/js/main.js`): Tanpa dependensi library JS pihak ketiga.
- **Google Fonts**: `Big Shoulders Display` (600, 700, 800), `Plus Jakarta Sans` (400, 500, 600, 700), dan `IBM Plex Mono` (400, 500) dimuat melalui `<link>` CDN dengan fallback sistem.
- **Ikon SVG inline**: Seluruh ikon tombol dan piktogram dirender inline di HTML agar tetap tampil tajam ketika dibuka langsung lewat protokol `file://` tanpa error CORS.

## 3. Cara Menjalankan & Publikasi
- **Lokal tanpa server**: Klik ganda `index.html`.
- **Lokal dengan server statis**:
  ```bash
  python3 -m http.server 8000
  ```
  Lalu buka `http://localhost:8000`.
- **Publikasi ke hosting statis (cPanel / Netlify / Cloudflare Pages)**:
  1. Unggah isi folder `LANGKAH_TIMUR_WEBSITE/` ke direktori publik (`public_html` atau root deploy).
  2. Aktifkan SSL/HTTPS di panel hosting.
  3. Perbarui URL `https://langkahtimur-demo.id` di seluruh file HTML, `sitemap.xml`, dan `robots.txt`.

## 4. Batasan Teknis
- Formulir di `pages/detail-paket.html` berjalan di sisi browser (frontend-only) dan tidak menyimpan data ke database.
- Sistem dwibahasa bekerja di sisi klien menggunakan `localStorage` pada URL yang sama; oleh karena itu halaman ID dan EN tidak diindeks sebagai dua URL terpisah oleh mesin pencari.
- Tidak ada CMS, login, database, booking otomatis, atau payment gateway.
