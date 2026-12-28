# README Teknis — Sukha House (D084)

## 1. Teknologi
- **HTML5** semantik (`<header>`, `<nav>`, `<main>`, `<section>`, `<article>`, `<aside>`, `<footer>`)
- **CSS3** murni (`assets/css/style.css`) menggunakan CSS Custom Properties, Flexbox, Grid, dan media queries (`1040px`, `720px`)
- **Vanilla JavaScript (ES5/ES6 kompatibel)** tanpa library eksternal:
  - `assets/js/data.js` — Data `CONFIG`, daftar tepat 10 `PHOTOS`, 6 `TREATMENTS`, dan helper murni (`filterTreatments`, `findTreatmentBySlug`, `buildWhatsAppUrl`, `normalizeLang`)
  - `assets/js/translations.js` — Kamus bilingual `id` / `en` dengan paritas kunci 100%
  - `assets/js/main.js` — Pengontrol UI (bahasa, filter kategori, switcher detail `?item=`, Lightbox, form draf WhatsApp, drawer mobile, accordion, reveal scroll)

## 2. Struktur Folder Aktual
```text
Sukha_House_WEBSITE/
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
│   ├── tentang.html
│   ├── treatment.html
│   ├── detail-treatment.html
│   ├── paket.html
│   ├── terapis.html
│   ├── fasilitas.html
│   └── ritual.html
└── assets/
    ├── css/style.css
    ├── icons/seal-mark.svg
    ├── js/
    │   ├── data.js
    │   ├── translations.js
    │   └── main.js
    └── images/ (tepat 10 file JPEG: 01 s/d 10)
```

## 3. Catatan Penting Pengelolaan I18n
- Atribut `data-i18n` mengisi `textContent` (teks polos tanpa entity HTML seperti `&amp;` atau tag `<em>`).
- Atribut `data-i18n-html` mengisi `innerHTML` khusus elemen yang memerlukan tag penekanan (`<em>`) atau entity (`&copy;`).
- Preferensi bahasa disimpan pada `localStorage` dengan kunci `sukha_house_lang`.

## 4. Menjalankan Secara Lokal
Tidak diperlukan build step. Cukup buka `index.html` melalui server statis lokal, misalnya:
```bash
npx serve Sukha_House_WEBSITE
# atau
python3 -m http.server 8000 --directory Sukha_House_WEBSITE
```
