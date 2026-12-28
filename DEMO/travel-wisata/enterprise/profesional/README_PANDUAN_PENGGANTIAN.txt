========================================================================
PANDUAN PENGGANTIAN IDENTITAS & KONTEN DEMO — NUSA LANGKAH
========================================================================

1. NAMA BRAND, KONTAK, WHATSAPP & ALAMAT
   - Cara cepat (Uji coba / Demo):
     Masuk ke Panel Admin > Pengaturan & SEO, lalu ubah nomor WhatsApp,
     telepon, email, dan alamat.
   - Cara permanen (Produksi):
     Edit file `assets/js/data.js` pada bagian `meta` (brandName, whatsapp,
     phone, email, address, hours, social) dan salin `assets/js/config.example.js`
     menjadi `assets/js/config.js`.

2. LOGO & FAVICON
   - Ganti `favicon.svg` di root folder dengan ikon SVG bisnis Anda.
   - Ganti `assets/icons/logo-mark.svg` dengan logo resmi pelanggan.

3. FOTO & VIDEO
   - Foto unik disimpan di `assets/images/` (batas paket maks 30 foto unik).
   - Format yang disarankan: `.webp` (bisa dikompres langsung lewat
     Admin > Galeri & WebP).
   - Perbarui daftar `images` dan `videos` (maks 3 URL embed YouTube/Vimeo)
     pada `assets/js/data.js`.

4. DESTINASI, PAKET, ITINERARY & TITIK PENJEMPUTAN
   - Seluruh konten dwibahasa (ID & EN) berada pada `assets/js/data.js`.
   - Setiap objek memiliki kunci `id` (Bahasa Indonesia) dan `en` (English).
   - Ganti seluruh teks bertanda "(Contoh)" atau "(DEMO)" dengan data asli.

5. DOMAIN SEO (CANONICAL, SITEMAP & ROBOTS)
   - Cari dan ganti seluruh kemunculan `https://contoh-nusalangkah.com`
     dengan domain resmi Anda pada:
     * index.html
     * pages/*.html (tag canonical, og:url, og:image, JSON-LD)
     * sitemap.xml
     * robots.txt
