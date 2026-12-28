# Serat Studio — Website Statis Laundry & Perawatan Pakaian (D083)

Paket situs web statis murni (**HTML, CSS, JavaScript**) untuk kategori **Laundry & Perawatan Pakaian** (`Signature Web Basic`). Dirancang tanpa bundler, tanpa framework JS, dan siap diunggah ke hosting statis maupun dibuka langsung di browser.

## Ringkasan Paket
- **Jumlah halaman HTML:** 8 halaman terpisah (`index.html` + 7 halaman di `pages/`).
- **Jumlah foto lokal:** tepat 10 file JPG di `assets/images/`.
- **Bahasa:** Bilingual **Bahasa Indonesia (default)** dan **English** dengan penyimpanan pilihan di `localStorage` (`serat_lang`).
- **Arah visual:** Glacier White `#F4F7F8`, Slate `#1F2B33`, Electric Lime `#C8F135`, tipografi `Syne` + `Plus Jakarta Sans` + `IBM Plex Mono`, panel kaca buram (`backdrop-filter: blur(18px)`), header pil mengambang, dan tata letak dua kolom dengan *sticky left rail*.

## Struktur Folder
```text
SERAT_STUDIO_WEBSITE/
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
│   ├── layanan.html
│   ├── detail-perawatan.html
│   ├── harga.html
│   ├── alur.html
│   ├── jemput.html
│   └── standar.html
└── assets/
    ├── css/style.css
    ├── js/translations.js
    ├── js/main.js
    ├── images/ (10 foto lokal JPG)
    ├── icons/
    └── fonts/
```

## Catatan Data Demo
Seluruh harga, nomor WhatsApp (`6281300000083`), email (`halo@seratstudio.example`), alamat (`Jl. Senopati No. 42, Jakarta Selatan`), jadwal kurir, dan domain (`https://GANTI_DENGAN_DOMAIN_FINAL`) merupakan **data contoh demo**. Formulir penjemputan hanya melakukan validasi sisi klien dan membuat ringkasan untuk diteruskan ke WhatsApp (tanpa backend/database).
