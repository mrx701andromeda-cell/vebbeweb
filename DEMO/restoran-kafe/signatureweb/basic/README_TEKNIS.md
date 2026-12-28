# README_TEKNIS — Mori Table Website (D074)

Dokumen ini menjelaskan struktur teknis proyek website statis **Mori Table** (`MORI_TABLE_WEBSITE/`). Website dibangun murni menggunakan **HTML5, CSS3, dan JavaScript vanilla** tanpa bundler, framework, atau proses build wajib.

## 1. Peta Struktur Folder Aktual

```text
MORI_TABLE_WEBSITE/
├── index.html                        # 01. Beranda Restoran
├── pages/
│   ├── tentang.html                  # 02. Tentang Restoran
│   ├── menu-makanan.html             # 03. Menu Makanan
│   ├── detail-menu.html              # 04. Detail Menu
│   ├── menu-minuman.html             # 05. Menu Minuman
│   ├── paket-promo.html              # 06. Paket & Promo
│   ├── suasana-area.html             # 07. Suasana & Area
│   └── fasilitas.html                # 08. Fasilitas Restoran
├── assets/
│   ├── css/
│   │   └── style.css                 # Sistem desain D074, grid, tipografi, responsif
│   ├── js/
│   │   ├── translations.js           # Konfigurasi demo, galeri, detail menu & kamus ID/EN
│   │   └── main.js                   # Interaksi UI, filter, lightbox, form, i18n
│   ├── images/                       # Tepat 10 foto JPG lokal
│   │   ├── 01-hero-mori-table.jpg
│   │   ├── 02-signature-salmon-yuzu.jpg
│   │   ├── 03-signature-miso-rice-bowl.jpg
│   │   ├── 04-menu-truffle-pasta.jpg
│   │   ├── 05-menu-hojicha-dessert.jpg
│   │   ├── 06-drink-matcha-ceremonial.jpg
│   │   ├── 07-area-indoor-lounge.jpg
│   │   ├── 08-drink-yuzu-espresso-tonic.jpg
│   │   ├── 09-area-outdoor-terrace.jpg
│   │   └── 10-area-private-dining.jpg
│   └── icons/                        # Ikon UI vektor SVG lokal
│       ├── arrow-up.svg
│       ├── monogram.svg
│       └── whatsapp.svg
├── favicon.svg                       # Favicon SVG Mori Table
├── sitemap.xml                       # Peta situs XML (8 halaman)
├── robots.txt                        # Instruksi crawler & lokasi sitemap
├── README.md
├── README_PANDUAN_PENGGANTIAN.md
├── README_TEKNIS.md
├── KONFIGURASI_DAN_INTEGRASI.md
└── CHECKLIST_SEBELUM_PUBLIKASI.md
```

## 2. Fungsi File Utama

- **`index.html` & `pages/*.html`**: Struktur semantik HTML5 tiap halaman, header sticky, mobile drawer, metadata SEO (`title`, `description`, `canonical`, `robots`, Open Graph, Twitter Card), dan JSON-LD `Restaurant` (di `index.html`).
- **`assets/css/style.css`**: Seluruh gaya visual, variabel warna (`:root`), tipografi (`Cormorant Garamond`, `Plus Jakarta Sans`, `IBM Plex Mono`), garis grid & tanda ukur teknis, efek scroll reveal, lightbox, accordion, form, serta breakpoint responsif (`1080px`, `860px`, `640px`).
- **`assets/js/translations.js`**:
  - `window.MORI_CONFIG`: Nomor WhatsApp, telepon, email, Instagram, tautan Google Maps, dan placeholder domain.
  - `window.MORI_GALLERY`: Array 10 foto beserta judul & deskripsi ID/EN untuk Lightbox.
  - `window.MORI_DISH_DETAILS`: Data lengkap 4 hidangan (porsi, kepedasan, alergen, bahan, add-on, pairing) untuk halaman `pages/detail-menu.html`.
  - `window.MORI_I18N`: Kamus terjemahan lengkap `id` dan `en` termasuk metadata SEO per halaman (`seo.<halaman>.title` dan `seo.<halaman>.desc`).
- **`assets/js/main.js`**:
  - Mengatur perpindahan bahasa ID/EN + penyimpanan `localStorage.getItem('mori_lang')`.
  - Memperbarui `document.title`, `meta description`, `og:title`, `og:description`, `twitter:title`, `twitter:description`, dan atribut `lang` pada `<html>` saat bahasa diganti.
  - Mengelola header sticky, mobile menu drawer, dropdown keyboard, IntersectionObserver scroll reveal, filter menu, toggle Panas/Dingin minuman, kalkulator tambahan Detail Menu, accordion promo, Lightbox keyboard (`ESC`, `ArrowLeft`, `ArrowRight`), tombol kembali ke atas, dan ringkasan formulir demo.

## 3. Dependensi Eksternal

- **Google Fonts** (`Cormorant Garamond`, `Plus Jakarta Sans`, `IBM Plex Mono`): dimuat via CDN pada `<head>` setiap halaman HTML. Apabila pengunjung offline, browser otomatis memakai font fallback (`Georgia`, `sans-serif`, `monospace`).
- **Google Maps Embed**: dimuat melalui `<iframe>` pada `index.html` dan `pages/fasilitas.html`.
- Tidak ada dependensi npm, jQuery, Bootstrap, atau runtime JavaScript eksternal lain.

## 4. Cara Menjalankan & Deploy

- **Lokal**: Buka `index.html` langsung di browser, atau jalankan server statis lokal (`python3 -m http.server 8080` dari dalam folder `MORI_TABLE_WEBSITE`).
- **Deployment / Hosting Statis**: Unggah seluruh isi folder `MORI_TABLE_WEBSITE` (sehingga `index.html` berada di root direktori publik seperti `public_html/` atau root Netlify/Cloudflare Pages/GitHub Pages). Tidak ada langkah `npm run build`.

## 5. Batasan Teknis yang Diketahui

- Pergantian bahasa ID/EN dilakukan di sisi klien (`translations.js`) pada URL yang sama; oleh karena itu kedua versi bahasa tidak dibuat sebagai URL terpisah untuk pengindeksan mesin pencari.
- Formulir permintaan reservasi hanya membuat ringkasan di browser dan menyiapkan tautan WhatsApp manual (belum terhubung ke backend/database).
- Peta lokasi memakai iframe embed pencarian standar Google Maps tanpa API key Maps JavaScript.
- Seluruh path aset bersifat relatif (`./` di `index.html`, `../` di `pages/*.html`), sehingga folder dapat dipindahkan antar komputer tanpa mengubah kode.
