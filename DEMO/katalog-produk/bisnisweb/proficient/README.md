# Arunika Supply — Website Katalog Produk Statis (D057)

Website statis murni berbasis **HTML5, CSS3, dan Vanilla JavaScript** untuk **Arunika Supply** (kategori: Katalog Produk — Paket *Business Web Proficient*). Tidak menggunakan framework frontend, bundler wajib, backend server, maupun database.

## Ringkasan Paket & Jumlah Aset
- **Total Halaman HTML:** Tepat **8 halaman** (`index.html` + 7 file di folder `pages/`).
- **Total Foto Studio (WebP):** Tepat **12 file WebP** di folder `assets/images/` (`01-lamp-hero.webp` s.d. `12-stool-joinery-detail.webp`).
- **Bahasa:** Dwi-bahasa penuh **Bahasa Indonesia (ID, default)** dan **English (EN)** dengan penyimpanan preferensi di `localStorage` (`arunika_supply_lang`).
- **Catatan Penting:** Seluruh harga, status stok, bundling promo, testimoni kolektor, alamat showroom, nomor WhatsApp (`+62 812 0000 0570`), dan email (`halo@arunikasupply-demo.id`) adalah **data contoh (demo/indikatif)**. Formulir konsultasi pada halaman `pages/promo.html` bersifat **frontend-only** (tidak mengirim data ke server).

## Struktur Folder Final
```text
ARUNIKA_SUPPLY_WEBSITE/
├── index.html
├── favicon.svg
├── robots.txt
├── sitemap.xml
├── README.md
├── README_PANDUAN_PENGGANTIAN.md
├── README_TEKNIS.md
├── KONFIGURASI_DAN_INTEGRASI.md
├── CHECKLIST_SEBELUM_PUBLIKASI.md
├── pages/
│   ├── tentang.html
│   ├── kategori.html
│   ├── katalog.html
│   ├── detail-produk.html
│   ├── koleksi.html
│   ├── unggulan.html
│   └── promo.html
└── assets/
    ├── css/
    │   └── style.css
    ├── js/
    │   ├── translations.js
    │   └── main.js
    ├── icons/
    │   └── emblems.svg
    └── images/
        ├── 01-lamp-hero.webp
        ├── 02-stoneware-vessels.webp
        ├── 03-oak-desk-system.webp
        ├── 04-glass-carafe-set.webp
        ├── 05-leather-folio.webp
        ├── 06-gallery-stool.webp
        ├── 07-lamp-head-detail.webp
        ├── 08-vessel-glaze-detail.webp
        ├── 09-desk-tray-detail.webp
        ├── 10-carafe-caustic-detail.webp
        ├── 11-folio-clasp-detail.webp
        └── 12-stool-joinery-detail.webp
```

## Dokumen Pendamping
- `README_PANDUAN_PENGGANTIAN.md` — Panduan langkah demi langkah mengganti teks, foto, kontak, serta kode SEO persis per halaman HTML.
- `README_TEKNIS.md` — Penjelasan fungsi file, palet warna, tipografi, cara menjalankan lokal, dan batasan teknis.
- `KONFIGURASI_DAN_INTEGRASI.md` — Tabel status setiap fitur (aktif penuh, frontend-only, atau butuh akun eksternal).
- `CHECKLIST_SEBELUM_PUBLIKASI.md` — Daftar periksa QA sebelum website diunggah ke hosting/domain produksi.
