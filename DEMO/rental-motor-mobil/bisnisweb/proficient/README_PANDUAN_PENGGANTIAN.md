# README PANDUAN PENGGANTIAN — Kinetik Rental (D052)

Panduan praktis berbahasa Indonesia untuk mengubah website demo **Kinetik Rental** (fokus **Rental Mobil**) menjadi website siap pakai milik pelanggan. Seluruh potongan kode di bawah **diambil langsung dari file aktual** di dalam ZIP.

---

## Ringkasan Status Item Penggantian

| Item / Bagian | Status | Data yang Harus Disiapkan | Lokasi File Aktual | Cara Mengganti | Cara Memeriksa |
| :--- | :--- | :--- | :--- | :--- | :--- |
| **Identitas Brand & Logo** | WAJIB DIGANTI (jika bukan Kinetik Rental) | Nama brand, SVG monogram/logo, favicon | `favicon.svg`, `<header>` & `<footer>` di 8 file HTML, `assets/js/translations.js` | Ganti teks `KINETIK` / `Kinetik Rental`, SVG `<svg class="brand-mark">`, dan `favicon.svg` | Buka semua 8 halaman dan cek tab browser serta header/footer |
| **Warna & Tipografi D052** | OPSIONAL / JIKA DIMILIKI PELANGGAN | Kode warna hex brand & pilihan font | `assets/css/style.css` (`:root`), `<link href="...fonts.googleapis...">` di 8 HTML | Edit variabel `--slate-900`, `--glacier-canvas`, `--lime-accent` di `:root` | Periksa kontras teks >= 4.5:1 di desktop & HP |
| **Nomor WhatsApp, Telepon & Email** | WAJIB DIGANTI | Nomor WA format `628...`, telepon tampil, email bisnis | `assets/js/translations.js` (`window.KINETIK_CONFIG`) + fallback `href` di 8 HTML | Cari `6281200000520`, `+62 812-0000-0520`, dan `halo@kinetikrental.example` | Klik semua tombol WA & email di desktop/mobile |
| **Alamat, Jam & Google Maps** | WAJIB DIGANTI | Alamat lengkap, jam buka, koordinat lintang/bujur | `assets/js/translations.js`, `pages/antar-jemput.html`, `pages/panduan-penyewaan.html` | Ganti `-6.2305,106.8095` & teks `footer.address` / `footer.hours` | Cek pin peta & klik `Buka di Google Maps` |
| **Media Sosial** | OPSIONAL / JIKA DIMILIKI PELANGGAN | URL IG, TikTok, LinkedIn resmi | `assets/js/translations.js`, `index.html`, `pages/panduan-penyewaan.html` | Ganti URL berakhiran `.demo` (atau hapus item `<li>` bila tidak punya) | Klik link sosmed di tab baru |
| **Data 6 Unit Mobil & Tarif** | WAJIB DIGANTI | Nama unit, tahun, kursi, koper, transmisi, BBM, fitur, tarif harian/mingguan/bulanan | `assets/js/translations.js` (`window.KINETIK_FLEET`) | Edit setiap objek unit untuk kunci `id` dan `en` | Cek halaman Katalog & Detail (`?unit=...`) |
| **Testimoni & Konten Narasi ID/EN** | WAJIB DIGANTI | Ulasan asli, profil bisnis, syarat resmi, FAQ, biaya zona | `assets/js/translations.js` (`window.KINETIK_I18N.id` & `.en`) | Edit teks pada objek `id` dan padanan `en` | Uji tombol ID dan EN di seluruh 8 halaman |
| **12 Aset Foto WebP** | WAJIB DIGANTI | 12 foto mobil asli milik klien/berlisensi komersial | `assets/images/*.webp` & `window.KINETIK_GALLERY` | Timpa file `.webp` dengan nama sama (rasio serupa) atau sesuaikan nama di `translations.js` | Buka galeri Lightbox & cek semua 12 foto tampil tajam |
| **Domain Final, Canonical, OG, JSON-LD, Sitemap, Robots** | WAJIB DIGANTI | Domain final HTTPS (mis. `https://namabisnis.com`) | 8 file HTML, `sitemap.xml`, `robots.txt` | Ganti `https://kinetikrental.example` (lihat Bagian 7A di bawah) | View Source tiap halaman & cek `sitemap.xml` |
| **Formulir Cek Ketersediaan** | BUTUH PIHAK KETIGA (bila ingin email otomatis) | Akun Formspree / backend jika tidak cukup via WA | `pages/panduan-penyewaan.html` (`#inquiry-form`) & `assets/js/main.js` | Saat ini validasi frontend & kirim ringkasan ke WhatsApp | Isi form & pastikan tombol WA muncul |
| **Booking Otomatis / Database / Payment Gateway / Login** | TIDAK DIGUNAKAN / TIDAK TERMASUK | — | — | Di luar ruang lingkup paket statis | Tidak berlaku |
| **Google Analytics 4 / Tag Manager / Meta Pixel** | TIDAK DIGUNAKAN | — | — | Belum dipasang di paket ini | Tidak berlaku |

---

## 1. Identitas & Branding

- **Nama Brand Demo**: `Kinetik Rental` (tampil sebagai `KINETIK` di header). Cari dengan Ctrl+F di semua file: `Kinetik Rental`, `KINETIK`, `kinetikrental.example`.
- **Logo & Favicon**: Logo memakai SVG inline (`<svg class="brand-mark">`) di header dan footer setiap file HTML, sedangkan ikon browser berada di `favicon.svg`.
- **Warna Utama** (`assets/css/style.css` pada blok `:root`):
  - Slate: `--slate-950: #090e1a;`, `--slate-900: #0f172a;`, `--slate-800: #1e293b;`
  - Glacier White: `--glacier-canvas: #f4f6f8;`, `--glacier-pure: #ffffff;`
  - Electric Lime: `--lime-accent: #b9f527;`, `--lime-hover: #c9ff47;`

---

## 2. Daftar 12 Aset Foto WebP Aktual (Tepat Sesuai Kuota Paket)

Seluruh file foto berada di folder `assets/images/`. Sumber aset demo ini adalah foto otomotif hasil generasi khusus proyek (tanpa watermark, tanpa foto sepeda motor). Sebelum penggunaan komersial oleh pelanggan akhir, disarankan menggantinya dengan foto armada asli milik pelanggan:

1. `assets/images/hero-obsidian-sedan.webp` — Hero Beranda, Unit KR-01 (rasio 16:9, 1376x768)
2. `assets/images/fleet-suv-alpine.webp` — Kartu & detail Unit KR-02 (rasio 4:3, 1200x896)
3. `assets/images/fleet-mpv-executive.webp` — Kartu & detail Unit KR-03 (rasio 4:3, 1200x896)
4. `assets/images/fleet-ev-fastback.webp` — Kartu & detail Unit KR-04 (rasio 4:3, 1200x896)
5. `assets/images/interior-cockpit-slate.webp` — Bab 03 Beranda & Unit KR-05 (rasio 4:3, 1200x896)
6. `assets/images/service-airport-handover.webp` — Hero Antar-Jemput & Unit KR-06 (rasio 16:9, 1376x768)
7. `assets/images/detail-sedan-profile.webp` — Foto detail KR-01 & halaman Tentang (rasio 4:3, 960x720)
8. `assets/images/detail-suv-silhouette.webp` — Foto detail KR-02 & halaman Tentang (rasio 4:3, 960x720)
9. `assets/images/detail-mpv-arrival.webp` — Foto detail KR-03 & halaman Paket (rasio 4:3, 960x720)
10. `assets/images/detail-ev-aerodynamics.webp` — Foto detail KR-04 & halaman Syarat (rasio 4:3, 960x720)
11. `assets/images/detail-cabin-console.webp` — Foto detail KR-05 & OG Detail (rasio 4:3, 960x720)
12. `assets/images/detail-terminal-pickup.webp` — Foto detail KR-06 & halaman Antar-Jemput (rasio 4:3, 960x720)

---

## 3. Data Khusus Kategori Rental Mobil

Buka file `assets/js/translations.js` dan cari bagian berikut:
- **`window.KINETIK_CONFIG`** — Nomor WhatsApp (`6281200000520`), tampilan telepon, email, domain, tautan/embed Google Maps, dan media sosial.
- **`window.KINETIK_FLEET`** — 6 unit mobil (kode `KR-01` s/d `KR-06`). Ubah `name`, `segment`, `year`, `seats`, `luggage`, `transmission`, `fuel`, `engine`, `priceDaily`, `priceWeekly`, `priceMonthly`, `driverFee`, `features`, `summary`, `availability` untuk kedua bahasa (`id` dan `en`).
- **`window.KINETIK_GALLERY`** — 12 caption foto untuk Lightbox dalam bahasa `id` dan `en`.
- **`window.KINETIK_I18N.id.meta` & `.en.meta`** — **Penting:** JavaScript ini ikut memperbarui `<title>` dan `<meta name="description">` secara dinamis ketika tombol bahasa `ID` / `EN` ditekan! Pastikan Anda juga memperbarui nilai `meta` di `assets/js/translations.js` agar selaras dengan HTML statis.

---

## 4. Penggantian Konten Bilingual (ID / EN)

Potongan aktual di `assets/js/translations.js` yang mengendalikan pergantian metadata judul & deskripsi saat pengguna memilih bahasa:

Cari dengan Ctrl+F di `assets/js/translations.js`: `window.KINETIK_I18N`

```javascript
window.KINETIK_I18N = {
  id: {
    meta: {
      index: {
        title: 'Kinetik Rental — Rental Mobil Eksekutif & Harian Terkurasi',
        description: 'Kinetik Rental menghadirkan layanan sewa mobil eksekutif, SUV, MPV korporat, dan mobil listrik dengan standar inspeksi ketat, lepas kunci atau sopir, serta antar-jemput bandara.'
      },
```

**Yang diubah**: Nilai teks di dalam `id: { ... }` dan padanan bahasa Inggris di `en: { ... }`. **Jangan** menghapus nama kunci objek (seperti `index`, `title`, `description`) atau atribut `data-i18n` di HTML.

---

## 7A. Panduan Penggantian SEO Lengkap (Potongan Kode HTML Asli per Halaman)

Catatan umum untuk seluruh bagian di bawah:
- **Posisi pemasangan**: Semua tag `<title>`, `<meta>`, `<link rel="canonical">`, `<link rel="icon">`, Open Graph, Twitter Card, dan `<script type="application/ld+json">` berada di dalam blok `<head> ... </head>` masing-masing file HTML.
- **Yang boleh diubah**: Hanya nilai teks di dalam tag/atribut `content`, `href`, `alt`, atau nilai JSON-LD.
- **Yang tidak boleh diubah**: Struktur tag, atribut `rel`, `property`, `name`, `href` CSS/JS, `class`, `data-i18n`, serta script lokal `translations.js` dan `main.js`.
- **Meta Robots**: Saat ini seluruh 8 halaman memakai `<meta name="robots" content="index, follow">`. Jangan diubah ke `noindex` agar halaman produksi dapat diindeks mesin pencari.
- **Google Analytics / GTM / Pixel**: **TIDAK DIGUNAKAN** pada paket website statis ini.


---

### Halaman: Home / Beranda Rental — File: `index.html`

#### A. Title Tag — `index.html`
- **Lokasi**: Dalam `<head>`
- **Cari dengan Ctrl+F**: `<title>`
- **Posisi pemasangan**: Ganti langsung baris `<title>` yang ada.

**KODE SAAT INI:**
```html
<title>Kinetik Rental — Rental Mobil Eksekutif &amp; Harian Terkurasi</title>
```

**KODE PENGGANTI:**
```html
<title>GANTI_JUDUL_UNIK_INDEX — GANTI_NAMA_BRAND</title>
```
- **Boleh diubah**: Teks judul (usahakan unik 30–60 karakter). **Jangan ubah**: tag `<title></title>`.
- **Pemeriksaan**: Buka halaman di browser dan periksa teks tab, serta perbarui juga `meta.index.title` di `assets/js/translations.js`.

#### B. Meta Description — `index.html`
- **Lokasi**: Dalam `<head>`
- **Cari dengan Ctrl+F**: `name="description"`
- **Posisi pemasangan**: Ganti nilai `content` pada tag yang sama.

**KODE SAAT INI:**
```html
<meta name="description" content="Kinetik Rental menghadirkan layanan sewa mobil eksekutif, SUV, MPV korporat, dan mobil listrik dengan standar inspeksi ketat, lepas kunci atau sopir, serta antar-jemput bandara.">
```

**KODE PENGGANTI:**
```html
<meta name="description" content="GANTI_DESKRIPSI_UNIK_HALAMAN_INDEX_120_SD_160_KARAKTER">
```
- **Boleh diubah**: Isi atribut `content`. **Jangan ubah**: `name="description"`.
- **Pemeriksaan**: Pastikan muncul tepat 1 kali di View Source dan perbarui `meta.index.description` di `assets/js/translations.js`.

#### C. Meta Robots & Canonical URL — `index.html`
- **Lokasi**: Dalam `<head>`
- **Cari dengan Ctrl+F**: `rel="canonical"`
- **Posisi pemasangan**: Tepat di bawah `<meta name="robots">`.

**KODE SAAT INI:**
```html
<meta name="robots" content="index, follow">
<link rel="canonical" href="https://kinetikrental.example/">
```

**KODE PENGGANTI:**
```html
<meta name="robots" content="index, follow">
<link rel="canonical" href="https://GANTI_DENGAN_DOMAIN_FINAL/">
```
- **Boleh diubah**: Domain `https://kinetikrental.example` diganti domain HTTPS final. Biarkan `index, follow` agar halaman dapat diindeks.
- **Pemeriksaan**: Buka URL canonical baru di browser dan pastikan menuju halaman yang sama tanpa error 404.

#### D. Favicon — `index.html`
- **Lokasi**: Dalam `<head>`
- **Cari dengan Ctrl+F**: `rel="icon"`
- **Posisi pemasangan**: Di bawah `<link rel="canonical">`.

**KODE SAAT INI:**
```html
<link rel="icon" type="image/svg+xml" href="favicon.svg">
```

**KODE PENGGANTI:**
```html
<link rel="icon" type="image/svg+xml" href="favicon.svg">
```
- **Boleh diubah**: Ganti file `favicon.svg` di root folder dengan logo ikon brand pelanggan (format SVG persegi disarankan). **Jangan ubah**: path relatif `../` pada halaman di dalam `pages/`.
- **Pemeriksaan**: Refresh halaman (`Ctrl+Shift+R`) dan pastikan ikon tab berubah.

#### E. Open Graph — `index.html`
- **Lokasi**: Dalam `<head>`
- **Cari dengan Ctrl+F**: `property="og:type"`
- **Posisi pemasangan**: Blok metadata sosial setelah `<link rel="icon">`.

**KODE SAAT INI:**
```html
<meta property="og:type" content="website">
  <meta property="og:site_name" content="Kinetik Rental">
  <meta property="og:locale" content="id_ID">
  <meta property="og:locale:alternate" content="en_US">
  <meta property="og:url" content="https://kinetikrental.example/">
  <meta property="og:title" content="Kinetik Rental — Rental Mobil Eksekutif &amp; Harian Terkurasi">
  <meta property="og:description" content="Sewa mobil eksekutif, SUV touring, MPV korporat, dan mobil listrik dengan inspeksi 32 titik, lepas kunci atau sopir, serta antar-jemput bandara.">
  <meta property="og:image" content="https://kinetikrental.example/assets/images/hero-obsidian-sedan.webp">
```

**KODE PENGGANTI:**
```html
<meta property="og:type" content="website">
  <meta property="og:site_name" content="Kinetik Rental">
  <meta property="og:locale" content="id_ID">
  <meta property="og:locale:alternate" content="en_US">
  <meta property="og:url" content="https://GANTI_DENGAN_DOMAIN_FINAL/">
  <meta property="og:title" content="Kinetik Rental — Rental Mobil Eksekutif &amp; Harian Terkurasi">
  <meta property="og:description" content="Sewa mobil eksekutif, SUV touring, MPV korporat, dan mobil listrik dengan inspeksi 32 titik, lepas kunci atau sopir, serta antar-jemput bandara.">
  <meta property="og:image" content="https://GANTI_DENGAN_DOMAIN_FINAL/assets/images/hero-obsidian-sedan.webp">
```
- **Boleh diubah**: Ganti `https://kinetikrental.example`, `og:site_name`, `og:title`, `og:description`, dan path `og:image` ke URL gambar publik final. **Jangan ubah**: nama atribut `property="og:..."`.
- **Pemeriksaan**: Uji link menggunakan alat debug pratinjau media sosial setelah website online.

#### F. Twitter / X Card — `index.html`
- **Lokasi**: Dalam `<head>`
- **Cari dengan Ctrl+F**: `name="twitter:card"`
- **Posisi pemasangan**: Tepat di bawah blok Open Graph.

**KODE SAAT INI:**
```html
<meta name="twitter:card" content="summary_large_image">
  <meta name="twitter:title" content="Kinetik Rental — Rental Mobil Eksekutif &amp; Harian Terkurasi">
  <meta name="twitter:description" content="Armada mobil terkurasi dengan inspeksi 32 titik, opsi lepas kunci atau sopir, serta antar-jemput bandara.">
  <meta name="twitter:image" content="https://kinetikrental.example/assets/images/hero-obsidian-sedan.webp">
```

**KODE PENGGANTI:**
```html
<meta name="twitter:card" content="summary_large_image">
  <meta name="twitter:title" content="Kinetik Rental — Rental Mobil Eksekutif &amp; Harian Terkurasi">
  <meta name="twitter:description" content="Armada mobil terkurasi dengan inspeksi 32 titik, opsi lepas kunci atau sopir, serta antar-jemput bandara.">
  <meta name="twitter:image" content="https://GANTI_DENGAN_DOMAIN_FINAL/assets/images/hero-obsidian-sedan.webp">
```
- **Boleh diubah**: Nilai `content` pada `twitter:title`, `twitter:description`, dan `twitter:image`. **Jangan ubah**: `name="twitter:card"`.
- **Pemeriksaan**: Pastikan URL `twitter:image` dapat dibuka langsung di browser setelah deploy.

#### G. Structured Data (JSON-LD) — `index.html`
- **Lokasi**: Sebelum `</head>`
- **Cari dengan Ctrl+F**: `application/ld+json`
- **Posisi pemasangan**: Tetap di dalam `<head>` sebelum tag penutup `</head>`.

**KODE SAAT INI:**
```html
<script type="application/ld+json">
  {
    "@context": "https://schema.org",
    "@type": "AutoRental",
    "name": "Kinetik Rental",
    "url": "https://kinetikrental.example/",
    "image": "https://kinetikrental.example/assets/images/hero-obsidian-sedan.webp",
    "telephone": "+62-812-0000-0520",
    "email": "halo@kinetikrental.example",
    "priceRange": "Rp1450000-Rp2450000",
    "address": {
      "@type": "PostalAddress",
      "streetAddress": "Jl. Senopati Raya No. 48, Kebayoran Baru",
      "addressLocality": "Jakarta Selatan",
      "postalCode": "12110",
      "addressCountry": "ID"
    },
    "geo": {
      "@type": "GeoCoordinates",
      "latitude": -6.2305,
      "longitude": 106.8095
    },
    "openingHours": "Mo-Su 07:00-22:00",
    "description": "Layanan rental mobil eksekutif, SUV, MPV korporat, dan mobil listrik (data demo)."
  }
  </script>
```

**KODE PENGGANTI:**
```html
<script type="application/ld+json">
  {
    "@context": "https://schema.org",
    "@type": "AutoRental",
    "name": "Kinetik Rental",
    "url": "https://GANTI_DENGAN_DOMAIN_FINAL/",
    "image": "https://GANTI_DENGAN_DOMAIN_FINAL/assets/images/hero-obsidian-sedan.webp",
    "telephone": "GANTI_NOMOR_TELEPON_INTERNASIONAL",
    "email": "GANTI_EMAIL_BISNIS",
    "priceRange": "Rp1450000-Rp2450000",
    "address": {
      "@type": "PostalAddress",
      "streetAddress": "GANTI_ALAMAT_JALAN",
      "addressLocality": "Jakarta Selatan",
      "postalCode": "12110",
      "addressCountry": "ID"
    },
    "geo": {
      "@type": "GeoCoordinates",
      "latitude": -6.2305,
      "longitude": 106.8095
    },
    "openingHours": "Mo-Su 07:00-22:00",
    "description": "Layanan rental mobil eksekutif, SUV, MPV korporat, dan mobil listrik (data demo)."
  }
  </script>
```
- **Boleh diubah**: Nama, URL, telepon, email, alamat, koordinat, jam buka sesuai fakta bisnis asli (jangan mengarang rating/review). **Jangan ubah**: sintaks JSON (koma dan tanda kutip ganda) atau `@context`.
- **Pemeriksaan**: Validasi di Google Rich Results Test atau Schema Markup Validator.

#### H. Heading Utama (`<h1>`) — `index.html`
- **Lokasi**: Di dalam `<main>`
- **Cari dengan Ctrl+F**: `<h1`
- **Posisi pemasangan**: Satu `<h1>` utama di bagian hero halaman.

**KODE SAAT INI:**
```html
<h1 class="hero-title" data-i18n="home.title">Presisi di setiap kilometer perjalanan.</h1>
```

**KODE PENGGANTI:**
```html
<h1 class="hero-title" data-i18n="home.title">GANTI_HEADING_UTAMA_HALAMAN</h1>
```
- **Boleh diubah**: Teks heading utama (jangan lupa ubah teks yang sama di `assets/js/translations.js` sesuai atribut `data-i18n` agar perubahan tidak tertimpa saat JS berjalan). **Jangan ubah**: `class` maupun `data-i18n`.
- **Pemeriksaan**: Pastikan tetap hanya ada 1 tag `<h1>` per halaman.

#### I. Gambar & Alt Text — `index.html`
- **Lokasi**: Di dalam `<main>`
- **Cari dengan Ctrl+F**: `<img src=`
- **Posisi pemasangan**: Pertahankan elemen `<img>` di posisi semula.

**KODE SAAT INI:**
```html
<img src="assets/images/hero-obsidian-sedan.webp" alt="Sedan Eksekutif Obsidian Kinetik Rental di paviliun beton minimalis" fetchpriority="high" decoding="async" width="1376" height="768">
```

**KODE PENGGANTI:**
```html
<img src="assets/images/hero-obsidian-sedan.webp" alt="GANTI_DESKRIPSI_FOTO_SESUAI_ISI_GAMBAR" fetchpriority="high" decoding="async" width="1376" height="768">
```
- **Boleh diubah**: Nilai `alt` (dan `src` bila nama file gambar diubah). **Jangan ubah**: `loading`, `decoding`, `width`, `height`, `id`, atau `data-gallery-file`.
- **Pemeriksaan**: Pastikan gambar tampil normal dan tidak ada icon *broken image*.

---

### Halaman: Tentang Kami — File: `pages/tentang.html`

#### A. Title Tag — `pages/tentang.html`
- **Lokasi**: Dalam `<head>`
- **Cari dengan Ctrl+F**: `<title>`
- **Posisi pemasangan**: Ganti langsung baris `<title>` yang ada.

**KODE SAAT INI:**
```html
<title>Tentang Kami — Kinetik Rental Mobil</title>
```

**KODE PENGGANTI:**
```html
<title>GANTI_JUDUL_UNIK_TENTANG — GANTI_NAMA_BRAND</title>
```
- **Boleh diubah**: Teks judul (usahakan unik 30–60 karakter). **Jangan ubah**: tag `<title></title>`.
- **Pemeriksaan**: Buka halaman di browser dan periksa teks tab, serta perbarui juga `meta.tentang.title` di `assets/js/translations.js`.

#### B. Meta Description — `pages/tentang.html`
- **Lokasi**: Dalam `<head>`
- **Cari dengan Ctrl+F**: `name="description"`
- **Posisi pemasangan**: Ganti nilai `content` pada tag yang sama.

**KODE SAAT INI:**
```html
<meta name="description" content="Kenali profil Kinetik Rental, standar perawatan 32 titik, pengalaman operasional, area layanan, serta komitmen keselamatan setiap perjalanan mobil Anda.">
```

**KODE PENGGANTI:**
```html
<meta name="description" content="GANTI_DESKRIPSI_UNIK_HALAMAN_TENTANG_120_SD_160_KARAKTER">
```
- **Boleh diubah**: Isi atribut `content`. **Jangan ubah**: `name="description"`.
- **Pemeriksaan**: Pastikan muncul tepat 1 kali di View Source dan perbarui `meta.tentang.description` di `assets/js/translations.js`.

#### C. Meta Robots & Canonical URL — `pages/tentang.html`
- **Lokasi**: Dalam `<head>`
- **Cari dengan Ctrl+F**: `rel="canonical"`
- **Posisi pemasangan**: Tepat di bawah `<meta name="robots">`.

**KODE SAAT INI:**
```html
<meta name="robots" content="index, follow">
<link rel="canonical" href="https://kinetikrental.example/pages/tentang.html">
```

**KODE PENGGANTI:**
```html
<meta name="robots" content="index, follow">
<link rel="canonical" href="https://GANTI_DENGAN_DOMAIN_FINAL/pages/tentang.html">
```
- **Boleh diubah**: Domain `https://kinetikrental.example` diganti domain HTTPS final. Biarkan `index, follow` agar halaman dapat diindeks.
- **Pemeriksaan**: Buka URL canonical baru di browser dan pastikan menuju halaman yang sama tanpa error 404.

#### D. Favicon — `pages/tentang.html`
- **Lokasi**: Dalam `<head>`
- **Cari dengan Ctrl+F**: `rel="icon"`
- **Posisi pemasangan**: Di bawah `<link rel="canonical">`.

**KODE SAAT INI:**
```html
<link rel="icon" type="image/svg+xml" href="../favicon.svg">
```

**KODE PENGGANTI:**
```html
<link rel="icon" type="image/svg+xml" href="../favicon.svg">
```
- **Boleh diubah**: Ganti file `favicon.svg` di root folder dengan logo ikon brand pelanggan (format SVG persegi disarankan). **Jangan ubah**: path relatif `../` pada halaman di dalam `pages/`.
- **Pemeriksaan**: Refresh halaman (`Ctrl+Shift+R`) dan pastikan ikon tab berubah.

#### E. Open Graph — `pages/tentang.html`
- **Lokasi**: Dalam `<head>`
- **Cari dengan Ctrl+F**: `property="og:type"`
- **Posisi pemasangan**: Blok metadata sosial setelah `<link rel="icon">`.

**KODE SAAT INI:**
```html
<meta property="og:type" content="website">
  <meta property="og:site_name" content="Kinetik Rental">
  <meta property="og:locale" content="id_ID">
  <meta property="og:locale:alternate" content="en_US">
  <meta property="og:url" content="https://kinetikrental.example/pages/tentang.html">
  <meta property="og:title" content="Tentang Kami — Kinetik Rental Mobil">
  <meta property="og:description" content="Profil penyedia rental mobil terkurasi dengan inspeksi 32 titik dan cakupan operasional Jabodetabek.">
  <meta property="og:image" content="https://kinetikrental.example/assets/images/interior-cockpit-slate.webp">
```

**KODE PENGGANTI:**
```html
<meta property="og:type" content="website">
  <meta property="og:site_name" content="Kinetik Rental">
  <meta property="og:locale" content="id_ID">
  <meta property="og:locale:alternate" content="en_US">
  <meta property="og:url" content="https://GANTI_DENGAN_DOMAIN_FINAL/pages/tentang.html">
  <meta property="og:title" content="Tentang Kami — Kinetik Rental Mobil">
  <meta property="og:description" content="Profil penyedia rental mobil terkurasi dengan inspeksi 32 titik dan cakupan operasional Jabodetabek.">
  <meta property="og:image" content="https://GANTI_DENGAN_DOMAIN_FINAL/assets/images/interior-cockpit-slate.webp">
```
- **Boleh diubah**: Ganti `https://kinetikrental.example`, `og:site_name`, `og:title`, `og:description`, dan path `og:image` ke URL gambar publik final. **Jangan ubah**: nama atribut `property="og:..."`.
- **Pemeriksaan**: Uji link menggunakan alat debug pratinjau media sosial setelah website online.

#### F. Twitter / X Card — `pages/tentang.html`
- **Lokasi**: Dalam `<head>`
- **Cari dengan Ctrl+F**: `name="twitter:card"`
- **Posisi pemasangan**: Tepat di bawah blok Open Graph.

**KODE SAAT INI:**
```html
<meta name="twitter:card" content="summary_large_image">
  <meta name="twitter:title" content="Tentang Kami — Kinetik Rental Mobil">
  <meta name="twitter:description" content="Profil penyedia rental mobil terkurasi dengan inspeksi 32 titik dan cakupan operasional Jabodetabek.">
  <meta name="twitter:image" content="https://kinetikrental.example/assets/images/interior-cockpit-slate.webp">
```

**KODE PENGGANTI:**
```html
<meta name="twitter:card" content="summary_large_image">
  <meta name="twitter:title" content="Tentang Kami — Kinetik Rental Mobil">
  <meta name="twitter:description" content="Profil penyedia rental mobil terkurasi dengan inspeksi 32 titik dan cakupan operasional Jabodetabek.">
  <meta name="twitter:image" content="https://GANTI_DENGAN_DOMAIN_FINAL/assets/images/interior-cockpit-slate.webp">
```
- **Boleh diubah**: Nilai `content` pada `twitter:title`, `twitter:description`, dan `twitter:image`. **Jangan ubah**: `name="twitter:card"`.
- **Pemeriksaan**: Pastikan URL `twitter:image` dapat dibuka langsung di browser setelah deploy.

#### G. Structured Data (JSON-LD) — `pages/tentang.html`
- **Lokasi**: Sebelum `</head>`
- **Cari dengan Ctrl+F**: `application/ld+json`
- **Posisi pemasangan**: Tetap di dalam `<head>` sebelum tag penutup `</head>`.

**KODE SAAT INI:**
```html
<script type="application/ld+json">
  {
    "@context": "https://schema.org",
    "@type": "AboutPage",
    "name": "Tentang Kami — Kinetik Rental Mobil",
    "url": "https://kinetikrental.example/pages/tentang.html",
    "mainEntity": {
      "@type": "AutoRental",
      "name": "Kinetik Rental",
      "telephone": "+62-812-0000-0520",
      "email": "halo@kinetikrental.example"
    }
  }
  </script>
```

**KODE PENGGANTI:**
```html
<script type="application/ld+json">
  {
    "@context": "https://schema.org",
    "@type": "AboutPage",
    "name": "Tentang Kami — Kinetik Rental Mobil",
    "url": "https://GANTI_DENGAN_DOMAIN_FINAL/pages/tentang.html",
    "mainEntity": {
      "@type": "AutoRental",
      "name": "Kinetik Rental",
      "telephone": "GANTI_NOMOR_TELEPON_INTERNASIONAL",
      "email": "GANTI_EMAIL_BISNIS"
    }
  }
  </script>
```
- **Boleh diubah**: Nama, URL, telepon, email, alamat, koordinat, jam buka sesuai fakta bisnis asli (jangan mengarang rating/review). **Jangan ubah**: sintaks JSON (koma dan tanda kutip ganda) atau `@context`.
- **Pemeriksaan**: Validasi di Google Rich Results Test atau Schema Markup Validator.

#### H. Heading Utama (`<h1>`) — `pages/tentang.html`
- **Lokasi**: Di dalam `<main>`
- **Cari dengan Ctrl+F**: `<h1`
- **Posisi pemasangan**: Satu `<h1>` utama di bagian hero halaman.

**KODE SAAT INI:**
```html
<h1 class="page-hero-title" data-i18n="about.title">Dibangun untuk ketenangan berkendara tanpa distraksi.</h1>
```

**KODE PENGGANTI:**
```html
<h1 class="page-hero-title" data-i18n="about.title">GANTI_HEADING_UTAMA_HALAMAN</h1>
```
- **Boleh diubah**: Teks heading utama (jangan lupa ubah teks yang sama di `assets/js/translations.js` sesuai atribut `data-i18n` agar perubahan tidak tertimpa saat JS berjalan). **Jangan ubah**: `class` maupun `data-i18n`.
- **Pemeriksaan**: Pastikan tetap hanya ada 1 tag `<h1>` per halaman.

#### I. Gambar & Alt Text — `pages/tentang.html`
- **Lokasi**: Di dalam `<main>`
- **Cari dengan Ctrl+F**: `<img src=`
- **Posisi pemasangan**: Pertahankan elemen `<img>` di posisi semula.

**KODE SAAT INI:**
```html
<img src="../assets/images/detail-sedan-profile.webp" alt="Profil samping sedan eksekutif Kinetik Rental" loading="lazy" decoding="async" width="960" height="720">
```

**KODE PENGGANTI:**
```html
<img src="../assets/images/detail-sedan-profile.webp" alt="GANTI_DESKRIPSI_FOTO_SESUAI_ISI_GAMBAR" loading="lazy" decoding="async" width="960" height="720">
```
- **Boleh diubah**: Nilai `alt` (dan `src` bila nama file gambar diubah). **Jangan ubah**: `loading`, `decoding`, `width`, `height`, `id`, atau `data-gallery-file`.
- **Pemeriksaan**: Pastikan gambar tampil normal dan tidak ada icon *broken image*.

#### J. Breadcrumb & Internal Link — `pages/tentang.html`
- **Lokasi**: Di dalam `.page-hero` sebelum judul `<h1>`
- **Cari dengan Ctrl+F**: `class="breadcrumb"`

**KODE SAAT INI:**
```html
<nav class="breadcrumb" aria-label="Breadcrumb">
          <a href="../index.html" data-i18n="common.breadcrumbHome">Beranda</a>
          <span aria-hidden="true">/</span>
          <span class="current" data-i18n="about.crumb">Tentang Kami</span>
        </nav>
```

**KODE PENGGANTI:**
```html
<nav class="breadcrumb" aria-label="Breadcrumb">
          <a href="../index.html" data-i18n="common.breadcrumbHome">Beranda</a>
          <span aria-hidden="true">/</span>
          <span class="current" data-i18n="about.crumb">Tentang Kami</span>
        </nav>
```
- **Catatan**: Pertahankan `href="../index.html"` dan tautan relatif lain kecuali Anda mengganti nama file HTML di folder `pages/`. Jika nama file diubah, perbarui juga di header, footer, `sitemap.xml`, dan `main.js`.
- **Pemeriksaan**: Klik tautan breadcrumb dan pastikan mengarah ke halaman yang benar.

---

### Halaman: Katalog Armada Mobil — File: `pages/katalog.html`

#### A. Title Tag — `pages/katalog.html`
- **Lokasi**: Dalam `<head>`
- **Cari dengan Ctrl+F**: `<title>`
- **Posisi pemasangan**: Ganti langsung baris `<title>` yang ada.

**KODE SAAT INI:**
```html
<title>Katalog Armada Mobil — Kinetik Rental</title>
```

**KODE PENGGANTI:**
```html
<title>GANTI_JUDUL_UNIK_KATALOG — GANTI_NAMA_BRAND</title>
```
- **Boleh diubah**: Teks judul (usahakan unik 30–60 karakter). **Jangan ubah**: tag `<title></title>`.
- **Pemeriksaan**: Buka halaman di browser dan periksa teks tab, serta perbarui juga `meta.katalog.title` di `assets/js/translations.js`.

#### B. Meta Description — `pages/katalog.html`
- **Lokasi**: Dalam `<head>`
- **Cari dengan Ctrl+F**: `name="description"`
- **Posisi pemasangan**: Ganti nilai `content` pada tag yang sama.

**KODE SAAT INI:**
```html
<meta name="description" content="Jelajahi koleksi mobil sewa Kinetik Rental: sedan eksekutif, SUV premium, MPV captain seat, dan sedan listrik lengkap dengan transmisi, kapasitas, serta tarif referensi.">
```

**KODE PENGGANTI:**
```html
<meta name="description" content="GANTI_DESKRIPSI_UNIK_HALAMAN_KATALOG_120_SD_160_KARAKTER">
```
- **Boleh diubah**: Isi atribut `content`. **Jangan ubah**: `name="description"`.
- **Pemeriksaan**: Pastikan muncul tepat 1 kali di View Source dan perbarui `meta.katalog.description` di `assets/js/translations.js`.

#### C. Meta Robots & Canonical URL — `pages/katalog.html`
- **Lokasi**: Dalam `<head>`
- **Cari dengan Ctrl+F**: `rel="canonical"`
- **Posisi pemasangan**: Tepat di bawah `<meta name="robots">`.

**KODE SAAT INI:**
```html
<meta name="robots" content="index, follow">
<link rel="canonical" href="https://kinetikrental.example/pages/katalog.html">
```

**KODE PENGGANTI:**
```html
<meta name="robots" content="index, follow">
<link rel="canonical" href="https://GANTI_DENGAN_DOMAIN_FINAL/pages/katalog.html">
```
- **Boleh diubah**: Domain `https://kinetikrental.example` diganti domain HTTPS final. Biarkan `index, follow` agar halaman dapat diindeks.
- **Pemeriksaan**: Buka URL canonical baru di browser dan pastikan menuju halaman yang sama tanpa error 404.

#### D. Favicon — `pages/katalog.html`
- **Lokasi**: Dalam `<head>`
- **Cari dengan Ctrl+F**: `rel="icon"`
- **Posisi pemasangan**: Di bawah `<link rel="canonical">`.

**KODE SAAT INI:**
```html
<link rel="icon" type="image/svg+xml" href="../favicon.svg">
```

**KODE PENGGANTI:**
```html
<link rel="icon" type="image/svg+xml" href="../favicon.svg">
```
- **Boleh diubah**: Ganti file `favicon.svg` di root folder dengan logo ikon brand pelanggan (format SVG persegi disarankan). **Jangan ubah**: path relatif `../` pada halaman di dalam `pages/`.
- **Pemeriksaan**: Refresh halaman (`Ctrl+Shift+R`) dan pastikan ikon tab berubah.

#### E. Open Graph — `pages/katalog.html`
- **Lokasi**: Dalam `<head>`
- **Cari dengan Ctrl+F**: `property="og:type"`
- **Posisi pemasangan**: Blok metadata sosial setelah `<link rel="icon">`.

**KODE SAAT INI:**
```html
<meta property="og:type" content="website">
  <meta property="og:site_name" content="Kinetik Rental">
  <meta property="og:locale" content="id_ID">
  <meta property="og:locale:alternate" content="en_US">
  <meta property="og:url" content="https://kinetikrental.example/pages/katalog.html">
  <meta property="og:title" content="Katalog Armada Mobil — Kinetik Rental">
  <meta property="og:description" content="Koleksi mobil sewa terkurasi: sedan eksekutif, SUV touring, MPV korporat, dan mobil listrik.">
  <meta property="og:image" content="https://kinetikrental.example/assets/images/fleet-suv-alpine.webp">
```

**KODE PENGGANTI:**
```html
<meta property="og:type" content="website">
  <meta property="og:site_name" content="Kinetik Rental">
  <meta property="og:locale" content="id_ID">
  <meta property="og:locale:alternate" content="en_US">
  <meta property="og:url" content="https://GANTI_DENGAN_DOMAIN_FINAL/pages/katalog.html">
  <meta property="og:title" content="Katalog Armada Mobil — Kinetik Rental">
  <meta property="og:description" content="Koleksi mobil sewa terkurasi: sedan eksekutif, SUV touring, MPV korporat, dan mobil listrik.">
  <meta property="og:image" content="https://GANTI_DENGAN_DOMAIN_FINAL/assets/images/fleet-suv-alpine.webp">
```
- **Boleh diubah**: Ganti `https://kinetikrental.example`, `og:site_name`, `og:title`, `og:description`, dan path `og:image` ke URL gambar publik final. **Jangan ubah**: nama atribut `property="og:..."`.
- **Pemeriksaan**: Uji link menggunakan alat debug pratinjau media sosial setelah website online.

#### F. Twitter / X Card — `pages/katalog.html`
- **Lokasi**: Dalam `<head>`
- **Cari dengan Ctrl+F**: `name="twitter:card"`
- **Posisi pemasangan**: Tepat di bawah blok Open Graph.

**KODE SAAT INI:**
```html
<meta name="twitter:card" content="summary_large_image">
  <meta name="twitter:title" content="Katalog Armada Mobil — Kinetik Rental">
  <meta name="twitter:description" content="Koleksi mobil sewa terkurasi: sedan eksekutif, SUV touring, MPV korporat, dan mobil listrik.">
  <meta name="twitter:image" content="https://kinetikrental.example/assets/images/fleet-suv-alpine.webp">
```

**KODE PENGGANTI:**
```html
<meta name="twitter:card" content="summary_large_image">
  <meta name="twitter:title" content="Katalog Armada Mobil — Kinetik Rental">
  <meta name="twitter:description" content="Koleksi mobil sewa terkurasi: sedan eksekutif, SUV touring, MPV korporat, dan mobil listrik.">
  <meta name="twitter:image" content="https://GANTI_DENGAN_DOMAIN_FINAL/assets/images/fleet-suv-alpine.webp">
```
- **Boleh diubah**: Nilai `content` pada `twitter:title`, `twitter:description`, dan `twitter:image`. **Jangan ubah**: `name="twitter:card"`.
- **Pemeriksaan**: Pastikan URL `twitter:image` dapat dibuka langsung di browser setelah deploy.

#### G. Structured Data (JSON-LD) — `pages/katalog.html`
- **Lokasi**: Sebelum `</head>`
- **Cari dengan Ctrl+F**: `application/ld+json`
- **Posisi pemasangan**: Tetap di dalam `<head>` sebelum tag penutup `</head>`.

**KODE SAAT INI:**
```html
<script type="application/ld+json">
  {
    "@context": "https://schema.org",
    "@type": "CollectionPage",
    "name": "Katalog Armada Mobil — Kinetik Rental",
    "url": "https://kinetikrental.example/pages/katalog.html",
    "description": "Daftar unit mobil sewa Kinetik Rental (data demo)."
  }
  </script>
```

**KODE PENGGANTI:**
```html
<script type="application/ld+json">
  {
    "@context": "https://schema.org",
    "@type": "CollectionPage",
    "name": "Katalog Armada Mobil — Kinetik Rental",
    "url": "https://GANTI_DENGAN_DOMAIN_FINAL/pages/katalog.html",
    "description": "Daftar unit mobil sewa Kinetik Rental (data demo)."
  }
  </script>
```
- **Boleh diubah**: Nama, URL, telepon, email, alamat, koordinat, jam buka sesuai fakta bisnis asli (jangan mengarang rating/review). **Jangan ubah**: sintaks JSON (koma dan tanda kutip ganda) atau `@context`.
- **Pemeriksaan**: Validasi di Google Rich Results Test atau Schema Markup Validator.

#### H. Heading Utama (`<h1>`) — `pages/katalog.html`
- **Lokasi**: Di dalam `<main>`
- **Cari dengan Ctrl+F**: `<h1`
- **Posisi pemasangan**: Satu `<h1>` utama di bagian hero halaman.

**KODE SAAT INI:**
```html
<h1 class="page-hero-title" data-i18n="catalog.title">Katalog kendaraan roda empat terkurasi.</h1>
```

**KODE PENGGANTI:**
```html
<h1 class="page-hero-title" data-i18n="catalog.title">GANTI_HEADING_UTAMA_HALAMAN</h1>
```
- **Boleh diubah**: Teks heading utama (jangan lupa ubah teks yang sama di `assets/js/translations.js` sesuai atribut `data-i18n` agar perubahan tidak tertimpa saat JS berjalan). **Jangan ubah**: `class` maupun `data-i18n`.
- **Pemeriksaan**: Pastikan tetap hanya ada 1 tag `<h1>` per halaman.

#### J. Breadcrumb & Internal Link — `pages/katalog.html`
- **Lokasi**: Di dalam `.page-hero` sebelum judul `<h1>`
- **Cari dengan Ctrl+F**: `class="breadcrumb"`

**KODE SAAT INI:**
```html
<nav class="breadcrumb" aria-label="Breadcrumb">
          <a href="../index.html" data-i18n="common.breadcrumbHome">Beranda</a>
          <span aria-hidden="true">/</span>
          <span class="current" data-i18n="catalog.crumb">Katalog Mobil</span>
        </nav>
```

**KODE PENGGANTI:**
```html
<nav class="breadcrumb" aria-label="Breadcrumb">
          <a href="../index.html" data-i18n="common.breadcrumbHome">Beranda</a>
          <span aria-hidden="true">/</span>
          <span class="current" data-i18n="catalog.crumb">Katalog Mobil</span>
        </nav>
```
- **Catatan**: Pertahankan `href="../index.html"` dan tautan relatif lain kecuali Anda mengganti nama file HTML di folder `pages/`. Jika nama file diubah, perbarui juga di header, footer, `sitemap.xml`, dan `main.js`.
- **Pemeriksaan**: Klik tautan breadcrumb dan pastikan mengarah ke halaman yang benar.

---

### Halaman: Detail Kendaraan — File: `pages/detail-kendaraan.html`

#### A. Title Tag — `pages/detail-kendaraan.html`
- **Lokasi**: Dalam `<head>`
- **Cari dengan Ctrl+F**: `<title>`
- **Posisi pemasangan**: Ganti langsung baris `<title>` yang ada.

**KODE SAAT INI:**
```html
<title>Detail Kendaraan &amp; Estimasi Sewa — Kinetik Rental</title>
```

**KODE PENGGANTI:**
```html
<title>GANTI_JUDUL_UNIK_DETAIL — GANTI_NAMA_BRAND</title>
```
- **Boleh diubah**: Teks judul (usahakan unik 30–60 karakter). **Jangan ubah**: tag `<title></title>`.
- **Pemeriksaan**: Buka halaman di browser dan periksa teks tab, serta perbarui juga `meta.detail.title` di `assets/js/translations.js`.

#### B. Meta Description — `pages/detail-kendaraan.html`
- **Lokasi**: Dalam `<head>`
- **Cari dengan Ctrl+F**: `name="description"`
- **Posisi pemasangan**: Ganti nilai `content` pada tag yang sama.

**KODE SAAT INI:**
```html
<meta name="description" content="Lihat spesifikasi lengkap unit mobil pilihan, galeri interior-eksterior, tarif harian hingga bulanan, dan estimasi biaya sewa sebelum konfirmasi ketersediaan.">
```

**KODE PENGGANTI:**
```html
<meta name="description" content="GANTI_DESKRIPSI_UNIK_HALAMAN_DETAIL_120_SD_160_KARAKTER">
```
- **Boleh diubah**: Isi atribut `content`. **Jangan ubah**: `name="description"`.
- **Pemeriksaan**: Pastikan muncul tepat 1 kali di View Source dan perbarui `meta.detail.description` di `assets/js/translations.js`.

#### C. Meta Robots & Canonical URL — `pages/detail-kendaraan.html`
- **Lokasi**: Dalam `<head>`
- **Cari dengan Ctrl+F**: `rel="canonical"`
- **Posisi pemasangan**: Tepat di bawah `<meta name="robots">`.

**KODE SAAT INI:**
```html
<meta name="robots" content="index, follow">
<link rel="canonical" href="https://kinetikrental.example/pages/detail-kendaraan.html">
```

**KODE PENGGANTI:**
```html
<meta name="robots" content="index, follow">
<link rel="canonical" href="https://GANTI_DENGAN_DOMAIN_FINAL/pages/detail-kendaraan.html">
```
- **Boleh diubah**: Domain `https://kinetikrental.example` diganti domain HTTPS final. Biarkan `index, follow` agar halaman dapat diindeks.
- **Pemeriksaan**: Buka URL canonical baru di browser dan pastikan menuju halaman yang sama tanpa error 404.

#### D. Favicon — `pages/detail-kendaraan.html`
- **Lokasi**: Dalam `<head>`
- **Cari dengan Ctrl+F**: `rel="icon"`
- **Posisi pemasangan**: Di bawah `<link rel="canonical">`.

**KODE SAAT INI:**
```html
<link rel="icon" type="image/svg+xml" href="../favicon.svg">
```

**KODE PENGGANTI:**
```html
<link rel="icon" type="image/svg+xml" href="../favicon.svg">
```
- **Boleh diubah**: Ganti file `favicon.svg` di root folder dengan logo ikon brand pelanggan (format SVG persegi disarankan). **Jangan ubah**: path relatif `../` pada halaman di dalam `pages/`.
- **Pemeriksaan**: Refresh halaman (`Ctrl+Shift+R`) dan pastikan ikon tab berubah.

#### E. Open Graph — `pages/detail-kendaraan.html`
- **Lokasi**: Dalam `<head>`
- **Cari dengan Ctrl+F**: `property="og:type"`
- **Posisi pemasangan**: Blok metadata sosial setelah `<link rel="icon">`.

**KODE SAAT INI:**
```html
<meta property="og:type" content="website">
  <meta property="og:site_name" content="Kinetik Rental">
  <meta property="og:locale" content="id_ID">
  <meta property="og:locale:alternate" content="en_US">
  <meta property="og:url" content="https://kinetikrental.example/pages/detail-kendaraan.html">
  <meta property="og:title" content="Detail Kendaraan &amp; Estimasi Sewa — Kinetik Rental">
  <meta property="og:description" content="Spesifikasi detail armada mobil, fitur kabin, dan simulasi estimasi biaya sewa.">
  <meta property="og:image" content="https://kinetikrental.example/assets/images/detail-cabin-console.webp">
```

**KODE PENGGANTI:**
```html
<meta property="og:type" content="website">
  <meta property="og:site_name" content="Kinetik Rental">
  <meta property="og:locale" content="id_ID">
  <meta property="og:locale:alternate" content="en_US">
  <meta property="og:url" content="https://GANTI_DENGAN_DOMAIN_FINAL/pages/detail-kendaraan.html">
  <meta property="og:title" content="Detail Kendaraan &amp; Estimasi Sewa — Kinetik Rental">
  <meta property="og:description" content="Spesifikasi detail armada mobil, fitur kabin, dan simulasi estimasi biaya sewa.">
  <meta property="og:image" content="https://GANTI_DENGAN_DOMAIN_FINAL/assets/images/detail-cabin-console.webp">
```
- **Boleh diubah**: Ganti `https://kinetikrental.example`, `og:site_name`, `og:title`, `og:description`, dan path `og:image` ke URL gambar publik final. **Jangan ubah**: nama atribut `property="og:..."`.
- **Pemeriksaan**: Uji link menggunakan alat debug pratinjau media sosial setelah website online.

#### F. Twitter / X Card — `pages/detail-kendaraan.html`
- **Lokasi**: Dalam `<head>`
- **Cari dengan Ctrl+F**: `name="twitter:card"`
- **Posisi pemasangan**: Tepat di bawah blok Open Graph.

**KODE SAAT INI:**
```html
<meta name="twitter:card" content="summary_large_image">
  <meta name="twitter:title" content="Detail Kendaraan &amp; Estimasi Sewa — Kinetik Rental">
  <meta name="twitter:description" content="Spesifikasi detail armada mobil, fitur kabin, dan simulasi estimasi biaya sewa.">
  <meta name="twitter:image" content="https://kinetikrental.example/assets/images/detail-cabin-console.webp">
```

**KODE PENGGANTI:**
```html
<meta name="twitter:card" content="summary_large_image">
  <meta name="twitter:title" content="Detail Kendaraan &amp; Estimasi Sewa — Kinetik Rental">
  <meta name="twitter:description" content="Spesifikasi detail armada mobil, fitur kabin, dan simulasi estimasi biaya sewa.">
  <meta name="twitter:image" content="https://GANTI_DENGAN_DOMAIN_FINAL/assets/images/detail-cabin-console.webp">
```
- **Boleh diubah**: Nilai `content` pada `twitter:title`, `twitter:description`, dan `twitter:image`. **Jangan ubah**: `name="twitter:card"`.
- **Pemeriksaan**: Pastikan URL `twitter:image` dapat dibuka langsung di browser setelah deploy.

#### G. Structured Data (JSON-LD) — `pages/detail-kendaraan.html`
- **Lokasi**: Sebelum `</head>`
- **Cari dengan Ctrl+F**: `application/ld+json`
- **Posisi pemasangan**: Tetap di dalam `<head>` sebelum tag penutup `</head>`.

**KODE SAAT INI:**
```html
<script type="application/ld+json">
  {
    "@context": "https://schema.org",
    "@type": "WebPage",
    "name": "Detail Kendaraan & Estimasi Sewa — Kinetik Rental",
    "url": "https://kinetikrental.example/pages/detail-kendaraan.html",
    "description": "Informasi spesifikasi lengkap unit mobil sewa Kinetik Rental (data demo)."
  }
  </script>
```

**KODE PENGGANTI:**
```html
<script type="application/ld+json">
  {
    "@context": "https://schema.org",
    "@type": "WebPage",
    "name": "Detail Kendaraan & Estimasi Sewa — Kinetik Rental",
    "url": "https://GANTI_DENGAN_DOMAIN_FINAL/pages/detail-kendaraan.html",
    "description": "Informasi spesifikasi lengkap unit mobil sewa Kinetik Rental (data demo)."
  }
  </script>
```
- **Boleh diubah**: Nama, URL, telepon, email, alamat, koordinat, jam buka sesuai fakta bisnis asli (jangan mengarang rating/review). **Jangan ubah**: sintaks JSON (koma dan tanda kutip ganda) atau `@context`.
- **Pemeriksaan**: Validasi di Google Rich Results Test atau Schema Markup Validator.

#### H. Heading Utama (`<h1>`) — `pages/detail-kendaraan.html`
- **Lokasi**: Di dalam `<main>`
- **Cari dengan Ctrl+F**: `<h1`
- **Posisi pemasangan**: Satu `<h1>` utama di bagian hero halaman.

**KODE SAAT INI:**
```html
<h1 class="page-hero-title" data-i18n="detail.title">Spesifikasi lengkap dan simulasi biaya sewa.</h1>
```

**KODE PENGGANTI:**
```html
<h1 class="page-hero-title" data-i18n="detail.title">GANTI_HEADING_UTAMA_HALAMAN</h1>
```
- **Boleh diubah**: Teks heading utama (jangan lupa ubah teks yang sama di `assets/js/translations.js` sesuai atribut `data-i18n` agar perubahan tidak tertimpa saat JS berjalan). **Jangan ubah**: `class` maupun `data-i18n`.
- **Pemeriksaan**: Pastikan tetap hanya ada 1 tag `<h1>` per halaman.

#### I. Gambar & Alt Text — `pages/detail-kendaraan.html`
- **Lokasi**: Di dalam `<main>`
- **Cari dengan Ctrl+F**: `<img src=`
- **Posisi pemasangan**: Pertahankan elemen `<img>` di posisi semula.

**KODE SAAT INI:**
```html
<img id="detail-main-img" src="../assets/images/hero-obsidian-sedan.webp" alt="Sedan Eksekutif Obsidian" data-gallery-file="hero-obsidian-sedan.webp">
```

**KODE PENGGANTI:**
```html
<img id="detail-main-img" src="../assets/images/hero-obsidian-sedan.webp" alt="GANTI_DESKRIPSI_FOTO_SESUAI_ISI_GAMBAR" data-gallery-file="hero-obsidian-sedan.webp">
```
- **Boleh diubah**: Nilai `alt` (dan `src` bila nama file gambar diubah). **Jangan ubah**: `loading`, `decoding`, `width`, `height`, `id`, atau `data-gallery-file`.
- **Pemeriksaan**: Pastikan gambar tampil normal dan tidak ada icon *broken image*.

#### J. Breadcrumb & Internal Link — `pages/detail-kendaraan.html`
- **Lokasi**: Di dalam `.page-hero` sebelum judul `<h1>`
- **Cari dengan Ctrl+F**: `class="breadcrumb"`

**KODE SAAT INI:**
```html
<nav class="breadcrumb" aria-label="Breadcrumb">
          <a href="../index.html" data-i18n="common.breadcrumbHome">Beranda</a>
          <span aria-hidden="true">/</span>
          <a href="katalog.html" data-i18n="nav.catalog">Katalog</a>
          <span aria-hidden="true">/</span>
          <span class="current" data-i18n="detail.crumb">Detail Kendaraan</span>
        </nav>
```

**KODE PENGGANTI:**
```html
<nav class="breadcrumb" aria-label="Breadcrumb">
          <a href="../index.html" data-i18n="common.breadcrumbHome">Beranda</a>
          <span aria-hidden="true">/</span>
          <a href="katalog.html" data-i18n="nav.catalog">Katalog</a>
          <span aria-hidden="true">/</span>
          <span class="current" data-i18n="detail.crumb">Detail Kendaraan</span>
        </nav>
```
- **Catatan**: Pertahankan `href="../index.html"` dan tautan relatif lain kecuali Anda mengganti nama file HTML di folder `pages/`. Jika nama file diubah, perbarui juga di header, footer, `sitemap.xml`, dan `main.js`.
- **Pemeriksaan**: Klik tautan breadcrumb dan pastikan mengarah ke halaman yang benar.

---

### Halaman: Paket Sewa — File: `pages/paket-sewa.html`

#### A. Title Tag — `pages/paket-sewa.html`
- **Lokasi**: Dalam `<head>`
- **Cari dengan Ctrl+F**: `<title>`
- **Posisi pemasangan**: Ganti langsung baris `<title>` yang ada.

**KODE SAAT INI:**
```html
<title>Paket Sewa Mobil Harian, Mingguan &amp; Bulanan — Kinetik Rental</title>
```

**KODE PENGGANTI:**
```html
<title>GANTI_JUDUL_UNIK_PAKET — GANTI_NAMA_BRAND</title>
```
- **Boleh diubah**: Teks judul (usahakan unik 30–60 karakter). **Jangan ubah**: tag `<title></title>`.
- **Pemeriksaan**: Buka halaman di browser dan periksa teks tab, serta perbarui juga `meta.paket.title` di `assets/js/translations.js`.

#### B. Meta Description — `pages/paket-sewa.html`
- **Lokasi**: Dalam `<head>`
- **Cari dengan Ctrl+F**: `name="description"`
- **Posisi pemasangan**: Ganti nilai `content` pada tag yang sama.

**KODE SAAT INI:**
```html
<meta name="description" content="Bandingkan paket sewa mobil harian, mingguan, dan bulanan beserta inklusi layanan sopir, lepas kunci, serta rincian biaya tambahan secara transparan.">
```

**KODE PENGGANTI:**
```html
<meta name="description" content="GANTI_DESKRIPSI_UNIK_HALAMAN_PAKET_120_SD_160_KARAKTER">
```
- **Boleh diubah**: Isi atribut `content`. **Jangan ubah**: `name="description"`.
- **Pemeriksaan**: Pastikan muncul tepat 1 kali di View Source dan perbarui `meta.paket.description` di `assets/js/translations.js`.

#### C. Meta Robots & Canonical URL — `pages/paket-sewa.html`
- **Lokasi**: Dalam `<head>`
- **Cari dengan Ctrl+F**: `rel="canonical"`
- **Posisi pemasangan**: Tepat di bawah `<meta name="robots">`.

**KODE SAAT INI:**
```html
<meta name="robots" content="index, follow">
<link rel="canonical" href="https://kinetikrental.example/pages/paket-sewa.html">
```

**KODE PENGGANTI:**
```html
<meta name="robots" content="index, follow">
<link rel="canonical" href="https://GANTI_DENGAN_DOMAIN_FINAL/pages/paket-sewa.html">
```
- **Boleh diubah**: Domain `https://kinetikrental.example` diganti domain HTTPS final. Biarkan `index, follow` agar halaman dapat diindeks.
- **Pemeriksaan**: Buka URL canonical baru di browser dan pastikan menuju halaman yang sama tanpa error 404.

#### D. Favicon — `pages/paket-sewa.html`
- **Lokasi**: Dalam `<head>`
- **Cari dengan Ctrl+F**: `rel="icon"`
- **Posisi pemasangan**: Di bawah `<link rel="canonical">`.

**KODE SAAT INI:**
```html
<link rel="icon" type="image/svg+xml" href="../favicon.svg">
```

**KODE PENGGANTI:**
```html
<link rel="icon" type="image/svg+xml" href="../favicon.svg">
```
- **Boleh diubah**: Ganti file `favicon.svg` di root folder dengan logo ikon brand pelanggan (format SVG persegi disarankan). **Jangan ubah**: path relatif `../` pada halaman di dalam `pages/`.
- **Pemeriksaan**: Refresh halaman (`Ctrl+Shift+R`) dan pastikan ikon tab berubah.

#### E. Open Graph — `pages/paket-sewa.html`
- **Lokasi**: Dalam `<head>`
- **Cari dengan Ctrl+F**: `property="og:type"`
- **Posisi pemasangan**: Blok metadata sosial setelah `<link rel="icon">`.

**KODE SAAT INI:**
```html
<meta property="og:type" content="website">
  <meta property="og:site_name" content="Kinetik Rental">
  <meta property="og:locale" content="id_ID">
  <meta property="og:locale:alternate" content="en_US">
  <meta property="og:url" content="https://kinetikrental.example/pages/paket-sewa.html">
  <meta property="og:title" content="Paket Sewa Mobil Harian, Mingguan &amp; Bulanan — Kinetik Rental">
  <meta property="og:description" content="Pilihan durasi harian, mingguan, dan bulanan beserta perbandingan inklusi layanan mobil.">
  <meta property="og:image" content="https://kinetikrental.example/assets/images/fleet-mpv-executive.webp">
```

**KODE PENGGANTI:**
```html
<meta property="og:type" content="website">
  <meta property="og:site_name" content="Kinetik Rental">
  <meta property="og:locale" content="id_ID">
  <meta property="og:locale:alternate" content="en_US">
  <meta property="og:url" content="https://GANTI_DENGAN_DOMAIN_FINAL/pages/paket-sewa.html">
  <meta property="og:title" content="Paket Sewa Mobil Harian, Mingguan &amp; Bulanan — Kinetik Rental">
  <meta property="og:description" content="Pilihan durasi harian, mingguan, dan bulanan beserta perbandingan inklusi layanan mobil.">
  <meta property="og:image" content="https://GANTI_DENGAN_DOMAIN_FINAL/assets/images/fleet-mpv-executive.webp">
```
- **Boleh diubah**: Ganti `https://kinetikrental.example`, `og:site_name`, `og:title`, `og:description`, dan path `og:image` ke URL gambar publik final. **Jangan ubah**: nama atribut `property="og:..."`.
- **Pemeriksaan**: Uji link menggunakan alat debug pratinjau media sosial setelah website online.

#### F. Twitter / X Card — `pages/paket-sewa.html`
- **Lokasi**: Dalam `<head>`
- **Cari dengan Ctrl+F**: `name="twitter:card"`
- **Posisi pemasangan**: Tepat di bawah blok Open Graph.

**KODE SAAT INI:**
```html
<meta name="twitter:card" content="summary_large_image">
  <meta name="twitter:title" content="Paket Sewa Mobil Harian, Mingguan &amp; Bulanan — Kinetik Rental">
  <meta name="twitter:description" content="Pilihan durasi harian, mingguan, dan bulanan beserta perbandingan inklusi layanan mobil.">
  <meta name="twitter:image" content="https://kinetikrental.example/assets/images/fleet-mpv-executive.webp">
```

**KODE PENGGANTI:**
```html
<meta name="twitter:card" content="summary_large_image">
  <meta name="twitter:title" content="Paket Sewa Mobil Harian, Mingguan &amp; Bulanan — Kinetik Rental">
  <meta name="twitter:description" content="Pilihan durasi harian, mingguan, dan bulanan beserta perbandingan inklusi layanan mobil.">
  <meta name="twitter:image" content="https://GANTI_DENGAN_DOMAIN_FINAL/assets/images/fleet-mpv-executive.webp">
```
- **Boleh diubah**: Nilai `content` pada `twitter:title`, `twitter:description`, dan `twitter:image`. **Jangan ubah**: `name="twitter:card"`.
- **Pemeriksaan**: Pastikan URL `twitter:image` dapat dibuka langsung di browser setelah deploy.

#### G. Structured Data (JSON-LD) — `pages/paket-sewa.html`
- **Lokasi**: Sebelum `</head>`
- **Cari dengan Ctrl+F**: `application/ld+json`
- **Posisi pemasangan**: Tetap di dalam `<head>` sebelum tag penutup `</head>`.

**KODE SAAT INI:**
```html
<script type="application/ld+json">
  {
    "@context": "https://schema.org",
    "@type": "WebPage",
    "name": "Paket Sewa Mobil — Kinetik Rental",
    "url": "https://kinetikrental.example/pages/paket-sewa.html",
    "description": "Skema durasi sewa mobil harian, mingguan, dan bulanan Kinetik Rental (data demo)."
  }
  </script>
```

**KODE PENGGANTI:**
```html
<script type="application/ld+json">
  {
    "@context": "https://schema.org",
    "@type": "WebPage",
    "name": "Paket Sewa Mobil — Kinetik Rental",
    "url": "https://GANTI_DENGAN_DOMAIN_FINAL/pages/paket-sewa.html",
    "description": "Skema durasi sewa mobil harian, mingguan, dan bulanan Kinetik Rental (data demo)."
  }
  </script>
```
- **Boleh diubah**: Nama, URL, telepon, email, alamat, koordinat, jam buka sesuai fakta bisnis asli (jangan mengarang rating/review). **Jangan ubah**: sintaks JSON (koma dan tanda kutip ganda) atau `@context`.
- **Pemeriksaan**: Validasi di Google Rich Results Test atau Schema Markup Validator.

#### H. Heading Utama (`<h1>`) — `pages/paket-sewa.html`
- **Lokasi**: Di dalam `<main>`
- **Cari dengan Ctrl+F**: `<h1`
- **Posisi pemasangan**: Satu `<h1>` utama di bagian hero halaman.

**KODE SAAT INI:**
```html
<h1 class="page-hero-title" data-i18n="packages.title">Paket sewa yang jelas untuk harian, mingguan, dan bulanan.</h1>
```

**KODE PENGGANTI:**
```html
<h1 class="page-hero-title" data-i18n="packages.title">GANTI_HEADING_UTAMA_HALAMAN</h1>
```
- **Boleh diubah**: Teks heading utama (jangan lupa ubah teks yang sama di `assets/js/translations.js` sesuai atribut `data-i18n` agar perubahan tidak tertimpa saat JS berjalan). **Jangan ubah**: `class` maupun `data-i18n`.
- **Pemeriksaan**: Pastikan tetap hanya ada 1 tag `<h1>` per halaman.

#### I. Gambar & Alt Text — `pages/paket-sewa.html`
- **Lokasi**: Di dalam `<main>`
- **Cari dengan Ctrl+F**: `<img src=`
- **Posisi pemasangan**: Pertahankan elemen `<img>` di posisi semula.

**KODE SAAT INI:**
```html
<img src="../assets/images/detail-mpv-arrival.webp" alt="Detail akses pintu geser MPV korporat Kinetik Rental" loading="lazy" decoding="async" width="960" height="720">
```

**KODE PENGGANTI:**
```html
<img src="../assets/images/detail-mpv-arrival.webp" alt="GANTI_DESKRIPSI_FOTO_SESUAI_ISI_GAMBAR" loading="lazy" decoding="async" width="960" height="720">
```
- **Boleh diubah**: Nilai `alt` (dan `src` bila nama file gambar diubah). **Jangan ubah**: `loading`, `decoding`, `width`, `height`, `id`, atau `data-gallery-file`.
- **Pemeriksaan**: Pastikan gambar tampil normal dan tidak ada icon *broken image*.

#### J. Breadcrumb & Internal Link — `pages/paket-sewa.html`
- **Lokasi**: Di dalam `.page-hero` sebelum judul `<h1>`
- **Cari dengan Ctrl+F**: `class="breadcrumb"`

**KODE SAAT INI:**
```html
<nav class="breadcrumb" aria-label="Breadcrumb">
          <a href="../index.html" data-i18n="common.breadcrumbHome">Beranda</a>
          <span aria-hidden="true">/</span>
          <span class="current" data-i18n="packages.crumb">Paket Sewa</span>
        </nav>
```

**KODE PENGGANTI:**
```html
<nav class="breadcrumb" aria-label="Breadcrumb">
          <a href="../index.html" data-i18n="common.breadcrumbHome">Beranda</a>
          <span aria-hidden="true">/</span>
          <span class="current" data-i18n="packages.crumb">Paket Sewa</span>
        </nav>
```
- **Catatan**: Pertahankan `href="../index.html"` dan tautan relatif lain kecuali Anda mengganti nama file HTML di folder `pages/`. Jika nama file diubah, perbarui juga di header, footer, `sitemap.xml`, dan `main.js`.
- **Pemeriksaan**: Klik tautan breadcrumb dan pastikan mengarah ke halaman yang benar.

---

### Halaman: Syarat Penyewaan — File: `pages/syarat-penyewaan.html`

#### A. Title Tag — `pages/syarat-penyewaan.html`
- **Lokasi**: Dalam `<head>`
- **Cari dengan Ctrl+F**: `<title>`
- **Posisi pemasangan**: Ganti langsung baris `<title>` yang ada.

**KODE SAAT INI:**
```html
<title>Syarat Penyewaan Mobil — Kinetik Rental</title>
```

**KODE PENGGANTI:**
```html
<title>GANTI_JUDUL_UNIK_SYARAT — GANTI_NAMA_BRAND</title>
```
- **Boleh diubah**: Teks judul (usahakan unik 30–60 karakter). **Jangan ubah**: tag `<title></title>`.
- **Pemeriksaan**: Buka halaman di browser dan periksa teks tab, serta perbarui juga `meta.syarat.title` di `assets/js/translations.js`.

#### B. Meta Description — `pages/syarat-penyewaan.html`
- **Lokasi**: Dalam `<head>`
- **Cari dengan Ctrl+F**: `name="description"`
- **Posisi pemasangan**: Ganti nilai `content` pada tag yang sama.

**KODE SAAT INI:**
```html
<meta name="description" content="Panduan lengkap dokumen sewa mobil, usia minimum, SIM A, ketentuan deposit, batas wilayah, dan aturan penggunaan unit Kinetik Rental.">
```

**KODE PENGGANTI:**
```html
<meta name="description" content="GANTI_DESKRIPSI_UNIK_HALAMAN_SYARAT_120_SD_160_KARAKTER">
```
- **Boleh diubah**: Isi atribut `content`. **Jangan ubah**: `name="description"`.
- **Pemeriksaan**: Pastikan muncul tepat 1 kali di View Source dan perbarui `meta.syarat.description` di `assets/js/translations.js`.

#### C. Meta Robots & Canonical URL — `pages/syarat-penyewaan.html`
- **Lokasi**: Dalam `<head>`
- **Cari dengan Ctrl+F**: `rel="canonical"`
- **Posisi pemasangan**: Tepat di bawah `<meta name="robots">`.

**KODE SAAT INI:**
```html
<meta name="robots" content="index, follow">
<link rel="canonical" href="https://kinetikrental.example/pages/syarat-penyewaan.html">
```

**KODE PENGGANTI:**
```html
<meta name="robots" content="index, follow">
<link rel="canonical" href="https://GANTI_DENGAN_DOMAIN_FINAL/pages/syarat-penyewaan.html">
```
- **Boleh diubah**: Domain `https://kinetikrental.example` diganti domain HTTPS final. Biarkan `index, follow` agar halaman dapat diindeks.
- **Pemeriksaan**: Buka URL canonical baru di browser dan pastikan menuju halaman yang sama tanpa error 404.

#### D. Favicon — `pages/syarat-penyewaan.html`
- **Lokasi**: Dalam `<head>`
- **Cari dengan Ctrl+F**: `rel="icon"`
- **Posisi pemasangan**: Di bawah `<link rel="canonical">`.

**KODE SAAT INI:**
```html
<link rel="icon" type="image/svg+xml" href="../favicon.svg">
```

**KODE PENGGANTI:**
```html
<link rel="icon" type="image/svg+xml" href="../favicon.svg">
```
- **Boleh diubah**: Ganti file `favicon.svg` di root folder dengan logo ikon brand pelanggan (format SVG persegi disarankan). **Jangan ubah**: path relatif `../` pada halaman di dalam `pages/`.
- **Pemeriksaan**: Refresh halaman (`Ctrl+Shift+R`) dan pastikan ikon tab berubah.

#### E. Open Graph — `pages/syarat-penyewaan.html`
- **Lokasi**: Dalam `<head>`
- **Cari dengan Ctrl+F**: `property="og:type"`
- **Posisi pemasangan**: Blok metadata sosial setelah `<link rel="icon">`.

**KODE SAAT INI:**
```html
<meta property="og:type" content="website">
  <meta property="og:site_name" content="Kinetik Rental">
  <meta property="og:locale" content="id_ID">
  <meta property="og:locale:alternate" content="en_US">
  <meta property="og:url" content="https://kinetikrental.example/pages/syarat-penyewaan.html">
  <meta property="og:title" content="Syarat Penyewaan Mobil — Kinetik Rental">
  <meta property="og:description" content="Ketentuan dokumen wajib, SIM A, deposit jaminan, dan aturan penggunaan mobil sewa.">
  <meta property="og:image" content="https://kinetikrental.example/assets/images/fleet-ev-fastback.webp">
```

**KODE PENGGANTI:**
```html
<meta property="og:type" content="website">
  <meta property="og:site_name" content="Kinetik Rental">
  <meta property="og:locale" content="id_ID">
  <meta property="og:locale:alternate" content="en_US">
  <meta property="og:url" content="https://GANTI_DENGAN_DOMAIN_FINAL/pages/syarat-penyewaan.html">
  <meta property="og:title" content="Syarat Penyewaan Mobil — Kinetik Rental">
  <meta property="og:description" content="Ketentuan dokumen wajib, SIM A, deposit jaminan, dan aturan penggunaan mobil sewa.">
  <meta property="og:image" content="https://GANTI_DENGAN_DOMAIN_FINAL/assets/images/fleet-ev-fastback.webp">
```
- **Boleh diubah**: Ganti `https://kinetikrental.example`, `og:site_name`, `og:title`, `og:description`, dan path `og:image` ke URL gambar publik final. **Jangan ubah**: nama atribut `property="og:..."`.
- **Pemeriksaan**: Uji link menggunakan alat debug pratinjau media sosial setelah website online.

#### F. Twitter / X Card — `pages/syarat-penyewaan.html`
- **Lokasi**: Dalam `<head>`
- **Cari dengan Ctrl+F**: `name="twitter:card"`
- **Posisi pemasangan**: Tepat di bawah blok Open Graph.

**KODE SAAT INI:**
```html
<meta name="twitter:card" content="summary_large_image">
  <meta name="twitter:title" content="Syarat Penyewaan Mobil — Kinetik Rental">
  <meta name="twitter:description" content="Ketentuan dokumen wajib, SIM A, deposit jaminan, dan aturan penggunaan mobil sewa.">
  <meta name="twitter:image" content="https://kinetikrental.example/assets/images/fleet-ev-fastback.webp">
```

**KODE PENGGANTI:**
```html
<meta name="twitter:card" content="summary_large_image">
  <meta name="twitter:title" content="Syarat Penyewaan Mobil — Kinetik Rental">
  <meta name="twitter:description" content="Ketentuan dokumen wajib, SIM A, deposit jaminan, dan aturan penggunaan mobil sewa.">
  <meta name="twitter:image" content="https://GANTI_DENGAN_DOMAIN_FINAL/assets/images/fleet-ev-fastback.webp">
```
- **Boleh diubah**: Nilai `content` pada `twitter:title`, `twitter:description`, dan `twitter:image`. **Jangan ubah**: `name="twitter:card"`.
- **Pemeriksaan**: Pastikan URL `twitter:image` dapat dibuka langsung di browser setelah deploy.

#### G. Structured Data (JSON-LD) — `pages/syarat-penyewaan.html`
- **Lokasi**: Sebelum `</head>`
- **Cari dengan Ctrl+F**: `application/ld+json`
- **Posisi pemasangan**: Tetap di dalam `<head>` sebelum tag penutup `</head>`.

**KODE SAAT INI:**
```html
<script type="application/ld+json">
  {
    "@context": "https://schema.org",
    "@type": "WebPage",
    "name": "Syarat Penyewaan Mobil — Kinetik Rental",
    "url": "https://kinetikrental.example/pages/syarat-penyewaan.html",
    "description": "Dokumen, usia minimum, deposit, dan ketentuan penggunaan unit mobil Kinetik Rental (data demo)."
  }
  </script>
```

**KODE PENGGANTI:**
```html
<script type="application/ld+json">
  {
    "@context": "https://schema.org",
    "@type": "WebPage",
    "name": "Syarat Penyewaan Mobil — Kinetik Rental",
    "url": "https://GANTI_DENGAN_DOMAIN_FINAL/pages/syarat-penyewaan.html",
    "description": "Dokumen, usia minimum, deposit, dan ketentuan penggunaan unit mobil Kinetik Rental (data demo)."
  }
  </script>
```
- **Boleh diubah**: Nama, URL, telepon, email, alamat, koordinat, jam buka sesuai fakta bisnis asli (jangan mengarang rating/review). **Jangan ubah**: sintaks JSON (koma dan tanda kutip ganda) atau `@context`.
- **Pemeriksaan**: Validasi di Google Rich Results Test atau Schema Markup Validator.

#### H. Heading Utama (`<h1>`) — `pages/syarat-penyewaan.html`
- **Lokasi**: Di dalam `<main>`
- **Cari dengan Ctrl+F**: `<h1`
- **Posisi pemasangan**: Satu `<h1>` utama di bagian hero halaman.

**KODE SAAT INI:**
```html
<h1 class="page-hero-title" data-i18n="terms.title">Syarat penyewaan yang ringkas dan jelas.</h1>
```

**KODE PENGGANTI:**
```html
<h1 class="page-hero-title" data-i18n="terms.title">GANTI_HEADING_UTAMA_HALAMAN</h1>
```
- **Boleh diubah**: Teks heading utama (jangan lupa ubah teks yang sama di `assets/js/translations.js` sesuai atribut `data-i18n` agar perubahan tidak tertimpa saat JS berjalan). **Jangan ubah**: `class` maupun `data-i18n`.
- **Pemeriksaan**: Pastikan tetap hanya ada 1 tag `<h1>` per halaman.

#### I. Gambar & Alt Text — `pages/syarat-penyewaan.html`
- **Lokasi**: Di dalam `<main>`
- **Cari dengan Ctrl+F**: `<img src=`
- **Posisi pemasangan**: Pertahankan elemen `<img>` di posisi semula.

**KODE SAAT INI:**
```html
<img src="../assets/images/detail-ev-aerodynamics.webp" alt="Detail sedan listrik Solaris saat pengisian daya AC" loading="lazy" decoding="async" width="960" height="720">
```

**KODE PENGGANTI:**
```html
<img src="../assets/images/detail-ev-aerodynamics.webp" alt="GANTI_DESKRIPSI_FOTO_SESUAI_ISI_GAMBAR" loading="lazy" decoding="async" width="960" height="720">
```
- **Boleh diubah**: Nilai `alt` (dan `src` bila nama file gambar diubah). **Jangan ubah**: `loading`, `decoding`, `width`, `height`, `id`, atau `data-gallery-file`.
- **Pemeriksaan**: Pastikan gambar tampil normal dan tidak ada icon *broken image*.

#### J. Breadcrumb & Internal Link — `pages/syarat-penyewaan.html`
- **Lokasi**: Di dalam `.page-hero` sebelum judul `<h1>`
- **Cari dengan Ctrl+F**: `class="breadcrumb"`

**KODE SAAT INI:**
```html
<nav class="breadcrumb" aria-label="Breadcrumb">
          <a href="../index.html" data-i18n="common.breadcrumbHome">Beranda</a>
          <span aria-hidden="true">/</span>
          <span class="current" data-i18n="terms.crumb">Syarat Penyewaan</span>
        </nav>
```

**KODE PENGGANTI:**
```html
<nav class="breadcrumb" aria-label="Breadcrumb">
          <a href="../index.html" data-i18n="common.breadcrumbHome">Beranda</a>
          <span aria-hidden="true">/</span>
          <span class="current" data-i18n="terms.crumb">Syarat Penyewaan</span>
        </nav>
```
- **Catatan**: Pertahankan `href="../index.html"` dan tautan relatif lain kecuali Anda mengganti nama file HTML di folder `pages/`. Jika nama file diubah, perbarui juga di header, footer, `sitemap.xml`, dan `main.js`.
- **Pemeriksaan**: Klik tautan breadcrumb dan pastikan mengarah ke halaman yang benar.

---

### Halaman: Layanan Antar-Jemput — File: `pages/antar-jemput.html`

#### A. Title Tag — `pages/antar-jemput.html`
- **Lokasi**: Dalam `<head>`
- **Cari dengan Ctrl+F**: `<title>`
- **Posisi pemasangan**: Ganti langsung baris `<title>` yang ada.

**KODE SAAT INI:**
```html
<title>Layanan Antar-Jemput Bandara &amp; Hotel — Kinetik Rental</title>
```

**KODE PENGGANTI:**
```html
<title>GANTI_JUDUL_UNIK_ANTAR — GANTI_NAMA_BRAND</title>
```
- **Boleh diubah**: Teks judul (usahakan unik 30–60 karakter). **Jangan ubah**: tag `<title></title>`.
- **Pemeriksaan**: Buka halaman di browser dan periksa teks tab, serta perbarui juga `meta.antar.title` di `assets/js/translations.js`.

#### B. Meta Description — `pages/antar-jemput.html`
- **Lokasi**: Dalam `<head>`
- **Cari dengan Ctrl+F**: `name="description"`
- **Posisi pemasangan**: Ganti nilai `content` pada tag yang sama.

**KODE SAAT INI:**
```html
<meta name="description" content="Layanan pengantaran dan penjemputan mobil ke bandara, hotel, stasiun, dan kantor dengan jadwal fleksibel, daftar zona biaya, serta peta pool utama.">
```

**KODE PENGGANTI:**
```html
<meta name="description" content="GANTI_DESKRIPSI_UNIK_HALAMAN_ANTAR_120_SD_160_KARAKTER">
```
- **Boleh diubah**: Isi atribut `content`. **Jangan ubah**: `name="description"`.
- **Pemeriksaan**: Pastikan muncul tepat 1 kali di View Source dan perbarui `meta.antar.description` di `assets/js/translations.js`.

#### C. Meta Robots & Canonical URL — `pages/antar-jemput.html`
- **Lokasi**: Dalam `<head>`
- **Cari dengan Ctrl+F**: `rel="canonical"`
- **Posisi pemasangan**: Tepat di bawah `<meta name="robots">`.

**KODE SAAT INI:**
```html
<meta name="robots" content="index, follow">
<link rel="canonical" href="https://kinetikrental.example/pages/antar-jemput.html">
```

**KODE PENGGANTI:**
```html
<meta name="robots" content="index, follow">
<link rel="canonical" href="https://GANTI_DENGAN_DOMAIN_FINAL/pages/antar-jemput.html">
```
- **Boleh diubah**: Domain `https://kinetikrental.example` diganti domain HTTPS final. Biarkan `index, follow` agar halaman dapat diindeks.
- **Pemeriksaan**: Buka URL canonical baru di browser dan pastikan menuju halaman yang sama tanpa error 404.

#### D. Favicon — `pages/antar-jemput.html`
- **Lokasi**: Dalam `<head>`
- **Cari dengan Ctrl+F**: `rel="icon"`
- **Posisi pemasangan**: Di bawah `<link rel="canonical">`.

**KODE SAAT INI:**
```html
<link rel="icon" type="image/svg+xml" href="../favicon.svg">
```

**KODE PENGGANTI:**
```html
<link rel="icon" type="image/svg+xml" href="../favicon.svg">
```
- **Boleh diubah**: Ganti file `favicon.svg` di root folder dengan logo ikon brand pelanggan (format SVG persegi disarankan). **Jangan ubah**: path relatif `../` pada halaman di dalam `pages/`.
- **Pemeriksaan**: Refresh halaman (`Ctrl+Shift+R`) dan pastikan ikon tab berubah.

#### E. Open Graph — `pages/antar-jemput.html`
- **Lokasi**: Dalam `<head>`
- **Cari dengan Ctrl+F**: `property="og:type"`
- **Posisi pemasangan**: Blok metadata sosial setelah `<link rel="icon">`.

**KODE SAAT INI:**
```html
<meta property="og:type" content="website">
  <meta property="og:site_name" content="Kinetik Rental">
  <meta property="og:locale" content="id_ID">
  <meta property="og:locale:alternate" content="en_US">
  <meta property="og:url" content="https://kinetikrental.example/pages/antar-jemput.html">
  <meta property="og:title" content="Layanan Antar-Jemput Bandara &amp; Hotel — Kinetik Rental">
  <meta property="og:description" content="Pengantaran dan penjemputan mobil ke Bandara Soekarno-Hatta, Halim, hotel, serta kawasan bisnis Jakarta.">
  <meta property="og:image" content="https://kinetikrental.example/assets/images/service-airport-handover.webp">
```

**KODE PENGGANTI:**
```html
<meta property="og:type" content="website">
  <meta property="og:site_name" content="Kinetik Rental">
  <meta property="og:locale" content="id_ID">
  <meta property="og:locale:alternate" content="en_US">
  <meta property="og:url" content="https://GANTI_DENGAN_DOMAIN_FINAL/pages/antar-jemput.html">
  <meta property="og:title" content="Layanan Antar-Jemput Bandara &amp; Hotel — Kinetik Rental">
  <meta property="og:description" content="Pengantaran dan penjemputan mobil ke Bandara Soekarno-Hatta, Halim, hotel, serta kawasan bisnis Jakarta.">
  <meta property="og:image" content="https://GANTI_DENGAN_DOMAIN_FINAL/assets/images/service-airport-handover.webp">
```
- **Boleh diubah**: Ganti `https://kinetikrental.example`, `og:site_name`, `og:title`, `og:description`, dan path `og:image` ke URL gambar publik final. **Jangan ubah**: nama atribut `property="og:..."`.
- **Pemeriksaan**: Uji link menggunakan alat debug pratinjau media sosial setelah website online.

#### F. Twitter / X Card — `pages/antar-jemput.html`
- **Lokasi**: Dalam `<head>`
- **Cari dengan Ctrl+F**: `name="twitter:card"`
- **Posisi pemasangan**: Tepat di bawah blok Open Graph.

**KODE SAAT INI:**
```html
<meta name="twitter:card" content="summary_large_image">
  <meta name="twitter:title" content="Layanan Antar-Jemput Bandara &amp; Hotel — Kinetik Rental">
  <meta name="twitter:description" content="Pengantaran dan penjemputan mobil ke Bandara Soekarno-Hatta, Halim, hotel, serta kawasan bisnis Jakarta.">
  <meta name="twitter:image" content="https://kinetikrental.example/assets/images/service-airport-handover.webp">
```

**KODE PENGGANTI:**
```html
<meta name="twitter:card" content="summary_large_image">
  <meta name="twitter:title" content="Layanan Antar-Jemput Bandara &amp; Hotel — Kinetik Rental">
  <meta name="twitter:description" content="Pengantaran dan penjemputan mobil ke Bandara Soekarno-Hatta, Halim, hotel, serta kawasan bisnis Jakarta.">
  <meta name="twitter:image" content="https://GANTI_DENGAN_DOMAIN_FINAL/assets/images/service-airport-handover.webp">
```
- **Boleh diubah**: Nilai `content` pada `twitter:title`, `twitter:description`, dan `twitter:image`. **Jangan ubah**: `name="twitter:card"`.
- **Pemeriksaan**: Pastikan URL `twitter:image` dapat dibuka langsung di browser setelah deploy.

#### G. Structured Data (JSON-LD) — `pages/antar-jemput.html`
- **Lokasi**: Sebelum `</head>`
- **Cari dengan Ctrl+F**: `application/ld+json`
- **Posisi pemasangan**: Tetap di dalam `<head>` sebelum tag penutup `</head>`.

**KODE SAAT INI:**
```html
<script type="application/ld+json">
  {
    "@context": "https://schema.org",
    "@type": "Service",
    "name": "Layanan Antar-Jemput Mobil Bandara & Hotel",
    "provider": {
      "@type": "AutoRental",
      "name": "Kinetik Rental"
    },
    "areaServed": "Jakarta, Soekarno-Hatta Airport, Halim Airport, Tangerang Selatan, Depok, Bekasi",
    "url": "https://kinetikrental.example/pages/antar-jemput.html"
  }
  </script>
```

**KODE PENGGANTI:**
```html
<script type="application/ld+json">
  {
    "@context": "https://schema.org",
    "@type": "Service",
    "name": "Layanan Antar-Jemput Mobil Bandara & Hotel",
    "provider": {
      "@type": "AutoRental",
      "name": "Kinetik Rental"
    },
    "areaServed": "Jakarta, Soekarno-Hatta Airport, Halim Airport, Tangerang Selatan, Depok, Bekasi",
    "url": "https://GANTI_DENGAN_DOMAIN_FINAL/pages/antar-jemput.html"
  }
  </script>
```
- **Boleh diubah**: Nama, URL, telepon, email, alamat, koordinat, jam buka sesuai fakta bisnis asli (jangan mengarang rating/review). **Jangan ubah**: sintaks JSON (koma dan tanda kutip ganda) atau `@context`.
- **Pemeriksaan**: Validasi di Google Rich Results Test atau Schema Markup Validator.

#### H. Heading Utama (`<h1>`) — `pages/antar-jemput.html`
- **Lokasi**: Di dalam `<main>`
- **Cari dengan Ctrl+F**: `<h1`
- **Posisi pemasangan**: Satu `<h1>` utama di bagian hero halaman.

**KODE SAAT INI:**
```html
<h1 class="page-hero-title" data-i18n="delivery.title">Layanan antar-jemput langsung ke titik kedatangan Anda.</h1>
```

**KODE PENGGANTI:**
```html
<h1 class="page-hero-title" data-i18n="delivery.title">GANTI_HEADING_UTAMA_HALAMAN</h1>
```
- **Boleh diubah**: Teks heading utama (jangan lupa ubah teks yang sama di `assets/js/translations.js` sesuai atribut `data-i18n` agar perubahan tidak tertimpa saat JS berjalan). **Jangan ubah**: `class` maupun `data-i18n`.
- **Pemeriksaan**: Pastikan tetap hanya ada 1 tag `<h1>` per halaman.

#### I. Gambar & Alt Text — `pages/antar-jemput.html`
- **Lokasi**: Di dalam `<main>`
- **Cari dengan Ctrl+F**: `<img src=`
- **Posisi pemasangan**: Pertahankan elemen `<img>` di posisi semula.

**KODE SAAT INI:**
```html
<img src="../assets/images/service-airport-handover.webp" alt="Mobil eksekutif Kinetik Rental bersiaga di kanopi bandara saat matahari terbit" loading="lazy" decoding="async" width="1376" height="768">
```

**KODE PENGGANTI:**
```html
<img src="../assets/images/service-airport-handover.webp" alt="GANTI_DESKRIPSI_FOTO_SESUAI_ISI_GAMBAR" loading="lazy" decoding="async" width="1376" height="768">
```
- **Boleh diubah**: Nilai `alt` (dan `src` bila nama file gambar diubah). **Jangan ubah**: `loading`, `decoding`, `width`, `height`, `id`, atau `data-gallery-file`.
- **Pemeriksaan**: Pastikan gambar tampil normal dan tidak ada icon *broken image*.

#### J. Breadcrumb & Internal Link — `pages/antar-jemput.html`
- **Lokasi**: Di dalam `.page-hero` sebelum judul `<h1>`
- **Cari dengan Ctrl+F**: `class="breadcrumb"`

**KODE SAAT INI:**
```html
<nav class="breadcrumb" aria-label="Breadcrumb">
          <a href="../index.html" data-i18n="common.breadcrumbHome">Beranda</a>
          <span aria-hidden="true">/</span>
          <span class="current" data-i18n="delivery.crumb">Antar-Jemput</span>
        </nav>
```

**KODE PENGGANTI:**
```html
<nav class="breadcrumb" aria-label="Breadcrumb">
          <a href="../index.html" data-i18n="common.breadcrumbHome">Beranda</a>
          <span aria-hidden="true">/</span>
          <span class="current" data-i18n="delivery.crumb">Antar-Jemput</span>
        </nav>
```
- **Catatan**: Pertahankan `href="../index.html"` dan tautan relatif lain kecuali Anda mengganti nama file HTML di folder `pages/`. Jika nama file diubah, perbarui juga di header, footer, `sitemap.xml`, dan `main.js`.
- **Pemeriksaan**: Klik tautan breadcrumb dan pastikan mengarah ke halaman yang benar.

---

### Halaman: Panduan, FAQ & Kontak — File: `pages/panduan-penyewaan.html`

#### A. Title Tag — `pages/panduan-penyewaan.html`
- **Lokasi**: Dalam `<head>`
- **Cari dengan Ctrl+F**: `<title>`
- **Posisi pemasangan**: Ganti langsung baris `<title>` yang ada.

**KODE SAAT INI:**
```html
<title>Panduan Penyewaan, FAQ &amp; Kontak — Kinetik Rental</title>
```

**KODE PENGGANTI:**
```html
<title>GANTI_JUDUL_UNIK_PANDUAN — GANTI_NAMA_BRAND</title>
```
- **Boleh diubah**: Teks judul (usahakan unik 30–60 karakter). **Jangan ubah**: tag `<title></title>`.
- **Pemeriksaan**: Buka halaman di browser dan periksa teks tab, serta perbarui juga `meta.panduan.title` di `assets/js/translations.js`.

#### B. Meta Description — `pages/panduan-penyewaan.html`
- **Lokasi**: Dalam `<head>`
- **Cari dengan Ctrl+F**: `name="description"`
- **Posisi pemasangan**: Ganti nilai `content` pada tag yang sama.

**KODE SAAT INI:**
```html
<meta name="description" content="Ikuti 5 langkah pemesanan mobil, baca FAQ lengkap, hubungi WhatsApp resmi demo, dan lihat lokasi pool Kinetik Rental.">
```

**KODE PENGGANTI:**
```html
<meta name="description" content="GANTI_DESKRIPSI_UNIK_HALAMAN_PANDUAN_120_SD_160_KARAKTER">
```
- **Boleh diubah**: Isi atribut `content`. **Jangan ubah**: `name="description"`.
- **Pemeriksaan**: Pastikan muncul tepat 1 kali di View Source dan perbarui `meta.panduan.description` di `assets/js/translations.js`.

#### C. Meta Robots & Canonical URL — `pages/panduan-penyewaan.html`
- **Lokasi**: Dalam `<head>`
- **Cari dengan Ctrl+F**: `rel="canonical"`
- **Posisi pemasangan**: Tepat di bawah `<meta name="robots">`.

**KODE SAAT INI:**
```html
<meta name="robots" content="index, follow">
<link rel="canonical" href="https://kinetikrental.example/pages/panduan-penyewaan.html">
```

**KODE PENGGANTI:**
```html
<meta name="robots" content="index, follow">
<link rel="canonical" href="https://GANTI_DENGAN_DOMAIN_FINAL/pages/panduan-penyewaan.html">
```
- **Boleh diubah**: Domain `https://kinetikrental.example` diganti domain HTTPS final. Biarkan `index, follow` agar halaman dapat diindeks.
- **Pemeriksaan**: Buka URL canonical baru di browser dan pastikan menuju halaman yang sama tanpa error 404.

#### D. Favicon — `pages/panduan-penyewaan.html`
- **Lokasi**: Dalam `<head>`
- **Cari dengan Ctrl+F**: `rel="icon"`
- **Posisi pemasangan**: Di bawah `<link rel="canonical">`.

**KODE SAAT INI:**
```html
<link rel="icon" type="image/svg+xml" href="../favicon.svg">
```

**KODE PENGGANTI:**
```html
<link rel="icon" type="image/svg+xml" href="../favicon.svg">
```
- **Boleh diubah**: Ganti file `favicon.svg` di root folder dengan logo ikon brand pelanggan (format SVG persegi disarankan). **Jangan ubah**: path relatif `../` pada halaman di dalam `pages/`.
- **Pemeriksaan**: Refresh halaman (`Ctrl+Shift+R`) dan pastikan ikon tab berubah.

#### E. Open Graph — `pages/panduan-penyewaan.html`
- **Lokasi**: Dalam `<head>`
- **Cari dengan Ctrl+F**: `property="og:type"`
- **Posisi pemasangan**: Blok metadata sosial setelah `<link rel="icon">`.

**KODE SAAT INI:**
```html
<meta property="og:type" content="website">
  <meta property="og:site_name" content="Kinetik Rental">
  <meta property="og:locale" content="id_ID">
  <meta property="og:locale:alternate" content="en_US">
  <meta property="og:url" content="https://kinetikrental.example/pages/panduan-penyewaan.html">
  <meta property="og:title" content="Panduan Penyewaan, FAQ &amp; Kontak — Kinetik Rental">
  <meta property="og:description" content="5 langkah sewa mobil, FAQ interaktif, formulir permintaan ketersediaan demo, serta lokasi pool.">
  <meta property="og:image" content="https://kinetikrental.example/assets/images/hero-obsidian-sedan.webp">
```

**KODE PENGGANTI:**
```html
<meta property="og:type" content="website">
  <meta property="og:site_name" content="Kinetik Rental">
  <meta property="og:locale" content="id_ID">
  <meta property="og:locale:alternate" content="en_US">
  <meta property="og:url" content="https://GANTI_DENGAN_DOMAIN_FINAL/pages/panduan-penyewaan.html">
  <meta property="og:title" content="Panduan Penyewaan, FAQ &amp; Kontak — Kinetik Rental">
  <meta property="og:description" content="5 langkah sewa mobil, FAQ interaktif, formulir permintaan ketersediaan demo, serta lokasi pool.">
  <meta property="og:image" content="https://GANTI_DENGAN_DOMAIN_FINAL/assets/images/hero-obsidian-sedan.webp">
```
- **Boleh diubah**: Ganti `https://kinetikrental.example`, `og:site_name`, `og:title`, `og:description`, dan path `og:image` ke URL gambar publik final. **Jangan ubah**: nama atribut `property="og:..."`.
- **Pemeriksaan**: Uji link menggunakan alat debug pratinjau media sosial setelah website online.

#### F. Twitter / X Card — `pages/panduan-penyewaan.html`
- **Lokasi**: Dalam `<head>`
- **Cari dengan Ctrl+F**: `name="twitter:card"`
- **Posisi pemasangan**: Tepat di bawah blok Open Graph.

**KODE SAAT INI:**
```html
<meta name="twitter:card" content="summary_large_image">
  <meta name="twitter:title" content="Panduan Penyewaan, FAQ &amp; Kontak — Kinetik Rental">
  <meta name="twitter:description" content="5 langkah sewa mobil, FAQ interaktif, formulir permintaan ketersediaan demo, serta lokasi pool.">
  <meta name="twitter:image" content="https://kinetikrental.example/assets/images/hero-obsidian-sedan.webp">
```

**KODE PENGGANTI:**
```html
<meta name="twitter:card" content="summary_large_image">
  <meta name="twitter:title" content="Panduan Penyewaan, FAQ &amp; Kontak — Kinetik Rental">
  <meta name="twitter:description" content="5 langkah sewa mobil, FAQ interaktif, formulir permintaan ketersediaan demo, serta lokasi pool.">
  <meta name="twitter:image" content="https://GANTI_DENGAN_DOMAIN_FINAL/assets/images/hero-obsidian-sedan.webp">
```
- **Boleh diubah**: Nilai `content` pada `twitter:title`, `twitter:description`, dan `twitter:image`. **Jangan ubah**: `name="twitter:card"`.
- **Pemeriksaan**: Pastikan URL `twitter:image` dapat dibuka langsung di browser setelah deploy.

#### G. Structured Data (JSON-LD) — `pages/panduan-penyewaan.html`
- **Lokasi**: Sebelum `</head>`
- **Cari dengan Ctrl+F**: `application/ld+json`
- **Posisi pemasangan**: Tetap di dalam `<head>` sebelum tag penutup `</head>`.

**KODE SAAT INI:**
```html
<script type="application/ld+json">
  {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    "mainEntity": [
      {
        "@type": "Question",
        "name": "Apakah Kinetik Rental menyewakan sepeda motor?",
        "acceptedAnswer": {
          "@type": "Answer",
          "text": "Tidak. Kinetik Rental berfokus sepenuhnya pada layanan rental mobil (sedan eksekutif, SUV, MPV, dan mobil listrik)."
        }
      },
      {
        "@type": "Question",
        "name": "Apakah tersedia layanan lepas kunci dan dengan sopir?",
        "acceptedAnswer": {
          "@type": "Answer",
          "text": "Ya. Sebagian besar unit tersedia dalam opsi lepas kunci maupun dengan sopir. Khusus MPV Executive Lounge dan Armada Transfer Terminal disediakan bersama sopir."
        }
      },
      {
        "@type": "Question",
        "name": "Apakah website ini memiliki booking otomatis atau payment gateway?",
        "acceptedAnswer": {
          "@type": "Answer",
          "text": "Tidak pada versi demo statis ini. Pemesanan dikonfirmasi langsung oleh tim operasional melalui WhatsApp."
        }
      }
    ]
  }
  </script>
```

**KODE PENGGANTI:**
```html
<script type="application/ld+json">
  {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    "mainEntity": [
      {
        "@type": "Question",
        "name": "Apakah Kinetik Rental menyewakan sepeda motor?",
        "acceptedAnswer": {
          "@type": "Answer",
          "text": "Tidak. Kinetik Rental berfokus sepenuhnya pada layanan rental mobil (sedan eksekutif, SUV, MPV, dan mobil listrik)."
        }
      },
      {
        "@type": "Question",
        "name": "Apakah tersedia layanan lepas kunci dan dengan sopir?",
        "acceptedAnswer": {
          "@type": "Answer",
          "text": "Ya. Sebagian besar unit tersedia dalam opsi lepas kunci maupun dengan sopir. Khusus MPV Executive Lounge dan Armada Transfer Terminal disediakan bersama sopir."
        }
      },
      {
        "@type": "Question",
        "name": "Apakah website ini memiliki booking otomatis atau payment gateway?",
        "acceptedAnswer": {
          "@type": "Answer",
          "text": "Tidak pada versi demo statis ini. Pemesanan dikonfirmasi langsung oleh tim operasional melalui WhatsApp."
        }
      }
    ]
  }
  </script>
```
- **Boleh diubah**: Nama, URL, telepon, email, alamat, koordinat, jam buka sesuai fakta bisnis asli (jangan mengarang rating/review). **Jangan ubah**: sintaks JSON (koma dan tanda kutip ganda) atau `@context`.
- **Pemeriksaan**: Validasi di Google Rich Results Test atau Schema Markup Validator.

#### H. Heading Utama (`<h1>`) — `pages/panduan-penyewaan.html`
- **Lokasi**: Di dalam `<main>`
- **Cari dengan Ctrl+F**: `<h1`
- **Posisi pemasangan**: Satu `<h1>` utama di bagian hero halaman.

**KODE SAAT INI:**
```html
<h1 class="page-hero-title" data-i18n="guide.title">Panduan pemesanan dari pilih unit hingga pengembalian.</h1>
```

**KODE PENGGANTI:**
```html
<h1 class="page-hero-title" data-i18n="guide.title">GANTI_HEADING_UTAMA_HALAMAN</h1>
```
- **Boleh diubah**: Teks heading utama (jangan lupa ubah teks yang sama di `assets/js/translations.js` sesuai atribut `data-i18n` agar perubahan tidak tertimpa saat JS berjalan). **Jangan ubah**: `class` maupun `data-i18n`.
- **Pemeriksaan**: Pastikan tetap hanya ada 1 tag `<h1>` per halaman.

#### J. Breadcrumb & Internal Link — `pages/panduan-penyewaan.html`
- **Lokasi**: Di dalam `.page-hero` sebelum judul `<h1>`
- **Cari dengan Ctrl+F**: `class="breadcrumb"`

**KODE SAAT INI:**
```html
<nav class="breadcrumb" aria-label="Breadcrumb">
          <a href="../index.html" data-i18n="common.breadcrumbHome">Beranda</a>
          <span aria-hidden="true">/</span>
          <span class="current" data-i18n="guide.crumb">Panduan &amp; Kontak</span>
        </nav>
```

**KODE PENGGANTI:**
```html
<nav class="breadcrumb" aria-label="Breadcrumb">
          <a href="../index.html" data-i18n="common.breadcrumbHome">Beranda</a>
          <span aria-hidden="true">/</span>
          <span class="current" data-i18n="guide.crumb">Panduan &amp; Kontak</span>
        </nav>
```
- **Catatan**: Pertahankan `href="../index.html"` dan tautan relatif lain kecuali Anda mengganti nama file HTML di folder `pages/`. Jika nama file diubah, perbarui juga di header, footer, `sitemap.xml`, dan `main.js`.
- **Pemeriksaan**: Klik tautan breadcrumb dan pastikan mengarah ke halaman yang benar.

---

## 8. File Technical SEO: `sitemap.xml` & `robots.txt`

### File: `robots.txt`
- **Cari dengan Ctrl+F**: `Sitemap:`

**KODE SAAT INI:**
```text
User-agent: *
Allow: /

# GANTI dengan URL domain final sebelum website dipublikasikan
Sitemap: https://kinetikrental.example/sitemap.xml
```

**KODE PENGGANTI:**
```text
User-agent: *
Allow: /

Sitemap: https://GANTI_DENGAN_DOMAIN_FINAL/sitemap.xml
```

### File: `sitemap.xml`
- **Cari dengan Ctrl+F**: `<loc>`
- Ganti seluruh `https://kinetikrental.example` dengan domain HTTPS final Anda (tepat 8 URL halaman) dan perbarui `<lastmod>` ke tanggal publikasi.

---

## 9. Verifikasi Akhir Sebelum Serah Terima
1. Jalankan pencarian global (`Ctrl+Shift+F` di VS Code) untuk kata kunci: `kinetikrental.example`, `6281200000520`, `.demo`, `(Demo)`, dan `(Contoh)`.
2. Pastikan seluruh 8 halaman bebas dari error di browser DevTools Console.
3. Uji tombol `ID` dan `EN` di setiap halaman.
4. Setelah website aktif di domain final dengan HTTPS, verifikasi domain di **Google Search Console** dan kirim `sitemap.xml`.
