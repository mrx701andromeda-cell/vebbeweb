# Putih Pualam — Website Statis Laundry & Perawatan Pakaian (D047)

Paket website statis murni **HTML5, CSS3, dan Vanilla JavaScript** untuk **Putih Pualam** (**D047**, Kategori **Laundry & Perawatan Pakaian**, Paket **Business Web Basic**). Seluruh file berada dalam satu folder `Putih_Pualam_WEBSITE/`, bebas *framework/bundler*, responsif di desktop, tablet, dan ponsel, serta dapat dibuka langsung lewat `index.html` (`file://`) maupun diunggah ke hosting statis.

---

## Ringkasan Fitur & Identitas Visual

- **6 Halaman HTML terpisah**:
  1. `index.html` — Beranda Laundry (hero bidang warna dengan *fine grid* & bingkai lengkung, 4 keunggulan, 3 layanan populer, zona antar-jemput demo, banner promo demo, dan galeri dasar 4 foto **tanpa lightbox** sesuai spesifikasi paket *Basic*).
  2. `pages/tentang.html` — Tentang Laundry (profil usaha, 3 disiplin kerja inti, dan standar kebersihan).
  3. `pages/layanan.html` — Daftar Layanan (filter kategori interaktif: Semua Layanan / Harian & Linen / Satuan & Dry Clean / Sepatu).
  4. `pages/detail-perawatan.html` — Detail Perawatan (panduan interaktif per jenis bahan dengan sinkronisasi parameter URL `?fabric=...`).
  5. `pages/harga.html` — Daftar Harga (tabel tarif bertab: Cuci Kiloan / Satuan & Dry Clean / Sepatu & Linen + catatan minimum order).
  6. `pages/pemesanan.html` — Alur Pemesanan (alur 6 langkah, formulir simulasi permintaan jemput WhatsApp sisi *browser*, peta demo OpenStreetMap Senopati, info kontak, dan akordeon FAQ).
- **Tepat 8 foto lokal `.jpg`** di `assets/images/` (tidak ada link gambar eksternal). Catatan: `07-linen-arch-detail.jpg` dan `08-brush-ceramic-detail.jpg` adalah *crop detail editorial* dari `01-atelier-hero.jpg` dan `02-folded-linens.jpg`.
- **Dwibahasa (`ID | EN`)** dengan Bahasa Indonesia (`id`) sebagai bawaan, tersimpan di `localStorage` (`putih_pualam_lang`).
- **Arah Visual Khas D047**: palet *clay* (`#C98A6B` / `#96573C` / `#F2E4DC`), *cream* (`#FBF7F1` / `#FFFDF9`), dan *deep teal* (`#0F474C` / `#092F33` / `#E1ECEB`); tipografi **Newsreader** + **Plus Jakarta Sans**; geometri lembut (*pill nav*, kartu membulat, bingkai lengkung); serta monogram SVG `pp` bergelombang marmer.

---

## Struktur Folder Akhir

```text
Putih_Pualam_WEBSITE/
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
│   ├── layanan.html
│   ├── detail-perawatan.html
│   ├── harga.html
│   └── pemesanan.html
└── assets/
    ├── css/
    │   └── style.css
    ├── js/
    │   ├── translations.js
    │   └── main.js
    └── images/
        ├── 01-atelier-hero.jpg
        ├── 02-folded-linens.jpg
        ├── 03-washing-machines.jpg
        ├── 04-steam-ironing.jpg
        ├── 05-dryclean-rack.jpg
        ├── 06-shoe-pickup-bag.jpg
        ├── 07-linen-arch-detail.jpg
        └── 08-brush-ceramic-detail.jpg
```

---

## Catatan Data Demo

Seluruh identitas usaha pada paket ini bersifat **demo ilustratif** dan wajib diganti sebelum publikasi:
- Nama merek: `Putih Pualam`
- Alamat demo: `Jl. Senopati No. 54, Kebayoran Baru, Jakarta Selatan 12190`
- WhatsApp / Telepon demo: `+62 812-8800-4747` (`6281288004747`)
- Email demo: `halo@putihpualam.example`
- Domain placeholder: `https://www.putihpualam.example`
- Seluruh tarif Rupiah, promo 20%, radius jemput 6 km, dan estimasi jam pengerjaan adalah contoh demo.

---

## Panduan Lanjutan

- **`README_PANDUAN_PENGGANTIAN.md`**: panduan *step-by-step* mengganti teks, data JS, 8 foto, dan **seluruh kode SEO HTML asli per halaman**.
- **`README_TEKNIS.md`**: arsitektur CSS/JS, kontrak `data-*`, serta alur `localStorage` dan parameter `?fabric=...`.
- **`KONFIGURASI_DAN_INTEGRASI.md`**: cara mengganti WhatsApp, peta embed OpenStreetMap/Google Maps, dan batasan formulir tanpa backend.
- **`CHECKLIST_SEBELUM_PUBLIKASI.md`**: daftar periksa lengkap sebelum situs diluncurkan ke domain asli.
