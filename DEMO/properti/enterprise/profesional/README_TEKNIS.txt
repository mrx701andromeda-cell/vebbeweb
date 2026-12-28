==============================================================================
CATATAN TEKNIS & ARSITEKTUR — TUMBUH ESTATE
==============================================================================

1. STACK TEKNOLOGI
   - HTML5 murni statis (tanpa build step, langsung bisa di-upload ke hosting).
   - Tailwind CSS via CDN (mode gelap berbasis class `.dark`) + style.css khusus.
   - Vanilla JavaScript modular (data.js, script.js, admin.js).
   - Tipografi Google Fonts: Fraunces (Display), DM Sans (Body), IBM Plex Mono.

2. KARAKTER DESAIN ARSITEKTURAL
   - Tema Terang: Architectural Vellum (#F4F5F2) dengan aksen Moss (#234A3B)
     dan Bronze (#8C6A42).
   - Tema Gelap : Blueprint Obsidian (#0E1412).
   - Elemen khas: Latar drafting grid halus, crosshair corner frame, skala
     dimensi, perbandingan hingga 3 unit, denah SVG animasi, kalkulator KPR.

3. CATATAN JUJUR FORMAT GAMBAR & MODE DEMO
   - Foto bawaan saat ini berformat `.jpg` (6 foto unik) karena lingkungan
     pengemasan tidak menyertakan utilitas CLI `cwebp`.
   - Sebagai gantinya, panel Admin menyediakan alat kompresi HTML5 Canvas yang
     mengonversi JPG/PNG menjadi `.webp` langsung di browser sebelum diunggah.
   - Mode demo berjalan 100% di sisi klien menggunakan `localStorage` dengan
     kunci `te_cms_state_v1` dan sesi login `te_admin_session` (timeout 30 menit).

4. STRUKTUR SEO TINGKAT TINGGI
   - 15 halaman HTML publik dengan `<title>` dan `<meta name="description">` unik.
   - OpenGraph, Twitter Card (`summary_large_image`), `<link rel="canonical">`.
   - Structured Data JSON-LD: RealEstateAgent, Residence, FAQPage, ImageGallery.
   - Berkas `robots.txt` dan `sitemap.xml` siap didaftarkan ke Search Console.
