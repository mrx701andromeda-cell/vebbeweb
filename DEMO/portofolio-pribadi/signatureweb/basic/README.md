# Mira Anindya — Portofolio Pribadi (D082 · Signature Web Basic)

Website portofolio pribadi **HTML5, CSS3, dan JavaScript statis murni** (tanpa framework/bundler wajib saat dijalankan) dengan bahasa visual *quiet luxury*, palet **Warm Oat / Espresso / Moss Green**, monogram geometris **MA**, dan sistem bilingual penuh **Indonesia (default) / English**.

## Struktur Folder

```text
Mira_Anindya_WEBSITE/
├── index.html                        # 01. Beranda Personal
├── pages/
│   ├── tentang.html                  # 02. Tentang Saya
│   ├── keahlian.html                 # 03. Keahlian & Kompetensi
│   ├── layanan.html                  # 04. Layanan Profesional (+ Form & Peta)
│   ├── portofolio.html               # 05. Portofolio Proyek (+ Filter & Galeri Lightbox)
│   ├── studi-kasus.html              # 06. Detail Studi Kasus (?project=slug)
│   ├── pengalaman.html               # 07. Pengalaman Kerja
│   └── pendidikan.html               # 08. Pendidikan & Sertifikasi
├── assets/
│   ├── css/style.css                 # Sistem desain & responsivitas
│   ├── js/
│   │   ├── data.js                   # Konfigurasi, manifest 10 foto, 4 studi kasus, helper murni
│   │   ├── translations.js           # Kamus lengkap bilingual ID / EN
│   │   └── main.js                   # Interaksi UI, filter, Lightbox, switch bahasa, form demo
│   ├── icons/logo-mark.svg           # Monogram geometris MA
│   └── images/                       # Tepat 10 foto lokal JPG teroptimasi
├── favicon.svg
├── sitemap.xml
├── robots.txt
├── README.md
├── README_PANDUAN_PENGGANTIAN.md     # Panduan penggantian lengkap + kode HTML SEO asli
├── README_TEKNIS.md
├── KONFIGURASI_DAN_INTEGRASI.md
└── CHECKLIST_SEBELUM_PUBLIKASI.md
```

## Pemetaan Menu Utama (Maksimal 6 Menu)

| Menu Header | File Tujuan |
|---|---|
| Beranda | `index.html` |
| Tentang | `pages/tentang.html` |
| Keahlian | `pages/keahlian.html` |
| Layanan | `pages/layanan.html` |
| Portofolio | `pages/portofolio.html` |
| Pengalaman | `pages/pengalaman.html` |

Halaman `pages/studi-kasus.html` dan `pages/pendidikan.html` dapat diakses melalui kartu proyek, tautan internal halaman, drawer menu seluler, dan footer.

## Fitur yang Berfungsi (Frontend Murni)

- **Multi-page 8 halaman terpisah** dengan active navigation underline.
- **Bilingual ID (default) / EN** tersimpan di `localStorage` (`mira_anindya_lang`), mencakup seluruh teks UI, judul tab `<title>`, meta description, label formulir, `<option>` select, filter, modal Lightbox, dan draf WhatsApp.
- **Portofolio interaktif** dengan filter kategori (`Semua`, `Identitas & Kemasan`, `Editorial & Cetak`, `Sistem Digital`).
- **Detail Studi Kasus dinamis** dengan switcher `?project=<slug>` untuk 4 proyek demo.
- **Galeri 10 foto + Lightbox modal** mendukung tombol panah, klik backdrop, dan keyboard (`Esc`, `ArrowLeft`, `ArrowRight`).
- **Accordion FAQ** di halaman Layanan.
- **Formulir diskusi proyek (demo sisi klien)**: validasi input, menampilkan ringkasan lokal, dan menyiapkan tautan draf WhatsApp (`wa.me`) — **tidak menyimpan ke database/backend**.
- **Embed Google Maps** (lokasi demo Kemang Timur, Jakarta Selatan).
- **Sticky header, drawer menu seluler, tombol WhatsApp mengambang, scroll reveal, dan tombol kembali ke atas.**

## Fitur yang Memerlukan Layanan Eksternal / Belum Termasuk

- Pengiriman email otomatis formulir dan penyimpanan database (memerlukan Formspree/EmailJS/backend).
- CMS, login admin, blog dinamis, booking otomatis, dan payment gateway.
- Indexing terpisah dua bahasa (URL `hreflang` penuh), karena implementasi demo mengganti teks secara client-side pada URL yang sama.

## Cara Menjalankan Secara Lokal

1. Ekstrak folder `Mira_Anindya_WEBSITE/` ke komputer Anda.
2. Buka `index.html` langsung di browser modern **atau** jalankan server lokal ringan agar seluruh path/parameter query bekerja optimal:
   - Python: `python3 -m http.server 8080` di dalam folder `Mira_Anindya_WEBSITE/`, lalu buka `http://localhost:8080`.
   - Node.js: `npx serve .` di dalam folder `Mira_Anindya_WEBSITE/`.

> **Catatan Data Demo:** Seluruh nomor kontak, alamat, perusahaan, riwayat pelatihan, proyek studi kasus, dan hasil ilustratif di situs ini adalah **data demo** untuk keperluan pratinjau portofolio. Wajib diganti dengan data asli pemilik sebelum publikasi.
