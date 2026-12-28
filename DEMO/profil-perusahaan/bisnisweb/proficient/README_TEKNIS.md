# Dokumentasi Teknis — Nusaforma (D049)

Dokumen ini menjelaskan arsitektur teknis, keputusan implementasi, dan daftar modul interaktif pada paket situs statis **Nusaforma (`NUSAFORMA_WEBSITE/`)**.

## 1. Catatan Rekonsiliasi CSS (Pure CSS3 Bento Grid vs Tailwind CDN)
Pada instruksi awal pengguna terdapat kutipan singkat yang menyebut Tailwind CSS via CDN dan 4 halaman dasar, tepat di atas spesifikasi resmi proyek **D049 (Nusaforma)** yang menetapkan **8 halaman HTML**, **12 foto WebP**, **HTML5 + CSS3 + JavaScript murni**, dan paket ZIP siap pakai tanpa bundler.

Paket ini dibangun mengikuti **spesifikasi resmi D049 secara penuh** (8 halaman + 12 foto WebP) menggunakan **stylesheet CSS3 murni modular (`assets/css/style.css`)** dengan sistem grid Bento 12-kolom (`span-12/8/7/6/5/4/3`). Alasan pemilihan CSS3 murni tanpa Tailwind CDN:
1. Situs tetap tampil utuh dan rapi ketika dibuka secara **offline / `file://`** dari hasil ekstrak ZIP.
2. Menghindari jeda tampilan (*flash of unstyled content*) atau ketergantungan skrip CDN pihak ketiga saat jaringan lambat.
3. Seluruh token desain (warna Cobalt/Cloud White/Graphite, radius, bayangan berlapis, *backdrop-filter* kaca, dan breakpoint responsif) terkumpul di satu blok `:root` sehingga sangat mudah disesuaikan.

## 2. Tipografi & Aset Eksternal
- Font utama: **Plus Jakarta Sans** dan **JetBrains Mono** dimuat dari Google Fonts dengan *fallback* sistem (`-apple-system, BlinkMacSystemFont, 'Segoe UI', sans-serif` dan `ui-monospace`).
- Peta kantor demo: **OpenStreetMap Embed iframe** pada `pages/portofolio.html` + tautan eksternal Google Maps (keduanya membutuhkan koneksi internet saat dirender).

## 3. Arsitektur JavaScript (`assets/js/`)
- **`translations.js`**: Menyimpan kamus dwibahasa simetris `window.NUSAFORMA_I18N.id` dan `window.NUSAFORMA_I18N.en` untuk seluruh teks, *placeholder*, atribut `aria-label`, judul/deskripsi `<meta>`, dan 12 keterangan foto Lightbox.
- **`main.js`**: Mesin interaksi Vanilla JS (tanpa library eksternal) dalam IIFE `'use strict'`:
  - `initLang()` / `applyLang()`: Sinkronisasi atribut `data-i18n`, `data-i18n-placeholder`, `data-i18n-aria`, `data-i18n-alt`, `<title>`, `<meta name="description">`, serta `localStorage` (`nusaforma_lang`).
  - `updateWaLinks()`: Membangun URL `https://wa.me/6281100000490?text=...` dinamis sesuai bahasa aktif dan atribut `data-wa-extra`.
  - `initScroll()`: Menambah kelas `.is-scrolled` pada `.site-header` dan menampilkan tombol kembali ke atas `.fab-top` setelah scroll > 380px.
  - `initDrawer()`: Menu laci seluler dengan *backdrop*, penutupan via `Escape`, dan manajemen fokus.
  - `initReveal()`: Animasi masuk lembut `.reveal` berbasis `IntersectionObserver` dengan dukungan `prefers-reduced-motion: reduce`.
  - `initDetailTabs()`: Pergantian tab `[data-detail-tab="scope|proc|out"]` ↔ `[data-detail-panel="scope|proc|out"]` di `pages/detail-layanan.html`.
  - `initPortfolioFilter()`: Filter kategori `[data-port-filter="all|arch|int|team"]` ↔ `[data-port-cat]` di `pages/portofolio.html`.
  - `initFaq()`: Accordion `.faq-item` / `.faq-trigger` / `.faq-body` di `pages/keunggulan.html`.
  - `initLightbox()`: Galeri pratinjau penuh **12 pelat foto (`01` s.d. `12`)** dengan navigasi klik, panah kiri/kanan, tombol `Escape`, serta deteksi otomatis path relatif (`./assets/images/` untuk root, `../assets/images/` untuk `pages/`).
  - `initInquiry()`: Validasi dan pembuat ringkasan pesan **frontend-only** untuk `#nf-inquiry-form` di `pages/portofolio.html` (tidak mengirim data ke server).

## 4. Aksesibilitas & Performa
- Setiap halaman memiliki tautan `.skip-link`, landmark `<main id="main-content">`, `aria-label` pada tombol ikon, `aria-expanded` pada drawer/FAQ, `aria-selected` pada tab, serta `role="dialog" aria-modal="true"` pada Lightbox.
- Seluruh 12 foto berformat **WebP** terkompresi dan proporsional.
- Breakpoint responsif: desktop (>1120px), tablet (721px–1120px, menu berubah menjadi drawer dan grid menyesuaikan 12/6 kolom), dan ponsel (≤720px, 1 kolom penuh).

## 5. SEO & Data Terstruktur
- `index.html`: JSON-LD `Organization`.
- `pages/profil.html`, `tim.html`, `layanan.html`, `detail-layanan.html`, `solusi-industri.html`, `portofolio.html`: JSON-LD `BreadcrumbList`.
- `pages/keunggulan.html`: JSON-LD `FAQPage` (selaras dengan isi 4 FAQ).
- Semua halaman memuat `<link rel="canonical">`, OpenGraph, Twitter Card, `robots.txt`, dan `sitemap.xml` berbasis domain demo `https://nusaforma-demo.id/`.
