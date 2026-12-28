# Panduan Penggantian SEO & Konten — Paviliun Tujuh (D056)

Panduan ini disusun **langsung dari kode sumber aktual** di dalam folder `Paviliun_Tujuh_WEBSITE/`. 
Setiap potongan `KODE SAAT INI` cocok 100% dengan file HTML yang tersedia agar Anda dapat mencari dengan `Ctrl+F` dan mengganti secara presisi tanpa merusak struktur proyek.

> **Catatan Domain:** Ganti seluruh placeholder `https://paviliuntujuh.example` dengan domain `https://` produksi Anda di **semua 8 file HTML**, `robots.txt`, `sitemap.xml`, dan `assets/js/translations.js`.


---

## 01. Beranda Kos (`Paviliun_Tujuh_WEBSITE/index.html`)

### Title Tag

- **Lokasi file**: `Paviliun_Tujuh_WEBSITE/index.html`
- **Kata kunci pencarian (`Ctrl+F`)**: `<title>`
- **Posisi pemasangan**: Di dalam `<head>`, tepat setelah `<meta name="viewport" ...>`.
- **Potongan kode HTML asli saat ini**:
```html
<title>Paviliun Tujuh — Rumah Kos Tenang &amp; Arsitektural di Cipete Selatan</title>
```
- **Potongan kode HTML pengganti (template siap ubah)**:
```html
<title>NAMA_BRAND_ANDA — Rumah Kos Tenang &amp; Arsitektural di Cipete Selatan</title>
```
- **Bagian yang boleh diubah**: Ubah teks judul di antara `<title>` dan `</title>` (± 50–65 karakter).
- **Bagian yang tidak boleh diubah**: Jangan hapus tag `<title>` atau memindahkannya keluar dari `<head>`.
- **Langkah pemeriksaan**: Simpan file, buka halaman di browser, pastikan teks tab browser sudah berubah.

### Meta Description

- **Lokasi file**: `Paviliun_Tujuh_WEBSITE/index.html`
- **Kata kunci pencarian (`Ctrl+F`)**: `meta name="description"`
- **Posisi pemasangan**: Di dalam `<head>`, tepat di bawah `<title>`.
- **Potongan kode HTML asli saat ini**:
```html
<meta name="description" content="Hunian kos bergaya quiet luxury dengan 14 kamar privat, taman dalam teduh, kamar mandi batu alam, dan dapur bersama bersih di Cipete Selatan, Jakarta Selatan (Demo).">
```
- **Potongan kode HTML pengganti (template siap ubah)**:
```html
<meta name="description" content="DESKRIPSI_SINGKAT_HALAMAN_INI_140_160_KARAKTER">
```
- **Bagian yang boleh diubah**: Ubah isi atribut `content="..."` sesuai ringkasan halaman Anda.
- **Bagian yang tidak boleh diubah**: Jangan menghapus `name="description"` atau tanda kutip penutup.
- **Langkah pemeriksaan**: Cek via View Page Source (`Ctrl+U`) dan pastikan deskripsi baru tampil utuh.

### Meta Robots & Canonical URL

- **Lokasi file**: `Paviliun_Tujuh_WEBSITE/index.html`
- **Kata kunci pencarian (`Ctrl+F`)**: `rel="canonical"`
- **Posisi pemasangan**: Di dalam `<head>`, tepat di bawah Meta Description.
- **Potongan kode HTML asli saat ini**:
```html
<meta name="robots" content="index, follow">
  <link rel="canonical" href="https://paviliuntujuh.example/">
```
- **Potongan kode HTML pengganti (template siap ubah)**:
```html
<meta name="robots" content="index, follow">
  <link rel="canonical" href="https://domainanda.com/">
```
- **Bagian yang boleh diubah**: Ganti `https://paviliuntujuh.example` pada `href` canonical menjadi domain produksi HTTPS Anda.
- **Bagian yang tidak boleh diubah**: Jangan mengganti `index, follow` menjadi `noindex` kecuali halaman memang sengaja disembunyikan.
- **Langkah pemeriksaan**: Pastikan URL canonical sama persis dengan URL live halaman tersebut.

### Favicon

- **Lokasi file**: `Paviliun_Tujuh_WEBSITE/index.html`
- **Kata kunci pencarian (`Ctrl+F`)**: `rel="icon"`
- **Posisi pemasangan**: Di dalam `<head>`, tepat di bawah `<link rel="canonical">`.
- **Potongan kode HTML asli saat ini**:
```html
<link rel="icon" type="image/svg+xml" href="favicon.svg">
```
- **Potongan kode HTML pengganti (template siap ubah)**:
```html
<link rel="icon" type="image/svg+xml" href="favicon.svg">
```
- **Bagian yang boleh diubah**: Ganti file `favicon.svg` di root proyek atau ubah `href` jika memakai nama file lain (pertahankan `../` untuk file di dalam `pages/`).
- **Bagian yang tidak boleh diubah**: Jangan menghapus `type="image/svg+xml"` bila file berformat SVG.
- **Langkah pemeriksaan**: Refresh paksa (`Ctrl+Shift+R`) dan pastikan ikon tab browser tampil.

### Open Graph (Pratinjau WhatsApp / Facebook)

- **Lokasi file**: `Paviliun_Tujuh_WEBSITE/index.html`
- **Kata kunci pencarian (`Ctrl+F`)**: `property="og:type"`
- **Posisi pemasangan**: Di dalam `<head>`, tepat di bawah `<link rel="icon">`.
- **Potongan kode HTML asli saat ini**:
```html
<meta property="og:type" content="website">
  <meta property="og:site_name" content="Paviliun Tujuh">
  <meta property="og:locale" content="id_ID">
  <meta property="og:url" content="https://paviliuntujuh.example/">
  <meta property="og:title" content="Paviliun Tujuh — Rumah Kos Tenang &amp; Arsitektural di Cipete Selatan">
  <meta property="og:description" content="Hunian kos bergaya quiet luxury dengan 14 kamar privat, taman dalam teduh, kamar mandi batu alam, dan dapur bersama bersih di Cipete Selatan, Jakarta Selatan (Demo).">
  <meta property="og:image" content="https://paviliuntujuh.example/assets/images/hero-paviliun-courtyard.webp">
```
- **Potongan kode HTML pengganti (template siap ubah)**:
```html
<meta property="og:type" content="website">
  <meta property="og:site_name" content="Paviliun Tujuh">
  <meta property="og:locale" content="id_ID">
  <meta property="og:url" content="https://domainanda.com/">
  <meta property="og:title" content="Paviliun Tujuh — Rumah Kos Tenang &amp; Arsitektural di Cipete Selatan">
  <meta property="og:description" content="Hunian kos bergaya quiet luxury dengan 14 kamar privat, taman dalam teduh, kamar mandi batu alam, dan dapur bersama bersih di Cipete Selatan, Jakarta Selatan (Demo).">
  <meta property="og:image" content="https://domainanda.com/assets/images/hero-paviliun-courtyard.webp">
```
- **Bagian yang boleh diubah**: Ganti domain pada `og:url` dan `og:image`, lalu sesuaikan `og:site_name`, `og:title`, dan `og:description`.
- **Bagian yang tidak boleh diubah**: Jangan menghapus atribut `property="og:..."` atau memakai jalur gambar relatif pada `og:image`.
- **Langkah pemeriksaan**: Uji URL live dengan alat pratinjau tautan WhatsApp / Meta Sharing Debugger.

### Twitter Card

- **Lokasi file**: `Paviliun_Tujuh_WEBSITE/index.html`
- **Kata kunci pencarian (`Ctrl+F`)**: `name="twitter:card"`
- **Posisi pemasangan**: Di dalam `<head>`, tepat di bawah blok Open Graph.
- **Potongan kode HTML asli saat ini**:
```html
<meta name="twitter:card" content="summary_large_image">
  <meta name="twitter:title" content="Paviliun Tujuh — Rumah Kos Tenang &amp; Arsitektural di Cipete Selatan">
  <meta name="twitter:description" content="Hunian kos bergaya quiet luxury dengan 14 kamar privat, taman dalam teduh, kamar mandi batu alam, dan dapur bersama bersih di Cipete Selatan (Demo).">
  <meta name="twitter:image" content="https://paviliuntujuh.example/assets/images/hero-paviliun-courtyard.webp">
```
- **Potongan kode HTML pengganti (template siap ubah)**:
```html
<meta name="twitter:card" content="summary_large_image">
  <meta name="twitter:title" content="Paviliun Tujuh — Rumah Kos Tenang &amp; Arsitektural di Cipete Selatan">
  <meta name="twitter:description" content="Hunian kos bergaya quiet luxury dengan 14 kamar privat, taman dalam teduh, kamar mandi batu alam, dan dapur bersama bersih di Cipete Selatan (Demo).">
  <meta name="twitter:image" content="https://domainanda.com/assets/images/hero-paviliun-courtyard.webp">
```
- **Bagian yang boleh diubah**: Ganti domain `twitter:image` serta isi `twitter:title` dan `twitter:description`.
- **Bagian yang tidak boleh diubah**: Pertahankan `content="summary_large_image"` agar pratinjau tampil besar.
- **Langkah pemeriksaan**: Periksa melalui View Page Source bahwa URL gambar mengarah ke file `.webp` aktif.

### Structured Data (JSON-LD)

- **Lokasi file**: `Paviliun_Tujuh_WEBSITE/index.html`
- **Kata kunci pencarian (`Ctrl+F`)**: `application/ld+json`
- **Posisi pemasangan**: Di bagian akhir `<head>`, sebelum tag penutup `</head>`.
- **Potongan kode HTML asli saat ini**:
```html
<script type="application/ld+json">
  {
    "@context": "https://schema.org",
    "@type": "Residence",
    "name": "Paviliun Tujuh",
    "description": "Rumah kos tenang berkapasitas 14 kamar privat di Cipete Selatan, Jakarta Selatan (data demo).",
    "url": "https://paviliuntujuh.example/",
    "image": "https://paviliuntujuh.example/assets/images/hero-paviliun-courtyard.webp",
    "telephone": "+62-813-0000-0560",
    "email": "halo@paviliuntujuh.example",
    "address": {
      "@type": "PostalAddress",
      "streetAddress": "Jl. Wijaya Kusuma No. 7, Cipete Selatan",
      "addressLocality": "Jakarta Selatan",
      "addressRegion": "DKI Jakarta",
      "postalCode": "12410",
      "addressCountry": "ID"
    },
    "geo": {
      "@type": "GeoCoordinates",
      "latitude": -6.2768,
      "longitude": 106.8054
    }
  }
  </script>
```
- **Potongan kode HTML pengganti (template siap ubah)**:
```html
<script type="application/ld+json">
  {
    "@context": "https://schema.org",
    "@type": "Residence",
    "name": "Paviliun Tujuh",
    "description": "Rumah kos tenang berkapasitas 14 kamar privat di Cipete Selatan, Jakarta Selatan (data demo).",
    "url": "https://domainanda.com/",
    "image": "https://domainanda.com/assets/images/hero-paviliun-courtyard.webp",
    "telephone": "+62-8XX-XXXX-XXXX",
    "email": "halo@paviliuntujuh.example",
    "address": {
      "@type": "PostalAddress",
      "streetAddress": "Jl. Wijaya Kusuma No. 7, Cipete Selatan",
      "addressLocality": "Jakarta Selatan",
      "addressRegion": "DKI Jakarta",
      "postalCode": "12410",
      "addressCountry": "ID"
    },
    "geo": {
      "@type": "GeoCoordinates",
      "latitude": -6.2768,
      "longitude": 106.8054
    }
  }
  </script>
```
- **Bagian yang boleh diubah**: Perbarui nama brand, URL, alamat, nomor telepon, email, dan koordinat sesuai bisnis asli.
- **Bagian yang tidak boleh diubah**: Jangan merusak format JSON (tanda kutip ganda, koma antar properti, kurung kurawal).
- **Langkah pemeriksaan**: Validasi sintaks menggunakan Google Rich Results Test setelah website online.

### Heading Utama (H1)

- **Lokasi file**: `Paviliun_Tujuh_WEBSITE/index.html`
- **Kata kunci pencarian (`Ctrl+F`)**: `<h1`
- **Posisi pemasangan**: Di dalam `<main id="main-content">` pada bagian pembuka halaman.
- **Potongan kode HTML asli saat ini**:
```html
<h1 class="hero-title" data-i18n-html="home.heroTitle">Ruang tinggal yang <em>tenang</em> dan tertata.</h1>
```
- **Potongan kode HTML pengganti (template siap ubah)**:
```html
<h1 class="hero-title" data-i18n-html="home.heroTitle">Ruang tinggal yang <em>tenang</em> dan tertata.</h1>
```
- **Bagian yang boleh diubah**: Ubah teks judul utama. Jika memakai bahasa Indonesia/Inggris dinamis, sesuaikan pula nilainya pada `assets/js/translations.js` sesuai atribut `data-i18n`.
- **Bagian yang tidak boleh diubah**: Pertahankan tepat **satu** `<h1>` per halaman dan jangan hapus atribut `data-i18n` bila fitur bilingual tetap digunakan.
- **Langkah pemeriksaan**: Muat ulang halaman lalu uji tombol `ID` dan `EN` agar teks baru tetap konsisten.

### Image Alt Text (Contoh Gambar Pertama)

- **Lokasi file**: `Paviliun_Tujuh_WEBSITE/index.html`
- **Kata kunci pencarian (`Ctrl+F`)**: `<img`
- **Posisi pemasangan**: Di dalam blok foto pertama pada `<main id="main-content">`.
- **Potongan kode HTML asli saat ini**:
```html
<img src="assets/images/hero-paviliun-courtyard.webp" alt="Fasad arsitektural dan halaman dalam Paviliun Tujuh dengan nuansa hijau lumut dan kayu hangat" width="1600" height="900" fetchpriority="high">
```
- **Potongan kode HTML pengganti (template siap ubah)**:
```html
<img src="assets/images/hero-paviliun-courtyard.webp" alt="Fasad arsitektural dan halaman dalam Paviliun Tujuh dengan nuansa hijau lumut dan kayu hangat" width="1600" height="900" fetchpriority="high">
```
- **Bagian yang boleh diubah**: Ubah isi atribut `alt="..."` menjadi deskripsi foto yang jelas dan relevan dengan bisnis Anda.
- **Bagian yang tidak boleh diubah**: Jangan menghapus atribut `src`, `width`, `height`, maupun `loading="lazy"` pada gambar di bawah lipatan.
- **Langkah pemeriksaan**: Pastikan foto tetap tampil tanpa ikon gambar rusak di desktop dan HP.


---

## 02. Tentang Hunian (`Paviliun_Tujuh_WEBSITE/pages/tentang.html`)

### Title Tag

- **Lokasi file**: `Paviliun_Tujuh_WEBSITE/pages/tentang.html`
- **Kata kunci pencarian (`Ctrl+F`)**: `<title>`
- **Posisi pemasangan**: Di dalam `<head>`, tepat setelah `<meta name="viewport" ...>`.
- **Potongan kode HTML asli saat ini**:
```html
<title>Tentang Hunian — Paviliun Tujuh Rumah Kos</title>
```
- **Potongan kode HTML pengganti (template siap ubah)**:
```html
<title>Tentang Hunian — NAMA_BRAND_ANDA Rumah Kos</title>
```
- **Bagian yang boleh diubah**: Ubah teks judul di antara `<title>` dan `</title>` (± 50–65 karakter).
- **Bagian yang tidak boleh diubah**: Jangan hapus tag `<title>` atau memindahkannya keluar dari `<head>`.
- **Langkah pemeriksaan**: Simpan file, buka halaman di browser, pastikan teks tab browser sudah berubah.

### Meta Description

- **Lokasi file**: `Paviliun_Tujuh_WEBSITE/pages/tentang.html`
- **Kata kunci pencarian (`Ctrl+F`)**: `meta name="description"`
- **Posisi pemasangan**: Di dalam `<head>`, tepat di bawah `<title>`.
- **Potongan kode HTML asli saat ini**:
```html
<meta name="description" content="Profil pengelola, konsep hunian hening, ritme perawatan harian, dan keunggulan lingkungan sekitar Paviliun Tujuh di Jakarta Selatan.">
```
- **Potongan kode HTML pengganti (template siap ubah)**:
```html
<meta name="description" content="DESKRIPSI_SINGKAT_HALAMAN_INI_140_160_KARAKTER">
```
- **Bagian yang boleh diubah**: Ubah isi atribut `content="..."` sesuai ringkasan halaman Anda.
- **Bagian yang tidak boleh diubah**: Jangan menghapus `name="description"` atau tanda kutip penutup.
- **Langkah pemeriksaan**: Cek via View Page Source (`Ctrl+U`) dan pastikan deskripsi baru tampil utuh.

### Meta Robots & Canonical URL

- **Lokasi file**: `Paviliun_Tujuh_WEBSITE/pages/tentang.html`
- **Kata kunci pencarian (`Ctrl+F`)**: `rel="canonical"`
- **Posisi pemasangan**: Di dalam `<head>`, tepat di bawah Meta Description.
- **Potongan kode HTML asli saat ini**:
```html
<meta name="robots" content="index, follow">
  <link rel="canonical" href="https://paviliuntujuh.example/pages/tentang.html">
```
- **Potongan kode HTML pengganti (template siap ubah)**:
```html
<meta name="robots" content="index, follow">
  <link rel="canonical" href="https://domainanda.com/pages/tentang.html">
```
- **Bagian yang boleh diubah**: Ganti `https://paviliuntujuh.example` pada `href` canonical menjadi domain produksi HTTPS Anda.
- **Bagian yang tidak boleh diubah**: Jangan mengganti `index, follow` menjadi `noindex` kecuali halaman memang sengaja disembunyikan.
- **Langkah pemeriksaan**: Pastikan URL canonical sama persis dengan URL live halaman tersebut.

### Favicon

- **Lokasi file**: `Paviliun_Tujuh_WEBSITE/pages/tentang.html`
- **Kata kunci pencarian (`Ctrl+F`)**: `rel="icon"`
- **Posisi pemasangan**: Di dalam `<head>`, tepat di bawah `<link rel="canonical">`.
- **Potongan kode HTML asli saat ini**:
```html
<link rel="icon" type="image/svg+xml" href="../favicon.svg">
```
- **Potongan kode HTML pengganti (template siap ubah)**:
```html
<link rel="icon" type="image/svg+xml" href="../favicon.svg">
```
- **Bagian yang boleh diubah**: Ganti file `favicon.svg` di root proyek atau ubah `href` jika memakai nama file lain (pertahankan `../` untuk file di dalam `pages/`).
- **Bagian yang tidak boleh diubah**: Jangan menghapus `type="image/svg+xml"` bila file berformat SVG.
- **Langkah pemeriksaan**: Refresh paksa (`Ctrl+Shift+R`) dan pastikan ikon tab browser tampil.

### Open Graph (Pratinjau WhatsApp / Facebook)

- **Lokasi file**: `Paviliun_Tujuh_WEBSITE/pages/tentang.html`
- **Kata kunci pencarian (`Ctrl+F`)**: `property="og:type"`
- **Posisi pemasangan**: Di dalam `<head>`, tepat di bawah `<link rel="icon">`.
- **Potongan kode HTML asli saat ini**:
```html
<meta property="og:type" content="website">
  <meta property="og:site_name" content="Paviliun Tujuh">
  <meta property="og:locale" content="id_ID">
  <meta property="og:url" content="https://paviliuntujuh.example/pages/tentang.html">
  <meta property="og:title" content="Tentang Hunian — Paviliun Tujuh Rumah Kos">
  <meta property="og:description" content="Profil pengelola, konsep hunian hening, ritme perawatan harian, dan keunggulan lingkungan sekitar Paviliun Tujuh di Jakarta Selatan.">
  <meta property="og:image" content="https://paviliuntujuh.example/assets/images/detail-courtyard-terrace.webp">
```
- **Potongan kode HTML pengganti (template siap ubah)**:
```html
<meta property="og:type" content="website">
  <meta property="og:site_name" content="Paviliun Tujuh">
  <meta property="og:locale" content="id_ID">
  <meta property="og:url" content="https://domainanda.com/pages/tentang.html">
  <meta property="og:title" content="Tentang Hunian — Paviliun Tujuh Rumah Kos">
  <meta property="og:description" content="Profil pengelola, konsep hunian hening, ritme perawatan harian, dan keunggulan lingkungan sekitar Paviliun Tujuh di Jakarta Selatan.">
  <meta property="og:image" content="https://domainanda.com/assets/images/detail-courtyard-terrace.webp">
```
- **Bagian yang boleh diubah**: Ganti domain pada `og:url` dan `og:image`, lalu sesuaikan `og:site_name`, `og:title`, dan `og:description`.
- **Bagian yang tidak boleh diubah**: Jangan menghapus atribut `property="og:..."` atau memakai jalur gambar relatif pada `og:image`.
- **Langkah pemeriksaan**: Uji URL live dengan alat pratinjau tautan WhatsApp / Meta Sharing Debugger.

### Twitter Card

- **Lokasi file**: `Paviliun_Tujuh_WEBSITE/pages/tentang.html`
- **Kata kunci pencarian (`Ctrl+F`)**: `name="twitter:card"`
- **Posisi pemasangan**: Di dalam `<head>`, tepat di bawah blok Open Graph.
- **Potongan kode HTML asli saat ini**:
```html
<meta name="twitter:card" content="summary_large_image">
  <meta name="twitter:title" content="Tentang Hunian — Paviliun Tujuh Rumah Kos">
  <meta name="twitter:description" content="Profil pengelola, konsep hunian hening, ritme perawatan harian, dan keunggulan lingkungan sekitar Paviliun Tujuh di Jakarta Selatan.">
  <meta name="twitter:image" content="https://paviliuntujuh.example/assets/images/detail-courtyard-terrace.webp">
```
- **Potongan kode HTML pengganti (template siap ubah)**:
```html
<meta name="twitter:card" content="summary_large_image">
  <meta name="twitter:title" content="Tentang Hunian — Paviliun Tujuh Rumah Kos">
  <meta name="twitter:description" content="Profil pengelola, konsep hunian hening, ritme perawatan harian, dan keunggulan lingkungan sekitar Paviliun Tujuh di Jakarta Selatan.">
  <meta name="twitter:image" content="https://domainanda.com/assets/images/detail-courtyard-terrace.webp">
```
- **Bagian yang boleh diubah**: Ganti domain `twitter:image` serta isi `twitter:title` dan `twitter:description`.
- **Bagian yang tidak boleh diubah**: Pertahankan `content="summary_large_image"` agar pratinjau tampil besar.
- **Langkah pemeriksaan**: Periksa melalui View Page Source bahwa URL gambar mengarah ke file `.webp` aktif.

### Structured Data (JSON-LD)

- **Lokasi file**: `Paviliun_Tujuh_WEBSITE/pages/tentang.html`
- **Kata kunci pencarian (`Ctrl+F`)**: `application/ld+json`
- **Posisi pemasangan**: Di bagian akhir `<head>`, sebelum tag penutup `</head>`.
- **Potongan kode HTML asli saat ini**:
```html
<script type="application/ld+json">
  {
    "@context": "https://schema.org",
    "@type": "AboutPage",
    "name": "Tentang Hunian — Paviliun Tujuh",
    "url": "https://paviliuntujuh.example/pages/tentang.html",
    "description": "Profil pengelola dan konsep hunian tenang Paviliun Tujuh di Cipete Selatan, Jakarta Selatan."
  }
  </script>
```
- **Potongan kode HTML pengganti (template siap ubah)**:
```html
<script type="application/ld+json">
  {
    "@context": "https://schema.org",
    "@type": "AboutPage",
    "name": "Tentang Hunian — Paviliun Tujuh",
    "url": "https://domainanda.com/pages/tentang.html",
    "description": "Profil pengelola dan konsep hunian tenang Paviliun Tujuh di Cipete Selatan, Jakarta Selatan."
  }
  </script>
```
- **Bagian yang boleh diubah**: Perbarui nama brand, URL, alamat, nomor telepon, email, dan koordinat sesuai bisnis asli.
- **Bagian yang tidak boleh diubah**: Jangan merusak format JSON (tanda kutip ganda, koma antar properti, kurung kurawal).
- **Langkah pemeriksaan**: Validasi sintaks menggunakan Google Rich Results Test setelah website online.

### Heading Utama (H1)

- **Lokasi file**: `Paviliun_Tujuh_WEBSITE/pages/tentang.html`
- **Kata kunci pencarian (`Ctrl+F`)**: `<h1`
- **Posisi pemasangan**: Di dalam `<main id="main-content">` pada bagian pembuka halaman.
- **Potongan kode HTML asli saat ini**:
```html
<h1 class="page-title" data-i18n="about.bannerTitle">Rumah kecil yang dirawat dengan ketelitian</h1>
```
- **Potongan kode HTML pengganti (template siap ubah)**:
```html
<h1 class="page-title" data-i18n="about.bannerTitle">Rumah kecil yang dirawat dengan ketelitian</h1>
```
- **Bagian yang boleh diubah**: Ubah teks judul utama. Jika memakai bahasa Indonesia/Inggris dinamis, sesuaikan pula nilainya pada `assets/js/translations.js` sesuai atribut `data-i18n`.
- **Bagian yang tidak boleh diubah**: Pertahankan tepat **satu** `<h1>` per halaman dan jangan hapus atribut `data-i18n` bila fitur bilingual tetap digunakan.
- **Langkah pemeriksaan**: Muat ulang halaman lalu uji tombol `ID` dan `EN` agar teks baru tetap konsisten.

### Image Alt Text (Contoh Gambar Pertama)

- **Lokasi file**: `Paviliun_Tujuh_WEBSITE/pages/tentang.html`
- **Kata kunci pencarian (`Ctrl+F`)**: `<img`
- **Posisi pemasangan**: Di dalam blok foto pertama pada `<main id="main-content">`.
- **Potongan kode HTML asli saat ini**:
```html
<img src="../assets/images/detail-courtyard-terrace.webp" alt="Teras batu alam dan vegetasi hijau di halaman tengah Paviliun Tujuh" loading="lazy" width="800" height="600">
```
- **Potongan kode HTML pengganti (template siap ubah)**:
```html
<img src="../assets/images/detail-courtyard-terrace.webp" alt="Teras batu alam dan vegetasi hijau di halaman tengah Paviliun Tujuh" loading="lazy" width="800" height="600">
```
- **Bagian yang boleh diubah**: Ubah isi atribut `alt="..."` menjadi deskripsi foto yang jelas dan relevan dengan bisnis Anda.
- **Bagian yang tidak boleh diubah**: Jangan menghapus atribut `src`, `width`, `height`, maupun `loading="lazy"` pada gambar di bawah lipatan.
- **Langkah pemeriksaan**: Pastikan foto tetap tampil tanpa ikon gambar rusak di desktop dan HP.

### Breadcrumb Navigasi

- **Lokasi file**: `Paviliun_Tujuh_WEBSITE/pages/tentang.html`
- **Kata kunci pencarian (`Ctrl+F`)**: `class="breadcrumb"`
- **Posisi pemasangan**: Di bagian atas `<section class="page-banner">` tepat sebelum label `editorial-note`.
- **Potongan kode HTML asli saat ini**:
```html
<nav class="breadcrumb" aria-label="Breadcrumb">
          <a href="../index.html" data-i18n="common.home">Beranda</a>
          <span aria-hidden="true">/</span>
          <span class="current" data-i18n="nav.about">Tentang</span>
        </nav>
```
- **Potongan kode HTML pengganti (template siap ubah)**:
```html
<nav class="breadcrumb" aria-label="Breadcrumb">
          <a href="../index.html" data-i18n="common.home">Beranda</a>
          <span aria-hidden="true">/</span>
          <span class="current" data-i18n="nav.about">Tentang</span>
        </nav>
```
- **Bagian yang boleh diubah**: Ubah label tautan bila nama menu berubah (selaraskan juga dengan kamus `nav.*` di `translations.js`).
- **Bagian yang tidak boleh diubah**: Pertahankan tautan relatif `../index.html` untuk kembali ke beranda.
- **Langkah pemeriksaan**: Klik tautan `Beranda` pada breadcrumb dan pastikan mengarah ke `index.html`.


---

## 03. Tipe Kamar (`Paviliun_Tujuh_WEBSITE/pages/tipe-kamar.html`)

### Title Tag

- **Lokasi file**: `Paviliun_Tujuh_WEBSITE/pages/tipe-kamar.html`
- **Kata kunci pencarian (`Ctrl+F`)**: `<title>`
- **Posisi pemasangan**: Di dalam `<head>`, tepat setelah `<meta name="viewport" ...>`.
- **Potongan kode HTML asli saat ini**:
```html
<title>Tipe Kamar — Paviliun Tujuh Rumah Kos</title>
```
- **Potongan kode HTML pengganti (template siap ubah)**:
```html
<title>Tipe Kamar — NAMA_BRAND_ANDA Rumah Kos</title>
```
- **Bagian yang boleh diubah**: Ubah teks judul di antara `<title>` dan `</title>` (± 50–65 karakter).
- **Bagian yang tidak boleh diubah**: Jangan hapus tag `<title>` atau memindahkannya keluar dari `<head>`.
- **Langkah pemeriksaan**: Simpan file, buka halaman di browser, pastikan teks tab browser sudah berubah.

### Meta Description

- **Lokasi file**: `Paviliun_Tujuh_WEBSITE/pages/tipe-kamar.html`
- **Kata kunci pencarian (`Ctrl+F`)**: `meta name="description"`
- **Posisi pemasangan**: Di dalam `<head>`, tepat di bawah `<title>`.
- **Potongan kode HTML asli saat ini**:
```html
<meta name="description" content="Pilihan Studio, Deluxe, dan Suite di Paviliun Tujuh lengkap dengan ukuran m², lantai, kapasitas, fasilitas kamar mandi dalam, dan filter cepat.">
```
- **Potongan kode HTML pengganti (template siap ubah)**:
```html
<meta name="description" content="DESKRIPSI_SINGKAT_HALAMAN_INI_140_160_KARAKTER">
```
- **Bagian yang boleh diubah**: Ubah isi atribut `content="..."` sesuai ringkasan halaman Anda.
- **Bagian yang tidak boleh diubah**: Jangan menghapus `name="description"` atau tanda kutip penutup.
- **Langkah pemeriksaan**: Cek via View Page Source (`Ctrl+U`) dan pastikan deskripsi baru tampil utuh.

### Meta Robots & Canonical URL

- **Lokasi file**: `Paviliun_Tujuh_WEBSITE/pages/tipe-kamar.html`
- **Kata kunci pencarian (`Ctrl+F`)**: `rel="canonical"`
- **Posisi pemasangan**: Di dalam `<head>`, tepat di bawah Meta Description.
- **Potongan kode HTML asli saat ini**:
```html
<meta name="robots" content="index, follow">
  <link rel="canonical" href="https://paviliuntujuh.example/pages/tipe-kamar.html">
```
- **Potongan kode HTML pengganti (template siap ubah)**:
```html
<meta name="robots" content="index, follow">
  <link rel="canonical" href="https://domainanda.com/pages/tipe-kamar.html">
```
- **Bagian yang boleh diubah**: Ganti `https://paviliuntujuh.example` pada `href` canonical menjadi domain produksi HTTPS Anda.
- **Bagian yang tidak boleh diubah**: Jangan mengganti `index, follow` menjadi `noindex` kecuali halaman memang sengaja disembunyikan.
- **Langkah pemeriksaan**: Pastikan URL canonical sama persis dengan URL live halaman tersebut.

### Favicon

- **Lokasi file**: `Paviliun_Tujuh_WEBSITE/pages/tipe-kamar.html`
- **Kata kunci pencarian (`Ctrl+F`)**: `rel="icon"`
- **Posisi pemasangan**: Di dalam `<head>`, tepat di bawah `<link rel="canonical">`.
- **Potongan kode HTML asli saat ini**:
```html
<link rel="icon" type="image/svg+xml" href="../favicon.svg">
```
- **Potongan kode HTML pengganti (template siap ubah)**:
```html
<link rel="icon" type="image/svg+xml" href="../favicon.svg">
```
- **Bagian yang boleh diubah**: Ganti file `favicon.svg` di root proyek atau ubah `href` jika memakai nama file lain (pertahankan `../` untuk file di dalam `pages/`).
- **Bagian yang tidak boleh diubah**: Jangan menghapus `type="image/svg+xml"` bila file berformat SVG.
- **Langkah pemeriksaan**: Refresh paksa (`Ctrl+Shift+R`) dan pastikan ikon tab browser tampil.

### Open Graph (Pratinjau WhatsApp / Facebook)

- **Lokasi file**: `Paviliun_Tujuh_WEBSITE/pages/tipe-kamar.html`
- **Kata kunci pencarian (`Ctrl+F`)**: `property="og:type"`
- **Posisi pemasangan**: Di dalam `<head>`, tepat di bawah `<link rel="icon">`.
- **Potongan kode HTML asli saat ini**:
```html
<meta property="og:type" content="website">
  <meta property="og:site_name" content="Paviliun Tujuh">
  <meta property="og:locale" content="id_ID">
  <meta property="og:url" content="https://paviliuntujuh.example/pages/tipe-kamar.html">
  <meta property="og:title" content="Tipe Kamar — Paviliun Tujuh Rumah Kos">
  <meta property="og:description" content="Pilihan Studio, Deluxe, dan Suite di Paviliun Tujuh lengkap dengan ukuran m², lantai, kapasitas, fasilitas kamar mandi dalam, dan filter cepat.">
  <meta property="og:image" content="https://paviliuntujuh.example/assets/images/room-studio-oat.webp">
```
- **Potongan kode HTML pengganti (template siap ubah)**:
```html
<meta property="og:type" content="website">
  <meta property="og:site_name" content="Paviliun Tujuh">
  <meta property="og:locale" content="id_ID">
  <meta property="og:url" content="https://domainanda.com/pages/tipe-kamar.html">
  <meta property="og:title" content="Tipe Kamar — Paviliun Tujuh Rumah Kos">
  <meta property="og:description" content="Pilihan Studio, Deluxe, dan Suite di Paviliun Tujuh lengkap dengan ukuran m², lantai, kapasitas, fasilitas kamar mandi dalam, dan filter cepat.">
  <meta property="og:image" content="https://domainanda.com/assets/images/room-studio-oat.webp">
```
- **Bagian yang boleh diubah**: Ganti domain pada `og:url` dan `og:image`, lalu sesuaikan `og:site_name`, `og:title`, dan `og:description`.
- **Bagian yang tidak boleh diubah**: Jangan menghapus atribut `property="og:..."` atau memakai jalur gambar relatif pada `og:image`.
- **Langkah pemeriksaan**: Uji URL live dengan alat pratinjau tautan WhatsApp / Meta Sharing Debugger.

### Twitter Card

- **Lokasi file**: `Paviliun_Tujuh_WEBSITE/pages/tipe-kamar.html`
- **Kata kunci pencarian (`Ctrl+F`)**: `name="twitter:card"`
- **Posisi pemasangan**: Di dalam `<head>`, tepat di bawah blok Open Graph.
- **Potongan kode HTML asli saat ini**:
```html
<meta name="twitter:card" content="summary_large_image">
  <meta name="twitter:title" content="Tipe Kamar — Paviliun Tujuh Rumah Kos">
  <meta name="twitter:description" content="Pilihan Studio, Deluxe, dan Suite di Paviliun Tujuh lengkap dengan ukuran m², lantai, kapasitas, fasilitas kamar mandi dalam, dan filter cepat.">
  <meta name="twitter:image" content="https://paviliuntujuh.example/assets/images/room-studio-oat.webp">
```
- **Potongan kode HTML pengganti (template siap ubah)**:
```html
<meta name="twitter:card" content="summary_large_image">
  <meta name="twitter:title" content="Tipe Kamar — Paviliun Tujuh Rumah Kos">
  <meta name="twitter:description" content="Pilihan Studio, Deluxe, dan Suite di Paviliun Tujuh lengkap dengan ukuran m², lantai, kapasitas, fasilitas kamar mandi dalam, dan filter cepat.">
  <meta name="twitter:image" content="https://domainanda.com/assets/images/room-studio-oat.webp">
```
- **Bagian yang boleh diubah**: Ganti domain `twitter:image` serta isi `twitter:title` dan `twitter:description`.
- **Bagian yang tidak boleh diubah**: Pertahankan `content="summary_large_image"` agar pratinjau tampil besar.
- **Langkah pemeriksaan**: Periksa melalui View Page Source bahwa URL gambar mengarah ke file `.webp` aktif.

### Structured Data (JSON-LD)

- **Lokasi file**: `Paviliun_Tujuh_WEBSITE/pages/tipe-kamar.html`
- **Kata kunci pencarian (`Ctrl+F`)**: `application/ld+json`
- **Posisi pemasangan**: Di bagian akhir `<head>`, sebelum tag penutup `</head>`.
- **Potongan kode HTML asli saat ini**:
```html
<script type="application/ld+json">
  {
    "@context": "https://schema.org",
    "@type": "CollectionPage",
    "name": "Tipe Kamar — Paviliun Tujuh",
    "url": "https://paviliuntujuh.example/pages/tipe-kamar.html",
    "description": "Daftar enam tipe kamar Studio, Deluxe, dan Suite di Paviliun Tujuh Cipete Selatan (data demo)."
  }
  </script>
```
- **Potongan kode HTML pengganti (template siap ubah)**:
```html
<script type="application/ld+json">
  {
    "@context": "https://schema.org",
    "@type": "CollectionPage",
    "name": "Tipe Kamar — Paviliun Tujuh",
    "url": "https://domainanda.com/pages/tipe-kamar.html",
    "description": "Daftar enam tipe kamar Studio, Deluxe, dan Suite di Paviliun Tujuh Cipete Selatan (data demo)."
  }
  </script>
```
- **Bagian yang boleh diubah**: Perbarui nama brand, URL, alamat, nomor telepon, email, dan koordinat sesuai bisnis asli.
- **Bagian yang tidak boleh diubah**: Jangan merusak format JSON (tanda kutip ganda, koma antar properti, kurung kurawal).
- **Langkah pemeriksaan**: Validasi sintaks menggunakan Google Rich Results Test setelah website online.

### Heading Utama (H1)

- **Lokasi file**: `Paviliun_Tujuh_WEBSITE/pages/tipe-kamar.html`
- **Kata kunci pencarian (`Ctrl+F`)**: `<h1`
- **Posisi pemasangan**: Di dalam `<main id="main-content">` pada bagian pembuka halaman.
- **Potongan kode HTML asli saat ini**:
```html
<h1 class="page-title" data-i18n="rooms.bannerTitle">Enam tipe kamar untuk ritme hidup berbeda</h1>
```
- **Potongan kode HTML pengganti (template siap ubah)**:
```html
<h1 class="page-title" data-i18n="rooms.bannerTitle">Enam tipe kamar untuk ritme hidup berbeda</h1>
```
- **Bagian yang boleh diubah**: Ubah teks judul utama. Jika memakai bahasa Indonesia/Inggris dinamis, sesuaikan pula nilainya pada `assets/js/translations.js` sesuai atribut `data-i18n`.
- **Bagian yang tidak boleh diubah**: Pertahankan tepat **satu** `<h1>` per halaman dan jangan hapus atribut `data-i18n` bila fitur bilingual tetap digunakan.
- **Langkah pemeriksaan**: Muat ulang halaman lalu uji tombol `ID` dan `EN` agar teks baru tetap konsisten.

### Image Alt Text (Contoh Gambar Pertama)

- **Lokasi file**: `Paviliun_Tujuh_WEBSITE/pages/tipe-kamar.html`
- **Kata kunci pencarian (`Ctrl+F`)**: `<img`
- **Posisi pemasangan**: Di dalam blok foto pertama pada `<main id="main-content">`.
- **Potongan kode HTML asli saat ini**:
```html
(tidak ditemukan)
```
- **Potongan kode HTML pengganti (template siap ubah)**:
```html
(tidak ditemukan)
```
- **Bagian yang boleh diubah**: Ubah isi atribut `alt="..."` menjadi deskripsi foto yang jelas dan relevan dengan bisnis Anda.
- **Bagian yang tidak boleh diubah**: Jangan menghapus atribut `src`, `width`, `height`, maupun `loading="lazy"` pada gambar di bawah lipatan.
- **Langkah pemeriksaan**: Pastikan foto tetap tampil tanpa ikon gambar rusak di desktop dan HP.

### Breadcrumb Navigasi

- **Lokasi file**: `Paviliun_Tujuh_WEBSITE/pages/tipe-kamar.html`
- **Kata kunci pencarian (`Ctrl+F`)**: `class="breadcrumb"`
- **Posisi pemasangan**: Di bagian atas `<section class="page-banner">` tepat sebelum label `editorial-note`.
- **Potongan kode HTML asli saat ini**:
```html
<nav class="breadcrumb" aria-label="Breadcrumb">
          <a href="../index.html" data-i18n="common.home">Beranda</a>
          <span aria-hidden="true">/</span>
          <span class="current" data-i18n="nav.rooms">Tipe Kamar</span>
        </nav>
```
- **Potongan kode HTML pengganti (template siap ubah)**:
```html
<nav class="breadcrumb" aria-label="Breadcrumb">
          <a href="../index.html" data-i18n="common.home">Beranda</a>
          <span aria-hidden="true">/</span>
          <span class="current" data-i18n="nav.rooms">Tipe Kamar</span>
        </nav>
```
- **Bagian yang boleh diubah**: Ubah label tautan bila nama menu berubah (selaraskan juga dengan kamus `nav.*` di `translations.js`).
- **Bagian yang tidak boleh diubah**: Pertahankan tautan relatif `../index.html` untuk kembali ke beranda.
- **Langkah pemeriksaan**: Klik tautan `Beranda` pada breadcrumb dan pastikan mengarah ke `index.html`.


---

## 04. Detail Kamar & Kalkulator Sewa (`Paviliun_Tujuh_WEBSITE/pages/detail-kamar.html`)

### Title Tag

- **Lokasi file**: `Paviliun_Tujuh_WEBSITE/pages/detail-kamar.html`
- **Kata kunci pencarian (`Ctrl+F`)**: `<title>`
- **Posisi pemasangan**: Di dalam `<head>`, tepat setelah `<meta name="viewport" ...>`.
- **Potongan kode HTML asli saat ini**:
```html
<title>Detail Kamar &amp; Kalkulator Sewa — Paviliun Tujuh</title>
```
- **Potongan kode HTML pengganti (template siap ubah)**:
```html
<title>Detail Kamar &amp; Kalkulator Sewa — NAMA_BRAND_ANDA</title>
```
- **Bagian yang boleh diubah**: Ubah teks judul di antara `<title>` dan `</title>` (± 50–65 karakter).
- **Bagian yang tidak boleh diubah**: Jangan hapus tag `<title>` atau memindahkannya keluar dari `<head>`.
- **Langkah pemeriksaan**: Simpan file, buka halaman di browser, pastikan teks tab browser sudah berubah.

### Meta Description

- **Lokasi file**: `Paviliun_Tujuh_WEBSITE/pages/detail-kamar.html`
- **Kata kunci pencarian (`Ctrl+F`)**: `meta name="description"`
- **Posisi pemasangan**: Di dalam `<head>`, tepat di bawah `<title>`.
- **Potongan kode HTML asli saat ini**:
```html
<meta name="description" content="Lihat foto detail kamar, daftar fasilitas dalam kamar, besaran deposit, serta simulasi biaya sewa bulanan, triwulanan, atau tahunan.">
```
- **Potongan kode HTML pengganti (template siap ubah)**:
```html
<meta name="description" content="DESKRIPSI_SINGKAT_HALAMAN_INI_140_160_KARAKTER">
```
- **Bagian yang boleh diubah**: Ubah isi atribut `content="..."` sesuai ringkasan halaman Anda.
- **Bagian yang tidak boleh diubah**: Jangan menghapus `name="description"` atau tanda kutip penutup.
- **Langkah pemeriksaan**: Cek via View Page Source (`Ctrl+U`) dan pastikan deskripsi baru tampil utuh.

### Meta Robots & Canonical URL

- **Lokasi file**: `Paviliun_Tujuh_WEBSITE/pages/detail-kamar.html`
- **Kata kunci pencarian (`Ctrl+F`)**: `rel="canonical"`
- **Posisi pemasangan**: Di dalam `<head>`, tepat di bawah Meta Description.
- **Potongan kode HTML asli saat ini**:
```html
<meta name="robots" content="index, follow">
  <link rel="canonical" href="https://paviliuntujuh.example/pages/detail-kamar.html">
```
- **Potongan kode HTML pengganti (template siap ubah)**:
```html
<meta name="robots" content="index, follow">
  <link rel="canonical" href="https://domainanda.com/pages/detail-kamar.html">
```
- **Bagian yang boleh diubah**: Ganti `https://paviliuntujuh.example` pada `href` canonical menjadi domain produksi HTTPS Anda.
- **Bagian yang tidak boleh diubah**: Jangan mengganti `index, follow` menjadi `noindex` kecuali halaman memang sengaja disembunyikan.
- **Langkah pemeriksaan**: Pastikan URL canonical sama persis dengan URL live halaman tersebut.

### Favicon

- **Lokasi file**: `Paviliun_Tujuh_WEBSITE/pages/detail-kamar.html`
- **Kata kunci pencarian (`Ctrl+F`)**: `rel="icon"`
- **Posisi pemasangan**: Di dalam `<head>`, tepat di bawah `<link rel="canonical">`.
- **Potongan kode HTML asli saat ini**:
```html
<link rel="icon" type="image/svg+xml" href="../favicon.svg">
```
- **Potongan kode HTML pengganti (template siap ubah)**:
```html
<link rel="icon" type="image/svg+xml" href="../favicon.svg">
```
- **Bagian yang boleh diubah**: Ganti file `favicon.svg` di root proyek atau ubah `href` jika memakai nama file lain (pertahankan `../` untuk file di dalam `pages/`).
- **Bagian yang tidak boleh diubah**: Jangan menghapus `type="image/svg+xml"` bila file berformat SVG.
- **Langkah pemeriksaan**: Refresh paksa (`Ctrl+Shift+R`) dan pastikan ikon tab browser tampil.

### Open Graph (Pratinjau WhatsApp / Facebook)

- **Lokasi file**: `Paviliun_Tujuh_WEBSITE/pages/detail-kamar.html`
- **Kata kunci pencarian (`Ctrl+F`)**: `property="og:type"`
- **Posisi pemasangan**: Di dalam `<head>`, tepat di bawah `<link rel="icon">`.
- **Potongan kode HTML asli saat ini**:
```html
<meta property="og:type" content="website">
  <meta property="og:site_name" content="Paviliun Tujuh">
  <meta property="og:locale" content="id_ID">
  <meta property="og:url" content="https://paviliuntujuh.example/pages/detail-kamar.html">
  <meta property="og:title" content="Detail Kamar &amp; Kalkulator Sewa — Paviliun Tujuh">
  <meta property="og:description" content="Lihat foto detail kamar, daftar fasilitas dalam kamar, besaran deposit, serta simulasi biaya sewa bulanan, triwulanan, atau tahunan.">
  <meta property="og:image" content="https://paviliuntujuh.example/assets/images/room-deluxe-balcony.webp">
```
- **Potongan kode HTML pengganti (template siap ubah)**:
```html
<meta property="og:type" content="website">
  <meta property="og:site_name" content="Paviliun Tujuh">
  <meta property="og:locale" content="id_ID">
  <meta property="og:url" content="https://domainanda.com/pages/detail-kamar.html">
  <meta property="og:title" content="Detail Kamar &amp; Kalkulator Sewa — Paviliun Tujuh">
  <meta property="og:description" content="Lihat foto detail kamar, daftar fasilitas dalam kamar, besaran deposit, serta simulasi biaya sewa bulanan, triwulanan, atau tahunan.">
  <meta property="og:image" content="https://domainanda.com/assets/images/room-deluxe-balcony.webp">
```
- **Bagian yang boleh diubah**: Ganti domain pada `og:url` dan `og:image`, lalu sesuaikan `og:site_name`, `og:title`, dan `og:description`.
- **Bagian yang tidak boleh diubah**: Jangan menghapus atribut `property="og:..."` atau memakai jalur gambar relatif pada `og:image`.
- **Langkah pemeriksaan**: Uji URL live dengan alat pratinjau tautan WhatsApp / Meta Sharing Debugger.

### Twitter Card

- **Lokasi file**: `Paviliun_Tujuh_WEBSITE/pages/detail-kamar.html`
- **Kata kunci pencarian (`Ctrl+F`)**: `name="twitter:card"`
- **Posisi pemasangan**: Di dalam `<head>`, tepat di bawah blok Open Graph.
- **Potongan kode HTML asli saat ini**:
```html
<meta name="twitter:card" content="summary_large_image">
  <meta name="twitter:title" content="Detail Kamar &amp; Kalkulator Sewa — Paviliun Tujuh">
  <meta name="twitter:description" content="Lihat foto detail kamar, daftar fasilitas dalam kamar, besaran deposit, serta simulasi biaya sewa bulanan, triwulanan, atau tahunan.">
  <meta name="twitter:image" content="https://paviliuntujuh.example/assets/images/room-deluxe-balcony.webp">
```
- **Potongan kode HTML pengganti (template siap ubah)**:
```html
<meta name="twitter:card" content="summary_large_image">
  <meta name="twitter:title" content="Detail Kamar &amp; Kalkulator Sewa — Paviliun Tujuh">
  <meta name="twitter:description" content="Lihat foto detail kamar, daftar fasilitas dalam kamar, besaran deposit, serta simulasi biaya sewa bulanan, triwulanan, atau tahunan.">
  <meta name="twitter:image" content="https://domainanda.com/assets/images/room-deluxe-balcony.webp">
```
- **Bagian yang boleh diubah**: Ganti domain `twitter:image` serta isi `twitter:title` dan `twitter:description`.
- **Bagian yang tidak boleh diubah**: Pertahankan `content="summary_large_image"` agar pratinjau tampil besar.
- **Langkah pemeriksaan**: Periksa melalui View Page Source bahwa URL gambar mengarah ke file `.webp` aktif.

### Structured Data (JSON-LD)

- **Lokasi file**: `Paviliun_Tujuh_WEBSITE/pages/detail-kamar.html`
- **Kata kunci pencarian (`Ctrl+F`)**: `application/ld+json`
- **Posisi pemasangan**: Di bagian akhir `<head>`, sebelum tag penutup `</head>`.
- **Potongan kode HTML asli saat ini**:
```html
<script type="application/ld+json">
  {
    "@context": "https://schema.org",
    "@type": "WebPage",
    "name": "Detail Kamar & Kalkulator Sewa — Paviliun Tujuh",
    "url": "https://paviliuntujuh.example/pages/detail-kamar.html",
    "description": "Spesifikasi lengkap tiap tipe kamar dan kalkulator estimasi sewa di Paviliun Tujuh (data demo)."
  }
  </script>
```
- **Potongan kode HTML pengganti (template siap ubah)**:
```html
<script type="application/ld+json">
  {
    "@context": "https://schema.org",
    "@type": "WebPage",
    "name": "Detail Kamar & Kalkulator Sewa — Paviliun Tujuh",
    "url": "https://domainanda.com/pages/detail-kamar.html",
    "description": "Spesifikasi lengkap tiap tipe kamar dan kalkulator estimasi sewa di Paviliun Tujuh (data demo)."
  }
  </script>
```
- **Bagian yang boleh diubah**: Perbarui nama brand, URL, alamat, nomor telepon, email, dan koordinat sesuai bisnis asli.
- **Bagian yang tidak boleh diubah**: Jangan merusak format JSON (tanda kutip ganda, koma antar properti, kurung kurawal).
- **Langkah pemeriksaan**: Validasi sintaks menggunakan Google Rich Results Test setelah website online.

### Heading Utama (H1)

- **Lokasi file**: `Paviliun_Tujuh_WEBSITE/pages/detail-kamar.html`
- **Kata kunci pencarian (`Ctrl+F`)**: `<h1`
- **Posisi pemasangan**: Di dalam `<main id="main-content">` pada bagian pembuka halaman.
- **Potongan kode HTML asli saat ini**:
```html
<h1 class="page-title" data-i18n="detail.bannerTitle">Spesifikasi lengkap &amp; simulasi biaya sewa</h1>
```
- **Potongan kode HTML pengganti (template siap ubah)**:
```html
<h1 class="page-title" data-i18n="detail.bannerTitle">Spesifikasi lengkap &amp; simulasi biaya sewa</h1>
```
- **Bagian yang boleh diubah**: Ubah teks judul utama. Jika memakai bahasa Indonesia/Inggris dinamis, sesuaikan pula nilainya pada `assets/js/translations.js` sesuai atribut `data-i18n`.
- **Bagian yang tidak boleh diubah**: Pertahankan tepat **satu** `<h1>` per halaman dan jangan hapus atribut `data-i18n` bila fitur bilingual tetap digunakan.
- **Langkah pemeriksaan**: Muat ulang halaman lalu uji tombol `ID` dan `EN` agar teks baru tetap konsisten.

### Image Alt Text (Contoh Gambar Pertama)

- **Lokasi file**: `Paviliun_Tujuh_WEBSITE/pages/detail-kamar.html`
- **Kata kunci pencarian (`Ctrl+F`)**: `<img`
- **Posisi pemasangan**: Di dalam blok foto pertama pada `<main id="main-content">`.
- **Potongan kode HTML asli saat ini**:
```html
<img id="detailMainImg" src="../assets/images/room-studio-oat.webp" alt="Interior kamar Paviliun Tujuh" width="800" height="600">
```
- **Potongan kode HTML pengganti (template siap ubah)**:
```html
<img id="detailMainImg" src="../assets/images/room-studio-oat.webp" alt="Interior kamar Paviliun Tujuh" width="800" height="600">
```
- **Bagian yang boleh diubah**: Ubah isi atribut `alt="..."` menjadi deskripsi foto yang jelas dan relevan dengan bisnis Anda.
- **Bagian yang tidak boleh diubah**: Jangan menghapus atribut `src`, `width`, `height`, maupun `loading="lazy"` pada gambar di bawah lipatan.
- **Langkah pemeriksaan**: Pastikan foto tetap tampil tanpa ikon gambar rusak di desktop dan HP.

### Breadcrumb Navigasi

- **Lokasi file**: `Paviliun_Tujuh_WEBSITE/pages/detail-kamar.html`
- **Kata kunci pencarian (`Ctrl+F`)**: `class="breadcrumb"`
- **Posisi pemasangan**: Di bagian atas `<section class="page-banner">` tepat sebelum label `editorial-note`.
- **Potongan kode HTML asli saat ini**:
```html
<nav class="breadcrumb" aria-label="Breadcrumb">
          <a href="../index.html" data-i18n="common.home">Beranda</a>
          <span aria-hidden="true">/</span>
          <a href="tipe-kamar.html" data-i18n="nav.rooms">Tipe Kamar</a>
          <span aria-hidden="true">/</span>
          <span class="current" data-i18n="nav.detail">Detail</span>
        </nav>
```
- **Potongan kode HTML pengganti (template siap ubah)**:
```html
<nav class="breadcrumb" aria-label="Breadcrumb">
          <a href="../index.html" data-i18n="common.home">Beranda</a>
          <span aria-hidden="true">/</span>
          <a href="tipe-kamar.html" data-i18n="nav.rooms">Tipe Kamar</a>
          <span aria-hidden="true">/</span>
          <span class="current" data-i18n="nav.detail">Detail</span>
        </nav>
```
- **Bagian yang boleh diubah**: Ubah label tautan bila nama menu berubah (selaraskan juga dengan kamus `nav.*` di `translations.js`).
- **Bagian yang tidak boleh diubah**: Pertahankan tautan relatif `../index.html` untuk kembali ke beranda.
- **Langkah pemeriksaan**: Klik tautan `Beranda` pada breadcrumb dan pastikan mengarah ke `index.html`.


---

## 05. Fasilitas Bersama & Galeri 12 Foto (`Paviliun_Tujuh_WEBSITE/pages/fasilitas-bersama.html`)

### Title Tag

- **Lokasi file**: `Paviliun_Tujuh_WEBSITE/pages/fasilitas-bersama.html`
- **Kata kunci pencarian (`Ctrl+F`)**: `<title>`
- **Posisi pemasangan**: Di dalam `<head>`, tepat setelah `<meta name="viewport" ...>`.
- **Potongan kode HTML asli saat ini**:
```html
<title>Fasilitas Bersama &amp; Galeri 12 Foto — Paviliun Tujuh</title>
```
- **Potongan kode HTML pengganti (template siap ubah)**:
```html
<title>Fasilitas Bersama &amp; Galeri 12 Foto — NAMA_BRAND_ANDA</title>
```
- **Bagian yang boleh diubah**: Ubah teks judul di antara `<title>` dan `</title>` (± 50–65 karakter).
- **Bagian yang tidak boleh diubah**: Jangan hapus tag `<title>` atau memindahkannya keluar dari `<head>`.
- **Langkah pemeriksaan**: Simpan file, buka halaman di browser, pastikan teks tab browser sudah berubah.

### Meta Description

- **Lokasi file**: `Paviliun_Tujuh_WEBSITE/pages/fasilitas-bersama.html`
- **Kata kunci pencarian (`Ctrl+F`)**: `meta name="description"`
- **Posisi pemasangan**: Di dalam `<head>`, tepat di bawah `<title>`.
- **Potongan kode HTML asli saat ini**:
```html
<meta name="description" content="Jelajahi dapur bersama, ruang duduk penghuni, area parkir beratap, Wi-Fi serat optik, laundry, dan galeri interaktif 12 foto.">
```
- **Potongan kode HTML pengganti (template siap ubah)**:
```html
<meta name="description" content="DESKRIPSI_SINGKAT_HALAMAN_INI_140_160_KARAKTER">
```
- **Bagian yang boleh diubah**: Ubah isi atribut `content="..."` sesuai ringkasan halaman Anda.
- **Bagian yang tidak boleh diubah**: Jangan menghapus `name="description"` atau tanda kutip penutup.
- **Langkah pemeriksaan**: Cek via View Page Source (`Ctrl+U`) dan pastikan deskripsi baru tampil utuh.

### Meta Robots & Canonical URL

- **Lokasi file**: `Paviliun_Tujuh_WEBSITE/pages/fasilitas-bersama.html`
- **Kata kunci pencarian (`Ctrl+F`)**: `rel="canonical"`
- **Posisi pemasangan**: Di dalam `<head>`, tepat di bawah Meta Description.
- **Potongan kode HTML asli saat ini**:
```html
<meta name="robots" content="index, follow">
  <link rel="canonical" href="https://paviliuntujuh.example/pages/fasilitas-bersama.html">
```
- **Potongan kode HTML pengganti (template siap ubah)**:
```html
<meta name="robots" content="index, follow">
  <link rel="canonical" href="https://domainanda.com/pages/fasilitas-bersama.html">
```
- **Bagian yang boleh diubah**: Ganti `https://paviliuntujuh.example` pada `href` canonical menjadi domain produksi HTTPS Anda.
- **Bagian yang tidak boleh diubah**: Jangan mengganti `index, follow` menjadi `noindex` kecuali halaman memang sengaja disembunyikan.
- **Langkah pemeriksaan**: Pastikan URL canonical sama persis dengan URL live halaman tersebut.

### Favicon

- **Lokasi file**: `Paviliun_Tujuh_WEBSITE/pages/fasilitas-bersama.html`
- **Kata kunci pencarian (`Ctrl+F`)**: `rel="icon"`
- **Posisi pemasangan**: Di dalam `<head>`, tepat di bawah `<link rel="canonical">`.
- **Potongan kode HTML asli saat ini**:
```html
<link rel="icon" type="image/svg+xml" href="../favicon.svg">
```
- **Potongan kode HTML pengganti (template siap ubah)**:
```html
<link rel="icon" type="image/svg+xml" href="../favicon.svg">
```
- **Bagian yang boleh diubah**: Ganti file `favicon.svg` di root proyek atau ubah `href` jika memakai nama file lain (pertahankan `../` untuk file di dalam `pages/`).
- **Bagian yang tidak boleh diubah**: Jangan menghapus `type="image/svg+xml"` bila file berformat SVG.
- **Langkah pemeriksaan**: Refresh paksa (`Ctrl+Shift+R`) dan pastikan ikon tab browser tampil.

### Open Graph (Pratinjau WhatsApp / Facebook)

- **Lokasi file**: `Paviliun_Tujuh_WEBSITE/pages/fasilitas-bersama.html`
- **Kata kunci pencarian (`Ctrl+F`)**: `property="og:type"`
- **Posisi pemasangan**: Di dalam `<head>`, tepat di bawah `<link rel="icon">`.
- **Potongan kode HTML asli saat ini**:
```html
<meta property="og:type" content="website">
  <meta property="og:site_name" content="Paviliun Tujuh">
  <meta property="og:locale" content="id_ID">
  <meta property="og:url" content="https://paviliuntujuh.example/pages/fasilitas-bersama.html">
  <meta property="og:title" content="Fasilitas Bersama &amp; Galeri 12 Foto — Paviliun Tujuh">
  <meta property="og:description" content="Jelajahi dapur bersama, ruang duduk penghuni, area parkir beratap, Wi-Fi serat optik, laundry, dan galeri interaktif 12 foto.">
  <meta property="og:image" content="https://paviliuntujuh.example/assets/images/facility-shared-kitchen.webp">
```
- **Potongan kode HTML pengganti (template siap ubah)**:
```html
<meta property="og:type" content="website">
  <meta property="og:site_name" content="Paviliun Tujuh">
  <meta property="og:locale" content="id_ID">
  <meta property="og:url" content="https://domainanda.com/pages/fasilitas-bersama.html">
  <meta property="og:title" content="Fasilitas Bersama &amp; Galeri 12 Foto — Paviliun Tujuh">
  <meta property="og:description" content="Jelajahi dapur bersama, ruang duduk penghuni, area parkir beratap, Wi-Fi serat optik, laundry, dan galeri interaktif 12 foto.">
  <meta property="og:image" content="https://domainanda.com/assets/images/facility-shared-kitchen.webp">
```
- **Bagian yang boleh diubah**: Ganti domain pada `og:url` dan `og:image`, lalu sesuaikan `og:site_name`, `og:title`, dan `og:description`.
- **Bagian yang tidak boleh diubah**: Jangan menghapus atribut `property="og:..."` atau memakai jalur gambar relatif pada `og:image`.
- **Langkah pemeriksaan**: Uji URL live dengan alat pratinjau tautan WhatsApp / Meta Sharing Debugger.

### Twitter Card

- **Lokasi file**: `Paviliun_Tujuh_WEBSITE/pages/fasilitas-bersama.html`
- **Kata kunci pencarian (`Ctrl+F`)**: `name="twitter:card"`
- **Posisi pemasangan**: Di dalam `<head>`, tepat di bawah blok Open Graph.
- **Potongan kode HTML asli saat ini**:
```html
<meta name="twitter:card" content="summary_large_image">
  <meta name="twitter:title" content="Fasilitas Bersama &amp; Galeri 12 Foto — Paviliun Tujuh">
  <meta name="twitter:description" content="Jelajahi dapur bersama, ruang duduk penghuni, area parkir beratap, Wi-Fi serat optik, laundry, dan galeri interaktif 12 foto.">
  <meta name="twitter:image" content="https://paviliuntujuh.example/assets/images/facility-shared-kitchen.webp">
```
- **Potongan kode HTML pengganti (template siap ubah)**:
```html
<meta name="twitter:card" content="summary_large_image">
  <meta name="twitter:title" content="Fasilitas Bersama &amp; Galeri 12 Foto — Paviliun Tujuh">
  <meta name="twitter:description" content="Jelajahi dapur bersama, ruang duduk penghuni, area parkir beratap, Wi-Fi serat optik, laundry, dan galeri interaktif 12 foto.">
  <meta name="twitter:image" content="https://domainanda.com/assets/images/facility-shared-kitchen.webp">
```
- **Bagian yang boleh diubah**: Ganti domain `twitter:image` serta isi `twitter:title` dan `twitter:description`.
- **Bagian yang tidak boleh diubah**: Pertahankan `content="summary_large_image"` agar pratinjau tampil besar.
- **Langkah pemeriksaan**: Periksa melalui View Page Source bahwa URL gambar mengarah ke file `.webp` aktif.

### Structured Data (JSON-LD)

- **Lokasi file**: `Paviliun_Tujuh_WEBSITE/pages/fasilitas-bersama.html`
- **Kata kunci pencarian (`Ctrl+F`)**: `application/ld+json`
- **Posisi pemasangan**: Di bagian akhir `<head>`, sebelum tag penutup `</head>`.
- **Potongan kode HTML asli saat ini**:
```html
<script type="application/ld+json">
  {
    "@context": "https://schema.org",
    "@type": "WebPage",
    "name": "Fasilitas Bersama & Galeri — Paviliun Tujuh",
    "url": "https://paviliuntujuh.example/pages/fasilitas-bersama.html",
    "description": "Dokumentasi dapur bersama, ruang duduk, parkir beratap, dan galeri 12 foto Paviliun Tujuh."
  }
  </script>
```
- **Potongan kode HTML pengganti (template siap ubah)**:
```html
<script type="application/ld+json">
  {
    "@context": "https://schema.org",
    "@type": "WebPage",
    "name": "Fasilitas Bersama & Galeri — Paviliun Tujuh",
    "url": "https://domainanda.com/pages/fasilitas-bersama.html",
    "description": "Dokumentasi dapur bersama, ruang duduk, parkir beratap, dan galeri 12 foto Paviliun Tujuh."
  }
  </script>
```
- **Bagian yang boleh diubah**: Perbarui nama brand, URL, alamat, nomor telepon, email, dan koordinat sesuai bisnis asli.
- **Bagian yang tidak boleh diubah**: Jangan merusak format JSON (tanda kutip ganda, koma antar properti, kurung kurawal).
- **Langkah pemeriksaan**: Validasi sintaks menggunakan Google Rich Results Test setelah website online.

### Heading Utama (H1)

- **Lokasi file**: `Paviliun_Tujuh_WEBSITE/pages/fasilitas-bersama.html`
- **Kata kunci pencarian (`Ctrl+F`)**: `<h1`
- **Posisi pemasangan**: Di dalam `<main id="main-content">` pada bagian pembuka halaman.
- **Potongan kode HTML asli saat ini**:
```html
<h1 class="page-title" data-i18n="facilities.bannerTitle">Ruang berbagi yang lapang, bersih, dan tidak ramai</h1>
```
- **Potongan kode HTML pengganti (template siap ubah)**:
```html
<h1 class="page-title" data-i18n="facilities.bannerTitle">Ruang berbagi yang lapang, bersih, dan tidak ramai</h1>
```
- **Bagian yang boleh diubah**: Ubah teks judul utama. Jika memakai bahasa Indonesia/Inggris dinamis, sesuaikan pula nilainya pada `assets/js/translations.js` sesuai atribut `data-i18n`.
- **Bagian yang tidak boleh diubah**: Pertahankan tepat **satu** `<h1>` per halaman dan jangan hapus atribut `data-i18n` bila fitur bilingual tetap digunakan.
- **Langkah pemeriksaan**: Muat ulang halaman lalu uji tombol `ID` dan `EN` agar teks baru tetap konsisten.

### Image Alt Text (Contoh Gambar Pertama)

- **Lokasi file**: `Paviliun_Tujuh_WEBSITE/pages/fasilitas-bersama.html`
- **Kata kunci pencarian (`Ctrl+F`)**: `<img`
- **Posisi pemasangan**: Di dalam blok foto pertama pada `<main id="main-content">`.
- **Potongan kode HTML asli saat ini**:
```html
<img src="../assets/images/facility-shared-kitchen.webp" alt="Dapur bersama bersih dengan meja makan kayu untuk enam orang di Paviliun Tujuh" loading="lazy" width="800" height="600">
```
- **Potongan kode HTML pengganti (template siap ubah)**:
```html
<img src="../assets/images/facility-shared-kitchen.webp" alt="Dapur bersama bersih dengan meja makan kayu untuk enam orang di Paviliun Tujuh" loading="lazy" width="800" height="600">
```
- **Bagian yang boleh diubah**: Ubah isi atribut `alt="..."` menjadi deskripsi foto yang jelas dan relevan dengan bisnis Anda.
- **Bagian yang tidak boleh diubah**: Jangan menghapus atribut `src`, `width`, `height`, maupun `loading="lazy"` pada gambar di bawah lipatan.
- **Langkah pemeriksaan**: Pastikan foto tetap tampil tanpa ikon gambar rusak di desktop dan HP.

### Breadcrumb Navigasi

- **Lokasi file**: `Paviliun_Tujuh_WEBSITE/pages/fasilitas-bersama.html`
- **Kata kunci pencarian (`Ctrl+F`)**: `class="breadcrumb"`
- **Posisi pemasangan**: Di bagian atas `<section class="page-banner">` tepat sebelum label `editorial-note`.
- **Potongan kode HTML asli saat ini**:
```html
<nav class="breadcrumb" aria-label="Breadcrumb">
          <a href="../index.html" data-i18n="common.home">Beranda</a>
          <span aria-hidden="true">/</span>
          <span class="current" data-i18n="nav.facilities">Fasilitas</span>
        </nav>
```
- **Potongan kode HTML pengganti (template siap ubah)**:
```html
<nav class="breadcrumb" aria-label="Breadcrumb">
          <a href="../index.html" data-i18n="common.home">Beranda</a>
          <span aria-hidden="true">/</span>
          <span class="current" data-i18n="nav.facilities">Fasilitas</span>
        </nav>
```
- **Bagian yang boleh diubah**: Ubah label tautan bila nama menu berubah (selaraskan juga dengan kamus `nav.*` di `translations.js`).
- **Bagian yang tidak boleh diubah**: Pertahankan tautan relatif `../index.html` untuk kembali ke beranda.
- **Langkah pemeriksaan**: Klik tautan `Beranda` pada breadcrumb dan pastikan mengarah ke `index.html`.


---

## 06. Harga & Periode Sewa (`Paviliun_Tujuh_WEBSITE/pages/harga-sewa.html`)

### Title Tag

- **Lokasi file**: `Paviliun_Tujuh_WEBSITE/pages/harga-sewa.html`
- **Kata kunci pencarian (`Ctrl+F`)**: `<title>`
- **Posisi pemasangan**: Di dalam `<head>`, tepat setelah `<meta name="viewport" ...>`.
- **Potongan kode HTML asli saat ini**:
```html
<title>Harga &amp; Periode Sewa — Paviliun Tujuh</title>
```
- **Potongan kode HTML pengganti (template siap ubah)**:
```html
<title>Harga &amp; Periode Sewa — NAMA_BRAND_ANDA</title>
```
- **Bagian yang boleh diubah**: Ubah teks judul di antara `<title>` dan `</title>` (± 50–65 karakter).
- **Bagian yang tidak boleh diubah**: Jangan hapus tag `<title>` atau memindahkannya keluar dari `<head>`.
- **Langkah pemeriksaan**: Simpan file, buka halaman di browser, pastikan teks tab browser sudah berubah.

### Meta Description

- **Lokasi file**: `Paviliun_Tujuh_WEBSITE/pages/harga-sewa.html`
- **Kata kunci pencarian (`Ctrl+F`)**: `meta name="description"`
- **Posisi pemasangan**: Di dalam `<head>`, tepat di bawah `<title>`.
- **Potongan kode HTML asli saat ini**:
```html
<meta name="description" content="Transparansi tarif sewa bulanan, triwulanan, dan tahunan, rincian deposit, biaya tambahan opsional, serta ketentuan pembayaran kos.">
```
- **Potongan kode HTML pengganti (template siap ubah)**:
```html
<meta name="description" content="DESKRIPSI_SINGKAT_HALAMAN_INI_140_160_KARAKTER">
```
- **Bagian yang boleh diubah**: Ubah isi atribut `content="..."` sesuai ringkasan halaman Anda.
- **Bagian yang tidak boleh diubah**: Jangan menghapus `name="description"` atau tanda kutip penutup.
- **Langkah pemeriksaan**: Cek via View Page Source (`Ctrl+U`) dan pastikan deskripsi baru tampil utuh.

### Meta Robots & Canonical URL

- **Lokasi file**: `Paviliun_Tujuh_WEBSITE/pages/harga-sewa.html`
- **Kata kunci pencarian (`Ctrl+F`)**: `rel="canonical"`
- **Posisi pemasangan**: Di dalam `<head>`, tepat di bawah Meta Description.
- **Potongan kode HTML asli saat ini**:
```html
<meta name="robots" content="index, follow">
  <link rel="canonical" href="https://paviliuntujuh.example/pages/harga-sewa.html">
```
- **Potongan kode HTML pengganti (template siap ubah)**:
```html
<meta name="robots" content="index, follow">
  <link rel="canonical" href="https://domainanda.com/pages/harga-sewa.html">
```
- **Bagian yang boleh diubah**: Ganti `https://paviliuntujuh.example` pada `href` canonical menjadi domain produksi HTTPS Anda.
- **Bagian yang tidak boleh diubah**: Jangan mengganti `index, follow` menjadi `noindex` kecuali halaman memang sengaja disembunyikan.
- **Langkah pemeriksaan**: Pastikan URL canonical sama persis dengan URL live halaman tersebut.

### Favicon

- **Lokasi file**: `Paviliun_Tujuh_WEBSITE/pages/harga-sewa.html`
- **Kata kunci pencarian (`Ctrl+F`)**: `rel="icon"`
- **Posisi pemasangan**: Di dalam `<head>`, tepat di bawah `<link rel="canonical">`.
- **Potongan kode HTML asli saat ini**:
```html
<link rel="icon" type="image/svg+xml" href="../favicon.svg">
```
- **Potongan kode HTML pengganti (template siap ubah)**:
```html
<link rel="icon" type="image/svg+xml" href="../favicon.svg">
```
- **Bagian yang boleh diubah**: Ganti file `favicon.svg` di root proyek atau ubah `href` jika memakai nama file lain (pertahankan `../` untuk file di dalam `pages/`).
- **Bagian yang tidak boleh diubah**: Jangan menghapus `type="image/svg+xml"` bila file berformat SVG.
- **Langkah pemeriksaan**: Refresh paksa (`Ctrl+Shift+R`) dan pastikan ikon tab browser tampil.

### Open Graph (Pratinjau WhatsApp / Facebook)

- **Lokasi file**: `Paviliun_Tujuh_WEBSITE/pages/harga-sewa.html`
- **Kata kunci pencarian (`Ctrl+F`)**: `property="og:type"`
- **Posisi pemasangan**: Di dalam `<head>`, tepat di bawah `<link rel="icon">`.
- **Potongan kode HTML asli saat ini**:
```html
<meta property="og:type" content="website">
  <meta property="og:site_name" content="Paviliun Tujuh">
  <meta property="og:locale" content="id_ID">
  <meta property="og:url" content="https://paviliuntujuh.example/pages/harga-sewa.html">
  <meta property="og:title" content="Harga &amp; Periode Sewa — Paviliun Tujuh">
  <meta property="og:description" content="Transparansi tarif sewa bulanan, triwulanan, dan tahunan, rincian deposit, biaya tambahan opsional, serta ketentuan pembayaran kos.">
  <meta property="og:image" content="https://paviliuntujuh.example/assets/images/detail-pantry-counter.webp">
```
- **Potongan kode HTML pengganti (template siap ubah)**:
```html
<meta property="og:type" content="website">
  <meta property="og:site_name" content="Paviliun Tujuh">
  <meta property="og:locale" content="id_ID">
  <meta property="og:url" content="https://domainanda.com/pages/harga-sewa.html">
  <meta property="og:title" content="Harga &amp; Periode Sewa — Paviliun Tujuh">
  <meta property="og:description" content="Transparansi tarif sewa bulanan, triwulanan, dan tahunan, rincian deposit, biaya tambahan opsional, serta ketentuan pembayaran kos.">
  <meta property="og:image" content="https://domainanda.com/assets/images/detail-pantry-counter.webp">
```
- **Bagian yang boleh diubah**: Ganti domain pada `og:url` dan `og:image`, lalu sesuaikan `og:site_name`, `og:title`, dan `og:description`.
- **Bagian yang tidak boleh diubah**: Jangan menghapus atribut `property="og:..."` atau memakai jalur gambar relatif pada `og:image`.
- **Langkah pemeriksaan**: Uji URL live dengan alat pratinjau tautan WhatsApp / Meta Sharing Debugger.

### Twitter Card

- **Lokasi file**: `Paviliun_Tujuh_WEBSITE/pages/harga-sewa.html`
- **Kata kunci pencarian (`Ctrl+F`)**: `name="twitter:card"`
- **Posisi pemasangan**: Di dalam `<head>`, tepat di bawah blok Open Graph.
- **Potongan kode HTML asli saat ini**:
```html
<meta name="twitter:card" content="summary_large_image">
  <meta name="twitter:title" content="Harga &amp; Periode Sewa — Paviliun Tujuh">
  <meta name="twitter:description" content="Transparansi tarif sewa bulanan, triwulanan, dan tahunan, rincian deposit, biaya tambahan opsional, serta ketentuan pembayaran kos.">
  <meta name="twitter:image" content="https://paviliuntujuh.example/assets/images/detail-pantry-counter.webp">
```
- **Potongan kode HTML pengganti (template siap ubah)**:
```html
<meta name="twitter:card" content="summary_large_image">
  <meta name="twitter:title" content="Harga &amp; Periode Sewa — Paviliun Tujuh">
  <meta name="twitter:description" content="Transparansi tarif sewa bulanan, triwulanan, dan tahunan, rincian deposit, biaya tambahan opsional, serta ketentuan pembayaran kos.">
  <meta name="twitter:image" content="https://domainanda.com/assets/images/detail-pantry-counter.webp">
```
- **Bagian yang boleh diubah**: Ganti domain `twitter:image` serta isi `twitter:title` dan `twitter:description`.
- **Bagian yang tidak boleh diubah**: Pertahankan `content="summary_large_image"` agar pratinjau tampil besar.
- **Langkah pemeriksaan**: Periksa melalui View Page Source bahwa URL gambar mengarah ke file `.webp` aktif.

### Structured Data (JSON-LD)

- **Lokasi file**: `Paviliun_Tujuh_WEBSITE/pages/harga-sewa.html`
- **Kata kunci pencarian (`Ctrl+F`)**: `application/ld+json`
- **Posisi pemasangan**: Di bagian akhir `<head>`, sebelum tag penutup `</head>`.
- **Potongan kode HTML asli saat ini**:
```html
<script type="application/ld+json">
  {
    "@context": "https://schema.org",
    "@type": "WebPage",
    "name": "Harga & Periode Sewa — Paviliun Tujuh",
    "url": "https://paviliuntujuh.example/pages/harga-sewa.html",
    "description": "Skema tarif sewa bulanan, triwulanan, tahunan, deposit, dan biaya tambahan di Paviliun Tujuh (data demo)."
  }
  </script>
```
- **Potongan kode HTML pengganti (template siap ubah)**:
```html
<script type="application/ld+json">
  {
    "@context": "https://schema.org",
    "@type": "WebPage",
    "name": "Harga & Periode Sewa — Paviliun Tujuh",
    "url": "https://domainanda.com/pages/harga-sewa.html",
    "description": "Skema tarif sewa bulanan, triwulanan, tahunan, deposit, dan biaya tambahan di Paviliun Tujuh (data demo)."
  }
  </script>
```
- **Bagian yang boleh diubah**: Perbarui nama brand, URL, alamat, nomor telepon, email, dan koordinat sesuai bisnis asli.
- **Bagian yang tidak boleh diubah**: Jangan merusak format JSON (tanda kutip ganda, koma antar properti, kurung kurawal).
- **Langkah pemeriksaan**: Validasi sintaks menggunakan Google Rich Results Test setelah website online.

### Heading Utama (H1)

- **Lokasi file**: `Paviliun_Tujuh_WEBSITE/pages/harga-sewa.html`
- **Kata kunci pencarian (`Ctrl+F`)**: `<h1`
- **Posisi pemasangan**: Di dalam `<main id="main-content">` pada bagian pembuka halaman.
- **Potongan kode HTML asli saat ini**:
```html
<h1 class="page-title" data-i18n="pricing.bannerTitle">Transparansi tarif tanpa biaya tersembunyi</h1>
```
- **Potongan kode HTML pengganti (template siap ubah)**:
```html
<h1 class="page-title" data-i18n="pricing.bannerTitle">Transparansi tarif tanpa biaya tersembunyi</h1>
```
- **Bagian yang boleh diubah**: Ubah teks judul utama. Jika memakai bahasa Indonesia/Inggris dinamis, sesuaikan pula nilainya pada `assets/js/translations.js` sesuai atribut `data-i18n`.
- **Bagian yang tidak boleh diubah**: Pertahankan tepat **satu** `<h1>` per halaman dan jangan hapus atribut `data-i18n` bila fitur bilingual tetap digunakan.
- **Langkah pemeriksaan**: Muat ulang halaman lalu uji tombol `ID` dan `EN` agar teks baru tetap konsisten.

### Image Alt Text (Contoh Gambar Pertama)

- **Lokasi file**: `Paviliun_Tujuh_WEBSITE/pages/harga-sewa.html`
- **Kata kunci pencarian (`Ctrl+F`)**: `<img`
- **Posisi pemasangan**: Di dalam blok foto pertama pada `<main id="main-content">`.
- **Potongan kode HTML asli saat ini**:
```html
(tidak ditemukan)
```
- **Potongan kode HTML pengganti (template siap ubah)**:
```html
(tidak ditemukan)
```
- **Bagian yang boleh diubah**: Ubah isi atribut `alt="..."` menjadi deskripsi foto yang jelas dan relevan dengan bisnis Anda.
- **Bagian yang tidak boleh diubah**: Jangan menghapus atribut `src`, `width`, `height`, maupun `loading="lazy"` pada gambar di bawah lipatan.
- **Langkah pemeriksaan**: Pastikan foto tetap tampil tanpa ikon gambar rusak di desktop dan HP.

### Breadcrumb Navigasi

- **Lokasi file**: `Paviliun_Tujuh_WEBSITE/pages/harga-sewa.html`
- **Kata kunci pencarian (`Ctrl+F`)**: `class="breadcrumb"`
- **Posisi pemasangan**: Di bagian atas `<section class="page-banner">` tepat sebelum label `editorial-note`.
- **Potongan kode HTML asli saat ini**:
```html
<nav class="breadcrumb" aria-label="Breadcrumb">
          <a href="../index.html" data-i18n="common.home">Beranda</a>
          <span aria-hidden="true">/</span>
          <span class="current" data-i18n="nav.pricing">Harga Sewa</span>
        </nav>
```
- **Potongan kode HTML pengganti (template siap ubah)**:
```html
<nav class="breadcrumb" aria-label="Breadcrumb">
          <a href="../index.html" data-i18n="common.home">Beranda</a>
          <span aria-hidden="true">/</span>
          <span class="current" data-i18n="nav.pricing">Harga Sewa</span>
        </nav>
```
- **Bagian yang boleh diubah**: Ubah label tautan bila nama menu berubah (selaraskan juga dengan kamus `nav.*` di `translations.js`).
- **Bagian yang tidak boleh diubah**: Pertahankan tautan relatif `../index.html` untuk kembali ke beranda.
- **Langkah pemeriksaan**: Klik tautan `Beranda` pada breadcrumb dan pastikan mengarah ke `index.html`.


---

## 07. Lokasi & Lingkungan (`Paviliun_Tujuh_WEBSITE/pages/lokasi-lingkungan.html`)

### Title Tag

- **Lokasi file**: `Paviliun_Tujuh_WEBSITE/pages/lokasi-lingkungan.html`
- **Kata kunci pencarian (`Ctrl+F`)**: `<title>`
- **Posisi pemasangan**: Di dalam `<head>`, tepat setelah `<meta name="viewport" ...>`.
- **Potongan kode HTML asli saat ini**:
```html
<title>Lokasi &amp; Lingkungan — Paviliun Tujuh Cipete Selatan</title>
```
- **Potongan kode HTML pengganti (template siap ubah)**:
```html
<title>Lokasi &amp; Lingkungan — NAMA_BRAND_ANDA Cipete Selatan</title>
```
- **Bagian yang boleh diubah**: Ubah teks judul di antara `<title>` dan `</title>` (± 50–65 karakter).
- **Bagian yang tidak boleh diubah**: Jangan hapus tag `<title>` atau memindahkannya keluar dari `<head>`.
- **Langkah pemeriksaan**: Simpan file, buka halaman di browser, pastikan teks tab browser sudah berubah.

### Meta Description

- **Lokasi file**: `Paviliun_Tujuh_WEBSITE/pages/lokasi-lingkungan.html`
- **Kata kunci pencarian (`Ctrl+F`)**: `meta name="description"`
- **Posisi pemasangan**: Di dalam `<head>`, tepat di bawah `<title>`.
- **Potongan kode HTML asli saat ini**:
```html
<meta name="description" content="Peta interaktif Google Maps, jarak tempuh ke stasiun MRT, perkantoran TB Simatupang, kampus, dan fasilitas harian sekitar Paviliun Tujuh.">
```
- **Potongan kode HTML pengganti (template siap ubah)**:
```html
<meta name="description" content="DESKRIPSI_SINGKAT_HALAMAN_INI_140_160_KARAKTER">
```
- **Bagian yang boleh diubah**: Ubah isi atribut `content="..."` sesuai ringkasan halaman Anda.
- **Bagian yang tidak boleh diubah**: Jangan menghapus `name="description"` atau tanda kutip penutup.
- **Langkah pemeriksaan**: Cek via View Page Source (`Ctrl+U`) dan pastikan deskripsi baru tampil utuh.

### Meta Robots & Canonical URL

- **Lokasi file**: `Paviliun_Tujuh_WEBSITE/pages/lokasi-lingkungan.html`
- **Kata kunci pencarian (`Ctrl+F`)**: `rel="canonical"`
- **Posisi pemasangan**: Di dalam `<head>`, tepat di bawah Meta Description.
- **Potongan kode HTML asli saat ini**:
```html
<meta name="robots" content="index, follow">
  <link rel="canonical" href="https://paviliuntujuh.example/pages/lokasi-lingkungan.html">
```
- **Potongan kode HTML pengganti (template siap ubah)**:
```html
<meta name="robots" content="index, follow">
  <link rel="canonical" href="https://domainanda.com/pages/lokasi-lingkungan.html">
```
- **Bagian yang boleh diubah**: Ganti `https://paviliuntujuh.example` pada `href` canonical menjadi domain produksi HTTPS Anda.
- **Bagian yang tidak boleh diubah**: Jangan mengganti `index, follow` menjadi `noindex` kecuali halaman memang sengaja disembunyikan.
- **Langkah pemeriksaan**: Pastikan URL canonical sama persis dengan URL live halaman tersebut.

### Favicon

- **Lokasi file**: `Paviliun_Tujuh_WEBSITE/pages/lokasi-lingkungan.html`
- **Kata kunci pencarian (`Ctrl+F`)**: `rel="icon"`
- **Posisi pemasangan**: Di dalam `<head>`, tepat di bawah `<link rel="canonical">`.
- **Potongan kode HTML asli saat ini**:
```html
<link rel="icon" type="image/svg+xml" href="../favicon.svg">
```
- **Potongan kode HTML pengganti (template siap ubah)**:
```html
<link rel="icon" type="image/svg+xml" href="../favicon.svg">
```
- **Bagian yang boleh diubah**: Ganti file `favicon.svg` di root proyek atau ubah `href` jika memakai nama file lain (pertahankan `../` untuk file di dalam `pages/`).
- **Bagian yang tidak boleh diubah**: Jangan menghapus `type="image/svg+xml"` bila file berformat SVG.
- **Langkah pemeriksaan**: Refresh paksa (`Ctrl+Shift+R`) dan pastikan ikon tab browser tampil.

### Open Graph (Pratinjau WhatsApp / Facebook)

- **Lokasi file**: `Paviliun_Tujuh_WEBSITE/pages/lokasi-lingkungan.html`
- **Kata kunci pencarian (`Ctrl+F`)**: `property="og:type"`
- **Posisi pemasangan**: Di dalam `<head>`, tepat di bawah `<link rel="icon">`.
- **Potongan kode HTML asli saat ini**:
```html
<meta property="og:type" content="website">
  <meta property="og:site_name" content="Paviliun Tujuh">
  <meta property="og:locale" content="id_ID">
  <meta property="og:url" content="https://paviliuntujuh.example/pages/lokasi-lingkungan.html">
  <meta property="og:title" content="Lokasi &amp; Lingkungan — Paviliun Tujuh Cipete Selatan">
  <meta property="og:description" content="Peta interaktif Google Maps, jarak tempuh ke stasiun MRT, perkantoran TB Simatupang, kampus, dan fasilitas harian sekitar Paviliun Tujuh.">
  <meta property="og:image" content="https://paviliuntujuh.example/assets/images/detail-balcony-morning.webp">
```
- **Potongan kode HTML pengganti (template siap ubah)**:
```html
<meta property="og:type" content="website">
  <meta property="og:site_name" content="Paviliun Tujuh">
  <meta property="og:locale" content="id_ID">
  <meta property="og:url" content="https://domainanda.com/pages/lokasi-lingkungan.html">
  <meta property="og:title" content="Lokasi &amp; Lingkungan — Paviliun Tujuh Cipete Selatan">
  <meta property="og:description" content="Peta interaktif Google Maps, jarak tempuh ke stasiun MRT, perkantoran TB Simatupang, kampus, dan fasilitas harian sekitar Paviliun Tujuh.">
  <meta property="og:image" content="https://domainanda.com/assets/images/detail-balcony-morning.webp">
```
- **Bagian yang boleh diubah**: Ganti domain pada `og:url` dan `og:image`, lalu sesuaikan `og:site_name`, `og:title`, dan `og:description`.
- **Bagian yang tidak boleh diubah**: Jangan menghapus atribut `property="og:..."` atau memakai jalur gambar relatif pada `og:image`.
- **Langkah pemeriksaan**: Uji URL live dengan alat pratinjau tautan WhatsApp / Meta Sharing Debugger.

### Twitter Card

- **Lokasi file**: `Paviliun_Tujuh_WEBSITE/pages/lokasi-lingkungan.html`
- **Kata kunci pencarian (`Ctrl+F`)**: `name="twitter:card"`
- **Posisi pemasangan**: Di dalam `<head>`, tepat di bawah blok Open Graph.
- **Potongan kode HTML asli saat ini**:
```html
<meta name="twitter:card" content="summary_large_image">
  <meta name="twitter:title" content="Lokasi &amp; Lingkungan — Paviliun Tujuh Cipete Selatan">
  <meta name="twitter:description" content="Peta interaktif Google Maps, jarak tempuh ke stasiun MRT, perkantoran TB Simatupang, kampus, dan fasilitas harian sekitar Paviliun Tujuh.">
  <meta name="twitter:image" content="https://paviliuntujuh.example/assets/images/detail-balcony-morning.webp">
```
- **Potongan kode HTML pengganti (template siap ubah)**:
```html
<meta name="twitter:card" content="summary_large_image">
  <meta name="twitter:title" content="Lokasi &amp; Lingkungan — Paviliun Tujuh Cipete Selatan">
  <meta name="twitter:description" content="Peta interaktif Google Maps, jarak tempuh ke stasiun MRT, perkantoran TB Simatupang, kampus, dan fasilitas harian sekitar Paviliun Tujuh.">
  <meta name="twitter:image" content="https://domainanda.com/assets/images/detail-balcony-morning.webp">
```
- **Bagian yang boleh diubah**: Ganti domain `twitter:image` serta isi `twitter:title` dan `twitter:description`.
- **Bagian yang tidak boleh diubah**: Pertahankan `content="summary_large_image"` agar pratinjau tampil besar.
- **Langkah pemeriksaan**: Periksa melalui View Page Source bahwa URL gambar mengarah ke file `.webp` aktif.

### Structured Data (JSON-LD)

- **Lokasi file**: `Paviliun_Tujuh_WEBSITE/pages/lokasi-lingkungan.html`
- **Kata kunci pencarian (`Ctrl+F`)**: `application/ld+json`
- **Posisi pemasangan**: Di bagian akhir `<head>`, sebelum tag penutup `</head>`.
- **Potongan kode HTML asli saat ini**:
```html
<script type="application/ld+json">
  {
    "@context": "https://schema.org",
    "@type": "WebPage",
    "name": "Lokasi & Lingkungan — Paviliun Tujuh",
    "url": "https://paviliuntujuh.example/pages/lokasi-lingkungan.html",
    "description": "Peta lokasi dan estimasi jarak tempuh dari Paviliun Tujuh Cipete Selatan, Jakarta Selatan (data demo)."
  }
  </script>
```
- **Potongan kode HTML pengganti (template siap ubah)**:
```html
<script type="application/ld+json">
  {
    "@context": "https://schema.org",
    "@type": "WebPage",
    "name": "Lokasi & Lingkungan — Paviliun Tujuh",
    "url": "https://domainanda.com/pages/lokasi-lingkungan.html",
    "description": "Peta lokasi dan estimasi jarak tempuh dari Paviliun Tujuh Cipete Selatan, Jakarta Selatan (data demo)."
  }
  </script>
```
- **Bagian yang boleh diubah**: Perbarui nama brand, URL, alamat, nomor telepon, email, dan koordinat sesuai bisnis asli.
- **Bagian yang tidak boleh diubah**: Jangan merusak format JSON (tanda kutip ganda, koma antar properti, kurung kurawal).
- **Langkah pemeriksaan**: Validasi sintaks menggunakan Google Rich Results Test setelah website online.

### Heading Utama (H1)

- **Lokasi file**: `Paviliun_Tujuh_WEBSITE/pages/lokasi-lingkungan.html`
- **Kata kunci pencarian (`Ctrl+F`)**: `<h1`
- **Posisi pemasangan**: Di dalam `<main id="main-content">` pada bagian pembuka halaman.
- **Potongan kode HTML asli saat ini**:
```html
<h1 class="page-title" data-i18n="location.bannerTitle">Teduh di gang hijau, dekat koridor selatan</h1>
```
- **Potongan kode HTML pengganti (template siap ubah)**:
```html
<h1 class="page-title" data-i18n="location.bannerTitle">Teduh di gang hijau, dekat koridor selatan</h1>
```
- **Bagian yang boleh diubah**: Ubah teks judul utama. Jika memakai bahasa Indonesia/Inggris dinamis, sesuaikan pula nilainya pada `assets/js/translations.js` sesuai atribut `data-i18n`.
- **Bagian yang tidak boleh diubah**: Pertahankan tepat **satu** `<h1>` per halaman dan jangan hapus atribut `data-i18n` bila fitur bilingual tetap digunakan.
- **Langkah pemeriksaan**: Muat ulang halaman lalu uji tombol `ID` dan `EN` agar teks baru tetap konsisten.

### Image Alt Text (Contoh Gambar Pertama)

- **Lokasi file**: `Paviliun_Tujuh_WEBSITE/pages/lokasi-lingkungan.html`
- **Kata kunci pencarian (`Ctrl+F`)**: `<img`
- **Posisi pemasangan**: Di dalam blok foto pertama pada `<main id="main-content">`.
- **Potongan kode HTML asli saat ini**:
```html
(tidak ditemukan)
```
- **Potongan kode HTML pengganti (template siap ubah)**:
```html
(tidak ditemukan)
```
- **Bagian yang boleh diubah**: Ubah isi atribut `alt="..."` menjadi deskripsi foto yang jelas dan relevan dengan bisnis Anda.
- **Bagian yang tidak boleh diubah**: Jangan menghapus atribut `src`, `width`, `height`, maupun `loading="lazy"` pada gambar di bawah lipatan.
- **Langkah pemeriksaan**: Pastikan foto tetap tampil tanpa ikon gambar rusak di desktop dan HP.

### Breadcrumb Navigasi

- **Lokasi file**: `Paviliun_Tujuh_WEBSITE/pages/lokasi-lingkungan.html`
- **Kata kunci pencarian (`Ctrl+F`)**: `class="breadcrumb"`
- **Posisi pemasangan**: Di bagian atas `<section class="page-banner">` tepat sebelum label `editorial-note`.
- **Potongan kode HTML asli saat ini**:
```html
<nav class="breadcrumb" aria-label="Breadcrumb">
          <a href="../index.html" data-i18n="common.home">Beranda</a>
          <span aria-hidden="true">/</span>
          <span class="current" data-i18n="nav.location">Lokasi</span>
        </nav>
```
- **Potongan kode HTML pengganti (template siap ubah)**:
```html
<nav class="breadcrumb" aria-label="Breadcrumb">
          <a href="../index.html" data-i18n="common.home">Beranda</a>
          <span aria-hidden="true">/</span>
          <span class="current" data-i18n="nav.location">Lokasi</span>
        </nav>
```
- **Bagian yang boleh diubah**: Ubah label tautan bila nama menu berubah (selaraskan juga dengan kamus `nav.*` di `translations.js`).
- **Bagian yang tidak boleh diubah**: Pertahankan tautan relatif `../index.html` untuk kembali ke beranda.
- **Langkah pemeriksaan**: Klik tautan `Beranda` pada breadcrumb dan pastikan mengarah ke `index.html`.


---

## 08. Aturan Penghuni, FAQ & Kontak (`Paviliun_Tujuh_WEBSITE/pages/aturan-penghuni.html`)

### Title Tag

- **Lokasi file**: `Paviliun_Tujuh_WEBSITE/pages/aturan-penghuni.html`
- **Kata kunci pencarian (`Ctrl+F`)**: `<title>`
- **Posisi pemasangan**: Di dalam `<head>`, tepat setelah `<meta name="viewport" ...>`.
- **Potongan kode HTML asli saat ini**:
```html
<title>Aturan Penghuni, FAQ &amp; Jadwal Survei — Paviliun Tujuh</title>
```
- **Potongan kode HTML pengganti (template siap ubah)**:
```html
<title>Aturan Penghuni, FAQ &amp; Jadwal Survei — NAMA_BRAND_ANDA</title>
```
- **Bagian yang boleh diubah**: Ubah teks judul di antara `<title>` dan `</title>` (± 50–65 karakter).
- **Bagian yang tidak boleh diubah**: Jangan hapus tag `<title>` atau memindahkannya keluar dari `<head>`.
- **Langkah pemeriksaan**: Simpan file, buka halaman di browser, pastikan teks tab browser sudah berubah.

### Meta Description

- **Lokasi file**: `Paviliun_Tujuh_WEBSITE/pages/aturan-penghuni.html`
- **Kata kunci pencarian (`Ctrl+F`)**: `meta name="description"`
- **Posisi pemasangan**: Di dalam `<head>`, tepat di bawah `<title>`.
- **Potongan kode HTML asli saat ini**:
```html
<meta name="description" content="Tata tertib jam bertamu, kebersihan, keamanan, tanya jawab penghuni, serta formulir penjadwalan survei lokasi dan kontak langsung.">
```
- **Potongan kode HTML pengganti (template siap ubah)**:
```html
<meta name="description" content="DESKRIPSI_SINGKAT_HALAMAN_INI_140_160_KARAKTER">
```
- **Bagian yang boleh diubah**: Ubah isi atribut `content="..."` sesuai ringkasan halaman Anda.
- **Bagian yang tidak boleh diubah**: Jangan menghapus `name="description"` atau tanda kutip penutup.
- **Langkah pemeriksaan**: Cek via View Page Source (`Ctrl+U`) dan pastikan deskripsi baru tampil utuh.

### Meta Robots & Canonical URL

- **Lokasi file**: `Paviliun_Tujuh_WEBSITE/pages/aturan-penghuni.html`
- **Kata kunci pencarian (`Ctrl+F`)**: `rel="canonical"`
- **Posisi pemasangan**: Di dalam `<head>`, tepat di bawah Meta Description.
- **Potongan kode HTML asli saat ini**:
```html
<meta name="robots" content="index, follow">
  <link rel="canonical" href="https://paviliuntujuh.example/pages/aturan-penghuni.html">
```
- **Potongan kode HTML pengganti (template siap ubah)**:
```html
<meta name="robots" content="index, follow">
  <link rel="canonical" href="https://domainanda.com/pages/aturan-penghuni.html">
```
- **Bagian yang boleh diubah**: Ganti `https://paviliuntujuh.example` pada `href` canonical menjadi domain produksi HTTPS Anda.
- **Bagian yang tidak boleh diubah**: Jangan mengganti `index, follow` menjadi `noindex` kecuali halaman memang sengaja disembunyikan.
- **Langkah pemeriksaan**: Pastikan URL canonical sama persis dengan URL live halaman tersebut.

### Favicon

- **Lokasi file**: `Paviliun_Tujuh_WEBSITE/pages/aturan-penghuni.html`
- **Kata kunci pencarian (`Ctrl+F`)**: `rel="icon"`
- **Posisi pemasangan**: Di dalam `<head>`, tepat di bawah `<link rel="canonical">`.
- **Potongan kode HTML asli saat ini**:
```html
<link rel="icon" type="image/svg+xml" href="../favicon.svg">
```
- **Potongan kode HTML pengganti (template siap ubah)**:
```html
<link rel="icon" type="image/svg+xml" href="../favicon.svg">
```
- **Bagian yang boleh diubah**: Ganti file `favicon.svg` di root proyek atau ubah `href` jika memakai nama file lain (pertahankan `../` untuk file di dalam `pages/`).
- **Bagian yang tidak boleh diubah**: Jangan menghapus `type="image/svg+xml"` bila file berformat SVG.
- **Langkah pemeriksaan**: Refresh paksa (`Ctrl+Shift+R`) dan pastikan ikon tab browser tampil.

### Open Graph (Pratinjau WhatsApp / Facebook)

- **Lokasi file**: `Paviliun_Tujuh_WEBSITE/pages/aturan-penghuni.html`
- **Kata kunci pencarian (`Ctrl+F`)**: `property="og:type"`
- **Posisi pemasangan**: Di dalam `<head>`, tepat di bawah `<link rel="icon">`.
- **Potongan kode HTML asli saat ini**:
```html
<meta property="og:type" content="website">
  <meta property="og:site_name" content="Paviliun Tujuh">
  <meta property="og:locale" content="id_ID">
  <meta property="og:url" content="https://paviliuntujuh.example/pages/aturan-penghuni.html">
  <meta property="og:title" content="Aturan Penghuni, FAQ &amp; Jadwal Survei — Paviliun Tujuh">
  <meta property="og:description" content="Tata tertib jam bertamu, kebersihan, keamanan, tanya jawab penghuni, serta formulir penjadwalan survei lokasi dan kontak langsung.">
  <meta property="og:image" content="https://paviliuntujuh.example/assets/images/detail-shower-fixtures.webp">
```
- **Potongan kode HTML pengganti (template siap ubah)**:
```html
<meta property="og:type" content="website">
  <meta property="og:site_name" content="Paviliun Tujuh">
  <meta property="og:locale" content="id_ID">
  <meta property="og:url" content="https://domainanda.com/pages/aturan-penghuni.html">
  <meta property="og:title" content="Aturan Penghuni, FAQ &amp; Jadwal Survei — Paviliun Tujuh">
  <meta property="og:description" content="Tata tertib jam bertamu, kebersihan, keamanan, tanya jawab penghuni, serta formulir penjadwalan survei lokasi dan kontak langsung.">
  <meta property="og:image" content="https://domainanda.com/assets/images/detail-shower-fixtures.webp">
```
- **Bagian yang boleh diubah**: Ganti domain pada `og:url` dan `og:image`, lalu sesuaikan `og:site_name`, `og:title`, dan `og:description`.
- **Bagian yang tidak boleh diubah**: Jangan menghapus atribut `property="og:..."` atau memakai jalur gambar relatif pada `og:image`.
- **Langkah pemeriksaan**: Uji URL live dengan alat pratinjau tautan WhatsApp / Meta Sharing Debugger.

### Twitter Card

- **Lokasi file**: `Paviliun_Tujuh_WEBSITE/pages/aturan-penghuni.html`
- **Kata kunci pencarian (`Ctrl+F`)**: `name="twitter:card"`
- **Posisi pemasangan**: Di dalam `<head>`, tepat di bawah blok Open Graph.
- **Potongan kode HTML asli saat ini**:
```html
<meta name="twitter:card" content="summary_large_image">
  <meta name="twitter:title" content="Aturan Penghuni, FAQ &amp; Jadwal Survei — Paviliun Tujuh">
  <meta name="twitter:description" content="Tata tertib jam bertamu, kebersihan, keamanan, tanya jawab penghuni, serta formulir penjadwalan survei lokasi dan kontak langsung.">
  <meta name="twitter:image" content="https://paviliuntujuh.example/assets/images/detail-shower-fixtures.webp">
```
- **Potongan kode HTML pengganti (template siap ubah)**:
```html
<meta name="twitter:card" content="summary_large_image">
  <meta name="twitter:title" content="Aturan Penghuni, FAQ &amp; Jadwal Survei — Paviliun Tujuh">
  <meta name="twitter:description" content="Tata tertib jam bertamu, kebersihan, keamanan, tanya jawab penghuni, serta formulir penjadwalan survei lokasi dan kontak langsung.">
  <meta name="twitter:image" content="https://domainanda.com/assets/images/detail-shower-fixtures.webp">
```
- **Bagian yang boleh diubah**: Ganti domain `twitter:image` serta isi `twitter:title` dan `twitter:description`.
- **Bagian yang tidak boleh diubah**: Pertahankan `content="summary_large_image"` agar pratinjau tampil besar.
- **Langkah pemeriksaan**: Periksa melalui View Page Source bahwa URL gambar mengarah ke file `.webp` aktif.

### Structured Data (JSON-LD)

- **Lokasi file**: `Paviliun_Tujuh_WEBSITE/pages/aturan-penghuni.html`
- **Kata kunci pencarian (`Ctrl+F`)**: `application/ld+json`
- **Posisi pemasangan**: Di bagian akhir `<head>`, sebelum tag penutup `</head>`.
- **Potongan kode HTML asli saat ini**:
```html
<script type="application/ld+json">
  {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    "mainEntity": [
      {
        "@type": "Question",
        "name": "Apakah harga sewa sudah termasuk listrik kamar?",
        "acceptedAnswer": {
          "@type": "Answer",
          "text": "Belum. Setiap kamar dilengkapi meteran token listrik prabayar mandiri agar penggunaan lebih transparan. Biaya sewa sudah termasuk air bersih, Wi-Fi serat optik, kebersihan area umum, dan pembersihan kamar ringan 2x per bulan."
        }
      },
      {
        "@type": "Question",
        "name": "Apakah ada jam malam untuk penghuni?",
        "acceptedAnswer": {
          "@type": "Answer",
          "text": "Tidak ada jam malam bagi penghuni. Anda mendapatkan kartu akses pintar untuk masuk 24 jam selama menjaga ketenangan koridor mulai pukul 22.00 WIB."
        }
      },
      {
        "@type": "Question",
        "name": "Bisakah saya melihat kamar terlebih dahulu sebelum memutuskan?",
        "acceptedAnswer": {
          "@type": "Answer",
          "text": "Sangat disarankan. Survei tersedia Senin sampai Sabtu pukul 09.00 hingga 17.00 WIB dengan janji temu sebelumnya."
        }
      }
    ]
  }
  </script>
```
- **Potongan kode HTML pengganti (template siap ubah)**:
```html
<script type="application/ld+json">
  {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    "mainEntity": [
      {
        "@type": "Question",
        "name": "Apakah harga sewa sudah termasuk listrik kamar?",
        "acceptedAnswer": {
          "@type": "Answer",
          "text": "Belum. Setiap kamar dilengkapi meteran token listrik prabayar mandiri agar penggunaan lebih transparan. Biaya sewa sudah termasuk air bersih, Wi-Fi serat optik, kebersihan area umum, dan pembersihan kamar ringan 2x per bulan."
        }
      },
      {
        "@type": "Question",
        "name": "Apakah ada jam malam untuk penghuni?",
        "acceptedAnswer": {
          "@type": "Answer",
          "text": "Tidak ada jam malam bagi penghuni. Anda mendapatkan kartu akses pintar untuk masuk 24 jam selama menjaga ketenangan koridor mulai pukul 22.00 WIB."
        }
      },
      {
        "@type": "Question",
        "name": "Bisakah saya melihat kamar terlebih dahulu sebelum memutuskan?",
        "acceptedAnswer": {
          "@type": "Answer",
          "text": "Sangat disarankan. Survei tersedia Senin sampai Sabtu pukul 09.00 hingga 17.00 WIB dengan janji temu sebelumnya."
        }
      }
    ]
  }
  </script>
```
- **Bagian yang boleh diubah**: Perbarui nama brand, URL, alamat, nomor telepon, email, dan koordinat sesuai bisnis asli.
- **Bagian yang tidak boleh diubah**: Jangan merusak format JSON (tanda kutip ganda, koma antar properti, kurung kurawal).
- **Langkah pemeriksaan**: Validasi sintaks menggunakan Google Rich Results Test setelah website online.

### Heading Utama (H1)

- **Lokasi file**: `Paviliun_Tujuh_WEBSITE/pages/aturan-penghuni.html`
- **Kata kunci pencarian (`Ctrl+F`)**: `<h1`
- **Posisi pemasangan**: Di dalam `<main id="main-content">` pada bagian pembuka halaman.
- **Potongan kode HTML asli saat ini**:
```html
<h1 class="page-title" data-i18n="rules.bannerTitle">Tata tertib penghuni, FAQ &amp; jadwal survei</h1>
```
- **Potongan kode HTML pengganti (template siap ubah)**:
```html
<h1 class="page-title" data-i18n="rules.bannerTitle">Tata tertib penghuni, FAQ &amp; jadwal survei</h1>
```
- **Bagian yang boleh diubah**: Ubah teks judul utama. Jika memakai bahasa Indonesia/Inggris dinamis, sesuaikan pula nilainya pada `assets/js/translations.js` sesuai atribut `data-i18n`.
- **Bagian yang tidak boleh diubah**: Pertahankan tepat **satu** `<h1>` per halaman dan jangan hapus atribut `data-i18n` bila fitur bilingual tetap digunakan.
- **Langkah pemeriksaan**: Muat ulang halaman lalu uji tombol `ID` dan `EN` agar teks baru tetap konsisten.

### Image Alt Text (Contoh Gambar Pertama)

- **Lokasi file**: `Paviliun_Tujuh_WEBSITE/pages/aturan-penghuni.html`
- **Kata kunci pencarian (`Ctrl+F`)**: `<img`
- **Posisi pemasangan**: Di dalam blok foto pertama pada `<main id="main-content">`.
- **Potongan kode HTML asli saat ini**:
```html
(tidak ditemukan)
```
- **Potongan kode HTML pengganti (template siap ubah)**:
```html
(tidak ditemukan)
```
- **Bagian yang boleh diubah**: Ubah isi atribut `alt="..."` menjadi deskripsi foto yang jelas dan relevan dengan bisnis Anda.
- **Bagian yang tidak boleh diubah**: Jangan menghapus atribut `src`, `width`, `height`, maupun `loading="lazy"` pada gambar di bawah lipatan.
- **Langkah pemeriksaan**: Pastikan foto tetap tampil tanpa ikon gambar rusak di desktop dan HP.

### Breadcrumb Navigasi

- **Lokasi file**: `Paviliun_Tujuh_WEBSITE/pages/aturan-penghuni.html`
- **Kata kunci pencarian (`Ctrl+F`)**: `class="breadcrumb"`
- **Posisi pemasangan**: Di bagian atas `<section class="page-banner">` tepat sebelum label `editorial-note`.
- **Potongan kode HTML asli saat ini**:
```html
<nav class="breadcrumb" aria-label="Breadcrumb">
          <a href="../index.html" data-i18n="common.home">Beranda</a>
          <span aria-hidden="true">/</span>
          <span class="current" data-i18n="nav.rules">Aturan &amp; Kontak</span>
        </nav>
```
- **Potongan kode HTML pengganti (template siap ubah)**:
```html
<nav class="breadcrumb" aria-label="Breadcrumb">
          <a href="../index.html" data-i18n="common.home">Beranda</a>
          <span aria-hidden="true">/</span>
          <span class="current" data-i18n="nav.rules">Aturan &amp; Kontak</span>
        </nav>
```
- **Bagian yang boleh diubah**: Ubah label tautan bila nama menu berubah (selaraskan juga dengan kamus `nav.*` di `translations.js`).
- **Bagian yang tidak boleh diubah**: Pertahankan tautan relatif `../index.html` untuk kembali ke beranda.
- **Langkah pemeriksaan**: Klik tautan `Beranda` pada breadcrumb dan pastikan mengarah ke `index.html`.


---

## File Konfigurasi SEO & Bilingual Pendukung

### `robots.txt` (`Paviliun_Tujuh_WEBSITE/robots.txt`)
- **Kata kunci pencarian (`Ctrl+F`)**: `Sitemap:`
- **Posisi pemasangan**: Baris terakhir file `robots.txt`.
- **Potongan kode asli saat ini**:
```txt
User-agent: *
Allow: /

# GANTI dengan URL domain final sebelum website dipublikasikan
Sitemap: https://paviliuntujuh.example/sitemap.xml
```
- **Potongan kode pengganti**:
```txt
User-agent: *
Allow: /

# GANTI dengan URL domain final sebelum website dipublikasikan
Sitemap: https://domainanda.com/sitemap.xml
```
- **Boleh diubah**: Domain pada baris `Sitemap:`.
- **Tidak boleh diubah**: Baris `User-agent: *` dan `Allow: /` agar seluruh halaman dapat diindeks.
- **Pemeriksaan**: Buka `https://domainanda.com/robots.txt` setelah online.

### `sitemap.xml` (`Paviliun_Tujuh_WEBSITE/sitemap.xml`)
- **Kata kunci pencarian (`Ctrl+F`)**: `paviliuntujuh.example`
- **Posisi pemasangan**: Seluruh tag `<loc>` di dalam `<urlset>`.
- **Potongan kode asli saat ini**:
```xml
<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
  <!-- GANTI seluruh domain https://paviliuntujuh.example dengan domain final Anda sebelum dipublikasikan -->
  <url>
    <loc>https://paviliuntujuh.example/</loc>
    <lastmod>2026-12-22</lastmod>
    <changefreq>weekly</changefreq>
    <priority>1.0</priority>
  </url>
  <url>
    <loc>https://paviliuntujuh.example/pages/tentang.html</loc>
    <lastmod>2026-12-22</lastmod>
    <changefreq>monthly</changefreq>
    <priority>0.8</priority>
  </url>
  <url>
    <loc>https://paviliuntujuh.example/pages/tipe-kamar.html</loc>
    <lastmod>2026-12-22</lastmod>
    <changefreq>weekly</changefreq>
    <priority>0.9</priority>
  </url>
  <url>
    <loc>https://paviliuntujuh.example/pages/detail-kamar.html</loc>
    <lastmod>2026-12-22</lastmod>
    <changefreq>weekly</changefreq>
    <priority>0.8</priority>
  </url>
  <url>
    <loc>https://paviliuntujuh.example/pages/fasilitas-bersama.html</loc>
    <lastmod>2026-12-22</lastmod>
    <changefreq>monthly</changefreq>
    <priority>0.8</priority>
  </url>
  <url>
    <loc>https://paviliuntujuh.example/pages/harga-sewa.html</loc>
    <lastmod>2026-12-22</lastmod>
    <changefreq>monthly</changefreq>
    <priority>0.8</priority>
  </url>
  <url>
    <loc>https://paviliuntujuh.example/pages/lokasi-lingkungan.html</loc>
    <lastmod>2026-12-22</lastmod>
    <changefreq>monthly</changefreq>
    <priority>0.8</priority>
  </url>
  <url>
    <loc>https://paviliuntujuh.example/pages/aturan-penghuni.html</loc>
    <lastmod>2026-12-22</lastmod>
    <changefreq>monthly</changefreq>
    <priority>0.7</priority>
  </url>
</urlset>
```
- **Potongan kode pengganti**:
```xml
<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
  <!-- GANTI seluruh domain https://domainanda.com dengan domain final Anda sebelum dipublikasikan -->
  <url>
    <loc>https://domainanda.com/</loc>
    <lastmod>2026-12-22</lastmod>
    <changefreq>weekly</changefreq>
    <priority>1.0</priority>
  </url>
  <url>
    <loc>https://domainanda.com/pages/tentang.html</loc>
    <lastmod>2026-12-22</lastmod>
    <changefreq>monthly</changefreq>
    <priority>0.8</priority>
  </url>
  <url>
    <loc>https://domainanda.com/pages/tipe-kamar.html</loc>
    <lastmod>2026-12-22</lastmod>
    <changefreq>weekly</changefreq>
    <priority>0.9</priority>
  </url>
  <url>
    <loc>https://domainanda.com/pages/detail-kamar.html</loc>
    <lastmod>2026-12-22</lastmod>
    <changefreq>weekly</changefreq>
    <priority>0.8</priority>
  </url>
  <url>
    <loc>https://domainanda.com/pages/fasilitas-bersama.html</loc>
    <lastmod>2026-12-22</lastmod>
    <changefreq>monthly</changefreq>
    <priority>0.8</priority>
  </url>
  <url>
    <loc>https://domainanda.com/pages/harga-sewa.html</loc>
    <lastmod>2026-12-22</lastmod>
    <changefreq>monthly</changefreq>
    <priority>0.8</priority>
  </url>
  <url>
    <loc>https://domainanda.com/pages/lokasi-lingkungan.html</loc>
    <lastmod>2026-12-22</lastmod>
    <changefreq>monthly</changefreq>
    <priority>0.8</priority>
  </url>
  <url>
    <loc>https://domainanda.com/pages/aturan-penghuni.html</loc>
    <lastmod>2026-12-22</lastmod>
    <changefreq>monthly</changefreq>
    <priority>0.7</priority>
  </url>
</urlset>
```
- **Boleh diubah**: Domain pada seluruh `<loc>` dan tanggal `<lastmod>`.
- **Tidak boleh diubah**: Struktur XML `<urlset>`, `<url>`, `<loc>`, maupun nama file halaman.
- **Pemeriksaan**: Validasi dengan mengirimkan URL sitemap di Google Search Console.

### `assets/js/translations.js` — Konfigurasi & Metadata Dinamis
- **Kata kunci pencarian (`Ctrl+F`)**: `window.PAVILIUN_CONFIG`
- **Posisi pemasangan**: Bagian paling atas file `assets/js/translations.js`.
- **Potongan kode asli saat ini**:
```js
window.PAVILIUN_CONFIG = {
  brand: 'Paviliun Tujuh',
  domain: 'https://paviliuntujuh.example',
  phoneDisplay: '+62 813-0000-0560',
  whatsappNumber: '6281300000560',
  email: 'halo@paviliuntujuh.example',
  instagram: 'https://instagram.com/paviliuntujuh.demo',
  tiktok: 'https://tiktok.com/@paviliuntujuh.demo',
  mapsUrl: 'https://maps.google.com/?q=-6.2768,106.8054',
  mapsEmbed: 'https://maps.google.com/maps?q=-6.2768,106.8054&z=15&output=embed',
  coords: { lat: -6.2768, lng: 106.8054 },
  storageKey: 'paviliun_lang',
  defaultLang: 'id',
};
```
- **Potongan kode pengganti (sesuaikan nilai asli Anda)**:
```js
window.PAVILIUN_CONFIG = {
  brand: 'Paviliun Tujuh',
  domain: 'https://domainanda.com',
  phoneDisplay: '+62 813-0000-0560',
  whatsappNumber: '628XXXXXXXXXX',
  email: 'halo@paviliuntujuh.example',
  instagram: 'https://instagram.com/paviliuntujuh.demo',
  tiktok: 'https://tiktok.com/@paviliuntujuh.demo',
  mapsUrl: 'https://maps.google.com/?q=-6.2768,106.8054',
  mapsEmbed: 'https://maps.google.com/maps?q=-6.2768,106.8054&z=15&output=embed',
  coords: { lat: -6.2768, lng: 106.8054 },
  storageKey: 'paviliun_lang',
  defaultLang: 'id',
};
```
- **Boleh diubah**: Nilai teks brand, domain, nomor telepon/WA, email, sosial media, URL Maps, serta kamus `meta`, `home`, `about`, `rooms`, `detail`, `facilities`, `pricing`, `location`, `rules` (ID & EN).
- **Tidak boleh diubah**: Nama properti objek (`storageKey`, `id`, `en`, `primaryImg`, `detailImg`) dan struktur array `PAVILIUN_ROOMS` / `PAVILIUN_GALLERY`.
- **Pemeriksaan**: Uji halaman di browser, tekan tombol `ID` dan `EN`, pastikan `<title>` tab browser ikut berubah dan tidak ada error pada Console.
