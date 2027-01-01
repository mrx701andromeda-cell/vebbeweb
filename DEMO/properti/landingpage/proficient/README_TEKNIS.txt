================================================================================
CATATAN TEKNIS — NAVA HABITAT (PROPERTI)
================================================================================

TEKNOLOGI
- HTML5 semantik (header, nav, main, section, article, aside, footer).
- CSS3 murni dengan CSS Custom Properties (:root), Flexbox, CSS Grid,
  clamp() fluid typography, dan transisi smooth cubic-bezier.
- Vanilla JavaScript ES6+ tanpa dependensi npm, jQuery, atau bundler.
- Font eksternal: Google Fonts (Fraunces & Plus Jakarta Sans) dengan fallback
  serif/sans sistem.

FITUR YANG TIDAK TERMASUK (SESUAI BATAS PAKET PROFICIENT)
- Tidak ada CMS, database, dashboard admin, login/registrasi pengguna.
- Tidak ada payment gateway, e-commerce, atau sistem booking real-time.
- Tidak ada halaman tambahan (seluruh konten berada di 1 file index.html).

OPTIMASI PERFORMA & RESPONSIVITAS
- Seluruh 6 foto menggunakan format WebP terkompresi (masing-masing < 90 KB).
- Gambar hero memakai fetchpriority="high" dan decoding="sync".
- Seluruh gambar lain dan iframe Google Maps memakai loading="lazy".
- Video YouTube menggunakan click-to-load facade sehingga skrip berat YouTube
  baru dimuat setelah pengunjung menekan tombol putar.
- Responsif dari layar ponsel 360px hingga desktop lebar 1440px+ tanpa scroll
  horizontal (menggunakan overflow-x: clip).
- Mendukung prefers-reduced-motion bagi pengguna yang mematikan animasi.

KOMPATIBILITAS BROWSER
- Chrome / Edge / Brave / Opera terbaru
- Safari desktop & iOS terbaru
- Firefox terbaru
