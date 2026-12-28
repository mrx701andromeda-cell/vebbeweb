# README TEKNIS — Pacu Rental Website (Fokus Rental Mobil)

## 1. Peta Struktur Folder Aktual
```text
Pacu_Rental_WEBSITE/
├── index.html                        # 01. Beranda Rental
├── pages/
│   ├── tentang.html                  # 02. Tentang Rental
│   ├── katalog-kendaraan.html        # 03. Katalog Mobil (7 unit)
│   ├── detail-kendaraan.html         # 04. Detail Mobil (dinamis ?unit=)
│   ├── paket-sewa.html               # 05. Paket Sewa & Estimasi
│   ├── syarat-penyewaan.html         # 06. Syarat Penyewaan
│   ├── antar-jemput.html             # 07. Layanan Antar-Jemput
│   ├── panduan-penyewaan.html        # 08. Panduan Penyewaan
│   ├── asuransi-keamanan.html        # 09. Asuransi & Keamanan
│   ├── area-layanan.html             # 10. Area Layanan & Peta
│   ├── galeri-armada.html            # 11. Galeri Armada (18 foto)
│   └── testimoni.html                # 12. Testimoni
├── assets/
│   ├── css/
│   │   └── style.css                 # Sistem desain D100 & responsivitas
│   ├── js/
│   │   ├── translations.js           # Konfigurasi kontak, 7 unit mobil, 18 galeri, testimoni, kamus ID/EN
│   │   └── main.js                   # Logika interaktif frontend tanpa dependensi
│   ├── images/                       # Tepat 18 file JPG lokal (sesuai maks. paket)
│   │   ├── hero-fleet.jpg            # 1376x768 (203 KB)
│   │   ├── car-adventure-suv.jpg     # 1200x896 (214 KB)
│   │   ├── car-chauffeur-pickup.jpg  # 1200x896 (138 KB)
│   │   ├── car-city-hatchback.jpg    # 1200x896 (156 KB)
│   │   ├── car-coastal-drive.jpg     # 1200x896 (204 KB)
│   │   ├── car-compact-suv.jpg       # 1200x896 (186 KB)
│   │   ├── car-ev-charging.jpg       # 1200x896 (154 KB)
│   │   ├── car-ev-sedan.jpg          # 1200x896 (247 KB)
│   │   ├── car-executive-sedan.jpg   # 1200x896 (186 KB)
│   │   ├── car-family-mpv.jpg        # 1200x896 (253 KB)
│   │   ├── car-fleet-lineup.jpg      # 1200x896 (194 KB)
│   │   ├── car-inspection-check.jpg  # 1200x896 (159 KB)
│   │   ├── car-interior-cabin.jpg    # 1200x896 (148 KB)
│   │   ├── car-key-handover.jpg      # 1200x896 (135 KB)
│   │   ├── car-luggage-trunk.jpg     # 1200x896 (231 KB)
│   │   ├── car-mpv-minivan.jpg       # 1200x896 (210 KB)
│   │   ├── car-rear-lounge.jpg       # 1200x896 (139 KB)
│   │   └── car-wedding-sedan.jpg     # 1200x896 (167 KB)
│   └── icons/
│       └── logo-mark.svg             # Monogram geometris Pacu Rental
├── sitemap.xml                       # Peta situs XML untuk 12 halaman
├── robots.txt                        # Instruksi perayapan mesin pencari
├── favicon.svg                       # Favicon SVG
├── README.md
├── README_PANDUAN_PENGGANTIAN.md
├── README_TEKNIS.md
├── CHECKLIST_SEBELUM_PUBLIKASI.md
└── KONFIGURASI_DAN_INTEGRASI.md
```

## 2. Teknologi & Dependensi
- **HTML5 Semantik** — tanpa framework atau bundler agar mudah dipelihara dan langsung siap diunggah ke hosting statis apa pun.
- **CSS3 Native (`assets/css/style.css`)** — CSS Custom Properties (`:root`), Grid, Flexbox, dan `@media (prefers-reduced-motion: reduce)`.
- **JavaScript Vanilla (`assets/js/translations.js` & `assets/js/main.js`)** — nol library runtime eksternal.
- **Google Fonts** — `DM Sans` dan `Barlow Condensed` dimuat via CDN Google Fonts dengan fallback sistem.

## 3. Arsitektur Kategori & Bilingual (ID / EN)
- Kelas mobil pada `PACU_FLEET`, `PACU_GALLERY`, dan filter HTML:
  - `kompak` (Mobil Kompak)
  - `keluarga` (SUV & MPV)
  - `eksekutif` (Eksekutif & VIP)
- Bahasa default: `id` (disimpan di `localStorage` kunci `pacu_rental_lang`).
- Setiap pergantian bahasa memperbarui `<html lang>`, `<title>`, `<meta name="description">`, `og:*`, `twitter:*`, seluruh teks `data-i18n*`, dan merender ulang kartu, detail, kalkulator, galeri, serta testimoni.

## 4. Menjalankan & Mempublikasikan
- **Lokal**: buka `index.html` atau jalankan `python3 -m http.server 8080` di dalam folder `Pacu_Rental_WEBSITE/`.
- **Publikasi**: unggah isi folder `Pacu_Rental_WEBSITE/` ke root hosting statis (`public_html/`, Netlify, Cloudflare Pages, atau Vercel Static), aktifkan HTTPS, lalu ganti domain placeholder `https://DOMAIN-DEMO-PACURENTAL.example`.

## 5. Batasan Teknis
- Tidak ada backend, database, CMS, autentikasi, atau payment gateway.
- Formulir di `pages/antar-jemput.html` hanya memvalidasi sisi klien dan membuat ringkasan pesan WhatsApp.
- Peta Google Maps pada `pages/area-layanan.html` membutuhkan koneksi internet untuk menampilkan iframe peta.
