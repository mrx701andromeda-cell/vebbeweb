RINGKASAN TEKNIS — AURELIA STAY (LANDING PAGE PROFICIENT)
========================================================================

1. TEKNOLOGI
   - HTML5 semantik (single page, 12 bagian kategori dikelompokkan di bawah 6 menu <= 7).
   - CSS3 murni dengan CSS Custom Properties, Grid, Flexbox, dan Transisi Halus.
   - Vanilla JavaScript (ES5/ES6 kompatibel browser modern), tanpa library eksternal.
   - Tidak ada backend, database, login, CMS, payment gateway, atau build step.

2. PERFORMA & OPTIMASI HOSTING
   - 6 foto unik format WebP (terkompresi dari ±5,8 MB menjadi ±527 KB total — hemat ±91%).
   - Atribut `loading="lazy"` dipasang pada gambar di luar area layar pertama.
   - `fetchpriority="high"` dipasang pada foto utama hero agar LCP cepat.
   - Atribut `width` dan `height` eksplisit disertakan untuk mencegah pergeseran layout (CLS).
   - Video YouTube menggunakan teknik Click-to-Load Facade sehingga tidak memperlambat loading awal.
   - Transisi CSS menggunakan properti compositor (`transform`, `opacity`) dan menghormati
     pengaturan sistem `prefers-reduced-motion`.

3. SEO ON-PAGE (TINGKAT MENENGAH)
   - Meta Title & Meta Description dinamis (ikut berganti antara Bahasa Indonesia & Inggris).
   - Struktur heading teratur: 1x H1 (Hero), H2 untuk bagian utama, H3–H4 untuk subjudul.
   - Open Graph tags (`og:title`, `og:description`, `og:image`, `og:url`) & Twitter Card.
   - Canonical URL placeholder: `https://DOMAIN-ANDA.COM/`.
   - Structured Data JSON-LD bertipe `Hotel` di dalam `<head>` file `index.html`.
   - `robots.txt` dan `sitemap.xml` siap pakai (ganti placeholder domain).
   - `favicon.svg` vektor ringan.

4. KOMPATIBILITAS & RESPONSIVITAS
   - Diuji untuk layout lebar Desktop (1440px / 1280px), Tablet (768px), dan Ponsel (390px)
     tanpa scroll horizontal (`overflow-x: clip`).
   - Font menggunakan Google Fonts (`Outfit` & `Plus Jakarta Sans`) dengan fallback sistem lokal.
