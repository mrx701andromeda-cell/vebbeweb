# Nusaforma — Paket Website Profil Perusahaan (D049)

Paket situs web statis murni (**HTML5, CSS3, Vanilla JavaScript**) untuk profil perusahaan **Nusaforma** (*PT Nusaforma Ruang Terpadu (Demo)*) — perusahaan perencanaan ruang komersial, interior fit-out, rekayasa MEP, dan manajemen proyek terpadu.

## Ringkasan Paket
- **Jumlah Halaman HTML:** 8 halaman terpisah (`index.html` + 7 file di `pages/`)
- **Jumlah Foto WebP:** 12 foto (`assets/images/01-hq-atrium.webp` s.d. `12-lobby-lighting-detail.webp`)
- **Bahasa:** Bilingual **Indonesia (default)** / **Inggris (EN)** dengan penyimpanan preferensi di `localStorage` (`nusaforma_lang`)
- **Sistem Desain:** Playful modernism modular **Bento Dashboard**, navigasi kaca kompak (*translucent glass*), palet **Cobalt (`#174AE6`)**, **Cloud White (`#F4F6FA`)**, dan **Graphite (`#161B23`)**, tipografi **Plus Jakarta Sans** + **JetBrains Mono**
- **Tanpa Backend / Database:** Seluruh interaksi berjalan di browser (*client-side*). Formulir konsultasi pada halaman `portofolio.html` bersifat **frontend-only** (menyusun ringkasan pesan lalu mengarahkan ke tautan WhatsApp demo).

> **Catatan Data Demo:** Nama badan usaha, angka statistik, nama tim/manajemen, testimoni, estimasi tarif `Rp/m²`, arsip proyek, alamat kantor, email, akun Instagram, dan nomor WhatsApp (`6281100000490`) merupakan **data contoh (demo)** yang wajib diganti sebelum publikasi resmi.

## Daftar 8 Halaman
1. `index.html` — Beranda Perusahaan (Hero Bento, 4 KPI demo, layanan inti, keunggulan, proyek unggulan, ulasan klien demo)
2. `pages/profil.html` — Profil & Sejarah (Identitas demo, latar belakang, visi/misi, linimasa)
3. `pages/tim.html` — Tim & Manajemen (4 profil pimpinan demo + budaya kerja)
4. `pages/layanan.html` — Layanan Utama (3 kartu paket & estimasi biaya indikatif demo + segmen klien)
5. `pages/detail-layanan.html` — Detail Layanan (Tab interaktif Ruang Lingkup, Proses Kerja, Keluaran & Syarat)
6. `pages/solusi-industri.html` — Solusi Industri (4 sektor prioritas dengan foto arsitektural)
7. `pages/keunggulan.html` — Keunggulan & Standar (Keunggulan bento, standar K3/QA/Energi, FAQ Accordion + JSON-LD `FAQPage`)
8. `pages/portofolio.html` — Portofolio, Galeri & Kontak (Filter kategori, galeri **12 foto Lightbox**, peta OpenStreetMap + Google Maps, formulir frontend-only)

## Struktur Folder Lengkap (`NUSAFORMA_WEBSITE/`)
```text
NUSAFORMA_WEBSITE/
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
│   ├── profil.html
│   ├── tim.html
│   ├── layanan.html
│   ├── detail-layanan.html
│   ├── solusi-industri.html
│   ├── keunggulan.html
│   └── portofolio.html
└── assets/
    ├── css/
    │   └── style.css
    ├── js/
    │   ├── translations.js
    │   └── main.js
    ├── icons/
    │   └── emblems.svg
    └── images/
        ├── 01-hq-atrium.webp
        ├── 02-studio-team.webp
        ├── 03-boardroom-fitout.webp
        ├── 04-modular-workspace.webp
        ├── 05-scale-model.webp
        ├── 06-tower-lobby.webp
        ├── 07-cobalt-wall-detail.webp
        ├── 08-team-model-detail.webp
        ├── 09-acoustic-panel-detail.webp
        ├── 10-focus-pods-detail.webp
        ├── 11-drafting-detail.webp
        └── 12-lobby-lighting-detail.webp
```
**Total:** 32 file bersih (8 HTML, 12 WebP, 5 MD, 1 CSS, 2 JS, 2 SVG, `robots.txt`, `sitemap.xml`).

## Cara Menjalankan di Lokal
- **Cara cepat:** Ekstrak ZIP, lalu klik ganda `index.html` di browser modern (Chrome, Firefox, Edge, Safari).
- **Via server lokal (disarankan agar path relatif & peta bekerja optimal):**
  ```bash
  npx serve NUSAFORMA_WEBSITE
  # atau dengan Python:
  python3 -m http.server 8080 --directory NUSAFORMA_WEBSITE
  ```
  Lalu buka `http://localhost:8080`.
