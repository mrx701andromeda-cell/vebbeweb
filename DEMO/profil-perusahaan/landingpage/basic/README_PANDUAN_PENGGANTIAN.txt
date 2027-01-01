PANDUAN PENGGANTIAN KONTEN & IDENTITAS PERUSAHAAN
================================================================

1. GANTI NAMA PERUSAHAAN & IDENTITAS UTAMA
   - Buka "index.html" lalu ganti "Aksara Nusa" dan "PT Aksara Nusa Karya" dengan nama resmi perusahaan.
   - Perbarui <title>, <meta name="description">, dan Open Graph tags pada bagian <head>.
   - Hapus label "(contoh)" atau "(placeholder)" setelah data asli dimasukkan.

2. GANTI TEKS DWI-BAHASA (ID / EN) & TAB LAYANAN
   - Buka "assets/js/script.js":
     a. Ubah isi objek `i18n.id` (Bahasa Indonesia) dan `i18n.en` (English) sesuai profil perusahaan.
     b. Ubah isi objek `serviceData.id` dan `serviceData.en` (arsitektur, konstruksi, infrastruktur).
   - Pastikan label di "index.html" juga selaras agar pengguna tanpa JavaScript tetap melihat konten terbaru.

3. GANTI 6 FOTO FOTOGRAFI NYATA (MAKSIMAL 6 FILE UNIK)
   Gunakan foto asli HD berformat WebP agar ringan di hosting (disarankan <= 150 KB/foto),
   lalu timpa file berikut di folder "assets/images/" dengan rasio mendekati 4:3:
   - 01-gedung-arsitektur-utama.webp   (Hero & Galeri Fig. 01)
   - 02-studio-arsitek-diskusi.webp    (Profil & Sejarah, Galeri Fig. 02)
   - 03-konstruksi-struktur-baja.webp  (Layanan Konstruksi, Keunggulan & Standar, Galeri Fig. 03)
   - 04-infrastruktur-jembatan-kota.webp (Solusi Industri, Layanan Infrastruktur, Galeri Fig. 04)
   - 05-interior-atrium-korporat.webp  (Layanan Arsitektur, Galeri Fig. 05)
   - 06-inspeksi-lapangan-proyek.webp  (Tim & Manajemen, Galeri Fig. 06)

4. GANTI LOGO MONOGRAM & FAVICON
   - Logo header (latar terang): timpa "assets/icons/logo-aksara-nusa.svg" (rasio 1:1).
   - Logo footer (latar gelap) : timpa "assets/icons/logo-aksara-nusa-light.svg" (rasio 1:1).
   - Emblem dekoratif hero     : timpa "assets/icons/emblem-line-art.svg".
   - Ikon tab browser          : timpa "favicon.svg".

5. GANTI NOMOR WHATSAPP, KONTAK, ALAMAT & GOOGLE MAPS
   - Di "assets/js/script.js": ubah `var WHATSAPP_NUMBER = "6281234567890";` (tanpa tanda + atau spasi).
   - Di "index.html": ganti seluruh tautan `6281234567890`, email `halo@contoh-aksaranusa.co.id`,
     alamat kantor, akun LinkedIn/Instagram, dan URL embed iframe Google Maps.
