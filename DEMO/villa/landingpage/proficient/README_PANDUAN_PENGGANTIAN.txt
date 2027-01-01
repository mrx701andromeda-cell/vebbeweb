PANDUAN PENGGANTIAN KONTEN — UMA LAZUARDI VILLA
=============================================

1. NOMOR WHATSAPP, EMAIL, VIDEO & MEDIA SOSIAL
   Buka assets/js/script.js dan ubah objek `SITE_CONFIG` di bagian atas:
   - brandName      : nama villa
   - whatsappNumber : nomor WA format internasional tanpa + atau spasi (contoh: 6281234567890)
   - email          : email reservasi
   - phoneDisplay   : teks nomor yang tampil di halaman kontak
   - videoEmbedUrl  : tautan embed video tur villa (maks. 1 video)
   - mapLinkUrl     : tautan Google Maps lokasi villa
   - social         : tautan instagram, facebook, youtube, tiktok

2. TEKS INDONESIA & INGGRIS
   Ubah objek `I18N.id` (Bahasa Indonesia) dan `I18N.en` (Bahasa Inggris) pada
   assets/js/script.js. Perbarui juga teks default di index.html agar sesuai
   dengan konten utama yang diindeks mesin pencari.

3. MENGGANTI FOTO (MAKSIMAL 8 FOTO UNIK)
   Saat ini tersedia 6 foto WebP terkompresi di assets/images/:
   - 01-uma-lazuardi-hero-pool.webp         -> Hero, Unit #4, OG, Galeri #1 (16:9)
   - 02-uma-lazuardi-courtyard-suite.webp   -> Tentang Villa, Unit #1, Galeri #2 (4:3)
   - 03-uma-lazuardi-terracotta-living.webp -> Unit #2, Galeri #3 (4:3)
   - 04-uma-lazuardi-family-pavilion.webp   -> Unit #3, Poster Video, Galeri #4 (16:9)
   - 05-uma-lazuardi-breakfast-terrace.webp -> Pengalaman Menginap, Galeri #5 (4:3)
   - 06-uma-lazuardi-sunset-garden.webp     -> Galeri #6 (16:9)
   Kompres foto pengganti ke WebP (kualitas 55–70%) agar tetap ringan di hosting.

4. LOGO, FAVICON & MAPS
   - Emblem: ganti assets/icons/uma-emblem.svg serta <svg class="rail-emblem"> di index.html.
   - Favicon: ganti favicon.svg.
   - Google Maps: ganti atribut src pada <iframe> di bagian #lokasi-atraksi-sekitar.

5. DOMAIN SEO
   Ganti `DOMAIN_ANDA.com` di index.html, robots.txt, dan sitemap.xml.
