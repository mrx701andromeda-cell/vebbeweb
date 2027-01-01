PANDUAN PENGGANTIAN KONTEN — VANTARA CORP
=========================================

1. NAMA BRAND, NOMOR WHATSAPP, EMAIL, VIDEO & MEDIA SOSIAL
   Buka file: assets/js/script.js
   Ubah objek `SITE_CONFIG` di baris paling atas:
   - brandName      : nama perusahaan pelanggan
   - whatsappNumber : nomor WA format internasional tanpa tanda + atau spasi (contoh: 6281234567890)
   - email          : alamat email resmi
   - phoneDisplay   : teks nomor yang tampil di halaman kontak
   - videoEmbedUrl  : tautan embed YouTube/Vimeo perusahaan (maks. 1 video)
   - mapLinkUrl     : tautan Google Maps lokasi bisnis
   - social         : tautan linkedin, instagram, youtube, dan x

2. MENGGANTI TEKS BAHASA INDONESIA & INGGRIS
   Buka file: assets/js/script.js
   Seluruh teks bilingual tersedia di dalam objek `I18N.id` (Indonesia) dan `I18N.en` (Inggris).
   Pastikan Anda juga mengganti teks default di index.html agar sesuai saat pertama dimuat
   serta terbaca optimal oleh mesin pencari.

3. MENGGANTI FOTO (MAKSIMAL 8 FOTO UNIK)
   Folder: assets/images/
   Saat ini terdapat 6 foto unik berformat WebP yang sudah dikompresi (total ~400 KB):
   - 01-vantara-hq-architecture.webp    -> Hero, Open Graph, Galeri #1 (disarankan rasio 16:9, <=120 KB)
   - 02-vantara-leadership-briefing.webp -> Profil & Galeri #2 (rasio 4:3)
   - 03-vantara-industrial-survey.webp  -> Alur Kerja & Galeri #3 (rasio 16:9)
   - 04-vantara-operations-hub.webp     -> Poster Video & Galeri #4 (rasio 4:3)
   - 05-vantara-flagship-project.webp   -> Studi Kasus & Galeri #5 (rasio 16:9)
   - 06-vantara-partner-pavilion.webp   -> Galeri #6 (rasio 4:3)
   Timpa file dengan nama yang sama atau perbarui path di index.html dan script.js.
   Gunakan format WebP berkualitas 55–72% agar ukuran file tetap ringan di hosting.

4. MENGGANTI LOGO & FAVICON
   - Logo monogram header/footer: ganti elemen <svg class="brand-mark"> di index.html
     serta file assets/icons/vantara-mark.svg.
   - Favicon tab browser: ganti file favicon.svg.

5. MENGGANTI PETA GOOGLE MAPS
   Buka index.html, cari bagian <div class="map-frame"> dan ganti atribut src pada <iframe>
   dengan kode embed resmi dari Google Maps (Bagikan -> Sematkan peta).

6. MENGGANTI DOMAIN SEO
   Ganti teks `DOMAIN_ANDA.com` di file:
   - index.html (canonical, og:url, og:image, twitter:image, JSON-LD)
   - robots.txt
   - sitemap.xml
