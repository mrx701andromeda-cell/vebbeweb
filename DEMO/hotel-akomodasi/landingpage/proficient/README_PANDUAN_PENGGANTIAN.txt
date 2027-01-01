PANDUAN PENGGANTIAN KONTEN & ASET — AURELIA STAY
========================================================================

1. MENGGANTI IDENTITAS & TEKS (DUA BAHASA ID & EN)
   - Teks Bahasa Indonesia (default) tampil di dalam index.html.
   - Teks Bahasa Indonesia dan Inggris untuk pergantian bahasa dikelola di objek `I18N`
     di dalam file `assets/js/script.js`.
   - Agar kedua bahasa tetap sinkron, setiap kali mengubah teks di `index.html`,
     perbarui juga nilai kunci `data-i18n` yang sama di objek `I18N.id` dan `I18N.en`
     di `assets/js/script.js`.

2. MENGGANTI FOTO (BATAS MAKS. 8 FOTO UNIK)
   - Simpan foto pengganti di folder `assets/images/` dalam format `.webp`.
   - Disarankan resolusi maksimal lebar 1200px (untuk hero/kolam) dan 900px (untuk kamar/galeri)
     dengan kualitas WebP 60–75 agar ukuran halaman tetap ringan di hosting.
   - Jika menggunakan nama file yang sama persis (`01-hero-sanctuary.webp` s/d
     `06-pool-spa-facilities.webp`), Anda tidak perlu mengubah kode HTML/JS sama sekali.
   - Jika mengganti nama file, perbarui atribut `src` di `index.html` serta objek
     `ROOMS_DATA` dan `GALLERY_ITEMS` di `assets/js/script.js`.
   - Jangan lupa sesuaikan teks `alt` pada setiap tag `<img>` agar SEO tetap akurat.

3. MENGGANTI DETAIL KAMAR, TARIF & KEBIJAKAN
   - Di `index.html`, perbarui harga contoh pada kartu kamar (`#tipe-kamar`), sorotan
     `#detail-kamar`, dan paket (`#paket-menginap`).
   - Di `assets/js/script.js`, perbarui objek `ROOMS_DATA` (untuk isi modal Detail Kamar).

4. MENGGANTI ULASAN TAMU & FAQ
   - Ubah kutipan contoh di bagian `#ulasan-tamu` di `index.html` serta kunci `t1_quote`–`t4_meta`
     di `assets/js/script.js`.
   - Pastikan hanya menayangkan ulasan resmi yang telah mendapat izin tamu.

5. MENGGANTI LOGO & WARNA AKSEN
   - Logo monogram berada pada inline `<svg>` di `<header>`, `<footer>`, serta file `favicon.svg`
     dan `assets/icons/aurelia-mark.svg`.
   - Warna utama diatur melalui CSS Variables pada blok `:root` di baris atas `assets/css/style.css`:
     --parchment : #f6f0e4 (latar terang)
     --oxblood   : #3b1217 (aksen gelap utama)
     --gold      : #a9864d (aksen emas lembut)
