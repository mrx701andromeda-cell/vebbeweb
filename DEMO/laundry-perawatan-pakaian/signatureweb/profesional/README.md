# Lipat Rapi — Website Statis Multipage (D107)

Website portofolio **Lipat Rapi** (Kategori: *Laundry & Perawatan Pakaian*, Paket: *Signature Web Professional*).
Dibangun dengan struktur **12 halaman HTML statis terpisah**, **18 foto WebP teroptimasi**, serta **sistem dwibahasa penuh Indonesia (ID) & Inggris (EN)**.

## Ringkasan Isi Folder (`Lipat_Rapi_WEBSITE/`)
- `index.html` — Halaman 01: Beranda Laundry
- `pages/tentang.html` — Halaman 02: Tentang Laundry
- `pages/layanan.html` — Halaman 03: Daftar Layanan (dengan filter kategori interaktif)
- `pages/detail-perawatan.html` — Halaman 04: Detail Perawatan (dengan tab jenis bahan & matriks estimasi)
- `pages/daftar-harga.html` — Halaman 05: Daftar Harga (dengan tab kategori & simulasi estimasi cepat)
- `pages/alur-pemesanan.html` — Halaman 06: Alur Pemesanan (timeline 6 langkah & FAQ proses)
- `pages/pickup-delivery.html` — Halaman 07: Pickup & Delivery (tabel zona layanan, formulir demo, embed Google Maps)
- `pages/standar-penanganan.html` — Halaman 08: Standar & Penanganan (prosedur 4 kelompok & FAQ operasional)
- `pages/paket-langganan.html` — Halaman 09: Paket Langganan (Personal, Keluarga, Kantor & Penginapan)
- `pages/galeri-fasilitas.html` — Halaman 10: Galeri & Fasilitas (18 foto WebP dengan filter & Lightbox)
- `pages/testimoni.html` — Halaman 11: Testimoni (slider ulasan interaktif)
- `pages/promo.html` — Halaman 12: Promo (voucher demo dengan tombol salin kode)
- `assets/css/style.css` — Sistem desain D107 (midnight navy, pale blue, brushed silver, diagonal rhythm)
- `assets/js/translations.js` — Kamus terjemahan ID/EN lengkap untuk seluruh 12 halaman
- `assets/js/main.js` — Logika interaktif (switcher bahasa, dropdown, mobile drawer, filter, tab, lightbox, slider, accordion, simulasi harga, formulir demo)
- `assets/images/01-hero-atelier.webp` s.d. `18-tas-garment-tote.webp` — Tepat **18 foto** WebP teroptimasi
- `assets/icons/botanical-motif.svg` — Motif siluet botani aksen visual
- `favicon.svg` — Favicon monogram Lipat Rapi
- `sitemap.xml` & `robots.txt` — File SEO teknis (gunakan domain final setelah publikasi)

## Cara Menjalankan Secara Lokal
1. Ekstrak file ZIP `107_LIPAT_RAPI_WEBSITE_FINAL.zip`.
2. Buka folder `Lipat_Rapi_WEBSITE/`.
3. Klik dua kali `index.html` untuk pratinjau langsung di browser, **atau** jalankan server lokal agar semua fitur (termasuk clipboard & penyimpanan bahasa) berjalan optimal:
   - VS Code: gunakan ekstensi **Live Server** lalu buka `index.html`.
   - Python: `python3 -m http.server 8080` lalu buka `http://localhost:8080`.

## Fitur yang Sudah Berfungsi (Frontend)
- Navigasi multipage sticky 12 halaman dengan dropdown desktop dan drawer mobile.
- Pengalih bahasa **ID / EN** persisten via `localStorage` di seluruh halaman (default: Bahasa Indonesia).
- Filter kategori layanan (`pages/layanan.html`) dan galeri (`pages/galeri-fasilitas.html`).
- Tab interaktif perawatan bahan (`pages/detail-perawatan.html`) dan daftar harga (`pages/daftar-harga.html`).
- Kalkulator simulasi biaya cepat (`pages/daftar-harga.html`).
- Galeri **18 foto** dengan Lightbox keyboard/klik (`ArrowLeft`, `ArrowRight`, `Escape`).
- Slider testimoni (`pages/testimoni.html`), FAQ accordion (`pages/alur-pemesanan.html`, `pages/standar-penanganan.html`).
- Salin kode voucher demo (`index.html`, `pages/promo.html`).
- Tautan WhatsApp dengan pesan awal yang menyesuaikan bahasa aktif (ID/EN).
- Tombol kembali ke atas dan animasi *scroll reveal* yang ramah `prefers-reduced-motion`.

## Fitur yang Memerlukan Layanan/Backend Eksternal
- Pengiriman formulir penjemputan ke database/email/WhatsApp API otomatis (saat ini hanya validasi dan ringkasan frontend).
- Sistem booking/penjadwalan otomatis, pembayaran online (payment gateway), akun login, dashboard admin, atau CMS.

## Dokumentasi Lengkap
- `README_PANDUAN_PENGGANTIAN.md` — Panduan rinci penggantian data, kontak, aset, dan potongan kode SEO asli (`Ctrl+F`) per halaman.
- `README_TEKNIS.md` — Struktur teknis, dependensi, dan langkah deployment.
- `CHECKLIST_SEBELUM_PUBLIKASI.md` — Daftar periksa akhir sebelum publikasi.
- `KONFIGURASI_DAN_INTEGRASI.md` — Tabel status integrasi & konfigurasi eksternal.
