====================================================================
PANDUAN PENGGANTIAN KONTEN — NISKALA HOUSE
====================================================================

1. MENGGANTI NAMA HOTEL & MONOGRAM
   - Cari "Niskala House" di index.html dan assets/js/script.js lalu
     ganti dengan nama properti asli Anda.
   - Ganti logo di assets/icons/monogram-niskala.svg, favicon.svg,
     serta inline SVG kecil di header dan footer index.html.

2. MENGGANTI TEKS 2 BAHASA (INDONESIA & INGGRIS)
   - Buka assets/js/script.js pada objek `TRANSLATIONS`:
     * Blok `id: { ... }` untuk Bahasa Indonesia.
     * Blok `en: { ... }` untuk Bahasa Inggris.
   - Sesuaikan juga teks bawaan di index.html agar selaras sebelum
     JavaScript selesai dimuat.

3. MENGGANTI NOMOR WHATSAPP & ALAMAT
   - Di assets/js/script.js:
     Ubah `WHATSAPP_NUMBER` (format 628..., tanpa + atau spasi) dan
     `ADDRESS_TEXT`.
   - Di index.html:
     Ganti semua kemunculan `6281234567890` dan teks alamat serta
     tautan Instagram, TikTok, dan email.

4. MENGGANTI FOTO (MAKSIMAL 6 FOTO UNIK, HD & RINGAN)
   Folder: assets/images/
   - 01-hero-kolam.webp     (1280×714 px, 16:9 — Hero & Galeri)
   - 02-lobi-niskala.webp   (1040×777 px, 4:3 — Tentang Hotel & Galeri)
   - 03-suite-utama.webp    (1080×806 px, 4:3 — Detail Suite & Galeri)
   - 04-kamar-deluxe.webp   (1040×777 px, 4:3 — Detail Deluxe & Galeri)
   - 05-restoran-dining.webp(1140×640 px, 16:9 — Restoran & Galeri)
   - 06-spa-paviliun.webp   (780×1040 px, 3:4 — Inset Tentang & Galeri)

   Pertahankan nama file dan format WebP terkompresi (~50–160 KB/file)
   agar gambar tetap tajam HD sekaligus ringan di hosting.

5. MENGGANTI WARNA AKSEN
   - Buka assets/css/style.css, ubah variabel di blok :root:
     --ink-navy, --navy, --accent-blue, --accent-ink, dan --cut
     (mengatur besar sudut potongan diagonal bingkai foto).
