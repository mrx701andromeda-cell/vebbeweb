# Naya Larasati — Website Portofolio Pribadi (D106 · Signature Web Professional)

Website statis multipage berbahasa **Indonesia (default)** dan **Inggris (EN)** untuk portofolio pribadi **Naya Larasati** (Brand & Digital Product Designer, Jakarta). Seluruh halaman dibangun dengan HTML5, CSS3 murni (tema **Organic Biophilic — Cobalt `#1D4ED8`, Cloud White `#F7F9FC`, Graphite `#181C23`**, font `Manrope`), serta JavaScript vanilla tanpa framework build.

## Ringkasan Paket
- **Kode Demo / Paket:** D106 · Signature Web Professional
- **Total Halaman HTML:** 12 halaman (`index.html` + 11 halaman di `pages/`)
- **Total Foto Lokal:** 18 file `.webp` unik di `assets/images/` (seluruhnya tampil di website)
- **Bahasa:** Dwi-bahasa penuh **ID / EN** offline-ready lewat `assets/js/translations.js` + `localStorage` (`naya_larasati_lang`), tanpa Google Translate
- **Data Demonstrasi:** Domain `nayalarasati-demo.example`, nomor WhatsApp `+62 812-0106-2026`, email `halo@nayalarasati-demo.example`, alamat `Jl. Kemang Raya No. 14, Jakarta Selatan 12730`, daftar klien, sertifikasi, dan testimoni merupakan **data demo** yang siap Anda ganti.

## Struktur Folder Asli
```text
Naya_Larasati_WEBSITE/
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
│   ├── tentang.html
│   ├── keahlian.html
│   ├── layanan.html
│   ├── portofolio.html
│   ├── studi-kasus.html
│   ├── pengalaman.html
│   ├── pendidikan.html
│   ├── proses.html
│   ├── klien.html
│   ├── galeri.html
│   └── testimoni.html
└── assets/
    ├── css/
    │   └── style.css
    ├── js/
    │   ├── translations.js
    │   └── main.js
    └── images/  (18 file .webp unik)
```

## Cara Menjalankan Secara Lokal
1. Ekstrak file ZIP hingga muncul folder `Naya_Larasati_WEBSITE/`.
2. Buka `index.html` langsung di browser, **atau** jalankan server lokal agar navigasi dan `localStorage` bekerja konsisten:
   - VS Code Live Server → klik kanan `index.html` → *Open with Live Server*, atau
   - Terminal: `python3 -m http.server 8000` di dalam folder `Naya_Larasati_WEBSITE/`.
3. Akses `http://localhost:8000/`.

## Panduan Lanjutan
- `README_PANDUAN_PENGGANTIAN.md` — panduan lengkap mengganti SEO tiap file HTML (dengan potongan kode asli & pengganti), teks ID/EN, 18 foto, kontak, dan navigasi.
- `README_TEKNIS.md` — arsitektur CSS/JS, sistem tema warna, komponen interaktif, dan dukungan browser.
- `KONFIGURASI_DAN_INTEGRASI.md` — cara mengganti domain, Google Maps, WhatsApp, serta menghubungkan formulir brief demo ke backend/email nyata.
- `CHECKLIST_SEBELUM_PUBLIKASI.md` — daftar periksa pra-rilis ke hosting/domain produksi.
