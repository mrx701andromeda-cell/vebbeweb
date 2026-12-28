# README TEKNIS — Lipat Rapi Website (D107)

## 1. Peta Struktur Folder Aktual
```text
Lipat_Rapi_WEBSITE/
├── index.html
├── pages/
│   ├── tentang.html
│   ├── layanan.html
│   ├── detail-perawatan.html
│   ├── daftar-harga.html
│   ├── alur-pemesanan.html
│   ├── pickup-delivery.html
│   ├── standar-penanganan.html
│   ├── paket-langganan.html
│   ├── galeri-fasilitas.html
│   ├── testimoni.html
│   └── promo.html
├── assets/
│   ├── css/
│   │   └── style.css
│   ├── js/
│   │   ├── main.js
│   │   └── translations.js
│   ├── images/
│   │   ├── 01-hero-atelier.webp
│   │   ├── 02-kemeja-gantung.webp
│   │   ├── 03-inspeksi-kualitas.webp
│   │   ├── 04-rak-handuk-studio.webp
│   │   ├── 05-tumpukan-linen.webp
│   │   ├── 06-lipatan-kemeja-biru.webp
│   │   ├── 07-linen-navy-eucalyptus.webp
│   │   ├── 08-linen-putih-murni.webp
│   │   ├── 09-setrika-uap-atelier.webp
│   │   ├── 10-spesialis-finishing.webp
│   │   ├── 11-detail-kerah-uap.webp
│   │   ├── 12-deretan-mesin-atelier.webp
│   │   ├── 13-drum-stainless-panel.webp
│   │   ├── 14-perawatan-sepatu.webp
│   │   ├── 15-sepatu-kulit-putih.webp
│   │   ├── 16-alat-sikat-deterjen.webp
│   │   ├── 17-armada-jemput-antar.webp
│   │   └── 18-tas-garment-tote.webp
│   └── icons/
│       └── botanical-motif.svg
├── sitemap.xml
├── robots.txt
├── favicon.svg
├── README.md
├── README_PANDUAN_PENGGANTIAN.md
├── README_TEKNIS.md
├── CHECKLIST_SEBELUM_PUBLIKASI.md
└── KONFIGURASI_DAN_INTEGRASI.md
```

## 2. Fungsi File Inti
- `index.html` & `pages/*.html` (total tepat **12 file HTML**): setiap halaman berdiri sendiri dengan path relatif (`assets/...` untuk `index.html` dan `../assets/...` untuk halaman di dalam `pages/`), metadata SEO lengkap, navigasi konsisten dengan status aktif (`is-active`), breadcrumb pada subhalaman, dan tautan lintas halaman.
- `assets/css/style.css`: seluruh gaya visual D107 tanpa ketergantungan CSS eksternal. Menggunakan variabel CSS di `:root` untuk palet midnight navy (`#0B1320`), pale blue (`#D6E6F4` / `#1C5485`), brushed silver (`#CFD6DF` / `#F4F6F9`), *clip-path* diagonal, sudut chamfer tombol, responsivitas desktop/tablet/HP, serta dukungan `prefers-reduced-motion`.
- `assets/js/translations.js`: kamus dwibahasa `window.LR_TRANSLATIONS` dengan dua cabang (`id` dan `en`). Bahasa awal adalah `id`. Kunci `meta.<page>.title` dan `meta.<page>.desc` ikut diperbarui saat pengunjung mengganti bahasa.
- `assets/js/main.js`: controller frontend murni (vanilla ES5/ES6 kompatibel browser modern) yang mengelola switcher bahasa (`localStorage` key `lipat_rapi_lang`), header sticky, dropdown desktop, mobile drawer, filter, tabs, slider testimoni, Lightbox 18 foto, accordion FAQ, salin kode voucher, estimator biaya, validasi formulir penjemputan demo, scroll reveal, dan tombol kembali ke atas.

## 3. Teknologi & Dependensi Eksternal
- HTML5 semantik, CSS3, Vanilla JavaScript (tidak memerlukan `npm install`, bundler, atau proses build).
- **Google Fonts** (dimuat via `<link>` di setiap HTML): `Outfit`, `Plus Jakarta Sans`, dan `IBM Plex Mono`. Jika dibuka tanpa internet, font jatuh kembali ke *system sans-serif / monospace*.
- **Google Maps Embed**: dimuat khusus di `pages/pickup-delivery.html` melalui `<iframe>` publik.

## 4. Menjalankan & Mempublikasikan
- **Lokal**: buka langsung `index.html` atau jalankan `python3 -m http.server 8080` di dalam folder `Lipat_Rapi_WEBSITE/`.
- **Publikasi**: unggah seluruh isi folder `Lipat_Rapi_WEBSITE/` (file `index.html`, folder `pages/`, folder `assets/`, `favicon.svg`, `sitemap.xml`, `robots.txt`) ke direktori root publik hosting (`public_html`, Netlify, Vercel static, Cloudflare Pages, atau cPanel). File dokumentasi `.md` tidak perlu diakses publik (opsional disimpan sebagai arsip internal).
- Setelah domain aktif, perbarui seluruh URL `https://lipatrapi-demo.example` sesuai panduan pada `README_PANDUAN_PENGGANTIAN.md`.

## 5. Batasan Teknis yang Diketahui
- Website bersifat statis frontend-only: tidak ada backend, database, CMS, login, atau pembayaran otomatis.
- Pergantian bahasa ID/EN berjalan di sisi klien pada URL yang sama; oleh karena itu mesin pencari hanya mengindeks versi bahasa HTML awal (`id`) kecuali dibuat struktur URL terpisah (`/en/`).
- Formulir penjemputan pada `pages/pickup-delivery.html` melakukan validasi input dan menampilkan ringkasan demonstrasi di layar tanpa menyimpan atau mengirim data ke server.
