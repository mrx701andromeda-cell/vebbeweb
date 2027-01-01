=====================================================================
DOKUMENTASI TEKNIS — VELORA DRIVE
=====================================================================

1. ARSITEKTUR & TEKNOLOGI
   - HTML5 semantik (header, nav, main, section, article, footer)
   - CSS3 murni (Custom Properties, Grid, Flexbox, clip-path, prefers-reduced-motion)
   - Vanilla JavaScript ES6+ (tanpa jQuery, tanpa React, tanpa build step)
   - Bisa dijalankan langsung dari file index.html maupun diunggah ke
     shared hosting cPanel / Netlify / Cloudflare Pages / GitHub Pages.

2. PERFORMA & UKURAN ASET
   - Total foto unik: 6 file WebP terkompresi (~313 KB total).
   - Penghematan ukuran ~93% dibandingkan JPG asli resolusi penuh.
   - Seluruh gambar di bawah fold memakai atribut loading="lazy".
   - Video YouTube memakai lazy click-to-play facade sehingga 0 byte
     iframe YouTube dimuat saat kunjungan pertama.
   - Pola tekstur kertas dibuat dengan inline SVG data-URI di CSS
     (tanpa request HTTP tambahan).

3. FITUR INTERAKTIF
   - Pengalih bahasa lengkap ID / EN dengan penyimpanan localStorage.
   - Sticky header + mobile drawer menu responsif dengan Escape key.
   - Filter kategori mobil (Semua, City Car, MPV, SUV, Eksekutif).
   - Panel Detail Kendaraan dinamis yang terhubung ke tombol pilih unit.
   - Galeri Interaktif dengan Lightbox (klik, tombol Prev/Next,
     tombol panah keyboard, dan Escape).
   - Slider Testimoni dengan dot indikator & tombol Prev/Next.
   - FAQ Accordion dengan atribut aria-expanded aksesibel.
   - Formulir pertanyaan dengan validasi sisi klien -> WhatsApp link.
   - Tombol WhatsApp melayang kompak & tombol Back to Top.

4. SEO & AKSESIBILITAS
   - Hierarki heading H1 -> H2 -> H3 terstruktur.
   - Meta Title, Description, Canonical, Open Graph & Twitter Card.
   - Schema.org JSON-LD tipe AutoRental di dalam <head>.
   - Kontras warna memenuhi WCAG AA & fokus keyboard terlihat jelas.
   - Responsif tanpa scroll horizontal dari 390px hingga layar desktop.

5. BATAS PAKET YANG DIPATUHI
   Tidak menggunakan multipage, CMS, admin dashboard, login, database,
   booking real-time, maupun payment gateway.
