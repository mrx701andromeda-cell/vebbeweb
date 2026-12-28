PANDUAN PENGGANTIAN IDENTITAS & FOTO — RUMAH EMBUN
==================================================

1. MENGGANTI NAMA, WHATSAPP, ALAMAT & SEO CEPAT:
   - Cara mudah (pratinjau lokal): masuk ke Panel Admin -> Pengaturan, SEO & Backup.
   - Cara permanen pada file sumber: ubah objek DEFAULT_DATA pada assets/js/data.js
     (villa.name, villa.whatsapp, villa.phone, villa.email, villa.address, announcement, seo).

2. MENGGANTI DOMAIN PLACEHOLDER:
   Ganti semua kemunculan "https://domain-villa-anda.com" dengan domain asli Anda di:
   - robots.txt
   - sitemap.xml
   - assets/js/config.example.js
   - tag <link rel="canonical"> dan og:image pada index.html & pages/*.html

3. ALOKASI 6 FOTO UNIK SAAT INI (DARI KUOTA MAKS. 30 FOTO):
   01. 01-hero-villa-embun.webp       — Beranda Hero, Tentang Villa, Detail Unit, Galeri, Promo
   02. 02-paviliun-kamar-utama.webp   — Tipe Villa, Detail Unit, Galeri, Login Admin
   03. 03-kolam-renang-taman.webp     — Parallax Beranda, Fasilitas, Tipe Villa, Galeri
   04. 04-ruang-tamu-terbuka.webp     — Tipe Villa, Detail Unit, Fasilitas, Galeri
   05. 05-kamar-mandi-terbuka.webp    — Detail Unit, Fasilitas, Pengalaman, Galeri
   06. 06-sarapan-teras-senja.webp    — Penawaran, Fasilitas, Pengalaman, Galeri, Promo

   Timpa file foto WebP dengan nama yang sama agar seluruh halaman ikut terbarui otomatis,
   atau tambahkan foto baru hingga total 30 foto unik di assets/images/.

4. MENGGANTI VIDEO EMBED (MAKS. 3 VIDEO):
   Ubah nilai "youtubeId" di dalam array videos pada assets/js/data.js.
