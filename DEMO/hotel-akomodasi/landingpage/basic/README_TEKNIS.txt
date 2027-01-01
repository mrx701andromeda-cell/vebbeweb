====================================================================
DOKUMENTASI TEKNIS — NISKALA HOUSE
====================================================================

1. ARSITEKTUR & DESAIN
   - HTML5 semantik, CSS3 murni, Vanilla JavaScript.
   - Tipografi: Plus Jakarta Sans (judul & isi) + IBM Plex Mono
     (metadata & strip keterangan contact-sheet).
   - Bahasa visual: Monokrom kontras tinggi (midnight navy & platinum)
     dengan satu aksen pale blue, ritme diagonal, panel tumpang tindih,
     dan penempatan CTA offset.
   - Bingkai foto tunggal konsisten: semua foto memakai 1 bentuk bingkai
     potongan sudut diagonal 45° (chamfered contact-sheet frame) lewat
     CSS clip-path (--cut: 32px desktop, 22px mobile) lengkap dengan
     strip keterangan monospasi.

2. ALOKASI 6 FOTO UNIK HD WEBP (TOTAL ~587 KB)
   1) 01-hero-kolam.webp (118 KB)     -> Hero (#beranda-hotel) & Galeri
   2) 02-lobi-niskala.webp (68 KB)    -> Tentang Hotel & Galeri
   3) 03-suite-utama.webp (94 KB)     -> Detail Kamar Suite & Galeri
   4) 04-kamar-deluxe.webp (47 KB)    -> Detail Kamar Deluxe & Galeri
   5) 05-restoran-dining.webp (103 KB)-> Restoran & Dining & Galeri
   6) 06-spa-paviliun.webp (158 KB)   -> Inset Tentang Hotel & Galeri

3. STRUKTUR 1 HALAMAN & 5 MENU NAVIGASI
   - Properti  -> #tentang-hotel
   - Kamar     -> #tipe-kamar (termasuk #detail-kamar)
   - Fasilitas -> #fasilitas-hotel (termasuk #restoran-dining & #paket-menginap)
   - Galeri    -> #galeri (didahului #pengalaman-aktivitas)
   - Kontak    -> #kontak

4. FITUR JAVASCRIPT (assets/js/script.js)
   - Switch bahasa ID / EN instan tanpa reload (tersimpan di localStorage).
   - Menu navigasi mobile (buka/tutup, tombol Esc, tutup saat klik tautan).
   - Sorot menu aktif mengikuti scroll (IntersectionObserver).
   - Pengisian otomatis tipe kamar dari tombol kartu menuju formulir.
   - Salin alamat ke papan klip dengan fallback teks.
   - Validasi tanggal check-in/check-out & input formulir di browser lalu
     diteruskan menjadi pesan WhatsApp siap kirim.

5. BATAS PAKET
   - Tanpa framework, database, CMS, login, sistem booking otomatis,
     payment gateway, video embed, ataupun lightbox lanjutan.
