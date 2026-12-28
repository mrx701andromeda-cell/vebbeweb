# README TEKNIS — Avara Boutique (D039)

Dokumentasi teknis ini menjelaskan struktur file aktual, arsitektur kode, dependensi, dan cara publikasi website statis **Avara Boutique**.

## 1. Peta Struktur Folder Aktual
```text
Avara_Boutique_WEBSITE/
├── index.html                        # 01. Beranda Hotel
├── pages/
│   ├── tentang.html                  # 02. Tentang Hotel & Peta Lokasi
│   ├── tipe-kamar.html               # 03. Katalog & Perbandingan Tipe Kamar
│   ├── detail-kamar.html             # 04. Detail Kamar, Kebijakan & Form Pertanyaan
│   ├── fasilitas.html                # 05. Fasilitas Hotel
│   └── restoran-dining.html          # 06. Restoran Senja Dining & Menu
├── assets/
│   ├── css/
│   │   └── style.css                 # Sistem desain D039 (terakota, pasir, zaitun gelap)
│   ├── js/
│   │   ├── translations.js           # Konfigurasi brand, data kamar/menu, & kamus ID/EN
│   │   └── main.js                   # Pengontrol bahasa, navigasi, tab, accordion, form
│   └── images/                       # Tepat 8 file foto lokal teroptimasi (total ~1,6 MB)
│       ├── 01-hero-lobby.jpg
│       ├── 02-suite-deluxe.jpg
│       ├── 03-suite-signature.jpg
│       ├── 04-suite-bathroom.jpg
│       ├── 05-courtyard-pool.jpg
│       ├── 06-restaurant-dining.jpg
│       ├── 07-courtyard-arches.jpg
│       └── 08-dining-tableware.jpg
├── favicon.svg                       # Ikon monogram lengkung "A"
├── robots.txt                        # Instruksi crawler mesin pencari
├── sitemap.xml                       # Peta situs untuk 6 halaman HTML
├── README.md                         # Ringkasan proyek
├── README_PANDUAN_PENGGANTIAN.md     # Panduan penggantian konten & kode SEO aktual
├── README_TEKNIS.md                  # File ini
├── KONFIGURASI_DAN_INTEGRASI.md      # Status konfigurasi & integrasi eksternal
└── CHECKLIST_SEBELUM_PUBLIKASI.md    # Daftar cek QA pra-publikasi
```

## 2. Fungsi File Utama
- **`assets/css/style.css`**: Menyimpan seluruh CSS variable (`--bg-sand`, `--bg-olive`, `--accent-terracotta`), tipografi responsif (`clamp()`), layout grid CSS, header satu baris, *mobile drawer*, *vertical storytelling rail*, kartu kamar, tabel perbandingan, ledger menu, accordion, form, dan footer.
- **`assets/js/translations.js`**:
  - `window.AVARA_CONFIG` — nama brand, nomor WhatsApp, email, URL domain, URL Maps, dan media sosial.
  - `window.AVARA_ROOMS` — data 4 tipe kamar bilingual (`id` & `en`), luas, kapasitas, lantai, fasilitas, path gambar, caption, dan alt text.
  - `window.AVARA_MENU` — data 12 item menu Senja Dining bilingual yang difilter berdasarkan kategori (`breakfast`, `main`, `drink`).
  - `window.AVARA_TRANSLATIONS` — seluruh pasangan teks antarmuka `id` dan `en` untuk ke-6 halaman.
- **`assets/js/main.js`**: Skrip JavaScript murni tanpa bundler atau library eksternal. Memakai skrip klasik `<script src="...">` sehingga aman dibuka lewat `file://` maupun `http://`.

## 3. Tipografi & Sumber Eksternal
- Font utama dimuat dari Google Fonts di `<head>` setiap file HTML: `Cormorant Garamond` (400, 500, 600, italic) dan `Plus Jakarta Sans` (400, 500, 600, 700), dengan fallback serif/sans-serif sistem bila pengguna offline.
- Peta lokasi menggunakan iframe Google Maps embed standar di `pages/tentang.html`.

## 4. Menjalankan Secara Lokal & Publikasi
- **Lokal langsung**: buka `index.html` di browser.
- **Server lokal (opsional)**: jalankan `python3 -m http.server 8080` dari root folder `Avara_Boutique_WEBSITE/`.
- **Publikasi ke hosting statis**: unggah seluruh isi folder `Avara_Boutique_WEBSITE/` ke `public_html` (cPanel), Netlify, Cloudflare Pages, Vercel, atau GitHub Pages. Tidak diperlukan proses build/kompilasi (`npm`).

## 5. Batasan Teknis yang Diketahui
- Website bersifat **statis frontend-only**: tidak menyimpan data reservasi ke database dan tidak mengirim email otomatis dari server.
- Sistem bilingual mengganti teks di sisi klien pada URL yang sama menggunakan `localStorage`; karena itu kedua versi bahasa tidak dibuat sebagai direktori URL terpisah (`/id/` dan `/en/`) untuk pengindeksan terpisah di mesin pencari.
- Foto `07-courtyard-arches.jpg` dan `08-dining-tableware.jpg` adalah studi detail/crop editorial dari adegan lobi dan restoran sehingga tetap kohesif offline tepat pada kuota 8 foto. Ganti dengan foto asli klien (misalnya foto spa/kamar/hidangan lain) sebelum peluncuran produksi.
