# README Teknis — Racik Pagi (D050)

Dokumentasi ini menjelaskan arsitektur teknis aktual dari website statis **Racik Pagi** tanpa framework atau bundler runtime.

## 1. Peta Struktur Folder Aktual (Paket Statis / ZIP Final)

```text
Racik_Pagi_WEBSITE/
├── index.html                        # Halaman 01: Beranda Restoran
├── pages/
│   ├── tentang.html                  # Halaman 02: Tentang Restoran
│   ├── menu-makanan.html             # Halaman 03: Menu Makanan
│   ├── detail-menu.html              # Halaman 04: Detail Menu & Kalkulator Tambahan
│   ├── menu-minuman.html             # Halaman 05: Menu Minuman & Pilihan Panas/Dingin
│   ├── paket-promo.html              # Halaman 06: Paket & Promo
│   ├── suasana-area.html             # Halaman 07: Suasana, Area & Galeri 12 Foto Lightbox
│   └── fasilitas.html                # Halaman 08: Fasilitas, FAQ & Kontak/Reservasi Demo
├── assets/
│   ├── css/
│   │   └── style.css                 # Sistem desain D050, layout responsif, komponen & animasi
│   ├── js/
│   │   ├── logic.js                  # Fungsi logika murni (format Rupiah, filter, hitung subtotal, validasi)
│   │   ├── translations.js           # Kamus lengkap ID/EN dan data menu/minuman/galeri
│   │   └── main.js                   # Inisialisasi UI, bilingual, drawer, Lightbox, accordion & form
│   └── images/
│       ├── 01-hero-ruang-utama.webp
│       ├── 02-area-banquette-navy.webp
│       ├── 03-menu-nasi-racik.webp
│       ├── 04-menu-kaya-toast.webp
│       ├── 05-bar-espresso-latte.webp
│       ├── 06-minuman-manual-brew.webp
│       ├── 07-menu-ayam-serai.webp
│       ├── 08-menu-rendang-tartine.webp
│       ├── 09-minuman-es-kopi-aren.webp
│       ├── 10-menu-matcha-pandan.webp
│       ├── 11-suasana-halaman-luar.webp
│       └── 12-ruang-privat-keluarga.webp
├── sitemap.xml                       # Peta situs XML untuk 8 halaman (domain demo racikpagi.example)
├── robots.txt                        # Instruksi crawler + lokasi sitemap
├── favicon.svg                       # Favicon monogram RP (midnight navy & brushed silver)
├── README.md
├── README_PANDUAN_PENGGANTIAN.md
├── README_TEKNIS.md
├── KONFIGURASI_DAN_INTEGRASI.md
└── CHECKLIST_SEBELUM_PUBLIKASI.md
```

## 2. Fungsi File Utama

- **`assets/css/style.css`**: Mendefinisikan seluruh variabel warna (`--navy-900`, `--blue-pale`, `--silver-300`, dll.), tipografi (`Plus Jakarta Sans`, `DM Sans`, `IBM Plex Mono`), layout grid responsif (breakpoint `1120px`, `960px`, `640px`), motif stempel, komponen kartu, filter tab, kalkulator detail, Lightbox modal, accordion, form, tombol back-to-top, serta `@media (prefers-reduced-motion: reduce)`.
- **`assets/js/logic.js`**: Modul UMD kompatibel browser & Node.js berisi fungsi murni: `formatIDR`, `calculateDishTotal`, `filterItemsByCategory`, `resolveDrinkPrice`, `validateReservationForm`, `normalizeLang`, dan `buildWhatsAppUrl`.
- **`assets/js/translations.js`**: Menyimpan objek `SITE_DATA` (nomor WhatsApp demo, email demo, tautan peta/sosmed, 6 item makanan, 6 item minuman, 12 item galeri) dan kamus `I18N` (`id` sebagai default dan `en` dengan paritas kunci identik).
- **`assets/js/main.js`**: Mengikat seluruh teks `data-i18n*`, memperbarui `<html lang>`, `<title>`, `<meta name="description">`, `og:title`, `og:description`, mengelola penyimpanan bahasa `localStorage` (`racik_pagi_lang`), drawer mobile, filter kategori, pemilih hidangan `?item=`, sakelar Panas/Dingin, Lightbox keyboard-accessible, accordion, validasi formulir reservasi demo, scroll reveal (`IntersectionObserver`), dan fallback gambar error.

## 3. Dependensi & Sumber Eksternal

- **Framework JS / CSS**: Tidak ada (100% HTML5, CSS3, Vanilla JS).
- **Google Fonts CDN**: `Plus Jakarta Sans`, `DM Sans`, `IBM Plex Mono` (dimuat lewat `<link rel="stylesheet">` di `<head>` setiap halaman dengan fallback system sans-serif).
- **Embed Peta**: `<iframe>` OpenStreetMap pada `index.html` dan `pages/fasilitas.html` agar peta langsung tampil tanpa API key. Tautan arah luar menggunakan URL Google Maps (`https://maps.google.com/?q=-6.2383,106.8099`).

## 4. Cara Menjalankan Lokal & Deploy

### Lokal
- Cukup buka `index.html` di browser, atau jalankan server lokal:
  - `python3 -m http.server 8080`
  - `npx serve .`

### Deploy ke Hosting Statis
- Unggah seluruh isi folder `Racik_Pagi_WEBSITE/` (file `index.html` berada tepat di root folder publik seperti `public_html/`, `dist/`, atau root Netlify/Cloudflare Pages/GitHub Pages).
- Tidak ada langkah build (`npm run build`) yang diwajibkan untuk versi statis ZIP.
- Pastikan seluruh domain placeholder `https://racikpagi.example/` sudah diganti ke domain final sebelum deploy (lihat `README_PANDUAN_PENGGANTIAN.md`).

## 5. Batasan Teknis yang Diketahui

1. **SEO Multi-Bahasa Sisi Klien**: Sistem bahasa `ID / EN` bekerja di sisi klien pada URL yang sama menggunakan `localStorage`. Mesin pencari mengindeks versi HTML statis awal (Bahasa Indonesia). Untuk mengindeks dua bahasa pada URL terpisah (`/id/` dan `/en/`), dibutuhkan struktur duplikasi halaman atau arsitektur routing khusus (di luar paket ini).
2. **Formulir Reservasi Demo**: Validasi berjalan di browser dan hanya menghasilkan ringkasan lokal + opsi WhatsApp. Tidak ada server backend, pengiriman email otomatis, maupun penyimpanan database.
3. **Font Google**: Bila dibuka tanpa koneksi internet (offline total), browser otomatis memakai fallback sans-serif dan monospace sistem.
4. **Embed Peta**: Menggunakan OpenStreetMap iframe agar tampil gratis tanpa API key; pemilik bisnis dapat menggantinya ke iframe Google Maps Embed dari dashboard Google Maps kapan saja.
