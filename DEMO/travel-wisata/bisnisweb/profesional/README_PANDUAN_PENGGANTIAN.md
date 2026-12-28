# Panduan Penggantian Data & SEO — Bumi Jelajah (D065)

Panduan praktis berbahasa Indonesia yang sesuai 100% dengan struktur folder aktual **`BUMI_JELAJAH_WEBSITE/`**. Seluruh potongan kode `KODE SAAT INI` diambil langsung dari 10 file HTML final.

---

## 1. Status Item Utama

| Item | Status | Data yang Disiapkan | Lokasi File Aktual |
|---|---|---|---|
| Nama brand, alamat, WA, email, sosmed | **WAJIB DIGANTI** | Identitas resmi biro travel | Seluruh HTML, `assets/js/utils.js`, `assets/js/translations.js` |
| Destinasi, paket, harga, itinerary | **WAJIB DIGANTI** | Tarif riil, durasi, fasilitas | `index.html`, `pages/destinasi.html`, `pages/paket-perjalanan.html`, `pages/detail-paket.html`, `assets/js/translations.js` |
| 6 Foto perjalanan di `assets/images/` | **WAJIB DIGANTI / DISETUJUI** | Foto destinasi & armada asli | `assets/images/bumi-*.jpg` |
| Domain final (`bumijelajah.example`) | **WAJIB DIGANTI** | Domain `https://` produksi | Seluruh tag SEO HTML, `sitemap.xml`, `robots.txt` |
| Peta Google Maps | **WAJIB DIGANTI** | Embed lokasi kantor resmi | `pages/privat-grup.html` (`<iframe class="map-frame">`) |
| Verifikasi Search Console & GA4 | **OPSIONAL / BUTUH AKUN** | Kode GSC & Measurement ID GA4 | `index.html` / seluruh `<head>` HTML |
| Backend booking / payment gateway | **TIDAK DIGUNAKAN** | — | Formulir saat ini hanya ringkasan frontend → WA manual |

---

## 2. Penggantian Cepat Data Global

1. **Nomor WhatsApp & Diskon Grup (`assets/js/utils.js`)**
   - Cari (`Ctrl+F`): `DEMO_WA_PHONE` → ganti `'6281290406565'` dengan nomor bisnis resmi.
   - Diskon & add-on berada di `estimateTripCost`: `discountRate = 0.14` (`>= 10` pax), `0.08` (`>= 6` pax), `privateUpgrade = 1850000`, `photoDoc = 650000`.
2. **Teks Dwibahasa ID / EN (`assets/js/translations.js`)**
   - Ubah nilai di `window.BUMI_TRANSLATIONS.id` dan `window.BUMI_TRANSLATIONS.en` secara berpasangan untuk setiap perubahan teks yang bertag `data-i18n`.
3. **Pencarian Global di Editor (`Ctrl+Shift+H`)**
   - `6281290406565` → nomor WA resmi
   - `+62 812-9040-6565` → format tampil telepon
   - `halo@bumijelajah.example` → email resmi
   - `Jl. Prawirotaman No. 28, Brontokusuman, Mergangsan, Yogyakarta 55153 (Demo)` → alamat asli
   - `@bumijelajah.id` → media sosial resmi
   - `https://bumijelajah.example` → domain produksi (termasuk `sitemap.xml` dan `robots.txt`)
4. **Warna & Tipografi (`assets/css/style.css`)**
   - Cari `:root {` lalu ubah `--sand`, `--olive`, `--terracotta`, dan `--terracotta-soft`.
5. **Penggantian 6 Foto (`assets/images/`)**
   - Timpa file dengan nama sama persis: `bumi-hero-ridge.jpg`, `bumi-coast-phinisi.jpg`, `bumi-temple-mist.jpg`, `bumi-culture-weave.jpg`, `bumi-camp-lodge.jpg`, `bumi-reef-lagoon.jpg`.

---

## 3. Penambahan Google Search Console & GA4 (Opsional)

### J. Google Search Console — `/index.html`
- **Cari (`Ctrl+F`)**: `<meta name="robots"`
- **Posisi**: Tepat di bawah `<meta name="robots" content="index, follow" />`
```html
<meta name="robots" content="index, follow" />
<meta name="google-site-verification" content="GANTI_KODE_VERIFIKASI_GSC" />
```

### K. Google Analytics 4 (GA4) — Semua 10 File HTML
- **Cari (`Ctrl+F`)**: `</head>`
- **Posisi**: Tepat sebelum tag penutup `</head>`
```html
<!-- Google tag (gtag.js) -->
<script async src="https://www.googletagmanager.com/gtag/js?id=G-XXXXXXXXXX"></script>
<script>
  window.dataLayer = window.dataLayer || [];
  function gtag(){dataLayer.push(arguments);}
  gtag('js', new Date());
  gtag('config', 'G-XXXXXXXXXX');
</script>
```

---

## 4. `sitemap.xml` & `robots.txt`
- Di **`/sitemap.xml`**, ganti seluruh `https://bumijelajah.example` dengan domain resmi Anda.
- Di **`/robots.txt`**, ganti baris `Sitemap: https://bumijelajah.example/sitemap.xml` dengan URL sitemap produksi.

---

## 5. Panduan Penggantian SEO Lengkap per Halaman (Verbatim A–I)

### File: `/index.html`

#### A. `<title>` — `/index.html`
- **File**: `index.html`
- **Cari (`Ctrl+F`)**: `<title>`
- **Posisi**: Ganti baris `<title>` di dalam `<head>`.
- **KODE SAAT INI**:
```html
<title>Bumi Jelajah — Kurator Perjalanan &amp; Wisata Nusantara</title>
```
- **KODE PENGGANTI (Contoh)**:
```html
<title>Nusa Travel — Kurator Perjalanan &amp; Wisata Nusantara</title>
```
- **Yang diubah**: Ubah teks judul (ideal 50–65 karakter, unik per halaman). Jangan hapus tag.
- **Pemeriksaan**: Pastikan tab browser menampilkan judul baru.

#### B. `<meta name="description">` — `/index.html`
- **File**: `index.html`
- **Cari (`Ctrl+F`)**: `name="description"`
- **Posisi**: Ganti atribut `content` di `<head>`.
- **KODE SAAT INI**:
```html
<meta name="description" content="Rute perjalanan terkurasi menuju kepulauan timur, pegunungan Jawa, dan desa tenun tradisional bersama Bumi Jelajah. Data contoh demo." />
```
- **KODE PENGGANTI (Contoh)**:
```html
<meta name="description" content="Rute perjalanan terkurasi menuju kepulauan timur, pegunungan Jawa, dan desa tenun tradisional bersama Nusa Travel. Data contoh demo." />
```
- **Yang diubah**: Ubah ringkasan isi halaman (ideal 120–160 karakter). Jangan ubah `name="description"`.
- **Pemeriksaan**: Cek *View Source* (`Ctrl+U`) memastikan tag utuh.

#### C. Canonical URL — `/index.html`
- **File**: `index.html`
- **Cari (`Ctrl+F`)**: `rel="canonical"`
- **Posisi**: Ganti `href` ke URL resmi produksi halaman ini.
- **KODE SAAT INI**:
```html
<link rel="canonical" href="https://bumijelajah.example/" />
```
- **KODE PENGGANTI (Contoh)**:
```html
<link rel="canonical" href="https://jelajahanda.com/" />
```
- **Yang diubah**: Ganti `bumijelajah.example` dengan domain resmi `https://`.
- **Pemeriksaan**: Buka URL canonical langsung di browser (`HTTP 200`).

#### D. Open Graph (`og:*`) — `/index.html`
- **File**: `index.html`
- **Cari (`Ctrl+F`)**: `property="og:type"`
- **Posisi**: Ganti seluruh blok 7 tag Open Graph.
- **KODE SAAT INI**:
```html
<meta property="og:type" content="website" />
<meta property="og:site_name" content="Bumi Jelajah" />
<meta property="og:title" content="Bumi Jelajah — Kurator Perjalanan &amp; Wisata Nusantara" />
<meta property="og:description" content="Rute perjalanan terkurasi menuju kepulauan timur, pegunungan Jawa, dan desa tenun tradisional bersama Bumi Jelajah. Data contoh demo." />
<meta property="og:url" content="https://bumijelajah.example/" />
<meta property="og:image" content="https://bumijelajah.example/assets/images/bumi-hero-ridge.jpg" />
<meta property="og:locale" content="id_ID" />
```
- **KODE PENGGANTI (Contoh)**:
```html
<meta property="og:type" content="website" />
<meta property="og:site_name" content="Nusa Travel" />
<meta property="og:title" content="Nusa Travel — Kurator Perjalanan &amp; Wisata Nusantara" />
<meta property="og:description" content="Rute perjalanan terkurasi menuju kepulauan timur, pegunungan Jawa, dan desa tenun tradisional bersama Nusa Travel. Data contoh demo." />
<meta property="og:url" content="https://jelajahanda.com/" />
<meta property="og:image" content="https://jelajahanda.com/assets/images/bumi-hero-ridge.jpg" />
<meta property="og:locale" content="id_ID" />
```
- **Yang diubah**: Ubah `og:site_name`, `og:title`, `og:description`, `og:url`, dan `og:image`.
- **Pemeriksaan**: Uji link pada *Facebook Sharing Debugger* atau pratinjau WhatsApp.

#### E. Twitter / X Card — `/index.html`
- **File**: `index.html`
- **Cari (`Ctrl+F`)**: `name="twitter:card"`
- **Posisi**: Ganti seluruh blok 4 tag Twitter Card.
- **KODE SAAT INI**:
```html
<meta name="twitter:card" content="summary_large_image" />
<meta name="twitter:title" content="Bumi Jelajah — Kurator Perjalanan &amp; Wisata Nusantara" />
<meta name="twitter:description" content="Rute perjalanan terkurasi menuju kepulauan timur, pegunungan Jawa, dan desa tenun tradisional bersama Bumi Jelajah. Data contoh demo." />
<meta name="twitter:image" content="https://bumijelajah.example/assets/images/bumi-hero-ridge.jpg" />
```
- **KODE PENGGANTI (Contoh)**:
```html
<meta name="twitter:card" content="summary_large_image" />
<meta name="twitter:title" content="Nusa Travel — Kurator Perjalanan &amp; Wisata Nusantara" />
<meta name="twitter:description" content="Rute perjalanan terkurasi menuju kepulauan timur, pegunungan Jawa, dan desa tenun tradisional bersama Nusa Travel. Data contoh demo." />
<meta name="twitter:image" content="https://jelajahanda.com/assets/images/bumi-hero-ridge.jpg" />
```
- **Yang diubah**: Ubah `twitter:title`, `twitter:description`, dan `twitter:image`. Pertahankan `summary_large_image`.
- **Pemeriksaan**: Pastikan gambar preview dapat diakses tanpa `404`.

#### F. `<meta name="robots">` — `/index.html`
- **File**: `index.html`
- **Cari (`Ctrl+F`)**: `name="robots"`
- **Posisi**: Pertahankan `index, follow` saat rilis publik.
- **KODE SAAT INI**:
```html
<meta name="robots" content="index, follow" />
```
- **KODE PENGGANTI (Contoh)**:
```html
<meta name="robots" content="index, follow" />
```
- **Yang diubah**: Gunakan `noindex, nofollow` hanya selama tahap privat/staging.
- **Pemeriksaan**: Pastikan produksi memakai `index, follow`.

#### G. `hreflang` — `/index.html`
- **File**: `index.html`
- **Cari (`Ctrl+F`)**: `hreflang="id"`
- **Posisi**: Tepat di bawah baris canonical.
- **KODE SAAT INI**:
```html
<link rel="alternate" hreflang="id" href="https://bumijelajah.example/" />
<link rel="alternate" hreflang="x-default" href="https://bumijelajah.example/" />
```
- **KODE PENGGANTI (Contoh)**:
```html
<link rel="alternate" hreflang="id" href="https://jelajahanda.com/" />
<link rel="alternate" hreflang="x-default" href="https://jelajahanda.com/" />
```
- **Yang diubah**: Ganti domain saja; pertahankan `hreflang="id"` dan `hreflang="x-default"`.
- **Pemeriksaan**: Pastikan URL sama dengan canonical.

#### H. Data Terstruktur JSON-LD (`TravelAgency`) — `/index.html`
- **File**: `index.html`
- **Cari (`Ctrl+F`)**: `application/ld+json`
- **Posisi**: Di dalam `<head>` sebelum skrip JS.
- **KODE SAAT INI**:
```html
<script type="application/ld+json">
      {
        "@context": "https://schema.org",
        "@type": "TravelAgency",
        "name": "Bumi Jelajah",
        "url": "https://bumijelajah.example/",
        "image": "https://bumijelajah.example/assets/images/bumi-hero-ridge.jpg",
        "telephone": "+62-812-9040-6565",
        "email": "halo@bumijelajah.example",
        "priceRange": "$$",
        "address": {
          "@type": "PostalAddress",
          "streetAddress": "Jl. Prawirotaman No. 28, Brontokusuman, Mergangsan",
          "addressLocality": "Yogyakarta",
          "postalCode": "55153",
          "addressCountry": "ID"
        },
        "openingHours": "Mo-Sa 08:30-18:30"
      }
    </script>
```
- **KODE PENGGANTI (Contoh)**:
```html
<script type="application/ld+json">
      {
        "@context": "https://schema.org",
        "@type": "TravelAgency",
        "name": "Nusa Travel",
        "url": "https://jelajahanda.com/",
        "image": "https://jelajahanda.com/assets/images/bumi-hero-ridge.jpg",
        "telephone": "+62-811-2233-4455",
        "email": "halo@jelajahanda.com",
        "priceRange": "$$",
        "address": {
          "@type": "PostalAddress",
          "streetAddress": "Jl. Malioboro No. 88, Sosromenduran",
          "addressLocality": "Yogyakarta",
          "postalCode": "55153",
          "addressCountry": "ID"
        },
        "openingHours": "Mo-Sa 08:30-18:30"
      }
    </script>
```
- **Yang diubah**: Ubah `name`, `url`, `image`, `telephone`, `email`, `priceRange`, `address`, dan `openingHours`. Jaga sintaks JSON valid.
- **Pemeriksaan**: Uji di *Google Rich Results Test* (`0 errors`).

#### I. Favicon & Heading Utama `<h1>` — `/index.html`
- **File**: `index.html`
- **Cari (`Ctrl+F`)**: `rel="icon" / <h1`
- **Posisi**: Favicon di `<head>`, tepat satu `<h1>` di `<main>`.
- **KODE SAAT INI**:
```html
<link rel="icon" type="image/svg+xml" href="./favicon.svg" />
<h1><span data-i18n="hero.title_pre">Menelusuri</span> <em data-i18n="hero.title_em">Nusantara</em> <span data-i18n="hero.title_post">tanpa tergesa.</span></h1>
```
- **KODE PENGGANTI (Contoh)**:
```html
<link rel="icon" type="image/svg+xml" href="./favicon.svg" />
<h1><span data-i18n="hero.title_pre">Menelusuri</span> <em data-i18n="hero.title_em">Nusantara</em> <span data-i18n="hero.title_post">tanpa tergesa.</span></h1>
```
- **Yang diubah**: Ganti file `favicon.svg` bila logo berubah. Jika teks `<h1>` memakai `data-i18n`, perbarui pula kunci terkait di `assets/js/translations.js` (ID & EN).
- **Pemeriksaan**: Muat ulang mode ID dan EN serta pastikan tepat ada 1 `<h1>`.

---

### File: `/pages/aktivitas.html`

#### A. `<title>` — `/pages/aktivitas.html`
- **File**: `pages/aktivitas.html`
- **Cari (`Ctrl+F`)**: `<title>`
- **Posisi**: Ganti baris `<title>` di dalam `<head>`.
- **KODE SAAT INI**:
```html
<title>Aktivitas &amp; Pengalaman — Bumi Jelajah</title>
```
- **KODE PENGGANTI (Contoh)**:
```html
<title>Aktivitas &amp; Pengalaman — Nusa Travel</title>
```
- **Yang diubah**: Ubah teks judul (ideal 50–65 karakter, unik per halaman). Jangan hapus tag.
- **Pemeriksaan**: Pastikan tab browser menampilkan judul baru.

#### B. `<meta name="description">` — `/pages/aktivitas.html`
- **File**: `pages/aktivitas.html`
- **Cari (`Ctrl+F`)**: `name="description"`
- **Posisi**: Ganti atribut `content` di `<head>`.
- **KODE SAAT INI**:
```html
<meta name="description" content="Snorkeling teluk tenang, trekking kaldera fajar, kelas tenun ikat tradisional, dan jamuan rasa lokal." />
```
- **KODE PENGGANTI (Contoh)**:
```html
<meta name="description" content="Snorkeling teluk tenang, trekking kaldera fajar, kelas tenun ikat tradisional, dan jamuan rasa lokal." />
```
- **Yang diubah**: Ubah ringkasan isi halaman (ideal 120–160 karakter). Jangan ubah `name="description"`.
- **Pemeriksaan**: Cek *View Source* (`Ctrl+U`) memastikan tag utuh.

#### C. Canonical URL — `/pages/aktivitas.html`
- **File**: `pages/aktivitas.html`
- **Cari (`Ctrl+F`)**: `rel="canonical"`
- **Posisi**: Ganti `href` ke URL resmi produksi halaman ini.
- **KODE SAAT INI**:
```html
<link rel="canonical" href="https://bumijelajah.example/pages/aktivitas.html" />
```
- **KODE PENGGANTI (Contoh)**:
```html
<link rel="canonical" href="https://jelajahanda.com/pages/aktivitas.html" />
```
- **Yang diubah**: Ganti `bumijelajah.example` dengan domain resmi `https://`.
- **Pemeriksaan**: Buka URL canonical langsung di browser (`HTTP 200`).

#### D. Open Graph (`og:*`) — `/pages/aktivitas.html`
- **File**: `pages/aktivitas.html`
- **Cari (`Ctrl+F`)**: `property="og:type"`
- **Posisi**: Ganti seluruh blok 7 tag Open Graph.
- **KODE SAAT INI**:
```html
<meta property="og:type" content="website" />
<meta property="og:site_name" content="Bumi Jelajah" />
<meta property="og:title" content="Aktivitas &amp; Pengalaman — Bumi Jelajah" />
<meta property="og:description" content="Snorkeling teluk tenang, trekking kaldera fajar, kelas tenun ikat tradisional, dan jamuan rasa lokal." />
<meta property="og:url" content="https://bumijelajah.example/pages/aktivitas.html" />
<meta property="og:image" content="https://bumijelajah.example/assets/images/bumi-culture-weave.jpg" />
<meta property="og:locale" content="id_ID" />
```
- **KODE PENGGANTI (Contoh)**:
```html
<meta property="og:type" content="website" />
<meta property="og:site_name" content="Nusa Travel" />
<meta property="og:title" content="Aktivitas &amp; Pengalaman — Nusa Travel" />
<meta property="og:description" content="Snorkeling teluk tenang, trekking kaldera fajar, kelas tenun ikat tradisional, dan jamuan rasa lokal." />
<meta property="og:url" content="https://jelajahanda.com/pages/aktivitas.html" />
<meta property="og:image" content="https://jelajahanda.com/assets/images/bumi-culture-weave.jpg" />
<meta property="og:locale" content="id_ID" />
```
- **Yang diubah**: Ubah `og:site_name`, `og:title`, `og:description`, `og:url`, dan `og:image`.
- **Pemeriksaan**: Uji link pada *Facebook Sharing Debugger* atau pratinjau WhatsApp.

#### E. Twitter / X Card — `/pages/aktivitas.html`
- **File**: `pages/aktivitas.html`
- **Cari (`Ctrl+F`)**: `name="twitter:card"`
- **Posisi**: Ganti seluruh blok 4 tag Twitter Card.
- **KODE SAAT INI**:
```html
<meta name="twitter:card" content="summary_large_image" />
<meta name="twitter:title" content="Aktivitas &amp; Pengalaman — Bumi Jelajah" />
<meta name="twitter:description" content="Snorkeling teluk tenang, trekking kaldera fajar, kelas tenun ikat tradisional, dan jamuan rasa lokal." />
<meta name="twitter:image" content="https://bumijelajah.example/assets/images/bumi-culture-weave.jpg" />
```
- **KODE PENGGANTI (Contoh)**:
```html
<meta name="twitter:card" content="summary_large_image" />
<meta name="twitter:title" content="Aktivitas &amp; Pengalaman — Nusa Travel" />
<meta name="twitter:description" content="Snorkeling teluk tenang, trekking kaldera fajar, kelas tenun ikat tradisional, dan jamuan rasa lokal." />
<meta name="twitter:image" content="https://jelajahanda.com/assets/images/bumi-culture-weave.jpg" />
```
- **Yang diubah**: Ubah `twitter:title`, `twitter:description`, dan `twitter:image`. Pertahankan `summary_large_image`.
- **Pemeriksaan**: Pastikan gambar preview dapat diakses tanpa `404`.

#### F. `<meta name="robots">` — `/pages/aktivitas.html`
- **File**: `pages/aktivitas.html`
- **Cari (`Ctrl+F`)**: `name="robots"`
- **Posisi**: Pertahankan `index, follow` saat rilis publik.
- **KODE SAAT INI**:
```html
<meta name="robots" content="index, follow" />
```
- **KODE PENGGANTI (Contoh)**:
```html
<meta name="robots" content="index, follow" />
```
- **Yang diubah**: Gunakan `noindex, nofollow` hanya selama tahap privat/staging.
- **Pemeriksaan**: Pastikan produksi memakai `index, follow`.

#### G. Favicon & Heading Utama `<h1>` — `/pages/aktivitas.html`
- **File**: `pages/aktivitas.html`
- **Cari (`Ctrl+F`)**: `rel="icon" / <h1`
- **Posisi**: Favicon di `<head>`, tepat satu `<h1>` di `<main>`.
- **KODE SAAT INI**:
```html
<link rel="icon" type="image/svg+xml" href="../favicon.svg" />
<h1><span data-i18n="act.title_pre">Pengalaman langsung</span> <em data-i18n="act.title_em">di luar sekadar foto.</em></h1>
```
- **KODE PENGGANTI (Contoh)**:
```html
<link rel="icon" type="image/svg+xml" href="../favicon.svg" />
<h1><span data-i18n="act.title_pre">Pengalaman langsung</span> <em data-i18n="act.title_em">di luar sekadar foto.</em></h1>
```
- **Yang diubah**: Ganti file `favicon.svg` bila logo berubah. Jika teks `<h1>` memakai `data-i18n`, perbarui pula kunci terkait di `assets/js/translations.js` (ID & EN).
- **Pemeriksaan**: Muat ulang mode ID dan EN serta pastikan tepat ada 1 `<h1>`.

---

### File: `/pages/destinasi.html`

#### A. `<title>` — `/pages/destinasi.html`
- **File**: `pages/destinasi.html`
- **Cari (`Ctrl+F`)**: `<title>`
- **Posisi**: Ganti baris `<title>` di dalam `<head>`.
- **KODE SAAT INI**:
```html
<title>Destinasi Wisata — Bumi Jelajah</title>
```
- **KODE PENGGANTI (Contoh)**:
```html
<title>Destinasi Wisata — Nusa Travel</title>
```
- **Yang diubah**: Ubah teks judul (ideal 50–65 karakter, unik per halaman). Jangan hapus tag.
- **Pemeriksaan**: Pastikan tab browser menampilkan judul baru.

#### B. `<meta name="description">` — `/pages/destinasi.html`
- **File**: `pages/destinasi.html`
- **Cari (`Ctrl+F`)**: `name="description"`
- **Posisi**: Ganti atribut `content` di `<head>`.
- **KODE SAAT INI**:
```html
<meta name="description" content="Jelajahi destinasi kepulauan, dataran tinggi, budaya, dan alam liar Indonesia dengan panduan musim terbaik." />
```
- **KODE PENGGANTI (Contoh)**:
```html
<meta name="description" content="Jelajahi destinasi kepulauan, dataran tinggi, budaya, dan alam liar Indonesia dengan panduan musim terbaik." />
```
- **Yang diubah**: Ubah ringkasan isi halaman (ideal 120–160 karakter). Jangan ubah `name="description"`.
- **Pemeriksaan**: Cek *View Source* (`Ctrl+U`) memastikan tag utuh.

#### C. Canonical URL — `/pages/destinasi.html`
- **File**: `pages/destinasi.html`
- **Cari (`Ctrl+F`)**: `rel="canonical"`
- **Posisi**: Ganti `href` ke URL resmi produksi halaman ini.
- **KODE SAAT INI**:
```html
<link rel="canonical" href="https://bumijelajah.example/pages/destinasi.html" />
```
- **KODE PENGGANTI (Contoh)**:
```html
<link rel="canonical" href="https://jelajahanda.com/pages/destinasi.html" />
```
- **Yang diubah**: Ganti `bumijelajah.example` dengan domain resmi `https://`.
- **Pemeriksaan**: Buka URL canonical langsung di browser (`HTTP 200`).

#### D. Open Graph (`og:*`) — `/pages/destinasi.html`
- **File**: `pages/destinasi.html`
- **Cari (`Ctrl+F`)**: `property="og:type"`
- **Posisi**: Ganti seluruh blok 7 tag Open Graph.
- **KODE SAAT INI**:
```html
<meta property="og:type" content="website" />
<meta property="og:site_name" content="Bumi Jelajah" />
<meta property="og:title" content="Destinasi Wisata — Bumi Jelajah" />
<meta property="og:description" content="Jelajahi destinasi kepulauan, dataran tinggi, budaya, dan alam liar Indonesia dengan panduan musim terbaik." />
<meta property="og:url" content="https://bumijelajah.example/pages/destinasi.html" />
<meta property="og:image" content="https://bumijelajah.example/assets/images/bumi-coast-phinisi.jpg" />
<meta property="og:locale" content="id_ID" />
```
- **KODE PENGGANTI (Contoh)**:
```html
<meta property="og:type" content="website" />
<meta property="og:site_name" content="Nusa Travel" />
<meta property="og:title" content="Destinasi Wisata — Nusa Travel" />
<meta property="og:description" content="Jelajahi destinasi kepulauan, dataran tinggi, budaya, dan alam liar Indonesia dengan panduan musim terbaik." />
<meta property="og:url" content="https://jelajahanda.com/pages/destinasi.html" />
<meta property="og:image" content="https://jelajahanda.com/assets/images/bumi-coast-phinisi.jpg" />
<meta property="og:locale" content="id_ID" />
```
- **Yang diubah**: Ubah `og:site_name`, `og:title`, `og:description`, `og:url`, dan `og:image`.
- **Pemeriksaan**: Uji link pada *Facebook Sharing Debugger* atau pratinjau WhatsApp.

#### E. Twitter / X Card — `/pages/destinasi.html`
- **File**: `pages/destinasi.html`
- **Cari (`Ctrl+F`)**: `name="twitter:card"`
- **Posisi**: Ganti seluruh blok 4 tag Twitter Card.
- **KODE SAAT INI**:
```html
<meta name="twitter:card" content="summary_large_image" />
<meta name="twitter:title" content="Destinasi Wisata — Bumi Jelajah" />
<meta name="twitter:description" content="Jelajahi destinasi kepulauan, dataran tinggi, budaya, dan alam liar Indonesia dengan panduan musim terbaik." />
<meta name="twitter:image" content="https://bumijelajah.example/assets/images/bumi-coast-phinisi.jpg" />
```
- **KODE PENGGANTI (Contoh)**:
```html
<meta name="twitter:card" content="summary_large_image" />
<meta name="twitter:title" content="Destinasi Wisata — Nusa Travel" />
<meta name="twitter:description" content="Jelajahi destinasi kepulauan, dataran tinggi, budaya, dan alam liar Indonesia dengan panduan musim terbaik." />
<meta name="twitter:image" content="https://jelajahanda.com/assets/images/bumi-coast-phinisi.jpg" />
```
- **Yang diubah**: Ubah `twitter:title`, `twitter:description`, dan `twitter:image`. Pertahankan `summary_large_image`.
- **Pemeriksaan**: Pastikan gambar preview dapat diakses tanpa `404`.

#### F. `<meta name="robots">` — `/pages/destinasi.html`
- **File**: `pages/destinasi.html`
- **Cari (`Ctrl+F`)**: `name="robots"`
- **Posisi**: Pertahankan `index, follow` saat rilis publik.
- **KODE SAAT INI**:
```html
<meta name="robots" content="index, follow" />
```
- **KODE PENGGANTI (Contoh)**:
```html
<meta name="robots" content="index, follow" />
```
- **Yang diubah**: Gunakan `noindex, nofollow` hanya selama tahap privat/staging.
- **Pemeriksaan**: Pastikan produksi memakai `index, follow`.

#### G. Favicon & Heading Utama `<h1>` — `/pages/destinasi.html`
- **File**: `pages/destinasi.html`
- **Cari (`Ctrl+F`)**: `rel="icon" / <h1`
- **Posisi**: Favicon di `<head>`, tepat satu `<h1>` di `<main>`.
- **KODE SAAT INI**:
```html
<link rel="icon" type="image/svg+xml" href="../favicon.svg" />
<h1><span data-i18n="dest.title_pre">Pilih lanskap yang</span> <em data-i18n="dest.title_em">ingin Anda singgahi.</em></h1>
```
- **KODE PENGGANTI (Contoh)**:
```html
<link rel="icon" type="image/svg+xml" href="../favicon.svg" />
<h1><span data-i18n="dest.title_pre">Pilih lanskap yang</span> <em data-i18n="dest.title_em">ingin Anda singgahi.</em></h1>
```
- **Yang diubah**: Ganti file `favicon.svg` bila logo berubah. Jika teks `<h1>` memakai `data-i18n`, perbarui pula kunci terkait di `assets/js/translations.js` (ID & EN).
- **Pemeriksaan**: Muat ulang mode ID dan EN serta pastikan tepat ada 1 `<h1>`.

---

### File: `/pages/detail-destinasi.html`

#### A. `<title>` — `/pages/detail-destinasi.html`
- **File**: `pages/detail-destinasi.html`
- **Cari (`Ctrl+F`)**: `<title>`
- **Posisi**: Ganti baris `<title>` di dalam `<head>`.
- **KODE SAAT INI**:
```html
<title>Detail Destinasi — Bumi Jelajah</title>
```
- **KODE PENGGANTI (Contoh)**:
```html
<title>Detail Destinasi — Nusa Travel</title>
```
- **Yang diubah**: Ubah teks judul (ideal 50–65 karakter, unik per halaman). Jangan hapus tag.
- **Pemeriksaan**: Pastikan tab browser menampilkan judul baru.

#### B. `<meta name="description">` — `/pages/detail-destinasi.html`
- **File**: `pages/detail-destinasi.html`
- **Cari (`Ctrl+F`)**: `name="description"`
- **Posisi**: Ganti atribut `content` di `<head>`.
- **KODE SAAT INI**:
```html
<meta name="description" content="Highlight lokasi, aktivitas unggulan, durasi kunjungan, akses transportasi, dan tips persiapan wisata." />
```
- **KODE PENGGANTI (Contoh)**:
```html
<meta name="description" content="Highlight lokasi, aktivitas unggulan, durasi kunjungan, akses transportasi, dan tips persiapan wisata." />
```
- **Yang diubah**: Ubah ringkasan isi halaman (ideal 120–160 karakter). Jangan ubah `name="description"`.
- **Pemeriksaan**: Cek *View Source* (`Ctrl+U`) memastikan tag utuh.

#### C. Canonical URL — `/pages/detail-destinasi.html`
- **File**: `pages/detail-destinasi.html`
- **Cari (`Ctrl+F`)**: `rel="canonical"`
- **Posisi**: Ganti `href` ke URL resmi produksi halaman ini.
- **KODE SAAT INI**:
```html
<link rel="canonical" href="https://bumijelajah.example/pages/detail-destinasi.html" />
```
- **KODE PENGGANTI (Contoh)**:
```html
<link rel="canonical" href="https://jelajahanda.com/pages/detail-destinasi.html" />
```
- **Yang diubah**: Ganti `bumijelajah.example` dengan domain resmi `https://`.
- **Pemeriksaan**: Buka URL canonical langsung di browser (`HTTP 200`).

#### D. Open Graph (`og:*`) — `/pages/detail-destinasi.html`
- **File**: `pages/detail-destinasi.html`
- **Cari (`Ctrl+F`)**: `property="og:type"`
- **Posisi**: Ganti seluruh blok 7 tag Open Graph.
- **KODE SAAT INI**:
```html
<meta property="og:type" content="website" />
<meta property="og:site_name" content="Bumi Jelajah" />
<meta property="og:title" content="Detail Destinasi — Bumi Jelajah" />
<meta property="og:description" content="Highlight lokasi, aktivitas unggulan, durasi kunjungan, akses transportasi, dan tips persiapan wisata." />
<meta property="og:url" content="https://bumijelajah.example/pages/detail-destinasi.html" />
<meta property="og:image" content="https://bumijelajah.example/assets/images/bumi-reef-lagoon.jpg" />
<meta property="og:locale" content="id_ID" />
```
- **KODE PENGGANTI (Contoh)**:
```html
<meta property="og:type" content="website" />
<meta property="og:site_name" content="Nusa Travel" />
<meta property="og:title" content="Detail Destinasi — Nusa Travel" />
<meta property="og:description" content="Highlight lokasi, aktivitas unggulan, durasi kunjungan, akses transportasi, dan tips persiapan wisata." />
<meta property="og:url" content="https://jelajahanda.com/pages/detail-destinasi.html" />
<meta property="og:image" content="https://jelajahanda.com/assets/images/bumi-reef-lagoon.jpg" />
<meta property="og:locale" content="id_ID" />
```
- **Yang diubah**: Ubah `og:site_name`, `og:title`, `og:description`, `og:url`, dan `og:image`.
- **Pemeriksaan**: Uji link pada *Facebook Sharing Debugger* atau pratinjau WhatsApp.

#### E. Twitter / X Card — `/pages/detail-destinasi.html`
- **File**: `pages/detail-destinasi.html`
- **Cari (`Ctrl+F`)**: `name="twitter:card"`
- **Posisi**: Ganti seluruh blok 4 tag Twitter Card.
- **KODE SAAT INI**:
```html
<meta name="twitter:card" content="summary_large_image" />
<meta name="twitter:title" content="Detail Destinasi — Bumi Jelajah" />
<meta name="twitter:description" content="Highlight lokasi, aktivitas unggulan, durasi kunjungan, akses transportasi, dan tips persiapan wisata." />
<meta name="twitter:image" content="https://bumijelajah.example/assets/images/bumi-reef-lagoon.jpg" />
```
- **KODE PENGGANTI (Contoh)**:
```html
<meta name="twitter:card" content="summary_large_image" />
<meta name="twitter:title" content="Detail Destinasi — Nusa Travel" />
<meta name="twitter:description" content="Highlight lokasi, aktivitas unggulan, durasi kunjungan, akses transportasi, dan tips persiapan wisata." />
<meta name="twitter:image" content="https://jelajahanda.com/assets/images/bumi-reef-lagoon.jpg" />
```
- **Yang diubah**: Ubah `twitter:title`, `twitter:description`, dan `twitter:image`. Pertahankan `summary_large_image`.
- **Pemeriksaan**: Pastikan gambar preview dapat diakses tanpa `404`.

#### F. `<meta name="robots">` — `/pages/detail-destinasi.html`
- **File**: `pages/detail-destinasi.html`
- **Cari (`Ctrl+F`)**: `name="robots"`
- **Posisi**: Pertahankan `index, follow` saat rilis publik.
- **KODE SAAT INI**:
```html
<meta name="robots" content="index, follow" />
```
- **KODE PENGGANTI (Contoh)**:
```html
<meta name="robots" content="index, follow" />
```
- **Yang diubah**: Gunakan `noindex, nofollow` hanya selama tahap privat/staging.
- **Pemeriksaan**: Pastikan produksi memakai `index, follow`.

#### G. Favicon & Heading Utama `<h1>` — `/pages/detail-destinasi.html`
- **File**: `pages/detail-destinasi.html`
- **Cari (`Ctrl+F`)**: `rel="icon" / <h1`
- **Posisi**: Favicon di `<head>`, tepat satu `<h1>` di `<main>`.
- **KODE SAAT INI**:
```html
<link rel="icon" type="image/svg+xml" href="../favicon.svg" />
<h1><span data-i18n="dd.title_pre">Detail destinasi &</span> <em data-i18n="dd.title_em">catatan akses.</em></h1>
```
- **KODE PENGGANTI (Contoh)**:
```html
<link rel="icon" type="image/svg+xml" href="../favicon.svg" />
<h1><span data-i18n="dd.title_pre">Detail destinasi &</span> <em data-i18n="dd.title_em">catatan akses.</em></h1>
```
- **Yang diubah**: Ganti file `favicon.svg` bila logo berubah. Jika teks `<h1>` memakai `data-i18n`, perbarui pula kunci terkait di `assets/js/translations.js` (ID & EN).
- **Pemeriksaan**: Muat ulang mode ID dan EN serta pastikan tepat ada 1 `<h1>`.

---

### File: `/pages/detail-paket.html`

#### A. `<title>` — `/pages/detail-paket.html`
- **File**: `pages/detail-paket.html`
- **Cari (`Ctrl+F`)**: `<title>`
- **Posisi**: Ganti baris `<title>` di dalam `<head>`.
- **KODE SAAT INI**:
```html
<title>Detail Paket &amp; Itinerary — Bumi Jelajah</title>
```
- **KODE PENGGANTI (Contoh)**:
```html
<title>Detail Paket &amp; Itinerary — Nusa Travel</title>
```
- **Yang diubah**: Ubah teks judul (ideal 50–65 karakter, unik per halaman). Jangan hapus tag.
- **Pemeriksaan**: Pastikan tab browser menampilkan judul baru.

#### B. `<meta name="description">` — `/pages/detail-paket.html`
- **File**: `pages/detail-paket.html`
- **Cari (`Ctrl+F`)**: `name="description"`
- **Posisi**: Ganti atribut `content` di `<head>`.
- **KODE SAAT INI**:
```html
<meta name="description" content="Susunan rencana perjalanan per hari, akomodasi butik, serta kalkulator estimasi biaya perjalanan contoh." />
```
- **KODE PENGGANTI (Contoh)**:
```html
<meta name="description" content="Susunan rencana perjalanan per hari, akomodasi butik, serta kalkulator estimasi biaya perjalanan contoh." />
```
- **Yang diubah**: Ubah ringkasan isi halaman (ideal 120–160 karakter). Jangan ubah `name="description"`.
- **Pemeriksaan**: Cek *View Source* (`Ctrl+U`) memastikan tag utuh.

#### C. Canonical URL — `/pages/detail-paket.html`
- **File**: `pages/detail-paket.html`
- **Cari (`Ctrl+F`)**: `rel="canonical"`
- **Posisi**: Ganti `href` ke URL resmi produksi halaman ini.
- **KODE SAAT INI**:
```html
<link rel="canonical" href="https://bumijelajah.example/pages/detail-paket.html" />
```
- **KODE PENGGANTI (Contoh)**:
```html
<link rel="canonical" href="https://jelajahanda.com/pages/detail-paket.html" />
```
- **Yang diubah**: Ganti `bumijelajah.example` dengan domain resmi `https://`.
- **Pemeriksaan**: Buka URL canonical langsung di browser (`HTTP 200`).

#### D. Open Graph (`og:*`) — `/pages/detail-paket.html`
- **File**: `pages/detail-paket.html`
- **Cari (`Ctrl+F`)**: `property="og:type"`
- **Posisi**: Ganti seluruh blok 7 tag Open Graph.
- **KODE SAAT INI**:
```html
<meta property="og:type" content="website" />
<meta property="og:site_name" content="Bumi Jelajah" />
<meta property="og:title" content="Detail Paket &amp; Itinerary — Bumi Jelajah" />
<meta property="og:description" content="Susunan rencana perjalanan per hari, akomodasi butik, serta kalkulator estimasi biaya perjalanan contoh." />
<meta property="og:url" content="https://bumijelajah.example/pages/detail-paket.html" />
<meta property="og:image" content="https://bumijelajah.example/assets/images/bumi-temple-mist.jpg" />
<meta property="og:locale" content="id_ID" />
```
- **KODE PENGGANTI (Contoh)**:
```html
<meta property="og:type" content="website" />
<meta property="og:site_name" content="Nusa Travel" />
<meta property="og:title" content="Detail Paket &amp; Itinerary — Nusa Travel" />
<meta property="og:description" content="Susunan rencana perjalanan per hari, akomodasi butik, serta kalkulator estimasi biaya perjalanan contoh." />
<meta property="og:url" content="https://jelajahanda.com/pages/detail-paket.html" />
<meta property="og:image" content="https://jelajahanda.com/assets/images/bumi-temple-mist.jpg" />
<meta property="og:locale" content="id_ID" />
```
- **Yang diubah**: Ubah `og:site_name`, `og:title`, `og:description`, `og:url`, dan `og:image`.
- **Pemeriksaan**: Uji link pada *Facebook Sharing Debugger* atau pratinjau WhatsApp.

#### E. Twitter / X Card — `/pages/detail-paket.html`
- **File**: `pages/detail-paket.html`
- **Cari (`Ctrl+F`)**: `name="twitter:card"`
- **Posisi**: Ganti seluruh blok 4 tag Twitter Card.
- **KODE SAAT INI**:
```html
<meta name="twitter:card" content="summary_large_image" />
<meta name="twitter:title" content="Detail Paket &amp; Itinerary — Bumi Jelajah" />
<meta name="twitter:description" content="Susunan rencana perjalanan per hari, akomodasi butik, serta kalkulator estimasi biaya perjalanan contoh." />
<meta name="twitter:image" content="https://bumijelajah.example/assets/images/bumi-temple-mist.jpg" />
```
- **KODE PENGGANTI (Contoh)**:
```html
<meta name="twitter:card" content="summary_large_image" />
<meta name="twitter:title" content="Detail Paket &amp; Itinerary — Nusa Travel" />
<meta name="twitter:description" content="Susunan rencana perjalanan per hari, akomodasi butik, serta kalkulator estimasi biaya perjalanan contoh." />
<meta name="twitter:image" content="https://jelajahanda.com/assets/images/bumi-temple-mist.jpg" />
```
- **Yang diubah**: Ubah `twitter:title`, `twitter:description`, dan `twitter:image`. Pertahankan `summary_large_image`.
- **Pemeriksaan**: Pastikan gambar preview dapat diakses tanpa `404`.

#### F. `<meta name="robots">` — `/pages/detail-paket.html`
- **File**: `pages/detail-paket.html`
- **Cari (`Ctrl+F`)**: `name="robots"`
- **Posisi**: Pertahankan `index, follow` saat rilis publik.
- **KODE SAAT INI**:
```html
<meta name="robots" content="index, follow" />
```
- **KODE PENGGANTI (Contoh)**:
```html
<meta name="robots" content="index, follow" />
```
- **Yang diubah**: Gunakan `noindex, nofollow` hanya selama tahap privat/staging.
- **Pemeriksaan**: Pastikan produksi memakai `index, follow`.

#### G. Favicon & Heading Utama `<h1>` — `/pages/detail-paket.html`
- **File**: `pages/detail-paket.html`
- **Cari (`Ctrl+F`)**: `rel="icon" / <h1`
- **Posisi**: Favicon di `<head>`, tepat satu `<h1>` di `<main>`.
- **KODE SAAT INI**:
```html
<link rel="icon" type="image/svg+xml" href="../favicon.svg" />
<h1><span data-i18n="it.title_pre">Rencana harian &</span> <em data-i18n="it.title_em">simulasi biaya.</em></h1>
```
- **KODE PENGGANTI (Contoh)**:
```html
<link rel="icon" type="image/svg+xml" href="../favicon.svg" />
<h1><span data-i18n="it.title_pre">Rencana harian &</span> <em data-i18n="it.title_em">simulasi biaya.</em></h1>
```
- **Yang diubah**: Ganti file `favicon.svg` bila logo berubah. Jika teks `<h1>` memakai `data-i18n`, perbarui pula kunci terkait di `assets/js/translations.js` (ID & EN).
- **Pemeriksaan**: Muat ulang mode ID dan EN serta pastikan tepat ada 1 `<h1>`.

---

### File: `/pages/paket-perjalanan.html`

#### A. `<title>` — `/pages/paket-perjalanan.html`
- **File**: `pages/paket-perjalanan.html`
- **Cari (`Ctrl+F`)**: `<title>`
- **Posisi**: Ganti baris `<title>` di dalam `<head>`.
- **KODE SAAT INI**:
```html
<title>Paket Perjalanan — Bumi Jelajah</title>
```
- **KODE PENGGANTI (Contoh)**:
```html
<title>Paket Perjalanan — Nusa Travel</title>
```
- **Yang diubah**: Ubah teks judul (ideal 50–65 karakter, unik per halaman). Jangan hapus tag.
- **Pemeriksaan**: Pastikan tab browser menampilkan judul baru.

#### B. `<meta name="description">` — `/pages/paket-perjalanan.html`
- **File**: `pages/paket-perjalanan.html`
- **Cari (`Ctrl+F`)**: `name="description"`
- **Posisi**: Ganti atribut `content` di `<head>`.
- **KODE SAAT INI**:
```html
<meta name="description" content="Pilihan paket wisata Nusantara dengan durasi fleksibel, harga indikatif contoh, fasilitas termasuk dan tidak termasuk." />
```
- **KODE PENGGANTI (Contoh)**:
```html
<meta name="description" content="Pilihan paket wisata Nusantara dengan durasi fleksibel, harga indikatif contoh, fasilitas termasuk dan tidak termasuk." />
```
- **Yang diubah**: Ubah ringkasan isi halaman (ideal 120–160 karakter). Jangan ubah `name="description"`.
- **Pemeriksaan**: Cek *View Source* (`Ctrl+U`) memastikan tag utuh.

#### C. Canonical URL — `/pages/paket-perjalanan.html`
- **File**: `pages/paket-perjalanan.html`
- **Cari (`Ctrl+F`)**: `rel="canonical"`
- **Posisi**: Ganti `href` ke URL resmi produksi halaman ini.
- **KODE SAAT INI**:
```html
<link rel="canonical" href="https://bumijelajah.example/pages/paket-perjalanan.html" />
```
- **KODE PENGGANTI (Contoh)**:
```html
<link rel="canonical" href="https://jelajahanda.com/pages/paket-perjalanan.html" />
```
- **Yang diubah**: Ganti `bumijelajah.example` dengan domain resmi `https://`.
- **Pemeriksaan**: Buka URL canonical langsung di browser (`HTTP 200`).

#### D. Open Graph (`og:*`) — `/pages/paket-perjalanan.html`
- **File**: `pages/paket-perjalanan.html`
- **Cari (`Ctrl+F`)**: `property="og:type"`
- **Posisi**: Ganti seluruh blok 7 tag Open Graph.
- **KODE SAAT INI**:
```html
<meta property="og:type" content="website" />
<meta property="og:site_name" content="Bumi Jelajah" />
<meta property="og:title" content="Paket Perjalanan — Bumi Jelajah" />
<meta property="og:description" content="Pilihan paket wisata Nusantara dengan durasi fleksibel, harga indikatif contoh, fasilitas termasuk dan tidak termasuk." />
<meta property="og:url" content="https://bumijelajah.example/pages/paket-perjalanan.html" />
<meta property="og:image" content="https://bumijelajah.example/assets/images/bumi-coast-phinisi.jpg" />
<meta property="og:locale" content="id_ID" />
```
- **KODE PENGGANTI (Contoh)**:
```html
<meta property="og:type" content="website" />
<meta property="og:site_name" content="Nusa Travel" />
<meta property="og:title" content="Paket Perjalanan — Nusa Travel" />
<meta property="og:description" content="Pilihan paket wisata Nusantara dengan durasi fleksibel, harga indikatif contoh, fasilitas termasuk dan tidak termasuk." />
<meta property="og:url" content="https://jelajahanda.com/pages/paket-perjalanan.html" />
<meta property="og:image" content="https://jelajahanda.com/assets/images/bumi-coast-phinisi.jpg" />
<meta property="og:locale" content="id_ID" />
```
- **Yang diubah**: Ubah `og:site_name`, `og:title`, `og:description`, `og:url`, dan `og:image`.
- **Pemeriksaan**: Uji link pada *Facebook Sharing Debugger* atau pratinjau WhatsApp.

#### E. Twitter / X Card — `/pages/paket-perjalanan.html`
- **File**: `pages/paket-perjalanan.html`
- **Cari (`Ctrl+F`)**: `name="twitter:card"`
- **Posisi**: Ganti seluruh blok 4 tag Twitter Card.
- **KODE SAAT INI**:
```html
<meta name="twitter:card" content="summary_large_image" />
<meta name="twitter:title" content="Paket Perjalanan — Bumi Jelajah" />
<meta name="twitter:description" content="Pilihan paket wisata Nusantara dengan durasi fleksibel, harga indikatif contoh, fasilitas termasuk dan tidak termasuk." />
<meta name="twitter:image" content="https://bumijelajah.example/assets/images/bumi-coast-phinisi.jpg" />
```
- **KODE PENGGANTI (Contoh)**:
```html
<meta name="twitter:card" content="summary_large_image" />
<meta name="twitter:title" content="Paket Perjalanan — Nusa Travel" />
<meta name="twitter:description" content="Pilihan paket wisata Nusantara dengan durasi fleksibel, harga indikatif contoh, fasilitas termasuk dan tidak termasuk." />
<meta name="twitter:image" content="https://jelajahanda.com/assets/images/bumi-coast-phinisi.jpg" />
```
- **Yang diubah**: Ubah `twitter:title`, `twitter:description`, dan `twitter:image`. Pertahankan `summary_large_image`.
- **Pemeriksaan**: Pastikan gambar preview dapat diakses tanpa `404`.

#### F. `<meta name="robots">` — `/pages/paket-perjalanan.html`
- **File**: `pages/paket-perjalanan.html`
- **Cari (`Ctrl+F`)**: `name="robots"`
- **Posisi**: Pertahankan `index, follow` saat rilis publik.
- **KODE SAAT INI**:
```html
<meta name="robots" content="index, follow" />
```
- **KODE PENGGANTI (Contoh)**:
```html
<meta name="robots" content="index, follow" />
```
- **Yang diubah**: Gunakan `noindex, nofollow` hanya selama tahap privat/staging.
- **Pemeriksaan**: Pastikan produksi memakai `index, follow`.

#### G. Favicon & Heading Utama `<h1>` — `/pages/paket-perjalanan.html`
- **File**: `pages/paket-perjalanan.html`
- **Cari (`Ctrl+F`)**: `rel="icon" / <h1`
- **Posisi**: Favicon di `<head>`, tepat satu `<h1>` di `<main>`.
- **KODE SAAT INI**:
```html
<link rel="icon" type="image/svg+xml" href="../favicon.svg" />
<h1><span data-i18n="pkg.title_pre">Pilihan perjalanan</span> <em data-i18n="pkg.title_em">siap disesuaikan.</em></h1>
```
- **KODE PENGGANTI (Contoh)**:
```html
<link rel="icon" type="image/svg+xml" href="../favicon.svg" />
<h1><span data-i18n="pkg.title_pre">Pilihan perjalanan</span> <em data-i18n="pkg.title_em">siap disesuaikan.</em></h1>
```
- **Yang diubah**: Ganti file `favicon.svg` bila logo berubah. Jika teks `<h1>` memakai `data-i18n`, perbarui pula kunci terkait di `assets/js/translations.js` (ID & EN).
- **Pemeriksaan**: Muat ulang mode ID dan EN serta pastikan tepat ada 1 `<h1>`.

---

### File: `/pages/panduan-perjalanan.html`

#### A. `<title>` — `/pages/panduan-perjalanan.html`
- **File**: `pages/panduan-perjalanan.html`
- **Cari (`Ctrl+F`)**: `<title>`
- **Posisi**: Ganti baris `<title>` di dalam `<head>`.
- **KODE SAAT INI**:
```html
<title>Panduan Perjalanan — Bumi Jelajah</title>
```
- **KODE PENGGANTI (Contoh)**:
```html
<title>Panduan Perjalanan — Nusa Travel</title>
```
- **Yang diubah**: Ubah teks judul (ideal 50–65 karakter, unik per halaman). Jangan hapus tag.
- **Pemeriksaan**: Pastikan tab browser menampilkan judul baru.

#### B. `<meta name="description">` — `/pages/panduan-perjalanan.html`
- **File**: `pages/panduan-perjalanan.html`
- **Cari (`Ctrl+F`)**: `name="description"`
- **Posisi**: Ganti atribut `content` di `<head>`.
- **KODE SAAT INI**:
```html
<meta name="description" content="Daftar barang bawaan, ringkasan musim cuaca, etika destinasi, keselamatan perjalanan, dan tanya jawab umum." />
```
- **KODE PENGGANTI (Contoh)**:
```html
<meta name="description" content="Daftar barang bawaan, ringkasan musim cuaca, etika destinasi, keselamatan perjalanan, dan tanya jawab umum." />
```
- **Yang diubah**: Ubah ringkasan isi halaman (ideal 120–160 karakter). Jangan ubah `name="description"`.
- **Pemeriksaan**: Cek *View Source* (`Ctrl+U`) memastikan tag utuh.

#### C. Canonical URL — `/pages/panduan-perjalanan.html`
- **File**: `pages/panduan-perjalanan.html`
- **Cari (`Ctrl+F`)**: `rel="canonical"`
- **Posisi**: Ganti `href` ke URL resmi produksi halaman ini.
- **KODE SAAT INI**:
```html
<link rel="canonical" href="https://bumijelajah.example/pages/panduan-perjalanan.html" />
```
- **KODE PENGGANTI (Contoh)**:
```html
<link rel="canonical" href="https://jelajahanda.com/pages/panduan-perjalanan.html" />
```
- **Yang diubah**: Ganti `bumijelajah.example` dengan domain resmi `https://`.
- **Pemeriksaan**: Buka URL canonical langsung di browser (`HTTP 200`).

#### D. Open Graph (`og:*`) — `/pages/panduan-perjalanan.html`
- **File**: `pages/panduan-perjalanan.html`
- **Cari (`Ctrl+F`)**: `property="og:type"`
- **Posisi**: Ganti seluruh blok 7 tag Open Graph.
- **KODE SAAT INI**:
```html
<meta property="og:type" content="website" />
<meta property="og:site_name" content="Bumi Jelajah" />
<meta property="og:title" content="Panduan Perjalanan — Bumi Jelajah" />
<meta property="og:description" content="Daftar barang bawaan, ringkasan musim cuaca, etika destinasi, keselamatan perjalanan, dan tanya jawab umum." />
<meta property="og:url" content="https://bumijelajah.example/pages/panduan-perjalanan.html" />
<meta property="og:image" content="https://bumijelajah.example/assets/images/bumi-temple-mist.jpg" />
<meta property="og:locale" content="id_ID" />
```
- **KODE PENGGANTI (Contoh)**:
```html
<meta property="og:type" content="website" />
<meta property="og:site_name" content="Nusa Travel" />
<meta property="og:title" content="Panduan Perjalanan — Nusa Travel" />
<meta property="og:description" content="Daftar barang bawaan, ringkasan musim cuaca, etika destinasi, keselamatan perjalanan, dan tanya jawab umum." />
<meta property="og:url" content="https://jelajahanda.com/pages/panduan-perjalanan.html" />
<meta property="og:image" content="https://jelajahanda.com/assets/images/bumi-temple-mist.jpg" />
<meta property="og:locale" content="id_ID" />
```
- **Yang diubah**: Ubah `og:site_name`, `og:title`, `og:description`, `og:url`, dan `og:image`.
- **Pemeriksaan**: Uji link pada *Facebook Sharing Debugger* atau pratinjau WhatsApp.

#### E. Twitter / X Card — `/pages/panduan-perjalanan.html`
- **File**: `pages/panduan-perjalanan.html`
- **Cari (`Ctrl+F`)**: `name="twitter:card"`
- **Posisi**: Ganti seluruh blok 4 tag Twitter Card.
- **KODE SAAT INI**:
```html
<meta name="twitter:card" content="summary_large_image" />
<meta name="twitter:title" content="Panduan Perjalanan — Bumi Jelajah" />
<meta name="twitter:description" content="Daftar barang bawaan, ringkasan musim cuaca, etika destinasi, keselamatan perjalanan, dan tanya jawab umum." />
<meta name="twitter:image" content="https://bumijelajah.example/assets/images/bumi-temple-mist.jpg" />
```
- **KODE PENGGANTI (Contoh)**:
```html
<meta name="twitter:card" content="summary_large_image" />
<meta name="twitter:title" content="Panduan Perjalanan — Nusa Travel" />
<meta name="twitter:description" content="Daftar barang bawaan, ringkasan musim cuaca, etika destinasi, keselamatan perjalanan, dan tanya jawab umum." />
<meta name="twitter:image" content="https://jelajahanda.com/assets/images/bumi-temple-mist.jpg" />
```
- **Yang diubah**: Ubah `twitter:title`, `twitter:description`, dan `twitter:image`. Pertahankan `summary_large_image`.
- **Pemeriksaan**: Pastikan gambar preview dapat diakses tanpa `404`.

#### F. `<meta name="robots">` — `/pages/panduan-perjalanan.html`
- **File**: `pages/panduan-perjalanan.html`
- **Cari (`Ctrl+F`)**: `name="robots"`
- **Posisi**: Pertahankan `index, follow` saat rilis publik.
- **KODE SAAT INI**:
```html
<meta name="robots" content="index, follow" />
```
- **KODE PENGGANTI (Contoh)**:
```html
<meta name="robots" content="index, follow" />
```
- **Yang diubah**: Gunakan `noindex, nofollow` hanya selama tahap privat/staging.
- **Pemeriksaan**: Pastikan produksi memakai `index, follow`.

#### G. Favicon & Heading Utama `<h1>` — `/pages/panduan-perjalanan.html`
- **File**: `pages/panduan-perjalanan.html`
- **Cari (`Ctrl+F`)**: `rel="icon" / <h1`
- **Posisi**: Favicon di `<head>`, tepat satu `<h1>` di `<main>`.
- **KODE SAAT INI**:
```html
<link rel="icon" type="image/svg+xml" href="../favicon.svg" />
<h1><span data-i18n="gd.title_pre">Persiapan ringan untuk</span> <em data-i18n="gd.title_em">langkah yang tenang.</em></h1>
```
- **KODE PENGGANTI (Contoh)**:
```html
<link rel="icon" type="image/svg+xml" href="../favicon.svg" />
<h1><span data-i18n="gd.title_pre">Persiapan ringan untuk</span> <em data-i18n="gd.title_em">langkah yang tenang.</em></h1>
```
- **Yang diubah**: Ganti file `favicon.svg` bila logo berubah. Jika teks `<h1>` memakai `data-i18n`, perbarui pula kunci terkait di `assets/js/translations.js` (ID & EN).
- **Pemeriksaan**: Muat ulang mode ID dan EN serta pastikan tepat ada 1 `<h1>`.

---

### File: `/pages/privat-grup.html`

#### A. `<title>` — `/pages/privat-grup.html`
- **File**: `pages/privat-grup.html`
- **Cari (`Ctrl+F`)**: `<title>`
- **Posisi**: Ganti baris `<title>` di dalam `<head>`.
- **KODE SAAT INI**:
```html
<title>Paket Privat &amp; Grup — Bumi Jelajah</title>
```
- **KODE PENGGANTI (Contoh)**:
```html
<title>Paket Privat &amp; Grup — Nusa Travel</title>
```
- **Yang diubah**: Ubah teks judul (ideal 50–65 karakter, unik per halaman). Jangan hapus tag.
- **Pemeriksaan**: Pastikan tab browser menampilkan judul baru.

#### B. `<meta name="description">` — `/pages/privat-grup.html`
- **File**: `pages/privat-grup.html`
- **Cari (`Ctrl+F`)**: `name="description"`
- **Posisi**: Ganti atribut `content` di `<head>`.
- **KODE SAAT INI**:
```html
<meta name="description" content="Rancang perjalanan privat keluarga maupun rombongan perusahaan lengkap dengan formulir permintaan dan peta kantor demo." />
```
- **KODE PENGGANTI (Contoh)**:
```html
<meta name="description" content="Rancang perjalanan privat keluarga maupun rombongan perusahaan lengkap dengan formulir permintaan dan peta kantor demo." />
```
- **Yang diubah**: Ubah ringkasan isi halaman (ideal 120–160 karakter). Jangan ubah `name="description"`.
- **Pemeriksaan**: Cek *View Source* (`Ctrl+U`) memastikan tag utuh.

#### C. Canonical URL — `/pages/privat-grup.html`
- **File**: `pages/privat-grup.html`
- **Cari (`Ctrl+F`)**: `rel="canonical"`
- **Posisi**: Ganti `href` ke URL resmi produksi halaman ini.
- **KODE SAAT INI**:
```html
<link rel="canonical" href="https://bumijelajah.example/pages/privat-grup.html" />
```
- **KODE PENGGANTI (Contoh)**:
```html
<link rel="canonical" href="https://jelajahanda.com/pages/privat-grup.html" />
```
- **Yang diubah**: Ganti `bumijelajah.example` dengan domain resmi `https://`.
- **Pemeriksaan**: Buka URL canonical langsung di browser (`HTTP 200`).

#### D. Open Graph (`og:*`) — `/pages/privat-grup.html`
- **File**: `pages/privat-grup.html`
- **Cari (`Ctrl+F`)**: `property="og:type"`
- **Posisi**: Ganti seluruh blok 7 tag Open Graph.
- **KODE SAAT INI**:
```html
<meta property="og:type" content="website" />
<meta property="og:site_name" content="Bumi Jelajah" />
<meta property="og:title" content="Paket Privat &amp; Grup — Bumi Jelajah" />
<meta property="og:description" content="Rancang perjalanan privat keluarga maupun rombongan perusahaan lengkap dengan formulir permintaan dan peta kantor demo." />
<meta property="og:url" content="https://bumijelajah.example/pages/privat-grup.html" />
<meta property="og:image" content="https://bumijelajah.example/assets/images/bumi-hero-ridge.jpg" />
<meta property="og:locale" content="id_ID" />
```
- **KODE PENGGANTI (Contoh)**:
```html
<meta property="og:type" content="website" />
<meta property="og:site_name" content="Nusa Travel" />
<meta property="og:title" content="Paket Privat &amp; Grup — Nusa Travel" />
<meta property="og:description" content="Rancang perjalanan privat keluarga maupun rombongan perusahaan lengkap dengan formulir permintaan dan peta kantor demo." />
<meta property="og:url" content="https://jelajahanda.com/pages/privat-grup.html" />
<meta property="og:image" content="https://jelajahanda.com/assets/images/bumi-hero-ridge.jpg" />
<meta property="og:locale" content="id_ID" />
```
- **Yang diubah**: Ubah `og:site_name`, `og:title`, `og:description`, `og:url`, dan `og:image`.
- **Pemeriksaan**: Uji link pada *Facebook Sharing Debugger* atau pratinjau WhatsApp.

#### E. Twitter / X Card — `/pages/privat-grup.html`
- **File**: `pages/privat-grup.html`
- **Cari (`Ctrl+F`)**: `name="twitter:card"`
- **Posisi**: Ganti seluruh blok 4 tag Twitter Card.
- **KODE SAAT INI**:
```html
<meta name="twitter:card" content="summary_large_image" />
<meta name="twitter:title" content="Paket Privat &amp; Grup — Bumi Jelajah" />
<meta name="twitter:description" content="Rancang perjalanan privat keluarga maupun rombongan perusahaan lengkap dengan formulir permintaan dan peta kantor demo." />
<meta name="twitter:image" content="https://bumijelajah.example/assets/images/bumi-hero-ridge.jpg" />
```
- **KODE PENGGANTI (Contoh)**:
```html
<meta name="twitter:card" content="summary_large_image" />
<meta name="twitter:title" content="Paket Privat &amp; Grup — Nusa Travel" />
<meta name="twitter:description" content="Rancang perjalanan privat keluarga maupun rombongan perusahaan lengkap dengan formulir permintaan dan peta kantor demo." />
<meta name="twitter:image" content="https://jelajahanda.com/assets/images/bumi-hero-ridge.jpg" />
```
- **Yang diubah**: Ubah `twitter:title`, `twitter:description`, dan `twitter:image`. Pertahankan `summary_large_image`.
- **Pemeriksaan**: Pastikan gambar preview dapat diakses tanpa `404`.

#### F. `<meta name="robots">` — `/pages/privat-grup.html`
- **File**: `pages/privat-grup.html`
- **Cari (`Ctrl+F`)**: `name="robots"`
- **Posisi**: Pertahankan `index, follow` saat rilis publik.
- **KODE SAAT INI**:
```html
<meta name="robots" content="index, follow" />
```
- **KODE PENGGANTI (Contoh)**:
```html
<meta name="robots" content="index, follow" />
```
- **Yang diubah**: Gunakan `noindex, nofollow` hanya selama tahap privat/staging.
- **Pemeriksaan**: Pastikan produksi memakai `index, follow`.

#### G. Favicon & Heading Utama `<h1>` — `/pages/privat-grup.html`
- **File**: `pages/privat-grup.html`
- **Cari (`Ctrl+F`)**: `rel="icon" / <h1`
- **Posisi**: Favicon di `<head>`, tepat satu `<h1>` di `<main>`.
- **KODE SAAT INI**:
```html
<link rel="icon" type="image/svg+xml" href="../favicon.svg" />
<h1><span data-i18n="pg.title_pre">Rute khusus untuk</span> <em data-i18n="pg.title_em">keluarga & tim.</em></h1>
```
- **KODE PENGGANTI (Contoh)**:
```html
<link rel="icon" type="image/svg+xml" href="../favicon.svg" />
<h1><span data-i18n="pg.title_pre">Rute khusus untuk</span> <em data-i18n="pg.title_em">keluarga & tim.</em></h1>
```
- **Yang diubah**: Ganti file `favicon.svg` bila logo berubah. Jika teks `<h1>` memakai `data-i18n`, perbarui pula kunci terkait di `assets/js/translations.js` (ID & EN).
- **Pemeriksaan**: Muat ulang mode ID dan EN serta pastikan tepat ada 1 `<h1>`.

---

### File: `/pages/tentang.html`

#### A. `<title>` — `/pages/tentang.html`
- **File**: `pages/tentang.html`
- **Cari (`Ctrl+F`)**: `<title>`
- **Posisi**: Ganti baris `<title>` di dalam `<head>`.
- **KODE SAAT INI**:
```html
<title>Tentang Kami — Bumi Jelajah</title>
```
- **KODE PENGGANTI (Contoh)**:
```html
<title>Tentang Kami — Nusa Travel</title>
```
- **Yang diubah**: Ubah teks judul (ideal 50–65 karakter, unik per halaman). Jangan hapus tag.
- **Pemeriksaan**: Pastikan tab browser menampilkan judul baru.

#### B. `<meta name="description">` — `/pages/tentang.html`
- **File**: `pages/tentang.html`
- **Cari (`Ctrl+F`)**: `name="description"`
- **Posisi**: Ganti atribut `content` di `<head>`.
- **KODE SAAT INI**:
```html
<meta name="description" content="Profil operator perjalanan Bumi Jelajah, filosofi perjalanan lambat, tim pendamping lapangan, serta galeri dokumentasi ekspedisi." />
```
- **KODE PENGGANTI (Contoh)**:
```html
<meta name="description" content="Profil operator perjalanan Nusa Travel, filosofi perjalanan lambat, tim pendamping lapangan, serta galeri dokumentasi ekspedisi." />
```
- **Yang diubah**: Ubah ringkasan isi halaman (ideal 120–160 karakter). Jangan ubah `name="description"`.
- **Pemeriksaan**: Cek *View Source* (`Ctrl+U`) memastikan tag utuh.

#### C. Canonical URL — `/pages/tentang.html`
- **File**: `pages/tentang.html`
- **Cari (`Ctrl+F`)**: `rel="canonical"`
- **Posisi**: Ganti `href` ke URL resmi produksi halaman ini.
- **KODE SAAT INI**:
```html
<link rel="canonical" href="https://bumijelajah.example/pages/tentang.html" />
```
- **KODE PENGGANTI (Contoh)**:
```html
<link rel="canonical" href="https://jelajahanda.com/pages/tentang.html" />
```
- **Yang diubah**: Ganti `bumijelajah.example` dengan domain resmi `https://`.
- **Pemeriksaan**: Buka URL canonical langsung di browser (`HTTP 200`).

#### D. Open Graph (`og:*`) — `/pages/tentang.html`
- **File**: `pages/tentang.html`
- **Cari (`Ctrl+F`)**: `property="og:type"`
- **Posisi**: Ganti seluruh blok 7 tag Open Graph.
- **KODE SAAT INI**:
```html
<meta property="og:type" content="website" />
<meta property="og:site_name" content="Bumi Jelajah" />
<meta property="og:title" content="Tentang Kami — Bumi Jelajah" />
<meta property="og:description" content="Profil operator perjalanan Bumi Jelajah, filosofi perjalanan lambat, tim pendamping lapangan, serta galeri dokumentasi ekspedisi." />
<meta property="og:url" content="https://bumijelajah.example/pages/tentang.html" />
<meta property="og:image" content="https://bumijelajah.example/assets/images/bumi-camp-lodge.jpg" />
<meta property="og:locale" content="id_ID" />
```
- **KODE PENGGANTI (Contoh)**:
```html
<meta property="og:type" content="website" />
<meta property="og:site_name" content="Nusa Travel" />
<meta property="og:title" content="Tentang Kami — Nusa Travel" />
<meta property="og:description" content="Profil operator perjalanan Nusa Travel, filosofi perjalanan lambat, tim pendamping lapangan, serta galeri dokumentasi ekspedisi." />
<meta property="og:url" content="https://jelajahanda.com/pages/tentang.html" />
<meta property="og:image" content="https://jelajahanda.com/assets/images/bumi-camp-lodge.jpg" />
<meta property="og:locale" content="id_ID" />
```
- **Yang diubah**: Ubah `og:site_name`, `og:title`, `og:description`, `og:url`, dan `og:image`.
- **Pemeriksaan**: Uji link pada *Facebook Sharing Debugger* atau pratinjau WhatsApp.

#### E. Twitter / X Card — `/pages/tentang.html`
- **File**: `pages/tentang.html`
- **Cari (`Ctrl+F`)**: `name="twitter:card"`
- **Posisi**: Ganti seluruh blok 4 tag Twitter Card.
- **KODE SAAT INI**:
```html
<meta name="twitter:card" content="summary_large_image" />
<meta name="twitter:title" content="Tentang Kami — Bumi Jelajah" />
<meta name="twitter:description" content="Profil operator perjalanan Bumi Jelajah, filosofi perjalanan lambat, tim pendamping lapangan, serta galeri dokumentasi ekspedisi." />
<meta name="twitter:image" content="https://bumijelajah.example/assets/images/bumi-camp-lodge.jpg" />
```
- **KODE PENGGANTI (Contoh)**:
```html
<meta name="twitter:card" content="summary_large_image" />
<meta name="twitter:title" content="Tentang Kami — Nusa Travel" />
<meta name="twitter:description" content="Profil operator perjalanan Nusa Travel, filosofi perjalanan lambat, tim pendamping lapangan, serta galeri dokumentasi ekspedisi." />
<meta name="twitter:image" content="https://jelajahanda.com/assets/images/bumi-camp-lodge.jpg" />
```
- **Yang diubah**: Ubah `twitter:title`, `twitter:description`, dan `twitter:image`. Pertahankan `summary_large_image`.
- **Pemeriksaan**: Pastikan gambar preview dapat diakses tanpa `404`.

#### F. `<meta name="robots">` — `/pages/tentang.html`
- **File**: `pages/tentang.html`
- **Cari (`Ctrl+F`)**: `name="robots"`
- **Posisi**: Pertahankan `index, follow` saat rilis publik.
- **KODE SAAT INI**:
```html
<meta name="robots" content="index, follow" />
```
- **KODE PENGGANTI (Contoh)**:
```html
<meta name="robots" content="index, follow" />
```
- **Yang diubah**: Gunakan `noindex, nofollow` hanya selama tahap privat/staging.
- **Pemeriksaan**: Pastikan produksi memakai `index, follow`.

#### G. Favicon & Heading Utama `<h1>` — `/pages/tentang.html`
- **File**: `pages/tentang.html`
- **Cari (`Ctrl+F`)**: `rel="icon" / <h1`
- **Posisi**: Favicon di `<head>`, tepat satu `<h1>` di `<main>`.
- **KODE SAAT INI**:
```html
<link rel="icon" type="image/svg+xml" href="../favicon.svg" />
<h1><span data-i18n="about.title_pre">Dibangun oleh pencinta</span> <em data-i18n="about.title_em">peta & cerita lokal.</em></h1>
```
- **KODE PENGGANTI (Contoh)**:
```html
<link rel="icon" type="image/svg+xml" href="../favicon.svg" />
<h1><span data-i18n="about.title_pre">Dibangun oleh pencinta</span> <em data-i18n="about.title_em">peta & cerita lokal.</em></h1>
```
- **Yang diubah**: Ganti file `favicon.svg` bila logo berubah. Jika teks `<h1>` memakai `data-i18n`, perbarui pula kunci terkait di `assets/js/translations.js` (ID & EN).
- **Pemeriksaan**: Muat ulang mode ID dan EN serta pastikan tepat ada 1 `<h1>`.

---

### File: `/pages/transportasi-akomodasi.html`

#### A. `<title>` — `/pages/transportasi-akomodasi.html`
- **File**: `pages/transportasi-akomodasi.html`
- **Cari (`Ctrl+F`)**: `<title>`
- **Posisi**: Ganti baris `<title>` di dalam `<head>`.
- **KODE SAAT INI**:
```html
<title>Transportasi &amp; Akomodasi — Bumi Jelajah</title>
```
- **KODE PENGGANTI (Contoh)**:
```html
<title>Transportasi &amp; Akomodasi — Nusa Travel</title>
```
- **Yang diubah**: Ubah teks judul (ideal 50–65 karakter, unik per halaman). Jangan hapus tag.
- **Pemeriksaan**: Pastikan tab browser menampilkan judul baru.

#### B. `<meta name="description">` — `/pages/transportasi-akomodasi.html`
- **File**: `pages/transportasi-akomodasi.html`
- **Cari (`Ctrl+F`)**: `name="description"`
- **Posisi**: Ganti atribut `content` di `<head>`.
- **KODE SAAT INI**:
```html
<meta name="description" content="Standar armada darat privat, kapal kayu phinisi, serta pilihan penginapan eko-lodge yang tenang dan terawat." />
```
- **KODE PENGGANTI (Contoh)**:
```html
<meta name="description" content="Standar armada darat privat, kapal kayu phinisi, serta pilihan penginapan eko-lodge yang tenang dan terawat." />
```
- **Yang diubah**: Ubah ringkasan isi halaman (ideal 120–160 karakter). Jangan ubah `name="description"`.
- **Pemeriksaan**: Cek *View Source* (`Ctrl+U`) memastikan tag utuh.

#### C. Canonical URL — `/pages/transportasi-akomodasi.html`
- **File**: `pages/transportasi-akomodasi.html`
- **Cari (`Ctrl+F`)**: `rel="canonical"`
- **Posisi**: Ganti `href` ke URL resmi produksi halaman ini.
- **KODE SAAT INI**:
```html
<link rel="canonical" href="https://bumijelajah.example/pages/transportasi-akomodasi.html" />
```
- **KODE PENGGANTI (Contoh)**:
```html
<link rel="canonical" href="https://jelajahanda.com/pages/transportasi-akomodasi.html" />
```
- **Yang diubah**: Ganti `bumijelajah.example` dengan domain resmi `https://`.
- **Pemeriksaan**: Buka URL canonical langsung di browser (`HTTP 200`).

#### D. Open Graph (`og:*`) — `/pages/transportasi-akomodasi.html`
- **File**: `pages/transportasi-akomodasi.html`
- **Cari (`Ctrl+F`)**: `property="og:type"`
- **Posisi**: Ganti seluruh blok 7 tag Open Graph.
- **KODE SAAT INI**:
```html
<meta property="og:type" content="website" />
<meta property="og:site_name" content="Bumi Jelajah" />
<meta property="og:title" content="Transportasi &amp; Akomodasi — Bumi Jelajah" />
<meta property="og:description" content="Standar armada darat privat, kapal kayu phinisi, serta pilihan penginapan eko-lodge yang tenang dan terawat." />
<meta property="og:url" content="https://bumijelajah.example/pages/transportasi-akomodasi.html" />
<meta property="og:image" content="https://bumijelajah.example/assets/images/bumi-camp-lodge.jpg" />
<meta property="og:locale" content="id_ID" />
```
- **KODE PENGGANTI (Contoh)**:
```html
<meta property="og:type" content="website" />
<meta property="og:site_name" content="Nusa Travel" />
<meta property="og:title" content="Transportasi &amp; Akomodasi — Nusa Travel" />
<meta property="og:description" content="Standar armada darat privat, kapal kayu phinisi, serta pilihan penginapan eko-lodge yang tenang dan terawat." />
<meta property="og:url" content="https://jelajahanda.com/pages/transportasi-akomodasi.html" />
<meta property="og:image" content="https://jelajahanda.com/assets/images/bumi-camp-lodge.jpg" />
<meta property="og:locale" content="id_ID" />
```
- **Yang diubah**: Ubah `og:site_name`, `og:title`, `og:description`, `og:url`, dan `og:image`.
- **Pemeriksaan**: Uji link pada *Facebook Sharing Debugger* atau pratinjau WhatsApp.

#### E. Twitter / X Card — `/pages/transportasi-akomodasi.html`
- **File**: `pages/transportasi-akomodasi.html`
- **Cari (`Ctrl+F`)**: `name="twitter:card"`
- **Posisi**: Ganti seluruh blok 4 tag Twitter Card.
- **KODE SAAT INI**:
```html
<meta name="twitter:card" content="summary_large_image" />
<meta name="twitter:title" content="Transportasi &amp; Akomodasi — Bumi Jelajah" />
<meta name="twitter:description" content="Standar armada darat privat, kapal kayu phinisi, serta pilihan penginapan eko-lodge yang tenang dan terawat." />
<meta name="twitter:image" content="https://bumijelajah.example/assets/images/bumi-camp-lodge.jpg" />
```
- **KODE PENGGANTI (Contoh)**:
```html
<meta name="twitter:card" content="summary_large_image" />
<meta name="twitter:title" content="Transportasi &amp; Akomodasi — Nusa Travel" />
<meta name="twitter:description" content="Standar armada darat privat, kapal kayu phinisi, serta pilihan penginapan eko-lodge yang tenang dan terawat." />
<meta name="twitter:image" content="https://jelajahanda.com/assets/images/bumi-camp-lodge.jpg" />
```
- **Yang diubah**: Ubah `twitter:title`, `twitter:description`, dan `twitter:image`. Pertahankan `summary_large_image`.
- **Pemeriksaan**: Pastikan gambar preview dapat diakses tanpa `404`.

#### F. `<meta name="robots">` — `/pages/transportasi-akomodasi.html`
- **File**: `pages/transportasi-akomodasi.html`
- **Cari (`Ctrl+F`)**: `name="robots"`
- **Posisi**: Pertahankan `index, follow` saat rilis publik.
- **KODE SAAT INI**:
```html
<meta name="robots" content="index, follow" />
```
- **KODE PENGGANTI (Contoh)**:
```html
<meta name="robots" content="index, follow" />
```
- **Yang diubah**: Gunakan `noindex, nofollow` hanya selama tahap privat/staging.
- **Pemeriksaan**: Pastikan produksi memakai `index, follow`.

#### G. Favicon & Heading Utama `<h1>` — `/pages/transportasi-akomodasi.html`
- **File**: `pages/transportasi-akomodasi.html`
- **Cari (`Ctrl+F`)**: `rel="icon" / <h1`
- **Posisi**: Favicon di `<head>`, tepat satu `<h1>` di `<main>`.
- **KODE SAAT INI**:
```html
<link rel="icon" type="image/svg+xml" href="../favicon.svg" />
<h1><span data-i18n="tr.title_pre">Perjalanan nyaman dari</span> <em data-i18n="tr.title_em">pintu ke beranda.</em></h1>
```
- **KODE PENGGANTI (Contoh)**:
```html
<link rel="icon" type="image/svg+xml" href="../favicon.svg" />
<h1><span data-i18n="tr.title_pre">Perjalanan nyaman dari</span> <em data-i18n="tr.title_em">pintu ke beranda.</em></h1>
```
- **Yang diubah**: Ganti file `favicon.svg` bila logo berubah. Jika teks `<h1>` memakai `data-i18n`, perbarui pula kunci terkait di `assets/js/translations.js` (ID & EN).
- **Pemeriksaan**: Muat ulang mode ID dan EN serta pastikan tepat ada 1 `<h1>`.

---

