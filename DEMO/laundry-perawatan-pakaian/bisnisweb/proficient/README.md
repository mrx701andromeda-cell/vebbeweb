# Rapi Kembali — Website Statis Laundry & Perawatan Pakaian (D059)

Paket situs web statis multi-halaman (HTML5, CSS3, JavaScript murni) untuk **Rapi Kembali**, studio laundry dan perawatan pakaian berbasis **Tebet, Jakarta Selatan (data demo)**. Dirancang dengan arah visual **Technical Blueprint Bento** (palet Cobalt `#1D4ED8`, Cloud White `#F5F7FA`, Graphite `#1E242B`), tipografi `Plus Jakarta Sans` + `IBM Plex Mono`, dan bingkai foto bergaya contact-sheet.

## Catatan Ruang Lingkup Paket

Proyek ini mengikuti spesifikasi resmi paket **VEBBEWEB D059 (Business Web Proficient)**:
- **8 halaman HTML terpisah** (`index.html` + 7 halaman di folder `pages/`).
- **12 aset foto `.webp`** unik di `assets/images/` (tanpa duplikasi file fisik, tepat 12 file).
- **Bilingual penuh (ID / EN)** tersimpan di `localStorage` dengan kunci `rapi_kembali_lang`.
- **100% CSS lokal** tanpa ketergantungan framework/bundler atau Tailwind CDN, sehingga seluruh layout (termasuk Bento Grid, kartu tarif, dan tabel teknis) tetap bekerja rapi saat dibuka offline dari hasil ekstrak ZIP.

## Struktur Folder

```text
Rapi_Kembali_WEBSITE/
├── index.html                        # 01. Beranda Laundry (Bento Grid & Galeri 12 Foto)
├── favicon.svg                       # Ikon tab browser SVG
├── robots.txt                        # Konfigurasi perayap mesin pencari
├── sitemap.xml                       # Peta situs 8 halaman
├── README.md                         # Ringkasan paket (file ini)
├── README_PANDUAN_PENGGANTIAN.md     # Panduan penggantian SEO & data verbatim per file
├── README_TEKNIS.md                  # Dokumentasi arsitektur, CSS, dan modul JS
├── KONFIGURASI_DAN_INTEGRASI.md      # Pengaturan WhatsApp, Google Maps, dan hosting
├── CHECKLIST_SEBELUM_PUBLIKASI.md    # Daftar periksa sebelum rilis produksi
├── pages/
│   ├── tentang.html                  # 02. Tentang Laundry & Komitmen Operasional
│   ├── layanan.html                  # 03. Daftar Layanan + Filter Kategori
│   ├── detail-perawatan.html         # 04. Detail Perawatan + Kalkulator Estimasi Biaya
│   ├── harga.html                    # 05. Daftar Harga Transparan & Ketentuan
│   ├── alur-pemesanan.html           # 06. Alur Pemesanan 6 Tahap
│   ├── pickup-delivery.html          # 07. Pickup & Delivery + Peta + Form WA
│   └── standar-penanganan.html       # 08. Standar Penanganan (SOP) & FAQ Accordion
└── assets/
    ├── css/
    │   └── style.css                 # Sistem desain Blueprint Cobalt/Cloud/Graphite
    ├── js/
    │   ├── translations.js           # Konfigurasi demo, katalog, galeri, & kamus ID/EN
    │   └── main.js                   # Interaksi halaman, filter, kalkulator, lightbox, form
    └── images/                       # Tepat 12 file .webp (F-01 s.d. F-12)
```

## Cara Menjalankan di Lokal

1. Ekstrak arsip `059_Rapi_Kembali_WEBSITE_FINAL.zip` di komputer Anda.
2. Buka `Rapi_Kembali_WEBSITE/index.html` langsung di browser modern, **atau** jalankan server lokal ringan agar semua fitur bekerja optimal:
   - Python: `python3 -m http.server 8080` di dalam folder `Rapi_Kembali_WEBSITE/`, lalu buka `http://localhost:8080`.
   - VS Code: Gunakan ekstensi **Live Server**.

## Batasan Demo Frontend

Seluruh nama jalan, nomor telepon (`+62 815-0000-0590`), email (`halo@rapikembali.example`), tarif, radius jemput-antar, dan peta koordinat adalah **data demonstrasi**. Formulir pickup dan kalkulator biaya berjalan murni di sisi klien (browser) dan menghasilkan tautan pesan **WhatsApp**—tidak ada database, backend otomatis, atau payment gateway di dalam paket ini.
