# Panduan Penggantian Konten, Foto & SEO — Putih Pualam (D047)

Dokumen ini memandu penggantian seluruh data demo, 8 foto lokal, konfigurasi JavaScript dwibahasa, serta tag SEO pada **semua 6 file HTML aktual** di dalam folder `Putih_Pualam_WEBSITE/`. Setiap potongan kode **"Kode HTML asli"** di bawah ini disalin persis (*verbatim*) dari file HTML final agar dapat dicari langsung menggunakan **Ctrl+F** di editor kode (VS Code, Notepad++, dll.).

---

## Daftar Isi

1. [Inventaris 8 Foto Lokal (`assets/images/`)](#1-inventaris-8-foto-lokal-assetsimages)
2. [Penggantian Data Bisnis & Teks Dwibahasa (`assets/js/translations.js`)](#2-penggantian-data-bisnis--teks-dwibahasa-assetsjstranslationsjs)
3. [Penggantian SEO Per File HTML (Verbatim)](#3-penggantian-seo-per-file-html-verbatim)
   - [3.1 `index.html`](#31-indexhtml)
   - [3.2 `pages/tentang.html`](#32-pagestentanghtml)
   - [3.3 `pages/layanan.html`](#33-pageslayananhtml)
   - [3.4 `pages/detail-perawatan.html`](#34-pagesdetail-perawatanhtml)
   - [3.5 `pages/harga.html`](#35-pageshargahtml)
   - [3.6 `pages/pemesanan.html`](#36-pagespemesananhtml)
4. [Penggantian `favicon.svg`, `robots.txt`, dan `sitemap.xml`](#4-penggantian-faviconsvg-robotstxt-dan-sitemapxml)
5. [Penggantian Heading `<h1>` dan Atribut `alt` Gambar](#5-penggantian-heading-h1-dan-atribut-alt-gambar)
6. [Item SEO yang Sengaja Tidak Dipasang](#6-item-seo-yang-sengaja-tidak-dipasang)

---

## 1. Inventaris 8 Foto Lokal (`assets/images/`)

Jumlah total foto di paket ini adalah **tepat 8 file `.jpg` lokal**. Saat mengganti foto, pertahankan **nama file persis** agar seluruh halaman HTML dan `assets/js/translations.js` tidak rusak.

| No | Nama File | Dimensi | Asal Aset | Lokasi Pemakaian Utama |
|---|---|---|---|---|
| 1 | `01-atelier-hero.jpg` | `1376 × 768` | Foto asli | Hero `index.html`, `og:image`/`twitter:image` & JSON-LD `index.html` |
| 2 | `02-folded-linens.jpg` | `1200 × 896` | Foto asli | `pages/tentang.html`, layanan `cuci-kiloan`, `og:image` `pages/harga.html` |
| 3 | `03-washing-machines.jpg` | `1200 × 896` | Foto asli | Galeri `index.html`, `pages/tentang.html`, layanan `linen-rumah`, `og:image` `pages/tentang.html` |
| 4 | `04-steam-ironing.jpg` | `1200 × 896` | Foto asli | Layanan `cuci-satuan`, perawatan `katun-putih`, `og:image` `pages/layanan.html` |
| 5 | `05-dryclean-rack.jpg` | `1200 × 896` | Foto asli | Layanan `dry-clean`, perawatan `jas-wol`, `og:image` `pages/detail-perawatan.html` |
| 6 | `06-shoe-pickup-bag.jpg` | `1200 × 896` | Foto asli | Galeri `index.html`, layanan `perawatan-sepatu`, `og:image` `pages/pemesanan.html` |
| 7 | `07-linen-arch-detail.jpg` | `960 × 720` | **Crop editorial detail dari `01-atelier-hero.jpg`** | Galeri `index.html`, layanan `setrika-uap`, perawatan `sutra-linen` |
| 8 | `08-brush-ceramic-detail.jpg` | `960 × 720` | **Crop editorial detail dari `02-folded-linens.jpg`** | Galeri `index.html`, perawatan `sepatu-kulit` |

> **Keterbukaan aset**: Foto `07-linen-arch-detail.jpg` dan `08-brush-ceramic-detail.jpg` merupakan *crop* detail resolusi `960 × 720` dari foto `01` dan `02` (bukan file foto terpisah). Sebelum publikasi, Anda dapat menggantinya dengan dua foto close-up asli milik bisnis Anda dengan tetap memakai nama file yang sama.

---

## 2. Penggantian Data Bisnis & Teks Dwibahasa (`assets/js/translations.js`)

- **Lokasi file**: `Putih_Pualam_WEBSITE/assets/js/translations.js`
- **Kata kunci pencarian (Ctrl+F)**: `window.PUALAM_CONFIG`
- **Potongan kode asli**:
```js
  window.PUALAM_CONFIG = {
    brandName: 'Putih Pualam',
    domainPlaceholder: 'https://www.putihpualam.example',
    whatsappNumber: '6281288004747',
    phoneDisplay: '+62 812-8800-4747 (Demo)',
    email: 'halo@putihpualam.example',
    address: {
      id: 'Jl. Senopati No. 54, Kebayoran Baru, Jakarta Selatan 12190 (Demo)',
      en: 'Jl. Senopati No. 54, Kebayoran Baru, South Jakarta 12190 (Demo)',
    },
    hours: {
      id: 'Setiap hari, 07.30 – 20.00 WIB (Demo)',
      en: 'Daily, 07:30 – 20:00 WIB (Demo)',
    },
    social: {
      instagram: '@putihpualam.demo',
      tiktok: '@putihpualam.demo',
    },
    storageKey: 'putih_pualam_lang',
  };
```
- **Yang boleh diubah**: Nilai teks di dalam tanda kutip (`brandName`, `domainPlaceholder`, `whatsappNumber` tanpa tanda `+` atau spasi, `phoneDisplay`, `email`, `address`, `hours`, `social`). Anda juga dapat mengganti data array `window.PUALAM_SERVICES`, `window.PUALAM_CARE_GUIDES`, `window.PUALAM_PRICES`, serta kamus `id` & `en` di dalam `window.PUALAM_TRANSLATIONS` (termasuk `meta` title & description tiap halaman).
- **Yang tidak boleh diubah**: Nama properti objek (`brandName`, `whatsappNumber`, `id`, `en`, `cat`, `code`, `img`), struktur tanda kurung kurawal `{}` / kurung siku `[]`, dan koma pemisah.
- **Catatan penting**: Pada `assets/js/translations.js`, jangan menghapus salah satu kunci bahasa (`id` atau `en`) agar fitur ganti bahasa `ID | EN` tetap seimbang.

---

## 3. Penggantian SEO Per File HTML (Verbatim)

> Ganti placeholder `[NAMA_BISNIS]`, `[DOMAIN_ANDA]` (tanpa garis miring di akhir, mis. `https://laundryanda.co.id`), `[TELP_INTL]` (mis. `+62-811-1234-5678`), `[EMAIL_BISNIS]`, `[ALAMAT_JALAN]`, `[KOTA]`, dan `[KODE_POS]` sesuai identitas usaha asli Anda.

---

### 3.1 `index.html`

- **Lokasi file**: `Putih_Pualam_WEBSITE/index.html`

#### A. Title, Meta Description, Robots & Canonical
- **Kata kunci pencarian (Ctrl+F)**: `<title>Putih Pualam — Atelir Laundry`
- **Posisi pemasangan**: Di dalam blok `<head> ... </head>`, tepat setelah tag `<meta name="viewport" ... />`.
- **Kode HTML asli**:
```html
    <title>Putih Pualam — Atelir Laundry &amp; Perawatan Pakaian Tenang</title>
    <meta
      name="description"
      content="Putih Pualam menawarkan cuci kiloan terpisah, perawatan satuan, dry clean halus, setrika uap, pembersihan sepatu, dan antar-jemput pakaian area Jakarta Selatan (demo)."
    />
    <meta name="robots" content="index, follow" />
    <link rel="canonical" href="https://www.putihpualam.example/index.html" />
```
- **Kode HTML pengganti**:
```html
    <title>[NAMA_BISNIS] — Layanan Laundry &amp; Perawatan Pakaian [KOTA]</title>
    <meta
      name="description"
      content="[NAMA_BISNIS] melayani cuci kiloan terpisah, satuan, dry clean, setrika uap, cuci sepatu, dan antar-jemput pakaian di [KOTA]."
    />
    <meta name="robots" content="index, follow" />
    <link rel="canonical" href="https://[DOMAIN_ANDA]/index.html" />
```
- **Boleh diubah**: Teks di dalam `<title>`, nilai `content="..."` pada `description`, serta URL pada `href="..."` `canonical`.
- **Tidak boleh diubah**: Nama tag `<title>`, `<meta>`, `<link>`, atribut `name="description"`, `name="robots"`, `rel="canonical"`. Ubah `index, follow` menjadi `noindex, nofollow` hanya saat situs masih tahap uji coba privat.
- **Pemeriksaan**: Buka `index.html` di browser, cek judul tab browser sudah berubah, lalu klik kanan → *View Page Source* dan pastikan tidak ada kata `putihpualam.example` atau `(demo)`.

#### B. Open Graph & Twitter Card
- **Kata kunci pencarian (Ctrl+F)**: `property="og:site_name"`
- **Posisi pemasangan**: Di dalam `<head>`, tepat setelah `<link rel="canonical" ... />`.
- **Kode HTML asli**:
```html
    <meta property="og:site_name" content="Putih Pualam" />
    <meta property="og:type" content="website" />
    <meta property="og:locale" content="id_ID" />
    <meta property="og:title" content="Putih Pualam — Atelir Laundry &amp; Perawatan Pakaian Tenang" />
    <meta
      property="og:description"
      content="Layanan cuci kiloan terpisah, setrika uap presisi, dry clean lembut, dan antar-jemput terjadwal di kawasan Senopati (demo)."
    />
    <meta property="og:url" content="https://www.putihpualam.example/index.html" />
    <meta property="og:image" content="https://www.putihpualam.example/assets/images/01-atelier-hero.jpg" />
    <meta name="twitter:card" content="summary_large_image" />
    <meta name="twitter:title" content="Putih Pualam — Atelir Laundry &amp; Perawatan Pakaian Tenang" />
    <meta
      name="twitter:description"
      content="Layanan cuci kiloan terpisah, setrika uap presisi, dry clean lembut, dan antar-jemput terjadwal di kawasan Senopati (demo)."
    />
    <meta name="twitter:image" content="https://www.putihpualam.example/assets/images/01-atelier-hero.jpg" />
```
- **Kode HTML pengganti**:
```html
    <meta property="og:site_name" content="[NAMA_BISNIS]" />
    <meta property="og:type" content="website" />
    <meta property="og:locale" content="id_ID" />
    <meta property="og:title" content="[NAMA_BISNIS] — Layanan Laundry &amp; Perawatan Pakaian [KOTA]" />
    <meta
      property="og:description"
      content="Layanan cuci kiloan terpisah, setrika uap presisi, dry clean lembut, dan antar-jemput terjadwal di [KOTA]."
    />
    <meta property="og:url" content="https://[DOMAIN_ANDA]/index.html" />
    <meta property="og:image" content="https://[DOMAIN_ANDA]/assets/images/01-atelier-hero.jpg" />
    <meta name="twitter:card" content="summary_large_image" />
    <meta name="twitter:title" content="[NAMA_BISNIS] — Layanan Laundry &amp; Perawatan Pakaian [KOTA]" />
    <meta
      name="twitter:description"
      content="Layanan cuci kiloan terpisah, setrika uap presisi, dry clean lembut, dan antar-jemput terjadwal di [KOTA]."
    />
    <meta name="twitter:image" content="https://[DOMAIN_ANDA]/assets/images/01-atelier-hero.jpg" />
```
- **Boleh diubah**: Nilai `content="..."` untuk `og:site_name`, `og:title`, `og:description`, `og:url`, `og:image`, `twitter:title`, `twitter:description`, `twitter:image`.
- **Tidak boleh diubah**: Nilai `og:type="website"`, `og:locale="id_ID"`, `twitter:card="summary_large_image"`, dan format URL absolut `https://...`.
- **Pemeriksaan**: Setelah online, uji tautan di WhatsApp / Facebook Sharing Debugger agar gambar `01-atelier-hero.jpg` dan deskripsi baru muncul.

#### C. Favicon
- **Kata kunci pencarian (Ctrl+F)**: `rel="icon"`
- **Posisi pemasangan**: Di dalam `<head>`, tepat sebelum `<link rel="preconnect" ...>`.
- **Kode HTML asli**:
```html
    <link rel="icon" type="image/svg+xml" href="favicon.svg" />
```
- **Kode HTML pengganti** (bila ingin memakai PNG 32×32/64×64 sendiri, simpan di root lalu ubah `type` dan `href`):
```html
    <link rel="icon" type="image/svg+xml" href="favicon.svg" />
```
- **Boleh diubah**: Isi file `favicon.svg` atau ganti ke `type="image/png" href="favicon.png"`.
- **Tidak boleh diubah**: Atribut `rel="icon"`.
- **Pemeriksaan**: Muat ulang paksa (*Ctrl+Shift+R*) dan pastikan ikon kecil muncul di tab browser.

#### D. Data Terstruktur JSON-LD (`DryCleaningOrLaundry`)
- **Kata kunci pencarian (Ctrl+F)**: `application/ld+json`
- **Posisi pemasangan**: Di bagian paling bawah `<head>`, tepat sebelum `</head>`.
- **Kode HTML asli**:
```html
    <script type="application/ld+json">
      {
        "@context": "https://schema.org",
        "@type": "DryCleaningOrLaundry",
        "name": "Putih Pualam",
        "url": "https://www.putihpualam.example/",
        "image": "https://www.putihpualam.example/assets/images/01-atelier-hero.jpg",
        "telephone": "+62-812-8800-4747",
        "email": "halo@putihpualam.example",
        "address": {
          "@type": "PostalAddress",
          "streetAddress": "Jl. Senopati No. 54, Kebayoran Baru",
          "addressLocality": "Jakarta Selatan",
          "postalCode": "12190",
          "addressCountry": "ID"
        },
        "openingHours": "Mo-Su 07:30-20:00"
      }
    </script>
```
- **Kode HTML pengganti**:
```html
    <script type="application/ld+json">
      {
        "@context": "https://schema.org",
        "@type": "DryCleaningOrLaundry",
        "name": "[NAMA_BISNIS]",
        "url": "https://[DOMAIN_ANDA]/",
        "image": "https://[DOMAIN_ANDA]/assets/images/01-atelier-hero.jpg",
        "telephone": "[TELP_INTL]",
        "email": "[EMAIL_BISNIS]",
        "address": {
          "@type": "PostalAddress",
          "streetAddress": "[ALAMAT_JALAN]",
          "addressLocality": "[KOTA]",
          "postalCode": "[KODE_POS]",
          "addressCountry": "ID"
        },
        "openingHours": "Mo-Su 08:00-20:00"
      }
    </script>
```
- **Boleh diubah**: Nilai teks di sebelah kanan titik dua (`name`, `url`, `image`, `telephone`, `email`, `streetAddress`, `addressLocality`, `postalCode`, `openingHours`).
- **Tidak boleh diubah**: `@context`, `@type` (`DryCleaningOrLaundry` dan `PostalAddress`), nama properti JSON, tanda kutip ganda `"..."`, dan koma antar baris (tidak boleh ada koma di baris terakhir).
- **Pemeriksaan**: Tempel isi blok JSON (tanpa tag `<script>`) ke *Google Rich Results Test* atau validator JSON dan pastikan tidak ada error sintaks.

---

### 3.2 `pages/tentang.html`

- **Lokasi file**: `Putih_Pualam_WEBSITE/pages/tentang.html`
- **Kata kunci pencarian (Ctrl+F)**: `<title>Tentang Laundry`
- **Posisi pemasangan**: Di dalam `<head>`, tepat setelah `<meta name="viewport" ... />`.
- **Kode HTML asli**:
```html
    <title>Tentang Laundry &amp; Standar Kebersihan — Putih Pualam</title>
    <meta
      name="description"
      content="Mengenal filosofi perawatan serat, alur pencucian terpisah per pelanggan, standar higienis, dan komitmen layanan Putih Pualam."
    />
    <meta name="robots" content="index, follow" />
    <link rel="canonical" href="https://www.putihpualam.example/pages/tentang.html" />
    <meta property="og:site_name" content="Putih Pualam" />
    <meta property="og:type" content="website" />
    <meta property="og:locale" content="id_ID" />
    <meta property="og:title" content="Tentang Laundry &amp; Standar Kebersihan — Putih Pualam" />
    <meta
      property="og:description"
      content="Profil usaha, disiplin kerja tiga tahap, standar kebersihan tabung, dan komitmen layanan Putih Pualam."
    />
    <meta property="og:url" content="https://www.putihpualam.example/pages/tentang.html" />
    <meta property="og:image" content="https://www.putihpualam.example/assets/images/03-washing-machines.jpg" />
    <meta name="twitter:card" content="summary_large_image" />
    <meta name="twitter:title" content="Tentang Laundry — Putih Pualam" />
    <meta
      name="twitter:description"
      content="Profil usaha, disiplin kerja tiga tahap, standar kebersihan tabung, dan komitmen layanan Putih Pualam."
    />
    <meta name="twitter:image" content="https://www.putihpualam.example/assets/images/03-washing-machines.jpg" />
    <link rel="icon" type="image/svg+xml" href="../favicon.svg" />
```
- **Kode HTML pengganti**:
```html
    <title>Tentang Kami &amp; Standar Kebersihan — [NAMA_BISNIS]</title>
    <meta
      name="description"
      content="Mengenal profil usaha, alur pencucian terpisah per pelanggan, standar higienis, dan komitmen layanan [NAMA_BISNIS]."
    />
    <meta name="robots" content="index, follow" />
    <link rel="canonical" href="https://[DOMAIN_ANDA]/pages/tentang.html" />
    <meta property="og:site_name" content="[NAMA_BISNIS]" />
    <meta property="og:type" content="website" />
    <meta property="og:locale" content="id_ID" />
    <meta property="og:title" content="Tentang Kami &amp; Standar Kebersihan — [NAMA_BISNIS]" />
    <meta
      property="og:description"
      content="Profil usaha, disiplin kerja tiga tahap, standar kebersihan tabung, dan komitmen layanan [NAMA_BISNIS]."
    />
    <meta property="og:url" content="https://[DOMAIN_ANDA]/pages/tentang.html" />
    <meta property="og:image" content="https://[DOMAIN_ANDA]/assets/images/03-washing-machines.jpg" />
    <meta name="twitter:card" content="summary_large_image" />
    <meta name="twitter:title" content="Tentang Kami — [NAMA_BISNIS]" />
    <meta
      name="twitter:description"
      content="Profil usaha, disiplin kerja tiga tahap, standar kebersihan tabung, dan komitmen layanan [NAMA_BISNIS]."
    />
    <meta name="twitter:image" content="https://[DOMAIN_ANDA]/assets/images/03-washing-machines.jpg" />
    <link rel="icon" type="image/svg+xml" href="../favicon.svg" />
```
- **Boleh diubah**: Isi `<title>`, `description`, `og:site_name`, `og:title`, `og:description`, `og:url`, `og:image`, `twitter:title`, `twitter:description`, `twitter:image`, dan `canonical`.
- **Tidak boleh diubah**: Path relatif `../favicon.svg` (karena file berada di subfolder `pages/`), `og:type`, `og:locale`, dan `twitter:card`.
- **Pemeriksaan**: Buka `pages/tentang.html`, pastikan judul tab berubah dan cek *View Page Source* tidak lagi berisi `putihpualam.example`.

---

### 3.3 `pages/layanan.html`

- **Lokasi file**: `Putih_Pualam_WEBSITE/pages/layanan.html`
- **Kata kunci pencarian (Ctrl+F)**: `<title>Daftar Layanan Laundry`
- **Posisi pemasangan**: Di dalam `<head>`, tepat setelah `<meta name="viewport" ... />`.
- **Kode HTML asli**:
```html
    <title>Daftar Layanan Laundry &amp; Dry Clean — Putih Pualam</title>
    <meta
      name="description"
      content="Pilihan lengkap layanan cuci kiloan, satuan, dry clean halus, setrika uap, pembersihan sepatu, serta pencucian sprei dan bedcover Putih Pualam."
    />
    <meta name="robots" content="index, follow" />
    <link rel="canonical" href="https://www.putihpualam.example/pages/layanan.html" />
    <meta property="og:site_name" content="Putih Pualam" />
    <meta property="og:type" content="website" />
    <meta property="og:locale" content="id_ID" />
    <meta property="og:title" content="Daftar Layanan Laundry &amp; Dry Clean — Putih Pualam" />
    <meta
      property="og:description"
      content="Temukan layanan cuci kiloan, satuan, dry clean, setrika uap, sepatu, dan linen rumah tangga Putih Pualam."
    />
    <meta property="og:url" content="https://www.putihpualam.example/pages/layanan.html" />
    <meta property="og:image" content="https://www.putihpualam.example/assets/images/04-steam-ironing.jpg" />
    <meta name="twitter:card" content="summary_large_image" />
    <meta name="twitter:title" content="Daftar Layanan — Putih Pualam" />
    <meta
      name="twitter:description"
      content="Temukan layanan cuci kiloan, satuan, dry clean, setrika uap, sepatu, dan linen rumah tangga Putih Pualam."
    />
    <meta name="twitter:image" content="https://www.putihpualam.example/assets/images/04-steam-ironing.jpg" />
    <link rel="icon" type="image/svg+xml" href="../favicon.svg" />
```
- **Kode HTML pengganti**:
```html
    <title>Daftar Layanan Laundry &amp; Dry Clean — [NAMA_BISNIS]</title>
    <meta
      name="description"
      content="Pilihan lengkap layanan cuci kiloan, satuan, dry clean halus, setrika uap, pembersihan sepatu, serta pencucian sprei dan bedcover [NAMA_BISNIS]."
    />
    <meta name="robots" content="index, follow" />
    <link rel="canonical" href="https://[DOMAIN_ANDA]/pages/layanan.html" />
    <meta property="og:site_name" content="[NAMA_BISNIS]" />
    <meta property="og:type" content="website" />
    <meta property="og:locale" content="id_ID" />
    <meta property="og:title" content="Daftar Layanan Laundry &amp; Dry Clean — [NAMA_BISNIS]" />
    <meta
      property="og:description"
      content="Temukan layanan cuci kiloan, satuan, dry clean, setrika uap, sepatu, dan linen rumah tangga [NAMA_BISNIS]."
    />
    <meta property="og:url" content="https://[DOMAIN_ANDA]/pages/layanan.html" />
    <meta property="og:image" content="https://[DOMAIN_ANDA]/assets/images/04-steam-ironing.jpg" />
    <meta name="twitter:card" content="summary_large_image" />
    <meta name="twitter:title" content="Daftar Layanan — [NAMA_BISNIS]" />
    <meta
      name="twitter:description"
      content="Temukan layanan cuci kiloan, satuan, dry clean, setrika uap, sepatu, dan linen rumah tangga [NAMA_BISNIS]."
    />
    <meta name="twitter:image" content="https://[DOMAIN_ANDA]/assets/images/04-steam-ironing.jpg" />
    <link rel="icon" type="image/svg+xml" href="../favicon.svg" />
```
- **Boleh diubah**: Seluruh teks merek, deskripsi, dan domain absolut.
- **Tidak boleh diubah**: Path `../favicon.svg`, atribut `property`, `name`, `rel`, serta tag `<body data-page="layanan" data-root-prefix="../">` di bawah `</head>`.
- **Pemeriksaan**: Buka `pages/layanan.html`, pastikan filter kategori tetap bekerja dan judul tab menampilkan nama bisnis Anda.

---

### 3.4 `pages/detail-perawatan.html`

- **Lokasi file**: `Putih_Pualam_WEBSITE/pages/detail-perawatan.html`
- **Kata kunci pencarian (Ctrl+F)**: `<title>Detail Perawatan Bahan`
- **Posisi pemasangan**: Di dalam `<head>`, tepat setelah `<meta name="viewport" ... />`.
- **Kode HTML asli**:
```html
    <title>Detail Perawatan Bahan &amp; Kain — Putih Pualam</title>
    <meta
      name="description"
      content="Panduan metode perawatan kain sutra, linen, jas wol, katun putih, dan sepatu kulit lengkap dengan estimasi waktu proses dan ketentuan khusus."
    />
    <meta name="robots" content="index, follow" />
    <link rel="canonical" href="https://www.putihpualam.example/pages/detail-perawatan.html" />
    <meta property="og:site_name" content="Putih Pualam" />
    <meta property="og:type" content="website" />
    <meta property="og:locale" content="id_ID" />
    <meta property="og:title" content="Detail Perawatan Bahan &amp; Kain — Putih Pualam" />
    <meta
      property="og:description"
      content="Pelajari suhu cuci, mode perawatan, estimasi proses, dan ketentuan khusus untuk berbagai jenis bahan di Putih Pualam."
    />
    <meta property="og:url" content="https://www.putihpualam.example/pages/detail-perawatan.html" />
    <meta property="og:image" content="https://www.putihpualam.example/assets/images/05-dryclean-rack.jpg" />
    <meta name="twitter:card" content="summary_large_image" />
    <meta name="twitter:title" content="Detail Perawatan Bahan — Putih Pualam" />
    <meta
      name="twitter:description"
      content="Pelajari suhu cuci, mode perawatan, estimasi proses, dan ketentuan khusus untuk berbagai jenis bahan di Putih Pualam."
    />
    <meta name="twitter:image" content="https://www.putihpualam.example/assets/images/05-dryclean-rack.jpg" />
    <link rel="icon" type="image/svg+xml" href="../favicon.svg" />
```
- **Kode HTML pengganti**:
```html
    <title>Detail Perawatan Bahan &amp; Kain — [NAMA_BISNIS]</title>
    <meta
      name="description"
      content="Panduan metode perawatan kain sutra, linen, jas wol, katun putih, dan sepatu kulit lengkap dengan estimasi waktu proses dan ketentuan khusus di [NAMA_BISNIS]."
    />
    <meta name="robots" content="index, follow" />
    <link rel="canonical" href="https://[DOMAIN_ANDA]/pages/detail-perawatan.html" />
    <meta property="og:site_name" content="[NAMA_BISNIS]" />
    <meta property="og:type" content="website" />
    <meta property="og:locale" content="id_ID" />
    <meta property="og:title" content="Detail Perawatan Bahan &amp; Kain — [NAMA_BISNIS]" />
    <meta
      property="og:description"
      content="Pelajari suhu cuci, mode perawatan, estimasi proses, dan ketentuan khusus untuk berbagai jenis bahan di [NAMA_BISNIS]."
    />
    <meta property="og:url" content="https://[DOMAIN_ANDA]/pages/detail-perawatan.html" />
    <meta property="og:image" content="https://[DOMAIN_ANDA]/assets/images/05-dryclean-rack.jpg" />
    <meta name="twitter:card" content="summary_large_image" />
    <meta name="twitter:title" content="Detail Perawatan Bahan — [NAMA_BISNIS]" />
    <meta
      name="twitter:description"
      content="Pelajari suhu cuci, mode perawatan, estimasi proses, dan ketentuan khusus untuk berbagai jenis bahan di [NAMA_BISNIS]."
    />
    <meta name="twitter:image" content="https://[DOMAIN_ANDA]/assets/images/05-dryclean-rack.jpg" />
    <link rel="icon" type="image/svg+xml" href="../favicon.svg" />
```
- **Boleh diubah**: Isi teks `<title>`, `description`, dan nilai URL/nama merek Open Graph & Twitter.
- **Tidak boleh diubah**: Path `../favicon.svg`, atribut `property`/`name`/`rel`, dan `data-page="detail"`.
- **Pemeriksaan**: Buka `pages/detail-perawatan.html?fabric=jas-wol` dan pastikan tab "Jas, Blazer & Wol" terbuka otomatis serta metadata sesuai domain Anda.

---

### 3.5 `pages/harga.html`

- **Lokasi file**: `Putih_Pualam_WEBSITE/pages/harga.html`
- **Kata kunci pencarian (Ctrl+F)**: `<title>Daftar Harga Laundry`
- **Posisi pemasangan**: Di dalam `<head>`, tepat setelah `<meta name="viewport" ... />`.
- **Kode HTML asli**:
```html
    <title>Daftar Harga Laundry &amp; Tarif Layanan — Putih Pualam</title>
    <meta
      name="description"
      content="Daftar harga demo transparan per kilogram dan per item untuk cuci kiloan, satuan, dry clean, sepatu, dan linen rumah tangga."
    />
    <meta name="robots" content="index, follow" />
    <link rel="canonical" href="https://www.putihpualam.example/pages/harga.html" />
    <meta property="og:site_name" content="Putih Pualam" />
    <meta property="og:type" content="website" />
    <meta property="og:locale" content="id_ID" />
    <meta property="og:title" content="Daftar Harga Laundry &amp; Tarif Layanan — Putih Pualam" />
    <meta
      property="og:description"
      content="Lihat tarif kiloan, satuan, dry clean, sepatu, dan linen rumah tangga serta ketentuan minimum order Putih Pualam (demo)."
    />
    <meta property="og:url" content="https://www.putihpualam.example/pages/harga.html" />
    <meta property="og:image" content="https://www.putihpualam.example/assets/images/02-folded-linens.jpg" />
    <meta name="twitter:card" content="summary_large_image" />
    <meta name="twitter:title" content="Daftar Harga Laundry — Putih Pualam" />
    <meta
      name="twitter:description"
      content="Lihat tarif kiloan, satuan, dry clean, sepatu, dan linen rumah tangga serta ketentuan minimum order Putih Pualam (demo)."
    />
    <meta name="twitter:image" content="https://www.putihpualam.example/assets/images/02-folded-linens.jpg" />
    <link rel="icon" type="image/svg+xml" href="../favicon.svg" />
```
- **Kode HTML pengganti**:
```html
    <title>Daftar Harga Laundry &amp; Tarif Layanan — [NAMA_BISNIS]</title>
    <meta
      name="description"
      content="Daftar harga transparan per kilogram dan per item untuk cuci kiloan, satuan, dry clean, sepatu, dan linen rumah tangga di [NAMA_BISNIS]."
    />
    <meta name="robots" content="index, follow" />
    <link rel="canonical" href="https://[DOMAIN_ANDA]/pages/harga.html" />
    <meta property="og:site_name" content="[NAMA_BISNIS]" />
    <meta property="og:type" content="website" />
    <meta property="og:locale" content="id_ID" />
    <meta property="og:title" content="Daftar Harga Laundry &amp; Tarif Layanan — [NAMA_BISNIS]" />
    <meta
      property="og:description"
      content="Lihat tarif kiloan, satuan, dry clean, sepatu, dan linen rumah tangga serta ketentuan minimum order [NAMA_BISNIS]."
    />
    <meta property="og:url" content="https://[DOMAIN_ANDA]/pages/harga.html" />
    <meta property="og:image" content="https://[DOMAIN_ANDA]/assets/images/02-folded-linens.jpg" />
    <meta name="twitter:card" content="summary_large_image" />
    <meta name="twitter:title" content="Daftar Harga Laundry — [NAMA_BISNIS]" />
    <meta
      name="twitter:description"
      content="Lihat tarif kiloan, satuan, dry clean, sepatu, dan linen rumah tangga serta ketentuan minimum order [NAMA_BISNIS]."
    />
    <meta name="twitter:image" content="https://[DOMAIN_ANDA]/assets/images/02-folded-linens.jpg" />
    <link rel="icon" type="image/svg+xml" href="../favicon.svg" />
```
- **Boleh diubah**: Seluruh teks merek, deskripsi (hapus kata `demo`), serta URL absolut domain.
- **Tidak boleh diubah**: Path `../favicon.svg`, atribut `property`/`name`/`rel`, dan `data-page="harga"`.
- **Pemeriksaan**: Buka `pages/harga.html`, uji perpindahan 3 tab tabel tarif, dan periksa teks di tab browser.

---

### 3.6 `pages/pemesanan.html`

- **Lokasi file**: `Putih_Pualam_WEBSITE/pages/pemesanan.html`

#### A. Meta SEO, Open Graph, Twitter Card & Favicon
- **Kata kunci pencarian (Ctrl+F)**: `<title>Alur Pemesanan, Pickup`
- **Posisi pemasangan**: Di dalam `<head>`, tepat setelah `<meta name="viewport" ... />`.
- **Kode HTML asli**:
```html
    <title>Alur Pemesanan, Pickup &amp; Kontak — Putih Pualam</title>
    <meta
      name="description"
      content="Pelajari alur drop-off dan pickup pakaian 6 langkah, isi simulasi permintaan jemput WhatsApp, serta lihat lokasi galeri Putih Pualam."
    />
    <meta name="robots" content="index, follow" />
    <link rel="canonical" href="https://www.putihpualam.example/pages/pemesanan.html" />
    <meta property="og:site_name" content="Putih Pualam" />
    <meta property="og:type" content="website" />
    <meta property="og:locale" content="id_ID" />
    <meta property="og:title" content="Alur Pemesanan, Pickup &amp; Kontak — Putih Pualam" />
    <meta
      property="og:description"
      content="Alur 6 langkah drop-off hingga pengambilan, simulasi permintaan jemput WhatsApp, peta lokasi, dan kontak Putih Pualam."
    />
    <meta property="og:url" content="https://www.putihpualam.example/pages/pemesanan.html" />
    <meta property="og:image" content="https://www.putihpualam.example/assets/images/06-shoe-pickup-bag.jpg" />
    <meta name="twitter:card" content="summary_large_image" />
    <meta name="twitter:title" content="Alur Pemesanan &amp; Kontak — Putih Pualam" />
    <meta
      name="twitter:description"
      content="Alur 6 langkah drop-off hingga pengambilan, simulasi permintaan jemput WhatsApp, peta lokasi, dan kontak Putih Pualam."
    />
    <meta name="twitter:image" content="https://www.putihpualam.example/assets/images/06-shoe-pickup-bag.jpg" />
    <link rel="icon" type="image/svg+xml" href="../favicon.svg" />
```
- **Kode HTML pengganti**:
```html
    <title>Alur Pemesanan, Pickup &amp; Kontak — [NAMA_BISNIS]</title>
    <meta
      name="description"
      content="Pelajari alur drop-off dan pickup pakaian 6 langkah, ajukan permintaan jemput via WhatsApp, serta lihat lokasi dan kontak [NAMA_BISNIS]."
    />
    <meta name="robots" content="index, follow" />
    <link rel="canonical" href="https://[DOMAIN_ANDA]/pages/pemesanan.html" />
    <meta property="og:site_name" content="[NAMA_BISNIS]" />
    <meta property="og:type" content="website" />
    <meta property="og:locale" content="id_ID" />
    <meta property="og:title" content="Alur Pemesanan, Pickup &amp; Kontak — [NAMA_BISNIS]" />
    <meta
      property="og:description"
      content="Alur 6 langkah drop-off hingga pengambilan, formulir permintaan jemput WhatsApp, peta lokasi, dan kontak [NAMA_BISNIS]."
    />
    <meta property="og:url" content="https://[DOMAIN_ANDA]/pages/pemesanan.html" />
    <meta property="og:image" content="https://[DOMAIN_ANDA]/assets/images/06-shoe-pickup-bag.jpg" />
    <meta name="twitter:card" content="summary_large_image" />
    <meta name="twitter:title" content="Alur Pemesanan &amp; Kontak — [NAMA_BISNIS]" />
    <meta
      name="twitter:description"
      content="Alur 6 langkah drop-off hingga pengambilan, formulir permintaan jemput WhatsApp, peta lokasi, dan kontak [NAMA_BISNIS]."
    />
    <meta name="twitter:image" content="https://[DOMAIN_ANDA]/assets/images/06-shoe-pickup-bag.jpg" />
    <link rel="icon" type="image/svg+xml" href="../favicon.svg" />
```
- **Boleh diubah**: Isi teks merek, deskripsi, dan domain absolut.
- **Tidak boleh diubah**: Path `../favicon.svg`, atribut `property`/`name`/`rel`, dan `data-page="pemesanan"`.
- **Pemeriksaan**: Buka `pages/pemesanan.html`, cek judul tab dan *View Page Source*.

#### B. Embed Peta Lokasi OpenStreetMap
- **Kata kunci pencarian (Ctrl+F)**: `openstreetmap.org/export/embed.html`
- **Posisi pemasangan**: Di dalam `<div class="map-shell">` pada bagian `#main-content`.
- **Kode HTML asli**:
```html
              <iframe
                title="Peta Lokasi Atelir Putih Pualam (Demo)"
                src="https://www.openstreetmap.org/export/embed.html?bbox=106.8010%2C-6.2350%2C106.8170%2C-6.2230&amp;layer=mapnik&amp;marker=-6.2290%2C106.8090"
                loading="lazy"
                referrerpolicy="no-referrer-when-downgrade"
              ></iframe>
```
- **Kode HTML pengganti** (ganti `bbox` dan `marker` dengan koordinat resmi dari OpenStreetMap → Share → HTML):
```html
              <iframe
                title="Peta Lokasi [NAMA_BISNIS]"
                src="https://www.openstreetmap.org/export/embed.html?bbox=[LON_MIN]%2C[LAT_MIN]%2C[LON_MAX]%2C[LAT_MAX]&amp;layer=mapnik&amp;marker=[LAT]%2C[LON]"
                loading="lazy"
                referrerpolicy="no-referrer-when-downgrade"
              ></iframe>
```
- **Boleh diubah**: Nilai `title="..."` dan parameter `src="..."`. (Boleh juga diganti dengan embed `<iframe>` dari Google Maps → Bagikan → Sematkan peta.)
- **Tidak boleh diubah**: Tag pembungkus `<div class="map-shell">...</div>` serta atribut `loading="lazy"` dan `referrerpolicy="no-referrer-when-downgrade"`.
- **Pemeriksaan**: Buka `pages/pemesanan.html` dan pastikan pin peta menunjuk alamat usaha yang benar.

---

## 4. Penggantian `favicon.svg`, `robots.txt`, dan `sitemap.xml`

1. **`robots.txt`** (root folder):
   - **Ctrl+F**: `Sitemap:`
   - **Asli**: `Sitemap: https://www.putihpualam.example/sitemap.xml`
   - **Pengganti**: `Sitemap: https://[DOMAIN_ANDA]/sitemap.xml`
2. **`sitemap.xml`** (root folder):
   - **Ctrl+F**: `https://www.putihpualam.example`
   - Ganti **seluruh 6 entri `<loc>`** dengan domain final Anda tanpa mengubah nama file `.html`.
3. **`favicon.svg`** (root folder):
   - Edit teks monogram `pp` di dalam `<text>pp</text>` atau ganti dengan file logo vektor Anda sendiri.

---

## 5. Penggantian Heading `<h1>` dan Atribut `alt` Gambar

> **Perhatian**: Karena seluruh `<h1>` memakai atribut `data-i18n`, jika Anda hanya mengubah teks di HTML, teks tersebut akan tertimpa kembali oleh `assets/js/translations.js` saat halaman dimuat. Ubah **keduanya** (HTML bawaan dan kunci `id` di `translations.js`).

| File HTML | Kata kunci `Ctrl+F` | Kunci di `translations.js` |
|---|---|---|
| `index.html` | `data-i18n="home.title"` | `home.title` |
| `pages/tentang.html` | `data-i18n="about.title"` | `about.title` |
| `pages/layanan.html` | `data-i18n="services.title"` | `services.title` |
| `pages/detail-perawatan.html` | `data-i18n="care.title"` | `care.title` |
| `pages/harga.html` | `data-i18n="price.title"` | `price.title` |
| `pages/pemesanan.html` | `data-i18n="order.title"` | `order.title` |

Untuk teks `alt` gambar statis (yang tertulis langsung di HTML), cari `alt="` di:
- `index.html`: `01-atelier-hero.jpg`, `07-linen-arch-detail.jpg`, `03-washing-machines.jpg`, `08-brush-ceramic-detail.jpg`, `06-shoe-pickup-bag.jpg`
- `pages/tentang.html`: `03-washing-machines.jpg`, `02-folded-linens.jpg`

Sedangkan `alt` gambar dinamis pada kartu layanan (`pages/layanan.html` & `index.html`) dan detail bahan (`pages/detail-perawatan.html`) diatur di properti `alt: { id: '...', en: '...' }` dalam `assets/js/translations.js`.

---

## 6. Item SEO yang Sengaja Tidak Dipasang

- **`<meta name="keywords">`**: tidak dipakai karena mesin pencari modern (Google) tidak lagi menggunakannya sebagai sinyal peringkat.
- **`hreflang` (`rel="alternate" hreflang="..."`)**: tidak dipasang karena versi `ID` dan `EN` berada pada satu URL yang sama melalui *toggle* sisi browser (`localStorage`), bukan URL terpisah per bahasa.
- **Schema `AggregateRating` / `Review`**: tidak dipasang agar tidak mengarang angka ulasan atau rating fiktif pada situs demo.
