================================================================
DOKUMENTASI TEKNIS — JELAJAH KALA
================================================================

Arsitektur:
- Pure static site: HTML5 semantik, CSS3 modern, Vanilla JavaScript (ES5+).
- Tidak ada bundler, Node.js, framework CSS eksternal, maupun backend.
- Tipografi Google Fonts: Outfit (display/judul) dan Manrope (teks tubuh),
  dengan fallback sistem sans-serif apabila offline.

Sistem Desain:
- Palet warna CSS Custom Properties di :root pada assets/css/style.css:
  * Slate gelap     : #151e26 (rail kiri, seksi paket & kontak)
  * Glacier White   : #f4f7f9 (latar utama konten terang)
  * Electric Lime   : #c6f135 (aksen tombol utama & penanda aktif)
- Tata letak:
  * Desktop (>1080px): rel navigasi kiri permanen 256px + kanvas konten.
  * Tablet/HP (<=1080px): bilah atas 64px + drawer menu lipat.
  * Katalog 2 kolom seimbang, panel kaca tipis (backdrop-filter: blur).
- Bingkai foto tunggal (.ticket-frame):
  * Empat lekukan sudut cekung (concave notch) dibuat menggunakan
    4-quadrant radial-gradient mask-image (--notch: 14px desktop,
    11px mobile) dan dibungkus .ticket-wrap untuk drop-shadow halus.

Optimasi Performa & Aksesibilitas:
- 6 file foto WebP HD unik (±620 KB total), atribut width/height eksplisit
  untuk mencegah layout shift (CLS).
- Hero image memakai fetchpriority="high"; foto di bawah fold lazy-loaded.
- Skip link, aria-pressed pada tombol bahasa, aria-expanded pada menu
  mobile, aria-live pada status salin alamat & umpan balik formulir.
- Preferensi bahasa disimpan di localStorage ('jelajah_kala_lang').

Kompatibilitas Browser:
- Mendukung Chrome, Edge, Safari, dan Firefox versi modern (mask-image &
  backdrop-filter). Apabila browser lawas tidak mendukung mask, foto
  tetap tampil utuh berbentuk bersih tanpa merusak tata letak.
