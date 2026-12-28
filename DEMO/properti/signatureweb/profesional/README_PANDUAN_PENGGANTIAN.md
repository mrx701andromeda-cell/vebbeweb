# Panduan Penggantian Konten, Foto & Kode SEO — Ruang Milik (D103)

Dokumen ini disusun **langsung dari kode aktual** pada paket `Ruang_Milik_WEBSITE/` (12 halaman HTML, `assets/js/translations.js`, `sitemap.xml`, `robots.txt`, dan tepat **18 foto lokal**). Setiap potongan **KODE SAAT INI** disalin apa adanya dari file proyek sehingga dapat langsung dicari dengan **Ctrl+F**.

> **Penting**: Sebelum publikasi, ganti domain demo `https://DOMAIN-DEMO-RUANGMILIK.example`, nomor WhatsApp `6281300001030`, email `halo@ruangmilik.example`, alamat demo, dan koordinat peta demo dengan data resmi Anda.

---

## Daftar Isi
1. [Aturan Umum Penggantian SEO](#1-aturan-umum-penggantian-seo)
2. [Panduan Penggantian Kode SEO per Halaman (12 File HTML)](#2-panduan-penggantian-kode-seo-per-halaman-12-file-html)
3. [Panduan Penggantian JSON-LD RealEstateAgent (Beranda)](#3-panduan-penggantian-json-ld-realestateagent-beranda)
4. [Panduan Penggantian Konfigurasi Global & Meta Bahasa (translations.js)](#4-panduan-penggantian-konfigurasi-global--meta-bahasa-translationsjs)
5. [Panduan Penggantian sitemap.xml & robots.txt](#5-panduan-penggantian-sitemapxml--robotstxt)
6. [Panduan Penggantian Embed Google Maps (Lokasi & Akses)](#6-panduan-penggantian-embed-google-maps-lokasi--akses)
7. [Inventaris & Panduan Penggantian 18 Foto Lokal](#7-inventaris--panduan-penggantian-18-foto-lokal)
8. [Langkah Pemeriksaan Akhir Setelah Penggantian](#8-langkah-pemeriksaan-akhir-setelah-penggantian)

---

## 1. Aturan Umum Penggantian SEO

### Bagian yang BOLEH diubah
- Teks judul di dalam tag `<title>...</title>`.
- Nilai atribut `content="..."` pada `meta name="description"`, `og:title`, `og:description`, `og:url`, `og:image`, `twitter:title`, dan `twitter:description`.
- Nilai atribut `href="..."` pada `<link rel="canonical" ...>`.
- URL domain, nama merek, nomor telepon, email, dan alamat pada blok `application/ld+json`.
- Nilai `<loc>` dan `<lastmod>` di `sitemap.xml`, serta baris `Sitemap:` di `robots.txt`.

### Bagian yang TIDAK BOLEH diubah / dihapus
- Struktur pembuka/penutup tag HTML (`<head>`, `</head>`, `<meta ... />`, `<title>`, `</title>`).
- Baris `<meta charset="UTF-8" />`, `<meta name="viewport" ... />`, `<link rel="icon" ...`, serta tautan stylesheet `assets/css/style.css` / `../assets/css/style.css`.
- Nama atribut standar SEO (`name="description"`, `rel="canonical"`, `property="og:title"`, dll.).
- Atribut `data-page="..."` pada tag `<body>` karena digunakan `assets/js/main.js` untuk memuat skrip dan terjemahan per halaman.
- Struktur kurung kurawal `{ }`, tanda petik `"`, dan koma `,` pada objek JSON-LD dan `translations.js`.

---

## 2. Panduan Penggantian Kode SEO per Halaman (12 File HTML)

Untuk setiap file di bawah ini:
1. Buka file di editor teks (VS Code / Notepad++).
2. Tekan **Ctrl+F**, lalu tempel **Penanda Pencarian** yang tertera.
3. Cocokkan blok **KODE SAAT INI** dengan isi file Anda (nomor baris aktual dicantumkan).
4. Ganti **seluruh blok** tersebut dengan **KODE PENGGANTI**, lalu sesuaikan domain `https://DOMAIN-RESMI-ANDA.com` serta teks sesuai merek Anda.
5. **Posisi pemasangan**: Tetap di dalam tag `<head>...</head>`, di bawah `<meta name="viewport" ... />` dan tepat sebelum tautan ikon/font/CSS.

### 2.1. `index.html`
- **Lokasi Folder**: `Ruang_Milik_WEBSITE/ (root)`
- **Nama File**: `index.html`
- **Posisi Baris Saat Ini**: Baris **6–9** (di dalam `<head>`, sebelum `<link rel="icon">`)
- **Penanda Pencarian (Ctrl+F)**: `<title>Ruang Milik — Properti Hunian, Apar`

**KODE SAAT INI (asli di file):**
```html
  <title>Ruang Milik — Properti Hunian, Apartemen & Komersial</title>
  <meta name="description" content="Portofolio properti Ruang Milik: rumah tapak tropis, apartemen butik, kavling siap bangun, dan ruang komersial dengan informasi terbuka dan jelas.">
  <meta name="robots" content="index, follow">
  <link rel="canonical" href="https://DOMAIN-DEMO-RUANGMILIK.example/index.html">
```

**KODE PENGGANTI (sesuaikan `DOMAIN-RESMI-ANDA.com` & `NAMA MEREK ANDA`):**
```html
  <title>NAMA MEREK ANDA — Properti Hunian, Apartemen & Komersial</title>
  <meta name="description" content="Portofolio properti NAMA MEREK ANDA: rumah tapak tropis, apartemen butik, kavling siap bangun, dan ruang komersial dengan informasi terbuka dan jelas.">
  <meta name="robots" content="index, follow">
  <link rel="canonical" href="https://DOMAIN-RESMI-ANDA.com/index.html">
```

- **Boleh diubah**: Isi `<title>`, `content` pada `description`/`og:*`/`twitter:*`, `href` canonical, URL `og:image`.
- **Jangan diubah**: Nama atribut meta, tag `charset`, `viewport`, path `favicon.svg`, CSS, JS, serta `<body data-page="...">`.
- **Cek setelah ganti**: Simpan file, buka di browser, arahkan kursor ke tab browser untuk memastikan judul baru muncul, dan pastikan `View Source` (Ctrl+U) tidak memunculkan `DOMAIN-DEMO-RUANGMILIK.example`.

### 2.2. `pages/profil.html`
- **Lokasi Folder**: `Ruang_Milik_WEBSITE/pages/`
- **Nama File**: `profil.html`
- **Posisi Baris Saat Ini**: Baris **6–9** (di dalam `<head>`, sebelum `<link rel="icon">`)
- **Penanda Pencarian (Ctrl+F)**: `<title>Profil Developer & Agen — Ruang Mil`

**KODE SAAT INI (asli di file):**
```html
  <title>Profil Developer & Agen — Ruang Milik</title>
  <meta name="description" content="Profil Ruang Milik, pendekatan perencanaan ruang, daftar kredensial contoh yang wajib diverifikasi, dan tim layanan pembeli.">
  <meta name="robots" content="index, follow">
  <link rel="canonical" href="https://DOMAIN-DEMO-RUANGMILIK.example/pages/profil.html">
```

**KODE PENGGANTI (sesuaikan `DOMAIN-RESMI-ANDA.com` & `NAMA MEREK ANDA`):**
```html
  <title>Profil Developer & Agen — NAMA MEREK ANDA</title>
  <meta name="description" content="Profil NAMA MEREK ANDA, pendekatan perencanaan ruang, daftar kredensial contoh yang wajib diverifikasi, dan tim layanan pembeli.">
  <meta name="robots" content="index, follow">
  <link rel="canonical" href="https://DOMAIN-RESMI-ANDA.com/pages/profil.html">
```

- **Boleh diubah**: Isi `<title>`, `content` pada `description`/`og:*`/`twitter:*`, `href` canonical, URL `og:image`.
- **Jangan diubah**: Nama atribut meta, tag `charset`, `viewport`, path `favicon.svg`, CSS, JS, serta `<body data-page="...">`.
- **Cek setelah ganti**: Simpan file, buka di browser, arahkan kursor ke tab browser untuk memastikan judul baru muncul, dan pastikan `View Source` (Ctrl+U) tidak memunculkan `DOMAIN-DEMO-RUANGMILIK.example`.

### 2.3. `pages/katalog-properti.html`
- **Lokasi Folder**: `Ruang_Milik_WEBSITE/pages/`
- **Nama File**: `katalog-properti.html`
- **Posisi Baris Saat Ini**: Baris **6–9** (di dalam `<head>`, sebelum `<link rel="icon">`)
- **Penanda Pencarian (Ctrl+F)**: `<title>Katalog Properti — Rumah, Apartemen`

**KODE SAAT INI (asli di file):**
```html
  <title>Katalog Properti — Rumah, Apartemen, Tanah & Komersial | Ruang Milik</title>
  <meta name="description" content="Telusuri daftar 8 properti demo Ruang Milik lengkap dengan filter kategori, zona lokasi, status ketersediaan, dan pengurutan harga.">
  <meta name="robots" content="index, follow">
  <link rel="canonical" href="https://DOMAIN-DEMO-RUANGMILIK.example/pages/katalog-properti.html">
```

**KODE PENGGANTI (sesuaikan `DOMAIN-RESMI-ANDA.com` & `NAMA MEREK ANDA`):**
```html
  <title>Katalog Properti — Rumah, Apartemen, Tanah & Komersial | NAMA MEREK ANDA</title>
  <meta name="description" content="Telusuri daftar 8 properti demo NAMA MEREK ANDA lengkap dengan filter kategori, zona lokasi, status ketersediaan, dan pengurutan harga.">
  <meta name="robots" content="index, follow">
  <link rel="canonical" href="https://DOMAIN-RESMI-ANDA.com/pages/katalog-properti.html">
```

- **Boleh diubah**: Isi `<title>`, `content` pada `description`/`og:*`/`twitter:*`, `href` canonical, URL `og:image`.
- **Jangan diubah**: Nama atribut meta, tag `charset`, `viewport`, path `favicon.svg`, CSS, JS, serta `<body data-page="...">`.
- **Cek setelah ganti**: Simpan file, buka di browser, arahkan kursor ke tab browser untuk memastikan judul baru muncul, dan pastikan `View Source` (Ctrl+U) tidak memunculkan `DOMAIN-DEMO-RUANGMILIK.example`.

### 2.4. `pages/detail-properti.html`
- **Lokasi Folder**: `Ruang_Milik_WEBSITE/pages/`
- **Nama File**: `detail-properti.html`
- **Posisi Baris Saat Ini**: Baris **6–9** (di dalam `<head>`, sebelum `<link rel="icon">`)
- **Penanda Pencarian (Ctrl+F)**: `<title>Detail Properti — Spesifikasi & Sta`

**KODE SAAT INI (asli di file):**
```html
  <title>Detail Properti — Spesifikasi & Status | Ruang Milik</title>
  <meta name="description" content="Rincian foto, lokasi, luas tanah dan bangunan, kamar tidur, spesifikasi teknis, harga indikatif, serta kontak WhatsApp Ruang Milik.">
  <meta name="robots" content="index, follow">
  <link rel="canonical" href="https://DOMAIN-DEMO-RUANGMILIK.example/pages/detail-properti.html">
```

**KODE PENGGANTI (sesuaikan `DOMAIN-RESMI-ANDA.com` & `NAMA MEREK ANDA`):**
```html
  <title>Detail Properti — Spesifikasi & Status | NAMA MEREK ANDA</title>
  <meta name="description" content="Rincian foto, lokasi, luas tanah dan bangunan, kamar tidur, spesifikasi teknis, harga indikatif, serta kontak WhatsApp NAMA MEREK ANDA.">
  <meta name="robots" content="index, follow">
  <link rel="canonical" href="https://DOMAIN-RESMI-ANDA.com/pages/detail-properti.html">
```

- **Boleh diubah**: Isi `<title>`, `content` pada `description`/`og:*`/`twitter:*`, `href` canonical, URL `og:image`.
- **Jangan diubah**: Nama atribut meta, tag `charset`, `viewport`, path `favicon.svg`, CSS, JS, serta `<body data-page="...">`.
- **Cek setelah ganti**: Simpan file, buka di browser, arahkan kursor ke tab browser untuk memastikan judul baru muncul, dan pastikan `View Source` (Ctrl+U) tidak memunculkan `DOMAIN-DEMO-RUANGMILIK.example`.

### 2.5. `pages/proyek-kawasan.html`
- **Lokasi Folder**: `Ruang_Milik_WEBSITE/pages/`
- **Nama File**: `proyek-kawasan.html`
- **Posisi Baris Saat Ini**: Baris **6–9** (di dalam `<head>`, sebelum `<link rel="icon">`)
- **Penanda Pencarian (Ctrl+F)**: `<title>Proyek & Kawasan — Konsep & Progres`

**KODE SAAT INI (asli di file):**
```html
  <title>Proyek & Kawasan — Konsep & Progres | Ruang Milik</title>
  <meta name="description" content="Daftar kawasan hunian dan komersial Ruang Milik beserta konsep arsitektur, fasilitas lingkungan, dan contoh progres lapangan.">
  <meta name="robots" content="index, follow">
  <link rel="canonical" href="https://DOMAIN-DEMO-RUANGMILIK.example/pages/proyek-kawasan.html">
```

**KODE PENGGANTI (sesuaikan `DOMAIN-RESMI-ANDA.com` & `NAMA MEREK ANDA`):**
```html
  <title>Proyek & Kawasan — Konsep & Progres | NAMA MEREK ANDA</title>
  <meta name="description" content="Daftar kawasan hunian dan komersial NAMA MEREK ANDA beserta konsep arsitektur, fasilitas lingkungan, dan contoh progres lapangan.">
  <meta name="robots" content="index, follow">
  <link rel="canonical" href="https://DOMAIN-RESMI-ANDA.com/pages/proyek-kawasan.html">
```

- **Boleh diubah**: Isi `<title>`, `content` pada `description`/`og:*`/`twitter:*`, `href` canonical, URL `og:image`.
- **Jangan diubah**: Nama atribut meta, tag `charset`, `viewport`, path `favicon.svg`, CSS, JS, serta `<body data-page="...">`.
- **Cek setelah ganti**: Simpan file, buka di browser, arahkan kursor ke tab browser untuk memastikan judul baru muncul, dan pastikan `View Source` (Ctrl+U) tidak memunculkan `DOMAIN-DEMO-RUANGMILIK.example`.

### 2.6. `pages/tipe-unit.html`
- **Lokasi Folder**: `Ruang_Milik_WEBSITE/pages/`
- **Nama File**: `tipe-unit.html`
- **Posisi Baris Saat Ini**: Baris **6–9** (di dalam `<head>`, sebelum `<link rel="icon">`)
- **Penanda Pencarian (Ctrl+F)**: `<title>Tipe Unit & Denah — Perbandingan Ta`

**KODE SAAT INI (asli di file):**
```html
  <title>Tipe Unit & Denah — Perbandingan Tata Ruang | Ruang Milik</title>
  <meta name="description" content="Pilihan tipe rumah, apartemen loft, dan ruko lengkap dengan sketsa denah arsitektural, luas lantai, dan tabel perbandingan unit.">
  <meta name="robots" content="index, follow">
  <link rel="canonical" href="https://DOMAIN-DEMO-RUANGMILIK.example/pages/tipe-unit.html">
```

**KODE PENGGANTI (sesuaikan `DOMAIN-RESMI-ANDA.com` & `NAMA MEREK ANDA`):**
```html
  <title>Tipe Unit & Denah — Perbandingan Tata Ruang | NAMA MEREK ANDA</title>
  <meta name="description" content="Pilihan tipe rumah, apartemen loft, dan ruko lengkap dengan sketsa denah arsitektural, luas lantai, dan tabel perbandingan unit.">
  <meta name="robots" content="index, follow">
  <link rel="canonical" href="https://DOMAIN-RESMI-ANDA.com/pages/tipe-unit.html">
```

- **Boleh diubah**: Isi `<title>`, `content` pada `description`/`og:*`/`twitter:*`, `href` canonical, URL `og:image`.
- **Jangan diubah**: Nama atribut meta, tag `charset`, `viewport`, path `favicon.svg`, CSS, JS, serta `<body data-page="...">`.
- **Cek setelah ganti**: Simpan file, buka di browser, arahkan kursor ke tab browser untuk memastikan judul baru muncul, dan pastikan `View Source` (Ctrl+U) tidak memunculkan `DOMAIN-DEMO-RUANGMILIK.example`.

### 2.7. `pages/fasilitas-lingkungan.html`
- **Lokasi Folder**: `Ruang_Milik_WEBSITE/pages/`
- **Nama File**: `fasilitas-lingkungan.html`
- **Posisi Baris Saat Ini**: Baris **6–9** (di dalam `<head>`, sebelum `<link rel="icon">`)
- **Penanda Pencarian (Ctrl+F)**: `<title>Fasilitas & Lingkungan — Ruang Terb`

**KODE SAAT INI (asli di file):**
```html
  <title>Fasilitas & Lingkungan — Ruang Terbuka & Akses | Ruang Milik</title>
  <meta name="description" content="Fasilitas kawasan Ruang Milik meliputi clubhouse, kolam renang, jalur pejalan kaki rindang, ruang kerja bersama, dan keamanan.">
  <meta name="robots" content="index, follow">
  <link rel="canonical" href="https://DOMAIN-DEMO-RUANGMILIK.example/pages/fasilitas-lingkungan.html">
```

**KODE PENGGANTI (sesuaikan `DOMAIN-RESMI-ANDA.com` & `NAMA MEREK ANDA`):**
```html
  <title>Fasilitas & Lingkungan — Ruang Terbuka & Akses | NAMA MEREK ANDA</title>
  <meta name="description" content="Fasilitas kawasan NAMA MEREK ANDA meliputi clubhouse, kolam renang, jalur pejalan kaki rindang, ruang kerja bersama, dan keamanan.">
  <meta name="robots" content="index, follow">
  <link rel="canonical" href="https://DOMAIN-RESMI-ANDA.com/pages/fasilitas-lingkungan.html">
```

- **Boleh diubah**: Isi `<title>`, `content` pada `description`/`og:*`/`twitter:*`, `href` canonical, URL `og:image`.
- **Jangan diubah**: Nama atribut meta, tag `charset`, `viewport`, path `favicon.svg`, CSS, JS, serta `<body data-page="...">`.
- **Cek setelah ganti**: Simpan file, buka di browser, arahkan kursor ke tab browser untuk memastikan judul baru muncul, dan pastikan `View Source` (Ctrl+U) tidak memunculkan `DOMAIN-DEMO-RUANGMILIK.example`.

### 2.8. `pages/skema-pembelian.html`
- **Lokasi Folder**: `Ruang_Milik_WEBSITE/pages/`
- **Nama File**: `skema-pembelian.html`
- **Posisi Baris Saat Ini**: Baris **6–9** (di dalam `<head>`, sebelum `<link rel="icon">`)
- **Penanda Pencarian (Ctrl+F)**: `<title>Skema Pembelian & Simulasi KPR — Ru`

**KODE SAAT INI (asli di file):**
```html
  <title>Skema Pembelian & Simulasi KPR — Ruang Milik</title>
  <meta name="description" content="Informasi contoh skema tunai keras, tunai bertahap, dan KPR lengkap dengan kalkulator simulasi cicilan frontend dan daftar biaya.">
  <meta name="robots" content="index, follow">
  <link rel="canonical" href="https://DOMAIN-DEMO-RUANGMILIK.example/pages/skema-pembelian.html">
```

**KODE PENGGANTI (sesuaikan `DOMAIN-RESMI-ANDA.com` & `NAMA MEREK ANDA`):**
```html
  <title>Skema Pembelian & Simulasi KPR — NAMA MEREK ANDA</title>
  <meta name="description" content="Informasi contoh skema tunai keras, tunai bertahap, dan KPR lengkap dengan kalkulator simulasi cicilan frontend dan daftar biaya.">
  <meta name="robots" content="index, follow">
  <link rel="canonical" href="https://DOMAIN-RESMI-ANDA.com/pages/skema-pembelian.html">
```

- **Boleh diubah**: Isi `<title>`, `content` pada `description`/`og:*`/`twitter:*`, `href` canonical, URL `og:image`.
- **Jangan diubah**: Nama atribut meta, tag `charset`, `viewport`, path `favicon.svg`, CSS, JS, serta `<body data-page="...">`.
- **Cek setelah ganti**: Simpan file, buka di browser, arahkan kursor ke tab browser untuk memastikan judul baru muncul, dan pastikan `View Source` (Ctrl+U) tidak memunculkan `DOMAIN-DEMO-RUANGMILIK.example`.

### 2.9. `pages/galeri-visualisasi.html`
- **Lokasi Folder**: `Ruang_Milik_WEBSITE/pages/`
- **Nama File**: `galeri-visualisasi.html`
- **Posisi Baris Saat Ini**: Baris **6–9** (di dalam `<head>`, sebelum `<link rel="icon">`)
- **Penanda Pencarian (Ctrl+F)**: `<title>Galeri & Visualisasi — 18 Foto Prop`

**KODE SAAT INI (asli di file):**
```html
  <title>Galeri & Visualisasi — 18 Foto Properti | Ruang Milik</title>
  <meta name="description" content="Galeri contact-sheet interaktif dengan Lightbox menampilkan tepat 18 foto bangunan, interior, fasilitas, dan progres proyek Ruang Milik.">
  <meta name="robots" content="index, follow">
  <link rel="canonical" href="https://DOMAIN-DEMO-RUANGMILIK.example/pages/galeri-visualisasi.html">
```

**KODE PENGGANTI (sesuaikan `DOMAIN-RESMI-ANDA.com` & `NAMA MEREK ANDA`):**
```html
  <title>Galeri & Visualisasi — 18 Foto Properti | NAMA MEREK ANDA</title>
  <meta name="description" content="Galeri contact-sheet interaktif dengan Lightbox menampilkan tepat 18 foto bangunan, interior, fasilitas, dan progres proyek NAMA MEREK ANDA.">
  <meta name="robots" content="index, follow">
  <link rel="canonical" href="https://DOMAIN-RESMI-ANDA.com/pages/galeri-visualisasi.html">
```

- **Boleh diubah**: Isi `<title>`, `content` pada `description`/`og:*`/`twitter:*`, `href` canonical, URL `og:image`.
- **Jangan diubah**: Nama atribut meta, tag `charset`, `viewport`, path `favicon.svg`, CSS, JS, serta `<body data-page="...">`.
- **Cek setelah ganti**: Simpan file, buka di browser, arahkan kursor ke tab browser untuk memastikan judul baru muncul, dan pastikan `View Source` (Ctrl+U) tidak memunculkan `DOMAIN-DEMO-RUANGMILIK.example`.

### 2.10. `pages/lokasi-akses.html`
- **Lokasi Folder**: `Ruang_Milik_WEBSITE/pages/`
- **Nama File**: `lokasi-akses.html`
- **Posisi Baris Saat Ini**: Baris **6–9** (di dalam `<head>`, sebelum `<link rel="icon">`)
- **Penanda Pencarian (Ctrl+F)**: `<title>Lokasi & Akses — Peta & Jarak Tempu`

**KODE SAAT INI (asli di file):**
```html
  <title>Lokasi & Akses — Peta & Jarak Tempuh | Ruang Milik</title>
  <meta name="description" content="Peta contoh kantor pemasaran Ruang Milik beserta informasi akses jalan utama, transportasi, dan fasilitas umum sekitar.">
  <meta name="robots" content="index, follow">
  <link rel="canonical" href="https://DOMAIN-DEMO-RUANGMILIK.example/pages/lokasi-akses.html">
```

**KODE PENGGANTI (sesuaikan `DOMAIN-RESMI-ANDA.com` & `NAMA MEREK ANDA`):**
```html
  <title>Lokasi & Akses — Peta & Jarak Tempuh | NAMA MEREK ANDA</title>
  <meta name="description" content="Peta contoh kantor pemasaran NAMA MEREK ANDA beserta informasi akses jalan utama, transportasi, dan fasilitas umum sekitar.">
  <meta name="robots" content="index, follow">
  <link rel="canonical" href="https://DOMAIN-RESMI-ANDA.com/pages/lokasi-akses.html">
```

- **Boleh diubah**: Isi `<title>`, `content` pada `description`/`og:*`/`twitter:*`, `href` canonical, URL `og:image`.
- **Jangan diubah**: Nama atribut meta, tag `charset`, `viewport`, path `favicon.svg`, CSS, JS, serta `<body data-page="...">`.
- **Cek setelah ganti**: Simpan file, buka di browser, arahkan kursor ke tab browser untuk memastikan judul baru muncul, dan pastikan `View Source` (Ctrl+U) tidak memunculkan `DOMAIN-DEMO-RUANGMILIK.example`.

### 2.11. `pages/portofolio-proyek.html`
- **Lokasi Folder**: `Ruang_Milik_WEBSITE/pages/`
- **Nama File**: `portofolio-proyek.html`
- **Posisi Baris Saat Ini**: Baris **6–9** (di dalam `<head>`, sebelum `<link rel="icon">`)
- **Penanda Pencarian (Ctrl+F)**: `<title>Portofolio Proyek — Selesai & Berja`

**KODE SAAT INI (asli di file):**
```html
  <title>Portofolio Proyek — Selesai & Berjalan | Ruang Milik</title>
  <meta name="description" content="Dokumentasi contoh proyek hunian dan ruang komersial selesai maupun berjalan disertai slider cerita pembeli contoh.">
  <meta name="robots" content="index, follow">
  <link rel="canonical" href="https://DOMAIN-DEMO-RUANGMILIK.example/pages/portofolio-proyek.html">
```

**KODE PENGGANTI (sesuaikan `DOMAIN-RESMI-ANDA.com` & `NAMA MEREK ANDA`):**
```html
  <title>Portofolio Proyek — Selesai & Berjalan | NAMA MEREK ANDA</title>
  <meta name="description" content="Dokumentasi contoh proyek hunian dan ruang komersial selesai maupun berjalan disertai slider cerita pembeli contoh.">
  <meta name="robots" content="index, follow">
  <link rel="canonical" href="https://DOMAIN-RESMI-ANDA.com/pages/portofolio-proyek.html">
```

- **Boleh diubah**: Isi `<title>`, `content` pada `description`/`og:*`/`twitter:*`, `href` canonical, URL `og:image`.
- **Jangan diubah**: Nama atribut meta, tag `charset`, `viewport`, path `favicon.svg`, CSS, JS, serta `<body data-page="...">`.
- **Cek setelah ganti**: Simpan file, buka di browser, arahkan kursor ke tab browser untuk memastikan judul baru muncul, dan pastikan `View Source` (Ctrl+U) tidak memunculkan `DOMAIN-DEMO-RUANGMILIK.example`.

### 2.12. `pages/panduan-pembeli.html`
- **Lokasi Folder**: `Ruang_Milik_WEBSITE/pages/`
- **Nama File**: `panduan-pembeli.html`
- **Posisi Baris Saat Ini**: Baris **6–9** (di dalam `<head>`, sebelum `<link rel="icon">`)
- **Penanda Pencarian (Ctrl+F)**: `<title>Panduan Pembeli & Jadwal Survei — R`

**KODE SAAT INI (asli di file):**
```html
  <title>Panduan Pembeli & Jadwal Survei — Ruang Milik</title>
  <meta name="description" content="Tahapan survei lokasi, daftar dokumen legal yang perlu disiapkan, tanya jawab pembelian, dan formulir permintaan survei demo.">
  <meta name="robots" content="index, follow">
  <link rel="canonical" href="https://DOMAIN-DEMO-RUANGMILIK.example/pages/panduan-pembeli.html">
```

**KODE PENGGANTI (sesuaikan `DOMAIN-RESMI-ANDA.com` & `NAMA MEREK ANDA`):**
```html
  <title>Panduan Pembeli & Jadwal Survei — NAMA MEREK ANDA</title>
  <meta name="description" content="Tahapan survei lokasi, daftar dokumen legal yang perlu disiapkan, tanya jawab pembelian, dan formulir permintaan survei demo.">
  <meta name="robots" content="index, follow">
  <link rel="canonical" href="https://DOMAIN-RESMI-ANDA.com/pages/panduan-pembeli.html">
```

- **Boleh diubah**: Isi `<title>`, `content` pada `description`/`og:*`/`twitter:*`, `href` canonical, URL `og:image`.
- **Jangan diubah**: Nama atribut meta, tag `charset`, `viewport`, path `favicon.svg`, CSS, JS, serta `<body data-page="...">`.
- **Cek setelah ganti**: Simpan file, buka di browser, arahkan kursor ke tab browser untuk memastikan judul baru muncul, dan pastikan `View Source` (Ctrl+U) tidak memunculkan `DOMAIN-DEMO-RUANGMILIK.example`.

---

## 3. Panduan Penggantian JSON-LD RealEstateAgent (Beranda)

- **Lokasi Folder**: `Ruang_Milik_WEBSITE/ (root)`
- **Nama File**: `index.html`
- **Posisi Baris Saat Ini**: Baris **27–56** (di dalam `<head>`, sebelum `</head>`)
- **Penanda Pencarian (Ctrl+F)**: `application/ld+json`

**KODE SAAT INI (asli di `index.html`):**
```html
  <script type="application/ld+json">
{
  "@context": "https://schema.org",
  "@type": "RealEstateAgent",
  "name": "Ruang Milik",
  "description": "Portofolio properti Ruang Milik: rumah tapak tropis, apartemen butik, kavling siap bangun, dan ruang komersial dengan informasi terbuka dan jelas.",
  "url": "https://DOMAIN-DEMO-RUANGMILIK.example/index.html",
  "image": "https://DOMAIN-DEMO-RUANGMILIK.example/assets/images/hero-courtyard-house.jpg",
  "telephone": "+62 813-0000-1030",
  "email": "halo@ruangmilik.example",
  "address": {
    "@type": "PostalAddress",
    "streetAddress": "Jl. Raya Palagan No. 103 (Contoh Demo)",
    "addressLocality": "Sleman, Yogyakarta",
    "postalCode": "55581",
    "addressCountry": "ID"
  },
  "geo": {
    "@type": "GeoCoordinates",
    "latitude": -7.74122,
    "longitude": 110.37118
  },
  "openingHours": "Mo-Su 09:00-18:00",
  "sameAs": [
    "https://instagram.com/ruangmilik.demo",
    "https://youtube.com/@ruangmilikdemo",
    "https://linkedin.com/company/ruangmilik-demo"
  ]
}
  </script>
```

**KODE PENGGANTI:**
```html
  <script type="application/ld+json">
{
  "@context": "https://schema.org",
  "@type": "RealEstateAgent",
  "name": "NAMA MEREK ANDA",
  "description": "Portofolio properti NAMA MEREK ANDA: rumah tapak tropis, apartemen butik, kavling siap bangun, dan ruang komersial dengan informasi terbuka dan jelas.",
  "url": "https://DOMAIN-RESMI-ANDA.com/index.html",
  "image": "https://DOMAIN-RESMI-ANDA.com/assets/images/hero-courtyard-house.jpg",
  "telephone": "+62 8XX-XXXX-XXXX",
  "email": "halo@domain-resmi-anda.com",
  "address": {
    "@type": "PostalAddress",
    "streetAddress": "Jl. Alamat Kantor Resmi Anda No. XX",
    "addressLocality": "Sleman, Yogyakarta",
    "postalCode": "55581",
    "addressCountry": "ID"
  },
  "geo": {
    "@type": "GeoCoordinates",
    "latitude": -7.74122,
    "longitude": 110.37118
  },
  "openingHours": "Mo-Su 09:00-18:00",
  "sameAs": [
    "https://instagram.com/akunresmianda",
    "https://youtube.com/@akunresmianda",
    "https://linkedin.com/company/akunresmianda"
  ]
}
  </script>
```

- **Boleh diubah**: `name`, `url`, `image`, `logo`, `telephone`, `email`, `description`, `address`, `openingHours`, `sameAs`, `geo`.
- **Jangan diubah**: `@context`, `@type`, tanda kurung kurawal `{ }`, tanda petik ganda `"`, dan koma pemisah antar properti (JSON wajib valid tanpa koma di item terakhir).
- **Cek setelah ganti**: Tempel isi blok JSON (tanpa tag `<script>`) ke alat validasi schema seperti *Rich Results Test* untuk memastikan tidak ada error sintaks.

---

## 4. Panduan Penggantian Konfigurasi Global & Meta Bahasa (`assets/js/translations.js`)

### 4.1. Objek `window.RM_CONFIG`
- **Lokasi File**: `Ruang_Milik_WEBSITE/assets/js/translations.js`
- **Posisi Baris Saat Ini**: Baris **10–26**
- **Penanda Pencarian (Ctrl+F)**: `window.RM_CONFIG`

**KODE SAAT INI:**
```js
window.RM_CONFIG = {
  brandName: "Ruang Milik",
  domain: "https://DOMAIN-DEMO-RUANGMILIK.example",
  whatsappNumber: "6281300001030", // GANTI dengan nomor WhatsApp bisnis aktif (format 628...)
  phoneDisplay: "+62 813-0000-1030",
  email: "halo@ruangmilik.example",
  addressId: "Jl. Raya Palagan No. 103 (Contoh Demo), Sleman, Yogyakarta 55581",
  addressEn: "Jl. Raya Palagan No. 103 (Demo Example), Sleman, Yogyakarta 55581",
  hoursId: "Senin – Minggu, 09.00 – 18.00 WIB",
  hoursEn: "Monday – Sunday, 09:00 – 18:00 WIB",
  mapsLink: "https://maps.google.com/?q=-7.741220,110.371180",
  socials: {
    instagram: "https://instagram.com/ruangmilik.demo",
    youtube: "https://youtube.com/@ruangmilikdemo",
    linkedin: "https://linkedin.com/company/ruangmilik-demo"
  }
};
```

**KODE PENGGANTI:**
```js
window.RM_CONFIG = {
  brandName: "NAMA MEREK ANDA",
  domain: "https://DOMAIN-RESMI-ANDA.com",
  whatsappNumber: "628XXXXXXXXXX", // GANTI dengan nomor WhatsApp bisnis aktif (format 628...)
  phoneDisplay: "+62 8XX-XXXX-XXXX",
  email: "halo@domain-resmi-anda.com",
  addressId: "Jl. Alamat Kantor Resmi Anda No. XX, Sleman, Yogyakarta 55581",
  addressEn: "Jl. Official Office Address No. XX, Sleman, Yogyakarta 55581",
  hoursId: "Senin – Minggu, 09.00 – 18.00 WIB",
  hoursEn: "Monday – Sunday, 09:00 – 18:00 WIB",
  mapsLink: "https://maps.google.com/?q=-7.741220,110.371180",
  socials: {
    instagram: "https://instagram.com/akunresmianda",
    youtube: "https://youtube.com/@akunresmianda",
    linkedin: "https://linkedin.com/company/akunresmianda"
  }
};
```

- **Boleh diubah**: Seluruh nilai string di sebelah kanan tanda titik dua (`:`). Gunakan format `628...` tanpa `+` atau spasi untuk `whatsappNumber`.
- **Jangan diubah**: Nama variabel `window.RM_CONFIG` dan nama properti (`brandName`, `domain`, `whatsappNumber`, dll.) karena dibaca langsung oleh `assets/js/main.js`.
- **Cek setelah ganti**: Buka halaman mana pun, klik tombol WhatsApp di header/footer/detail properti, dan pastikan tautan mengarah ke nomor baru Anda.

### 4.2. Objek `window.RM_PAGE_META` (Sinkronisasi Judul & Meta Saat Ganti Bahasa ID / EN)
- **Lokasi File**: `Ruang_Milik_WEBSITE/assets/js/translations.js`
- **Posisi Baris Saat Ini**: Baris **364–413**
- **Penanda Pencarian (Ctrl+F)**: `window.RM_PAGE_META`

Setiap kunci halaman (`home`, `profil`, `katalog`, dll.) di bawah ini otomatis memperbarui `document.title` dan `<meta name="description">` saat pengunjung mengganti bahasa `ID | EN`. Pastikan judul dan deskripsi di sini **selaras** dengan blok `<head>` masing-masing file HTML pada Bagian 2.

**KODE SAAT INI (cuplikan penuh aktual):**
```js
window.RM_PAGE_META = {
  beranda: {
    id: { title: "Ruang Milik — Properti Hunian, Apartemen & Komersial", desc: "Portofolio properti Ruang Milik: rumah tapak tropis, apartemen butik, kavling siap bangun, dan ruang komersial dengan informasi terbuka dan jelas." },
    en: { title: "Ruang Milik — Curated Houses, Apartments & Commercial Property", desc: "Ruang Milik property portfolio: tropical residences, boutique apartments, ready-to-build plots, and commercial spaces presented clearly." }
  },
  profil: {
    id: { title: "Profil Developer & Agen — Ruang Milik", desc: "Profil Ruang Milik, pendekatan perencanaan ruang, daftar kredensial contoh yang wajib diverifikasi, dan tim layanan pembeli." },
    en: { title: "Developer & Agency Profile — Ruang Milik", desc: "About Ruang Milik, architectural planning approach, sample credentials requiring verification, and our advisory team." }
  },
  katalog: {
    id: { title: "Katalog Properti — Rumah, Apartemen, Tanah & Komersial | Ruang Milik", desc: "Telusuri daftar 8 properti demo Ruang Milik lengkap dengan filter kategori, zona lokasi, status ketersediaan, dan pengurutan harga." },
    en: { title: "Property Catalog — Houses, Apartments, Land & Commercial | Ruang Milik", desc: "Browse 8 demo Ruang Milik listings with filters for property category, location zone, availability status, and price sorting." }
  },
  detail: {
    id: { title: "Detail Properti — Spesifikasi & Status | Ruang Milik", desc: "Rincian foto, lokasi, luas tanah dan bangunan, kamar tidur, spesifikasi teknis, harga indikatif, serta kontak WhatsApp Ruang Milik." },
    en: { title: "Property Details — Specifications & Status | Ruang Milik", desc: "Detailed photography, location, land and building areas, bedrooms, specifications, indicative pricing, and WhatsApp inquiry." }
  },
  proyek: {
    id: { title: "Proyek & Kawasan — Konsep & Progres | Ruang Milik", desc: "Daftar kawasan hunian dan komersial Ruang Milik beserta konsep arsitektur, fasilitas lingkungan, dan contoh progres lapangan." },
    en: { title: "Projects & Estates — Concepts & Progress | Ruang Milik", desc: "Explore Ruang Milik residential and commercial developments, planning concepts, neighborhood amenities, and sample site progress." }
  },
  tipe: {
    id: { title: "Tipe Unit & Denah — Perbandingan Tata Ruang | Ruang Milik", desc: "Pilihan tipe rumah, apartemen loft, dan ruko lengkap dengan sketsa denah arsitektural, luas lantai, dan tabel perbandingan unit." },
    en: { title: "Unit Types & Floorplans — Layout Comparison | Ruang Milik", desc: "Compare house, loft apartment, and shophouse layouts with architectural floorplan sketches, areas, and side-by-side specs." }
  },
  fasilitas: {
    id: { title: "Fasilitas & Lingkungan — Ruang Terbuka & Akses | Ruang Milik", desc: "Fasilitas kawasan Ruang Milik meliputi clubhouse, kolam renang, jalur pejalan kaki rindang, ruang kerja bersama, dan keamanan." },
    en: { title: "Facilities & Environment — Shared Spaces & Green Corridors | Ruang Milik", desc: "Community amenities at Ruang Milik including clubhouse pavilion, lap pool, shaded walkways, coworking hall, and security." }
  },
  skema: {
    id: { title: "Skema Pembelian & Simulasi KPR — Ruang Milik", desc: "Informasi contoh skema tunai keras, tunai bertahap, dan KPR lengkap dengan kalkulator simulasi cicilan frontend dan daftar biaya." },
    en: { title: "Purchase Schemes & Mortgage Simulator — Ruang Milik", desc: "Example cash, installment, and mortgage schemes featuring a client-side payment estimator and ancillary cost overview." }
  },
  galeri: {
    id: { title: "Galeri & Visualisasi — 18 Foto Properti | Ruang Milik", desc: "Galeri contact-sheet interaktif dengan Lightbox menampilkan tepat 18 foto bangunan, interior, fasilitas, dan progres proyek Ruang Milik." },
    en: { title: "Gallery & Visualization — 18 Property Photos | Ruang Milik", desc: "Interactive contact-sheet gallery with Lightbox showcasing all 18 property, interior, amenity, and site progress photos." }
  },
  lokasi: {
    id: { title: "Lokasi & Akses — Peta & Jarak Tempuh | Ruang Milik", desc: "Peta contoh kantor pemasaran Ruang Milik beserta informasi akses jalan utama, transportasi, dan fasilitas umum sekitar." },
    en: { title: "Location & Access — Map & Connectivity | Ruang Milik", desc: "Demo map location for Ruang Milik marketing gallery along with arterial road access, transit, and nearby essentials." }
  },
  portofolio: {
    id: { title: "Portofolio Proyek — Selesai & Berjalan | Ruang Milik", desc: "Dokumentasi contoh proyek hunian dan ruang komersial selesai maupun berjalan disertai slider cerita pembeli contoh." },
    en: { title: "Project Portfolio — Completed & Ongoing | Ruang Milik", desc: "Documentation of example completed and active developments accompanied by sample client reflections." }
  },
  panduan: {
    id: { title: "Panduan Pembeli & Jadwal Survei — Ruang Milik", desc: "Tahapan survei lokasi, daftar dokumen legal yang perlu disiapkan, tanya jawab pembelian, dan formulir permintaan survei demo." },
    en: { title: "Buyer Guide & Site Visit — Ruang Milik", desc: "Step-by-step site visit guide, legal document checklist, purchasing FAQs, and demo visit request form." }
  }
};
```

- **Boleh diubah**: Nilai `title` dan `desc` di dalam objek `id` dan `en`.
- **Jangan diubah**: Kunci halaman (`home`, `profil`, `katalog`, `detail`, `kawasan`, `tipe`, `fasilitas`, `skema`, `galeri`, `lokasi`, `portofolio`, `panduan`) karena cocok dengan atribut `data-page` pada masing-masing HTML.

---

## 5. Panduan Penggantian `sitemap.xml` & `robots.txt`

### 5.1. `sitemap.xml`
- **Lokasi Folder**: `Ruang_Milik_WEBSITE/ (root)`
- **Penanda Pencarian (Ctrl+F)**: `DOMAIN-DEMO-RUANGMILIK.example`

**KODE SAAT INI:**
```xml
<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
  <url>
    <loc>https://DOMAIN-DEMO-RUANGMILIK.example/index.html</loc>
    <lastmod>2026-12-19</lastmod>
    <priority>1.0</priority>
  </url>
  <url>
    <loc>https://DOMAIN-DEMO-RUANGMILIK.example/pages/profil.html</loc>
    <lastmod>2026-12-19</lastmod>
    <priority>0.8</priority>
  </url>
  <url>
    <loc>https://DOMAIN-DEMO-RUANGMILIK.example/pages/katalog-properti.html</loc>
    <lastmod>2026-12-19</lastmod>
    <priority>0.9</priority>
  </url>
  <url>
    <loc>https://DOMAIN-DEMO-RUANGMILIK.example/pages/detail-properti.html</loc>
    <lastmod>2026-12-19</lastmod>
    <priority>0.9</priority>
  </url>
  <url>
    <loc>https://DOMAIN-DEMO-RUANGMILIK.example/pages/proyek-kawasan.html</loc>
    <lastmod>2026-12-19</lastmod>
    <priority>0.8</priority>
  </url>
  <url>
    <loc>https://DOMAIN-DEMO-RUANGMILIK.example/pages/tipe-unit.html</loc>
    <lastmod>2026-12-19</lastmod>
    <priority>0.8</priority>
  </url>
  <url>
    <loc>https://DOMAIN-DEMO-RUANGMILIK.example/pages/fasilitas-lingkungan.html</loc>
    <lastmod>2026-12-19</lastmod>
    <priority>0.8</priority>
  </url>
  <url>
    <loc>https://DOMAIN-DEMO-RUANGMILIK.example/pages/skema-pembelian.html</loc>
    <lastmod>2026-12-19</lastmod>
    <priority>0.8</priority>
  </url>
  <url>
    <loc>https://DOMAIN-DEMO-RUANGMILIK.example/pages/galeri-visualisasi.html</loc>
    <lastmod>2026-12-19</lastmod>
    <priority>0.7</priority>
  </url>
  <url>
    <loc>https://DOMAIN-DEMO-RUANGMILIK.example/pages/lokasi-akses.html</loc>
    <lastmod>2026-12-19</lastmod>
    <priority>0.8</priority>
  </url>
  <url>
    <loc>https://DOMAIN-DEMO-RUANGMILIK.example/pages/portofolio-proyek.html</loc>
    <lastmod>2026-12-19</lastmod>
    <priority>0.8</priority>
  </url>
  <url>
    <loc>https://DOMAIN-DEMO-RUANGMILIK.example/pages/panduan-pembeli.html</loc>
    <lastmod>2026-12-19</lastmod>
    <priority>0.8</priority>
  </url>
</urlset>
```

**KODE PENGGANTI:**
```xml
<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
  <url>
    <loc>https://DOMAIN-RESMI-ANDA.com/index.html</loc>
    <lastmod>2026-12-19</lastmod>
    <priority>1.0</priority>
  </url>
  <url>
    <loc>https://DOMAIN-RESMI-ANDA.com/pages/profil.html</loc>
    <lastmod>2026-12-19</lastmod>
    <priority>0.8</priority>
  </url>
  <url>
    <loc>https://DOMAIN-RESMI-ANDA.com/pages/katalog-properti.html</loc>
    <lastmod>2026-12-19</lastmod>
    <priority>0.9</priority>
  </url>
  <url>
    <loc>https://DOMAIN-RESMI-ANDA.com/pages/detail-properti.html</loc>
    <lastmod>2026-12-19</lastmod>
    <priority>0.9</priority>
  </url>
  <url>
    <loc>https://DOMAIN-RESMI-ANDA.com/pages/proyek-kawasan.html</loc>
    <lastmod>2026-12-19</lastmod>
    <priority>0.8</priority>
  </url>
  <url>
    <loc>https://DOMAIN-RESMI-ANDA.com/pages/tipe-unit.html</loc>
    <lastmod>2026-12-19</lastmod>
    <priority>0.8</priority>
  </url>
  <url>
    <loc>https://DOMAIN-RESMI-ANDA.com/pages/fasilitas-lingkungan.html</loc>
    <lastmod>2026-12-19</lastmod>
    <priority>0.8</priority>
  </url>
  <url>
    <loc>https://DOMAIN-RESMI-ANDA.com/pages/skema-pembelian.html</loc>
    <lastmod>2026-12-19</lastmod>
    <priority>0.8</priority>
  </url>
  <url>
    <loc>https://DOMAIN-RESMI-ANDA.com/pages/galeri-visualisasi.html</loc>
    <lastmod>2026-12-19</lastmod>
    <priority>0.7</priority>
  </url>
  <url>
    <loc>https://DOMAIN-RESMI-ANDA.com/pages/lokasi-akses.html</loc>
    <lastmod>2026-12-19</lastmod>
    <priority>0.8</priority>
  </url>
  <url>
    <loc>https://DOMAIN-RESMI-ANDA.com/pages/portofolio-proyek.html</loc>
    <lastmod>2026-12-19</lastmod>
    <priority>0.8</priority>
  </url>
  <url>
    <loc>https://DOMAIN-RESMI-ANDA.com/pages/panduan-pembeli.html</loc>
    <lastmod>2026-12-19</lastmod>
    <priority>0.8</priority>
  </url>
</urlset>
```

- **Boleh diubah**: Bagian domain `DOMAIN-RESMI-ANDA.com`, tanggal `<lastmod>` (format `YYYY-MM-DD`), dan `<priority>`.
- **Jangan diubah**: Deklarasi XML `<?xml ...?>`, tag `<urlset ...>`, nama file HTML di akhir URL.
- **Cek setelah ganti**: Buka `https://DOMAIN-RESMI-ANDA.com/sitemap.xml` di browser; pastikan tampil sebagai XML rapi tanpa error.

### 5.2. `robots.txt`
- **Lokasi Folder**: `Ruang_Milik_WEBSITE/ (root)`
- **Penanda Pencarian (Ctrl+F)**: `Sitemap:`

**KODE SAAT INI:**
```txt
User-agent: *
Allow: /

Sitemap: https://DOMAIN-DEMO-RUANGMILIK.example/sitemap.xml
```

**KODE PENGGANTI:**
```txt
User-agent: *
Allow: /

Sitemap: https://DOMAIN-RESMI-ANDA.com/sitemap.xml
```

- **Boleh diubah**: URL domain setelah `Sitemap:`.
- **Jangan diubah**: Baris `User-agent: *` dan `Allow: /` jika Anda ingin seluruh halaman terindeks oleh mesin pencari.
- **Cek setelah ganti**: Buka `https://DOMAIN-RESMI-ANDA.com/robots.txt` di browser setelah publikasi.

---

## 6. Panduan Penggantian Embed Google Maps (`pages/lokasi-akses.html`)

- **Lokasi Folder**: `Ruang_Milik_WEBSITE/pages/`
- **Nama File**: `lokasi-akses.html`
- **Posisi Baris Saat Ini**: Baris **151–153**
- **Penanda Pencarian (Ctrl+F)**: `maps.google.com/maps`

**KODE SAAT INI:**
```html
      <div class="map-frame">
        <iframe title="Peta Lokasi Demo Ruang Milik" src="https://maps.google.com/maps?q=-7.741220,110.371180&z=14&output=embed" loading="lazy" referrerpolicy="no-referrer-when-downgrade"></iframe>
      </div>
```

**KODE PENGGANTI (ganti koordinat atau tempel URL embed Google Maps resmi Anda):**
```html
      <div class="map-frame">
        <iframe title="Peta Lokasi Demo Ruang Milik" src="https://maps.google.com/maps?q=LATITUDE_RESMI,LONGITUDE_RESMI&z=14&output=embed" loading="lazy" referrerpolicy="no-referrer-when-downgrade"></iframe>
      </div>
```

- **Boleh diubah**: Nilai atribut `src="..."` (URL embed lokasi proyek Anda) dan `title="..."`.
- **Jangan diubah**: Pembungkus `<div class="map-frame">...</div>`, `loading="lazy"`, serta penutup `</iframe>`.
- **Cek setelah ganti**: Muat ulang `pages/lokasi-akses.html` dan pastikan pin peta menunjuk alamat proyek resmi Anda.

---

## 7. Inventaris & Panduan Penggantian 18 Foto Lokal

Folder `Ruang_Milik_WEBSITE/assets/images/` berisi **tepat 18 foto JPG unik** sesuai batas maksimal paket D103. Untuk mengganti foto tanpa merusak kode HTML/JS, **simpan foto baru dengan nama file yang persis sama** (rekomendasi rasio `1376x768` untuk hero dan `1200x896` atau `4:3` untuk 17 foto lainnya, ukuran ideal `< 350 KB`).

| Kode | Nama File | Dimensi Aktual | Ukuran | Label (ID) | Kategori |
|---|---|---:|---:|---|---|
| `RM-01` | `assets/images/hero-courtyard-house.jpg` | 1376x768 | 289 KB | Fasad Utama Rumah Taman Lumut | `rumah` |
| `RM-02` | `assets/images/prop-house-courtyard.jpg` | 1200x896 | 211 KB | Rumah Halaman Lumut 145 | `rumah` |
| `RM-03` | `assets/images/prop-house-corner.jpg` | 1200x896 | 207 KB | Rumah Hoek Palagan 180 | `rumah` |
| `RM-04` | `assets/images/prop-house-compact.jpg` | 1200x896 | 292 KB | Paviliun Minimalis Oat 78 | `rumah` |
| `RM-05` | `assets/images/prop-apartment-tower.jpg` | 1200x896 | 216 KB | Apartemen Grid Botani | `apartemen` |
| `RM-06` | `assets/images/prop-apartment-loft.jpg` | 1200x896 | 173 KB | Interior Loft Atelier 96 | `apartemen` |
| `RM-07` | `assets/images/prop-land-estate.jpg` | 1200x896 | 240 KB | Kavling Siap Bangun Lembah 320 | `komersial` |
| `RM-08` | `assets/images/prop-commercial-shophouse.jpg` | 1200x896 | 191 KB | Ruko Kolonade Boulevard | `komersial` |
| `RM-09` | `assets/images/prop-commercial-studio.jpg` | 1200x896 | 184 KB | Studio & Kantor Galeri 120 | `komersial` |
| `RM-10` | `assets/images/int-living-room.jpg` | 1200x896 | 202 KB | Ruang Keluarga Menghadap Teras | `rumah` |
| `RM-11` | `assets/images/int-kitchen-dining.jpg` | 1200x896 | 184 KB | Dapur & Ruang Makan Terbuka | `rumah` |
| `RM-12` | `assets/images/int-master-bedroom.jpg` | 1200x896 | 201 KB | Kamar Tidur Utama & Balkon | `apartemen` |
| `RM-13` | `assets/images/fac-clubhouse-lounge.jpg` | 1200x896 | 273 KB | Paviliun Clubhouse & Kolam Refleksi | `fasilitas` |
| `RM-14` | `assets/images/fac-lap-pool.jpg` | 1200x896 | 253 KB | Kolam Renang Penghuni | `fasilitas` |
| `RM-15` | `assets/images/fac-garden-walkway.jpg` | 1200x896 | 345 KB | Jalur Pejalan Kaki & Taman | `fasilitas` |
| `RM-16` | `assets/images/fac-co-working-hall.jpg` | 1200x896 | 228 KB | Perpustakaan & Ruang Kerja Bersama | `fasilitas` |
| `RM-17` | `assets/images/proj-site-progress.jpg` | 1200x896 | 216 KB | Dokumentasi Progres Konstruksi | `fasilitas` |
| `RM-18` | `assets/images/proj-model-maquette.jpg` | 1200x896 | 187 KB | Maket Rencana Induk Kawasan | `fasilitas` |

- **Jika Anda mengganti file foto dengan nama sama**: Tidak perlu mengubah HTML atau JS — cukup bersihkan cache browser (Ctrl+Shift+R) saat memeriksa.
- **Jika Anda mengubah nama file atau subjek foto**: Perbarui path `image`, `altId`, `altEn`, dan `titleId`/`titleEn` di dalam `window.RM_PROPERTIES` serta `window.RM_GALLERY` pada `assets/js/translations.js`, lalu sesuaikan atribut `src` dan `alt` di halaman HTML yang memakainya.

---

## 8. Langkah Pemeriksaan Akhir Setelah Penggantian

1. Lakukan pencarian global (**Ctrl+Shift+F** di VS Code) untuk kata `DOMAIN-DEMO-RUANGMILIK.example` — hasil wajib **0 temuan**.
2. Lakukan pencarian global untuk `6281300001030` dan `halo@ruangmilik.example` — pastikan seluruhnya sudah diganti dengan kontak resmi.
3. Buka `index.html` dan seluruh 11 file di `pages/`:
   - Cek tab browser menampilkan judul baru.
   - Cek pengalih bahasa `ID | EN` tetap memperbarui judul, harga, dan tombol CTA.
   - Cek seluruh **18 foto** muncul tanpa ikon gambar pecah.
   - Cek tidak ada error merah di Console DevTools (`F12`).
4. Setelah diunggah ke domain HTTPS resmi, daftarkan `sitemap.xml` di Google Search Console.
