README TEKNIS — Atma Wellness
============================================================

Teknologi: HTML5, CSS3, dan vanilla JavaScript. Tanpa framework, tanpa build step,
tanpa database, tanpa CMS, tanpa login, tanpa payment gateway.
index.html bisa dibuka langsung dari penyimpanan lokal.

Struktur berkas:
  index.html                 struktur halaman dan seluruh teks
  assets/css/style.css       reset, variabel warna, komponen, media query
  assets/js/script.js        semua interaksi
  assets/images/*.webp       8 foto, total di bawah 0,7 MB
  assets/icons/*.svg         ikon tambahan

Kelas CSS utama:
  Tata letak: .aw-wrap / .rr-wrap (lebar maksimum), .aw-block / .rr-sec (jarak bagian)
  Judul bagian: .aw-head + .aw-head__n (nomor indeks) + .aw-h2
  Tombol: .aw-btn dengan varian --rose, --plum, --char, --ghost
  Kartu: .aw-card, .aw-treat, .aw-pack, .aw-promo
  Galeri: .aw-gal dan .aw-gal__i; lightbox: .aw-lb
  Slider: .aw-slider, .aw-slide, .aw-dots; FAQ: .aw-faq__item
  Animasi gulir: kelas .aw-reveal (ditambah .is-in oleh JavaScript)

Fitur JavaScript (assets/js/script.js):
  - initSite() dipanggil sekali saat halaman siap
  - Penukar bahasa: membaca data-en, menyimpan pilihan di localStorage
  - Menu mobile: aria-expanded, kunci gulir, tutup dengan Esc atau klik tautan
  - Sorotan menu aktif memakai IntersectionObserver
  - Galeri lightbox: klik, tombol sebelumnya/berikutnya, panah kunci, Esc
  - Slider testimoni: tombol, titik, dan geser jari
  - FAQ accordion dengan max-height
  - Validasi formulir: nama minimal 2 karakter, email atau telepon valid,
    pesan minimal 10 karakter, lalu membuka wa.me dengan pesan terisi
  - Penghemat gerak: prefers-reduced-motion dihormati

Performa:
  - Semua foto WebP, lebar maksimal 1200 px, kualitas 70-75
  - Foto di bawah lipatan memakai loading="lazy"; foto hero memakai fetchpriority="high"
  - Lebar dan tinggi gambar ditulis agar tata letak tidak bergeser
  - Font dimuat dengan preconnect dan display=swap

Slot video (opsional, maksimal 1 sesuai paket):
  Paket ini mengizinkan satu video embed. Untuk menambahkannya, letakkan di
  dalam bagian #galeri (atau bagian lain) dan muat hanya saat diklik:

  <div class="aw-video">
    <button type="button" data-video="ID_VIDEO_YOUTUBE">Putar video</button>
  </div>

  Lalu ganti tombol itu dengan iframe saat diklik:
  <iframe src="https://www.youtube-nocookie.com/embed/ID_VIDEO_YOUTUBE?autoplay=1"
          title="Video" allow="autoplay; encrypted-media" allowfullscreen
          style="width:100%;aspect-ratio:16/9;border:0"></iframe>

Kompatibilitas: Chrome, Edge, Firefox, dan Safari versi terbaru (desktop dan mobile).
Tidak memakai API peramban yang belum stabil.
