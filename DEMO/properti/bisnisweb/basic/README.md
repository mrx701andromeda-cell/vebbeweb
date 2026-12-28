# Titik Huni — Website Properti (D043 · Business Web Basic)

Website statis murni (**HTML5, CSS3, Vanilla JavaScript**) untuk **Titik Huni** — kategori **Properti**, paket **Business Web Basic**. Dibangun tanpa framework atau bundler sehingga dapat langsung dijalankan dengan membuka `index.html` atau diunggah ke hosting statis apa pun.

## Struktur Folder Final

```text
Titik_Huni_WEBSITE/
├── index.html                        # Beranda Properti
├── pages/
│   ├── profil.html                   # Profil Developer/Agen, Legalitas Demo & Peta
│   ├── katalog.html                  # Katalog Properti + Filter Tipe & Lokasi
│   ├── detail-properti.html          # Detail Properti, Galeri & Formulir Konsultasi Demo
│   ├── proyek-kawasan.html           # Proyek, Konsep Kawasan, Fasilitas & Progres Demo
│   └── tipe-unit-denah.html          # Tipe Unit, Denah SVG Ilustratif & Tabel Perbandingan
├── assets/
│   ├── css/
│   │   └── style.css                 # Sistem desain quiet luxury (deep forest, limestone, muted copper)
│   ├── js/
│   │   ├── translations.js           # Data listing, proyek, tipe unit & kamus bilingual ID/EN
│   │   └── main.js                   # Pengendali filter, switcher bahasa, denah SVG, drawer & form demo
│   └── images/                       # Tepat 8 foto lokal (.jpg)
│       ├── 01-hero-residence.jpg
│       ├── 02-interior-living.jpg
│       ├── 03-urban-apartment.jpg
│       ├── 04-commercial-space.jpg
│       ├── 05-masterplan-district.jpg
│       ├── 06-kitchen-limestone.jpg
│       ├── 07-courtyard-louvers.jpg
│       └── 08-garden-window.jpg
├── favicon.svg                       # Monogram geometris TH
├── robots.txt                        # Konfigurasi crawler (domain placeholder)
├── sitemap.xml                       # Peta situs 6 halaman (domain placeholder)
├── README.md                         # Ringkasan paket ini
├── README_PANDUAN_PENGGANTIAN.md     # Panduan rinci penggantian teks, foto & SEO verbatim
├── README_TEKNIS.md                  # Arsitektur teknis, dependensi & cara deploy
├── KONFIGURASI_DAN_INTEGRASI.md      # Integrasi WhatsApp, peta, analitik & formulir
└── CHECKLIST_SEBELUM_PUBLIKASI.md    # Daftar periksa sebelum go-live
```

## Ringkasan Kuota & Fitur Utama

- **Jumlah halaman HTML:** Tepat **6 halaman** terpisah.
- **Jumlah foto lokal:** Tepat **8 file `.jpg`** di `assets/images/` (tanpa URL gambar eksternal).
- **Bilingual (`ID | EN`):** Bahasa Indonesia sebagai default, tersimpan di `localStorage` (`titik_huni_lang`).
- **Katalog Interaktif:** Filter berdasarkan **tipe properti** (Rumah, Apartemen, Tanah, Komersial) sekaligus **lokasi kawasan** (Jakarta Selatan, BSD / Tangsel, Sentul / Bogor).
- **Detail Properti Dinamis:** Berpindah unit melalui tombol switcher maupun parameter URL `?property=...`.
- **Formulir Konsultasi Demo:** Berjalan di sisi frontend (validasi input + rangkuman siap kirim ke WhatsApp demo, tanpa backend server).
- **Denah SVG Ilustratif:** 4 tipe unit (`Tipe 120`, `Tipe 185`, `Tipe 240`, `Suite 92`) dengan tab interaktif dan tabel perbandingan.

## Catatan Data Demo

Seluruh nama proyek/listing, harga indikatif, nomor telepon (`+62 813-9876-5432`), email (`halo@titikhuni.example`), domain (`https://www.titikhuni.example`), alamat (`Jl. Dharmawangsa Raya No. 22, Jakarta Selatan`), status legalitas, persentase progres, serta gambar `07-courtyard-louvers.jpg` / `08-garden-window.jpg` (crop detail arsitektural) bersifat **demo ilustratif**. Ikuti `README_PANDUAN_PENGGANTIAN.md` dan `CHECKLIST_SEBELUM_PUBLIKASI.md` sebelum publikasi resmi.
