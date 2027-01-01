PANDUAN PENGGANTIAN KONTEN — SVARA SANCTUARY
=============================================

1. NOMOR WHATSAPP
   Ubah `var WA_NUMBER = '6281234567890';` di assets/js/script.js (tanpa tanda +)
   serta tautan cadangan di index.html.

2. DATA TREATMENT & TARIF (2 BAHASA)
   Edit array `TREATMENTS` di assets/js/script.js untuk memperbarui:
   - Nama layanan (`id` & `en`), kategori, area tubuh, tekanan
   - Harga `price60` dan `price90`
   - Langkah perawatan dan deskripsi

3. TEKS ANTARMUKA, PAKET, TERAPIS & TESTIMONI
   Edit objek `UI.id` dan `UI.en` di assets/js/script.js.

4. PENGGANTIAN 6 FOTO (TETAP HD & RINGAN)
   Simpan file baru dengan nama yang sama di assets/images/:
   - 01-hero-sanctuary.webp  : 1376x768 (16:9) — Hero Thermal Pool
   - 02-massage-suite.webp   : 960x717  (4:3)  — Suite Pijat Batu Basal
   - 03-body-ritual.webp     : 960x717  (4:3)  — Lulur Garam Mineral
   - 04-facial-botanical.webp: 960x717  (4:3)  — Facial Botani & Gua Sha
   - 05-sauna-thermal.webp   : 960x717  (4:3)  — Sauna & Rain Shower
   - 06-tea-lounge.webp      : 1280x714 (16:9) — Tea Lounge & Tentang Spa

5. LOKASI GOOGLE MAPS
   Ganti URL iframe dan link Google Maps pada <footer id="kontak"> di index.html.
