====================================================================
PANDUAN PENGGANTIAN KONTEN — PAVILIUN PAGI
====================================================================

Gunakan editor teks seperti VS Code atau Notepad++ untuk membuka file.

1. MENGGANTI NAMA BRAND & IDENTITAS
   - Buka index.html.
   - Cari dan ganti "Paviliun Pagi" pada:
     * <title> dan meta description / Open Graph
     * Teks logo di <header> dan <footer>
     * Isi paragraf, teks alt foto, pesan WhatsApp, dan hak cipta footer
   - Jika logo berubah bentuk, ganti SVG di assets/icons/monogram-paviliun.svg
     dan favicon.svg (serta inline <svg> kecil di header & footer index.html).

2. MENGGANTI NOMOR WHATSAPP
   - Buka assets/js/script.js:
     Ubah nilai WHATSAPP_NUMBER (format internasional tanpa + atau spasi,
     contoh: '6281234567890').
   - Buka index.html:
     Cari "6281234567890" dan ganti semua kemunculan pada tombol WhatsApp
     di bagian #kontak dan tombol mengambang (.wa-float).
     Ganti juga teks tampil "+62 812-3456-7890".

3. MENGGANTI ALAMAT, JAM SURVEI & MEDIA SOSIAL
   - Buka assets/js/script.js:
     Ubah nilai ADDRESS_TEXT untuk fitur tombol "Salin Alamat".
   - Buka index.html bagian #kontak dan <footer>:
     Ganti teks alamat, jam layanan, tautan Instagram, TikTok, dan email.

4. MENGGANTI HARGA, TIPE KAMAR & ATURAN
   - Buka index.html:
     * Bagian #beranda-kos: ubah harga mulai di ringkasan hero.
     * Bagian #tipe-kamar: ubah nama, ukuran, harga, dan fasilitas 3 kartu.
     * Bagian #detail-kamar: ubah rincian Studio Pagi dan Kamar Tengah.
     * Bagian #harga-periode-sewa: ubah angka pada tabel bulanan/6 bln/tahunan.
     * Bagian #aturan-penghuni: sesuaikan tata tertib dan ganti/hapus contoh
       testimoni penghuni.
   - Hapus label "(contoh)" setelah semua data diganti dengan data resmi.

5. MENGGANTI FOTO (MAKSIMAL 6 FOTO UNIK)
   Folder: assets/images/
   Daftar file saat ini:
   - 01-fasad-paviliun.webp  (Rasio vertikal ~3:4, Hero & Galeri)
   - 02-kamar-pagi.webp      (Rasio lanskap ~4:3, Detail Studio & Galeri)
   - 03-kamar-tengah.webp    (Rasio lanskap ~4:3, Detail Kamar Tengah & Galeri)
   - 04-dapur-bersama.webp   (Rasio lebar ~16:9, Fasilitas & Galeri)
   - 05-ruang-santai.webp    (Rasio lanskap ~4:3, Tentang Hunian & Galeri)
   - 06-koridor-taman.webp   (Rasio vertikal ~3:4, Lokasi & Galeri)

   Tips:
   - Pertahankan nama file dan format WebP agar tidak perlu mengubah kode.
   - Jaga ukuran file tiap foto di bawah 150 KB agar situs ringan di hosting.
   - Perbarui atribut alt="..." pada tag <img> di index.html agar sesuai
     dengan foto pengganti.

6. MENGGANTI WARNA AKSEN (OPSIONAL MINOR)
   - Buka assets/css/style.css, bagian :root di paling atas.
   - Ubah variabel --navy-deep, --navy, --sky-mist, --sky-pale, dan
     --navy-accent dengan tetap menjaga kontras teks yang mudah dibaca.

7. MENGGANTI TEKS 2 BAHASA (INDONESIA & INGGRIS)
   - Buka assets/js/script.js, bagian objek `TRANSLATIONS`.
   - Ubah teks di blok `id: { ... }` untuk Bahasa Indonesia dan blok
     `en: { ... }` untuk Bahasa Inggris.
   - Setiap elemen di index.html memakai atribut `data-i18n` yang otomatis
     berganti saat pengunjung menekan tombol ID / EN di header.
   - Perbarui juga teks bawaan di index.html agar tampilan awal sebelum
     JavaScript selesai berjalan tetap sinkron.
