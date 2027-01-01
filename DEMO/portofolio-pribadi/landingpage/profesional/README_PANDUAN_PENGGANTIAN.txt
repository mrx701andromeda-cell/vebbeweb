PANDUAN PENGGANTIAN KONTEN — NARA WICAKSANA
===========================================

1. TEKS, PROYEK, PENGALAMAN & HARGA CONTOH
   - Teks utama Indonesia tertulis langsung di `index.html` dengan atribut
     `data-id` dan `data-en` untuk perpindahan bahasa instan.
   - Daftar studi kasus (Solis, Karsa, Vela), tab keahlian, artikel, ulasan,
     dan galeri dikelola dalam `assets/js/script.js`.
   - Seluruh angka pencapaian, nama klien, sertifikasi, tarif, dan alamat
     adalah data contoh demo yang wajib diganti sebelum tayang publik.

2. MENGGANTI FOTO (HEMAT KUOTA HOSTING)
   - Ganti 6 file di `assets/images/` dengan nama file yang sama:
       nw-01-portrait.webp      (3:4, ~660 px lebar, 18 KB)
       nw-02-workspace.webp     (4:3, ~780 px lebar, 17 KB)
       nw-03-project-app.webp   (4:3, ~780 px lebar, 17 KB)
       nw-04-project-web.webp   (4:3, ~780 px lebar, 17 KB)
       nw-05-project-brand.webp (4:3, ~780 px lebar, 9.4 KB)
       nw-06-workshop.webp      (4:3, ~780 px lebar, 30 KB)
   - Total saat ini hanya ~108 KB sehingga sangat ringan di hosting biasa.

3. TAUTAN CV PDF
   - Saat ini tombol CV memanggil `window.print()` untuk simpan PDF ringkas.
     Ganti dengan tautan `<a href="assets/docs/cv-anda.pdf" download>` bila
     berkas CV resmi sudah tersedia.
