# Kost Senandika — Website Statis Multipage (D044)

Website statis murni (**HTML5, CSS3, Vanilla JavaScript**) untuk kategori **Rumah Kos** — paket **Business Web Basic (D044)**. Siap dijalankan langsung di browser maupun di-host di layanan web statis tanpa bundler atau framework tambahan.

## Struktur Folder Proyek

```text
KOST_SENANDIKA_WEBSITE/
├── index.html                        # 01. Beranda Kos (termasuk JSON-LD LodgingBusiness)
├── favicon.svg                       # Monogram KS (zaitun gelap, terakota, pasir)
├── robots.txt                        # Petunjuk crawler & referensi sitemap
├── sitemap.xml                       # Peta situs untuk 6 halaman HTML
├── README.md                         # Ringkasan proyek ini
├── README_PANDUAN_PENGGANTIAN.md     # Panduan penggantian foto, data, dan SEO eksak
├── README_TEKNIS.md                  # Catatan arsitektur CSS/JS & performa
├── KONFIGURASI_DAN_INTEGRASI.md      # Panduan WA, Maps, formulir backend, analytics
├── CHECKLIST_SEBELUM_PUBLIKASI.md    # Daftar periksa sebelum go-live
├── pages/
│   ├── tentang.html                  # 02. Tentang Hunian
│   ├── tipe-kamar.html               # 03. Tipe Kamar (katalog + rail filter lengket)
│   ├── detail-kamar.html             # 04. Detail Kamar (?id=, galeri, estimator, form demo)
│   ├── fasilitas.html                # 05. Fasilitas Bersama
│   └── harga.html                    # 06. Harga & Periode Sewa (tabel, FAQ, peta, kontak demo)
└── assets/
    ├── css/style.css                 # Desain D044 (Terakota, Pasir, Zaitun Gelap)
    ├── js/translations.js            # Konfigurasi, data kamar, kamus dwibahasa ID/EN
    ├── js/main.js                    # Interaksi filter, switcher, FAQ, form demo, WA
    └── images/                       # 6 foto arsitektur & interior unik
        ├── facade-hero.jpg
        ├── kamar-deluxe.jpg
        ├── kamar-standar.jpg
        ├── kamar-mandi.jpg
        ├── dapur-bersama.jpg
        └── ruang-bersama-parkir.jpg
```

## Pemetaan 6 Halaman Utama

| No | Halaman | File | Fungsi Utama |
|---|---|---|---|
| 01 | Beranda Kos | `index.html` | Hero arsitektur, tarif mulai contoh, highlight lokasi, cuplikan tipe kamar & fasilitas |
| 02 | Tentang Hunian | `pages/tentang.html` | Filosofi hunian, tata tertib umum, keunggulan lokasi sekitar |
| 03 | Tipe Kamar | `pages/tipe-kamar.html` | Katalog 2 kolom dengan rail filter kategori, kapasitas, dan urutan tarif |
| 04 | Detail Kamar | `pages/detail-kamar.html` | Switcher `?id=`, galeri foto, spesifikasi lengkap, kalkulator estimasi awal, form survei demo |
| 05 | Fasilitas Bersama | `pages/fasilitas.html` | Galeri besar dapur, ruang bersama/parkir, kamar mandi, daftar fasilitas aktual |
| 06 | Harga & Periode Sewa | `pages/harga.html` | Tabel tarif bulanan/tahunan, deposit, biaya tambahan, FAQ, Google Maps embed, kontak demo |

## Catatan Jumlah Foto

Paket **D044** mencakup batas konservatif maksimal **8 foto**. Versi ini menyertakan **6 foto arsitektur & interior unik** yang dibuat khusus untuk Kost Senandika (aman di bawah batas 8 foto). Tersisa **2 slot foto opsional** apabila pengelola ingin menambahkan dokumentasi aktual tambahan (misalnya area laundry atau tampak parkir) melalui panduan di `README_PANDUAN_PENGGANTIAN.md`.

## Cara Menjalankan di Komputer Lokal

1. Ekstrak folder `KOST_SENANDIKA_WEBSITE/` dari file ZIP.
2. Buka folder menggunakan **VS Code** dan jalankan ekstensi **Live Server**, atau gunakan terminal:
   ```bash
   python3 -m http.server 8080
   ```
3. Buka browser ke `http://localhost:8080`.
4. Uji perpindahan bahasa **ID / EN**, filter di halaman **Tipe Kamar**, parameter `?id=studio-standar` di **Detail Kamar**, dan akordeon FAQ di **Harga & Kontak**.

## Catatan Penting Data Contoh

Alamat jalan, nomor WhatsApp (`+62 812-0000-0044`), email (`halo@kostsenandika-demo.example`), domain (`https://www.kostsenandika-demo.example`), titik Google Maps, serta nominal tarif pada versi ini adalah **data contoh** untuk keperluan pratinjau. Formulir survei dan kontak berjalan sebagai **simulasi sisi klien** tanpa server/database.
