PANDUAN PENGGANTIAN KONTEN & IDENTITAS KLIEN — TEMU RASA
=========================================================

1. Melalui Panel Admin CMS (Paling Mudah - Mode Demo):
   - Buka admin/login.html (admin@temurasa.id / temurasa2026).
   - Masuk ke menu "Pengaturan & Cadangan" untuk mengganti nama brand, WhatsApp,
     alamat, domain canonical, dan pengumuman atas.
   - Masuk ke menu "Menu & Stok" untuk menambah/mengedit hidangan atau menandai Habis.
   - Masuk ke menu "Promo, Galeri & Video" untuk unggah foto WebP (maks. 30 unik).
   - Masuk ke menu "Manajemen SEO" untuk mengatur judul/deskripsi tiap halaman.

2. Mengganti Data Bawaan secara Permanen (untuk Hosting Statis):
   - Buka assets/js/data.js dan sesuaikan objek window.TEMU_INITIAL_DB.
   - Ganti domain placeholder "https://temurasa-demo.example" di:
     index.html, pages/*.html, sitemap.xml, robots.txt, dan assets/js/data.js.
   - Ganti file foto di folder assets/images/ (tetap jaga rasio 16:10 / 4:3 / 4:5).
