# README_TEKNIS — Roda Kencana (D040)

## 1. Peta Struktur Folder Aktual

```text
RODA_KENCANA_WEBSITE/
├── index.html                        # 01. Beranda Rental
├── pages/
│   ├── tentang.html                  # 02. Tentang Rental
│   ├── katalog.html                  # 03. Katalog Kendaraan
│   ├── detail.html                   # 04. Detail Kendaraan (?id=...)
│   ├── paket.html                    # 05. Paket Sewa
│   └── syarat.html                   # 06. Syarat Penyewaan, FAQ & Kontak
├── assets/
│   ├── css/
│   │   └── style.css                 # Stylesheet D040 (Plum, Soft Rose, Warm Charcoal)
│   ├── js/
│   │   ├── translations.js           # Konfigurasi kontak, data 6 mobil, kamus ID/EN
│   │   └── main.js                   # Logika bahasa, navigasi, filter, kalkulator, validasi
│   └── images/
│       ├── hero-suv-villa.jpg        # 1/8 Hero Beranda & Vanguard Signature SUV
│       ├── mpv-family.jpg            # 2/8 Granada MPV Touring
│       ├── city-hatchback.jpg        # 3/8 Avenida City Hatchback
│       ├── suv-obsidian.jpg          # 4/8 Meridian SUV AWD
│       ├── ev-crossover.jpg          # 5/8 Voltara EV Crossover
│       ├── sedan-executive.jpg       # 6/8 Bramantya Executive Sedan
│       ├── interior-cabin.jpg        # 7/8 Interior kabin (Tentang & Detail)
│       └── chauffeur-arrival.jpg     # 8/8 Layanan pengemudi (Tentang & Paket)
├── favicon.svg                       # Monogram RK SVG
├── sitemap.xml                       # Peta situs XML untuk 6 halaman
├── robots.txt                        # Aturan crawler & referensi sitemap
├── README.md
├── README_PANDUAN_PENGGANTIAN.md
├── README_TEKNIS.md
├── KONFIGURASI_DAN_INTEGRASI.md
└── CHECKLIST_SEBELUM_PUBLIKASI.md
```

## 2. Teknologi & Dependensi

- **HTML5 semantik** murni tanpa framework atau bundler (tidak memerlukan `npm install` maupun proses build).
- **CSS3** dengan CSS Custom Properties (`:root`), CSS Grid, Flexbox, media queries responsif (mobile, tablet, desktop), dan `prefers-reduced-motion`.
- **Vanilla JavaScript (ES6+)** tanpa dependensi eksternal.
- **Google Fonts** (`Plus Jakarta Sans` dan `IBM Plex Mono`) dimuat dari CDN Google melalui tag `<link>` pada setiap halaman HTML.

## 3. Mekanisme Bilingual (ID / EN)

- Seluruh konfigurasi kontak, katalog 6 unit mobil, dan pasangan teks ID/EN berada di `assets/js/translations.js` (`window.RK_CONFIG`, `window.RK_FLEET`, `window.RK_TRANSLATIONS`).
- `assets/js/main.js` membaca atribut `data-page` dan `data-base` pada `<body>`, lalu menerapkan terjemahan ke elemen beratribut `data-i18n`, `data-i18n-placeholder`, `data-i18n-aria`, dan merender konten dinamis (kartu mobil, keunggulan, paket, tabel perbandingan, syarat, FAQ).
- Pilihan bahasa disimpan pada `localStorage` dengan kunci `roda_kencana_lang` sehingga tetap konsisten saat berpindah antarhalaman dan saat halaman dimuat ulang.
- Metadata `<title>`, `meta[name="description"]`, `og:title`, dan `og:description` ikut diperbarui di sisi klien ketika bahasa diganti. Untuk pengindeksan dua bahasa terpisah oleh mesin pencari, diperlukan arsitektur URL terpisah (`/id/` dan `/en/`).

## 4. Cara Menjalankan Lokal & Publikasi

- **Lokal cepat**: klik ganda `index.html` untuk membuka di browser.
- **Lokal via server statis** (opsional, lebih mendekati perilaku hosting):
  ```bash
  cd RODA_KENCANA_WEBSITE
  python3 -m http.server 8000
  ```
  Kemudian buka `http://localhost:8000` di browser.
- **Publikasi ke hosting statis**: unggah seluruh **isi** folder `RODA_KENCANA_WEBSITE/` ke direktori `public_html/` (cPanel) atau hubungkan langsung ke layanan hosting statis (tanpa perintah build).

## 5. Batasan Teknis

- Tidak memiliki database, autentikasi, dashboard admin, CMS, payment gateway, maupun booking engine otomatis.
- Formulir simulasi pada `pages/detail.html` dan `pages/syarat.html` hanya memvalidasi input di sisi klien.
- Nomor WhatsApp, email, alamat kantor, tautan sosial media, dan domain `rodakencana-demo.example` merupakan placeholder demo.
