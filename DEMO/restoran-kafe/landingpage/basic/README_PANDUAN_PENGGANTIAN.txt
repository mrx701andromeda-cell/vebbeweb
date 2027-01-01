PANDUAN PENGGANTIAN KONTEN & ASET — SAJI RONA
=============================================

1. Mengganti Nama Brand & Logo
------------------------------
- Ubah teks "Saji Rona" di `index.html` (tag <title>, meta og:title, brand header, dan footer).
- Ganti file logo SVG berikut dengan logo bisnis Anda (jaga ukuran rasio persegi 64x64 atau proporsional):
  - `assets/icons/logo-saji-rona.svg` (versi untuk header terang)
  - `assets/icons/logo-saji-rona-light.svg` (versi untuk footer gelap cobalt)
  - `favicon.svg` (ikon tab browser)

2. Mengganti Teks 2 Bahasa (Indonesia & English)
------------------------------------------------
- Teks awal HTML berbahasa Indonesia ada di `index.html`.
- Seluruh kamus terjemahan Bahasa Indonesia (`i18n.id`) dan English (`i18n.en`) berada di `assets/js/script.js`.
- Saat mengganti suatu kalimat (misal judul, harga menu, deskripsi promo, alamat, atau testimoni), pastikan mengganti nilai yang sama pada:
  1) `index.html`
  2) `i18n.id` di `assets/js/script.js`
  3) `i18n.en` di `assets/js/script.js`
- Untuk panel interaktif Detail Menu (3 hidangan), ubah objek `dishData.id` dan `dishData.en` di `assets/js/script.js`.

3. Daftar Alokasi 6 Foto Unik (assets/images/)
----------------------------------------------
Ganti file berikut dengan nama file yang sama atau sesuaikan path pada `index.html` dan `assets/js/script.js`. Pertahankan rasio sekitar 4:3 dan kompres ke WebP agar hosting tetap ringan:
1. `01-ruang-utama-saji-rona.webp` (1120x836) — Hero utama & Galeri #1
2. `02-taman-semi-outdoor.webp`    (960x717)  — Tentang Restoran & Galeri #2
3. `03-iga-ayam-panggang-rempah.webp` (1020x762) — Detail Menu #1 & Galeri #3
4. `04-mangkuk-botani-nusantara.webp` (1020x762) — Detail Menu #2 & Galeri #4
5. `05-kopi-seduhan-teh-telang.webp`  (1020x762) — Detail Menu #3 & Galeri #5
6. `06-ruang-privat-komunal.webp`     (1020x762) — Suasana & Area + Galeri #6

4. Mengubah Bentuk Bingkai Foto (Jika Diperlukan)
-------------------------------------------------
Semua foto dan bingkai peta diatur dari satu variabel CSS di `assets/css/style.css`:
  `--vault-radius: 50% 50% 16px 16px / 36% 36% 16px 16px;`
Mengubah satu baris ini otomatis memperbarui bentuk bingkai di seluruh halaman secara konsisten.

5. Mengganti Kontak, Alamat & Jam Buka
--------------------------------------
- Cari `6281234567890` di `index.html` dan `assets/js/script.js` lalu ganti dengan nomor WhatsApp bisnis (format kode negara tanpa tanda +).
- Ganti `halo@contoh-sajirona.co.id`, alamat `Jl. Ciumbuleuit No. 48`, serta tautan Instagram/TikTok placeholder di `index.html` dan kamus `i18n`.
