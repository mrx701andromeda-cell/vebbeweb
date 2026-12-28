# Panduan Teknis — Kos Tumbuh (D092)

## Struktur Folder Aktual (`KOS_TUMBUH_WEBSITE/`)
```text
KOS_TUMBUH_WEBSITE/
├── index.html
├── pages/
│   ├── tentang.html
│   ├── tipe-kamar.html
│   ├── detail-kamar.html
│   ├── fasilitas.html
│   ├── harga-sewa.html
│   ├── lokasi.html
│   ├── aturan.html
│   ├── galeri.html
│   └── ketersediaan.html
├── assets/
│   ├── css/
│   │   └── style.css
│   ├── js/
│   │   ├── data.js
│   │   ├── translations.js
│   │   └── main.js
│   └── images/
│       ├── 01-fasad-utama.jpg
│       ├── 02-kamar-studio.jpg
│       ├── 03-kamar-mandi-dalam.jpg
│       ├── 04-dapur-bersama.jpg
│       ├── 05-ruang-kerja-bersama.jpg
│       ├── 06-area-parkir-pergola.jpg
│       ├── 07-detail-meja-belajar.jpg
│       ├── 08-detail-balkon-bougenvil.jpg
│       ├── 09-detail-sudut-mandi.jpg
│       ├── 10-detail-sofa-pustaka.jpg
│       ├── 11-detail-konter-dapur.jpg
│       ├── 12-denah-lantai-kos.svg
│       ├── 13-peta-lokasi-akses.svg
│       └── 14-diagram-tipologi-kamar.svg
├── favicon.svg
├── robots.txt
├── sitemap.xml
├── README.md
├── README_PANDUAN_PENGGANTIAN.md
├── README_TEKNIS.md
├── KONFIGURASI_DAN_INTEGRASI.md
└── CHECKLIST_SEBELUM_PUBLIKASI.md
```

## Peran File Inti
- **`assets/css/style.css`:** Variabel warna `:root` (`--plum`, `--rose`, `--charcoal`), grid Swiss (`swiss-row`, `swiss-rail`), responsivitas desktop/tablet/HP, kapsul, Lightbox, tabel, form, footer, dan aturan `prefers-reduced-motion`.
- **`assets/js/data.js`:** Data terstruktur dwibahasa (`window.KT_DATA`) berisi profil kontak demo, 5 tipe kamar, daftar status unit (`unitsRoster`), katalog 14 aset galeri, 3 testimoni contoh, dan 5 FAQ.
- **`assets/js/translations.js`:** Kamus antarmuka lengkap Bahasa Indonesia (`id`) dan Bahasa Inggris (`en`) untuk `window.KT_I18N`.
- **`assets/js/main.js`:** Pengendali interaksi: pengalih bahasa (`localStorage` kunci `kt_lang`), navigasi dropdown & mobile drawer, reveal scroll, kartu kamar, filter tipe kamar, detail kamar + tabs + switcher `?id=...`, toggle harga & kalkulator estimasi sewa, galeri Lightbox keyboard, slider testimoni, akordeon FAQ, filter status unit, dan validasi formulir survei sisi klien.

## Dependensi Eksternal
- **Google Fonts:** `Archivo` (variable width `100..125`) dan `Plus Jakarta Sans` (dimuat lewat `<link>` di `<head>`). Jika dibuka offline total, browser akan memakai font fallback sans-serif sistem tanpa merusak tata letak.
- **Google Maps Embed (`pages/lokasi.html`):** iframe berbasis URL koordinat demo (memerlukan koneksi internet untuk menampilkan peta interaktif).
- Tidak ada Node.js, bundler, npm, maupun framework JS yang diperlukan untuk menjalankan website ini.

## Cara Menjalankan & Publikasi
- **Lokal:** buka `index.html` atau jalankan `python3 -m http.server 8080` di dalam folder `KOS_TUMBUH_WEBSITE/`.
- **Hosting Statis (Netlify, Vercel Static, Cloudflare Pages, cPanel `public_html`):** unggah seluruh isi folder `KOS_TUMBUH_WEBSITE/` sehingga `index.html` berada tepat di root direktori publik. Pastikan HTTPS/SSL aktif.

## Batasan Teknis
- Perubahan bahasa ID/EN bekerja di sisi klien pada URL yang sama; jangan mengklaim dua versi bahasa diindeks sebagai URL terpisah oleh mesin pencari tanpa membuat folder `/en/` tersendiri.
- Formulir survei tidak menyimpan data ke database; konfirmasi dikirim oleh pengguna sendiri melalui aplikasi WhatsApp.
