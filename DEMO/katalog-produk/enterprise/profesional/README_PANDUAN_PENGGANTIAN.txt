======================================================================
PANDUAN PENGGANTIAN IDENTITAS, FOTO & KONTEN — RUPA PILIHAN
======================================================================

1. GANTI IDENTITAS BRAND & KONTAK
   Ubah nilai pada `assets/js/data.js` bagian `settings`:
   - brandName, taglineId, taglineEn
   - whatsapp (format internasional tanpa +, mis. 6281234567890)
   - whatsappCorp, phone, email, address, studioAddress, hours
   - announcementId / announcementEn

2. GANTI LOGO
   Ganti file SVG berikut dengan logo klien:
   - favicon.svg
   - assets/icons/rupa-pilihan-mark.svg (mode terang)
   - assets/icons/rupa-pilihan-mark-dark.svg (mode gelap)

3. DAFTAR ALOKASI FOTO (8 / 30 FOTO UNIK — 22 SLOT TERSEDIA)
   01. 01-hero-koleksi-utama.webp    | Beranda hero, Tentang, Koleksi      | Still-life keramik, stoneware, kuningan
   02. 02-vas-keramik-senja.webp     | Katalog, Detail, Galeri, Kategori   | Vas amfora keramik bintik gading
   03. 03-set-teh-batu.webp          | Katalog, Detail, Artikel, Kategori  | Set teko & cangkir stoneware arang
   04. 04-nampan-jati-kuningan.webp  | Katalog, Detail, Artikel, Kategori  | Nampan saji kayu jati & kuningan
   05. 05-lilin-aroma-amber.webp     | Katalog, Detail, Galeri, Kategori   | Lilin aroma nabati kaca amber
   06. 06-tekstil-linen-tenun.webp   | Katalog, Detail, Galeri, Artikel    | Tumpukan serbet linen tenun tangan
   07. 07-lampu-meja-alabaster.webp  | Katalog, Detail, Unggulan, Kategori | Lampu meja batu alabaster & kuningan
   08. 08-kemasan-hadiah-rupa.webp   | Tentang, Promo, Panduan, Pengiriman | Kotak lipat kaku arang & kraft

   Tips: gunakan fitur "Media & Kompres WebP" di dalam Panel Admin untuk
   mengonversi foto baru menjadi WebP ringan sebelum dimasukkan ke folder
   `assets/images/`.

4. GANTI VIDEO EMBED (MAKS. 3 VIDEO)
   Ubah `embedUrl` YouTube/Vimeo pada `assets/js/data.js` bagian `videos`.

5. GANTI DOMAIN SEO
   Ganti seluruh `https://www.contoh-rupapilihan.id` pada `<link rel="canonical">`,
   `og:image`, `robots.txt`, dan `sitemap.xml` dengan domain produksi klien.
