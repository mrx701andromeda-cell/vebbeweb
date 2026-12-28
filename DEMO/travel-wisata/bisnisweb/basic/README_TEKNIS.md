# Dokumentasi Teknis — Jelajah Sora (D041)

## 1. Struktur Folder Aktual

```text
JELAJAH_SORA_WEBSITE/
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
│   ├── tentang-operator.html
│   ├── destinasi-wisata.html
│   ├── detail-destinasi.html
│   ├── paket-perjalanan.html
│   └── detail-paket-itinerary.html
└── assets/
    ├── css/
    │   └── style.css
    ├── js/
    │   ├── translations.js
    │   └── main.js
    └── images/
        ├── photo-01-sumba-hero.jpg
        ├── photo-02-bali-villa.jpg
        ├── photo-03-flores-phinisi.jpg
        ├── photo-04-jogja-sanctuary.jpg
        ├── photo-05-evening-table.jpg
        ├── photo-06-journey-host.jpg
        ├── photo-07-botanical.jpg
        └── photo-08-horizon.jpg
```

## 2. Teknologi & Dependensi

- **HTML5 semantik** tanpa bundler/framework.
- **CSS3 murni** (`assets/css/style.css`) menggunakan CSS Custom Properties (`:root`) untuk palet *oxblood* (`#4a1920`, `#260b10`), *warm parchment* (`#f6f1e7`, `#fdfbf6`), dan *muted gold* (`#b29054`, `#c9ab74`).
- **JavaScript Vanilla ES5-safe** (`assets/js/main.js` & `assets/js/translations.js`) tanpa dependensi runtime eksternal.
- **Google Fonts:** `Manrope` (bobot `300`, `400`, `500`, `600`, `700`) dengan fallback `-apple-system, BlinkMacSystemFont, 'Segoe UI', sans-serif`.
- **Preferensi Aksesibilitas:** mendukung `prefers-reduced-motion: reduce`, `:focus-visible`, *skip-link*, `aria-current`, `aria-expanded`, `aria-pressed`, dan `role="status"` pada umpan balik formulir.

## 3. Arsitektur Bilingual (ID / EN)

- Seluruh teks bilingual disimpan pada objek global `window.SORA_TRANSLATIONS` di `assets/js/translations.js` dengan dua pohon kunci simetris: `id` dan `en`.
- Halaman aktif diidentifikasi lewat atribut `data-page` pada `<body>` (`home`, `tentang`, `destinasi`, `detailDest`, `paket`, `itinerary`).
- Preferensi bahasa disimpan di `localStorage` dengan kunci **`sora_lang`** (default `'id'`).
- `main.js` memproses atribut berikut:
  - `data-i18n` (menulis `textContent`, atau `innerHTML` hanya jika disertai `data-i18n-html="true"` seperti pada `home.heroTitle`)
  - `data-i18n-placeholder`
  - `data-i18n-alt`
  - `data-i18n-aria`
  - `data-wa-link` (menyinkronkan tautan WhatsApp `common.waHref` sesuai bahasa)
  - `syncMeta()` menyinkronkan `<title>`, `meta[name="description"]`, `og:title`, dan `og:description`.
- **Penting:** Untuk SEO crawler awal, teks `<title>`, meta, OG, Twitter, dan JSON-LD tetap ditulis statis langsung di dalam masing-masing file `.html` (Bahasa Indonesia).

## 4. Fitur Interaktif pada `main.js`

- `initLang()`: inisialisasi tombol `.lang-btn` dan menerapkan `sora_lang`.
- `initMenu()`: toggle `.menu-toggle` membuka/menutup `#mobile-nav`, mengunci scroll `body`, dan menutup saat tautan diklik atau tombol `Escape` ditekan.
- `initScroll()`: menambah kelas `is-scrolled` pada `.site-header` (> 24px) dan menampilkan `.fab-top` (> 360px).
- `initFilters()`: membaca `[data-filter-group]` dan menyembunyikan/menampilkan item `[data-filter-item]` berdasarkan kecocokan `data-category` (digunakan pada `pages/destinasi-wisata.html`).
- `initItinerary()`: mengatur buka/tutup `.itinerary-item` dan `aria-expanded` pada tombol `.itinerary-trigger` (digunakan pada `pages/detail-paket-itinerary.html`).
- `initForm()`: validasi sisi klien untuk `#trip-form` (`#tf-name`, `#tf-email`, `#tf-phone`, `#tf-package`, `#tf-guests`, `#tf-note`) lalu menampilkan ringkasan simulasi di `#trip-feedback` dengan sanitasi teks lewat `textContent` (`esc()`).

## 5. Panduan Deployment Statis

- Unggah **seluruh isi** folder `JELAJAH_SORA_WEBSITE/` (bukan folder induknya saja jika menggunakan `public_html`) ke root hosting HTTPS.
- Pastikan file `index.html`, `favicon.svg`, `sitemap.xml`, dan `robots.txt` berada tepat di root domain.
- Tidak ada proses build (`npm install` / `npm run build` **tidak diperlukan**).

## 6. Batasan yang Diketahui

- Formulir `#trip-form` bersifat **simulasi frontend saja**—data tidak dikirim ke server, tidak disimpan ke database, dan tidak memproses pembayaran.
- `twitter:title` dan `twitter:description` tidak diubah dinamis oleh `syncMeta()` di `main.js` karena crawler sosial membaca HTML statis.
- Semua aset foto saat ini adalah gambar lokal hasil kurasi demo; `photo-07-botanical.jpg` dan `photo-08-horizon.jpg` adalah crop detail dari foto utama untuk menjaga batas tepat 8 foto unik di dalam folder `assets/images/`.
- Google Maps `<iframe>` dan Google Fonts membutuhkan koneksi internet untuk dimuat.
