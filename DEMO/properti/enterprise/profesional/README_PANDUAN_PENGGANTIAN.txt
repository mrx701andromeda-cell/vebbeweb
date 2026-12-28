==============================================================================
PANDUAN PENGGANTIAN KONTEN & GAMBAR — TUMBUH ESTATE
==============================================================================

1. MENGGANTI NAMA BRAND, WHATSAPP, EMAIL & ALAMAT
   - Buka assets/js/data.js bagian `meta`.
   - Ubah brandName, whatsapp (format 628...), phone, email, address, dan hours.
   - Anda juga dapat mengubahnya cepat melalui menu Admin > Pengaturan & SEO
     (tersimpan di browser untuk mode demo).

2. MENGGANTI HARGA, STATUS UNIT & SPESIFIKASI PROPERTI
   - Buka assets/js/data.js bagian `properties`.
   - Sesuaikan judul ID/EN, harga IDR, luas tanah/bangunan, jumlah kamar,
     sertifikat (SHM/HGB/Strata Title), dan status (tersedia/dipesan/terjual).

3. MENGGANTI FOTO (BATAS MAKSIMAL 30 FOTO UNIK)
   - Paket ini berisi 6 foto JPG arsitektural unik di folder assets/images/.
   - Untuk ukuran paling ringan & skor SEO optimal, gunakan fitur Kompresor WebP
     yang tersedia di Admin > Galeri & Kompres WebP sebelum menaruh foto baru.
   - Perbarui nama file foto di assets/js/data.js (bagian `images` & `properties`)
     dan di halaman HTML terkait.

4. MENGGANTI DOMAIN SEO (WAJIB SEBELUM LIVE)
   - Cari dan ganti teks `https://contoh-tumbuhestate.com` di seluruh file HTML,
     `sitemap.xml`, `robots.txt`, dan `assets/js/config.example.js` dengan domain
     asli proyek Anda.

5. MENGGANTI VIDEO EMBED (MAKSIMAL 3 SLOT)
   - Buka assets/js/data.js bagian `videos`, ganti URL embed YouTube/Vimeo.
   - Selalu gunakan format `https://www.youtube-nocookie.com/embed/ID_VIDEO`.
