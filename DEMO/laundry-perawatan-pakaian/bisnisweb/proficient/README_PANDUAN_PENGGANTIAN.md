# Panduan Penggantian SEO, Domain & Identitas — Rapi Kembali (D059)

Seluruh potongan kode asli di bawah diekstrak secara verbatim langsung dari file produksi **Rapi Kembali** (`8` file HTML, `robots.txt`, `sitemap.xml`, dan `assets/js/translations.js`). Gunakan fitur pencarian **Ctrl+F** di editor kode (VS Code / Notepad++) agar setiap penggantian tepat posisi.

## Ringkasan File yang Wajib Disesuaikan Saat Rilis
- 8 file HTML: `index.html` dan 7 file di folder `pages/`.
- Konfigurasi global & kamus ID/EN: `assets/js/translations.js` (`window.RAPI_CONFIG` dan `RAPI_I18N.id.meta` / `RAPI_I18N.en.meta`).
- File SEO root: `robots.txt` dan `sitemap.xml`.
- Data demo default yang diganti: domain `https://rapikembali.example`, WhatsApp `6281500000590` / `+62 815-0000-0590`, email `halo@rapikembali.example`, alamat Tebet demo, dan koordinat `-6.2297,106.8473`.

---
## File: `Rapi_Kembali_WEBSITE/index.html`

### 1. Title Halaman
- **Lokasi Folder & Nama File:** `Rapi_Kembali_WEBSITE/index.html`
- **Kata Kunci Pencarian (Ctrl+F):** `<title>`
- **Posisi Pemasangan:** Ganti tepat satu baris `<title>...</title>` di dalam `<head>`.
- **Potongan Kode Asli (Verbatim):**
```html
<title>Rapi Kembali — Laundry &amp; Perawatan Pakaian Presisi di Tebet</title>
```
- **Potongan Kode Pengganti Lengkap (Contoh Domain `https://rapikembali.co.id`):**
```html
<title>Nama Bisnis Anda — Laundry &amp; Perawatan Pakaian Presisi di Tebet</title>
```
- **Boleh / Tidak Boleh Diubah:** Boleh ubah teks judul (maks. ~60 karakter). Jangan hapus tag `<title>` atau `</title>`.
- **Langkah Pemeriksaan:** Buka halaman di browser dan pastikan teks pada tab browser berubah sesuai judul baru; perbarui juga `RAPI_I18N.id.meta` & `en.meta` di `assets/js/translations.js` agar tidak tertimpa JS saat load.

### 2. Meta Description
- **Lokasi Folder & Nama File:** `Rapi_Kembali_WEBSITE/index.html`
- **Kata Kunci Pencarian (Ctrl+F):** `name="description"`
- **Posisi Pemasangan:** Ganti seluruh baris `<meta name="description" ...>` tepat di bawah `<title>`.
- **Potongan Kode Asli (Verbatim):**
```html
<meta name="description" content="Layanan laundry kiloan terpisah, setrika uap, dry clean jas, deep clean sepatu, serta antar-jemput terjadwal di Tebet, Jakarta Selatan (Demo).">
```
- **Potongan Kode Pengganti Lengkap (Contoh Domain `https://rapikembali.co.id`):**
```html
<meta name="description" content="Layanan laundry kiloan terpisah, setrika uap, dry clean jas, deep clean sepatu, serta antar-jemput terjadwal di Tebet, Jakarta Selatan.">
```
- **Boleh / Tidak Boleh Diubah:** Boleh ubah isi atribut `content="..."` (ideal 120–160 karakter). Jangan ubah `name="description"` atau menghapus tanda kutip.
- **Langkah Pemeriksaan:** Periksa lewat Inspect Element → `<head>` atau View Page Source (`Ctrl+U`) untuk memastikan `content` tampil utuh tanpa kutip ganda yang terputus.

### 3. Meta Robots & Canonical URL
- **Lokasi Folder & Nama File:** `Rapi_Kembali_WEBSITE/index.html`
- **Kata Kunci Pencarian (Ctrl+F):** `rel="canonical"`
- **Posisi Pemasangan:** Ganti kedua baris robots dan canonical tepat di bawah meta description.
- **Potongan Kode Asli (Verbatim):**
```html
<meta name="robots" content="index, follow">
  <link rel="canonical" href="https://rapikembali.example/">
```
- **Potongan Kode Pengganti Lengkap (Contoh Domain `https://rapikembali.co.id`):**
```html
<meta name="robots" content="index, follow">
  <link rel="canonical" href="https://rapikembali.co.id/">
```
- **Boleh / Tidak Boleh Diubah:** Boleh ganti domain `https://rapikembali.example` ke domain HTTPS asli. Jangan ubah `index, follow` kecuali halaman sengaja disembunyikan dari Google, dan jangan gunakan path relatif di `href` canonical.
- **Langkah Pemeriksaan:** Pastikan URL canonical diawali `https://`, mengarah tepat ke halaman ini, dan mengembalikan status HTTP 200 setelah diunggah.

### 4. Favicon
- **Lokasi Folder & Nama File:** `Rapi_Kembali_WEBSITE/index.html`
- **Kata Kunci Pencarian (Ctrl+F):** `rel="icon"`
- **Posisi Pemasangan:** Ganti baris `<link rel="icon" ...>` tepat di bawah canonical.
- **Potongan Kode Asli (Verbatim):**
```html
<link rel="icon" type="image/svg+xml" href="favicon.svg">
```
- **Potongan Kode Pengganti Lengkap (Contoh Domain `https://rapikembali.co.id`):**
```html
<link rel="icon" type="image/svg+xml" href="favicon.svg">
```
- **Boleh / Tidak Boleh Diubah:** Jika mengganti file `favicon.svg` dengan logo baru, pertahankan nama file yang sama atau sesuaikan atribut `type` (mis. `image/png` untuk `.png`) dan path relatif (`favicon.svg` di root, `../favicon.svg` di `pages/`).
- **Langkah Pemeriksaan:** Hard-refresh browser (`Ctrl+Shift+R`) dan pastikan ikon tab browser muncul tanpa error 404 di tab Network.

### 5. Open Graph (WhatsApp / Facebook Share)
- **Lokasi Folder & Nama File:** `Rapi_Kembali_WEBSITE/index.html`
- **Kata Kunci Pencarian (Ctrl+F):** `property="og:type"`
- **Posisi Pemasangan:** Ganti seluruh blok 7 baris `<meta property="og:...">` di dalam `<head>`.
- **Potongan Kode Asli (Verbatim):**
```html
<meta property="og:type" content="website">
  <meta property="og:site_name" content="Rapi Kembali">
  <meta property="og:locale" content="id_ID">
  <meta property="og:url" content="https://rapikembali.example/">
  <meta property="og:title" content="Rapi Kembali — Laundry &amp; Perawatan Pakaian Presisi di Tebet">
  <meta property="og:description" content="Layanan laundry kiloan terpisah, setrika uap, dry clean jas, deep clean sepatu, serta antar-jemput terjadwal di Tebet, Jakarta Selatan (Demo).">
  <meta property="og:image" content="https://rapikembali.example/assets/images/hero-workshop-drums.webp">
```
- **Potongan Kode Pengganti Lengkap (Contoh Domain `https://rapikembali.co.id`):**
```html
<meta property="og:type" content="website">
  <meta property="og:site_name" content="Nama Bisnis Anda">
  <meta property="og:locale" content="id_ID">
  <meta property="og:url" content="https://rapikembali.co.id/">
  <meta property="og:title" content="Nama Bisnis Anda — Laundry &amp; Perawatan Pakaian Presisi di Tebet">
  <meta property="og:description" content="Layanan laundry kiloan terpisah, setrika uap, dry clean jas, deep clean sepatu, serta antar-jemput terjadwal di Tebet, Jakarta Selatan.">
  <meta property="og:image" content="https://rapikembali.co.id/assets/images/hero-workshop-drums.webp">
```
- **Boleh / Tidak Boleh Diubah:** Boleh ubah domain, `og:site_name`, `og:title`, `og:description`, dan URL absolut `og:image`. Jangan ubah `og:type` atau memakai path gambar relatif.
- **Langkah Pemeriksaan:** Uji URL publik setelah deploy menggunakan Meta Sharing Debugger atau kirim tautan ke WhatsApp untuk memastikan pratinjau judul dan gambar muncul.

### 6. Twitter / X Card
- **Lokasi Folder & Nama File:** `Rapi_Kembali_WEBSITE/index.html`
- **Kata Kunci Pencarian (Ctrl+F):** `name="twitter:card"`
- **Posisi Pemasangan:** Ganti blok 4 baris `<meta name="twitter:...">` tepat di bawah blok Open Graph.
- **Potongan Kode Asli (Verbatim):**
```html
<meta name="twitter:card" content="summary_large_image">
  <meta name="twitter:title" content="Rapi Kembali — Laundry &amp; Perawatan Pakaian Presisi di Tebet">
  <meta name="twitter:description" content="Layanan laundry kiloan terpisah, setrika uap, dry clean jas, deep clean sepatu, serta antar-jemput terjadwal di Tebet, Jakarta Selatan (Demo).">
  <meta name="twitter:image" content="https://rapikembali.example/assets/images/hero-workshop-drums.webp">
```
- **Potongan Kode Pengganti Lengkap (Contoh Domain `https://rapikembali.co.id`):**
```html
<meta name="twitter:card" content="summary_large_image">
  <meta name="twitter:title" content="Nama Bisnis Anda — Laundry &amp; Perawatan Pakaian Presisi di Tebet">
  <meta name="twitter:description" content="Layanan laundry kiloan terpisah, setrika uap, dry clean jas, deep clean sepatu, serta antar-jemput terjadwal di Tebet, Jakarta Selatan.">
  <meta name="twitter:image" content="https://rapikembali.co.id/assets/images/hero-workshop-drums.webp">
```
- **Boleh / Tidak Boleh Diubah:** Boleh sesuaikan `twitter:title`, `twitter:description`, dan URL absolut `twitter:image`. Jangan ubah `summary_large_image` bila memakai gambar lanskap.
- **Langkah Pemeriksaan:** Pastikan `twitter:image` dapat dibuka langsung di tab baru tanpa error 404.

### 7. Structured Data Schema.org (JSON-LD)
- **Lokasi Folder & Nama File:** `Rapi_Kembali_WEBSITE/index.html`
- **Kata Kunci Pencarian (Ctrl+F):** `application/ld+json`
- **Posisi Pemasangan:** Ganti seluruh isi blok `<script type="application/ld+json"> ... </script>` sebelum `</head>`.
- **Potongan Kode Asli (Verbatim):**
```html
<script type="application/ld+json">
  {
    "@context": "https://schema.org",
    "@type": "DryCleaningOrLaundry",
    "name": "Rapi Kembali",
    "description": "Studio laundry dan perawatan pakaian dengan prinsip 1 drum 1 pelanggan di Tebet, Jakarta Selatan (data demo).",
    "url": "https://rapikembali.example/",
    "image": "https://rapikembali.example/assets/images/hero-workshop-drums.webp",
    "telephone": "+62-815-0000-0590",
    "email": "halo@rapikembali.example",
    "address": {
      "@type": "PostalAddress",
      "streetAddress": "Jl. Tebet Barat Dalam Raya No. 28, Tebet",
      "addressLocality": "Jakarta Selatan",
      "addressRegion": "DKI Jakarta",
      "postalCode": "12810",
      "addressCountry": "ID"
    },
    "geo": {
      "@type": "GeoCoordinates",
      "latitude": -6.2297,
      "longitude": 106.8473
    }
  }
  </script>
```
- **Potongan Kode Pengganti Lengkap (Contoh Domain `https://rapikembali.co.id`):**
```html
<script type="application/ld+json">
  {
    "@context": "https://schema.org",
    "@type": "DryCleaningOrLaundry",
    "name": "Rapi Kembali",
    "description": "Studio laundry dan perawatan pakaian dengan prinsip 1 drum 1 pelanggan di Tebet, Jakarta Selatan (data demo).",
    "url": "https://rapikembali.co.id/",
    "image": "https://rapikembali.co.id/assets/images/hero-workshop-drums.webp",
    "telephone": "+62-815-0000-0590",
    "email": "halo@rapikembali.co.id",
    "address": {
      "@type": "PostalAddress",
      "streetAddress": "Jl. Tebet Barat Dalam Raya No. 28, Tebet",
      "addressLocality": "Jakarta Selatan",
      "addressRegion": "DKI Jakarta",
      "postalCode": "12810",
      "addressCountry": "ID"
    },
    "geo": {
      "@type": "GeoCoordinates",
      "latitude": -6.2297,
      "longitude": 106.8473
    }
  }
  </script>
```
- **Boleh / Tidak Boleh Diubah:** Boleh ubah nilai string (nama, alamat, telepon, URL, teks FAQ). Jangan menghapus tanda koma antar properti, kurung kurawal `{ }`, atau struktur `@context`/`@type`.
- **Langkah Pemeriksaan:** Validasi blok JSON-LD melalui Google Rich Results Test atau Schema.org Validator setelah diubah dan pastikan 0 error sintaks.

### 8. Heading Utama (H1)
- **Lokasi Folder & Nama File:** `Rapi_Kembali_WEBSITE/index.html`
- **Kata Kunci Pencarian (Ctrl+F):** `<h1`
- **Posisi Pemasangan:** Ganti teks di dalam tag `<h1>...</h1>` pada area pembuka `<main>`.
- **Potongan Kode Asli (Verbatim):**
```html
<h1 class="hero-title" data-i18n-html="home.heroTitle">Perawatan pakaian <span class="accent">presisi</span>, selesai tepat jadwal.</h1>
```
- **Potongan Kode Pengganti Lengkap (Contoh Domain `https://rapikembali.co.id`):**
```html
<h1 class="hero-title" data-i18n-html="home.heroTitle">Perawatan pakaian <span class="accent">presisi</span>, selesai tepat jadwal.</h1>
```
- **Boleh / Tidak Boleh Diubah:** Boleh ubah teks judul utama untuk menyertakan kata kunci layanan & lokasi. Jangan ubah atribut `class`, `data-i18n` (kecuali terjemahan di `translations.js` ikut diperbarui), dan jangan menambah `<h1>` kedua di halaman yang sama.
- **Langkah Pemeriksaan:** Pastikan hanya ada tepat 1 tag `<h1>` per halaman dan teksnya rapi di desktop maupun layar HP 390px.

### 9. Gambar Pertama (`<img>`) & Atribut `alt`
- **Lokasi Folder & Nama File:** `Rapi_Kembali_WEBSITE/index.html`
- **Kata Kunci Pencarian (Ctrl+F):** `<img`
- **Posisi Pemasangan:** Cari tag `<img` pertama di area `<main>` untuk menyesuaikan deskripsi `alt`.
- **Potongan Kode Asli (Verbatim):**
```html
<img src="assets/images/hero-workshop-drums.webp" alt="Workshop laundry Rapi Kembali dengan barisan mesin cuci front-load stainless steel terpisah" width="1400" height="788" fetchpriority="high">
```
- **Potongan Kode Pengganti Lengkap (Contoh Domain `https://rapikembali.co.id`):**
```html
<img src="assets/images/hero-workshop-drums.webp" alt="Workshop laundry Nama Bisnis Anda dengan barisan mesin cuci front-load stainless steel terpisah" width="1400" height="788" fetchpriority="high">
```
- **Boleh / Tidak Boleh Diubah:** Boleh perjelas deskripsi `alt="..."` agar sesuai foto asli Anda. Jangan mengubah path folder `assets/images/` atau menghapus file agar jumlah foto tetap tepat 12 file `.webp`.
- **Langkah Pemeriksaan:** Periksa gambar tampil tajam, tidak terdistorsi, dan memiliki teks `alt` deskriptif di Inspect Element.

---
## File: `Rapi_Kembali_WEBSITE/pages/tentang.html`

### 1. Title Halaman
- **Lokasi Folder & Nama File:** `Rapi_Kembali_WEBSITE/pages/tentang.html`
- **Kata Kunci Pencarian (Ctrl+F):** `<title>`
- **Posisi Pemasangan:** Ganti tepat satu baris `<title>...</title>` di dalam `<head>`.
- **Potongan Kode Asli (Verbatim):**
```html
<title>Tentang Kami — Rapi Kembali Laundry &amp; Perawatan Pakaian</title>
```
- **Potongan Kode Pengganti Lengkap (Contoh Domain `https://rapikembali.co.id`):**
```html
<title>Tentang Kami — Nama Bisnis Anda Laundry &amp; Perawatan Pakaian</title>
```
- **Boleh / Tidak Boleh Diubah:** Boleh ubah teks judul (maks. ~60 karakter). Jangan hapus tag `<title>` atau `</title>`.
- **Langkah Pemeriksaan:** Buka halaman di browser dan pastikan teks pada tab browser berubah sesuai judul baru; perbarui juga `RAPI_I18N.id.meta` & `en.meta` di `assets/js/translations.js` agar tidak tertimpa JS saat load.

### 2. Meta Description
- **Lokasi Folder & Nama File:** `Rapi_Kembali_WEBSITE/pages/tentang.html`
- **Kata Kunci Pencarian (Ctrl+F):** `name="description"`
- **Posisi Pemasangan:** Ganti seluruh baris `<meta name="description" ...>` tepat di bawah `<title>`.
- **Potongan Kode Asli (Verbatim):**
```html
<meta name="description" content="Profil usaha, standar 1 drum 1 pelanggan, protokol kebersihan mesin, dan komitmen ketepatan waktu di Rapi Kembali.">
```
- **Potongan Kode Pengganti Lengkap (Contoh Domain `https://rapikembali.co.id`):**
```html
<meta name="description" content="Profil usaha, standar 1 drum 1 pelanggan, protokol kebersihan mesin, dan komitmen ketepatan waktu di Nama Bisnis Anda.">
```
- **Boleh / Tidak Boleh Diubah:** Boleh ubah isi atribut `content="..."` (ideal 120–160 karakter). Jangan ubah `name="description"` atau menghapus tanda kutip.
- **Langkah Pemeriksaan:** Periksa lewat Inspect Element → `<head>` atau View Page Source (`Ctrl+U`) untuk memastikan `content` tampil utuh tanpa kutip ganda yang terputus.

### 3. Meta Robots & Canonical URL
- **Lokasi Folder & Nama File:** `Rapi_Kembali_WEBSITE/pages/tentang.html`
- **Kata Kunci Pencarian (Ctrl+F):** `rel="canonical"`
- **Posisi Pemasangan:** Ganti kedua baris robots dan canonical tepat di bawah meta description.
- **Potongan Kode Asli (Verbatim):**
```html
<meta name="robots" content="index, follow">
  <link rel="canonical" href="https://rapikembali.example/pages/tentang.html">
```
- **Potongan Kode Pengganti Lengkap (Contoh Domain `https://rapikembali.co.id`):**
```html
<meta name="robots" content="index, follow">
  <link rel="canonical" href="https://rapikembali.co.id/pages/tentang.html">
```
- **Boleh / Tidak Boleh Diubah:** Boleh ganti domain `https://rapikembali.example` ke domain HTTPS asli. Jangan ubah `index, follow` kecuali halaman sengaja disembunyikan dari Google, dan jangan gunakan path relatif di `href` canonical.
- **Langkah Pemeriksaan:** Pastikan URL canonical diawali `https://`, mengarah tepat ke halaman ini, dan mengembalikan status HTTP 200 setelah diunggah.

### 4. Favicon
- **Lokasi Folder & Nama File:** `Rapi_Kembali_WEBSITE/pages/tentang.html`
- **Kata Kunci Pencarian (Ctrl+F):** `rel="icon"`
- **Posisi Pemasangan:** Ganti baris `<link rel="icon" ...>` tepat di bawah canonical.
- **Potongan Kode Asli (Verbatim):**
```html
<link rel="icon" type="image/svg+xml" href="../favicon.svg">
```
- **Potongan Kode Pengganti Lengkap (Contoh Domain `https://rapikembali.co.id`):**
```html
<link rel="icon" type="image/svg+xml" href="../favicon.svg">
```
- **Boleh / Tidak Boleh Diubah:** Jika mengganti file `favicon.svg` dengan logo baru, pertahankan nama file yang sama atau sesuaikan atribut `type` (mis. `image/png` untuk `.png`) dan path relatif (`favicon.svg` di root, `../favicon.svg` di `pages/`).
- **Langkah Pemeriksaan:** Hard-refresh browser (`Ctrl+Shift+R`) dan pastikan ikon tab browser muncul tanpa error 404 di tab Network.

### 5. Open Graph (WhatsApp / Facebook Share)
- **Lokasi Folder & Nama File:** `Rapi_Kembali_WEBSITE/pages/tentang.html`
- **Kata Kunci Pencarian (Ctrl+F):** `property="og:type"`
- **Posisi Pemasangan:** Ganti seluruh blok 7 baris `<meta property="og:...">` di dalam `<head>`.
- **Potongan Kode Asli (Verbatim):**
```html
<meta property="og:type" content="website">
  <meta property="og:site_name" content="Rapi Kembali">
  <meta property="og:locale" content="id_ID">
  <meta property="og:url" content="https://rapikembali.example/pages/tentang.html">
  <meta property="og:title" content="Tentang Kami — Rapi Kembali Laundry &amp; Perawatan Pakaian">
  <meta property="og:description" content="Profil usaha, standar 1 drum 1 pelanggan, protokol kebersihan mesin, dan komitmen ketepatan waktu di Rapi Kembali.">
  <meta property="og:image" content="https://rapikembali.example/assets/images/detail-drum-controls.webp">
```
- **Potongan Kode Pengganti Lengkap (Contoh Domain `https://rapikembali.co.id`):**
```html
<meta property="og:type" content="website">
  <meta property="og:site_name" content="Nama Bisnis Anda">
  <meta property="og:locale" content="id_ID">
  <meta property="og:url" content="https://rapikembali.co.id/pages/tentang.html">
  <meta property="og:title" content="Tentang Kami — Nama Bisnis Anda Laundry &amp; Perawatan Pakaian">
  <meta property="og:description" content="Profil usaha, standar 1 drum 1 pelanggan, protokol kebersihan mesin, dan komitmen ketepatan waktu di Nama Bisnis Anda.">
  <meta property="og:image" content="https://rapikembali.co.id/assets/images/detail-drum-controls.webp">
```
- **Boleh / Tidak Boleh Diubah:** Boleh ubah domain, `og:site_name`, `og:title`, `og:description`, dan URL absolut `og:image`. Jangan ubah `og:type` atau memakai path gambar relatif.
- **Langkah Pemeriksaan:** Uji URL publik setelah deploy menggunakan Meta Sharing Debugger atau kirim tautan ke WhatsApp untuk memastikan pratinjau judul dan gambar muncul.

### 6. Twitter / X Card
- **Lokasi Folder & Nama File:** `Rapi_Kembali_WEBSITE/pages/tentang.html`
- **Kata Kunci Pencarian (Ctrl+F):** `name="twitter:card"`
- **Posisi Pemasangan:** Ganti blok 4 baris `<meta name="twitter:...">` tepat di bawah blok Open Graph.
- **Potongan Kode Asli (Verbatim):**
```html
<meta name="twitter:card" content="summary_large_image">
  <meta name="twitter:title" content="Tentang Kami — Rapi Kembali Laundry &amp; Perawatan Pakaian">
  <meta name="twitter:description" content="Profil usaha, standar 1 drum 1 pelanggan, protokol kebersihan mesin, dan komitmen ketepatan waktu di Rapi Kembali.">
  <meta name="twitter:image" content="https://rapikembali.example/assets/images/detail-drum-controls.webp">
```
- **Potongan Kode Pengganti Lengkap (Contoh Domain `https://rapikembali.co.id`):**
```html
<meta name="twitter:card" content="summary_large_image">
  <meta name="twitter:title" content="Tentang Kami — Nama Bisnis Anda Laundry &amp; Perawatan Pakaian">
  <meta name="twitter:description" content="Profil usaha, standar 1 drum 1 pelanggan, protokol kebersihan mesin, dan komitmen ketepatan waktu di Nama Bisnis Anda.">
  <meta name="twitter:image" content="https://rapikembali.co.id/assets/images/detail-drum-controls.webp">
```
- **Boleh / Tidak Boleh Diubah:** Boleh sesuaikan `twitter:title`, `twitter:description`, dan URL absolut `twitter:image`. Jangan ubah `summary_large_image` bila memakai gambar lanskap.
- **Langkah Pemeriksaan:** Pastikan `twitter:image` dapat dibuka langsung di tab baru tanpa error 404.

### 7. Structured Data Schema.org (JSON-LD)
- **Lokasi Folder & Nama File:** `Rapi_Kembali_WEBSITE/pages/tentang.html`
- **Kata Kunci Pencarian (Ctrl+F):** `application/ld+json`
- **Posisi Pemasangan:** Ganti seluruh isi blok `<script type="application/ld+json"> ... </script>` sebelum `</head>`.
- **Potongan Kode Asli (Verbatim):**
```html
<script type="application/ld+json">
  {
    "@context": "https://schema.org",
    "@type": "AboutPage",
    "name": "Tentang Kami — Rapi Kembali",
    "url": "https://rapikembali.example/pages/tentang.html",
    "description": "Profil workshop dan komitmen 1 drum 1 pelanggan di Rapi Kembali Tebet, Jakarta Selatan."
  }
  </script>
```
- **Potongan Kode Pengganti Lengkap (Contoh Domain `https://rapikembali.co.id`):**
```html
<script type="application/ld+json">
  {
    "@context": "https://schema.org",
    "@type": "AboutPage",
    "name": "Tentang Kami — Rapi Kembali",
    "url": "https://rapikembali.co.id/pages/tentang.html",
    "description": "Profil workshop dan komitmen 1 drum 1 pelanggan di Rapi Kembali Tebet, Jakarta Selatan."
  }
  </script>
```
- **Boleh / Tidak Boleh Diubah:** Boleh ubah nilai string (nama, alamat, telepon, URL, teks FAQ). Jangan menghapus tanda koma antar properti, kurung kurawal `{ }`, atau struktur `@context`/`@type`.
- **Langkah Pemeriksaan:** Validasi blok JSON-LD melalui Google Rich Results Test atau Schema.org Validator setelah diubah dan pastikan 0 error sintaks.

### 8. Heading Utama (H1)
- **Lokasi Folder & Nama File:** `Rapi_Kembali_WEBSITE/pages/tentang.html`
- **Kata Kunci Pencarian (Ctrl+F):** `<h1`
- **Posisi Pemasangan:** Ganti teks di dalam tag `<h1>...</h1>` pada area pembuka `<main>`.
- **Potongan Kode Asli (Verbatim):**
```html
<h1 class="page-title" data-i18n="about.title">Profil workshop, proses kerja &amp; standar kebersihan</h1>
```
- **Potongan Kode Pengganti Lengkap (Contoh Domain `https://rapikembali.co.id`):**
```html
<h1 class="page-title" data-i18n="about.title">Profil workshop, proses kerja &amp; standar kebersihan</h1>
```
- **Boleh / Tidak Boleh Diubah:** Boleh ubah teks judul utama untuk menyertakan kata kunci layanan & lokasi. Jangan ubah atribut `class`, `data-i18n` (kecuali terjemahan di `translations.js` ikut diperbarui), dan jangan menambah `<h1>` kedua di halaman yang sama.
- **Langkah Pemeriksaan:** Pastikan hanya ada tepat 1 tag `<h1>` per halaman dan teksnya rapi di desktop maupun layar HP 390px.

### 9. Gambar Pertama (`<img>`) & Atribut `alt`
- **Lokasi Folder & Nama File:** `Rapi_Kembali_WEBSITE/pages/tentang.html`
- **Kata Kunci Pencarian (Ctrl+F):** `<img`
- **Posisi Pemasangan:** Cari tag `<img` pertama di area `<main>` untuk menyesuaikan deskripsi `alt`.
- **Potongan Kode Asli (Verbatim):**
```html
<img src="../assets/images/detail-drum-controls.webp" alt="Panel kontrol digital mesin cuci front-load komersial di Rapi Kembali" loading="lazy" width="960" height="720">
```
- **Potongan Kode Pengganti Lengkap (Contoh Domain `https://rapikembali.co.id`):**
```html
<img src="../assets/images/detail-drum-controls.webp" alt="Panel kontrol digital mesin cuci front-load komersial di Nama Bisnis Anda" loading="lazy" width="960" height="720">
```
- **Boleh / Tidak Boleh Diubah:** Boleh perjelas deskripsi `alt="..."` agar sesuai foto asli Anda. Jangan mengubah path folder `assets/images/` atau menghapus file agar jumlah foto tetap tepat 12 file `.webp`.
- **Langkah Pemeriksaan:** Periksa gambar tampil tajam, tidak terdistorsi, dan memiliki teks `alt` deskriptif di Inspect Element.

### 10. Breadcrumb Navigasi
- **Lokasi Folder & Nama File:** `Rapi_Kembali_WEBSITE/pages/tentang.html`
- **Kata Kunci Pencarian (Ctrl+F):** `class="breadcrumb"`
- **Posisi Pemasangan:** Ganti teks label halaman saat ini di dalam `<nav class="breadcrumb">...</nav>` bila nama halaman diubah.
- **Potongan Kode Asli (Verbatim):**
```html
<nav class="breadcrumb" aria-label="Breadcrumb">
          <a href="../index.html" data-i18n="common.home">Beranda</a>
          <span>/</span>
          <span class="current" data-i18n="nav.about">Tentang</span>
        </nav>
```
- **Potongan Kode Pengganti Lengkap (Contoh Domain `https://rapikembali.co.id`):**
```html
<nav class="breadcrumb" aria-label="Breadcrumb">
          <a href="../index.html" data-i18n="common.home">Beranda</a>
          <span>/</span>
          <span class="current" data-i18n="nav.about">Tentang</span>
        </nav>
```
- **Boleh / Tidak Boleh Diubah:** Boleh ubah label yang tampil. Jangan ubah struktur `<nav>`, atribut `aria-label`, atau `href="../index.html"`.
- **Langkah Pemeriksaan:** Klik tautan Beranda pada breadcrumb dan pastikan kembali ke `index.html` dengan mulus.

---
## File: `Rapi_Kembali_WEBSITE/pages/layanan.html`

### 1. Title Halaman
- **Lokasi Folder & Nama File:** `Rapi_Kembali_WEBSITE/pages/layanan.html`
- **Kata Kunci Pencarian (Ctrl+F):** `<title>`
- **Posisi Pemasangan:** Ganti tepat satu baris `<title>...</title>` di dalam `<head>`.
- **Potongan Kode Asli (Verbatim):**
```html
<title>Daftar Layanan — Rapi Kembali Laundry</title>
```
- **Potongan Kode Pengganti Lengkap (Contoh Domain `https://rapikembali.co.id`):**
```html
<title>Daftar Layanan — Nama Bisnis Anda Laundry</title>
```
- **Boleh / Tidak Boleh Diubah:** Boleh ubah teks judul (maks. ~60 karakter). Jangan hapus tag `<title>` atau `</title>`.
- **Langkah Pemeriksaan:** Buka halaman di browser dan pastikan teks pada tab browser berubah sesuai judul baru; perbarui juga `RAPI_I18N.id.meta` & `en.meta` di `assets/js/translations.js` agar tidak tertimpa JS saat load.

### 2. Meta Description
- **Lokasi Folder & Nama File:** `Rapi_Kembali_WEBSITE/pages/layanan.html`
- **Kata Kunci Pencarian (Ctrl+F):** `name="description"`
- **Posisi Pemasangan:** Ganti seluruh baris `<meta name="description" ...>` tepat di bawah `<title>`.
- **Potongan Kode Asli (Verbatim):**
```html
<meta name="description" content="Jelajahi enam layanan laundry &amp; perawatan pakaian: kiloan, setrika uap, dry clean, bedcover, sepatu, dan paket pickup rutin dengan filter cepat.">
```
- **Potongan Kode Pengganti Lengkap (Contoh Domain `https://rapikembali.co.id`):**
```html
<meta name="description" content="Jelajahi enam layanan laundry &amp; perawatan pakaian: kiloan, setrika uap, dry clean, bedcover, sepatu, dan paket pickup rutin dengan filter cepat.">
```
- **Boleh / Tidak Boleh Diubah:** Boleh ubah isi atribut `content="..."` (ideal 120–160 karakter). Jangan ubah `name="description"` atau menghapus tanda kutip.
- **Langkah Pemeriksaan:** Periksa lewat Inspect Element → `<head>` atau View Page Source (`Ctrl+U`) untuk memastikan `content` tampil utuh tanpa kutip ganda yang terputus.

### 3. Meta Robots & Canonical URL
- **Lokasi Folder & Nama File:** `Rapi_Kembali_WEBSITE/pages/layanan.html`
- **Kata Kunci Pencarian (Ctrl+F):** `rel="canonical"`
- **Posisi Pemasangan:** Ganti kedua baris robots dan canonical tepat di bawah meta description.
- **Potongan Kode Asli (Verbatim):**
```html
<meta name="robots" content="index, follow">
  <link rel="canonical" href="https://rapikembali.example/pages/layanan.html">
```
- **Potongan Kode Pengganti Lengkap (Contoh Domain `https://rapikembali.co.id`):**
```html
<meta name="robots" content="index, follow">
  <link rel="canonical" href="https://rapikembali.co.id/pages/layanan.html">
```
- **Boleh / Tidak Boleh Diubah:** Boleh ganti domain `https://rapikembali.example` ke domain HTTPS asli. Jangan ubah `index, follow` kecuali halaman sengaja disembunyikan dari Google, dan jangan gunakan path relatif di `href` canonical.
- **Langkah Pemeriksaan:** Pastikan URL canonical diawali `https://`, mengarah tepat ke halaman ini, dan mengembalikan status HTTP 200 setelah diunggah.

### 4. Favicon
- **Lokasi Folder & Nama File:** `Rapi_Kembali_WEBSITE/pages/layanan.html`
- **Kata Kunci Pencarian (Ctrl+F):** `rel="icon"`
- **Posisi Pemasangan:** Ganti baris `<link rel="icon" ...>` tepat di bawah canonical.
- **Potongan Kode Asli (Verbatim):**
```html
<link rel="icon" type="image/svg+xml" href="../favicon.svg">
```
- **Potongan Kode Pengganti Lengkap (Contoh Domain `https://rapikembali.co.id`):**
```html
<link rel="icon" type="image/svg+xml" href="../favicon.svg">
```
- **Boleh / Tidak Boleh Diubah:** Jika mengganti file `favicon.svg` dengan logo baru, pertahankan nama file yang sama atau sesuaikan atribut `type` (mis. `image/png` untuk `.png`) dan path relatif (`favicon.svg` di root, `../favicon.svg` di `pages/`).
- **Langkah Pemeriksaan:** Hard-refresh browser (`Ctrl+Shift+R`) dan pastikan ikon tab browser muncul tanpa error 404 di tab Network.

### 5. Open Graph (WhatsApp / Facebook Share)
- **Lokasi Folder & Nama File:** `Rapi_Kembali_WEBSITE/pages/layanan.html`
- **Kata Kunci Pencarian (Ctrl+F):** `property="og:type"`
- **Posisi Pemasangan:** Ganti seluruh blok 7 baris `<meta property="og:...">` di dalam `<head>`.
- **Potongan Kode Asli (Verbatim):**
```html
<meta property="og:type" content="website">
  <meta property="og:site_name" content="Rapi Kembali">
  <meta property="og:locale" content="id_ID">
  <meta property="og:url" content="https://rapikembali.example/pages/layanan.html">
  <meta property="og:title" content="Daftar Layanan — Rapi Kembali Laundry">
  <meta property="og:description" content="Jelajahi enam layanan laundry &amp; perawatan pakaian: kiloan, setrika uap, dry clean, bedcover, sepatu, dan paket pickup rutin dengan filter cepat.">
  <meta property="og:image" content="https://rapikembali.example/assets/images/service-folded-stacks.webp">
```
- **Potongan Kode Pengganti Lengkap (Contoh Domain `https://rapikembali.co.id`):**
```html
<meta property="og:type" content="website">
  <meta property="og:site_name" content="Nama Bisnis Anda">
  <meta property="og:locale" content="id_ID">
  <meta property="og:url" content="https://rapikembali.co.id/pages/layanan.html">
  <meta property="og:title" content="Daftar Layanan — Nama Bisnis Anda Laundry">
  <meta property="og:description" content="Jelajahi enam layanan laundry &amp; perawatan pakaian: kiloan, setrika uap, dry clean, bedcover, sepatu, dan paket pickup rutin dengan filter cepat.">
  <meta property="og:image" content="https://rapikembali.co.id/assets/images/service-folded-stacks.webp">
```
- **Boleh / Tidak Boleh Diubah:** Boleh ubah domain, `og:site_name`, `og:title`, `og:description`, dan URL absolut `og:image`. Jangan ubah `og:type` atau memakai path gambar relatif.
- **Langkah Pemeriksaan:** Uji URL publik setelah deploy menggunakan Meta Sharing Debugger atau kirim tautan ke WhatsApp untuk memastikan pratinjau judul dan gambar muncul.

### 6. Twitter / X Card
- **Lokasi Folder & Nama File:** `Rapi_Kembali_WEBSITE/pages/layanan.html`
- **Kata Kunci Pencarian (Ctrl+F):** `name="twitter:card"`
- **Posisi Pemasangan:** Ganti blok 4 baris `<meta name="twitter:...">` tepat di bawah blok Open Graph.
- **Potongan Kode Asli (Verbatim):**
```html
<meta name="twitter:card" content="summary_large_image">
  <meta name="twitter:title" content="Daftar Layanan — Rapi Kembali Laundry">
  <meta name="twitter:description" content="Jelajahi enam layanan laundry &amp; perawatan pakaian: kiloan, setrika uap, dry clean, bedcover, sepatu, dan paket pickup rutin dengan filter cepat.">
  <meta name="twitter:image" content="https://rapikembali.example/assets/images/service-folded-stacks.webp">
```
- **Potongan Kode Pengganti Lengkap (Contoh Domain `https://rapikembali.co.id`):**
```html
<meta name="twitter:card" content="summary_large_image">
  <meta name="twitter:title" content="Daftar Layanan — Nama Bisnis Anda Laundry">
  <meta name="twitter:description" content="Jelajahi enam layanan laundry &amp; perawatan pakaian: kiloan, setrika uap, dry clean, bedcover, sepatu, dan paket pickup rutin dengan filter cepat.">
  <meta name="twitter:image" content="https://rapikembali.co.id/assets/images/service-folded-stacks.webp">
```
- **Boleh / Tidak Boleh Diubah:** Boleh sesuaikan `twitter:title`, `twitter:description`, dan URL absolut `twitter:image`. Jangan ubah `summary_large_image` bila memakai gambar lanskap.
- **Langkah Pemeriksaan:** Pastikan `twitter:image` dapat dibuka langsung di tab baru tanpa error 404.

### 7. Structured Data Schema.org (JSON-LD)
- **Lokasi Folder & Nama File:** `Rapi_Kembali_WEBSITE/pages/layanan.html`
- **Kata Kunci Pencarian (Ctrl+F):** `application/ld+json`
- **Posisi Pemasangan:** Ganti seluruh isi blok `<script type="application/ld+json"> ... </script>` sebelum `</head>`.
- **Potongan Kode Asli (Verbatim):**
```html
<script type="application/ld+json">
  {
    "@context": "https://schema.org",
    "@type": "CollectionPage",
    "name": "Daftar Layanan — Rapi Kembali",
    "url": "https://rapikembali.example/pages/layanan.html",
    "description": "Katalog enam layanan laundry kiloan, setrika uap, dry clean, bedcover, sepatu, dan paket rutin."
  }
  </script>
```
- **Potongan Kode Pengganti Lengkap (Contoh Domain `https://rapikembali.co.id`):**
```html
<script type="application/ld+json">
  {
    "@context": "https://schema.org",
    "@type": "CollectionPage",
    "name": "Daftar Layanan — Rapi Kembali",
    "url": "https://rapikembali.co.id/pages/layanan.html",
    "description": "Katalog enam layanan laundry kiloan, setrika uap, dry clean, bedcover, sepatu, dan paket rutin."
  }
  </script>
```
- **Boleh / Tidak Boleh Diubah:** Boleh ubah nilai string (nama, alamat, telepon, URL, teks FAQ). Jangan menghapus tanda koma antar properti, kurung kurawal `{ }`, atau struktur `@context`/`@type`.
- **Langkah Pemeriksaan:** Validasi blok JSON-LD melalui Google Rich Results Test atau Schema.org Validator setelah diubah dan pastikan 0 error sintaks.

### 8. Heading Utama (H1)
- **Lokasi Folder & Nama File:** `Rapi_Kembali_WEBSITE/pages/layanan.html`
- **Kata Kunci Pencarian (Ctrl+F):** `<h1`
- **Posisi Pemasangan:** Ganti teks di dalam tag `<h1>...</h1>` pada area pembuka `<main>`.
- **Potongan Kode Asli (Verbatim):**
```html
<h1 class="page-title" data-i18n="services.title">Daftar lengkap layanan laundry &amp; perawatan pakaian</h1>
```
- **Potongan Kode Pengganti Lengkap (Contoh Domain `https://rapikembali.co.id`):**
```html
<h1 class="page-title" data-i18n="services.title">Daftar lengkap layanan laundry &amp; perawatan pakaian</h1>
```
- **Boleh / Tidak Boleh Diubah:** Boleh ubah teks judul utama untuk menyertakan kata kunci layanan & lokasi. Jangan ubah atribut `class`, `data-i18n` (kecuali terjemahan di `translations.js` ikut diperbarui), dan jangan menambah `<h1>` kedua di halaman yang sama.
- **Langkah Pemeriksaan:** Pastikan hanya ada tepat 1 tag `<h1>` per halaman dan teksnya rapi di desktop maupun layar HP 390px.

### 10. Breadcrumb Navigasi
- **Lokasi Folder & Nama File:** `Rapi_Kembali_WEBSITE/pages/layanan.html`
- **Kata Kunci Pencarian (Ctrl+F):** `class="breadcrumb"`
- **Posisi Pemasangan:** Ganti teks label halaman saat ini di dalam `<nav class="breadcrumb">...</nav>` bila nama halaman diubah.
- **Potongan Kode Asli (Verbatim):**
```html
<nav class="breadcrumb" aria-label="Breadcrumb">
          <a href="../index.html" data-i18n="common.home">Beranda</a>
          <span>/</span>
          <span class="current" data-i18n="nav.services">Layanan</span>
        </nav>
```
- **Potongan Kode Pengganti Lengkap (Contoh Domain `https://rapikembali.co.id`):**
```html
<nav class="breadcrumb" aria-label="Breadcrumb">
          <a href="../index.html" data-i18n="common.home">Beranda</a>
          <span>/</span>
          <span class="current" data-i18n="nav.services">Layanan</span>
        </nav>
```
- **Boleh / Tidak Boleh Diubah:** Boleh ubah label yang tampil. Jangan ubah struktur `<nav>`, atribut `aria-label`, atau `href="../index.html"`.
- **Langkah Pemeriksaan:** Klik tautan Beranda pada breadcrumb dan pastikan kembali ke `index.html` dengan mulus.

---
## File: `Rapi_Kembali_WEBSITE/pages/detail-perawatan.html`

### 1. Title Halaman
- **Lokasi Folder & Nama File:** `Rapi_Kembali_WEBSITE/pages/detail-perawatan.html`
- **Kata Kunci Pencarian (Ctrl+F):** `<title>`
- **Posisi Pemasangan:** Ganti tepat satu baris `<title>...</title>` di dalam `<head>`.
- **Potongan Kode Asli (Verbatim):**
```html
<title>Detail Perawatan &amp; Estimasi Biaya — Rapi Kembali</title>
```
- **Potongan Kode Pengganti Lengkap (Contoh Domain `https://rapikembali.co.id`):**
```html
<title>Detail Perawatan &amp; Estimasi Biaya — Nama Bisnis Anda</title>
```
- **Boleh / Tidak Boleh Diubah:** Boleh ubah teks judul (maks. ~60 karakter). Jangan hapus tag `<title>` atau `</title>`.
- **Langkah Pemeriksaan:** Buka halaman di browser dan pastikan teks pada tab browser berubah sesuai judul baru; perbarui juga `RAPI_I18N.id.meta` & `en.meta` di `assets/js/translations.js` agar tidak tertimpa JS saat load.

### 2. Meta Description
- **Lokasi Folder & Nama File:** `Rapi_Kembali_WEBSITE/pages/detail-perawatan.html`
- **Kata Kunci Pencarian (Ctrl+F):** `name="description"`
- **Posisi Pemasangan:** Ganti seluruh baris `<meta name="description" ...>` tepat di bawah `<title>`.
- **Potongan Kode Asli (Verbatim):**
```html
<meta name="description" content="Cek spesifikasi bahan, metode pencucian, estimasi jam kerja, dan kalkulator biaya laundry sisi klien.">
```
- **Potongan Kode Pengganti Lengkap (Contoh Domain `https://rapikembali.co.id`):**
```html
<meta name="description" content="Cek spesifikasi bahan, metode pencucian, estimasi jam kerja, dan kalkulator biaya laundry sisi klien.">
```
- **Boleh / Tidak Boleh Diubah:** Boleh ubah isi atribut `content="..."` (ideal 120–160 karakter). Jangan ubah `name="description"` atau menghapus tanda kutip.
- **Langkah Pemeriksaan:** Periksa lewat Inspect Element → `<head>` atau View Page Source (`Ctrl+U`) untuk memastikan `content` tampil utuh tanpa kutip ganda yang terputus.

### 3. Meta Robots & Canonical URL
- **Lokasi Folder & Nama File:** `Rapi_Kembali_WEBSITE/pages/detail-perawatan.html`
- **Kata Kunci Pencarian (Ctrl+F):** `rel="canonical"`
- **Posisi Pemasangan:** Ganti kedua baris robots dan canonical tepat di bawah meta description.
- **Potongan Kode Asli (Verbatim):**
```html
<meta name="robots" content="index, follow">
  <link rel="canonical" href="https://rapikembali.example/pages/detail-perawatan.html">
```
- **Potongan Kode Pengganti Lengkap (Contoh Domain `https://rapikembali.co.id`):**
```html
<meta name="robots" content="index, follow">
  <link rel="canonical" href="https://rapikembali.co.id/pages/detail-perawatan.html">
```
- **Boleh / Tidak Boleh Diubah:** Boleh ganti domain `https://rapikembali.example` ke domain HTTPS asli. Jangan ubah `index, follow` kecuali halaman sengaja disembunyikan dari Google, dan jangan gunakan path relatif di `href` canonical.
- **Langkah Pemeriksaan:** Pastikan URL canonical diawali `https://`, mengarah tepat ke halaman ini, dan mengembalikan status HTTP 200 setelah diunggah.

### 4. Favicon
- **Lokasi Folder & Nama File:** `Rapi_Kembali_WEBSITE/pages/detail-perawatan.html`
- **Kata Kunci Pencarian (Ctrl+F):** `rel="icon"`
- **Posisi Pemasangan:** Ganti baris `<link rel="icon" ...>` tepat di bawah canonical.
- **Potongan Kode Asli (Verbatim):**
```html
<link rel="icon" type="image/svg+xml" href="../favicon.svg">
```
- **Potongan Kode Pengganti Lengkap (Contoh Domain `https://rapikembali.co.id`):**
```html
<link rel="icon" type="image/svg+xml" href="../favicon.svg">
```
- **Boleh / Tidak Boleh Diubah:** Jika mengganti file `favicon.svg` dengan logo baru, pertahankan nama file yang sama atau sesuaikan atribut `type` (mis. `image/png` untuk `.png`) dan path relatif (`favicon.svg` di root, `../favicon.svg` di `pages/`).
- **Langkah Pemeriksaan:** Hard-refresh browser (`Ctrl+Shift+R`) dan pastikan ikon tab browser muncul tanpa error 404 di tab Network.

### 5. Open Graph (WhatsApp / Facebook Share)
- **Lokasi Folder & Nama File:** `Rapi_Kembali_WEBSITE/pages/detail-perawatan.html`
- **Kata Kunci Pencarian (Ctrl+F):** `property="og:type"`
- **Posisi Pemasangan:** Ganti seluruh blok 7 baris `<meta property="og:...">` di dalam `<head>`.
- **Potongan Kode Asli (Verbatim):**
```html
<meta property="og:type" content="website">
  <meta property="og:site_name" content="Rapi Kembali">
  <meta property="og:locale" content="id_ID">
  <meta property="og:url" content="https://rapikembali.example/pages/detail-perawatan.html">
  <meta property="og:title" content="Detail Perawatan &amp; Estimasi Biaya — Rapi Kembali">
  <meta property="og:description" content="Cek spesifikasi bahan, metode pencucian, estimasi jam kerja, dan kalkulator biaya laundry sisi klien.">
  <meta property="og:image" content="https://rapikembali.example/assets/images/service-steam-press.webp">
```
- **Potongan Kode Pengganti Lengkap (Contoh Domain `https://rapikembali.co.id`):**
```html
<meta property="og:type" content="website">
  <meta property="og:site_name" content="Nama Bisnis Anda">
  <meta property="og:locale" content="id_ID">
  <meta property="og:url" content="https://rapikembali.co.id/pages/detail-perawatan.html">
  <meta property="og:title" content="Detail Perawatan &amp; Estimasi Biaya — Nama Bisnis Anda">
  <meta property="og:description" content="Cek spesifikasi bahan, metode pencucian, estimasi jam kerja, dan kalkulator biaya laundry sisi klien.">
  <meta property="og:image" content="https://rapikembali.co.id/assets/images/service-steam-press.webp">
```
- **Boleh / Tidak Boleh Diubah:** Boleh ubah domain, `og:site_name`, `og:title`, `og:description`, dan URL absolut `og:image`. Jangan ubah `og:type` atau memakai path gambar relatif.
- **Langkah Pemeriksaan:** Uji URL publik setelah deploy menggunakan Meta Sharing Debugger atau kirim tautan ke WhatsApp untuk memastikan pratinjau judul dan gambar muncul.

### 6. Twitter / X Card
- **Lokasi Folder & Nama File:** `Rapi_Kembali_WEBSITE/pages/detail-perawatan.html`
- **Kata Kunci Pencarian (Ctrl+F):** `name="twitter:card"`
- **Posisi Pemasangan:** Ganti blok 4 baris `<meta name="twitter:...">` tepat di bawah blok Open Graph.
- **Potongan Kode Asli (Verbatim):**
```html
<meta name="twitter:card" content="summary_large_image">
  <meta name="twitter:title" content="Detail Perawatan &amp; Estimasi Biaya — Rapi Kembali">
  <meta name="twitter:description" content="Cek spesifikasi bahan, metode pencucian, estimasi jam kerja, dan kalkulator biaya laundry sisi klien.">
  <meta name="twitter:image" content="https://rapikembali.example/assets/images/service-steam-press.webp">
```
- **Potongan Kode Pengganti Lengkap (Contoh Domain `https://rapikembali.co.id`):**
```html
<meta name="twitter:card" content="summary_large_image">
  <meta name="twitter:title" content="Detail Perawatan &amp; Estimasi Biaya — Nama Bisnis Anda">
  <meta name="twitter:description" content="Cek spesifikasi bahan, metode pencucian, estimasi jam kerja, dan kalkulator biaya laundry sisi klien.">
  <meta name="twitter:image" content="https://rapikembali.co.id/assets/images/service-steam-press.webp">
```
- **Boleh / Tidak Boleh Diubah:** Boleh sesuaikan `twitter:title`, `twitter:description`, dan URL absolut `twitter:image`. Jangan ubah `summary_large_image` bila memakai gambar lanskap.
- **Langkah Pemeriksaan:** Pastikan `twitter:image` dapat dibuka langsung di tab baru tanpa error 404.

### 7. Structured Data Schema.org (JSON-LD)
- **Lokasi Folder & Nama File:** `Rapi_Kembali_WEBSITE/pages/detail-perawatan.html`
- **Kata Kunci Pencarian (Ctrl+F):** `application/ld+json`
- **Posisi Pemasangan:** Ganti seluruh isi blok `<script type="application/ld+json"> ... </script>` sebelum `</head>`.
- **Potongan Kode Asli (Verbatim):**
```html
<script type="application/ld+json">
  {
    "@context": "https://schema.org",
    "@type": "WebPage",
    "name": "Detail Perawatan & Estimasi Biaya — Rapi Kembali",
    "url": "https://rapikembali.example/pages/detail-perawatan.html",
    "description": "Detail metode perawatan pakaian, estimasi pengerjaan, dan kalkulator biaya laundry sisi klien."
  }
  </script>
```
- **Potongan Kode Pengganti Lengkap (Contoh Domain `https://rapikembali.co.id`):**
```html
<script type="application/ld+json">
  {
    "@context": "https://schema.org",
    "@type": "WebPage",
    "name": "Detail Perawatan & Estimasi Biaya — Rapi Kembali",
    "url": "https://rapikembali.co.id/pages/detail-perawatan.html",
    "description": "Detail metode perawatan pakaian, estimasi pengerjaan, dan kalkulator biaya laundry sisi klien."
  }
  </script>
```
- **Boleh / Tidak Boleh Diubah:** Boleh ubah nilai string (nama, alamat, telepon, URL, teks FAQ). Jangan menghapus tanda koma antar properti, kurung kurawal `{ }`, atau struktur `@context`/`@type`.
- **Langkah Pemeriksaan:** Validasi blok JSON-LD melalui Google Rich Results Test atau Schema.org Validator setelah diubah dan pastikan 0 error sintaks.

### 8. Heading Utama (H1)
- **Lokasi Folder & Nama File:** `Rapi_Kembali_WEBSITE/pages/detail-perawatan.html`
- **Kata Kunci Pencarian (Ctrl+F):** `<h1`
- **Posisi Pemasangan:** Ganti teks di dalam tag `<h1>...</h1>` pada area pembuka `<main>`.
- **Potongan Kode Asli (Verbatim):**
```html
<h1 class="page-title" data-i18n="detail.title">Detail perawatan, bahan &amp; kalkulator estimasi biaya</h1>
```
- **Potongan Kode Pengganti Lengkap (Contoh Domain `https://rapikembali.co.id`):**
```html
<h1 class="page-title" data-i18n="detail.title">Detail perawatan, bahan &amp; kalkulator estimasi biaya</h1>
```
- **Boleh / Tidak Boleh Diubah:** Boleh ubah teks judul utama untuk menyertakan kata kunci layanan & lokasi. Jangan ubah atribut `class`, `data-i18n` (kecuali terjemahan di `translations.js` ikut diperbarui), dan jangan menambah `<h1>` kedua di halaman yang sama.
- **Langkah Pemeriksaan:** Pastikan hanya ada tepat 1 tag `<h1>` per halaman dan teksnya rapi di desktop maupun layar HP 390px.

### 9. Gambar Pertama (`<img>`) & Atribut `alt`
- **Lokasi Folder & Nama File:** `Rapi_Kembali_WEBSITE/pages/detail-perawatan.html`
- **Kata Kunci Pencarian (Ctrl+F):** `<img`
- **Posisi Pemasangan:** Cari tag `<img` pertama di area `<main>` untuk menyesuaikan deskripsi `alt`.
- **Potongan Kode Asli (Verbatim):**
```html
<img id="detailMainImg" src="../assets/images/service-folded-stacks.webp" alt="Detail layanan Rapi Kembali" width="1000" height="750">
```
- **Potongan Kode Pengganti Lengkap (Contoh Domain `https://rapikembali.co.id`):**
```html
<img id="detailMainImg" src="../assets/images/service-folded-stacks.webp" alt="Detail layanan Nama Bisnis Anda" width="1000" height="750">
```
- **Boleh / Tidak Boleh Diubah:** Boleh perjelas deskripsi `alt="..."` agar sesuai foto asli Anda. Jangan mengubah path folder `assets/images/` atau menghapus file agar jumlah foto tetap tepat 12 file `.webp`.
- **Langkah Pemeriksaan:** Periksa gambar tampil tajam, tidak terdistorsi, dan memiliki teks `alt` deskriptif di Inspect Element.

### 10. Breadcrumb Navigasi
- **Lokasi Folder & Nama File:** `Rapi_Kembali_WEBSITE/pages/detail-perawatan.html`
- **Kata Kunci Pencarian (Ctrl+F):** `class="breadcrumb"`
- **Posisi Pemasangan:** Ganti teks label halaman saat ini di dalam `<nav class="breadcrumb">...</nav>` bila nama halaman diubah.
- **Potongan Kode Asli (Verbatim):**
```html
<nav class="breadcrumb" aria-label="Breadcrumb">
          <a href="../index.html" data-i18n="common.home">Beranda</a>
          <span>/</span>
          <a href="layanan.html" data-i18n="nav.services">Layanan</a>
          <span>/</span>
          <span class="current" data-i18n="nav.detail">Detail</span>
        </nav>
```
- **Potongan Kode Pengganti Lengkap (Contoh Domain `https://rapikembali.co.id`):**
```html
<nav class="breadcrumb" aria-label="Breadcrumb">
          <a href="../index.html" data-i18n="common.home">Beranda</a>
          <span>/</span>
          <a href="layanan.html" data-i18n="nav.services">Layanan</a>
          <span>/</span>
          <span class="current" data-i18n="nav.detail">Detail</span>
        </nav>
```
- **Boleh / Tidak Boleh Diubah:** Boleh ubah label yang tampil. Jangan ubah struktur `<nav>`, atribut `aria-label`, atau `href="../index.html"`.
- **Langkah Pemeriksaan:** Klik tautan Beranda pada breadcrumb dan pastikan kembali ke `index.html` dengan mulus.

---
## File: `Rapi_Kembali_WEBSITE/pages/harga.html`

### 1. Title Halaman
- **Lokasi Folder & Nama File:** `Rapi_Kembali_WEBSITE/pages/harga.html`
- **Kata Kunci Pencarian (Ctrl+F):** `<title>`
- **Posisi Pemasangan:** Ganti tepat satu baris `<title>...</title>` di dalam `<head>`.
- **Potongan Kode Asli (Verbatim):**
```html
<title>Daftar Harga — Rapi Kembali Laundry &amp; Dry Clean</title>
```
- **Potongan Kode Pengganti Lengkap (Contoh Domain `https://rapikembali.co.id`):**
```html
<title>Daftar Harga — Nama Bisnis Anda Laundry &amp; Dry Clean</title>
```
- **Boleh / Tidak Boleh Diubah:** Boleh ubah teks judul (maks. ~60 karakter). Jangan hapus tag `<title>` atau `</title>`.
- **Langkah Pemeriksaan:** Buka halaman di browser dan pastikan teks pada tab browser berubah sesuai judul baru; perbarui juga `RAPI_I18N.id.meta` & `en.meta` di `assets/js/translations.js` agar tidak tertimpa JS saat load.

### 2. Meta Description
- **Lokasi Folder & Nama File:** `Rapi_Kembali_WEBSITE/pages/harga.html`
- **Kata Kunci Pencarian (Ctrl+F):** `name="description"`
- **Posisi Pemasangan:** Ganti seluruh baris `<meta name="description" ...>` tepat di bawah `<title>`.
- **Potongan Kode Asli (Verbatim):**
```html
<meta name="description" content="Transparansi tarif per kg, per item, dan per pasang sepatu, minimum order, opsi ekspres, serta biaya tambahan.">
```
- **Potongan Kode Pengganti Lengkap (Contoh Domain `https://rapikembali.co.id`):**
```html
<meta name="description" content="Transparansi tarif per kg, per item, dan per pasang sepatu, minimum order, opsi ekspres, serta biaya tambahan.">
```
- **Boleh / Tidak Boleh Diubah:** Boleh ubah isi atribut `content="..."` (ideal 120–160 karakter). Jangan ubah `name="description"` atau menghapus tanda kutip.
- **Langkah Pemeriksaan:** Periksa lewat Inspect Element → `<head>` atau View Page Source (`Ctrl+U`) untuk memastikan `content` tampil utuh tanpa kutip ganda yang terputus.

### 3. Meta Robots & Canonical URL
- **Lokasi Folder & Nama File:** `Rapi_Kembali_WEBSITE/pages/harga.html`
- **Kata Kunci Pencarian (Ctrl+F):** `rel="canonical"`
- **Posisi Pemasangan:** Ganti kedua baris robots dan canonical tepat di bawah meta description.
- **Potongan Kode Asli (Verbatim):**
```html
<meta name="robots" content="index, follow">
  <link rel="canonical" href="https://rapikembali.example/pages/harga.html">
```
- **Potongan Kode Pengganti Lengkap (Contoh Domain `https://rapikembali.co.id`):**
```html
<meta name="robots" content="index, follow">
  <link rel="canonical" href="https://rapikembali.co.id/pages/harga.html">
```
- **Boleh / Tidak Boleh Diubah:** Boleh ganti domain `https://rapikembali.example` ke domain HTTPS asli. Jangan ubah `index, follow` kecuali halaman sengaja disembunyikan dari Google, dan jangan gunakan path relatif di `href` canonical.
- **Langkah Pemeriksaan:** Pastikan URL canonical diawali `https://`, mengarah tepat ke halaman ini, dan mengembalikan status HTTP 200 setelah diunggah.

### 4. Favicon
- **Lokasi Folder & Nama File:** `Rapi_Kembali_WEBSITE/pages/harga.html`
- **Kata Kunci Pencarian (Ctrl+F):** `rel="icon"`
- **Posisi Pemasangan:** Ganti baris `<link rel="icon" ...>` tepat di bawah canonical.
- **Potongan Kode Asli (Verbatim):**
```html
<link rel="icon" type="image/svg+xml" href="../favicon.svg">
```
- **Potongan Kode Pengganti Lengkap (Contoh Domain `https://rapikembali.co.id`):**
```html
<link rel="icon" type="image/svg+xml" href="../favicon.svg">
```
- **Boleh / Tidak Boleh Diubah:** Jika mengganti file `favicon.svg` dengan logo baru, pertahankan nama file yang sama atau sesuaikan atribut `type` (mis. `image/png` untuk `.png`) dan path relatif (`favicon.svg` di root, `../favicon.svg` di `pages/`).
- **Langkah Pemeriksaan:** Hard-refresh browser (`Ctrl+Shift+R`) dan pastikan ikon tab browser muncul tanpa error 404 di tab Network.

### 5. Open Graph (WhatsApp / Facebook Share)
- **Lokasi Folder & Nama File:** `Rapi_Kembali_WEBSITE/pages/harga.html`
- **Kata Kunci Pencarian (Ctrl+F):** `property="og:type"`
- **Posisi Pemasangan:** Ganti seluruh blok 7 baris `<meta property="og:...">` di dalam `<head>`.
- **Potongan Kode Asli (Verbatim):**
```html
<meta property="og:type" content="website">
  <meta property="og:site_name" content="Rapi Kembali">
  <meta property="og:locale" content="id_ID">
  <meta property="og:url" content="https://rapikembali.example/pages/harga.html">
  <meta property="og:title" content="Daftar Harga — Rapi Kembali Laundry &amp; Dry Clean">
  <meta property="og:description" content="Transparansi tarif per kg, per item, dan per pasang sepatu, minimum order, opsi ekspres, serta biaya tambahan.">
  <meta property="og:image" content="https://rapikembali.example/assets/images/detail-linen-strap.webp">
```
- **Potongan Kode Pengganti Lengkap (Contoh Domain `https://rapikembali.co.id`):**
```html
<meta property="og:type" content="website">
  <meta property="og:site_name" content="Nama Bisnis Anda">
  <meta property="og:locale" content="id_ID">
  <meta property="og:url" content="https://rapikembali.co.id/pages/harga.html">
  <meta property="og:title" content="Daftar Harga — Nama Bisnis Anda Laundry &amp; Dry Clean">
  <meta property="og:description" content="Transparansi tarif per kg, per item, dan per pasang sepatu, minimum order, opsi ekspres, serta biaya tambahan.">
  <meta property="og:image" content="https://rapikembali.co.id/assets/images/detail-linen-strap.webp">
```
- **Boleh / Tidak Boleh Diubah:** Boleh ubah domain, `og:site_name`, `og:title`, `og:description`, dan URL absolut `og:image`. Jangan ubah `og:type` atau memakai path gambar relatif.
- **Langkah Pemeriksaan:** Uji URL publik setelah deploy menggunakan Meta Sharing Debugger atau kirim tautan ke WhatsApp untuk memastikan pratinjau judul dan gambar muncul.

### 6. Twitter / X Card
- **Lokasi Folder & Nama File:** `Rapi_Kembali_WEBSITE/pages/harga.html`
- **Kata Kunci Pencarian (Ctrl+F):** `name="twitter:card"`
- **Posisi Pemasangan:** Ganti blok 4 baris `<meta name="twitter:...">` tepat di bawah blok Open Graph.
- **Potongan Kode Asli (Verbatim):**
```html
<meta name="twitter:card" content="summary_large_image">
  <meta name="twitter:title" content="Daftar Harga — Rapi Kembali Laundry &amp; Dry Clean">
  <meta name="twitter:description" content="Transparansi tarif per kg, per item, dan per pasang sepatu, minimum order, opsi ekspres, serta biaya tambahan.">
  <meta name="twitter:image" content="https://rapikembali.example/assets/images/detail-linen-strap.webp">
```
- **Potongan Kode Pengganti Lengkap (Contoh Domain `https://rapikembali.co.id`):**
```html
<meta name="twitter:card" content="summary_large_image">
  <meta name="twitter:title" content="Daftar Harga — Nama Bisnis Anda Laundry &amp; Dry Clean">
  <meta name="twitter:description" content="Transparansi tarif per kg, per item, dan per pasang sepatu, minimum order, opsi ekspres, serta biaya tambahan.">
  <meta name="twitter:image" content="https://rapikembali.co.id/assets/images/detail-linen-strap.webp">
```
- **Boleh / Tidak Boleh Diubah:** Boleh sesuaikan `twitter:title`, `twitter:description`, dan URL absolut `twitter:image`. Jangan ubah `summary_large_image` bila memakai gambar lanskap.
- **Langkah Pemeriksaan:** Pastikan `twitter:image` dapat dibuka langsung di tab baru tanpa error 404.

### 7. Structured Data Schema.org (JSON-LD)
- **Lokasi Folder & Nama File:** `Rapi_Kembali_WEBSITE/pages/harga.html`
- **Kata Kunci Pencarian (Ctrl+F):** `application/ld+json`
- **Posisi Pemasangan:** Ganti seluruh isi blok `<script type="application/ld+json"> ... </script>` sebelum `</head>`.
- **Potongan Kode Asli (Verbatim):**
```html
<script type="application/ld+json">
  {
    "@context": "https://schema.org",
    "@type": "WebPage",
    "name": "Daftar Harga — Rapi Kembali",
    "url": "https://rapikembali.example/pages/harga.html",
    "description": "Daftar tarif demo laundry kiloan, setrika uap, dry clean, bedcover, sepatu, dan paket langganan Rapi Kembali."
  }
  </script>
```
- **Potongan Kode Pengganti Lengkap (Contoh Domain `https://rapikembali.co.id`):**
```html
<script type="application/ld+json">
  {
    "@context": "https://schema.org",
    "@type": "WebPage",
    "name": "Daftar Harga — Rapi Kembali",
    "url": "https://rapikembali.co.id/pages/harga.html",
    "description": "Daftar tarif demo laundry kiloan, setrika uap, dry clean, bedcover, sepatu, dan paket langganan Rapi Kembali."
  }
  </script>
```
- **Boleh / Tidak Boleh Diubah:** Boleh ubah nilai string (nama, alamat, telepon, URL, teks FAQ). Jangan menghapus tanda koma antar properti, kurung kurawal `{ }`, atau struktur `@context`/`@type`.
- **Langkah Pemeriksaan:** Validasi blok JSON-LD melalui Google Rich Results Test atau Schema.org Validator setelah diubah dan pastikan 0 error sintaks.

### 8. Heading Utama (H1)
- **Lokasi Folder & Nama File:** `Rapi_Kembali_WEBSITE/pages/harga.html`
- **Kata Kunci Pencarian (Ctrl+F):** `<h1`
- **Posisi Pemasangan:** Ganti teks di dalam tag `<h1>...</h1>` pada area pembuka `<main>`.
- **Potongan Kode Asli (Verbatim):**
```html
<h1 class="page-title" data-i18n="pricing.title">Daftar harga transparan per kg, item &amp; pasang</h1>
```
- **Potongan Kode Pengganti Lengkap (Contoh Domain `https://rapikembali.co.id`):**
```html
<h1 class="page-title" data-i18n="pricing.title">Daftar harga transparan per kg, item &amp; pasang</h1>
```
- **Boleh / Tidak Boleh Diubah:** Boleh ubah teks judul utama untuk menyertakan kata kunci layanan & lokasi. Jangan ubah atribut `class`, `data-i18n` (kecuali terjemahan di `translations.js` ikut diperbarui), dan jangan menambah `<h1>` kedua di halaman yang sama.
- **Langkah Pemeriksaan:** Pastikan hanya ada tepat 1 tag `<h1>` per halaman dan teksnya rapi di desktop maupun layar HP 390px.

### 10. Breadcrumb Navigasi
- **Lokasi Folder & Nama File:** `Rapi_Kembali_WEBSITE/pages/harga.html`
- **Kata Kunci Pencarian (Ctrl+F):** `class="breadcrumb"`
- **Posisi Pemasangan:** Ganti teks label halaman saat ini di dalam `<nav class="breadcrumb">...</nav>` bila nama halaman diubah.
- **Potongan Kode Asli (Verbatim):**
```html
<nav class="breadcrumb" aria-label="Breadcrumb">
          <a href="../index.html" data-i18n="common.home">Beranda</a>
          <span>/</span>
          <span class="current" data-i18n="nav.pricing">Harga</span>
        </nav>
```
- **Potongan Kode Pengganti Lengkap (Contoh Domain `https://rapikembali.co.id`):**
```html
<nav class="breadcrumb" aria-label="Breadcrumb">
          <a href="../index.html" data-i18n="common.home">Beranda</a>
          <span>/</span>
          <span class="current" data-i18n="nav.pricing">Harga</span>
        </nav>
```
- **Boleh / Tidak Boleh Diubah:** Boleh ubah label yang tampil. Jangan ubah struktur `<nav>`, atribut `aria-label`, atau `href="../index.html"`.
- **Langkah Pemeriksaan:** Klik tautan Beranda pada breadcrumb dan pastikan kembali ke `index.html` dengan mulus.

---
## File: `Rapi_Kembali_WEBSITE/pages/alur-pemesanan.html`

### 1. Title Halaman
- **Lokasi Folder & Nama File:** `Rapi_Kembali_WEBSITE/pages/alur-pemesanan.html`
- **Kata Kunci Pencarian (Ctrl+F):** `<title>`
- **Posisi Pemasangan:** Ganti tepat satu baris `<title>...</title>` di dalam `<head>`.
- **Potongan Kode Asli (Verbatim):**
```html
<title>Alur Pemesanan — Rapi Kembali Laundry</title>
```
- **Potongan Kode Pengganti Lengkap (Contoh Domain `https://rapikembali.co.id`):**
```html
<title>Alur Pemesanan — Nama Bisnis Anda Laundry</title>
```
- **Boleh / Tidak Boleh Diubah:** Boleh ubah teks judul (maks. ~60 karakter). Jangan hapus tag `<title>` atau `</title>`.
- **Langkah Pemeriksaan:** Buka halaman di browser dan pastikan teks pada tab browser berubah sesuai judul baru; perbarui juga `RAPI_I18N.id.meta` & `en.meta` di `assets/js/translations.js` agar tidak tertimpa JS saat load.

### 2. Meta Description
- **Lokasi Folder & Nama File:** `Rapi_Kembali_WEBSITE/pages/alur-pemesanan.html`
- **Kata Kunci Pencarian (Ctrl+F):** `name="description"`
- **Posisi Pemasangan:** Ganti seluruh baris `<meta name="description" ...>` tepat di bawah `<title>`.
- **Potongan Kode Asli (Verbatim):**
```html
<meta name="description" content="Enam tahapan jelas dari drop-off atau pickup, pencatatan nota, pemisahan pakaian, proses cuci, quality check, hingga pengantaran.">
```
- **Potongan Kode Pengganti Lengkap (Contoh Domain `https://rapikembali.co.id`):**
```html
<meta name="description" content="Enam tahapan jelas dari drop-off atau pickup, pencatatan nota, pemisahan pakaian, proses cuci, quality check, hingga pengantaran.">
```
- **Boleh / Tidak Boleh Diubah:** Boleh ubah isi atribut `content="..."` (ideal 120–160 karakter). Jangan ubah `name="description"` atau menghapus tanda kutip.
- **Langkah Pemeriksaan:** Periksa lewat Inspect Element → `<head>` atau View Page Source (`Ctrl+U`) untuk memastikan `content` tampil utuh tanpa kutip ganda yang terputus.

### 3. Meta Robots & Canonical URL
- **Lokasi Folder & Nama File:** `Rapi_Kembali_WEBSITE/pages/alur-pemesanan.html`
- **Kata Kunci Pencarian (Ctrl+F):** `rel="canonical"`
- **Posisi Pemasangan:** Ganti kedua baris robots dan canonical tepat di bawah meta description.
- **Potongan Kode Asli (Verbatim):**
```html
<meta name="robots" content="index, follow">
  <link rel="canonical" href="https://rapikembali.example/pages/alur-pemesanan.html">
```
- **Potongan Kode Pengganti Lengkap (Contoh Domain `https://rapikembali.co.id`):**
```html
<meta name="robots" content="index, follow">
  <link rel="canonical" href="https://rapikembali.co.id/pages/alur-pemesanan.html">
```
- **Boleh / Tidak Boleh Diubah:** Boleh ganti domain `https://rapikembali.example` ke domain HTTPS asli. Jangan ubah `index, follow` kecuali halaman sengaja disembunyikan dari Google, dan jangan gunakan path relatif di `href` canonical.
- **Langkah Pemeriksaan:** Pastikan URL canonical diawali `https://`, mengarah tepat ke halaman ini, dan mengembalikan status HTTP 200 setelah diunggah.

### 4. Favicon
- **Lokasi Folder & Nama File:** `Rapi_Kembali_WEBSITE/pages/alur-pemesanan.html`
- **Kata Kunci Pencarian (Ctrl+F):** `rel="icon"`
- **Posisi Pemasangan:** Ganti baris `<link rel="icon" ...>` tepat di bawah canonical.
- **Potongan Kode Asli (Verbatim):**
```html
<link rel="icon" type="image/svg+xml" href="../favicon.svg">
```
- **Potongan Kode Pengganti Lengkap (Contoh Domain `https://rapikembali.co.id`):**
```html
<link rel="icon" type="image/svg+xml" href="../favicon.svg">
```
- **Boleh / Tidak Boleh Diubah:** Jika mengganti file `favicon.svg` dengan logo baru, pertahankan nama file yang sama atau sesuaikan atribut `type` (mis. `image/png` untuk `.png`) dan path relatif (`favicon.svg` di root, `../favicon.svg` di `pages/`).
- **Langkah Pemeriksaan:** Hard-refresh browser (`Ctrl+Shift+R`) dan pastikan ikon tab browser muncul tanpa error 404 di tab Network.

### 5. Open Graph (WhatsApp / Facebook Share)
- **Lokasi Folder & Nama File:** `Rapi_Kembali_WEBSITE/pages/alur-pemesanan.html`
- **Kata Kunci Pencarian (Ctrl+F):** `property="og:type"`
- **Posisi Pemasangan:** Ganti seluruh blok 7 baris `<meta property="og:...">` di dalam `<head>`.
- **Potongan Kode Asli (Verbatim):**
```html
<meta property="og:type" content="website">
  <meta property="og:site_name" content="Rapi Kembali">
  <meta property="og:locale" content="id_ID">
  <meta property="og:url" content="https://rapikembali.example/pages/alur-pemesanan.html">
  <meta property="og:title" content="Alur Pemesanan — Rapi Kembali Laundry">
  <meta property="og:description" content="Enam tahapan jelas dari drop-off atau pickup, pencatatan nota, pemisahan pakaian, proses cuci, quality check, hingga pengantaran.">
  <meta property="og:image" content="https://rapikembali.example/assets/images/detail-collar-steam.webp">
```
- **Potongan Kode Pengganti Lengkap (Contoh Domain `https://rapikembali.co.id`):**
```html
<meta property="og:type" content="website">
  <meta property="og:site_name" content="Nama Bisnis Anda">
  <meta property="og:locale" content="id_ID">
  <meta property="og:url" content="https://rapikembali.co.id/pages/alur-pemesanan.html">
  <meta property="og:title" content="Alur Pemesanan — Nama Bisnis Anda Laundry">
  <meta property="og:description" content="Enam tahapan jelas dari drop-off atau pickup, pencatatan nota, pemisahan pakaian, proses cuci, quality check, hingga pengantaran.">
  <meta property="og:image" content="https://rapikembali.co.id/assets/images/detail-collar-steam.webp">
```
- **Boleh / Tidak Boleh Diubah:** Boleh ubah domain, `og:site_name`, `og:title`, `og:description`, dan URL absolut `og:image`. Jangan ubah `og:type` atau memakai path gambar relatif.
- **Langkah Pemeriksaan:** Uji URL publik setelah deploy menggunakan Meta Sharing Debugger atau kirim tautan ke WhatsApp untuk memastikan pratinjau judul dan gambar muncul.

### 6. Twitter / X Card
- **Lokasi Folder & Nama File:** `Rapi_Kembali_WEBSITE/pages/alur-pemesanan.html`
- **Kata Kunci Pencarian (Ctrl+F):** `name="twitter:card"`
- **Posisi Pemasangan:** Ganti blok 4 baris `<meta name="twitter:...">` tepat di bawah blok Open Graph.
- **Potongan Kode Asli (Verbatim):**
```html
<meta name="twitter:card" content="summary_large_image">
  <meta name="twitter:title" content="Alur Pemesanan — Rapi Kembali Laundry">
  <meta name="twitter:description" content="Enam tahapan jelas dari drop-off atau pickup, pencatatan nota, pemisahan pakaian, proses cuci, quality check, hingga pengantaran.">
  <meta name="twitter:image" content="https://rapikembali.example/assets/images/detail-collar-steam.webp">
```
- **Potongan Kode Pengganti Lengkap (Contoh Domain `https://rapikembali.co.id`):**
```html
<meta name="twitter:card" content="summary_large_image">
  <meta name="twitter:title" content="Alur Pemesanan — Nama Bisnis Anda Laundry">
  <meta name="twitter:description" content="Enam tahapan jelas dari drop-off atau pickup, pencatatan nota, pemisahan pakaian, proses cuci, quality check, hingga pengantaran.">
  <meta name="twitter:image" content="https://rapikembali.co.id/assets/images/detail-collar-steam.webp">
```
- **Boleh / Tidak Boleh Diubah:** Boleh sesuaikan `twitter:title`, `twitter:description`, dan URL absolut `twitter:image`. Jangan ubah `summary_large_image` bila memakai gambar lanskap.
- **Langkah Pemeriksaan:** Pastikan `twitter:image` dapat dibuka langsung di tab baru tanpa error 404.

### 7. Structured Data Schema.org (JSON-LD)
- **Lokasi Folder & Nama File:** `Rapi_Kembali_WEBSITE/pages/alur-pemesanan.html`
- **Kata Kunci Pencarian (Ctrl+F):** `application/ld+json`
- **Posisi Pemasangan:** Ganti seluruh isi blok `<script type="application/ld+json"> ... </script>` sebelum `</head>`.
- **Potongan Kode Asli (Verbatim):**
```html
<script type="application/ld+json">
  {
    "@context": "https://schema.org",
    "@type": "WebPage",
    "name": "Alur Pemesanan — Rapi Kembali",
    "url": "https://rapikembali.example/pages/alur-pemesanan.html",
    "description": "Enam langkah proses pemesanan dan pengerjaan pakaian di workshop Rapi Kembali."
  }
  </script>
```
- **Potongan Kode Pengganti Lengkap (Contoh Domain `https://rapikembali.co.id`):**
```html
<script type="application/ld+json">
  {
    "@context": "https://schema.org",
    "@type": "WebPage",
    "name": "Alur Pemesanan — Rapi Kembali",
    "url": "https://rapikembali.co.id/pages/alur-pemesanan.html",
    "description": "Enam langkah proses pemesanan dan pengerjaan pakaian di workshop Rapi Kembali."
  }
  </script>
```
- **Boleh / Tidak Boleh Diubah:** Boleh ubah nilai string (nama, alamat, telepon, URL, teks FAQ). Jangan menghapus tanda koma antar properti, kurung kurawal `{ }`, atau struktur `@context`/`@type`.
- **Langkah Pemeriksaan:** Validasi blok JSON-LD melalui Google Rich Results Test atau Schema.org Validator setelah diubah dan pastikan 0 error sintaks.

### 8. Heading Utama (H1)
- **Lokasi Folder & Nama File:** `Rapi_Kembali_WEBSITE/pages/alur-pemesanan.html`
- **Kata Kunci Pencarian (Ctrl+F):** `<h1`
- **Posisi Pemasangan:** Ganti teks di dalam tag `<h1>...</h1>` pada area pembuka `<main>`.
- **Potongan Kode Asli (Verbatim):**
```html
<h1 class="page-title" data-i18n="flow.title">Alur pemesanan dari penerimaan hingga pengantaran</h1>
```
- **Potongan Kode Pengganti Lengkap (Contoh Domain `https://rapikembali.co.id`):**
```html
<h1 class="page-title" data-i18n="flow.title">Alur pemesanan dari penerimaan hingga pengantaran</h1>
```
- **Boleh / Tidak Boleh Diubah:** Boleh ubah teks judul utama untuk menyertakan kata kunci layanan & lokasi. Jangan ubah atribut `class`, `data-i18n` (kecuali terjemahan di `translations.js` ikut diperbarui), dan jangan menambah `<h1>` kedua di halaman yang sama.
- **Langkah Pemeriksaan:** Pastikan hanya ada tepat 1 tag `<h1>` per halaman dan teksnya rapi di desktop maupun layar HP 390px.

### 9. Gambar Pertama (`<img>`) & Atribut `alt`
- **Lokasi Folder & Nama File:** `Rapi_Kembali_WEBSITE/pages/alur-pemesanan.html`
- **Kata Kunci Pencarian (Ctrl+F):** `<img`
- **Posisi Pemasangan:** Cari tag `<img` pertama di area `<main>` untuk menyesuaikan deskripsi `alt`.
- **Potongan Kode Asli (Verbatim):**
```html
<img src="../assets/images/detail-collar-steam.webp" alt="Detail finishing uap pada bagian kerah dan lengan kemeja" loading="lazy" width="960" height="720">
```
- **Potongan Kode Pengganti Lengkap (Contoh Domain `https://rapikembali.co.id`):**
```html
<img src="../assets/images/detail-collar-steam.webp" alt="Detail finishing uap pada bagian kerah dan lengan kemeja" loading="lazy" width="960" height="720">
```
- **Boleh / Tidak Boleh Diubah:** Boleh perjelas deskripsi `alt="..."` agar sesuai foto asli Anda. Jangan mengubah path folder `assets/images/` atau menghapus file agar jumlah foto tetap tepat 12 file `.webp`.
- **Langkah Pemeriksaan:** Periksa gambar tampil tajam, tidak terdistorsi, dan memiliki teks `alt` deskriptif di Inspect Element.

### 10. Breadcrumb Navigasi
- **Lokasi Folder & Nama File:** `Rapi_Kembali_WEBSITE/pages/alur-pemesanan.html`
- **Kata Kunci Pencarian (Ctrl+F):** `class="breadcrumb"`
- **Posisi Pemasangan:** Ganti teks label halaman saat ini di dalam `<nav class="breadcrumb">...</nav>` bila nama halaman diubah.
- **Potongan Kode Asli (Verbatim):**
```html
<nav class="breadcrumb" aria-label="Breadcrumb">
          <a href="../index.html" data-i18n="common.home">Beranda</a>
          <span>/</span>
          <span class="current" data-i18n="nav.flow">Alur Order</span>
        </nav>
```
- **Potongan Kode Pengganti Lengkap (Contoh Domain `https://rapikembali.co.id`):**
```html
<nav class="breadcrumb" aria-label="Breadcrumb">
          <a href="../index.html" data-i18n="common.home">Beranda</a>
          <span>/</span>
          <span class="current" data-i18n="nav.flow">Alur Order</span>
        </nav>
```
- **Boleh / Tidak Boleh Diubah:** Boleh ubah label yang tampil. Jangan ubah struktur `<nav>`, atribut `aria-label`, atau `href="../index.html"`.
- **Langkah Pemeriksaan:** Klik tautan Beranda pada breadcrumb dan pastikan kembali ke `index.html` dengan mulus.

---
## File: `Rapi_Kembali_WEBSITE/pages/pickup-delivery.html`

### 1. Title Halaman
- **Lokasi Folder & Nama File:** `Rapi_Kembali_WEBSITE/pages/pickup-delivery.html`
- **Kata Kunci Pencarian (Ctrl+F):** `<title>`
- **Posisi Pemasangan:** Ganti tepat satu baris `<title>...</title>` di dalam `<head>`.
- **Potongan Kode Asli (Verbatim):**
```html
<title>Pickup &amp; Delivery — Rapi Kembali Tebet</title>
```
- **Potongan Kode Pengganti Lengkap (Contoh Domain `https://rapikembali.co.id`):**
```html
<title>Pickup &amp; Delivery — Nama Bisnis Anda Tebet</title>
```
- **Boleh / Tidak Boleh Diubah:** Boleh ubah teks judul (maks. ~60 karakter). Jangan hapus tag `<title>` atau `</title>`.
- **Langkah Pemeriksaan:** Buka halaman di browser dan pastikan teks pada tab browser berubah sesuai judul baru; perbarui juga `RAPI_I18N.id.meta` & `en.meta` di `assets/js/translations.js` agar tidak tertimpa JS saat load.

### 2. Meta Description
- **Lokasi Folder & Nama File:** `Rapi_Kembali_WEBSITE/pages/pickup-delivery.html`
- **Kata Kunci Pencarian (Ctrl+F):** `name="description"`
- **Posisi Pemasangan:** Ganti seluruh baris `<meta name="description" ...>` tepat di bawah `<title>`.
- **Potongan Kode Asli (Verbatim):**
```html
<meta name="description" content="Area jangkauan jemput-antar, jadwal kurir harian, peta Google Maps demo, dan formulir permintaan pickup ke WhatsApp.">
```
- **Potongan Kode Pengganti Lengkap (Contoh Domain `https://rapikembali.co.id`):**
```html
<meta name="description" content="Area jangkauan jemput-antar, jadwal kurir harian, peta Google Maps demo, dan formulir permintaan pickup ke WhatsApp.">
```
- **Boleh / Tidak Boleh Diubah:** Boleh ubah isi atribut `content="..."` (ideal 120–160 karakter). Jangan ubah `name="description"` atau menghapus tanda kutip.
- **Langkah Pemeriksaan:** Periksa lewat Inspect Element → `<head>` atau View Page Source (`Ctrl+U`) untuk memastikan `content` tampil utuh tanpa kutip ganda yang terputus.

### 3. Meta Robots & Canonical URL
- **Lokasi Folder & Nama File:** `Rapi_Kembali_WEBSITE/pages/pickup-delivery.html`
- **Kata Kunci Pencarian (Ctrl+F):** `rel="canonical"`
- **Posisi Pemasangan:** Ganti kedua baris robots dan canonical tepat di bawah meta description.
- **Potongan Kode Asli (Verbatim):**
```html
<meta name="robots" content="index, follow">
  <link rel="canonical" href="https://rapikembali.example/pages/pickup-delivery.html">
```
- **Potongan Kode Pengganti Lengkap (Contoh Domain `https://rapikembali.co.id`):**
```html
<meta name="robots" content="index, follow">
  <link rel="canonical" href="https://rapikembali.co.id/pages/pickup-delivery.html">
```
- **Boleh / Tidak Boleh Diubah:** Boleh ganti domain `https://rapikembali.example` ke domain HTTPS asli. Jangan ubah `index, follow` kecuali halaman sengaja disembunyikan dari Google, dan jangan gunakan path relatif di `href` canonical.
- **Langkah Pemeriksaan:** Pastikan URL canonical diawali `https://`, mengarah tepat ke halaman ini, dan mengembalikan status HTTP 200 setelah diunggah.

### 4. Favicon
- **Lokasi Folder & Nama File:** `Rapi_Kembali_WEBSITE/pages/pickup-delivery.html`
- **Kata Kunci Pencarian (Ctrl+F):** `rel="icon"`
- **Posisi Pemasangan:** Ganti baris `<link rel="icon" ...>` tepat di bawah canonical.
- **Potongan Kode Asli (Verbatim):**
```html
<link rel="icon" type="image/svg+xml" href="../favicon.svg">
```
- **Potongan Kode Pengganti Lengkap (Contoh Domain `https://rapikembali.co.id`):**
```html
<link rel="icon" type="image/svg+xml" href="../favicon.svg">
```
- **Boleh / Tidak Boleh Diubah:** Jika mengganti file `favicon.svg` dengan logo baru, pertahankan nama file yang sama atau sesuaikan atribut `type` (mis. `image/png` untuk `.png`) dan path relatif (`favicon.svg` di root, `../favicon.svg` di `pages/`).
- **Langkah Pemeriksaan:** Hard-refresh browser (`Ctrl+Shift+R`) dan pastikan ikon tab browser muncul tanpa error 404 di tab Network.

### 5. Open Graph (WhatsApp / Facebook Share)
- **Lokasi Folder & Nama File:** `Rapi_Kembali_WEBSITE/pages/pickup-delivery.html`
- **Kata Kunci Pencarian (Ctrl+F):** `property="og:type"`
- **Posisi Pemasangan:** Ganti seluruh blok 7 baris `<meta property="og:...">` di dalam `<head>`.
- **Potongan Kode Asli (Verbatim):**
```html
<meta property="og:type" content="website">
  <meta property="og:site_name" content="Rapi Kembali">
  <meta property="og:locale" content="id_ID">
  <meta property="og:url" content="https://rapikembali.example/pages/pickup-delivery.html">
  <meta property="og:title" content="Pickup &amp; Delivery — Rapi Kembali Tebet">
  <meta property="og:description" content="Area jangkauan jemput-antar, jadwal kurir harian, peta Google Maps demo, dan formulir permintaan pickup ke WhatsApp.">
  <meta property="og:image" content="https://rapikembali.example/assets/images/service-pickup-bags.webp">
```
- **Potongan Kode Pengganti Lengkap (Contoh Domain `https://rapikembali.co.id`):**
```html
<meta property="og:type" content="website">
  <meta property="og:site_name" content="Nama Bisnis Anda">
  <meta property="og:locale" content="id_ID">
  <meta property="og:url" content="https://rapikembali.co.id/pages/pickup-delivery.html">
  <meta property="og:title" content="Pickup &amp; Delivery — Nama Bisnis Anda Tebet">
  <meta property="og:description" content="Area jangkauan jemput-antar, jadwal kurir harian, peta Google Maps demo, dan formulir permintaan pickup ke WhatsApp.">
  <meta property="og:image" content="https://rapikembali.co.id/assets/images/service-pickup-bags.webp">
```
- **Boleh / Tidak Boleh Diubah:** Boleh ubah domain, `og:site_name`, `og:title`, `og:description`, dan URL absolut `og:image`. Jangan ubah `og:type` atau memakai path gambar relatif.
- **Langkah Pemeriksaan:** Uji URL publik setelah deploy menggunakan Meta Sharing Debugger atau kirim tautan ke WhatsApp untuk memastikan pratinjau judul dan gambar muncul.

### 6. Twitter / X Card
- **Lokasi Folder & Nama File:** `Rapi_Kembali_WEBSITE/pages/pickup-delivery.html`
- **Kata Kunci Pencarian (Ctrl+F):** `name="twitter:card"`
- **Posisi Pemasangan:** Ganti blok 4 baris `<meta name="twitter:...">` tepat di bawah blok Open Graph.
- **Potongan Kode Asli (Verbatim):**
```html
<meta name="twitter:card" content="summary_large_image">
  <meta name="twitter:title" content="Pickup &amp; Delivery — Rapi Kembali Tebet">
  <meta name="twitter:description" content="Area jangkauan jemput-antar, jadwal kurir harian, peta Google Maps demo, dan formulir permintaan pickup ke WhatsApp.">
  <meta name="twitter:image" content="https://rapikembali.example/assets/images/service-pickup-bags.webp">
```
- **Potongan Kode Pengganti Lengkap (Contoh Domain `https://rapikembali.co.id`):**
```html
<meta name="twitter:card" content="summary_large_image">
  <meta name="twitter:title" content="Pickup &amp; Delivery — Nama Bisnis Anda Tebet">
  <meta name="twitter:description" content="Area jangkauan jemput-antar, jadwal kurir harian, peta Google Maps demo, dan formulir permintaan pickup ke WhatsApp.">
  <meta name="twitter:image" content="https://rapikembali.co.id/assets/images/service-pickup-bags.webp">
```
- **Boleh / Tidak Boleh Diubah:** Boleh sesuaikan `twitter:title`, `twitter:description`, dan URL absolut `twitter:image`. Jangan ubah `summary_large_image` bila memakai gambar lanskap.
- **Langkah Pemeriksaan:** Pastikan `twitter:image` dapat dibuka langsung di tab baru tanpa error 404.

### 7. Structured Data Schema.org (JSON-LD)
- **Lokasi Folder & Nama File:** `Rapi_Kembali_WEBSITE/pages/pickup-delivery.html`
- **Kata Kunci Pencarian (Ctrl+F):** `application/ld+json`
- **Posisi Pemasangan:** Ganti seluruh isi blok `<script type="application/ld+json"> ... </script>` sebelum `</head>`.
- **Potongan Kode Asli (Verbatim):**
```html
<script type="application/ld+json">
  {
    "@context": "https://schema.org",
    "@type": "WebPage",
    "name": "Pickup & Delivery — Rapi Kembali",
    "url": "https://rapikembali.example/pages/pickup-delivery.html",
    "description": "Jadwal jemput-antar harian, zona radius layanan, lokasi peta, dan formulir pickup Rapi Kembali."
  }
  </script>
```
- **Potongan Kode Pengganti Lengkap (Contoh Domain `https://rapikembali.co.id`):**
```html
<script type="application/ld+json">
  {
    "@context": "https://schema.org",
    "@type": "WebPage",
    "name": "Pickup & Delivery — Rapi Kembali",
    "url": "https://rapikembali.co.id/pages/pickup-delivery.html",
    "description": "Jadwal jemput-antar harian, zona radius layanan, lokasi peta, dan formulir pickup Rapi Kembali."
  }
  </script>
```
- **Boleh / Tidak Boleh Diubah:** Boleh ubah nilai string (nama, alamat, telepon, URL, teks FAQ). Jangan menghapus tanda koma antar properti, kurung kurawal `{ }`, atau struktur `@context`/`@type`.
- **Langkah Pemeriksaan:** Validasi blok JSON-LD melalui Google Rich Results Test atau Schema.org Validator setelah diubah dan pastikan 0 error sintaks.

### 8. Heading Utama (H1)
- **Lokasi Folder & Nama File:** `Rapi_Kembali_WEBSITE/pages/pickup-delivery.html`
- **Kata Kunci Pencarian (Ctrl+F):** `<h1`
- **Posisi Pemasangan:** Ganti teks di dalam tag `<h1>...</h1>` pada area pembuka `<main>`.
- **Potongan Kode Asli (Verbatim):**
```html
<h1 class="page-title" data-i18n="pickup.title">Pickup &amp; delivery terjadwal di area Jakarta Selatan</h1>
```
- **Potongan Kode Pengganti Lengkap (Contoh Domain `https://rapikembali.co.id`):**
```html
<h1 class="page-title" data-i18n="pickup.title">Pickup &amp; delivery terjadwal di area Jakarta Selatan</h1>
```
- **Boleh / Tidak Boleh Diubah:** Boleh ubah teks judul utama untuk menyertakan kata kunci layanan & lokasi. Jangan ubah atribut `class`, `data-i18n` (kecuali terjemahan di `translations.js` ikut diperbarui), dan jangan menambah `<h1>` kedua di halaman yang sama.
- **Langkah Pemeriksaan:** Pastikan hanya ada tepat 1 tag `<h1>` per halaman dan teksnya rapi di desktop maupun layar HP 390px.

### 10. Breadcrumb Navigasi
- **Lokasi Folder & Nama File:** `Rapi_Kembali_WEBSITE/pages/pickup-delivery.html`
- **Kata Kunci Pencarian (Ctrl+F):** `class="breadcrumb"`
- **Posisi Pemasangan:** Ganti teks label halaman saat ini di dalam `<nav class="breadcrumb">...</nav>` bila nama halaman diubah.
- **Potongan Kode Asli (Verbatim):**
```html
<nav class="breadcrumb" aria-label="Breadcrumb">
          <a href="../index.html" data-i18n="common.home">Beranda</a>
          <span>/</span>
          <span class="current" data-i18n="nav.pickup">Pickup</span>
        </nav>
```
- **Potongan Kode Pengganti Lengkap (Contoh Domain `https://rapikembali.co.id`):**
```html
<nav class="breadcrumb" aria-label="Breadcrumb">
          <a href="../index.html" data-i18n="common.home">Beranda</a>
          <span>/</span>
          <span class="current" data-i18n="nav.pickup">Pickup</span>
        </nav>
```
- **Boleh / Tidak Boleh Diubah:** Boleh ubah label yang tampil. Jangan ubah struktur `<nav>`, atribut `aria-label`, atau `href="../index.html"`.
- **Langkah Pemeriksaan:** Klik tautan Beranda pada breadcrumb dan pastikan kembali ke `index.html` dengan mulus.

---
## File: `Rapi_Kembali_WEBSITE/pages/standar-penanganan.html`

### 1. Title Halaman
- **Lokasi Folder & Nama File:** `Rapi_Kembali_WEBSITE/pages/standar-penanganan.html`
- **Kata Kunci Pencarian (Ctrl+F):** `<title>`
- **Posisi Pemasangan:** Ganti tepat satu baris `<title>...</title>` di dalam `<head>`.
- **Potongan Kode Asli (Verbatim):**
```html
<title>Standar &amp; FAQ — Rapi Kembali Laundry</title>
```
- **Potongan Kode Pengganti Lengkap (Contoh Domain `https://rapikembali.co.id`):**
```html
<title>Standar &amp; FAQ — Nama Bisnis Anda Laundry</title>
```
- **Boleh / Tidak Boleh Diubah:** Boleh ubah teks judul (maks. ~60 karakter). Jangan hapus tag `<title>` atau `</title>`.
- **Langkah Pemeriksaan:** Buka halaman di browser dan pastikan teks pada tab browser berubah sesuai judul baru; perbarui juga `RAPI_I18N.id.meta` & `en.meta` di `assets/js/translations.js` agar tidak tertimpa JS saat load.

### 2. Meta Description
- **Lokasi Folder & Nama File:** `Rapi_Kembali_WEBSITE/pages/standar-penanganan.html`
- **Kata Kunci Pencarian (Ctrl+F):** `name="description"`
- **Posisi Pemasangan:** Ganti seluruh baris `<meta name="description" ...>` tepat di bawah `<title>`.
- **Potongan Kode Asli (Verbatim):**
```html
<meta name="description" content="Standar penanganan pakaian, pemisahan warna, deterjen terukur, penanganan noda realistis, serta FAQ pelanggan Rapi Kembali.">
```
- **Potongan Kode Pengganti Lengkap (Contoh Domain `https://rapikembali.co.id`):**
```html
<meta name="description" content="Standar penanganan pakaian, pemisahan warna, deterjen terukur, penanganan noda realistis, serta FAQ pelanggan Nama Bisnis Anda.">
```
- **Boleh / Tidak Boleh Diubah:** Boleh ubah isi atribut `content="..."` (ideal 120–160 karakter). Jangan ubah `name="description"` atau menghapus tanda kutip.
- **Langkah Pemeriksaan:** Periksa lewat Inspect Element → `<head>` atau View Page Source (`Ctrl+U`) untuk memastikan `content` tampil utuh tanpa kutip ganda yang terputus.

### 3. Meta Robots & Canonical URL
- **Lokasi Folder & Nama File:** `Rapi_Kembali_WEBSITE/pages/standar-penanganan.html`
- **Kata Kunci Pencarian (Ctrl+F):** `rel="canonical"`
- **Posisi Pemasangan:** Ganti kedua baris robots dan canonical tepat di bawah meta description.
- **Potongan Kode Asli (Verbatim):**
```html
<meta name="robots" content="index, follow">
  <link rel="canonical" href="https://rapikembali.example/pages/standar-penanganan.html">
```
- **Potongan Kode Pengganti Lengkap (Contoh Domain `https://rapikembali.co.id`):**
```html
<meta name="robots" content="index, follow">
  <link rel="canonical" href="https://rapikembali.co.id/pages/standar-penanganan.html">
```
- **Boleh / Tidak Boleh Diubah:** Boleh ganti domain `https://rapikembali.example` ke domain HTTPS asli. Jangan ubah `index, follow` kecuali halaman sengaja disembunyikan dari Google, dan jangan gunakan path relatif di `href` canonical.
- **Langkah Pemeriksaan:** Pastikan URL canonical diawali `https://`, mengarah tepat ke halaman ini, dan mengembalikan status HTTP 200 setelah diunggah.

### 4. Favicon
- **Lokasi Folder & Nama File:** `Rapi_Kembali_WEBSITE/pages/standar-penanganan.html`
- **Kata Kunci Pencarian (Ctrl+F):** `rel="icon"`
- **Posisi Pemasangan:** Ganti baris `<link rel="icon" ...>` tepat di bawah canonical.
- **Potongan Kode Asli (Verbatim):**
```html
<link rel="icon" type="image/svg+xml" href="../favicon.svg">
```
- **Potongan Kode Pengganti Lengkap (Contoh Domain `https://rapikembali.co.id`):**
```html
<link rel="icon" type="image/svg+xml" href="../favicon.svg">
```
- **Boleh / Tidak Boleh Diubah:** Jika mengganti file `favicon.svg` dengan logo baru, pertahankan nama file yang sama atau sesuaikan atribut `type` (mis. `image/png` untuk `.png`) dan path relatif (`favicon.svg` di root, `../favicon.svg` di `pages/`).
- **Langkah Pemeriksaan:** Hard-refresh browser (`Ctrl+Shift+R`) dan pastikan ikon tab browser muncul tanpa error 404 di tab Network.

### 5. Open Graph (WhatsApp / Facebook Share)
- **Lokasi Folder & Nama File:** `Rapi_Kembali_WEBSITE/pages/standar-penanganan.html`
- **Kata Kunci Pencarian (Ctrl+F):** `property="og:type"`
- **Posisi Pemasangan:** Ganti seluruh blok 7 baris `<meta property="og:...">` di dalam `<head>`.
- **Potongan Kode Asli (Verbatim):**
```html
<meta property="og:type" content="website">
  <meta property="og:site_name" content="Rapi Kembali">
  <meta property="og:locale" content="id_ID">
  <meta property="og:url" content="https://rapikembali.example/pages/standar-penanganan.html">
  <meta property="og:title" content="Standar &amp; FAQ — Rapi Kembali Laundry">
  <meta property="og:description" content="Standar penanganan pakaian, pemisahan warna, deterjen terukur, penanganan noda realistis, serta FAQ pelanggan Rapi Kembali.">
  <meta property="og:image" content="https://rapikembali.example/assets/images/detail-brush-bottle.webp">
```
- **Potongan Kode Pengganti Lengkap (Contoh Domain `https://rapikembali.co.id`):**
```html
<meta property="og:type" content="website">
  <meta property="og:site_name" content="Nama Bisnis Anda">
  <meta property="og:locale" content="id_ID">
  <meta property="og:url" content="https://rapikembali.co.id/pages/standar-penanganan.html">
  <meta property="og:title" content="Standar &amp; FAQ — Nama Bisnis Anda Laundry">
  <meta property="og:description" content="Standar penanganan pakaian, pemisahan warna, deterjen terukur, penanganan noda realistis, serta FAQ pelanggan Nama Bisnis Anda.">
  <meta property="og:image" content="https://rapikembali.co.id/assets/images/detail-brush-bottle.webp">
```
- **Boleh / Tidak Boleh Diubah:** Boleh ubah domain, `og:site_name`, `og:title`, `og:description`, dan URL absolut `og:image`. Jangan ubah `og:type` atau memakai path gambar relatif.
- **Langkah Pemeriksaan:** Uji URL publik setelah deploy menggunakan Meta Sharing Debugger atau kirim tautan ke WhatsApp untuk memastikan pratinjau judul dan gambar muncul.

### 6. Twitter / X Card
- **Lokasi Folder & Nama File:** `Rapi_Kembali_WEBSITE/pages/standar-penanganan.html`
- **Kata Kunci Pencarian (Ctrl+F):** `name="twitter:card"`
- **Posisi Pemasangan:** Ganti blok 4 baris `<meta name="twitter:...">` tepat di bawah blok Open Graph.
- **Potongan Kode Asli (Verbatim):**
```html
<meta name="twitter:card" content="summary_large_image">
  <meta name="twitter:title" content="Standar &amp; FAQ — Rapi Kembali Laundry">
  <meta name="twitter:description" content="Standar penanganan pakaian, pemisahan warna, deterjen terukur, penanganan noda realistis, serta FAQ pelanggan Rapi Kembali.">
  <meta name="twitter:image" content="https://rapikembali.example/assets/images/detail-brush-bottle.webp">
```
- **Potongan Kode Pengganti Lengkap (Contoh Domain `https://rapikembali.co.id`):**
```html
<meta name="twitter:card" content="summary_large_image">
  <meta name="twitter:title" content="Standar &amp; FAQ — Nama Bisnis Anda Laundry">
  <meta name="twitter:description" content="Standar penanganan pakaian, pemisahan warna, deterjen terukur, penanganan noda realistis, serta FAQ pelanggan Nama Bisnis Anda.">
  <meta name="twitter:image" content="https://rapikembali.co.id/assets/images/detail-brush-bottle.webp">
```
- **Boleh / Tidak Boleh Diubah:** Boleh sesuaikan `twitter:title`, `twitter:description`, dan URL absolut `twitter:image`. Jangan ubah `summary_large_image` bila memakai gambar lanskap.
- **Langkah Pemeriksaan:** Pastikan `twitter:image` dapat dibuka langsung di tab baru tanpa error 404.

### 7. Structured Data Schema.org (JSON-LD)
- **Lokasi Folder & Nama File:** `Rapi_Kembali_WEBSITE/pages/standar-penanganan.html`
- **Kata Kunci Pencarian (Ctrl+F):** `application/ld+json`
- **Posisi Pemasangan:** Ganti seluruh isi blok `<script type="application/ld+json"> ... </script>` sebelum `</head>`.
- **Potongan Kode Asli (Verbatim):**
```html
<script type="application/ld+json">
  {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    "mainEntity": [
      {
        "@type": "Question",
        "name": "Apakah pakaian saya dicampur dengan pelanggan lain?",
        "acceptedAnswer": {
          "@type": "Answer",
          "text": "Tidak. Rapi Kembali menerapkan prinsip 1 drum 1 pelanggan untuk seluruh layanan kiloan dan bedcover."
        }
      },
      {
        "@type": "Question",
        "name": "Berapa minimum order untuk cuci kiloan?",
        "acceptedAnswer": {
          "@type": "Answer",
          "text": "Minimum order untuk cuci setrika kiloan maupun setrika uap adalah 3 kg per nota."
        }
      },
      {
        "@type": "Question",
        "name": "Apakah bisa memilih tanpa pewangi atau deterjen sensitif?",
        "acceptedAnswer": {
          "@type": "Answer",
          "text": "Bisa. Cukup cantumkan catatan tanpa pewangi pada form pickup atau sampaikan saat drop-off tanpa biaya tambahan."
        }
      },
      {
        "@type": "Question",
        "name": "Bagaimana jika ada noda membandel seperti tinta atau minyak?",
        "acceptedAnswer": {
          "@type": "Answer",
          "text": "Petugas akan memeriksa usia noda dan jenis kain terlebih dahulu lalu mengonfirmasi opsi penanganan serta estimasi biaya sebelum memproses."
        }
      },
      {
        "@type": "Question",
        "name": "Apakah formulir pickup di website langsung memesan kurir otomatis?",
        "acceptedAnswer": {
          "@type": "Answer",
          "text": "Belum. Situs statis ini menyusun ringkasan pesanan di browser lalu mengarahkannya ke WhatsApp admin untuk konfirmasi slot kurir secara manual."
        }
      },
      {
        "@type": "Question",
        "name": "Bagaimana metode pembayarannya?",
        "acceptedAnswer": {
          "@type": "Answer",
          "text": "Pembayaran dilakukan saat penjemputan/pengantaran atau di konter melalui tunai, QRIS, maupun transfer bank (tidak ada checkout online di demo ini)."
        }
      }
    ]
  }
  </script>
```
- **Potongan Kode Pengganti Lengkap (Contoh Domain `https://rapikembali.co.id`):**
```html
<script type="application/ld+json">
  {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    "mainEntity": [
      {
        "@type": "Question",
        "name": "Apakah pakaian saya dicampur dengan pelanggan lain?",
        "acceptedAnswer": {
          "@type": "Answer",
          "text": "Tidak. Rapi Kembali menerapkan prinsip 1 drum 1 pelanggan untuk seluruh layanan kiloan dan bedcover."
        }
      },
      {
        "@type": "Question",
        "name": "Berapa minimum order untuk cuci kiloan?",
        "acceptedAnswer": {
          "@type": "Answer",
          "text": "Minimum order untuk cuci setrika kiloan maupun setrika uap adalah 3 kg per nota."
        }
      },
      {
        "@type": "Question",
        "name": "Apakah bisa memilih tanpa pewangi atau deterjen sensitif?",
        "acceptedAnswer": {
          "@type": "Answer",
          "text": "Bisa. Cukup cantumkan catatan tanpa pewangi pada form pickup atau sampaikan saat drop-off tanpa biaya tambahan."
        }
      },
      {
        "@type": "Question",
        "name": "Bagaimana jika ada noda membandel seperti tinta atau minyak?",
        "acceptedAnswer": {
          "@type": "Answer",
          "text": "Petugas akan memeriksa usia noda dan jenis kain terlebih dahulu lalu mengonfirmasi opsi penanganan serta estimasi biaya sebelum memproses."
        }
      },
      {
        "@type": "Question",
        "name": "Apakah formulir pickup di website langsung memesan kurir otomatis?",
        "acceptedAnswer": {
          "@type": "Answer",
          "text": "Belum. Situs statis ini menyusun ringkasan pesanan di browser lalu mengarahkannya ke WhatsApp admin untuk konfirmasi slot kurir secara manual."
        }
      },
      {
        "@type": "Question",
        "name": "Bagaimana metode pembayarannya?",
        "acceptedAnswer": {
          "@type": "Answer",
          "text": "Pembayaran dilakukan saat penjemputan/pengantaran atau di konter melalui tunai, QRIS, maupun transfer bank (tidak ada checkout online di demo ini)."
        }
      }
    ]
  }
  </script>
```
- **Boleh / Tidak Boleh Diubah:** Boleh ubah nilai string (nama, alamat, telepon, URL, teks FAQ). Jangan menghapus tanda koma antar properti, kurung kurawal `{ }`, atau struktur `@context`/`@type`.
- **Langkah Pemeriksaan:** Validasi blok JSON-LD melalui Google Rich Results Test atau Schema.org Validator setelah diubah dan pastikan 0 error sintaks.

### 8. Heading Utama (H1)
- **Lokasi Folder & Nama File:** `Rapi_Kembali_WEBSITE/pages/standar-penanganan.html`
- **Kata Kunci Pencarian (Ctrl+F):** `<h1`
- **Posisi Pemasangan:** Ganti teks di dalam tag `<h1>...</h1>` pada area pembuka `<main>`.
- **Potongan Kode Asli (Verbatim):**
```html
<h1 class="page-title" data-i18n="standards.title">Standar penanganan pakaian &amp; tanya jawab umum</h1>
```
- **Potongan Kode Pengganti Lengkap (Contoh Domain `https://rapikembali.co.id`):**
```html
<h1 class="page-title" data-i18n="standards.title">Standar penanganan pakaian &amp; tanya jawab umum</h1>
```
- **Boleh / Tidak Boleh Diubah:** Boleh ubah teks judul utama untuk menyertakan kata kunci layanan & lokasi. Jangan ubah atribut `class`, `data-i18n` (kecuali terjemahan di `translations.js` ikut diperbarui), dan jangan menambah `<h1>` kedua di halaman yang sama.
- **Langkah Pemeriksaan:** Pastikan hanya ada tepat 1 tag `<h1>` per halaman dan teksnya rapi di desktop maupun layar HP 390px.

### 9. Gambar Pertama (`<img>`) & Atribut `alt`
- **Lokasi Folder & Nama File:** `Rapi_Kembali_WEBSITE/pages/standar-penanganan.html`
- **Kata Kunci Pencarian (Ctrl+F):** `<img`
- **Posisi Pemasangan:** Cari tag `<img` pertama di area `<main>` untuk menyesuaikan deskripsi `alt`.
- **Potongan Kode Asli (Verbatim):**
```html
<img src="../assets/images/detail-brush-bottle.webp" alt="Peralatan sikat bulu kuda lembut dan botol pembersih pH-netral di workshop Rapi Kembali" loading="lazy">
```
- **Potongan Kode Pengganti Lengkap (Contoh Domain `https://rapikembali.co.id`):**
```html
<img src="../assets/images/detail-brush-bottle.webp" alt="Peralatan sikat bulu kuda lembut dan botol pembersih pH-netral di workshop Nama Bisnis Anda" loading="lazy">
```
- **Boleh / Tidak Boleh Diubah:** Boleh perjelas deskripsi `alt="..."` agar sesuai foto asli Anda. Jangan mengubah path folder `assets/images/` atau menghapus file agar jumlah foto tetap tepat 12 file `.webp`.
- **Langkah Pemeriksaan:** Periksa gambar tampil tajam, tidak terdistorsi, dan memiliki teks `alt` deskriptif di Inspect Element.

### 10. Breadcrumb Navigasi
- **Lokasi Folder & Nama File:** `Rapi_Kembali_WEBSITE/pages/standar-penanganan.html`
- **Kata Kunci Pencarian (Ctrl+F):** `class="breadcrumb"`
- **Posisi Pemasangan:** Ganti teks label halaman saat ini di dalam `<nav class="breadcrumb">...</nav>` bila nama halaman diubah.
- **Potongan Kode Asli (Verbatim):**
```html
<nav class="breadcrumb" aria-label="Breadcrumb">
          <a href="../index.html" data-i18n="common.home">Beranda</a>
          <span>/</span>
          <span class="current" data-i18n="nav.standards">Standar &amp; FAQ</span>
        </nav>
```
- **Potongan Kode Pengganti Lengkap (Contoh Domain `https://rapikembali.co.id`):**
```html
<nav class="breadcrumb" aria-label="Breadcrumb">
          <a href="../index.html" data-i18n="common.home">Beranda</a>
          <span>/</span>
          <span class="current" data-i18n="nav.standards">Standar &amp; FAQ</span>
        </nav>
```
- **Boleh / Tidak Boleh Diubah:** Boleh ubah label yang tampil. Jangan ubah struktur `<nav>`, atribut `aria-label`, atau `href="../index.html"`.
- **Langkah Pemeriksaan:** Klik tautan Beranda pada breadcrumb dan pastikan kembali ke `index.html` dengan mulus.

---
## File Konfigurasi Root & JavaScript

### 11. Konfigurasi Perayap (`robots.txt`)
- **Lokasi Folder & Nama File:** `Rapi_Kembali_WEBSITE/robots.txt`
- **Kata Kunci Pencarian (Ctrl+F):** `Sitemap:`
- **Posisi Pemasangan:** Ganti baris `Sitemap:` di file `robots.txt` pada folder root.
- **Potongan Kode Asli (Verbatim):**
```html
User-agent: *
Allow: /

Sitemap: https://rapikembali.example/sitemap.xml
```
- **Potongan Kode Pengganti Lengkap (Contoh Domain `https://rapikembali.co.id`):**
```html
User-agent: *
Allow: /

Sitemap: https://rapikembali.co.id/sitemap.xml
```
- **Boleh / Tidak Boleh Diubah:** Boleh ganti URL domain pada `Sitemap:`. Jangan tambahkan `Disallow: /` karena akan memblokir seluruh halaman dari Google.
- **Langkah Pemeriksaan:** Akses `https://domainanda.co.id/robots.txt` setelah deploy dan pastikan URL sitemap dapat dibuka.

### 12. Peta Situs (`sitemap.xml`)
- **Lokasi Folder & Nama File:** `Rapi_Kembali_WEBSITE/sitemap.xml`
- **Kata Kunci Pencarian (Ctrl+F):** `rapikembali.example`
- **Posisi Pemasangan:** Ganti seluruh URL `https://rapikembali.example` dengan domain produksi HTTPS Anda.
- **Potongan Kode Asli (Verbatim):**
```html
<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
  <url>
    <loc>https://rapikembali.example/</loc>
    <lastmod>2026-12-22</lastmod>
    <priority>1.0</priority>
  </url>
  <url>
    <loc>https://rapikembali.example/pages/tentang.html</loc>
    <lastmod>2026-12-22</lastmod>
    <priority>0.8</priority>
  </url>
  <url>
    <loc>https://rapikembali.example/pages/layanan.html</loc>
    <lastmod>2026-12-22</lastmod>
    <priority>0.9</priority>
  </url>
  <url>
    <loc>https://rapikembali.example/pages/detail-perawatan.html</loc>
    <lastmod>2026-12-22</lastmod>
    <priority>0.8</priority>
  </url>
  <url>
    <loc>https://rapikembali.example/pages/harga.html</loc>
    <lastmod>2026-12-22</lastmod>
    <priority>0.9</priority>
  </url>
  <url>
    <loc>https://rapikembali.example/pages/alur-pemesanan.html</loc>
    <lastmod>2026-12-22</lastmod>
    <priority>0.8</priority>
  </url>
  <url>
    <loc>https://rapikembali.example/pages/pickup-delivery.html</loc>
    <lastmod>2026-12-22</lastmod>
    <priority>0.9</priority>
  </url>
  <url>
    <loc>https://rapikembali.example/pages/standar-penanganan.html</loc>
    <lastmod>2026-12-22</lastmod>
    <priority>0.8</priority>
  </url>
</urlset>
```
- **Potongan Kode Pengganti Lengkap (Contoh Domain `https://rapikembali.co.id`):**
```html
<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
  <url>
    <loc>https://rapikembali.co.id/</loc>
    <lastmod>2026-12-22</lastmod>
    <priority>1.0</priority>
  </url>
  <url>
    <loc>https://rapikembali.co.id/pages/tentang.html</loc>
    <lastmod>2026-12-22</lastmod>
    <priority>0.8</priority>
  </url>
  <url>
    <loc>https://rapikembali.co.id/pages/layanan.html</loc>
    <lastmod>2026-12-22</lastmod>
    <priority>0.9</priority>
  </url>
  <url>
    <loc>https://rapikembali.co.id/pages/detail-perawatan.html</loc>
    <lastmod>2026-12-22</lastmod>
    <priority>0.8</priority>
  </url>
  <url>
    <loc>https://rapikembali.co.id/pages/harga.html</loc>
    <lastmod>2026-12-22</lastmod>
    <priority>0.9</priority>
  </url>
  <url>
    <loc>https://rapikembali.co.id/pages/alur-pemesanan.html</loc>
    <lastmod>2026-12-22</lastmod>
    <priority>0.8</priority>
  </url>
  <url>
    <loc>https://rapikembali.co.id/pages/pickup-delivery.html</loc>
    <lastmod>2026-12-22</lastmod>
    <priority>0.9</priority>
  </url>
  <url>
    <loc>https://rapikembali.co.id/pages/standar-penanganan.html</loc>
    <lastmod>2026-12-22</lastmod>
    <priority>0.8</priority>
  </url>
</urlset>
```
- **Boleh / Tidak Boleh Diubah:** Boleh ubah domain dan nilai `<lastmod>` sesuai tanggal pembaruan. Jangan hapus salah satu dari 8 blok `<url>` atau merusak tag penutup `</urlset>`.
- **Langkah Pemeriksaan:** Validasi XML di browser (harus tampil tanpa error parse) lalu kirimkan ke Google Search Console.

### 13. Konfigurasi Global JavaScript (`RAPI_CONFIG`)
- **Lokasi Folder & Nama File:** `Rapi_Kembali_WEBSITE/assets/js/translations.js`
- **Kata Kunci Pencarian (Ctrl+F):** `window.RAPI_CONFIG`
- **Posisi Pemasangan:** Ganti nilai di dalam objek `window.RAPI_CONFIG` pada baris paling atas file `translations.js`.
- **Potongan Kode Asli (Verbatim):**
```html
window.RAPI_CONFIG = {
  brand: 'Rapi Kembali',
  domain: 'https://rapikembali.example',
  phoneDisplay: '+62 815-0000-0590',
  whatsappNumber: '6281500000590',
  email: 'halo@rapikembali.example',
  instagram: 'https://instagram.com/rapikembali.demo',
  tiktok: 'https://tiktok.com/@rapikembali.demo',
  mapsUrl: 'https://maps.google.com/?q=-6.2297,106.8473',
  mapsEmbed: 'https://maps.google.com/maps?q=-6.2297,106.8473&z=15&output=embed',
  coords: { lat: -6.2297, lng: 106.8473 },
  storageKey: 'rapi_kembali_lang',
  defaultLang: 'id',
};
```
- **Potongan Kode Pengganti Lengkap (Contoh Domain `https://rapikembali.co.id`):**
```html
window.RAPI_CONFIG = {
  brand: 'Nama Bisnis Anda',
  domain: 'https://rapikembali.co.id',
  phoneDisplay: '+62 812-3456-7890',
  whatsappNumber: '6281234567890',
  email: 'halo@rapikembali.co.id',
  instagram: 'https://instagram.com/rapikembali.demo',
  tiktok: 'https://tiktok.com/@rapikembali.demo',
  mapsUrl: 'https://maps.google.com/?q=-6.2297,106.8473',
  mapsEmbed: 'https://maps.google.com/maps?q=-6.2297,106.8473&z=15&output=embed',
  coords: { lat: -6.2297, lng: 106.8473 },
  storageKey: 'rapi_kembali_lang',
  defaultLang: 'id',
};
```
- **Boleh / Tidak Boleh Diubah:** Boleh ubah nilai string dan angka koordinat. Jangan ubah nama properti objek (`whatsappNumber`, `storageKey`, dll.) atau menghapus tanda koma/kutip.
- **Langkah Pemeriksaan:** Muat ulang `index.html`, tekan `F12` → Console (pastikan 0 error merah), lalu klik tombol WhatsApp dan saklar bahasa ID/EN.

