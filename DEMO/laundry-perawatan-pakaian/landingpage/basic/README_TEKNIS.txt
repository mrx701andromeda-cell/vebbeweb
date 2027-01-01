================================================================
DOKUMENTASI TEKNIS — BERSIHARA
================================================================

Arsitektur:
- Website statis murni: HTML5 semantik, CSS3, dan Vanilla JavaScript.
- Tidak memerlukan bundler, framework, Node.js, maupun database server.
- Tipografi Google Fonts: Fraunces (serif judul berkarakter) dan Manrope
  (sans-serif antarmuka & teks isi), lengkap dengan fallback lokal.

Sistem Desain:
- Token warna (:root pada assets/css/style.css):
  * Ink Black  : #141311 (teks utama, border tegas, seksi harga & kontak)
  * Warm Ivory : #f5f0e6 (kanvas utama dengan tekstur titik halus)
  * Parchment  : #eae1d0 (variasi pita seksi terang)
  * Aged Brass : #b08d57 (aksen bingkai, bayangan blok, & tombol utama)
- Tata letak:
  * Header atas 3 zona: wordmark Bersihara, 5 tautan anchor, 1 tombol CTA.
  * Hero split-screen asimetris + baris ringkasan 4 kolom di bawahnya.
  * Rel bab offset (sticky 156px pada desktop, otomatis merata di tablet/HP).
- Bingkai foto tunggal (.arch-frame):
  * Menggunakan 1 bentuk bingkai konsisten di seluruh 6 foto: lengkung
    arsitektural 3:4 (border-radius: 999px 999px 0 0) bertepi 2px tegas,
    garis dalam halus, dan bayangan offset solid berwarna Aged Brass.

Performa & Aksesibilitas:
- Total 6 foto WebP HD hanya ±276 KB dengan atribut width/height eksplisit
  (bebas layout shift / CLS) serta loading="lazy" untuk foto bawah fold.
- Skip link, aria-pressed pada switch ID | EN, aria-expanded pada drawer
  mobile, aria-live pada status salin alamat & notifikasi formulir.
- Preferensi bahasa disimpan di localStorage ('bersihara_lang').
- Mendukung prefers-reduced-motion.
