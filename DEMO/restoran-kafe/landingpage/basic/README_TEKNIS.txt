RINGKASAN TEKNIS — SAJI RONA (LANDING PAGE BASIC)
=================================================

Arsitektur
----------
- HTML5 semantik (single page, `index.html`)
- CSS3 murni (`assets/css/style.css`) memakai Custom Properties, Grid, Flexbox, dan SVG waves
- Vanilla JavaScript ES5/ES6 dasar (`assets/js/script.js`) tanpa framework maupun build tool
- Font Google: `Playfair Display` (display serif) dan `Plus Jakarta Sans` (body & UI sans-serif)

10 Bagian Kategori Restoran & Kafe (dalam 5 Menu Navigasi)
----------------------------------------------------------
1. `#beranda-restoran`   : Hero monumental terpusat, ringkasan jam/harga/kapasitas
2. `#tentang-restoran`   : Cerita brand, 3 pilar bahan, testimoni contoh
3. `#menu-makanan`       : 2 kategori (Hidangan Utama, Sajian Berbagi & Ringan)
4. `#detail-menu`        : Panel interaktif 3 tab hidangan unggulan
5. `#menu-minuman`       : 3 kategori (Kopi Artisan, Teh & Infusi Botani, Mocktail Segar)
6. `#paket-promo`        : 3 kartu bundling / promo musiman contoh
7. `#suasana-area`       : 3 zona duduk beserta kapasitas contoh
8. `#fasilitas-restoran` : 6 fasilitas & keunggulan utama bernomor editorial
9. `#galeri`             : Galeri dasar 6 foto WebP seragam (tanpa lightbox)
10. `#kontak`            : Form reservasi WhatsApp tervalidasi, info kontak, sosmed, peta

Fitur Interaktif JavaScript
---------------------------
- Pengalih bahasa ID / EN dengan penyimpanan preferensi di `localStorage` (`saji-rona-lang`)
- Tab Detail Menu dinamis (menggunakan ulang 3 foto dari total 6 foto unik)
- Menu drawer mobile (menutup saat tekan Escape, klik tautan, atau klik di luar menu)
- Scroll-spy penanda tautan navigasi aktif menggunakan `IntersectionObserver`
- Validasi formulir reservasi di sisi klien -> menyusun tautan `https://wa.me/...` aman dengan `createElement` dan `textContent`

Batas Paket Basic (Yang Sengaja Tidak Disertakan)
-------------------------------------------------
- Multi-halaman / blog / CMS / dashboard admin
- Login / database / sistem booking otomatis / payment gateway
- Lightbox galeri lanjutan & video embed
- Harga paket VEBBEWEB tidak ditampilkan di dalam website demo

Catatan Performa
----------------
- Total ukuran 6 foto WebP sekitar 577 KB (turun ~90% dari file JPG sumber ~5,5 MB).
- Foto di bawah lipatan menggunakan `loading="lazy"`; foto hero memakai `fetchpriority="high"`.
- Mendukung `prefers-reduced-motion` untuk mengurangi animasi bagi pengguna yang sensitif gerak.
