PANDUAN PENGGANTIAN KONTEN — KOSTARA LIVING
========================================================================

1. TEKS DUA BAHASA (ID & EN)
   - Ubah teks default di `index.html`, lalu sinkronkan kunci `data-i18n` yang sama
     di objek `I18N.id` dan `I18N.en` dalam `assets/js/script.js`.

2. FOTO (MAKS. 8 FOTO UNIK)
   - Simpan foto baru format `.webp` (disarankan lebar 880px–1200px, kualitas 60–75).
   - Timpa file dengan nama yang sama (`01-fasad-kos.webp` s/d `06-ruang-kerja-lounge.webp`)
     agar tidak perlu mengubah HTML/JS. Perbarui teks `alt` bila isi foto berubah.

3. TARIF, DEPOSIT & TABEL KETERSEDIAAN
   - Edit angka tarif contoh pada kartu kamar (`#tipe-kamar`), lembar detail (`#detail-kamar`),
     bagian `#harga-periode-sewa`, dan tabel `#ketersediaan-kamar` di `index.html`.
   - Edit juga detail modal pada objek `ROOMS_DATA` di `assets/js/script.js`.

4. ATURAN PENGHUNI & JARAK LOKASI
   - Sesuaikan daftar `#aturan-penghuni` dan estimasi jarak `#lokasi-lingkungan` dengan kondisi aktual.
