# Panduan Penggantian Konten & SEO — Santiara Spa (D060)

Dokumen ini menjadi panduan praktis bagi tim operasional atau pemilik bisnis **Santiara Spa** untuk mengganti seluruh data contoh/demo (identitas, nomor WhatsApp, alamat, foto, tarif treatment, profil terapis, testimoni, Google Maps, dan seluruh elemen SEO) pada paket website statis **`SANTIARA_SPA_WEBSITE/`**.

> **Penting:** Seluruh data tarif, profil terapis, ulasan tamu, nomor WhatsApp (`6281277008890`), email (`halo@santiaraspa-demo.id`), alamat (`Jl. Kemang Selatan Raya No. 48, Jakarta Selatan 12730`), akun media sosial, serta domain (`https://GANTI-DOMAIN-FINAL.com`) adalah **data contoh/demo**. Wajib diganti dengan data resmi sebelum publikasi.

---

## 1. Status Konfigurasi & Elemen Wajib Diganti

| Elemen | Lokasi File Utama | Nilai Demo Saat Ini | Status |
|---|---|---|---|
| Domain produksi | 8 file HTML, `sitemap.xml`, `robots.txt` | `https://GANTI-DOMAIN-FINAL.com` | **Wajib diganti** |
| Nomor WhatsApp | `assets/js/translations.js` + 8 file HTML | `6281277008890` / `+62 812-7700-8890` | **Wajib diganti** |
| Email resmi | `assets/js/translations.js` + 8 file HTML | `halo@santiaraspa-demo.id` | **Wajib diganti** |
| Alamat & Jam buka | `assets/js/translations.js` + 8 file HTML | `Jl. Kemang Selatan Raya No. 48, Jakarta Selatan 12730` | **Wajib diganti** |
| Embed Google Maps | `pages/pengalaman.html` | `q=Kemang+Selatan+Jakarta+Selatan` | **Wajib diganti** |
| Media sosial | Footer di 8 file HTML | `instagram.com/santiaraspa.demo`, `facebook.com/santiaraspa.demo` | **Wajib diganti** |
| Daftar 6 Treatment & tarif | `assets/js/translations.js` (`SANTIARA_TREATMENTS`) | `Rp 340.000` – `Rp 780.000` (demo) | **Wajib diganti** |
| Paket perawatan (3 paket) | `assets/js/translations.js` (`pkg1`–`pkg3`) + `pages/paket.html` | `Rp 790.000` – `Rp 1.650.000` (demo) | **Wajib diganti** |
| Profil terapis (4 profil) | `assets/js/translations.js` (`ther1`–`ther4`) + `pages/terapis.html` | Ayu Kartika, Dewi Suryani, Ratri Wulandari, Sari Maharani | **Wajib diganti** |
| Ulasan tamu (3 testimoni) | `assets/js/translations.js` (`rev1`–`rev3`) + `index.html` | Nadia Prameswari, Dimas Aryanto, Laras & Bima | **Wajib diganti** |
| Aset foto (tepat 12 WebP) | `assets/images/*.webp` | Foto suasana & ritual Santiara Spa | Ganti bila memakai foto asli |
| Brand mark & Favicon | `favicon.svg`, `assets/icons/santiara-mark.svg` | Monogram huruf **S** (Midnight Navy / Pale Blue) | Opsional (ganti logo resmi) |
| Formulir jadwal & kontak | `pages/detail-treatment.html`, `pages/pengalaman.html` | Validasi frontend → pesan WhatsApp | Frontend-only (tanpa database) |

---

## 2. Penggantian Cepat Data Bisnis di `assets/js/translations.js`

Buka file **`SANTIARA_SPA_WEBSITE/assets/js/translations.js`** lalu cari (`Ctrl+F`) blok berikut:

### 2A. Objek Konfigurasi `window.SANTIARA_CONFIG`
```js
window.SANTIARA_CONFIG = {
  brandName: "Santiara Spa",
  whatsappNumber: "6281277008890", // GANTI dengan nomor WA internasional tanpa + / spasi
  emailDemo: "halo@santiaraspa-demo.id",
  phoneDisplay: "+62 812-7700-8890",
  defaultLang: "id",
  storageKey: "santiara_lang"
};
```
- **Boleh diubah:** nilai string di dalam tanda kutip (`brandName`, `whatsappNumber`, `emailDemo`, `phoneDisplay`).
- **Jangan diubah:** nama kunci (`whatsappNumber`, `defaultLang`, `storageKey`) karena dibaca oleh `assets/js/main.js`.
- **Catatan:** selain mengubah `translations.js`, gunakan fitur *Find & Replace* di seluruh folder HTML untuk mengganti nomor fallback `6281277008890`, tampilan `+62 812-7700-8890`, dan `halo@santiaraspa-demo.id`.

### 2B. Data 6 Treatment (`window.SANTIARA_TREATMENTS`)
Di dalam `assets/js/translations.js`, terdapat 6 objek treatment:
1. `balinese` — Pijat Aromaterapi Santiara (`Rp 480.000`, 90 Menit)
2. `stone` — Terapi Batu Basalt Hangat (`Rp 560.000`, 90 Menit)
3. `scrub` — Lulur & Masker Tubuh Beras Putih (`Rp 420.000`, 75 Menit)
4. `facial` — Perawatan Wajah Botanical Hydrate (`Rp 510.000`, 60 Menit)
5. `bath` — Ritual Berendam Melati & Uap (`Rp 780.000`, 120 Menit)
6. `scalp` — Relaksasi Kepala, Bahu & Kaki (`Rp 340.000`, 60 Menit)

- **Boleh diubah:** `price`, `duration`, `area`, `pressure`, `name`, `tagline`, `desc`, `benefits`, `steps`, `notes` pada versi `id` maupun `en`.
- **Jangan diubah:** properti `key`, `category` (`massage` | `body` | `facial` | `ritual`), serta nama file foto di `image` / `gallery` (kecuali Anda menimpa file foto dengan nama identik).

### 2C. Kamus Bilingual (`window.SANTIARA_I18N`)
Ubah teks Bahasa Indonesia di blok `id: { ... }` **dan** padanan Bahasa Inggris di blok `en: { ... }` agar tombol pengalih bahasa `ID / EN` tetap sinkron 100%.

---

## 3. Inventaris Tepat 12 File Foto (`assets/images/`)

Paket ini wajib menjaga **tepat 12 file WebP** (tidak kurang dan tidak lebih). Saat mengganti dengan foto asli, simpan hasil kompresi WebP dengan **nama file persis sama** agar seluruh kartu, hero, galeri Lightbox, dan `og:image` tetap aktif tanpa perbaikan path.

| No | Nama File | Dimensi Saat Ini | Dipakai Pada |
|---|---|---|---|
| 1 | `01-hero-santiara-sanctuary.webp` | 1376 × 768 | Hero `index.html`, `og:image` beranda, galeri, kartu paket 3 |
| 2 | `02-ruang-treatment-suite.webp` | 1200 × 896 | Bento `index.html`, hero `terapis.html`, kartu paket 1, galeri fasilitas |
| 3 | `03-pijat-aromaterapi.webp` | 1200 × 896 | Treatment `balinese`, `og:image` `treatment.html`, galeri |
| 4 | `04-sauna-hydro-lounge.webp` | 1376 × 768 | Bento `index.html`, hero & `og:image` `fasilitas.html`, galeri |
| 5 | `05-facial-botanical-care.webp` | 1200 × 896 | Treatment `facial`, galeri |
| 6 | `06-ritual-mandi-bunga.webp` | 1200 × 896 | Band promo `index.html`, hero & `og:image` `paket.html`, kartu paket 2, galeri |
| 7 | `07-detail-kolam-refleksi.webp` | 960 × 720 | Bagian cerita ruang `tentang.html`, galeri |
| 8 | `08-lengkungan-suite-privat.webp` | 960 × 720 | Hero & `og:image` `tentang.html`, treatment `scrub`, galeri |
| 9 | `09-minyak-esensial-pijat.webp` | 960 × 720 | Treatment `stone`, `og:image` `detail-treatment.html`, galeri |
| 10 | `10-sudut-teh-relaksasi.webp` | 960 × 720 | Treatment `scalp`, hero & `og:image` `pengalaman.html`, galeri |
| 11 | `11-serum-botanical-silver.webp` | 960 × 720 | Sub-galeri treatment `facial`, galeri utama |
| 12 | `12-baskom-batu-kelopak.webp` | 960 × 720 | Sub-galeri treatment `bath` & `scrub`, galeri utama & fasilitas |

---

## 4. Penggantian Google Maps Embed (`pages/pengalaman.html`)

- **Lokasi file:** `SANTIARA_SPA_WEBSITE/pages/pengalaman.html`
- **Penanda pencarian (`Ctrl+F`):** `Peta Lokasi Santiara Spa Kemang Selatan`
- **Posisi pemasangan:** ganti nilai atribut `src` pada `<iframe>` di dalam `<div class="map-frame">` dan URL pada tombol `Buka Google Maps` tepat di atasnya.

**Kode HTML asli saat ini:**
```html
              <div style="margin-top:1.15rem;">
                <a href="https://www.google.com/maps/search/?api=1&query=Kemang+Selatan+Jakarta+Selatan" target="_blank" rel="noopener noreferrer" class="btn-spa btn-navy btn-spa-sm" data-i18n="exp.loc.mapBtn">Buka Google Maps</a>
              </div>
            </div>

            <div class="map-frame">
              <iframe
                title="Peta Lokasi Santiara Spa Kemang Selatan"
                src="https://www.google.com/maps?q=Kemang+Selatan+Jakarta+Selatan&output=embed"
                loading="lazy"
                referrerpolicy="no-referrer-when-downgrade"
                allowfullscreen>
              </iframe>
            </div>
```

**Kode HTML pengganti lengkap:**
```html
              <div style="margin-top:1.15rem;">
                <a href="https://www.google.com/maps/search/?api=1&query=NAMA+BISNIS+ALAMAT+RESMI" target="_blank" rel="noopener noreferrer" class="btn-spa btn-navy btn-spa-sm" data-i18n="exp.loc.mapBtn">Buka Google Maps</a>
              </div>
            </div>

            <div class="map-frame">
              <iframe
                title="Peta Lokasi NAMA SPA RESMI"
                src="https://www.google.com/maps/embed?pb=TEMPEL_KODE_EMBED_DARI_GOOGLE_MAPS"
                loading="lazy"
                referrerpolicy="no-referrer-when-downgrade"
                allowfullscreen>
              </iframe>
            </div>
```

- **Boleh diubah:** `href` pada tombol, atribut `title`, dan URL `src` iframe dari fitur *Share → Embed a map* di Google Maps.
- **Jangan diubah:** `<div class="map-frame">`, `loading="lazy"`, dan `referrerpolicy="no-referrer-when-downgrade"`.
- **Pemeriksaan:** buka `pages/pengalaman.html#lokasi` di browser, pastikan pin peta sesuai alamat resmi dan tombol *Buka Google Maps* membuka titik lokasi yang sama.

---

## 5. Penggantian Paket & Media Sosial di HTML Statis

### 5A. Link WhatsApp per Paket (`pages/paket.html`)
- **Lokasi file:** `SANTIARA_SPA_WEBSITE/pages/paket.html`
- **Penanda pencarian (`Ctrl+F`):** `wa.me/6281277008890?text=`
- Ubah nomor `6281277008890` di ketiga tombol `Tanya Paket Ini` (`Stillness Escape`, `Sanctuary for Two`, `Santiara Signature Reset`) agar mengarah ke nomor WhatsApp resmi.

### 5B. Link Media Sosial di Footer (semua 8 file HTML)
- **Penanda pencarian (`Ctrl+F`):** `instagram.com/santiaraspa.demo`
- Ganti `https://instagram.com/santiaraspa.demo` dan `https://facebook.com/santiaraspa.demo` di seluruh 8 file HTML dengan akun resmi pemilik.

---

## 6. Penggantian Favicon & Brand Mark

- **File:** `SANTIARA_SPA_WEBSITE/favicon.svg` dan `SANTIARA_SPA_WEBSITE/assets/icons/santiara-mark.svg`
- Jika pemilik memiliki logo SVG resmi, timpa kedua file tersebut dengan nama yang sama agar tag `<link rel="icon" type="image/svg+xml" href="favicon.svg" />` (root) dan `href="../favicon.svg"` (subfolder `pages/`) tetap berfungsi otomatis.

---

## 7. Panduan Penggantian SEO Lengkap (Verbatim per File)

> **Catatan Bilingual SEO:** Saat pengguna menekan tombol `ID / EN`, `assets/js/main.js` memperbarui `document.title` dan `<meta name="description">` secara dinamis dari `SANTIARA_I18N.id` / `SANTIARA_I18N.en`. Untuk **crawler mesin pencari & social preview (WhatsApp/Facebook/X)**, ubah langsung tag HTML statis di `<head>` setiap halaman **dan** selaraskan objek `meta.*` di `assets/js/translations.js` (lihat bagian **7B**).

### 7A. Snippet HTML Wajib per Halaman

#### 1) `index.html` — Beranda
- **Lokasi:** `SANTIARA_SPA_WEBSITE/index.html`
- **Kata kunci `Ctrl+F`:** `<title>Santiara Spa`
- **Posisi pemasangan:** di dalam `<head>`, ganti seluruh blok SEO dan JSON-LD di bawah.

**Kode HTML asli saat ini:**
```html
  <title>Santiara Spa — Ruang Relaksasi &amp; Wellness Kontemporer di Jakarta</title>
  <meta name="description" content="Santiara Spa menghadirkan pijat aromaterapi, terapi batu hangat, facial botanical, dan ritual berendam melati di suasana tenang berpalet midnight navy." />
  <meta name="robots" content="index, follow" />
  <link rel="canonical" href="https://GANTI-DOMAIN-FINAL.com/" />
  <link rel="icon" type="image/svg+xml" href="favicon.svg" />

  <!-- Open Graph / Social Preview -->
  <meta property="og:type" content="website" />
  <meta property="og:locale" content="id_ID" />
  <meta property="og:locale:alternate" content="en_US" />
  <meta property="og:title" content="Santiara Spa — Ruang Relaksasi & Wellness Kontemporer di Jakarta" />
  <meta property="og:description" content="Pijat aromaterapi, terapi batu hangat, facial botanical, dan ritual berendam melati di suasana tenang Jakarta Selatan." />
  <meta property="og:url" content="https://GANTI-DOMAIN-FINAL.com/" />
  <meta property="og:image" content="https://GANTI-DOMAIN-FINAL.com/assets/images/01-hero-santiara-sanctuary.webp" />

  <!-- Twitter / X Card -->
  <meta name="twitter:card" content="summary_large_image" />
  <meta name="twitter:title" content="Santiara Spa — Ruang Relaksasi & Wellness Kontemporer di Jakarta" />
  <meta name="twitter:description" content="Pijat aromaterapi, terapi batu hangat, facial botanical, dan ritual berendam melati di suasana tenang Jakarta Selatan." />
  <meta name="twitter:image" content="https://GANTI-DOMAIN-FINAL.com/assets/images/01-hero-santiara-sanctuary.webp" />
```

**Kode HTML pengganti lengkap:**
```html
  <title>NAMA SPA — Deskripsi Singkat Utama di Kota Anda</title>
  <meta name="description" content="Ringkasan resmi 120-160 karakter mengenai layanan pijat, facial, dan ritual spa di kota Anda." />
  <meta name="robots" content="index, follow" />
  <link rel="canonical" href="https://domainresmianda.com/" />
  <link rel="icon" type="image/svg+xml" href="favicon.svg" />

  <!-- Open Graph / Social Preview -->
  <meta property="og:type" content="website" />
  <meta property="og:locale" content="id_ID" />
  <meta property="og:locale:alternate" content="en_US" />
  <meta property="og:title" content="NAMA SPA — Deskripsi Singkat Utama di Kota Anda" />
  <meta property="og:description" content="Ringkasan resmi layanan spa Anda untuk preview WhatsApp dan media sosial." />
  <meta property="og:url" content="https://domainresmianda.com/" />
  <meta property="og:image" content="https://domainresmianda.com/assets/images/01-hero-santiara-sanctuary.webp" />

  <!-- Twitter / X Card -->
  <meta name="twitter:card" content="summary_large_image" />
  <meta name="twitter:title" content="NAMA SPA — Deskripsi Singkat Utama di Kota Anda" />
  <meta name="twitter:description" content="Ringkasan resmi layanan spa Anda untuk preview X/Twitter." />
  <meta name="twitter:image" content="https://domainresmianda.com/assets/images/01-hero-santiara-sanctuary.webp" />
```

- **Boleh diubah:** teks judul, deskripsi, domain kanonikal, serta path `og:image`/`twitter:image` (wajib HTTPS absolut).
- **Jangan diubah:** atribut `name="robots"`, `property="og:type"`, `property="og:locale"`, `name="twitter:card"`, serta struktur tag `<meta>`.
- **Pemeriksaan:** tekan `Ctrl+U` di browser → pastikan URL domain baru muncul di `canonical`, `og:url`, dan `og:image` tanpa sisa `GANTI-DOMAIN-FINAL.com`.

##### Structured Data JSON-LD `DaySpa` pada `index.html`
- **Lokasi:** `SANTIARA_SPA_WEBSITE/index.html`
- **Kata kunci `Ctrl+F`:** `"@type": "DaySpa"`
- **Posisi pemasangan:** di bagian bawah `<head>`, tepat sebelum `</head>`.

**Kode HTML asli saat ini:**
```html
  <!-- Structured Data (JSON-LD DaySpa — data demo) -->
  <script type="application/ld+json">
  {
    "@context": "https://schema.org",
    "@type": "DaySpa",
    "name": "Santiara Spa",
    "description": "Ruang spa dan relaksasi kontemporer di Jakarta Selatan yang menawarkan pijat aromaterapi, terapi batu hangat, facial botanical, dan ritual berendam melati.",
    "url": "https://GANTI-DOMAIN-FINAL.com/",
    "image": "https://GANTI-DOMAIN-FINAL.com/assets/images/01-hero-santiara-sanctuary.webp",
    "telephone": "+62-812-7700-8890",
    "email": "halo@santiaraspa-demo.id",
    "openingHours": "Mo-Su 10:00-21:00",
    "address": {
      "@type": "PostalAddress",
      "streetAddress": "Jl. Kemang Selatan Raya No. 48",
      "addressLocality": "Jakarta Selatan",
      "addressRegion": "DKI Jakarta",
      "postalCode": "12730",
      "addressCountry": "ID"
    }
  }
  </script>
```

**Kode HTML pengganti lengkap:**
```html
  <!-- Structured Data (JSON-LD DaySpa) -->
  <script type="application/ld+json">
  {
    "@context": "https://schema.org",
    "@type": "DaySpa",
    "name": "NAMA SPA RESMI",
    "description": "Deskripsi resmi bisnis spa Anda sesuai layanan yang tersedia.",
    "url": "https://domainresmianda.com/",
    "image": "https://domainresmianda.com/assets/images/01-hero-santiara-sanctuary.webp",
    "telephone": "+62-8XX-XXXX-XXXX",
    "email": "halo@domainresmianda.com",
    "openingHours": "Mo-Su 10:00-21:00",
    "address": {
      "@type": "PostalAddress",
      "streetAddress": "Alamat Jalan Resmi Lengkap",
      "addressLocality": "Kota/Kabupaten",
      "addressRegion": "Provinsi",
      "postalCode": "XXXXX",
      "addressCountry": "ID"
    }
  }
  </script>
```

- **Boleh diubah:** semua nilai string (nama, deskripsi, URL, telepon, email, jam operasional, alamat).
- **Jangan diubah:** `"@context"`, `"@type": "DaySpa"`, nama key JSON, tanda koma antar-properti, dan `type="application/ld+json"`.
- **Pemeriksaan:** validasi isi JSON di Google Rich Results Test atau Schema Markup Validator setelah live.

##### Heading `<h1>` & Contoh `alt` Gambar Hero di `index.html`
- **Kata kunci `Ctrl+F`:** `data-i18n="home.hero.title"`
- **Kode HTML asli:**
```html
            <h1 class="hero-display" style="margin-bottom:1.25rem;" data-i18n="home.hero.title">Ruang hening untuk memperlambat napas dan meredakan lelah.</h1>
```
- **Kode pengganti:** ganti teks di dalam tag (dan samakan di `translations.js` key `home.hero.title`). Jangan hapus `class="hero-display"` maupun `data-i18n="home.hero.title"`.

- **Kata kunci `Ctrl+F`:** `01-hero-santiara-sanctuary.webp" alt=`
- **Kode HTML asli:**
```html
              <img src="assets/images/01-hero-santiara-sanctuary.webp" alt="Kolam Refleksi dan Lounge Midnight Navy Santiara Spa" data-i18n-alt="gal.01" width="1376" height="768" fetchpriority="high" />
```
- **Kode pengganti:**
```html
              <img src="assets/images/01-hero-santiara-sanctuary.webp" alt="Suasana Utama Ruang Relaksasi NAMA SPA RESMI" data-i18n-alt="gal.01" width="1376" height="768" fetchpriority="high" />
```
- **Pemeriksaan:** pastikan key `gal.01` di `translations.js` ikut diperbarui agar `alt` tidak tertimpa balik oleh skrip bilingual.

---

#### 2) `pages/tentang.html` — Tentang Spa
- **Lokasi:** `SANTIARA_SPA_WEBSITE/pages/tentang.html`
- **Kata kunci `Ctrl+F`:** `<title>Tentang Spa`
- **Posisi pemasangan:** di dalam `<head>`.

**Kode HTML asli saat ini:**
```html
  <title>Tentang Spa — Santiara Spa</title>
  <meta name="description" content="Pelajari filosofi wellness, konsep keheningan ruang, visi, misi, dan pengalaman perawatan di Santiara Spa." />
  <meta name="robots" content="index, follow" />
  <link rel="canonical" href="https://GANTI-DOMAIN-FINAL.com/pages/tentang.html" />
  <link rel="icon" type="image/svg+xml" href="../favicon.svg" />

  <meta property="og:type" content="website" />
  <meta property="og:locale" content="id_ID" />
  <meta property="og:locale:alternate" content="en_US" />
  <meta property="og:title" content="Tentang Spa — Santiara Spa" />
  <meta property="og:description" content="Pelajari filosofi wellness, konsep keheningan ruang, visi, misi, dan pengalaman perawatan di Santiara Spa." />
  <meta property="og:url" content="https://GANTI-DOMAIN-FINAL.com/pages/tentang.html" />
  <meta property="og:image" content="https://GANTI-DOMAIN-FINAL.com/assets/images/08-lengkungan-suite-privat.webp" />

  <meta name="twitter:card" content="summary_large_image" />
  <meta name="twitter:title" content="Tentang Spa — Santiara Spa" />
  <meta name="twitter:description" content="Pelajari filosofi wellness, konsep keheningan ruang, visi, misi, dan pengalaman perawatan di Santiara Spa." />
  <meta name="twitter:image" content="https://GANTI-DOMAIN-FINAL.com/assets/images/08-lengkungan-suite-privat.webp" />
```

**Kode HTML pengganti lengkap:**
```html
  <title>Tentang Kami — NAMA SPA</title>
  <meta name="description" content="Cerita, filosofi wellness, visi, misi, dan standar layanan NAMA SPA di kota Anda." />
  <meta name="robots" content="index, follow" />
  <link rel="canonical" href="https://domainresmianda.com/pages/tentang.html" />
  <link rel="icon" type="image/svg+xml" href="../favicon.svg" />

  <meta property="og:type" content="website" />
  <meta property="og:locale" content="id_ID" />
  <meta property="og:locale:alternate" content="en_US" />
  <meta property="og:title" content="Tentang Kami — NAMA SPA" />
  <meta property="og:description" content="Cerita, filosofi wellness, visi, misi, dan standar layanan NAMA SPA di kota Anda." />
  <meta property="og:url" content="https://domainresmianda.com/pages/tentang.html" />
  <meta property="og:image" content="https://domainresmianda.com/assets/images/08-lengkungan-suite-privat.webp" />

  <meta name="twitter:card" content="summary_large_image" />
  <meta name="twitter:title" content="Tentang Kami — NAMA SPA" />
  <meta name="twitter:description" content="Cerita, filosofi wellness, visi, misi, dan standar layanan NAMA SPA di kota Anda." />
  <meta name="twitter:image" content="https://domainresmianda.com/assets/images/08-lengkungan-suite-privat.webp" />
```
- **Boleh diubah:** judul, deskripsi, domain kanonikal, dan URL `og:image`/`twitter:image`. **Jangan diubah:** `href="../favicon.svg"` dan struktur atribut `<meta>`.
- **Pemeriksaan:** cek `Ctrl+U` di `/pages/tentang.html` dan pastikan `meta.about.*` di `translations.js` selaras.

---

#### 3) `pages/treatment.html` — Daftar Treatment
- **Lokasi:** `SANTIARA_SPA_WEBSITE/pages/treatment.html`
- **Kata kunci `Ctrl+F`:** `<title>Daftar Treatment`
- **Posisi pemasangan:** di dalam `<head>`.

**Kode HTML asli saat ini:**
```html
  <title>Daftar Treatment — Santiara Spa</title>
  <meta name="description" content="Jelajahi kategori massage, body treatment, facial botanical, dan ritual berendam lengkap dengan durasi serta tarif demo." />
  <meta name="robots" content="index, follow" />
  <link rel="canonical" href="https://GANTI-DOMAIN-FINAL.com/pages/treatment.html" />
  <link rel="icon" type="image/svg+xml" href="../favicon.svg" />

  <meta property="og:type" content="website" />
  <meta property="og:locale" content="id_ID" />
  <meta property="og:locale:alternate" content="en_US" />
  <meta property="og:title" content="Daftar Treatment — Santiara Spa" />
  <meta property="og:description" content="Jelajahi kategori massage, body treatment, facial botanical, dan ritual berendam lengkap dengan durasi serta tarif demo." />
  <meta property="og:url" content="https://GANTI-DOMAIN-FINAL.com/pages/treatment.html" />
  <meta property="og:image" content="https://GANTI-DOMAIN-FINAL.com/assets/images/03-pijat-aromaterapi.webp" />

  <meta name="twitter:card" content="summary_large_image" />
  <meta name="twitter:title" content="Daftar Treatment — Santiara Spa" />
  <meta name="twitter:description" content="Jelajahi kategori massage, body treatment, facial botanical, dan ritual berendam lengkap dengan durasi serta tarif demo." />
  <meta name="twitter:image" content="https://GANTI-DOMAIN-FINAL.com/assets/images/03-pijat-aromaterapi.webp" />
```

**Kode HTML pengganti lengkap:**
```html
  <title>Daftar Treatment — NAMA SPA</title>
  <meta name="description" content="Menu perawatan massage, body treatment, facial, dan ritual rendam lengkap dengan durasi dan tarif resmi NAMA SPA." />
  <meta name="robots" content="index, follow" />
  <link rel="canonical" href="https://domainresmianda.com/pages/treatment.html" />
  <link rel="icon" type="image/svg+xml" href="../favicon.svg" />

  <meta property="og:type" content="website" />
  <meta property="og:locale" content="id_ID" />
  <meta property="og:locale:alternate" content="en_US" />
  <meta property="og:title" content="Daftar Treatment — NAMA SPA" />
  <meta property="og:description" content="Menu perawatan massage, body treatment, facial, dan ritual rendam lengkap dengan durasi dan tarif resmi NAMA SPA." />
  <meta property="og:url" content="https://domainresmianda.com/pages/treatment.html" />
  <meta property="og:image" content="https://domainresmianda.com/assets/images/03-pijat-aromaterapi.webp" />

  <meta name="twitter:card" content="summary_large_image" />
  <meta name="twitter:title" content="Daftar Treatment — NAMA SPA" />
  <meta name="twitter:description" content="Menu perawatan massage, body treatment, facial, dan ritual rendam lengkap dengan durasi dan tarif resmi NAMA SPA." />
  <meta name="twitter:image" content="https://domainresmianda.com/assets/images/03-pijat-aromaterapi.webp" />
```
- **Boleh diubah:** judul, deskripsi, domain. **Jangan diubah:** struktur `<meta>` dan `href="../favicon.svg"`.
- **Pemeriksaan:** pastikan tab filter tetap bekerja dan `meta.treatments.*` di `translations.js` sudah disesuaikan.

---

#### 4) `pages/detail-treatment.html` — Detail Treatment
- **Lokasi:** `SANTIARA_SPA_WEBSITE/pages/detail-treatment.html`
- **Kata kunci `Ctrl+F`:** `<title>Detail Treatment`
- **Posisi pemasangan:** di dalam `<head>`.

**Kode HTML asli saat ini:**
```html
  <title>Detail Treatment — Santiara Spa</title>
  <meta name="description" content="Informasi lengkap manfaat, durasi, langkah perawatan, area tubuh, tarif, dan formulir cek jadwal via WhatsApp." />
  <meta name="robots" content="index, follow" />
  <link rel="canonical" href="https://GANTI-DOMAIN-FINAL.com/pages/detail-treatment.html" />
  <link rel="icon" type="image/svg+xml" href="../favicon.svg" />

  <meta property="og:type" content="website" />
  <meta property="og:locale" content="id_ID" />
  <meta property="og:locale:alternate" content="en_US" />
  <meta property="og:title" content="Detail Treatment — Santiara Spa" />
  <meta property="og:description" content="Informasi lengkap manfaat, durasi, langkah perawatan, area tubuh, tarif, dan formulir cek jadwal via WhatsApp." />
  <meta property="og:url" content="https://GANTI-DOMAIN-FINAL.com/pages/detail-treatment.html" />
  <meta property="og:image" content="https://GANTI-DOMAIN-FINAL.com/assets/images/09-minyak-esensial-pijat.webp" />

  <meta name="twitter:card" content="summary_large_image" />
  <meta name="twitter:title" content="Detail Treatment — Santiara Spa" />
  <meta name="twitter:description" content="Informasi lengkap manfaat, durasi, langkah perawatan, area tubuh, tarif, dan formulir cek jadwal via WhatsApp." />
  <meta name="twitter:image" content="https://GANTI-DOMAIN-FINAL.com/assets/images/09-minyak-esensial-pijat.webp" />
```

**Kode HTML pengganti lengkap:**
```html
  <title>Detail Treatment — NAMA SPA</title>
  <meta name="description" content="Rincian manfaat, durasi, tahapan sesi, area fokus, tarif resmi, dan cek jadwal treatment NAMA SPA via WhatsApp." />
  <meta name="robots" content="index, follow" />
  <link rel="canonical" href="https://domainresmianda.com/pages/detail-treatment.html" />
  <link rel="icon" type="image/svg+xml" href="../favicon.svg" />

  <meta property="og:type" content="website" />
  <meta property="og:locale" content="id_ID" />
  <meta property="og:locale:alternate" content="en_US" />
  <meta property="og:title" content="Detail Treatment — NAMA SPA" />
  <meta property="og:description" content="Rincian manfaat, durasi, tahapan sesi, area fokus, tarif resmi, dan cek jadwal treatment NAMA SPA via WhatsApp." />
  <meta property="og:url" content="https://domainresmianda.com/pages/detail-treatment.html" />
  <meta property="og:image" content="https://domainresmianda.com/assets/images/09-minyak-esensial-pijat.webp" />

  <meta name="twitter:card" content="summary_large_image" />
  <meta name="twitter:title" content="Detail Treatment — NAMA SPA" />
  <meta name="twitter:description" content="Rincian manfaat, durasi, tahapan sesi, area fokus, tarif resmi, dan cek jadwal treatment NAMA SPA via WhatsApp." />
  <meta name="twitter:image" content="https://domainresmianda.com/assets/images/09-minyak-esensial-pijat.webp" />
```
- **Boleh diubah:** judul, deskripsi, domain, URL gambar. **Jangan diubah:** struktur `<meta>` dan parameter `?item=...` pada link antar-halaman.
- **Pemeriksaan:** buka `pages/detail-treatment.html?item=stone`, cek pergantian gambar dan teks, lalu cocokkan `meta.detail.*` di `translations.js`.

---

#### 5) `pages/paket.html` — Paket Perawatan
- **Lokasi:** `SANTIARA_SPA_WEBSITE/pages/paket.html`
- **Kata kunci `Ctrl+F`:** `<title>Paket Perawatan`
- **Posisi pemasangan:** di dalam `<head>`.

**Kode HTML asli saat ini:**
```html
  <title>Paket Perawatan — Santiara Spa</title>
  <meta name="description" content="Pilihan paket couple, relaxation, dan signature ritual lengkap dengan benefit, durasi, dan ketentuan contoh." />
  <meta name="robots" content="index, follow" />
  <link rel="canonical" href="https://GANTI-DOMAIN-FINAL.com/pages/paket.html" />
  <link rel="icon" type="image/svg+xml" href="../favicon.svg" />

  <meta property="og:type" content="website" />
  <meta property="og:locale" content="id_ID" />
  <meta property="og:locale:alternate" content="en_US" />
  <meta property="og:title" content="Paket Perawatan — Santiara Spa" />
  <meta property="og:description" content="Pilihan paket couple, relaxation, dan signature ritual lengkap dengan benefit, durasi, dan ketentuan contoh." />
  <meta property="og:url" content="https://GANTI-DOMAIN-FINAL.com/pages/paket.html" />
  <meta property="og:image" content="https://GANTI-DOMAIN-FINAL.com/assets/images/06-ritual-mandi-bunga.webp" />

  <meta name="twitter:card" content="summary_large_image" />
  <meta name="twitter:title" content="Paket Perawatan — Santiara Spa" />
  <meta name="twitter:description" content="Pilihan paket couple, relaxation, dan signature ritual lengkap dengan benefit, durasi, dan ketentuan contoh." />
  <meta name="twitter:image" content="https://GANTI-DOMAIN-FINAL.com/assets/images/06-ritual-mandi-bunga.webp" />
```

**Kode HTML pengganti lengkap:**
```html
  <title>Paket Perawatan — NAMA SPA</title>
  <meta name="description" content="Pilihan paket spa pribadi dan couple lengkap dengan manfaat, durasi, tarif resmi, serta ketentuan reservasi NAMA SPA." />
  <meta name="robots" content="index, follow" />
  <link rel="canonical" href="https://domainresmianda.com/pages/paket.html" />
  <link rel="icon" type="image/svg+xml" href="../favicon.svg" />

  <meta property="og:type" content="website" />
  <meta property="og:locale" content="id_ID" />
  <meta property="og:locale:alternate" content="en_US" />
  <meta property="og:title" content="Paket Perawatan — NAMA SPA" />
  <meta property="og:description" content="Pilihan paket spa pribadi dan couple lengkap dengan manfaat, durasi, tarif resmi, serta ketentuan reservasi NAMA SPA." />
  <meta property="og:url" content="https://domainresmianda.com/pages/paket.html" />
  <meta property="og:image" content="https://domainresmianda.com/assets/images/06-ritual-mandi-bunga.webp" />

  <meta name="twitter:card" content="summary_large_image" />
  <meta name="twitter:title" content="Paket Perawatan — NAMA SPA" />
  <meta name="twitter:description" content="Pilihan paket spa pribadi dan couple lengkap dengan manfaat, durasi, tarif resmi, serta ketentuan reservasi NAMA SPA." />
  <meta name="twitter:image" content="https://domainresmianda.com/assets/images/06-ritual-mandi-bunga.webp" />
```
- **Boleh diubah:** judul, deskripsi, domain. **Jangan diubah:** struktur `<meta>` dan `href="../favicon.svg"`.
- **Pemeriksaan:** pastikan kata `contoh` sudah dihapus dari deskripsi setelah data resmi dipasang, dan sesuaikan `meta.packages.*` di `translations.js`.

---

#### 6) `pages/terapis.html` — Terapis & Keahlian
- **Lokasi:** `SANTIARA_SPA_WEBSITE/pages/terapis.html`
- **Kata kunci `Ctrl+F`:** `<title>Terapis &amp; Keahlian`
- **Posisi pemasangan:** di dalam `<head>`.

**Kode HTML asli saat ini:**
```html
  <title>Terapis &amp; Keahlian — Santiara Spa</title>
  <meta name="description" content="Kenali profil demo terapis, fokus keahlian perawatan, standar higienitas, serta etika layanan Santiara Spa." />
  <meta name="robots" content="index, follow" />
  <link rel="canonical" href="https://GANTI-DOMAIN-FINAL.com/pages/terapis.html" />
  <link rel="icon" type="image/svg+xml" href="../favicon.svg" />

  <meta property="og:type" content="website" />
  <meta property="og:locale" content="id_ID" />
  <meta property="og:locale:alternate" content="en_US" />
  <meta property="og:title" content="Terapis &amp; Keahlian — Santiara Spa" />
  <meta property="og:description" content="Kenali profil demo terapis, fokus keahlian perawatan, standar higienitas, serta etika layanan Santiara Spa." />
  <meta property="og:url" content="https://GANTI-DOMAIN-FINAL.com/pages/terapis.html" />
  <meta property="og:image" content="https://GANTI-DOMAIN-FINAL.com/assets/images/02-ruang-treatment-suite.webp" />

  <meta name="twitter:card" content="summary_large_image" />
  <meta name="twitter:title" content="Terapis &amp; Keahlian — Santiara Spa" />
  <meta name="twitter:description" content="Kenali profil demo terapis, fokus keahlian perawatan, standar higienitas, serta etika layanan Santiara Spa." />
  <meta name="twitter:image" content="https://GANTI-DOMAIN-FINAL.com/assets/images/02-ruang-treatment-suite.webp" />
```

**Kode HTML pengganti lengkap:**
```html
  <title>Terapis &amp; Keahlian — NAMA SPA</title>
  <meta name="description" content="Kenali tim terapis profesional, fokus keahlian perawatan, standar higienitas, dan etika layanan NAMA SPA." />
  <meta name="robots" content="index, follow" />
  <link rel="canonical" href="https://domainresmianda.com/pages/terapis.html" />
  <link rel="icon" type="image/svg+xml" href="../favicon.svg" />

  <meta property="og:type" content="website" />
  <meta property="og:locale" content="id_ID" />
  <meta property="og:locale:alternate" content="en_US" />
  <meta property="og:title" content="Terapis &amp; Keahlian — NAMA SPA" />
  <meta property="og:description" content="Kenali tim terapis profesional, fokus keahlian perawatan, standar higienitas, dan etika layanan NAMA SPA." />
  <meta property="og:url" content="https://domainresmianda.com/pages/terapis.html" />
  <meta property="og:image" content="https://domainresmianda.com/assets/images/02-ruang-treatment-suite.webp" />

  <meta name="twitter:card" content="summary_large_image" />
  <meta name="twitter:title" content="Terapis &amp; Keahlian — NAMA SPA" />
  <meta name="twitter:description" content="Kenali tim terapis profesional, fokus keahlian perawatan, standar higienitas, dan etika layanan NAMA SPA." />
  <meta name="twitter:image" content="https://domainresmianda.com/assets/images/02-ruang-treatment-suite.webp" />
```
- **Boleh diubah:** judul, deskripsi, domain. **Jangan diubah:** `&amp;` di HTML valid dan struktur tag `<meta>`.
- **Pemeriksaan:** cek `Ctrl+U` di `/pages/terapis.html` dan selaraskan `meta.therapists.*` di `translations.js`.

---

#### 7) `pages/fasilitas.html` — Fasilitas Spa
- **Lokasi:** `SANTIARA_SPA_WEBSITE/pages/fasilitas.html`
- **Kata kunci `Ctrl+F`:** `<title>Fasilitas Spa`
- **Posisi pemasangan:** di dalam `<head>`.

**Kode HTML asli saat ini:**
```html
  <title>Fasilitas Spa — Santiara Spa</title>
  <meta name="description" content="Ruang suite privat, rain shower, sauna, ruang uap lembut, tea lounge, dan galeri fasilitas Santiara Spa." />
  <meta name="robots" content="index, follow" />
  <link rel="canonical" href="https://GANTI-DOMAIN-FINAL.com/pages/fasilitas.html" />
  <link rel="icon" type="image/svg+xml" href="../favicon.svg" />

  <meta property="og:type" content="website" />
  <meta property="og:locale" content="id_ID" />
  <meta property="og:locale:alternate" content="en_US" />
  <meta property="og:title" content="Fasilitas Spa — Santiara Spa" />
  <meta property="og:description" content="Ruang suite privat, rain shower, sauna, ruang uap lembut, tea lounge, dan galeri fasilitas Santiara Spa." />
  <meta property="og:url" content="https://GANTI-DOMAIN-FINAL.com/pages/fasilitas.html" />
  <meta property="og:image" content="https://GANTI-DOMAIN-FINAL.com/assets/images/04-sauna-hydro-lounge.webp" />

  <meta name="twitter:card" content="summary_large_image" />
  <meta name="twitter:title" content="Fasilitas Spa — Santiara Spa" />
  <meta name="twitter:description" content="Ruang suite privat, rain shower, sauna, ruang uap lembut, tea lounge, dan galeri fasilitas Santiara Spa." />
  <meta name="twitter:image" content="https://GANTI-DOMAIN-FINAL.com/assets/images/04-sauna-hydro-lounge.webp" />
```

**Kode HTML pengganti lengkap:**
```html
  <title>Fasilitas Spa — NAMA SPA</title>
  <meta name="description" content="Suite privat, rain shower, sauna, ruang uap, tea lounge, dan galeri suasana resmi NAMA SPA." />
  <meta name="robots" content="index, follow" />
  <link rel="canonical" href="https://domainresmianda.com/pages/fasilitas.html" />
  <link rel="icon" type="image/svg+xml" href="../favicon.svg" />

  <meta property="og:type" content="website" />
  <meta property="og:locale" content="id_ID" />
  <meta property="og:locale:alternate" content="en_US" />
  <meta property="og:title" content="Fasilitas Spa — NAMA SPA" />
  <meta property="og:description" content="Suite privat, rain shower, sauna, ruang uap, tea lounge, dan galeri suasana resmi NAMA SPA." />
  <meta property="og:url" content="https://domainresmianda.com/pages/fasilitas.html" />
  <meta property="og:image" content="https://domainresmianda.com/assets/images/04-sauna-hydro-lounge.webp" />

  <meta name="twitter:card" content="summary_large_image" />
  <meta name="twitter:title" content="Fasilitas Spa — NAMA SPA" />
  <meta name="twitter:description" content="Suite privat, rain shower, sauna, ruang uap, tea lounge, dan galeri suasana resmi NAMA SPA." />
  <meta name="twitter:image" content="https://domainresmianda.com/assets/images/04-sauna-hydro-lounge.webp" />
```
- **Boleh diubah:** judul, deskripsi, domain. **Jangan diubah:** struktur `<meta>` dan `href="../favicon.svg"`.
- **Pemeriksaan:** uji klik foto galeri Lightbox dan selaraskan `meta.facilities.*` di `translations.js`.

---

#### 8) `pages/pengalaman.html` — Pengalaman, Ritual & Kontak
- **Lokasi:** `SANTIARA_SPA_WEBSITE/pages/pengalaman.html`
- **Kata kunci `Ctrl+F`:** `<title>Pengalaman, Ritual &amp; Kontak`
- **Posisi pemasangan:** di dalam `<head>`.

**Kode HTML asli saat ini:**
```html
  <title>Pengalaman, Ritual &amp; Kontak — Santiara Spa</title>
  <meta name="description" content="Alur kedatangan hingga aftercare, peta lokasi Google Maps, formulir pertanyaan, dan kontak reservasi Santiara Spa." />
  <meta name="robots" content="index, follow" />
  <link rel="canonical" href="https://GANTI-DOMAIN-FINAL.com/pages/pengalaman.html" />
  <link rel="icon" type="image/svg+xml" href="../favicon.svg" />

  <meta property="og:type" content="website" />
  <meta property="og:locale" content="id_ID" />
  <meta property="og:locale:alternate" content="en_US" />
  <meta property="og:title" content="Pengalaman, Ritual &amp; Kontak — Santiara Spa" />
  <meta property="og:description" content="Alur kedatangan hingga aftercare, peta lokasi Google Maps, formulir pertanyaan, dan kontak reservasi Santiara Spa." />
  <meta property="og:url" content="https://GANTI-DOMAIN-FINAL.com/pages/pengalaman.html" />
  <meta property="og:image" content="https://GANTI-DOMAIN-FINAL.com/assets/images/10-sudut-teh-relaksasi.webp" />

  <meta name="twitter:card" content="summary_large_image" />
  <meta name="twitter:title" content="Pengalaman, Ritual &amp; Kontak — Santiara Spa" />
  <meta name="twitter:description" content="Alur kedatangan hingga aftercare, peta lokasi Google Maps, formulir pertanyaan, dan kontak reservasi Santiara Spa." />
  <meta name="twitter:image" content="https://GANTI-DOMAIN-FINAL.com/assets/images/10-sudut-teh-relaksasi.webp" />
```

**Kode HTML pengganti lengkap:**
```html
  <title>Pengalaman, Ritual &amp; Kontak — NAMA SPA</title>
  <meta name="description" content="Alur kedatangan hingga aftercare, peta lokasi Google Maps, jam buka, formulir pesan, dan kontak resmi NAMA SPA." />
  <meta name="robots" content="index, follow" />
  <link rel="canonical" href="https://domainresmianda.com/pages/pengalaman.html" />
  <link rel="icon" type="image/svg+xml" href="../favicon.svg" />

  <meta property="og:type" content="website" />
  <meta property="og:locale" content="id_ID" />
  <meta property="og:locale:alternate" content="en_US" />
  <meta property="og:title" content="Pengalaman, Ritual &amp; Kontak — NAMA SPA" />
  <meta property="og:description" content="Alur kedatangan hingga aftercare, peta lokasi Google Maps, jam buka, formulir pesan, dan kontak resmi NAMA SPA." />
  <meta property="og:url" content="https://domainresmianda.com/pages/pengalaman.html" />
  <meta property="og:image" content="https://domainresmianda.com/assets/images/10-sudut-teh-relaksasi.webp" />

  <meta name="twitter:card" content="summary_large_image" />
  <meta name="twitter:title" content="Pengalaman, Ritual &amp; Kontak — NAMA SPA" />
  <meta name="twitter:description" content="Alur kedatangan hingga aftercare, peta lokasi Google Maps, jam buka, formulir pesan, dan kontak resmi NAMA SPA." />
  <meta name="twitter:image" content="https://domainresmianda.com/assets/images/10-sudut-teh-relaksasi.webp" />
```
- **Boleh diubah:** judul, deskripsi, domain. **Jangan diubah:** struktur `<meta>` dan `id="lokasi"`.
- **Pemeriksaan:** pastikan tautan `Lokasi & Jam Buka` dari beranda tetap melompat tepat ke `#lokasi`, dan selaraskan `meta.experience.*` di `translations.js`.

---

### 7B. Sinkronisasi Metadata Dinamis di `assets/js/translations.js`
- **Lokasi:** `SANTIARA_SPA_WEBSITE/assets/js/translations.js`
- **Kata kunci `Ctrl+F`:** `// Meta SEO` (terdapat di blok `id` dan blok `en`).
- Ganti teks pada kunci berikut agar judul tab browser dan deskripsi tetap tepat saat pengguna beralih bahasa:
  - `meta.home.title` & `meta.home.desc`
  - `meta.about.title` & `meta.about.desc`
  - `meta.treatments.title` & `meta.treatments.desc`
  - `meta.detail.title` & `meta.detail.desc`
  - `meta.packages.title` & `meta.packages.desc`
  - `meta.therapists.title` & `meta.therapists.desc`
  - `meta.facilities.title` & `meta.facilities.desc`
  - `meta.experience.title` & `meta.experience.desc`

---

### 7C. Daftar Lengkap `<h1>` di Seluruh 8 Halaman
Setiap halaman memiliki **tepat 1 elemen `<h1>`**. Jika mengganti judul utama di HTML, wajib samakan pula teks `data-i18n` di `assets/js/translations.js`.

| File HTML | `data-i18n` | Teks `<h1>` Saat Ini (Bahasa Indonesia) |
|---|---|---|
| `index.html` | `home.hero.title` | `Ruang hening untuk memperlambat napas dan meredakan lelah.` |
| `pages/tentang.html` | `about.title` | `Ketenangan bukan kemewahan yang bising — ia lahir dari kesederhanaan.` |
| `pages/treatment.html` | `treat.title` | `Pilih perawatan sesuai kebutuhan tubuh dan waktu Anda.` |
| `pages/detail-treatment.html` | `detail.title` | `Pahami manfaat dan alur sebelum memilih jadwal.` |
| `pages/paket.html` | `pkg.title` | `Paket hemat untuk relaksasi pribadi maupun berdua.` |
| `pages/terapis.html` | `ther.title` | `Sentuhan terlatih yang menghormati ritme tubuh Anda.` |
| `pages/fasilitas.html` | `fac.title` | `Dirancang agar setiap perpindahan ruang terasa tenang.` |
| `pages/pengalaman.html` | `exp.title` | `Lima langkah tenang sejak tiba hingga pulang.` |

---

### 7D. `sitemap.xml` & `robots.txt`

#### `sitemap.xml`
- **Lokasi:** `SANTIARA_SPA_WEBSITE/sitemap.xml`
- **Kata kunci `Ctrl+F`:** `GANTI-DOMAIN-FINAL.com`
- **Kode asli (contoh baris awal):**
```xml
<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
  <!-- GANTI https://GANTI-DOMAIN-FINAL.com dengan domain produksi pelanggan -->
  <url>
    <loc>https://GANTI-DOMAIN-FINAL.com/</loc>
    <changefreq>weekly</changefreq>
    <priority>1.0</priority>
  </url>
```
- **Kode pengganti:** ganti seluruh 8 kemunculan `https://GANTI-DOMAIN-FINAL.com` dengan domain produksi HTTPS Anda (tanpa tanda garis miring ganda).
- **Pemeriksaan:** akses `https://domainresmianda.com/sitemap.xml` di browser dan pastikan XML tampil valid.

#### `robots.txt`
- **Lokasi:** `SANTIARA_SPA_WEBSITE/robots.txt`
- **Kata kunci `Ctrl+F`:** `Sitemap:`
- **Kode asli:**
```txt
# GANTI https://GANTI-DOMAIN-FINAL.com dengan domain produksi pelanggan
User-agent: *
Allow: /

Sitemap: https://GANTI-DOMAIN-FINAL.com/sitemap.xml
```
- **Kode pengganti:**
```txt
User-agent: *
Allow: /

Sitemap: https://domainresmianda.com/sitemap.xml
```
- **Pemeriksaan:** akses `https://domainresmianda.com/robots.txt` di browser setelah unggah.

---

## 8. Pemeriksaan Akhir Sebelum Publikasi

1. Jalankan pencarian global (`Ctrl+Shift+F`) untuk memastikan **tidak tersisa** string:
   - `GANTI-DOMAIN-FINAL.com`
   - `6281277008890`
   - `santiaraspa-demo.id`
   - `santiaraspa.demo`
2. Pastikan total file foto di `assets/images/` tetap **12 file WebP**.
3. Uji klik tombol bahasa **ID / EN** di header dan refresh halaman untuk memastikan preferensi tersimpan di `localStorage`.
4. Uji filter kategori di `pages/treatment.html`, pergantian treatment `?item=...` di `pages/detail-treatment.html`, Lightbox galeri di `index.html` dan `pages/fasilitas.html`, accordion FAQ di `index.html#faq`, serta validasi kedua form frontend menuju WhatsApp.
