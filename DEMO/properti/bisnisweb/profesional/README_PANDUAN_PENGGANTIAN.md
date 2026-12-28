# Panduan Penggantian Konten, Aset & SEO — KotaKita Realty (D067)

Panduan ini disusun **persis mengikuti struktur dan kode aktual** di dalam folder `KotaKita_Realty_WEBSITE/`. Seluruh potongan `KODE SAAT INI` diekstrak langsung dari 10 file HTML final.

---

## Bagian 1 — Penggantian Cepat Global (`assets/js/translations.js`)

1. Buka `assets/js/translations.js`.
2. Cari (`Ctrl+F`): `window.KOTAKITA_CONFIG`.
3. Ganti nilai berikut dengan data asli bisnis:
   - `brandName`
   - `whatsappNumber` (format angka internasional tanpa `+`, mis. `6281234567890`)
   - `phoneDisplay`
   - `email`
   - `address`
   - `domain` (format `https://domainanda.com` tanpa garis miring akhir)
4. **Listing properti (`window.KOTAKITA_PROPERTIES`):** ubah 6 objek properti (nama, harga, luas tanah/bangunan, kamar, sertifikat, deskripsi ID/EN, dan nama file foto).
5. **Sistem bilingual (`kotakita_lang`):** setiap key yang diubah di `KOTAKITA_I18N.id` wajib diubah pasangannya di `KOTAKITA_I18N.en`.

---

## Bagian 2 — Penggantian 14 Aset Foto (`assets/images/`)

Jumlah total foto di seluruh paket adalah **tepat 14 file unik**. Cara paling aman adalah **menimpa file dengan nama yang sama persis**:

| No | Nama File | Penggunaan Utama |
|---|---|---|
| 1 | `01-estate-hero.jpg` | Hero Beranda, Listing KK-01, Proyek, Galeri |
| 2 | `02-modern-villa-facade.jpg` | Listing KK-02, Proyek, Galeri |
| 3 | `03-living-pavilion.jpg` | Pilar 01 Beranda, Profil, Interior KK-01, Galeri |
| 4 | `04-timber-facade.jpg` | Listing KK-04, Galeri |
| 5 | `05-master-bedroom.jpg` | Pilar 02 Beranda, Hero Skema, Interior KK-03/04, Galeri |
| 6 | `06-garden-residence.jpg` | Hero Proyek, Fasilitas, Interior KK-06, Galeri |
| 7 | `07-penthouse-apartment.jpg` | Listing KK-03, Hero Tipe Unit, Galeri |
| 8 | `08-highrise-tower.jpg` | Proyek 03, Galeri |
| 9 | `09-commercial-arcade.jpg` | Listing KK-05, Galeri |
| 10 | `10-land-plot-green.jpg` | Listing KK-06, Hero Lokasi, Galeri |
| 11 | `11-clubhouse-pool.jpg` | Hero Fasilitas, Fasilitas 01, Galeri |
| 12 | `12-biophilic-lounge.jpg` | Pilar 03 Beranda, Hero Galeri, Fasilitas 02, Galeri |
| 13 | `13-office-advisory.jpg` | Hero Profil, Fasilitas 03, Interior KK-05, Galeri |
| 14 | `14-townhouse-street.jpg` | Hero Katalog, Galeri |

*Setelah mengganti foto, perbarui juga teks `img_01_alt`–`img_14_alt`, `img_01_t`–`img_14_t` di `translations.js` dan atribut `alt` pada file HTML terkait.*

---

## Bagian 3 — Penggantian `sitemap.xml` & `robots.txt`

1. Buka `sitemap.xml`, cari (`Ctrl+F`) `https://kotakitarealty-demo.example`, lalu Replace All dengan domain HTTPS asli Anda.
2. Buka `robots.txt`, ganti baris `Sitemap: https://kotakitarealty-demo.example/sitemap.xml` dengan domain HTTPS asli Anda.

---

## Bagian 4 — Panduan SEO Lengkap per Halaman (Semua 10 File HTML)

Setiap item di bawah menyertakan **lokasi file, kata kunci `Ctrl+F`, kode HTML asli saat ini, posisi pemasangan, kode pengganti, bagian yang boleh/tidak boleh diubah, dan langkah pemeriksaan**.

### Halaman: `index.html` (Beranda)
**Tujuan:** Ganti judul, deskripsi, domain, dan data RealEstateAgent.

#### 1. `<title>`
- **Lokasi file:** `index.html`
- **Cari (`Ctrl+F`):** `<title>`
- **Posisi pemasangan:** Di dalam `<head>`, tepat setelah `<meta name="viewport">`.
- **KODE SAAT INI (asli dari file):**
```html
<title>KotaKita Realty — Hunian Biophilic &amp; Konsultan Properti Bandung (Demo)</title>
```
- **KODE PENGGANTI (contoh — ganti sesuai brand/domain asli):**
```html
<title>Beranda — Nama Bisnis Properti Anda | Kota Anda</title>
```
- **Yang boleh diubah:** Teks di antara `<title>` dan `</title>` (sertakan juga di `translations.js` key `meta_*_title`).
- **Yang tidak boleh diubah:** Nama tag `<title>` dan `</title>`.
- **Pemeriksaan:** Buka file di browser, cek judul tab browser serta pastikan `translations.js` tidak menimpanya dengan judul demo.

#### 2. `<meta name="description">`, `robots`, & `<link rel="canonical">`
- **Lokasi file:** `index.html`
- **Cari (`Ctrl+F`):** `name="description"`
- **Posisi pemasangan:** Di dalam `<head>`, tepat di bawah `<title>`.
- **KODE SAAT INI (asli dari file):**
```html
<meta name="description" content="Demo website resmi KotaKita Realty: kurasi rumah tinggal, apartemen, tanah kavling, dan ruang komersial berkarakter arsitektural di Bandung.">
  <meta name="robots" content="index, follow">
  <link rel="canonical" href="https://kotakitarealty-demo.example/">
```
- **KODE PENGGANTI (contoh):**
```html
<meta name="description" content="Ringkasan akurat halaman Beranda perusahaan properti Anda (140–160 karakter).">
  <meta name="robots" content="index, follow">
  <link rel="canonical" href="https://domainanda.com/">
```
- **Yang boleh diubah:** Isi atribut `content` dan `href` domain asli. (Juga perbarui `meta_*_desc` di `translations.js`.)
- **Yang tidak boleh diubah:** Struktur atribut `name="description"`, `name="robots"`, `rel="canonical"`.
- **Pemeriksaan:** View Source (`Ctrl+U`) dan pastikan URL canonical mengarah ke domain produksi HTTPS.

#### 3. Blok Open Graph (Facebook / WhatsApp Share Card)
- **Lokasi file:** `index.html`
- **Cari (`Ctrl+F`):** `property="og:type"`
- **Posisi pemasangan:** Di dalam `<head>`, di bawah `<link rel="canonical">`.
- **KODE SAAT INI (asli dari file):**
```html
<meta property="og:type" content="website">
  <meta property="og:locale" content="id_ID">
  <meta property="og:site_name" content="KotaKita Realty">
  <meta property="og:title" content="KotaKita Realty — Hunian Biophilic &amp; Konsultan Properti Bandung (Demo)">
  <meta property="og:description" content="Demo website resmi KotaKita Realty: kurasi rumah tinggal, apartemen, tanah kavling, dan ruang komersial berkarakter arsitektural di Bandung.">
  <meta property="og:url" content="https://kotakitarealty-demo.example/">
  <meta property="og:image" content="https://kotakitarealty-demo.example/assets/images/01-estate-hero.jpg">
```
- **KODE PENGGANTI (contoh):**
```html
<meta property="og:type" content="website">
<meta property="og:locale" content="id_ID">
<meta property="og:site_name" content="Nama Bisnis Properti Anda">
<meta property="og:title" content="Beranda — Nama Bisnis Properti Anda">
<meta property="og:description" content="Deskripsi singkat untuk pratinjau WhatsApp/Facebook.">
<meta property="og:url" content="https://domainanda.com/">
<meta property="og:image" content="https://domainanda.com/assets/images/01-estate-hero.jpg">
```
- **Yang boleh diubah:** `og:site_name`, `og:title`, `og:description`, `og:url`, `og:image`.
- **Yang tidak boleh diubah:** Nama atribut `property="og:*"`.
- **Pemeriksaan:** Uji link di Open Graph Debugger / pratinjau WhatsApp setelah domain live.

#### 4. Blok Twitter Card
- **Lokasi file:** `index.html`
- **Cari (`Ctrl+F`):** `name="twitter:card"`
- **Posisi pemasangan:** Di dalam `<head>`, tepat setelah `og:image`.
- **KODE SAAT INI (asli dari file):**
```html
<meta name="twitter:card" content="summary_large_image">
  <meta name="twitter:title" content="KotaKita Realty — Hunian Biophilic &amp; Konsultan Properti Bandung (Demo)">
  <meta name="twitter:description" content="Demo website resmi KotaKita Realty: kurasi rumah tinggal, apartemen, tanah kavling, dan ruang komersial berkarakter arsitektural di Bandung.">
  <meta name="twitter:image" content="https://kotakitarealty-demo.example/assets/images/01-estate-hero.jpg">
```
- **KODE PENGGANTI (contoh):**
```html
<meta name="twitter:card" content="summary_large_image">
<meta name="twitter:title" content="Beranda — Nama Bisnis Properti Anda">
<meta name="twitter:description" content="Deskripsi singkat kartu pratinjau Twitter/X.">
<meta name="twitter:image" content="https://domainanda.com/assets/images/01-estate-hero.jpg">
```
- **Yang boleh diubah:** `twitter:title`, `twitter:description`, `twitter:image`.
- **Yang tidak boleh diubah:** `name="twitter:card"` (`summary_large_image`).
- **Pemeriksaan:** Pastikan URL `twitter:image` dapat diakses publik (HTTP 200).

#### 5. Favicon
- **Lokasi file:** `index.html`
- **Cari (`Ctrl+F`):** `rel="icon"`
- **Posisi pemasangan:** Di dalam `<head>`, sebelum Google Fonts.
- **KODE SAAT INI (asli dari file):**
```html
<link rel="icon" type="image/svg+xml" href="favicon.svg">
```
- **KODE PENGGANTI (bila mengganti ikon):**
```html
<link rel="icon" type="image/svg+xml" href="favicon.svg">
```
- **Yang boleh diubah:** Isi file `favicon.svg` atau path `href`.
- **Yang tidak boleh diubah:** Path relatif `../` pada halaman di dalam folder `pages/`.
- **Pemeriksaan:** Reload halaman dan pastikan ikon tab browser tampil jelas.

#### 6. Data Terstruktur JSON-LD
- **Lokasi file:** `index.html`
- **Cari (`Ctrl+F`):** `application/ld+json`
- **Posisi pemasangan:** Baris terakhir di dalam `<head>` sebelum `</head>`.
- **KODE SAAT INI (asli dari file):**
```html
<script type="application/ld+json">
{
  "@context": "https://schema.org",
  "@type": "RealEstateAgent",
  "name": "KotaKita Realty",
  "url": "https://kotakitarealty-demo.example/",
  "telephone": "+62 811-2345-067",
  "email": "advisory@kotakitarealty-demo.example",
  "image": "https://kotakitarealty-demo.example/assets/images/01-estate-hero.jpg",
  "address": {
    "@type": "PostalAddress",
    "streetAddress": "Jl. Ciumbuleuit No. 67, Cidadap",
    "addressLocality": "Bandung",
    "addressRegion": "Jawa Barat",
    "postalCode": "40142",
    "addressCountry": "ID"
  },
  "description": "Konsultan properti dan hunian biophilic Bandung (data contoh demo VEBBEWEB D067)."
}
  </script>
```
- **KODE PENGGANTI:** Ganti seluruh nilai `"https://kotakitarealty-demo.example"`, `"KotaKita Realty"`, telepon, email, dan alamat di dalam JSON dengan data resmi perusahaan Anda tanpa menghapus tanda koma/kutip JSON.
- **Yang boleh diubah:** Nilai string (`name`, `url`, `telephone`, `email`, `image`, `address`, `description`).
- **Yang tidak boleh diubah:** `@context`, `@type`, tanda kurung kurawal `{}` / siku `[]`, dan sintaks JSON.
- **Pemeriksaan:** Validasi blok JSON-LD melalui Rich Results Test setelah tayang.

#### 7. Heading Utama (`<h1>`) & Gambar Hero (`<img>` + `alt`)
- **Lokasi file:** `index.html`
- **Cari (`Ctrl+F`):** `<h1` dan `hero`
- **Posisi pemasangan:** Di dalam `<main id="main-content">` pada `<section>` paling atas.
- **KODE SAAT INI (`<h1>` asli dari file):**
```html
<h1><span data-i18n="home_h1_pre">Hunian yang </span><em data-i18n="home_h1_em">Tumbuh</em><span data-i18n="home_h1_post"> Bersama Kota</span></h1>
```
- **KODE SAAT INI (gambar utama asli dari file):**
```html
<div class="hero-arch-frame">
          <img src="assets/images/01-estate-hero.jpg" alt="Fasad rumah modern biophilic dengan pohon besar rindang saat senja" data-i18n-alt="img_01_alt">
        </div>
```
- **KODE PENGGANTI:** Pertahankan tepat **satu `<h1>`** per halaman. Ganti teks di antara tag `<h1>` / `<span>` (dan key `data-i18n` pasangannya di `translations.js`). Untuk gambar, ganti file di `assets/images/` dan perbarui atribut `alt` serta key `img_*_alt` di `translations.js`.
- **Pemeriksaan:** Pastikan hanya ada 1 `<h1>` dan gambar hero tampil tajam tanpa distorsi.
### Halaman: `pages/profil.html` (Profil)
**Tujuan:** Ganti metadata profil developer/agen.

#### 1. `<title>`
- **Lokasi file:** `pages/profil.html`
- **Cari (`Ctrl+F`):** `<title>`
- **Posisi pemasangan:** Di dalam `<head>`, tepat setelah `<meta name="viewport">`.
- **KODE SAAT INI (asli dari file):**
```html
<title>Profil Developer &amp; Agen — KotaKita Realty</title>
```
- **KODE PENGGANTI (contoh — ganti sesuai brand/domain asli):**
```html
<title>Profil — Nama Bisnis Properti Anda | Kota Anda</title>
```
- **Yang boleh diubah:** Teks di antara `<title>` dan `</title>` (sertakan juga di `translations.js` key `meta_*_title`).
- **Yang tidak boleh diubah:** Nama tag `<title>` dan `</title>`.
- **Pemeriksaan:** Buka file di browser, cek judul tab browser serta pastikan `translations.js` tidak menimpanya dengan judul demo.

#### 2. `<meta name="description">`, `robots`, & `<link rel="canonical">`
- **Lokasi file:** `pages/profil.html`
- **Cari (`Ctrl+F`):** `name="description"`
- **Posisi pemasangan:** Di dalam `<head>`, tepat di bawah `<title>`.
- **KODE SAAT INI (asli dari file):**
```html
<meta name="description" content="Mengenal profil, sejarah, visi, misi, kredensial demo, dan pendekatan layanan konsultasi properti KotaKita Realty.">
  <meta name="robots" content="index, follow">
  <link rel="canonical" href="https://kotakitarealty-demo.example/pages/profil.html">
```
- **KODE PENGGANTI (contoh):**
```html
<meta name="description" content="Ringkasan akurat halaman Profil perusahaan properti Anda (140–160 karakter).">
  <meta name="robots" content="index, follow">
  <link rel="canonical" href="https://domainanda.com/pages/profil.html">
```
- **Yang boleh diubah:** Isi atribut `content` dan `href` domain asli. (Juga perbarui `meta_*_desc` di `translations.js`.)
- **Yang tidak boleh diubah:** Struktur atribut `name="description"`, `name="robots"`, `rel="canonical"`.
- **Pemeriksaan:** View Source (`Ctrl+U`) dan pastikan URL canonical mengarah ke domain produksi HTTPS.

#### 3. Blok Open Graph (Facebook / WhatsApp Share Card)
- **Lokasi file:** `pages/profil.html`
- **Cari (`Ctrl+F`):** `property="og:type"`
- **Posisi pemasangan:** Di dalam `<head>`, di bawah `<link rel="canonical">`.
- **KODE SAAT INI (asli dari file):**
```html
<meta property="og:type" content="website">
  <meta property="og:locale" content="id_ID">
  <meta property="og:site_name" content="KotaKita Realty">
  <meta property="og:title" content="Profil Developer &amp; Agen — KotaKita Realty">
  <meta property="og:description" content="Mengenal profil, sejarah, visi, misi, kredensial demo, dan pendekatan layanan konsultasi properti KotaKita Realty.">
  <meta property="og:url" content="https://kotakitarealty-demo.example/pages/profil.html">
  <meta property="og:image" content="https://kotakitarealty-demo.example/assets/images/13-office-advisory.jpg">
```
- **KODE PENGGANTI (contoh):**
```html
<meta property="og:type" content="website">
<meta property="og:locale" content="id_ID">
<meta property="og:site_name" content="Nama Bisnis Properti Anda">
<meta property="og:title" content="Profil — Nama Bisnis Properti Anda">
<meta property="og:description" content="Deskripsi singkat untuk pratinjau WhatsApp/Facebook.">
<meta property="og:url" content="https://domainanda.com/pages/profil.html">
<meta property="og:image" content="https://domainanda.com/assets/images/01-estate-hero.jpg">
```
- **Yang boleh diubah:** `og:site_name`, `og:title`, `og:description`, `og:url`, `og:image`.
- **Yang tidak boleh diubah:** Nama atribut `property="og:*"`.
- **Pemeriksaan:** Uji link di Open Graph Debugger / pratinjau WhatsApp setelah domain live.

#### 4. Blok Twitter Card
- **Lokasi file:** `pages/profil.html`
- **Cari (`Ctrl+F`):** `name="twitter:card"`
- **Posisi pemasangan:** Di dalam `<head>`, tepat setelah `og:image`.
- **KODE SAAT INI (asli dari file):**
```html
<meta name="twitter:card" content="summary_large_image">
  <meta name="twitter:title" content="Profil Developer &amp; Agen — KotaKita Realty">
  <meta name="twitter:description" content="Mengenal profil, sejarah, visi, misi, kredensial demo, dan pendekatan layanan konsultasi properti KotaKita Realty.">
  <meta name="twitter:image" content="https://kotakitarealty-demo.example/assets/images/13-office-advisory.jpg">
```
- **KODE PENGGANTI (contoh):**
```html
<meta name="twitter:card" content="summary_large_image">
<meta name="twitter:title" content="Profil — Nama Bisnis Properti Anda">
<meta name="twitter:description" content="Deskripsi singkat kartu pratinjau Twitter/X.">
<meta name="twitter:image" content="https://domainanda.com/assets/images/01-estate-hero.jpg">
```
- **Yang boleh diubah:** `twitter:title`, `twitter:description`, `twitter:image`.
- **Yang tidak boleh diubah:** `name="twitter:card"` (`summary_large_image`).
- **Pemeriksaan:** Pastikan URL `twitter:image` dapat diakses publik (HTTP 200).

#### 5. Favicon
- **Lokasi file:** `pages/profil.html`
- **Cari (`Ctrl+F`):** `rel="icon"`
- **Posisi pemasangan:** Di dalam `<head>`, sebelum Google Fonts.
- **KODE SAAT INI (asli dari file):**
```html
<link rel="icon" type="image/svg+xml" href="../favicon.svg">
```
- **KODE PENGGANTI (bila mengganti ikon):**
```html
<link rel="icon" type="image/svg+xml" href="../favicon.svg">
```
- **Yang boleh diubah:** Isi file `favicon.svg` atau path `href`.
- **Yang tidak boleh diubah:** Path relatif `../` pada halaman di dalam folder `pages/`.
- **Pemeriksaan:** Reload halaman dan pastikan ikon tab browser tampil jelas.

#### 6. Data Terstruktur JSON-LD
- **Lokasi file:** `pages/profil.html`
- **Cari (`Ctrl+F`):** `application/ld+json`
- **Posisi pemasangan:** Baris terakhir di dalam `<head>` sebelum `</head>`.
- **KODE SAAT INI (asli dari file):**
```html
<script type="application/ld+json">
{
  "@context": "https://schema.org",
  "@type": "BreadcrumbList",
  "itemListElement": [
    {
      "@type": "ListItem",
      "position": 1,
      "name": "Beranda",
      "item": "https://kotakitarealty-demo.example/"
    },
    {
      "@type": "ListItem",
      "position": 2,
      "name": "Profil",
      "item": "https://kotakitarealty-demo.example/pages/profil.html"
    }
  ]
}
  </script>
```
- **KODE PENGGANTI:** Ganti seluruh nilai `"https://kotakitarealty-demo.example"`, `"KotaKita Realty"`, telepon, email, dan alamat di dalam JSON dengan data resmi perusahaan Anda tanpa menghapus tanda koma/kutip JSON.
- **Yang boleh diubah:** Nilai string (`name`, `url`, `telephone`, `email`, `image`, `address`, `description`).
- **Yang tidak boleh diubah:** `@context`, `@type`, tanda kurung kurawal `{}` / siku `[]`, dan sintaks JSON.
- **Pemeriksaan:** Validasi blok JSON-LD melalui Rich Results Test setelah tayang.

#### 7. Heading Utama (`<h1>`) & Gambar Hero (`<img>` + `alt`)
- **Lokasi file:** `pages/profil.html`
- **Cari (`Ctrl+F`):** `<h1` dan `hero`
- **Posisi pemasangan:** Di dalam `<main id="main-content">` pada `<section>` paling atas.
- **KODE SAAT INI (`<h1>` asli dari file):**
```html
<h1 data-i18n="prof_h1">Membangun Kepercayaan Lewat Kurasi Properti</h1>
```
- **KODE SAAT INI (gambar utama asli dari file):**
```html
<div class="page-hero-arch">
          <img src="../assets/images/13-office-advisory.jpg" alt="Koridor kantor penasihat properti modern dengan partisi kaca bersih" data-i18n-alt="img_13_alt">
        </div>
```
- **KODE PENGGANTI:** Pertahankan tepat **satu `<h1>`** per halaman. Ganti teks di antara tag `<h1>` / `<span>` (dan key `data-i18n` pasangannya di `translations.js`). Untuk gambar, ganti file di `assets/images/` dan perbarui atribut `alt` serta key `img_*_alt` di `translations.js`.
- **Pemeriksaan:** Pastikan hanya ada 1 `<h1>` dan gambar hero tampil tajam tanpa distorsi.

#### 8. Breadcrumb Navigasi
- **Lokasi file:** `pages/profil.html`
- **Cari (`Ctrl+F`):** `class="breadcrumb"`
- **Posisi pemasangan:** Di bagian atas `<section class="page-hero">`.
- **KODE SAAT INI (asli dari file):**
```html
<nav class="breadcrumb" aria-label="Breadcrumb">
        <a href="../index.html" data-i18n="bc_home">Beranda</a>
        <span aria-hidden="true">/</span>
        <span data-i18n="nav_profile">Profil</span>
      </nav>
```
- **Yang boleh diubah:** Teks label breadcrumb jika mengganti nama halaman (selaraskan dengan `translations.js`).
- **Yang tidak boleh diubah:** Struktur `aria-label="Breadcrumb"` dan link relatif `../index.html`.
- **Pemeriksaan:** Klik link **Beranda** pada breadcrumb untuk memastikan navigasi kembali ke `index.html`.
### Halaman: `pages/katalog.html` (Katalog)
**Tujuan:** Ganti metadata katalog properti.

#### 1. `<title>`
- **Lokasi file:** `pages/katalog.html`
- **Cari (`Ctrl+F`):** `<title>`
- **Posisi pemasangan:** Di dalam `<head>`, tepat setelah `<meta name="viewport">`.
- **KODE SAAT INI (asli dari file):**
```html
<title>Katalog Properti — KotaKita Realty | Rumah, Apartemen, Tanah &amp; Komersial</title>
```
- **KODE PENGGANTI (contoh — ganti sesuai brand/domain asli):**
```html
<title>Katalog — Nama Bisnis Properti Anda | Kota Anda</title>
```
- **Yang boleh diubah:** Teks di antara `<title>` dan `</title>` (sertakan juga di `translations.js` key `meta_*_title`).
- **Yang tidak boleh diubah:** Nama tag `<title>` dan `</title>`.
- **Pemeriksaan:** Buka file di browser, cek judul tab browser serta pastikan `translations.js` tidak menimpanya dengan judul demo.

#### 2. `<meta name="description">`, `robots`, & `<link rel="canonical">`
- **Lokasi file:** `pages/katalog.html`
- **Cari (`Ctrl+F`):** `name="description"`
- **Posisi pemasangan:** Di dalam `<head>`, tepat di bawah `<title>`.
- **KODE SAAT INI (asli dari file):**
```html
<meta name="description" content="Jelajahi katalog properti KotaKita Realty lengkap dengan filter tipe dan lokasi di Bandung Utara, Pusat, serta Lembang.">
  <meta name="robots" content="index, follow">
  <link rel="canonical" href="https://kotakitarealty-demo.example/pages/katalog.html">
```
- **KODE PENGGANTI (contoh):**
```html
<meta name="description" content="Ringkasan akurat halaman Katalog perusahaan properti Anda (140–160 karakter).">
  <meta name="robots" content="index, follow">
  <link rel="canonical" href="https://domainanda.com/pages/katalog.html">
```
- **Yang boleh diubah:** Isi atribut `content` dan `href` domain asli. (Juga perbarui `meta_*_desc` di `translations.js`.)
- **Yang tidak boleh diubah:** Struktur atribut `name="description"`, `name="robots"`, `rel="canonical"`.
- **Pemeriksaan:** View Source (`Ctrl+U`) dan pastikan URL canonical mengarah ke domain produksi HTTPS.

#### 3. Blok Open Graph (Facebook / WhatsApp Share Card)
- **Lokasi file:** `pages/katalog.html`
- **Cari (`Ctrl+F`):** `property="og:type"`
- **Posisi pemasangan:** Di dalam `<head>`, di bawah `<link rel="canonical">`.
- **KODE SAAT INI (asli dari file):**
```html
<meta property="og:type" content="website">
  <meta property="og:locale" content="id_ID">
  <meta property="og:site_name" content="KotaKita Realty">
  <meta property="og:title" content="Katalog Properti — KotaKita Realty | Rumah, Apartemen, Tanah &amp; Komersial">
  <meta property="og:description" content="Jelajahi katalog properti KotaKita Realty lengkap dengan filter tipe dan lokasi di Bandung Utara, Pusat, serta Lembang.">
  <meta property="og:url" content="https://kotakitarealty-demo.example/pages/katalog.html">
  <meta property="og:image" content="https://kotakitarealty-demo.example/assets/images/14-townhouse-street.jpg">
```
- **KODE PENGGANTI (contoh):**
```html
<meta property="og:type" content="website">
<meta property="og:locale" content="id_ID">
<meta property="og:site_name" content="Nama Bisnis Properti Anda">
<meta property="og:title" content="Katalog — Nama Bisnis Properti Anda">
<meta property="og:description" content="Deskripsi singkat untuk pratinjau WhatsApp/Facebook.">
<meta property="og:url" content="https://domainanda.com/pages/katalog.html">
<meta property="og:image" content="https://domainanda.com/assets/images/01-estate-hero.jpg">
```
- **Yang boleh diubah:** `og:site_name`, `og:title`, `og:description`, `og:url`, `og:image`.
- **Yang tidak boleh diubah:** Nama atribut `property="og:*"`.
- **Pemeriksaan:** Uji link di Open Graph Debugger / pratinjau WhatsApp setelah domain live.

#### 4. Blok Twitter Card
- **Lokasi file:** `pages/katalog.html`
- **Cari (`Ctrl+F`):** `name="twitter:card"`
- **Posisi pemasangan:** Di dalam `<head>`, tepat setelah `og:image`.
- **KODE SAAT INI (asli dari file):**
```html
<meta name="twitter:card" content="summary_large_image">
  <meta name="twitter:title" content="Katalog Properti — KotaKita Realty | Rumah, Apartemen, Tanah &amp; Komersial">
  <meta name="twitter:description" content="Jelajahi katalog properti KotaKita Realty lengkap dengan filter tipe dan lokasi di Bandung Utara, Pusat, serta Lembang.">
  <meta name="twitter:image" content="https://kotakitarealty-demo.example/assets/images/14-townhouse-street.jpg">
```
- **KODE PENGGANTI (contoh):**
```html
<meta name="twitter:card" content="summary_large_image">
<meta name="twitter:title" content="Katalog — Nama Bisnis Properti Anda">
<meta name="twitter:description" content="Deskripsi singkat kartu pratinjau Twitter/X.">
<meta name="twitter:image" content="https://domainanda.com/assets/images/01-estate-hero.jpg">
```
- **Yang boleh diubah:** `twitter:title`, `twitter:description`, `twitter:image`.
- **Yang tidak boleh diubah:** `name="twitter:card"` (`summary_large_image`).
- **Pemeriksaan:** Pastikan URL `twitter:image` dapat diakses publik (HTTP 200).

#### 5. Favicon
- **Lokasi file:** `pages/katalog.html`
- **Cari (`Ctrl+F`):** `rel="icon"`
- **Posisi pemasangan:** Di dalam `<head>`, sebelum Google Fonts.
- **KODE SAAT INI (asli dari file):**
```html
<link rel="icon" type="image/svg+xml" href="../favicon.svg">
```
- **KODE PENGGANTI (bila mengganti ikon):**
```html
<link rel="icon" type="image/svg+xml" href="../favicon.svg">
```
- **Yang boleh diubah:** Isi file `favicon.svg` atau path `href`.
- **Yang tidak boleh diubah:** Path relatif `../` pada halaman di dalam folder `pages/`.
- **Pemeriksaan:** Reload halaman dan pastikan ikon tab browser tampil jelas.

#### 6. Data Terstruktur JSON-LD
- **Lokasi file:** `pages/katalog.html`
- **Cari (`Ctrl+F`):** `application/ld+json`
- **Posisi pemasangan:** Baris terakhir di dalam `<head>` sebelum `</head>`.
- **KODE SAAT INI (asli dari file):**
```html
<script type="application/ld+json">
{
  "@context": "https://schema.org",
  "@type": "BreadcrumbList",
  "itemListElement": [
    {
      "@type": "ListItem",
      "position": 1,
      "name": "Beranda",
      "item": "https://kotakitarealty-demo.example/"
    },
    {
      "@type": "ListItem",
      "position": 2,
      "name": "Katalog",
      "item": "https://kotakitarealty-demo.example/pages/katalog.html"
    }
  ]
}
  </script>
```
- **KODE PENGGANTI:** Ganti seluruh nilai `"https://kotakitarealty-demo.example"`, `"KotaKita Realty"`, telepon, email, dan alamat di dalam JSON dengan data resmi perusahaan Anda tanpa menghapus tanda koma/kutip JSON.
- **Yang boleh diubah:** Nilai string (`name`, `url`, `telephone`, `email`, `image`, `address`, `description`).
- **Yang tidak boleh diubah:** `@context`, `@type`, tanda kurung kurawal `{}` / siku `[]`, dan sintaks JSON.
- **Pemeriksaan:** Validasi blok JSON-LD melalui Rich Results Test setelah tayang.

#### 7. Heading Utama (`<h1>`) & Gambar Hero (`<img>` + `alt`)
- **Lokasi file:** `pages/katalog.html`
- **Cari (`Ctrl+F`):** `<h1` dan `hero`
- **Posisi pemasangan:** Di dalam `<main id="main-content">` pada `<section>` paling atas.
- **KODE SAAT INI (`<h1>` asli dari file):**
```html
<h1 data-i18n="cat_h1">Temukan Ruang yang Selaras</h1>
```
- **KODE SAAT INI (gambar utama asli dari file):**
```html
<div class="page-hero-arch">
          <img src="../assets/images/14-townhouse-street.jpg" alt="Rumah batu alam modern dua lantai dengan kolam renang halaman" data-i18n-alt="img_14_alt">
        </div>
```
- **KODE PENGGANTI:** Pertahankan tepat **satu `<h1>`** per halaman. Ganti teks di antara tag `<h1>` / `<span>` (dan key `data-i18n` pasangannya di `translations.js`). Untuk gambar, ganti file di `assets/images/` dan perbarui atribut `alt` serta key `img_*_alt` di `translations.js`.
- **Pemeriksaan:** Pastikan hanya ada 1 `<h1>` dan gambar hero tampil tajam tanpa distorsi.

#### 8. Breadcrumb Navigasi
- **Lokasi file:** `pages/katalog.html`
- **Cari (`Ctrl+F`):** `class="breadcrumb"`
- **Posisi pemasangan:** Di bagian atas `<section class="page-hero">`.
- **KODE SAAT INI (asli dari file):**
```html
<nav class="breadcrumb" aria-label="Breadcrumb">
        <a href="../index.html" data-i18n="bc_home">Beranda</a>
        <span aria-hidden="true">/</span>
        <span data-i18n="nav_catalog">Katalog</span>
      </nav>
```
- **Yang boleh diubah:** Teks label breadcrumb jika mengganti nama halaman (selaraskan dengan `translations.js`).
- **Yang tidak boleh diubah:** Struktur `aria-label="Breadcrumb"` dan link relatif `../index.html`.
- **Pemeriksaan:** Klik link **Beranda** pada breadcrumb untuk memastikan navigasi kembali ke `index.html`.
### Halaman: `pages/detail-properti.html` (Detail Properti)
**Tujuan:** Ganti metadata detail unit & survei.

#### 1. `<title>`
- **Lokasi file:** `pages/detail-properti.html`
- **Cari (`Ctrl+F`):** `<title>`
- **Posisi pemasangan:** Di dalam `<head>`, tepat setelah `<meta name="viewport">`.
- **KODE SAAT INI (asli dari file):**
```html
<title>Detail Properti — KotaKita Realty | Spesifikasi, Legalitas &amp; Survei</title>
```
- **KODE PENGGANTI (contoh — ganti sesuai brand/domain asli):**
```html
<title>Detail Properti — Nama Bisnis Properti Anda | Kota Anda</title>
```
- **Yang boleh diubah:** Teks di antara `<title>` dan `</title>` (sertakan juga di `translations.js` key `meta_*_title`).
- **Yang tidak boleh diubah:** Nama tag `<title>` dan `</title>`.
- **Pemeriksaan:** Buka file di browser, cek judul tab browser serta pastikan `translations.js` tidak menimpanya dengan judul demo.

#### 2. `<meta name="description">`, `robots`, & `<link rel="canonical">`
- **Lokasi file:** `pages/detail-properti.html`
- **Cari (`Ctrl+F`):** `name="description"`
- **Posisi pemasangan:** Di dalam `<head>`, tepat di bawah `<title>`.
- **KODE SAAT INI (asli dari file):**
```html
<meta name="description" content="Informasi detail unit properti: foto, luas tanah/bangunan, jumlah kamar, sertifikat demo, harga indikatif, dan formulir jadwal survei.">
  <meta name="robots" content="index, follow">
  <link rel="canonical" href="https://kotakitarealty-demo.example/pages/detail-properti.html">
```
- **KODE PENGGANTI (contoh):**
```html
<meta name="description" content="Ringkasan akurat halaman Detail Properti perusahaan properti Anda (140–160 karakter).">
  <meta name="robots" content="index, follow">
  <link rel="canonical" href="https://domainanda.com/pages/detail-properti.html">
```
- **Yang boleh diubah:** Isi atribut `content` dan `href` domain asli. (Juga perbarui `meta_*_desc` di `translations.js`.)
- **Yang tidak boleh diubah:** Struktur atribut `name="description"`, `name="robots"`, `rel="canonical"`.
- **Pemeriksaan:** View Source (`Ctrl+U`) dan pastikan URL canonical mengarah ke domain produksi HTTPS.

#### 3. Blok Open Graph (Facebook / WhatsApp Share Card)
- **Lokasi file:** `pages/detail-properti.html`
- **Cari (`Ctrl+F`):** `property="og:type"`
- **Posisi pemasangan:** Di dalam `<head>`, di bawah `<link rel="canonical">`.
- **KODE SAAT INI (asli dari file):**
```html
<meta property="og:type" content="website">
  <meta property="og:locale" content="id_ID">
  <meta property="og:site_name" content="KotaKita Realty">
  <meta property="og:title" content="Detail Properti — KotaKita Realty | Spesifikasi, Legalitas &amp; Survei">
  <meta property="og:description" content="Informasi detail unit properti: foto, luas tanah/bangunan, jumlah kamar, sertifikat demo, harga indikatif, dan formulir jadwal survei.">
  <meta property="og:url" content="https://kotakitarealty-demo.example/pages/detail-properti.html">
  <meta property="og:image" content="https://kotakitarealty-demo.example/assets/images/01-estate-hero.jpg">
```
- **KODE PENGGANTI (contoh):**
```html
<meta property="og:type" content="website">
<meta property="og:locale" content="id_ID">
<meta property="og:site_name" content="Nama Bisnis Properti Anda">
<meta property="og:title" content="Detail Properti — Nama Bisnis Properti Anda">
<meta property="og:description" content="Deskripsi singkat untuk pratinjau WhatsApp/Facebook.">
<meta property="og:url" content="https://domainanda.com/pages/detail-properti.html">
<meta property="og:image" content="https://domainanda.com/assets/images/01-estate-hero.jpg">
```
- **Yang boleh diubah:** `og:site_name`, `og:title`, `og:description`, `og:url`, `og:image`.
- **Yang tidak boleh diubah:** Nama atribut `property="og:*"`.
- **Pemeriksaan:** Uji link di Open Graph Debugger / pratinjau WhatsApp setelah domain live.

#### 4. Blok Twitter Card
- **Lokasi file:** `pages/detail-properti.html`
- **Cari (`Ctrl+F`):** `name="twitter:card"`
- **Posisi pemasangan:** Di dalam `<head>`, tepat setelah `og:image`.
- **KODE SAAT INI (asli dari file):**
```html
<meta name="twitter:card" content="summary_large_image">
  <meta name="twitter:title" content="Detail Properti — KotaKita Realty | Spesifikasi, Legalitas &amp; Survei">
  <meta name="twitter:description" content="Informasi detail unit properti: foto, luas tanah/bangunan, jumlah kamar, sertifikat demo, harga indikatif, dan formulir jadwal survei.">
  <meta name="twitter:image" content="https://kotakitarealty-demo.example/assets/images/01-estate-hero.jpg">
```
- **KODE PENGGANTI (contoh):**
```html
<meta name="twitter:card" content="summary_large_image">
<meta name="twitter:title" content="Detail Properti — Nama Bisnis Properti Anda">
<meta name="twitter:description" content="Deskripsi singkat kartu pratinjau Twitter/X.">
<meta name="twitter:image" content="https://domainanda.com/assets/images/01-estate-hero.jpg">
```
- **Yang boleh diubah:** `twitter:title`, `twitter:description`, `twitter:image`.
- **Yang tidak boleh diubah:** `name="twitter:card"` (`summary_large_image`).
- **Pemeriksaan:** Pastikan URL `twitter:image` dapat diakses publik (HTTP 200).

#### 5. Favicon
- **Lokasi file:** `pages/detail-properti.html`
- **Cari (`Ctrl+F`):** `rel="icon"`
- **Posisi pemasangan:** Di dalam `<head>`, sebelum Google Fonts.
- **KODE SAAT INI (asli dari file):**
```html
<link rel="icon" type="image/svg+xml" href="../favicon.svg">
```
- **KODE PENGGANTI (bila mengganti ikon):**
```html
<link rel="icon" type="image/svg+xml" href="../favicon.svg">
```
- **Yang boleh diubah:** Isi file `favicon.svg` atau path `href`.
- **Yang tidak boleh diubah:** Path relatif `../` pada halaman di dalam folder `pages/`.
- **Pemeriksaan:** Reload halaman dan pastikan ikon tab browser tampil jelas.

#### 6. Data Terstruktur JSON-LD
- **Lokasi file:** `pages/detail-properti.html`
- **Cari (`Ctrl+F`):** `application/ld+json`
- **Posisi pemasangan:** Baris terakhir di dalam `<head>` sebelum `</head>`.
- **KODE SAAT INI (asli dari file):**
```html
<script type="application/ld+json">
{
  "@context": "https://schema.org",
  "@type": "BreadcrumbList",
  "itemListElement": [
    {
      "@type": "ListItem",
      "position": 1,
      "name": "Beranda",
      "item": "https://kotakitarealty-demo.example/"
    },
    {
      "@type": "ListItem",
      "position": 2,
      "name": "Detail Properti",
      "item": "https://kotakitarealty-demo.example/pages/detail-properti.html"
    }
  ]
}
  </script>
```
- **KODE PENGGANTI:** Ganti seluruh nilai `"https://kotakitarealty-demo.example"`, `"KotaKita Realty"`, telepon, email, dan alamat di dalam JSON dengan data resmi perusahaan Anda tanpa menghapus tanda koma/kutip JSON.
- **Yang boleh diubah:** Nilai string (`name`, `url`, `telephone`, `email`, `image`, `address`, `description`).
- **Yang tidak boleh diubah:** `@context`, `@type`, tanda kurung kurawal `{}` / siku `[]`, dan sintaks JSON.
- **Pemeriksaan:** Validasi blok JSON-LD melalui Rich Results Test setelah tayang.

#### 7. Heading Utama (`<h1>`) & Gambar Hero (`<img>` + `alt`)
- **Lokasi file:** `pages/detail-properti.html`
- **Cari (`Ctrl+F`):** `<h1` dan `hero`
- **Posisi pemasangan:** Di dalam `<main id="main-content">` pada `<section>` paling atas.
- **KODE SAAT INI (`<h1>` asli dari file):**
```html
<h1 data-i18n="det_h1">Ringkasan &amp; Spesifikasi Unit</h1>
```
- **KODE SAAT INI (gambar utama asli dari file):**
```html
<img id="pd-img" src="../assets/images/01-estate-hero.jpg" alt="Ciumbuleuit Pavilion House">
```
- **KODE PENGGANTI:** Pertahankan tepat **satu `<h1>`** per halaman. Ganti teks di antara tag `<h1>` / `<span>` (dan key `data-i18n` pasangannya di `translations.js`). Untuk gambar, ganti file di `assets/images/` dan perbarui atribut `alt` serta key `img_*_alt` di `translations.js`.
- **Pemeriksaan:** Pastikan hanya ada 1 `<h1>` dan gambar hero tampil tajam tanpa distorsi.

#### 8. Breadcrumb Navigasi
- **Lokasi file:** `pages/detail-properti.html`
- **Cari (`Ctrl+F`):** `class="breadcrumb"`
- **Posisi pemasangan:** Di bagian atas `<section class="page-hero">`.
- **KODE SAAT INI (asli dari file):**
```html
<nav class="breadcrumb" aria-label="Breadcrumb">
          <a href="../index.html" data-i18n="bc_home">Beranda</a>
          <span aria-hidden="true">/</span>
          <a href="katalog.html" data-i18n="nav_catalog">Katalog</a>
          <span aria-hidden="true">/</span>
          <span data-i18n="nav_detail">Detail</span>
        </nav>
```
- **Yang boleh diubah:** Teks label breadcrumb jika mengganti nama halaman (selaraskan dengan `translations.js`).
- **Yang tidak boleh diubah:** Struktur `aria-label="Breadcrumb"` dan link relatif `../index.html`.
- **Pemeriksaan:** Klik link **Beranda** pada breadcrumb untuk memastikan navigasi kembali ke `index.html`.
### Halaman: `pages/proyek.html` (Proyek & Kawasan)
**Tujuan:** Ganti metadata daftar proyek & progres.

#### 1. `<title>`
- **Lokasi file:** `pages/proyek.html`
- **Cari (`Ctrl+F`):** `<title>`
- **Posisi pemasangan:** Di dalam `<head>`, tepat setelah `<meta name="viewport">`.
- **KODE SAAT INI (asli dari file):**
```html
<title>Proyek &amp; Kawasan — KotaKita Realty | Konsep &amp; Progres</title>
```
- **KODE PENGGANTI (contoh — ganti sesuai brand/domain asli):**
```html
<title>Proyek & Kawasan — Nama Bisnis Properti Anda | Kota Anda</title>
```
- **Yang boleh diubah:** Teks di antara `<title>` dan `</title>` (sertakan juga di `translations.js` key `meta_*_title`).
- **Yang tidak boleh diubah:** Nama tag `<title>` dan `</title>`.
- **Pemeriksaan:** Buka file di browser, cek judul tab browser serta pastikan `translations.js` tidak menimpanya dengan judul demo.

#### 2. `<meta name="description">`, `robots`, & `<link rel="canonical">`
- **Lokasi file:** `pages/proyek.html`
- **Cari (`Ctrl+F`):** `name="description"`
- **Posisi pemasangan:** Di dalam `<head>`, tepat di bawah `<title>`.
- **KODE SAAT INI (asli dari file):**
```html
<meta name="description" content="Daftar pengembangan kawasan hunian biophilic, konsep lingkungan hijau, dan progres pembangunan proyek KotaKita Realty.">
  <meta name="robots" content="index, follow">
  <link rel="canonical" href="https://kotakitarealty-demo.example/pages/proyek.html">
```
- **KODE PENGGANTI (contoh):**
```html
<meta name="description" content="Ringkasan akurat halaman Proyek & Kawasan perusahaan properti Anda (140–160 karakter).">
  <meta name="robots" content="index, follow">
  <link rel="canonical" href="https://domainanda.com/pages/proyek.html">
```
- **Yang boleh diubah:** Isi atribut `content` dan `href` domain asli. (Juga perbarui `meta_*_desc` di `translations.js`.)
- **Yang tidak boleh diubah:** Struktur atribut `name="description"`, `name="robots"`, `rel="canonical"`.
- **Pemeriksaan:** View Source (`Ctrl+U`) dan pastikan URL canonical mengarah ke domain produksi HTTPS.

#### 3. Blok Open Graph (Facebook / WhatsApp Share Card)
- **Lokasi file:** `pages/proyek.html`
- **Cari (`Ctrl+F`):** `property="og:type"`
- **Posisi pemasangan:** Di dalam `<head>`, di bawah `<link rel="canonical">`.
- **KODE SAAT INI (asli dari file):**
```html
<meta property="og:type" content="website">
  <meta property="og:locale" content="id_ID">
  <meta property="og:site_name" content="KotaKita Realty">
  <meta property="og:title" content="Proyek &amp; Kawasan — KotaKita Realty | Konsep &amp; Progres">
  <meta property="og:description" content="Daftar pengembangan kawasan hunian biophilic, konsep lingkungan hijau, dan progres pembangunan proyek KotaKita Realty.">
  <meta property="og:url" content="https://kotakitarealty-demo.example/pages/proyek.html">
  <meta property="og:image" content="https://kotakitarealty-demo.example/assets/images/06-garden-residence.jpg">
```
- **KODE PENGGANTI (contoh):**
```html
<meta property="og:type" content="website">
<meta property="og:locale" content="id_ID">
<meta property="og:site_name" content="Nama Bisnis Properti Anda">
<meta property="og:title" content="Proyek & Kawasan — Nama Bisnis Properti Anda">
<meta property="og:description" content="Deskripsi singkat untuk pratinjau WhatsApp/Facebook.">
<meta property="og:url" content="https://domainanda.com/pages/proyek.html">
<meta property="og:image" content="https://domainanda.com/assets/images/01-estate-hero.jpg">
```
- **Yang boleh diubah:** `og:site_name`, `og:title`, `og:description`, `og:url`, `og:image`.
- **Yang tidak boleh diubah:** Nama atribut `property="og:*"`.
- **Pemeriksaan:** Uji link di Open Graph Debugger / pratinjau WhatsApp setelah domain live.

#### 4. Blok Twitter Card
- **Lokasi file:** `pages/proyek.html`
- **Cari (`Ctrl+F`):** `name="twitter:card"`
- **Posisi pemasangan:** Di dalam `<head>`, tepat setelah `og:image`.
- **KODE SAAT INI (asli dari file):**
```html
<meta name="twitter:card" content="summary_large_image">
  <meta name="twitter:title" content="Proyek &amp; Kawasan — KotaKita Realty | Konsep &amp; Progres">
  <meta name="twitter:description" content="Daftar pengembangan kawasan hunian biophilic, konsep lingkungan hijau, dan progres pembangunan proyek KotaKita Realty.">
  <meta name="twitter:image" content="https://kotakitarealty-demo.example/assets/images/06-garden-residence.jpg">
```
- **KODE PENGGANTI (contoh):**
```html
<meta name="twitter:card" content="summary_large_image">
<meta name="twitter:title" content="Proyek & Kawasan — Nama Bisnis Properti Anda">
<meta name="twitter:description" content="Deskripsi singkat kartu pratinjau Twitter/X.">
<meta name="twitter:image" content="https://domainanda.com/assets/images/01-estate-hero.jpg">
```
- **Yang boleh diubah:** `twitter:title`, `twitter:description`, `twitter:image`.
- **Yang tidak boleh diubah:** `name="twitter:card"` (`summary_large_image`).
- **Pemeriksaan:** Pastikan URL `twitter:image` dapat diakses publik (HTTP 200).

#### 5. Favicon
- **Lokasi file:** `pages/proyek.html`
- **Cari (`Ctrl+F`):** `rel="icon"`
- **Posisi pemasangan:** Di dalam `<head>`, sebelum Google Fonts.
- **KODE SAAT INI (asli dari file):**
```html
<link rel="icon" type="image/svg+xml" href="../favicon.svg">
```
- **KODE PENGGANTI (bila mengganti ikon):**
```html
<link rel="icon" type="image/svg+xml" href="../favicon.svg">
```
- **Yang boleh diubah:** Isi file `favicon.svg` atau path `href`.
- **Yang tidak boleh diubah:** Path relatif `../` pada halaman di dalam folder `pages/`.
- **Pemeriksaan:** Reload halaman dan pastikan ikon tab browser tampil jelas.

#### 6. Data Terstruktur JSON-LD
- **Lokasi file:** `pages/proyek.html`
- **Cari (`Ctrl+F`):** `application/ld+json`
- **Posisi pemasangan:** Baris terakhir di dalam `<head>` sebelum `</head>`.
- **KODE SAAT INI (asli dari file):**
```html
<script type="application/ld+json">
{
  "@context": "https://schema.org",
  "@type": "BreadcrumbList",
  "itemListElement": [
    {
      "@type": "ListItem",
      "position": 1,
      "name": "Beranda",
      "item": "https://kotakitarealty-demo.example/"
    },
    {
      "@type": "ListItem",
      "position": 2,
      "name": "Proyek & Kawasan",
      "item": "https://kotakitarealty-demo.example/pages/proyek.html"
    }
  ]
}
  </script>
```
- **KODE PENGGANTI:** Ganti seluruh nilai `"https://kotakitarealty-demo.example"`, `"KotaKita Realty"`, telepon, email, dan alamat di dalam JSON dengan data resmi perusahaan Anda tanpa menghapus tanda koma/kutip JSON.
- **Yang boleh diubah:** Nilai string (`name`, `url`, `telephone`, `email`, `image`, `address`, `description`).
- **Yang tidak boleh diubah:** `@context`, `@type`, tanda kurung kurawal `{}` / siku `[]`, dan sintaks JSON.
- **Pemeriksaan:** Validasi blok JSON-LD melalui Rich Results Test setelah tayang.

#### 7. Heading Utama (`<h1>`) & Gambar Hero (`<img>` + `alt`)
- **Lokasi file:** `pages/proyek.html`
- **Cari (`Ctrl+F`):** `<h1` dan `hero`
- **Posisi pemasangan:** Di dalam `<main id="main-content">` pada `<section>` paling atas.
- **KODE SAAT INI (`<h1>` asli dari file):**
```html
<h1 data-i18n="prj_h1">Pengembangan Bernuansa Hijau</h1>
```
- **KODE SAAT INI (gambar utama asli dari file):**
```html
<div class="page-hero-arch">
          <img src="../assets/images/06-garden-residence.jpg" alt="Rumah kaca modern putih dikelilingi tanaman hijau dan kolam tepi" data-i18n-alt="img_06_alt">
        </div>
```
- **KODE PENGGANTI:** Pertahankan tepat **satu `<h1>`** per halaman. Ganti teks di antara tag `<h1>` / `<span>` (dan key `data-i18n` pasangannya di `translations.js`). Untuk gambar, ganti file di `assets/images/` dan perbarui atribut `alt` serta key `img_*_alt` di `translations.js`.
- **Pemeriksaan:** Pastikan hanya ada 1 `<h1>` dan gambar hero tampil tajam tanpa distorsi.

#### 8. Breadcrumb Navigasi
- **Lokasi file:** `pages/proyek.html`
- **Cari (`Ctrl+F`):** `class="breadcrumb"`
- **Posisi pemasangan:** Di bagian atas `<section class="page-hero">`.
- **KODE SAAT INI (asli dari file):**
```html
<nav class="breadcrumb" aria-label="Breadcrumb">
        <a href="../index.html" data-i18n="bc_home">Beranda</a>
        <span aria-hidden="true">/</span>
        <span data-i18n="nav_projects">Proyek</span>
      </nav>
```
- **Yang boleh diubah:** Teks label breadcrumb jika mengganti nama halaman (selaraskan dengan `translations.js`).
- **Yang tidak boleh diubah:** Struktur `aria-label="Breadcrumb"` dan link relatif `../index.html`.
- **Pemeriksaan:** Klik link **Beranda** pada breadcrumb untuk memastikan navigasi kembali ke `index.html`.
### Halaman: `pages/tipe-unit.html` (Tipe Unit & Denah)
**Tujuan:** Ganti metadata tipe unit & skematik denah.

#### 1. `<title>`
- **Lokasi file:** `pages/tipe-unit.html`
- **Cari (`Ctrl+F`):** `<title>`
- **Posisi pemasangan:** Di dalam `<head>`, tepat setelah `<meta name="viewport">`.
- **KODE SAAT INI (asli dari file):**
```html
<title>Tipe Unit &amp; Denah — KotaKita Realty | Layout &amp; Perbandingan</title>
```
- **KODE PENGGANTI (contoh — ganti sesuai brand/domain asli):**
```html
<title>Tipe Unit & Denah — Nama Bisnis Properti Anda | Kota Anda</title>
```
- **Yang boleh diubah:** Teks di antara `<title>` dan `</title>` (sertakan juga di `translations.js` key `meta_*_title`).
- **Yang tidak boleh diubah:** Nama tag `<title>` dan `</title>`.
- **Pemeriksaan:** Buka file di browser, cek judul tab browser serta pastikan `translations.js` tidak menimpanya dengan judul demo.

#### 2. `<meta name="description">`, `robots`, & `<link rel="canonical">`
- **Lokasi file:** `pages/tipe-unit.html`
- **Cari (`Ctrl+F`):** `name="description"`
- **Posisi pemasangan:** Di dalam `<head>`, tepat di bawah `<title>`.
- **KODE SAAT INI (asli dari file):**
```html
<meta name="description" content="Pilihan tipe unit, ilustrasi skematik denah, luas bangunan, serta tabel perbandingan spesifikasi hunian.">
  <meta name="robots" content="index, follow">
  <link rel="canonical" href="https://kotakitarealty-demo.example/pages/tipe-unit.html">
```
- **KODE PENGGANTI (contoh):**
```html
<meta name="description" content="Ringkasan akurat halaman Tipe Unit & Denah perusahaan properti Anda (140–160 karakter).">
  <meta name="robots" content="index, follow">
  <link rel="canonical" href="https://domainanda.com/pages/tipe-unit.html">
```
- **Yang boleh diubah:** Isi atribut `content` dan `href` domain asli. (Juga perbarui `meta_*_desc` di `translations.js`.)
- **Yang tidak boleh diubah:** Struktur atribut `name="description"`, `name="robots"`, `rel="canonical"`.
- **Pemeriksaan:** View Source (`Ctrl+U`) dan pastikan URL canonical mengarah ke domain produksi HTTPS.

#### 3. Blok Open Graph (Facebook / WhatsApp Share Card)
- **Lokasi file:** `pages/tipe-unit.html`
- **Cari (`Ctrl+F`):** `property="og:type"`
- **Posisi pemasangan:** Di dalam `<head>`, di bawah `<link rel="canonical">`.
- **KODE SAAT INI (asli dari file):**
```html
<meta property="og:type" content="website">
  <meta property="og:locale" content="id_ID">
  <meta property="og:site_name" content="KotaKita Realty">
  <meta property="og:title" content="Tipe Unit &amp; Denah — KotaKita Realty | Layout &amp; Perbandingan">
  <meta property="og:description" content="Pilihan tipe unit, ilustrasi skematik denah, luas bangunan, serta tabel perbandingan spesifikasi hunian.">
  <meta property="og:url" content="https://kotakitarealty-demo.example/pages/tipe-unit.html">
  <meta property="og:image" content="https://kotakitarealty-demo.example/assets/images/07-penthouse-apartment.jpg">
```
- **KODE PENGGANTI (contoh):**
```html
<meta property="og:type" content="website">
<meta property="og:locale" content="id_ID">
<meta property="og:site_name" content="Nama Bisnis Properti Anda">
<meta property="og:title" content="Tipe Unit & Denah — Nama Bisnis Properti Anda">
<meta property="og:description" content="Deskripsi singkat untuk pratinjau WhatsApp/Facebook.">
<meta property="og:url" content="https://domainanda.com/pages/tipe-unit.html">
<meta property="og:image" content="https://domainanda.com/assets/images/01-estate-hero.jpg">
```
- **Yang boleh diubah:** `og:site_name`, `og:title`, `og:description`, `og:url`, `og:image`.
- **Yang tidak boleh diubah:** Nama atribut `property="og:*"`.
- **Pemeriksaan:** Uji link di Open Graph Debugger / pratinjau WhatsApp setelah domain live.

#### 4. Blok Twitter Card
- **Lokasi file:** `pages/tipe-unit.html`
- **Cari (`Ctrl+F`):** `name="twitter:card"`
- **Posisi pemasangan:** Di dalam `<head>`, tepat setelah `og:image`.
- **KODE SAAT INI (asli dari file):**
```html
<meta name="twitter:card" content="summary_large_image">
  <meta name="twitter:title" content="Tipe Unit &amp; Denah — KotaKita Realty | Layout &amp; Perbandingan">
  <meta name="twitter:description" content="Pilihan tipe unit, ilustrasi skematik denah, luas bangunan, serta tabel perbandingan spesifikasi hunian.">
  <meta name="twitter:image" content="https://kotakitarealty-demo.example/assets/images/07-penthouse-apartment.jpg">
```
- **KODE PENGGANTI (contoh):**
```html
<meta name="twitter:card" content="summary_large_image">
<meta name="twitter:title" content="Tipe Unit & Denah — Nama Bisnis Properti Anda">
<meta name="twitter:description" content="Deskripsi singkat kartu pratinjau Twitter/X.">
<meta name="twitter:image" content="https://domainanda.com/assets/images/01-estate-hero.jpg">
```
- **Yang boleh diubah:** `twitter:title`, `twitter:description`, `twitter:image`.
- **Yang tidak boleh diubah:** `name="twitter:card"` (`summary_large_image`).
- **Pemeriksaan:** Pastikan URL `twitter:image` dapat diakses publik (HTTP 200).

#### 5. Favicon
- **Lokasi file:** `pages/tipe-unit.html`
- **Cari (`Ctrl+F`):** `rel="icon"`
- **Posisi pemasangan:** Di dalam `<head>`, sebelum Google Fonts.
- **KODE SAAT INI (asli dari file):**
```html
<link rel="icon" type="image/svg+xml" href="../favicon.svg">
```
- **KODE PENGGANTI (bila mengganti ikon):**
```html
<link rel="icon" type="image/svg+xml" href="../favicon.svg">
```
- **Yang boleh diubah:** Isi file `favicon.svg` atau path `href`.
- **Yang tidak boleh diubah:** Path relatif `../` pada halaman di dalam folder `pages/`.
- **Pemeriksaan:** Reload halaman dan pastikan ikon tab browser tampil jelas.

#### 6. Data Terstruktur JSON-LD
- **Lokasi file:** `pages/tipe-unit.html`
- **Cari (`Ctrl+F`):** `application/ld+json`
- **Posisi pemasangan:** Baris terakhir di dalam `<head>` sebelum `</head>`.
- **KODE SAAT INI (asli dari file):**
```html
<script type="application/ld+json">
{
  "@context": "https://schema.org",
  "@type": "BreadcrumbList",
  "itemListElement": [
    {
      "@type": "ListItem",
      "position": 1,
      "name": "Beranda",
      "item": "https://kotakitarealty-demo.example/"
    },
    {
      "@type": "ListItem",
      "position": 2,
      "name": "Tipe Unit & Denah",
      "item": "https://kotakitarealty-demo.example/pages/tipe-unit.html"
    }
  ]
}
  </script>
```
- **KODE PENGGANTI:** Ganti seluruh nilai `"https://kotakitarealty-demo.example"`, `"KotaKita Realty"`, telepon, email, dan alamat di dalam JSON dengan data resmi perusahaan Anda tanpa menghapus tanda koma/kutip JSON.
- **Yang boleh diubah:** Nilai string (`name`, `url`, `telephone`, `email`, `image`, `address`, `description`).
- **Yang tidak boleh diubah:** `@context`, `@type`, tanda kurung kurawal `{}` / siku `[]`, dan sintaks JSON.
- **Pemeriksaan:** Validasi blok JSON-LD melalui Rich Results Test setelah tayang.

#### 7. Heading Utama (`<h1>`) & Gambar Hero (`<img>` + `alt`)
- **Lokasi file:** `pages/tipe-unit.html`
- **Cari (`Ctrl+F`):** `<h1` dan `hero`
- **Posisi pemasangan:** Di dalam `<main id="main-content">` pada `<section>` paling atas.
- **KODE SAAT INI (`<h1>` asli dari file):**
```html
<h1 data-i18n="uni_h1">Layout Terukur untuk Kenyamanan Harian</h1>
```
- **KODE SAAT INI (gambar utama asli dari file):**
```html
<div class="page-hero-arch">
          <img src="../assets/images/07-penthouse-apartment.jpg" alt="Ruang makan apartemen luas dengan dinding beton arsitektural dan tangga baja" data-i18n-alt="img_07_alt">
        </div>
```
- **KODE PENGGANTI:** Pertahankan tepat **satu `<h1>`** per halaman. Ganti teks di antara tag `<h1>` / `<span>` (dan key `data-i18n` pasangannya di `translations.js`). Untuk gambar, ganti file di `assets/images/` dan perbarui atribut `alt` serta key `img_*_alt` di `translations.js`.
- **Pemeriksaan:** Pastikan hanya ada 1 `<h1>` dan gambar hero tampil tajam tanpa distorsi.

#### 8. Breadcrumb Navigasi
- **Lokasi file:** `pages/tipe-unit.html`
- **Cari (`Ctrl+F`):** `class="breadcrumb"`
- **Posisi pemasangan:** Di bagian atas `<section class="page-hero">`.
- **KODE SAAT INI (asli dari file):**
```html
<nav class="breadcrumb" aria-label="Breadcrumb">
        <a href="../index.html" data-i18n="bc_home">Beranda</a>
        <span aria-hidden="true">/</span>
        <span data-i18n="nav_units">Denah</span>
      </nav>
```
- **Yang boleh diubah:** Teks label breadcrumb jika mengganti nama halaman (selaraskan dengan `translations.js`).
- **Yang tidak boleh diubah:** Struktur `aria-label="Breadcrumb"` dan link relatif `../index.html`.
- **Pemeriksaan:** Klik link **Beranda** pada breadcrumb untuk memastikan navigasi kembali ke `index.html`.
### Halaman: `pages/fasilitas.html` (Fasilitas & Lingkungan)
**Tujuan:** Ganti metadata fasilitas kawasan.

#### 1. `<title>`
- **Lokasi file:** `pages/fasilitas.html`
- **Cari (`Ctrl+F`):** `<title>`
- **Posisi pemasangan:** Di dalam `<head>`, tepat setelah `<meta name="viewport">`.
- **KODE SAAT INI (asli dari file):**
```html
<title>Fasilitas &amp; Lingkungan — KotaKita Realty | Kawasan &amp; Akses</title>
```
- **KODE PENGGANTI (contoh — ganti sesuai brand/domain asli):**
```html
<title>Fasilitas & Lingkungan — Nama Bisnis Properti Anda | Kota Anda</title>
```
- **Yang boleh diubah:** Teks di antara `<title>` dan `</title>` (sertakan juga di `translations.js` key `meta_*_title`).
- **Yang tidak boleh diubah:** Nama tag `<title>` dan `</title>`.
- **Pemeriksaan:** Buka file di browser, cek judul tab browser serta pastikan `translations.js` tidak menimpanya dengan judul demo.

#### 2. `<meta name="description">`, `robots`, & `<link rel="canonical">`
- **Lokasi file:** `pages/fasilitas.html`
- **Cari (`Ctrl+F`):** `name="description"`
- **Posisi pemasangan:** Di dalam `<head>`, tepat di bawah `<title>`.
- **KODE SAAT INI (asli dari file):**
```html
<meta name="description" content="Fasilitas clubhouse, taman botani, keamanan satu gerbang, serta kedekatan fasilitas pendidikan, kesehatan, dan rekreasi.">
  <meta name="robots" content="index, follow">
  <link rel="canonical" href="https://kotakitarealty-demo.example/pages/fasilitas.html">
```
- **KODE PENGGANTI (contoh):**
```html
<meta name="description" content="Ringkasan akurat halaman Fasilitas & Lingkungan perusahaan properti Anda (140–160 karakter).">
  <meta name="robots" content="index, follow">
  <link rel="canonical" href="https://domainanda.com/pages/fasilitas.html">
```
- **Yang boleh diubah:** Isi atribut `content` dan `href` domain asli. (Juga perbarui `meta_*_desc` di `translations.js`.)
- **Yang tidak boleh diubah:** Struktur atribut `name="description"`, `name="robots"`, `rel="canonical"`.
- **Pemeriksaan:** View Source (`Ctrl+U`) dan pastikan URL canonical mengarah ke domain produksi HTTPS.

#### 3. Blok Open Graph (Facebook / WhatsApp Share Card)
- **Lokasi file:** `pages/fasilitas.html`
- **Cari (`Ctrl+F`):** `property="og:type"`
- **Posisi pemasangan:** Di dalam `<head>`, di bawah `<link rel="canonical">`.
- **KODE SAAT INI (asli dari file):**
```html
<meta property="og:type" content="website">
  <meta property="og:locale" content="id_ID">
  <meta property="og:site_name" content="KotaKita Realty">
  <meta property="og:title" content="Fasilitas &amp; Lingkungan — KotaKita Realty | Kawasan &amp; Akses">
  <meta property="og:description" content="Fasilitas clubhouse, taman botani, keamanan satu gerbang, serta kedekatan fasilitas pendidikan, kesehatan, dan rekreasi.">
  <meta property="og:url" content="https://kotakitarealty-demo.example/pages/fasilitas.html">
  <meta property="og:image" content="https://kotakitarealty-demo.example/assets/images/11-clubhouse-pool.jpg">
```
- **KODE PENGGANTI (contoh):**
```html
<meta property="og:type" content="website">
<meta property="og:locale" content="id_ID">
<meta property="og:site_name" content="Nama Bisnis Properti Anda">
<meta property="og:title" content="Fasilitas & Lingkungan — Nama Bisnis Properti Anda">
<meta property="og:description" content="Deskripsi singkat untuk pratinjau WhatsApp/Facebook.">
<meta property="og:url" content="https://domainanda.com/pages/fasilitas.html">
<meta property="og:image" content="https://domainanda.com/assets/images/01-estate-hero.jpg">
```
- **Yang boleh diubah:** `og:site_name`, `og:title`, `og:description`, `og:url`, `og:image`.
- **Yang tidak boleh diubah:** Nama atribut `property="og:*"`.
- **Pemeriksaan:** Uji link di Open Graph Debugger / pratinjau WhatsApp setelah domain live.

#### 4. Blok Twitter Card
- **Lokasi file:** `pages/fasilitas.html`
- **Cari (`Ctrl+F`):** `name="twitter:card"`
- **Posisi pemasangan:** Di dalam `<head>`, tepat setelah `og:image`.
- **KODE SAAT INI (asli dari file):**
```html
<meta name="twitter:card" content="summary_large_image">
  <meta name="twitter:title" content="Fasilitas &amp; Lingkungan — KotaKita Realty | Kawasan &amp; Akses">
  <meta name="twitter:description" content="Fasilitas clubhouse, taman botani, keamanan satu gerbang, serta kedekatan fasilitas pendidikan, kesehatan, dan rekreasi.">
  <meta name="twitter:image" content="https://kotakitarealty-demo.example/assets/images/11-clubhouse-pool.jpg">
```
- **KODE PENGGANTI (contoh):**
```html
<meta name="twitter:card" content="summary_large_image">
<meta name="twitter:title" content="Fasilitas & Lingkungan — Nama Bisnis Properti Anda">
<meta name="twitter:description" content="Deskripsi singkat kartu pratinjau Twitter/X.">
<meta name="twitter:image" content="https://domainanda.com/assets/images/01-estate-hero.jpg">
```
- **Yang boleh diubah:** `twitter:title`, `twitter:description`, `twitter:image`.
- **Yang tidak boleh diubah:** `name="twitter:card"` (`summary_large_image`).
- **Pemeriksaan:** Pastikan URL `twitter:image` dapat diakses publik (HTTP 200).

#### 5. Favicon
- **Lokasi file:** `pages/fasilitas.html`
- **Cari (`Ctrl+F`):** `rel="icon"`
- **Posisi pemasangan:** Di dalam `<head>`, sebelum Google Fonts.
- **KODE SAAT INI (asli dari file):**
```html
<link rel="icon" type="image/svg+xml" href="../favicon.svg">
```
- **KODE PENGGANTI (bila mengganti ikon):**
```html
<link rel="icon" type="image/svg+xml" href="../favicon.svg">
```
- **Yang boleh diubah:** Isi file `favicon.svg` atau path `href`.
- **Yang tidak boleh diubah:** Path relatif `../` pada halaman di dalam folder `pages/`.
- **Pemeriksaan:** Reload halaman dan pastikan ikon tab browser tampil jelas.

#### 6. Data Terstruktur JSON-LD
- **Lokasi file:** `pages/fasilitas.html`
- **Cari (`Ctrl+F`):** `application/ld+json`
- **Posisi pemasangan:** Baris terakhir di dalam `<head>` sebelum `</head>`.
- **KODE SAAT INI (asli dari file):**
```html
<script type="application/ld+json">
{
  "@context": "https://schema.org",
  "@type": "BreadcrumbList",
  "itemListElement": [
    {
      "@type": "ListItem",
      "position": 1,
      "name": "Beranda",
      "item": "https://kotakitarealty-demo.example/"
    },
    {
      "@type": "ListItem",
      "position": 2,
      "name": "Fasilitas & Lingkungan",
      "item": "https://kotakitarealty-demo.example/pages/fasilitas.html"
    }
  ]
}
  </script>
```
- **KODE PENGGANTI:** Ganti seluruh nilai `"https://kotakitarealty-demo.example"`, `"KotaKita Realty"`, telepon, email, dan alamat di dalam JSON dengan data resmi perusahaan Anda tanpa menghapus tanda koma/kutip JSON.
- **Yang boleh diubah:** Nilai string (`name`, `url`, `telephone`, `email`, `image`, `address`, `description`).
- **Yang tidak boleh diubah:** `@context`, `@type`, tanda kurung kurawal `{}` / siku `[]`, dan sintaks JSON.
- **Pemeriksaan:** Validasi blok JSON-LD melalui Rich Results Test setelah tayang.

#### 7. Heading Utama (`<h1>`) & Gambar Hero (`<img>` + `alt`)
- **Lokasi file:** `pages/fasilitas.html`
- **Cari (`Ctrl+F`):** `<h1` dan `hero`
- **Posisi pemasangan:** Di dalam `<main id="main-content">` pada `<section>` paling atas.
- **KODE SAAT INI (`<h1>` asli dari file):**
```html
<h1 data-i18n="fac_h1">Ekosistem Kawasan yang Tenang</h1>
```
- **KODE SAAT INI (gambar utama asli dari file):**
```html
<div class="page-hero-arch">
          <img src="../assets/images/11-clubhouse-pool.jpg" alt="Clubhouse modern beratap panel kayu menghadap kolam renang biru tenang" data-i18n-alt="img_11_alt">
        </div>
```
- **KODE PENGGANTI:** Pertahankan tepat **satu `<h1>`** per halaman. Ganti teks di antara tag `<h1>` / `<span>` (dan key `data-i18n` pasangannya di `translations.js`). Untuk gambar, ganti file di `assets/images/` dan perbarui atribut `alt` serta key `img_*_alt` di `translations.js`.
- **Pemeriksaan:** Pastikan hanya ada 1 `<h1>` dan gambar hero tampil tajam tanpa distorsi.

#### 8. Breadcrumb Navigasi
- **Lokasi file:** `pages/fasilitas.html`
- **Cari (`Ctrl+F`):** `class="breadcrumb"`
- **Posisi pemasangan:** Di bagian atas `<section class="page-hero">`.
- **KODE SAAT INI (asli dari file):**
```html
<nav class="breadcrumb" aria-label="Breadcrumb">
        <a href="../index.html" data-i18n="bc_home">Beranda</a>
        <span aria-hidden="true">/</span>
        <span data-i18n="nav_facilities">Fasilitas</span>
      </nav>
```
- **Yang boleh diubah:** Teks label breadcrumb jika mengganti nama halaman (selaraskan dengan `translations.js`).
- **Yang tidak boleh diubah:** Struktur `aria-label="Breadcrumb"` dan link relatif `../index.html`.
- **Pemeriksaan:** Klik link **Beranda** pada breadcrumb untuk memastikan navigasi kembali ke `index.html`.
### Halaman: `pages/skema.html` (Skema Pembelian & KPR)
**Tujuan:** Ganti metadata skema & kalkulator KPR.

#### 1. `<title>`
- **Lokasi file:** `pages/skema.html`
- **Cari (`Ctrl+F`):** `<title>`
- **Posisi pemasangan:** Di dalam `<head>`, tepat setelah `<meta name="viewport">`.
- **KODE SAAT INI (asli dari file):**
```html
<title>Skema Pembelian &amp; Kalkulator KPR — KotaKita Realty</title>
```
- **KODE PENGGANTI (contoh — ganti sesuai brand/domain asli):**
```html
<title>Skema Pembelian & KPR — Nama Bisnis Properti Anda | Kota Anda</title>
```
- **Yang boleh diubah:** Teks di antara `<title>` dan `</title>` (sertakan juga di `translations.js` key `meta_*_title`).
- **Yang tidak boleh diubah:** Nama tag `<title>` dan `</title>`.
- **Pemeriksaan:** Buka file di browser, cek judul tab browser serta pastikan `translations.js` tidak menimpanya dengan judul demo.

#### 2. `<meta name="description">`, `robots`, & `<link rel="canonical">`
- **Lokasi file:** `pages/skema.html`
- **Cari (`Ctrl+F`):** `name="description"`
- **Posisi pemasangan:** Di dalam `<head>`, tepat di bawah `<title>`.
- **KODE SAAT INI (asli dari file):**
```html
<meta name="description" content="Pilihan skema tunai keras, tunai bertahap, dan KPR beserta simulasi cicilan bulanan interaktif dan rincian biaya.">
  <meta name="robots" content="index, follow">
  <link rel="canonical" href="https://kotakitarealty-demo.example/pages/skema.html">
```
- **KODE PENGGANTI (contoh):**
```html
<meta name="description" content="Ringkasan akurat halaman Skema Pembelian & KPR perusahaan properti Anda (140–160 karakter).">
  <meta name="robots" content="index, follow">
  <link rel="canonical" href="https://domainanda.com/pages/skema.html">
```
- **Yang boleh diubah:** Isi atribut `content` dan `href` domain asli. (Juga perbarui `meta_*_desc` di `translations.js`.)
- **Yang tidak boleh diubah:** Struktur atribut `name="description"`, `name="robots"`, `rel="canonical"`.
- **Pemeriksaan:** View Source (`Ctrl+U`) dan pastikan URL canonical mengarah ke domain produksi HTTPS.

#### 3. Blok Open Graph (Facebook / WhatsApp Share Card)
- **Lokasi file:** `pages/skema.html`
- **Cari (`Ctrl+F`):** `property="og:type"`
- **Posisi pemasangan:** Di dalam `<head>`, di bawah `<link rel="canonical">`.
- **KODE SAAT INI (asli dari file):**
```html
<meta property="og:type" content="website">
  <meta property="og:locale" content="id_ID">
  <meta property="og:site_name" content="KotaKita Realty">
  <meta property="og:title" content="Skema Pembelian &amp; Kalkulator KPR — KotaKita Realty">
  <meta property="og:description" content="Pilihan skema tunai keras, tunai bertahap, dan KPR beserta simulasi cicilan bulanan interaktif dan rincian biaya.">
  <meta property="og:url" content="https://kotakitarealty-demo.example/pages/skema.html">
  <meta property="og:image" content="https://kotakitarealty-demo.example/assets/images/05-master-bedroom.jpg">
```
- **KODE PENGGANTI (contoh):**
```html
<meta property="og:type" content="website">
<meta property="og:locale" content="id_ID">
<meta property="og:site_name" content="Nama Bisnis Properti Anda">
<meta property="og:title" content="Skema Pembelian & KPR — Nama Bisnis Properti Anda">
<meta property="og:description" content="Deskripsi singkat untuk pratinjau WhatsApp/Facebook.">
<meta property="og:url" content="https://domainanda.com/pages/skema.html">
<meta property="og:image" content="https://domainanda.com/assets/images/01-estate-hero.jpg">
```
- **Yang boleh diubah:** `og:site_name`, `og:title`, `og:description`, `og:url`, `og:image`.
- **Yang tidak boleh diubah:** Nama atribut `property="og:*"`.
- **Pemeriksaan:** Uji link di Open Graph Debugger / pratinjau WhatsApp setelah domain live.

#### 4. Blok Twitter Card
- **Lokasi file:** `pages/skema.html`
- **Cari (`Ctrl+F`):** `name="twitter:card"`
- **Posisi pemasangan:** Di dalam `<head>`, tepat setelah `og:image`.
- **KODE SAAT INI (asli dari file):**
```html
<meta name="twitter:card" content="summary_large_image">
  <meta name="twitter:title" content="Skema Pembelian &amp; Kalkulator KPR — KotaKita Realty">
  <meta name="twitter:description" content="Pilihan skema tunai keras, tunai bertahap, dan KPR beserta simulasi cicilan bulanan interaktif dan rincian biaya.">
  <meta name="twitter:image" content="https://kotakitarealty-demo.example/assets/images/05-master-bedroom.jpg">
```
- **KODE PENGGANTI (contoh):**
```html
<meta name="twitter:card" content="summary_large_image">
<meta name="twitter:title" content="Skema Pembelian & KPR — Nama Bisnis Properti Anda">
<meta name="twitter:description" content="Deskripsi singkat kartu pratinjau Twitter/X.">
<meta name="twitter:image" content="https://domainanda.com/assets/images/01-estate-hero.jpg">
```
- **Yang boleh diubah:** `twitter:title`, `twitter:description`, `twitter:image`.
- **Yang tidak boleh diubah:** `name="twitter:card"` (`summary_large_image`).
- **Pemeriksaan:** Pastikan URL `twitter:image` dapat diakses publik (HTTP 200).

#### 5. Favicon
- **Lokasi file:** `pages/skema.html`
- **Cari (`Ctrl+F`):** `rel="icon"`
- **Posisi pemasangan:** Di dalam `<head>`, sebelum Google Fonts.
- **KODE SAAT INI (asli dari file):**
```html
<link rel="icon" type="image/svg+xml" href="../favicon.svg">
```
- **KODE PENGGANTI (bila mengganti ikon):**
```html
<link rel="icon" type="image/svg+xml" href="../favicon.svg">
```
- **Yang boleh diubah:** Isi file `favicon.svg` atau path `href`.
- **Yang tidak boleh diubah:** Path relatif `../` pada halaman di dalam folder `pages/`.
- **Pemeriksaan:** Reload halaman dan pastikan ikon tab browser tampil jelas.

#### 6. Data Terstruktur JSON-LD
- **Lokasi file:** `pages/skema.html`
- **Cari (`Ctrl+F`):** `application/ld+json`
- **Posisi pemasangan:** Baris terakhir di dalam `<head>` sebelum `</head>`.
- **KODE SAAT INI (asli dari file):**
```html
<script type="application/ld+json">
{
  "@context": "https://schema.org",
  "@type": "BreadcrumbList",
  "itemListElement": [
    {
      "@type": "ListItem",
      "position": 1,
      "name": "Beranda",
      "item": "https://kotakitarealty-demo.example/"
    },
    {
      "@type": "ListItem",
      "position": 2,
      "name": "Skema Pembelian",
      "item": "https://kotakitarealty-demo.example/pages/skema.html"
    }
  ]
}
  </script>
```
- **KODE PENGGANTI:** Ganti seluruh nilai `"https://kotakitarealty-demo.example"`, `"KotaKita Realty"`, telepon, email, dan alamat di dalam JSON dengan data resmi perusahaan Anda tanpa menghapus tanda koma/kutip JSON.
- **Yang boleh diubah:** Nilai string (`name`, `url`, `telephone`, `email`, `image`, `address`, `description`).
- **Yang tidak boleh diubah:** `@context`, `@type`, tanda kurung kurawal `{}` / siku `[]`, dan sintaks JSON.
- **Pemeriksaan:** Validasi blok JSON-LD melalui Rich Results Test setelah tayang.

#### 7. Heading Utama (`<h1>`) & Gambar Hero (`<img>` + `alt`)
- **Lokasi file:** `pages/skema.html`
- **Cari (`Ctrl+F`):** `<h1` dan `hero`
- **Posisi pemasangan:** Di dalam `<main id="main-content">` pada `<section>` paling atas.
- **KODE SAAT INI (`<h1>` asli dari file):**
```html
<h1 data-i18n="sch_h1">Pilihan Transaksi yang Transparan</h1>
```
- **KODE SAAT INI (gambar utama asli dari file):**
```html
<div class="page-hero-arch">
          <img src="../assets/images/05-master-bedroom.jpg" alt="Kamar tidur utama mewah dengan lampu gantung emas dan jendela kota" data-i18n-alt="img_05_alt">
        </div>
```
- **KODE PENGGANTI:** Pertahankan tepat **satu `<h1>`** per halaman. Ganti teks di antara tag `<h1>` / `<span>` (dan key `data-i18n` pasangannya di `translations.js`). Untuk gambar, ganti file di `assets/images/` dan perbarui atribut `alt` serta key `img_*_alt` di `translations.js`.
- **Pemeriksaan:** Pastikan hanya ada 1 `<h1>` dan gambar hero tampil tajam tanpa distorsi.

#### 8. Breadcrumb Navigasi
- **Lokasi file:** `pages/skema.html`
- **Cari (`Ctrl+F`):** `class="breadcrumb"`
- **Posisi pemasangan:** Di bagian atas `<section class="page-hero">`.
- **KODE SAAT INI (asli dari file):**
```html
<nav class="breadcrumb" aria-label="Breadcrumb">
        <a href="../index.html" data-i18n="bc_home">Beranda</a>
        <span aria-hidden="true">/</span>
        <span data-i18n="nav_scheme">Pembelian</span>
      </nav>
```
- **Yang boleh diubah:** Teks label breadcrumb jika mengganti nama halaman (selaraskan dengan `translations.js`).
- **Yang tidak boleh diubah:** Struktur `aria-label="Breadcrumb"` dan link relatif `../index.html`.
- **Pemeriksaan:** Klik link **Beranda** pada breadcrumb untuk memastikan navigasi kembali ke `index.html`.
### Halaman: `pages/galeri.html` (Galeri & Visualisasi)
**Tujuan:** Ganti metadata galeri 14 foto.

#### 1. `<title>`
- **Lokasi file:** `pages/galeri.html`
- **Cari (`Ctrl+F`):** `<title>`
- **Posisi pemasangan:** Di dalam `<head>`, tepat setelah `<meta name="viewport">`.
- **KODE SAAT INI (asli dari file):**
```html
<title>Galeri &amp; Visualisasi — KotaKita Realty | 14 Foto Properti</title>
```
- **KODE PENGGANTI (contoh — ganti sesuai brand/domain asli):**
```html
<title>Galeri & Visualisasi — Nama Bisnis Properti Anda | Kota Anda</title>
```
- **Yang boleh diubah:** Teks di antara `<title>` dan `</title>` (sertakan juga di `translations.js` key `meta_*_title`).
- **Yang tidak boleh diubah:** Nama tag `<title>` dan `</title>`.
- **Pemeriksaan:** Buka file di browser, cek judul tab browser serta pastikan `translations.js` tidak menimpanya dengan judul demo.

#### 2. `<meta name="description">`, `robots`, & `<link rel="canonical">`
- **Lokasi file:** `pages/galeri.html`
- **Cari (`Ctrl+F`):** `name="description"`
- **Posisi pemasangan:** Di dalam `<head>`, tepat di bawah `<title>`.
- **KODE SAAT INI (asli dari file):**
```html
<meta name="description" content="Dokumentasi 14 foto arsitektur hunian, interior, apartemen, komersial, kavling, dan clubhouse dengan Lightbox interaktif.">
  <meta name="robots" content="index, follow">
  <link rel="canonical" href="https://kotakitarealty-demo.example/pages/galeri.html">
```
- **KODE PENGGANTI (contoh):**
```html
<meta name="description" content="Ringkasan akurat halaman Galeri & Visualisasi perusahaan properti Anda (140–160 karakter).">
  <meta name="robots" content="index, follow">
  <link rel="canonical" href="https://domainanda.com/pages/galeri.html">
```
- **Yang boleh diubah:** Isi atribut `content` dan `href` domain asli. (Juga perbarui `meta_*_desc` di `translations.js`.)
- **Yang tidak boleh diubah:** Struktur atribut `name="description"`, `name="robots"`, `rel="canonical"`.
- **Pemeriksaan:** View Source (`Ctrl+U`) dan pastikan URL canonical mengarah ke domain produksi HTTPS.

#### 3. Blok Open Graph (Facebook / WhatsApp Share Card)
- **Lokasi file:** `pages/galeri.html`
- **Cari (`Ctrl+F`):** `property="og:type"`
- **Posisi pemasangan:** Di dalam `<head>`, di bawah `<link rel="canonical">`.
- **KODE SAAT INI (asli dari file):**
```html
<meta property="og:type" content="website">
  <meta property="og:locale" content="id_ID">
  <meta property="og:site_name" content="KotaKita Realty">
  <meta property="og:title" content="Galeri &amp; Visualisasi — KotaKita Realty | 14 Foto Properti">
  <meta property="og:description" content="Dokumentasi 14 foto arsitektur hunian, interior, apartemen, komersial, kavling, dan clubhouse dengan Lightbox interaktif.">
  <meta property="og:url" content="https://kotakitarealty-demo.example/pages/galeri.html">
  <meta property="og:image" content="https://kotakitarealty-demo.example/assets/images/12-biophilic-lounge.jpg">
```
- **KODE PENGGANTI (contoh):**
```html
<meta property="og:type" content="website">
<meta property="og:locale" content="id_ID">
<meta property="og:site_name" content="Nama Bisnis Properti Anda">
<meta property="og:title" content="Galeri & Visualisasi — Nama Bisnis Properti Anda">
<meta property="og:description" content="Deskripsi singkat untuk pratinjau WhatsApp/Facebook.">
<meta property="og:url" content="https://domainanda.com/pages/galeri.html">
<meta property="og:image" content="https://domainanda.com/assets/images/01-estate-hero.jpg">
```
- **Yang boleh diubah:** `og:site_name`, `og:title`, `og:description`, `og:url`, `og:image`.
- **Yang tidak boleh diubah:** Nama atribut `property="og:*"`.
- **Pemeriksaan:** Uji link di Open Graph Debugger / pratinjau WhatsApp setelah domain live.

#### 4. Blok Twitter Card
- **Lokasi file:** `pages/galeri.html`
- **Cari (`Ctrl+F`):** `name="twitter:card"`
- **Posisi pemasangan:** Di dalam `<head>`, tepat setelah `og:image`.
- **KODE SAAT INI (asli dari file):**
```html
<meta name="twitter:card" content="summary_large_image">
  <meta name="twitter:title" content="Galeri &amp; Visualisasi — KotaKita Realty | 14 Foto Properti">
  <meta name="twitter:description" content="Dokumentasi 14 foto arsitektur hunian, interior, apartemen, komersial, kavling, dan clubhouse dengan Lightbox interaktif.">
  <meta name="twitter:image" content="https://kotakitarealty-demo.example/assets/images/12-biophilic-lounge.jpg">
```
- **KODE PENGGANTI (contoh):**
```html
<meta name="twitter:card" content="summary_large_image">
<meta name="twitter:title" content="Galeri & Visualisasi — Nama Bisnis Properti Anda">
<meta name="twitter:description" content="Deskripsi singkat kartu pratinjau Twitter/X.">
<meta name="twitter:image" content="https://domainanda.com/assets/images/01-estate-hero.jpg">
```
- **Yang boleh diubah:** `twitter:title`, `twitter:description`, `twitter:image`.
- **Yang tidak boleh diubah:** `name="twitter:card"` (`summary_large_image`).
- **Pemeriksaan:** Pastikan URL `twitter:image` dapat diakses publik (HTTP 200).

#### 5. Favicon
- **Lokasi file:** `pages/galeri.html`
- **Cari (`Ctrl+F`):** `rel="icon"`
- **Posisi pemasangan:** Di dalam `<head>`, sebelum Google Fonts.
- **KODE SAAT INI (asli dari file):**
```html
<link rel="icon" type="image/svg+xml" href="../favicon.svg">
```
- **KODE PENGGANTI (bila mengganti ikon):**
```html
<link rel="icon" type="image/svg+xml" href="../favicon.svg">
```
- **Yang boleh diubah:** Isi file `favicon.svg` atau path `href`.
- **Yang tidak boleh diubah:** Path relatif `../` pada halaman di dalam folder `pages/`.
- **Pemeriksaan:** Reload halaman dan pastikan ikon tab browser tampil jelas.

#### 6. Data Terstruktur JSON-LD
- **Lokasi file:** `pages/galeri.html`
- **Cari (`Ctrl+F`):** `application/ld+json`
- **Posisi pemasangan:** Baris terakhir di dalam `<head>` sebelum `</head>`.
- **KODE SAAT INI (asli dari file):**
```html
<script type="application/ld+json">
{
  "@context": "https://schema.org",
  "@type": "BreadcrumbList",
  "itemListElement": [
    {
      "@type": "ListItem",
      "position": 1,
      "name": "Beranda",
      "item": "https://kotakitarealty-demo.example/"
    },
    {
      "@type": "ListItem",
      "position": 2,
      "name": "Galeri",
      "item": "https://kotakitarealty-demo.example/pages/galeri.html"
    }
  ]
}
  </script>
```
- **KODE PENGGANTI:** Ganti seluruh nilai `"https://kotakitarealty-demo.example"`, `"KotaKita Realty"`, telepon, email, dan alamat di dalam JSON dengan data resmi perusahaan Anda tanpa menghapus tanda koma/kutip JSON.
- **Yang boleh diubah:** Nilai string (`name`, `url`, `telephone`, `email`, `image`, `address`, `description`).
- **Yang tidak boleh diubah:** `@context`, `@type`, tanda kurung kurawal `{}` / siku `[]`, dan sintaks JSON.
- **Pemeriksaan:** Validasi blok JSON-LD melalui Rich Results Test setelah tayang.

#### 7. Heading Utama (`<h1>`) & Gambar Hero (`<img>` + `alt`)
- **Lokasi file:** `pages/galeri.html`
- **Cari (`Ctrl+F`):** `<h1` dan `hero`
- **Posisi pemasangan:** Di dalam `<main id="main-content">` pada `<section>` paling atas.
- **KODE SAAT INI (`<h1>` asli dari file):**
```html
<h1 data-i18n="gal_h1">14 Dokumentasi Properti KotaKita</h1>
```
- **KODE SAAT INI (gambar utama asli dari file):**
```html
<div class="page-hero-arch">
          <img src="../assets/images/12-biophilic-lounge.jpg" alt="Ruang lounge hangat penuh tanaman hijau dengan sofa kulit dan galeri dinding" data-i18n-alt="img_12_alt">
        </div>
```
- **KODE PENGGANTI:** Pertahankan tepat **satu `<h1>`** per halaman. Ganti teks di antara tag `<h1>` / `<span>` (dan key `data-i18n` pasangannya di `translations.js`). Untuk gambar, ganti file di `assets/images/` dan perbarui atribut `alt` serta key `img_*_alt` di `translations.js`.
- **Pemeriksaan:** Pastikan hanya ada 1 `<h1>` dan gambar hero tampil tajam tanpa distorsi.

#### 8. Breadcrumb Navigasi
- **Lokasi file:** `pages/galeri.html`
- **Cari (`Ctrl+F`):** `class="breadcrumb"`
- **Posisi pemasangan:** Di bagian atas `<section class="page-hero">`.
- **KODE SAAT INI (asli dari file):**
```html
<nav class="breadcrumb" aria-label="Breadcrumb">
        <a href="../index.html" data-i18n="bc_home">Beranda</a>
        <span aria-hidden="true">/</span>
        <span data-i18n="nav_gallery">Galeri</span>
      </nav>
```
- **Yang boleh diubah:** Teks label breadcrumb jika mengganti nama halaman (selaraskan dengan `translations.js`).
- **Yang tidak boleh diubah:** Struktur `aria-label="Breadcrumb"` dan link relatif `../index.html`.
- **Pemeriksaan:** Klik link **Beranda** pada breadcrumb untuk memastikan navigasi kembali ke `index.html`.
### Halaman: `pages/lokasi.html` (Lokasi & Akses)
**Tujuan:** Ganti metadata lokasi & peta.

#### 1. `<title>`
- **Lokasi file:** `pages/lokasi.html`
- **Cari (`Ctrl+F`):** `<title>`
- **Posisi pemasangan:** Di dalam `<head>`, tepat setelah `<meta name="viewport">`.
- **KODE SAAT INI (asli dari file):**
```html
<title>Lokasi &amp; Akses — KotaKita Realty | Peta &amp; Kunjungan</title>
```
- **KODE PENGGANTI (contoh — ganti sesuai brand/domain asli):**
```html
<title>Lokasi & Akses — Nama Bisnis Properti Anda | Kota Anda</title>
```
- **Yang boleh diubah:** Teks di antara `<title>` dan `</title>` (sertakan juga di `translations.js` key `meta_*_title`).
- **Yang tidak boleh diubah:** Nama tag `<title>` dan `</title>`.
- **Pemeriksaan:** Buka file di browser, cek judul tab browser serta pastikan `translations.js` tidak menimpanya dengan judul demo.

#### 2. `<meta name="description">`, `robots`, & `<link rel="canonical">`
- **Lokasi file:** `pages/lokasi.html`
- **Cari (`Ctrl+F`):** `name="description"`
- **Posisi pemasangan:** Di dalam `<head>`, tepat di bawah `<title>`.
- **KODE SAAT INI (asli dari file):**
```html
<meta name="description" content="Peta lokasi kantor pemasaran demo KotaKita Realty, akses tol, transportasi utama, dan formulir permintaan kunjungan privat.">
  <meta name="robots" content="index, follow">
  <link rel="canonical" href="https://kotakitarealty-demo.example/pages/lokasi.html">
```
- **KODE PENGGANTI (contoh):**
```html
<meta name="description" content="Ringkasan akurat halaman Lokasi & Akses perusahaan properti Anda (140–160 karakter).">
  <meta name="robots" content="index, follow">
  <link rel="canonical" href="https://domainanda.com/pages/lokasi.html">
```
- **Yang boleh diubah:** Isi atribut `content` dan `href` domain asli. (Juga perbarui `meta_*_desc` di `translations.js`.)
- **Yang tidak boleh diubah:** Struktur atribut `name="description"`, `name="robots"`, `rel="canonical"`.
- **Pemeriksaan:** View Source (`Ctrl+U`) dan pastikan URL canonical mengarah ke domain produksi HTTPS.

#### 3. Blok Open Graph (Facebook / WhatsApp Share Card)
- **Lokasi file:** `pages/lokasi.html`
- **Cari (`Ctrl+F`):** `property="og:type"`
- **Posisi pemasangan:** Di dalam `<head>`, di bawah `<link rel="canonical">`.
- **KODE SAAT INI (asli dari file):**
```html
<meta property="og:type" content="website">
  <meta property="og:locale" content="id_ID">
  <meta property="og:site_name" content="KotaKita Realty">
  <meta property="og:title" content="Lokasi &amp; Akses — KotaKita Realty | Peta &amp; Kunjungan">
  <meta property="og:description" content="Peta lokasi kantor pemasaran demo KotaKita Realty, akses tol, transportasi utama, dan formulir permintaan kunjungan privat.">
  <meta property="og:url" content="https://kotakitarealty-demo.example/pages/lokasi.html">
  <meta property="og:image" content="https://kotakitarealty-demo.example/assets/images/10-land-plot-green.jpg">
```
- **KODE PENGGANTI (contoh):**
```html
<meta property="og:type" content="website">
<meta property="og:locale" content="id_ID">
<meta property="og:site_name" content="Nama Bisnis Properti Anda">
<meta property="og:title" content="Lokasi & Akses — Nama Bisnis Properti Anda">
<meta property="og:description" content="Deskripsi singkat untuk pratinjau WhatsApp/Facebook.">
<meta property="og:url" content="https://domainanda.com/pages/lokasi.html">
<meta property="og:image" content="https://domainanda.com/assets/images/01-estate-hero.jpg">
```
- **Yang boleh diubah:** `og:site_name`, `og:title`, `og:description`, `og:url`, `og:image`.
- **Yang tidak boleh diubah:** Nama atribut `property="og:*"`.
- **Pemeriksaan:** Uji link di Open Graph Debugger / pratinjau WhatsApp setelah domain live.

#### 4. Blok Twitter Card
- **Lokasi file:** `pages/lokasi.html`
- **Cari (`Ctrl+F`):** `name="twitter:card"`
- **Posisi pemasangan:** Di dalam `<head>`, tepat setelah `og:image`.
- **KODE SAAT INI (asli dari file):**
```html
<meta name="twitter:card" content="summary_large_image">
  <meta name="twitter:title" content="Lokasi &amp; Akses — KotaKita Realty | Peta &amp; Kunjungan">
  <meta name="twitter:description" content="Peta lokasi kantor pemasaran demo KotaKita Realty, akses tol, transportasi utama, dan formulir permintaan kunjungan privat.">
  <meta name="twitter:image" content="https://kotakitarealty-demo.example/assets/images/10-land-plot-green.jpg">
```
- **KODE PENGGANTI (contoh):**
```html
<meta name="twitter:card" content="summary_large_image">
<meta name="twitter:title" content="Lokasi & Akses — Nama Bisnis Properti Anda">
<meta name="twitter:description" content="Deskripsi singkat kartu pratinjau Twitter/X.">
<meta name="twitter:image" content="https://domainanda.com/assets/images/01-estate-hero.jpg">
```
- **Yang boleh diubah:** `twitter:title`, `twitter:description`, `twitter:image`.
- **Yang tidak boleh diubah:** `name="twitter:card"` (`summary_large_image`).
- **Pemeriksaan:** Pastikan URL `twitter:image` dapat diakses publik (HTTP 200).

#### 5. Favicon
- **Lokasi file:** `pages/lokasi.html`
- **Cari (`Ctrl+F`):** `rel="icon"`
- **Posisi pemasangan:** Di dalam `<head>`, sebelum Google Fonts.
- **KODE SAAT INI (asli dari file):**
```html
<link rel="icon" type="image/svg+xml" href="../favicon.svg">
```
- **KODE PENGGANTI (bila mengganti ikon):**
```html
<link rel="icon" type="image/svg+xml" href="../favicon.svg">
```
- **Yang boleh diubah:** Isi file `favicon.svg` atau path `href`.
- **Yang tidak boleh diubah:** Path relatif `../` pada halaman di dalam folder `pages/`.
- **Pemeriksaan:** Reload halaman dan pastikan ikon tab browser tampil jelas.

#### 6. Data Terstruktur JSON-LD
- **Lokasi file:** `pages/lokasi.html`
- **Cari (`Ctrl+F`):** `application/ld+json`
- **Posisi pemasangan:** Baris terakhir di dalam `<head>` sebelum `</head>`.
- **KODE SAAT INI (asli dari file):**
```html
<script type="application/ld+json">
{
  "@context": "https://schema.org",
  "@type": "BreadcrumbList",
  "itemListElement": [
    {
      "@type": "ListItem",
      "position": 1,
      "name": "Beranda",
      "item": "https://kotakitarealty-demo.example/"
    },
    {
      "@type": "ListItem",
      "position": 2,
      "name": "Lokasi & Akses",
      "item": "https://kotakitarealty-demo.example/pages/lokasi.html"
    }
  ]
}
  </script>
```
- **KODE PENGGANTI:** Ganti seluruh nilai `"https://kotakitarealty-demo.example"`, `"KotaKita Realty"`, telepon, email, dan alamat di dalam JSON dengan data resmi perusahaan Anda tanpa menghapus tanda koma/kutip JSON.
- **Yang boleh diubah:** Nilai string (`name`, `url`, `telephone`, `email`, `image`, `address`, `description`).
- **Yang tidak boleh diubah:** `@context`, `@type`, tanda kurung kurawal `{}` / siku `[]`, dan sintaks JSON.
- **Pemeriksaan:** Validasi blok JSON-LD melalui Rich Results Test setelah tayang.

#### 7. Heading Utama (`<h1>`) & Gambar Hero (`<img>` + `alt`)
- **Lokasi file:** `pages/lokasi.html`
- **Cari (`Ctrl+F`):** `<h1` dan `hero`
- **Posisi pemasangan:** Di dalam `<main id="main-content">` pada `<section>` paling atas.
- **KODE SAAT INI (`<h1>` asli dari file):**
```html
<h1 data-i18n="loc_h1">Terhubung ke Jalur Kota & Perbukitan</h1>
```
- **KODE SAAT INI (gambar utama asli dari file):**
```html
<div class="page-hero-arch">
          <img src="../assets/images/10-land-plot-green.jpg" alt="Hamparan tanah kavling terbuka berkontur landai menghadap cahaya matahari" data-i18n-alt="img_10_alt">
        </div>
```
- **KODE PENGGANTI:** Pertahankan tepat **satu `<h1>`** per halaman. Ganti teks di antara tag `<h1>` / `<span>` (dan key `data-i18n` pasangannya di `translations.js`). Untuk gambar, ganti file di `assets/images/` dan perbarui atribut `alt` serta key `img_*_alt` di `translations.js`.
- **Pemeriksaan:** Pastikan hanya ada 1 `<h1>` dan gambar hero tampil tajam tanpa distorsi.

#### 8. Breadcrumb Navigasi
- **Lokasi file:** `pages/lokasi.html`
- **Cari (`Ctrl+F`):** `class="breadcrumb"`
- **Posisi pemasangan:** Di bagian atas `<section class="page-hero">`.
- **KODE SAAT INI (asli dari file):**
```html
<nav class="breadcrumb" aria-label="Breadcrumb">
        <a href="../index.html" data-i18n="bc_home">Beranda</a>
        <span aria-hidden="true">/</span>
        <span data-i18n="nav_location">Lokasi</span>
      </nav>
```
- **Yang boleh diubah:** Teks label breadcrumb jika mengganti nama halaman (selaraskan dengan `translations.js`).
- **Yang tidak boleh diubah:** Struktur `aria-label="Breadcrumb"` dan link relatif `../index.html`.
- **Pemeriksaan:** Klik link **Beranda** pada breadcrumb untuk memastikan navigasi kembali ke `index.html`.


---

## Bagian 5 — Disclaimer Kalkulator KPR & Denah Skematik

- Rumus kalkulator KPR pada `assets/js/main.js` menggunakan simulasi matematis **anuitas tetap** untuk ilustrasi awal saja — bukan persetujuan atau suku bunga resmi bank.
- Denah pada `pages/tipe-unit.html` adalah ilustrasi skematik SVG konseptual — ganti dengan gambar kerja resmi (PNG/JPG/SVG) dari arsitek sebelum pemasaran nyata.
