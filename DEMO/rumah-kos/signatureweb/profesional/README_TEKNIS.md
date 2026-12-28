# README Teknis — Kost Pendar (D104)

## Peta Struktur Folder Aktual
```text
Kost_Pendar_WEBSITE/
├── index.html                    # 01. Beranda Kos
├── pages/
│   ├── tentang.html              # 02. Tentang Hunian
│   ├── tipe-kamar.html           # 03. Tipe Kamar (Filter & Tabel)
│   ├── detail-kamar.html         # 04. Detail Kamar (Tabs)
│   ├── fasilitas.html            # 05. Fasilitas Bersama (Filter)
│   ├── harga.html                # 06. Harga & Periode Sewa (Tabs Bulanan/Tahunan)
│   ├── lokasi.html               # 07. Lokasi & Lingkungan (Google Maps)
│   ├── aturan.html               # 08. Aturan Penghuni
│   ├── galeri.html               # 09. Galeri 18 Foto (Filter + Lightbox)
│   ├── ketersediaan.html         # 10. Ketersediaan Kamar (Form Konfirmasi Demo)
│   ├── testimoni.html            # 11. Testimoni Penghuni (Slider + Grid)
│   └── panduan.html              # 12. Panduan Tinggal (Timeline + FAQ)
├── assets/
│   ├── css/style.css             # Sistem desain rail vertikal (Slate, Glacier, Lime)
│   ├── js/translations.js        # Kamus ID (default) & EN
│   ├── js/main.js                # Mesin interaktif frontend
│   ├── icons/monogram.svg        # Monogram vektor KP
│   └── images/                   # Tepat 18 foto lokal
├── favicon.svg
├── sitemap.xml
├── robots.txt
├── README.md
├── README_PANDUAN_PENGGANTIAN.md
├── README_TEKNIS.md
├── CHECKLIST_SEBELUM_PUBLIKASI.md
└── KONFIGURASI_DAN_INTEGRASI.md
```

## Teknologi & Cara Menjalankan
- HTML5 semantik, CSS3 (Custom Properties, Grid, Flexbox), Vanilla JS ES6+. Tanpa build tool.
- Font CDN Google Fonts: `Cormorant Garamond`, `Plus Jakarta Sans`, `JetBrains Mono`.
- Ekstrak ZIP → buka `index.html` atau jalankan `python3 -m http.server 8080` di dalam `Kost_Pendar_WEBSITE/`.
- Untuk publikasi, unggah isi `Kost_Pendar_WEBSITE/` ke root publik hosting (`public_html` / Netlify / Cloudflare Pages).
