======================================================================
DOKUMENTASI TEKNIS — RUPA PILIHAN (KATALOG PRODUK D117)
======================================================================

ARSITEKTUR:
- HTML5 semantik murni, CSS3 dengan design tokens (light/dark mode),
  JavaScript modern vanilla tanpa bundler wajib.
- Dual bahasa (ID/EN) memakai atribut `data-id`/`data-en` + `localStorage`.
- Penyimpanan demo memakai `localStorage` (`rupa_pilihan_cms_v1`,
  `rupa_pilihan_cart_v1`, `rupa_pilihan_fav_v1`, `rupa_pilihan_cmp_v1`).

STRUKTUR FOLDER:
- index.html               : Beranda Brand
- pages/*.html             : 14 halaman publik katalog
- 404.html                 : Halaman error 404
- admin/login.html         : Autentikasi admin (sesi otomatis 30 menit)
- admin/dashboard.html     : Panel CMS, pesanan, stok, promo, media, panduan
- database/*.sql           : Skema PostgreSQL, RLS, dan seed data
- assets/css/style.css     : Seluruh styling responsif & animasi
- assets/js/config.example.js : Contoh konfigurasi aman (tanpa secret)
- assets/js/data.js        : Sumber data contoh produk/varian/SKU/pesanan
- assets/js/script.js      : Mesin UI publik, animasi terbang ke keranjang, kalkulator
- assets/js/admin.js       : Mesin panel admin & kompresor WebP

FITUR KEAMANAN:
- Honeypot anti-spam pada formulir pertanyaan pelanggan.
- Tidak ada kunci rahasia / service_role di sisi frontend.
- `policies.sql` membatasi tabel `orders` agar data pelanggan hanya dapat
  dibaca penuh oleh akun admin terautentikasi.
- Fungsi SQL `lookup_order_status()` hanya mengembalikan status & nomor resi.
- Mendukung `prefers-reduced-motion` untuk mengurangi animasi otomatis.
