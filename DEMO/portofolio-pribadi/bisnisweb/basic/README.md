# Alif Mahendra — Paket Website Portofolio Statis (VEBBEWEB D046)

Paket situs web statis murni (**HTML, CSS, JavaScript**) untuk demo portofolio **Alif Mahendra** (kategori: *Portofolio Pribadi*, paket: *Business Web Basic*). Seluruh data proyek, riwayat kerja, alamat, nomor WhatsApp, surel, tautan media sosial, dan titik peta merupakan data contoh demonstrasi.

## Ringkasan Paket
- **Nama Brand:** Alif Mahendra
- **Jumlah Halaman HTML:** 6 file HTML terpisah (`index.html` + 5 halaman di folder `pages/`)
- **Jumlah Aset Foto:** 8 file JPG lokal di `assets/images/` (batas konservatif resmi paket: **maksimal 8 foto**)
- **Bahasa:** Dwibahasa **ID (default)** / **EN** dengan penyimpanan pilihan di `localStorage` (`alif_mahendra_lang`) tanpa Google Translate
- **Framework/Build Tool:** Tidak ada — siap diekstrak dan diunggah ke hosting statis apa pun

## Struktur Folder
```text
ALIF_MAHENDRA_WEBSITE/
├── index.html
├── favicon.svg
├── sitemap.xml
├── robots.txt
├── README.md
├── README_PANDUAN_PENGGANTIAN.md
├── README_TEKNIS.md
├── KONFIGURASI_DAN_INTEGRASI.md
├── CHECKLIST_SEBELUM_PUBLIKASI.md
├── pages/
│   ├── tentang.html
│   ├── keahlian.html
│   ├── layanan.html
│   ├── portofolio.html
│   └── studi-kasus.html
└── assets/
    ├── css/
    │   └── style.css
    ├── js/
    │   ├── translations.js
    │   └── main.js
    └── images/
        ├── 01-potret-alif-mahendra.jpg
        ├── 02-meja-blueprint-kerja.jpg
        ├── 03-proyek-sistem-digital.jpg
        ├── 04-proyek-identitas-cetak.jpg
        ├── 05-ruang-studio-jakarta.jpg
        ├── 06-kolaborasi-kurasi-material.jpg
        ├── 07-detail-sketsa-eucalyptus.jpg
        └── 08-detail-kartu-emboss-emas.jpg
```

## Pemetaan Menu & Halaman
| No | Menu | File HTML | Fungsi Utama |
| --- | --- | --- | --- |
| 01 | Beranda | `index.html` | Hero nama/profesi, metrik, fokus praktik, karya pilihan, CTA, peta & kontak |
| 02 | Tentang | `pages/tentang.html` | Biografi, foto studio, jejak perjalanan, dan nilai kerja |
| 03 | Keahlian | `pages/keahlian.html` | Indeks penguasaan, ekosistem tools, dan ritme eksekusi |
| 04 | Layanan | `pages/layanan.html` | Tiga cakupan jasa, profil klien, FAQ akordeon, dan formulir demo |
| 05 | Portofolio | `pages/portofolio.html` | Daftar proyek dengan filter kategori disiplin |
| 06 | Studi Kasus | `pages/studi-kasus.html` | Uraian latar belakang, tantangan, pendekatan, proses, dan hasil proyek |

## Cara Menjalankan di Komputer Lokal
1. Ekstrak ZIP hingga muncul satu folder `ALIF_MAHENDRA_WEBSITE/`.
2. Buka `index.html` di peramban modern, atau jalankan server lokal sederhana (`python3 -m http.server 8080` di dalam folder hasil ekstraksi, lalu buka `http://localhost:8080`).
