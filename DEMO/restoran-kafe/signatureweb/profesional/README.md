# Piring Pertama (D098) — Website Restoran & Kafe Statis

Website statis multi-halaman **Piring Pertama** (`D098`, kategori **Restoran & Kafe**, paket **Signature Web Professional**) dengan arah desain **Warm Contemporary Craft** (palet moss green, oat, espresso, tipografi `Bricolage Grotesque` & `Plus Jakarta Sans`, motif kontur topografi, navigasi masthead 2-tier logo tengah dengan drawer atas mobile) dan fitur dwibahasa **ID default / EN**.

## Struktur Folder

```text
Piring_Pertama_WEBSITE/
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
│   ├── menu-makanan.html
│   ├── detail-menu.html
│   ├── menu-minuman.html
│   ├── paket-promo.html
│   ├── suasana-area.html
│   ├── fasilitas.html
│   ├── reservasi.html
│   ├── catering-acara.html
│   ├── galeri.html
│   └── testimoni.html
└── assets/
    ├── css/
    │   └── style.css
    ├── js/
    │   ├── translations.js
    │   └── main.js
    └── images/  (tepat 18 file .jpg)
```

## Daftar 12 Halaman Website

1. `index.html` — Beranda Restoran (full-bleed hero, kolom baca tengah, angka besar, band gambar-teks bergantian, menu andalan, promo, testimoni slider, JSON-LD `Restaurant`)
2. `pages/tentang.html` — Cerita brand, filosofi bahan lokal, timeline dapur, dan tim kuliner (demo)
3. `pages/menu-makanan.html` — Menu makanan filterable (Pembuka / Utama / Penutup) lengkap dengan harga contoh dan alergen
4. `pages/detail-menu.html` — Switcher 6 hidangan, tab komposisi/add-on/rekomendasi, kalkulator harga tambahan, JSON-LD `MenuItem`
5. `pages/menu-minuman.html` — Menu minuman kopi & botani dengan filter suhu Panas / Dingin
6. `pages/paket-promo.html` — 3 paket bundling dan promo pagi beserta syarat dan periode demo
7. `pages/suasana-area.html` — Ruang utama dinding lumut, teras taman courtyard, sudut jendela pagi
8. `pages/fasilitas.html` — Wi-Fi, parkir, ruang keluarga, aksesibilitas, pembayaran, dan mushola
9. `pages/reservasi.html` — Alur reservasi 3 langkah, form permintaan frontend + modal WhatsApp, peta Cipete demo, dan FAQ akordeon (JSON-LD `FAQPage`)
10. `pages/catering-acara.html` — Paket catering, acara privat, kapasitas tamu, dan permintaan penawaran via WhatsApp
11. `pages/galeri.html` — Seluruh 18 foto kuliner dan interior dengan filter kategori dan lightbox layar penuh
12. `pages/testimoni.html` — Slider testimoni dan arsip 4 ulasan pelanggan (demo)

## Asal & Status 18 Aset Foto

Seluruh **18 file `.jpg`** berada di `assets/images/` dan seluruhnya tampil aktif di halaman website (serta 18/18 tampil pada `pages/galeri.html`):
- 6 komposisi utama restoran & hidangan beresolusi tinggi.
- 12 crop editorial terkurasi (hidangan individual, minuman, pencuci mulut, sudut ruang, dan detail meja) dari komposisi utama agar kuota tepat 18 file unik, siap diganti dengan foto final klien.

## Cara Menjalankan

Ekstrak ZIP, lalu buka `index.html` langsung di browser atau unggah seluruh isi folder `Piring_Pertama_WEBSITE/` ke hosting statis (Netlify, Cloudflare Pages, Vercel, atau cPanel `public_html`). Seluruh kontak, alamat, menu, harga, dan ulasan bersifat demonstrasi frontend (tanpa database atau reservasi otomatis).
