# README TEKNIS — JalanJauh Rent

Dokumentasi teknis untuk pengembang atau tim VEBBEWEB yang mengelola struktur kode **JalanJauh Rent (D088 Signature Web Proficient)**.

## 1. Struktur Folder Aktual
```text
JalanJauhRent_WEBSITE/
├── index.html                        # Halaman 01: Beranda Rental
├── pages/
│   ├── tentang.html                  # Halaman 02: Tentang Rental
│   ├── katalog-kendaraan.html        # Halaman 03: Katalog Kendaraan
│   ├── detail-kendaraan.html         # Halaman 04: Detail Kendaraan
│   ├── paket-sewa.html               # Halaman 05: Paket Sewa
│   ├── syarat-penyewaan.html         # Halaman 06: Syarat Penyewaan
│   ├── antar-jemput.html             # Halaman 07: Layanan Antar-Jemput
│   ├── panduan-penyewaan.html        # Halaman 08: Panduan Penyewaan & FAQ
│   ├── asuransi-keamanan.html        # Halaman 09: Asuransi & Keamanan
│   └── area-layanan.html             # Halaman 10: Area Layanan
├── assets/
│   ├── css/
│   │   └── style.css                 # Sistem desain modular bento D088
│   ├── js/
│   │   ├── translations.js           # Konfigurasi bisnis, 14 data foto, 9 data armada, kamus ID/EN
│   │   └── main.js                   # Header, footer, bahasa, lightbox, filter, tab, kalkulator, form
│   ├── images/                       # 10 foto lokal WebP (total ~1,1 MB)
│   │   ├── 01-hero-armada.webp
│   │   ├── 02-mobil-mpv-keluarga.webp
│   │   ├── 03-mobil-city-hatchback.webp
│   │   ├── 04-mobil-compact-suv.webp
│   │   ├── 05-mobil-sedan-eksekutif.webp
│   │   ├── 06-mobil-van-wisata.webp
│   │   ├── 11-layanan-serah-terima.webp
│   │   ├── 12-layanan-antar-bandara.webp
│   │   ├── 13-layanan-inspeksi-unit.webp
│   │   └── 14-layanan-interior-kabin.webp
│   └── icons/                        # Folder cadangan ikon lokal (saat ini ikon UI memakai inline SVG)
├── favicon.svg                       # Monogram geometris JJ
├── robots.txt                        # Aturan crawling dasar
├── sitemap.xml                       # Peta situs untuk 10 halaman HTML
├── README.md
├── README_PANDUAN_PENGGANTIAN.md
├── README_TEKNIS.md
├── KONFIGURASI_DAN_INTEGRASI.md
└── CHECKLIST_SEBELUM_PUBLIKASI.md
```

## 2. Teknologi & Dependensi
- **HTML5 semantik** dengan landmark `<header>`, `<main>`, `<footer>`, breadcrumb, dan atribut ARIA.
- **CSS3 murni** (`assets/css/style.css`): CSS Custom Properties, 12-column responsive bento grid, `backdrop-filter`, `prefers-reduced-motion`, tanpa framework eksternal.
- **JavaScript Vanilla (ES6)** (`assets/js/translations.js` + `assets/js/main.js`): nol library npm, nol proses build.
- **Google Fonts**: `Outfit` (heading) dan `Plus Jakarta Sans` (body) dimuat lewat `<link rel="stylesheet">` dengan fallback `system-ui`.
- **Google Maps Embed**: digunakan pada `pages/area-layanan.html` via `<iframe>`.

## 3. Cara Kerja Sistem Bilingual (ID / EN)
- Bahasa default ditetapkan pada `window.JJ_CONFIG.defaultLang` (`"id"`).
- Pilihan pengguna disimpan di `localStorage` dengan kunci `jj_rent_lang` agar konsisten saat berpindah antar 10 halaman maupun saat halaman di-refresh.
- Elemen teks diterjemahkan melalui tiga mekanisme:
  1. Atribut `data-i18n="kunci"` → membaca `window.JJ_I18N[lang][kunci]`.
  2. Blok konten paralel `data-lang-block="id"` dan `data-lang-block="en"` (otomatis di-toggle atribut `hidden`).
  3. Atribut `data-i18n-placeholder` dan `data-gallery-alt` untuk placeholder formulir dan teks alternatif gambar.
- `document.title` dan `<meta name="description">` disinkronkan saat bahasa diganti di browser, tetapi nilai awal di file HTML tetap berbahasa Indonesia sebagai sumber SSR/crawler.

## 4. Cara Menjalankan & Deploy
- **Tanpa proses build.** Tidak perlu `npm install`, Node.js, atau database.
- Untuk menguji lokal: jalankan `python3 -m http.server 8080` di dalam folder `JalanJauhRent_WEBSITE/`, lalu akses `http://localhost:8080`.
- Untuk deploy: unggah **seluruh isi folder** `JalanJauhRent_WEBSITE/` ke root publik (`public_html` pada cPanel, Netlify Drop, Vercel Static, Cloudflare Pages, atau GitHub Pages). Pastikan folder `pages/` dan `assets/` berada satu level dengan `index.html`.

## 5. Batasan Teknis yang Diketahui
- Tidak menggunakan database, autentikasi pengguna, CMS, maupun payment gateway.
- Formulir di `pages/panduan-penyewaan.html` dan kalkulator di `pages/paket-sewa.html` berjalan 100% di sisi browser (frontend-only) dan mengarahkan ringkasan ke tautan `wa.me`.
- Parameter `hreflang` URL terpisah tidak diaktifkan karena versi ID dan EN menggunakan satu URL yang sama (penggantian teks di sisi klien).
- Jika pengguna offline, Google Fonts akan otomatis jatuh ke font sistem (`system-ui`) dan iframe Google Maps tidak tampil, sementara seluruh navigasi, gambar lokal, dan komponen tetap berfungsi penuh.
