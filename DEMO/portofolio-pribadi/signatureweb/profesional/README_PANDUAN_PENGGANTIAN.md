# Panduan Penggantian Konten & SEO — Naya Larasati (D106)

Dokumen ini mengikuti **struktur folder sebenarnya** di dalam `Naya_Larasati_WEBSITE/`. Setiap potongan kode asli diambil langsung dari file HTML proyek sehingga dapat langsung dicari memakai **Ctrl+F**.

## Aturan Umum Sebelum Mengedit
- **Boleh diubah:** teks di dalam `<title>`, nilai `content="..."` pada `<meta name="description">`, `og:*`, `twitter:*`, URL domain `https://nayalarasati-demo.example`, teks `<h1>`/`<h2>`/`<p>`, nilai `alt="..."`, isi JSON-LD yang berupa teks/URL, serta nilai di dalam `assets/js/translations.js`.
- **Jangan diubah:** struktur tag HTML (`<head>`, `<meta>`, `<link>`, `<script>`), atribut `data-i18n`, `data-i18n-placeholder`, `data-i18n-aria`, `data-i18n-alt`, `data-page`, `data-lang-btn`, nama file di `pages/`, serta path relatif `assets/...` atau `../assets/...`.
- **Sinkronisasi ID/EN:** Karena situs memakai `assets/js/translations.js` untuk meng-update teks secara dinamis saat halaman dimuat dan saat bahasa diganti, pastikan setiap perubahan teks `<h1>`, `<h2>`, paragraf, atau `alt` di HTML **juga** diperbarui pada kunci `data-i18n` yang sama di `assets/js/translations.js` (bagian `id` dan `en`).

## Cara Cepat Ganti Domain & Kontak Global (Find & Replace di Folder)
Gunakan fitur *Search in Files* (Ctrl+Shift+F) di VS Code pada folder `Naya_Larasati_WEBSITE/`:
| Data Demo Asli | Ganti Dengan | Lokasi |
|---|---|---|
| `https://nayalarasati-demo.example` | `https://domainanda.com` | 12 HTML, `sitemap.xml`, `robots.txt` |
| `6281201062026` | Nomor WA Anda format `628...` | 12 HTML & `assets/js/main.js` |
| `+62 812-0106-2026 (Demo)` | Nomor tampilan Anda | 12 HTML & `assets/js/translations.js` |
| `halo@nayalarasati-demo.example` | Email profesional Anda | 12 HTML & `assets/js/translations.js` |
| `Jl. Kemang Raya No. 14, Jakarta Selatan 12730 (Alamat Demo)` | Alamat studio Anda | 12 HTML & `assets/js/translations.js` |
| `instagram.com/nayalarasati.demo` | Akun Instagram Anda | Footer 12 HTML |
| `linkedin.com/in/nayalarasati-demo` | Profil LinkedIn Anda | Footer 12 HTML |
| `behance.net/nayalarasatidemo` | Profil Behance Anda | Footer 12 HTML |

---

## Panduan Penggantian Kode SEO per File HTML (12 Halaman)

Setiap halaman berikut menyertakan potongan kode asli persis dari file hasil build, penanda `Ctrl+F`, posisi pemasangan, kode pengganti lengkap, dan langkah pemeriksaan.
### Beranda Personal — root (`Naya_Larasati_WEBSITE/index.html`)

**Penanda pencarian Ctrl+F utama:**
- Title & Meta: `<title>` dan `<meta name="description"`
- Canonical & Robots: `<link rel="canonical"` dan `<meta name="robots"`
- Open Graph & Twitter: `og:title` dan `twitter:card`
- Favicon: `rel="icon"`
- JSON-LD: `application/ld+json`
- Heading & Gambar: `<h1`, `<h2`, dan `<img src=`

**Posisi pemasangan:** seluruh meta, canonical, OG, Twitter, favicon, dan JSON-LD wajib berada **di dalam `<head>...</head>`** sebelum `</head>`. Elemen `<h1>`, `<h2>`, breadcrumb, dan `<img>` berada **di dalam `<main id="main-content">`**.

#### 1. Title, Meta Description, Robots, Canonical & Favicon
**Kode asli di `index.html`:**
```html
<title>Naya Larasati — Brand &amp; Digital Product Designer</title>
<meta name="description" content="Portofolio pribadi Naya Larasati, desainer merek dan produk digital di Jakarta. Lihat karya pilihan, studi kasus, layanan, dan peluang kolaborasi.">
<meta name="robots" content="index, follow">
<link rel="canonical" href="https://nayalarasati-demo.example/">
<link rel="icon" type="image/svg+xml" href="favicon.svg">
```
**Kode pengganti (contoh):**
```html
<title>Nama Anda — Brand &amp; Digital Product Designer</title>
<meta name="description" content="Ganti dengan deskripsi singkat 140–160 karakter mengenai Beranda Personal milik Nama Anda.">
<meta name="robots" content="index, follow">
<link rel="canonical" href="https://domainanda.com/">
<link rel="icon" type="image/svg+xml" href="favicon.svg">
```
- **Boleh diubah:** teks di dalam `<title>`, nilai `content` pada `description`, dan `href` pada `canonical` (wajib URL lengkap `https://`).
- **Jangan diubah:** atribut `name="robots"` tetap `index, follow` agar bisa diindeks Google; biarkan path `href="favicon.svg"` (`index.html`) atau `href="../favicon.svg"` (subfolder `pages/`).

#### 2. Open Graph & Twitter Card
**Kode asli di `index.html`:**
```html
<meta property="og:type" content="website">
  <meta property="og:site_name" content="Naya Larasati">
  <meta property="og:title" content="Naya Larasati — Brand &amp; Digital Product Designer">
  <meta property="og:description" content="Portofolio pribadi Naya Larasati, desainer merek dan produk digital di Jakarta. Lihat karya pilihan, studi kasus, layanan, dan peluang kolaborasi.">
  <meta property="og:url" content="https://nayalarasati-demo.example/">
  <meta property="og:image" content="https://nayalarasati-demo.example/assets/images/hero-keira.webp">
  <meta property="og:locale" content="id_ID">
  <meta property="og:locale:alternate" content="en_US">
<meta name="twitter:card" content="summary_large_image">
  <meta name="twitter:title" content="Naya Larasati — Brand &amp; Digital Product Designer">
  <meta name="twitter:description" content="Portofolio pribadi Naya Larasati, desainer merek dan produk digital di Jakarta. Lihat karya pilihan, studi kasus, layanan, dan peluang kolaborasi.">
  <meta name="twitter:image" content="https://nayalarasati-demo.example/assets/images/hero-keira.webp">
```
**Kode pengganti (contoh):**
```html
<meta property="og:type" content="website">
  <meta property="og:site_name" content="Nama Anda">
  <meta property="og:title" content="Nama Anda — Brand &amp; Digital Product Designer">
  <meta property="og:description" content="Ganti dengan deskripsi singkat 140–160 karakter mengenai Beranda Personal milik Nama Anda.">
  <meta property="og:url" content="https://domainanda.com/">
  <meta property="og:image" content="https://domainanda.com/assets/images/hero-keira.webp">
  <meta property="og:locale" content="id_ID">
  <meta property="og:locale:alternate" content="en_US">
<meta name="twitter:card" content="summary_large_image">
  <meta name="twitter:title" content="Nama Anda — Brand &amp; Digital Product Designer">
  <meta name="twitter:description" content="Ganti dengan deskripsi singkat 140–160 karakter mengenai Beranda Personal milik Nama Anda.">
  <meta name="twitter:image" content="https://domainanda.com/assets/images/hero-keira.webp">
```
- **Boleh diubah:** `og:site_name`, `og:title`, `og:description`, `og:url`, `og:image`, `twitter:title`, `twitter:description`, `twitter:image`. Gunakan URL absolut gambar (`https://domainanda.com/assets/images/...`, idealnya rasio 16:9 / 1200×630).
- **Jangan diubah:** `og:type`, `og:locale`, `og:locale:alternate`, `twitter:card`.

#### 3. JSON-LD Schema (`application/ld+json`)
**Kode asli di `index.html`:**
```html
<script type="application/ld+json">
{
  "@context": "https://schema.org",
  "@type": "Person",
  "name": "Naya Larasati",
  "jobTitle": "Brand & Digital Product Designer",
  "url": "https://nayalarasati-demo.example/",
  "image": "https://nayalarasati-demo.example/assets/images/hero-keira.webp",
  "address": {
    "@type": "PostalAddress",
    "addressLocality": "Jakarta Selatan",
    "addressCountry": "ID"
  }
}
  </script>
```
**Kode pengganti (contoh):**
```html
<script type="application/ld+json">
{
  "@context": "https://schema.org",
  "@type": "Person",
  "name": "Nama Anda",
  "jobTitle": "Brand & Digital Product Designer",
  "url": "https://domainanda.com/",
  "image": "https://domainanda.com/assets/images/hero-keira.webp",
  "address": {
    "@type": "PostalAddress",
    "addressLocality": "Jakarta Selatan",
    "addressCountry": "ID"
  }
}
  </script>
```
- **Boleh diubah:** nilai string seperti `"name"`, `"jobTitle"`, `"url"`, `"image"`, `"item"`, `"addressLocality"`, serta teks FAQ di `pages/testimoni.html`.
- **Jangan diubah:** struktur kurung `{}` / `[]`, `"@context"`, `"@type"`, dan koma pemisah JSON (satu koma berlebih membuat JSON-LD tidak valid).

#### 4. Heading (`<h1>` & `<h2>`), Gambar Pertama (`<img>`), & Breadcrumb
**Kode asli di `index.html`:**
```html
<h1 class="h-monumental" style="max-width:960px; margin:0 auto 24px;">
      <span data-i18n="hm.hero.l1">Merancang merek &amp;</span><br>
      <strong data-i18n="hm.hero.l2">antarmuka yang tenang,</strong><br>
      <span data-i18n="hm.hero.l3">bernapas, dan tepat guna.</span>
    </h1>
<h2 class="h-section" data-i18n="hm.cap.t">Empat disiplin inti dalam satu alur kerja</h2>
<img src="assets/images/hero-keira.webp" width="1376" height="768" alt="Potret Studio Naya Larasati — Cahaya Jendela" data-i18n-alt="gl.c.01" fetchpriority="high">
```
**Kode pengganti (contoh):**
```html
<h1 class="h-monumental" style="max-width:960px; margin:0 auto 24px;">Judul Utama Halaman Nama Anda</h1>
<h2 class="h-section" data-i18n="hm.cap.t">Subjudul Bagian Nama Anda</h2>
<img src="assets/images/hero-keira.webp" width="1376" height="768" alt="Deskripsi foto baru yang sesuai konten Anda" data-i18n-alt="gl.c.01" fetchpriority="high">
```
- **Boleh diubah:** teks di antara tag pembuka/penutup dan nilai `alt="..."` (ingat: sinkronkan kunci `data-i18n` dan `data-i18n-alt` terkait di `assets/js/translations.js` agar tidak tertimpa balik saat JS berjalan).
- **Jangan diubah:** `class`, `data-i18n`, `data-i18n-alt`, `width`, `height`, `loading`, dan path relatif `src`.

**Pemeriksaan setelah penggantian `index.html`:**
1. Muat ulang `index.html` di browser (Ctrl+Shift+R) dan pastikan judul tab browser sesuai `<title>` baru.
2. Cek tombol `ID / EN` tetap menerjemahkan `<h1>`, `<h2>`, dan breadcrumb dengan benar.
3. Buka DevTools → *Console* → pastikan tidak ada error merah.
4. Uji potongan JSON-LD pada *Google Rich Results Test* setelah situs online.

---
### Tentang Saya — `Naya_Larasati_WEBSITE/pages/tentang.html`

**Penanda pencarian Ctrl+F utama:**
- Title & Meta: `<title>` dan `<meta name="description"`
- Canonical & Robots: `<link rel="canonical"` dan `<meta name="robots"`
- Open Graph & Twitter: `og:title` dan `twitter:card`
- Favicon: `rel="icon"`
- JSON-LD: `application/ld+json`
- Heading & Gambar: `<h1`, `<h2`, dan `<img src=`

**Posisi pemasangan:** seluruh meta, canonical, OG, Twitter, favicon, dan JSON-LD wajib berada **di dalam `<head>...</head>`** sebelum `</head>`. Elemen `<h1>`, `<h2>`, breadcrumb, dan `<img>` berada **di dalam `<main id="main-content">`**.

#### 1. Title, Meta Description, Robots, Canonical & Favicon
**Kode asli di `pages/tentang.html`:**
```html
<title>Tentang Saya — Naya Larasati | Profil &amp; Nilai Kerja</title>
<meta name="description" content="Kenali perjalanan kreatif Naya Larasati, filosofi desain organik, fokus spesialisasi, dan prinsip kolaborasi bersama tim produk maupun pendiri merek.">
<meta name="robots" content="index, follow">
<link rel="canonical" href="https://nayalarasati-demo.example/pages/tentang.html">
<link rel="icon" type="image/svg+xml" href="../favicon.svg">
```
**Kode pengganti (contoh):**
```html
<title>Tentang Nama Anda — Desainer Merek &amp; Produk Digital</title>
<meta name="description" content="Ganti dengan deskripsi singkat 140–160 karakter mengenai Tentang Saya milik Nama Anda.">
<meta name="robots" content="index, follow">
<link rel="canonical" href="https://domainanda.com/pages/tentang.html">
<link rel="icon" type="image/svg+xml" href="../favicon.svg">
```
- **Boleh diubah:** teks di dalam `<title>`, nilai `content` pada `description`, dan `href` pada `canonical` (wajib URL lengkap `https://`).
- **Jangan diubah:** atribut `name="robots"` tetap `index, follow` agar bisa diindeks Google; biarkan path `href="favicon.svg"` (`index.html`) atau `href="../favicon.svg"` (subfolder `pages/`).

#### 2. Open Graph & Twitter Card
**Kode asli di `pages/tentang.html`:**
```html
<meta property="og:type" content="website">
  <meta property="og:site_name" content="Naya Larasati">
  <meta property="og:title" content="Tentang Saya — Naya Larasati | Profil &amp; Nilai Kerja">
  <meta property="og:description" content="Kenali perjalanan kreatif Naya Larasati, filosofi desain organik, fokus spesialisasi, dan prinsip kolaborasi bersama tim produk maupun pendiri merek.">
  <meta property="og:url" content="https://nayalarasati-demo.example/pages/tentang.html">
  <meta property="og:image" content="https://nayalarasati-demo.example/assets/images/studio-workspace.webp">
  <meta property="og:locale" content="id_ID">
  <meta property="og:locale:alternate" content="en_US">
<meta name="twitter:card" content="summary_large_image">
  <meta name="twitter:title" content="Tentang Saya — Naya Larasati | Profil &amp; Nilai Kerja">
  <meta name="twitter:description" content="Kenali perjalanan kreatif Naya Larasati, filosofi desain organik, fokus spesialisasi, dan prinsip kolaborasi bersama tim produk maupun pendiri merek.">
  <meta name="twitter:image" content="https://nayalarasati-demo.example/assets/images/studio-workspace.webp">
```
**Kode pengganti (contoh):**
```html
<meta property="og:type" content="website">
  <meta property="og:site_name" content="Nama Anda">
  <meta property="og:title" content="Tentang Nama Anda — Desainer Merek &amp; Produk Digital">
  <meta property="og:description" content="Ganti dengan deskripsi singkat 140–160 karakter mengenai Tentang Saya milik Nama Anda.">
  <meta property="og:url" content="https://domainanda.com/pages/tentang.html">
  <meta property="og:image" content="https://domainanda.com/assets/images/studio-workspace.webp">
  <meta property="og:locale" content="id_ID">
  <meta property="og:locale:alternate" content="en_US">
<meta name="twitter:card" content="summary_large_image">
  <meta name="twitter:title" content="Tentang Nama Anda — Desainer Merek &amp; Produk Digital">
  <meta name="twitter:description" content="Ganti dengan deskripsi singkat 140–160 karakter mengenai Tentang Saya milik Nama Anda.">
  <meta name="twitter:image" content="https://domainanda.com/assets/images/studio-workspace.webp">
```
- **Boleh diubah:** `og:site_name`, `og:title`, `og:description`, `og:url`, `og:image`, `twitter:title`, `twitter:description`, `twitter:image`. Gunakan URL absolut gambar (`https://domainanda.com/assets/images/...`, idealnya rasio 16:9 / 1200×630).
- **Jangan diubah:** `og:type`, `og:locale`, `og:locale:alternate`, `twitter:card`.

#### 3. JSON-LD Schema (`application/ld+json`)
**Kode asli di `pages/tentang.html`:**
```html
<script type="application/ld+json">
{
  "@context": "https://schema.org",
  "@type": "BreadcrumbList",
  "itemListElement": [
    {
      "@type": "ListItem",
      "position": 1,
      "name": "Naya Larasati",
      "item": "https://nayalarasati-demo.example/"
    },
    {
      "@type": "ListItem",
      "position": 2,
      "name": "Tentang Saya",
      "item": "https://nayalarasati-demo.example/pages/tentang.html"
    }
  ]
}
  </script>
```
**Kode pengganti (contoh):**
```html
<script type="application/ld+json">
{
  "@context": "https://schema.org",
  "@type": "BreadcrumbList",
  "itemListElement": [
    {
      "@type": "ListItem",
      "position": 1,
      "name": "Nama Anda",
      "item": "https://domainanda.com/"
    },
    {
      "@type": "ListItem",
      "position": 2,
      "name": "Tentang Saya",
      "item": "https://domainanda.com/pages/tentang.html"
    }
  ]
}
  </script>
```
- **Boleh diubah:** nilai string seperti `"name"`, `"jobTitle"`, `"url"`, `"image"`, `"item"`, `"addressLocality"`, serta teks FAQ di `pages/testimoni.html`.
- **Jangan diubah:** struktur kurung `{}` / `[]`, `"@context"`, `"@type"`, dan koma pemisah JSON (satu koma berlebih membuat JSON-LD tidak valid).

#### 4. Heading (`<h1>` & `<h2>`), Gambar Pertama (`<img>`), & Breadcrumb
**Kode asli di `pages/tentang.html`:**
```html
<h1 class="h-page" style="max-width:780px; margin:0 auto 18px;" data-i18n="ab.t">Desainer yang menyukai kejelasan bentuk dan ketenangan ruang kosong.</h1>
<h2 class="h-section mb-3" data-i18n="ab.s.t">Berangkat dari grafis cetak menuju produk digital modern.</h2>
<img src="../assets/images/hero-keira.webp" width="1376" height="768" loading="lazy" alt="Potret Studio Naya Larasati — Cahaya Jendela" data-i18n-alt="gl.c.01">
```
**Kode pengganti (contoh):**
```html
<h1 class="h-page" style="max-width:780px; margin:0 auto 18px;" data-i18n="ab.t">Judul Utama Halaman Nama Anda</h1>
<h2 class="h-section mb-3" data-i18n="ab.s.t">Subjudul Bagian Nama Anda</h2>
<img src="../assets/images/hero-keira.webp" width="1376" height="768" loading="lazy" alt="Deskripsi foto baru yang sesuai konten Anda" data-i18n-alt="gl.c.01">
```
**Breadcrumb asli (`Ctrl+F`: `class="breadcrumb"`):**
```html
<nav class="breadcrumb" aria-label="Breadcrumb">
      <a href="../index.html" data-i18n="bc.home">Beranda</a>
      <span aria-hidden="true">/</span>
      <span data-i18n="nav.about">Tentang Saya</span>
    </nav>
```
**Contoh penggantian teks breadcrumb (pertahankan `href` dan `data-i18n`):**
```html
<nav class="breadcrumb" aria-label="Breadcrumb">
      <a href="../index.html" data-i18n="bc.home">Beranda Nama Anda</a>
      <span aria-hidden="true">/</span>
      <span data-i18n="nav.about">Tentang Saya</span>
    </nav>
```
- **Boleh diubah:** teks di antara tag pembuka/penutup dan nilai `alt="..."` (ingat: sinkronkan kunci `data-i18n` dan `data-i18n-alt` terkait di `assets/js/translations.js` agar tidak tertimpa balik saat JS berjalan).
- **Jangan diubah:** `class`, `data-i18n`, `data-i18n-alt`, `width`, `height`, `loading`, dan path relatif `src`.

**Pemeriksaan setelah penggantian `pages/tentang.html`:**
1. Muat ulang `pages/tentang.html` di browser (Ctrl+Shift+R) dan pastikan judul tab browser sesuai `<title>` baru.
2. Cek tombol `ID / EN` tetap menerjemahkan `<h1>`, `<h2>`, dan breadcrumb dengan benar.
3. Buka DevTools → *Console* → pastikan tidak ada error merah.
4. Uji potongan JSON-LD pada *Google Rich Results Test* setelah situs online.

---
### Keahlian & Kompetensi — `Naya_Larasati_WEBSITE/pages/keahlian.html`

**Penanda pencarian Ctrl+F utama:**
- Title & Meta: `<title>` dan `<meta name="description"`
- Canonical & Robots: `<link rel="canonical"` dan `<meta name="robots"`
- Open Graph & Twitter: `og:title` dan `twitter:card`
- Favicon: `rel="icon"`
- JSON-LD: `application/ld+json`
- Heading & Gambar: `<h1`, `<h2`, dan `<img src=`

**Posisi pemasangan:** seluruh meta, canonical, OG, Twitter, favicon, dan JSON-LD wajib berada **di dalam `<head>...</head>`** sebelum `</head>`. Elemen `<h1>`, `<h2>`, breadcrumb, dan `<img>` berada **di dalam `<main id="main-content">`**.

#### 1. Title, Meta Description, Robots, Canonical & Favicon
**Kode asli di `pages/keahlian.html`:**
```html
<title>Keahlian &amp; Kompetensi — Naya Larasati | Tools &amp; Spesialisasi</title>
<meta name="description" content="Daftar kompetensi desain identitas, UI/UX, sistem desain, pengarahan seni, serta perangkat kerja yang digunakan Naya Larasati.">
<meta name="robots" content="index, follow">
<link rel="canonical" href="https://nayalarasati-demo.example/pages/keahlian.html">
<link rel="icon" type="image/svg+xml" href="../favicon.svg">
```
**Kode pengganti (contoh):**
```html
<title>Keahlian &amp; Kompetensi — Nama Anda</title>
<meta name="description" content="Ganti dengan deskripsi singkat 140–160 karakter mengenai Keahlian & Kompetensi milik Nama Anda.">
<meta name="robots" content="index, follow">
<link rel="canonical" href="https://domainanda.com/pages/keahlian.html">
<link rel="icon" type="image/svg+xml" href="../favicon.svg">
```
- **Boleh diubah:** teks di dalam `<title>`, nilai `content` pada `description`, dan `href` pada `canonical` (wajib URL lengkap `https://`).
- **Jangan diubah:** atribut `name="robots"` tetap `index, follow` agar bisa diindeks Google; biarkan path `href="favicon.svg"` (`index.html`) atau `href="../favicon.svg"` (subfolder `pages/`).

#### 2. Open Graph & Twitter Card
**Kode asli di `pages/keahlian.html`:**
```html
<meta property="og:type" content="website">
  <meta property="og:site_name" content="Naya Larasati">
  <meta property="og:title" content="Keahlian &amp; Kompetensi — Naya Larasati | Tools &amp; Spesialisasi">
  <meta property="og:description" content="Daftar kompetensi desain identitas, UI/UX, sistem desain, pengarahan seni, serta perangkat kerja yang digunakan Naya Larasati.">
  <meta property="og:url" content="https://nayalarasati-demo.example/pages/keahlian.html">
  <meta property="og:image" content="https://nayalarasati-demo.example/assets/images/process-swatches.webp">
  <meta property="og:locale" content="id_ID">
  <meta property="og:locale:alternate" content="en_US">
<meta name="twitter:card" content="summary_large_image">
  <meta name="twitter:title" content="Keahlian &amp; Kompetensi — Naya Larasati | Tools &amp; Spesialisasi">
  <meta name="twitter:description" content="Daftar kompetensi desain identitas, UI/UX, sistem desain, pengarahan seni, serta perangkat kerja yang digunakan Naya Larasati.">
  <meta name="twitter:image" content="https://nayalarasati-demo.example/assets/images/process-swatches.webp">
```
**Kode pengganti (contoh):**
```html
<meta property="og:type" content="website">
  <meta property="og:site_name" content="Nama Anda">
  <meta property="og:title" content="Keahlian &amp; Kompetensi — Nama Anda">
  <meta property="og:description" content="Ganti dengan deskripsi singkat 140–160 karakter mengenai Keahlian & Kompetensi milik Nama Anda.">
  <meta property="og:url" content="https://domainanda.com/pages/keahlian.html">
  <meta property="og:image" content="https://domainanda.com/assets/images/process-swatches.webp">
  <meta property="og:locale" content="id_ID">
  <meta property="og:locale:alternate" content="en_US">
<meta name="twitter:card" content="summary_large_image">
  <meta name="twitter:title" content="Keahlian &amp; Kompetensi — Nama Anda">
  <meta name="twitter:description" content="Ganti dengan deskripsi singkat 140–160 karakter mengenai Keahlian & Kompetensi milik Nama Anda.">
  <meta name="twitter:image" content="https://domainanda.com/assets/images/process-swatches.webp">
```
- **Boleh diubah:** `og:site_name`, `og:title`, `og:description`, `og:url`, `og:image`, `twitter:title`, `twitter:description`, `twitter:image`. Gunakan URL absolut gambar (`https://domainanda.com/assets/images/...`, idealnya rasio 16:9 / 1200×630).
- **Jangan diubah:** `og:type`, `og:locale`, `og:locale:alternate`, `twitter:card`.

#### 3. JSON-LD Schema (`application/ld+json`)
**Kode asli di `pages/keahlian.html`:**
```html
<script type="application/ld+json">
{
  "@context": "https://schema.org",
  "@type": "BreadcrumbList",
  "itemListElement": [
    {
      "@type": "ListItem",
      "position": 1,
      "name": "Naya Larasati",
      "item": "https://nayalarasati-demo.example/"
    },
    {
      "@type": "ListItem",
      "position": 2,
      "name": "Keahlian & Kompetensi",
      "item": "https://nayalarasati-demo.example/pages/keahlian.html"
    }
  ]
}
  </script>
```
**Kode pengganti (contoh):**
```html
<script type="application/ld+json">
{
  "@context": "https://schema.org",
  "@type": "BreadcrumbList",
  "itemListElement": [
    {
      "@type": "ListItem",
      "position": 1,
      "name": "Nama Anda",
      "item": "https://domainanda.com/"
    },
    {
      "@type": "ListItem",
      "position": 2,
      "name": "Keahlian & Kompetensi",
      "item": "https://domainanda.com/pages/keahlian.html"
    }
  ]
}
  </script>
```
- **Boleh diubah:** nilai string seperti `"name"`, `"jobTitle"`, `"url"`, `"image"`, `"item"`, `"addressLocality"`, serta teks FAQ di `pages/testimoni.html`.
- **Jangan diubah:** struktur kurung `{}` / `[]`, `"@context"`, `"@type"`, dan koma pemisah JSON (satu koma berlebih membuat JSON-LD tidak valid).

#### 4. Heading (`<h1>` & `<h2>`), Gambar Pertama (`<img>`), & Breadcrumb
**Kode asli di `pages/keahlian.html`:**
```html
<h1 class="h-page" style="max-width:780px; margin:0 auto 18px;" data-i18n="sk.t">Keahlian &amp; Kompetensi</h1>
<h2 class="h-card mb-4" data-i18n="sk.g1.t">Desain &amp; Arah Visual</h2>

```
**Kode pengganti (contoh):**
```html
<h1 class="h-page" style="max-width:780px; margin:0 auto 18px;" data-i18n="sk.t">Judul Utama Halaman Nama Anda</h1>
<h2 class="h-card mb-4" data-i18n="sk.g1.t">Subjudul Bagian Nama Anda</h2>

```
**Breadcrumb asli (`Ctrl+F`: `class="breadcrumb"`):**
```html
<nav class="breadcrumb" aria-label="Breadcrumb">
      <a href="../index.html" data-i18n="bc.home">Beranda</a>
      <span aria-hidden="true">/</span>
      <span data-i18n="nav.skills">Keahlian &amp; Kompetensi</span>
    </nav>
```
**Contoh penggantian teks breadcrumb (pertahankan `href` dan `data-i18n`):**
```html
<nav class="breadcrumb" aria-label="Breadcrumb">
      <a href="../index.html" data-i18n="bc.home">Beranda Nama Anda</a>
      <span aria-hidden="true">/</span>
      <span data-i18n="nav.skills">Keahlian &amp; Kompetensi</span>
    </nav>
```
- **Boleh diubah:** teks di antara tag pembuka/penutup dan nilai `alt="..."` (ingat: sinkronkan kunci `data-i18n` dan `data-i18n-alt` terkait di `assets/js/translations.js` agar tidak tertimpa balik saat JS berjalan).
- **Jangan diubah:** `class`, `data-i18n`, `data-i18n-alt`, `width`, `height`, `loading`, dan path relatif `src`.

**Pemeriksaan setelah penggantian `pages/keahlian.html`:**
1. Muat ulang `pages/keahlian.html` di browser (Ctrl+Shift+R) dan pastikan judul tab browser sesuai `<title>` baru.
2. Cek tombol `ID / EN` tetap menerjemahkan `<h1>`, `<h2>`, dan breadcrumb dengan benar.
3. Buka DevTools → *Console* → pastikan tidak ada error merah.
4. Uji potongan JSON-LD pada *Google Rich Results Test* setelah situs online.

---
### Layanan Profesional — `Naya_Larasati_WEBSITE/pages/layanan.html`

**Penanda pencarian Ctrl+F utama:**
- Title & Meta: `<title>` dan `<meta name="description"`
- Canonical & Robots: `<link rel="canonical"` dan `<meta name="robots"`
- Open Graph & Twitter: `og:title` dan `twitter:card`
- Favicon: `rel="icon"`
- JSON-LD: `application/ld+json`
- Heading & Gambar: `<h1`, `<h2`, dan `<img src=`

**Posisi pemasangan:** seluruh meta, canonical, OG, Twitter, favicon, dan JSON-LD wajib berada **di dalam `<head>...</head>`** sebelum `</head>`. Elemen `<h1>`, `<h2>`, breadcrumb, dan `<img>` berada **di dalam `<main id="main-content">`**.

#### 1. Title, Meta Description, Robots, Canonical & Favicon
**Kode asli di `pages/layanan.html`:**
```html
<title>Layanan Profesional — Naya Larasati | Ruang Lingkup &amp; Paket</title>
<meta name="description" content="Layanan perancangan identitas merek, antarmuka web/aplikasi, kemasan editorial, dan konsultasi sistem desain untuk bisnis maupun studio.">
<meta name="robots" content="index, follow">
<link rel="canonical" href="https://nayalarasati-demo.example/pages/layanan.html">
<link rel="icon" type="image/svg+xml" href="../favicon.svg">
```
**Kode pengganti (contoh):**
```html
<title>Layanan Profesional — Nama Anda</title>
<meta name="description" content="Ganti dengan deskripsi singkat 140–160 karakter mengenai Layanan Profesional milik Nama Anda.">
<meta name="robots" content="index, follow">
<link rel="canonical" href="https://domainanda.com/pages/layanan.html">
<link rel="icon" type="image/svg+xml" href="../favicon.svg">
```
- **Boleh diubah:** teks di dalam `<title>`, nilai `content` pada `description`, dan `href` pada `canonical` (wajib URL lengkap `https://`).
- **Jangan diubah:** atribut `name="robots"` tetap `index, follow` agar bisa diindeks Google; biarkan path `href="favicon.svg"` (`index.html`) atau `href="../favicon.svg"` (subfolder `pages/`).

#### 2. Open Graph & Twitter Card
**Kode asli di `pages/layanan.html`:**
```html
<meta property="og:type" content="website">
  <meta property="og:site_name" content="Naya Larasati">
  <meta property="og:title" content="Layanan Profesional — Naya Larasati | Ruang Lingkup &amp; Paket">
  <meta property="og:description" content="Layanan perancangan identitas merek, antarmuka web/aplikasi, kemasan editorial, dan konsultasi sistem desain untuk bisnis maupun studio.">
  <meta property="og:url" content="https://nayalarasati-demo.example/pages/layanan.html">
  <meta property="og:image" content="https://nayalarasati-demo.example/assets/images/process-materials.webp">
  <meta property="og:locale" content="id_ID">
  <meta property="og:locale:alternate" content="en_US">
<meta name="twitter:card" content="summary_large_image">
  <meta name="twitter:title" content="Layanan Profesional — Naya Larasati | Ruang Lingkup &amp; Paket">
  <meta name="twitter:description" content="Layanan perancangan identitas merek, antarmuka web/aplikasi, kemasan editorial, dan konsultasi sistem desain untuk bisnis maupun studio.">
  <meta name="twitter:image" content="https://nayalarasati-demo.example/assets/images/process-materials.webp">
```
**Kode pengganti (contoh):**
```html
<meta property="og:type" content="website">
  <meta property="og:site_name" content="Nama Anda">
  <meta property="og:title" content="Layanan Profesional — Nama Anda">
  <meta property="og:description" content="Ganti dengan deskripsi singkat 140–160 karakter mengenai Layanan Profesional milik Nama Anda.">
  <meta property="og:url" content="https://domainanda.com/pages/layanan.html">
  <meta property="og:image" content="https://domainanda.com/assets/images/process-materials.webp">
  <meta property="og:locale" content="id_ID">
  <meta property="og:locale:alternate" content="en_US">
<meta name="twitter:card" content="summary_large_image">
  <meta name="twitter:title" content="Layanan Profesional — Nama Anda">
  <meta name="twitter:description" content="Ganti dengan deskripsi singkat 140–160 karakter mengenai Layanan Profesional milik Nama Anda.">
  <meta name="twitter:image" content="https://domainanda.com/assets/images/process-materials.webp">
```
- **Boleh diubah:** `og:site_name`, `og:title`, `og:description`, `og:url`, `og:image`, `twitter:title`, `twitter:description`, `twitter:image`. Gunakan URL absolut gambar (`https://domainanda.com/assets/images/...`, idealnya rasio 16:9 / 1200×630).
- **Jangan diubah:** `og:type`, `og:locale`, `og:locale:alternate`, `twitter:card`.

#### 3. JSON-LD Schema (`application/ld+json`)
**Kode asli di `pages/layanan.html`:**
```html
<script type="application/ld+json">
{
  "@context": "https://schema.org",
  "@type": "BreadcrumbList",
  "itemListElement": [
    {
      "@type": "ListItem",
      "position": 1,
      "name": "Naya Larasati",
      "item": "https://nayalarasati-demo.example/"
    },
    {
      "@type": "ListItem",
      "position": 2,
      "name": "Layanan Profesional",
      "item": "https://nayalarasati-demo.example/pages/layanan.html"
    }
  ]
}
  </script>
```
**Kode pengganti (contoh):**
```html
<script type="application/ld+json">
{
  "@context": "https://schema.org",
  "@type": "BreadcrumbList",
  "itemListElement": [
    {
      "@type": "ListItem",
      "position": 1,
      "name": "Nama Anda",
      "item": "https://domainanda.com/"
    },
    {
      "@type": "ListItem",
      "position": 2,
      "name": "Layanan Profesional",
      "item": "https://domainanda.com/pages/layanan.html"
    }
  ]
}
  </script>
```
- **Boleh diubah:** nilai string seperti `"name"`, `"jobTitle"`, `"url"`, `"image"`, `"item"`, `"addressLocality"`, serta teks FAQ di `pages/testimoni.html`.
- **Jangan diubah:** struktur kurung `{}` / `[]`, `"@context"`, `"@type"`, dan koma pemisah JSON (satu koma berlebih membuat JSON-LD tidak valid).

#### 4. Heading (`<h1>` & `<h2>`), Gambar Pertama (`<img>`), & Breadcrumb
**Kode asli di `pages/layanan.html`:**
```html
<h1 class="h-page" style="max-width:780px; margin:0 auto 18px;" data-i18n="sv.t">Layanan Profesional</h1>
<h2 class="h-section mb-2" data-i18n="sv.1.t">Identitas Merek Lengkap</h2>

```
**Kode pengganti (contoh):**
```html
<h1 class="h-page" style="max-width:780px; margin:0 auto 18px;" data-i18n="sv.t">Judul Utama Halaman Nama Anda</h1>
<h2 class="h-section mb-2" data-i18n="sv.1.t">Subjudul Bagian Nama Anda</h2>

```
**Breadcrumb asli (`Ctrl+F`: `class="breadcrumb"`):**
```html
<nav class="breadcrumb" aria-label="Breadcrumb">
      <a href="../index.html" data-i18n="bc.home">Beranda</a>
      <span aria-hidden="true">/</span>
      <span data-i18n="nav.services">Layanan Profesional</span>
    </nav>
```
**Contoh penggantian teks breadcrumb (pertahankan `href` dan `data-i18n`):**
```html
<nav class="breadcrumb" aria-label="Breadcrumb">
      <a href="../index.html" data-i18n="bc.home">Beranda Nama Anda</a>
      <span aria-hidden="true">/</span>
      <span data-i18n="nav.services">Layanan Profesional</span>
    </nav>
```
- **Boleh diubah:** teks di antara tag pembuka/penutup dan nilai `alt="..."` (ingat: sinkronkan kunci `data-i18n` dan `data-i18n-alt` terkait di `assets/js/translations.js` agar tidak tertimpa balik saat JS berjalan).
- **Jangan diubah:** `class`, `data-i18n`, `data-i18n-alt`, `width`, `height`, `loading`, dan path relatif `src`.

**Pemeriksaan setelah penggantian `pages/layanan.html`:**
1. Muat ulang `pages/layanan.html` di browser (Ctrl+Shift+R) dan pastikan judul tab browser sesuai `<title>` baru.
2. Cek tombol `ID / EN` tetap menerjemahkan `<h1>`, `<h2>`, dan breadcrumb dengan benar.
3. Buka DevTools → *Console* → pastikan tidak ada error merah.
4. Uji potongan JSON-LD pada *Google Rich Results Test* setelah situs online.

---
### Portofolio Proyek — `Naya_Larasati_WEBSITE/pages/portofolio.html`

**Penanda pencarian Ctrl+F utama:**
- Title & Meta: `<title>` dan `<meta name="description"`
- Canonical & Robots: `<link rel="canonical"` dan `<meta name="robots"`
- Open Graph & Twitter: `og:title` dan `twitter:card`
- Favicon: `rel="icon"`
- JSON-LD: `application/ld+json`
- Heading & Gambar: `<h1`, `<h2`, dan `<img src=`

**Posisi pemasangan:** seluruh meta, canonical, OG, Twitter, favicon, dan JSON-LD wajib berada **di dalam `<head>...</head>`** sebelum `</head>`. Elemen `<h1>`, `<h2>`, breadcrumb, dan `<img>` berada **di dalam `<main id="main-content">`**.

#### 1. Title, Meta Description, Robots, Canonical & Favicon
**Kode asli di `pages/portofolio.html`:**
```html
<title>Portofolio Proyek — Naya Larasati | Arsip Karya Pilihan</title>
<meta name="description" content="Jelajahi proyek identitas visual, kemasan, web, dan publikasi karya Naya Larasati lengkap dengan filter kategori.">
<meta name="robots" content="index, follow">
<link rel="canonical" href="https://nayalarasati-demo.example/pages/portofolio.html">
<link rel="icon" type="image/svg+xml" href="../favicon.svg">
```
**Kode pengganti (contoh):**
```html
<title>Portofolio Proyek — Nama Anda</title>
<meta name="description" content="Ganti dengan deskripsi singkat 140–160 karakter mengenai Portofolio Proyek milik Nama Anda.">
<meta name="robots" content="index, follow">
<link rel="canonical" href="https://domainanda.com/pages/portofolio.html">
<link rel="icon" type="image/svg+xml" href="../favicon.svg">
```
- **Boleh diubah:** teks di dalam `<title>`, nilai `content` pada `description`, dan `href` pada `canonical` (wajib URL lengkap `https://`).
- **Jangan diubah:** atribut `name="robots"` tetap `index, follow` agar bisa diindeks Google; biarkan path `href="favicon.svg"` (`index.html`) atau `href="../favicon.svg"` (subfolder `pages/`).

#### 2. Open Graph & Twitter Card
**Kode asli di `pages/portofolio.html`:**
```html
<meta property="og:type" content="website">
  <meta property="og:site_name" content="Naya Larasati">
  <meta property="og:title" content="Portofolio Proyek — Naya Larasati | Arsip Karya Pilihan">
  <meta property="og:description" content="Jelajahi proyek identitas visual, kemasan, web, dan publikasi karya Naya Larasati lengkap dengan filter kategori.">
  <meta property="og:url" content="https://nayalarasati-demo.example/pages/portofolio.html">
  <meta property="og:image" content="https://nayalarasati-demo.example/assets/images/project-skincare.webp">
  <meta property="og:locale" content="id_ID">
  <meta property="og:locale:alternate" content="en_US">
<meta name="twitter:card" content="summary_large_image">
  <meta name="twitter:title" content="Portofolio Proyek — Naya Larasati | Arsip Karya Pilihan">
  <meta name="twitter:description" content="Jelajahi proyek identitas visual, kemasan, web, dan publikasi karya Naya Larasati lengkap dengan filter kategori.">
  <meta name="twitter:image" content="https://nayalarasati-demo.example/assets/images/project-skincare.webp">
```
**Kode pengganti (contoh):**
```html
<meta property="og:type" content="website">
  <meta property="og:site_name" content="Nama Anda">
  <meta property="og:title" content="Portofolio Proyek — Nama Anda">
  <meta property="og:description" content="Ganti dengan deskripsi singkat 140–160 karakter mengenai Portofolio Proyek milik Nama Anda.">
  <meta property="og:url" content="https://domainanda.com/pages/portofolio.html">
  <meta property="og:image" content="https://domainanda.com/assets/images/project-skincare.webp">
  <meta property="og:locale" content="id_ID">
  <meta property="og:locale:alternate" content="en_US">
<meta name="twitter:card" content="summary_large_image">
  <meta name="twitter:title" content="Portofolio Proyek — Nama Anda">
  <meta name="twitter:description" content="Ganti dengan deskripsi singkat 140–160 karakter mengenai Portofolio Proyek milik Nama Anda.">
  <meta name="twitter:image" content="https://domainanda.com/assets/images/project-skincare.webp">
```
- **Boleh diubah:** `og:site_name`, `og:title`, `og:description`, `og:url`, `og:image`, `twitter:title`, `twitter:description`, `twitter:image`. Gunakan URL absolut gambar (`https://domainanda.com/assets/images/...`, idealnya rasio 16:9 / 1200×630).
- **Jangan diubah:** `og:type`, `og:locale`, `og:locale:alternate`, `twitter:card`.

#### 3. JSON-LD Schema (`application/ld+json`)
**Kode asli di `pages/portofolio.html`:**
```html
<script type="application/ld+json">
{
  "@context": "https://schema.org",
  "@type": "BreadcrumbList",
  "itemListElement": [
    {
      "@type": "ListItem",
      "position": 1,
      "name": "Naya Larasati",
      "item": "https://nayalarasati-demo.example/"
    },
    {
      "@type": "ListItem",
      "position": 2,
      "name": "Portofolio Proyek",
      "item": "https://nayalarasati-demo.example/pages/portofolio.html"
    }
  ]
}
  </script>
```
**Kode pengganti (contoh):**
```html
<script type="application/ld+json">
{
  "@context": "https://schema.org",
  "@type": "BreadcrumbList",
  "itemListElement": [
    {
      "@type": "ListItem",
      "position": 1,
      "name": "Nama Anda",
      "item": "https://domainanda.com/"
    },
    {
      "@type": "ListItem",
      "position": 2,
      "name": "Portofolio Proyek",
      "item": "https://domainanda.com/pages/portofolio.html"
    }
  ]
}
  </script>
```
- **Boleh diubah:** nilai string seperti `"name"`, `"jobTitle"`, `"url"`, `"image"`, `"item"`, `"addressLocality"`, serta teks FAQ di `pages/testimoni.html`.
- **Jangan diubah:** struktur kurung `{}` / `[]`, `"@context"`, `"@type"`, dan koma pemisah JSON (satu koma berlebih membuat JSON-LD tidak valid).

#### 4. Heading (`<h1>` & `<h2>`), Gambar Pertama (`<img>`), & Breadcrumb
**Kode asli di `pages/portofolio.html`:**
```html
<h1 class="h-page" style="max-width:780px; margin:0 auto 18px;" data-i18n="pf.t">Portofolio Proyek</h1>
<h2 class="h-card mb-1" data-i18n="p.1.name">Nara Botanical Skincare</h2>
<img src="../assets/images/project-skincare.webp" width="960" height="712" loading="lazy" alt="Kemasan Serum Nara Botanical — Kaca Buram &amp; Kobalt" data-i18n-alt="gl.c.03">
```
**Kode pengganti (contoh):**
```html
<h1 class="h-page" style="max-width:780px; margin:0 auto 18px;" data-i18n="pf.t">Judul Utama Halaman Nama Anda</h1>
<h2 class="h-card mb-1" data-i18n="p.1.name">Subjudul Bagian Nama Anda</h2>
<img src="../assets/images/project-skincare.webp" width="960" height="712" loading="lazy" alt="Deskripsi foto baru yang sesuai konten Anda" data-i18n-alt="gl.c.03">
```
**Breadcrumb asli (`Ctrl+F`: `class="breadcrumb"`):**
```html
<nav class="breadcrumb" aria-label="Breadcrumb">
      <a href="../index.html" data-i18n="bc.home">Beranda</a>
      <span aria-hidden="true">/</span>
      <span data-i18n="nav.portfolio">Portofolio Proyek</span>
    </nav>
```
**Contoh penggantian teks breadcrumb (pertahankan `href` dan `data-i18n`):**
```html
<nav class="breadcrumb" aria-label="Breadcrumb">
      <a href="../index.html" data-i18n="bc.home">Beranda Nama Anda</a>
      <span aria-hidden="true">/</span>
      <span data-i18n="nav.portfolio">Portofolio Proyek</span>
    </nav>
```
- **Boleh diubah:** teks di antara tag pembuka/penutup dan nilai `alt="..."` (ingat: sinkronkan kunci `data-i18n` dan `data-i18n-alt` terkait di `assets/js/translations.js` agar tidak tertimpa balik saat JS berjalan).
- **Jangan diubah:** `class`, `data-i18n`, `data-i18n-alt`, `width`, `height`, `loading`, dan path relatif `src`.

**Pemeriksaan setelah penggantian `pages/portofolio.html`:**
1. Muat ulang `pages/portofolio.html` di browser (Ctrl+Shift+R) dan pastikan judul tab browser sesuai `<title>` baru.
2. Cek tombol `ID / EN` tetap menerjemahkan `<h1>`, `<h2>`, dan breadcrumb dengan benar.
3. Buka DevTools → *Console* → pastikan tidak ada error merah.
4. Uji potongan JSON-LD pada *Google Rich Results Test* setelah situs online.

---
### Detail Studi Kasus — `Naya_Larasati_WEBSITE/pages/studi-kasus.html`

**Penanda pencarian Ctrl+F utama:**
- Title & Meta: `<title>` dan `<meta name="description"`
- Canonical & Robots: `<link rel="canonical"` dan `<meta name="robots"`
- Open Graph & Twitter: `og:title` dan `twitter:card`
- Favicon: `rel="icon"`
- JSON-LD: `application/ld+json`
- Heading & Gambar: `<h1`, `<h2`, dan `<img src=`

**Posisi pemasangan:** seluruh meta, canonical, OG, Twitter, favicon, dan JSON-LD wajib berada **di dalam `<head>...</head>`** sebelum `</head>`. Elemen `<h1>`, `<h2>`, breadcrumb, dan `<img>` berada **di dalam `<main id="main-content">`**.

#### 1. Title, Meta Description, Robots, Canonical & Favicon
**Kode asli di `pages/studi-kasus.html`:**
```html
<title>Detail Studi Kasus — Naya Larasati | Proses &amp; Hasil Proyek</title>
<meta name="description" content="Bedah mendalam latar belakang, tantangan, pendekatan kreatif, kontribusi, dan hasil proyek pilihan Naya Larasati.">
<meta name="robots" content="index, follow">
<link rel="canonical" href="https://nayalarasati-demo.example/pages/studi-kasus.html">
<link rel="icon" type="image/svg+xml" href="../favicon.svg">
```
**Kode pengganti (contoh):**
```html
<title>Detail Studi Kasus — Nama Anda</title>
<meta name="description" content="Ganti dengan deskripsi singkat 140–160 karakter mengenai Detail Studi Kasus milik Nama Anda.">
<meta name="robots" content="index, follow">
<link rel="canonical" href="https://domainanda.com/pages/studi-kasus.html">
<link rel="icon" type="image/svg+xml" href="../favicon.svg">
```
- **Boleh diubah:** teks di dalam `<title>`, nilai `content` pada `description`, dan `href` pada `canonical` (wajib URL lengkap `https://`).
- **Jangan diubah:** atribut `name="robots"` tetap `index, follow` agar bisa diindeks Google; biarkan path `href="favicon.svg"` (`index.html`) atau `href="../favicon.svg"` (subfolder `pages/`).

#### 2. Open Graph & Twitter Card
**Kode asli di `pages/studi-kasus.html`:**
```html
<meta property="og:type" content="website">
  <meta property="og:site_name" content="Naya Larasati">
  <meta property="og:title" content="Detail Studi Kasus — Naya Larasati | Proses &amp; Hasil Proyek">
  <meta property="og:description" content="Bedah mendalam latar belakang, tantangan, pendekatan kreatif, kontribusi, dan hasil proyek pilihan Naya Larasati.">
  <meta property="og:url" content="https://nayalarasati-demo.example/pages/studi-kasus.html">
  <meta property="og:image" content="https://nayalarasati-demo.example/assets/images/project-mobile-app.webp">
  <meta property="og:locale" content="id_ID">
  <meta property="og:locale:alternate" content="en_US">
<meta name="twitter:card" content="summary_large_image">
  <meta name="twitter:title" content="Detail Studi Kasus — Naya Larasati | Proses &amp; Hasil Proyek">
  <meta name="twitter:description" content="Bedah mendalam latar belakang, tantangan, pendekatan kreatif, kontribusi, dan hasil proyek pilihan Naya Larasati.">
  <meta name="twitter:image" content="https://nayalarasati-demo.example/assets/images/project-mobile-app.webp">
```
**Kode pengganti (contoh):**
```html
<meta property="og:type" content="website">
  <meta property="og:site_name" content="Nama Anda">
  <meta property="og:title" content="Detail Studi Kasus — Nama Anda">
  <meta property="og:description" content="Ganti dengan deskripsi singkat 140–160 karakter mengenai Detail Studi Kasus milik Nama Anda.">
  <meta property="og:url" content="https://domainanda.com/pages/studi-kasus.html">
  <meta property="og:image" content="https://domainanda.com/assets/images/project-mobile-app.webp">
  <meta property="og:locale" content="id_ID">
  <meta property="og:locale:alternate" content="en_US">
<meta name="twitter:card" content="summary_large_image">
  <meta name="twitter:title" content="Detail Studi Kasus — Nama Anda">
  <meta name="twitter:description" content="Ganti dengan deskripsi singkat 140–160 karakter mengenai Detail Studi Kasus milik Nama Anda.">
  <meta name="twitter:image" content="https://domainanda.com/assets/images/project-mobile-app.webp">
```
- **Boleh diubah:** `og:site_name`, `og:title`, `og:description`, `og:url`, `og:image`, `twitter:title`, `twitter:description`, `twitter:image`. Gunakan URL absolut gambar (`https://domainanda.com/assets/images/...`, idealnya rasio 16:9 / 1200×630).
- **Jangan diubah:** `og:type`, `og:locale`, `og:locale:alternate`, `twitter:card`.

#### 3. JSON-LD Schema (`application/ld+json`)
**Kode asli di `pages/studi-kasus.html`:**
```html
<script type="application/ld+json">
{
  "@context": "https://schema.org",
  "@type": "BreadcrumbList",
  "itemListElement": [
    {
      "@type": "ListItem",
      "position": 1,
      "name": "Naya Larasati",
      "item": "https://nayalarasati-demo.example/"
    },
    {
      "@type": "ListItem",
      "position": 2,
      "name": "Detail Studi Kasus",
      "item": "https://nayalarasati-demo.example/pages/studi-kasus.html"
    }
  ]
}
  </script>
```
**Kode pengganti (contoh):**
```html
<script type="application/ld+json">
{
  "@context": "https://schema.org",
  "@type": "BreadcrumbList",
  "itemListElement": [
    {
      "@type": "ListItem",
      "position": 1,
      "name": "Nama Anda",
      "item": "https://domainanda.com/"
    },
    {
      "@type": "ListItem",
      "position": 2,
      "name": "Detail Studi Kasus",
      "item": "https://domainanda.com/pages/studi-kasus.html"
    }
  ]
}
  </script>
```
- **Boleh diubah:** nilai string seperti `"name"`, `"jobTitle"`, `"url"`, `"image"`, `"item"`, `"addressLocality"`, serta teks FAQ di `pages/testimoni.html`.
- **Jangan diubah:** struktur kurung `{}` / `[]`, `"@context"`, `"@type"`, dan koma pemisah JSON (satu koma berlebih membuat JSON-LD tidak valid).

#### 4. Heading (`<h1>` & `<h2>`), Gambar Pertama (`<img>`), & Breadcrumb
**Kode asli di `pages/studi-kasus.html`:**
```html
<h1 class="h-page" style="max-width:780px; margin:0 auto 18px;" data-i18n="cs.t">Detail Studi Kasus</h1>
<h2 class="h-section mb-3" data-i18n="cs.1.t">Nara Botanical Skincare</h2>
<img src="../assets/images/project-skincare.webp" width="960" height="712" loading="lazy" alt="Kemasan Serum Nara Botanical — Kaca Buram &amp; Kobalt" data-i18n-alt="gl.c.03">
```
**Kode pengganti (contoh):**
```html
<h1 class="h-page" style="max-width:780px; margin:0 auto 18px;" data-i18n="cs.t">Judul Utama Halaman Nama Anda</h1>
<h2 class="h-section mb-3" data-i18n="cs.1.t">Subjudul Bagian Nama Anda</h2>
<img src="../assets/images/project-skincare.webp" width="960" height="712" loading="lazy" alt="Deskripsi foto baru yang sesuai konten Anda" data-i18n-alt="gl.c.03">
```
**Breadcrumb asli (`Ctrl+F`: `class="breadcrumb"`):**
```html
<nav class="breadcrumb" aria-label="Breadcrumb">
      <a href="../index.html" data-i18n="bc.home">Beranda</a>
      <span aria-hidden="true">/</span>
      <span data-i18n="nav.case">Detail Studi Kasus</span>
    </nav>
```
**Contoh penggantian teks breadcrumb (pertahankan `href` dan `data-i18n`):**
```html
<nav class="breadcrumb" aria-label="Breadcrumb">
      <a href="../index.html" data-i18n="bc.home">Beranda Nama Anda</a>
      <span aria-hidden="true">/</span>
      <span data-i18n="nav.case">Detail Studi Kasus</span>
    </nav>
```
- **Boleh diubah:** teks di antara tag pembuka/penutup dan nilai `alt="..."` (ingat: sinkronkan kunci `data-i18n` dan `data-i18n-alt` terkait di `assets/js/translations.js` agar tidak tertimpa balik saat JS berjalan).
- **Jangan diubah:** `class`, `data-i18n`, `data-i18n-alt`, `width`, `height`, `loading`, dan path relatif `src`.

**Pemeriksaan setelah penggantian `pages/studi-kasus.html`:**
1. Muat ulang `pages/studi-kasus.html` di browser (Ctrl+Shift+R) dan pastikan judul tab browser sesuai `<title>` baru.
2. Cek tombol `ID / EN` tetap menerjemahkan `<h1>`, `<h2>`, dan breadcrumb dengan benar.
3. Buka DevTools → *Console* → pastikan tidak ada error merah.
4. Uji potongan JSON-LD pada *Google Rich Results Test* setelah situs online.

---
### Pengalaman Kerja — `Naya_Larasati_WEBSITE/pages/pengalaman.html`

**Penanda pencarian Ctrl+F utama:**
- Title & Meta: `<title>` dan `<meta name="description"`
- Canonical & Robots: `<link rel="canonical"` dan `<meta name="robots"`
- Open Graph & Twitter: `og:title` dan `twitter:card`
- Favicon: `rel="icon"`
- JSON-LD: `application/ld+json`
- Heading & Gambar: `<h1`, `<h2`, dan `<img src=`

**Posisi pemasangan:** seluruh meta, canonical, OG, Twitter, favicon, dan JSON-LD wajib berada **di dalam `<head>...</head>`** sebelum `</head>`. Elemen `<h1>`, `<h2>`, breadcrumb, dan `<img>` berada **di dalam `<main id="main-content">`**.

#### 1. Title, Meta Description, Robots, Canonical & Favicon
**Kode asli di `pages/pengalaman.html`:**
```html
<title>Pengalaman Kerja — Naya Larasati | Riwayat Karier</title>
<meta name="description" content="Perjalanan karier Naya Larasati sebagai Senior Product Designer, Brand Lead, dan desainer independen sejak 2019.">
<meta name="robots" content="index, follow">
<link rel="canonical" href="https://nayalarasati-demo.example/pages/pengalaman.html">
<link rel="icon" type="image/svg+xml" href="../favicon.svg">
```
**Kode pengganti (contoh):**
```html
<title>Pengalaman Kerja — Nama Anda</title>
<meta name="description" content="Ganti dengan deskripsi singkat 140–160 karakter mengenai Pengalaman Kerja milik Nama Anda.">
<meta name="robots" content="index, follow">
<link rel="canonical" href="https://domainanda.com/pages/pengalaman.html">
<link rel="icon" type="image/svg+xml" href="../favicon.svg">
```
- **Boleh diubah:** teks di dalam `<title>`, nilai `content` pada `description`, dan `href` pada `canonical` (wajib URL lengkap `https://`).
- **Jangan diubah:** atribut `name="robots"` tetap `index, follow` agar bisa diindeks Google; biarkan path `href="favicon.svg"` (`index.html`) atau `href="../favicon.svg"` (subfolder `pages/`).

#### 2. Open Graph & Twitter Card
**Kode asli di `pages/pengalaman.html`:**
```html
<meta property="og:type" content="website">
  <meta property="og:site_name" content="Naya Larasati">
  <meta property="og:title" content="Pengalaman Kerja — Naya Larasati | Riwayat Karier">
  <meta property="og:description" content="Perjalanan karier Naya Larasati sebagai Senior Product Designer, Brand Lead, dan desainer independen sejak 2019.">
  <meta property="og:url" content="https://nayalarasati-demo.example/pages/pengalaman.html">
  <meta property="og:image" content="https://nayalarasati-demo.example/assets/images/process-collaboration.webp">
  <meta property="og:locale" content="id_ID">
  <meta property="og:locale:alternate" content="en_US">
<meta name="twitter:card" content="summary_large_image">
  <meta name="twitter:title" content="Pengalaman Kerja — Naya Larasati | Riwayat Karier">
  <meta name="twitter:description" content="Perjalanan karier Naya Larasati sebagai Senior Product Designer, Brand Lead, dan desainer independen sejak 2019.">
  <meta name="twitter:image" content="https://nayalarasati-demo.example/assets/images/process-collaboration.webp">
```
**Kode pengganti (contoh):**
```html
<meta property="og:type" content="website">
  <meta property="og:site_name" content="Nama Anda">
  <meta property="og:title" content="Pengalaman Kerja — Nama Anda">
  <meta property="og:description" content="Ganti dengan deskripsi singkat 140–160 karakter mengenai Pengalaman Kerja milik Nama Anda.">
  <meta property="og:url" content="https://domainanda.com/pages/pengalaman.html">
  <meta property="og:image" content="https://domainanda.com/assets/images/process-collaboration.webp">
  <meta property="og:locale" content="id_ID">
  <meta property="og:locale:alternate" content="en_US">
<meta name="twitter:card" content="summary_large_image">
  <meta name="twitter:title" content="Pengalaman Kerja — Nama Anda">
  <meta name="twitter:description" content="Ganti dengan deskripsi singkat 140–160 karakter mengenai Pengalaman Kerja milik Nama Anda.">
  <meta name="twitter:image" content="https://domainanda.com/assets/images/process-collaboration.webp">
```
- **Boleh diubah:** `og:site_name`, `og:title`, `og:description`, `og:url`, `og:image`, `twitter:title`, `twitter:description`, `twitter:image`. Gunakan URL absolut gambar (`https://domainanda.com/assets/images/...`, idealnya rasio 16:9 / 1200×630).
- **Jangan diubah:** `og:type`, `og:locale`, `og:locale:alternate`, `twitter:card`.

#### 3. JSON-LD Schema (`application/ld+json`)
**Kode asli di `pages/pengalaman.html`:**
```html
<script type="application/ld+json">
{
  "@context": "https://schema.org",
  "@type": "BreadcrumbList",
  "itemListElement": [
    {
      "@type": "ListItem",
      "position": 1,
      "name": "Naya Larasati",
      "item": "https://nayalarasati-demo.example/"
    },
    {
      "@type": "ListItem",
      "position": 2,
      "name": "Pengalaman Kerja",
      "item": "https://nayalarasati-demo.example/pages/pengalaman.html"
    }
  ]
}
  </script>
```
**Kode pengganti (contoh):**
```html
<script type="application/ld+json">
{
  "@context": "https://schema.org",
  "@type": "BreadcrumbList",
  "itemListElement": [
    {
      "@type": "ListItem",
      "position": 1,
      "name": "Nama Anda",
      "item": "https://domainanda.com/"
    },
    {
      "@type": "ListItem",
      "position": 2,
      "name": "Pengalaman Kerja",
      "item": "https://domainanda.com/pages/pengalaman.html"
    }
  ]
}
  </script>
```
- **Boleh diubah:** nilai string seperti `"name"`, `"jobTitle"`, `"url"`, `"image"`, `"item"`, `"addressLocality"`, serta teks FAQ di `pages/testimoni.html`.
- **Jangan diubah:** struktur kurung `{}` / `[]`, `"@context"`, `"@type"`, dan koma pemisah JSON (satu koma berlebih membuat JSON-LD tidak valid).

#### 4. Heading (`<h1>` & `<h2>`), Gambar Pertama (`<img>`), & Breadcrumb
**Kode asli di `pages/pengalaman.html`:**
```html
<h1 class="h-page" style="max-width:780px; margin:0 auto 18px;" data-i18n="ex.t">Pengalaman Kerja</h1>
<h2 class="h-card mb-1" data-i18n="ex.1.r">Independent Brand &amp; Digital Product Designer</h2>
<img src="../assets/images/process-collaboration.webp" width="960" height="712" loading="lazy" alt="Sesi Diskusi &amp; Review Tata Letak Cetak" data-i18n-alt="gl.c.14">
```
**Kode pengganti (contoh):**
```html
<h1 class="h-page" style="max-width:780px; margin:0 auto 18px;" data-i18n="ex.t">Judul Utama Halaman Nama Anda</h1>
<h2 class="h-card mb-1" data-i18n="ex.1.r">Subjudul Bagian Nama Anda</h2>
<img src="../assets/images/process-collaboration.webp" width="960" height="712" loading="lazy" alt="Deskripsi foto baru yang sesuai konten Anda" data-i18n-alt="gl.c.14">
```
**Breadcrumb asli (`Ctrl+F`: `class="breadcrumb"`):**
```html
<nav class="breadcrumb" aria-label="Breadcrumb">
      <a href="../index.html" data-i18n="bc.home">Beranda</a>
      <span aria-hidden="true">/</span>
      <span data-i18n="nav.experience">Pengalaman Kerja</span>
    </nav>
```
**Contoh penggantian teks breadcrumb (pertahankan `href` dan `data-i18n`):**
```html
<nav class="breadcrumb" aria-label="Breadcrumb">
      <a href="../index.html" data-i18n="bc.home">Beranda Nama Anda</a>
      <span aria-hidden="true">/</span>
      <span data-i18n="nav.experience">Pengalaman Kerja</span>
    </nav>
```
- **Boleh diubah:** teks di antara tag pembuka/penutup dan nilai `alt="..."` (ingat: sinkronkan kunci `data-i18n` dan `data-i18n-alt` terkait di `assets/js/translations.js` agar tidak tertimpa balik saat JS berjalan).
- **Jangan diubah:** `class`, `data-i18n`, `data-i18n-alt`, `width`, `height`, `loading`, dan path relatif `src`.

**Pemeriksaan setelah penggantian `pages/pengalaman.html`:**
1. Muat ulang `pages/pengalaman.html` di browser (Ctrl+Shift+R) dan pastikan judul tab browser sesuai `<title>` baru.
2. Cek tombol `ID / EN` tetap menerjemahkan `<h1>`, `<h2>`, dan breadcrumb dengan benar.
3. Buka DevTools → *Console* → pastikan tidak ada error merah.
4. Uji potongan JSON-LD pada *Google Rich Results Test* setelah situs online.

---
### Pendidikan & Sertifikasi — `Naya_Larasati_WEBSITE/pages/pendidikan.html`

**Penanda pencarian Ctrl+F utama:**
- Title & Meta: `<title>` dan `<meta name="description"`
- Canonical & Robots: `<link rel="canonical"` dan `<meta name="robots"`
- Open Graph & Twitter: `og:title` dan `twitter:card`
- Favicon: `rel="icon"`
- JSON-LD: `application/ld+json`
- Heading & Gambar: `<h1`, `<h2`, dan `<img src=`

**Posisi pemasangan:** seluruh meta, canonical, OG, Twitter, favicon, dan JSON-LD wajib berada **di dalam `<head>...</head>`** sebelum `</head>`. Elemen `<h1>`, `<h2>`, breadcrumb, dan `<img>` berada **di dalam `<main id="main-content">`**.

#### 1. Title, Meta Description, Robots, Canonical & Favicon
**Kode asli di `pages/pendidikan.html`:**
```html
<title>Pendidikan &amp; Sertifikasi — Naya Larasati | Pelatihan &amp; Pencapaian</title>
<meta name="description" content="Latar belakang akademik desain komunikasi visual, sertifikasi UX, pelatihan tipografi, dan pencapaian pilihan.">
<meta name="robots" content="index, follow">
<link rel="canonical" href="https://nayalarasati-demo.example/pages/pendidikan.html">
<link rel="icon" type="image/svg+xml" href="../favicon.svg">
```
**Kode pengganti (contoh):**
```html
<title>Pendidikan &amp; Sertifikasi — Nama Anda</title>
<meta name="description" content="Ganti dengan deskripsi singkat 140–160 karakter mengenai Pendidikan & Sertifikasi milik Nama Anda.">
<meta name="robots" content="index, follow">
<link rel="canonical" href="https://domainanda.com/pages/pendidikan.html">
<link rel="icon" type="image/svg+xml" href="../favicon.svg">
```
- **Boleh diubah:** teks di dalam `<title>`, nilai `content` pada `description`, dan `href` pada `canonical` (wajib URL lengkap `https://`).
- **Jangan diubah:** atribut `name="robots"` tetap `index, follow` agar bisa diindeks Google; biarkan path `href="favicon.svg"` (`index.html`) atau `href="../favicon.svg"` (subfolder `pages/`).

#### 2. Open Graph & Twitter Card
**Kode asli di `pages/pendidikan.html`:**
```html
<meta property="og:type" content="website">
  <meta property="og:site_name" content="Naya Larasati">
  <meta property="og:title" content="Pendidikan &amp; Sertifikasi — Naya Larasati | Pelatihan &amp; Pencapaian">
  <meta property="og:description" content="Latar belakang akademik desain komunikasi visual, sertifikasi UX, pelatihan tipografi, dan pencapaian pilihan.">
  <meta property="og:url" content="https://nayalarasati-demo.example/pages/pendidikan.html">
  <meta property="og:image" content="https://nayalarasati-demo.example/assets/images/project-monograph.webp">
  <meta property="og:locale" content="id_ID">
  <meta property="og:locale:alternate" content="en_US">
<meta name="twitter:card" content="summary_large_image">
  <meta name="twitter:title" content="Pendidikan &amp; Sertifikasi — Naya Larasati | Pelatihan &amp; Pencapaian">
  <meta name="twitter:description" content="Latar belakang akademik desain komunikasi visual, sertifikasi UX, pelatihan tipografi, dan pencapaian pilihan.">
  <meta name="twitter:image" content="https://nayalarasati-demo.example/assets/images/project-monograph.webp">
```
**Kode pengganti (contoh):**
```html
<meta property="og:type" content="website">
  <meta property="og:site_name" content="Nama Anda">
  <meta property="og:title" content="Pendidikan &amp; Sertifikasi — Nama Anda">
  <meta property="og:description" content="Ganti dengan deskripsi singkat 140–160 karakter mengenai Pendidikan & Sertifikasi milik Nama Anda.">
  <meta property="og:url" content="https://domainanda.com/pages/pendidikan.html">
  <meta property="og:image" content="https://domainanda.com/assets/images/project-monograph.webp">
  <meta property="og:locale" content="id_ID">
  <meta property="og:locale:alternate" content="en_US">
<meta name="twitter:card" content="summary_large_image">
  <meta name="twitter:title" content="Pendidikan &amp; Sertifikasi — Nama Anda">
  <meta name="twitter:description" content="Ganti dengan deskripsi singkat 140–160 karakter mengenai Pendidikan & Sertifikasi milik Nama Anda.">
  <meta name="twitter:image" content="https://domainanda.com/assets/images/project-monograph.webp">
```
- **Boleh diubah:** `og:site_name`, `og:title`, `og:description`, `og:url`, `og:image`, `twitter:title`, `twitter:description`, `twitter:image`. Gunakan URL absolut gambar (`https://domainanda.com/assets/images/...`, idealnya rasio 16:9 / 1200×630).
- **Jangan diubah:** `og:type`, `og:locale`, `og:locale:alternate`, `twitter:card`.

#### 3. JSON-LD Schema (`application/ld+json`)
**Kode asli di `pages/pendidikan.html`:**
```html
<script type="application/ld+json">
{
  "@context": "https://schema.org",
  "@type": "BreadcrumbList",
  "itemListElement": [
    {
      "@type": "ListItem",
      "position": 1,
      "name": "Naya Larasati",
      "item": "https://nayalarasati-demo.example/"
    },
    {
      "@type": "ListItem",
      "position": 2,
      "name": "Pendidikan & Sertifikasi",
      "item": "https://nayalarasati-demo.example/pages/pendidikan.html"
    }
  ]
}
  </script>
```
**Kode pengganti (contoh):**
```html
<script type="application/ld+json">
{
  "@context": "https://schema.org",
  "@type": "BreadcrumbList",
  "itemListElement": [
    {
      "@type": "ListItem",
      "position": 1,
      "name": "Nama Anda",
      "item": "https://domainanda.com/"
    },
    {
      "@type": "ListItem",
      "position": 2,
      "name": "Pendidikan & Sertifikasi",
      "item": "https://domainanda.com/pages/pendidikan.html"
    }
  ]
}
  </script>
```
- **Boleh diubah:** nilai string seperti `"name"`, `"jobTitle"`, `"url"`, `"image"`, `"item"`, `"addressLocality"`, serta teks FAQ di `pages/testimoni.html`.
- **Jangan diubah:** struktur kurung `{}` / `[]`, `"@context"`, `"@type"`, dan koma pemisah JSON (satu koma berlebih membuat JSON-LD tidak valid).

#### 4. Heading (`<h1>` & `<h2>`), Gambar Pertama (`<img>`), & Breadcrumb
**Kode asli di `pages/pendidikan.html`:**
```html
<h1 class="h-page" style="max-width:780px; margin:0 auto 18px;" data-i18n="ed.t">Pendidikan &amp; Sertifikasi</h1>
<h2 class="h-section mb-2" data-i18n="ed.1.t">S1 Desain Komunikasi Visual</h2>
<img src="../assets/images/project-monograph.webp" width="960" height="712" loading="lazy" alt="Tata Letak Buku Monograf Ruang Hening" data-i18n-alt="gl.c.06">
```
**Kode pengganti (contoh):**
```html
<h1 class="h-page" style="max-width:780px; margin:0 auto 18px;" data-i18n="ed.t">Judul Utama Halaman Nama Anda</h1>
<h2 class="h-section mb-2" data-i18n="ed.1.t">Subjudul Bagian Nama Anda</h2>
<img src="../assets/images/project-monograph.webp" width="960" height="712" loading="lazy" alt="Deskripsi foto baru yang sesuai konten Anda" data-i18n-alt="gl.c.06">
```
**Breadcrumb asli (`Ctrl+F`: `class="breadcrumb"`):**
```html
<nav class="breadcrumb" aria-label="Breadcrumb">
      <a href="../index.html" data-i18n="bc.home">Beranda</a>
      <span aria-hidden="true">/</span>
      <span data-i18n="nav.education">Pendidikan &amp; Sertifikasi</span>
    </nav>
```
**Contoh penggantian teks breadcrumb (pertahankan `href` dan `data-i18n`):**
```html
<nav class="breadcrumb" aria-label="Breadcrumb">
      <a href="../index.html" data-i18n="bc.home">Beranda Nama Anda</a>
      <span aria-hidden="true">/</span>
      <span data-i18n="nav.education">Pendidikan &amp; Sertifikasi</span>
    </nav>
```
- **Boleh diubah:** teks di antara tag pembuka/penutup dan nilai `alt="..."` (ingat: sinkronkan kunci `data-i18n` dan `data-i18n-alt` terkait di `assets/js/translations.js` agar tidak tertimpa balik saat JS berjalan).
- **Jangan diubah:** `class`, `data-i18n`, `data-i18n-alt`, `width`, `height`, `loading`, dan path relatif `src`.

**Pemeriksaan setelah penggantian `pages/pendidikan.html`:**
1. Muat ulang `pages/pendidikan.html` di browser (Ctrl+Shift+R) dan pastikan judul tab browser sesuai `<title>` baru.
2. Cek tombol `ID / EN` tetap menerjemahkan `<h1>`, `<h2>`, dan breadcrumb dengan benar.
3. Buka DevTools → *Console* → pastikan tidak ada error merah.
4. Uji potongan JSON-LD pada *Google Rich Results Test* setelah situs online.

---
### Proses Kerja — `Naya_Larasati_WEBSITE/pages/proses.html`

**Penanda pencarian Ctrl+F utama:**
- Title & Meta: `<title>` dan `<meta name="description"`
- Canonical & Robots: `<link rel="canonical"` dan `<meta name="robots"`
- Open Graph & Twitter: `og:title` dan `twitter:card`
- Favicon: `rel="icon"`
- JSON-LD: `application/ld+json`
- Heading & Gambar: `<h1`, `<h2`, dan `<img src=`

**Posisi pemasangan:** seluruh meta, canonical, OG, Twitter, favicon, dan JSON-LD wajib berada **di dalam `<head>...</head>`** sebelum `</head>`. Elemen `<h1>`, `<h2>`, breadcrumb, dan `<img>` berada **di dalam `<main id="main-content">`**.

#### 1. Title, Meta Description, Robots, Canonical & Favicon
**Kode asli di `pages/proses.html`:**
```html
<title>Proses Kerja — Naya Larasati | Tahapan Kolaborasi</title>
<meta name="description" content="Lima tahap terstruktur dari briefing awal, eksplorasi konsep, perancangan, review bersama, hingga penyerahan aset final.">
<meta name="robots" content="index, follow">
<link rel="canonical" href="https://nayalarasati-demo.example/pages/proses.html">
<link rel="icon" type="image/svg+xml" href="../favicon.svg">
```
**Kode pengganti (contoh):**
```html
<title>Proses Kerja — Nama Anda</title>
<meta name="description" content="Ganti dengan deskripsi singkat 140–160 karakter mengenai Proses Kerja milik Nama Anda.">
<meta name="robots" content="index, follow">
<link rel="canonical" href="https://domainanda.com/pages/proses.html">
<link rel="icon" type="image/svg+xml" href="../favicon.svg">
```
- **Boleh diubah:** teks di dalam `<title>`, nilai `content` pada `description`, dan `href` pada `canonical` (wajib URL lengkap `https://`).
- **Jangan diubah:** atribut `name="robots"` tetap `index, follow` agar bisa diindeks Google; biarkan path `href="favicon.svg"` (`index.html`) atau `href="../favicon.svg"` (subfolder `pages/`).

#### 2. Open Graph & Twitter Card
**Kode asli di `pages/proses.html`:**
```html
<meta property="og:type" content="website">
  <meta property="og:site_name" content="Naya Larasati">
  <meta property="og:title" content="Proses Kerja — Naya Larasati | Tahapan Kolaborasi">
  <meta property="og:description" content="Lima tahap terstruktur dari briefing awal, eksplorasi konsep, perancangan, review bersama, hingga penyerahan aset final.">
  <meta property="og:url" content="https://nayalarasati-demo.example/pages/proses.html">
  <meta property="og:image" content="https://nayalarasati-demo.example/assets/images/process-wireframes.webp">
  <meta property="og:locale" content="id_ID">
  <meta property="og:locale:alternate" content="en_US">
<meta name="twitter:card" content="summary_large_image">
  <meta name="twitter:title" content="Proses Kerja — Naya Larasati | Tahapan Kolaborasi">
  <meta name="twitter:description" content="Lima tahap terstruktur dari briefing awal, eksplorasi konsep, perancangan, review bersama, hingga penyerahan aset final.">
  <meta name="twitter:image" content="https://nayalarasati-demo.example/assets/images/process-wireframes.webp">
```
**Kode pengganti (contoh):**
```html
<meta property="og:type" content="website">
  <meta property="og:site_name" content="Nama Anda">
  <meta property="og:title" content="Proses Kerja — Nama Anda">
  <meta property="og:description" content="Ganti dengan deskripsi singkat 140–160 karakter mengenai Proses Kerja milik Nama Anda.">
  <meta property="og:url" content="https://domainanda.com/pages/proses.html">
  <meta property="og:image" content="https://domainanda.com/assets/images/process-wireframes.webp">
  <meta property="og:locale" content="id_ID">
  <meta property="og:locale:alternate" content="en_US">
<meta name="twitter:card" content="summary_large_image">
  <meta name="twitter:title" content="Proses Kerja — Nama Anda">
  <meta name="twitter:description" content="Ganti dengan deskripsi singkat 140–160 karakter mengenai Proses Kerja milik Nama Anda.">
  <meta name="twitter:image" content="https://domainanda.com/assets/images/process-wireframes.webp">
```
- **Boleh diubah:** `og:site_name`, `og:title`, `og:description`, `og:url`, `og:image`, `twitter:title`, `twitter:description`, `twitter:image`. Gunakan URL absolut gambar (`https://domainanda.com/assets/images/...`, idealnya rasio 16:9 / 1200×630).
- **Jangan diubah:** `og:type`, `og:locale`, `og:locale:alternate`, `twitter:card`.

#### 3. JSON-LD Schema (`application/ld+json`)
**Kode asli di `pages/proses.html`:**
```html
<script type="application/ld+json">
{
  "@context": "https://schema.org",
  "@type": "BreadcrumbList",
  "itemListElement": [
    {
      "@type": "ListItem",
      "position": 1,
      "name": "Naya Larasati",
      "item": "https://nayalarasati-demo.example/"
    },
    {
      "@type": "ListItem",
      "position": 2,
      "name": "Proses Kerja",
      "item": "https://nayalarasati-demo.example/pages/proses.html"
    }
  ]
}
  </script>
```
**Kode pengganti (contoh):**
```html
<script type="application/ld+json">
{
  "@context": "https://schema.org",
  "@type": "BreadcrumbList",
  "itemListElement": [
    {
      "@type": "ListItem",
      "position": 1,
      "name": "Nama Anda",
      "item": "https://domainanda.com/"
    },
    {
      "@type": "ListItem",
      "position": 2,
      "name": "Proses Kerja",
      "item": "https://domainanda.com/pages/proses.html"
    }
  ]
}
  </script>
```
- **Boleh diubah:** nilai string seperti `"name"`, `"jobTitle"`, `"url"`, `"image"`, `"item"`, `"addressLocality"`, serta teks FAQ di `pages/testimoni.html`.
- **Jangan diubah:** struktur kurung `{}` / `[]`, `"@context"`, `"@type"`, dan koma pemisah JSON (satu koma berlebih membuat JSON-LD tidak valid).

#### 4. Heading (`<h1>` & `<h2>`), Gambar Pertama (`<img>`), & Breadcrumb
**Kode asli di `pages/proses.html`:**
```html
<h1 class="h-page" style="max-width:780px; margin:0 auto 18px;" data-i18n="pr.t">Proses Kerja</h1>
<h2 class="h-card mb-1" data-i18n="pr.1.t">Briefing &amp; Riset</h2>
<img src="../assets/images/process-swatches.webp" width="960" height="712" loading="lazy" alt="Kurasi Sampel Warna Kobalt &amp; Batu Alam" data-i18n-alt="gl.c.11">
```
**Kode pengganti (contoh):**
```html
<h1 class="h-page" style="max-width:780px; margin:0 auto 18px;" data-i18n="pr.t">Judul Utama Halaman Nama Anda</h1>
<h2 class="h-card mb-1" data-i18n="pr.1.t">Subjudul Bagian Nama Anda</h2>
<img src="../assets/images/process-swatches.webp" width="960" height="712" loading="lazy" alt="Deskripsi foto baru yang sesuai konten Anda" data-i18n-alt="gl.c.11">
```
**Breadcrumb asli (`Ctrl+F`: `class="breadcrumb"`):**
```html
<nav class="breadcrumb" aria-label="Breadcrumb">
      <a href="../index.html" data-i18n="bc.home">Beranda</a>
      <span aria-hidden="true">/</span>
      <span data-i18n="nav.process">Proses Kerja</span>
    </nav>
```
**Contoh penggantian teks breadcrumb (pertahankan `href` dan `data-i18n`):**
```html
<nav class="breadcrumb" aria-label="Breadcrumb">
      <a href="../index.html" data-i18n="bc.home">Beranda Nama Anda</a>
      <span aria-hidden="true">/</span>
      <span data-i18n="nav.process">Proses Kerja</span>
    </nav>
```
- **Boleh diubah:** teks di antara tag pembuka/penutup dan nilai `alt="..."` (ingat: sinkronkan kunci `data-i18n` dan `data-i18n-alt` terkait di `assets/js/translations.js` agar tidak tertimpa balik saat JS berjalan).
- **Jangan diubah:** `class`, `data-i18n`, `data-i18n-alt`, `width`, `height`, `loading`, dan path relatif `src`.

**Pemeriksaan setelah penggantian `pages/proses.html`:**
1. Muat ulang `pages/proses.html` di browser (Ctrl+Shift+R) dan pastikan judul tab browser sesuai `<title>` baru.
2. Cek tombol `ID / EN` tetap menerjemahkan `<h1>`, `<h2>`, dan breadcrumb dengan benar.
3. Buka DevTools → *Console* → pastikan tidak ada error merah.
4. Uji potongan JSON-LD pada *Google Rich Results Test* setelah situs online.

---
### Klien & Kolaborasi — `Naya_Larasati_WEBSITE/pages/klien.html`

**Penanda pencarian Ctrl+F utama:**
- Title & Meta: `<title>` dan `<meta name="description"`
- Canonical & Robots: `<link rel="canonical"` dan `<meta name="robots"`
- Open Graph & Twitter: `og:title` dan `twitter:card`
- Favicon: `rel="icon"`
- JSON-LD: `application/ld+json`
- Heading & Gambar: `<h1`, `<h2`, dan `<img src=`

**Posisi pemasangan:** seluruh meta, canonical, OG, Twitter, favicon, dan JSON-LD wajib berada **di dalam `<head>...</head>`** sebelum `</head>`. Elemen `<h1>`, `<h2>`, breadcrumb, dan `<img>` berada **di dalam `<main id="main-content">`**.

#### 1. Title, Meta Description, Robots, Canonical & Favicon
**Kode asli di `pages/klien.html`:**
```html
<title>Klien &amp; Kolaborasi — Naya Larasati | Mitra &amp; Kontribusi</title>
<meta name="description" content="Daftar merek, studio, dan organisasi demo yang pernah berkolaborasi beserta ruang lingkup kontribusi desain.">
<meta name="robots" content="index, follow">
<link rel="canonical" href="https://nayalarasati-demo.example/pages/klien.html">
<link rel="icon" type="image/svg+xml" href="../favicon.svg">
```
**Kode pengganti (contoh):**
```html
<title>Klien &amp; Kolaborasi — Nama Anda</title>
<meta name="description" content="Ganti dengan deskripsi singkat 140–160 karakter mengenai Klien & Kolaborasi milik Nama Anda.">
<meta name="robots" content="index, follow">
<link rel="canonical" href="https://domainanda.com/pages/klien.html">
<link rel="icon" type="image/svg+xml" href="../favicon.svg">
```
- **Boleh diubah:** teks di dalam `<title>`, nilai `content` pada `description`, dan `href` pada `canonical` (wajib URL lengkap `https://`).
- **Jangan diubah:** atribut `name="robots"` tetap `index, follow` agar bisa diindeks Google; biarkan path `href="favicon.svg"` (`index.html`) atau `href="../favicon.svg"` (subfolder `pages/`).

#### 2. Open Graph & Twitter Card
**Kode asli di `pages/klien.html`:**
```html
<meta property="og:type" content="website">
  <meta property="og:site_name" content="Naya Larasati">
  <meta property="og:title" content="Klien &amp; Kolaborasi — Naya Larasati | Mitra &amp; Kontribusi">
  <meta property="og:description" content="Daftar merek, studio, dan organisasi demo yang pernah berkolaborasi beserta ruang lingkup kontribusi desain.">
  <meta property="og:url" content="https://nayalarasati-demo.example/pages/klien.html">
  <meta property="og:image" content="https://nayalarasati-demo.example/assets/images/project-brandbook.webp">
  <meta property="og:locale" content="id_ID">
  <meta property="og:locale:alternate" content="en_US">
<meta name="twitter:card" content="summary_large_image">
  <meta name="twitter:title" content="Klien &amp; Kolaborasi — Naya Larasati | Mitra &amp; Kontribusi">
  <meta name="twitter:description" content="Daftar merek, studio, dan organisasi demo yang pernah berkolaborasi beserta ruang lingkup kontribusi desain.">
  <meta name="twitter:image" content="https://nayalarasati-demo.example/assets/images/project-brandbook.webp">
```
**Kode pengganti (contoh):**
```html
<meta property="og:type" content="website">
  <meta property="og:site_name" content="Nama Anda">
  <meta property="og:title" content="Klien &amp; Kolaborasi — Nama Anda">
  <meta property="og:description" content="Ganti dengan deskripsi singkat 140–160 karakter mengenai Klien & Kolaborasi milik Nama Anda.">
  <meta property="og:url" content="https://domainanda.com/pages/klien.html">
  <meta property="og:image" content="https://domainanda.com/assets/images/project-brandbook.webp">
  <meta property="og:locale" content="id_ID">
  <meta property="og:locale:alternate" content="en_US">
<meta name="twitter:card" content="summary_large_image">
  <meta name="twitter:title" content="Klien &amp; Kolaborasi — Nama Anda">
  <meta name="twitter:description" content="Ganti dengan deskripsi singkat 140–160 karakter mengenai Klien & Kolaborasi milik Nama Anda.">
  <meta name="twitter:image" content="https://domainanda.com/assets/images/project-brandbook.webp">
```
- **Boleh diubah:** `og:site_name`, `og:title`, `og:description`, `og:url`, `og:image`, `twitter:title`, `twitter:description`, `twitter:image`. Gunakan URL absolut gambar (`https://domainanda.com/assets/images/...`, idealnya rasio 16:9 / 1200×630).
- **Jangan diubah:** `og:type`, `og:locale`, `og:locale:alternate`, `twitter:card`.

#### 3. JSON-LD Schema (`application/ld+json`)
**Kode asli di `pages/klien.html`:**
```html
<script type="application/ld+json">
{
  "@context": "https://schema.org",
  "@type": "BreadcrumbList",
  "itemListElement": [
    {
      "@type": "ListItem",
      "position": 1,
      "name": "Naya Larasati",
      "item": "https://nayalarasati-demo.example/"
    },
    {
      "@type": "ListItem",
      "position": 2,
      "name": "Klien & Kolaborasi",
      "item": "https://nayalarasati-demo.example/pages/klien.html"
    }
  ]
}
  </script>
```
**Kode pengganti (contoh):**
```html
<script type="application/ld+json">
{
  "@context": "https://schema.org",
  "@type": "BreadcrumbList",
  "itemListElement": [
    {
      "@type": "ListItem",
      "position": 1,
      "name": "Nama Anda",
      "item": "https://domainanda.com/"
    },
    {
      "@type": "ListItem",
      "position": 2,
      "name": "Klien & Kolaborasi",
      "item": "https://domainanda.com/pages/klien.html"
    }
  ]
}
  </script>
```
- **Boleh diubah:** nilai string seperti `"name"`, `"jobTitle"`, `"url"`, `"image"`, `"item"`, `"addressLocality"`, serta teks FAQ di `pages/testimoni.html`.
- **Jangan diubah:** struktur kurung `{}` / `[]`, `"@context"`, `"@type"`, dan koma pemisah JSON (satu koma berlebih membuat JSON-LD tidak valid).

#### 4. Heading (`<h1>` & `<h2>`), Gambar Pertama (`<img>`), & Breadcrumb
**Kode asli di `pages/klien.html`:**
```html
<h1 class="h-page" style="max-width:780px; margin:0 auto 18px;" data-i18n="cl.t">Klien &amp; Kolaborasi</h1>
<h2 class="h-card mb-1" data-i18n="cl.1.n">Nara Botanical</h2>

```
**Kode pengganti (contoh):**
```html
<h1 class="h-page" style="max-width:780px; margin:0 auto 18px;" data-i18n="cl.t">Judul Utama Halaman Nama Anda</h1>
<h2 class="h-card mb-1" data-i18n="cl.1.n">Subjudul Bagian Nama Anda</h2>

```
**Breadcrumb asli (`Ctrl+F`: `class="breadcrumb"`):**
```html
<nav class="breadcrumb" aria-label="Breadcrumb">
      <a href="../index.html" data-i18n="bc.home">Beranda</a>
      <span aria-hidden="true">/</span>
      <span data-i18n="nav.clients">Klien &amp; Kolaborasi</span>
    </nav>
```
**Contoh penggantian teks breadcrumb (pertahankan `href` dan `data-i18n`):**
```html
<nav class="breadcrumb" aria-label="Breadcrumb">
      <a href="../index.html" data-i18n="bc.home">Beranda Nama Anda</a>
      <span aria-hidden="true">/</span>
      <span data-i18n="nav.clients">Klien &amp; Kolaborasi</span>
    </nav>
```
- **Boleh diubah:** teks di antara tag pembuka/penutup dan nilai `alt="..."` (ingat: sinkronkan kunci `data-i18n` dan `data-i18n-alt` terkait di `assets/js/translations.js` agar tidak tertimpa balik saat JS berjalan).
- **Jangan diubah:** `class`, `data-i18n`, `data-i18n-alt`, `width`, `height`, `loading`, dan path relatif `src`.

**Pemeriksaan setelah penggantian `pages/klien.html`:**
1. Muat ulang `pages/klien.html` di browser (Ctrl+Shift+R) dan pastikan judul tab browser sesuai `<title>` baru.
2. Cek tombol `ID / EN` tetap menerjemahkan `<h1>`, `<h2>`, dan breadcrumb dengan benar.
3. Buka DevTools → *Console* → pastikan tidak ada error merah.
4. Uji potongan JSON-LD pada *Google Rich Results Test* setelah situs online.

---
### Galeri Karya — `Naya_Larasati_WEBSITE/pages/galeri.html`

**Penanda pencarian Ctrl+F utama:**
- Title & Meta: `<title>` dan `<meta name="description"`
- Canonical & Robots: `<link rel="canonical"` dan `<meta name="robots"`
- Open Graph & Twitter: `og:title` dan `twitter:card`
- Favicon: `rel="icon"`
- JSON-LD: `application/ld+json`
- Heading & Gambar: `<h1`, `<h2`, dan `<img src=`

**Posisi pemasangan:** seluruh meta, canonical, OG, Twitter, favicon, dan JSON-LD wajib berada **di dalam `<head>...</head>`** sebelum `</head>`. Elemen `<h1>`, `<h2>`, breadcrumb, dan `<img>` berada **di dalam `<main id="main-content">`**.

#### 1. Title, Meta Description, Robots, Canonical & Favicon
**Kode asli di `pages/galeri.html`:**
```html
<title>Galeri Karya — Naya Larasati | 18 Visual Kurasi</title>
<meta name="description" content="Arsip 18 foto hasil karya desain, kemasan, studi material, proses studio, dan pengarahan seni dalam tampilan lightbox.">
<meta name="robots" content="index, follow">
<link rel="canonical" href="https://nayalarasati-demo.example/pages/galeri.html">
<link rel="icon" type="image/svg+xml" href="../favicon.svg">
```
**Kode pengganti (contoh):**
```html
<title>Galeri Karya — Nama Anda</title>
<meta name="description" content="Ganti dengan deskripsi singkat 140–160 karakter mengenai Galeri Karya milik Nama Anda.">
<meta name="robots" content="index, follow">
<link rel="canonical" href="https://domainanda.com/pages/galeri.html">
<link rel="icon" type="image/svg+xml" href="../favicon.svg">
```
- **Boleh diubah:** teks di dalam `<title>`, nilai `content` pada `description`, dan `href` pada `canonical` (wajib URL lengkap `https://`).
- **Jangan diubah:** atribut `name="robots"` tetap `index, follow` agar bisa diindeks Google; biarkan path `href="favicon.svg"` (`index.html`) atau `href="../favicon.svg"` (subfolder `pages/`).

#### 2. Open Graph & Twitter Card
**Kode asli di `pages/galeri.html`:**
```html
<meta property="og:type" content="website">
  <meta property="og:site_name" content="Naya Larasati">
  <meta property="og:title" content="Galeri Karya — Naya Larasati | 18 Visual Kurasi">
  <meta property="og:description" content="Arsip 18 foto hasil karya desain, kemasan, studi material, proses studio, dan pengarahan seni dalam tampilan lightbox.">
  <meta property="og:url" content="https://nayalarasati-demo.example/pages/galeri.html">
  <meta property="og:image" content="https://nayalarasati-demo.example/assets/images/gallery-vessel.webp">
  <meta property="og:locale" content="id_ID">
  <meta property="og:locale:alternate" content="en_US">
<meta name="twitter:card" content="summary_large_image">
  <meta name="twitter:title" content="Galeri Karya — Naya Larasati | 18 Visual Kurasi">
  <meta name="twitter:description" content="Arsip 18 foto hasil karya desain, kemasan, studi material, proses studio, dan pengarahan seni dalam tampilan lightbox.">
  <meta name="twitter:image" content="https://nayalarasati-demo.example/assets/images/gallery-vessel.webp">
```
**Kode pengganti (contoh):**
```html
<meta property="og:type" content="website">
  <meta property="og:site_name" content="Nama Anda">
  <meta property="og:title" content="Galeri Karya — Nama Anda">
  <meta property="og:description" content="Ganti dengan deskripsi singkat 140–160 karakter mengenai Galeri Karya milik Nama Anda.">
  <meta property="og:url" content="https://domainanda.com/pages/galeri.html">
  <meta property="og:image" content="https://domainanda.com/assets/images/gallery-vessel.webp">
  <meta property="og:locale" content="id_ID">
  <meta property="og:locale:alternate" content="en_US">
<meta name="twitter:card" content="summary_large_image">
  <meta name="twitter:title" content="Galeri Karya — Nama Anda">
  <meta name="twitter:description" content="Ganti dengan deskripsi singkat 140–160 karakter mengenai Galeri Karya milik Nama Anda.">
  <meta name="twitter:image" content="https://domainanda.com/assets/images/gallery-vessel.webp">
```
- **Boleh diubah:** `og:site_name`, `og:title`, `og:description`, `og:url`, `og:image`, `twitter:title`, `twitter:description`, `twitter:image`. Gunakan URL absolut gambar (`https://domainanda.com/assets/images/...`, idealnya rasio 16:9 / 1200×630).
- **Jangan diubah:** `og:type`, `og:locale`, `og:locale:alternate`, `twitter:card`.

#### 3. JSON-LD Schema (`application/ld+json`)
**Kode asli di `pages/galeri.html`:**
```html
<script type="application/ld+json">
{
  "@context": "https://schema.org",
  "@type": "BreadcrumbList",
  "itemListElement": [
    {
      "@type": "ListItem",
      "position": 1,
      "name": "Naya Larasati",
      "item": "https://nayalarasati-demo.example/"
    },
    {
      "@type": "ListItem",
      "position": 2,
      "name": "Galeri Karya",
      "item": "https://nayalarasati-demo.example/pages/galeri.html"
    }
  ]
}
  </script>
```
**Kode pengganti (contoh):**
```html
<script type="application/ld+json">
{
  "@context": "https://schema.org",
  "@type": "BreadcrumbList",
  "itemListElement": [
    {
      "@type": "ListItem",
      "position": 1,
      "name": "Nama Anda",
      "item": "https://domainanda.com/"
    },
    {
      "@type": "ListItem",
      "position": 2,
      "name": "Galeri Karya",
      "item": "https://domainanda.com/pages/galeri.html"
    }
  ]
}
  </script>
```
- **Boleh diubah:** nilai string seperti `"name"`, `"jobTitle"`, `"url"`, `"image"`, `"item"`, `"addressLocality"`, serta teks FAQ di `pages/testimoni.html`.
- **Jangan diubah:** struktur kurung `{}` / `[]`, `"@context"`, `"@type"`, dan koma pemisah JSON (satu koma berlebih membuat JSON-LD tidak valid).

#### 4. Heading (`<h1>` & `<h2>`), Gambar Pertama (`<img>`), & Breadcrumb
**Kode asli di `pages/galeri.html`:**
```html
<h1 class="h-page" style="max-width:780px; margin:0 auto 18px;" data-i18n="gl.t">Galeri Karya</h1>
<h2 class="h-page" style="max-width:740px; margin:0 auto 28px; color:#FFFFFF;" data-i18n="ft.title">Mari merancang identitas dan pengalaman digital yang jernih.</h2>
<img src="../assets/images/hero-keira.webp" width="960" height="712" loading="lazy" alt="Potret Studio Naya Larasati — Cahaya Jendela" data-i18n-alt="gl.c.01">
```
**Kode pengganti (contoh):**
```html
<h1 class="h-page" style="max-width:780px; margin:0 auto 18px;" data-i18n="gl.t">Judul Utama Halaman Nama Anda</h1>
<h2 class="h-page" style="max-width:740px; margin:0 auto 28px; color:#FFFFFF;" data-i18n="ft.title">Subjudul Bagian Nama Anda</h2>
<img src="../assets/images/hero-keira.webp" width="960" height="712" loading="lazy" alt="Deskripsi foto baru yang sesuai konten Anda" data-i18n-alt="gl.c.01">
```
**Breadcrumb asli (`Ctrl+F`: `class="breadcrumb"`):**
```html
<nav class="breadcrumb" aria-label="Breadcrumb">
      <a href="../index.html" data-i18n="bc.home">Beranda</a>
      <span aria-hidden="true">/</span>
      <span data-i18n="nav.gallery">Galeri Karya</span>
    </nav>
```
**Contoh penggantian teks breadcrumb (pertahankan `href` dan `data-i18n`):**
```html
<nav class="breadcrumb" aria-label="Breadcrumb">
      <a href="../index.html" data-i18n="bc.home">Beranda Nama Anda</a>
      <span aria-hidden="true">/</span>
      <span data-i18n="nav.gallery">Galeri Karya</span>
    </nav>
```
- **Boleh diubah:** teks di antara tag pembuka/penutup dan nilai `alt="..."` (ingat: sinkronkan kunci `data-i18n` dan `data-i18n-alt` terkait di `assets/js/translations.js` agar tidak tertimpa balik saat JS berjalan).
- **Jangan diubah:** `class`, `data-i18n`, `data-i18n-alt`, `width`, `height`, `loading`, dan path relatif `src`.

**Pemeriksaan setelah penggantian `pages/galeri.html`:**
1. Muat ulang `pages/galeri.html` di browser (Ctrl+Shift+R) dan pastikan judul tab browser sesuai `<title>` baru.
2. Cek tombol `ID / EN` tetap menerjemahkan `<h1>`, `<h2>`, dan breadcrumb dengan benar.
3. Buka DevTools → *Console* → pastikan tidak ada error merah.
4. Uji potongan JSON-LD pada *Google Rich Results Test* setelah situs online.

---
### Testimoni & Kontak — `Naya_Larasati_WEBSITE/pages/testimoni.html`

**Penanda pencarian Ctrl+F utama:**
- Title & Meta: `<title>` dan `<meta name="description"`
- Canonical & Robots: `<link rel="canonical"` dan `<meta name="robots"`
- Open Graph & Twitter: `og:title` dan `twitter:card`
- Favicon: `rel="icon"`
- JSON-LD: `application/ld+json`
- Heading & Gambar: `<h1`, `<h2`, dan `<img src=`

**Posisi pemasangan:** seluruh meta, canonical, OG, Twitter, favicon, dan JSON-LD wajib berada **di dalam `<head>...</head>`** sebelum `</head>`. Elemen `<h1>`, `<h2>`, breadcrumb, dan `<img>` berada **di dalam `<main id="main-content">`**.

#### 1. Title, Meta Description, Robots, Canonical & Favicon
**Kode asli di `pages/testimoni.html`:**
```html
<title>Testimoni &amp; Kontak — Naya Larasati | Ulasan Klien &amp; Brief</title>
<meta name="description" content="Baca rekomendasi klien demo, pertanyaan umum kerja sama, peta studio Jakarta, dan formulir brief proyek frontend.">
<meta name="robots" content="index, follow">
<link rel="canonical" href="https://nayalarasati-demo.example/pages/testimoni.html">
<link rel="icon" type="image/svg+xml" href="../favicon.svg">
```
**Kode pengganti (contoh):**
```html
<title>Testimoni &amp; Kontak — Nama Anda</title>
<meta name="description" content="Ganti dengan deskripsi singkat 140–160 karakter mengenai Testimoni & Kontak milik Nama Anda.">
<meta name="robots" content="index, follow">
<link rel="canonical" href="https://domainanda.com/pages/testimoni.html">
<link rel="icon" type="image/svg+xml" href="../favicon.svg">
```
- **Boleh diubah:** teks di dalam `<title>`, nilai `content` pada `description`, dan `href` pada `canonical` (wajib URL lengkap `https://`).
- **Jangan diubah:** atribut `name="robots"` tetap `index, follow` agar bisa diindeks Google; biarkan path `href="favicon.svg"` (`index.html`) atau `href="../favicon.svg"` (subfolder `pages/`).

#### 2. Open Graph & Twitter Card
**Kode asli di `pages/testimoni.html`:**
```html
<meta property="og:type" content="website">
  <meta property="og:site_name" content="Naya Larasati">
  <meta property="og:title" content="Testimoni &amp; Kontak — Naya Larasati | Ulasan Klien &amp; Brief">
  <meta property="og:description" content="Baca rekomendasi klien demo, pertanyaan umum kerja sama, peta studio Jakarta, dan formulir brief proyek frontend.">
  <meta property="og:url" content="https://nayalarasati-demo.example/pages/testimoni.html">
  <meta property="og:image" content="https://nayalarasati-demo.example/assets/images/gallery-wax-seals.webp">
  <meta property="og:locale" content="id_ID">
  <meta property="og:locale:alternate" content="en_US">
<meta name="twitter:card" content="summary_large_image">
  <meta name="twitter:title" content="Testimoni &amp; Kontak — Naya Larasati | Ulasan Klien &amp; Brief">
  <meta name="twitter:description" content="Baca rekomendasi klien demo, pertanyaan umum kerja sama, peta studio Jakarta, dan formulir brief proyek frontend.">
  <meta name="twitter:image" content="https://nayalarasati-demo.example/assets/images/gallery-wax-seals.webp">
```
**Kode pengganti (contoh):**
```html
<meta property="og:type" content="website">
  <meta property="og:site_name" content="Nama Anda">
  <meta property="og:title" content="Testimoni &amp; Kontak — Nama Anda">
  <meta property="og:description" content="Ganti dengan deskripsi singkat 140–160 karakter mengenai Testimoni & Kontak milik Nama Anda.">
  <meta property="og:url" content="https://domainanda.com/pages/testimoni.html">
  <meta property="og:image" content="https://domainanda.com/assets/images/gallery-wax-seals.webp">
  <meta property="og:locale" content="id_ID">
  <meta property="og:locale:alternate" content="en_US">
<meta name="twitter:card" content="summary_large_image">
  <meta name="twitter:title" content="Testimoni &amp; Kontak — Nama Anda">
  <meta name="twitter:description" content="Ganti dengan deskripsi singkat 140–160 karakter mengenai Testimoni & Kontak milik Nama Anda.">
  <meta name="twitter:image" content="https://domainanda.com/assets/images/gallery-wax-seals.webp">
```
- **Boleh diubah:** `og:site_name`, `og:title`, `og:description`, `og:url`, `og:image`, `twitter:title`, `twitter:description`, `twitter:image`. Gunakan URL absolut gambar (`https://domainanda.com/assets/images/...`, idealnya rasio 16:9 / 1200×630).
- **Jangan diubah:** `og:type`, `og:locale`, `og:locale:alternate`, `twitter:card`.

#### 3. JSON-LD Schema (`application/ld+json`)
**Kode asli di `pages/testimoni.html`:**
```html
<script type="application/ld+json">
[
  {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    "itemListElement": [
      {
        "@type": "ListItem",
        "position": 1,
        "name": "Naya Larasati",
        "item": "https://nayalarasati-demo.example/"
      },
      {
        "@type": "ListItem",
        "position": 2,
        "name": "Testimoni & Kontak",
        "item": "https://nayalarasati-demo.example/pages/testimoni.html"
      }
    ]
  },
  {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    "mainEntity": [
      {
        "@type": "Question",
        "name": "Berapa lama rata-rata pengerjaan satu proyek branding atau website?",
        "acceptedAnswer": {
          "@type": "Answer",
          "text": "Proyek identitas merek umumnya 6–8 minggu, sedangkan desain antarmuka website berkisar 4–6 minggu."
        }
      },
      {
        "@type": "Question",
        "name": "Apakah menerima kolaborasi jarak jauh di luar Jakarta?",
        "acceptedAnswer": {
          "@type": "Answer",
          "text": "Ya, seluruh tahap diskusi, presentasi, dan review bisa dilakukan secara daring."
        }
      }
    ]
  }
]
  </script>
```
**Kode pengganti (contoh):**
```html
<script type="application/ld+json">
[
  {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    "itemListElement": [
      {
        "@type": "ListItem",
        "position": 1,
        "name": "Nama Anda",
        "item": "https://domainanda.com/"
      },
      {
        "@type": "ListItem",
        "position": 2,
        "name": "Testimoni & Kontak",
        "item": "https://domainanda.com/pages/testimoni.html"
      }
    ]
  },
  {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    "mainEntity": [
      {
        "@type": "Question",
        "name": "Berapa lama rata-rata pengerjaan satu proyek branding atau website?",
        "acceptedAnswer": {
          "@type": "Answer",
          "text": "Proyek identitas merek umumnya 6–8 minggu, sedangkan desain antarmuka website berkisar 4–6 minggu."
        }
      },
      {
        "@type": "Question",
        "name": "Apakah menerima kolaborasi jarak jauh di luar Jakarta?",
        "acceptedAnswer": {
          "@type": "Answer",
          "text": "Ya, seluruh tahap diskusi, presentasi, dan review bisa dilakukan secara daring."
        }
      }
    ]
  }
]
  </script>
```
- **Boleh diubah:** nilai string seperti `"name"`, `"jobTitle"`, `"url"`, `"image"`, `"item"`, `"addressLocality"`, serta teks FAQ di `pages/testimoni.html`.
- **Jangan diubah:** struktur kurung `{}` / `[]`, `"@context"`, `"@type"`, dan koma pemisah JSON (satu koma berlebih membuat JSON-LD tidak valid).

#### 4. Heading (`<h1>` & `<h2>`), Gambar Pertama (`<img>`), & Breadcrumb
**Kode asli di `pages/testimoni.html`:**
```html
<h1 class="h-page" style="max-width:780px; margin:0 auto 18px;" data-i18n="tm.t">Testimoni &amp; Kontak</h1>
<h2 class="h-section" data-i18n="fq.t">FAQ Kolaborasi</h2>
<img src="../assets/images/gallery-archway.webp" width="960" height="712" loading="lazy" alt="Detail Lengkungan Plaster &amp; Tangga Grafit" data-i18n-alt="gl.c.17">
```
**Kode pengganti (contoh):**
```html
<h1 class="h-page" style="max-width:780px; margin:0 auto 18px;" data-i18n="tm.t">Judul Utama Halaman Nama Anda</h1>
<h2 class="h-section" data-i18n="fq.t">Subjudul Bagian Nama Anda</h2>
<img src="../assets/images/gallery-archway.webp" width="960" height="712" loading="lazy" alt="Deskripsi foto baru yang sesuai konten Anda" data-i18n-alt="gl.c.17">
```
**Breadcrumb asli (`Ctrl+F`: `class="breadcrumb"`):**
```html
<nav class="breadcrumb" aria-label="Breadcrumb">
      <a href="../index.html" data-i18n="bc.home">Beranda</a>
      <span aria-hidden="true">/</span>
      <span data-i18n="nav.testimonials">Testimoni</span>
    </nav>
```
**Contoh penggantian teks breadcrumb (pertahankan `href` dan `data-i18n`):**
```html
<nav class="breadcrumb" aria-label="Breadcrumb">
      <a href="../index.html" data-i18n="bc.home">Beranda Nama Anda</a>
      <span aria-hidden="true">/</span>
      <span data-i18n="nav.testimonials">Testimoni</span>
    </nav>
```
- **Boleh diubah:** teks di antara tag pembuka/penutup dan nilai `alt="..."` (ingat: sinkronkan kunci `data-i18n` dan `data-i18n-alt` terkait di `assets/js/translations.js` agar tidak tertimpa balik saat JS berjalan).
- **Jangan diubah:** `class`, `data-i18n`, `data-i18n-alt`, `width`, `height`, `loading`, dan path relatif `src`.

**Pemeriksaan setelah penggantian `pages/testimoni.html`:**
1. Muat ulang `pages/testimoni.html` di browser (Ctrl+Shift+R) dan pastikan judul tab browser sesuai `<title>` baru.
2. Cek tombol `ID / EN` tetap menerjemahkan `<h1>`, `<h2>`, dan breadcrumb dengan benar.
3. Buka DevTools → *Console* → pastikan tidak ada error merah.
4. Uji potongan JSON-LD pada *Google Rich Results Test* setelah situs online.

---
## Panduan Penggantian 18 Foto (`assets/images/`)

Paket **D106 · Naya Larasati** memiliki **tepat 18 foto lokal `.webp` unik**. Untuk mengganti foto tanpa mengubah HTML, simpan foto baru Anda dengan **nama file yang sama persis** dan format `.webp` (kompres di bawah ~200 KB agar cepat dimuat).

| No | Nama File | Penggunaan Utama |
|---:|---|---|
| 1 | `assets/images/gallery-archway.webp` | Galeri karya: Detail lengkungan plaster & tangga grafit (Kontak) |
| 2 | `assets/images/gallery-camera-desk.webp` | Galeri karya: Perlengkapan kamera & meja editorial |
| 3 | `assets/images/gallery-vessel.webp` | Galeri karya: Objek keramik biru kobalt & cahaya |
| 4 | `assets/images/gallery-wax-seals.webp` | Galeri karya: Segel lilin stempel monogram (OG Testimoni) |
| 5 | `assets/images/hero-keira.webp` | Foto profil utama hero beranda & halaman Tentang (bingkai arch) |
| 6 | `assets/images/process-collaboration.webp` | Proses tahap 4: Sesi review & serah terima tim |
| 7 | `assets/images/process-materials.webp` | Proses tahap 3: Eksplorasi kertas & produksi cetak |
| 8 | `assets/images/process-swatches.webp` | Proses tahap 1: Riset palet warna & moodboard |
| 9 | `assets/images/process-wireframes.webp` | Proses tahap 2: Wireframe & struktur layar |
| 10 | `assets/images/project-brandbook.webp` | Proyek: Pedoman Merek & Tipografi (Branding) |
| 11 | `assets/images/project-coffee.webp` | Proyek: Kemasan Kopi Artisan (Branding & Kemasan) |
| 12 | `assets/images/project-exhibition.webp` | Proyek: Pameran & Katalog Seni (Editorial) |
| 13 | `assets/images/project-mobile-app.webp` | Proyek: Aruna App UI/UX (Produk Digital) |
| 14 | `assets/images/project-monograph.webp` | Proyek: Monograf Arsitektur & Galeri Bentuk (Editorial) |
| 15 | `assets/images/project-skincare.webp` | Studi kasus & kartu proyek: Nara Botanical (Identitas & Kemasan) |
| 16 | `assets/images/project-stationery.webp` | Proyek: Kertas & Alat Tulis Merek (Branding) |
| 17 | `assets/images/project-web-system.webp` | Proyek: Sistem Desain Web Cobalt (Produk Digital) |
| 18 | `assets/images/studio-workspace.webp` | Ruang kerja & meja studio (Tentang, Pengalaman) |

> Semua 18 foto di atas juga tampil sekaligus di halaman `pages/galeri.html` lengkap dengan filter kategori dan tampilan lightbox.

## Panduan Penggantian `sitemap.xml` dan `robots.txt`
1. Buka `Naya_Larasati_WEBSITE/robots.txt`, ganti baris `Sitemap: https://nayalarasati-demo.example/sitemap.xml` menjadi domain asli Anda.
2. Buka `Naya_Larasati_WEBSITE/sitemap.xml`, lakukan *Find & Replace* `https://nayalarasati-demo.example` → `https://domainanda.com`, lalu perbarui `<lastmod>` ke tanggal rilis (`YYYY-MM-DD`).

## Panduan Penggantian Teks ID / EN (`assets/js/translations.js`)
- Seluruh 355 pasangan kunci bahasa Indonesia (`id: { ... }`) dan Inggris (`en: { ... }`) tersimpan di `assets/js/translations.js` pada objek `window.NAYA_TRANSLATIONS`.
- Saat mengganti kalimat, **pertahankan tanda kutip dan koma** di akhir tiap baris.
- Jangan menghapus atau mengganti nama kunci (sebelah kiri tanda `:`), karena HTML memanggil kunci tersebut lewat `data-i18n`, `data-i18n-placeholder`, `data-i18n-alt`, dan `data-i18n-aria`.
