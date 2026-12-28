# Panduan Penggantian Konten, Aset & SEO — Arunika Supply (D057)

Panduan ini ditulis khusus berdasarkan struktur file **aktual** website **Arunika Supply** agar pengguna non-programmer dapat mengganti data demo menjadi data bisnis asli tanpa merusak tampilan maupun tautan.

## 1. Peta Lokasi Penggantian Cepat
| Elemen yang Diganti | File & Lokasi | Catatan Penting |
|---|---|---|
| Teks, Judul, Harga, SKU, FAQ, Testimoni (ID & EN) | `assets/js/translations.js` | Ubah isi di dalam tanda kutip objek `id` dan `en` secara seimbang; **jangan** hapus nama kunci (sebelah kiri `:`). |
| Nomor WhatsApp (`6281200000570`) | `assets/js/main.js` baris `var WA_NUMBER` + ke-8 file HTML (`href="https://wa.me/..."`) | Gunakan format kode negara tanpa `+`, spasi, atau tanda hubung. |
| Email & Alamat Showroom | `assets/js/translations.js` (`footer_email`, `footer_addr`, `footer_hours`) + `index.html` JSON-LD + `pages/promo.html` | Pastikan konsisten di semua halaman. |
| 12 Foto Produk Studio (WebP) | `assets/images/01-lamp-hero.webp` s.d. `12-stool-joinery-detail.webp` | Timpa dengan nama file yang **persis sama** agar seluruh 8 halaman dan Lightbox otomatis terbarui. |
| Peta Lokasi Showroom | `pages/promo.html` (cari `openstreetmap.org/export/embed.html` & `maps.google.com`) | Ganti parameter `bbox`, `marker`, dan koordinat `q=lat,lng`. |
| Sitemap & Robots | `sitemap.xml` & `robots.txt` | Ganti `https://arunikasupply-demo.id` dengan domain HTTPS final Anda. |

## 2. Penggantian 12 Foto Studio (`assets/images/`)
Website ini wajib memuat **tepat 12 foto WebP** dengan nama file berikut:
- `assets/images/01-lamp-hero.webp`
- `assets/images/02-stoneware-vessels.webp`
- `assets/images/03-oak-desk-system.webp`
- `assets/images/04-glass-carafe-set.webp`
- `assets/images/05-leather-folio.webp`
- `assets/images/06-gallery-stool.webp`
- `assets/images/07-lamp-head-detail.webp`
- `assets/images/08-vessel-glaze-detail.webp`
- `assets/images/09-desk-tray-detail.webp`
- `assets/images/10-carafe-caustic-detail.webp`
- `assets/images/11-folio-clasp-detail.webp`
- `assets/images/12-stool-joinery-detail.webp`

**Langkah:** Siapkan foto asli berformat `.webp` (disarankan ukuran di bawah 150 KB, rasio lanskap 4:3 atau 16:9 sesuai plate), lalu salin dan timpa file lama di dalam folder `assets/images/`. Setelah itu, periksa apakah caption `plate_01_t`/`plate_01_c` s.d. `plate_12_t`/`plate_12_c` di `assets/js/translations.js` juga sudah sesuai dengan foto baru.

## 3. Panduan Penggantian SEO Lengkap Per Halaman HTML (Kode Asli Persis)

Bagian ini memuat **seluruh potongan kode SEO asli tanpa pemotongan** dari ke-8 file HTML di proyek ini. Gunakan fitur pencarian editor (**Ctrl+F** / **Cmd+F**), temukan penanda yang tertulis, lalu ganti tepat di bagian tersebut.

### 3.1 `index.html` — Beranda Brand

- **Lokasi Folder & File:** `index.html`
- **Kata Kunci Pencarian (Ctrl+F):** `<title>` (untuk blok meta SEO) dan `application/ld+json` (untuk data terstruktur Schema.org).
- **Posisi Pemasangan:** Di dalam tag `<head>...</head>`, tepat sebelum `<link rel="preconnect" href="https://fonts.googleapis.com">`.

**Potongan Kode HTML Asli yang Harus Ditemukan (Meta Title, Description, Robots, Canonical, Favicon, Open Graph & Twitter Card):**
```html
  <title>Arunika Supply — Katalog Objek Ruang &amp; Perlengkapan Studio</title>
  <meta name="description" content="Katalog produk objek arsitektural, pencahayaan meja, keramik stoneware, dan perlengkapan studio dari Arunika Supply. Harga &amp; stok bersifat indikatif (demo).">
  <meta name="robots" content="index, follow">
  <link rel="canonical" href="https://arunikasupply-demo.id/">
  <link rel="icon" href="./favicon.svg" type="image/svg+xml">
  <meta property="og:type" content="website">
  <meta property="og:site_name" content="Arunika Supply">
  <meta property="og:locale" content="id_ID">
  <meta property="og:title" content="Arunika Supply — Katalog Objek Ruang &amp; Perlengkapan Studio">
  <meta property="og:description" content="Katalog produk objek arsitektural, pencahayaan meja, keramik stoneware, dan perlengkapan studio dari Arunika Supply. Harga &amp; stok bersifat indikatif (demo).">
  <meta property="og:url" content="https://arunikasupply-demo.id/">
  <meta property="og:image" content="https://arunikasupply-demo.id/assets/images/01-lamp-hero.webp">
  <meta name="twitter:card" content="summary_large_image">
  <meta name="twitter:title" content="Arunika Supply — Katalog Objek Ruang &amp; Perlengkapan Studio">
  <meta name="twitter:description" content="Katalog kurasi objek ruang, pencahayaan meja, keramik stoneware, dan furnitur studio Arunika Supply.">
  <meta name="twitter:image" content="https://arunikasupply-demo.id/assets/images/01-lamp-hero.webp">
```

**Potongan Kode HTML Pengganti (Contoh Struktur Final — Sesuaikan dengan Data Bisnis Anda):**
```html
  <title>Nama Brand Anda — Katalog Objek Ruang &amp; Perlengkapan Studio</title>
  <meta name="description" content="Katalog produk objek arsitektural, pencahayaan meja, keramik stoneware, dan perlengkapan studio dari Nama Brand Anda. Harga &amp; stok bersifat indikatif (demo).">
  <meta name="robots" content="index, follow">
  <link rel="canonical" href="https://domain-anda.com/">
  <link rel="icon" href="./favicon.svg" type="image/svg+xml">
  <meta property="og:type" content="website">
  <meta property="og:site_name" content="Nama Brand Anda">
  <meta property="og:locale" content="id_ID">
  <meta property="og:title" content="Nama Brand Anda — Katalog Objek Ruang &amp; Perlengkapan Studio">
  <meta property="og:description" content="Katalog produk objek arsitektural, pencahayaan meja, keramik stoneware, dan perlengkapan studio dari Nama Brand Anda. Harga &amp; stok bersifat indikatif (demo).">
  <meta property="og:url" content="https://domain-anda.com/">
  <meta property="og:image" content="https://domain-anda.com/assets/images/01-lamp-hero.webp">
  <meta name="twitter:card" content="summary_large_image">
  <meta name="twitter:title" content="Nama Brand Anda — Katalog Objek Ruang &amp; Perlengkapan Studio">
  <meta name="twitter:description" content="Katalog kurasi objek ruang, pencahayaan meja, keramik stoneware, dan furnitur studio Nama Brand Anda.">
  <meta name="twitter:image" content="https://domain-anda.com/assets/images/01-lamp-hero.webp">
```

**Potongan Kode JSON-LD Asli di File Ini (Cari `application/ld+json`):**
```html
  <script type="application/ld+json">
  {
    "@context": "https://schema.org",
    "@type": "Organization",
    "name": "Arunika Supply",
    "url": "https://arunikasupply-demo.id/",
    "logo": "https://arunikasupply-demo.id/favicon.svg",
    "description": "Katalog objek ruang, pencahayaan meja, keramik stoneware, dan perlengkapan studio (demo).",
    "address": {
      "@type": "PostalAddress",
      "streetAddress": "Jl. Cisangkuy No. 48 (Demo)",
      "addressLocality": "Bandung",
      "postalCode": "40115",
      "addressCountry": "ID"
    },
    "contactPoint": {
      "@type": "ContactPoint",
      "telephone": "+62-812-0000-0570",
      "contactType": "sales"
    }
  }
  </script>
```

**Potongan Kode JSON-LD Pengganti (Sesuaikan Nama, Alamat, Harga & Domain):**
```html
  <script type="application/ld+json">
  {
    "@context": "https://schema.org",
    "@type": "Organization",
    "name": "Nama Brand Anda",
    "url": "https://domain-anda.com/",
    "logo": "https://domain-anda.com/favicon.svg",
    "description": "Katalog objek ruang, pencahayaan meja, keramik stoneware, dan perlengkapan studio (demo).",
    "address": {
      "@type": "PostalAddress",
      "streetAddress": "Alamat Showroom Anda",
      "addressLocality": "Bandung",
      "postalCode": "40115",
      "addressCountry": "ID"
    },
    "contactPoint": {
      "@type": "ContactPoint",
      "telephone": "+62-812-XXXX-XXXX",
      "contactType": "sales"
    }
  }
  </script>
```

**Penanda Heading Utama (`<h1>`) di `index.html` (Ctrl+F `<h1`):**
```html
<h1 class="display-hero" data-i18n="home_h1">Objek Harian Berdisiplin Arsitektur.</h1>
```

- **Bagian yang BOLEH diubah:** Teks di dalam `<title>`, nilai `content="..."` pada `description`, `og:title`, `og:description`, `twitter:title`, `twitter:description`, domain pada `canonical`/`og:url`/`og:image`/`twitter:image`, isi teks di dalam `<h1>`, serta nilai data di dalam JSON-LD.
- **Bagian yang TIDAK BOLEH diubah:** Nama tag/atribut (`property=`, `name=`, `rel=`, `href=`, `content=`), struktur kurung kurawal `{ }` dan tanda kutip JSON-LD, atribut `data-i18n="..."` (karena terhubung ke saklar bahasa ID/EN), serta path `./favicon.svg` / `../favicon.svg`.
- **Langkah Pemeriksaan Setelah Penggantian:** Simpan `index.html`, buka di peramban, pastikan judul tab browser berubah sesuai `<title>` baru, tidak ada error merah di Console DevTools, dan uji tautan halaman menggunakan *Google Rich Results Test* setelah diunggah ke domain HTTPS.

### 3.2 `pages/tentang.html` — Tentang Brand

- **Lokasi Folder & File:** `pages/tentang.html`
- **Kata Kunci Pencarian (Ctrl+F):** `<title>` (untuk blok meta SEO) dan `application/ld+json` (untuk data terstruktur Schema.org).
- **Posisi Pemasangan:** Di dalam tag `<head>...</head>`, tepat sebelum `<link rel="preconnect" href="https://fonts.googleapis.com">`.

**Potongan Kode HTML Asli yang Harus Ditemukan (Meta Title, Description, Robots, Canonical, Favicon, Open Graph & Twitter Card):**
```html
  <title>Tentang Brand — Arunika Supply</title>
  <meta name="description" content="Filosofi material, proses kurasi bengkel lokal, dan standar kualitas Arunika Supply untuk objek ruang dan perlengkapan meja.">
  <meta name="robots" content="index, follow">
  <link rel="canonical" href="https://arunikasupply-demo.id/pages/tentang.html">
  <link rel="icon" href="../favicon.svg" type="image/svg+xml">
  <meta property="og:type" content="website">
  <meta property="og:site_name" content="Arunika Supply">
  <meta property="og:locale" content="id_ID">
  <meta property="og:title" content="Tentang Brand — Arunika Supply">
  <meta property="og:description" content="Filosofi material, proses kurasi bengkel lokal, dan standar kualitas Arunika Supply.">
  <meta property="og:url" content="https://arunikasupply-demo.id/pages/tentang.html">
  <meta property="og:image" content="https://arunikasupply-demo.id/assets/images/06-gallery-stool.webp">
  <meta name="twitter:card" content="summary_large_image">
  <meta name="twitter:title" content="Tentang Brand — Arunika Supply">
  <meta name="twitter:description" content="Filosofi material dan proses kurasi objek ruang Arunika Supply.">
  <meta name="twitter:image" content="https://arunikasupply-demo.id/assets/images/06-gallery-stool.webp">
```

**Potongan Kode HTML Pengganti (Contoh Struktur Final — Sesuaikan dengan Data Bisnis Anda):**
```html
  <title>Tentang Brand — Nama Brand Anda</title>
  <meta name="description" content="Filosofi material, proses kurasi bengkel lokal, dan standar kualitas Nama Brand Anda untuk objek ruang dan perlengkapan meja.">
  <meta name="robots" content="index, follow">
  <link rel="canonical" href="https://domain-anda.com/pages/tentang.html">
  <link rel="icon" href="../favicon.svg" type="image/svg+xml">
  <meta property="og:type" content="website">
  <meta property="og:site_name" content="Nama Brand Anda">
  <meta property="og:locale" content="id_ID">
  <meta property="og:title" content="Tentang Brand — Nama Brand Anda">
  <meta property="og:description" content="Filosofi material, proses kurasi bengkel lokal, dan standar kualitas Nama Brand Anda.">
  <meta property="og:url" content="https://domain-anda.com/pages/tentang.html">
  <meta property="og:image" content="https://domain-anda.com/assets/images/06-gallery-stool.webp">
  <meta name="twitter:card" content="summary_large_image">
  <meta name="twitter:title" content="Tentang Brand — Nama Brand Anda">
  <meta name="twitter:description" content="Filosofi material dan proses kurasi objek ruang Nama Brand Anda.">
  <meta name="twitter:image" content="https://domain-anda.com/assets/images/06-gallery-stool.webp">
```

**Potongan Kode JSON-LD Asli di File Ini (Cari `application/ld+json`):**
```html
  <script type="application/ld+json">
  {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    "itemListElement": [
      { "@type": "ListItem", "position": 1, "name": "Beranda", "item": "https://arunikasupply-demo.id/" },
      { "@type": "ListItem", "position": 2, "name": "Tentang Brand", "item": "https://arunikasupply-demo.id/pages/tentang.html" }
    ]
  }
  </script>
```

**Potongan Kode JSON-LD Pengganti (Sesuaikan Nama, Alamat, Harga & Domain):**
```html
  <script type="application/ld+json">
  {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    "itemListElement": [
      { "@type": "ListItem", "position": 1, "name": "Beranda", "item": "https://domain-anda.com/" },
      { "@type": "ListItem", "position": 2, "name": "Tentang Brand", "item": "https://domain-anda.com/pages/tentang.html" }
    ]
  }
  </script>
```

**Penanda Heading Utama (`<h1>`) di `pages/tentang.html` (Ctrl+F `<h1`):**
```html
<h1 class="display-xl" style="margin-top:12px;" data-i18n="about_h1">Tentang Arunika Supply.</h1>
```

- **Bagian yang BOLEH diubah:** Teks di dalam `<title>`, nilai `content="..."` pada `description`, `og:title`, `og:description`, `twitter:title`, `twitter:description`, domain pada `canonical`/`og:url`/`og:image`/`twitter:image`, isi teks di dalam `<h1>`, serta nilai data di dalam JSON-LD.
- **Bagian yang TIDAK BOLEH diubah:** Nama tag/atribut (`property=`, `name=`, `rel=`, `href=`, `content=`), struktur kurung kurawal `{ }` dan tanda kutip JSON-LD, atribut `data-i18n="..."` (karena terhubung ke saklar bahasa ID/EN), serta path `./favicon.svg` / `../favicon.svg`.
- **Langkah Pemeriksaan Setelah Penggantian:** Simpan `pages/tentang.html`, buka di peramban, pastikan judul tab browser berubah sesuai `<title>` baru, tidak ada error merah di Console DevTools, dan uji tautan halaman menggunakan *Google Rich Results Test* setelah diunggah ke domain HTTPS.

### 3.3 `pages/kategori.html` — Kategori Produk

- **Lokasi Folder & File:** `pages/kategori.html`
- **Kata Kunci Pencarian (Ctrl+F):** `<title>` (untuk blok meta SEO) dan `application/ld+json` (untuk data terstruktur Schema.org).
- **Posisi Pemasangan:** Di dalam tag `<head>...</head>`, tepat sebelum `<link rel="preconnect" href="https://fonts.googleapis.com">`.

**Potongan Kode HTML Asli yang Harus Ditemukan (Meta Title, Description, Robots, Canonical, Favicon, Open Graph & Twitter Card):**
```html
  <title>Kategori Produk — Arunika Supply</title>
  <meta name="description" content="Telusuri empat kategori utama Arunika Supply: Pencahayaan, Keramik &amp; Wadah, Sistem Meja, serta Kulit &amp; Furnitur Studio.">
  <meta name="robots" content="index, follow">
  <link rel="canonical" href="https://arunikasupply-demo.id/pages/kategori.html">
  <link rel="icon" href="../favicon.svg" type="image/svg+xml">
  <meta property="og:type" content="website">
  <meta property="og:site_name" content="Arunika Supply">
  <meta property="og:locale" content="id_ID">
  <meta property="og:title" content="Kategori Produk — Arunika Supply">
  <meta property="og:description" content="Empat rumpun objek ruang Arunika Supply: Pencahayaan, Keramik &amp; Wadah, Sistem Meja, Kulit &amp; Furnitur.">
  <meta property="og:url" content="https://arunikasupply-demo.id/pages/kategori.html">
  <meta property="og:image" content="https://arunikasupply-demo.id/assets/images/04-glass-carafe-set.webp">
  <meta name="twitter:card" content="summary_large_image">
  <meta name="twitter:title" content="Kategori Produk — Arunika Supply">
  <meta name="twitter:description" content="Taksonomi empat kategori utama katalog Arunika Supply.">
  <meta name="twitter:image" content="https://arunikasupply-demo.id/assets/images/04-glass-carafe-set.webp">
```

**Potongan Kode HTML Pengganti (Contoh Struktur Final — Sesuaikan dengan Data Bisnis Anda):**
```html
  <title>Kategori Produk — Nama Brand Anda</title>
  <meta name="description" content="Telusuri empat kategori utama Nama Brand Anda: Pencahayaan, Keramik &amp; Wadah, Sistem Meja, serta Kulit &amp; Furnitur Studio.">
  <meta name="robots" content="index, follow">
  <link rel="canonical" href="https://domain-anda.com/pages/kategori.html">
  <link rel="icon" href="../favicon.svg" type="image/svg+xml">
  <meta property="og:type" content="website">
  <meta property="og:site_name" content="Nama Brand Anda">
  <meta property="og:locale" content="id_ID">
  <meta property="og:title" content="Kategori Produk — Nama Brand Anda">
  <meta property="og:description" content="Empat rumpun objek ruang Nama Brand Anda: Pencahayaan, Keramik &amp; Wadah, Sistem Meja, Kulit &amp; Furnitur.">
  <meta property="og:url" content="https://domain-anda.com/pages/kategori.html">
  <meta property="og:image" content="https://domain-anda.com/assets/images/04-glass-carafe-set.webp">
  <meta name="twitter:card" content="summary_large_image">
  <meta name="twitter:title" content="Kategori Produk — Nama Brand Anda">
  <meta name="twitter:description" content="Taksonomi empat kategori utama katalog Nama Brand Anda.">
  <meta name="twitter:image" content="https://domain-anda.com/assets/images/04-glass-carafe-set.webp">
```

**Potongan Kode JSON-LD Asli di File Ini (Cari `application/ld+json`):**
```html
  <script type="application/ld+json">
  {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    "itemListElement": [
      { "@type": "ListItem", "position": 1, "name": "Beranda", "item": "https://arunikasupply-demo.id/" },
      { "@type": "ListItem", "position": 2, "name": "Kategori Produk", "item": "https://arunikasupply-demo.id/pages/kategori.html" }
    ]
  }
  </script>
```

**Potongan Kode JSON-LD Pengganti (Sesuaikan Nama, Alamat, Harga & Domain):**
```html
  <script type="application/ld+json">
  {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    "itemListElement": [
      { "@type": "ListItem", "position": 1, "name": "Beranda", "item": "https://domain-anda.com/" },
      { "@type": "ListItem", "position": 2, "name": "Kategori Produk", "item": "https://domain-anda.com/pages/kategori.html" }
    ]
  }
  </script>
```

**Penanda Heading Utama (`<h1>`) di `pages/kategori.html` (Ctrl+F `<h1`):**
```html
<h1 class="display-xl" style="margin-top:12px;" data-i18n="cat_h1">Kategori Produk.</h1>
```

- **Bagian yang BOLEH diubah:** Teks di dalam `<title>`, nilai `content="..."` pada `description`, `og:title`, `og:description`, `twitter:title`, `twitter:description`, domain pada `canonical`/`og:url`/`og:image`/`twitter:image`, isi teks di dalam `<h1>`, serta nilai data di dalam JSON-LD.
- **Bagian yang TIDAK BOLEH diubah:** Nama tag/atribut (`property=`, `name=`, `rel=`, `href=`, `content=`), struktur kurung kurawal `{ }` dan tanda kutip JSON-LD, atribut `data-i18n="..."` (karena terhubung ke saklar bahasa ID/EN), serta path `./favicon.svg` / `../favicon.svg`.
- **Langkah Pemeriksaan Setelah Penggantian:** Simpan `pages/kategori.html`, buka di peramban, pastikan judul tab browser berubah sesuai `<title>` baru, tidak ada error merah di Console DevTools, dan uji tautan halaman menggunakan *Google Rich Results Test* setelah diunggah ke domain HTTPS.

### 3.4 `pages/katalog.html` — Katalog Produk

- **Lokasi Folder & File:** `pages/katalog.html`
- **Kata Kunci Pencarian (Ctrl+F):** `<title>` (untuk blok meta SEO) dan `application/ld+json` (untuk data terstruktur Schema.org).
- **Posisi Pemasangan:** Di dalam tag `<head>...</head>`, tepat sebelum `<link rel="preconnect" href="https://fonts.googleapis.com">`.

**Potongan Kode HTML Asli yang Harus Ditemukan (Meta Title, Description, Robots, Canonical, Favicon, Open Graph & Twitter Card):**
```html
  <title>Katalog Produk — Arunika Supply</title>
  <meta name="description" content="Jelajahi koleksi lengkap objek Arunika Supply lengkap dengan SKU, dimensi, harga indikatif, filter kategori, dan navigasi rail persisten.">
  <meta name="robots" content="index, follow">
  <link rel="canonical" href="https://arunikasupply-demo.id/pages/katalog.html">
  <link rel="icon" href="../favicon.svg" type="image/svg+xml">
  <meta property="og:type" content="website">
  <meta property="og:site_name" content="Arunika Supply">
  <meta property="og:locale" content="id_ID">
  <meta property="og:title" content="Katalog Produk — Arunika Supply">
  <meta property="og:description" content="Indeks katalog lengkap Arunika Supply dengan filter kategori, pencarian SKU, dan pengurutan harga indikatif.">
  <meta property="og:url" content="https://arunikasupply-demo.id/pages/katalog.html">
  <meta property="og:image" content="https://arunikasupply-demo.id/assets/images/03-oak-desk-system.webp">
  <meta name="twitter:card" content="summary_large_image">
  <meta name="twitter:title" content="Katalog Produk — Arunika Supply">
  <meta name="twitter:description" content="Katalog dua kolom dengan rail filter persisten Arunika Supply.">
  <meta name="twitter:image" content="https://arunikasupply-demo.id/assets/images/03-oak-desk-system.webp">
```

**Potongan Kode HTML Pengganti (Contoh Struktur Final — Sesuaikan dengan Data Bisnis Anda):**
```html
  <title>Katalog Produk — Nama Brand Anda</title>
  <meta name="description" content="Jelajahi koleksi lengkap objek Nama Brand Anda lengkap dengan SKU, dimensi, harga indikatif, filter kategori, dan navigasi rail persisten.">
  <meta name="robots" content="index, follow">
  <link rel="canonical" href="https://domain-anda.com/pages/katalog.html">
  <link rel="icon" href="../favicon.svg" type="image/svg+xml">
  <meta property="og:type" content="website">
  <meta property="og:site_name" content="Nama Brand Anda">
  <meta property="og:locale" content="id_ID">
  <meta property="og:title" content="Katalog Produk — Nama Brand Anda">
  <meta property="og:description" content="Indeks katalog lengkap Nama Brand Anda dengan filter kategori, pencarian SKU, dan pengurutan harga indikatif.">
  <meta property="og:url" content="https://domain-anda.com/pages/katalog.html">
  <meta property="og:image" content="https://domain-anda.com/assets/images/03-oak-desk-system.webp">
  <meta name="twitter:card" content="summary_large_image">
  <meta name="twitter:title" content="Katalog Produk — Nama Brand Anda">
  <meta name="twitter:description" content="Katalog dua kolom dengan rail filter persisten Nama Brand Anda.">
  <meta name="twitter:image" content="https://domain-anda.com/assets/images/03-oak-desk-system.webp">
```

**Potongan Kode JSON-LD Asli di File Ini (Cari `application/ld+json`):**
```html
  <script type="application/ld+json">
  {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    "itemListElement": [
      { "@type": "ListItem", "position": 1, "name": "Beranda", "item": "https://arunikasupply-demo.id/" },
      { "@type": "ListItem", "position": 2, "name": "Katalog Produk", "item": "https://arunikasupply-demo.id/pages/katalog.html" }
    ]
  }
  </script>
```

**Potongan Kode JSON-LD Pengganti (Sesuaikan Nama, Alamat, Harga & Domain):**
```html
  <script type="application/ld+json">
  {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    "itemListElement": [
      { "@type": "ListItem", "position": 1, "name": "Beranda", "item": "https://domain-anda.com/" },
      { "@type": "ListItem", "position": 2, "name": "Katalog Produk", "item": "https://domain-anda.com/pages/katalog.html" }
    ]
  }
  </script>
```

**Penanda Heading Utama (`<h1>`) di `pages/katalog.html` (Ctrl+F `<h1`):**
```html
<h1 class="display-xl" style="margin-top:12px;" data-i18n="catalog_h1">Katalog Produk.</h1>
```

- **Bagian yang BOLEH diubah:** Teks di dalam `<title>`, nilai `content="..."` pada `description`, `og:title`, `og:description`, `twitter:title`, `twitter:description`, domain pada `canonical`/`og:url`/`og:image`/`twitter:image`, isi teks di dalam `<h1>`, serta nilai data di dalam JSON-LD.
- **Bagian yang TIDAK BOLEH diubah:** Nama tag/atribut (`property=`, `name=`, `rel=`, `href=`, `content=`), struktur kurung kurawal `{ }` dan tanda kutip JSON-LD, atribut `data-i18n="..."` (karena terhubung ke saklar bahasa ID/EN), serta path `./favicon.svg` / `../favicon.svg`.
- **Langkah Pemeriksaan Setelah Penggantian:** Simpan `pages/katalog.html`, buka di peramban, pastikan judul tab browser berubah sesuai `<title>` baru, tidak ada error merah di Console DevTools, dan uji tautan halaman menggunakan *Google Rich Results Test* setelah diunggah ke domain HTTPS.

### 3.5 `pages/detail-produk.html` — Detail Produk

- **Lokasi Folder & File:** `pages/detail-produk.html`
- **Kata Kunci Pencarian (Ctrl+F):** `<title>` (untuk blok meta SEO) dan `application/ld+json` (untuk data terstruktur Schema.org).
- **Posisi Pemasangan:** Di dalam tag `<head>...</head>`, tepat sebelum `<link rel="preconnect" href="https://fonts.googleapis.com">`.

**Potongan Kode HTML Asli yang Harus Ditemukan (Meta Title, Description, Robots, Canonical, Favicon, Open Graph & Twitter Card):**
```html
  <title>Detail Produk — Arunika Supply</title>
  <meta name="description" content="Spesifikasi teknis, varian finishing, dimensi, dan panduan perawatan lampu meja artikulasi serta objek unggulan Arunika Supply.">
  <meta name="robots" content="index, follow">
  <link rel="canonical" href="https://arunikasupply-demo.id/pages/detail-produk.html">
  <link rel="icon" href="../favicon.svg" type="image/svg+xml">
  <meta property="og:type" content="product">
  <meta property="og:site_name" content="Arunika Supply">
  <meta property="og:locale" content="id_ID">
  <meta property="og:title" content="Detail Produk — Kroma Articulated Lamp | Arunika Supply">
  <meta property="og:description" content="Spesifikasi teknis, dimensi, finishing, dan panduan perawatan Kroma Articulated Lamp (AS-LMP-01).">
  <meta property="og:url" content="https://arunikasupply-demo.id/pages/detail-produk.html">
  <meta property="og:image" content="https://arunikasupply-demo.id/assets/images/07-lamp-head-detail.webp">
  <meta name="twitter:card" content="summary_large_image">
  <meta name="twitter:title" content="Detail Produk — Kroma Articulated Lamp">
  <meta name="twitter:description" content="Lembar spesifikasi lampu meja artikulasi Arunika Supply.">
  <meta name="twitter:image" content="https://arunikasupply-demo.id/assets/images/07-lamp-head-detail.webp">
```

**Potongan Kode HTML Pengganti (Contoh Struktur Final — Sesuaikan dengan Data Bisnis Anda):**
```html
  <title>Detail Produk — Nama Brand Anda</title>
  <meta name="description" content="Spesifikasi teknis, varian finishing, dimensi, dan panduan perawatan lampu meja artikulasi serta objek unggulan Nama Brand Anda.">
  <meta name="robots" content="index, follow">
  <link rel="canonical" href="https://domain-anda.com/pages/detail-produk.html">
  <link rel="icon" href="../favicon.svg" type="image/svg+xml">
  <meta property="og:type" content="product">
  <meta property="og:site_name" content="Nama Brand Anda">
  <meta property="og:locale" content="id_ID">
  <meta property="og:title" content="Detail Produk — Kroma Articulated Lamp | Nama Brand Anda">
  <meta property="og:description" content="Spesifikasi teknis, dimensi, finishing, dan panduan perawatan Kroma Articulated Lamp (AS-LMP-01).">
  <meta property="og:url" content="https://domain-anda.com/pages/detail-produk.html">
  <meta property="og:image" content="https://domain-anda.com/assets/images/07-lamp-head-detail.webp">
  <meta name="twitter:card" content="summary_large_image">
  <meta name="twitter:title" content="Detail Produk — Kroma Articulated Lamp">
  <meta name="twitter:description" content="Lembar spesifikasi lampu meja artikulasi Nama Brand Anda.">
  <meta name="twitter:image" content="https://domain-anda.com/assets/images/07-lamp-head-detail.webp">
```

**Potongan Kode JSON-LD Asli di File Ini (Cari `application/ld+json`):**
```html
  <script type="application/ld+json">
  {
    "@context": "https://schema.org",
    "@type": "Product",
    "name": "Kroma Articulated Lamp",
    "sku": "AS-LMP-01",
    "image": "https://arunikasupply-demo.id/assets/images/01-lamp-hero.webp",
    "description": "Lampu meja artikulasi dengan kap aluminium faset beranodisasi dan basis slate padat (demo).",
    "brand": { "@type": "Brand", "name": "Arunika Supply" },
    "offers": {
      "@type": "Offer",
      "priceCurrency": "IDR",
      "price": "2850000",
      "availability": "https://schema.org/InStock",
      "url": "https://arunikasupply-demo.id/pages/detail-produk.html"
    }
  }
  </script>
```

**Potongan Kode JSON-LD Pengganti (Sesuaikan Nama, Alamat, Harga & Domain):**
```html
  <script type="application/ld+json">
  {
    "@context": "https://schema.org",
    "@type": "Product",
    "name": "Kroma Articulated Lamp",
    "sku": "AS-LMP-01",
    "image": "https://domain-anda.com/assets/images/01-lamp-hero.webp",
    "description": "Lampu meja artikulasi dengan kap aluminium faset beranodisasi dan basis slate padat (demo).",
    "brand": { "@type": "Brand", "name": "Nama Brand Anda" },
    "offers": {
      "@type": "Offer",
      "priceCurrency": "IDR",
      "price": "2850000",
      "availability": "https://schema.org/InStock",
      "url": "https://domain-anda.com/pages/detail-produk.html"
    }
  }
  </script>
```

**Penanda Heading Utama (`<h1>`) di `pages/detail-produk.html` (Ctrl+F `<h1`):**
```html
<h1 class="display-lg" style="margin-top:12px;" data-i18n="detail_h1">Kroma Articulated Lamp.</h1>
```

- **Bagian yang BOLEH diubah:** Teks di dalam `<title>`, nilai `content="..."` pada `description`, `og:title`, `og:description`, `twitter:title`, `twitter:description`, domain pada `canonical`/`og:url`/`og:image`/`twitter:image`, isi teks di dalam `<h1>`, serta nilai data di dalam JSON-LD.
- **Bagian yang TIDAK BOLEH diubah:** Nama tag/atribut (`property=`, `name=`, `rel=`, `href=`, `content=`), struktur kurung kurawal `{ }` dan tanda kutip JSON-LD, atribut `data-i18n="..."` (karena terhubung ke saklar bahasa ID/EN), serta path `./favicon.svg` / `../favicon.svg`.
- **Langkah Pemeriksaan Setelah Penggantian:** Simpan `pages/detail-produk.html`, buka di peramban, pastikan judul tab browser berubah sesuai `<title>` baru, tidak ada error merah di Console DevTools, dan uji tautan halaman menggunakan *Google Rich Results Test* setelah diunggah ke domain HTTPS.

### 3.6 `pages/koleksi.html` — Koleksi & Varian

- **Lokasi Folder & File:** `pages/koleksi.html`
- **Kata Kunci Pencarian (Ctrl+F):** `<title>` (untuk blok meta SEO) dan `application/ld+json` (untuk data terstruktur Schema.org).
- **Posisi Pemasangan:** Di dalam tag `<head>...</head>`, tepat sebelum `<link rel="preconnect" href="https://fonts.googleapis.com">`.

**Potongan Kode HTML Asli yang Harus Ditemukan (Meta Title, Description, Robots, Canonical, Favicon, Open Graph & Twitter Card):**
```html
  <title>Koleksi &amp; Varian — Arunika Supply</title>
  <meta name="description" content="Lihat palet material, seri koleksi musiman, variasi ukuran, dan arsip 12 foto studio resolusi tinggi Arunika Supply.">
  <meta name="robots" content="index, follow">
  <link rel="canonical" href="https://arunikasupply-demo.id/pages/koleksi.html">
  <link rel="icon" href="../favicon.svg" type="image/svg+xml">
  <meta property="og:type" content="website">
  <meta property="og:site_name" content="Arunika Supply">
  <meta property="og:locale" content="id_ID">
  <meta property="og:title" content="Koleksi &amp; Varian — Arunika Supply">
  <meta property="og:description" content="Palet koleksi Monolith Slate, Glacier Light, Raw Timber, serta arsip lengkap 12 foto studio.">
  <meta property="og:url" content="https://arunikasupply-demo.id/pages/koleksi.html">
  <meta property="og:image" content="https://arunikasupply-demo.id/assets/images/05-leather-folio.webp">
  <meta name="twitter:card" content="summary_large_image">
  <meta name="twitter:title" content="Koleksi &amp; Varian — Arunika Supply">
  <meta name="twitter:description" content="Arsip 12 foto studio &amp; palet material Arunika Supply.">
  <meta name="twitter:image" content="https://arunikasupply-demo.id/assets/images/05-leather-folio.webp">
```

**Potongan Kode HTML Pengganti (Contoh Struktur Final — Sesuaikan dengan Data Bisnis Anda):**
```html
  <title>Koleksi &amp; Varian — Nama Brand Anda</title>
  <meta name="description" content="Lihat palet material, seri koleksi musiman, variasi ukuran, dan arsip 12 foto studio resolusi tinggi Nama Brand Anda.">
  <meta name="robots" content="index, follow">
  <link rel="canonical" href="https://domain-anda.com/pages/koleksi.html">
  <link rel="icon" href="../favicon.svg" type="image/svg+xml">
  <meta property="og:type" content="website">
  <meta property="og:site_name" content="Nama Brand Anda">
  <meta property="og:locale" content="id_ID">
  <meta property="og:title" content="Koleksi &amp; Varian — Nama Brand Anda">
  <meta property="og:description" content="Palet koleksi Monolith Slate, Glacier Light, Raw Timber, serta arsip lengkap 12 foto studio.">
  <meta property="og:url" content="https://domain-anda.com/pages/koleksi.html">
  <meta property="og:image" content="https://domain-anda.com/assets/images/05-leather-folio.webp">
  <meta name="twitter:card" content="summary_large_image">
  <meta name="twitter:title" content="Koleksi &amp; Varian — Nama Brand Anda">
  <meta name="twitter:description" content="Arsip 12 foto studio &amp; palet material Nama Brand Anda.">
  <meta name="twitter:image" content="https://domain-anda.com/assets/images/05-leather-folio.webp">
```

**Potongan Kode JSON-LD Asli di File Ini (Cari `application/ld+json`):**
```html
  <script type="application/ld+json">
  {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    "itemListElement": [
      { "@type": "ListItem", "position": 1, "name": "Beranda", "item": "https://arunikasupply-demo.id/" },
      { "@type": "ListItem", "position": 2, "name": "Koleksi & Varian", "item": "https://arunikasupply-demo.id/pages/koleksi.html" }
    ]
  }
  </script>
```

**Potongan Kode JSON-LD Pengganti (Sesuaikan Nama, Alamat, Harga & Domain):**
```html
  <script type="application/ld+json">
  {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    "itemListElement": [
      { "@type": "ListItem", "position": 1, "name": "Beranda", "item": "https://domain-anda.com/" },
      { "@type": "ListItem", "position": 2, "name": "Koleksi & Varian", "item": "https://domain-anda.com/pages/koleksi.html" }
    ]
  }
  </script>
```

**Penanda Heading Utama (`<h1>`) di `pages/koleksi.html` (Ctrl+F `<h1`):**
```html
<h1 class="display-xl" style="margin-top:12px;" data-i18n="coll_h1">Koleksi &amp; Varian.</h1>
```

- **Bagian yang BOLEH diubah:** Teks di dalam `<title>`, nilai `content="..."` pada `description`, `og:title`, `og:description`, `twitter:title`, `twitter:description`, domain pada `canonical`/`og:url`/`og:image`/`twitter:image`, isi teks di dalam `<h1>`, serta nilai data di dalam JSON-LD.
- **Bagian yang TIDAK BOLEH diubah:** Nama tag/atribut (`property=`, `name=`, `rel=`, `href=`, `content=`), struktur kurung kurawal `{ }` dan tanda kutip JSON-LD, atribut `data-i18n="..."` (karena terhubung ke saklar bahasa ID/EN), serta path `./favicon.svg` / `../favicon.svg`.
- **Langkah Pemeriksaan Setelah Penggantian:** Simpan `pages/koleksi.html`, buka di peramban, pastikan judul tab browser berubah sesuai `<title>` baru, tidak ada error merah di Console DevTools, dan uji tautan halaman menggunakan *Google Rich Results Test* setelah diunggah ke domain HTTPS.

### 3.7 `pages/unggulan.html` — Produk Unggulan

- **Lokasi Folder & File:** `pages/unggulan.html`
- **Kata Kunci Pencarian (Ctrl+F):** `<title>` (untuk blok meta SEO) dan `application/ld+json` (untuk data terstruktur Schema.org).
- **Posisi Pemasangan:** Di dalam tag `<head>...</head>`, tepat sebelum `<link rel="preconnect" href="https://fonts.googleapis.com">`.

**Potongan Kode HTML Asli yang Harus Ditemukan (Meta Title, Description, Robots, Canonical, Favicon, Open Graph & Twitter Card):**
```html
  <title>Produk Unggulan — Arunika Supply</title>
  <meta name="description" content="Pilihan objek prioritas Arunika Supply dengan rasio proporsi, ketahanan material, dan rekomendasi penempatan ruang kerja maupun residensial.">
  <meta name="robots" content="index, follow">
  <link rel="canonical" href="https://arunikasupply-demo.id/pages/unggulan.html">
  <link rel="icon" href="../favicon.svg" type="image/svg+xml">
  <meta property="og:type" content="website">
  <meta property="og:site_name" content="Arunika Supply">
  <meta property="og:locale" content="id_ID">
  <meta property="og:title" content="Produk Unggulan — Arunika Supply">
  <meta property="og:description" content="Tiga objek prioritas Arunika Supply: Kroma Lamp, Basal Stoneware Trio, dan Cantilever Gallery Stool.">
  <meta property="og:url" content="https://arunikasupply-demo.id/pages/unggulan.html">
  <meta property="og:image" content="https://arunikasupply-demo.id/assets/images/02-stoneware-vessels.webp">
  <meta name="twitter:card" content="summary_large_image">
  <meta name="twitter:title" content="Produk Unggulan — Arunika Supply">
  <meta name="twitter:description" content="Rekomendasi objek prioritas &amp; penempatan ruang Arunika Supply.">
  <meta name="twitter:image" content="https://arunikasupply-demo.id/assets/images/02-stoneware-vessels.webp">
```

**Potongan Kode HTML Pengganti (Contoh Struktur Final — Sesuaikan dengan Data Bisnis Anda):**
```html
  <title>Produk Unggulan — Nama Brand Anda</title>
  <meta name="description" content="Pilihan objek prioritas Nama Brand Anda dengan rasio proporsi, ketahanan material, dan rekomendasi penempatan ruang kerja maupun residensial.">
  <meta name="robots" content="index, follow">
  <link rel="canonical" href="https://domain-anda.com/pages/unggulan.html">
  <link rel="icon" href="../favicon.svg" type="image/svg+xml">
  <meta property="og:type" content="website">
  <meta property="og:site_name" content="Nama Brand Anda">
  <meta property="og:locale" content="id_ID">
  <meta property="og:title" content="Produk Unggulan — Nama Brand Anda">
  <meta property="og:description" content="Tiga objek prioritas Nama Brand Anda: Kroma Lamp, Basal Stoneware Trio, dan Cantilever Gallery Stool.">
  <meta property="og:url" content="https://domain-anda.com/pages/unggulan.html">
  <meta property="og:image" content="https://domain-anda.com/assets/images/02-stoneware-vessels.webp">
  <meta name="twitter:card" content="summary_large_image">
  <meta name="twitter:title" content="Produk Unggulan — Nama Brand Anda">
  <meta name="twitter:description" content="Rekomendasi objek prioritas &amp; penempatan ruang Nama Brand Anda.">
  <meta name="twitter:image" content="https://domain-anda.com/assets/images/02-stoneware-vessels.webp">
```

**Potongan Kode JSON-LD Asli di File Ini (Cari `application/ld+json`):**
```html
  <script type="application/ld+json">
  {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    "itemListElement": [
      { "@type": "ListItem", "position": 1, "name": "Beranda", "item": "https://arunikasupply-demo.id/" },
      { "@type": "ListItem", "position": 2, "name": "Produk Unggulan", "item": "https://arunikasupply-demo.id/pages/unggulan.html" }
    ]
  }
  </script>
```

**Potongan Kode JSON-LD Pengganti (Sesuaikan Nama, Alamat, Harga & Domain):**
```html
  <script type="application/ld+json">
  {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    "itemListElement": [
      { "@type": "ListItem", "position": 1, "name": "Beranda", "item": "https://domain-anda.com/" },
      { "@type": "ListItem", "position": 2, "name": "Produk Unggulan", "item": "https://domain-anda.com/pages/unggulan.html" }
    ]
  }
  </script>
```

**Penanda Heading Utama (`<h1>`) di `pages/unggulan.html` (Ctrl+F `<h1`):**
```html
<h1 class="display-xl" style="margin-top:12px;" data-i18n="feat_h1">Produk Unggulan.</h1>
```

- **Bagian yang BOLEH diubah:** Teks di dalam `<title>`, nilai `content="..."` pada `description`, `og:title`, `og:description`, `twitter:title`, `twitter:description`, domain pada `canonical`/`og:url`/`og:image`/`twitter:image`, isi teks di dalam `<h1>`, serta nilai data di dalam JSON-LD.
- **Bagian yang TIDAK BOLEH diubah:** Nama tag/atribut (`property=`, `name=`, `rel=`, `href=`, `content=`), struktur kurung kurawal `{ }` dan tanda kutip JSON-LD, atribut `data-i18n="..."` (karena terhubung ke saklar bahasa ID/EN), serta path `./favicon.svg` / `../favicon.svg`.
- **Langkah Pemeriksaan Setelah Penggantian:** Simpan `pages/unggulan.html`, buka di peramban, pastikan judul tab browser berubah sesuai `<title>` baru, tidak ada error merah di Console DevTools, dan uji tautan halaman menggunakan *Google Rich Results Test* setelah diunggah ke domain HTTPS.

### 3.8 `pages/promo.html` — Promo, Stok Demo & Kontak

- **Lokasi Folder & File:** `pages/promo.html`
- **Kata Kunci Pencarian (Ctrl+F):** `<title>` (untuk blok meta SEO) dan `application/ld+json` (untuk data terstruktur Schema.org).
- **Posisi Pemasangan:** Di dalam tag `<head>...</head>`, tepat sebelum `<link rel="preconnect" href="https://fonts.googleapis.com">`.

**Potongan Kode HTML Asli yang Harus Ditemukan (Meta Title, Description, Robots, Canonical, Favicon, Open Graph & Twitter Card):**
```html
  <title>Promo, Stok Demo &amp; Kontak — Arunika Supply</title>
  <meta name="description" content="Penawaran bundling koleksi demo, jadwal ketersediaan indikatif, FAQ, peta studio demo, dan formulir konsultasi katalog Arunika Supply.">
  <meta name="robots" content="index, follow">
  <link rel="canonical" href="https://arunikasupply-demo.id/pages/promo.html">
  <link rel="icon" href="../favicon.svg" type="image/svg+xml">
  <meta property="og:type" content="website">
  <meta property="og:site_name" content="Arunika Supply">
  <meta property="og:locale" content="id_ID">
  <meta property="og:title" content="Promo, Stok Demo &amp; Kontak — Arunika Supply">
  <meta property="og:description" content="Paket bundling demo, status stok indikatif, FAQ, Google Maps showroom demo, dan konsultasi WhatsApp Arunika Supply.">
  <meta property="og:url" content="https://arunikasupply-demo.id/pages/promo.html">
  <meta property="og:image" content="https://arunikasupply-demo.id/assets/images/11-folio-clasp-detail.webp">
  <meta name="twitter:card" content="summary_large_image">
  <meta name="twitter:title" content="Promo, Stok Demo &amp; Kontak — Arunika Supply">
  <meta name="twitter:description" content="Bundling demo, FAQ, lokasi studio demo, dan kontak Arunika Supply.">
  <meta name="twitter:image" content="https://arunikasupply-demo.id/assets/images/11-folio-clasp-detail.webp">
```

**Potongan Kode HTML Pengganti (Contoh Struktur Final — Sesuaikan dengan Data Bisnis Anda):**
```html
  <title>Promo, Stok Demo &amp; Kontak — Nama Brand Anda</title>
  <meta name="description" content="Penawaran bundling koleksi demo, jadwal ketersediaan indikatif, FAQ, peta studio demo, dan formulir konsultasi katalog Nama Brand Anda.">
  <meta name="robots" content="index, follow">
  <link rel="canonical" href="https://domain-anda.com/pages/promo.html">
  <link rel="icon" href="../favicon.svg" type="image/svg+xml">
  <meta property="og:type" content="website">
  <meta property="og:site_name" content="Nama Brand Anda">
  <meta property="og:locale" content="id_ID">
  <meta property="og:title" content="Promo, Stok Demo &amp; Kontak — Nama Brand Anda">
  <meta property="og:description" content="Paket bundling demo, status stok indikatif, FAQ, Google Maps showroom demo, dan konsultasi WhatsApp Nama Brand Anda.">
  <meta property="og:url" content="https://domain-anda.com/pages/promo.html">
  <meta property="og:image" content="https://domain-anda.com/assets/images/11-folio-clasp-detail.webp">
  <meta name="twitter:card" content="summary_large_image">
  <meta name="twitter:title" content="Promo, Stok Demo &amp; Kontak — Nama Brand Anda">
  <meta name="twitter:description" content="Bundling demo, FAQ, lokasi studio demo, dan kontak Nama Brand Anda.">
  <meta name="twitter:image" content="https://domain-anda.com/assets/images/11-folio-clasp-detail.webp">
```

**Potongan Kode JSON-LD Asli di File Ini (Cari `application/ld+json`):**
```html
  <script type="application/ld+json">
  {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    "mainEntity": [
      {
        "@type": "Question",
        "name": "Apakah saya bisa langsung melakukan pembayaran di website ini?",
        "acceptedAnswer": { "@type": "Answer", "text": "Tidak. Website ini adalah katalog presentasi statis tanpa sistem checkout atau payment gateway. Pemesanan dilakukan secara konsultatif melalui WhatsApp atau email." }
      },
      {
        "@type": "Question",
        "name": "Apakah harga dan stok yang tertera sudah final?",
        "acceptedAnswer": { "@type": "Answer", "text": "Seluruh harga dan status stok pada versi ini adalah data contoh (demo/indikatif)." }
      }
    ]
  }
  </script>
```

**Potongan Kode JSON-LD Pengganti (Sesuaikan Nama, Alamat, Harga & Domain):**
```html
  <script type="application/ld+json">
  {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    "mainEntity": [
      {
        "@type": "Question",
        "name": "Apakah saya bisa langsung melakukan pembayaran di website ini?",
        "acceptedAnswer": { "@type": "Answer", "text": "Tidak. Website ini adalah katalog presentasi statis tanpa sistem checkout atau payment gateway. Pemesanan dilakukan secara konsultatif melalui WhatsApp atau email." }
      },
      {
        "@type": "Question",
        "name": "Apakah harga dan stok yang tertera sudah final?",
        "acceptedAnswer": { "@type": "Answer", "text": "Seluruh harga dan status stok pada versi ini adalah data contoh (demo/indikatif)." }
      }
    ]
  }
  </script>
```

**Penanda Heading Utama (`<h1>`) di `pages/promo.html` (Ctrl+F `<h1`):**
```html
<h1 class="display-xl" style="margin-top:12px;" data-i18n="promo_h1">Promo &amp; Penawaran.</h1>
```

- **Bagian yang BOLEH diubah:** Teks di dalam `<title>`, nilai `content="..."` pada `description`, `og:title`, `og:description`, `twitter:title`, `twitter:description`, domain pada `canonical`/`og:url`/`og:image`/`twitter:image`, isi teks di dalam `<h1>`, serta nilai data di dalam JSON-LD.
- **Bagian yang TIDAK BOLEH diubah:** Nama tag/atribut (`property=`, `name=`, `rel=`, `href=`, `content=`), struktur kurung kurawal `{ }` dan tanda kutip JSON-LD, atribut `data-i18n="..."` (karena terhubung ke saklar bahasa ID/EN), serta path `./favicon.svg` / `../favicon.svg`.
- **Langkah Pemeriksaan Setelah Penggantian:** Simpan `pages/promo.html`, buka di peramban, pastikan judul tab browser berubah sesuai `<title>` baru, tidak ada error merah di Console DevTools, dan uji tautan halaman menggunakan *Google Rich Results Test* setelah diunggah ke domain HTTPS.

## 4. Penggantian `sitemap.xml` & `robots.txt`
- **Lokasi File:** `sitemap.xml` dan `robots.txt` di folder utama (root) website.
- **Ctrl+F:** `https://arunikasupply-demo.id`
- **Kode Asli `robots.txt`:**
```text
User-agent: *
Allow: /
Sitemap: https://arunikasupply-demo.id/sitemap.xml
```
- **Kode Pengganti `robots.txt`:**
```text
User-agent: *
Allow: /
Sitemap: https://domain-anda.com/sitemap.xml
```
- **Langkah Pemeriksaan:** Pastikan semua 8 `<loc>` di `sitemap.xml` memakai `https://domain-anda.com/` dan dapat dibuka lewat peramban tanpa error 404 setelah hosting aktif.

## 5. Status Layanan Tambahan
- **Google Analytics / Tag Manager / Meta Pixel:** Tidak digunakan pada website ini (belum terpasang). Tambahkan manual di `<head>` jika Anda memiliki ID akun sendiri.
- **Formulir Server / Database / Payment Gateway / CMS:** Tidak digunakan pada website ini; seluruh pemesanan diarahkan secara konsultatif ke WhatsApp atau email.