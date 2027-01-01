DOKUMENTASI TEKNIS — AKSARA NUSA
================================================================

1. ARSITEKTUR & DESAIN
   - Konsep Visual  : Editorial Swiss Minimalism (grid asimetris, garis tipis 1px, offset content rail)
   - Tipografi      : Cormorant Garamond (heading serif kontras tinggi) + Manrope (UI, isi, tabular-nums)
   - Palet Warna    : Ink Black (#141311), Warm Ivory (#F5F1E8), Aged Brass (#8A6836 / #C4A165)
   - Bingkai Foto   : 1 bentuk seragam di seluruh halaman — Swiss Stepped Notch (CSS clip-path polygon)
   - Teknologi      : HTML5 semantik, CSS3 modern, Vanilla JS tanpa build step / database / CMS

2. ALOKASI & OPTIMASI 6 FOTO HD WEBP (assets/images/)
   Total sumber JPG: ~5,4 MB -> setelah kompresi WebP tajam: ~619 KB (hemat ~89%).
   1) 01-gedung-arsitektur-utama.webp    | 1200x896 | ~101 KB | Hero, Galeri Fig. 01
   2) 02-studio-arsitek-diskusi.webp     | 1050x784 |  ~78 KB | Profil & Sejarah, Galeri Fig. 02
   3) 03-konstruksi-struktur-baja.webp   | 1050x784 | ~145 KB | Layanan Konstruksi, Keunggulan, Fig. 03
   4) 04-infrastruktur-jembatan-kota.webp| 1050x784 | ~109 KB | Solusi Industri, Infrastruktur, Fig. 04
   5) 05-interior-atrium-korporat.webp   | 1050x784 | ~103 KB | Layanan Arsitektur, Galeri Fig. 05
   6) 06-inspeksi-lapangan-proyek.webp   | 1050x784 |  ~80 KB | Tim & Manajemen, Galeri Fig. 06

   Seluruh gambar memakai rasio 4:3 alami agar tajam di Retina desktop maupun HP tanpa crop aneh,
   serta diberi atribut width/height dan loading="lazy" untuk gambar di bawah layar pertama.

3. INTERAKSI JAVASCRIPT (assets/js/script.js)
   - Pengalih bahasa ID / EN tersimpan di localStorage (memperbarui teks, alt, placeholder,
     pesan error, judul halaman, dan template pesan WhatsApp).
   - Tab 3 layanan utama (#layanan-utama) dengan pembaruan foto & tautan WA.
   - Menu mobile dengan aria-expanded, Escape key close, dan klik luar area menu.
   - Penanda aktif tautan navigasi desktop via IntersectionObserver.
   - Validasi formulir konsultasi di browser -> tautan https://wa.me/... (tanpa innerHTML).

4. PENGUJIAN
   - Validasi pasangan terjemahan ID/EN, sintaks JS, tautan lokal, jumlah foto, integritas ZIP,
     dan kompilasi pratinjau telah diverifikasi. Pengujian visual pada perangkat fisik nyata
     tetap disarankan sebelum rilis publik.
