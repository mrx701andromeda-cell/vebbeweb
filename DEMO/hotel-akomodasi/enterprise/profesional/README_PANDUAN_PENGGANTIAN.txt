PANDUAN PENGGANTIAN IDENTITAS, FOTO & KONTEN — KALUNA HIDEAWAY
==============================================================
1. GANTI NAMA BRAND, WHATSAPP, ALAMAT, & DOMAIN
   - Buka assets/js/data.js pada bagian "settings".
   - Ubah brandName, whatsappReservation, whatsappConcierge, email, phone, dan domain.
   - Perbarui domain placeholder "https://contoh-domain-kalunahideaway.com" di:
     * sitemap.xml
     * robots.txt
     * tag <link rel="canonical"> dan <script type="application/ld+json"> di tiap file HTML.

2. GANTI FOTO (MAKSIMAL 30 FOTO UNIK)
   - Saat ini tersedia 6 file foto WebP asli unik (KH-01 s/d KH-06) di folder assets/images/ yang digunakan ulang sesuai kategori (24 slot tersisa dari batas <= 30 foto unik).
   - Untuk mengganti dengan foto asli klien, kompres ke WebP lalu timpa/perbarui nama file
     di assets/js/data.js serta atribut alt text sesuai isi foto asli.
   - Foto yang dipakai ulang di beberapa halaman tidak dihitung sebagai foto baru.

3. GANTI VIDEO YOUTUBE / VIMEO (MAKS. 3 VIDEO)
   - Ubah bagian "videos" di assets/js/data.js dengan tautan embed resmi properti Anda.

4. GANTI HARGA, PROMO, & ULASAN
   - Masuk ke admin/dashboard.html untuk mengubah Tarif Normal, Akhir Pekan, dan Musim Ramai,
     atau edit langsung bagian rooms, promos, dan reviews di assets/js/data.js.
