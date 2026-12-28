# README Teknis — Alif Mahendra (D046)

## Arsitektur Kode
Situs dibangun dengan HTML5 semantik, CSS3 (variabel tema, CSS Grid, Flexbox), dan Vanilla JavaScript tanpa bundler maupun framework eksternal.

- **Stylesheet:** `assets/css/style.css`
  - Palet D046: Oxblood `#5C1D24` / Deep Oxblood `#3D1116`, Parchment `#F2EBE0` / `#FAF6F0`, Muted Gold `#B39252` / `#8F723B`, dan Ink `#1C1516`.
  - Tipografi Google Fonts: `Syne` (wide grotesk display), `DM Sans` (body UI), `IBM Plex Mono` (label data & indeks blueprint).
  - Tata letak: dashboard **bento modular** (`.bento-grid`, `.span-12` hingga `.span-3`), bingkai panel dengan sudut siku emas (`::before`/`::after`), potongan arch organik (`.cutout-arch`), potongan daun (`.cutout-leaf`), dan aksen siluet botani SVG inline.
  - Breakpoint responsif: `1180px` (navigasi compact beralih ke drawer mobile), `960px` (tablet 2 kolom), `680px` (ponsel 1 kolom).
- **Kamus & Data:** `assets/js/translations.js`
  - `window.ALIF_CONFIG`: data global brand, WhatsApp, telepon, surel, tautan LinkedIn/Instagram/Dribbble, Google Maps, dan kunci penyimpanan bahasa (`alif_mahendra_lang`).
  - `window.ALIF_PROJECTS`: 4 studi kasus portofolio dwibahasa lengkap.
  - `window.ALIF_I18N`: pasangan teks `id` dan `en` termasuk `meta` dinamis untuk 6 halaman.
- **Logika Interaksi:** `assets/js/main.js`
  - Pergantian bahasa ID/EN yang menyimpan pilihan di `localStorage` dan otomatis menyinkronkan `<html lang>`, `<title>`, `<meta name="description">`, `og:title`, `og:description`, opsi select formulir, serta seluruh elemen dinamis.
  - Filter kategori portofolio (`all`, `product`, `identity`, `web`) di `pages/portofolio.html`.
  - Pemilih studi kasus & dukungan query string `?case=<id>` di `pages/studi-kasus.html`.
  - Akordeon FAQ di `pages/layanan.html`.
  - Modal formulir & formulir inline demo dengan validasi sisi klien dan pembentuk tautan WhatsApp.
  - Drawer navigasi mobile, tombol `Esc` untuk menutup modal/drawer, dan tombol *Back to Top*.

## Pemetaan `data-page`
| File | `data-page` | `data-base` | Kontainer Dinamis |
| --- | --- | --- | --- |
| `index.html` | `home` | `""` | `#homeSpecs`, `#homeFeaturedGrid` |
| `pages/tentang.html` | `about` | `"../"` | `#aboutTimeline`, `#aboutValues` |
| `pages/keahlian.html` | `skills` | `"../"` | `#skillMeters`, `#toolGroups`, `#workflowSteps` |
| `pages/layanan.html` | `services` | `"../"` | `#servicesGrid`, `#clientTypesList`, `#servicesFaq` |
| `pages/portofolio.html` | `portfolio` | `"../"` | `[data-cat-filter]`, `#portfolioGrid` |
| `pages/studi-kasus.html` | `caseStudy` | `"../"` | `#caseSelector`, `#caseStudyStage` |

## Batasan Teknis
- Tidak ada backend, database, CMS, dashboard admin, login, atau pengiriman email otomatis.
- Peta lokasi memakai Google Maps embed publik tanpa API key.
- Google Search Console dan Analytics belum dihubungkan pada paket demo ini.
