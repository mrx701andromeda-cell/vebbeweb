DOKUMENTASI TEKNIS — PORTOFOLIO DIMAS ARDHANA
=============================================

Arsitektur
----------
- Pure static: HTML5 semantik, CSS3 (Grid, Flexbox, Custom Properties,
  backdrop-filter, clip-path), dan Vanilla JavaScript (ES6).
- Zero dependencies: tidak membutuhkan Node.js, npm, bundler, atau CDN JS.
- Font eksternal: Google Fonts (`Bricolage Grotesque`, `Public Sans`,
  `IBM Plex Mono`) dengan fallback sistem bila perangkat offline.

Daftar Anchor Menu (7 Menu Maksimal)
------------------------------------
1. `#beranda-personal`     — Hero, metrik contoh, mosaic foto, strip kategori
2. `#tentang-saya`         — Profil, nilai kerja, `#pengalaman-kerja`, `#pendidikan-sertifikasi`
3. `#keahlian-kompetensi`  — Skill meter, tools, `#layanan-profesional`, `#proses-kerja`
4. `#portofolio-proyek`    — Filter & daftar proyek, `#detail-studi-kasus`, `#klien-kolaborasi`, video embed
5. `#galeri-karya`         — Filter galeri & Lightbox (6 foto unik WebP)
6. `#paket-penawaran`      — Kartu paket contoh, `#testimoni` (slider), `#faq` (accordion)
7. `#kontak`               — Info kontak, sosial media, Google Maps, formulir WhatsApp

Perilaku Responsif & Aksesibilitas
----------------------------------
- Breakpoint utama: 560px, 600px, 640px, 860px, 900px, 960px, 980px, 1040px.
- Menu mobile drawer memakai `max-height: calc(100dvh - var(--nav-h))`,
  `overflow-y: auto`, dan `overscroll-behavior: contain` agar tetap dapat
  digulir di layar pendek tanpa mengunci akses menu terbawah.
- `document.body.style.overflow = "hidden"` aktif hanya saat drawer/Lightbox terbuka.
- Mendukung `prefers-reduced-motion: reduce` untuk menonaktifkan animasi transisi.
- Skip link, `aria-expanded`, `aria-hidden`, `aria-live`, fokus kontras tinggi.

Optimasi Aset
-------------
- Foto hero menggunakan `fetchpriority="high"`; foto bawah lipatan memakai `loading="lazy"`.
- Semua `<img>` menyertakan atribut `width` dan `height` untuk mencegah layout shift (CLS).
- Embed YouTube hanya dimasukkan ke DOM setelah tombol putar ditekan (facade pattern).
- Validasi JS syntax dengan `node --check assets/js/script.js`: lulus.
- Catatan pengujian: interaksi visual di browser fisik belum diuji pada lingkungan build ini.
