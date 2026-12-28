# Teras Kreasi — Website Profil Perusahaan (Signature Web Proficient · D085)

Website statis multi-halaman bilingual (**Bahasa Indonesia** sebagai default & **English**) yang dirancang khusus untuk **Teras Kreasi** menggunakan bahasa visual *Warm Contemporary Craft* (palet *deep forest* `#1B3529`, *limestone* `#F3EFE7`, dan *muted copper* `#A66A46`, tipografi *Fraunces* + *Plus Jakarta Sans*, serta motif pembagi kurva dan panah penunjuk).

## Ringkasan Paket & Kuota
- **Jumlah halaman HTML**: tepat **10 halaman** (`index.html` + 9 file di `pages/`).
- **Jumlah foto lokal**: tepat **14 foto** di `assets/images/` (seluruh 14 foto aktif dipakai, tanpa URL eksternal yang rapuh).
- **Sistem bahasa**: kamus lengkap `ID` dan `EN` (411 pasangan kunci di `assets/js/translations.js`) dengan penyimpanan `localStorage` lintas halaman.
- **Tanpa dependensi build**: langsung bisa dibuka di browser atau diunggah ke hosting statis apa pun.

## Peta Struktur Folder
```text
TerasKreasi_WEBSITE/
├── index.html                        # 01. Beranda Perusahaan
├── pages/
│   ├── profil-sejarah.html           # 02. Profil & Sejarah
│   ├── tim-manajemen.html            # 03. Tim & Manajemen
│   ├── layanan-utama.html            # 04. Layanan Utama & Skema Kerja
│   ├── detail-layanan.html           # 05. Detail Layanan & Proses Kerja
│   ├── solusi-industri.html          # 06. Solusi Industri (Filter Sektor)
│   ├── keunggulan-standar.html       # 07. Keunggulan & Standar Mutu
│   ├── portofolio-proyek.html        # 08. Portofolio & Proyek (Filter + Lightbox)
│   ├── studi-kasus.html              # 09. Studi Kasus (Tabs Interaktif)
│   └── klien-mitra.html              # 10. Klien, Mitra, FAQ, Peta & Form Demo
├── assets/
│   ├── css/style.css                 # Sistem desain D085 responsif
│   ├── js/
│   │   ├── translations.js           # Kamus ID/EN lengkap (411 kunci)
│   │   └── main.js                   # Interaksi navigasi, slider, filter, lightbox, form
│   └── images/                       # 14 foto lokal terkurasi
├── sitemap.xml                       # Peta situs untuk 10 URL halaman
├── robots.txt                        # Pengaturan crawler mesin pencari
├── favicon.svg                       # Ikon monogram lengkung Teras Kreasi
├── README.md                         # Ringkasan proyek ini
├── README_PANDUAN_PENGGANTIAN.md     # Panduan ganti konten & kode SEO asli per halaman
├── README_TEKNIS.md                  # Dokumentasi teknis arsitektur & deployment
├── KONFIGURASI_DAN_INTEGRASI.md      # Status fitur & daftar layanan pihak ketiga
└── CHECKLIST_SEBELUM_PUBLIKASI.md    # Checklist QA akhir sebelum peluncuran
```

## Pemetaan Menu Navigasi (5 Menu Utama -> 10 Halaman)
| Menu Utama | Sub-menu / Tautan | File Aktual |
|---|---|---|
| Beranda | Langsung | `index.html` |
| Profil | Profil & Sejarah | `pages/profil-sejarah.html` |
| Profil | Tim & Manajemen | `pages/tim-manajemen.html` |
| Profil | Keunggulan & Standar | `pages/keunggulan-standar.html` |
| Layanan | Layanan Utama | `pages/layanan-utama.html` |
| Layanan | Detail Layanan | `pages/detail-layanan.html` |
| Layanan | Solusi Industri | `pages/solusi-industri.html` |
| Karya | Portofolio & Proyek | `pages/portofolio-proyek.html` |
| Karya | Studi Kasus | `pages/studi-kasus.html` |
| Klien & Mitra | Langsung | `pages/klien-mitra.html` |

## Cara Menjalankan Secara Lokal
1. Ekstrak file ZIP sehingga terbentuk folder `TerasKreasi_WEBSITE/`.
2. Klik ganda `index.html` untuk melihat langsung di browser modern (Chrome, Edge, Firefox, Safari), **atau** jalankan server lokal sederhana agar pengujian navigasi dan `localStorage` optimal:
   - VS Code: gunakan ekstensi **Live Server**, klik kanan `index.html` → *Open with Live Server*.
   - Python: jalankan `python3 -m http.server 8080` di dalam folder `TerasKreasi_WEBSITE/`, lalu buka `http://localhost:8080`.

## Catatan Fitur Demo vs Backend
- **Berfungsi penuh di frontend**: navigasi multi-halaman, menu dropdown & drawer mobile, pengalih bahasa `ID / EN` persisten, tabs layanan & studi kasus, filter sektor & portofolio, galeri Lightbox layar penuh, slider testimoni, akordeon FAQ, scroll reveal, tombol kembali ke atas, dan tautan WhatsApp pre-filled.
- **Simulasi frontend (belum terhubung server)**: formulir konsultasi pada `pages/klien-mitra.html` hanya memvalidasi input dan menampilkan konfirmasi lokal di browser. Pengiriman email otomatis memerlukan integrasi backend atau layanan pihak ketiga (lihat `KONFIGURASI_DAN_INTEGRASI.md`).

## Sumber & Catatan Lisensi Foto (14 File)
- `01-hero-studio.jpg` s/d `06-proyek-galeri.jpg`: aset editorial orisinal yang dihasilkan khusus untuk demo Teras Kreasi.
- `07-tim-direktur.jpg` (Pexels ID 31268612), `08-tim-desainer.jpg` (Pexels ID 26953095), `09-tim-manajemen.jpg` (Pexels ID 40268639), `10-tim-kolaborasi.jpg` (Pexels ID 23496705), `11-proyek-paviliun.jpg` (Pexels ID 19977288), `12-proyek-residensial.jpg` (Pexels ID 41389810), `14-kantor-teras.jpg` (Pexels ID 40374043): diunduh lokal dari Pexels; periksa kembali ketentuan penggunaan komersial bila digunakan di luar demo.
- `13-proyek-perpustakaan.jpg`: diunduh lokal dari Wikimedia Commons (*Interior of the library at Amantaka luxury Resort & Hotel in Luang Prabang Laos.jpg*); wajib mengganti dengan foto proyek asli pelanggan sebelum publikasi komersial.
