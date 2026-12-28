# Dokumentasi Teknis — Citra Karya Website

## 1. Teknologi & Dependensi
Website ini dibangun sebagai **static website murni** tanpa bundler, framework JS, atau proses build:
- **HTML5 semantik**: 10 file halaman terpisah dengan landmark (`header`, `nav`, `main`, `section`, `footer`), breadcrumb, dan atribut ARIA.
- **CSS3 murni (`assets/css/style.css`)**: CSS custom properties (`:root`), CSS Grid & Flexbox, backdrop-filter, animasi scroll-reveal yang menghormati `prefers-reduced-motion`, dan media queries responsif (mobile-first).
- **JavaScript Vanilla (`assets/js/main.js`)**: Tanpa dependensi eksternal; seluruh komponen interaktif ditulis dalam IIFE terstruktur.
- **Sistem Bilingual (`assets/js/translations.js`)**: Objek JavaScript `window.CK_TRANSLATIONS` berisi pasangan kunci `id` (default) dan `en`.
- **Google Fonts**: `Cormorant Garamond` (display serif, angka indeks & kutipan) dan `Plus Jakarta Sans` (teks isi & antarmuka) dengan fallback sistem.

## 2. Peta File Aktual
| Path | Peran Teknis |
|---|---|
| `index.html` | Halaman beranda (`data-page="home"`), path aset relatif `./` |
| `pages/*.html` (9 file) | Halaman dalam (`profil`, `tim`, `layanan`, `detail`, `solusi`, `keunggulan`, `portofolio`, `kasus`, `klien`), path aset relatif `../` |
| `assets/css/style.css` | Satu stylesheet terpusat untuk seluruh halaman dan state komponen |
| `assets/js/translations.js` | Kamus terjemahan ID/EN termasuk SEO `<title>`/`meta description` dinamis |
| `assets/js/main.js` | Logika switcher bahasa, sticky header, active nav, dropdown, mobile drawer, slider, lightbox, tabs, filters, accordion, validasi form |
| `assets/images/ck-01..06.jpg` | 6 foto editorial lokal resolusi tinggi |
| `assets/images/ck-07..14.svg` | 8 diagram arsitektural vektor lokal (`viewBox="0 0 800 600"`) |
| `favicon.svg` | Ikon tab browser SVG monogram arsitektural CK (Aubergine Obsidian & Champagne Rose) |
| `sitemap.xml` | Daftar 10 URL halaman untuk mesin pencari |
| `robots.txt` | Konfigurasi izin indeks crawler dan referensi `sitemap.xml` |

## 3. Cara Kerja Sistem Bilingual (ID / EN)
- Bahasa awal adalah **Bahasa Indonesia (`id`)**.
- Preferensi pengguna disimpan di `localStorage` dengan kunci `citra_karya_lang`.
- Saat tombol `ID` / `EN` ditekan:
  1. `applyLanguage()` membaca kamus `window.CK_TRANSLATIONS[lang]`.
  2. Memperbarui atribut `<html lang="...">`.
  3. Memperbarui `<title>`, `meta[name="description"]`, `og:title`, `og:description`, `twitter:title`, dan `twitter:description` sesuai kunci `seo.<page>.title` & `seo.<page>.desc`.
  4. Mengganti seluruh elemen dengan `data-i18n`, `data-i18n-placeholder`, `data-i18n-aria`, dan `data-i18n-alt`.
  5. Memperbarui teks pesan awal pada tautan WhatsApp `[data-wa-link]` dan caption Lightbox bila sedang terbuka.
- *Catatan SEO bilingual*: Karena pergantian bahasa dilakukan di sisi klien pada URL yang sama, mesin pencari pada crawl HTML awal mengindeks versi default **Bahasa Indonesia**. Untuk pengindeksan terpisah ID/EN di Google, diperlukan pembuatan struktur folder terpisah (mis. `/en/...`) beserta tag `hreflang`.

## 4. Menjalankan Secara Lokal & Publikasi
- **Lokal:** Buka `index.html` atau jalankan `python3 -m http.server 8000` di dalam folder `Citra_Karya_WEBSITE/`.
- **Publikasi:** Unggah seluruh **isi** folder `Citra_Karya_WEBSITE/` ke direktori publik hosting (`public_html/`, Netlify, Vercel Static, Cloudflare Pages, atau GitHub Pages) tanpa proses build tambahan.

## 5. Batasan Teknis yang Diketahui
- Tidak ada backend, server API, database, CMS, login pengguna, maupun payment gateway.
- Formulir kontak hanya melakukan validasi sisi klien dan menampilkan ringkasan di layar.
- Google Fonts dan Google Maps iframe memerlukan koneksi internet untuk tampil penuh; bila offline, tipografi otomatis jatuh ke font sistem (`system-ui`).
- Minifikasi CSS/JS dapat diterapkan sebelum unggah produksi bila diinginkan (saat ini dibiarkan terbaca agar mudah diedit pelanggan).
