# Dokumentasi Teknis — Ruang Milik (D103 Properti)

Website ini dibangun menggunakan **HTML5, CSS3, dan Vanilla JavaScript** tanpa framework, tanpa proses *build* (Webpack/Vite tidak diperlukan untuk menjalankan hasil akhir), dan tanpa backend server.

---

## 1. Struktur Folder & File Aktual (Total 42 File)

```text
Ruang_Milik_WEBSITE/
├── index.html                               (21.8 KB — Beranda + JSON-LD RealEstateAgent)
├── favicon.svg                              (413 B — Ikon denah geometris moss/oat)
├── sitemap.xml                              (2.0 KB — 12 URL halaman)
├── robots.txt                               (84 B — Izinkan indexing + tautan sitemap)
├── README.md
├── README_PANDUAN_PENGGANTIAN.md
├── README_TEKNIS.md
├── CHECKLIST_SEBELUM_PUBLIKASI.md
├── KONFIGURASI_DAN_INTEGRASI.md
├── assets/
│   ├── css/
│   │   └── style.css                        (32 KB — Sistem desain D103 Neo-Brutalist)
│   ├── icons/
│   │   └── logo-mark.svg                    (392 B — Monogram geometris merek)
│   ├── js/
│   │   ├── translations.js                  (73 KB — RM_CONFIG, 8 properti, 18 galeri, ID/EN)
│   │   └── main.js                          (28 KB — Logika UI, filter, KPR, Lightbox, form)
│   └── images/                              (Tepat 18 file JPG lokal, total ±4.1 MB)
│       ├── hero-courtyard-house.jpg         (1376x768 | 289 KB)
│       ├── prop-house-courtyard.jpg         (1200x896 | 212 KB)
│       ├── prop-house-corner.jpg            (1200x896 | 208 KB)
│       ├── prop-house-compact.jpg           (1200x896 | 293 KB)
│       ├── prop-apartment-tower.jpg         (1200x896 | 216 KB)
│       ├── prop-apartment-loft.jpg          (1200x896 | 173 KB)
│       ├── prop-land-estate.jpg             (1200x896 | 241 KB)
│       ├── prop-commercial-shophouse.jpg    (1200x896 | 191 KB)
│       ├── prop-commercial-studio.jpg       (1200x896 | 185 KB)
│       ├── int-living-room.jpg              (1200x896 | 202 KB)
│       ├── int-kitchen-dining.jpg           (1200x896 | 185 KB)
│       ├── int-master-bedroom.jpg           (1200x896 | 201 KB)
│       ├── fac-clubhouse-lounge.jpg         (1200x896 | 274 KB)
│       ├── fac-lap-pool.jpg                 (1200x896 | 254 KB)
│       ├── fac-garden-walkway.jpg           (1200x896 | 346 KB)
│       ├── fac-co-working-hall.jpg          (1200x896 | 229 KB)
│       ├── proj-site-progress.jpg           (1200x896 | 216 KB)
│       └── proj-model-maquette.jpg          (1200x896 | 188 KB)
└── pages/
    ├── profil.html
    ├── katalog-properti.html
    ├── detail-properti.html
    ├── proyek-kawasan.html
    ├── tipe-unit.html
    ├── fasilitas-lingkungan.html
    ├── skema-pembelian.html
    ├── galeri-visualisasi.html
    ├── lokasi-akses.html
    ├── portofolio-proyek.html
    └── panduan-pembeli.html
```

---

## 2. Sistem Visual & Token Desain (D103)

- **Arah Estetika**: Neo-brutalist digital dengan tata letak berbasis grid, bingkai foto contact-sheet (`RM-01` s.d. `RM-18`), sudut tajam `border-radius: 0`, garis tegas `1.5px–2px solid`, dan bayangan offset keras `4px 4px 0`.
- **Palet Warna**:
  - Hijau Lumut (*Moss*): `#2f4534`
  - Oat (*Light Canvas*): `#ede8dc` dan `#f6f2e8`
  - Espresso (*Ink / Border / Dark Accent*): `#241b16` dan `#18110d`
- **Tipografi** (dimuat melalui Google Fonts CDN dengan fallback serif/sans lokal):
  - Display / Judul Editorial: `Fraunces`
  - Teks Tubuh / Navigasi / UI: `Manrope`
- **Breakpoint Responsif**: CSS menyesuaikan tata letak di lebar layar `<= 1120px`, `<= 960px`, dan `<= 640px`.

---

## 3. Arsitektur JavaScript & Penyimpanan Lokal

### `assets/js/translations.js`
Mengekspos lima objek global ke `window`:
- `window.RM_CONFIG`: Nama merek, domain demo, WhatsApp, telepon, email, alamat ID/EN, jam operasional, tautan Google Maps, dan media sosial.
- `window.RM_PROPERTIES`: Array **8 listing properti** across `rumah`, `apartemen`, `tanah`, dan `komersial`.
- `window.RM_GALLERY`: Array **tepat 18 bingkai foto unik** (`RM-01` s.d. `RM-18`) yang memetakan 1-ke-1 ke seluruh 18 file di `assets/images/`.
- `window.RM_TESTIMONIALS`: Array **4 testimoni contoh** penghuni.
- `window.RM_PAGE_META`: Judul & deskripsi meta per halaman untuk sinkronisasi dinamis saat bahasa diganti (`id` ↔ `en`).
- `window.RM_I18N`: Kamus terjemahan lengkap dengan kunci identik antara `id` dan `en`.

### `assets/js/main.js`
Seluruh fitur interaktif berjalan tanpa library tambahan:
- Pembacaan & penyimpanan bahasa di `localStorage` dengan key **`ruang_milik_lang`** (`"id"` default atau `"en"`).
- Penggantian teks (`data-i18n`), atribut placeholder (`data-i18n-placeholder`), aria-label (`data-i18n-aria`), alt foto (`data-i18n-alt`), dan `document.title` + `<meta name="description">`.
- Render otomatis kartu unggulan di `index.html`, katalog berfilter & berurut di `pages/katalog-properti.html`, dan halaman detail berbasis `?unit=<id>` di `pages/detail-properti.html`.
- Kalkulator simulasi KPR (rumus anuitas standar), tab informasi, FAQ accordion, slider testimoni, galeri filter + Lightbox keyboard (`ArrowLeft`, `ArrowRight`, `Escape`), navigasi dropdown, mobile drawer, *scroll reveal* (`prefers-reduced-motion`), dan tombol kembali ke atas.
- Formulir `#form-survei` melakukan validasi sisi klien dan membuka ringkasan konfirmasi beserta tautan WhatsApp (`wa.me`) tanpa menggunakan `window.alert` atau `window.open`.

---

## 4. Cara Deploy ke Hosting Statis

1. Pastikan seluruh 12 file HTML, folder `assets/`, `favicon.svg`, `sitemap.xml`, dan `robots.txt` diunggah **tanpa mengubah struktur folder**.
2. File dokumentasi (`*.md`) boleh tidak diunggah ke server publik jika Anda hanya ingin mengekspos halaman website.
3. Layanan hosting statis yang cocok:
   - **Netlify / Cloudflare Pages / Vercel (Static)** — unggah folder `Ruang_Milik_WEBSITE/` sebagai root output.
   - **cPanel / Shared Hosting** — unggah seluruh isi `Ruang_Milik_WEBSITE/` ke dalam `public_html/`.
   - **GitHub Pages** — dorong isi `Ruang_Milik_WEBSITE/` ke branch publik dengan `index.html` di root.
4. Setelah aktif di domain HTTPS resmi, segera perbarui `<link rel="canonical">`, `og:url`, `og:image`, `JSON-LD`, `sitemap.xml`, dan `robots.txt` mengikuti `README_PANDUAN_PENGGANTIAN.md`.

---

## 5. Keterbatasan Teknis (Website Statis)

- Tidak memiliki database, CMS admin panel, maupun endpoint server untuk menyimpan *leads* formulir secara otomatis.
- Perhitungan simulasi KPR bersifat indikatif di sisi klien dan **bukan** penawaran resmi bank.
- Google Fonts dimuat dari CDN Google; jika lingkungan tidak memiliki akses internet, browser otomatis beralih ke font sistem serif/sans-serif yang tersedia.
- Embed peta Google Maps di `pages/lokasi-akses.html` memerlukan koneksi internet untuk memuat ubin peta interaktif.
