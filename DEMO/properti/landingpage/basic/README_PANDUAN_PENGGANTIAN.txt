PANDUAN PENGGANTIAN KONTEN & IDENTITAS — RUANG ARUNIKA
======================================================

1. Mengganti nama brand & teks
   Buka index.html menggunakan editor teks (misalnya VS Code):
   - Ganti "Ruang Arunika" di <title>, meta description, og:title,
     header, footer, dan isi halaman dengan nama brand Anda.
   - Hapus atau perbarui keterangan "(contoh)" setelah mengganti data
     harga, luas, legalitas, testimoni, alamat, dan jam layanan.

2. Mengganti logo & favicon
   - Timpa assets/icons/monogram-ra.svg dengan ikon logo baru (rasio 1:1).
   - Timpa favicon.svg di folder utama dengan favicon merek Anda.

3. Mengganti foto (maksimal 6 foto unik)
   Gunakan file berformat .webp yang sudah dikompres (lebar 800-1200 px,
   target ukuran di bawah 120 KB per file) lalu timpa langsung nama file
   di folder assets/images/:
   - hero-residensi.webp       : Hero utama & Galeri #01
   - studio-arsitektur.webp    : Profil Developer & Galeri #02
   - klaster-rumah.webp        : Katalog Rumah & Galeri #03
   - apartemen-sky.webp        : Katalog Apartemen & Galeri #04
   - kawasan-hijau.webp        : Katalog Tanah, Kawasan & Galeri #05
   - komersial-atelier.webp    : Katalog Komersial & Galeri #06
   Jangan lupa memperbarui teks atribut alt pada setiap tag <img>.

4. Mengganti teks 2 bahasa (ID & EN), daftar unit & denah
   - Teks utama bahasa Indonesia berada langsung di index.html dan di dalam
     objek I18N.id pada assets/js/script.js.
   - Terjemahan bahasa Inggris berada di dalam objek I18N.en pada
     assets/js/script.js (termasuk judul halaman, menu, filter, formulir WA).
   - Edit array PROPERTIES untuk menyesuaikan judul unit, lokasi, harga,
     spesifikasi luas tanah/bangunan, listrik, air, dan ringkasan (ID & EN).
   - Edit objek FLOORPLANS untuk memperbarui keterangan dan label ukuran
     pada skema denah SVG (Tipe 68, Tipe 96, Tipe 124) untuk ID & EN.

5. Mengganti warna aksen (opsional)
   Buka assets/css/style.css pada blok :root:
   - --cobalt       : warna aksen utama (#1739b7)
   - --cobalt-dark  : warna hover tombol aksen (#0f2785)
   - --cloud        : warna latar utama (#f4f6fa)
   - --graphite     : warna gelap kontras (#141821)
