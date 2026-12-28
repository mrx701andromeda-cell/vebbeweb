# Kalyana Retreat — Paket Website Statis (VEBBEWEB D042)

Paket situs web statis murni (**HTML, CSS, JavaScript**) untuk demo portofolio **Kalyana Retreat** (kategori: *Villa*, paket: *Business Web Basic*). Seluruh data alamat, tarif, nomor WhatsApp, surel, akun media sosial, dan titik peta merupakan data contoh demonstrasi.

## Ringkasan Paket
- **Nama Brand:** Kalyana Retreat
- **Jumlah Halaman HTML:** 6 file HTML terpisah (`index.html` + 5 halaman di folder `pages/`)
- **Jumlah Aset Foto:** 8 file JPG lokal di `assets/images/` (batas resmi paket: **maksimal 8 foto**, tanpa foto tambahan)
- **Bahasa:** Dwibahasa **ID (default)** / **EN** dengan penyimpanan pilihan di `localStorage` (`kalyana_retreat_lang`) tanpa Google Translate
- **Framework/Build Tool:** Tidak ada — murni statis, siap diunggah ke hosting statis apa pun

## Struktur Folder
```text
KALYANA_RETREAT_WEBSITE/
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
│   ├── tipe-villa.html
│   ├── detail-unit.html
│   ├── fasilitas.html
│   └── pengalaman.html
└── assets/
    ├── css/
    │   └── style.css
    ├── js/
    │   ├── translations.js
    │   └── main.js
    └── images/
        ├── 01-villa-kolam-utama.jpg
        ├── 02-kamar-utama-suite.jpg
        ├── 03-paviliun-keluarga-dapur.jpg
        ├── 04-kamar-mandi-batu-taman.jpg
        ├── 05-taman-refleksi-senja.jpg
        ├── 06-sarapan-tepi-kolam.jpg
        ├── 07-detail-teras-santai.jpg
        └── 08-detail-dapur-minimalis.jpg
```

## Cara Menjalankan di Komputer Lokal
1. Ekstrak file ZIP sehingga muncul satu folder `KALYANA_RETREAT_WEBSITE/`.
2. Buka `index.html` langsung di peramban (Chrome/Firefox/Safari/Edge), **atau** jalankan server lokal sederhana agar URL relatif & `localStorage` berjalan optimal:
   - Python: `python3 -m http.server 8080` di dalam folder `KALYANA_RETREAT_WEBSITE/`, lalu buka `http://localhost:8080`.
   - VS Code: gunakan ekstensi *Live Server* pada `index.html`.

## Urutan Membaca Dokumentasi
1. `README_PANDUAN_PENGGANTIAN.md` — panduan lengkap mengganti teks, foto, kontak, tarif, serta **kode SEO HTML siap salin (sebelum/sesudah)** di setiap halaman.
2. `KONFIGURASI_DAN_INTEGRASI.md` — pengaturan WhatsApp, Google Maps, media sosial, domain, serta batasan formulir demo.
3. `README_TEKNIS.md` — arsitektur CSS/JS, sistem dwibahasa, responsivitas, dan performa.
4. `CHECKLIST_SEBELUM_PUBLIKASI.md` — daftar periksa akhir sebelum situs dipublikasikan ke domain resmi klien.
