# Dokumentasi Teknis — Titik Huni (D043)

## 1. Arsitektur Aplikasi

- **Tipe:** Website statis multi-halaman (MPA murni tanpa framework / bundler).
- **Teknologi:** HTML5 semantik, CSS3 (CSS Custom Properties + Grid/Flexbox), Vanilla JavaScript ES5/ES6 kompatibel browser modern.
- **Skrip Klasik (`<script src="...">`):** Tidak menggunakan `type="module"` sehingga paket dapat dijalankan baik langsung dari sistem file (`file://`) maupun dari server HTTP/HTTPS.

## 2. Token Desain Utama (`assets/css/style.css`)

| Token CSS | Nilai | Peran |
|---|---|---|
| `--forest` | `#1D2E26` | Warna utama brand, heading, tombol primer, band keunggulan |
| `--forest-deep` | `#14211B` | Latar footer & mobile drawer |
| `--limestone` | `#F1EFE9` | Latar kanvas utama (quiet luxury neutral) |
| `--paper` | `#FAF9F6` | Latar panel, kartu ringan, dan section selang-seling |
| `--copper` | `#9A6A4B` | Aksen tembaga redup pada indikator, angka & garis tipis |
| `--font-display` | `Fraunces` | Serif display arsitektural |
| `--font-sans` | `DM Sans` | Sans-serif kontemporer membulat untuk teks & antarmuka |

Semua angka harga, statistik, luas tanah/bangunan, dan tabel memakai `font-variant-numeric: lining-nums tabular-nums` agar sejajar rapi.

## 3. Dependensi Eksternal

Satu-satunya sumber eksternal saat runtime adalah:
1. **Google Fonts** (`Fraunces` dan `DM Sans`) — otomatis jatuh ke font sistem (`Georgia` / `sans-serif`) apabila offline.
2. **Iframe Peta** pada `pages/profil.html` (OpenStreetMap demo — dapat diganti ke Google Maps embed).

Seluruh CSS, JavaScript, ikon SVG, monogram `TH`, denah SVG, dan **8 foto `.jpg`** dimuat **100% lokal** dari folder paket.

## 4. Pengujian & Deployment Cepat

1. **Lokal:** Ekstrak `043_Titik_Huni_WEBSITE_FINAL.zip`, lalu buka `Titik_Huni_WEBSITE/index.html` di Chrome, Edge, Safari, atau Firefox.
2. **Hosting Statis (Netlify / Vercel / Cloudflare Pages / cPanel):** Unggah isi folder `Titik_Huni_WEBSITE/` langsung ke direktori `public_html` atau root deployment.
3. **Pastikan path relatif tetap utuh:** Jangan memindahkan file di dalam `pages/` atau mengubah nama folder `assets/`.
