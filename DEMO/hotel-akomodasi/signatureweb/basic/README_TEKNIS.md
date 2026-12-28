# Dokumentasi Teknis — Nirmala Inn (D075)

## Arsitektur Proyek
- **Teknologi:** HTML5 semantik, CSS3 (Custom Properties + Grid 12-kolom modular bento + Flexbox), JavaScript ES6 murni tanpa dependensi build/framework.
- **Skema Path Relatif (`data-root`):**
  - `index.html` → `data-root="./"`
  - `pages/*.html` → `data-root="../"`
- **Total Halaman HTML:** Tepat **8 halaman** (`index.html` + 7 file di `pages/`).
- **Total Aset Foto:** Tepat **10 file JPEG lokal** di `assets/images/` (`01` hingga `10`, bersumber dari Unsplash License dan telah diunduh lokal).

## Penjelasan File Inti
1. **`assets/css/style.css`**
   - Sistem warna **Cobalt / Cloud White / Graphite**: `--cobalt: #1e40af`, `--cobalt-bright: #2563eb`, `--cobalt-deep: #172554`, `--sky-soft: #e6efff`, `--cloud: #f5f7fb`, `--graphite: #1f242b`.
   - Tipografi (Google Fonts): `Playfair Display` (heading serif editorial kontras tinggi) dan `Manrope` (UI, tombol, label kapsul, paragraf).
   - Bahasa visual khas D075: navigasi kapsul mengambang (`.nav-shell`), grid bento 12-kolom bervariasi (`.span-3` hingga `.span-12`), blok warna percaya diri (`.tile-cobalt`, `.tile-midnight`, `.tile-sky`), label kapsul bulat (`.capsule`), dan badge piktogram (`.picto-chip`).
   - Breakpoint responsif: `1080px` (tablet) dan `720px` (HP), plus dukungan `prefers-reduced-motion: reduce`.
2. **`assets/js/translations.js`**
   - `window.NIRMALA_CONFIG`: identitas brand, nomor WhatsApp, telepon, email, alamat demo, tautan media sosial, dan template pesan WhatsApp (`id` & `en`).
   - `window.NIRMALA_GALLERY`: indeks 10 foto lokal beserta judul dan caption dwibahasa untuk Lightbox.
   - `window.NIRMALA_ROOMS`: data 4 kategori kamar (`deluxe`, `twin`, `corner`, `suite`) untuk simulasi interaktif di `pages/detail-kamar.html`.
   - `window.NIRMALA_I18N`: kamus lengkap dwibahasa `id` (default) dan `en`.
3. **`assets/js/main.js`**
   - Switcher bahasa tersimpan di `localStorage` (`nirmala_inn_lang`).
   - Header sticky scroll state & tombol kembali ke atas.
   - Mobile drawer dengan dukungan `Escape`.
   - Scroll reveal (`IntersectionObserver`).
   - Filter kategori kapsul (`[data-filter-group]`), tab menu dining (`[data-menu-tabs]`), simulator detail kamar (`?room=`), accordion FAQ, validasi formulir permintaan reservasi frontend + handoff WhatsApp, dan Lightbox layar penuh dengan navigasi keyboard.

## Dependensi Eksternal
- **Google Fonts** (`Playfair Display` dan `Manrope`). Bila offline, browser otomatis memakai font serif/sans-serif sistem.
- **Google Maps Embed (`<iframe>`)** di `index.html#kontak` dan `pages/pengalaman-aktivitas.html#kontak`.

## Deploy ke Hosting Statis
Unggah seluruh isi folder `NIRMALA_INN_WEBSITE/` ke direktori publik hosting (Netlify, Vercel, Cloudflare Pages, GitHub Pages, atau `public_html` cPanel) dengan `index.html` berada di root domain.

## Batasan Teknis
- Tidak ada backend, database, CMS, autentikasi, atau payment gateway pada paket Signature Web Basic.
- Formulir permintaan reservasi hanya menyiapkan draf ringkasan di browser untuk dikirim melalui WhatsApp.
- Pergantian bahasa dilakukan di sisi klien pada URL yang sama; bila perlu pengindeksan SEO terpisah untuk ID/EN, diperlukan arsitektur folder/URL terpisah (`/en/`) di luar ruang lingkup demo ini.
