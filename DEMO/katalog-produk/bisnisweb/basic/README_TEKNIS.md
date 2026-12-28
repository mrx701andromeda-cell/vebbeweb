# Dokumentasi Teknis — Kolektif Rupa (D045)

## 1. Struktur Folder Aktual

```text
KOLEKTIF_RUPA_WEBSITE/
├── index.html
├── favicon.svg
├── sitemap.xml
├── robots.txt
├── README.md
├── README_PANDUAN_PENGGANTIAN.md
├── README_TEKNIS.md
├── KONFIGURASI_DAN_INTEGRASI.md
├── CHECKLIST_SEBELUM_PUBLIKASI.md
├── pages/
│   ├── tentang-brand.html
│   ├── kategori-produk.html
│   ├── katalog-produk.html
│   ├── detail-produk.html
│   └── koleksi-varian.html
└── assets/
    ├── css/
    │   └── style.css
    ├── js/
    │   ├── translations.js
    │   └── main.js
    └── images/
        ├── photo-01-hero-vessels.jpg
        ├── photo-02-tea-set.jpg
        ├── photo-03-woven-linen.jpg
        ├── photo-04-teak-tray.jpg
        ├── photo-05-atelier-craft.jpg
        ├── photo-06-collection-console.jpg
        ├── photo-07-rose-platter.jpg
        └── photo-08-textile-detail.jpg
```

## 2. Teknologi & Dependensi

- **HTML5 semantik** tanpa bundler/framework.
- **CSS3 murni** (`assets/css/style.css`) dengan CSS Custom Properties (`:root`) untuk palet *plum* (`#3d1f30`), *soft rose* (`#f6eeeb`, `#eddcd7`), *warm charcoal* (`#282224`, `#1e191b`), dan kertas taktil (`#f8f4f0`).
- **JavaScript Vanilla** (`assets/js/main.js` & `assets/js/translations.js`) tanpa library runtime eksternal.
- **Google Fonts:** `Barlow Condensed` (display judul `400`, `500`, `600`) dan `DM Sans` (body, tombol, dan angka `400`, `500`, `600`, `700`).
- **Aksesibilitas:** mendukung `prefers-reduced-motion: reduce`, `:focus-visible`, *skip-link*, `aria-current`, `aria-expanded`, `aria-pressed`, dan `role="status"` pada umpan balik formulir.

## 3. Arsitektur Bilingual (ID / EN)

- Objek terjemahan berada pada `window.RUPA_TRANSLATIONS` di `assets/js/translations.js` dengan dua cabang simetris: `id` dan `en`.
- Halaman dikenali lewat atribut `data-page` pada `<body>`: `home`, `tentang`, `kategori`, `katalog`, `detail`, dan `koleksi`.
- Pilihan bahasa disimpan pada `localStorage` dengan kunci **`rupa_lang`** (default `'id'`).
- Saat bahasa berubah, `main.js` memancarkan event kustom `rupa:langchange` sehingga komponen dinamis (pemilih varian di `detail-produk.html` dan pratinjau palet di `koleksi-varian.html`) ikut memperbarui label serta tautan WhatsApp.
- Metadata `<title>`, `meta[name="description"]`, `og:title`, `og:description`, `twitter:*`, dan JSON-LD ditulis statis di setiap file HTML (Bahasa Indonesia) untuk kebutuhan crawler awal.

## 4. Fungsi Interaktif pada `assets/js/main.js`

- `initLang()`: mengaktifkan tombol `.lang-btn` dan menyinkronkan atribut `data-i18n*` serta metadata.
- `initMenu()`: mengatur drawer `#mobile-nav`, mengunci scroll `body`, dan menutup menu dengan tombol `Escape`.
- `initScroll()`: menambah `is-scrolled` pada `.site-header` (> 20px) dan menampilkan `.fab-top` (> 340px).
- `initCatalogFilter()`: menyaring kartu `[data-filter-item="catalog"]` berdasarkan kategori `keramik`, `tekstil`, `kayu`, atau `all`, termasuk membaca query URL `?kat=`.
- `initDetailVariants()`: mengelola tombol `[data-color-opt]` (`PL`, `RS`, `CH`) dan `[data-size-opt]` (`S`, `L`, `SET`), memperbarui `#dp-sku`, `#dp-price`, `#dp-dim`, `#dp-main-img`, dan tautan `#dp-wa`.
- `initPalettePreview()`: memperbarui blok pratinjau `#palette-preview` saat warna `plum`, `rose`, atau `char` dipilih.
- `initAccordion()`: membuka/menutup panel perawatan `.accordion-item`.
- `initCatalogForm()`: validasi sisi klien pada `#catalog-form` (`#cf-name`, `#cf-email`, `#cf-phone`, `#cf-interest`, `#cf-note`) dengan sanitasi output teks `esc()` sebelum ditampilkan di `#catalog-feedback`.

## 5. Panduan Deployment Statis

- Unggah seluruh isi folder `KOLEKTIF_RUPA_WEBSITE/` ke root hosting HTTPS (Netlify, Cloudflare Pages, Vercel Static, atau `public_html` cPanel).
- Pastikan `index.html`, `favicon.svg`, `sitemap.xml`, dan `robots.txt` terletak tepat di root domain.
- Tidak diperlukan proses build (`npm install` / `npm run build` tidak dipakai).

## 6. Batasan yang Diketahui

- Website ini adalah **katalog produk statis** — **tidak** memiliki keranjang belanja aktif, *payment gateway*, sistem stok real-time, login akun, atau database.
- Formulir `#catalog-form` hanya menampilkan ringkasan simulasi di browser dan belum mengirim email/data ke server.
- `photo-07-rose-platter.jpg` dan `photo-08-textile-detail.jpg` adalah crop detail dari foto utama untuk mempertahankan total tepat 8 aset foto lokal di `assets/images/`.
- Google Fonts dan Google Maps iframe memerlukan koneksi internet.
