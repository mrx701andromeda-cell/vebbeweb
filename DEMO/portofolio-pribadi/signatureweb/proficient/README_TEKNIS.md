# README TEKNIS — Rafi Wiratama

## 1. Struktur Folder Aktual
```text
RAFI_WIRATAMA_WEBSITE/
├── index.html                         # 01. Beranda Personal
├── pages/
│   ├── tentang.html                   # 02. Tentang Saya
│   ├── keahlian.html                  # 03. Keahlian & Kompetensi
│   ├── layanan.html                   # 04. Layanan Profesional
│   ├── portofolio.html                # 05. Portofolio Proyek (Filter + Lightbox)
│   ├── studi-kasus.html               # 06. Detail Studi Kasus (Tabs)
│   ├── pengalaman.html                # 07. Pengalaman Kerja (Timeline)
│   ├── pendidikan.html                # 08. Pendidikan & Sertifikasi
│   ├── proses-kerja.html              # 09. Proses Kerja (5 Tahap)
│   └── klien-kolaborasi.html          # 10. Klien & Kolaborasi (Form Demo + Maps)
├── assets/
│   ├── css/
│   │   └── style.css                  # Sistem desain D094 (Cream, Clay, Deep Teal)
│   ├── js/
│   │   ├── translations.js            # Kamus bilingual lengkap ID & EN
│   │   └── main.js                    # Interaksi frontend & pengalih bahasa
│   ├── images/
│   │   └── foto-01 ... foto-14.webp   # Tepat 14 aset foto WebP teroptimasi (924KB total)
│   ├── icons/
│   │   └── mark-rw.svg                # Monogram lengkung RW
│   └── fonts/                         # Kosong (menggunakan Google Fonts + fallback lokal)
├── favicon.svg
├── robots.txt
├── sitemap.xml
├── README.md
├── README_PANDUAN_PENGGANTIAN.md
├── README_TEKNIS.md
├── KONFIGURASI_DAN_INTEGRASI.md
└── CHECKLIST_SEBELUM_PUBLIKASI.md
```

## 2. Teknologi & Dependensi Eksternal
- **HTML5 semantik**, **CSS3** (Custom Properties, CSS Grid, Flexbox, `clip-path`, `prefers-reduced-motion`), **JavaScript ES6+ murni** (tanpa framework, tanpa bundler, tanpa `node_modules`).
- **Google Fonts**: `Cormorant Garamond` (headline serif editorial) dan `Manrope` (antarmuka & paragraf). Jika akses internet terputus, browser otomatis beralih ke fallback sistem (`Georgia` / `-apple-system`).
- **Google Maps Embed**: digunakan melalui `<iframe>` pada `pages/tentang.html` dan `pages/klien-kolaborasi.html`.

## 3. Lokasi Konten & Sistem Bilingual
- Seluruh teks default Bahasa Indonesia ada langsung di dalam file `.html` (ramah SEO & zero-flash).
- Pasangan teks **ID / EN** berada di `assets/js/translations.js` dalam objek global `window.RW_TRANSLATIONS`.
- Atribut penghubung di HTML: `data-i18n`, `data-i18n-placeholder`, `data-i18n-alt`, `data-i18n-aria`.
- Pilihan bahasa pengunjung disimpan di `localStorage` dengan kunci `rafi_wiratama_lang` (default: `'id'`).

## 4. Optimasi & Cara Publikasi
- Semua foto sudah berformat **WebP** dengan total ukuran kurang dari 1 MB untuk 14 foto.
- Seluruh gambar bawah lipatan menggunakan `loading="lazy"` serta atribut `width` dan `height` eksplisit untuk mencegah pergeseran tata letak (CLS).
- **Publikasi:** cukup unggah isi folder `RAFI_WIRATAMA_WEBSITE/` ke root hosting statis (Netlify, Vercel, Cloudflare Pages, GitHub Pages, atau cPanel `public_html`). Tidak diperlukan langkah build.

## 5. Batasan Teknis
- Formulir kontak di `pages/klien-kolaborasi.html` berjalan di sisi klien saja (validasi + ringkasan konfirmasi demo) dan belum mengirim pesan ke email atau database.
- Terjemahan bilingual bekerja di sisi klien pada URL yang sama; bila diperlukan pengindeksan Google terpisah untuk ID dan EN, arsitektur hosting harus dipisahkan menjadi subfolder `/id/` dan `/en/`.
