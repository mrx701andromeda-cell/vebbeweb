README TEKNIS — NAWASENA REALTY
=================================

1. ARSITEKTUR
   Website menggunakan HTML5 semantik, CSS3 murni (Custom Properties, Grid,
   Flexbox), dan Vanilla JavaScript (ES5/ES6 kompatibel browser modern).
   Tidak memerlukan Node.js, bundler, database, CMS, maupun API eksternal
   untuk fitur utamanya.

2. OPTIMASI PERFORMA & HOSTING
   - Seluruh foto sudah dikompresi ke format WebP (~326 KB total untuk 6 foto,
     turun ~93% dari JPG mentah ~4,9 MB).
   - Gambar di bawah lipatan layar menggunakan loading="lazy".
   - Slot video (2 slot) memakai modal on-demand sehingga tidak memuat skrip
     YouTube/Vimeo pada pemuatan awal.
   - Peta lokasi memakai diagram SVG ringan + tautan eksternal Google Maps.

3. AKSESIBILITAS & RESPONSIVITAS
   - Persistent left rail pada desktop (>= 1024px) berubah menjadi top bar
     ringkas (56px) + menu drawer pada tablet/HP.
   - Modal Lightbox, Artikel, dan Video mendukung tombol Escape dan panah
     kiri/kanan untuk navigasi galeri.
   - Bebas scroll horizontal pada viewport 390px, 768px, hingga 1440px+.

4. CATATAN KEAMANAN
   - Formulir tidak menyimpan data di server; seluruh pesan disusun di sisi
     pengguna dan diarahkan ke WhatsApp melalui tautan resmi https://wa.me/.
