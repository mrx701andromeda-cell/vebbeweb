============================================================
PANDUAN PENGGANTIAN KONTEN — KOPI TUMBUH
============================================================

1. GANTI NOMOR WHATSAPP, ALAMAT & JAM BUKA
   - Buka assets/js/script.js dan ubah `CONFIG.whatsappNumber`.
   - Perbarui teks alamat, jam buka, dan email pada index.html (bagian
     #kontak, footer, serta JSON-LD di <head>).

2. GANTI TEKS INDONESIA & INGGRIS
   - Elemen statis memakai atribut `data-id` dan `data-en` di index.html.
   - Data menu makanan, minuman, detail hidangan, area ruang, dan testimoni
     berada di assets/js/script.js.

3. GANTI FOTO (MAKSIMAL 10 FOTO UNIK)
   Gunakan file WebP ukuran ringan (<= 100 KB per foto, lebar 800–1200px):
   - assets/images/kt-01-hero.webp      (Hero & Bar Utama)
   - assets/images/kt-02-espresso.webp  (Minuman & Video 1)
   - assets/images/kt-03-plate.webp     (Menu Makanan)
   - assets/images/kt-04-courtyard.webp (Taman Kaca & Area)
   - assets/images/kt-05-roast.webp     (Sangrai & Video 2)
   - assets/images/kt-06-catering.webp  (Catering & Pastry)

4. GANTI MENU, HARGA, & ALERGEN
   - Perbarui array `FOOD_DETAILS` dan `DRINKS` di assets/js/script.js serta
     kartu menu di index.html.
   - Hapus tanda "(Contoh)" setelah harga resmi restoran terpasang.
