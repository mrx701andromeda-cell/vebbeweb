# Dokumentasi Teknis — Bara & Biji Website

## 1. Peta Struktur Folder Aktual
```text
BARA_DAN_BIJI_WEBSITE/
├── index.html                        # Halaman 01: Beranda
├── pages/
│   ├── tentang.html                  # Halaman 02: Tentang Restoran
│   ├── menu-makanan.html             # Halaman 03: Menu Makanan
│   ├── detail-menu.html              # Halaman 04: Detail Menu
│   ├── menu-minuman.html             # Halaman 05: Menu Minuman
│   └── paket-promo.html              # Halaman 06: Paket & Promo
├── assets/
│   ├── css/
│   │   └── style.css                 # Seluruh gaya visual D038 & responsivitas
│   ├── js/
│   │   ├── translations.js           # Konfigurasi demo, data menu/minuman, & kamus ID/EN
│   │   └── main.js                   # Interaksi UI, filter, bahasa, form, & WhatsApp link
│   ├── images/                       # Tepat 8 file foto JPEG lokal yang dioptimalkan
│   │   ├── 01-ruang-utama-bara-biji.jpg
│   │   ├── 02-iga-bakar-bara-kopi.jpg
│   │   ├── 03-seduh-manual-tembaga.jpg
│   │   ├── 04-dapur-perapian-terbuka.jpg
│   │   ├── 05-udang-galah-panggang.jpg
│   │   ├── 06-meja-hidangan-bersama.jpg
│   │   ├── 07-tonik-espresso-dingin.jpg
│   │   └── 08-detail-kopi-biji-pilihan.jpg
│   └── icons/                        # Folder cadangan ikon lokal (saat ini ikon memakai SVG inline)
├── favicon.svg                       # Favicon monogram lengkung B&B
├── sitemap.xml                       # Peta situs XML untuk 6 halaman (domain placeholder)
├── robots.txt                        # Aturan crawler & tautan sitemap (domain placeholder)
├── README.md
├── README_PANDUAN_PENGGANTIAN.md
├── README_TEKNIS.md
├── KONFIGURASI_DAN_INTEGRASI.md
└── CHECKLIST_SEBELUM_PUBLIKASI.md
```

## 2. Fungsi File Utama
- **`assets/css/style.css`**: Menggunakan CSS custom properties (`--forest`, `--limestone`, `--paper`, `--copper`) serta media query untuk desktop, tablet (`<=1120px`, `<=880px`), dan ponsel (`<=600px`). Mendukung `prefers-reduced-motion`. Memuat Google Fonts `Bodoni Moda` dan `Manrope` dengan fallback font sistem (`Georgia`, `sans-serif`).
- **`assets/js/translations.js`**: Menyimpan tiga objek global:
  1. `window.BARA_BIJI_CONFIG`: kontak demo, tautan media sosial, tautan peta, dan kunci `localStorage` (`bara_biji_lang`).
  2. `window.BARA_BIJI_DISHES`, `window.BARA_BIJI_ADDONS`, `window.BARA_BIJI_DRINKS`: data terstruktur bilingual ID/EN.
  3. `window.BARA_BIJI_I18N`: seluruh label antarmuka, paragraf, metadata (`title` & `description`), dan pesan validasi formulir.
- **`assets/js/main.js`**: Mengikat sistem bahasa ke atribut HTML (`data-i18n`, `data-i18n-placeholder`, `data-i18n-aria`), merender kartu menu unggulan, daftar makanan/minuman, halaman detail interaktif, accordion promo, drawer mobile, modal reservasi, dan tombol Kembali ke Atas.

## 3. Dependensi & Teknologi
- HTML5 semantik, CSS3 murni, JavaScript ES5/ES6 kompatibel browser modern.
- Tanpa `node_modules`, tanpa proses build, tanpa framework eksternal.
- Sumber eksternal yang dipanggil saat online:
  - Google Fonts (`Bodoni Moda` & `Manrope`) dari `fonts.googleapis.com`.
  - Peta lokasi embed dari `maps.google.com`.

## 4. Publikasi ke Hosting Statis
1. Pastikan seluruh domain placeholder (`GANTI_DENGAN_DOMAIN_FINAL.com`) dan data demo telah diganti sesuai `README_PANDUAN_PENGGANTIAN.md`.
2. Unggah **seluruh isi** folder `BARA_DAN_BIJI_WEBSITE/` ke direktori root publik hosting (`public_html/`, `htdocs/`, atau folder deploy Netlify/Cloudflare Pages/GitHub Pages).
3. Pastikan file `index.html`, `sitemap.xml`, `robots.txt`, `favicon.svg`, `pages/`, dan `assets/` berada sejajar di root domain.
4. Aktifkan SSL/HTTPS dari panel hosting dan pastikan pengalihan HTTP → HTTPS berjalan.

## 5. Batasan Teknis yang Diketahui
- Pengalih bahasa ID/EN bekerja di sisi klien pada URL yang sama menggunakan `localStorage`; mesin pencari tidak mengindeks dua versi bahasa sebagai URL terpisah.
- Formulir reservasi tidak memiliki backend/database sehingga hanya menghasilkan ringkasan pesan WhatsApp.
- Galeri beranda adalah tampilan dasar tanpa lightbox sesuai spesifikasi Business Web Basic.
- Pengujian otomatis pada browser perangkat fisik tertentu tidak dilakukan dalam lingkungan pembuatan ini; lakukan pengujian manual di HP/tablet sebelum peluncuran.
