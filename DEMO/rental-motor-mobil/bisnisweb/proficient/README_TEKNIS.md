# README TEKNIS — Kinetik Rental Website (D052)

## 1. Peta Struktur Folder Aktual

```text
Kinetik_Rental_WEBSITE/
├── index.html                           # Halaman 01: Beranda Rental
├── pages/
│   ├── tentang.html                     # Halaman 02: Tentang Rental
│   ├── katalog.html                     # Halaman 03: Katalog Kendaraan (Mobil saja)
│   ├── detail-kendaraan.html            # Halaman 04: Detail Kendaraan & Estimator
│   ├── paket-sewa.html                  # Halaman 05: Paket Sewa (Harian/Mingguan/Bulanan)
│   ├── syarat-penyewaan.html            # Halaman 06: Syarat Penyewaan
│   ├── antar-jemput.html                # Halaman 07: Layanan Antar-Jemput & Peta
│   └── panduan-penyewaan.html           # Halaman 08: Panduan, Formulir Demo, Kontak & FAQ
├── assets/
│   ├── css/
│   │   └── style.css                    # Sistem desain D052 (slate, glacier white, electric lime)
│   ├── js/
│   │   ├── translations.js              # Konfigurasi demo, 6 data armada mobil, 12 data galeri, kamus ID/EN
│   │   └── main.js                      # Mesin interaktif frontend (tanpa framework/build)
│   └── images/                          # Tepat 12 file gambar WebP lokal
│       ├── hero-obsidian-sedan.webp
│       ├── fleet-suv-alpine.webp
│       ├── fleet-mpv-executive.webp
│       ├── fleet-ev-fastback.webp
│       ├── interior-cockpit-slate.webp
│       ├── service-airport-handover.webp
│       ├── detail-sedan-profile.webp
│       ├── detail-suv-silhouette.webp
│       ├── detail-mpv-arrival.webp
│       ├── detail-ev-aerodynamics.webp
│       ├── detail-cabin-console.webp
│       └── detail-terminal-pickup.webp
├── favicon.svg                          # Ikon tab browser (SVG geometris Kinetik)
├── robots.txt                           # Instruksi crawler mesin pencari
├── sitemap.xml                          # Peta URL 8 halaman (domain placeholder)
├── README.md
├── README_PANDUAN_PENGGANTIAN.md
├── README_TEKNIS.md
├── KONFIGURASI_DAN_INTEGRASI.md
└── CHECKLIST_SEBELUM_PUBLIKASI.md
```

## 2. Teknologi & Dependensi
- **HTML5 semantik**: landmark `<header>`, `<nav>`, `<main>`, `<section>`, `<article>`, `<footer>`, `skip-link`, `aria-label`, `aria-expanded`, dan JSON-LD.
- **CSS3 murni** (`assets/css/style.css`): custom properties (`:root`), CSS Grid/Flexbox responsif, media queries, `prefers-reduced-motion`, dan animasi GPU (`transform`, `opacity`). Tanpa Tailwind, Bootstrap, atau bundler.
- **JavaScript Vanilla (ES5/ES6 kompatibel)** (`assets/js/translations.js` & `assets/js/main.js`): tidak memerlukan `node_modules` atau proses *build*.
- **Google Fonts (eksternal via CDN)**: `Plus Jakarta Sans`, `DM Sans`, dan `JetBrains Mono`. Jika offline penuh, browser otomatis memakai fallback `system-ui` / `monospace`.
- **Google Maps Embed (eksternal iframe)**: dimuat pada `pages/antar-jemput.html` dan `pages/panduan-penyewaan.html` dengan URL embed standar tanpa API key.

## 3. Mekanisme Bilingual (ID / EN)
- Bahasa default adalah Bahasa Indonesia (`id`).
- Seluruh elemen teks statis diberi atribut `data-i18n`, placeholder memakai `data-i18n-placeholder`, dan label aksesibilitas memakai `data-i18n-aria`.
- Pilihan pengunjung disimpan di `localStorage` dengan kunci `kinetik_lang` (`'id'` atau `'en'`), sehingga tetap konsisten saat berpindah antar 8 halaman HTML maupun ketika browser dimuat ulang.
- Selain teks UI, `applyTranslations()` di `assets/js/main.js` juga memperbarui `<title>`, `<meta name="description">`, `html[lang]`, seluruh kartu armada, tabel, FAQ, dan caption Lightbox.
- *Catatan SEO*: Karena pergantian bahasa berjalan di sisi klien pada URL yang sama, mesin pencari mengindeks versi default HTML (`lang="id"`). Jangan mengklaim dua URL terpisah terindeks kecuali Anda membangun folder `/en/` terpisah.

## 4. Menjalankan Secara Lokal & Publikasi
- **Lokal**: Jalankan `python3 -m http.server 8080` dari dalam folder `Kinetik_Rental_WEBSITE/`, lalu akses `http://localhost:8080`.
- **Publikasi Statis**: Tidak ada perintah build (`npm run build` tidak diperlukan). Unggah seluruh isi folder `Kinetik_Rental_WEBSITE/` langsung ke `public_html` (cPanel/hosting statis), Netlify, Vercel, atau Cloudflare Pages.
- **Pengaturan Penting Pasca-Deploy**: Aktifkan HTTPS/SSL pada hosting, ganti domain placeholder `https://kinetikrental.example` pada seluruh file HTML, `sitemap.xml`, dan `robots.txt`.

## 5. Cara Mengemas Ulang Menjadi ZIP di Lokal
Jika Anda mengubah file di lokal dan ingin membuat ZIP kembali:
- **Linux / macOS**: jalankan di folder induk `Kinetik_Rental_WEBSITE/`:
  `zip -r 052_Kinetik_Rental_WEBSITE_FINAL.zip Kinetik_Rental_WEBSITE`
- **Windows**: klik kanan folder `Kinetik_Rental_WEBSITE` -> **Compress to ZIP file** (atau **Send to > Compressed folder**), lalu beri nama `052_Kinetik_Rental_WEBSITE_FINAL.zip`.

## 6. Batasan Teknis yang Diketahui
- Website bersifat statis sepenuhnya (tanpa backend, database, login, CMS, atau payment gateway).
- Formulir cek ketersediaan di `pages/panduan-penyewaan.html` hanya melakukan validasi frontend dan menyiapkan tautan WhatsApp.
- Kalkulator estimasi di `pages/detail-kendaraan.html` hanya menghitung estimasi sementara di browser dan wajib dikonfirmasi ulang oleh admin.
