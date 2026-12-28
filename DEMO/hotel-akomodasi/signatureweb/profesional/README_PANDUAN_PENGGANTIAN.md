# Panduan Penggantian Konten & Kode SEO — Omah Svarna (D099)

Panduan ini disusun langsung dari **12 file HTML asli** pada folder `Omah_Svarna_WEBSITE/` beserta `robots.txt`, `sitemap.xml`, `assets/js/translations.js`, dan `assets/js/main.js`.

> Ganti contoh domain `https://www.namahotelanda.com` dan nama bisnis **Hotel Anda** dengan data resmi properti Anda.

## Daftar Isi
1. Penggantian Kode SEO Per Halaman (12 File HTML)
2. Penggantian JSON-LD Schema `Hotel` (`index.html`)
3. Penggantian Judul/Meta Bilingual (`assets/js/translations.js`)
4. Penggantian `robots.txt`, `sitemap.xml`, dan WhatsApp (`assets/js/main.js`)
5. Pemeriksaan Akhir Setelah Penggantian

---

## 1. Penggantian Kode SEO Per Halaman (12 File HTML)

### 1.1 `index.html` (root (`Omah_Svarna_WEBSITE/`))

#### Blok Meta SEO, Canonical, Open Graph, Twitter Card & Favicon
- **Lokasi File:** `Omah_Svarna_WEBSITE/index.html`
- **Penanda Pencarian (`Ctrl+F`):** `<title>`
- **Posisi Pemasangan:** Di dalam elemen `<head>`, tepat setelah `<meta name="viewport" ...>` dan sebelum tag Google Fonts `<link rel="preconnect" ...>`.

**Potongan Kode HTML/File Asli (`KODE SAAT INI`):**
```html
  <title>Omah Svarna — Hotel Arsitektural & Akomodasi Kota</title>
  <meta name="description" content="Omah Svarna menghadirkan penginapan urban bernuansa arsitektur lengkung slate dan putih glasir lengkap dengan kolam rooftop, restoran, dan ruang rapat.">
  <meta name="robots" content="index, follow">
  <link rel="canonical" href="https://omahsvarna-demo.example/index.html">
  <meta property="og:type" content="website">
  <meta property="og:site_name" content="Omah Svarna">
  <meta property="og:locale" content="id_ID">
  <meta property="og:title" content="Omah Svarna — Hotel Arsitektural & Akomodasi Kota">
  <meta property="og:description" content="Omah Svarna menghadirkan penginapan urban bernuansa arsitektur lengkung slate dan putih glasir lengkap dengan kolam rooftop, restoran, dan ruang rapat.">
  <meta property="og:url" content="https://omahsvarna-demo.example/index.html">
  <meta property="og:image" content="https://omahsvarna-demo.example/assets/images/01-lobby-arch-hero.webp">
  <meta name="twitter:card" content="summary_large_image">
  <meta name="twitter:title" content="Omah Svarna — Hotel Arsitektural & Akomodasi Kota">
  <meta name="twitter:description" content="Omah Svarna menghadirkan penginapan urban bernuansa arsitektur lengkung slate dan putih glasir lengkap dengan kolam rooftop, restoran, dan ruang rapat.">
  <meta name="twitter:image" content="https://omahsvarna-demo.example/assets/images/01-lobby-arch-hero.webp">
  <meta name="theme-color" content="#1B242E">
  <link rel="icon" type="image/svg+xml" href="favicon.svg">
```

**Potongan Kode Pengganti Lengkap (`KODE PENGGANTI`):**
```html
  <title>Hotel Anda — Hotel Arsitektural & Akomodasi Kota</title>
  <meta name="description" content="Hotel Anda menghadirkan penginapan urban bernuansa arsitektur lengkung slate dan putih glasir lengkap dengan kolam rooftop, restoran, dan ruang rapat.">
  <meta name="robots" content="index, follow">
  <link rel="canonical" href="https://www.namahotelanda.com/index.html">
  <meta property="og:type" content="website">
  <meta property="og:site_name" content="Hotel Anda">
  <meta property="og:locale" content="id_ID">
  <meta property="og:title" content="Hotel Anda — Hotel Arsitektural & Akomodasi Kota">
  <meta property="og:description" content="Hotel Anda menghadirkan penginapan urban bernuansa arsitektur lengkung slate dan putih glasir lengkap dengan kolam rooftop, restoran, dan ruang rapat.">
  <meta property="og:url" content="https://www.namahotelanda.com/index.html">
  <meta property="og:image" content="https://www.namahotelanda.com/assets/images/01-lobby-arch-hero.webp">
  <meta name="twitter:card" content="summary_large_image">
  <meta name="twitter:title" content="Hotel Anda — Hotel Arsitektural & Akomodasi Kota">
  <meta name="twitter:description" content="Hotel Anda menghadirkan penginapan urban bernuansa arsitektur lengkung slate dan putih glasir lengkap dengan kolam rooftop, restoran, dan ruang rapat.">
  <meta name="twitter:image" content="https://www.namahotelanda.com/assets/images/01-lobby-arch-hero.webp">
  <meta name="theme-color" content="#1B242E">
  <link rel="icon" type="image/svg+xml" href="favicon.svg">
```

- **Yang BOLEH diubah:** Teks isi `<title>`, atribut `content` pada meta description/OG/Twitter, URL `https://www.namahotelanda.com`, nilai `og:site_name`, `theme-color`, dan path `favicon.svg` bila mengganti ikon.
- **Yang TIDAK BOLEH diubah:** Struktur nama atribut (`name`, `property`, `rel`, `href`, `content`), tag `<meta name="robots">` (biarkan `index, follow` agar tetap terindeks), dan urutan tag penutup `</title>`.
- **Langkah Pemeriksaan:** Buka `Omah_Svarna_WEBSITE/index.html` di browser → tekan `Ctrl+U` (View Source) → pastikan `<title>`, `description`, `canonical`, dan `og:image` sudah menampilkan domain & nama hotel resmi Anda.

---

#### Heading Utama (`<h1>`)
- **Lokasi File:** `Omah_Svarna_WEBSITE/index.html`
- **Penanda Pencarian (`Ctrl+F`):** `<h1 class="display-h1"`
- **Posisi Pemasangan:** Di dalam bagian hero utama `<main id="mainContent">` (hanya ada tepat 1 `<h1>` per halaman).

**Potongan Kode HTML/File Asli (`KODE SAAT INI`):**
```html
<h1 class="display-h1" data-i18n="home.h1">Ruang Menginap Lengkung di Jantung Kota</h1>
```

**Potongan Kode Pengganti Lengkap (`KODE PENGGANTI`):**
```html
<h1 class="display-h1" data-i18n="home.h1">Judul Utama Resmi — Hotel Anda (index.html)</h1>
```

- **Yang BOLEH diubah:** Teks di antara `<h1>` dan `</h1>` (jangan lupa samakan teks di `assets/js/translations.js` jika memakai tombol ID/EN).
- **Yang TIDAK BOLEH diubah:** Class `display-h1`, atribut `data-i18n`, atau menambah tag `<h1>` kedua di halaman yang sama.
- **Langkah Pemeriksaan:** Pastikan setiap halaman hanya memiliki tepat satu `<h1>` dan tampil proporsional di desktop, tablet, dan HP.

---

#### Contoh Tag Gambar & Atribut `alt` SEO
- **Lokasi File:** `Omah_Svarna_WEBSITE/index.html`
- **Penanda Pencarian (`Ctrl+F`):** `assets/images/04-tangga-spiral-lobby.webp`
- **Posisi Pemasangan:** Di dalam bingkai foto `.arch-frame` atau `.bp-frame` pada `<main>`.

**Potongan Kode HTML/File Asli (`KODE SAAT INI`):**
```html
<img src="assets/images/04-tangga-spiral-lobby.webp" alt="Kolonade lobi lengkung dan tangga spiral hotel Omah Svarna" width="700" height="850">
```

**Potongan Kode Pengganti Lengkap (`KODE PENGGANTI`):**
```html
<img src="assets/images/04-tangga-spiral-lobby.webp" alt="Foto resmi Hotel Anda — deskripsi singkat" width="700" height="850">
```

- **Yang BOLEH diubah:** Isi teks atribut `alt` agar mendeskripsikan foto asli properti Anda secara akurat; path file jika Anda mengubah nama file foto.
- **Yang TIDAK BOLEH diubah:** Struktur relative path `assets/images/` (untuk `index.html`) atau `../assets/images/` (untuk file di dalam `pages/`).
- **Langkah Pemeriksaan:** Pastikan gambar tampil tajam (tidak pecah/404) dan muncul pada DevTools tab Network dengan status `200 OK`.

---

### 1.2 `pages/tentang.html` (folder `Omah_Svarna_WEBSITE/pages/`)

#### Blok Meta SEO, Canonical, Open Graph, Twitter Card & Favicon
- **Lokasi File:** `Omah_Svarna_WEBSITE/pages/tentang.html`
- **Penanda Pencarian (`Ctrl+F`):** `<title>`
- **Posisi Pemasangan:** Di dalam elemen `<head>`, tepat setelah `<meta name="viewport" ...>` dan sebelum tag Google Fonts `<link rel="preconnect" ...>`.

**Potongan Kode HTML/File Asli (`KODE SAAT INI`):**
```html
  <title>Tentang Hotel — Omah Svarna</title>
  <meta name="description" content="Profil, konsep hospitalitas, kisah desain arsitektur lengkung, nilai layanan, dan tim pengelola Omah Svarna.">
  <meta name="robots" content="index, follow">
  <link rel="canonical" href="https://omahsvarna-demo.example/pages/tentang.html">
  <meta property="og:type" content="website">
  <meta property="og:site_name" content="Omah Svarna">
  <meta property="og:locale" content="id_ID">
  <meta property="og:title" content="Tentang Hotel — Omah Svarna">
  <meta property="og:description" content="Profil, konsep hospitalitas, kisah desain arsitektur lengkung, nilai layanan, dan tim pengelola Omah Svarna.">
  <meta property="og:url" content="https://omahsvarna-demo.example/pages/tentang.html">
  <meta property="og:image" content="https://omahsvarna-demo.example/assets/images/01-lobby-arch-hero.webp">
  <meta name="twitter:card" content="summary_large_image">
  <meta name="twitter:title" content="Tentang Hotel — Omah Svarna">
  <meta name="twitter:description" content="Profil, konsep hospitalitas, kisah desain arsitektur lengkung, nilai layanan, dan tim pengelola Omah Svarna.">
  <meta name="twitter:image" content="https://omahsvarna-demo.example/assets/images/01-lobby-arch-hero.webp">
  <meta name="theme-color" content="#1B242E">
  <link rel="icon" type="image/svg+xml" href="../favicon.svg">
```

**Potongan Kode Pengganti Lengkap (`KODE PENGGANTI`):**
```html
  <title>Tentang Hotel — Hotel Anda</title>
  <meta name="description" content="Profil, konsep hospitalitas, kisah desain arsitektur lengkung, nilai layanan, dan tim pengelola Hotel Anda.">
  <meta name="robots" content="index, follow">
  <link rel="canonical" href="https://www.namahotelanda.com/pages/tentang.html">
  <meta property="og:type" content="website">
  <meta property="og:site_name" content="Hotel Anda">
  <meta property="og:locale" content="id_ID">
  <meta property="og:title" content="Tentang Hotel — Hotel Anda">
  <meta property="og:description" content="Profil, konsep hospitalitas, kisah desain arsitektur lengkung, nilai layanan, dan tim pengelola Hotel Anda.">
  <meta property="og:url" content="https://www.namahotelanda.com/pages/tentang.html">
  <meta property="og:image" content="https://www.namahotelanda.com/assets/images/01-lobby-arch-hero.webp">
  <meta name="twitter:card" content="summary_large_image">
  <meta name="twitter:title" content="Tentang Hotel — Hotel Anda">
  <meta name="twitter:description" content="Profil, konsep hospitalitas, kisah desain arsitektur lengkung, nilai layanan, dan tim pengelola Hotel Anda.">
  <meta name="twitter:image" content="https://www.namahotelanda.com/assets/images/01-lobby-arch-hero.webp">
  <meta name="theme-color" content="#1B242E">
  <link rel="icon" type="image/svg+xml" href="../favicon.svg">
```

- **Yang BOLEH diubah:** Teks isi `<title>`, atribut `content` pada meta description/OG/Twitter, URL `https://www.namahotelanda.com`, nilai `og:site_name`, `theme-color`, dan path `favicon.svg` bila mengganti ikon.
- **Yang TIDAK BOLEH diubah:** Struktur nama atribut (`name`, `property`, `rel`, `href`, `content`), tag `<meta name="robots">` (biarkan `index, follow` agar tetap terindeks), dan urutan tag penutup `</title>`.
- **Langkah Pemeriksaan:** Buka `Omah_Svarna_WEBSITE/pages/tentang.html` di browser → tekan `Ctrl+U` (View Source) → pastikan `<title>`, `description`, `canonical`, dan `og:image` sudah menampilkan domain & nama hotel resmi Anda.

---

#### Heading Utama (`<h1>`)
- **Lokasi File:** `Omah_Svarna_WEBSITE/pages/tentang.html`
- **Penanda Pencarian (`Ctrl+F`):** `<h1 class="display-h1"`
- **Posisi Pemasangan:** Di dalam bagian hero utama `<main id="mainContent">` (hanya ada tepat 1 `<h1>` per halaman).

**Potongan Kode HTML/File Asli (`KODE SAAT INI`):**
```html
<h1 class="display-h1" data-i18n="about.h1">Tentang Omah Svarna</h1>
```

**Potongan Kode Pengganti Lengkap (`KODE PENGGANTI`):**
```html
<h1 class="display-h1" data-i18n="about.h1">Judul Utama Resmi — Hotel Anda (tentang.html)</h1>
```

- **Yang BOLEH diubah:** Teks di antara `<h1>` dan `</h1>` (jangan lupa samakan teks di `assets/js/translations.js` jika memakai tombol ID/EN).
- **Yang TIDAK BOLEH diubah:** Class `display-h1`, atribut `data-i18n`, atau menambah tag `<h1>` kedua di halaman yang sama.
- **Langkah Pemeriksaan:** Pastikan setiap halaman hanya memiliki tepat satu `<h1>` dan tampil proporsional di desktop, tablet, dan HP.

---

#### Contoh Tag Gambar & Atribut `alt` SEO
- **Lokasi File:** `Omah_Svarna_WEBSITE/pages/tentang.html`
- **Penanda Pencarian (`Ctrl+F`):** `../assets/images/02-resepsi-travertine.webp`
- **Posisi Pemasangan:** Di dalam bingkai foto `.arch-frame` atau `.bp-frame` pada `<main>`.

**Potongan Kode HTML/File Asli (`KODE SAAT INI`):**
```html
<img src="../assets/images/02-resepsi-travertine.webp" alt="Meja resepsi batu travertine Omah Svarna" loading="lazy">
```

**Potongan Kode Pengganti Lengkap (`KODE PENGGANTI`):**
```html
<img src="../assets/images/02-resepsi-travertine.webp" alt="Foto resmi Hotel Anda — deskripsi singkat" loading="lazy">
```

- **Yang BOLEH diubah:** Isi teks atribut `alt` agar mendeskripsikan foto asli properti Anda secara akurat; path file jika Anda mengubah nama file foto.
- **Yang TIDAK BOLEH diubah:** Struktur relative path `assets/images/` (untuk `index.html`) atau `../assets/images/` (untuk file di dalam `pages/`).
- **Langkah Pemeriksaan:** Pastikan gambar tampil tajam (tidak pecah/404) dan muncul pada DevTools tab Network dengan status `200 OK`.

---

### 1.3 `pages/tipe-kamar.html` (folder `Omah_Svarna_WEBSITE/pages/`)

#### Blok Meta SEO, Canonical, Open Graph, Twitter Card & Favicon
- **Lokasi File:** `Omah_Svarna_WEBSITE/pages/tipe-kamar.html`
- **Penanda Pencarian (`Ctrl+F`):** `<title>`
- **Posisi Pemasangan:** Di dalam elemen `<head>`, tepat setelah `<meta name="viewport" ...>` dan sebelum tag Google Fonts `<link rel="preconnect" ...>`.

**Potongan Kode HTML/File Asli (`KODE SAAT INI`):**
```html
  <title>Tipe Kamar — Omah Svarna</title>
  <meta name="description" content="Daftar kategori kamar Omah Svarna mulai dari Deluxe Twin, Svarna King Suite, hingga Executive Corner lengkap dengan ukuran dan kapasitas.">
  <meta name="robots" content="index, follow">
  <link rel="canonical" href="https://omahsvarna-demo.example/pages/tipe-kamar.html">
  <meta property="og:type" content="website">
  <meta property="og:site_name" content="Omah Svarna">
  <meta property="og:locale" content="id_ID">
  <meta property="og:title" content="Tipe Kamar — Omah Svarna">
  <meta property="og:description" content="Daftar kategori kamar Omah Svarna mulai dari Deluxe Twin, Svarna King Suite, hingga Executive Corner lengkap dengan ukuran dan kapasitas.">
  <meta property="og:url" content="https://omahsvarna-demo.example/pages/tipe-kamar.html">
  <meta property="og:image" content="https://omahsvarna-demo.example/assets/images/01-lobby-arch-hero.webp">
  <meta name="twitter:card" content="summary_large_image">
  <meta name="twitter:title" content="Tipe Kamar — Omah Svarna">
  <meta name="twitter:description" content="Daftar kategori kamar Omah Svarna mulai dari Deluxe Twin, Svarna King Suite, hingga Executive Corner lengkap dengan ukuran dan kapasitas.">
  <meta name="twitter:image" content="https://omahsvarna-demo.example/assets/images/01-lobby-arch-hero.webp">
  <meta name="theme-color" content="#1B242E">
  <link rel="icon" type="image/svg+xml" href="../favicon.svg">
```

**Potongan Kode Pengganti Lengkap (`KODE PENGGANTI`):**
```html
  <title>Tipe Kamar — Hotel Anda</title>
  <meta name="description" content="Daftar kategori kamar Hotel Anda mulai dari Deluxe Twin, Svarna King Suite, hingga Executive Corner lengkap dengan ukuran dan kapasitas.">
  <meta name="robots" content="index, follow">
  <link rel="canonical" href="https://www.namahotelanda.com/pages/tipe-kamar.html">
  <meta property="og:type" content="website">
  <meta property="og:site_name" content="Hotel Anda">
  <meta property="og:locale" content="id_ID">
  <meta property="og:title" content="Tipe Kamar — Hotel Anda">
  <meta property="og:description" content="Daftar kategori kamar Hotel Anda mulai dari Deluxe Twin, Svarna King Suite, hingga Executive Corner lengkap dengan ukuran dan kapasitas.">
  <meta property="og:url" content="https://www.namahotelanda.com/pages/tipe-kamar.html">
  <meta property="og:image" content="https://www.namahotelanda.com/assets/images/01-lobby-arch-hero.webp">
  <meta name="twitter:card" content="summary_large_image">
  <meta name="twitter:title" content="Tipe Kamar — Hotel Anda">
  <meta name="twitter:description" content="Daftar kategori kamar Hotel Anda mulai dari Deluxe Twin, Svarna King Suite, hingga Executive Corner lengkap dengan ukuran dan kapasitas.">
  <meta name="twitter:image" content="https://www.namahotelanda.com/assets/images/01-lobby-arch-hero.webp">
  <meta name="theme-color" content="#1B242E">
  <link rel="icon" type="image/svg+xml" href="../favicon.svg">
```

- **Yang BOLEH diubah:** Teks isi `<title>`, atribut `content` pada meta description/OG/Twitter, URL `https://www.namahotelanda.com`, nilai `og:site_name`, `theme-color`, dan path `favicon.svg` bila mengganti ikon.
- **Yang TIDAK BOLEH diubah:** Struktur nama atribut (`name`, `property`, `rel`, `href`, `content`), tag `<meta name="robots">` (biarkan `index, follow` agar tetap terindeks), dan urutan tag penutup `</title>`.
- **Langkah Pemeriksaan:** Buka `Omah_Svarna_WEBSITE/pages/tipe-kamar.html` di browser → tekan `Ctrl+U` (View Source) → pastikan `<title>`, `description`, `canonical`, dan `og:image` sudah menampilkan domain & nama hotel resmi Anda.

---

#### Heading Utama (`<h1>`)
- **Lokasi File:** `Omah_Svarna_WEBSITE/pages/tipe-kamar.html`
- **Penanda Pencarian (`Ctrl+F`):** `<h1 class="display-h1"`
- **Posisi Pemasangan:** Di dalam bagian hero utama `<main id="mainContent">` (hanya ada tepat 1 `<h1>` per halaman).

**Potongan Kode HTML/File Asli (`KODE SAAT INI`):**
```html
<h1 class="display-h1" data-i18n="tipe.h1">Tipe Kamar Omah Svarna</h1>
```

**Potongan Kode Pengganti Lengkap (`KODE PENGGANTI`):**
```html
<h1 class="display-h1" data-i18n="tipe.h1">Judul Utama Resmi — Hotel Anda (tipe-kamar.html)</h1>
```

- **Yang BOLEH diubah:** Teks di antara `<h1>` dan `</h1>` (jangan lupa samakan teks di `assets/js/translations.js` jika memakai tombol ID/EN).
- **Yang TIDAK BOLEH diubah:** Class `display-h1`, atribut `data-i18n`, atau menambah tag `<h1>` kedua di halaman yang sama.
- **Langkah Pemeriksaan:** Pastikan setiap halaman hanya memiliki tepat satu `<h1>` dan tampil proporsional di desktop, tablet, dan HP.

---

#### Contoh Tag Gambar & Atribut `alt` SEO
- **Lokasi File:** `Omah_Svarna_WEBSITE/pages/tipe-kamar.html`
- **Penanda Pencarian (`Ctrl+F`):** `../assets/images/08-kamar-deluxe-twin.webp`
- **Posisi Pemasangan:** Di dalam bingkai foto `.arch-frame` atau `.bp-frame` pada `<main>`.

**Potongan Kode HTML/File Asli (`KODE SAAT INI`):**
```html
<img src="../assets/images/08-kamar-deluxe-twin.webp" alt="Deluxe Twin" loading="lazy">
```

**Potongan Kode Pengganti Lengkap (`KODE PENGGANTI`):**
```html
<img src="../assets/images/08-kamar-deluxe-twin.webp" alt="Foto resmi Hotel Anda — deskripsi singkat" loading="lazy">
```

- **Yang BOLEH diubah:** Isi teks atribut `alt` agar mendeskripsikan foto asli properti Anda secara akurat; path file jika Anda mengubah nama file foto.
- **Yang TIDAK BOLEH diubah:** Struktur relative path `assets/images/` (untuk `index.html`) atau `../assets/images/` (untuk file di dalam `pages/`).
- **Langkah Pemeriksaan:** Pastikan gambar tampil tajam (tidak pecah/404) dan muncul pada DevTools tab Network dengan status `200 OK`.

---

### 1.4 `pages/detail-kamar.html` (folder `Omah_Svarna_WEBSITE/pages/`)

#### Blok Meta SEO, Canonical, Open Graph, Twitter Card & Favicon
- **Lokasi File:** `Omah_Svarna_WEBSITE/pages/detail-kamar.html`
- **Penanda Pencarian (`Ctrl+F`):** `<title>`
- **Posisi Pemasangan:** Di dalam elemen `<head>`, tepat setelah `<meta name="viewport" ...>` dan sebelum tag Google Fonts `<link rel="preconnect" ...>`.

**Potongan Kode HTML/File Asli (`KODE SAAT INI`):**
```html
  <title>Detail Kamar — Omah Svarna</title>
  <meta name="description" content="Spesifikasi lengkap, konfigurasi tempat tidur, fasilitas dalam kamar, kebijakan, serta tarif contoh tiap tipe kamar Omah Svarna.">
  <meta name="robots" content="index, follow">
  <link rel="canonical" href="https://omahsvarna-demo.example/pages/detail-kamar.html">
  <meta property="og:type" content="website">
  <meta property="og:site_name" content="Omah Svarna">
  <meta property="og:locale" content="id_ID">
  <meta property="og:title" content="Detail Kamar — Omah Svarna">
  <meta property="og:description" content="Spesifikasi lengkap, konfigurasi tempat tidur, fasilitas dalam kamar, kebijakan, serta tarif contoh tiap tipe kamar Omah Svarna.">
  <meta property="og:url" content="https://omahsvarna-demo.example/pages/detail-kamar.html">
  <meta property="og:image" content="https://omahsvarna-demo.example/assets/images/01-lobby-arch-hero.webp">
  <meta name="twitter:card" content="summary_large_image">
  <meta name="twitter:title" content="Detail Kamar — Omah Svarna">
  <meta name="twitter:description" content="Spesifikasi lengkap, konfigurasi tempat tidur, fasilitas dalam kamar, kebijakan, serta tarif contoh tiap tipe kamar Omah Svarna.">
  <meta name="twitter:image" content="https://omahsvarna-demo.example/assets/images/01-lobby-arch-hero.webp">
  <meta name="theme-color" content="#1B242E">
  <link rel="icon" type="image/svg+xml" href="../favicon.svg">
```

**Potongan Kode Pengganti Lengkap (`KODE PENGGANTI`):**
```html
  <title>Detail Kamar — Hotel Anda</title>
  <meta name="description" content="Spesifikasi lengkap, konfigurasi tempat tidur, fasilitas dalam kamar, kebijakan, serta tarif contoh tiap tipe kamar Hotel Anda.">
  <meta name="robots" content="index, follow">
  <link rel="canonical" href="https://www.namahotelanda.com/pages/detail-kamar.html">
  <meta property="og:type" content="website">
  <meta property="og:site_name" content="Hotel Anda">
  <meta property="og:locale" content="id_ID">
  <meta property="og:title" content="Detail Kamar — Hotel Anda">
  <meta property="og:description" content="Spesifikasi lengkap, konfigurasi tempat tidur, fasilitas dalam kamar, kebijakan, serta tarif contoh tiap tipe kamar Hotel Anda.">
  <meta property="og:url" content="https://www.namahotelanda.com/pages/detail-kamar.html">
  <meta property="og:image" content="https://www.namahotelanda.com/assets/images/01-lobby-arch-hero.webp">
  <meta name="twitter:card" content="summary_large_image">
  <meta name="twitter:title" content="Detail Kamar — Hotel Anda">
  <meta name="twitter:description" content="Spesifikasi lengkap, konfigurasi tempat tidur, fasilitas dalam kamar, kebijakan, serta tarif contoh tiap tipe kamar Hotel Anda.">
  <meta name="twitter:image" content="https://www.namahotelanda.com/assets/images/01-lobby-arch-hero.webp">
  <meta name="theme-color" content="#1B242E">
  <link rel="icon" type="image/svg+xml" href="../favicon.svg">
```

- **Yang BOLEH diubah:** Teks isi `<title>`, atribut `content` pada meta description/OG/Twitter, URL `https://www.namahotelanda.com`, nilai `og:site_name`, `theme-color`, dan path `favicon.svg` bila mengganti ikon.
- **Yang TIDAK BOLEH diubah:** Struktur nama atribut (`name`, `property`, `rel`, `href`, `content`), tag `<meta name="robots">` (biarkan `index, follow` agar tetap terindeks), dan urutan tag penutup `</title>`.
- **Langkah Pemeriksaan:** Buka `Omah_Svarna_WEBSITE/pages/detail-kamar.html` di browser → tekan `Ctrl+U` (View Source) → pastikan `<title>`, `description`, `canonical`, dan `og:image` sudah menampilkan domain & nama hotel resmi Anda.

---

#### Heading Utama (`<h1>`)
- **Lokasi File:** `Omah_Svarna_WEBSITE/pages/detail-kamar.html`
- **Penanda Pencarian (`Ctrl+F`):** `<h1 class="display-h1"`
- **Posisi Pemasangan:** Di dalam bagian hero utama `<main id="mainContent">` (hanya ada tepat 1 `<h1>` per halaman).

**Potongan Kode HTML/File Asli (`KODE SAAT INI`):**
```html
<h1 class="display-h1" data-i18n="det.h1">Detail Kamar</h1>
```

**Potongan Kode Pengganti Lengkap (`KODE PENGGANTI`):**
```html
<h1 class="display-h1" data-i18n="det.h1">Judul Utama Resmi — Hotel Anda (detail-kamar.html)</h1>
```

- **Yang BOLEH diubah:** Teks di antara `<h1>` dan `</h1>` (jangan lupa samakan teks di `assets/js/translations.js` jika memakai tombol ID/EN).
- **Yang TIDAK BOLEH diubah:** Class `display-h1`, atribut `data-i18n`, atau menambah tag `<h1>` kedua di halaman yang sama.
- **Langkah Pemeriksaan:** Pastikan setiap halaman hanya memiliki tepat satu `<h1>` dan tampil proporsional di desktop, tablet, dan HP.

---

#### Contoh Tag Gambar & Atribut `alt` SEO
- **Lokasi File:** `Omah_Svarna_WEBSITE/pages/detail-kamar.html`
- **Penanda Pencarian (`Ctrl+F`):** `../assets/images/06-headboard-arch-suite.webp`
- **Posisi Pemasangan:** Di dalam bingkai foto `.arch-frame` atau `.bp-frame` pada `<main>`.

**Potongan Kode HTML/File Asli (`KODE SAAT INI`):**
```html
<img src="../assets/images/06-headboard-arch-suite.webp" alt="Relung lengkung slate Svarna King Suite" loading="lazy">
```

**Potongan Kode Pengganti Lengkap (`KODE PENGGANTI`):**
```html
<img src="../assets/images/06-headboard-arch-suite.webp" alt="Foto resmi Hotel Anda — deskripsi singkat" loading="lazy">
```

- **Yang BOLEH diubah:** Isi teks atribut `alt` agar mendeskripsikan foto asli properti Anda secara akurat; path file jika Anda mengubah nama file foto.
- **Yang TIDAK BOLEH diubah:** Struktur relative path `assets/images/` (untuk `index.html`) atau `../assets/images/` (untuk file di dalam `pages/`).
- **Langkah Pemeriksaan:** Pastikan gambar tampil tajam (tidak pecah/404) dan muncul pada DevTools tab Network dengan status `200 OK`.

---

### 1.5 `pages/fasilitas.html` (folder `Omah_Svarna_WEBSITE/pages/`)

#### Blok Meta SEO, Canonical, Open Graph, Twitter Card & Favicon
- **Lokasi File:** `Omah_Svarna_WEBSITE/pages/fasilitas.html`
- **Penanda Pencarian (`Ctrl+F`):** `<title>`
- **Posisi Pemasangan:** Di dalam elemen `<head>`, tepat setelah `<meta name="viewport" ...>` dan sebelum tag Google Fonts `<link rel="preconnect" ...>`.

**Potongan Kode HTML/File Asli (`KODE SAAT INI`):**
```html
  <title>Fasilitas Hotel — Omah Svarna</title>
  <meta name="description" content="Jelajahi kolam renang infinity rooftop, area wellness, restoran, espresso bar, ruang rapat kaca, dan parkir terpadu di Omah Svarna.">
  <meta name="robots" content="index, follow">
  <link rel="canonical" href="https://omahsvarna-demo.example/pages/fasilitas.html">
  <meta property="og:type" content="website">
  <meta property="og:site_name" content="Omah Svarna">
  <meta property="og:locale" content="id_ID">
  <meta property="og:title" content="Fasilitas Hotel — Omah Svarna">
  <meta property="og:description" content="Jelajahi kolam renang infinity rooftop, area wellness, restoran, espresso bar, ruang rapat kaca, dan parkir terpadu di Omah Svarna.">
  <meta property="og:url" content="https://omahsvarna-demo.example/pages/fasilitas.html">
  <meta property="og:image" content="https://omahsvarna-demo.example/assets/images/01-lobby-arch-hero.webp">
  <meta name="twitter:card" content="summary_large_image">
  <meta name="twitter:title" content="Fasilitas Hotel — Omah Svarna">
  <meta name="twitter:description" content="Jelajahi kolam renang infinity rooftop, area wellness, restoran, espresso bar, ruang rapat kaca, dan parkir terpadu di Omah Svarna.">
  <meta name="twitter:image" content="https://omahsvarna-demo.example/assets/images/01-lobby-arch-hero.webp">
  <meta name="theme-color" content="#1B242E">
  <link rel="icon" type="image/svg+xml" href="../favicon.svg">
```

**Potongan Kode Pengganti Lengkap (`KODE PENGGANTI`):**
```html
  <title>Fasilitas Hotel — Hotel Anda</title>
  <meta name="description" content="Jelajahi kolam renang infinity rooftop, area wellness, restoran, espresso bar, ruang rapat kaca, dan parkir terpadu di Hotel Anda.">
  <meta name="robots" content="index, follow">
  <link rel="canonical" href="https://www.namahotelanda.com/pages/fasilitas.html">
  <meta property="og:type" content="website">
  <meta property="og:site_name" content="Hotel Anda">
  <meta property="og:locale" content="id_ID">
  <meta property="og:title" content="Fasilitas Hotel — Hotel Anda">
  <meta property="og:description" content="Jelajahi kolam renang infinity rooftop, area wellness, restoran, espresso bar, ruang rapat kaca, dan parkir terpadu di Hotel Anda.">
  <meta property="og:url" content="https://www.namahotelanda.com/pages/fasilitas.html">
  <meta property="og:image" content="https://www.namahotelanda.com/assets/images/01-lobby-arch-hero.webp">
  <meta name="twitter:card" content="summary_large_image">
  <meta name="twitter:title" content="Fasilitas Hotel — Hotel Anda">
  <meta name="twitter:description" content="Jelajahi kolam renang infinity rooftop, area wellness, restoran, espresso bar, ruang rapat kaca, dan parkir terpadu di Hotel Anda.">
  <meta name="twitter:image" content="https://www.namahotelanda.com/assets/images/01-lobby-arch-hero.webp">
  <meta name="theme-color" content="#1B242E">
  <link rel="icon" type="image/svg+xml" href="../favicon.svg">
```

- **Yang BOLEH diubah:** Teks isi `<title>`, atribut `content` pada meta description/OG/Twitter, URL `https://www.namahotelanda.com`, nilai `og:site_name`, `theme-color`, dan path `favicon.svg` bila mengganti ikon.
- **Yang TIDAK BOLEH diubah:** Struktur nama atribut (`name`, `property`, `rel`, `href`, `content`), tag `<meta name="robots">` (biarkan `index, follow` agar tetap terindeks), dan urutan tag penutup `</title>`.
- **Langkah Pemeriksaan:** Buka `Omah_Svarna_WEBSITE/pages/fasilitas.html` di browser → tekan `Ctrl+U` (View Source) → pastikan `<title>`, `description`, `canonical`, dan `og:image` sudah menampilkan domain & nama hotel resmi Anda.

---

#### Heading Utama (`<h1>`)
- **Lokasi File:** `Omah_Svarna_WEBSITE/pages/fasilitas.html`
- **Penanda Pencarian (`Ctrl+F`):** `<h1 class="display-h1"`
- **Posisi Pemasangan:** Di dalam bagian hero utama `<main id="mainContent">` (hanya ada tepat 1 `<h1>` per halaman).

**Potongan Kode HTML/File Asli (`KODE SAAT INI`):**
```html
<h1 class="display-h1" data-i18n="fac.h1">Fasilitas &amp; Ruang Publik</h1>
```

**Potongan Kode Pengganti Lengkap (`KODE PENGGANTI`):**
```html
<h1 class="display-h1" data-i18n="fac.h1">Judul Utama Resmi — Hotel Anda (fasilitas.html)</h1>
```

- **Yang BOLEH diubah:** Teks di antara `<h1>` dan `</h1>` (jangan lupa samakan teks di `assets/js/translations.js` jika memakai tombol ID/EN).
- **Yang TIDAK BOLEH diubah:** Class `display-h1`, atribut `data-i18n`, atau menambah tag `<h1>` kedua di halaman yang sama.
- **Langkah Pemeriksaan:** Pastikan setiap halaman hanya memiliki tepat satu `<h1>` dan tampil proporsional di desktop, tablet, dan HP.

---

#### Contoh Tag Gambar & Atribut `alt` SEO
- **Lokasi File:** `Omah_Svarna_WEBSITE/pages/fasilitas.html`
- **Penanda Pencarian (`Ctrl+F`):** `../assets/images/11-kolam-rooftop-utama.webp`
- **Posisi Pemasangan:** Di dalam bingkai foto `.arch-frame` atau `.bp-frame` pada `<main>`.

**Potongan Kode HTML/File Asli (`KODE SAAT INI`):**
```html
<img src="../assets/images/11-kolam-rooftop-utama.webp" alt="Kolam renang rooftop" loading="lazy">
```

**Potongan Kode Pengganti Lengkap (`KODE PENGGANTI`):**
```html
<img src="../assets/images/11-kolam-rooftop-utama.webp" alt="Foto resmi Hotel Anda — deskripsi singkat" loading="lazy">
```

- **Yang BOLEH diubah:** Isi teks atribut `alt` agar mendeskripsikan foto asli properti Anda secara akurat; path file jika Anda mengubah nama file foto.
- **Yang TIDAK BOLEH diubah:** Struktur relative path `assets/images/` (untuk `index.html`) atau `../assets/images/` (untuk file di dalam `pages/`).
- **Langkah Pemeriksaan:** Pastikan gambar tampil tajam (tidak pecah/404) dan muncul pada DevTools tab Network dengan status `200 OK`.

---

### 1.6 `pages/restoran-dining.html` (folder `Omah_Svarna_WEBSITE/pages/`)

#### Blok Meta SEO, Canonical, Open Graph, Twitter Card & Favicon
- **Lokasi File:** `Omah_Svarna_WEBSITE/pages/restoran-dining.html`
- **Penanda Pencarian (`Ctrl+F`):** `<title>`
- **Posisi Pemasangan:** Di dalam elemen `<head>`, tepat setelah `<meta name="viewport" ...>` dan sebelum tag Google Fonts `<link rel="preconnect" ...>`.

**Potongan Kode HTML/File Asli (`KODE SAAT INI`):**
```html
  <title>Restoran & Dining — Omah Svarna</title>
  <meta name="description" content="Pengalaman bersantap di Svarna Kitchen & Espresso Bar, layanan kamar, jam operasional, serta daftar menu pilihan.">
  <meta name="robots" content="index, follow">
  <link rel="canonical" href="https://omahsvarna-demo.example/pages/restoran-dining.html">
  <meta property="og:type" content="website">
  <meta property="og:site_name" content="Omah Svarna">
  <meta property="og:locale" content="id_ID">
  <meta property="og:title" content="Restoran & Dining — Omah Svarna">
  <meta property="og:description" content="Pengalaman bersantap di Svarna Kitchen & Espresso Bar, layanan kamar, jam operasional, serta daftar menu pilihan.">
  <meta property="og:url" content="https://omahsvarna-demo.example/pages/restoran-dining.html">
  <meta property="og:image" content="https://omahsvarna-demo.example/assets/images/01-lobby-arch-hero.webp">
  <meta name="twitter:card" content="summary_large_image">
  <meta name="twitter:title" content="Restoran & Dining — Omah Svarna">
  <meta name="twitter:description" content="Pengalaman bersantap di Svarna Kitchen & Espresso Bar, layanan kamar, jam operasional, serta daftar menu pilihan.">
  <meta name="twitter:image" content="https://omahsvarna-demo.example/assets/images/01-lobby-arch-hero.webp">
  <meta name="theme-color" content="#1B242E">
  <link rel="icon" type="image/svg+xml" href="../favicon.svg">
```

**Potongan Kode Pengganti Lengkap (`KODE PENGGANTI`):**
```html
  <title>Restoran & Dining — Hotel Anda</title>
  <meta name="description" content="Pengalaman bersantap di Svarna Kitchen & Espresso Bar, layanan kamar, jam operasional, serta daftar menu pilihan.">
  <meta name="robots" content="index, follow">
  <link rel="canonical" href="https://www.namahotelanda.com/pages/restoran-dining.html">
  <meta property="og:type" content="website">
  <meta property="og:site_name" content="Hotel Anda">
  <meta property="og:locale" content="id_ID">
  <meta property="og:title" content="Restoran & Dining — Hotel Anda">
  <meta property="og:description" content="Pengalaman bersantap di Svarna Kitchen & Espresso Bar, layanan kamar, jam operasional, serta daftar menu pilihan.">
  <meta property="og:url" content="https://www.namahotelanda.com/pages/restoran-dining.html">
  <meta property="og:image" content="https://www.namahotelanda.com/assets/images/01-lobby-arch-hero.webp">
  <meta name="twitter:card" content="summary_large_image">
  <meta name="twitter:title" content="Restoran & Dining — Hotel Anda">
  <meta name="twitter:description" content="Pengalaman bersantap di Svarna Kitchen & Espresso Bar, layanan kamar, jam operasional, serta daftar menu pilihan.">
  <meta name="twitter:image" content="https://www.namahotelanda.com/assets/images/01-lobby-arch-hero.webp">
  <meta name="theme-color" content="#1B242E">
  <link rel="icon" type="image/svg+xml" href="../favicon.svg">
```

- **Yang BOLEH diubah:** Teks isi `<title>`, atribut `content` pada meta description/OG/Twitter, URL `https://www.namahotelanda.com`, nilai `og:site_name`, `theme-color`, dan path `favicon.svg` bila mengganti ikon.
- **Yang TIDAK BOLEH diubah:** Struktur nama atribut (`name`, `property`, `rel`, `href`, `content`), tag `<meta name="robots">` (biarkan `index, follow` agar tetap terindeks), dan urutan tag penutup `</title>`.
- **Langkah Pemeriksaan:** Buka `Omah_Svarna_WEBSITE/pages/restoran-dining.html` di browser → tekan `Ctrl+U` (View Source) → pastikan `<title>`, `description`, `canonical`, dan `og:image` sudah menampilkan domain & nama hotel resmi Anda.

---

#### Heading Utama (`<h1>`)
- **Lokasi File:** `Omah_Svarna_WEBSITE/pages/restoran-dining.html`
- **Penanda Pencarian (`Ctrl+F`):** `<h1 class="display-h1"`
- **Posisi Pemasangan:** Di dalam bagian hero utama `<main id="mainContent">` (hanya ada tepat 1 `<h1>` per halaman).

**Potongan Kode HTML/File Asli (`KODE SAAT INI`):**
```html
<h1 class="display-h1" data-i18n="din.h1">Restoran &amp; Espresso Bar</h1>
```

**Potongan Kode Pengganti Lengkap (`KODE PENGGANTI`):**
```html
<h1 class="display-h1" data-i18n="din.h1">Judul Utama Resmi — Hotel Anda (restoran-dining.html)</h1>
```

- **Yang BOLEH diubah:** Teks di antara `<h1>` dan `</h1>` (jangan lupa samakan teks di `assets/js/translations.js` jika memakai tombol ID/EN).
- **Yang TIDAK BOLEH diubah:** Class `display-h1`, atribut `data-i18n`, atau menambah tag `<h1>` kedua di halaman yang sama.
- **Langkah Pemeriksaan:** Pastikan setiap halaman hanya memiliki tepat satu `<h1>` dan tampil proporsional di desktop, tablet, dan HP.

---

#### Contoh Tag Gambar & Atribut `alt` SEO
- **Lokasi File:** `Omah_Svarna_WEBSITE/pages/restoran-dining.html`
- **Penanda Pencarian (`Ctrl+F`):** `../assets/images/16-espresso-pastry-bar.webp`
- **Posisi Pemasangan:** Di dalam bingkai foto `.arch-frame` atau `.bp-frame` pada `<main>`.

**Potongan Kode HTML/File Asli (`KODE SAAT INI`):**
```html
<img src="../assets/images/16-espresso-pastry-bar.webp" alt="Espresso bar dan pastry hangat di Omah Svarna" loading="lazy">
```

**Potongan Kode Pengganti Lengkap (`KODE PENGGANTI`):**
```html
<img src="../assets/images/16-espresso-pastry-bar.webp" alt="Foto resmi Hotel Anda — deskripsi singkat" loading="lazy">
```

- **Yang BOLEH diubah:** Isi teks atribut `alt` agar mendeskripsikan foto asli properti Anda secara akurat; path file jika Anda mengubah nama file foto.
- **Yang TIDAK BOLEH diubah:** Struktur relative path `assets/images/` (untuk `index.html`) atau `../assets/images/` (untuk file di dalam `pages/`).
- **Langkah Pemeriksaan:** Pastikan gambar tampil tajam (tidak pecah/404) dan muncul pada DevTools tab Network dengan status `200 OK`.

---

### 1.7 `pages/paket-menginap.html` (folder `Omah_Svarna_WEBSITE/pages/`)

#### Blok Meta SEO, Canonical, Open Graph, Twitter Card & Favicon
- **Lokasi File:** `Omah_Svarna_WEBSITE/pages/paket-menginap.html`
- **Penanda Pencarian (`Ctrl+F`):** `<title>`
- **Posisi Pemasangan:** Di dalam elemen `<head>`, tepat setelah `<meta name="viewport" ...>` dan sebelum tag Google Fonts `<link rel="preconnect" ...>`.

**Potongan Kode HTML/File Asli (`KODE SAAT INI`):**
```html
  <title>Paket Menginap — Omah Svarna</title>
  <meta name="description" content="Pilihan paket menginap bisnis, akhir pekan kota, dan long stay beserta benefit, periode berlaku, dan ketentuan.">
  <meta name="robots" content="index, follow">
  <link rel="canonical" href="https://omahsvarna-demo.example/pages/paket-menginap.html">
  <meta property="og:type" content="website">
  <meta property="og:site_name" content="Omah Svarna">
  <meta property="og:locale" content="id_ID">
  <meta property="og:title" content="Paket Menginap — Omah Svarna">
  <meta property="og:description" content="Pilihan paket menginap bisnis, akhir pekan kota, dan long stay beserta benefit, periode berlaku, dan ketentuan.">
  <meta property="og:url" content="https://omahsvarna-demo.example/pages/paket-menginap.html">
  <meta property="og:image" content="https://omahsvarna-demo.example/assets/images/01-lobby-arch-hero.webp">
  <meta name="twitter:card" content="summary_large_image">
  <meta name="twitter:title" content="Paket Menginap — Omah Svarna">
  <meta name="twitter:description" content="Pilihan paket menginap bisnis, akhir pekan kota, dan long stay beserta benefit, periode berlaku, dan ketentuan.">
  <meta name="twitter:image" content="https://omahsvarna-demo.example/assets/images/01-lobby-arch-hero.webp">
  <meta name="theme-color" content="#1B242E">
  <link rel="icon" type="image/svg+xml" href="../favicon.svg">
```

**Potongan Kode Pengganti Lengkap (`KODE PENGGANTI`):**
```html
  <title>Paket Menginap — Hotel Anda</title>
  <meta name="description" content="Pilihan paket menginap bisnis, akhir pekan kota, dan long stay beserta benefit, periode berlaku, dan ketentuan.">
  <meta name="robots" content="index, follow">
  <link rel="canonical" href="https://www.namahotelanda.com/pages/paket-menginap.html">
  <meta property="og:type" content="website">
  <meta property="og:site_name" content="Hotel Anda">
  <meta property="og:locale" content="id_ID">
  <meta property="og:title" content="Paket Menginap — Hotel Anda">
  <meta property="og:description" content="Pilihan paket menginap bisnis, akhir pekan kota, dan long stay beserta benefit, periode berlaku, dan ketentuan.">
  <meta property="og:url" content="https://www.namahotelanda.com/pages/paket-menginap.html">
  <meta property="og:image" content="https://www.namahotelanda.com/assets/images/01-lobby-arch-hero.webp">
  <meta name="twitter:card" content="summary_large_image">
  <meta name="twitter:title" content="Paket Menginap — Hotel Anda">
  <meta name="twitter:description" content="Pilihan paket menginap bisnis, akhir pekan kota, dan long stay beserta benefit, periode berlaku, dan ketentuan.">
  <meta name="twitter:image" content="https://www.namahotelanda.com/assets/images/01-lobby-arch-hero.webp">
  <meta name="theme-color" content="#1B242E">
  <link rel="icon" type="image/svg+xml" href="../favicon.svg">
```

- **Yang BOLEH diubah:** Teks isi `<title>`, atribut `content` pada meta description/OG/Twitter, URL `https://www.namahotelanda.com`, nilai `og:site_name`, `theme-color`, dan path `favicon.svg` bila mengganti ikon.
- **Yang TIDAK BOLEH diubah:** Struktur nama atribut (`name`, `property`, `rel`, `href`, `content`), tag `<meta name="robots">` (biarkan `index, follow` agar tetap terindeks), dan urutan tag penutup `</title>`.
- **Langkah Pemeriksaan:** Buka `Omah_Svarna_WEBSITE/pages/paket-menginap.html` di browser → tekan `Ctrl+U` (View Source) → pastikan `<title>`, `description`, `canonical`, dan `og:image` sudah menampilkan domain & nama hotel resmi Anda.

---

#### Heading Utama (`<h1>`)
- **Lokasi File:** `Omah_Svarna_WEBSITE/pages/paket-menginap.html`
- **Penanda Pencarian (`Ctrl+F`):** `<h1 class="display-h1"`
- **Posisi Pemasangan:** Di dalam bagian hero utama `<main id="mainContent">` (hanya ada tepat 1 `<h1>` per halaman).

**Potongan Kode HTML/File Asli (`KODE SAAT INI`):**
```html
<h1 class="display-h1" data-i18n="pkg.h1">Paket Menginap Terkurasi</h1>
```

**Potongan Kode Pengganti Lengkap (`KODE PENGGANTI`):**
```html
<h1 class="display-h1" data-i18n="pkg.h1">Judul Utama Resmi — Hotel Anda (paket-menginap.html)</h1>
```

- **Yang BOLEH diubah:** Teks di antara `<h1>` dan `</h1>` (jangan lupa samakan teks di `assets/js/translations.js` jika memakai tombol ID/EN).
- **Yang TIDAK BOLEH diubah:** Class `display-h1`, atribut `data-i18n`, atau menambah tag `<h1>` kedua di halaman yang sama.
- **Langkah Pemeriksaan:** Pastikan setiap halaman hanya memiliki tepat satu `<h1>` dan tampil proporsional di desktop, tablet, dan HP.

---

#### Contoh Tag Gambar & Atribut `alt` SEO
- **Lokasi File:** `Omah_Svarna_WEBSITE/pages/paket-menginap.html`
- **Penanda Pencarian (`Ctrl+F`):** `../assets/images/08-kamar-deluxe-twin.webp`
- **Posisi Pemasangan:** Di dalam bingkai foto `.arch-frame` atau `.bp-frame` pada `<main>`.

**Potongan Kode HTML/File Asli (`KODE SAAT INI`):**
```html
<img src="../assets/images/08-kamar-deluxe-twin.webp" alt="Business Transit" loading="lazy">
```

**Potongan Kode Pengganti Lengkap (`KODE PENGGANTI`):**
```html
<img src="../assets/images/08-kamar-deluxe-twin.webp" alt="Foto resmi Hotel Anda — deskripsi singkat" loading="lazy">
```

- **Yang BOLEH diubah:** Isi teks atribut `alt` agar mendeskripsikan foto asli properti Anda secara akurat; path file jika Anda mengubah nama file foto.
- **Yang TIDAK BOLEH diubah:** Struktur relative path `assets/images/` (untuk `index.html`) atau `../assets/images/` (untuk file di dalam `pages/`).
- **Langkah Pemeriksaan:** Pastikan gambar tampil tajam (tidak pecah/404) dan muncul pada DevTools tab Network dengan status `200 OK`.

---

### 1.8 `pages/pengalaman-aktivitas.html` (folder `Omah_Svarna_WEBSITE/pages/`)

#### Blok Meta SEO, Canonical, Open Graph, Twitter Card & Favicon
- **Lokasi File:** `Omah_Svarna_WEBSITE/pages/pengalaman-aktivitas.html`
- **Penanda Pencarian (`Ctrl+F`):** `<title>`
- **Posisi Pemasangan:** Di dalam elemen `<head>`, tepat setelah `<meta name="viewport" ...>` dan sebelum tag Google Fonts `<link rel="preconnect" ...>`.

**Potongan Kode HTML/File Asli (`KODE SAAT INI`):**
```html
  <title>Pengalaman & Aktivitas — Omah Svarna</title>
  <meta name="description" content="Aktivitas dalam hotel, pengalaman tamu, destinasi sekitar hotel, serta layanan tambahan selama menginap di Omah Svarna.">
  <meta name="robots" content="index, follow">
  <link rel="canonical" href="https://omahsvarna-demo.example/pages/pengalaman-aktivitas.html">
  <meta property="og:type" content="website">
  <meta property="og:site_name" content="Omah Svarna">
  <meta property="og:locale" content="id_ID">
  <meta property="og:title" content="Pengalaman & Aktivitas — Omah Svarna">
  <meta property="og:description" content="Aktivitas dalam hotel, pengalaman tamu, destinasi sekitar hotel, serta layanan tambahan selama menginap di Omah Svarna.">
  <meta property="og:url" content="https://omahsvarna-demo.example/pages/pengalaman-aktivitas.html">
  <meta property="og:image" content="https://omahsvarna-demo.example/assets/images/01-lobby-arch-hero.webp">
  <meta name="twitter:card" content="summary_large_image">
  <meta name="twitter:title" content="Pengalaman & Aktivitas — Omah Svarna">
  <meta name="twitter:description" content="Aktivitas dalam hotel, pengalaman tamu, destinasi sekitar hotel, serta layanan tambahan selama menginap di Omah Svarna.">
  <meta name="twitter:image" content="https://omahsvarna-demo.example/assets/images/01-lobby-arch-hero.webp">
  <meta name="theme-color" content="#1B242E">
  <link rel="icon" type="image/svg+xml" href="../favicon.svg">
```

**Potongan Kode Pengganti Lengkap (`KODE PENGGANTI`):**
```html
  <title>Pengalaman & Aktivitas — Hotel Anda</title>
  <meta name="description" content="Aktivitas dalam hotel, pengalaman tamu, destinasi sekitar hotel, serta layanan tambahan selama menginap di Hotel Anda.">
  <meta name="robots" content="index, follow">
  <link rel="canonical" href="https://www.namahotelanda.com/pages/pengalaman-aktivitas.html">
  <meta property="og:type" content="website">
  <meta property="og:site_name" content="Hotel Anda">
  <meta property="og:locale" content="id_ID">
  <meta property="og:title" content="Pengalaman & Aktivitas — Hotel Anda">
  <meta property="og:description" content="Aktivitas dalam hotel, pengalaman tamu, destinasi sekitar hotel, serta layanan tambahan selama menginap di Hotel Anda.">
  <meta property="og:url" content="https://www.namahotelanda.com/pages/pengalaman-aktivitas.html">
  <meta property="og:image" content="https://www.namahotelanda.com/assets/images/01-lobby-arch-hero.webp">
  <meta name="twitter:card" content="summary_large_image">
  <meta name="twitter:title" content="Pengalaman & Aktivitas — Hotel Anda">
  <meta name="twitter:description" content="Aktivitas dalam hotel, pengalaman tamu, destinasi sekitar hotel, serta layanan tambahan selama menginap di Hotel Anda.">
  <meta name="twitter:image" content="https://www.namahotelanda.com/assets/images/01-lobby-arch-hero.webp">
  <meta name="theme-color" content="#1B242E">
  <link rel="icon" type="image/svg+xml" href="../favicon.svg">
```

- **Yang BOLEH diubah:** Teks isi `<title>`, atribut `content` pada meta description/OG/Twitter, URL `https://www.namahotelanda.com`, nilai `og:site_name`, `theme-color`, dan path `favicon.svg` bila mengganti ikon.
- **Yang TIDAK BOLEH diubah:** Struktur nama atribut (`name`, `property`, `rel`, `href`, `content`), tag `<meta name="robots">` (biarkan `index, follow` agar tetap terindeks), dan urutan tag penutup `</title>`.
- **Langkah Pemeriksaan:** Buka `Omah_Svarna_WEBSITE/pages/pengalaman-aktivitas.html` di browser → tekan `Ctrl+U` (View Source) → pastikan `<title>`, `description`, `canonical`, dan `og:image` sudah menampilkan domain & nama hotel resmi Anda.

---

#### Heading Utama (`<h1>`)
- **Lokasi File:** `Omah_Svarna_WEBSITE/pages/pengalaman-aktivitas.html`
- **Penanda Pencarian (`Ctrl+F`):** `<h1 class="display-h1"`
- **Posisi Pemasangan:** Di dalam bagian hero utama `<main id="mainContent">` (hanya ada tepat 1 `<h1>` per halaman).

**Potongan Kode HTML/File Asli (`KODE SAAT INI`):**
```html
<h1 class="display-h1" data-i18n="act.h1">Pengalaman &amp; Aktivitas</h1>
```

**Potongan Kode Pengganti Lengkap (`KODE PENGGANTI`):**
```html
<h1 class="display-h1" data-i18n="act.h1">Judul Utama Resmi — Hotel Anda (pengalaman-aktivitas.html)</h1>
```

- **Yang BOLEH diubah:** Teks di antara `<h1>` dan `</h1>` (jangan lupa samakan teks di `assets/js/translations.js` jika memakai tombol ID/EN).
- **Yang TIDAK BOLEH diubah:** Class `display-h1`, atribut `data-i18n`, atau menambah tag `<h1>` kedua di halaman yang sama.
- **Langkah Pemeriksaan:** Pastikan setiap halaman hanya memiliki tepat satu `<h1>` dan tampil proporsional di desktop, tablet, dan HP.

---

#### Contoh Tag Gambar & Atribut `alt` SEO
- **Lokasi File:** `Omah_Svarna_WEBSITE/pages/pengalaman-aktivitas.html`
- **Penanda Pencarian (`Ctrl+F`):** `../assets/images/12-lounger-dek-kolam.webp`
- **Posisi Pemasangan:** Di dalam bingkai foto `.arch-frame` atau `.bp-frame` pada `<main>`.

**Potongan Kode HTML/File Asli (`KODE SAAT INI`):**
```html
<img src="../assets/images/12-lounger-dek-kolam.webp" alt="Morning Lap Swim" loading="lazy">
```

**Potongan Kode Pengganti Lengkap (`KODE PENGGANTI`):**
```html
<img src="../assets/images/12-lounger-dek-kolam.webp" alt="Foto resmi Hotel Anda — deskripsi singkat" loading="lazy">
```

- **Yang BOLEH diubah:** Isi teks atribut `alt` agar mendeskripsikan foto asli properti Anda secara akurat; path file jika Anda mengubah nama file foto.
- **Yang TIDAK BOLEH diubah:** Struktur relative path `assets/images/` (untuk `index.html`) atau `../assets/images/` (untuk file di dalam `pages/`).
- **Langkah Pemeriksaan:** Pastikan gambar tampil tajam (tidak pecah/404) dan muncul pada DevTools tab Network dengan status `200 OK`.

---

### 1.9 `pages/galeri-properti.html` (folder `Omah_Svarna_WEBSITE/pages/`)

#### Blok Meta SEO, Canonical, Open Graph, Twitter Card & Favicon
- **Lokasi File:** `Omah_Svarna_WEBSITE/pages/galeri-properti.html`
- **Penanda Pencarian (`Ctrl+F`):** `<title>`
- **Posisi Pemasangan:** Di dalam elemen `<head>`, tepat setelah `<meta name="viewport" ...>` dan sebelum tag Google Fonts `<link rel="preconnect" ...>`.

**Potongan Kode HTML/File Asli (`KODE SAAT INI`):**
```html
  <title>Galeri Properti — Omah Svarna</title>
  <meta name="description" content="18 dokumentasi visual resmi hotel Omah Svarna mencakup lobi lengkung, kamar suite & twin, kolam rooftop, restoran, dan ruang rapat.">
  <meta name="robots" content="index, follow">
  <link rel="canonical" href="https://omahsvarna-demo.example/pages/galeri-properti.html">
  <meta property="og:type" content="website">
  <meta property="og:site_name" content="Omah Svarna">
  <meta property="og:locale" content="id_ID">
  <meta property="og:title" content="Galeri Properti — Omah Svarna">
  <meta property="og:description" content="18 dokumentasi visual resmi hotel Omah Svarna mencakup lobi lengkung, kamar suite & twin, kolam rooftop, restoran, dan ruang rapat.">
  <meta property="og:url" content="https://omahsvarna-demo.example/pages/galeri-properti.html">
  <meta property="og:image" content="https://omahsvarna-demo.example/assets/images/01-lobby-arch-hero.webp">
  <meta name="twitter:card" content="summary_large_image">
  <meta name="twitter:title" content="Galeri Properti — Omah Svarna">
  <meta name="twitter:description" content="18 dokumentasi visual resmi hotel Omah Svarna mencakup lobi lengkung, kamar suite & twin, kolam rooftop, restoran, dan ruang rapat.">
  <meta name="twitter:image" content="https://omahsvarna-demo.example/assets/images/01-lobby-arch-hero.webp">
  <meta name="theme-color" content="#1B242E">
  <link rel="icon" type="image/svg+xml" href="../favicon.svg">
```

**Potongan Kode Pengganti Lengkap (`KODE PENGGANTI`):**
```html
  <title>Galeri Properti — Hotel Anda</title>
  <meta name="description" content="18 dokumentasi visual resmi hotel Hotel Anda mencakup lobi lengkung, kamar suite & twin, kolam rooftop, restoran, dan ruang rapat.">
  <meta name="robots" content="index, follow">
  <link rel="canonical" href="https://www.namahotelanda.com/pages/galeri-properti.html">
  <meta property="og:type" content="website">
  <meta property="og:site_name" content="Hotel Anda">
  <meta property="og:locale" content="id_ID">
  <meta property="og:title" content="Galeri Properti — Hotel Anda">
  <meta property="og:description" content="18 dokumentasi visual resmi hotel Hotel Anda mencakup lobi lengkung, kamar suite & twin, kolam rooftop, restoran, dan ruang rapat.">
  <meta property="og:url" content="https://www.namahotelanda.com/pages/galeri-properti.html">
  <meta property="og:image" content="https://www.namahotelanda.com/assets/images/01-lobby-arch-hero.webp">
  <meta name="twitter:card" content="summary_large_image">
  <meta name="twitter:title" content="Galeri Properti — Hotel Anda">
  <meta name="twitter:description" content="18 dokumentasi visual resmi hotel Hotel Anda mencakup lobi lengkung, kamar suite & twin, kolam rooftop, restoran, dan ruang rapat.">
  <meta name="twitter:image" content="https://www.namahotelanda.com/assets/images/01-lobby-arch-hero.webp">
  <meta name="theme-color" content="#1B242E">
  <link rel="icon" type="image/svg+xml" href="../favicon.svg">
```

- **Yang BOLEH diubah:** Teks isi `<title>`, atribut `content` pada meta description/OG/Twitter, URL `https://www.namahotelanda.com`, nilai `og:site_name`, `theme-color`, dan path `favicon.svg` bila mengganti ikon.
- **Yang TIDAK BOLEH diubah:** Struktur nama atribut (`name`, `property`, `rel`, `href`, `content`), tag `<meta name="robots">` (biarkan `index, follow` agar tetap terindeks), dan urutan tag penutup `</title>`.
- **Langkah Pemeriksaan:** Buka `Omah_Svarna_WEBSITE/pages/galeri-properti.html` di browser → tekan `Ctrl+U` (View Source) → pastikan `<title>`, `description`, `canonical`, dan `og:image` sudah menampilkan domain & nama hotel resmi Anda.

---

#### Heading Utama (`<h1>`)
- **Lokasi File:** `Omah_Svarna_WEBSITE/pages/galeri-properti.html`
- **Penanda Pencarian (`Ctrl+F`):** `<h1 class="display-h1"`
- **Posisi Pemasangan:** Di dalam bagian hero utama `<main id="mainContent">` (hanya ada tepat 1 `<h1>` per halaman).

**Potongan Kode HTML/File Asli (`KODE SAAT INI`):**
```html
<h1 class="display-h1" data-i18n="gal.h1">Galeri Properti (18 Foto)</h1>
```

**Potongan Kode Pengganti Lengkap (`KODE PENGGANTI`):**
```html
<h1 class="display-h1" data-i18n="gal.h1">Judul Utama Resmi — Hotel Anda (galeri-properti.html)</h1>
```

- **Yang BOLEH diubah:** Teks di antara `<h1>` dan `</h1>` (jangan lupa samakan teks di `assets/js/translations.js` jika memakai tombol ID/EN).
- **Yang TIDAK BOLEH diubah:** Class `display-h1`, atribut `data-i18n`, atau menambah tag `<h1>` kedua di halaman yang sama.
- **Langkah Pemeriksaan:** Pastikan setiap halaman hanya memiliki tepat satu `<h1>` dan tampil proporsional di desktop, tablet, dan HP.

---

#### Contoh Tag Gambar & Atribut `alt` SEO
- **Lokasi File:** `Omah_Svarna_WEBSITE/pages/galeri-properti.html`
- **Penanda Pencarian (`Ctrl+F`):** `../assets/images/01-lobby-arch-hero.webp`
- **Posisi Pemasangan:** Di dalam bingkai foto `.arch-frame` atau `.bp-frame` pada `<main>`.

**Potongan Kode HTML/File Asli (`KODE SAAT INI`):**
```html
<img src="../assets/images/01-lobby-arch-hero.webp" alt="Kolonade Lobi Lengkung Utama" loading="lazy">
```

**Potongan Kode Pengganti Lengkap (`KODE PENGGANTI`):**
```html
<img src="../assets/images/01-lobby-arch-hero.webp" alt="Foto resmi Hotel Anda — deskripsi singkat" loading="lazy">
```

- **Yang BOLEH diubah:** Isi teks atribut `alt` agar mendeskripsikan foto asli properti Anda secara akurat; path file jika Anda mengubah nama file foto.
- **Yang TIDAK BOLEH diubah:** Struktur relative path `assets/images/` (untuk `index.html`) atau `../assets/images/` (untuk file di dalam `pages/`).
- **Langkah Pemeriksaan:** Pastikan gambar tampil tajam (tidak pecah/404) dan muncul pada DevTools tab Network dengan status `200 OK`.

---

### 1.10 `pages/penawaran-khusus.html` (folder `Omah_Svarna_WEBSITE/pages/`)

#### Blok Meta SEO, Canonical, Open Graph, Twitter Card & Favicon
- **Lokasi File:** `Omah_Svarna_WEBSITE/pages/penawaran-khusus.html`
- **Penanda Pencarian (`Ctrl+F`):** `<title>`
- **Posisi Pemasangan:** Di dalam elemen `<head>`, tepat setelah `<meta name="viewport" ...>` dan sebelum tag Google Fonts `<link rel="preconnect" ...>`.

**Potongan Kode HTML/File Asli (`KODE SAAT INI`):**
```html
  <title>Penawaran Khusus — Omah Svarna</title>
  <meta name="description" content="Promo menginap musiman, kode voucher yang dapat disalin, periode berlaku, dan syarat ketentuan di Omah Svarna.">
  <meta name="robots" content="index, follow">
  <link rel="canonical" href="https://omahsvarna-demo.example/pages/penawaran-khusus.html">
  <meta property="og:type" content="website">
  <meta property="og:site_name" content="Omah Svarna">
  <meta property="og:locale" content="id_ID">
  <meta property="og:title" content="Penawaran Khusus — Omah Svarna">
  <meta property="og:description" content="Promo menginap musiman, kode voucher yang dapat disalin, periode berlaku, dan syarat ketentuan di Omah Svarna.">
  <meta property="og:url" content="https://omahsvarna-demo.example/pages/penawaran-khusus.html">
  <meta property="og:image" content="https://omahsvarna-demo.example/assets/images/01-lobby-arch-hero.webp">
  <meta name="twitter:card" content="summary_large_image">
  <meta name="twitter:title" content="Penawaran Khusus — Omah Svarna">
  <meta name="twitter:description" content="Promo menginap musiman, kode voucher yang dapat disalin, periode berlaku, dan syarat ketentuan di Omah Svarna.">
  <meta name="twitter:image" content="https://omahsvarna-demo.example/assets/images/01-lobby-arch-hero.webp">
  <meta name="theme-color" content="#1B242E">
  <link rel="icon" type="image/svg+xml" href="../favicon.svg">
```

**Potongan Kode Pengganti Lengkap (`KODE PENGGANTI`):**
```html
  <title>Penawaran Khusus — Hotel Anda</title>
  <meta name="description" content="Promo menginap musiman, kode voucher yang dapat disalin, periode berlaku, dan syarat ketentuan di Hotel Anda.">
  <meta name="robots" content="index, follow">
  <link rel="canonical" href="https://www.namahotelanda.com/pages/penawaran-khusus.html">
  <meta property="og:type" content="website">
  <meta property="og:site_name" content="Hotel Anda">
  <meta property="og:locale" content="id_ID">
  <meta property="og:title" content="Penawaran Khusus — Hotel Anda">
  <meta property="og:description" content="Promo menginap musiman, kode voucher yang dapat disalin, periode berlaku, dan syarat ketentuan di Hotel Anda.">
  <meta property="og:url" content="https://www.namahotelanda.com/pages/penawaran-khusus.html">
  <meta property="og:image" content="https://www.namahotelanda.com/assets/images/01-lobby-arch-hero.webp">
  <meta name="twitter:card" content="summary_large_image">
  <meta name="twitter:title" content="Penawaran Khusus — Hotel Anda">
  <meta name="twitter:description" content="Promo menginap musiman, kode voucher yang dapat disalin, periode berlaku, dan syarat ketentuan di Hotel Anda.">
  <meta name="twitter:image" content="https://www.namahotelanda.com/assets/images/01-lobby-arch-hero.webp">
  <meta name="theme-color" content="#1B242E">
  <link rel="icon" type="image/svg+xml" href="../favicon.svg">
```

- **Yang BOLEH diubah:** Teks isi `<title>`, atribut `content` pada meta description/OG/Twitter, URL `https://www.namahotelanda.com`, nilai `og:site_name`, `theme-color`, dan path `favicon.svg` bila mengganti ikon.
- **Yang TIDAK BOLEH diubah:** Struktur nama atribut (`name`, `property`, `rel`, `href`, `content`), tag `<meta name="robots">` (biarkan `index, follow` agar tetap terindeks), dan urutan tag penutup `</title>`.
- **Langkah Pemeriksaan:** Buka `Omah_Svarna_WEBSITE/pages/penawaran-khusus.html` di browser → tekan `Ctrl+U` (View Source) → pastikan `<title>`, `description`, `canonical`, dan `og:image` sudah menampilkan domain & nama hotel resmi Anda.

---

#### Heading Utama (`<h1>`)
- **Lokasi File:** `Omah_Svarna_WEBSITE/pages/penawaran-khusus.html`
- **Penanda Pencarian (`Ctrl+F`):** `<h1 class="display-h1"`
- **Posisi Pemasangan:** Di dalam bagian hero utama `<main id="mainContent">` (hanya ada tepat 1 `<h1>` per halaman).

**Potongan Kode HTML/File Asli (`KODE SAAT INI`):**
```html
<h1 class="display-h1" data-i18n="off.h1">Penawaran Khusus</h1>
```

**Potongan Kode Pengganti Lengkap (`KODE PENGGANTI`):**
```html
<h1 class="display-h1" data-i18n="off.h1">Judul Utama Resmi — Hotel Anda (penawaran-khusus.html)</h1>
```

- **Yang BOLEH diubah:** Teks di antara `<h1>` dan `</h1>` (jangan lupa samakan teks di `assets/js/translations.js` jika memakai tombol ID/EN).
- **Yang TIDAK BOLEH diubah:** Class `display-h1`, atribut `data-i18n`, atau menambah tag `<h1>` kedua di halaman yang sama.
- **Langkah Pemeriksaan:** Pastikan setiap halaman hanya memiliki tepat satu `<h1>` dan tampil proporsional di desktop, tablet, dan HP.

---

### 1.11 `pages/ulasan-tamu.html` (folder `Omah_Svarna_WEBSITE/pages/`)

#### Blok Meta SEO, Canonical, Open Graph, Twitter Card & Favicon
- **Lokasi File:** `Omah_Svarna_WEBSITE/pages/ulasan-tamu.html`
- **Penanda Pencarian (`Ctrl+F`):** `<title>`
- **Posisi Pemasangan:** Di dalam elemen `<head>`, tepat setelah `<meta name="viewport" ...>` dan sebelum tag Google Fonts `<link rel="preconnect" ...>`.

**Potongan Kode HTML/File Asli (`KODE SAAT INI`):**
```html
  <title>Ulasan Tamu — Omah Svarna</title>
  <meta name="description" content="Kumpulan contoh ulasan tamu demo mengenai pengalaman menginap, kenyamanan kamar, dan layanan staf di Omah Svarna.">
  <meta name="robots" content="index, follow">
  <link rel="canonical" href="https://omahsvarna-demo.example/pages/ulasan-tamu.html">
  <meta property="og:type" content="website">
  <meta property="og:site_name" content="Omah Svarna">
  <meta property="og:locale" content="id_ID">
  <meta property="og:title" content="Ulasan Tamu — Omah Svarna">
  <meta property="og:description" content="Kumpulan contoh ulasan tamu demo mengenai pengalaman menginap, kenyamanan kamar, dan layanan staf di Omah Svarna.">
  <meta property="og:url" content="https://omahsvarna-demo.example/pages/ulasan-tamu.html">
  <meta property="og:image" content="https://omahsvarna-demo.example/assets/images/01-lobby-arch-hero.webp">
  <meta name="twitter:card" content="summary_large_image">
  <meta name="twitter:title" content="Ulasan Tamu — Omah Svarna">
  <meta name="twitter:description" content="Kumpulan contoh ulasan tamu demo mengenai pengalaman menginap, kenyamanan kamar, dan layanan staf di Omah Svarna.">
  <meta name="twitter:image" content="https://omahsvarna-demo.example/assets/images/01-lobby-arch-hero.webp">
  <meta name="theme-color" content="#1B242E">
  <link rel="icon" type="image/svg+xml" href="../favicon.svg">
```

**Potongan Kode Pengganti Lengkap (`KODE PENGGANTI`):**
```html
  <title>Ulasan Tamu — Hotel Anda</title>
  <meta name="description" content="Kumpulan contoh ulasan tamu demo mengenai pengalaman menginap, kenyamanan kamar, dan layanan staf di Hotel Anda.">
  <meta name="robots" content="index, follow">
  <link rel="canonical" href="https://www.namahotelanda.com/pages/ulasan-tamu.html">
  <meta property="og:type" content="website">
  <meta property="og:site_name" content="Hotel Anda">
  <meta property="og:locale" content="id_ID">
  <meta property="og:title" content="Ulasan Tamu — Hotel Anda">
  <meta property="og:description" content="Kumpulan contoh ulasan tamu demo mengenai pengalaman menginap, kenyamanan kamar, dan layanan staf di Hotel Anda.">
  <meta property="og:url" content="https://www.namahotelanda.com/pages/ulasan-tamu.html">
  <meta property="og:image" content="https://www.namahotelanda.com/assets/images/01-lobby-arch-hero.webp">
  <meta name="twitter:card" content="summary_large_image">
  <meta name="twitter:title" content="Ulasan Tamu — Hotel Anda">
  <meta name="twitter:description" content="Kumpulan contoh ulasan tamu demo mengenai pengalaman menginap, kenyamanan kamar, dan layanan staf di Hotel Anda.">
  <meta name="twitter:image" content="https://www.namahotelanda.com/assets/images/01-lobby-arch-hero.webp">
  <meta name="theme-color" content="#1B242E">
  <link rel="icon" type="image/svg+xml" href="../favicon.svg">
```

- **Yang BOLEH diubah:** Teks isi `<title>`, atribut `content` pada meta description/OG/Twitter, URL `https://www.namahotelanda.com`, nilai `og:site_name`, `theme-color`, dan path `favicon.svg` bila mengganti ikon.
- **Yang TIDAK BOLEH diubah:** Struktur nama atribut (`name`, `property`, `rel`, `href`, `content`), tag `<meta name="robots">` (biarkan `index, follow` agar tetap terindeks), dan urutan tag penutup `</title>`.
- **Langkah Pemeriksaan:** Buka `Omah_Svarna_WEBSITE/pages/ulasan-tamu.html` di browser → tekan `Ctrl+U` (View Source) → pastikan `<title>`, `description`, `canonical`, dan `og:image` sudah menampilkan domain & nama hotel resmi Anda.

---

#### Heading Utama (`<h1>`)
- **Lokasi File:** `Omah_Svarna_WEBSITE/pages/ulasan-tamu.html`
- **Penanda Pencarian (`Ctrl+F`):** `<h1 class="display-h1"`
- **Posisi Pemasangan:** Di dalam bagian hero utama `<main id="mainContent">` (hanya ada tepat 1 `<h1>` per halaman).

**Potongan Kode HTML/File Asli (`KODE SAAT INI`):**
```html
<h1 class="display-h1" data-i18n="rev.h1">Ulasan Tamu</h1>
```

**Potongan Kode Pengganti Lengkap (`KODE PENGGANTI`):**
```html
<h1 class="display-h1" data-i18n="rev.h1">Judul Utama Resmi — Hotel Anda (ulasan-tamu.html)</h1>
```

- **Yang BOLEH diubah:** Teks di antara `<h1>` dan `</h1>` (jangan lupa samakan teks di `assets/js/translations.js` jika memakai tombol ID/EN).
- **Yang TIDAK BOLEH diubah:** Class `display-h1`, atribut `data-i18n`, atau menambah tag `<h1>` kedua di halaman yang sama.
- **Langkah Pemeriksaan:** Pastikan setiap halaman hanya memiliki tepat satu `<h1>` dan tampil proporsional di desktop, tablet, dan HP.

---

### 1.12 `pages/panduan-menginap.html` (folder `Omah_Svarna_WEBSITE/pages/`)

#### Blok Meta SEO, Canonical, Open Graph, Twitter Card & Favicon
- **Lokasi File:** `Omah_Svarna_WEBSITE/pages/panduan-menginap.html`
- **Penanda Pencarian (`Ctrl+F`):** `<title>`
- **Posisi Pemasangan:** Di dalam elemen `<head>`, tepat setelah `<meta name="viewport" ...>` dan sebelum tag Google Fonts `<link rel="preconnect" ...>`.

**Potongan Kode HTML/File Asli (`KODE SAAT INI`):**
```html
  <title>Panduan Menginap & Reservasi — Omah Svarna</title>
  <meta name="description" content="Informasi check-in/out, kebijakan anak, deposit, FAQ, peta lokasi, dan formulir permintaan reservasi demo Omah Svarna.">
  <meta name="robots" content="index, follow">
  <link rel="canonical" href="https://omahsvarna-demo.example/pages/panduan-menginap.html">
  <meta property="og:type" content="website">
  <meta property="og:site_name" content="Omah Svarna">
  <meta property="og:locale" content="id_ID">
  <meta property="og:title" content="Panduan Menginap & Reservasi — Omah Svarna">
  <meta property="og:description" content="Informasi check-in/out, kebijakan anak, deposit, FAQ, peta lokasi, dan formulir permintaan reservasi demo Omah Svarna.">
  <meta property="og:url" content="https://omahsvarna-demo.example/pages/panduan-menginap.html">
  <meta property="og:image" content="https://omahsvarna-demo.example/assets/images/01-lobby-arch-hero.webp">
  <meta name="twitter:card" content="summary_large_image">
  <meta name="twitter:title" content="Panduan Menginap & Reservasi — Omah Svarna">
  <meta name="twitter:description" content="Informasi check-in/out, kebijakan anak, deposit, FAQ, peta lokasi, dan formulir permintaan reservasi demo Omah Svarna.">
  <meta name="twitter:image" content="https://omahsvarna-demo.example/assets/images/01-lobby-arch-hero.webp">
  <meta name="theme-color" content="#1B242E">
  <link rel="icon" type="image/svg+xml" href="../favicon.svg">
```

**Potongan Kode Pengganti Lengkap (`KODE PENGGANTI`):**
```html
  <title>Panduan Menginap & Reservasi — Hotel Anda</title>
  <meta name="description" content="Informasi check-in/out, kebijakan anak, deposit, FAQ, peta lokasi, dan formulir permintaan reservasi demo Hotel Anda.">
  <meta name="robots" content="index, follow">
  <link rel="canonical" href="https://www.namahotelanda.com/pages/panduan-menginap.html">
  <meta property="og:type" content="website">
  <meta property="og:site_name" content="Hotel Anda">
  <meta property="og:locale" content="id_ID">
  <meta property="og:title" content="Panduan Menginap & Reservasi — Hotel Anda">
  <meta property="og:description" content="Informasi check-in/out, kebijakan anak, deposit, FAQ, peta lokasi, dan formulir permintaan reservasi demo Hotel Anda.">
  <meta property="og:url" content="https://www.namahotelanda.com/pages/panduan-menginap.html">
  <meta property="og:image" content="https://www.namahotelanda.com/assets/images/01-lobby-arch-hero.webp">
  <meta name="twitter:card" content="summary_large_image">
  <meta name="twitter:title" content="Panduan Menginap & Reservasi — Hotel Anda">
  <meta name="twitter:description" content="Informasi check-in/out, kebijakan anak, deposit, FAQ, peta lokasi, dan formulir permintaan reservasi demo Hotel Anda.">
  <meta name="twitter:image" content="https://www.namahotelanda.com/assets/images/01-lobby-arch-hero.webp">
  <meta name="theme-color" content="#1B242E">
  <link rel="icon" type="image/svg+xml" href="../favicon.svg">
```

- **Yang BOLEH diubah:** Teks isi `<title>`, atribut `content` pada meta description/OG/Twitter, URL `https://www.namahotelanda.com`, nilai `og:site_name`, `theme-color`, dan path `favicon.svg` bila mengganti ikon.
- **Yang TIDAK BOLEH diubah:** Struktur nama atribut (`name`, `property`, `rel`, `href`, `content`), tag `<meta name="robots">` (biarkan `index, follow` agar tetap terindeks), dan urutan tag penutup `</title>`.
- **Langkah Pemeriksaan:** Buka `Omah_Svarna_WEBSITE/pages/panduan-menginap.html` di browser → tekan `Ctrl+U` (View Source) → pastikan `<title>`, `description`, `canonical`, dan `og:image` sudah menampilkan domain & nama hotel resmi Anda.

---

#### Heading Utama (`<h1>`)
- **Lokasi File:** `Omah_Svarna_WEBSITE/pages/panduan-menginap.html`
- **Penanda Pencarian (`Ctrl+F`):** `<h1 class="display-h1"`
- **Posisi Pemasangan:** Di dalam bagian hero utama `<main id="mainContent">` (hanya ada tepat 1 `<h1>` per halaman).

**Potongan Kode HTML/File Asli (`KODE SAAT INI`):**
```html
<h1 class="display-h1" data-i18n="gui.h1">Panduan Menginap &amp; Reservasi</h1>
```

**Potongan Kode Pengganti Lengkap (`KODE PENGGANTI`):**
```html
<h1 class="display-h1" data-i18n="gui.h1">Judul Utama Resmi — Hotel Anda (panduan-menginap.html)</h1>
```

- **Yang BOLEH diubah:** Teks di antara `<h1>` dan `</h1>` (jangan lupa samakan teks di `assets/js/translations.js` jika memakai tombol ID/EN).
- **Yang TIDAK BOLEH diubah:** Class `display-h1`, atribut `data-i18n`, atau menambah tag `<h1>` kedua di halaman yang sama.
- **Langkah Pemeriksaan:** Pastikan setiap halaman hanya memiliki tepat satu `<h1>` dan tampil proporsional di desktop, tablet, dan HP.

---

## 2. Penggantian JSON-LD Schema `Hotel` (`index.html`)

#### Structured Data Schema.org `Hotel`
- **Lokasi File:** `Omah_Svarna_WEBSITE/index.html`
- **Penanda Pencarian (`Ctrl+F`):** `application/ld+json`
- **Posisi Pemasangan:** Di dalam `<head>` file `index.html`, tepat sebelum tag penutup `</head>`.

**Potongan Kode HTML/File Asli (`KODE SAAT INI`):**
```html
  <script type="application/ld+json">
{
  "@context": "https://schema.org",
  "@type": "Hotel",
  "name": "Omah Svarna",
  "description": "Omah Svarna menghadirkan penginapan urban bernuansa arsitektur lengkung slate dan putih glasir lengkap dengan kolam rooftop, restoran, dan ruang rapat.",
  "url": "https://omahsvarna-demo.example/index.html",
  "image": "https://omahsvarna-demo.example/assets/images/01-lobby-arch-hero.webp",
  "telephone": "+62-274-555-0990",
  "address": {
    "@type": "PostalAddress",
    "streetAddress": "Jl. Sudirman Arsitektural No. 99 (Demo)",
    "addressLocality": "Yogyakarta",
    "addressRegion": "DI Yogyakarta",
    "postalCode": "55223",
    "addressCountry": "ID"
  },
  "checkinTime": "14:00",
  "checkoutTime": "12:00",
  "priceRange": "Rp 980.000 – Rp 1.920.000 (Demo)"
}
  </script>
```

**Potongan Kode Pengganti Lengkap (`KODE PENGGANTI`):**
```html
  <script type="application/ld+json">
{
  "@context": "https://schema.org",
  "@type": "Hotel",
  "name": "Hotel Anda",
  "description": "Omah Svarna menghadirkan penginapan urban bernuansa arsitektur lengkung slate dan putih glasir lengkap dengan kolam rooftop, restoran, dan ruang rapat.",
  "url": "https://www.namahotelanda.com/index.html",
  "image": "https://www.namahotelanda.com/assets/images/01-lobby-arch-hero.webp",
  "telephone": "+62-274-123-4567",
  "address": {
    "@type": "PostalAddress",
    "streetAddress": "Jl. Alamat Resmi Hotel No. 10",
    "addressLocality": "Yogyakarta",
    "addressRegion": "DI Yogyakarta",
    "postalCode": "55223",
    "addressCountry": "ID"
  },
  "checkinTime": "14:00",
  "checkoutTime": "12:00",
  "priceRange": "Rp 950.000 – Rp 2.100.000"
}
  </script>
```

- **Yang BOLEH diubah:** Nilai `name`, `description`, `url`, `image`, `telephone`, `address`, `checkinTime`, `checkoutTime`, dan `priceRange`.
- **Yang TIDAK BOLEH diubah:** Sintaks JSON (tanda kutip ganda, koma antar properti, kurung kurawal) dan atribut `type="application/ld+json"`.
- **Langkah Pemeriksaan:** Validasi kode menggunakan Google Rich Results Test atau Schema Markup Validator; pastikan 0 error sintaks JSON.

---

## 3. Penggantian Judul & Meta Deskripsi Bilingual (`assets/js/translations.js`)

#### Judul & Meta Description Saat Toggle Bahasa ID / EN
- **Lokasi File:** `Omah_Svarna_WEBSITE/assets/js/translations.js`
- **Penanda Pencarian (`Ctrl+F`):** `window.OS_TRANSLATIONS`
- **Posisi Pemasangan:** Pada objek `meta.id` dan `meta.en` di bagian paling atas file `assets/js/translations.js` (mencakup 12 key halaman).

**Potongan Kode HTML/File Asli (`KODE SAAT INI`):**
```html
      home: { title: "Omah Svarna — Hotel Arsitektural & Akomodasi Kota", desc: "Omah Svarna menghadirkan penginapan urban bernuansa arsitektur lengkung slate dan putih glasir lengkap dengan kolam rooftop, restoran, dan ruang rapat." },
```

**Potongan Kode Pengganti Lengkap (`KODE PENGGANTI`):**
```html
      home: { title: "Hotel Anda — Hotel Arsitektural & Akomodasi Kota", desc: "Hotel Anda menghadirkan penginapan urban bernuansa arsitektur lengkung slate dan putih glasir lengkap dengan kolam rooftop, restoran, dan ruang rapat." },
```

- **Yang BOLEH diubah:** Nilai string `title` dan `desc` untuk seluruh 12 halaman pada blok `id` maupun `en`.
- **Yang TIDAK BOLEH diubah:** Nama key objek (`home`, `tentang`, `tipe`, `detail`, `fasilitas`, `dining`, `paket`, `aktivitas`, `galeri`, `penawaran`, `ulasan`, `panduan`) serta struktur tanda kutip.
- **Langkah Pemeriksaan:** Buka website di browser, klik tombol `EN` lalu `ID`, dan periksa teks judul tab browser berubah sesuai bahasa.

---

## 4. Penggantian `robots.txt`, `sitemap.xml`, dan Nomor WhatsApp

#### `robots.txt`
- **Lokasi File:** `Omah_Svarna_WEBSITE/robots.txt`
- **Penanda Pencarian (`Ctrl+F`):** `Sitemap:`
- **Posisi Pemasangan:** Baris paling bawah file `robots.txt` di root folder `Omah_Svarna_WEBSITE/`.

**Potongan Kode HTML/File Asli (`KODE SAAT INI`):**
```html
# robots.txt — Omah Svarna (D099 Demo)
# Ganti https://omahsvarna-demo.example dengan domain resmi hotel Anda sebelum publikasi.

User-agent: *
Allow: /

Sitemap: https://omahsvarna-demo.example/sitemap.xml
```

**Potongan Kode Pengganti Lengkap (`KODE PENGGANTI`):**
```html
# robots.txt — Omah Svarna (D099 Demo)
# Ganti https://www.namahotelanda.com dengan domain resmi hotel Anda sebelum publikasi.

User-agent: *
Allow: /

Sitemap: https://www.namahotelanda.com/sitemap.xml
```

- **Yang BOLEH diubah:** Domain setelah `Sitemap: `.
- **Yang TIDAK BOLEH diubah:** Baris `User-agent: *` dan `Allow: /`.
- **Langkah Pemeriksaan:** Setelah live, akses `https://www.namahotelanda.com/robots.txt` dan pastikan URL sitemap dapat dibuka.

---

#### `sitemap.xml`
- **Lokasi File:** `Omah_Svarna_WEBSITE/sitemap.xml`
- **Penanda Pencarian (`Ctrl+F`):** `<loc>`
- **Posisi Pemasangan:** Seluruh blok `<url>` (12 halaman) di file `sitemap.xml`.

**Potongan Kode HTML/File Asli (`KODE SAAT INI`):**
```html
<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
  <!-- Ganti https://omahsvarna-demo.example dengan domain resmi hotel Anda -->
  <url>
    <loc>https://omahsvarna-demo.example/index.html</loc>
    <lastmod>2026-12-20</lastmod>
    <changefreq>weekly</changefreq>
    <priority>1.0</priority>
  </url>
  <url>
    <loc>https://omahsvarna-demo.example/pages/tentang.html</loc>
    <lastmod>2026-12-20</lastmod>
    <changefreq>monthly</changefreq>
    <priority>0.8</priority>
  </url>
  <url>
    <loc>https://omahsvarna-demo.example/pages/tipe-kamar.html</loc>
    <lastmod>2026-12-20</lastmod>
    <changefreq>weekly</changefreq>
    <priority>0.9</priority>
  </url>
  <url>
    <loc>https://omahsvarna-demo.example/pages/detail-kamar.html</loc>
    <lastmod>2026-12-20</lastmod>
    <changefreq>weekly</changefreq>
    <priority>0.9</priority>
  </url>
  <url>
    <loc>https://omahsvarna-demo.example/pages/fasilitas.html</loc>
    <lastmod>2026-12-20</lastmod>
    <changefreq>monthly</changefreq>
    <priority>0.8</priority>
  </url>
  <url>
    <loc>https://omahsvarna-demo.example/pages/restoran-dining.html</loc>
    <lastmod>2026-12-20</lastmod>
    <changefreq>monthly</changefreq>
    <priority>0.8</priority>
  </url>
  <url>
    <loc>https://omahsvarna-demo.example/pages/paket-menginap.html</loc>
    <lastmod>2026-12-20</lastmod>
    <changefreq>weekly</changefreq>
    <priority>0.8</priority>
  </url>
  <url>
    <loc>https://omahsvarna-demo.example/pages/pengalaman-aktivitas.html</loc>
    <lastmod>2026-12-20</lastmod>
    <changefreq>monthly</changefreq>
    <priority>0.7</priority>
  </url>
  <url>
    <loc>https://omahsvarna-demo.example/pages/galeri-properti.html</loc>
    <lastmod>2026-12-20</lastmod>
    <changefreq>monthly</changefreq>
    <priority>0.7</priority>
  </url>
  <url>
    <loc>https://omahsvarna-demo.example/pages/penawaran-khusus.html</loc>
    <lastmod>2026-12-20</lastmod>
    <changefreq>weekly</changefreq>
    <priority>0.8</priority>
  </url>
  <url>
    <loc>https://omahsvarna-demo.example/pages/ulasan-tamu.html</loc>
    <lastmod>2026-12-20</lastmod>
    <changefreq>monthly</changefreq>
    <priority>0.7</priority>
  </url>
  <url>
    <loc>https://omahsvarna-demo.example/pages/panduan-menginap.html</loc>
    <lastmod>2026-12-20</lastmod>
    <changefreq>monthly</changefreq>
    <priority>0.8</priority>
  </url>
</urlset>
```

**Potongan Kode Pengganti Lengkap (`KODE PENGGANTI`):**
```html
<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
  <!-- Ganti https://www.namahotelanda.com dengan domain resmi hotel Anda -->
  <url>
    <loc>https://www.namahotelanda.com/index.html</loc>
    <lastmod>2027-01-15</lastmod>
    <changefreq>weekly</changefreq>
    <priority>1.0</priority>
  </url>
  <url>
    <loc>https://www.namahotelanda.com/pages/tentang.html</loc>
    <lastmod>2027-01-15</lastmod>
    <changefreq>monthly</changefreq>
    <priority>0.8</priority>
  </url>
  <url>
    <loc>https://www.namahotelanda.com/pages/tipe-kamar.html</loc>
    <lastmod>2027-01-15</lastmod>
    <changefreq>weekly</changefreq>
    <priority>0.9</priority>
  </url>
  <url>
    <loc>https://www.namahotelanda.com/pages/detail-kamar.html</loc>
    <lastmod>2027-01-15</lastmod>
    <changefreq>weekly</changefreq>
    <priority>0.9</priority>
  </url>
  <url>
    <loc>https://www.namahotelanda.com/pages/fasilitas.html</loc>
    <lastmod>2027-01-15</lastmod>
    <changefreq>monthly</changefreq>
    <priority>0.8</priority>
  </url>
  <url>
    <loc>https://www.namahotelanda.com/pages/restoran-dining.html</loc>
    <lastmod>2027-01-15</lastmod>
    <changefreq>monthly</changefreq>
    <priority>0.8</priority>
  </url>
  <url>
    <loc>https://www.namahotelanda.com/pages/paket-menginap.html</loc>
    <lastmod>2027-01-15</lastmod>
    <changefreq>weekly</changefreq>
    <priority>0.8</priority>
  </url>
  <url>
    <loc>https://www.namahotelanda.com/pages/pengalaman-aktivitas.html</loc>
    <lastmod>2027-01-15</lastmod>
    <changefreq>monthly</changefreq>
    <priority>0.7</priority>
  </url>
  <url>
    <loc>https://www.namahotelanda.com/pages/galeri-properti.html</loc>
    <lastmod>2027-01-15</lastmod>
    <changefreq>monthly</changefreq>
    <priority>0.7</priority>
  </url>
  <url>
    <loc>https://www.namahotelanda.com/pages/penawaran-khusus.html</loc>
    <lastmod>2027-01-15</lastmod>
    <changefreq>weekly</changefreq>
    <priority>0.8</priority>
  </url>
  <url>
    <loc>https://www.namahotelanda.com/pages/ulasan-tamu.html</loc>
    <lastmod>2027-01-15</lastmod>
    <changefreq>monthly</changefreq>
    <priority>0.7</priority>
  </url>
  <url>
    <loc>https://www.namahotelanda.com/pages/panduan-menginap.html</loc>
    <lastmod>2027-01-15</lastmod>
    <changefreq>monthly</changefreq>
    <priority>0.8</priority>
  </url>
</urlset>
```

- **Yang BOLEH diubah:** Domain pada setiap `<loc>` dan tanggal `<lastmod>` (format `YYYY-MM-DD`).
- **Yang TIDAK BOLEH diubah:** Tag pembuka/penutup XML (`<urlset>`, `<url>`, `<loc>`, `<lastmod>`, `<changefreq>`, `<priority>`).
- **Langkah Pemeriksaan:** Daftarkan `sitemap.xml` di Google Search Console dan pastikan seluruh 12 URL berstatus valid.

---

#### Nomor WhatsApp Dinamis (`assets/js/main.js`)
- **Lokasi File:** `Omah_Svarna_WEBSITE/assets/js/main.js`
- **Penanda Pencarian (`Ctrl+F`):** `var WA_NUMBER`
- **Posisi Pemasangan:** Bagian atas fungsi IIFE di `assets/js/main.js`.

**Potongan Kode HTML/File Asli (`KODE SAAT INI`):**
```html
  var WA_NUMBER = "6281200000990"; // Demo placeholder — replace before launch
```

**Potongan Kode Pengganti Lengkap (`KODE PENGGANTI`):**
```html
  var WA_NUMBER = "6281122334455"; // Ganti dengan nomor WA resmi hotel Anda
```

- **Yang BOLEH diubah:** Deretan angka nomor WhatsApp (kode negara `62` + nomor tanpa angka `0` depan atau tanda `+`).
- **Yang TIDAK BOLEH diubah:** Nama variabel `WA_NUMBER` dan tanda titik koma `;` di akhir baris.
- **Langkah Pemeriksaan:** Klik tombol melayang **WhatsApp Demo** dan pastikan tautan `wa.me/` membuka nomor resmi hotel Anda.

---

## 5. Pemeriksaan Akhir Setelah Penggantian
1. Cari kata `omahsvarna-demo.example` secara global di editor (VS Code `Ctrl+Shift+H`) — pastikan **0 hasil tersisa**.
2. Cari teks `6281200000990` dan `+62 274 555 0990` — pastikan sudah berganti dengan kontak resmi hotel.
3. Cari label `(Demo)` / `contoh demo` — hapus atau ganti seluruh angka tarif, voucher, dan ulasan dengan data asli.
4. Uji navigasi antar 12 halaman, Lightbox 18 foto, toggle bahasa `ID / EN`, dan tampilan desktop (`1440px`), tablet (`768px`), serta HP (`390px`).
