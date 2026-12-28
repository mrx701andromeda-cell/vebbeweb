# README Panduan Penggantian — Kost Pendar (D104)

Dokumen ini memetakan seluruh item yang perlu diganti atau dikonfigurasi pada folder aktual `Kost_Pendar_WEBSITE/`.

## 1. Identitas & Branding
| Item | Status | Data yang Disiapkan | Lokasi File Aktual | Cara Mengganti | Cara Memeriksa |
|---|---|---|---|---|---|
| Nama Brand & Tagline | WAJIB DIGANTI | Nama kos resmi & deskripsi | Semua 12 HTML & `assets/js/translations.js` (`brand.name`, `brand.tagline`) | Ganti teks `Kost Pendar` & hapus catatan demo | Cek rail samping, footer, judul tab |
| Monogram SVG & Favicon | WAJIB DIGANTI | Logo vektor SVG | `favicon.svg`, `assets/icons/monogram.svg`, `<svg class="brand-monogram">` di HTML | Ganti kode SVG dengan logo bisnis Anda | Reload browser (`Ctrl+Shift+R`) |
| Warna & Font | OPSIONAL | Palet HEX & Google Fonts | `assets/css/style.css` (`:root`) & `<head>` HTML | Ubah `--slate-900`, `--glacier`, `--lime` | Cek kontras teks di desktop & mobile |

## 2. Konten & Bilingual (ID / EN)
- **Status:** WAJIB DIGANTI di `assets/js/translations.js` (`id` & `en`) serta teks statis HTML untuk seluruh halaman: profil pengelola, tipe kamar, fasilitas dalam kamar, kamar mandi, tarif bulanan/tahunan, deposit, listrik token, aturan penghuni, status unit, testimoni, dan FAQ.
- **Default:** Bahasa Indonesia (`DEFAULT_LANG = "id"` di `assets/js/main.js`).
- **Pemeriksaan:** Uji tombol `ID` dan `EN` pada seluruh 12 halaman dan reload halaman untuk memastikan pilihan tersimpan di `localStorage`.

## 3. Foto & Aset Visual (Tepat 18 Foto)
| File | Penggunaan | Ukuran | Sumber Demo (Wajib Diganti) |
|---|---|---|---|
| `assets/images/01-fasad-pendar-hero.jpg` | Hero Beranda, Tentang, Galeri | 1440×810 (16:9) | Foto utama generasi AI (demo) |
| `assets/images/02-kamar-studio-utama.jpg` | Beranda, Tipe Kamar, Detail Kamar, Galeri | 1200×900 (4:3) | Foto utama generasi AI (demo) |
| `assets/images/03-kamar-suite-sudut.jpg` | Beranda, Tipe Kamar, Harga, Galeri | 1200×900 (4:3) | Foto utama generasi AI (demo) |
| `assets/images/04-kamar-mandi-slate.jpg` | Detail Kamar, Fasilitas, Galeri | 1200×900 (4:3) | Foto utama generasi AI (demo) |
| `assets/images/05-dapur-ruang-bersama.jpg` | Beranda, Fasilitas, Galeri | 1440×810 (16:9) | Foto utama generasi AI (demo) |
| `assets/images/06-parkir-courtyard.jpg` | Beranda, Fasilitas, Lokasi, Galeri | 1200×900 (4:3) | Foto utama generasi AI (demo) |
| `assets/images/07-akses-masuk-malam.jpg` | Tentang, Galeri | 1200×800 (3:2) | Turunan crop foto 01 (demo) |
| `assets/images/08-meja-kerja-jendela.jpg` | Detail Kamar, Galeri | 900×1125 (4:5) | Turunan crop vertikal foto 02 (demo) |
| `assets/images/09-ranjang-suite-hangat.jpg` | Tipe Kamar, Galeri | 1200×800 (3:2) | Turunan crop foto 03 (demo) |
| `assets/images/10-wastafel-cermin-led.jpg` | Detail Kamar, Galeri | 900×1125 (4:5) | Turunan crop vertikal foto 04 (demo) |
| `assets/images/11-pantry-terrazzo.jpg` | Fasilitas, Galeri | 1200×800 (3:2) | Turunan crop foto 05 (demo) |
| `assets/images/12-dinding-roster-cahaya.jpg` | Lokasi, Galeri | 1200×800 (3:2) | Turunan crop foto 06 (demo) |
| `assets/images/13-balkon-kisi-kayu.jpg` | Aturan, Galeri | 1200×800 (3:2) | Turunan crop foto 01 (demo) |
| `assets/images/14-detail-linen-glacier.jpg` | Tipe Kamar, Galeri | 1200×800 (3:2) | Turunan crop foto 02 (demo) |
| `assets/images/15-lemari-built-in-slate.jpg` | Ketersediaan, Galeri | 900×1125 (4:5) | Turunan crop vertikal foto 03 (demo) |
| `assets/images/16-area-shower-hujan.jpg` | Fasilitas, Galeri | 900×1125 (4:5) | Turunan crop vertikal foto 04 (demo) |
| `assets/images/17-meja-makan-komunal.jpg` | Testimoni, Galeri | 1200×800 (3:2) | Turunan crop foto 05 (demo) |
| `assets/images/18-og-kost-pendar.jpg` | Meta Open Graph / Twitter semua halaman & Galeri | 1200×630 (OG) | Turunan crop OG foto 01 (demo) |

Ganti seluruh 18 file di `assets/images/` dengan nama file yang sama persis menggunakan foto asli hunian Anda (JPG/WebP ≤ 300 KB). Foto `01`–`06` adalah generasi AI demo; `07`–`18` adalah crop/varian editorial darinya agar jumlah tepat 18 file terpenuhi.

## 4. Kontak, Peta, Media Sosial & Data Kategori Kos
- **Nomor WhatsApp (`6281298765432`):** WAJIB DIGANTI di seluruh 12 HTML (`data-wa-base`) dan `assets/js/main.js`.
- **Email (`halo@kostpendar.example`) & Alamat:** WAJIB DIGANTI di seluruh HTML, JSON-LD `index.html`, dan `assets/js/translations.js`.
- **Google Maps:** WAJIB DIGANTI pada `pages/lokasi.html` (`<iframe class="map-embed">` & tautan `maps.google.com`).
- **Ketersediaan Unit:** Status di `pages/ketersediaan.html` adalah statis/contoh; formulir hanya memvalidasi sisi klien dan membuat draf pesan WhatsApp (belum terhubung ke backend/database).

## 5. Penggantian Kode SEO Per Halaman (Kode Aktual Proyek)

> **Catatan `hreflang`:** Pergantian bahasa ID/EN berjalan di sisi klien pada URL yang sama sehingga tag `hreflang` URL terpisah **TIDAK DIGUNAKAN**. Metadata statis HTML memakai Bahasa Indonesia (`lang="id"`) dan diperbarui saat `EN` dipilih melalui `assets/js/main.js`.

---

### 01. Beranda Kos (`index.html`)

#### A. Title Tag
- **File:** `index.html` | **Cari dengan Ctrl+F:** `<title>` | **Posisi:** Di dalam `<head>`

**KODE SAAT INI:**
```html
<title>Kost Pendar — Hunian Kos Modern Tenang &amp; Terawat</title>
```

**KODE PENGGANTI:**
```html
<title>GANTI_DENGAN_JUDUL_UNIK_HOME — GANTI_DENGAN_NAMA_BRAND</title>
```
- **Yang diubah:** teks judul (perbarui juga `seo.home.title` di `assets/js/translations.js`). **Jangan ubah:** tag `<title>...</title>`.
- **Pemeriksaan:** Buka `index.html` dan cek teks tab browser.

#### B. Meta Description
- **File:** `index.html` | **Cari dengan Ctrl+F:** `name="description"` | **Posisi:** Di bawah `<title>`

**KODE SAAT INI:**
```html
<meta name="description" content="Kost Pendar adalah hunian kos demo bergaya editorial dengan pilihan kamar Studio, Suite Sudut, kamar mandi dalam slate, dapur bersama, dan parkir tertutup.">
```

**KODE PENGGANTI:**
```html
<meta name="description" content="GANTI_DENGAN_DESKRIPSI_UNIK_HALAMAN_HOME">
```
- **Yang diubah:** hanya isi `content` (serta `seo.home.desc` di `assets/js/translations.js`). **Pemeriksaan:** Pastikan unik per halaman di *View Page Source*.

#### C. Canonical URL
- **File:** `index.html` | **Cari dengan Ctrl+F:** `rel="canonical"` | **Posisi:** Di bawah meta robots

**KODE SAAT INI:**
```html
<link rel="canonical" href="https://GANTI_DENGAN_DOMAIN_FINAL/">
```

**KODE PENGGANTI:**
```html
<link rel="canonical" href="https://DOMAINANDA.COM/">
```
- **Yang diubah:** ganti `GANTI_DENGAN_DOMAIN_FINAL` dengan domain HTTPS resmi. **Pemeriksaan:** Pastikan URL mengembalikan status HTTP 200.

#### D. Meta Robots
- **File:** `index.html` | **Cari dengan Ctrl+F:** `name="robots"` | **Posisi:** Di bawah meta description

**KODE SAAT INI:**
```html
<meta name="robots" content="index, follow">
```

**KODE PENGGANTI:**
```html
<meta name="robots" content="index, follow">
```
- **Catatan:** Jangan gunakan `noindex` untuk halaman publik.

#### E. Open Graph
- **File:** `index.html` | **Cari dengan Ctrl+F:** `property="og:type"` | **Posisi:** Di bawah canonical URL

**KODE SAAT INI:**
```html
<meta property="og:type" content="website">
<meta property="og:site_name" content="Kost Pendar">
<meta property="og:title" content="Kost Pendar — Hunian Kos Modern Tenang &amp; Terawat">
<meta property="og:description" content="Kost Pendar adalah hunian kos demo bergaya editorial dengan pilihan kamar Studio, Suite Sudut, kamar mandi dalam slate, dapur bersama, dan parkir tertutup.">
<meta property="og:url" content="https://GANTI_DENGAN_DOMAIN_FINAL/">
<meta property="og:image" content="https://GANTI_DENGAN_DOMAIN_FINAL/assets/images/18-og-kost-pendar.jpg">
<meta property="og:locale" content="id_ID">
<meta property="og:locale:alternate" content="en_US">
```

**KODE PENGGANTI:**
```html
<meta property="og:type" content="website">
<meta property="og:site_name" content="GANTI_DENGAN_NAMA_BRAND">
<meta property="og:title" content="GANTI_DENGAN_JUDUL_OG_HOME">
<meta property="og:description" content="GANTI_DENGAN_DESKRIPSI_OG_HOME">
<meta property="og:url" content="https://DOMAINANDA.COM/">
<meta property="og:image" content="https://DOMAINANDA.COM/assets/images/18-og-kost-pendar.jpg">
<meta property="og:locale" content="id_ID">
<meta property="og:locale:alternate" content="en_US">
```
- **Yang diubah:** `og:site_name`, `og:title`, `og:description`, `og:url`, `og:image`. **Pemeriksaan:** Uji link di debugger Open Graph setelah online.

#### F. Twitter / X Card
- **File:** `index.html` | **Cari dengan Ctrl+F:** `name="twitter:card"` | **Posisi:** Di bawah Open Graph

**KODE SAAT INI:**
```html
<meta name="twitter:card" content="summary_large_image">
<meta name="twitter:title" content="Kost Pendar — Hunian Kos Modern Tenang &amp; Terawat">
<meta name="twitter:description" content="Kost Pendar adalah hunian kos demo bergaya editorial dengan pilihan kamar Studio, Suite Sudut, kamar mandi dalam slate, dapur bersama, dan parkir tertutup.">
<meta name="twitter:image" content="https://GANTI_DENGAN_DOMAIN_FINAL/assets/images/18-og-kost-pendar.jpg">
```

**KODE PENGGANTI:**
```html
<meta name="twitter:card" content="summary_large_image">
<meta name="twitter:title" content="GANTI_DENGAN_JUDUL_TWITTER_HOME">
<meta name="twitter:description" content="GANTI_DENGAN_DESKRIPSI_TWITTER_HOME">
<meta name="twitter:image" content="https://DOMAINANDA.COM/assets/images/18-og-kost-pendar.jpg">
```
- **Pemeriksaan:** Pastikan `twitter:image` dapat diakses publik.

#### G. Heading Utama (`<h1>`)
- **File:** `index.html` | **Cari dengan Ctrl+F:** `<h1` | **Posisi:** Di dalam `<main>`

**KODE SAAT INI:**
```html
<h1 class="title-xl" data-i18n="home.title">Ruang pulang yang tenang, terang, dan terawat setiap hari.</h1>
```

**KODE PENGGANTI:**
```html
<h1 class="title-xl" data-i18n="home.title">GANTI_DENGAN_HEADING_UTAMA_HOME</h1>
```
- **Catatan:** Pertahankan class CSS & tepat 1 `<h1>` per halaman. Sinkronkan key `data-i18n` di `assets/js/translations.js`.

#### H. Gambar Utama & Alt Text
- **File:** `index.html` | **Cari dengan Ctrl+F:** `loading="eager"` | **Posisi:** Gambar utama pada `<main>`

**KODE SAAT INI:**
```html
<img src="assets/images/01-fasad-pendar-hero.jpg" alt="Fasad Senja Kost Pendar" loading="eager" width="1440" height="810" data-i18n-alt="gal.c1">
```

**KODE PENGGANTI:**
```html
<img src="assets/images/01-fasad-pendar-hero.jpg" alt="GANTI_DENGAN_ALT_DESKRIPTIF_FOTO_ASLI" loading="eager" width="1440" height="810" data-i18n-alt="GANTI_DENGAN_ALT_DESKRIPTIF_FOTO_ASLI">
```
- **Yang diubah:** nilai `alt` (dan `src` bila nama file berbeda). Pertahankan `loading`, `width`, `height`, serta `data-i18n-alt`.

#### I. Structured Data (JSON-LD)
- **File:** `index.html` | **Cari dengan Ctrl+F:** `application/ld+json` | **Posisi:** Bagian bawah `<head>`

**KODE SAAT INI:**
```html
<script type="application/ld+json">
{
  "@context": "https://schema.org",
  "@type": "LodgingBusiness",
  "name": "Kost Pendar",
  "url": "https://GANTI_DENGAN_DOMAIN_FINAL/",
  "description": "Kost Pendar adalah hunian kos demo bergaya editorial dengan pilihan kamar Studio, Suite Sudut, kamar mandi dalam slate, dapur bersama, dan parkir tertutup.",
  "image": "https://GANTI_DENGAN_DOMAIN_FINAL/assets/images/18-og-kost-pendar.jpg",
  "telephone": "+62-812-9876-5432",
  "email": "halo@kostpendar.example",
  "address": {
    "@type": "PostalAddress",
    "streetAddress": "Jl. Kemang Utara V No. 18",
    "addressLocality": "Jakarta Selatan",
    "addressCountry": "ID"
  }
}
  </script>
```

**KODE PENGGANTI:**
```html
<script type="application/ld+json">
{
  "@context": "https://schema.org",
  "@type": "WebPage",
  "name": "GANTI_DENGAN_JUDUL_RESMI_HOME",
  "url": "https://DOMAINANDA.COM/",
  "description": "GANTI_DENGAN_DESKRIPSI_RESMI_HOME"
}
</script>
```
- **Catatan:** Pada `index.html` tipe schema adalah `LodgingBusiness` dan pada `pages/panduan.html` bertipe `FAQPage`. Jangan menambahkan rating/review fiktif.

#### J. Favicon
- **File:** `index.html` | **Cari dengan Ctrl+F:** `rel="icon"` | **Posisi:** Di bawah Twitter Card

**KODE SAAT INI:**
```html
<link rel="icon" type="image/svg+xml" href="favicon.svg">
```

**KODE PENGGANTI:**
```html
<link rel="icon" type="image/svg+xml" href="favicon.svg">
```
- **Pemeriksaan:** Muat ulang browser (`Ctrl+Shift+R`) dan pastikan ikon tab berubah.
---

### 02. Tentang Hunian (`pages/tentang.html`)

#### A. Title Tag
- **File:** `pages/tentang.html` | **Cari dengan Ctrl+F:** `<title>` | **Posisi:** Di dalam `<head>`

**KODE SAAT INI:**
```html
<title>Tentang Hunian — Kost Pendar</title>
```

**KODE PENGGANTI:**
```html
<title>GANTI_DENGAN_JUDUL_UNIK_ABOUT — GANTI_DENGAN_NAMA_BRAND</title>
```
- **Yang diubah:** teks judul (perbarui juga `seo.about.title` di `assets/js/translations.js`). **Jangan ubah:** tag `<title>...</title>`.
- **Pemeriksaan:** Buka `pages/tentang.html` dan cek teks tab browser.

#### B. Meta Description
- **File:** `pages/tentang.html` | **Cari dengan Ctrl+F:** `name="description"` | **Posisi:** Di bawah `<title>`

**KODE SAAT INI:**
```html
<meta name="description" content="Profil pengelola, konsep hunian tenang, nilai perawatan bangunan, serta keunggulan lokasi Kost Pendar.">
```

**KODE PENGGANTI:**
```html
<meta name="description" content="GANTI_DENGAN_DESKRIPSI_UNIK_HALAMAN_ABOUT">
```
- **Yang diubah:** hanya isi `content` (serta `seo.about.desc` di `assets/js/translations.js`). **Pemeriksaan:** Pastikan unik per halaman di *View Page Source*.

#### C. Canonical URL
- **File:** `pages/tentang.html` | **Cari dengan Ctrl+F:** `rel="canonical"` | **Posisi:** Di bawah meta robots

**KODE SAAT INI:**
```html
<link rel="canonical" href="https://GANTI_DENGAN_DOMAIN_FINAL/pages/tentang.html">
```

**KODE PENGGANTI:**
```html
<link rel="canonical" href="https://DOMAINANDA.COM/pages/tentang.html">
```
- **Yang diubah:** ganti `GANTI_DENGAN_DOMAIN_FINAL` dengan domain HTTPS resmi. **Pemeriksaan:** Pastikan URL mengembalikan status HTTP 200.

#### D. Meta Robots
- **File:** `pages/tentang.html` | **Cari dengan Ctrl+F:** `name="robots"` | **Posisi:** Di bawah meta description

**KODE SAAT INI:**
```html
<meta name="robots" content="index, follow">
```

**KODE PENGGANTI:**
```html
<meta name="robots" content="index, follow">
```
- **Catatan:** Jangan gunakan `noindex` untuk halaman publik.

#### E. Open Graph
- **File:** `pages/tentang.html` | **Cari dengan Ctrl+F:** `property="og:type"` | **Posisi:** Di bawah canonical URL

**KODE SAAT INI:**
```html
<meta property="og:type" content="website">
<meta property="og:site_name" content="Kost Pendar">
<meta property="og:title" content="Tentang Hunian — Kost Pendar">
<meta property="og:description" content="Profil pengelola, konsep hunian tenang, nilai perawatan bangunan, serta keunggulan lokasi Kost Pendar.">
<meta property="og:url" content="https://GANTI_DENGAN_DOMAIN_FINAL/pages/tentang.html">
<meta property="og:image" content="https://GANTI_DENGAN_DOMAIN_FINAL/assets/images/18-og-kost-pendar.jpg">
<meta property="og:locale" content="id_ID">
<meta property="og:locale:alternate" content="en_US">
```

**KODE PENGGANTI:**
```html
<meta property="og:type" content="website">
<meta property="og:site_name" content="GANTI_DENGAN_NAMA_BRAND">
<meta property="og:title" content="GANTI_DENGAN_JUDUL_OG_ABOUT">
<meta property="og:description" content="GANTI_DENGAN_DESKRIPSI_OG_ABOUT">
<meta property="og:url" content="https://DOMAINANDA.COM/pages/tentang.html">
<meta property="og:image" content="https://DOMAINANDA.COM/assets/images/18-og-kost-pendar.jpg">
<meta property="og:locale" content="id_ID">
<meta property="og:locale:alternate" content="en_US">
```
- **Yang diubah:** `og:site_name`, `og:title`, `og:description`, `og:url`, `og:image`. **Pemeriksaan:** Uji link di debugger Open Graph setelah online.

#### F. Twitter / X Card
- **File:** `pages/tentang.html` | **Cari dengan Ctrl+F:** `name="twitter:card"` | **Posisi:** Di bawah Open Graph

**KODE SAAT INI:**
```html
<meta name="twitter:card" content="summary_large_image">
<meta name="twitter:title" content="Tentang Hunian — Kost Pendar">
<meta name="twitter:description" content="Profil pengelola, konsep hunian tenang, nilai perawatan bangunan, serta keunggulan lokasi Kost Pendar.">
<meta name="twitter:image" content="https://GANTI_DENGAN_DOMAIN_FINAL/assets/images/18-og-kost-pendar.jpg">
```

**KODE PENGGANTI:**
```html
<meta name="twitter:card" content="summary_large_image">
<meta name="twitter:title" content="GANTI_DENGAN_JUDUL_TWITTER_ABOUT">
<meta name="twitter:description" content="GANTI_DENGAN_DESKRIPSI_TWITTER_ABOUT">
<meta name="twitter:image" content="https://DOMAINANDA.COM/assets/images/18-og-kost-pendar.jpg">
```
- **Pemeriksaan:** Pastikan `twitter:image` dapat diakses publik.

#### G. Heading Utama (`<h1>`)
- **File:** `pages/tentang.html` | **Cari dengan Ctrl+F:** `<h1` | **Posisi:** Di dalam `<main>`

**KODE SAAT INI:**
```html
<h1 class="title-xl" style="max-width:18ch;" data-i18n="about.title">Dikelola seperti rumah tinggal, bukan sekadar deretan pintu sewa.</h1>
```

**KODE PENGGANTI:**
```html
<h1 class="title-xl" style="max-width:18ch;" data-i18n="about.title">GANTI_DENGAN_HEADING_UTAMA_ABOUT</h1>
```
- **Catatan:** Pertahankan class CSS & tepat 1 `<h1>` per halaman. Sinkronkan key `data-i18n` di `assets/js/translations.js`.

#### H. Gambar Utama & Alt Text
- **File:** `pages/tentang.html` | **Cari dengan Ctrl+F:** `loading="eager"` | **Posisi:** Gambar utama pada `<main>`

**KODE SAAT INI:**
```html
<img src="../assets/images/07-akses-masuk-malam.jpg" alt="Pintu Masuk Hangat Malam Hari" loading="eager" width="1200" height="800" data-i18n-alt="gal.c7">
```

**KODE PENGGANTI:**
```html
<img src="../assets/images/07-akses-masuk-malam.jpg" alt="GANTI_DENGAN_ALT_DESKRIPTIF_FOTO_ASLI" loading="eager" width="1200" height="800" data-i18n-alt="GANTI_DENGAN_ALT_DESKRIPTIF_FOTO_ASLI">
```
- **Yang diubah:** nilai `alt` (dan `src` bila nama file berbeda). Pertahankan `loading`, `width`, `height`, serta `data-i18n-alt`.

#### I. Structured Data (JSON-LD)
- **File:** `pages/tentang.html` | **Cari dengan Ctrl+F:** `application/ld+json` | **Posisi:** Bagian bawah `<head>`

**KODE SAAT INI:**
```html
<script type="application/ld+json">
{
  "@context": "https://schema.org",
  "@type": "WebPage",
  "name": "Tentang Hunian — Kost Pendar",
  "url": "https://GANTI_DENGAN_DOMAIN_FINAL/pages/tentang.html",
  "description": "Profil pengelola, konsep hunian tenang, nilai perawatan bangunan, serta keunggulan lokasi Kost Pendar.",
  "isPartOf": {
    "@type": "WebSite",
    "name": "Kost Pendar",
    "url": "https://GANTI_DENGAN_DOMAIN_FINAL/"
  }
}
  </script>
```

**KODE PENGGANTI:**
```html
<script type="application/ld+json">
{
  "@context": "https://schema.org",
  "@type": "WebPage",
  "name": "GANTI_DENGAN_JUDUL_RESMI_ABOUT",
  "url": "https://DOMAINANDA.COM/pages/tentang.html",
  "description": "GANTI_DENGAN_DESKRIPSI_RESMI_ABOUT"
}
</script>
```
- **Catatan:** Pada `index.html` tipe schema adalah `LodgingBusiness` dan pada `pages/panduan.html` bertipe `FAQPage`. Jangan menambahkan rating/review fiktif.

#### J. Favicon
- **File:** `pages/tentang.html` | **Cari dengan Ctrl+F:** `rel="icon"` | **Posisi:** Di bawah Twitter Card

**KODE SAAT INI:**
```html
<link rel="icon" type="image/svg+xml" href="../favicon.svg">
```

**KODE PENGGANTI:**
```html
<link rel="icon" type="image/svg+xml" href="../favicon.svg">
```
- **Pemeriksaan:** Muat ulang browser (`Ctrl+Shift+R`) dan pastikan ikon tab berubah.

#### K. Breadcrumb & Tautan Internal — 02. Tentang Hunian
- **File:** `pages/tentang.html` | **Cari dengan Ctrl+F:** `class="breadcrumb"`
- **Posisi pemasangan:** Di bagian atas `<main>`.

**KODE SAAT INI:**
```html
<nav class="breadcrumb" aria-label="Breadcrumb">
          <a href="../index.html" data-i18n="common.home">Beranda</a>
          <span aria-hidden="true">/</span>
          <span aria-current="page" data-i18n="nav.about">Tentang Hunian</span>
        </nav>
```

**KODE PENGGANTI:**
```html
<nav class="breadcrumb" aria-label="Breadcrumb">
          <a href="../GANTI_FILE_BERANDA_JIKA_BERUBAH.html" data-i18n="common.home">Beranda</a>
          <span aria-hidden="true">/</span>
          <span aria-current="page" data-i18n="nav.about">Tentang Hunian</span>
        </nav>
```
- **Jangan ubah:** `aria-label="Breadcrumb"` dan `aria-current="page"`.
- **Pemeriksaan:** Klik tautan **Beranda** dan pastikan kembali ke `index.html`.
---

### 03. Tipe Kamar (`pages/tipe-kamar.html`)

#### A. Title Tag
- **File:** `pages/tipe-kamar.html` | **Cari dengan Ctrl+F:** `<title>` | **Posisi:** Di dalam `<head>`

**KODE SAAT INI:**
```html
<title>Tipe Kamar Kos — Kost Pendar</title>
```

**KODE PENGGANTI:**
```html
<title>GANTI_DENGAN_JUDUL_UNIK_ROOMS — GANTI_DENGAN_NAMA_BRAND</title>
```
- **Yang diubah:** teks judul (perbarui juga `seo.rooms.title` di `assets/js/translations.js`). **Jangan ubah:** tag `<title>...</title>`.
- **Pemeriksaan:** Buka `pages/tipe-kamar.html` dan cek teks tab browser.

#### B. Meta Description
- **File:** `pages/tipe-kamar.html` | **Cari dengan Ctrl+F:** `name="description"` | **Posisi:** Di bawah `<title>`

**KODE SAAT INI:**
```html
<meta name="description" content="Bandingkan kategori kamar Studio Standar, Studio Jendela, dan Suite Sudut lengkap dengan luas, fasilitas dalam kamar, dan kapasitas.">
```

**KODE PENGGANTI:**
```html
<meta name="description" content="GANTI_DENGAN_DESKRIPSI_UNIK_HALAMAN_ROOMS">
```
- **Yang diubah:** hanya isi `content` (serta `seo.rooms.desc` di `assets/js/translations.js`). **Pemeriksaan:** Pastikan unik per halaman di *View Page Source*.

#### C. Canonical URL
- **File:** `pages/tipe-kamar.html` | **Cari dengan Ctrl+F:** `rel="canonical"` | **Posisi:** Di bawah meta robots

**KODE SAAT INI:**
```html
<link rel="canonical" href="https://GANTI_DENGAN_DOMAIN_FINAL/pages/tipe-kamar.html">
```

**KODE PENGGANTI:**
```html
<link rel="canonical" href="https://DOMAINANDA.COM/pages/tipe-kamar.html">
```
- **Yang diubah:** ganti `GANTI_DENGAN_DOMAIN_FINAL` dengan domain HTTPS resmi. **Pemeriksaan:** Pastikan URL mengembalikan status HTTP 200.

#### D. Meta Robots
- **File:** `pages/tipe-kamar.html` | **Cari dengan Ctrl+F:** `name="robots"` | **Posisi:** Di bawah meta description

**KODE SAAT INI:**
```html
<meta name="robots" content="index, follow">
```

**KODE PENGGANTI:**
```html
<meta name="robots" content="index, follow">
```
- **Catatan:** Jangan gunakan `noindex` untuk halaman publik.

#### E. Open Graph
- **File:** `pages/tipe-kamar.html` | **Cari dengan Ctrl+F:** `property="og:type"` | **Posisi:** Di bawah canonical URL

**KODE SAAT INI:**
```html
<meta property="og:type" content="website">
<meta property="og:site_name" content="Kost Pendar">
<meta property="og:title" content="Tipe Kamar Kos — Kost Pendar">
<meta property="og:description" content="Bandingkan kategori kamar Studio Standar, Studio Jendela, dan Suite Sudut lengkap dengan luas, fasilitas dalam kamar, dan kapasitas.">
<meta property="og:url" content="https://GANTI_DENGAN_DOMAIN_FINAL/pages/tipe-kamar.html">
<meta property="og:image" content="https://GANTI_DENGAN_DOMAIN_FINAL/assets/images/18-og-kost-pendar.jpg">
<meta property="og:locale" content="id_ID">
<meta property="og:locale:alternate" content="en_US">
```

**KODE PENGGANTI:**
```html
<meta property="og:type" content="website">
<meta property="og:site_name" content="GANTI_DENGAN_NAMA_BRAND">
<meta property="og:title" content="GANTI_DENGAN_JUDUL_OG_ROOMS">
<meta property="og:description" content="GANTI_DENGAN_DESKRIPSI_OG_ROOMS">
<meta property="og:url" content="https://DOMAINANDA.COM/pages/tipe-kamar.html">
<meta property="og:image" content="https://DOMAINANDA.COM/assets/images/18-og-kost-pendar.jpg">
<meta property="og:locale" content="id_ID">
<meta property="og:locale:alternate" content="en_US">
```
- **Yang diubah:** `og:site_name`, `og:title`, `og:description`, `og:url`, `og:image`. **Pemeriksaan:** Uji link di debugger Open Graph setelah online.

#### F. Twitter / X Card
- **File:** `pages/tipe-kamar.html` | **Cari dengan Ctrl+F:** `name="twitter:card"` | **Posisi:** Di bawah Open Graph

**KODE SAAT INI:**
```html
<meta name="twitter:card" content="summary_large_image">
<meta name="twitter:title" content="Tipe Kamar Kos — Kost Pendar">
<meta name="twitter:description" content="Bandingkan kategori kamar Studio Standar, Studio Jendela, dan Suite Sudut lengkap dengan luas, fasilitas dalam kamar, dan kapasitas.">
<meta name="twitter:image" content="https://GANTI_DENGAN_DOMAIN_FINAL/assets/images/18-og-kost-pendar.jpg">
```

**KODE PENGGANTI:**
```html
<meta name="twitter:card" content="summary_large_image">
<meta name="twitter:title" content="GANTI_DENGAN_JUDUL_TWITTER_ROOMS">
<meta name="twitter:description" content="GANTI_DENGAN_DESKRIPSI_TWITTER_ROOMS">
<meta name="twitter:image" content="https://DOMAINANDA.COM/assets/images/18-og-kost-pendar.jpg">
```
- **Pemeriksaan:** Pastikan `twitter:image` dapat diakses publik.

#### G. Heading Utama (`<h1>`)
- **File:** `pages/tipe-kamar.html` | **Cari dengan Ctrl+F:** `<h1` | **Posisi:** Di dalam `<main>`

**KODE SAAT INI:**
```html
<h1 class="title-xl" style="max-width:18ch;" data-i18n="rooms.title">Pilihan kategori kamar dengan pencahayaan alami.</h1>
```

**KODE PENGGANTI:**
```html
<h1 class="title-xl" style="max-width:18ch;" data-i18n="rooms.title">GANTI_DENGAN_HEADING_UTAMA_ROOMS</h1>
```
- **Catatan:** Pertahankan class CSS & tepat 1 `<h1>` per halaman. Sinkronkan key `data-i18n` di `assets/js/translations.js`.

#### H. Gambar Utama & Alt Text
- **File:** `pages/tipe-kamar.html` | **Cari dengan Ctrl+F:** `loading="eager"` | **Posisi:** Gambar utama pada `<main>`

**KODE SAAT INI:**
```html
<img src="../assets/images/14-detail-linen-glacier.jpg" alt="Detail Linen Glacier White" loading="eager" width="1200" height="800" data-i18n-alt="gal.c14">
```

**KODE PENGGANTI:**
```html
<img src="../assets/images/14-detail-linen-glacier.jpg" alt="GANTI_DENGAN_ALT_DESKRIPTIF_FOTO_ASLI" loading="eager" width="1200" height="800" data-i18n-alt="GANTI_DENGAN_ALT_DESKRIPTIF_FOTO_ASLI">
```
- **Yang diubah:** nilai `alt` (dan `src` bila nama file berbeda). Pertahankan `loading`, `width`, `height`, serta `data-i18n-alt`.

#### I. Structured Data (JSON-LD)
- **File:** `pages/tipe-kamar.html` | **Cari dengan Ctrl+F:** `application/ld+json` | **Posisi:** Bagian bawah `<head>`

**KODE SAAT INI:**
```html
<script type="application/ld+json">
{
  "@context": "https://schema.org",
  "@type": "WebPage",
  "name": "Tipe Kamar Kos — Kost Pendar",
  "url": "https://GANTI_DENGAN_DOMAIN_FINAL/pages/tipe-kamar.html",
  "description": "Bandingkan kategori kamar Studio Standar, Studio Jendela, dan Suite Sudut lengkap dengan luas, fasilitas dalam kamar, dan kapasitas.",
  "isPartOf": {
    "@type": "WebSite",
    "name": "Kost Pendar",
    "url": "https://GANTI_DENGAN_DOMAIN_FINAL/"
  }
}
  </script>
```

**KODE PENGGANTI:**
```html
<script type="application/ld+json">
{
  "@context": "https://schema.org",
  "@type": "WebPage",
  "name": "GANTI_DENGAN_JUDUL_RESMI_ROOMS",
  "url": "https://DOMAINANDA.COM/pages/tipe-kamar.html",
  "description": "GANTI_DENGAN_DESKRIPSI_RESMI_ROOMS"
}
</script>
```
- **Catatan:** Pada `index.html` tipe schema adalah `LodgingBusiness` dan pada `pages/panduan.html` bertipe `FAQPage`. Jangan menambahkan rating/review fiktif.

#### J. Favicon
- **File:** `pages/tipe-kamar.html` | **Cari dengan Ctrl+F:** `rel="icon"` | **Posisi:** Di bawah Twitter Card

**KODE SAAT INI:**
```html
<link rel="icon" type="image/svg+xml" href="../favicon.svg">
```

**KODE PENGGANTI:**
```html
<link rel="icon" type="image/svg+xml" href="../favicon.svg">
```
- **Pemeriksaan:** Muat ulang browser (`Ctrl+Shift+R`) dan pastikan ikon tab berubah.

#### K. Breadcrumb & Tautan Internal — 03. Tipe Kamar
- **File:** `pages/tipe-kamar.html` | **Cari dengan Ctrl+F:** `class="breadcrumb"`
- **Posisi pemasangan:** Di bagian atas `<main>`.

**KODE SAAT INI:**
```html
<nav class="breadcrumb" aria-label="Breadcrumb">
          <a href="../index.html" data-i18n="common.home">Beranda</a>
          <span aria-hidden="true">/</span>
          <span aria-current="page" data-i18n="nav.rooms">Tipe Kamar</span>
        </nav>
```

**KODE PENGGANTI:**
```html
<nav class="breadcrumb" aria-label="Breadcrumb">
          <a href="../GANTI_FILE_BERANDA_JIKA_BERUBAH.html" data-i18n="common.home">Beranda</a>
          <span aria-hidden="true">/</span>
          <span aria-current="page" data-i18n="nav.rooms">Tipe Kamar</span>
        </nav>
```
- **Jangan ubah:** `aria-label="Breadcrumb"` dan `aria-current="page"`.
- **Pemeriksaan:** Klik tautan **Beranda** dan pastikan kembali ke `index.html`.
---

### 04. Detail Kamar (`pages/detail-kamar.html`)

#### A. Title Tag
- **File:** `pages/detail-kamar.html` | **Cari dengan Ctrl+F:** `<title>` | **Posisi:** Di dalam `<head>`

**KODE SAAT INI:**
```html
<title>Detail Kamar Studio Jendela — Kost Pendar</title>
```

**KODE PENGGANTI:**
```html
<title>GANTI_DENGAN_JUDUL_UNIK_ROOM-DETAIL — GANTI_DENGAN_NAMA_BRAND</title>
```
- **Yang diubah:** teks judul (perbarui juga `seo.room-detail.title` di `assets/js/translations.js`). **Jangan ubah:** tag `<title>...</title>`.
- **Pemeriksaan:** Buka `pages/detail-kamar.html` dan cek teks tab browser.

#### B. Meta Description
- **File:** `pages/detail-kamar.html` | **Cari dengan Ctrl+F:** `name="description"` | **Posisi:** Di bawah `<title>`

**KODE SAAT INI:**
```html
<meta name="description" content="Informasi lengkap ukuran 18 m², pencahayaan alami, kamar mandi dalam, harga sewa indikatif, deposit, dan cara konfirmasi unit.">
```

**KODE PENGGANTI:**
```html
<meta name="description" content="GANTI_DENGAN_DESKRIPSI_UNIK_HALAMAN_ROOM-DETAIL">
```
- **Yang diubah:** hanya isi `content` (serta `seo.room-detail.desc` di `assets/js/translations.js`). **Pemeriksaan:** Pastikan unik per halaman di *View Page Source*.

#### C. Canonical URL
- **File:** `pages/detail-kamar.html` | **Cari dengan Ctrl+F:** `rel="canonical"` | **Posisi:** Di bawah meta robots

**KODE SAAT INI:**
```html
<link rel="canonical" href="https://GANTI_DENGAN_DOMAIN_FINAL/pages/detail-kamar.html">
```

**KODE PENGGANTI:**
```html
<link rel="canonical" href="https://DOMAINANDA.COM/pages/detail-kamar.html">
```
- **Yang diubah:** ganti `GANTI_DENGAN_DOMAIN_FINAL` dengan domain HTTPS resmi. **Pemeriksaan:** Pastikan URL mengembalikan status HTTP 200.

#### D. Meta Robots
- **File:** `pages/detail-kamar.html` | **Cari dengan Ctrl+F:** `name="robots"` | **Posisi:** Di bawah meta description

**KODE SAAT INI:**
```html
<meta name="robots" content="index, follow">
```

**KODE PENGGANTI:**
```html
<meta name="robots" content="index, follow">
```
- **Catatan:** Jangan gunakan `noindex` untuk halaman publik.

#### E. Open Graph
- **File:** `pages/detail-kamar.html` | **Cari dengan Ctrl+F:** `property="og:type"` | **Posisi:** Di bawah canonical URL

**KODE SAAT INI:**
```html
<meta property="og:type" content="website">
<meta property="og:site_name" content="Kost Pendar">
<meta property="og:title" content="Detail Kamar Studio Jendela — Kost Pendar">
<meta property="og:description" content="Informasi lengkap ukuran 18 m², pencahayaan alami, kamar mandi dalam, harga sewa indikatif, deposit, dan cara konfirmasi unit.">
<meta property="og:url" content="https://GANTI_DENGAN_DOMAIN_FINAL/pages/detail-kamar.html">
<meta property="og:image" content="https://GANTI_DENGAN_DOMAIN_FINAL/assets/images/18-og-kost-pendar.jpg">
<meta property="og:locale" content="id_ID">
<meta property="og:locale:alternate" content="en_US">
```

**KODE PENGGANTI:**
```html
<meta property="og:type" content="website">
<meta property="og:site_name" content="GANTI_DENGAN_NAMA_BRAND">
<meta property="og:title" content="GANTI_DENGAN_JUDUL_OG_ROOM-DETAIL">
<meta property="og:description" content="GANTI_DENGAN_DESKRIPSI_OG_ROOM-DETAIL">
<meta property="og:url" content="https://DOMAINANDA.COM/pages/detail-kamar.html">
<meta property="og:image" content="https://DOMAINANDA.COM/assets/images/18-og-kost-pendar.jpg">
<meta property="og:locale" content="id_ID">
<meta property="og:locale:alternate" content="en_US">
```
- **Yang diubah:** `og:site_name`, `og:title`, `og:description`, `og:url`, `og:image`. **Pemeriksaan:** Uji link di debugger Open Graph setelah online.

#### F. Twitter / X Card
- **File:** `pages/detail-kamar.html` | **Cari dengan Ctrl+F:** `name="twitter:card"` | **Posisi:** Di bawah Open Graph

**KODE SAAT INI:**
```html
<meta name="twitter:card" content="summary_large_image">
<meta name="twitter:title" content="Detail Kamar Studio Jendela — Kost Pendar">
<meta name="twitter:description" content="Informasi lengkap ukuran 18 m², pencahayaan alami, kamar mandi dalam, harga sewa indikatif, deposit, dan cara konfirmasi unit.">
<meta name="twitter:image" content="https://GANTI_DENGAN_DOMAIN_FINAL/assets/images/18-og-kost-pendar.jpg">
```

**KODE PENGGANTI:**
```html
<meta name="twitter:card" content="summary_large_image">
<meta name="twitter:title" content="GANTI_DENGAN_JUDUL_TWITTER_ROOM-DETAIL">
<meta name="twitter:description" content="GANTI_DENGAN_DESKRIPSI_TWITTER_ROOM-DETAIL">
<meta name="twitter:image" content="https://DOMAINANDA.COM/assets/images/18-og-kost-pendar.jpg">
```
- **Pemeriksaan:** Pastikan `twitter:image` dapat diakses publik.

#### G. Heading Utama (`<h1>`)
- **File:** `pages/detail-kamar.html` | **Cari dengan Ctrl+F:** `<h1` | **Posisi:** Di dalam `<main>`

**KODE SAAT INI:**
```html
<h1 class="title-xl" style="max-width:20ch;" data-i18n="rd.title">Studio Jendela — 18 m² dengan bukaan penuh ke taman.</h1>
```

**KODE PENGGANTI:**
```html
<h1 class="title-xl" style="max-width:20ch;" data-i18n="rd.title">GANTI_DENGAN_HEADING_UTAMA_ROOM-DETAIL</h1>
```
- **Catatan:** Pertahankan class CSS & tepat 1 `<h1>` per halaman. Sinkronkan key `data-i18n` di `assets/js/translations.js`.

#### H. Gambar Utama & Alt Text
- **File:** `pages/detail-kamar.html` | **Cari dengan Ctrl+F:** `loading="eager"` | **Posisi:** Gambar utama pada `<main>`

**KODE SAAT INI:**
```html
<img src="../assets/images/02-kamar-studio-utama.jpg" alt="Kamar Studio Jendela" loading="eager" width="1200" height="900" data-i18n-alt="gal.c2">
```

**KODE PENGGANTI:**
```html
<img src="../assets/images/02-kamar-studio-utama.jpg" alt="GANTI_DENGAN_ALT_DESKRIPTIF_FOTO_ASLI" loading="eager" width="1200" height="900" data-i18n-alt="GANTI_DENGAN_ALT_DESKRIPTIF_FOTO_ASLI">
```
- **Yang diubah:** nilai `alt` (dan `src` bila nama file berbeda). Pertahankan `loading`, `width`, `height`, serta `data-i18n-alt`.

#### I. Structured Data (JSON-LD)
- **File:** `pages/detail-kamar.html` | **Cari dengan Ctrl+F:** `application/ld+json` | **Posisi:** Bagian bawah `<head>`

**KODE SAAT INI:**
```html
<script type="application/ld+json">
{
  "@context": "https://schema.org",
  "@type": "WebPage",
  "name": "Detail Kamar Studio Jendela — Kost Pendar",
  "url": "https://GANTI_DENGAN_DOMAIN_FINAL/pages/detail-kamar.html",
  "description": "Informasi lengkap ukuran 18 m², pencahayaan alami, kamar mandi dalam, harga sewa indikatif, deposit, dan cara konfirmasi unit.",
  "isPartOf": {
    "@type": "WebSite",
    "name": "Kost Pendar",
    "url": "https://GANTI_DENGAN_DOMAIN_FINAL/"
  }
}
  </script>
```

**KODE PENGGANTI:**
```html
<script type="application/ld+json">
{
  "@context": "https://schema.org",
  "@type": "WebPage",
  "name": "GANTI_DENGAN_JUDUL_RESMI_ROOM-DETAIL",
  "url": "https://DOMAINANDA.COM/pages/detail-kamar.html",
  "description": "GANTI_DENGAN_DESKRIPSI_RESMI_ROOM-DETAIL"
}
</script>
```
- **Catatan:** Pada `index.html` tipe schema adalah `LodgingBusiness` dan pada `pages/panduan.html` bertipe `FAQPage`. Jangan menambahkan rating/review fiktif.

#### J. Favicon
- **File:** `pages/detail-kamar.html` | **Cari dengan Ctrl+F:** `rel="icon"` | **Posisi:** Di bawah Twitter Card

**KODE SAAT INI:**
```html
<link rel="icon" type="image/svg+xml" href="../favicon.svg">
```

**KODE PENGGANTI:**
```html
<link rel="icon" type="image/svg+xml" href="../favicon.svg">
```
- **Pemeriksaan:** Muat ulang browser (`Ctrl+Shift+R`) dan pastikan ikon tab berubah.

#### K. Breadcrumb & Tautan Internal — 04. Detail Kamar
- **File:** `pages/detail-kamar.html` | **Cari dengan Ctrl+F:** `class="breadcrumb"`
- **Posisi pemasangan:** Di bagian atas `<main>`.

**KODE SAAT INI:**
```html
<nav class="breadcrumb" aria-label="Breadcrumb">
          <a href="../index.html" data-i18n="common.home">Beranda</a>
          <span aria-hidden="true">/</span>
          <span aria-current="page" data-i18n="nav.room_detail">Detail Kamar</span>
        </nav>
```

**KODE PENGGANTI:**
```html
<nav class="breadcrumb" aria-label="Breadcrumb">
          <a href="../GANTI_FILE_BERANDA_JIKA_BERUBAH.html" data-i18n="common.home">Beranda</a>
          <span aria-hidden="true">/</span>
          <span aria-current="page" data-i18n="nav.room_detail">Detail Kamar</span>
        </nav>
```
- **Jangan ubah:** `aria-label="Breadcrumb"` dan `aria-current="page"`.
- **Pemeriksaan:** Klik tautan **Beranda** dan pastikan kembali ke `index.html`.
---

### 05. Fasilitas Bersama (`pages/fasilitas.html`)

#### A. Title Tag
- **File:** `pages/fasilitas.html` | **Cari dengan Ctrl+F:** `<title>` | **Posisi:** Di dalam `<head>`

**KODE SAAT INI:**
```html
<title>Fasilitas Bersama — Kost Pendar</title>
```

**KODE PENGGANTI:**
```html
<title>GANTI_DENGAN_JUDUL_UNIK_FACILITIES — GANTI_DENGAN_NAMA_BRAND</title>
```
- **Yang diubah:** teks judul (perbarui juga `seo.facilities.title` di `assets/js/translations.js`). **Jangan ubah:** tag `<title>...</title>`.
- **Pemeriksaan:** Buka `pages/fasilitas.html` dan cek teks tab browser.

#### B. Meta Description
- **File:** `pages/fasilitas.html` | **Cari dengan Ctrl+F:** `name="description"` | **Posisi:** Di bawah `<title>`

**KODE SAAT INI:**
```html
<meta name="description" content="Daftar dapur bersama terrazzo, ruang makan komunal, area laundry, Wi-Fi, parkir motor tertutup, dan sistem akses aman.">
```

**KODE PENGGANTI:**
```html
<meta name="description" content="GANTI_DENGAN_DESKRIPSI_UNIK_HALAMAN_FACILITIES">
```
- **Yang diubah:** hanya isi `content` (serta `seo.facilities.desc` di `assets/js/translations.js`). **Pemeriksaan:** Pastikan unik per halaman di *View Page Source*.

#### C. Canonical URL
- **File:** `pages/fasilitas.html` | **Cari dengan Ctrl+F:** `rel="canonical"` | **Posisi:** Di bawah meta robots

**KODE SAAT INI:**
```html
<link rel="canonical" href="https://GANTI_DENGAN_DOMAIN_FINAL/pages/fasilitas.html">
```

**KODE PENGGANTI:**
```html
<link rel="canonical" href="https://DOMAINANDA.COM/pages/fasilitas.html">
```
- **Yang diubah:** ganti `GANTI_DENGAN_DOMAIN_FINAL` dengan domain HTTPS resmi. **Pemeriksaan:** Pastikan URL mengembalikan status HTTP 200.

#### D. Meta Robots
- **File:** `pages/fasilitas.html` | **Cari dengan Ctrl+F:** `name="robots"` | **Posisi:** Di bawah meta description

**KODE SAAT INI:**
```html
<meta name="robots" content="index, follow">
```

**KODE PENGGANTI:**
```html
<meta name="robots" content="index, follow">
```
- **Catatan:** Jangan gunakan `noindex` untuk halaman publik.

#### E. Open Graph
- **File:** `pages/fasilitas.html` | **Cari dengan Ctrl+F:** `property="og:type"` | **Posisi:** Di bawah canonical URL

**KODE SAAT INI:**
```html
<meta property="og:type" content="website">
<meta property="og:site_name" content="Kost Pendar">
<meta property="og:title" content="Fasilitas Bersama — Kost Pendar">
<meta property="og:description" content="Daftar dapur bersama terrazzo, ruang makan komunal, area laundry, Wi-Fi, parkir motor tertutup, dan sistem akses aman.">
<meta property="og:url" content="https://GANTI_DENGAN_DOMAIN_FINAL/pages/fasilitas.html">
<meta property="og:image" content="https://GANTI_DENGAN_DOMAIN_FINAL/assets/images/18-og-kost-pendar.jpg">
<meta property="og:locale" content="id_ID">
<meta property="og:locale:alternate" content="en_US">
```

**KODE PENGGANTI:**
```html
<meta property="og:type" content="website">
<meta property="og:site_name" content="GANTI_DENGAN_NAMA_BRAND">
<meta property="og:title" content="GANTI_DENGAN_JUDUL_OG_FACILITIES">
<meta property="og:description" content="GANTI_DENGAN_DESKRIPSI_OG_FACILITIES">
<meta property="og:url" content="https://DOMAINANDA.COM/pages/fasilitas.html">
<meta property="og:image" content="https://DOMAINANDA.COM/assets/images/18-og-kost-pendar.jpg">
<meta property="og:locale" content="id_ID">
<meta property="og:locale:alternate" content="en_US">
```
- **Yang diubah:** `og:site_name`, `og:title`, `og:description`, `og:url`, `og:image`. **Pemeriksaan:** Uji link di debugger Open Graph setelah online.

#### F. Twitter / X Card
- **File:** `pages/fasilitas.html` | **Cari dengan Ctrl+F:** `name="twitter:card"` | **Posisi:** Di bawah Open Graph

**KODE SAAT INI:**
```html
<meta name="twitter:card" content="summary_large_image">
<meta name="twitter:title" content="Fasilitas Bersama — Kost Pendar">
<meta name="twitter:description" content="Daftar dapur bersama terrazzo, ruang makan komunal, area laundry, Wi-Fi, parkir motor tertutup, dan sistem akses aman.">
<meta name="twitter:image" content="https://GANTI_DENGAN_DOMAIN_FINAL/assets/images/18-og-kost-pendar.jpg">
```

**KODE PENGGANTI:**
```html
<meta name="twitter:card" content="summary_large_image">
<meta name="twitter:title" content="GANTI_DENGAN_JUDUL_TWITTER_FACILITIES">
<meta name="twitter:description" content="GANTI_DENGAN_DESKRIPSI_TWITTER_FACILITIES">
<meta name="twitter:image" content="https://DOMAINANDA.COM/assets/images/18-og-kost-pendar.jpg">
```
- **Pemeriksaan:** Pastikan `twitter:image` dapat diakses publik.

#### G. Heading Utama (`<h1>`)
- **File:** `pages/fasilitas.html` | **Cari dengan Ctrl+F:** `<h1` | **Posisi:** Di dalam `<main>`

**KODE SAAT INI:**
```html
<h1 class="title-xl" style="max-width:20ch;" data-i18n="fac.title">Ruang penunjang yang dirancang rapi untuk keseharian penghuni.</h1>
```

**KODE PENGGANTI:**
```html
<h1 class="title-xl" style="max-width:20ch;" data-i18n="fac.title">GANTI_DENGAN_HEADING_UTAMA_FACILITIES</h1>
```
- **Catatan:** Pertahankan class CSS & tepat 1 `<h1>` per halaman. Sinkronkan key `data-i18n` di `assets/js/translations.js`.

#### H. Gambar Utama & Alt Text
- **File:** `pages/fasilitas.html` | **Cari dengan Ctrl+F:** `loading="eager"` | **Posisi:** Gambar utama pada `<main>`

**KODE SAAT INI:**
```html
<img src="../assets/images/05-dapur-ruang-bersama.jpg" alt="Dapur &amp; Ruang Makan Bersama" loading="eager" width="1200" height="800" data-i18n-alt="gal.c5">
```

**KODE PENGGANTI:**
```html
<img src="../assets/images/05-dapur-ruang-bersama.jpg" alt="GANTI_DENGAN_ALT_DESKRIPTIF_FOTO_ASLI" loading="eager" width="1200" height="800" data-i18n-alt="GANTI_DENGAN_ALT_DESKRIPTIF_FOTO_ASLI">
```
- **Yang diubah:** nilai `alt` (dan `src` bila nama file berbeda). Pertahankan `loading`, `width`, `height`, serta `data-i18n-alt`.

#### I. Structured Data (JSON-LD)
- **File:** `pages/fasilitas.html` | **Cari dengan Ctrl+F:** `application/ld+json` | **Posisi:** Bagian bawah `<head>`

**KODE SAAT INI:**
```html
<script type="application/ld+json">
{
  "@context": "https://schema.org",
  "@type": "WebPage",
  "name": "Fasilitas Bersama — Kost Pendar",
  "url": "https://GANTI_DENGAN_DOMAIN_FINAL/pages/fasilitas.html",
  "description": "Daftar dapur bersama terrazzo, ruang makan komunal, area laundry, Wi-Fi, parkir motor tertutup, dan sistem akses aman.",
  "isPartOf": {
    "@type": "WebSite",
    "name": "Kost Pendar",
    "url": "https://GANTI_DENGAN_DOMAIN_FINAL/"
  }
}
  </script>
```

**KODE PENGGANTI:**
```html
<script type="application/ld+json">
{
  "@context": "https://schema.org",
  "@type": "WebPage",
  "name": "GANTI_DENGAN_JUDUL_RESMI_FACILITIES",
  "url": "https://DOMAINANDA.COM/pages/fasilitas.html",
  "description": "GANTI_DENGAN_DESKRIPSI_RESMI_FACILITIES"
}
</script>
```
- **Catatan:** Pada `index.html` tipe schema adalah `LodgingBusiness` dan pada `pages/panduan.html` bertipe `FAQPage`. Jangan menambahkan rating/review fiktif.

#### J. Favicon
- **File:** `pages/fasilitas.html` | **Cari dengan Ctrl+F:** `rel="icon"` | **Posisi:** Di bawah Twitter Card

**KODE SAAT INI:**
```html
<link rel="icon" type="image/svg+xml" href="../favicon.svg">
```

**KODE PENGGANTI:**
```html
<link rel="icon" type="image/svg+xml" href="../favicon.svg">
```
- **Pemeriksaan:** Muat ulang browser (`Ctrl+Shift+R`) dan pastikan ikon tab berubah.

#### K. Breadcrumb & Tautan Internal — 05. Fasilitas Bersama
- **File:** `pages/fasilitas.html` | **Cari dengan Ctrl+F:** `class="breadcrumb"`
- **Posisi pemasangan:** Di bagian atas `<main>`.

**KODE SAAT INI:**
```html
<nav class="breadcrumb" aria-label="Breadcrumb">
          <a href="../index.html" data-i18n="common.home">Beranda</a>
          <span aria-hidden="true">/</span>
          <span aria-current="page" data-i18n="nav.facilities">Fasilitas Bersama</span>
        </nav>
```

**KODE PENGGANTI:**
```html
<nav class="breadcrumb" aria-label="Breadcrumb">
          <a href="../GANTI_FILE_BERANDA_JIKA_BERUBAH.html" data-i18n="common.home">Beranda</a>
          <span aria-hidden="true">/</span>
          <span aria-current="page" data-i18n="nav.facilities">Fasilitas Bersama</span>
        </nav>
```
- **Jangan ubah:** `aria-label="Breadcrumb"` dan `aria-current="page"`.
- **Pemeriksaan:** Klik tautan **Beranda** dan pastikan kembali ke `index.html`.
---

### 06. Harga & Periode Sewa (`pages/harga.html`)

#### A. Title Tag
- **File:** `pages/harga.html` | **Cari dengan Ctrl+F:** `<title>` | **Posisi:** Di dalam `<head>`

**KODE SAAT INI:**
```html
<title>Harga &amp; Periode Sewa — Kost Pendar</title>
```

**KODE PENGGANTI:**
```html
<title>GANTI_DENGAN_JUDUL_UNIK_PRICING — GANTI_DENGAN_NAMA_BRAND</title>
```
- **Yang diubah:** teks judul (perbarui juga `seo.pricing.title` di `assets/js/translations.js`). **Jangan ubah:** tag `<title>...</title>`.
- **Pemeriksaan:** Buka `pages/harga.html` dan cek teks tab browser.

#### B. Meta Description
- **File:** `pages/harga.html` | **Cari dengan Ctrl+F:** `name="description"` | **Posisi:** Di bawah `<title>`

**KODE SAAT INI:**
```html
<meta name="description" content="Rincian tarif sewa bulanan, kuartalan, dan tahunan (data contoh), deposit jaminan, biaya tambahan listrik, dan syarat pembayaran.">
```

**KODE PENGGANTI:**
```html
<meta name="description" content="GANTI_DENGAN_DESKRIPSI_UNIK_HALAMAN_PRICING">
```
- **Yang diubah:** hanya isi `content` (serta `seo.pricing.desc` di `assets/js/translations.js`). **Pemeriksaan:** Pastikan unik per halaman di *View Page Source*.

#### C. Canonical URL
- **File:** `pages/harga.html` | **Cari dengan Ctrl+F:** `rel="canonical"` | **Posisi:** Di bawah meta robots

**KODE SAAT INI:**
```html
<link rel="canonical" href="https://GANTI_DENGAN_DOMAIN_FINAL/pages/harga.html">
```

**KODE PENGGANTI:**
```html
<link rel="canonical" href="https://DOMAINANDA.COM/pages/harga.html">
```
- **Yang diubah:** ganti `GANTI_DENGAN_DOMAIN_FINAL` dengan domain HTTPS resmi. **Pemeriksaan:** Pastikan URL mengembalikan status HTTP 200.

#### D. Meta Robots
- **File:** `pages/harga.html` | **Cari dengan Ctrl+F:** `name="robots"` | **Posisi:** Di bawah meta description

**KODE SAAT INI:**
```html
<meta name="robots" content="index, follow">
```

**KODE PENGGANTI:**
```html
<meta name="robots" content="index, follow">
```
- **Catatan:** Jangan gunakan `noindex` untuk halaman publik.

#### E. Open Graph
- **File:** `pages/harga.html` | **Cari dengan Ctrl+F:** `property="og:type"` | **Posisi:** Di bawah canonical URL

**KODE SAAT INI:**
```html
<meta property="og:type" content="website">
<meta property="og:site_name" content="Kost Pendar">
<meta property="og:title" content="Harga &amp; Periode Sewa — Kost Pendar">
<meta property="og:description" content="Rincian tarif sewa bulanan, kuartalan, dan tahunan (data contoh), deposit jaminan, biaya tambahan listrik, dan syarat pembayaran.">
<meta property="og:url" content="https://GANTI_DENGAN_DOMAIN_FINAL/pages/harga.html">
<meta property="og:image" content="https://GANTI_DENGAN_DOMAIN_FINAL/assets/images/18-og-kost-pendar.jpg">
<meta property="og:locale" content="id_ID">
<meta property="og:locale:alternate" content="en_US">
```

**KODE PENGGANTI:**
```html
<meta property="og:type" content="website">
<meta property="og:site_name" content="GANTI_DENGAN_NAMA_BRAND">
<meta property="og:title" content="GANTI_DENGAN_JUDUL_OG_PRICING">
<meta property="og:description" content="GANTI_DENGAN_DESKRIPSI_OG_PRICING">
<meta property="og:url" content="https://DOMAINANDA.COM/pages/harga.html">
<meta property="og:image" content="https://DOMAINANDA.COM/assets/images/18-og-kost-pendar.jpg">
<meta property="og:locale" content="id_ID">
<meta property="og:locale:alternate" content="en_US">
```
- **Yang diubah:** `og:site_name`, `og:title`, `og:description`, `og:url`, `og:image`. **Pemeriksaan:** Uji link di debugger Open Graph setelah online.

#### F. Twitter / X Card
- **File:** `pages/harga.html` | **Cari dengan Ctrl+F:** `name="twitter:card"` | **Posisi:** Di bawah Open Graph

**KODE SAAT INI:**
```html
<meta name="twitter:card" content="summary_large_image">
<meta name="twitter:title" content="Harga &amp; Periode Sewa — Kost Pendar">
<meta name="twitter:description" content="Rincian tarif sewa bulanan, kuartalan, dan tahunan (data contoh), deposit jaminan, biaya tambahan listrik, dan syarat pembayaran.">
<meta name="twitter:image" content="https://GANTI_DENGAN_DOMAIN_FINAL/assets/images/18-og-kost-pendar.jpg">
```

**KODE PENGGANTI:**
```html
<meta name="twitter:card" content="summary_large_image">
<meta name="twitter:title" content="GANTI_DENGAN_JUDUL_TWITTER_PRICING">
<meta name="twitter:description" content="GANTI_DENGAN_DESKRIPSI_TWITTER_PRICING">
<meta name="twitter:image" content="https://DOMAINANDA.COM/assets/images/18-og-kost-pendar.jpg">
```
- **Pemeriksaan:** Pastikan `twitter:image` dapat diakses publik.

#### G. Heading Utama (`<h1>`)
- **File:** `pages/harga.html` | **Cari dengan Ctrl+F:** `<h1` | **Posisi:** Di dalam `<main>`

**KODE SAAT INI:**
```html
<h1 class="title-xl" style="max-width:18ch;" data-i18n="pr.title">Skema tarif transparan tanpa biaya tersembunyi.</h1>
```

**KODE PENGGANTI:**
```html
<h1 class="title-xl" style="max-width:18ch;" data-i18n="pr.title">GANTI_DENGAN_HEADING_UTAMA_PRICING</h1>
```
- **Catatan:** Pertahankan class CSS & tepat 1 `<h1>` per halaman. Sinkronkan key `data-i18n` di `assets/js/translations.js`.

#### H. Gambar Utama & Alt Text
- **File:** `pages/harga.html` | **Cari dengan Ctrl+F:** `loading="eager"` | **Posisi:** Gambar utama pada `<main>`

**KODE SAAT INI:**
```html
<img src="../assets/images/03-kamar-suite-sudut.jpg" alt="Kamar Suite Sudut" loading="lazy" width="1200" height="900" data-i18n-alt="gal.c3">
```

**KODE PENGGANTI:**
```html
<img src="../assets/images/03-kamar-suite-sudut.jpg" alt="GANTI_DENGAN_ALT_DESKRIPTIF_FOTO_ASLI" loading="lazy" width="1200" height="900" data-i18n-alt="GANTI_DENGAN_ALT_DESKRIPTIF_FOTO_ASLI">
```
- **Yang diubah:** nilai `alt` (dan `src` bila nama file berbeda). Pertahankan `loading`, `width`, `height`, serta `data-i18n-alt`.

#### I. Structured Data (JSON-LD)
- **File:** `pages/harga.html` | **Cari dengan Ctrl+F:** `application/ld+json` | **Posisi:** Bagian bawah `<head>`

**KODE SAAT INI:**
```html
<script type="application/ld+json">
{
  "@context": "https://schema.org",
  "@type": "WebPage",
  "name": "Harga & Periode Sewa — Kost Pendar",
  "url": "https://GANTI_DENGAN_DOMAIN_FINAL/pages/harga.html",
  "description": "Rincian tarif sewa bulanan, kuartalan, dan tahunan (data contoh), deposit jaminan, biaya tambahan listrik, dan syarat pembayaran.",
  "isPartOf": {
    "@type": "WebSite",
    "name": "Kost Pendar",
    "url": "https://GANTI_DENGAN_DOMAIN_FINAL/"
  }
}
  </script>
```

**KODE PENGGANTI:**
```html
<script type="application/ld+json">
{
  "@context": "https://schema.org",
  "@type": "WebPage",
  "name": "GANTI_DENGAN_JUDUL_RESMI_PRICING",
  "url": "https://DOMAINANDA.COM/pages/harga.html",
  "description": "GANTI_DENGAN_DESKRIPSI_RESMI_PRICING"
}
</script>
```
- **Catatan:** Pada `index.html` tipe schema adalah `LodgingBusiness` dan pada `pages/panduan.html` bertipe `FAQPage`. Jangan menambahkan rating/review fiktif.

#### J. Favicon
- **File:** `pages/harga.html` | **Cari dengan Ctrl+F:** `rel="icon"` | **Posisi:** Di bawah Twitter Card

**KODE SAAT INI:**
```html
<link rel="icon" type="image/svg+xml" href="../favicon.svg">
```

**KODE PENGGANTI:**
```html
<link rel="icon" type="image/svg+xml" href="../favicon.svg">
```
- **Pemeriksaan:** Muat ulang browser (`Ctrl+Shift+R`) dan pastikan ikon tab berubah.

#### K. Breadcrumb & Tautan Internal — 06. Harga & Periode Sewa
- **File:** `pages/harga.html` | **Cari dengan Ctrl+F:** `class="breadcrumb"`
- **Posisi pemasangan:** Di bagian atas `<main>`.

**KODE SAAT INI:**
```html
<nav class="breadcrumb" aria-label="Breadcrumb">
          <a href="../index.html" data-i18n="common.home">Beranda</a>
          <span aria-hidden="true">/</span>
          <span aria-current="page" data-i18n="nav.pricing">Harga &amp; Sewa</span>
        </nav>
```

**KODE PENGGANTI:**
```html
<nav class="breadcrumb" aria-label="Breadcrumb">
          <a href="../GANTI_FILE_BERANDA_JIKA_BERUBAH.html" data-i18n="common.home">Beranda</a>
          <span aria-hidden="true">/</span>
          <span aria-current="page" data-i18n="nav.pricing">Harga &amp; Sewa</span>
        </nav>
```
- **Jangan ubah:** `aria-label="Breadcrumb"` dan `aria-current="page"`.
- **Pemeriksaan:** Klik tautan **Beranda** dan pastikan kembali ke `index.html`.
---

### 07. Lokasi & Lingkungan (`pages/lokasi.html`)

#### A. Title Tag
- **File:** `pages/lokasi.html` | **Cari dengan Ctrl+F:** `<title>` | **Posisi:** Di dalam `<head>`

**KODE SAAT INI:**
```html
<title>Lokasi &amp; Lingkungan — Kost Pendar</title>
```

**KODE PENGGANTI:**
```html
<title>GANTI_DENGAN_JUDUL_UNIK_LOCATION — GANTI_DENGAN_NAMA_BRAND</title>
```
- **Yang diubah:** teks judul (perbarui juga `seo.location.title` di `assets/js/translations.js`). **Jangan ubah:** tag `<title>...</title>`.
- **Pemeriksaan:** Buka `pages/lokasi.html` dan cek teks tab browser.

#### B. Meta Description
- **File:** `pages/lokasi.html` | **Cari dengan Ctrl+F:** `name="description"` | **Posisi:** Di bawah `<title>`

**KODE SAAT INI:**
```html
<meta name="description" content="Peta Google Maps contoh, estimasi jarak ke area perkantoran, kampus, halte transportasi, serta fasilitas harian sekitar Kost Pendar.">
```

**KODE PENGGANTI:**
```html
<meta name="description" content="GANTI_DENGAN_DESKRIPSI_UNIK_HALAMAN_LOCATION">
```
- **Yang diubah:** hanya isi `content` (serta `seo.location.desc` di `assets/js/translations.js`). **Pemeriksaan:** Pastikan unik per halaman di *View Page Source*.

#### C. Canonical URL
- **File:** `pages/lokasi.html` | **Cari dengan Ctrl+F:** `rel="canonical"` | **Posisi:** Di bawah meta robots

**KODE SAAT INI:**
```html
<link rel="canonical" href="https://GANTI_DENGAN_DOMAIN_FINAL/pages/lokasi.html">
```

**KODE PENGGANTI:**
```html
<link rel="canonical" href="https://DOMAINANDA.COM/pages/lokasi.html">
```
- **Yang diubah:** ganti `GANTI_DENGAN_DOMAIN_FINAL` dengan domain HTTPS resmi. **Pemeriksaan:** Pastikan URL mengembalikan status HTTP 200.

#### D. Meta Robots
- **File:** `pages/lokasi.html` | **Cari dengan Ctrl+F:** `name="robots"` | **Posisi:** Di bawah meta description

**KODE SAAT INI:**
```html
<meta name="robots" content="index, follow">
```

**KODE PENGGANTI:**
```html
<meta name="robots" content="index, follow">
```
- **Catatan:** Jangan gunakan `noindex` untuk halaman publik.

#### E. Open Graph
- **File:** `pages/lokasi.html` | **Cari dengan Ctrl+F:** `property="og:type"` | **Posisi:** Di bawah canonical URL

**KODE SAAT INI:**
```html
<meta property="og:type" content="website">
<meta property="og:site_name" content="Kost Pendar">
<meta property="og:title" content="Lokasi &amp; Lingkungan — Kost Pendar">
<meta property="og:description" content="Peta Google Maps contoh, estimasi jarak ke area perkantoran, kampus, halte transportasi, serta fasilitas harian sekitar Kost Pendar.">
<meta property="og:url" content="https://GANTI_DENGAN_DOMAIN_FINAL/pages/lokasi.html">
<meta property="og:image" content="https://GANTI_DENGAN_DOMAIN_FINAL/assets/images/18-og-kost-pendar.jpg">
<meta property="og:locale" content="id_ID">
<meta property="og:locale:alternate" content="en_US">
```

**KODE PENGGANTI:**
```html
<meta property="og:type" content="website">
<meta property="og:site_name" content="GANTI_DENGAN_NAMA_BRAND">
<meta property="og:title" content="GANTI_DENGAN_JUDUL_OG_LOCATION">
<meta property="og:description" content="GANTI_DENGAN_DESKRIPSI_OG_LOCATION">
<meta property="og:url" content="https://DOMAINANDA.COM/pages/lokasi.html">
<meta property="og:image" content="https://DOMAINANDA.COM/assets/images/18-og-kost-pendar.jpg">
<meta property="og:locale" content="id_ID">
<meta property="og:locale:alternate" content="en_US">
```
- **Yang diubah:** `og:site_name`, `og:title`, `og:description`, `og:url`, `og:image`. **Pemeriksaan:** Uji link di debugger Open Graph setelah online.

#### F. Twitter / X Card
- **File:** `pages/lokasi.html` | **Cari dengan Ctrl+F:** `name="twitter:card"` | **Posisi:** Di bawah Open Graph

**KODE SAAT INI:**
```html
<meta name="twitter:card" content="summary_large_image">
<meta name="twitter:title" content="Lokasi &amp; Lingkungan — Kost Pendar">
<meta name="twitter:description" content="Peta Google Maps contoh, estimasi jarak ke area perkantoran, kampus, halte transportasi, serta fasilitas harian sekitar Kost Pendar.">
<meta name="twitter:image" content="https://GANTI_DENGAN_DOMAIN_FINAL/assets/images/18-og-kost-pendar.jpg">
```

**KODE PENGGANTI:**
```html
<meta name="twitter:card" content="summary_large_image">
<meta name="twitter:title" content="GANTI_DENGAN_JUDUL_TWITTER_LOCATION">
<meta name="twitter:description" content="GANTI_DENGAN_DESKRIPSI_TWITTER_LOCATION">
<meta name="twitter:image" content="https://DOMAINANDA.COM/assets/images/18-og-kost-pendar.jpg">
```
- **Pemeriksaan:** Pastikan `twitter:image` dapat diakses publik.

#### G. Heading Utama (`<h1>`)
- **File:** `pages/lokasi.html` | **Cari dengan Ctrl+F:** `<h1` | **Posisi:** Di dalam `<main>`

**KODE SAAT INI:**
```html
<h1 class="title-xl" style="max-width:20ch;" data-i18n="loc.title">Berada di lingkungan tenang dengan akses cepat ke pusat aktivitas.</h1>
```

**KODE PENGGANTI:**
```html
<h1 class="title-xl" style="max-width:20ch;" data-i18n="loc.title">GANTI_DENGAN_HEADING_UTAMA_LOCATION</h1>
```
- **Catatan:** Pertahankan class CSS & tepat 1 `<h1>` per halaman. Sinkronkan key `data-i18n` di `assets/js/translations.js`.

#### H. Gambar Utama & Alt Text
- **File:** `pages/lokasi.html` | **Cari dengan Ctrl+F:** `loading="eager"` | **Posisi:** Gambar utama pada `<main>`

**KODE SAAT INI:**
```html
<img src="../assets/images/06-parkir-courtyard.jpg" alt="Parkir Tertutup &amp; Courtyard" loading="lazy" width="1200" height="900" data-i18n-alt="gal.c6">
```

**KODE PENGGANTI:**
```html
<img src="../assets/images/06-parkir-courtyard.jpg" alt="GANTI_DENGAN_ALT_DESKRIPTIF_FOTO_ASLI" loading="lazy" width="1200" height="900" data-i18n-alt="GANTI_DENGAN_ALT_DESKRIPTIF_FOTO_ASLI">
```
- **Yang diubah:** nilai `alt` (dan `src` bila nama file berbeda). Pertahankan `loading`, `width`, `height`, serta `data-i18n-alt`.

#### I. Structured Data (JSON-LD)
- **File:** `pages/lokasi.html` | **Cari dengan Ctrl+F:** `application/ld+json` | **Posisi:** Bagian bawah `<head>`

**KODE SAAT INI:**
```html
<script type="application/ld+json">
{
  "@context": "https://schema.org",
  "@type": "WebPage",
  "name": "Lokasi & Lingkungan — Kost Pendar",
  "url": "https://GANTI_DENGAN_DOMAIN_FINAL/pages/lokasi.html",
  "description": "Peta Google Maps contoh, estimasi jarak ke area perkantoran, kampus, halte transportasi, serta fasilitas harian sekitar Kost Pendar.",
  "isPartOf": {
    "@type": "WebSite",
    "name": "Kost Pendar",
    "url": "https://GANTI_DENGAN_DOMAIN_FINAL/"
  }
}
  </script>
```

**KODE PENGGANTI:**
```html
<script type="application/ld+json">
{
  "@context": "https://schema.org",
  "@type": "WebPage",
  "name": "GANTI_DENGAN_JUDUL_RESMI_LOCATION",
  "url": "https://DOMAINANDA.COM/pages/lokasi.html",
  "description": "GANTI_DENGAN_DESKRIPSI_RESMI_LOCATION"
}
</script>
```
- **Catatan:** Pada `index.html` tipe schema adalah `LodgingBusiness` dan pada `pages/panduan.html` bertipe `FAQPage`. Jangan menambahkan rating/review fiktif.

#### J. Favicon
- **File:** `pages/lokasi.html` | **Cari dengan Ctrl+F:** `rel="icon"` | **Posisi:** Di bawah Twitter Card

**KODE SAAT INI:**
```html
<link rel="icon" type="image/svg+xml" href="../favicon.svg">
```

**KODE PENGGANTI:**
```html
<link rel="icon" type="image/svg+xml" href="../favicon.svg">
```
- **Pemeriksaan:** Muat ulang browser (`Ctrl+Shift+R`) dan pastikan ikon tab berubah.

#### K. Breadcrumb & Tautan Internal — 07. Lokasi & Lingkungan
- **File:** `pages/lokasi.html` | **Cari dengan Ctrl+F:** `class="breadcrumb"`
- **Posisi pemasangan:** Di bagian atas `<main>`.

**KODE SAAT INI:**
```html
<nav class="breadcrumb" aria-label="Breadcrumb">
          <a href="../index.html" data-i18n="common.home">Beranda</a>
          <span aria-hidden="true">/</span>
          <span aria-current="page" data-i18n="nav.location">Lokasi</span>
        </nav>
```

**KODE PENGGANTI:**
```html
<nav class="breadcrumb" aria-label="Breadcrumb">
          <a href="../GANTI_FILE_BERANDA_JIKA_BERUBAH.html" data-i18n="common.home">Beranda</a>
          <span aria-hidden="true">/</span>
          <span aria-current="page" data-i18n="nav.location">Lokasi</span>
        </nav>
```
- **Jangan ubah:** `aria-label="Breadcrumb"` dan `aria-current="page"`.
- **Pemeriksaan:** Klik tautan **Beranda** dan pastikan kembali ke `index.html`.
---

### 08. Aturan Penghuni (`pages/aturan.html`)

#### A. Title Tag
- **File:** `pages/aturan.html` | **Cari dengan Ctrl+F:** `<title>` | **Posisi:** Di dalam `<head>`

**KODE SAAT INI:**
```html
<title>Aturan &amp; Tata Tertib Penghuni — Kost Pendar</title>
```

**KODE PENGGANTI:**
```html
<title>GANTI_DENGAN_JUDUL_UNIK_RULES — GANTI_DENGAN_NAMA_BRAND</title>
```
- **Yang diubah:** teks judul (perbarui juga `seo.rules.title` di `assets/js/translations.js`). **Jangan ubah:** tag `<title>...</title>`.
- **Pemeriksaan:** Buka `pages/aturan.html` dan cek teks tab browser.

#### B. Meta Description
- **File:** `pages/aturan.html` | **Cari dengan Ctrl+F:** `name="description"` | **Posisi:** Di bawah `<title>`

**KODE SAAT INI:**
```html
<meta name="description" content="Panduan jam bertamu, kebersihan dapur bersama, jam tenang malam, keamanan gerbang, dan etika tinggal di Kost Pendar.">
```

**KODE PENGGANTI:**
```html
<meta name="description" content="GANTI_DENGAN_DESKRIPSI_UNIK_HALAMAN_RULES">
```
- **Yang diubah:** hanya isi `content` (serta `seo.rules.desc` di `assets/js/translations.js`). **Pemeriksaan:** Pastikan unik per halaman di *View Page Source*.

#### C. Canonical URL
- **File:** `pages/aturan.html` | **Cari dengan Ctrl+F:** `rel="canonical"` | **Posisi:** Di bawah meta robots

**KODE SAAT INI:**
```html
<link rel="canonical" href="https://GANTI_DENGAN_DOMAIN_FINAL/pages/aturan.html">
```

**KODE PENGGANTI:**
```html
<link rel="canonical" href="https://DOMAINANDA.COM/pages/aturan.html">
```
- **Yang diubah:** ganti `GANTI_DENGAN_DOMAIN_FINAL` dengan domain HTTPS resmi. **Pemeriksaan:** Pastikan URL mengembalikan status HTTP 200.

#### D. Meta Robots
- **File:** `pages/aturan.html` | **Cari dengan Ctrl+F:** `name="robots"` | **Posisi:** Di bawah meta description

**KODE SAAT INI:**
```html
<meta name="robots" content="index, follow">
```

**KODE PENGGANTI:**
```html
<meta name="robots" content="index, follow">
```
- **Catatan:** Jangan gunakan `noindex` untuk halaman publik.

#### E. Open Graph
- **File:** `pages/aturan.html` | **Cari dengan Ctrl+F:** `property="og:type"` | **Posisi:** Di bawah canonical URL

**KODE SAAT INI:**
```html
<meta property="og:type" content="website">
<meta property="og:site_name" content="Kost Pendar">
<meta property="og:title" content="Aturan &amp; Tata Tertib Penghuni — Kost Pendar">
<meta property="og:description" content="Panduan jam bertamu, kebersihan dapur bersama, jam tenang malam, keamanan gerbang, dan etika tinggal di Kost Pendar.">
<meta property="og:url" content="https://GANTI_DENGAN_DOMAIN_FINAL/pages/aturan.html">
<meta property="og:image" content="https://GANTI_DENGAN_DOMAIN_FINAL/assets/images/18-og-kost-pendar.jpg">
<meta property="og:locale" content="id_ID">
<meta property="og:locale:alternate" content="en_US">
```

**KODE PENGGANTI:**
```html
<meta property="og:type" content="website">
<meta property="og:site_name" content="GANTI_DENGAN_NAMA_BRAND">
<meta property="og:title" content="GANTI_DENGAN_JUDUL_OG_RULES">
<meta property="og:description" content="GANTI_DENGAN_DESKRIPSI_OG_RULES">
<meta property="og:url" content="https://DOMAINANDA.COM/pages/aturan.html">
<meta property="og:image" content="https://DOMAINANDA.COM/assets/images/18-og-kost-pendar.jpg">
<meta property="og:locale" content="id_ID">
<meta property="og:locale:alternate" content="en_US">
```
- **Yang diubah:** `og:site_name`, `og:title`, `og:description`, `og:url`, `og:image`. **Pemeriksaan:** Uji link di debugger Open Graph setelah online.

#### F. Twitter / X Card
- **File:** `pages/aturan.html` | **Cari dengan Ctrl+F:** `name="twitter:card"` | **Posisi:** Di bawah Open Graph

**KODE SAAT INI:**
```html
<meta name="twitter:card" content="summary_large_image">
<meta name="twitter:title" content="Aturan &amp; Tata Tertib Penghuni — Kost Pendar">
<meta name="twitter:description" content="Panduan jam bertamu, kebersihan dapur bersama, jam tenang malam, keamanan gerbang, dan etika tinggal di Kost Pendar.">
<meta name="twitter:image" content="https://GANTI_DENGAN_DOMAIN_FINAL/assets/images/18-og-kost-pendar.jpg">
```

**KODE PENGGANTI:**
```html
<meta name="twitter:card" content="summary_large_image">
<meta name="twitter:title" content="GANTI_DENGAN_JUDUL_TWITTER_RULES">
<meta name="twitter:description" content="GANTI_DENGAN_DESKRIPSI_TWITTER_RULES">
<meta name="twitter:image" content="https://DOMAINANDA.COM/assets/images/18-og-kost-pendar.jpg">
```
- **Pemeriksaan:** Pastikan `twitter:image` dapat diakses publik.

#### G. Heading Utama (`<h1>`)
- **File:** `pages/aturan.html` | **Cari dengan Ctrl+F:** `<h1` | **Posisi:** Di dalam `<main>`

**KODE SAAT INI:**
```html
<h1 class="title-xl" data-i18n="rul.title">Tata tertib sederhana demi kenyamanan seluruh penghuni.</h1>
```

**KODE PENGGANTI:**
```html
<h1 class="title-xl" data-i18n="rul.title">GANTI_DENGAN_HEADING_UTAMA_RULES</h1>
```
- **Catatan:** Pertahankan class CSS & tepat 1 `<h1>` per halaman. Sinkronkan key `data-i18n` di `assets/js/translations.js`.

#### H. Gambar Utama & Alt Text
- **File:** `pages/aturan.html` | **Cari dengan Ctrl+F:** `loading="eager"` | **Posisi:** Gambar utama pada `<main>`

**KODE SAAT INI:**
```html
<img src="../assets/images/13-balkon-kisi-kayu.jpg" alt="Detail Balkon &amp; Kisi Vertikal" loading="eager" width="1200" height="800" data-i18n-alt="gal.c13">
```

**KODE PENGGANTI:**
```html
<img src="../assets/images/13-balkon-kisi-kayu.jpg" alt="GANTI_DENGAN_ALT_DESKRIPTIF_FOTO_ASLI" loading="eager" width="1200" height="800" data-i18n-alt="GANTI_DENGAN_ALT_DESKRIPTIF_FOTO_ASLI">
```
- **Yang diubah:** nilai `alt` (dan `src` bila nama file berbeda). Pertahankan `loading`, `width`, `height`, serta `data-i18n-alt`.

#### I. Structured Data (JSON-LD)
- **File:** `pages/aturan.html` | **Cari dengan Ctrl+F:** `application/ld+json` | **Posisi:** Bagian bawah `<head>`

**KODE SAAT INI:**
```html
<script type="application/ld+json">
{
  "@context": "https://schema.org",
  "@type": "WebPage",
  "name": "Aturan & Tata Tertib Penghuni — Kost Pendar",
  "url": "https://GANTI_DENGAN_DOMAIN_FINAL/pages/aturan.html",
  "description": "Panduan jam bertamu, kebersihan dapur bersama, jam tenang malam, keamanan gerbang, dan etika tinggal di Kost Pendar.",
  "isPartOf": {
    "@type": "WebSite",
    "name": "Kost Pendar",
    "url": "https://GANTI_DENGAN_DOMAIN_FINAL/"
  }
}
  </script>
```

**KODE PENGGANTI:**
```html
<script type="application/ld+json">
{
  "@context": "https://schema.org",
  "@type": "WebPage",
  "name": "GANTI_DENGAN_JUDUL_RESMI_RULES",
  "url": "https://DOMAINANDA.COM/pages/aturan.html",
  "description": "GANTI_DENGAN_DESKRIPSI_RESMI_RULES"
}
</script>
```
- **Catatan:** Pada `index.html` tipe schema adalah `LodgingBusiness` dan pada `pages/panduan.html` bertipe `FAQPage`. Jangan menambahkan rating/review fiktif.

#### J. Favicon
- **File:** `pages/aturan.html` | **Cari dengan Ctrl+F:** `rel="icon"` | **Posisi:** Di bawah Twitter Card

**KODE SAAT INI:**
```html
<link rel="icon" type="image/svg+xml" href="../favicon.svg">
```

**KODE PENGGANTI:**
```html
<link rel="icon" type="image/svg+xml" href="../favicon.svg">
```
- **Pemeriksaan:** Muat ulang browser (`Ctrl+Shift+R`) dan pastikan ikon tab berubah.

#### K. Breadcrumb & Tautan Internal — 08. Aturan Penghuni
- **File:** `pages/aturan.html` | **Cari dengan Ctrl+F:** `class="breadcrumb"`
- **Posisi pemasangan:** Di bagian atas `<main>`.

**KODE SAAT INI:**
```html
<nav class="breadcrumb" aria-label="Breadcrumb">
          <a href="../index.html" data-i18n="common.home">Beranda</a>
          <span aria-hidden="true">/</span>
          <span aria-current="page" data-i18n="nav.rules">Aturan Penghuni</span>
        </nav>
```

**KODE PENGGANTI:**
```html
<nav class="breadcrumb" aria-label="Breadcrumb">
          <a href="../GANTI_FILE_BERANDA_JIKA_BERUBAH.html" data-i18n="common.home">Beranda</a>
          <span aria-hidden="true">/</span>
          <span aria-current="page" data-i18n="nav.rules">Aturan Penghuni</span>
        </nav>
```
- **Jangan ubah:** `aria-label="Breadcrumb"` dan `aria-current="page"`.
- **Pemeriksaan:** Klik tautan **Beranda** dan pastikan kembali ke `index.html`.
---

### 09. Galeri Hunian (`pages/galeri.html`)

#### A. Title Tag
- **File:** `pages/galeri.html` | **Cari dengan Ctrl+F:** `<title>` | **Posisi:** Di dalam `<head>`

**KODE SAAT INI:**
```html
<title>Galeri Hunian (18 Foto) — Kost Pendar</title>
```

**KODE PENGGANTI:**
```html
<title>GANTI_DENGAN_JUDUL_UNIK_GALLERY — GANTI_DENGAN_NAMA_BRAND</title>
```
- **Yang diubah:** teks judul (perbarui juga `seo.gallery.title` di `assets/js/translations.js`). **Jangan ubah:** tag `<title>...</title>`.
- **Pemeriksaan:** Buka `pages/galeri.html` dan cek teks tab browser.

#### B. Meta Description
- **File:** `pages/galeri.html` | **Cari dengan Ctrl+F:** `name="description"` | **Posisi:** Di bawah `<title>`

**KODE SAAT INI:**
```html
<meta name="description" content="Dokumentasi 18 foto fasad, kamar tidur, kamar mandi slate, dapur bersama, dan area parkir Kost Pendar dengan lightbox interaktif.">
```

**KODE PENGGANTI:**
```html
<meta name="description" content="GANTI_DENGAN_DESKRIPSI_UNIK_HALAMAN_GALLERY">
```
- **Yang diubah:** hanya isi `content` (serta `seo.gallery.desc` di `assets/js/translations.js`). **Pemeriksaan:** Pastikan unik per halaman di *View Page Source*.

#### C. Canonical URL
- **File:** `pages/galeri.html` | **Cari dengan Ctrl+F:** `rel="canonical"` | **Posisi:** Di bawah meta robots

**KODE SAAT INI:**
```html
<link rel="canonical" href="https://GANTI_DENGAN_DOMAIN_FINAL/pages/galeri.html">
```

**KODE PENGGANTI:**
```html
<link rel="canonical" href="https://DOMAINANDA.COM/pages/galeri.html">
```
- **Yang diubah:** ganti `GANTI_DENGAN_DOMAIN_FINAL` dengan domain HTTPS resmi. **Pemeriksaan:** Pastikan URL mengembalikan status HTTP 200.

#### D. Meta Robots
- **File:** `pages/galeri.html` | **Cari dengan Ctrl+F:** `name="robots"` | **Posisi:** Di bawah meta description

**KODE SAAT INI:**
```html
<meta name="robots" content="index, follow">
```

**KODE PENGGANTI:**
```html
<meta name="robots" content="index, follow">
```
- **Catatan:** Jangan gunakan `noindex` untuk halaman publik.

#### E. Open Graph
- **File:** `pages/galeri.html` | **Cari dengan Ctrl+F:** `property="og:type"` | **Posisi:** Di bawah canonical URL

**KODE SAAT INI:**
```html
<meta property="og:type" content="website">
<meta property="og:site_name" content="Kost Pendar">
<meta property="og:title" content="Galeri Hunian (18 Foto) — Kost Pendar">
<meta property="og:description" content="Dokumentasi 18 foto fasad, kamar tidur, kamar mandi slate, dapur bersama, dan area parkir Kost Pendar dengan lightbox interaktif.">
<meta property="og:url" content="https://GANTI_DENGAN_DOMAIN_FINAL/pages/galeri.html">
<meta property="og:image" content="https://GANTI_DENGAN_DOMAIN_FINAL/assets/images/18-og-kost-pendar.jpg">
<meta property="og:locale" content="id_ID">
<meta property="og:locale:alternate" content="en_US">
```

**KODE PENGGANTI:**
```html
<meta property="og:type" content="website">
<meta property="og:site_name" content="GANTI_DENGAN_NAMA_BRAND">
<meta property="og:title" content="GANTI_DENGAN_JUDUL_OG_GALLERY">
<meta property="og:description" content="GANTI_DENGAN_DESKRIPSI_OG_GALLERY">
<meta property="og:url" content="https://DOMAINANDA.COM/pages/galeri.html">
<meta property="og:image" content="https://DOMAINANDA.COM/assets/images/18-og-kost-pendar.jpg">
<meta property="og:locale" content="id_ID">
<meta property="og:locale:alternate" content="en_US">
```
- **Yang diubah:** `og:site_name`, `og:title`, `og:description`, `og:url`, `og:image`. **Pemeriksaan:** Uji link di debugger Open Graph setelah online.

#### F. Twitter / X Card
- **File:** `pages/galeri.html` | **Cari dengan Ctrl+F:** `name="twitter:card"` | **Posisi:** Di bawah Open Graph

**KODE SAAT INI:**
```html
<meta name="twitter:card" content="summary_large_image">
<meta name="twitter:title" content="Galeri Hunian (18 Foto) — Kost Pendar">
<meta name="twitter:description" content="Dokumentasi 18 foto fasad, kamar tidur, kamar mandi slate, dapur bersama, dan area parkir Kost Pendar dengan lightbox interaktif.">
<meta name="twitter:image" content="https://GANTI_DENGAN_DOMAIN_FINAL/assets/images/18-og-kost-pendar.jpg">
```

**KODE PENGGANTI:**
```html
<meta name="twitter:card" content="summary_large_image">
<meta name="twitter:title" content="GANTI_DENGAN_JUDUL_TWITTER_GALLERY">
<meta name="twitter:description" content="GANTI_DENGAN_DESKRIPSI_TWITTER_GALLERY">
<meta name="twitter:image" content="https://DOMAINANDA.COM/assets/images/18-og-kost-pendar.jpg">
```
- **Pemeriksaan:** Pastikan `twitter:image` dapat diakses publik.

#### G. Heading Utama (`<h1>`)
- **File:** `pages/galeri.html` | **Cari dengan Ctrl+F:** `<h1` | **Posisi:** Di dalam `<main>`

**KODE SAAT INI:**
```html
<h1 class="title-xl" style="max-width:20ch;" data-i18n="gal.title">18 dokumentasi visual fasad, kamar, dan ruang bersama.</h1>
```

**KODE PENGGANTI:**
```html
<h1 class="title-xl" style="max-width:20ch;" data-i18n="gal.title">GANTI_DENGAN_HEADING_UTAMA_GALLERY</h1>
```
- **Catatan:** Pertahankan class CSS & tepat 1 `<h1>` per halaman. Sinkronkan key `data-i18n` di `assets/js/translations.js`.

#### H. Gambar Utama & Alt Text
- **File:** `pages/galeri.html` | **Cari dengan Ctrl+F:** `loading="eager"` | **Posisi:** Gambar utama pada `<main>`

**KODE SAAT INI:**
```html
<img src="../assets/images/01-fasad-pendar-hero.jpg" alt="Fasad Senja Kost Pendar" loading="eager" width="1200" height="800" data-i18n-alt="gal.c1">
```

**KODE PENGGANTI:**
```html
<img src="../assets/images/01-fasad-pendar-hero.jpg" alt="GANTI_DENGAN_ALT_DESKRIPTIF_FOTO_ASLI" loading="eager" width="1200" height="800" data-i18n-alt="GANTI_DENGAN_ALT_DESKRIPTIF_FOTO_ASLI">
```
- **Yang diubah:** nilai `alt` (dan `src` bila nama file berbeda). Pertahankan `loading`, `width`, `height`, serta `data-i18n-alt`.

#### I. Structured Data (JSON-LD)
- **File:** `pages/galeri.html` | **Cari dengan Ctrl+F:** `application/ld+json` | **Posisi:** Bagian bawah `<head>`

**KODE SAAT INI:**
```html
<script type="application/ld+json">
{
  "@context": "https://schema.org",
  "@type": "WebPage",
  "name": "Galeri Hunian (18 Foto) — Kost Pendar",
  "url": "https://GANTI_DENGAN_DOMAIN_FINAL/pages/galeri.html",
  "description": "Dokumentasi 18 foto fasad, kamar tidur, kamar mandi slate, dapur bersama, dan area parkir Kost Pendar dengan lightbox interaktif.",
  "isPartOf": {
    "@type": "WebSite",
    "name": "Kost Pendar",
    "url": "https://GANTI_DENGAN_DOMAIN_FINAL/"
  }
}
  </script>
```

**KODE PENGGANTI:**
```html
<script type="application/ld+json">
{
  "@context": "https://schema.org",
  "@type": "WebPage",
  "name": "GANTI_DENGAN_JUDUL_RESMI_GALLERY",
  "url": "https://DOMAINANDA.COM/pages/galeri.html",
  "description": "GANTI_DENGAN_DESKRIPSI_RESMI_GALLERY"
}
</script>
```
- **Catatan:** Pada `index.html` tipe schema adalah `LodgingBusiness` dan pada `pages/panduan.html` bertipe `FAQPage`. Jangan menambahkan rating/review fiktif.

#### J. Favicon
- **File:** `pages/galeri.html` | **Cari dengan Ctrl+F:** `rel="icon"` | **Posisi:** Di bawah Twitter Card

**KODE SAAT INI:**
```html
<link rel="icon" type="image/svg+xml" href="../favicon.svg">
```

**KODE PENGGANTI:**
```html
<link rel="icon" type="image/svg+xml" href="../favicon.svg">
```
- **Pemeriksaan:** Muat ulang browser (`Ctrl+Shift+R`) dan pastikan ikon tab berubah.

#### K. Breadcrumb & Tautan Internal — 09. Galeri Hunian
- **File:** `pages/galeri.html` | **Cari dengan Ctrl+F:** `class="breadcrumb"`
- **Posisi pemasangan:** Di bagian atas `<main>`.

**KODE SAAT INI:**
```html
<nav class="breadcrumb" aria-label="Breadcrumb">
          <a href="../index.html" data-i18n="common.home">Beranda</a>
          <span aria-hidden="true">/</span>
          <span aria-current="page" data-i18n="nav.gallery">Galeri</span>
        </nav>
```

**KODE PENGGANTI:**
```html
<nav class="breadcrumb" aria-label="Breadcrumb">
          <a href="../GANTI_FILE_BERANDA_JIKA_BERUBAH.html" data-i18n="common.home">Beranda</a>
          <span aria-hidden="true">/</span>
          <span aria-current="page" data-i18n="nav.gallery">Galeri</span>
        </nav>
```
- **Jangan ubah:** `aria-label="Breadcrumb"` dan `aria-current="page"`.
- **Pemeriksaan:** Klik tautan **Beranda** dan pastikan kembali ke `index.html`.
---

### 10. Ketersediaan Kamar (`pages/ketersediaan.html`)

#### A. Title Tag
- **File:** `pages/ketersediaan.html` | **Cari dengan Ctrl+F:** `<title>` | **Posisi:** Di dalam `<head>`

**KODE SAAT INI:**
```html
<title>Ketersediaan Kamar — Kost Pendar</title>
```

**KODE PENGGANTI:**
```html
<title>GANTI_DENGAN_JUDUL_UNIK_AVAILABILITY — GANTI_DENGAN_NAMA_BRAND</title>
```
- **Yang diubah:** teks judul (perbarui juga `seo.availability.title` di `assets/js/translations.js`). **Jangan ubah:** tag `<title>...</title>`.
- **Pemeriksaan:** Buka `pages/ketersediaan.html` dan cek teks tab browser.

#### B. Meta Description
- **File:** `pages/ketersediaan.html` | **Cari dengan Ctrl+F:** `name="description"` | **Posisi:** Di bawah `<title>`

**KODE SAAT INI:**
```html
<meta name="description" content="Daftar ilustrasi status unit tersedia dan formulir permintaan konfirmasi kamar &amp; jadwal survei (demo frontend).">
```

**KODE PENGGANTI:**
```html
<meta name="description" content="GANTI_DENGAN_DESKRIPSI_UNIK_HALAMAN_AVAILABILITY">
```
- **Yang diubah:** hanya isi `content` (serta `seo.availability.desc` di `assets/js/translations.js`). **Pemeriksaan:** Pastikan unik per halaman di *View Page Source*.

#### C. Canonical URL
- **File:** `pages/ketersediaan.html` | **Cari dengan Ctrl+F:** `rel="canonical"` | **Posisi:** Di bawah meta robots

**KODE SAAT INI:**
```html
<link rel="canonical" href="https://GANTI_DENGAN_DOMAIN_FINAL/pages/ketersediaan.html">
```

**KODE PENGGANTI:**
```html
<link rel="canonical" href="https://DOMAINANDA.COM/pages/ketersediaan.html">
```
- **Yang diubah:** ganti `GANTI_DENGAN_DOMAIN_FINAL` dengan domain HTTPS resmi. **Pemeriksaan:** Pastikan URL mengembalikan status HTTP 200.

#### D. Meta Robots
- **File:** `pages/ketersediaan.html` | **Cari dengan Ctrl+F:** `name="robots"` | **Posisi:** Di bawah meta description

**KODE SAAT INI:**
```html
<meta name="robots" content="index, follow">
```

**KODE PENGGANTI:**
```html
<meta name="robots" content="index, follow">
```
- **Catatan:** Jangan gunakan `noindex` untuk halaman publik.

#### E. Open Graph
- **File:** `pages/ketersediaan.html` | **Cari dengan Ctrl+F:** `property="og:type"` | **Posisi:** Di bawah canonical URL

**KODE SAAT INI:**
```html
<meta property="og:type" content="website">
<meta property="og:site_name" content="Kost Pendar">
<meta property="og:title" content="Ketersediaan Kamar — Kost Pendar">
<meta property="og:description" content="Daftar ilustrasi status unit tersedia dan formulir permintaan konfirmasi kamar &amp; jadwal survei (demo frontend).">
<meta property="og:url" content="https://GANTI_DENGAN_DOMAIN_FINAL/pages/ketersediaan.html">
<meta property="og:image" content="https://GANTI_DENGAN_DOMAIN_FINAL/assets/images/18-og-kost-pendar.jpg">
<meta property="og:locale" content="id_ID">
<meta property="og:locale:alternate" content="en_US">
```

**KODE PENGGANTI:**
```html
<meta property="og:type" content="website">
<meta property="og:site_name" content="GANTI_DENGAN_NAMA_BRAND">
<meta property="og:title" content="GANTI_DENGAN_JUDUL_OG_AVAILABILITY">
<meta property="og:description" content="GANTI_DENGAN_DESKRIPSI_OG_AVAILABILITY">
<meta property="og:url" content="https://DOMAINANDA.COM/pages/ketersediaan.html">
<meta property="og:image" content="https://DOMAINANDA.COM/assets/images/18-og-kost-pendar.jpg">
<meta property="og:locale" content="id_ID">
<meta property="og:locale:alternate" content="en_US">
```
- **Yang diubah:** `og:site_name`, `og:title`, `og:description`, `og:url`, `og:image`. **Pemeriksaan:** Uji link di debugger Open Graph setelah online.

#### F. Twitter / X Card
- **File:** `pages/ketersediaan.html` | **Cari dengan Ctrl+F:** `name="twitter:card"` | **Posisi:** Di bawah Open Graph

**KODE SAAT INI:**
```html
<meta name="twitter:card" content="summary_large_image">
<meta name="twitter:title" content="Ketersediaan Kamar — Kost Pendar">
<meta name="twitter:description" content="Daftar ilustrasi status unit tersedia dan formulir permintaan konfirmasi kamar &amp; jadwal survei (demo frontend).">
<meta name="twitter:image" content="https://GANTI_DENGAN_DOMAIN_FINAL/assets/images/18-og-kost-pendar.jpg">
```

**KODE PENGGANTI:**
```html
<meta name="twitter:card" content="summary_large_image">
<meta name="twitter:title" content="GANTI_DENGAN_JUDUL_TWITTER_AVAILABILITY">
<meta name="twitter:description" content="GANTI_DENGAN_DESKRIPSI_TWITTER_AVAILABILITY">
<meta name="twitter:image" content="https://DOMAINANDA.COM/assets/images/18-og-kost-pendar.jpg">
```
- **Pemeriksaan:** Pastikan `twitter:image` dapat diakses publik.

#### G. Heading Utama (`<h1>`)
- **File:** `pages/ketersediaan.html` | **Cari dengan Ctrl+F:** `<h1` | **Posisi:** Di dalam `<main>`

**KODE SAAT INI:**
```html
<h1 class="title-xl" style="max-width:20ch;" data-i18n="av.title">Cek status unit indikatif dan ajukan konfirmasi.</h1>
```

**KODE PENGGANTI:**
```html
<h1 class="title-xl" style="max-width:20ch;" data-i18n="av.title">GANTI_DENGAN_HEADING_UTAMA_AVAILABILITY</h1>
```
- **Catatan:** Pertahankan class CSS & tepat 1 `<h1>` per halaman. Sinkronkan key `data-i18n` di `assets/js/translations.js`.

#### H. Gambar Utama & Alt Text
- **File:** `pages/ketersediaan.html` | **Cari dengan Ctrl+F:** `loading="eager"` | **Posisi:** Gambar utama pada `<main>`

**KODE SAAT INI:**
```html
<img src="../assets/images/15-lemari-built-in-slate.jpg" alt="Lemari Built-In Matte Slate" loading="lazy" width="900" height="1125" data-i18n-alt="gal.c15">
```

**KODE PENGGANTI:**
```html
<img src="../assets/images/15-lemari-built-in-slate.jpg" alt="GANTI_DENGAN_ALT_DESKRIPTIF_FOTO_ASLI" loading="lazy" width="900" height="1125" data-i18n-alt="GANTI_DENGAN_ALT_DESKRIPTIF_FOTO_ASLI">
```
- **Yang diubah:** nilai `alt` (dan `src` bila nama file berbeda). Pertahankan `loading`, `width`, `height`, serta `data-i18n-alt`.

#### I. Structured Data (JSON-LD)
- **File:** `pages/ketersediaan.html` | **Cari dengan Ctrl+F:** `application/ld+json` | **Posisi:** Bagian bawah `<head>`

**KODE SAAT INI:**
```html
<script type="application/ld+json">
{
  "@context": "https://schema.org",
  "@type": "WebPage",
  "name": "Ketersediaan Kamar — Kost Pendar",
  "url": "https://GANTI_DENGAN_DOMAIN_FINAL/pages/ketersediaan.html",
  "description": "Daftar ilustrasi status unit tersedia dan formulir permintaan konfirmasi kamar & jadwal survei (demo frontend).",
  "isPartOf": {
    "@type": "WebSite",
    "name": "Kost Pendar",
    "url": "https://GANTI_DENGAN_DOMAIN_FINAL/"
  }
}
  </script>
```

**KODE PENGGANTI:**
```html
<script type="application/ld+json">
{
  "@context": "https://schema.org",
  "@type": "WebPage",
  "name": "GANTI_DENGAN_JUDUL_RESMI_AVAILABILITY",
  "url": "https://DOMAINANDA.COM/pages/ketersediaan.html",
  "description": "GANTI_DENGAN_DESKRIPSI_RESMI_AVAILABILITY"
}
</script>
```
- **Catatan:** Pada `index.html` tipe schema adalah `LodgingBusiness` dan pada `pages/panduan.html` bertipe `FAQPage`. Jangan menambahkan rating/review fiktif.

#### J. Favicon
- **File:** `pages/ketersediaan.html` | **Cari dengan Ctrl+F:** `rel="icon"` | **Posisi:** Di bawah Twitter Card

**KODE SAAT INI:**
```html
<link rel="icon" type="image/svg+xml" href="../favicon.svg">
```

**KODE PENGGANTI:**
```html
<link rel="icon" type="image/svg+xml" href="../favicon.svg">
```
- **Pemeriksaan:** Muat ulang browser (`Ctrl+Shift+R`) dan pastikan ikon tab berubah.

#### K. Breadcrumb & Tautan Internal — 10. Ketersediaan Kamar
- **File:** `pages/ketersediaan.html` | **Cari dengan Ctrl+F:** `class="breadcrumb"`
- **Posisi pemasangan:** Di bagian atas `<main>`.

**KODE SAAT INI:**
```html
<nav class="breadcrumb" aria-label="Breadcrumb">
          <a href="../index.html" data-i18n="common.home">Beranda</a>
          <span aria-hidden="true">/</span>
          <span aria-current="page" data-i18n="nav.availability">Ketersediaan</span>
        </nav>
```

**KODE PENGGANTI:**
```html
<nav class="breadcrumb" aria-label="Breadcrumb">
          <a href="../GANTI_FILE_BERANDA_JIKA_BERUBAH.html" data-i18n="common.home">Beranda</a>
          <span aria-hidden="true">/</span>
          <span aria-current="page" data-i18n="nav.availability">Ketersediaan</span>
        </nav>
```
- **Jangan ubah:** `aria-label="Breadcrumb"` dan `aria-current="page"`.
- **Pemeriksaan:** Klik tautan **Beranda** dan pastikan kembali ke `index.html`.
---

### 11. Testimoni Penghuni (`pages/testimoni.html`)

#### A. Title Tag
- **File:** `pages/testimoni.html` | **Cari dengan Ctrl+F:** `<title>` | **Posisi:** Di dalam `<head>`

**KODE SAAT INI:**
```html
<title>Testimoni Penghuni — Kost Pendar</title>
```

**KODE PENGGANTI:**
```html
<title>GANTI_DENGAN_JUDUL_UNIK_TESTIMONIALS — GANTI_DENGAN_NAMA_BRAND</title>
```
- **Yang diubah:** teks judul (perbarui juga `seo.testimonials.title` di `assets/js/translations.js`). **Jangan ubah:** tag `<title>...</title>`.
- **Pemeriksaan:** Buka `pages/testimoni.html` dan cek teks tab browser.

#### B. Meta Description
- **File:** `pages/testimoni.html` | **Cari dengan Ctrl+F:** `name="description"` | **Posisi:** Di bawah `<title>`

**KODE SAAT INI:**
```html
<meta name="description" content="Cerita dan pengalaman ilustrasi demo dari penghuni Kost Pendar mengenai kenyamanan kamar dan ketenangan lingkungan.">
```

**KODE PENGGANTI:**
```html
<meta name="description" content="GANTI_DENGAN_DESKRIPSI_UNIK_HALAMAN_TESTIMONIALS">
```
- **Yang diubah:** hanya isi `content` (serta `seo.testimonials.desc` di `assets/js/translations.js`). **Pemeriksaan:** Pastikan unik per halaman di *View Page Source*.

#### C. Canonical URL
- **File:** `pages/testimoni.html` | **Cari dengan Ctrl+F:** `rel="canonical"` | **Posisi:** Di bawah meta robots

**KODE SAAT INI:**
```html
<link rel="canonical" href="https://GANTI_DENGAN_DOMAIN_FINAL/pages/testimoni.html">
```

**KODE PENGGANTI:**
```html
<link rel="canonical" href="https://DOMAINANDA.COM/pages/testimoni.html">
```
- **Yang diubah:** ganti `GANTI_DENGAN_DOMAIN_FINAL` dengan domain HTTPS resmi. **Pemeriksaan:** Pastikan URL mengembalikan status HTTP 200.

#### D. Meta Robots
- **File:** `pages/testimoni.html` | **Cari dengan Ctrl+F:** `name="robots"` | **Posisi:** Di bawah meta description

**KODE SAAT INI:**
```html
<meta name="robots" content="index, follow">
```

**KODE PENGGANTI:**
```html
<meta name="robots" content="index, follow">
```
- **Catatan:** Jangan gunakan `noindex` untuk halaman publik.

#### E. Open Graph
- **File:** `pages/testimoni.html` | **Cari dengan Ctrl+F:** `property="og:type"` | **Posisi:** Di bawah canonical URL

**KODE SAAT INI:**
```html
<meta property="og:type" content="website">
<meta property="og:site_name" content="Kost Pendar">
<meta property="og:title" content="Testimoni Penghuni — Kost Pendar">
<meta property="og:description" content="Cerita dan pengalaman ilustrasi demo dari penghuni Kost Pendar mengenai kenyamanan kamar dan ketenangan lingkungan.">
<meta property="og:url" content="https://GANTI_DENGAN_DOMAIN_FINAL/pages/testimoni.html">
<meta property="og:image" content="https://GANTI_DENGAN_DOMAIN_FINAL/assets/images/18-og-kost-pendar.jpg">
<meta property="og:locale" content="id_ID">
<meta property="og:locale:alternate" content="en_US">
```

**KODE PENGGANTI:**
```html
<meta property="og:type" content="website">
<meta property="og:site_name" content="GANTI_DENGAN_NAMA_BRAND">
<meta property="og:title" content="GANTI_DENGAN_JUDUL_OG_TESTIMONIALS">
<meta property="og:description" content="GANTI_DENGAN_DESKRIPSI_OG_TESTIMONIALS">
<meta property="og:url" content="https://DOMAINANDA.COM/pages/testimoni.html">
<meta property="og:image" content="https://DOMAINANDA.COM/assets/images/18-og-kost-pendar.jpg">
<meta property="og:locale" content="id_ID">
<meta property="og:locale:alternate" content="en_US">
```
- **Yang diubah:** `og:site_name`, `og:title`, `og:description`, `og:url`, `og:image`. **Pemeriksaan:** Uji link di debugger Open Graph setelah online.

#### F. Twitter / X Card
- **File:** `pages/testimoni.html` | **Cari dengan Ctrl+F:** `name="twitter:card"` | **Posisi:** Di bawah Open Graph

**KODE SAAT INI:**
```html
<meta name="twitter:card" content="summary_large_image">
<meta name="twitter:title" content="Testimoni Penghuni — Kost Pendar">
<meta name="twitter:description" content="Cerita dan pengalaman ilustrasi demo dari penghuni Kost Pendar mengenai kenyamanan kamar dan ketenangan lingkungan.">
<meta name="twitter:image" content="https://GANTI_DENGAN_DOMAIN_FINAL/assets/images/18-og-kost-pendar.jpg">
```

**KODE PENGGANTI:**
```html
<meta name="twitter:card" content="summary_large_image">
<meta name="twitter:title" content="GANTI_DENGAN_JUDUL_TWITTER_TESTIMONIALS">
<meta name="twitter:description" content="GANTI_DENGAN_DESKRIPSI_TWITTER_TESTIMONIALS">
<meta name="twitter:image" content="https://DOMAINANDA.COM/assets/images/18-og-kost-pendar.jpg">
```
- **Pemeriksaan:** Pastikan `twitter:image` dapat diakses publik.

#### G. Heading Utama (`<h1>`)
- **File:** `pages/testimoni.html` | **Cari dengan Ctrl+F:** `<h1` | **Posisi:** Di dalam `<main>`

**KODE SAAT INI:**
```html
<h1 class="title-xl" style="max-width:20ch;" data-i18n="test.title">Catatan pengalaman tinggal dari penghuni (ilustrasi demo).</h1>
```

**KODE PENGGANTI:**
```html
<h1 class="title-xl" style="max-width:20ch;" data-i18n="test.title">GANTI_DENGAN_HEADING_UTAMA_TESTIMONIALS</h1>
```
- **Catatan:** Pertahankan class CSS & tepat 1 `<h1>` per halaman. Sinkronkan key `data-i18n` di `assets/js/translations.js`.

#### H. Gambar Utama & Alt Text
- **File:** `pages/testimoni.html` | **Cari dengan Ctrl+F:** `loading="eager"` | **Posisi:** Gambar utama pada `<main>`

**KODE SAAT INI:**
```html
<img src="../assets/images/17-meja-makan-komunal.jpg" alt="Meja Makan Kayu Komunal" loading="lazy" width="1200" height="800" data-i18n-alt="gal.c17">
```

**KODE PENGGANTI:**
```html
<img src="../assets/images/17-meja-makan-komunal.jpg" alt="GANTI_DENGAN_ALT_DESKRIPTIF_FOTO_ASLI" loading="lazy" width="1200" height="800" data-i18n-alt="GANTI_DENGAN_ALT_DESKRIPTIF_FOTO_ASLI">
```
- **Yang diubah:** nilai `alt` (dan `src` bila nama file berbeda). Pertahankan `loading`, `width`, `height`, serta `data-i18n-alt`.

#### I. Structured Data (JSON-LD)
- **File:** `pages/testimoni.html` | **Cari dengan Ctrl+F:** `application/ld+json` | **Posisi:** Bagian bawah `<head>`

**KODE SAAT INI:**
```html
<script type="application/ld+json">
{
  "@context": "https://schema.org",
  "@type": "WebPage",
  "name": "Testimoni Penghuni — Kost Pendar",
  "url": "https://GANTI_DENGAN_DOMAIN_FINAL/pages/testimoni.html",
  "description": "Cerita dan pengalaman ilustrasi demo dari penghuni Kost Pendar mengenai kenyamanan kamar dan ketenangan lingkungan.",
  "isPartOf": {
    "@type": "WebSite",
    "name": "Kost Pendar",
    "url": "https://GANTI_DENGAN_DOMAIN_FINAL/"
  }
}
  </script>
```

**KODE PENGGANTI:**
```html
<script type="application/ld+json">
{
  "@context": "https://schema.org",
  "@type": "WebPage",
  "name": "GANTI_DENGAN_JUDUL_RESMI_TESTIMONIALS",
  "url": "https://DOMAINANDA.COM/pages/testimoni.html",
  "description": "GANTI_DENGAN_DESKRIPSI_RESMI_TESTIMONIALS"
}
</script>
```
- **Catatan:** Pada `index.html` tipe schema adalah `LodgingBusiness` dan pada `pages/panduan.html` bertipe `FAQPage`. Jangan menambahkan rating/review fiktif.

#### J. Favicon
- **File:** `pages/testimoni.html` | **Cari dengan Ctrl+F:** `rel="icon"` | **Posisi:** Di bawah Twitter Card

**KODE SAAT INI:**
```html
<link rel="icon" type="image/svg+xml" href="../favicon.svg">
```

**KODE PENGGANTI:**
```html
<link rel="icon" type="image/svg+xml" href="../favicon.svg">
```
- **Pemeriksaan:** Muat ulang browser (`Ctrl+Shift+R`) dan pastikan ikon tab berubah.

#### K. Breadcrumb & Tautan Internal — 11. Testimoni Penghuni
- **File:** `pages/testimoni.html` | **Cari dengan Ctrl+F:** `class="breadcrumb"`
- **Posisi pemasangan:** Di bagian atas `<main>`.

**KODE SAAT INI:**
```html
<nav class="breadcrumb" aria-label="Breadcrumb">
          <a href="../index.html" data-i18n="common.home">Beranda</a>
          <span aria-hidden="true">/</span>
          <span aria-current="page" data-i18n="nav.testimonials">Testimoni</span>
        </nav>
```

**KODE PENGGANTI:**
```html
<nav class="breadcrumb" aria-label="Breadcrumb">
          <a href="../GANTI_FILE_BERANDA_JIKA_BERUBAH.html" data-i18n="common.home">Beranda</a>
          <span aria-hidden="true">/</span>
          <span aria-current="page" data-i18n="nav.testimonials">Testimoni</span>
        </nav>
```
- **Jangan ubah:** `aria-label="Breadcrumb"` dan `aria-current="page"`.
- **Pemeriksaan:** Klik tautan **Beranda** dan pastikan kembali ke `index.html`.
---

### 12. Panduan Tinggal (`pages/panduan.html`)

#### A. Title Tag
- **File:** `pages/panduan.html` | **Cari dengan Ctrl+F:** `<title>` | **Posisi:** Di dalam `<head>`

**KODE SAAT INI:**
```html
<title>Panduan Tinggal &amp; FAQ — Kost Pendar</title>
```

**KODE PENGGANTI:**
```html
<title>GANTI_DENGAN_JUDUL_UNIK_GUIDE — GANTI_DENGAN_NAMA_BRAND</title>
```
- **Yang diubah:** teks judul (perbarui juga `seo.guide.title` di `assets/js/translations.js`). **Jangan ubah:** tag `<title>...</title>`.
- **Pemeriksaan:** Buka `pages/panduan.html` dan cek teks tab browser.

#### B. Meta Description
- **File:** `pages/panduan.html` | **Cari dengan Ctrl+F:** `name="description"` | **Posisi:** Di bawah `<title>`

**KODE SAAT INI:**
```html
<meta name="description" content="Tahapan survei, pendaftaran, check-in, daftar barang bawaan, dan pertanyaan umum sebelum menetap di Kost Pendar.">
```

**KODE PENGGANTI:**
```html
<meta name="description" content="GANTI_DENGAN_DESKRIPSI_UNIK_HALAMAN_GUIDE">
```
- **Yang diubah:** hanya isi `content` (serta `seo.guide.desc` di `assets/js/translations.js`). **Pemeriksaan:** Pastikan unik per halaman di *View Page Source*.

#### C. Canonical URL
- **File:** `pages/panduan.html` | **Cari dengan Ctrl+F:** `rel="canonical"` | **Posisi:** Di bawah meta robots

**KODE SAAT INI:**
```html
<link rel="canonical" href="https://GANTI_DENGAN_DOMAIN_FINAL/pages/panduan.html">
```

**KODE PENGGANTI:**
```html
<link rel="canonical" href="https://DOMAINANDA.COM/pages/panduan.html">
```
- **Yang diubah:** ganti `GANTI_DENGAN_DOMAIN_FINAL` dengan domain HTTPS resmi. **Pemeriksaan:** Pastikan URL mengembalikan status HTTP 200.

#### D. Meta Robots
- **File:** `pages/panduan.html` | **Cari dengan Ctrl+F:** `name="robots"` | **Posisi:** Di bawah meta description

**KODE SAAT INI:**
```html
<meta name="robots" content="index, follow">
```

**KODE PENGGANTI:**
```html
<meta name="robots" content="index, follow">
```
- **Catatan:** Jangan gunakan `noindex` untuk halaman publik.

#### E. Open Graph
- **File:** `pages/panduan.html` | **Cari dengan Ctrl+F:** `property="og:type"` | **Posisi:** Di bawah canonical URL

**KODE SAAT INI:**
```html
<meta property="og:type" content="website">
<meta property="og:site_name" content="Kost Pendar">
<meta property="og:title" content="Panduan Tinggal &amp; FAQ — Kost Pendar">
<meta property="og:description" content="Tahapan survei, pendaftaran, check-in, daftar barang bawaan, dan pertanyaan umum sebelum menetap di Kost Pendar.">
<meta property="og:url" content="https://GANTI_DENGAN_DOMAIN_FINAL/pages/panduan.html">
<meta property="og:image" content="https://GANTI_DENGAN_DOMAIN_FINAL/assets/images/18-og-kost-pendar.jpg">
<meta property="og:locale" content="id_ID">
<meta property="og:locale:alternate" content="en_US">
```

**KODE PENGGANTI:**
```html
<meta property="og:type" content="website">
<meta property="og:site_name" content="GANTI_DENGAN_NAMA_BRAND">
<meta property="og:title" content="GANTI_DENGAN_JUDUL_OG_GUIDE">
<meta property="og:description" content="GANTI_DENGAN_DESKRIPSI_OG_GUIDE">
<meta property="og:url" content="https://DOMAINANDA.COM/pages/panduan.html">
<meta property="og:image" content="https://DOMAINANDA.COM/assets/images/18-og-kost-pendar.jpg">
<meta property="og:locale" content="id_ID">
<meta property="og:locale:alternate" content="en_US">
```
- **Yang diubah:** `og:site_name`, `og:title`, `og:description`, `og:url`, `og:image`. **Pemeriksaan:** Uji link di debugger Open Graph setelah online.

#### F. Twitter / X Card
- **File:** `pages/panduan.html` | **Cari dengan Ctrl+F:** `name="twitter:card"` | **Posisi:** Di bawah Open Graph

**KODE SAAT INI:**
```html
<meta name="twitter:card" content="summary_large_image">
<meta name="twitter:title" content="Panduan Tinggal &amp; FAQ — Kost Pendar">
<meta name="twitter:description" content="Tahapan survei, pendaftaran, check-in, daftar barang bawaan, dan pertanyaan umum sebelum menetap di Kost Pendar.">
<meta name="twitter:image" content="https://GANTI_DENGAN_DOMAIN_FINAL/assets/images/18-og-kost-pendar.jpg">
```

**KODE PENGGANTI:**
```html
<meta name="twitter:card" content="summary_large_image">
<meta name="twitter:title" content="GANTI_DENGAN_JUDUL_TWITTER_GUIDE">
<meta name="twitter:description" content="GANTI_DENGAN_DESKRIPSI_TWITTER_GUIDE">
<meta name="twitter:image" content="https://DOMAINANDA.COM/assets/images/18-og-kost-pendar.jpg">
```
- **Pemeriksaan:** Pastikan `twitter:image` dapat diakses publik.

#### G. Heading Utama (`<h1>`)
- **File:** `pages/panduan.html` | **Cari dengan Ctrl+F:** `<h1` | **Posisi:** Di dalam `<main>`

**KODE SAAT INI:**
```html
<h1 class="title-xl" style="max-width:20ch;" data-i18n="gd.title">Dari survei pertama hingga hari check-in tanpa repot.</h1>
```

**KODE PENGGANTI:**
```html
<h1 class="title-xl" style="max-width:20ch;" data-i18n="gd.title">GANTI_DENGAN_HEADING_UTAMA_GUIDE</h1>
```
- **Catatan:** Pertahankan class CSS & tepat 1 `<h1>` per halaman. Sinkronkan key `data-i18n` di `assets/js/translations.js`.

#### H. Gambar Utama & Alt Text
- **File:** `pages/panduan.html` | **Cari dengan Ctrl+F:** `loading="eager"` | **Posisi:** Gambar utama pada `<main>`

**KODE SAAT INI:**
```html

```

**KODE PENGGANTI:**
```html

```
- **Yang diubah:** nilai `alt` (dan `src` bila nama file berbeda). Pertahankan `loading`, `width`, `height`, serta `data-i18n-alt`.

#### I. Structured Data (JSON-LD)
- **File:** `pages/panduan.html` | **Cari dengan Ctrl+F:** `application/ld+json` | **Posisi:** Bagian bawah `<head>`

**KODE SAAT INI:**
```html
<script type="application/ld+json">
{
  "@context": "https://schema.org",
  "@type": "FAQPage",
  "mainEntity": [
    {
      "@type": "Question",
      "name": "Apakah bisa survei secara daring (video call)?",
      "acceptedAnswer": {
        "@type": "Answer",
        "text": "Bisa sesuai jadwal jam kerja pengelola apabila calon penghuni masih berada di luar kota."
      }
    },
    {
      "@type": "Question",
      "name": "Apakah biaya sudah termasuk laundry?",
      "acceptedAnswer": {
        "@type": "Answer",
        "text": "Mesin cuci bersama tersedia untuk pemakaian ringan sesuai jadwal. Jasa laundry kiloan tersedia di sekitar lokasi."
      }
    },
    {
      "@type": "Question",
      "name": "Bagaimana ketentuan perpanjangan atau berhenti sewa?",
      "acceptedAnswer": {
        "@type": "Answer",
        "text": "Konfirmasi disampaikan minimal 14 hari sebelum masa sewa berakhir untuk penjadwalan pemeriksaan kamar dan pengembalian deposit."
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
  "@type": "WebPage",
  "name": "GANTI_DENGAN_JUDUL_RESMI_GUIDE",
  "url": "https://DOMAINANDA.COM/pages/panduan.html",
  "description": "GANTI_DENGAN_DESKRIPSI_RESMI_GUIDE"
}
</script>
```
- **Catatan:** Pada `index.html` tipe schema adalah `LodgingBusiness` dan pada `pages/panduan.html` bertipe `FAQPage`. Jangan menambahkan rating/review fiktif.

#### J. Favicon
- **File:** `pages/panduan.html` | **Cari dengan Ctrl+F:** `rel="icon"` | **Posisi:** Di bawah Twitter Card

**KODE SAAT INI:**
```html
<link rel="icon" type="image/svg+xml" href="../favicon.svg">
```

**KODE PENGGANTI:**
```html
<link rel="icon" type="image/svg+xml" href="../favicon.svg">
```
- **Pemeriksaan:** Muat ulang browser (`Ctrl+Shift+R`) dan pastikan ikon tab berubah.

#### K. Breadcrumb & Tautan Internal — 12. Panduan Tinggal
- **File:** `pages/panduan.html` | **Cari dengan Ctrl+F:** `class="breadcrumb"`
- **Posisi pemasangan:** Di bagian atas `<main>`.

**KODE SAAT INI:**
```html
<nav class="breadcrumb" aria-label="Breadcrumb">
          <a href="../index.html" data-i18n="common.home">Beranda</a>
          <span aria-hidden="true">/</span>
          <span aria-current="page" data-i18n="nav.guide">Panduan Tinggal</span>
        </nav>
```

**KODE PENGGANTI:**
```html
<nav class="breadcrumb" aria-label="Breadcrumb">
          <a href="../GANTI_FILE_BERANDA_JIKA_BERUBAH.html" data-i18n="common.home">Beranda</a>
          <span aria-hidden="true">/</span>
          <span aria-current="page" data-i18n="nav.guide">Panduan Tinggal</span>
        </nav>
```
- **Jangan ubah:** `aria-label="Breadcrumb"` dan `aria-current="page"`.
- **Pemeriksaan:** Klik tautan **Beranda** dan pastikan kembali ke `index.html`.


## 6. Technical SEO, Analytics & Keamanan
- Ganti `https://GANTI_DENGAN_DOMAIN_FINAL` pada `sitemap.xml` dan `robots.txt` dengan domain HTTPS final Anda.
- **Analytics / GA4 / Meta Pixel:** **TIDAK DIGUNAKAN** pada demo ini (tidak ada ID palsu).
- **Formulir Backend / Pembayaran Otomatis / Inventori Real-Time:** **TIDAK TERMASUK** dalam paket statis ini.
- Aktifkan HTTPS/SSL di hosting; paket mencakup estimasi hosting gratis 3 bulan (sesuai penyedia) dan **belum termasuk domain `.com`**.
