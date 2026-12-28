# Ruang Utama — Website Profil Perusahaan (D073 · Signature Web Basic)

Paket situs web statis murni (**HTML, CSS, JavaScript**) untuk profil perusahaan **Ruang Utama** — konsultan strategi ruang kerja, arsitektur interior korporat, akustik, dan desain biofilik. Dirancang tanpa bundler/framework agar mudah disunting, dipratinjau secara lokal, dan dipublikasikan ke hosting statis mana pun.

## Struktur Folder
```text
RUANG_UTAMA_WEBSITE/
├── index.html
├── favicon.svg
├── robots.txt
├── sitemap.xml
├── README.md
├── README_PANDUAN_PENGGANTIAN.md
├── README_TEKNIS.md
├── KONFIGURASI_DAN_INTEGRASI.md
├── CHECKLIST_SEBELUM_PUBLIKASI.md
├── assets/
│   ├── css/
│   │   └── style.css
│   ├── js/
│   │   ├── translations.js
│   │   └── main.js
│   ├── icons/
│   │   ├── whatsapp.svg
│   │   └── arrow-up.svg
│   └── images/
│       ├── 01-hero-ruang-utama.jpg
│       ├── 02-studio-meeting-hub.jpg
│       ├── 03-focus-acoustic-booths.jpg
│       ├── 04-team-collaboration.jpg
│       ├── 05-engineering-detail.jpg
│       ├── 06-project-tech-campus.jpg
│       ├── 07-project-financial-suite.jpg
│       ├── 08-project-creative-atelier.jpg
│       ├── 09-project-research-library.jpg
│       └── 10-project-biophilic-atrium.jpg
└── pages/
    ├── profil-sejarah.html
    ├── tim-manajemen.html
    ├── layanan-utama.html
    ├── detail-layanan.html
    ├── solusi-industri.html
    ├── keunggulan-standar.html
    └── portofolio-proyek.html
```

## Daftar 8 Halaman
1. `index.html` — Beranda Perusahaan (Poster hero Swiss + foto panoramik & datum bar Carbon, 3 sorotan editorial, bento layanan 2×2, studi unggulan Carbon terbalik, matriks 4 standar, tab catatan klien horizontal, formulir kiri & peta kanan).
2. `pages/profil-sejarah.html` — Profil & Sejarah (Latar belakang, linimasa 2016–2026 contoh horizontal, visi/misi/nilai 3 kolom).
3. `pages/tim-manajemen.html` — Tim & Manajemen (Katalog 2 kolom dengan rail filter disiplin di sisi kanan).
4. `pages/layanan-utama.html` — Layanan Utama (Katalog layanan dengan rail filter kategori & segmen pelanggan di sisi kanan).
5. `pages/detail-layanan.html` — Detail Layanan (Selector 4 lingkup kerja interaktif, modul opsional, kalkulasi estimasi durasi demo & handoff WhatsApp).
6. `pages/solusi-industri.html` — Solusi Industri (4 panel sektor bergantian dengan bingkai foto arsitektural tegas `0px`).
7. `pages/keunggulan-standar.html` — Keunggulan & Standar (Matriks 4 standar mutu, FAQ accordion, formulir & peta konsultasi).
8. `pages/portofolio-proyek.html` — Portofolio & Proyek (Seluruh 10 foto lokal dengan rail filter kategori di sisi kanan & Lightbox layar penuh).

## Status Fitur
- **Berjalan penuh di frontend:** Navigasi responsif & drawer mobile, switcher dwibahasa **ID / EN** tersimpan di `localStorage`, filter rail kanan (Tim, Layanan, Portofolio), tab catatan klien, simulator ruang lingkup & durasi layanan, Lightbox galeri keyboard, accordion FAQ, validasi formulir konsultasi dengan draf pesan ke WhatsApp, dan tombol kembali ke atas.
- **Memerlukan layanan/data eksternal sebelum produksi:** Penyimpanan data formulir ke email/CRM/database, nomor WhatsApp resmi, alamat & tautan Google Maps resmi, domain kanonis untuk SEO/sitemap, serta penggantian seluruh data demo (nama tim, proyek contoh, kontak contoh).

## Cara Menjalankan Secara Lokal
- Cara tercepat: klik dua kali `index.html` untuk melihat tampilan dasar.
- Direkomendasikan (agar `localStorage` dan parameter `?service=` berjalan konsisten): jalankan server statis lokal, misalnya:
  ```bash
  python3 -m http.server 8080
  ```
  lalu buka `http://localhost:8080`.
