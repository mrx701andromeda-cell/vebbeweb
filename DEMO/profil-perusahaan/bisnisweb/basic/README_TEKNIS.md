# README Teknis — Pradana Group (D037)

Dokumen ini menjelaskan struktur teknis aktual dari folder `PRADANA_GROUP_WEBSITE/`.

## 1. Peta Struktur Folder Aktual

```text
PRADANA_GROUP_WEBSITE/
├── index.html                        # 01. Beranda Perusahaan
├── pages/
│   ├── profil-sejarah.html           # 02. Profil & Sejarah
│   ├── tim-manajemen.html            # 03. Tim & Manajemen
│   ├── layanan-utama.html            # 04. Layanan Utama
│   ├── detail-layanan.html           # 05. Detail Layanan & Formulir Demo
│   └── solusi-industri.html          # 06. Solusi Industri (Tab 4 Sektor)
├── assets/
│   ├── css/
│   │   └── style.css                 # Seluruh gaya, token warna, tipografi, grid, responsif
│   ├── js/
│   │   ├── translations.js           # Kamus lengkap Bahasa Indonesia (ID) & English (EN)
│   │   └── main.js                   # Logika bahasa, navigasi mobile, tab, accordion, form demo, scroll
│   └── images/
│       ├── photo-01-hero-hq.jpg      # 1376x768 · Gedung kantor pusat / Hero
│       ├── photo-02-boardroom.jpg    # 1200x896 · Ruang rapat eksekutif
│       ├── photo-03-leadership.jpg   # 896x1200 · Potret pimpinan utama
│       ├── photo-04-strategy.jpg     # 1200x896 · Meja kajian topografi & strategi
│       ├── photo-05-project.jpg      # 1376x768 · Kawasan komersial & logistik senja
│       ├── photo-06-team.jpg         # 1200x896 · Kolaborasi tim lintas disiplin
│       ├── photo-07-heritage.jpg     # 1200x900 · Detail fasad travertine & kolam refleksi
│       └── photo-08-industry.jpg     # 1200x900 · Koridor operasional industri
├── sitemap.xml                       # Peta situs XML untuk 6 URL halaman
├── robots.txt                        # Aturan crawling dasar & lokasi sitemap
├── favicon.svg                       # Monogram geometris PG (SVG)
├── README.md                         # Ringkasan penggunaan & daftar halaman
├── README_PANDUAN_PENGGANTIAN.md     # Panduan penggantian konten demo & kode SEO aktual
├── README_TEKNIS.md                  # Dokumen ini
├── KONFIGURASI_DAN_INTEGRASI.md      # Tabel status integrasi & layanan eksternal
└── CHECKLIST_SEBELUM_PUBLIKASI.md    # Daftar pemeriksaan akhir sebelum go-live
```

## 2. Teknologi & Dependensi

- **HTML5 semantik** (`<header>`, `<nav>`, `<main>`, `<section>`, `<article>`, `<figure>`, `<footer>`).
- **CSS3 murni** (`assets/css/style.css`): CSS Custom Properties (`:root`), CSS Grid, Flexbox, `clamp()` fluid typography, `prefers-reduced-motion`, dan media queries responsif. Tidak menggunakan Bootstrap atau Tailwind.
- **JavaScript Vanilla (ES5/ES6 kompatibel)** tanpa library eksternal (`assets/js/translations.js` dan `assets/js/main.js`).
- **Google Fonts** (dimuat dari CDN Google Fonts pada `<head>` setiap HTML):
  - `Fraunces` (editorial display serif)
  - `Plus Jakarta Sans` (UI & body sans-serif)
  - `JetBrains Mono` (indeks nomor & koordinat tabular)
  - Jika situs dibuka offline tanpa internet, browser otomatis beralih ke fallback sistem (`Georgia`, `sans-serif`, `monospace`).
- **Google Maps Embed**: dimuat via `<iframe>` pada `index.html`, `pages/detail-layanan.html`, dan `pages/solusi-industri.html`.

## 3. Cara Kerja Sistem Bilingual (ID / EN)

1. Bahasa awal (**default**) adalah **Bahasa Indonesia (`id`)**, sehingga HTML statis tampil lengkap dalam Bahasa Indonesia bahkan sebelum JavaScript berjalan.
2. `assets/js/translations.js` menyimpan objek `window.PRADANA_TRANSLATIONS` berisi cabang `id` dan `en`.
3. `assets/js/main.js` membaca atribut HTML:
   - `data-i18n="kunci.subkunci"` untuk teks biasa (`textContent`).
   - `data-i18n-html="true"` khusus untuk teks yang memuat tag `<em>` (mis. judul hero).
   - `data-i18n-placeholder` untuk placeholder input formulir.
   - `data-i18n-alt` untuk atribut `alt` pada `<img>`.
   - `data-i18n-aria` untuk atribut `aria-label`.
   - `data-wa-link` untuk menyinkronkan tautan WhatsApp beserta pesan pembuka bahasa aktif.
4. Pilihan pengguna disimpan di `localStorage` dengan kunci `pradana_lang`, sehingga bahasa tetap konsisten saat berpindah antarhalaman atau me-refresh browser.
5. `updateMetaTags()` memperbarui `<title>`, `<meta name="description">`, `og:title`, dan `og:description` di sisi klien mengikuti bahasa aktif.

## 4. Cara Menjalankan Lokal & Cara Deploy

- **Tanpa proses build**: Tidak ada `npm install`, `package.json`, atau bundler yang perlu dijalankan di dalam `PRADANA_GROUP_WEBSITE/`.
- **Uji lokal**: `python3 -m http.server 8000` di dalam folder `PRADANA_GROUP_WEBSITE/`.
- **Deploy ke Hosting Statis (cPanel, Netlify, Cloudflare Pages, Vercel Static, dll.)**:
  1. Unggah seluruh **isi** di dalam folder `PRADANA_GROUP_WEBSITE/` ke direktori root publik (`public_html/` atau root deployment).
  2. Pastikan struktur `pages/` dan `assets/` tidak berubah agar seluruh tautan relatif tetap valid.
  3. Aktifkan SSL/HTTPS dan redirect HTTP ke HTTPS dari panel hosting.
  4. Pastikan domain pada `sitemap.xml`, `robots.txt`, tag `<link rel="canonical">`, `og:url`, `og:image`, `twitter:image`, dan JSON-LD sudah diganti ke domain final.

## 5. Batasan Teknis yang Diketahui

- Sistem bilingual mengganti teks di sisi klien pada URL yang sama; URL tidak terpisah menjadi `/id/` dan `/en/`, sehingga mesin pencari utama akan mengindeks versi HTML statis default (Bahasa Indonesia).
- Formulir konsultasi pada `pages/detail-layanan.html` hanya memvalidasi input dan menampilkan pratinjau konfirmasi lokal (tanpa backend).
- Galeri menampilkan 8 foto dalam grid statis dasar tanpa Lightbox sesuai batasan paket Business Web Basic.
