# README Teknis — Website Bima Santosa (D070)

## 1. Peta Struktur Folder Aktual
```text
BIMA_SANTOSA_WEBSITE/
├── index.html                           # 01. Beranda Personal
├── pages/
│   ├── tentang.html                     # 02. Tentang Saya
│   ├── keahlian.html                    # 03. Keahlian & Kompetensi
│   ├── layanan.html                     # 04. Layanan Profesional
│   ├── portofolio.html                  # 05. Portofolio Proyek
│   ├── studi-kasus.html                 # 06. Detail Studi Kasus
│   ├── pengalaman.html                  # 07. Pengalaman Kerja
│   ├── pendidikan.html                  # 08. Pendidikan & Sertifikasi
│   ├── proses.html                      # 09. Proses Kerja
│   └── klien.html                       # 10. Klien & Kolaborasi (Kontak & Peta)
├── assets/
│   ├── css/
│   │   └── style.css                    # Seluruh styling, token warna, grid, responsif, & @media print
│   ├── js/
│   │   ├── translations.js              # Kamus dwibahasa ID / EN (`window.BS_TRANSLATIONS`)
│   │   └── main.js                      # Logika UI, sprite SVG inline, Lightbox, filter, tab, slider, form
│   ├── images/
│   │   ├── 01-bima-santosa-potret.webp
│   │   ├── 02-studio-ruang-kerja.webp
│   │   ├── 03-karsa-identitas-kemasan.webp
│   │   ├── 04-nusa-galeri-arsitektur.webp
│   │   ├── 05-monograf-buku-editorial.webp
│   │   ├── 06-digital-flagship-layar.webp
│   │   ├── 07-detail-stempel-lilin.webp
│   │   ├── 08-detail-keramik-terakota.webp
│   │   ├── 09-detail-fasa-breeze-block.webp
│   │   ├── 10-detail-spesimen-cetak.webp
│   │   ├── 11-detail-espresso-batu-zaitun.webp
│   │   ├── 12-detail-lengkung-beton.webp
│   │   ├── 13-detail-pita-zaitun-kotak.webp
│   │   └── 14-detail-bima-monokrom.webp
│   └── icons/
│       └── pictograms.svg               # Master file keluarga 10 piktogram + monogram SVG
├── sitemap.xml                          # Daftar 10 URL halaman untuk mesin pencari
├── robots.txt                           # Instruksi crawler mesin pencari
├── favicon.svg                          # Ikon tab browser (monogram BS)
├── README.md
├── README_PANDUAN_PENGGANTIAN.md
├── README_TEKNIS.md
├── KONFIGURASI_DAN_INTEGRASI.md
└── CHECKLIST_SEBELUM_PUBLIKASI.md
```

## 2. Teknologi & Dependensi
- **HTML5 Semantik** — tanpa bundler, tanpa framework, tanpa `node_modules`.
- **CSS3 Modern** — menggunakan CSS Custom Properties (`:root`), CSS Grid, Flexbox, `aspect-ratio`, `clamp()`, dan `@media print`.
- **Vanilla JavaScript (ES6)** — nol library eksternal. Seluruh interaksi dijalankan oleh `assets/js/main.js`.
- **Google Fonts** — `Urbanist` (judul geometris), `DM Sans` (teks humanis), `IBM Plex Mono` (indeks katalog & metadata). Membutuhkan koneksi internet saat pertama kali dimuat; fallback sistem (`-apple-system, BlinkMacSystemFont, sans-serif`) tersedia bila luring.
- **Google Maps Embed** — iframe peta pada `pages/klien.html` (membutuhkan koneksi internet).

## 3. Arsitektur Dwibahasa (ID / EN)
- Sumber teks bersama berada di `assets/js/translations.js` pada objek `window.BS_TRANSLATIONS.id` dan `window.BS_TRANSLATIONS.en`.
- Teks panjang khusus per halaman juga memakai pasangan atribut inline `<span data-lang="id">...</span>` dan `<span data-lang="en" hidden>...</span>` agar tetap ramah SEO dasar dan mudah dibaca di HTML.
- `main.js` menyimpan bahasa aktif di `localStorage` dengan kunci `'bs_lang'` (default `'id'`), memperbarui `document.documentElement.lang`, `document.title`, dan `<meta name="description">`.
- **Batasan SEO Dwibahasa:** Karena pergantian bahasa terjadi di sisi klien pada URL yang sama (bukan folder `/id/` dan `/en/` terpisah), mesin pencari secara utama mengindeks versi bahasa HTML awal (`id`). Jangan mengklaim dua versi bahasa terindeks sebagai halaman terpisah tanpa arsitektur URL ganda.

## 4. Arsitektur Ikon / Piktogram
- File `assets/icons/pictograms.svg` disimpan sebagai arsip master SVG.
- Untuk mencegah error CORS saat pengguna membuka file HTML langsung lewat protokol `file://`, sprite SVG yang sama disuntikkan secara otomatis ke DOM oleh fungsi `injectSprite()` di `assets/js/main.js`.

## 5. Cara Menjalankan & Publikasi
- **Lokal (tanpa install):** Buka `index.html` di browser, atau jalankan server statis lokal: `python3 -m http.server 8000` di dalam folder `BIMA_SANTOSA_WEBSITE`.
- **Publikasi (Deployment):** Tidak ada proses `npm run build`. Cukup unggah seluruh isi folder `BIMA_SANTOSA_WEBSITE` ke `public_html` (cPanel/shared hosting) atau platform statis seperti Netlify, Cloudflare Pages, maupun GitHub Pages.
- **Catatan Path:** Seluruh tautan aset menggunakan path relatif (`assets/...` di `index.html` dan `../assets/...` di `pages/*.html`) sehingga aman dipindahkan ke direktori atau komputer mana pun.

## 6. Batasan Teknis yang Diketahui
- Website bersifat statis murni: tidak memiliki database, CMS, panel admin, autentikasi pengguna, atau backend pengiriman email formulir.
- Foto `07`–`14` merupakan potongan detail/monokrom yang dikurasi dari 6 foto utama studio; pemilik bisnis disarankan mengganti sesuai aset fotografi asli bila tersedia.
