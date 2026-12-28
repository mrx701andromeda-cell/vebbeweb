# README Teknis — Mira Anindya (D082)

Dokumentasi struktur kode, aset, dependensi eksternal, dan prosedur publikasi website statis **Mira Anindya**.

## 1. Arsitektur & Teknologi

- **Markup:** HTML5 semantik (8 dokumen terpisah).
- **Styling:** CSS3 murni (`assets/css/style.css`) menggunakan CSS Custom Properties (`:root`), CSS Grid, Flexbox, `aspect-ratio`, dan media queries (`1080px`, `820px`, `600px`). Tidak menggunakan framework CSS eksternal atau build step wajib.
- **JavaScript:** Vanilla JS ES5/ES6 kompatibel browser modern:
  - `assets/js/data.js`: konfigurasi (`CONFIG`), daftar tepat 10 aset foto (`PHOTOS`), 4 proyek studi kasus (`PROJECTS`), serta fungsi murni `filterProjects`, `findProjectBySlug`, `buildWhatsAppUrl`, dan `normalizeLang`.
  - `assets/js/translations.js`: kamus terjemahan berpasangan `id` dan `en` dengan paritas kunci 100%.
  - `assets/js/main.js`: controller interaksi DOM (`DOMContentLoaded`), state bahasa `localStorage`, drawer mobile, filter kategori, modal Lightbox, switcher studi kasus, validasi formulir, dan `IntersectionObserver` scroll reveal.
- **Aset Vektor:** `favicon.svg` dan `assets/icons/logo-mark.svg` (monogram geometris `MA`).

## 2. Daftar Tepat 10 Foto Lokal (`assets/images/`)

| No | File | Dimensi | Fungsi Utama |
|---|---|---|---|
| 01 | `01-hero-studio.jpg` | 1376 × 768 | Hero full-bleed `index.html`, OG image Beranda, galeri |
| 02 | `02-potret-mira.jpg` | 840 × 1120 | Potret editorial di `index.html` & `pages/tentang.html` |
| 03 | `03-proyek-identitas-botani.jpg` | 1200 × 896 | Cover studi kasus *Rumah Tumbuhan* |
| 04 | `04-proyek-monograf-editorial.jpg` | 1200 × 896 | Cover studi kasus *Monograf Svara* |
| 05 | `05-proyek-sistem-digital.jpg` | 1200 × 896 | Cover studi kasus *Arsip Ruang Digital* |
| 06 | `06-ruang-studio.jpg` | 1200 × 896 | Cover *Atelier Nawa* & band proses `index.html` |
| 07 | `07-detail-material-kemasan.jpg` | 960 × 720 | Crop detail dari foto `03` (kemasan linen hijau) |
| 08 | `08-detail-editorial-kertas.jpg` | 960 × 720 | Crop detail dari foto `04` (kertas cetak & cangkir) |
| 09 | `09-detail-palet-studio.jpg` | 960 × 720 | Crop detail dari foto `06` (moodboard & sampel rak) |
| 10 | `10-detail-meja-riset.jpg` | 960 × 720 | Crop detail dari foto `01` (meja riset & vas zaitun) |

Seluruh foto berformat progressive JPEG (sRGB, tanpa metadata EXIF, total ~1,3 MB).

## 3. Dependensi Eksternal

- **Google Fonts:** `Barlow Condensed`, `Cormorant Garamond`, `DM Sans` (dimuat melalui `<link>` di setiap file HTML). Jika offline, browser memakai fallback sistem sans/serif yang aman.
- **Google Maps Iframe:** dimuat lazy hanya di `pages/layanan.html#kontak`.

Tidak ada dependensi NPM, CDN JavaScript pihak ketiga, atau tracking script yang terpasang.

## 4. Publikasi & Hosting Statis

1. Pastikan seluruh URL demo `https://miraanindya.demo` sudah diganti dengan domain final Anda (lihat `README_PANDUAN_PENGGANTIAN.md`).
2. Unggah **isi** folder `Mira_Anindya_WEBSITE/` (bukan file `.zip` mentahnya) ke root direktori publik hosting Anda (`public_html/`, `dist/`, Netlify, Vercel, Cloudflare Pages, atau GitHub Pages).
3. Pastikan `index.html` berada di tingkat teratas public directory.
4. Aktifkan SSL/HTTPS dan redirect `HTTP -> HTTPS` melalui panel hosting.
5. Setelah live, verifikasi `sitemap.xml`, `robots.txt`, serta seluruh 8 halaman tidak mengembalikan HTTP 404.

## 5. Pengemasan ZIP Lokal (Jika Diperlukan)

```bash
zip -r 082_Mira_Anindya_WEBSITE_FINAL.zip Mira_Anindya_WEBSITE -x "*.DS_Store" "*__MACOSX*"
```
