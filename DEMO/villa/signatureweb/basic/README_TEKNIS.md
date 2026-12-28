# README Teknis — Lembayung Villa

## Struktur Folder
```text
LEMBAYUNG_VILLA_WEBSITE/
├── index.html
├── favicon.svg
├── robots.txt
├── sitemap.xml
├── README.md
├── README_TEKNIS.md
├── README_PANDUAN_PENGGANTIAN.md
├── KONFIGURASI_DAN_INTEGRASI.md
├── CHECKLIST_SEBELUM_PUBLIKASI.md
├── assets/
│   ├── css/
│   │   └── style.css
│   ├── icons/
│   │   ├── arrow-up.svg
│   │   └── whatsapp.svg
│   ├── images/
│   │   ├── 01-hero-villa-twilight.jpg
│   │   ├── 02-about-courtyard-path.jpg
│   │   ├── 03-unit-ridge-suite.jpg
│   │   ├── 04-unit-canopy-villa.jpg
│   │   ├── 05-unit-horizon-residence.jpg
│   │   ├── 06-unit-sanctuary-estate.jpg
│   │   ├── 07-facility-infinity-pool.jpg
│   │   ├── 08-facility-living-kitchen.jpg
│   │   ├── 09-experience-cliffside-pool.jpg
│   │   └── 10-service-breakfast-tray.jpg
│   └── js/
│       ├── main.js
│       └── translations.js
└── pages/
    ├── detail-unit.html
    ├── fasilitas-villa.html
    ├── layanan-tambahan.html
    ├── paket-penawaran.html
    ├── pengalaman-menginap.html
    ├── tentang-villa.html
    └── tipe-villa.html
```

## Sistem Desain (`assets/css/style.css`)
- **Variabel Warna (`:root`):** `--slate-950`, `--slate-900` (`#182026`), `--slate-800`, `--slate-700`, `--slate-500`, `--slate-300`, `--glacier` (`#F3F6F8`), `--glacier-soft`, `--glacier-line`, `--lime` (`#C8FF3E`), `--lime-hover`, `--lime-ink`.
- **Layout:** `.app-shell` membungkus `.side-rail` (`fixed`, `236px` pada desktop) dan `.story-main` (`margin-left: 236px`). Di bawah `960px`, `.side-rail` disembunyikan dan `.mobile-bar` + `.mobile-drawer` diaktifkan.
- **Motif Visual:** `.chapter-header`, `.big-index` (angka `01`–`06` besar), `.annotation` (`JetBrains Mono`), dan `.layered-caption` beraksen garis atas electric lime.
- **Responsif:** Breakpoint utama pada `1080px`, `960px`, dan `640px`. Menggunakan `overflow-x: hidden` pada `body`, `table-wrap` dengan `overflow-x: auto`, serta `prefers-reduced-motion`.

## Arsitektur JavaScript
- **`assets/js/translations.js`:**
  - `window.LEMBAYUNG_CONFIG`: konfigurasi brand, nomor WhatsApp, email, domain, alamat demo, dan tautan Google Maps.
  - `window.LEMBAYUNG_UNITS`: array 4 unit villa (`LV-01` s.d. `LV-04`) berisi nama, kapasitas, luas, ukuran kolam, tarif indikatif demo, fasilitas, nama file foto, dan teks `alt` ID/EN.
  - `window.LEMBAYUNG_I18N`: kamus lengkap `id` dan `en` dengan jumlah kunci identik.
- **`assets/js/main.js`:**
  - `applyTranslations(lang)`: memperbarui teks `[data-i18n]`, `[data-i18n-placeholder]`, `[data-i18n-aria]`, kartu unit, halaman detail unit, dan tautan WhatsApp.
  - `initMobileMenu()`: mengatur `.mobile-drawer`, `aria-expanded`, `aria-hidden`, dan tombol `Escape`.
  - `initLightboxTriggers()` / `ensureLightbox()`: modal pembesaran foto dinamis dengan `role="dialog"` dan restorasi fokus.
  - `initUnitFilters()`: menyaring `#unit-grid .unit-card` berdasarkan `data-group` (`small` / `large`).
  - `renderDynamicUnitDetail()`: membaca `?id=` pada `pages/detail-unit.html`, merender switcher unit, spesifikasi, daftar fasilitas, tautan booking `?unit=...`, dan foto ke `#unit-img-slot`.
  - `initTabs()`: mengontrol tab interaktif di `pages/pengalaman-menginap.html`.
  - `initAccordions()`: mengontrol akordeon FAQ di `pages/layanan-tambahan.html`.
  - `initReservationForm()`: validasi sisi klien `#lv-inquiry-form` dan pembuatan tautan `wa.me` tanpa backend.
  - `initImageFallbacks()`: mengganti `<img>` gagal muat dengan kotak fallback `.img-fallback`.
  - `initScrollHelpers()`: `IntersectionObserver` untuk `.reveal` dan tombol `#fab-top`.

## Catatan Ketergantungan Eksternal
- Google Fonts: `Manrope` (300–700) dan `JetBrains Mono` (500–600). Jika offline, peramban otomatis memakai fallback font sistem sans-serif / monospace.
- Google Maps `<iframe>` pada `pages/tentang-villa.html`.
- Ikon tombol mengambang WhatsApp & kembali-ke-atas memakai inline `<svg>` agar jumlah total tag `<img>` statis tetap tepat `10`.
