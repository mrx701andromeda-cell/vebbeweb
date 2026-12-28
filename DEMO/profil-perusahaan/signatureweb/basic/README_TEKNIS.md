# Dokumentasi Teknis — Ruang Utama (D073)

## Arsitektur
- **Stack:** HTML5 semantik, CSS3 (Custom Properties + Grid/Flexbox), JavaScript ES6 murni (tanpa dependensi build atau bundler).
- **Pathing:** Seluruh aset menggunakan jalur relatif berbasis atribut `data-root` pada elemen `<body>`:
  - `index.html` → `data-root="./"`
  - `pages/*.html` → `data-root="../"`
- **Total Aset Foto:** Tepat **10 file JPEG lokal** di `assets/images/` (`01` hingga `10`), total ukuran sekitar 1,2 MB.

## Modul Utama
1. **`assets/css/style.css`**
   - Sistem warna **Swiss Architectural Monograph**: **Chalk White** (`#FFFFFF`), **Concrete** (`#F1F1EE`), **Carbon** (`#141414`, `#0D0D0D`), dan **Architectural Vermilion** (`#C8321E`, hover `#A02514`).
   - Tipografi (Google Fonts): `Archivo` (display neo-grotesk), `Public Sans` (UI/body), `IBM Plex Mono` (indeks/data tabular).
   - Bahasa visual khas D073: sudut tegas `0px`, garis struktural terbuka `1px solid #141414`, poster hero penuh + pita foto panoramik `21:9` + datum bar Carbon, grid layanan bento `2×2`, tab kutipan horizontal, katalog dengan panel filter di **sisi kanan**, serta bagian kontak terbalik (formulir kiri, direktori & peta kanan).
   - Breakpoint responsif: `1080px`, `860px`, `640px`, serta dukungan penuh `prefers-reduced-motion: reduce`.
2. **`assets/js/translations.js`**
   - `window.RUANG_CONFIG`: identitas merek, nomor WhatsApp, email, tautan sosial, dan template pesan WA (`id` & `en`).
   - `window.RUANG_GALLERY`: metadata 10 foto lokal untuk Lightbox.
   - `window.RUANG_SERVICES`: data 4 lingkup kerja interaktif (`audit`, `design`, `build`, `biophilic`) beserta daftar keluaran dan modul opsional.
   - `window.RUANG_I18N`: kamus dwibahasa lengkap (`id` dan `en`) yang terpasang melalui atribut `data-i18n`, `data-i18n-html`, `data-i18n-placeholder`, `data-i18n-aria`, `data-i18n-alt`, dan `data-i18n-title`.
3. **`assets/js/main.js`**
   - Pengelola bahasa (`localStorage` key: `ruang_utama_lang`), default `id`.
   - Pengelola header sticky, mobile drawer, scroll reveal (`IntersectionObserver`), filter rail (`.module-card[data-cat]`), selector catatan klien, simulator `detail-layanan.html` (membaca query `?service=`), Lightbox keyboard (`Escape`, `ArrowLeft`, `ArrowRight`), accordion FAQ, validasi formulir konsultasi frontend + handoff WhatsApp, dan tombol back-to-top.

## Ketergantungan Eksternal Opsional
- **Google Fonts** (`Archivo`, `Public Sans`, `IBM Plex Mono`) — jika tidak ada koneksi internet, font fallback sistem otomatis aktif.
- **Google Maps Embed (`<iframe>`)** di `index.html#kontak` dan `pages/keunggulan-standar.html#kontak`.

## Deploy ke Hosting Statis
Unggah seluruh isi folder `RUANG_UTAMA_WEBSITE/` langsung ke root publik hosting (Netlify, Vercel, Cloudflare Pages, GitHub Pages, atau `public_html` cPanel). Pastikan `index.html` berada di direktori paling luar domain.
