PANDUAN PENGGANTIAN KONTEN & IDENTITAS BISNIS
================================================================

File ini memandu cara mengganti konten demo "Teras Senja" dengan data usaha asli Anda.

1. GANTI NAMA BRAND & TEKS
   Buka "index.html" menggunakan editor teks (misal VS Code atau Notepad++).
   - Cari kata "Teras Senja" lalu ganti dengan nama villa Anda.
   - Perbarui <title>, <meta name="description">, dan tag <meta property="og:..."> di bagian <head>.
   - Ganti teks profil (#tentang-villa), deskripsi tipe unit (#tipe-villa-unit), detail kamar
     (#detail-unit-villa), fasilitas (#fasilitas-villa), pengalaman (#pengalaman-menginap),
     paket & tarif (#paket-penawaran), dan layanan tambahan (#layanan-tambahan).
   - Pastikan label "(contoh)" dihapus setelah Anda mengganti dengan informasi asli.

2. GANTI 6 FOTO UTAMA (MAKSIMAL 6 FILE UNIK)
   Siapkan foto berformat WebP agar ringan di hosting (disarankan <= 150 KB per foto),
   lalu timpa file berikut di dalam folder "assets/images/" dengan nama yang persis sama:
   - 01-teras-senja-eksterior.webp  (Hero & Galeri 01, rasio ~4:3)
   - 02-ruang-tamu-terbuka.webp     (Tentang Villa & Galeri 02, rasio ~4:3)
   - 03-unit-kamar-utama.webp       (Tipe Unit & Galeri 06, rasio ~4:3)
   - 04-kamar-mandi-taman.webp      (Detail Unit & Galeri 03, rasio ~3:4 vertikal)
   - 05-kolam-taman-tropis.webp     (Fasilitas Villa & Galeri 05, rasio ~4:3)
   - 06-momen-teh-senja.webp        (Pengalaman Menginap & Galeri 04, rasio ~3:4 vertikal)
   Jangan lupa memperbarui teks atribut alt="..." di index.html agar sesuai foto baru.

3. GANTI TEKS DWI-BAHASA (ID / EN) & DATA TIPE UNIT DI JAVASCRIPT
   Buka "assets/js/script.js":
   - Ubah objek `i18n.id` (Bahasa Indonesia) dan `i18n.en` (English) agar seluruh teks,
     placeholder formulir, label denah SVG, serta pesan WhatsApp sesuai usaha Anda.
   - Ubah objek `unitData.id` dan `unitData.en` (senja, keluarga, paviliun):
     nama unit, jumlah kamar, kapasitas, luas, tarif, deskripsi, dan path foto.

4. GANTI NOMOR WHATSAPP, EMAIL, INSTAGRAM & ALAMAT
   - Di "assets/js/script.js": ubah baris `var WHATSAPP_NUMBER = "6281234567890";`
     menggunakan kode negara tanpa tanda + atau spasi.
   - Di "index.html": cari "6281234567890" dan ganti semuanya dengan nomor asli.
   - Ganti alamat email "halo@contoh-terassenja.com", akun Instagram, dan alamat jalan.

5. SESUAIKAN WARNA AKSEN (OPSIONAL)
   Buka "assets/css/style.css" di bagian paling atas (:root).
   Anda dapat menyesuaikan nilai --ink, --ivory, --brass, dan --brass-light
   dalam batas identitas visual template.

6. GANTI LOGO WEBSITE & STEMPEL SEGEL SVG
   - Logo header (latar terang): timpa "assets/icons/logo-teras-senja.svg" (rasio 1:1).
   - Logo footer (latar gelap) : timpa "assets/icons/logo-teras-senja-light.svg" (rasio 1:1).
   - Ikon tab browser          : timpa "favicon.svg".
   - Edit "assets/icons/stamp-seal.svg" untuk mengganti tulisan melingkar
     "TERAS SENJA • VILA PRIVAT • BALI •" dan "EST. CONTOH" menjadi nama usaha & tahun berdiri Anda.
