====================================================================
DOKUMENTASI TEKNIS — PAVILIUN PAGI
====================================================================

1. TEKNOLOGI
   - HTML5 semantik (header, nav, main, section, article, aside, footer)
   - CSS3 murni (Custom Properties, Grid, Flexbox, border-radius & clip-path)
   - Vanilla JavaScript ES5/ES6 dasar (tanpa bundler/library eksternal)
   - Font eksternal: Google Fonts (Barlow Condensed & DM Sans)

2. DAFTAR ALOKASI FOTO (6 FOTO UNIK — TOTAL ~404 KB)
   1) 01-fasad-paviliun.webp (86 KB)  -> Hero (#beranda-kos) & Galeri
      Deskripsi: Fasad rumah kos bernuansa pagi dengan kisi perak & pintu lengkung.
   2) 02-kamar-pagi.webp (43 KB)      -> Detail Kamar (#detail-kamar) & Galeri
      Deskripsi: Interior Studio Pagi bercahaya alami & meja kerja kayu.
   3) 03-kamar-tengah.webp (46 KB)    -> Detail Kamar (#detail-kamar) & Galeri
      Deskripsi: Interior Kamar Tengah ringkas dengan lemari tanam & seprai biru.
   4) 04-dapur-bersama.webp (51 KB)   -> Fasilitas (#fasilitas-bersama) & Galeri
      Deskripsi: Dapur bersama dengan kabinet biru pucat & meja teraso.
   5) 05-ruang-santai.webp (69 KB)    -> Tentang Hunian (#tentang-hunian) & Galeri
      Deskripsi: Ruang santai semi terbuka menghadap taman dalam.
   6) 06-koridor-taman.webp (110 KB)  -> Lokasi (#lokasi-lingkungan) & Galeri
      Deskripsi: Koridor kamar berlantai batu bersih dengan taman bambu samping.

   Catatan: Seluruh gambar menggunakan loading="lazy" kecuali foto hero
   (fetchpriority="high") dan sudah dikonversi ke WebP terkompresi.

3. NAVIGASI & BAGIAN HALAMAN (1 HALAMAN · 5 MENU)
   Menu header (maks. 5):
   - Hunian    -> #tentang-hunian
   - Kamar     -> #tipe-kamar (mencakup #detail-kamar)
   - Fasilitas -> #fasilitas-bersama (mencakup #harga-periode-sewa & #lokasi-lingkungan)
   - Galeri    -> #galeri (didahului #aturan-penghuni)
   - Kontak    -> #kontak

   Seluruh 10 bagian kategori Rumah Kos tersedia di dalam index.html.

4. INTERAKSI JAVASCRIPT (assets/js/script.js)
   - Pengalih bahasa dwibahasa (ID / EN) instan tanpa reload, tersimpan di localStorage.
   - Transisi latar header saat halaman digulir.
   - Menu navigasi mobile (buka/tutup, tombol Esc, tutup saat klik tautan).
   - Penanda aktif menu otomatis mengikuti posisi scroll (IntersectionObserver).
   - Pengisian awal pilihan tipe kamar saat tombol pada kartu kamar diklik.
   - Tombol salin alamat menggunakan Clipboard API dengan fallback teks.
   - Validasi formulir janji survei di browser -> merangkai tautan WhatsApp.

5. RESPONSIVITAS & AKSESIBILITAS
   - Breakpoint desktop (>1024px), tablet (641–1024px), mobile (<=640px).
   - Tanpa scroll horizontal (overflow-x: clip).
   - Skip link, atribut ARIA pada menu mobile & umpan balik form, focus-visible.
   - Menghormati preferensi prefers-reduced-motion.
