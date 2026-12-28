# README TEKNIS — Lauk Loka (D062)

Dokumen ini menjelaskan struktur folder aktual, fungsi setiap file, alur bilingual, cara menjalankan secara lokal, dan cara memublikasikan website statis **Lauk Loka**.

## 1. Peta Struktur Folder Aktual (Siap ZIP)

```text
LAUK_LOKA_WEBSITE/
├── index.html                        # Halaman 01: Beranda Restoran
├── pages/
│   ├── tentang.html                  # Halaman 02: Tentang Restoran
│   ├── menu-makanan.html             # Halaman 03: Menu Makanan
│   ├── detail-menu.html              # Halaman 04: Detail Menu
│   ├── menu-minuman.html             # Halaman 05: Menu Minuman
│   ├── paket-promo.html              # Halaman 06: Paket & Promo
│   ├── suasana-area.html             # Halaman 07: Suasana & Area + Lightbox
│   ├── fasilitas.html                # Halaman 08: Fasilitas Restoran + FAQ
│   ├── reservasi.html                # Halaman 09: Reservasi Meja (form demo)
│   └── catering-acara.html           # Halaman 10: Catering & Acara (form demo)
├── assets/
│   ├── css/
│   │   └── style.css                 # Sistem desain luxury editorial (obsidian, silk alabaster, brushed champagne brass)
│   ├── js/
│   │   ├── utils.js                  # Fungsi murni: format IDR, kalkulator, filter, validasi, WhatsApp URL
│   │   ├── translations.js           # Kamus lengkap bilingual ID & EN
│   │   └── main.js                   # Kontroler UI interaktif & persistensi bahasa
│   └── images/
│       ├── lauk-loka-hero.jpg        # 1376x768 (16:9) — Ruang makan utama
│       ├── lauk-loka-rendang.jpg     # 1200x896 (4:3)  — Rendang Sapi Kecombrang
│       ├── lauk-loka-sate.jpg        # 1200x896 (4:3)  — Sate Campur Bara Loka
│       ├── lauk-loka-minuman.jpg     # 1200x896 (4:3)  — Trio minuman bar kafe
│       ├── lauk-loka-ruang-privat.jpg# 1376x768 (16:9) — Ruang Privat Soga
│       └── lauk-loka-catering.jpg    # 1376x768 (16:9) — Jamuan meja & catering
├── favicon.svg                       # Ikon vektor emblem Lauk Loka
├── sitemap.xml                       # Daftar 10 URL statis (domain placeholder)
├── robots.txt                        # Aturan crawling & referensi sitemap
├── README.md
├── README_PANDUAN_PENGGANTIAN.md
├── README_TEKNIS.md
├── KONFIGURASI_DAN_INTEGRASI.md
└── CHECKLIST_SEBELUM_PUBLIKASI.md
```

## 2. Teknologi & Dependensi
- **HTML5 semantik** dengan atribut aksesibilitas (`aria-current`, `aria-expanded`, `aria-controls`, `aria-pressed`, `aria-live`, skip-link).
- **CSS3 murni** (`assets/css/style.css`): Editorial full-bleed luxury dengan ritme gelap-terang, sudut arsitektural tajam, variabel CSS di `:root`, responsif hingga layar ponsel, dan dukungan `prefers-reduced-motion`.
- **JavaScript murni (ES6)**: Tanpa framework, tanpa bundler, dan tanpa `node_modules` saat dijalankan di hosting statis.
- **Google Fonts** (eksternal CDN): `Cormorant Garamond` (400, 500, 600, italic 400/500) dan `Plus Jakarta Sans` (400, 500, 600, 700).

## 3. Arsitektur Bilingual (`translations.js` + `main.js`)
- Bahasa default adalah **Bahasa Indonesia (`id`)**.
- Semua teks yang dapat diterjemahkan ditandai dengan atribut `data-i18n`, `data-i18n-placeholder`, atau `data-i18n-aria`.
- `data-page-meta` pada tag `<body>` menghubungkan judul tab browser (`document.title`), `meta[name="description"]`, `og:title`, dan `og:description` dengan kamus saat bahasa diubah di sisi klien.
- Pilihan bahasa disimpan di `localStorage` dengan kunci `lauk_loka_lang` sehingga tetap terbawa saat pengguna berpindah ke 9 halaman lainnya atau memuat ulang halaman.
- **Catatan SEO penting:** Karena pengalihan ID/EN dilakukan di sisi klien pada URL yang sama (bukan subdirektori `/id/` dan `/en/` terpisah), mesin pencari mengindeks konten HTML default (Bahasa Indonesia).

## 4. Menjalankan Secara Lokal & Publikasi
- **Uji lokal tanpa instalasi:** Klik dua kali `index.html` atau gunakan server statis Python (`python3 -m http.server 8000`) agar pengujian navigasi, font, dan iframe peta berjalan menyerupai server produksi.
- **Publikasi (Deploy):** Unggah seluruh isi folder `LAUK_LOKA_WEBSITE/` ke direktori root hosting statis (`public_html` pada cPanel, atau layanan statis seperti Netlify/Cloudflare Pages/GitHub Pages). Pastikan HTTPS/SSL diaktifkan melalui panel hosting.
- **Tanpa proses build:** Website produksi tidak membutuhkan `npm install` maupun `npm run build`.

## 5. Pengemasan ZIP Lokal (Jika Diperlukan)
Jalankan perintah berikut dari folder induk yang berisi `LAUK_LOKA_WEBSITE`:

```bash
zip -r 062_LAUK_LOKA_WEBSITE_FINAL.zip LAUK_LOKA_WEBSITE -x "*.DS_Store" "*node_modules*"
```

## 6. Batasan Teknis yang Diketahui
- Format foto yang tersedia di `assets/images/` saat ini adalah `.jpg` (resolusi penuh dan sudah memiliki atribut `width`/`height` serta `loading="lazy"` di luar hero). Pemilik website dapat mengonversi foto ke `.webp` menggunakan alat kompresi gambar (misalnya Squoosh atau cwebp) lalu memperbarui ekstensi path pada file HTML jika menginginkan ukuran berkas lebih ringan.
- Formulir reservasi dan penawaran catering bekerja di sisi klien untuk menyusun ringkasan dan tautan WhatsApp—tidak mengirim email atau menyimpan ke database.
- Pada `sitemap.xml`, `robots.txt`, canonical, Open Graph, dan JSON-LD masih digunakan domain contoh `https://laukloka.example` yang wajib diganti dengan domain final sebelum publikasi.
