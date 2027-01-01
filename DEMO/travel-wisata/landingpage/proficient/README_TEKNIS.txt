================================================================
CATATAN TEKNIS
Rantau Raya — Travel & Wisata · Landing Page Proficient
================================================================

TUMPUAN TEKNOLOGI
-----------------
- HTML5 semantik (satu file: index.html)
- CSS3 murni, custom properties, tanpa framework, tanpa build step
- JavaScript vanilla (satu file: assets/js/script.js), tanpa library
- Font: DM Sans (body) + Oswald (judul) via Google Fonts
- Tanpa database, CMS, login, booking engine, payment gateway

STRUKTUR CSS
------------
assets/css/style.css disusun berurutan:
variables -> reset -> layout -> komponen -> section spesifik ->
footer -> floating button -> lightbox -> animasi reveal ->
responsif (breakpoint 1080px, 900px, 620px).
Warna & radius terpusat di :root, sehingga rebranding warna
cukup mengubah variabel --forest-*, --copper-*, --limestone-*.

FITUR JAVASCRIPT
----------------
- i18n dua bahasa: elemen beratribut data-i18n / data-i18n-ph /
  data-i18n-alt disimpan teks aslinya ke data-orig saat load;
  mode EN menimpa dari kamus I18N.en, mode ID memulihkan aslinya.
  Preferensi disimpan di localStorage ("rr-lang").
- Navigasi sticky (kelas .scrolled setelah scroll > 40px),
  menu mobile (.open pada #mainNav), penanda menu aktif berdasar
  posisi scroll, smooth scroll dengan offset header.
- Scroll reveal via IntersectionObserver (kelas .reveal -> .visible).
- Counter angka animasi (data-target) dengan easing cubic.
- FAQ accordion: satu item terbuka, max-height dinamis.
- Testimonial slider: transform translateX, auto-play 6 detik,
  dots + panah, sinkron saat resize/ubah bahasa.
- Lightbox: klik/Enter pada .gal-item, navigasi panah & keyboard
  (Esc, Left, Right), klik area gelap untuk menutup.
- Formulir: validasi nama/destinasi/jumlah(1-12)/pesan di browser,
  lalu membuka wa.me dengan pesan terformat. Tidak mengirim data
  ke server mana pun.
- prefers-reduced-motion dihormati (animasi dimatikan).

SEO
---
- Meta title, description, canonical, robots
- Open Graph + twitter:card, og:image memakai hero WebP
- Schema.org JSON-LD tipe TravelAgency (nama, telepon, alamat,
  jam buka, gambar)
- Heading H1 (hero) -> H2 (tiap section) -> H3/H4 (sub-blok)
- Image alt dua bahasa, lazy loading pada semua gambar di bawah
  lipatan; hero memakai fetchpriority="high"
- sitemap.xml & robots.txt dengan domain placeholder
  www.rantauraya.example.com — WAJIB diganti sebelum publikasi.

PERFORMA
--------
- 8 foto WebP, total ±1 MB (hero 271 KB, lainnya 60–190 KB)
- Lazy loading gambar & iframe video/maps
- CSS & JS belum diminifikasi penuh; jika ingin, jalankan
  minifier (mis. cssnano / terser) sebelum upload produksi —
  simpan versi asli untuk pengeditan berikutnya.

KOMPATIBILITAS
--------------
Diuji terhadap pola modern: Chrome/Edge/Firefox/Safari terbaru,
desktop, tablet (<=1080/900px), mobile (<=620px), tanpa scroll
horizontal. localStorage dibungkus try/catch untuk mode privat.

CATATAN HOSTING
---------------
- Unggah seluruh isi folder (pertahankan struktur assets/).
- Aktifkan SSL/HTTPS dari panel hosting; lalu ganti semua URL
  http:// atau placeholder domain menjadi domain final.
- Tidak memerlukan PHP/Node; hosting statis apa pun cukup.

VEBBEWEB — Landing Page Proficient
