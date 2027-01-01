DOKUMENTASI TEKNIS — RUANG ARUNIKA
==================================

Teknologi
---------
- HTML5 semantik (header, nav, main, section, article, figure, footer)
- CSS3 murni (Custom Properties, Grid, Flexbox, clip-path & mask-image)
- Vanilla JavaScript ES6+ (tanpa dependensi eksternal / npm)

Struktur navigasi & batas paket
-------------------------------
- Jumlah halaman : 1 (index.html)
- Menu navigasi  : 5 tautan anchor (Beranda, Profil, Katalog, Kawasan, Galeri)
                   + 1 tombol CTA (Hubungi Kami -> #kontak)
- Jumlah foto    : 6 file .webp unik di assets/images/
- Ukuran foto    : ~449 KB total (rata-rata ~75 KB per gambar)
- Galeri         : Tampilan dasar kolase organik (tanpa lightbox)
- Video embed    : Tidak digunakan
- Bahasa         : 2 Bahasa — Indonesia (ID) & Inggris (EN), tersimpan di localStorage

Daftar fitur JavaScript (assets/js/script.js)
---------------------------------------------
1. Pengalih bahasa ID | EN (termasuk teks halaman, katalog, denah SVG, validasi
   formulir, serta tautan WhatsApp) dengan penyimpanan pilihan di localStorage.
2. Menu navigasi mobile (buka/tutup + dukungan tombol Escape).
3. Filter katalog berdasarkan tipe properti & lokasi.
4. Tombol pintas kategori di bawah hero (langsung memfilter & menggulir).
5. Pemilih "Lihat Spesifikasi" yang memperbarui panel Detail Properti
   serta tautan WhatsApp otomatis sesuai unit terpilih.
6. Tab pergantian Tipe Unit & Denah SVG (Tipe 68, Tipe 96, Tipe 124)
   yang sekaligus menyorot baris tabel perbandingan.
7. Validasi formulir konsultasi di sisi browser (nama, nomor Indonesia,
   dan isi pesan) lalu merakit tautan WhatsApp (wa.me).

Kompatibilitas & performa
-------------------------
- Responsif di layar HP (390 px), tablet (768 px), dan desktop (1280-1440 px+).
- Tidak ada scroll horizontal berkat overflow-x: clip dan grid fleksibel.
- Mendukung prefers-reduced-motion untuk mengurangi animasi bagi pengguna
  yang memintanya di pengaturan sistem.
- Gambar di bawah lipatan layar menggunakan loading="lazy".
