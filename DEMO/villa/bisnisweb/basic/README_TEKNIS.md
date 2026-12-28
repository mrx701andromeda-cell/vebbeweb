# README Teknis — Kalyana Retreat (D042)

## Arsitektur Kode
Website dibangun dengan standar HTML5 semantik, CSS modern (custom properties, CSS Grid, Flexbox), dan Vanilla JavaScript (ES5/ES6 kompatibel luas) tanpa bundler, tanpa CDN runtime JS, dan tanpa ketergantungan framework.

- **Stylesheet:** `assets/css/style.css`
  - Palet warna: Cream `#F6F2EA` (`--cream`), Clay `#C4A28A` / `#EAE0D5` (`--clay` / `--clay-soft`), Charcoal Ink `#171A1A` (`--ink`), dan aksen tunggal Deep Teal `#124E57` (`--teal`).
  - Tipografi Google Fonts: `Outfit` (headline geometris), `Plus Jakarta Sans` (teks isi), dan `IBM Plex Mono` (label indeks lembar kontak).
  - Motif identitas: Bingkai lembar kontak (*contact-sheet plate*) dengan strip metadata atas/bawah, garis 1px tajam, ritme miring `.diagonal-top`, dan tata letak tumpang tindih (*overlapping panel*).
  - Breakpoint responsif: `1160px` (tablet lanskap / drawer mobile), `820px` (tablet potret / satu kolom), `600px` (ponsel).
  - Aksesibilitas: tautan *skip-to-main*, fokus terlihat (`:focus-visible`), `aria-pressed` pada tombol bahasa, `aria-expanded` pada drawer & akordeon FAQ, dukungan `prefers-reduced-motion`.
- **Data & Kamus Dwibahasa:** `assets/js/translations.js`
  - `window.KALYANA_CONFIG`: data global brand, nomor WhatsApp, telepon, surel, Instagram, Facebook, Google Maps, dan kunci penyimpanan bahasa (`kalyana_retreat_lang`).
  - `window.KALYANA_UNITS`: daftar 3 unit villa (`kalyana-horizon-suite`, `kalyana-courtyard-haven`, `kalyana-terrace-residence`).
  - `window.KALYANA_FACILITIES`: daftar indeks 6 fasilitas properti.
  - `window.KALYANA_I18N`: kamus lengkap `id` dan `en` termasuk metadata halaman (`meta`).
- **Interaksi:** `assets/js/main.js`
  - Pengalihan bahasa ID/EN otomatis memperbarui `<html lang>`, `<title>`, `<meta name="description">`, `og:title`, `og:description`, atribut `placeholder`, `aria-label`, caption & alt foto lembar kontak.
  - Filter kamar tidur di `pages/tipe-villa.html` (`all`, `1`, `2`, `3`).
  - Pemilih unit + parameter URL `?unit=<id>` + kalkulator estimasi malam (`1–14` malam) di `pages/detail-unit.html`.
  - Akordeon FAQ di `pages/pengalaman.html`.
  - Formulir pertanyaan ketersediaan demo (modal di seluruh halaman & formulir inline di `pages/pengalaman.html`) dengan validasi sisi klien dan pembentuk tautan WhatsApp otomatis.
  - Drawer navigasi mobile, penutup modal dengan tombol `Esc`, dan tombol *Back to Top*.

## Pemetaan Halaman & `data-page`
| File | `data-page` | `data-base` | Elemen Dinamis |
| --- | --- | --- | --- |
| `index.html` | `home` | `""` | `#homeUnitsGrid`, `#homeFacGrid` |
| `pages/tentang.html` | `about` | `"../"` | `#aboutValsGrid` |
| `pages/tipe-villa.html` | `units` | `"../"` | `[data-bed-filter]`, `#unitsCatalogGrid` |
| `pages/detail-unit.html` | `detail` | `"../"` | `#unitSelector`, `#unitDetailStage` |
| `pages/fasilitas.html` | `facilities` | `"../"` | `#facilitiesMatrix` |
| `pages/pengalaman.html` | `experience` | `"../"` | `#expFaqList`, `[data-inquiry-form]` |

## Batasan Teknis (Business Web Basic)
- Tidak ada backend, database, login, mesin pemesanan otomatis, sinkronisasi kalender OTA, maupun pembayaran daring.
- Peta lokasi memakai Google Maps *iframe embed* publik tanpa API key.
- Google Search Console, Google Analytics, dan domain aktif **belum terhubung** pada paket demo ini.
