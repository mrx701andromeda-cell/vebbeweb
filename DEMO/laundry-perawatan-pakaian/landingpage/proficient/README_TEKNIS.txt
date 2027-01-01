CATATAN TEKNIS
Linenova (Demo) — Landing Page Proficient
=====================================================

TEKNOLOGI
- HTML5 statis, CSS3, JavaScript vanilla.
- Tanpa framework, build step, database, CMS, login, payment gateway.
- Dibuka langsung dari index.html di browser modern apa pun.

STRUKTUR
index.html
assets/css/style.css
assets/js/script.js
assets/images/ (disiapkan untuk foto lokal bila nanti diperlukan; saat ini foto dimuat via Pexels CDN agar ukuran hosting tetap ringan)
assets/icons/ (kosong; ikon memakai SVG inline)
favicon.svg, robots.txt, sitemap.xml

FITUR (script.js)
- i18n dua bahasa via objek I18N; bahasa disimpan di localStorage
  ("lineno-lang"). Elemen ditandai data-i18n (teks) atau
  data-i18n-html (teks dengan markup <em>).
- Sticky header berubah tampilan setelah scroll 30 px.
- Mobile menu: tombol hamburger; tertutup otomatis saat tautan diklik.
- Scroll reveal memakai IntersectionObserver; fallback: semua tampil.
- Active nav & side rail memakai IntersectionObserver rootMargin.
- FAQ accordion: satu terbuka pada satu waktu, tinggi panel dihitung
  dinamis (scrollHeight).
- Testimonial slider: autoplay 6 detik, tombol prev/next + dots,
  perulangan melingkar.
- Lightbox: 6 kartu galeri dengan caption Indonesia/Inggris, foto besar hingga 2100 px,
  navigasi panah keyboard, ESC, klik luar untuk menutup. Total foto unik website: 8
  (hero, tentang, dan galeri).
- Form WhatsApp: validasi native (required/pattern) + pesan error dua
  bahasa; sukses membuka wa.me dengan teks terformat.
- Back to top muncul setelah scroll 500 px.

RESPONSIVITAS (breakpoints style.css)
- <=1024 px: grid layanan/standar/alur jadi 2 kolom, galeri 2 kolom, side rail hilang.
- <=860 px: menu hamburger aktif dan layout utama beralih ke satu kolom sesuai kebutuhan.
- <=560 px: galeri & kartu 1 kolom, padding menyempit.

SEO
- Meta title/description, canonical, Open Graph, Twitter Card.
- Schema.org LocalBusiness (JSON-LD) dengan placeholder domain demo.
- Heading H1–H3 terstruktur; setiap img punya alt.
- robots.txt + sitemap.xml memakai domain placeholder.

PERFORMA
- Font Google dan Pexels CDN memakai preconnect.
- Gambar menggunakan URL CDN auto-compress dengan resolusi responsif;
  hero eager + fetchpriority=high, gambar lain lazy + decoding=async.
- Dimensi width/height eksplisit untuk menghindari layout shift.
- Foto thumbnail sekitar 720–1150 px; lightbox hingga 2100 px agar tajam
  saat diperbesar. Ukuran unduhan dikendalikan oleh CDN.
- CSS & JS saat deploy disarankan diminifikasi (mis. cssnano/terser)
  bila hosting mendukung proses build sederhana.

MENYALAKAN VIDEO EMBED (BILA DIBUTUHKAN)
Paket mengizinkan 1 video embed. Tambahkan blok berikut di section
galeri atau hero:
  <div class="video-embed" style="position:relative;padding-bottom:56.25%;height:0;border-radius:18px;overflow:hidden">
    <iframe src="https://www.youtube.com/embed/VIDEO_ID" title="Video Linenova"
      style="position:absolute;inset:0;width:100%;height:100%" loading="lazy"
      allowfullscreen></iframe>
  </div>
Ganti VIDEO_ID dengan ID video YouTube Anda.
