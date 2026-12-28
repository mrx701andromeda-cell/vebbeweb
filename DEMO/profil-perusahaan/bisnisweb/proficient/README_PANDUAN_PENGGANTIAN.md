# Panduan Penggantian Konten & SEO — Nusaforma (D049)

Panduan ini disusun mengikuti struktur asli folder paket statis **`NUSAFORMA_WEBSITE/`** (8 halaman HTML, 12 foto WebP, CSS3 murni modular, Vanilla JS dwibahasa ID/EN).

## 1. Penggantian Identitas Merek, Kontak & Bahasa (`assets/js/`)
- **Nomor WhatsApp:** Buka `assets/js/main.js`, cari (`Ctrl+F`) `WA_NUMBER = '6281100000490'`, lalu ganti dengan nomor WhatsApp bisnis resmi (format kode negara tanpa `+`, spasi, atau tanda hubung). Lakukan juga penggantian string `https://wa.me/6281100000490` di seluruh 8 file HTML.
- **Seluruh Teks ID/EN & Data Demo:** Buka `assets/js/translations.js`. Ganti nilai teks pada blok `id: { ... }` dan padanannya di `en: { ... }` (jangan mengubah nama kunci di sebelah kiri tanda titik dua `:`). Karena `main.js` menerapkan atribut `data-i18n`, pembaruan `<title>` dan `<meta name="description">` juga perlu diselaraskan dengan kunci `meta_*_title` dan `meta_*_desc` di `translations.js`.
- **Alamat, Email, Instagram & Jam Kerja:** Perbarui kunci `footer_addr`, `footer_hours`, `footer_email`, `footer_phone` di `translations.js`, teks fallback di `<footer>` seluruh 8 file HTML, serta alamat/peta di `pages/portofolio.html`.
- **Penting:** Untuk mengganti tampilan `<title>` dan `<meta name="description">` saat dibuka di mesin pencari (Google), **wajib ubah file HTML secara langsung** sesuai Bagian 3 di bawah ini, lalu samakan nilainya pada kunci `meta_*` di `assets/js/translations.js`.

## 2. Penggantian 12 Foto WebP (`assets/images/`) & Logo
Timpa file di dalam `assets/images/` menggunakan **nama file yang sama persis** agar seluruh referensi HTML dan 12 pelat Lightbox di `assets/js/main.js` tetap berfungsi tanpa perubahan kode:
- `01-hq-atrium.webp` — Hero utama Beranda & Galeri PL.01
- `02-studio-team.webp` — Profil/Tim & Galeri PL.02
- `03-boardroom-fitout.webp` — Proyek unggulan Beranda & Galeri PL.03
- `04-modular-workspace.webp` — Solusi Industri (Kantor) & Galeri PL.04
- `05-scale-model.webp` — Keunggulan & Standar & Galeri PL.05
- `06-tower-lobby.webp` — Solusi Industri (Hospitality) & Galeri PL.06
- `07-cobalt-wall-detail.webp` — Detail arsitektur & Galeri PL.07
- `08-team-model-detail.webp` — Tim/Proses & Galeri PL.08
- `09-acoustic-panel-detail.webp` — Detail Layanan & Galeri PL.09
- `10-focus-pods-detail.webp` — Solusi Industri (Ritel) & Galeri PL.10
- `11-drafting-detail.webp` — Proses Kerja Detail Layanan & Galeri PL.11
- `12-lobby-lighting-detail.webp` — Solusi Industri (Edukasi) & Galeri PL.12

Untuk mengganti logo, perbarui `favicon.svg`, `assets/icons/emblems.svg`, dan elemen `<svg class="brand-svg" ...>` di dalam `<header>` dan `<footer>` seluruh 8 file HTML.

---

## 3. Panduan Wajib Penggantian SEO per File HTML (Verbatim)

Setiap item di bawah ini memuat potongan kode asli **persis sebagaimana tertulis di file paket** tanpa disingkat, lengkap dengan penanda `Ctrl+F`, posisi pemasangan, contoh pengganti produksi (`https://nusaforma.co.id/`), aturan boleh/tidak boleh diubah, dan langkah pemeriksaan.

### 3.1 `index.html` — Beranda Perusahaan

#### A. Meta SEO, Canonical, OpenGraph & Twitter Card
- **Lokasi folder & nama file HTML:** root paket (`NUSAFORMA_WEBSITE/`), file `index.html`
- **Kata kunci/penanda pencarian (`Ctrl+F`):** `<link rel="canonical" href="https://nusaforma-demo.id/">`
- **Potongan kode HTML asli yang harus ditemukan (verbatim):**
```html
  <title>Nusaforma — Perencanaan Ruang &amp; Konstruksi Terpadu</title>
  <meta name="description" content="Profil perusahaan Nusaforma: arsitektur komersial, fit-out kantor, rekayasa MEP, dan manajemen proyek terpadu. Data angka &amp; kontak bersifat demo.">
  <meta name="robots" content="index, follow">
  <link rel="canonical" href="https://nusaforma-demo.id/">
  <link rel="icon" href="./favicon.svg" type="image/svg+xml">
  <meta property="og:type" content="website">
  <meta property="og:site_name" content="Nusaforma">
  <meta property="og:locale" content="id_ID">
  <meta property="og:title" content="Nusaforma — Perencanaan Ruang &amp; Konstruksi Terpadu">
  <meta property="og:description" content="Profil perusahaan Nusaforma: arsitektur komersial, fit-out kantor, rekayasa MEP, dan manajemen proyek terpadu (demo).">
  <meta property="og:url" content="https://nusaforma-demo.id/">
  <meta property="og:image" content="https://nusaforma-demo.id/assets/images/01-hq-atrium.webp">
  <meta name="twitter:card" content="summary_large_image">
  <meta name="twitter:title" content="Nusaforma — Perencanaan Ruang &amp; Konstruksi Terpadu">
  <meta name="twitter:description" content="Solusi arsitektur komersial, interior fit-out, dan rekayasa MEP terpadu.">
  <meta name="twitter:image" content="https://nusaforma-demo.id/assets/images/01-hq-atrium.webp">
```
- **Instruksi posisi pemasangan kode:** Di dalam elemen `<head>`, **ganti seluruh blok** mulai dari baris `<title>...</title>` sampai dengan `<meta name="twitter:image" ...>` tepat sebelum tag `<link rel="preconnect" href="https://fonts.googleapis.com">`.
- **Potongan kode HTML pengganti secara lengkap (contoh produksi):**
```html
  <title>Nusaforma — Arsitektur Komersial &amp; Design-Build Terpadu</title>
  <meta name="description" content="Profil perusahaan Nusaforma: arsitektur komersial, fit-out kantor, rekayasa MEP, dan manajemen proyek terpadu. Layanan profesional terintegrasi untuk ruang komersial modern.">
  <meta name="robots" content="index, follow">
  <link rel="canonical" href="https://nusaforma.co.id/">
  <link rel="icon" href="./favicon.svg" type="image/svg+xml">
  <meta property="og:type" content="website">
  <meta property="og:site_name" content="Nusaforma">
  <meta property="og:locale" content="id_ID">
  <meta property="og:title" content="Nusaforma — Perencanaan Ruang &amp; Konstruksi Terpadu">
  <meta property="og:description" content="Profil perusahaan Nusaforma: arsitektur komersial, fit-out kantor, rekayasa MEP, dan manajemen proyek terpadu.">
  <meta property="og:url" content="https://nusaforma.co.id/">
  <meta property="og:image" content="https://nusaforma.co.id/assets/images/01-hq-atrium.webp">
  <meta name="twitter:card" content="summary_large_image">
  <meta name="twitter:title" content="Nusaforma — Perencanaan Ruang &amp; Konstruksi Terpadu">
  <meta name="twitter:description" content="Solusi arsitektur komersial, interior fit-out, dan rekayasa MEP terpadu.">
  <meta name="twitter:image" content="https://nusaforma.co.id/assets/images/01-hq-atrium.webp">
```
- **Bagian yang BOLEH diubah:** Teks di dalam `<title>`, nilai `content="..."` pada `description`, `og:title`, `og:description`, `twitter:title`, `twitter:description`, serta domain `https://nusaforma.co.id` menjadi domain resmi Anda. Sesuaikan path gambar `og:image`/`twitter:image` jika file gambar diganti.
- **Bagian yang TIDAK BOLEH diubah:** Atribut `name="robots"`, `rel="icon"`, `href="../favicon.svg"` (atau `./favicon.svg` di `index.html`), `property="og:type"`, `property="og:locale"`, `name="twitter:card"`, serta tag `<link rel="stylesheet" ...>`.
- **Langkah pemeriksaan setelah penggantian:** Buka `index.html` di browser → klik kanan **View Page Source** (`Ctrl+U`) → pastikan `<title>`, `canonical`, `og:url`, dan `og:image` sudah menampilkan domain resmi tanpa kata `nusaforma-demo.id`. Periksa juga pratinjau judul tab setelah JS selesai dimuat (samakan kunci `meta_*` di `assets/js/translations.js`).

#### B. Data Terstruktur JSON-LD (`application/ld+json`)
- **Lokasi folder & nama file HTML:** root paket (`NUSAFORMA_WEBSITE/`), file `index.html`
- **Kata kunci/penanda pencarian (`Ctrl+F`):** `<script type="application/ld+json">`
- **Potongan kode HTML asli yang harus ditemukan (verbatim):**
```html
  <script type="application/ld+json">
  {
    "@context": "https://schema.org",
    "@type": "Organization",
    "name": "Nusaforma",
    "url": "https://nusaforma-demo.id/",
    "logo": "https://nusaforma-demo.id/favicon.svg",
    "description": "Perusahaan perencanaan ruang komersial, interior fit-out, dan rekayasa MEP terpadu (data demo).",
    "address": {
      "@type": "PostalAddress",
      "streetAddress": "Menara Arkadia Lt. 12 (Demo), Jl. TB Simatupang Kav. 88",
      "addressLocality": "Jakarta Selatan",
      "postalCode": "12520",
      "addressCountry": "ID"
    },
    "contactPoint": {
      "@type": "ContactPoint",
      "telephone": "+62-811-0000-0490",
      "contactType": "sales"
    }
  }
  </script>
```
- **Instruksi posisi pemasangan kode:** Di bagian bawah `<head>`, tepat setelah `<link rel="stylesheet" ...>` dan sebelum `</head>`. Ganti seluruh blok `<script type="application/ld+json">...</script>`.
- **Potongan kode HTML pengganti secara lengkap (contoh produksi):**
```html
  <script type="application/ld+json">
  {
    "@context": "https://schema.org",
    "@type": "Organization",
    "name": "Nusaforma",
    "url": "https://nusaforma.co.id/",
    "logo": "https://nusaforma.co.id/favicon.svg",
    "description": "Perusahaan perencanaan ruang komersial, interior fit-out, dan rekayasa MEP terpadu (data demo).",
    "address": {
      "@type": "PostalAddress",
      "streetAddress": "Menara Arkadia Lt. 12, Jl. TB Simatupang Kav. 88",
      "addressLocality": "Jakarta Selatan",
      "postalCode": "12520",
      "addressCountry": "ID"
    },
    "contactPoint": {
      "@type": "ContactPoint",
      "telephone": "+62-812-3456-7890",
      "contactType": "sales"
    }
  }
  </script>
```
- **Bagian yang BOLEH diubah:** Nilai string URL domain, nama perusahaan, email, nomor telepon, alamat, serta teks pertanyaan/jawaban FAQ (`pages/keunggulan.html`).
- **Bagian yang TIDAK BOLEH diubah:** Struktur kurung kurawal `{}` / siku `[]`, properti `@context`, `@type`, `itemListElement`, `position`, `mainEntity`, `acceptedAnswer`, tanda koma pemisah, dan tanda kutip ganda JSON.
- **Langkah pemeriksaan setelah penggantian:** Salin isi di antara tag `<script type="application/ld+json">` dan `</script>`, lalu validasi menggunakan **Google Rich Results Test** atau JSON Validator. Pastikan status *Valid* dengan 0 syntax error.

#### C. Heading Utama (`<h1>`)
- **Lokasi folder & nama file HTML:** root paket (`NUSAFORMA_WEBSITE/`), file `index.html`
- **Kata kunci/penanda pencarian (`Ctrl+F`):** `<h1 class=`
- **Potongan kode HTML asli yang harus ditemukan (verbatim):**
```html
<h1 class="h-hero" style="margin-top:16px;" data-i18n="home_h1">Membangun ruang kerja yang presisi, modular, dan siap tumbuh.</h1>
```
- **Instruksi posisi pemasangan kode:** Di dalam `<main id="main-content">` pada bagian pembuka halaman. Ganti hanya **teks di dalam tag `<h1>...</h1>`** bila ingin mengubah headline utama, serta perbarui nilai kunci `data-i18n` yang sesuai di `assets/js/translations.js` (agar tidak tertimpa kembali saat JavaScript memuat bahasa ID/EN).
- **Potongan kode HTML pengganti secara lengkap:**
```html
<h1 class="h-hero" style="margin-top:16px;" data-i18n="home_h1">Membangun ruang kerja yang presisi, modular, dan siap tumbuh.</h1>
```
- **Bagian yang BOLEH diubah:** Kalimat headline di antara tag pembuka dan penutup `<h1>...</h1>` (selaraskan dengan `translations.js`).
- **Bagian yang TIDAK BOLEH diubah:** Nama tag `<h1>`, atribut `class`, `style`, dan `data-i18n`. Pastikan setiap halaman tetap hanya memiliki **1 tag `<h1>`**.
- **Langkah pemeriksaan setelah penggantian:** Muat ulang `index.html` di browser, uji tombol bahasa `ID` dan `EN`, pastikan hanya ada satu `<h1>` saat diperiksa di DevTools Console (`document.querySelectorAll('h1').length === 1`).

### 3.2 `pages/profil.html` — Profil & Sejarah

#### A. Meta SEO, Canonical, OpenGraph & Twitter Card
- **Lokasi folder & nama file HTML:** folder `NUSAFORMA_WEBSITE/pages/`, file `profil.html`
- **Kata kunci/penanda pencarian (`Ctrl+F`):** `<link rel="canonical" href="https://nusaforma-demo.id/pages/profil.html">`
- **Potongan kode HTML asli yang harus ditemukan (verbatim):**
```html
  <title>Profil &amp; Sejarah — Nusaforma</title>
  <meta name="description" content="Mengenal latar belakang, tonggak perjalanan, visi, misi, dan nilai inti perusahaan Nusaforma dalam membangun ruang kerja dan fasilitas modern.">
  <meta name="robots" content="index, follow">
  <link rel="canonical" href="https://nusaforma-demo.id/pages/profil.html">
  <link rel="icon" href="../favicon.svg" type="image/svg+xml">
  <meta property="og:type" content="website">
  <meta property="og:site_name" content="Nusaforma">
  <meta property="og:locale" content="id_ID">
  <meta property="og:title" content="Profil &amp; Sejarah — Nusaforma">
  <meta property="og:description" content="Identitas perusahaan, sejarah, visi, misi, dan perjalanan Nusaforma (data demo).">
  <meta property="og:url" content="https://nusaforma-demo.id/pages/profil.html">
  <meta property="og:image" content="https://nusaforma-demo.id/assets/images/05-scale-model.webp">
  <meta name="twitter:card" content="summary_large_image">
  <meta name="twitter:title" content="Profil &amp; Sejarah — Nusaforma">
  <meta name="twitter:description" content="Latar belakang, visi, misi, dan arah bisnis Nusaforma.">
  <meta name="twitter:image" content="https://nusaforma-demo.id/assets/images/05-scale-model.webp">
```
- **Instruksi posisi pemasangan kode:** Di dalam elemen `<head>`, **ganti seluruh blok** mulai dari baris `<title>...</title>` sampai dengan `<meta name="twitter:image" ...>` tepat sebelum tag `<link rel="preconnect" href="https://fonts.googleapis.com">`.
- **Potongan kode HTML pengganti secara lengkap (contoh produksi):**
```html
  <title>Profil &amp; Sejarah — Nusaforma</title>
  <meta name="description" content="Mengenal latar belakang, tonggak perjalanan, visi, misi, dan nilai inti perusahaan Nusaforma dalam membangun ruang kerja dan fasilitas modern.">
  <meta name="robots" content="index, follow">
  <link rel="canonical" href="https://nusaforma.co.id/pages/profil.html">
  <link rel="icon" href="../favicon.svg" type="image/svg+xml">
  <meta property="og:type" content="website">
  <meta property="og:site_name" content="Nusaforma">
  <meta property="og:locale" content="id_ID">
  <meta property="og:title" content="Profil &amp; Sejarah — Nusaforma">
  <meta property="og:description" content="Identitas perusahaan, sejarah, visi, misi, dan perjalanan Nusaforma (data demo).">
  <meta property="og:url" content="https://nusaforma.co.id/pages/profil.html">
  <meta property="og:image" content="https://nusaforma.co.id/assets/images/05-scale-model.webp">
  <meta name="twitter:card" content="summary_large_image">
  <meta name="twitter:title" content="Profil &amp; Sejarah — Nusaforma">
  <meta name="twitter:description" content="Latar belakang, visi, misi, dan arah bisnis Nusaforma.">
  <meta name="twitter:image" content="https://nusaforma.co.id/assets/images/05-scale-model.webp">
```
- **Bagian yang BOLEH diubah:** Teks di dalam `<title>`, nilai `content="..."` pada `description`, `og:title`, `og:description`, `twitter:title`, `twitter:description`, serta domain `https://nusaforma.co.id` menjadi domain resmi Anda. Sesuaikan path gambar `og:image`/`twitter:image` jika file gambar diganti.
- **Bagian yang TIDAK BOLEH diubah:** Atribut `name="robots"`, `rel="icon"`, `href="../favicon.svg"` (atau `./favicon.svg` di `index.html`), `property="og:type"`, `property="og:locale"`, `name="twitter:card"`, serta tag `<link rel="stylesheet" ...>`.
- **Langkah pemeriksaan setelah penggantian:** Buka `pages/profil.html` di browser → klik kanan **View Page Source** (`Ctrl+U`) → pastikan `<title>`, `canonical`, `og:url`, dan `og:image` sudah menampilkan domain resmi tanpa kata `nusaforma-demo.id`. Periksa juga pratinjau judul tab setelah JS selesai dimuat (samakan kunci `meta_*` di `assets/js/translations.js`).

#### B. Data Terstruktur JSON-LD (`application/ld+json`)
- **Lokasi folder & nama file HTML:** folder `NUSAFORMA_WEBSITE/pages/`, file `profil.html`
- **Kata kunci/penanda pencarian (`Ctrl+F`):** `<script type="application/ld+json">`
- **Potongan kode HTML asli yang harus ditemukan (verbatim):**
```html
  <script type="application/ld+json">
  {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    "itemListElement": [
      { "@type": "ListItem", "position": 1, "name": "Beranda", "item": "https://nusaforma-demo.id/" },
      { "@type": "ListItem", "position": 2, "name": "Profil & Sejarah", "item": "https://nusaforma-demo.id/pages/profil.html" }
    ]
  }
  </script>
```
- **Instruksi posisi pemasangan kode:** Di bagian bawah `<head>`, tepat setelah `<link rel="stylesheet" ...>` dan sebelum `</head>`. Ganti seluruh blok `<script type="application/ld+json">...</script>`.
- **Potongan kode HTML pengganti secara lengkap (contoh produksi):**
```html
  <script type="application/ld+json">
  {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    "itemListElement": [
      { "@type": "ListItem", "position": 1, "name": "Beranda", "item": "https://nusaforma.co.id/" },
      { "@type": "ListItem", "position": 2, "name": "Profil & Sejarah", "item": "https://nusaforma.co.id/pages/profil.html" }
    ]
  }
  </script>
```
- **Bagian yang BOLEH diubah:** Nilai string URL domain, nama perusahaan, email, nomor telepon, alamat, serta teks pertanyaan/jawaban FAQ (`pages/keunggulan.html`).
- **Bagian yang TIDAK BOLEH diubah:** Struktur kurung kurawal `{}` / siku `[]`, properti `@context`, `@type`, `itemListElement`, `position`, `mainEntity`, `acceptedAnswer`, tanda koma pemisah, dan tanda kutip ganda JSON.
- **Langkah pemeriksaan setelah penggantian:** Salin isi di antara tag `<script type="application/ld+json">` dan `</script>`, lalu validasi menggunakan **Google Rich Results Test** atau JSON Validator. Pastikan status *Valid* dengan 0 syntax error.

#### C. Heading Utama (`<h1>`)
- **Lokasi folder & nama file HTML:** folder `NUSAFORMA_WEBSITE/pages/`, file `profil.html`
- **Kata kunci/penanda pencarian (`Ctrl+F`):** `<h1 class=`
- **Potongan kode HTML asli yang harus ditemukan (verbatim):**
```html
<h1 class="h-xl" style="margin-top:14px;" data-i18n="prof_h1">Mengubah kompleksitas bangunan menjadi proses kerja yang tenang.</h1>
```
- **Instruksi posisi pemasangan kode:** Di dalam `<main id="main-content">` pada bagian pembuka halaman. Ganti hanya **teks di dalam tag `<h1>...</h1>`** bila ingin mengubah headline utama, serta perbarui nilai kunci `data-i18n` yang sesuai di `assets/js/translations.js` (agar tidak tertimpa kembali saat JavaScript memuat bahasa ID/EN).
- **Potongan kode HTML pengganti secara lengkap:**
```html
<h1 class="h-xl" style="margin-top:14px;" data-i18n="prof_h1">Mengubah kompleksitas bangunan menjadi proses kerja yang tenang.</h1>
```
- **Bagian yang BOLEH diubah:** Kalimat headline di antara tag pembuka dan penutup `<h1>...</h1>` (selaraskan dengan `translations.js`).
- **Bagian yang TIDAK BOLEH diubah:** Nama tag `<h1>`, atribut `class`, `style`, dan `data-i18n`. Pastikan setiap halaman tetap hanya memiliki **1 tag `<h1>`**.
- **Langkah pemeriksaan setelah penggantian:** Muat ulang `pages/profil.html` di browser, uji tombol bahasa `ID` dan `EN`, pastikan hanya ada satu `<h1>` saat diperiksa di DevTools Console (`document.querySelectorAll('h1').length === 1`).

### 3.3 `pages/tim.html` — Tim & Manajemen

#### A. Meta SEO, Canonical, OpenGraph & Twitter Card
- **Lokasi folder & nama file HTML:** folder `NUSAFORMA_WEBSITE/pages/`, file `tim.html`
- **Kata kunci/penanda pencarian (`Ctrl+F`):** `<link rel="canonical" href="https://nusaforma-demo.id/pages/tim.html">`
- **Potongan kode HTML asli yang harus ditemukan (verbatim):**
```html
  <title>Tim &amp; Manajemen — Nusaforma</title>
  <meta name="description" content="Jajaran pimpinan, arsitek prinsipal, dan manajer rekayasa Nusaforma beserta bidang keahlian dan tanggung jawab (contoh demo).">
  <meta name="robots" content="index, follow">
  <link rel="canonical" href="https://nusaforma-demo.id/pages/tim.html">
  <link rel="icon" href="../favicon.svg" type="image/svg+xml">
  <meta property="og:type" content="website">
  <meta property="og:site_name" content="Nusaforma">
  <meta property="og:locale" content="id_ID">
  <meta property="og:title" content="Tim &amp; Manajemen — Nusaforma">
  <meta property="og:description" content="Struktur kepemimpinan lintas disiplin arsitektur, MEP, dan kontrol proyek Nusaforma (demo).">
  <meta property="og:url" content="https://nusaforma-demo.id/pages/tim.html">
  <meta property="og:image" content="https://nusaforma-demo.id/assets/images/02-studio-team.webp">
  <meta name="twitter:card" content="summary_large_image">
  <meta name="twitter:title" content="Tim &amp; Manajemen — Nusaforma">
  <meta name="twitter:description" content="Tim arsitek dan insinyur proyek Nusaforma (contoh demo).">
  <meta name="twitter:image" content="https://nusaforma-demo.id/assets/images/02-studio-team.webp">
```
- **Instruksi posisi pemasangan kode:** Di dalam elemen `<head>`, **ganti seluruh blok** mulai dari baris `<title>...</title>` sampai dengan `<meta name="twitter:image" ...>` tepat sebelum tag `<link rel="preconnect" href="https://fonts.googleapis.com">`.
- **Potongan kode HTML pengganti secara lengkap (contoh produksi):**
```html
  <title>Tim &amp; Manajemen — Nusaforma</title>
  <meta name="description" content="Jajaran pimpinan, arsitek prinsipal, dan manajer rekayasa Nusaforma beserta bidang keahlian dan tanggung jawab (resmi).">
  <meta name="robots" content="index, follow">
  <link rel="canonical" href="https://nusaforma.co.id/pages/tim.html">
  <link rel="icon" href="../favicon.svg" type="image/svg+xml">
  <meta property="og:type" content="website">
  <meta property="og:site_name" content="Nusaforma">
  <meta property="og:locale" content="id_ID">
  <meta property="og:title" content="Tim &amp; Manajemen — Nusaforma">
  <meta property="og:description" content="Struktur kepemimpinan lintas disiplin arsitektur, MEP, dan kontrol proyek Nusaforma.">
  <meta property="og:url" content="https://nusaforma.co.id/pages/tim.html">
  <meta property="og:image" content="https://nusaforma.co.id/assets/images/02-studio-team.webp">
  <meta name="twitter:card" content="summary_large_image">
  <meta name="twitter:title" content="Tim &amp; Manajemen — Nusaforma">
  <meta name="twitter:description" content="Tim arsitek dan insinyur proyek Nusaforma (resmi).">
  <meta name="twitter:image" content="https://nusaforma.co.id/assets/images/02-studio-team.webp">
```
- **Bagian yang BOLEH diubah:** Teks di dalam `<title>`, nilai `content="..."` pada `description`, `og:title`, `og:description`, `twitter:title`, `twitter:description`, serta domain `https://nusaforma.co.id` menjadi domain resmi Anda. Sesuaikan path gambar `og:image`/`twitter:image` jika file gambar diganti.
- **Bagian yang TIDAK BOLEH diubah:** Atribut `name="robots"`, `rel="icon"`, `href="../favicon.svg"` (atau `./favicon.svg` di `index.html`), `property="og:type"`, `property="og:locale"`, `name="twitter:card"`, serta tag `<link rel="stylesheet" ...>`.
- **Langkah pemeriksaan setelah penggantian:** Buka `pages/tim.html` di browser → klik kanan **View Page Source** (`Ctrl+U`) → pastikan `<title>`, `canonical`, `og:url`, dan `og:image` sudah menampilkan domain resmi tanpa kata `nusaforma-demo.id`. Periksa juga pratinjau judul tab setelah JS selesai dimuat (samakan kunci `meta_*` di `assets/js/translations.js`).

#### B. Data Terstruktur JSON-LD (`application/ld+json`)
- **Lokasi folder & nama file HTML:** folder `NUSAFORMA_WEBSITE/pages/`, file `tim.html`
- **Kata kunci/penanda pencarian (`Ctrl+F`):** `<script type="application/ld+json">`
- **Potongan kode HTML asli yang harus ditemukan (verbatim):**
```html
  <script type="application/ld+json">
  {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    "itemListElement": [
      { "@type": "ListItem", "position": 1, "name": "Beranda", "item": "https://nusaforma-demo.id/" },
      { "@type": "ListItem", "position": 2, "name": "Tim & Manajemen", "item": "https://nusaforma-demo.id/pages/tim.html" }
    ]
  }
  </script>
```
- **Instruksi posisi pemasangan kode:** Di bagian bawah `<head>`, tepat setelah `<link rel="stylesheet" ...>` dan sebelum `</head>`. Ganti seluruh blok `<script type="application/ld+json">...</script>`.
- **Potongan kode HTML pengganti secara lengkap (contoh produksi):**
```html
  <script type="application/ld+json">
  {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    "itemListElement": [
      { "@type": "ListItem", "position": 1, "name": "Beranda", "item": "https://nusaforma.co.id/" },
      { "@type": "ListItem", "position": 2, "name": "Tim & Manajemen", "item": "https://nusaforma.co.id/pages/tim.html" }
    ]
  }
  </script>
```
- **Bagian yang BOLEH diubah:** Nilai string URL domain, nama perusahaan, email, nomor telepon, alamat, serta teks pertanyaan/jawaban FAQ (`pages/keunggulan.html`).
- **Bagian yang TIDAK BOLEH diubah:** Struktur kurung kurawal `{}` / siku `[]`, properti `@context`, `@type`, `itemListElement`, `position`, `mainEntity`, `acceptedAnswer`, tanda koma pemisah, dan tanda kutip ganda JSON.
- **Langkah pemeriksaan setelah penggantian:** Salin isi di antara tag `<script type="application/ld+json">` dan `</script>`, lalu validasi menggunakan **Google Rich Results Test** atau JSON Validator. Pastikan status *Valid* dengan 0 syntax error.

#### C. Heading Utama (`<h1>`)
- **Lokasi folder & nama file HTML:** folder `NUSAFORMA_WEBSITE/pages/`, file `tim.html`
- **Kata kunci/penanda pencarian (`Ctrl+F`):** `<h1 class=`
- **Potongan kode HTML asli yang harus ditemukan (verbatim):**
```html
<h1 class="h-xl" style="margin-top:14px;" data-i18n="team_h1">Orang-orang di balik setiap detail teknis.</h1>
```
- **Instruksi posisi pemasangan kode:** Di dalam `<main id="main-content">` pada bagian pembuka halaman. Ganti hanya **teks di dalam tag `<h1>...</h1>`** bila ingin mengubah headline utama, serta perbarui nilai kunci `data-i18n` yang sesuai di `assets/js/translations.js` (agar tidak tertimpa kembali saat JavaScript memuat bahasa ID/EN).
- **Potongan kode HTML pengganti secara lengkap:**
```html
<h1 class="h-xl" style="margin-top:14px;" data-i18n="team_h1">Orang-orang di balik setiap detail teknis.</h1>
```
- **Bagian yang BOLEH diubah:** Kalimat headline di antara tag pembuka dan penutup `<h1>...</h1>` (selaraskan dengan `translations.js`).
- **Bagian yang TIDAK BOLEH diubah:** Nama tag `<h1>`, atribut `class`, `style`, dan `data-i18n`. Pastikan setiap halaman tetap hanya memiliki **1 tag `<h1>`**.
- **Langkah pemeriksaan setelah penggantian:** Muat ulang `pages/tim.html` di browser, uji tombol bahasa `ID` dan `EN`, pastikan hanya ada satu `<h1>` saat diperiksa di DevTools Console (`document.querySelectorAll('h1').length === 1`).

### 3.4 `pages/layanan.html` — Layanan Utama

#### A. Meta SEO, Canonical, OpenGraph & Twitter Card
- **Lokasi folder & nama file HTML:** folder `NUSAFORMA_WEBSITE/pages/`, file `layanan.html`
- **Kata kunci/penanda pencarian (`Ctrl+F`):** `<link rel="canonical" href="https://nusaforma-demo.id/pages/layanan.html">`
- **Potongan kode HTML asli yang harus ditemukan (verbatim):**
```html
  <title>Layanan Utama — Nusaforma</title>
  <meta name="description" content="Kelompok layanan arsitektur, fit-out komersial, rekayasa akustik, serta skema estimasi biaya indikatif (demo) dari Nusaforma.">
  <meta name="robots" content="index, follow">
  <link rel="canonical" href="https://nusaforma-demo.id/pages/layanan.html">
  <link rel="icon" href="../favicon.svg" type="image/svg+xml">
  <meta property="og:type" content="website">
  <meta property="og:site_name" content="Nusaforma">
  <meta property="og:locale" content="id_ID">
  <meta property="og:title" content="Layanan Utama — Nusaforma">
  <meta property="og:description" content="Paket layanan &amp; estimasi biaya indikatif (demo) dari Nusaforma.">
  <meta property="og:url" content="https://nusaforma-demo.id/pages/layanan.html">
  <meta property="og:image" content="https://nusaforma-demo.id/assets/images/04-modular-workspace.webp">
  <meta name="twitter:card" content="summary_large_image">
  <meta name="twitter:title" content="Layanan Utama — Nusaforma">
  <meta name="twitter:description" content="Paket layanan terstruktur untuk tiap skala ruang komersial.">
  <meta name="twitter:image" content="https://nusaforma-demo.id/assets/images/04-modular-workspace.webp">
```
- **Instruksi posisi pemasangan kode:** Di dalam elemen `<head>`, **ganti seluruh blok** mulai dari baris `<title>...</title>` sampai dengan `<meta name="twitter:image" ...>` tepat sebelum tag `<link rel="preconnect" href="https://fonts.googleapis.com">`.
- **Potongan kode HTML pengganti secara lengkap (contoh produksi):**
```html
  <title>Layanan Utama — Nusaforma</title>
  <meta name="description" content="Kelompok layanan arsitektur, fit-out komersial, rekayasa akustik, serta skema estimasi biaya indikatif dari Nusaforma.">
  <meta name="robots" content="index, follow">
  <link rel="canonical" href="https://nusaforma.co.id/pages/layanan.html">
  <link rel="icon" href="../favicon.svg" type="image/svg+xml">
  <meta property="og:type" content="website">
  <meta property="og:site_name" content="Nusaforma">
  <meta property="og:locale" content="id_ID">
  <meta property="og:title" content="Layanan Utama — Nusaforma">
  <meta property="og:description" content="Paket layanan &amp; estimasi biaya indikatif dari Nusaforma.">
  <meta property="og:url" content="https://nusaforma.co.id/pages/layanan.html">
  <meta property="og:image" content="https://nusaforma.co.id/assets/images/04-modular-workspace.webp">
  <meta name="twitter:card" content="summary_large_image">
  <meta name="twitter:title" content="Layanan Utama — Nusaforma">
  <meta name="twitter:description" content="Paket layanan terstruktur untuk tiap skala ruang komersial.">
  <meta name="twitter:image" content="https://nusaforma.co.id/assets/images/04-modular-workspace.webp">
```
- **Bagian yang BOLEH diubah:** Teks di dalam `<title>`, nilai `content="..."` pada `description`, `og:title`, `og:description`, `twitter:title`, `twitter:description`, serta domain `https://nusaforma.co.id` menjadi domain resmi Anda. Sesuaikan path gambar `og:image`/`twitter:image` jika file gambar diganti.
- **Bagian yang TIDAK BOLEH diubah:** Atribut `name="robots"`, `rel="icon"`, `href="../favicon.svg"` (atau `./favicon.svg` di `index.html`), `property="og:type"`, `property="og:locale"`, `name="twitter:card"`, serta tag `<link rel="stylesheet" ...>`.
- **Langkah pemeriksaan setelah penggantian:** Buka `pages/layanan.html` di browser → klik kanan **View Page Source** (`Ctrl+U`) → pastikan `<title>`, `canonical`, `og:url`, dan `og:image` sudah menampilkan domain resmi tanpa kata `nusaforma-demo.id`. Periksa juga pratinjau judul tab setelah JS selesai dimuat (samakan kunci `meta_*` di `assets/js/translations.js`).

#### B. Data Terstruktur JSON-LD (`application/ld+json`)
- **Lokasi folder & nama file HTML:** folder `NUSAFORMA_WEBSITE/pages/`, file `layanan.html`
- **Kata kunci/penanda pencarian (`Ctrl+F`):** `<script type="application/ld+json">`
- **Potongan kode HTML asli yang harus ditemukan (verbatim):**
```html
  <script type="application/ld+json">
  {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    "itemListElement": [
      { "@type": "ListItem", "position": 1, "name": "Beranda", "item": "https://nusaforma-demo.id/" },
      { "@type": "ListItem", "position": 2, "name": "Layanan Utama", "item": "https://nusaforma-demo.id/pages/layanan.html" }
    ]
  }
  </script>
```
- **Instruksi posisi pemasangan kode:** Di bagian bawah `<head>`, tepat setelah `<link rel="stylesheet" ...>` dan sebelum `</head>`. Ganti seluruh blok `<script type="application/ld+json">...</script>`.
- **Potongan kode HTML pengganti secara lengkap (contoh produksi):**
```html
  <script type="application/ld+json">
  {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    "itemListElement": [
      { "@type": "ListItem", "position": 1, "name": "Beranda", "item": "https://nusaforma.co.id/" },
      { "@type": "ListItem", "position": 2, "name": "Layanan Utama", "item": "https://nusaforma.co.id/pages/layanan.html" }
    ]
  }
  </script>
```
- **Bagian yang BOLEH diubah:** Nilai string URL domain, nama perusahaan, email, nomor telepon, alamat, serta teks pertanyaan/jawaban FAQ (`pages/keunggulan.html`).
- **Bagian yang TIDAK BOLEH diubah:** Struktur kurung kurawal `{}` / siku `[]`, properti `@context`, `@type`, `itemListElement`, `position`, `mainEntity`, `acceptedAnswer`, tanda koma pemisah, dan tanda kutip ganda JSON.
- **Langkah pemeriksaan setelah penggantian:** Salin isi di antara tag `<script type="application/ld+json">` dan `</script>`, lalu validasi menggunakan **Google Rich Results Test** atau JSON Validator. Pastikan status *Valid* dengan 0 syntax error.

#### C. Heading Utama (`<h1>`)
- **Lokasi folder & nama file HTML:** folder `NUSAFORMA_WEBSITE/pages/`, file `layanan.html`
- **Kata kunci/penanda pencarian (`Ctrl+F`):** `<h1 class=`
- **Potongan kode HTML asli yang harus ditemukan (verbatim):**
```html
<h1 class="h-xl" style="margin-top:14px;" data-i18n="srv_page_h1">Paket layanan terstruktur untuk tiap skala ruang.</h1>
```
- **Instruksi posisi pemasangan kode:** Di dalam `<main id="main-content">` pada bagian pembuka halaman. Ganti hanya **teks di dalam tag `<h1>...</h1>`** bila ingin mengubah headline utama, serta perbarui nilai kunci `data-i18n` yang sesuai di `assets/js/translations.js` (agar tidak tertimpa kembali saat JavaScript memuat bahasa ID/EN).
- **Potongan kode HTML pengganti secara lengkap:**
```html
<h1 class="h-xl" style="margin-top:14px;" data-i18n="srv_page_h1">Paket layanan terstruktur untuk tiap skala ruang.</h1>
```
- **Bagian yang BOLEH diubah:** Kalimat headline di antara tag pembuka dan penutup `<h1>...</h1>` (selaraskan dengan `translations.js`).
- **Bagian yang TIDAK BOLEH diubah:** Nama tag `<h1>`, atribut `class`, `style`, dan `data-i18n`. Pastikan setiap halaman tetap hanya memiliki **1 tag `<h1>`**.
- **Langkah pemeriksaan setelah penggantian:** Muat ulang `pages/layanan.html` di browser, uji tombol bahasa `ID` dan `EN`, pastikan hanya ada satu `<h1>` saat diperiksa di DevTools Console (`document.querySelectorAll('h1').length === 1`).

### 3.5 `pages/detail-layanan.html` — Detail Layanan

#### A. Meta SEO, Canonical, OpenGraph & Twitter Card
- **Lokasi folder & nama file HTML:** folder `NUSAFORMA_WEBSITE/pages/`, file `detail-layanan.html`
- **Kata kunci/penanda pencarian (`Ctrl+F`):** `<link rel="canonical" href="https://nusaforma-demo.id/pages/detail-layanan.html">`
- **Potongan kode HTML asli yang harus ditemukan (verbatim):**
```html
  <title>Detail Layanan — Nusaforma</title>
  <meta name="description" content="Rincian ruang lingkup, tahapan proses kerja, keluaran teknis, persyaratan klien, dan konsultasi proyek Nusaforma.">
  <meta name="robots" content="index, follow">
  <link rel="canonical" href="https://nusaforma-demo.id/pages/detail-layanan.html">
  <link rel="icon" href="../favicon.svg" type="image/svg+xml">
  <meta property="og:type" content="website">
  <meta property="og:site_name" content="Nusaforma">
  <meta property="og:locale" content="id_ID">
  <meta property="og:title" content="Detail Layanan — Nusaforma">
  <meta property="og:description" content="Rincian ruang lingkup, tahapan proses kerja, dan keluaran teknis layanan Design &amp; Build Nusaforma.">
  <meta property="og:url" content="https://nusaforma-demo.id/pages/detail-layanan.html">
  <meta property="og:image" content="https://nusaforma-demo.id/assets/images/09-acoustic-panel-detail.webp">
  <meta name="twitter:card" content="summary_large_image">
  <meta name="twitter:title" content="Detail Layanan — Nusaforma">
  <meta name="twitter:description" content="Ruang lingkup jelas di setiap tahapan pelaksanaan ruang komersial.">
  <meta name="twitter:image" content="https://nusaforma-demo.id/assets/images/09-acoustic-panel-detail.webp">
```
- **Instruksi posisi pemasangan kode:** Di dalam elemen `<head>`, **ganti seluruh blok** mulai dari baris `<title>...</title>` sampai dengan `<meta name="twitter:image" ...>` tepat sebelum tag `<link rel="preconnect" href="https://fonts.googleapis.com">`.
- **Potongan kode HTML pengganti secara lengkap (contoh produksi):**
```html
  <title>Detail Layanan — Nusaforma</title>
  <meta name="description" content="Rincian ruang lingkup, tahapan proses kerja, keluaran teknis, persyaratan klien, dan konsultasi proyek Nusaforma.">
  <meta name="robots" content="index, follow">
  <link rel="canonical" href="https://nusaforma.co.id/pages/detail-layanan.html">
  <link rel="icon" href="../favicon.svg" type="image/svg+xml">
  <meta property="og:type" content="website">
  <meta property="og:site_name" content="Nusaforma">
  <meta property="og:locale" content="id_ID">
  <meta property="og:title" content="Detail Layanan — Nusaforma">
  <meta property="og:description" content="Rincian ruang lingkup, tahapan proses kerja, dan keluaran teknis layanan Design &amp; Build Nusaforma.">
  <meta property="og:url" content="https://nusaforma.co.id/pages/detail-layanan.html">
  <meta property="og:image" content="https://nusaforma.co.id/assets/images/09-acoustic-panel-detail.webp">
  <meta name="twitter:card" content="summary_large_image">
  <meta name="twitter:title" content="Detail Layanan — Nusaforma">
  <meta name="twitter:description" content="Ruang lingkup jelas di setiap tahapan pelaksanaan ruang komersial.">
  <meta name="twitter:image" content="https://nusaforma.co.id/assets/images/09-acoustic-panel-detail.webp">
```
- **Bagian yang BOLEH diubah:** Teks di dalam `<title>`, nilai `content="..."` pada `description`, `og:title`, `og:description`, `twitter:title`, `twitter:description`, serta domain `https://nusaforma.co.id` menjadi domain resmi Anda. Sesuaikan path gambar `og:image`/`twitter:image` jika file gambar diganti.
- **Bagian yang TIDAK BOLEH diubah:** Atribut `name="robots"`, `rel="icon"`, `href="../favicon.svg"` (atau `./favicon.svg` di `index.html`), `property="og:type"`, `property="og:locale"`, `name="twitter:card"`, serta tag `<link rel="stylesheet" ...>`.
- **Langkah pemeriksaan setelah penggantian:** Buka `pages/detail-layanan.html` di browser → klik kanan **View Page Source** (`Ctrl+U`) → pastikan `<title>`, `canonical`, `og:url`, dan `og:image` sudah menampilkan domain resmi tanpa kata `nusaforma-demo.id`. Periksa juga pratinjau judul tab setelah JS selesai dimuat (samakan kunci `meta_*` di `assets/js/translations.js`).

#### B. Data Terstruktur JSON-LD (`application/ld+json`)
- **Lokasi folder & nama file HTML:** folder `NUSAFORMA_WEBSITE/pages/`, file `detail-layanan.html`
- **Kata kunci/penanda pencarian (`Ctrl+F`):** `<script type="application/ld+json">`
- **Potongan kode HTML asli yang harus ditemukan (verbatim):**
```html
  <script type="application/ld+json">
  {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    "itemListElement": [
      { "@type": "ListItem", "position": 1, "name": "Beranda", "item": "https://nusaforma-demo.id/" },
      { "@type": "ListItem", "position": 2, "name": "Detail Layanan", "item": "https://nusaforma-demo.id/pages/detail-layanan.html" }
    ]
  }
  </script>
```
- **Instruksi posisi pemasangan kode:** Di bagian bawah `<head>`, tepat setelah `<link rel="stylesheet" ...>` dan sebelum `</head>`. Ganti seluruh blok `<script type="application/ld+json">...</script>`.
- **Potongan kode HTML pengganti secara lengkap (contoh produksi):**
```html
  <script type="application/ld+json">
  {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    "itemListElement": [
      { "@type": "ListItem", "position": 1, "name": "Beranda", "item": "https://nusaforma.co.id/" },
      { "@type": "ListItem", "position": 2, "name": "Detail Layanan", "item": "https://nusaforma.co.id/pages/detail-layanan.html" }
    ]
  }
  </script>
```
- **Bagian yang BOLEH diubah:** Nilai string URL domain, nama perusahaan, email, nomor telepon, alamat, serta teks pertanyaan/jawaban FAQ (`pages/keunggulan.html`).
- **Bagian yang TIDAK BOLEH diubah:** Struktur kurung kurawal `{}` / siku `[]`, properti `@context`, `@type`, `itemListElement`, `position`, `mainEntity`, `acceptedAnswer`, tanda koma pemisah, dan tanda kutip ganda JSON.
- **Langkah pemeriksaan setelah penggantian:** Salin isi di antara tag `<script type="application/ld+json">` dan `</script>`, lalu validasi menggunakan **Google Rich Results Test** atau JSON Validator. Pastikan status *Valid* dengan 0 syntax error.

#### C. Heading Utama (`<h1>`)
- **Lokasi folder & nama file HTML:** folder `NUSAFORMA_WEBSITE/pages/`, file `detail-layanan.html`
- **Kata kunci/penanda pencarian (`Ctrl+F`):** `<h1 class=`
- **Potongan kode HTML asli yang harus ditemukan (verbatim):**
```html
<h1 class="h-xl" style="margin-top:14px;" data-i18n="det_h1">Ruang lingkup jelas di setiap tahapan.</h1>
```
- **Instruksi posisi pemasangan kode:** Di dalam `<main id="main-content">` pada bagian pembuka halaman. Ganti hanya **teks di dalam tag `<h1>...</h1>`** bila ingin mengubah headline utama, serta perbarui nilai kunci `data-i18n` yang sesuai di `assets/js/translations.js` (agar tidak tertimpa kembali saat JavaScript memuat bahasa ID/EN).
- **Potongan kode HTML pengganti secara lengkap:**
```html
<h1 class="h-xl" style="margin-top:14px;" data-i18n="det_h1">Ruang lingkup jelas di setiap tahapan.</h1>
```
- **Bagian yang BOLEH diubah:** Kalimat headline di antara tag pembuka dan penutup `<h1>...</h1>` (selaraskan dengan `translations.js`).
- **Bagian yang TIDAK BOLEH diubah:** Nama tag `<h1>`, atribut `class`, `style`, dan `data-i18n`. Pastikan setiap halaman tetap hanya memiliki **1 tag `<h1>`**.
- **Langkah pemeriksaan setelah penggantian:** Muat ulang `pages/detail-layanan.html` di browser, uji tombol bahasa `ID` dan `EN`, pastikan hanya ada satu `<h1>` saat diperiksa di DevTools Console (`document.querySelectorAll('h1').length === 1`).

### 3.6 `pages/solusi-industri.html` — Solusi Industri

#### A. Meta SEO, Canonical, OpenGraph & Twitter Card
- **Lokasi folder & nama file HTML:** folder `NUSAFORMA_WEBSITE/pages/`, file `solusi-industri.html`
- **Kata kunci/penanda pencarian (`Ctrl+F`):** `<link rel="canonical" href="https://nusaforma-demo.id/pages/solusi-industri.html">`
- **Potongan kode HTML asli yang harus ditemukan (verbatim):**
```html
  <title>Solusi Industri — Nusaforma</title>
  <meta name="description" content="Penerapan solusi ruang Nusaforma untuk sektor korporat, ritel, hospitality, pendidikan, dan fasilitas industri.">
  <meta name="robots" content="index, follow">
  <link rel="canonical" href="https://nusaforma-demo.id/pages/solusi-industri.html">
  <link rel="icon" href="../favicon.svg" type="image/svg+xml">
  <meta property="og:type" content="website">
  <meta property="og:site_name" content="Nusaforma">
  <meta property="og:locale" content="id_ID">
  <meta property="og:title" content="Solusi Industri — Nusaforma">
  <meta property="og:description" content="Solusi ruang adaptif untuk sektor perkantoran, ritel, hospitality, dan pendidikan dari Nusaforma.">
  <meta property="og:url" content="https://nusaforma-demo.id/pages/solusi-industri.html">
  <meta property="og:image" content="https://nusaforma-demo.id/assets/images/06-tower-lobby.webp">
  <meta name="twitter:card" content="summary_large_image">
  <meta name="twitter:title" content="Solusi Industri — Nusaforma">
  <meta name="twitter:description" content="Pendekatan rekayasa ruang yang menyesuaikan karakter tiap industri.">
  <meta name="twitter:image" content="https://nusaforma-demo.id/assets/images/06-tower-lobby.webp">
```
- **Instruksi posisi pemasangan kode:** Di dalam elemen `<head>`, **ganti seluruh blok** mulai dari baris `<title>...</title>` sampai dengan `<meta name="twitter:image" ...>` tepat sebelum tag `<link rel="preconnect" href="https://fonts.googleapis.com">`.
- **Potongan kode HTML pengganti secara lengkap (contoh produksi):**
```html
  <title>Solusi Industri — Nusaforma</title>
  <meta name="description" content="Penerapan solusi ruang Nusaforma untuk sektor korporat, ritel, hospitality, pendidikan, dan fasilitas industri.">
  <meta name="robots" content="index, follow">
  <link rel="canonical" href="https://nusaforma.co.id/pages/solusi-industri.html">
  <link rel="icon" href="../favicon.svg" type="image/svg+xml">
  <meta property="og:type" content="website">
  <meta property="og:site_name" content="Nusaforma">
  <meta property="og:locale" content="id_ID">
  <meta property="og:title" content="Solusi Industri — Nusaforma">
  <meta property="og:description" content="Solusi ruang adaptif untuk sektor perkantoran, ritel, hospitality, dan pendidikan dari Nusaforma.">
  <meta property="og:url" content="https://nusaforma.co.id/pages/solusi-industri.html">
  <meta property="og:image" content="https://nusaforma.co.id/assets/images/06-tower-lobby.webp">
  <meta name="twitter:card" content="summary_large_image">
  <meta name="twitter:title" content="Solusi Industri — Nusaforma">
  <meta name="twitter:description" content="Pendekatan rekayasa ruang yang menyesuaikan karakter tiap industri.">
  <meta name="twitter:image" content="https://nusaforma.co.id/assets/images/06-tower-lobby.webp">
```
- **Bagian yang BOLEH diubah:** Teks di dalam `<title>`, nilai `content="..."` pada `description`, `og:title`, `og:description`, `twitter:title`, `twitter:description`, serta domain `https://nusaforma.co.id` menjadi domain resmi Anda. Sesuaikan path gambar `og:image`/`twitter:image` jika file gambar diganti.
- **Bagian yang TIDAK BOLEH diubah:** Atribut `name="robots"`, `rel="icon"`, `href="../favicon.svg"` (atau `./favicon.svg` di `index.html`), `property="og:type"`, `property="og:locale"`, `name="twitter:card"`, serta tag `<link rel="stylesheet" ...>`.
- **Langkah pemeriksaan setelah penggantian:** Buka `pages/solusi-industri.html` di browser → klik kanan **View Page Source** (`Ctrl+U`) → pastikan `<title>`, `canonical`, `og:url`, dan `og:image` sudah menampilkan domain resmi tanpa kata `nusaforma-demo.id`. Periksa juga pratinjau judul tab setelah JS selesai dimuat (samakan kunci `meta_*` di `assets/js/translations.js`).

#### B. Data Terstruktur JSON-LD (`application/ld+json`)
- **Lokasi folder & nama file HTML:** folder `NUSAFORMA_WEBSITE/pages/`, file `solusi-industri.html`
- **Kata kunci/penanda pencarian (`Ctrl+F`):** `<script type="application/ld+json">`
- **Potongan kode HTML asli yang harus ditemukan (verbatim):**
```html
  <script type="application/ld+json">
  {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    "itemListElement": [
      { "@type": "ListItem", "position": 1, "name": "Beranda", "item": "https://nusaforma-demo.id/" },
      { "@type": "ListItem", "position": 2, "name": "Solusi Industri", "item": "https://nusaforma-demo.id/pages/solusi-industri.html" }
    ]
  }
  </script>
```
- **Instruksi posisi pemasangan kode:** Di bagian bawah `<head>`, tepat setelah `<link rel="stylesheet" ...>` dan sebelum `</head>`. Ganti seluruh blok `<script type="application/ld+json">...</script>`.
- **Potongan kode HTML pengganti secara lengkap (contoh produksi):**
```html
  <script type="application/ld+json">
  {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    "itemListElement": [
      { "@type": "ListItem", "position": 1, "name": "Beranda", "item": "https://nusaforma.co.id/" },
      { "@type": "ListItem", "position": 2, "name": "Solusi Industri", "item": "https://nusaforma.co.id/pages/solusi-industri.html" }
    ]
  }
  </script>
```
- **Bagian yang BOLEH diubah:** Nilai string URL domain, nama perusahaan, email, nomor telepon, alamat, serta teks pertanyaan/jawaban FAQ (`pages/keunggulan.html`).
- **Bagian yang TIDAK BOLEH diubah:** Struktur kurung kurawal `{}` / siku `[]`, properti `@context`, `@type`, `itemListElement`, `position`, `mainEntity`, `acceptedAnswer`, tanda koma pemisah, dan tanda kutip ganda JSON.
- **Langkah pemeriksaan setelah penggantian:** Salin isi di antara tag `<script type="application/ld+json">` dan `</script>`, lalu validasi menggunakan **Google Rich Results Test** atau JSON Validator. Pastikan status *Valid* dengan 0 syntax error.

#### C. Heading Utama (`<h1>`)
- **Lokasi folder & nama file HTML:** folder `NUSAFORMA_WEBSITE/pages/`, file `solusi-industri.html`
- **Kata kunci/penanda pencarian (`Ctrl+F`):** `<h1 class=`
- **Potongan kode HTML asli yang harus ditemukan (verbatim):**
```html
<h1 class="h-xl" style="margin-top:14px;" data-i18n="ind_h1">Pendekatan yang menyesuaikan karakter industri.</h1>
```
- **Instruksi posisi pemasangan kode:** Di dalam `<main id="main-content">` pada bagian pembuka halaman. Ganti hanya **teks di dalam tag `<h1>...</h1>`** bila ingin mengubah headline utama, serta perbarui nilai kunci `data-i18n` yang sesuai di `assets/js/translations.js` (agar tidak tertimpa kembali saat JavaScript memuat bahasa ID/EN).
- **Potongan kode HTML pengganti secara lengkap:**
```html
<h1 class="h-xl" style="margin-top:14px;" data-i18n="ind_h1">Pendekatan yang menyesuaikan karakter industri.</h1>
```
- **Bagian yang BOLEH diubah:** Kalimat headline di antara tag pembuka dan penutup `<h1>...</h1>` (selaraskan dengan `translations.js`).
- **Bagian yang TIDAK BOLEH diubah:** Nama tag `<h1>`, atribut `class`, `style`, dan `data-i18n`. Pastikan setiap halaman tetap hanya memiliki **1 tag `<h1>`**.
- **Langkah pemeriksaan setelah penggantian:** Muat ulang `pages/solusi-industri.html` di browser, uji tombol bahasa `ID` dan `EN`, pastikan hanya ada satu `<h1>` saat diperiksa di DevTools Console (`document.querySelectorAll('h1').length === 1`).

### 3.7 `pages/keunggulan.html` — Keunggulan & Standar

#### A. Meta SEO, Canonical, OpenGraph & Twitter Card
- **Lokasi folder & nama file HTML:** folder `NUSAFORMA_WEBSITE/pages/`, file `keunggulan.html`
- **Kata kunci/penanda pencarian (`Ctrl+F`):** `<link rel="canonical" href="https://nusaforma-demo.id/pages/keunggulan.html">`
- **Potongan kode HTML asli yang harus ditemukan (verbatim):**
```html
  <title>Keunggulan &amp; Standar — Nusaforma</title>
  <meta name="description" content="Keunggulan kompetitif bento, standar mutu pelaksanaan, prosedur kerja, komitmen K3, dan FAQ umum Nusaforma.">
  <meta name="robots" content="index, follow">
  <link rel="canonical" href="https://nusaforma-demo.id/pages/keunggulan.html">
  <link rel="icon" href="../favicon.svg" type="image/svg+xml">
  <meta property="og:type" content="website">
  <meta property="og:site_name" content="Nusaforma">
  <meta property="og:locale" content="id_ID">
  <meta property="og:title" content="Keunggulan &amp; Standar — Nusaforma">
  <meta property="og:description" content="Disiplin mutu, prosedur keselamatan K3, efisiensi energi, dan FAQ proyek Nusaforma.">
  <meta property="og:url" content="https://nusaforma-demo.id/pages/keunggulan.html">
  <meta property="og:image" content="https://nusaforma-demo.id/assets/images/05-scale-model.webp">
  <meta name="twitter:card" content="summary_large_image">
  <meta name="twitter:title" content="Keunggulan &amp; Standar — Nusaforma">
  <meta name="twitter:description" content="Standar pelaksanaan terukur dari konsep hingga serah terima.">
  <meta name="twitter:image" content="https://nusaforma-demo.id/assets/images/05-scale-model.webp">
```
- **Instruksi posisi pemasangan kode:** Di dalam elemen `<head>`, **ganti seluruh blok** mulai dari baris `<title>...</title>` sampai dengan `<meta name="twitter:image" ...>` tepat sebelum tag `<link rel="preconnect" href="https://fonts.googleapis.com">`.
- **Potongan kode HTML pengganti secara lengkap (contoh produksi):**
```html
  <title>Keunggulan &amp; Standar — Nusaforma</title>
  <meta name="description" content="Keunggulan kompetitif bento, standar mutu pelaksanaan, prosedur kerja, komitmen K3, dan FAQ umum Nusaforma.">
  <meta name="robots" content="index, follow">
  <link rel="canonical" href="https://nusaforma.co.id/pages/keunggulan.html">
  <link rel="icon" href="../favicon.svg" type="image/svg+xml">
  <meta property="og:type" content="website">
  <meta property="og:site_name" content="Nusaforma">
  <meta property="og:locale" content="id_ID">
  <meta property="og:title" content="Keunggulan &amp; Standar — Nusaforma">
  <meta property="og:description" content="Disiplin mutu, prosedur keselamatan K3, efisiensi energi, dan FAQ proyek Nusaforma.">
  <meta property="og:url" content="https://nusaforma.co.id/pages/keunggulan.html">
  <meta property="og:image" content="https://nusaforma.co.id/assets/images/05-scale-model.webp">
  <meta name="twitter:card" content="summary_large_image">
  <meta name="twitter:title" content="Keunggulan &amp; Standar — Nusaforma">
  <meta name="twitter:description" content="Standar pelaksanaan terukur dari konsep hingga serah terima.">
  <meta name="twitter:image" content="https://nusaforma.co.id/assets/images/05-scale-model.webp">
```
- **Bagian yang BOLEH diubah:** Teks di dalam `<title>`, nilai `content="..."` pada `description`, `og:title`, `og:description`, `twitter:title`, `twitter:description`, serta domain `https://nusaforma.co.id` menjadi domain resmi Anda. Sesuaikan path gambar `og:image`/`twitter:image` jika file gambar diganti.
- **Bagian yang TIDAK BOLEH diubah:** Atribut `name="robots"`, `rel="icon"`, `href="../favicon.svg"` (atau `./favicon.svg` di `index.html`), `property="og:type"`, `property="og:locale"`, `name="twitter:card"`, serta tag `<link rel="stylesheet" ...>`.
- **Langkah pemeriksaan setelah penggantian:** Buka `pages/keunggulan.html` di browser → klik kanan **View Page Source** (`Ctrl+U`) → pastikan `<title>`, `canonical`, `og:url`, dan `og:image` sudah menampilkan domain resmi tanpa kata `nusaforma-demo.id`. Periksa juga pratinjau judul tab setelah JS selesai dimuat (samakan kunci `meta_*` di `assets/js/translations.js`).

#### B. Data Terstruktur JSON-LD (`application/ld+json`)
- **Lokasi folder & nama file HTML:** folder `NUSAFORMA_WEBSITE/pages/`, file `keunggulan.html`
- **Kata kunci/penanda pencarian (`Ctrl+F`):** `<script type="application/ld+json">`
- **Potongan kode HTML asli yang harus ditemukan (verbatim):**
```html
  <script type="application/ld+json">
  {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    "mainEntity": [
      {
        "@type": "Question",
        "name": "Apakah estimasi biaya pada halaman Layanan bersifat mengikat?",
        "acceptedAnswer": {
          "@type": "Answer",
          "text": "Tidak. Angka Rp/m² yang tercantum adalah contoh indikatif demo. Biaya akhir proyek ditentukan setelah survei lokasi, spesifikasi material, dan aturan gedung dikonfirmasi."
        }
      },
      {
        "@type": "Question",
        "name": "Berapa lama rata-rata pengerjaan fit-out kantor?",
        "acceptedAnswer": {
          "@type": "Answer",
          "text": "Secara umum berkisar antara 6 hingga 14 minggu tergantung luas area, kompleksitas MEP, serta jadwal izin kerja pengelola gedung."
        }
      },
      {
        "@type": "Question",
        "name": "Apakah Nusaforma hanya melayani area Jakarta?",
        "acceptedAnswer": {
          "@type": "Answer",
          "text": "Kantor demo berlokasi di Jakarta Selatan, namun tim kami melayani proyek komersial di Jabodetabek, Bandung, dan Surabaya berdasarkan kesepakatan."
        }
      },
      {
        "@type": "Question",
        "name": "Apakah formulir di halaman Portofolio & Kontak mengirim data otomatis?",
        "acceptedAnswer": {
          "@type": "Answer",
          "text": "Belum. Formulir tersebut bersifat frontend-only untuk merangkum kebutuhan Anda lalu mengarahkan ke tautan WhatsApp demo tanpa penyimpanan server."
        }
      }
    ]
  }
  </script>
```
- **Instruksi posisi pemasangan kode:** Di bagian bawah `<head>`, tepat setelah `<link rel="stylesheet" ...>` dan sebelum `</head>`. Ganti seluruh blok `<script type="application/ld+json">...</script>`.
- **Potongan kode HTML pengganti secara lengkap (contoh produksi):**
```html
  <script type="application/ld+json">
  {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    "mainEntity": [
      {
        "@type": "Question",
        "name": "Apakah estimasi biaya pada halaman Layanan bersifat mengikat?",
        "acceptedAnswer": {
          "@type": "Answer",
          "text": "Tidak. Angka Rp/m² yang tercantum adalah estimasi awal sebelum survei. Biaya akhir proyek ditentukan setelah survei lokasi, spesifikasi material, dan aturan gedung dikonfirmasi."
        }
      },
      {
        "@type": "Question",
        "name": "Berapa lama rata-rata pengerjaan fit-out kantor?",
        "acceptedAnswer": {
          "@type": "Answer",
          "text": "Secara umum berkisar antara 6 hingga 14 minggu tergantung luas area, kompleksitas MEP, serta jadwal izin kerja pengelola gedung."
        }
      },
      {
        "@type": "Question",
        "name": "Apakah Nusaforma hanya melayani area Jakarta?",
        "acceptedAnswer": {
          "@type": "Answer",
          "text": "Kantor pusat berlokasi di Jakarta Selatan, namun tim kami melayani proyek komersial di Jabodetabek, Bandung, dan Surabaya berdasarkan kesepakatan."
        }
      },
      {
        "@type": "Question",
        "name": "Apakah formulir di halaman Portofolio & Kontak mengirim data otomatis?",
        "acceptedAnswer": {
          "@type": "Answer",
          "text": "Belum. Formulir tersebut bersifat frontend-only untuk merangkum kebutuhan Anda lalu mengarahkan ke tautan WhatsApp resmi tanpa penyimpanan server."
        }
      }
    ]
  }
  </script>
```
- **Bagian yang BOLEH diubah:** Nilai string URL domain, nama perusahaan, email, nomor telepon, alamat, serta teks pertanyaan/jawaban FAQ (`pages/keunggulan.html`).
- **Bagian yang TIDAK BOLEH diubah:** Struktur kurung kurawal `{}` / siku `[]`, properti `@context`, `@type`, `itemListElement`, `position`, `mainEntity`, `acceptedAnswer`, tanda koma pemisah, dan tanda kutip ganda JSON.
- **Langkah pemeriksaan setelah penggantian:** Salin isi di antara tag `<script type="application/ld+json">` dan `</script>`, lalu validasi menggunakan **Google Rich Results Test** atau JSON Validator. Pastikan status *Valid* dengan 0 syntax error.

#### C. Heading Utama (`<h1>`)
- **Lokasi folder & nama file HTML:** folder `NUSAFORMA_WEBSITE/pages/`, file `keunggulan.html`
- **Kata kunci/penanda pencarian (`Ctrl+F`):** `<h1 class=`
- **Potongan kode HTML asli yang harus ditemukan (verbatim):**
```html
<h1 class="h-xl" style="margin-top:14px;" data-i18n="adv_page_h1">Disiplin kerja terukur dari konsep hingga serah terima.</h1>
```
- **Instruksi posisi pemasangan kode:** Di dalam `<main id="main-content">` pada bagian pembuka halaman. Ganti hanya **teks di dalam tag `<h1>...</h1>`** bila ingin mengubah headline utama, serta perbarui nilai kunci `data-i18n` yang sesuai di `assets/js/translations.js` (agar tidak tertimpa kembali saat JavaScript memuat bahasa ID/EN).
- **Potongan kode HTML pengganti secara lengkap:**
```html
<h1 class="h-xl" style="margin-top:14px;" data-i18n="adv_page_h1">Disiplin kerja terukur dari konsep hingga serah terima.</h1>
```
- **Bagian yang BOLEH diubah:** Kalimat headline di antara tag pembuka dan penutup `<h1>...</h1>` (selaraskan dengan `translations.js`).
- **Bagian yang TIDAK BOLEH diubah:** Nama tag `<h1>`, atribut `class`, `style`, dan `data-i18n`. Pastikan setiap halaman tetap hanya memiliki **1 tag `<h1>`**.
- **Langkah pemeriksaan setelah penggantian:** Muat ulang `pages/keunggulan.html` di browser, uji tombol bahasa `ID` dan `EN`, pastikan hanya ada satu `<h1>` saat diperiksa di DevTools Console (`document.querySelectorAll('h1').length === 1`).

### 3.8 `pages/portofolio.html` — Portofolio, Galeri & Kontak

#### A. Meta SEO, Canonical, OpenGraph & Twitter Card
- **Lokasi folder & nama file HTML:** folder `NUSAFORMA_WEBSITE/pages/`, file `portofolio.html`
- **Kata kunci/penanda pencarian (`Ctrl+F`):** `<link rel="canonical" href="https://nusaforma-demo.id/pages/portofolio.html">`
- **Potongan kode HTML asli yang harus ditemukan (verbatim):**
```html
  <title>Portofolio, Galeri &amp; Kontak — Nusaforma</title>
  <meta name="description" content="Arsip proyek terpilih, galeri Lightbox 12 foto, peta kantor demo Jakarta Selatan, serta formulir konsultasi frontend Nusaforma.">
  <meta name="robots" content="index, follow">
  <link rel="canonical" href="https://nusaforma-demo.id/pages/portofolio.html">
  <link rel="icon" href="../favicon.svg" type="image/svg+xml">
  <meta property="og:type" content="website">
  <meta property="og:site_name" content="Nusaforma">
  <meta property="og:locale" content="id_ID">
  <meta property="og:title" content="Portofolio, Galeri &amp; Kontak — Nusaforma">
  <meta property="og:description" content="Galeri 12 foto studio dengan Lightbox, filter kategori, peta kantor demo, dan formulir konsultasi frontend-only.">
  <meta property="og:url" content="https://nusaforma-demo.id/pages/portofolio.html">
  <meta property="og:image" content="https://nusaforma-demo.id/assets/images/01-hq-atrium.webp">
  <meta name="twitter:card" content="summary_large_image">
  <meta name="twitter:title" content="Portofolio, Galeri &amp; Kontak — Nusaforma">
  <meta name="twitter:description" content="Dokumentasi lengkap 12 foto proyek demo dan kontak kantor Nusaforma.">
  <meta name="twitter:image" content="https://nusaforma-demo.id/assets/images/01-hq-atrium.webp">
```
- **Instruksi posisi pemasangan kode:** Di dalam elemen `<head>`, **ganti seluruh blok** mulai dari baris `<title>...</title>` sampai dengan `<meta name="twitter:image" ...>` tepat sebelum tag `<link rel="preconnect" href="https://fonts.googleapis.com">`.
- **Potongan kode HTML pengganti secara lengkap (contoh produksi):**
```html
  <title>Portofolio, Galeri &amp; Kontak — Nusaforma</title>
  <meta name="description" content="Arsip proyek terpilih, galeri Lightbox 12 foto, peta kantor Jakarta Selatan, serta formulir konsultasi frontend Nusaforma.">
  <meta name="robots" content="index, follow">
  <link rel="canonical" href="https://nusaforma.co.id/pages/portofolio.html">
  <link rel="icon" href="../favicon.svg" type="image/svg+xml">
  <meta property="og:type" content="website">
  <meta property="og:site_name" content="Nusaforma">
  <meta property="og:locale" content="id_ID">
  <meta property="og:title" content="Portofolio, Galeri &amp; Kontak — Nusaforma">
  <meta property="og:description" content="Galeri 12 foto studio dengan Lightbox, filter kategori, peta kantor pusat, dan formulir konsultasi frontend-only.">
  <meta property="og:url" content="https://nusaforma.co.id/pages/portofolio.html">
  <meta property="og:image" content="https://nusaforma.co.id/assets/images/01-hq-atrium.webp">
  <meta name="twitter:card" content="summary_large_image">
  <meta name="twitter:title" content="Portofolio, Galeri &amp; Kontak — Nusaforma">
  <meta name="twitter:description" content="Dokumentasi lengkap 12 foto proyek terpilih dan kontak kantor Nusaforma.">
  <meta name="twitter:image" content="https://nusaforma.co.id/assets/images/01-hq-atrium.webp">
```
- **Bagian yang BOLEH diubah:** Teks di dalam `<title>`, nilai `content="..."` pada `description`, `og:title`, `og:description`, `twitter:title`, `twitter:description`, serta domain `https://nusaforma.co.id` menjadi domain resmi Anda. Sesuaikan path gambar `og:image`/`twitter:image` jika file gambar diganti.
- **Bagian yang TIDAK BOLEH diubah:** Atribut `name="robots"`, `rel="icon"`, `href="../favicon.svg"` (atau `./favicon.svg` di `index.html`), `property="og:type"`, `property="og:locale"`, `name="twitter:card"`, serta tag `<link rel="stylesheet" ...>`.
- **Langkah pemeriksaan setelah penggantian:** Buka `pages/portofolio.html` di browser → klik kanan **View Page Source** (`Ctrl+U`) → pastikan `<title>`, `canonical`, `og:url`, dan `og:image` sudah menampilkan domain resmi tanpa kata `nusaforma-demo.id`. Periksa juga pratinjau judul tab setelah JS selesai dimuat (samakan kunci `meta_*` di `assets/js/translations.js`).

#### B. Data Terstruktur JSON-LD (`application/ld+json`)
- **Lokasi folder & nama file HTML:** folder `NUSAFORMA_WEBSITE/pages/`, file `portofolio.html`
- **Kata kunci/penanda pencarian (`Ctrl+F`):** `<script type="application/ld+json">`
- **Potongan kode HTML asli yang harus ditemukan (verbatim):**
```html
  <script type="application/ld+json">
  {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    "itemListElement": [
      { "@type": "ListItem", "position": 1, "name": "Beranda", "item": "https://nusaforma-demo.id/" },
      { "@type": "ListItem", "position": 2, "name": "Portofolio & Kontak", "item": "https://nusaforma-demo.id/pages/portofolio.html" }
    ]
  }
  </script>
```
- **Instruksi posisi pemasangan kode:** Di bagian bawah `<head>`, tepat setelah `<link rel="stylesheet" ...>` dan sebelum `</head>`. Ganti seluruh blok `<script type="application/ld+json">...</script>`.
- **Potongan kode HTML pengganti secara lengkap (contoh produksi):**
```html
  <script type="application/ld+json">
  {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    "itemListElement": [
      { "@type": "ListItem", "position": 1, "name": "Beranda", "item": "https://nusaforma.co.id/" },
      { "@type": "ListItem", "position": 2, "name": "Portofolio & Kontak", "item": "https://nusaforma.co.id/pages/portofolio.html" }
    ]
  }
  </script>
```
- **Bagian yang BOLEH diubah:** Nilai string URL domain, nama perusahaan, email, nomor telepon, alamat, serta teks pertanyaan/jawaban FAQ (`pages/keunggulan.html`).
- **Bagian yang TIDAK BOLEH diubah:** Struktur kurung kurawal `{}` / siku `[]`, properti `@context`, `@type`, `itemListElement`, `position`, `mainEntity`, `acceptedAnswer`, tanda koma pemisah, dan tanda kutip ganda JSON.
- **Langkah pemeriksaan setelah penggantian:** Salin isi di antara tag `<script type="application/ld+json">` dan `</script>`, lalu validasi menggunakan **Google Rich Results Test** atau JSON Validator. Pastikan status *Valid* dengan 0 syntax error.

#### C. Heading Utama (`<h1>`)
- **Lokasi folder & nama file HTML:** folder `NUSAFORMA_WEBSITE/pages/`, file `portofolio.html`
- **Kata kunci/penanda pencarian (`Ctrl+F`):** `<h1 class=`
- **Potongan kode HTML asli yang harus ditemukan (verbatim):**
```html
<h1 class="h-xl" style="margin-top:14px;" data-i18n="port_h1">Dokumentasi proyek &amp; informasi kontak.</h1>
```
- **Instruksi posisi pemasangan kode:** Di dalam `<main id="main-content">` pada bagian pembuka halaman. Ganti hanya **teks di dalam tag `<h1>...</h1>`** bila ingin mengubah headline utama, serta perbarui nilai kunci `data-i18n` yang sesuai di `assets/js/translations.js` (agar tidak tertimpa kembali saat JavaScript memuat bahasa ID/EN).
- **Potongan kode HTML pengganti secara lengkap:**
```html
<h1 class="h-xl" style="margin-top:14px;" data-i18n="port_h1">Dokumentasi proyek &amp; informasi kontak.</h1>
```
- **Bagian yang BOLEH diubah:** Kalimat headline di antara tag pembuka dan penutup `<h1>...</h1>` (selaraskan dengan `translations.js`).
- **Bagian yang TIDAK BOLEH diubah:** Nama tag `<h1>`, atribut `class`, `style`, dan `data-i18n`. Pastikan setiap halaman tetap hanya memiliki **1 tag `<h1>`**.
- **Langkah pemeriksaan setelah penggantian:** Muat ulang `pages/portofolio.html` di browser, uji tombol bahasa `ID` dan `EN`, pastikan hanya ada satu `<h1>` saat diperiksa di DevTools Console (`document.querySelectorAll('h1').length === 1`).

### 3.9 `robots.txt` & `sitemap.xml` (Root Paket)
- **Lokasi folder & nama file:** root paket (`NUSAFORMA_WEBSITE/`), file `robots.txt` dan `sitemap.xml`
- **Kata kunci/penanda pencarian (`Ctrl+F`):** `https://nusaforma-demo.id`
- **Potongan kode asli `robots.txt`:**
```text
User-agent: *
Allow: /

Sitemap: https://nusaforma-demo.id/sitemap.xml
```
- **Potongan kode pengganti `robots.txt`:**
```text
User-agent: *
Allow: /

Sitemap: https://nusaforma.co.id/sitemap.xml
```
- **Potongan kode asli `sitemap.xml`:**
```xml
<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
  <url>
    <loc>https://nusaforma-demo.id/</loc>
    <lastmod>2026-12-22</lastmod>
    <changefreq>monthly</changefreq>
    <priority>1.0</priority>
  </url>
  <url>
    <loc>https://nusaforma-demo.id/pages/profil.html</loc>
    <lastmod>2026-12-22</lastmod>
    <changefreq>monthly</changefreq>
    <priority>0.9</priority>
  </url>
  <url>
    <loc>https://nusaforma-demo.id/pages/tim.html</loc>
    <lastmod>2026-12-22</lastmod>
    <changefreq>monthly</changefreq>
    <priority>0.8</priority>
  </url>
  <url>
    <loc>https://nusaforma-demo.id/pages/layanan.html</loc>
    <lastmod>2026-12-22</lastmod>
    <changefreq>monthly</changefreq>
    <priority>0.9</priority>
  </url>
  <url>
    <loc>https://nusaforma-demo.id/pages/detail-layanan.html</loc>
    <lastmod>2026-12-22</lastmod>
    <changefreq>monthly</changefreq>
    <priority>0.85</priority>
  </url>
  <url>
    <loc>https://nusaforma-demo.id/pages/solusi-industri.html</loc>
    <lastmod>2026-12-22</lastmod>
    <changefreq>monthly</changefreq>
    <priority>0.85</priority>
  </url>
  <url>
    <loc>https://nusaforma-demo.id/pages/keunggulan.html</loc>
    <lastmod>2026-12-22</lastmod>
    <changefreq>monthly</changefreq>
    <priority>0.8</priority>
  </url>
  <url>
    <loc>https://nusaforma-demo.id/pages/portofolio.html</loc>
    <lastmod>2026-12-22</lastmod>
    <changefreq>monthly</changefreq>
    <priority>0.9</priority>
  </url>
</urlset>
```
- **Potongan kode pengganti `sitemap.xml`:**
```xml
<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
  <url>
    <loc>https://nusaforma.co.id/</loc>
    <lastmod>2026-12-22</lastmod>
    <changefreq>monthly</changefreq>
    <priority>1.0</priority>
  </url>
  <url>
    <loc>https://nusaforma.co.id/pages/profil.html</loc>
    <lastmod>2026-12-22</lastmod>
    <changefreq>monthly</changefreq>
    <priority>0.9</priority>
  </url>
  <url>
    <loc>https://nusaforma.co.id/pages/tim.html</loc>
    <lastmod>2026-12-22</lastmod>
    <changefreq>monthly</changefreq>
    <priority>0.8</priority>
  </url>
  <url>
    <loc>https://nusaforma.co.id/pages/layanan.html</loc>
    <lastmod>2026-12-22</lastmod>
    <changefreq>monthly</changefreq>
    <priority>0.9</priority>
  </url>
  <url>
    <loc>https://nusaforma.co.id/pages/detail-layanan.html</loc>
    <lastmod>2026-12-22</lastmod>
    <changefreq>monthly</changefreq>
    <priority>0.85</priority>
  </url>
  <url>
    <loc>https://nusaforma.co.id/pages/solusi-industri.html</loc>
    <lastmod>2026-12-22</lastmod>
    <changefreq>monthly</changefreq>
    <priority>0.85</priority>
  </url>
  <url>
    <loc>https://nusaforma.co.id/pages/keunggulan.html</loc>
    <lastmod>2026-12-22</lastmod>
    <changefreq>monthly</changefreq>
    <priority>0.8</priority>
  </url>
  <url>
    <loc>https://nusaforma.co.id/pages/portofolio.html</loc>
    <lastmod>2026-12-22</lastmod>
    <changefreq>monthly</changefreq>
    <priority>0.9</priority>
  </url>
</urlset>
```
- **Bagian yang BOLEH diubah:** Domain pada `<loc>` dan baris `Sitemap:`, serta tanggal `<lastmod>` (`YYYY-MM-DD`).
- **Bagian yang TIDAK BOLEH diubah:** Header XML `<?xml version="1.0" encoding="UTF-8"?>`, atribut `xmlns`, struktur `<urlset>`/`<url>`, serta nama file halaman.
- **Langkah pemeriksaan setelah penggantian:** Setelah unggah ke hosting, buka `https://domain-anda.com/robots.txt` dan `https://domain-anda.com/sitemap.xml` di browser, pastikan tidak error 404 dan seluruh 8 URL tampil dengan domain resmi.

## 4. Penggantian Peta Kantor & Formulir (`pages/portofolio.html`)
- **Kata kunci (`Ctrl+F`):** `openstreetmap.org/export/embed.html`
- Ganti nilai `bbox` dan `marker=-6.2995%2C106.8280` dengan koordinat lintang/bujur kantor Anda.
- Ganti pula tautan Google Maps `https://maps.google.com/?q=-6.2995,106.8280`.
- **Formulir konsultasi `#nf-inquiry-form`:** Berjalan **frontend-only** (tanpa backend). Lihat `KONFIGURASI_DAN_INTEGRASI.md` jika ingin menghubungkannya ke layanan Formspree/endpoint server Anda.
