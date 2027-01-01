PANDUAN PENGGANTIAN KONTEN — LINTAS RODA
=========================================

1. NOMOR WHATSAPP
   Buka assets/js/script.js baris teratas:
   var WA_NUMBER = '6281234567890';
   Ganti dengan nomor WhatsApp bisnis Anda (format internasional tanpa tanda +).
   Ganti juga atribut href di index.html jika masih tercantum 6281234567890.

2. DATA ARMADA & TARIF (2 BAHASA)
   Buka array `FLEET` di assets/js/script.js untuk mengubah:
   - Nama unit (versi `id` dan `en`)
   - Transmisi, kapasitas, bahan bakar, tahun unit
   - Tarif `dailySelfDrive`, `weeklySelfDrive`, `monthlySelfDrive`
   - Tambahan biaya sopir `DRIVER_FEE` (default: 200000)

3. TEKS ANTARMUKA (INDONESIA & INGGRIS)
   Buka objek `UI.id` dan `UI.en` di assets/js/script.js.

4. PENGGANTIAN 6 FOTO (TETAP RINGAN & TAJAM)
   Simpan file baru dengan nama yang sama di assets/images/:
   - 01-hero-armada.webp   : 1376x768 (16:9) — Hero utama & SUV Eksekutif
   - 02-mpv-keluarga.webp  : 960x717  (4:3)  — MPV Keluarga
   - 03-suv-eksekutif.webp : 960x717  (4:3)  — SUV Touring
   - 04-citycar-kompak.webp: 960x717  (4:3)  — City Car Kompak & Syarat Sewa
   - 05-sedan-bisnis.webp  : 960x717  (4:3)  — Sedan Eksekutif & Antar-Jemput
   - 06-interior-kabin.webp: 1280x714 (16:9) — Interior Kabin & Tentang Rental

   Gunakan format WebP (kualitas 80–82%) agar tetap tajam dan cepat dimuat.

5. LOKASI & GOOGLE MAPS
   Ubah URL iframe dan link Google Maps pada bagian <footer id="kontak"> di index.html.
