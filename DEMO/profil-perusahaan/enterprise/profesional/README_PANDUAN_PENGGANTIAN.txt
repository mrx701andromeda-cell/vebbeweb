===========================================================================
PANDUAN PENGGANTIAN IDENTITAS, TEKS, DAN FOTO — ASTRA NUSA
===========================================================================

1. MENGGANTI IDENTITAS PERUSAHAAN & KONTAK
   Cara termudah (Mode Demo):
   - Masuk ke admin/dashboard.html -> menu "Pengaturan, SEO & Backup".
   - Ubah Nama Brand, Nama Hukum, WhatsApp (awalan 62), Telepon, Email,
     Pengumuman Terjadwal, dan Meta Description.
   Cara permanen (Kode Sumber):
   - Edit assets/js/data.js pada bagian `company`, `branches`, dan `announcement`.
   - Edit assets/js/config.example.js dan salin menjadi config.js.

2. MENGGANTI LOGO & FAVICON
   - Ganti file favicon.svg dan assets/icons/astra-nusa-mark.svg dengan
     logo vektor resmi perusahaan Anda.
   - Pastikan rasio persegi (viewBox 48x48 atau 64x64) agar proporsional.

3. MENGGANTI FOTO (BATAS MAKSIMAL 30 FOTO UNIK)
   - Seluruh file foto berada di folder assets/images/ berformat .webp.
   - Anda dapat menimpa 6 file bawaan atau menambahkan hingga total 30 file.
   - Gunakan menu "Media & Kompres WebP" di Panel Admin untuk menguji
     kompresi otomatis gambar JPG/PNG ke WebP ringan.
   - Selalu isi atribut `alt` pada setiap foto untuk SEO dan aksesibilitas.

4. MENGGANTI TEKS DWIBAHASA (ID / EN)
   - Semua data dinamis berada di assets/js/data.js dalam format:
     { id: 'Teks Indonesia', en: 'English Text' }
   - Teks statis di file HTML menggunakan atribut:
     data-i18n-id="..." dan data-i18n-en="..."

5. MENGGANTI VIDEO PROFIL (MAKSIMAL 3)
   - Edit bagian `videos` di assets/js/data.js.
   - Ganti `embedUrl` dengan link embed resmi YouTube/Vimeo perusahaan Anda.

6. MENGGANTI DOMAIN CANONICAL & SITEMAP
   - Cari teks `https://www.contoh-astranusa.co.id` di seluruh file HTML,
     robots.txt, dan sitemap.xml lalu ganti dengan domain resmi Anda.
