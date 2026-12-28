# README Teknis — Rute Cerita (D101)

## Peta Struktur Folder Aktual
```text
Rute_Cerita_WEBSITE/
├── index.html                        # 01. Beranda Travel
├── pages/
│   ├── tentang.html                  # 02. Tentang Operator
│   ├── destinasi.html                # 03. Destinasi Wisata (Filter)
│   ├── detail-destinasi.html         # 04. Detail Destinasi (Tabs)
│   ├── paket.html                    # 05. Paket Perjalanan (Filter)
│   ├── detail-paket.html             # 06. Detail Paket & Itinerary (Tabs H1–H4)
│   ├── aktivitas.html                # 07. Aktivitas & Pengalaman (Filter)
│   ├── transportasi.html             # 08. Transportasi & Akomodasi (Tabs & Tabel)
│   ├── privat-grup.html              # 09. Paket Privat & Grup (Form Demo + Maps + FAQ)
│   ├── panduan.html                  # 10. Panduan Perjalanan (Tabs + FAQ)
│   ├── galeri.html                   # 11. Galeri 18 Foto (Filter + Lightbox)
│   └── testimoni.html                # 12. Testimoni Wisatawan (Slider + Grid)
├── assets/
│   ├── css/
│   │   └── style.css                 # Sistem desain modular bento, responsif, & animasi
│   ├── js/
│   │   ├── translations.js           # Kamus bilingual lengkap ID (default) & EN
│   │   └── main.js                   # Mesin interaktif frontend & sinkronisasi bahasa
│   ├── icons/
│   │   └── emblem.svg                # Emblem line-art vektor Rute Cerita
│   └── images/
│       └── 01-raja-ampat-hero.jpg ... 18-og-rute-cerita.jpg   # Tepat 18 foto lokal
├── favicon.svg                       # Favicon SVG
├── sitemap.xml                       # Peta situs 12 halaman
├── robots.txt                        # Aturan crawling bot
├── README.md
├── README_PANDUAN_PENGGANTIAN.md
├── README_TEKNIS.md
├── CHECKLIST_SEBELUM_PUBLIKASI.md
└── KONFIGURASI_DAN_INTEGRASI.md
```

## Teknologi & Dependensi
- **HTML5 semantik** tanpa framework JS/CSS berat dan tanpa proses build (`npm` tidak diperlukan untuk menjalankan folder hasil ekstrak).
- **CSS3 kustom** (`assets/css/style.css`) menggunakan CSS Custom Properties, CSS Grid 12 kolom (`bento`), Flexbox, `clamp()`, dan dukungan `prefers-reduced-motion`.
- **Vanilla JavaScript ES6+** (`assets/js/main.js` & `assets/js/translations.js`) tanpa dependensi eksternal.
- **Google Fonts** (eksternal CDN): `Bricolage Grotesque`, `Plus Jakarta Sans`, dan `JetBrains Mono`.
- **Google Maps iframe embed** di `pages/privat-grup.html`.

## Cara Menjalankan Secara Lokal
- Ekstrak ZIP, lalu buka `index.html` langsung di browser modern **atau** jalankan server HTTP lokal:
  ```bash
  cd Rute_Cerita_WEBSITE
  python3 -m http.server 8080
  ```
  Kemudian buka `http://localhost:8080`.

## Cara Deploy / Publikasi
Unggah **seluruh isi** folder `Rute_Cerita_WEBSITE/` ke direktori publik (`public_html` pada cPanel, atau root folder pada Netlify / Cloudflare Pages / GitHub Pages). Tidak diperlukan perintah build.

## Batasan Teknis
- Website bersifat statis frontend-only: tidak ada database, login, dashboard admin, payment gateway, atau penyimpanan formulir otomatis.
- Pergantian bahasa ID/EN berjalan di sisi klien (`localStorage`) pada URL yang sama; crawler standar mengindeks teks default Bahasa Indonesia.
