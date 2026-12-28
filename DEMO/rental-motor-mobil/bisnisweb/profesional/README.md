# Arah Mobility — Website Rental Mobil (Business Web Professional)

Website demo **murni statis (HTML5, CSS3, JavaScript)** untuk brand **Arah Mobility** dengan fokus eksklusif **rental mobil / kendaraan roda empat saja** (tanpa motor), lengkap dengan dukungan dua bahasa (**Bahasa Indonesia** default & **English**) via `localStorage`.

## 1. Karakter Desain (D064)
- **Gaya visual:** Neo-brutalist digital otomotif bergaya arsitektural (sudut tajam, blok geometris tegas, bayangan offset).
- **Palet warna:** Deep Forest (`#0F241C`), Limestone (`#ECE9E1`), dan Muted Copper (`#B8734A`).
- **Tipografi:** `Syne` (display heading), `DM Sans` (UI & paragraf), dan `IBM Plex Mono` (label contact-sheet, spesifikasi & tabel).
- **Motif identitas:** Photo contact-sheet framing & caption strips.

## 2. Struktur Folder Aktual
```text
Arah_Mobility_WEBSITE/
├── index.html                        # 01. Beranda Rental
├── pages/
│   ├── tentang-rental.html           # 02. Tentang Rental
│   ├── katalog-mobil.html            # 03. Katalog Mobil
│   ├── detail-mobil.html             # 04. Detail Mobil
│   ├── paket-sewa.html               # 05. Paket Sewa
│   ├── syarat-penyewaan.html         # 06. Syarat Penyewaan
│   ├── antar-jemput.html             # 07. Layanan Antar-Jemput
│   ├── panduan-penyewaan.html        # 08. Panduan Penyewaan
│   ├── asuransi-keamanan.html        # 09. Asuransi & Keamanan
│   └── area-layanan.html             # 10. Area Layanan (+ Testimoni, FAQ, Form & Maps)
├── assets/
│   ├── css/style.css                 # Sistem desain D064
│   ├── js/main.js                    # Interaksi frontend & bilingual
│   ├── js/translations.js            # Kamus ID / EN lengkap
│   ├── images/                       # Tepat 14 aset visual (6 foto JPG + 8 diagram SVG)
│   └── icons/                        # Cadangan ikon lokal
├── sitemap.xml
├── robots.txt
├── favicon.svg
├── README.md
├── README_PANDUAN_PENGGANTIAN.md
├── README_TEKNIS.md
├── KONFIGURASI_DAN_INTEGRASI.md
└── CHECKLIST_SEBELUM_PUBLIKASI.md
```

## 3. Cara Menjalankan Demo Secara Lokal
1. Ekstrak `064_Arah_Mobility_WEBSITE_FINAL.zip`.
2. Klik dua kali `index.html` atau jalankan server statis lokal dari dalam folder `Arah_Mobility_WEBSITE/`:
   ```bash
   python3 -m http.server 8000
   ```
   Lalu buka `http://localhost:8000/`.

## 4. Ringkasan Aset Visual (Tepat 14 File)
- **6 Foto Editorial Otomotif (`.jpg`):** `am-01-hero-suv.jpg`, `am-02-interior-cabin.jpg`, `am-03-sedan-executive.jpg`, `am-04-mpv-family.jpg`, `am-05-ev-hatchback.jpg`, `am-06-chauffeur-handover.jpg`.
- **8 Plate Diagram Arsitektural (`.svg`):** `am-07` s.d. `am-14` (dimensi kelas, paket sewa, syarat SIM A, zona antar-jemput, alur 5 langkah, proteksi asuransi, inspeksi 12 titik, peta koridor layanan).

## 5. Pengemasan ZIP Lokal
```bash
zip -r 064_Arah_Mobility_WEBSITE_FINAL.zip Arah_Mobility_WEBSITE -x "*.DS_Store" "*__MACOSX*"
```
