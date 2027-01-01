=================================================================
CATATAN TEKNIS & PERFORMA — KARSA ATELIER
=================================================================

ARSITEKTUR
- HTML5 semantik: menggunakan <header>, <nav>, <main>, <section>, <article>,
  <figure>, <dl>, dan <footer> dengan hierarki heading H1 -> H2 -> H3.
- CSS3 murni: memakai CSS Custom Properties, CSS Grid, Flexbox, clip-path,
  dan border-radius asimetris untuk bingkai foto non-petak yang ringan.
- Vanilla JavaScript (ES5/ES6 kompatibel luas, dibungkus IIFE):
  * Navigasi mobile toggle + auto-tutup saat link diklik
  * Filter kategori produk (Semua, Keramik, Pencahayaan, Tekstil, Dekorasi)
  * Panel Detail Produk dinamis (sinkron dengan pilihan varian)
  * Tautan WhatsApp otomatis berisi nama produk, kode, varian & harga contoh
  * Validasi formulir kontak di sisi browser sebelum membuat tautan WhatsApp

TIPOGRAFI
- Font Display : Syne (600, 700, 800) via Google Fonts
- Font Body/UI : Plus Jakarta Sans (400, 500, 600, 700) via Google Fonts
- Fallback sistem otomatis tersedia bila perangkat sedang offline.

OPTIMASI GAMBAR & KECEPATAN
- Seluruh 6 foto menggunakan format WebP (total ~401 KB, turun >90% dari file asli).
- Gambar hero memakai fetchpriority="high", gambar di bawah lipatan memakai
  loading="lazy" agar First Contentful Paint tetap cepat di jaringan seluler.
- Animasi hanya memakai properti compositor (transform, opacity) dan menghormati
  preferensi pengguna `prefers-reduced-motion`.

AKSESIBILITAS & RESPONSIVITAS
- Dilengkapi skip-link, focus-visible ring berwarna kontras, aria-label,
  aria-pressed, aria-expanded, dan pesan error live-region.
- Layout responsif tanpa scroll horizontal pada viewport HP (~360–430px),
  tablet (~768–1024px), dan desktop (>=1280px).
