=====================================================================
PANDUAN PENGGANTIAN KONTEN — VELORA DRIVE
=====================================================================

1. MENGGANTI NOMOR WHATSAPP, EMAIL & VIDEO YOUTUBE
   Buka: assets/js/script.js
   Ubah objek CONFIG di bagian paling atas:
     whatsappNumber: "6281234567890"   (tanpa tanda +, spasi, atau -)
     email: "halo@domainanda.com"
     businessName: "Nama Bisnis Anda"
     youtubeVideoId: "ID_VIDEO_YOUTUBE"

   Jangan lupa ganti pula tautan wa.me/6281234567890 dan mailto: di
   dalam file index.html agar konsisten bila JS dinonaktifkan.

2. MENGGANTI NAMA BRAND, ALAMAT & TEKS (INDONESIA & INGGRIS)
   - Teks utama HTML ada di index.html (bahasa Indonesia default).
   - Kamus lengkap Indonesia & Inggris ada pada objek I18N di
     assets/js/script.js. Pastikan kedua bahasa (id dan en) diperbarui
     agar fitur ganti bahasa tetap selaras.

3. MENGGANTI DAFTAR ARMADA & HARGA CONTOH
   Buka: assets/js/script.js -> array FLEET_DATA.
   Sesuaikan: name, year, seats, luggage, transmission, fuel,
   dailyRate, weeklyRate, monthlyRate, summary, dan features.

4. MENGGANTI FOTO ARMADA (MAKS. 8 FOTO, DISARANKAN WEBP)
   Folder: assets/images/
   Daftar file saat ini (6 file, total ~313 KB):
     - 01_hero_sedan.webp        (Hero, Detail, Galeri, OG Image)
     - 02_city_hatchback.webp    (Katalog City Car, Galeri)
     - 03_mpv_family.webp        (Katalog MPV, Galeri)
     - 04_suv_touring.webp       (Katalog SUV, Tentang overlap, Galeri)
     - 05_exec_interior.webp     (Hero overlap, Katalog Eksekutif, Galeri)
     - 06_airport_handover.webp  (Tentang, Antar-Jemput, Galeri)
   Tips hosting ringan:
   - Gunakan format WebP dengan lebar maks. 1280px untuk hero dan 840px
     untuk kartu/galeri.
   - Simpan ukuran tiap foto di bawah 80 KB (quality 72-76).

5. MENGGANTI TESTIMONI & FAQ
   Buka: assets/js/script.js -> array TESTIMONIALS dan FAQ_DATA.
   Hapus label "(Contoh)" setelah diganti dengan ulasan nyata pelanggan.

6. MENGGANTI LOKASI GOOGLE MAPS
   Buka: index.html -> cari <iframe ... maps?q=...>.
   Ganti parameter q= dengan koordinat atau alamat bisnis Anda, atau
   tempelkan URL embed resmi dari Google Maps -> Bagikan -> Sematkan Peta.
