# Dokumentasi Teknis — Morae Residence

Panduan teknis struktur proyek, teknologi, cara menjalankan lokal, dan cara publikasi untuk website statis multipage **Morae Residence** (D051 — Paket Business Web Proficient).

---

## 1. Struktur Folder & File Aktual (Siap ZIP)

```text
MORAE_RESIDENCE_WEBSITE/
├── index.html                        # Halaman 01: Beranda Hotel
├── pages/
│   ├── tentang.html                  # Halaman 02: Tentang Hotel
│   ├── tipe-kamar.html               # Halaman 03: Tipe Kamar & Filter
│   ├── detail-kamar.html             # Halaman 04: Detail Kamar & Form Demo
│   ├── fasilitas.html                # Halaman 05: Fasilitas Hotel
│   ├── restoran.html                 # Halaman 06: Restoran & Dining
│   ├── paket.html                    # Halaman 07: Paket Menginap
│   └── pengalaman.html               # Halaman 08: Pengalaman, Kontak & Peta
├── assets/
│   ├── css/
│   │   └── style.css                 # Sistem desain D051 (moss, oat, espresso)
│   ├── js/
│   │   ├── translations.js           # Kamus bilingual ID/EN, config WA, kamar & menu
│   │   └── main.js                   # Interaksi navigasi, Lightbox, FAQ, filter, form
│   ├── images/
│   │   ├── 01-lobby-utama.webp
│   │   ├── 02-kamar-signature.webp
│   │   ├── 03-suite-eksekutif.webp
│   │   ├── 04-kolam-courtyard.webp
│   │   ├── 05-restoran-utama.webp
│   │   ├── 06-spa-sanctuary.webp
│   │   ├── 07-lounge-resepsionis.webp
│   │   ├── 08-detail-tempat-tidur.webp
│   │   ├── 09-sudut-baca-suite.webp
│   │   ├── 10-fasad-balkon-hotel.webp
│   │   ├── 11-bar-kopi-artisan.webp
│   │   └── 12-ruang-relaksasi.webp
│   └── icons/
│       └── botanical-mark.svg        # Siluet botani aksen dekoratif
├── favicon.svg                       # Favicon monogram Morae Residence
├── sitemap.xml                       # Peta situs XML untuk 8 halaman
├── robots.txt                        # Konfigurasi crawler mesin pencari
├── README_PANDUAN_PENGGANTIAN.md     # Panduan ganti konten, aset & SEO
├── README_TEKNIS.md                  # File ini
├── CHECKLIST_SEBELUM_PUBLIKASI.md    # Daftar periksa QA pra-rilis
└── KONFIGURASI_DAN_INTEGRASI.md      # Status layanan & integrasi eksternal
```

**Catatan jumlah aset:** tepat **8 file HTML** dan **12 file foto WebP** di `assets/images/`.

---

## 2. Teknologi & Dependensi

- **HTML5 semantik**: setiap halaman memiliki landmark `<header>`, `<nav>`, `<main>`, `<section>`, `<footer>`, satu `<h1>`, skip link aksesibilitas, dan breadcrumb.
- **CSS3 (`assets/css/style.css`)**: sistem desain *neo-brutalist luxury* dengan CSS custom properties (`--oat`, `--moss`, `--espresso`), grid responsif, organic cutout masks (`border-top-right-radius`), Lightbox, FAQ accordion, dan animasi *scroll-reveal* berbasis `transform` + `opacity` (menghormati `prefers-reduced-motion`).
- **Tailwind CSS via CDN**: dimuat melalui `<script src="https://cdn.tailwindcss.com"></script>`. Tata letak inti tetap utuh lewat `assets/css/style.css` apabila koneksi internet lambat/offline.
- **Google Fonts**: `Bricolage Grotesque` (judul) dan `Plus Jakarta Sans` (teks isi).
- **JavaScript murni (`ES6`, tanpa bundler)**: tidak memerlukan `npm install` maupun build step untuk versi statis yang diekstrak dari ZIP.

---

## 3. Cara Menjalankan Secara Lokal

1. Ekstrak folder `MORAE_RESIDENCE_WEBSITE/` ke komputer Anda.
2. **Opsi termudah:** klik dua kali `index.html` untuk membuka langsung di browser modern (Chrome, Edge, Safari, Firefox).
3. **Opsi server lokal (disarankan agar URL & `localStorage` optimal):**
   - Menggunakan ekstensi **Live Server** di VS Code, atau
   - Jalankan `python3 -m http.server 8080` di dalam folder `MORAE_RESIDENCE_WEBSITE/`, lalu buka `http://localhost:8080`.

---

## 4. Cara Publikasi (Static Hosting)

Unggah seluruh **isi folder** `MORAE_RESIDENCE_WEBSITE/` ke direktori publik hosting (misalnya `public_html` di cPanel, Netlify Drop, Cloudflare Pages, atau Vercel static). Pastikan:
- `index.html`, `favicon.svg`, `sitemap.xml`, `robots.txt`, folder `pages/`, dan folder `assets/` berada sejajar di root situs.
- Aktifkan HTTPS/SSL melalui panel hosting.
- Ganti seluruh placeholder `https://GANTI-DOMAIN-FINAL.com` sebelum mengirim `sitemap.xml` ke Google Search Console.

---

## 5. Batasan Teknis yang Diketahui

- Bahasa ID/EN berganti di sisi klien menggunakan `localStorage` (`morae_lang`) pada URL yang sama — tidak menghasilkan dua URL terpisah (`/id/` dan `/en/`).
- Formulir pertanyaan di `pages/detail-kamar.html` dan `pages/pengalaman.html` adalah validasi *frontend-only* yang menyusun pesan siap kirim ke WhatsApp (tidak menyimpan ke database maupun mengirim email server otomatis).
- Tidak tersedia dashboard admin, login pengguna, CMS, sistem booking otomatis, maupun payment gateway (di luar ruang lingkup paket Business Web Proficient).
