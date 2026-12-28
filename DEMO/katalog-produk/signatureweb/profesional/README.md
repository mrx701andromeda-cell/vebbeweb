# Sora Objects (D105) — Website Katalog Produk Statis

Paket website statis **Sora Objects** (`D105`, kategori **Katalog Produk**, paket **Signature Web Professional**) bergaya **Editorial Swiss Minimalism** dengan dukungan dwibahasa (**Bahasa Indonesia default / English**) menggunakan HTML5, CSS3, dan JavaScript murni tanpa dependensi eksternal.

## Struktur Folder

```text
Sora_Objects_WEBSITE/
├── index.html
├── favicon.svg
├── robots.txt
├── sitemap.xml
├── README.md
├── README_PANDUAN_PENGGANTIAN.md
├── README_TEKNIS.md
├── CHECKLIST_SEBELUM_PUBLIKASI.md
├── KONFIGURASI_DAN_INTEGRASI.md
├── pages/
│   ├── tentang.html
│   ├── kategori-produk.html
│   ├── katalog-produk.html
│   ├── detail-produk.html
│   ├── koleksi-varian.html
│   ├── produk-unggulan.html
│   ├── promo-penawaran.html
│   ├── panduan-pemesanan.html
│   ├── pengiriman-pengembalian.html
│   ├── galeri-produk.html
│   └── ulasan-pelanggan.html
└── assets/
    ├── css/
    │   └── style.css
    ├── js/
    │   ├── translations.js
    │   └── main.js
    └── images/  (tepat 18 file .jpg)
```

## Daftar 12 Halaman Website

1. `index.html` — Beranda (asymmetric split-screen hero, 4 kategori, 4 unggulan, banner bundling, slider ulasan, JSON-LD `Organization`)
2. `pages/tentang.html` — Profil studio, nilai pengerjaan, timeline proses kurasi, dan tim (demo)
3. `pages/kategori-produk.html` — 4 kategori objek dengan tautan filter langsung ke katalog
4. `pages/katalog-produk.html` — 12 SKU aktif dengan filter kategori dinamis
5. `pages/detail-produk.html` — Switcher 6 SKU unggulan, tab spesifikasi/dimensi/perawatan, dan JSON-LD `Product`
6. `pages/koleksi-varian.html` — 3 seri koleksi dan pemilih interaktif 4 finishing material
7. `pages/produk-unggulan.html` — 4 objek prioritas dan tabel perbandingan spesifikasi
8. `pages/promo-penawaran.html` — 3 paket bundling dengan toggle harga satuan vs bundling (-12%)
9. `pages/panduan-pemesanan.html` — Alur pesan 4 tahap, peta showroom demo Jakarta, dan formulir permintaan frontend + modal ringkasan WhatsApp
10. `pages/pengiriman-pengembalian.html` — Tabel zona kirim, ketentuan retur, FAQ akordeon, dan JSON-LD `FAQPage`
11. `pages/galeri-produk.html` — Seluruh 18 foto katalog dengan filter kategori dan lightbox layar penuh
12. `pages/ulasan-pelanggan.html` — Slider testimoni dan grid 4 ulasan pelanggan (demo)

## Asal & Status 18 Aset Foto

Seluruh **18 file gambar** berada di folder `assets/images/` dan seluruhnya tampil aktif di halaman website (terutama di `pages/galeri-produk.html`):
- **6 foto utama studio** (`hero-sora-tabletop.jpg`, `studio-lighting-duo.jpg`, `studio-tableware-set.jpg`, `studio-furniture-gallery.jpg`, `studio-desk-brass.jpg`, `material-archive-grid.jpg`) merupakan komposisi visual studio beresolusi tinggi.
- **12 foto objek & studi material** (`product-*.jpg`, `material-brass-oak.jpg`, `material-stoneware-steel.jpg`) merupakan crop editorial terkurasi dari komposisi studio utama agar jumlah kuota tepat 18 file unik — siap diganti dengan foto final SKU asli milik klien sesuai panduan di `README_PANDUAN_PENGGANTIAN.md`.

## Catatan Penggunaan Cepat

- Buka `index.html` langsung di browser atau unggah seluruh isi folder `Sora_Objects_WEBSITE/` ke hosting statis (Netlify, Cloudflare Pages, Vercel, atau cPanel `public_html`).
- Seluruh harga, stok, alamat, nomor WhatsApp (`6281345678910`), email (`halo@soraobjects.example`), dan ulasan pelanggan bersifat data demonstrasi.
- Website ini sepenuhnya statis di sisi frontend — belum terhubung ke database, backend server, maupun payment gateway.
