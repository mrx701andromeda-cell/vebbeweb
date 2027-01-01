================================================================
DOKUMENTASI TEKNIS — DAPUR KALANDRA
================================================================

1. TEKNOLOGI
   - HTML5 semantik (index.html)
   - CSS3 murni dengan CSS Custom Properties, Grid, dan Flexbox
     (assets/css/style.css)
   - Vanilla JavaScript ES5/ES6 kompatibel tanpa bundler atau library
     eksternal (assets/js/script.js)

2. PERFORMA & OPTIMASI
   - Gambar memakai format WebP terkompresi (6 file, total ±382 KB,
     hemat >90% dibanding JPG asli).
   - Atribut loading="lazy" dipasang pada seluruh gambar di bawah
     lipatan layar; gambar hero menggunakan fetchpriority="high".
   - Video YouTube memakai pola click-to-load facade sehingga tidak
     memuat skrip pihak ketiga sebelum pengunjung menekan tombol putar.
   - Google Maps iframe menggunakan loading="lazy".
   - Animasi scroll memakai IntersectionObserver dan menghormati
     preferensi sistem prefers-reduced-motion.

3. RESPONSIVITAS
   - Diuji untuk mobile (390px), tablet (768px), dan desktop (1440px).
   - Menggunakan overflow-x: clip dan tata letak fleksibel agar tidak
     terjadi scroll horizontal di layar kecil.
   - Menu desktop beralih otomatis ke drawer mobile pada lebar <1024px.

4. AKSESIBILITAS
   - Tautan skip-to-content, label ARIA pada tombol ikon, indikator
     aria-expanded pada FAQ accordion dan menu mobile, serta dukungan
     keyboard (Escape, Panah Kiri/Kanan) pada galeri Lightbox.
   - Kontras teks utama terhadap latar memenuhi standar keterbacaan.

5. CARA DEPLOY KE HOSTING
   - Unggah seluruh isi folder landing-page-proficient-restoran-kafe/
     ke direktori public_html (cPanel) atau root repositori hosting
     statis Anda. Tidak perlu menjalankan npm install atau build.
