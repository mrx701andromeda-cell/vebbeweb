# README TEKNIS — Rona Rimba Tour (D089)

Dokumen ini menjelaskan struktur teknis aktual, fungsi file, aset, dan cara menjalankan maupun memublikasikan website statis **Rona Rimba Tour**.

## 1. Peta Struktur Folder Aktual
```text
Rona_Rimba_Tour_WEBSITE/
├── index.html                        # 01. Beranda Travel
├── pages/
│   ├── tentang.html                  # 02. Tentang Operator
│   ├── destinasi.html                # 03. Destinasi Wisata + Galeri Lightbox (14 foto)
│   ├── detail-destinasi.html         # 04. Detail Destinasi + Tab + Peta
│   ├── paket.html                    # 05. Paket Perjalanan + Filter + Tabel
│   ├── detail-paket.html             # 06. Detail Paket & Itinerary 5H4M
│   ├── aktivitas.html                # 07. Aktivitas & Pengalaman + Filter
│   ├── transportasi.html             # 08. Transportasi & Akomodasi + Tab
│   ├── privat-grup.html              # 09. Paket Privat & Grup + Form Frontend
│   └── panduan.html                  # 10. Panduan Perjalanan, FAQ & Kontak
├── assets/
│   ├── css/
│   │   └── style.css                 # Sistem desain retro-modern (Clay, Cream, Deep Teal)
│   ├── js/
│   │   ├── translations.js           # Kamus lengkap Bahasa Indonesia (ID) & Inggris (EN)
│   │   └── main.js                   # Interaksi frontend & mesin bahasa
│   └── images/
│       └── foto-01.webp .. foto-14.webp  # Tepat 14 foto WebP teroptimasi
├── favicon.svg                       # Ikon tab browser (stempel segel SVG)
├── robots.txt                        # Instruksi crawler mesin pencari
├── sitemap.xml                       # Peta situs XML untuk 10 halaman
├── README.md
├── README_PANDUAN_PENGGANTIAN.md
├── README_TEKNIS.md
├── CHECKLIST_SEBELUM_PUBLIKASI.md
└── KONFIGURASI_DAN_INTEGRASI.md
```

## 2. Teknologi & Dependensi Eksternal
- **HTML5 semantik**: Struktur aksesibel dengan *skip link*, `aria-label`, breadcrumb, dan landmark `<header>`, `<nav>`, `<main>`, `<footer>`.
- **CSS3 murni** (`assets/css/style.css`): Variabel `:root` untuk warna, tipografi, radius, serta layout Grid/Flexbox responsif untuk desktop, tablet, dan HP. Tidak memakai framework CSS berat sehingga ukuran file ringan dan tanpa proses build.
- **JavaScript Vanilla (ES5/ES6 kompatibel)** (`assets/js/main.js` dan `assets/js/translations.js`): Tanpa bundler, tanpa `node_modules`, langsung berjalan di browser modern.
- **Google Fonts**: `Bricolage Grotesque` (display & angka besar), `Plus Jakarta Sans` (teks isi), dan `IBM Plex Mono` (micro-label & angka tabular). Jika website dibuka offline, browser otomatis memakai *fallback* `system-ui` / `monospace`.
- **Google Maps Embed (iframe)**: Digunakan pada `pages/detail-destinasi.html` dan `pages/panduan.html`. Membutuhkan koneksi internet saat halaman dibuka.

## 3. Cara Kerja Sistem Bilingual (ID / EN)
- Bahasa default adalah `id` (Bahasa Indonesia).
- Pilihan disimpan pada `localStorage` dengan kunci `rona_rimba_lang`.
- Setiap elemen teks menggunakan atribut `data-i18n="kunci.teks"` (atau `data-i18n-html="true"` untuk judul hero dengan `<span>`).
- Placeholder input memakai `data-i18n-placeholder`, label aksesibilitas memakai `data-i18n-aria`, dan alt text gambar memakai `data-i18n-alt`.
- Fungsi `applyTranslations()` juga memperbarui `<html lang>`, `<title>`, `<meta name="description">`, tautan pesan WhatsApp, dan caption Lightbox.
- **Catatan SEO bilingual**: Pergantian bahasa berlangsung di sisi klien pada URL yang sama (bukan dua folder URL terpisah `/id/` dan `/en/`). Jika pelanggan kelak ingin dua versi bahasa diindeks terpisah di mesin pencari, perlu arsitektur multi-URL terpisah.

## 4. Cara Menjalankan Lokal & Deployment
- **Tanpa proses build**: Tidak ada perintah `npm run build` di dalam folder ZIP ini.
- **Uji lokal cepat**: Jalankan `python3 -m http.server 8000` di dalam `Rona_Rimba_Tour_WEBSITE/` lalu buka `http://localhost:8000`.
- **Deployment hosting statis**: Unggah seluruh isi `Rona_Rimba_Tour_WEBSITE/` ke direktori root publik hosting (`public_html`, Cloudflare Pages, Netlify, atau GitHub Pages). Pastikan `index.html` berada di root domain.
- **Setelah domain aktif**: Perbarui `https://GANTI-DOMAIN-FINAL.com` di seluruh 10 file HTML, `sitemap.xml`, dan `robots.txt`.

## 5. Batasan Teknis yang Diketahui
- Website bersifat statis frontend-only: tidak ada backend server, database, autentikasi login, dashboard admin, CMS, ataupun *payment gateway*.
- Formulir di `pages/privat-grup.html` hanya memvalidasi data di browser dan membuat ringkasan teks siap kirim ke tautan WhatsApp.
- Folder ZIP tidak menyertakan font lokal `.woff2` (memuat via CDN Google Fonts).
