# Panduan Penggantian Konten, Produk, Aset & SEO — Kolektif Rupa (D045)

Panduan ini mengikuti struktur aktual di folder `KOLEKTIF_RUPA_WEBSITE/`. Gunakan `Ctrl+F` pada editor teks untuk menemukan setiap bagian dengan cepat.

---

## 1. Identitas & Branding

| Elemen | Status | Lokasi File Aktual | Penanda Pencarian (`Ctrl+F`) | Nilai Saat Ini (Demo) | Cara Mengganti |
|---|---|---|---|---|---|
| Nama Brand & Monogram | WAJIB DIGANTI | Semua 6 file `.html` | `class="brand-name"` / `class="brand-monogram"` | `Kolektif Rupa` / `KR` | Ganti sama persis pada header dan footer di ke-6 halaman. |
| Favicon SVG | WAJIB DIGANTI | `favicon.svg` | `<svg` | Stempel `KR` plum & soft rose | Pertahankan nama file `favicon.svg` dan rasio persegi `64x64`. |
| Palet Warna | OPSIONAL | `assets/css/style.css` | `:root {` | Plum `#3d1f30`, Soft Rose `#eddcd7`, Charcoal `#282224` | Sesuaikan kode warna CSS dengan tetap menjaga kontras teks. |
| Font Display & Body | OPSIONAL | Semua 6 `.html` & `assets/css/style.css` | `Barlow+Condensed` / `--font-display` | `Barlow Condensed` + `DM Sans` | Bila mengganti font, perbarui `<link>` Google Fonts di semua HTML dan variabel CSS. |
| Banner Promo Atas | WAJIB DIGANTI | `index.html` & `assets/js/translations.js` | `common.bannerText` | Promo koleksi musiman 10% (demo) | Perbarui teks atau hapus blok `.studio-banner` bila tidak ada promo. |

---

## 2. Konten Khusus Katalog Produk

| Elemen | Status | Lokasi File Aktual | Penanda Pencarian (`Ctrl+F`) | Catatan Penggantian |
|---|---|---|---|---|
| 6 Produk Katalog & Harga | WAJIB DIGANTI | `index.html`, `pages/katalog-produk.html`, `assets/js/translations.js` | `home.p1Sku` s.d. `katalog.p6Price` | Ubah kode SKU, kategori, status, nama, dan harga indikatif secara seragam di HTML & `translations.js` (`id`/`en`). |
| Daftar Kategori & Link Filter | WAJIB DIGANTI | `pages/kategori-produk.html`, `pages/katalog-produk.html`, `assets/js/main.js` | `data-filter-group="catalog"` / `?kat=` | Nilai kategori aktif: `keramik`, `tekstil`, `kayu`. |
| Varian Dinamis Detail Produk | WAJIB DIGANTI | `pages/detail-produk.html`, `assets/js/main.js` | `function initDetailVariants()` | Perbarui objek `sizeMap`, `imgMap`, prefix SKU `KR-KM-01-`, dan nomor WhatsApp di dalam `main.js`. |
| Tabel Model & Paket Bundel | WAJIB DIGANTI | `pages/koleksi-varian.html`, `assets/js/translations.js` | `koleksi.r1Name` s.d. `koleksi.r5Price` | Sinkronkan harga bundel dengan harga produk satuan. |
| Pratinjau Palet Warna | OPSIONAL | `pages/koleksi-varian.html`, `assets/js/main.js` | `function initPalettePreview()` | Ubah warna hex `bg`/`fg` dan teks pasangan material di `translations.js`. |
| Accordion Perawatan | WAJIB DIGANTI | `pages/detail-produk.html`, `assets/js/translations.js` | `detail.acc1Title` s.d. `detail.acc3Body` | Sesuaikan instruksi perawatan & pengiriman dengan barang asli. |

---

## 3. Inventaris & Penggantian Foto (Tepat 8 File)

Ganti file di `assets/images/` menggunakan **nama file yang sama persis** agar seluruh path tetap berfungsi.

| No | Nama File | Dimensi & Ukuran | Digunakan Di | Peran Visual |
|---|---|---|---|---|
| 1 | `photo-01-hero-vessels.jpg` | `1376x768` (~114,5 KB) | `index.html`, `katalog-produk.html`, `detail-produk.html` | Hero utama, produk `KR-KM-01`, varian `PL`, OG Beranda & Detail. |
| 2 | `photo-02-tea-set.jpg` | `1200x896` (~115,4 KB) | `index.html`, `katalog-produk.html` | Produk `KR-KM-02`, galeri kontak, OG Katalog. |
| 3 | `photo-03-woven-linen.jpg` | `1200x896` (~163,9 KB) | `index.html`, `katalog-produk.html` | Produk `KR-TK-01`, galeri kontak. |
| 4 | `photo-04-teak-tray.jpg` | `1200x896` (~123,0 KB) | `index.html`, `kategori-produk.html`, `katalog-produk.html` | Produk `KR-KY-01`, kategori kayu, galeri kontak. |
| 5 | `photo-05-atelier-craft.jpg` | `1200x896` (~171,9 KB) | `index.html`, `tentang-brand.html` | Foto studio perajin, galeri kontak, OG Tentang. |
| 6 | `photo-06-collection-console.jpg` | `896x1200` (~114,7 KB) | `index.html`, `detail-produk.html`, `koleksi-varian.html` | Keunggulan visual vertikal, varian `CH`, OG Koleksi. |
| 7 | `photo-07-rose-platter.jpg` | `1200x900` (~107,2 KB) | `index.html`, `kategori-produk.html`, `katalog-produk.html`, `detail-produk.html` | Produk `KR-KM-03`, kategori keramik, varian `RS`, OG Kategori. |
| 8 | `photo-08-textile-detail.jpg` | `1200x900` (~181,1 KB) | `index.html`, `kategori-produk.html`, `katalog-produk.html` | Produk `KR-TK-02`, kategori tekstil, galeri kontak. |

---

## 4. Kontak, WhatsApp, Google Maps & Media Sosial

| Elemen | Status | Lokasi File Aktual | Penanda Pencarian (`Ctrl+F`) | Nilai Saat Ini |
|---|---|---|---|---|
| Nomor WhatsApp | WAJIB DIGANTI | Semua 6 `.html`, `assets/js/translations.js`, `assets/js/main.js` | `6281200004500` | Format wajib tanpa `+`/spasi/tanda hubung (contoh `6281234567890`). |
| Alamat, Jam, Telp, Email | WAJIB DIGANTI | Semua 6 `.html`, `assets/js/translations.js` | `footer.address` / `footer.email` | `Jl. Ciumbuleuit No. 48, Bandung`, `(022) 555-0145`, `halo@kolektifrupa-demo.id`. |
| Google Maps Embed & Link | WAJIB DIGANTI | `index.html`, `pages/koleksi-varian.html` | `maps.google.com/` | Salin URL embed & tautan berbagi dari Google Maps resmi klien. |
| Instagram / Pinterest / TikTok | WAJIB DIGANTI | Semua 6 `.html` (footer) | `kolektifrupa.demo` / `kolektifrupademo` | Ganti tautan di dalam `.social-row`. |

---

## 5. Sistem Bahasa (ID / EN)

- **File kamus:** `assets/js/translations.js` (`window.RUPA_TRANSLATIONS.id` dan `.en`).
- **Kunci penyimpanan:** `localStorage` **`rupa_lang`** (default `'id'`).
- **Aturan:** Setiap teks yang diganti pada HTML wajib diperbarui pula di kedua bahasa (`id` dan `en`) pada `translations.js` agar tidak terjadi ketidaksesuaian saat pengunjung mengganti bahasa.

---

## 6. Formulir, Analytics & Domain

- **Formulir `#catalog-form` (`pages/koleksi-varian.html`):** Status **BELUM AKTIF / simulasi frontend**. Hubungkan ke backend/Formspree/Web3Forms bila butuh pengiriman data ke email/CRM.
- **Analytics / Pixel / Search Console:** **TIDAK DIGUNAKAN** pada paket ini.
- **Domain Resmi:** Ganti seluruh `https://kolektifrupa-demo.id/` di **6 file HTML**, **`sitemap.xml`**, dan **`robots.txt`**.

---

## 7A. Panduan Penggantian SEO Verbatim per File (WAJIB)

Gunakan contoh domain pengganti **`https://domainresmianda.com/`** dan ganti dengan domain HTTPS asli klien.

### 7A.1. `index.html` (`KOLEKTIF_RUPA_WEBSITE/index.html`)

- **Penanda pencarian (`Ctrl+F`):** `<title>Kolektif Rupa`
- **Posisi pemasangan:** Di dalam `<head>`, menggantikan blok meta SEO dan JSON-LD `Store`.

**KODE SAAT INI:**
```html
  <title>Kolektif Rupa — Katalog Objek Keramik, Tekstil &amp; Rumah Kontemporer</title>
  <meta name="description" content="Kolektif Rupa menghadirkan katalog objek rumah tangga buatan tangan—keramik stoneware, tenun linen alami, dan karya kayu—diproduksi terbatas dari studio Bandung." />
  <meta name="robots" content="index, follow" />
  <link rel="canonical" href="https://kolektifrupa-demo.id/" />

  <meta property="og:type" content="website" />
  <meta property="og:locale" content="id_ID" />
  <meta property="og:locale:alternate" content="en_US" />
  <meta property="og:title" content="Kolektif Rupa — Katalog Objek Keramik, Tekstil &amp; Rumah Kontemporer" />
  <meta property="og:description" content="Kolektif Rupa menghadirkan katalog objek rumah tangga buatan tangan—keramik stoneware, tenun linen alami, dan karya kayu—diproduksi terbatas dari studio Bandung." />
  <meta property="og:url" content="https://kolektifrupa-demo.id/" />
  <meta property="og:image" content="https://kolektifrupa-demo.id/assets/images/photo-01-hero-vessels.jpg" />

  <meta name="twitter:card" content="summary_large_image" />
  <meta name="twitter:title" content="Kolektif Rupa — Katalog Objek Keramik, Tekstil &amp; Rumah Kontemporer" />
  <meta name="twitter:description" content="Kolektif Rupa menghadirkan katalog objek rumah tangga buatan tangan—keramik stoneware, tenun linen alami, dan karya kayu—diproduksi terbatas dari studio Bandung." />
  <meta name="twitter:image" content="https://kolektifrupa-demo.id/assets/images/photo-01-hero-vessels.jpg" />

  <link rel="icon" type="image/svg+xml" href="./favicon.svg" />
  <link rel="preconnect" href="https://fonts.googleapis.com" />
  <link rel="preconnect" href="https://fonts.gstatic.com" crossorigin />
  <link href="https://fonts.googleapis.com/css2?family=Barlow+Condensed:wght@400;500;600&family=DM+Sans:wght@400;500;600;700&display=swap" rel="stylesheet" />
  <link rel="stylesheet" href="./assets/css/style.css" />

  <script type="application/ld+json">
  {
    "@context": "https://schema.org",
    "@type": "Store",
    "name": "Kolektif Rupa",
    "url": "https://kolektifrupa-demo.id/",
    "logo": "https://kolektifrupa-demo.id/favicon.svg",
    "image": "https://kolektifrupa-demo.id/assets/images/photo-01-hero-vessels.jpg",
    "description": "Katalog objek keramik stoneware, tekstil tenun tangan, dan karya kayu kontemporer dari studio Bandung (data demonstrasi).",
    "address": {
      "@type": "PostalAddress",
      "streetAddress": "Jl. Ciumbuleuit No. 48, Hegarmanah, Cidadap",
      "addressLocality": "Bandung",
      "addressRegion": "Jawa Barat",
      "postalCode": "40141",
      "addressCountry": "ID"
    },
    "telephone": "+62-22-555-0145",
    "email": "halo@kolektifrupa-demo.id"
  }
  </script>
```

**KODE PENGGANTI:**
```html
  <title>Nama Brand Anda — Katalog Objek Keramik, Tekstil &amp; Rumah Kontemporer</title>
  <meta name="description" content="GANTI_DENGAN_DESKRIPSI_SINGKAT_140_160_KARAKTER_KATALOG_PRODUK_ANDA" />
  <meta name="robots" content="index, follow" />
  <link rel="canonical" href="https://domainresmianda.com/" />

  <meta property="og:type" content="website" />
  <meta property="og:locale" content="id_ID" />
  <meta property="og:locale:alternate" content="en_US" />
  <meta property="og:title" content="Nama Brand Anda — Katalog Objek Keramik, Tekstil &amp; Rumah Kontemporer" />
  <meta property="og:description" content="GANTI_DENGAN_DESKRIPSI_SINGKAT_140_160_KARAKTER_KATALOG_PRODUK_ANDA" />
  <meta property="og:url" content="https://domainresmianda.com/" />
  <meta property="og:image" content="https://domainresmianda.com/assets/images/photo-01-hero-vessels.jpg" />

  <meta name="twitter:card" content="summary_large_image" />
  <meta name="twitter:title" content="Nama Brand Anda — Katalog Objek Keramik, Tekstil &amp; Rumah Kontemporer" />
  <meta name="twitter:description" content="GANTI_DENGAN_DESKRIPSI_SINGKAT_140_160_KARAKTER_KATALOG_PRODUK_ANDA" />
  <meta name="twitter:image" content="https://domainresmianda.com/assets/images/photo-01-hero-vessels.jpg" />

  <link rel="icon" type="image/svg+xml" href="./favicon.svg" />
  <link rel="preconnect" href="https://fonts.googleapis.com" />
  <link rel="preconnect" href="https://fonts.gstatic.com" crossorigin />
  <link href="https://fonts.googleapis.com/css2?family=Barlow+Condensed:wght@400;500;600&family=DM+Sans:wght@400;500;600;700&display=swap" rel="stylesheet" />
  <link rel="stylesheet" href="./assets/css/style.css" />

  <script type="application/ld+json">
  {
    "@context": "https://schema.org",
    "@type": "Store",
    "name": "Nama Brand Anda",
    "url": "https://domainresmianda.com/",
    "logo": "https://domainresmianda.com/favicon.svg",
    "image": "https://domainresmianda.com/assets/images/photo-01-hero-vessels.jpg",
    "description": "GANTI_DENGAN_DESKRIPSI_RESMI_TOKO_ATAU_STUDIO_ANDA",
    "address": {
      "@type": "PostalAddress",
      "streetAddress": "Alamat Jalan Showroom Anda",
      "addressLocality": "Kota",
      "addressRegion": "Provinsi",
      "postalCode": "Kode Pos",
      "addressCountry": "ID"
    },
    "telephone": "+62-XXX-XXXX-XXXX",
    "email": "halo@domainresmianda.com"
  }
  </script>
```

- **Boleh diubah:** Judul `<title>`, `content="..."`, URL domain, nama file `og:image`, serta nilai field JSON-LD.
- **Tidak boleh diubah:** Atribut tag HTML, path relatif `./favicon.svg` & `./assets/css/style.css`, kunci JSON-LD (`@context`, `@type`, `PostalAddress`), dan struktur koma/tanda kutip JSON.
- **Pemeriksaan:** Uji validitas JSON-LD dengan Google Rich Results Test dan pastikan tidak ada sisa `kolektifrupa-demo.id`.

---

### 7A.2. `pages/tentang-brand.html` (`KOLEKTIF_RUPA_WEBSITE/pages/tentang-brand.html`)

- **Penanda pencarian (`Ctrl+F`):** `<title>Tentang Brand`
- **Posisi pemasangan:** Di dalam `<head>`.

**KODE SAAT INI:**
```html
  <title>Tentang Brand — Kolektif Rupa</title>
  <meta name="description" content="Kenali cerita berdirinya Kolektif Rupa, nilai kerajinan kontemporer, proses kurasi empat tahap, dan komitmen mutu setiap objek yang kami buat." />
  <meta name="robots" content="index, follow" />
  <link rel="canonical" href="https://kolektifrupa-demo.id/pages/tentang-brand.html" />

  <meta property="og:type" content="website" />
  <meta property="og:locale" content="id_ID" />
  <meta property="og:locale:alternate" content="en_US" />
  <meta property="og:title" content="Tentang Brand — Kolektif Rupa" />
  <meta property="og:description" content="Kenali cerita berdirinya Kolektif Rupa, nilai kerajinan kontemporer, proses kurasi empat tahap, dan komitmen mutu setiap objek yang kami buat." />
  <meta property="og:url" content="https://kolektifrupa-demo.id/pages/tentang-brand.html" />
  <meta property="og:image" content="https://kolektifrupa-demo.id/assets/images/photo-05-atelier-craft.jpg" />

  <meta name="twitter:card" content="summary_large_image" />
  <meta name="twitter:title" content="Tentang Brand — Kolektif Rupa" />
  <meta name="twitter:description" content="Kenali cerita berdirinya Kolektif Rupa, nilai kerajinan kontemporer, proses kurasi empat tahap, dan komitmen mutu setiap objek yang kami buat." />
  <meta name="twitter:image" content="https://kolektifrupa-demo.id/assets/images/photo-05-atelier-craft.jpg" />
```

**KODE PENGGANTI:**
```html
  <title>Tentang Brand — Nama Brand Anda</title>
  <meta name="description" content="GANTI_DENGAN_CERITA_SINGKAT_NILAI_DAN_PROSES_PRODUKSI_BRAND_ANDA" />
  <meta name="robots" content="index, follow" />
  <link rel="canonical" href="https://domainresmianda.com/pages/tentang-brand.html" />

  <meta property="og:type" content="website" />
  <meta property="og:locale" content="id_ID" />
  <meta property="og:locale:alternate" content="en_US" />
  <meta property="og:title" content="Tentang Brand — Nama Brand Anda" />
  <meta property="og:description" content="GANTI_DENGAN_CERITA_SINGKAT_NILAI_DAN_PROSES_PRODUKSI_BRAND_ANDA" />
  <meta property="og:url" content="https://domainresmianda.com/pages/tentang-brand.html" />
  <meta property="og:image" content="https://domainresmianda.com/assets/images/photo-05-atelier-craft.jpg" />

  <meta name="twitter:card" content="summary_large_image" />
  <meta name="twitter:title" content="Tentang Brand — Nama Brand Anda" />
  <meta name="twitter:description" content="GANTI_DENGAN_CERITA_SINGKAT_NILAI_DAN_PROSES_PRODUKSI_BRAND_ANDA" />
  <meta name="twitter:image" content="https://domainresmianda.com/assets/images/photo-05-atelier-craft.jpg" />
```

- **Boleh diubah:** Teks judul, deskripsi, domain, dan file gambar sosial.
- **Tidak boleh diubah:** Atribut tag meta, path `/pages/tentang-brand.html`, dan `data-page="tentang"` pada `<body>`.
- **Pemeriksaan:** Pastikan URL `canonical` dan `og:url` mengarah ke halaman Tentang resmi.

---

### 7A.3. `pages/kategori-produk.html` (`KOLEKTIF_RUPA_WEBSITE/pages/kategori-produk.html`)

- **Penanda pencarian (`Ctrl+F`):** `<title>Kategori Produk`
- **Posisi pemasangan:** Di dalam `<head>`.

**KODE SAAT INI:**
```html
  <title>Kategori Produk — Kolektif Rupa</title>
  <meta name="description" content="Jelajahi tiga kategori utama Kolektif Rupa: Keramik &amp; Wadah Meja, Tekstil Tenun Tangan, serta Objek Kayu &amp; Tata Rumah." />
  <meta name="robots" content="index, follow" />
  <link rel="canonical" href="https://kolektifrupa-demo.id/pages/kategori-produk.html" />

  <meta property="og:type" content="website" />
  <meta property="og:locale" content="id_ID" />
  <meta property="og:locale:alternate" content="en_US" />
  <meta property="og:title" content="Kategori Produk — Kolektif Rupa" />
  <meta property="og:description" content="Jelajahi tiga kategori utama Kolektif Rupa: Keramik &amp; Wadah Meja, Tekstil Tenun Tangan, serta Objek Kayu &amp; Tata Rumah." />
  <meta property="og:url" content="https://kolektifrupa-demo.id/pages/kategori-produk.html" />
  <meta property="og:image" content="https://kolektifrupa-demo.id/assets/images/photo-07-rose-platter.jpg" />

  <meta name="twitter:card" content="summary_large_image" />
  <meta name="twitter:title" content="Kategori Produk — Kolektif Rupa" />
  <meta name="twitter:description" content="Jelajahi tiga kategori utama Kolektif Rupa: Keramik &amp; Wadah Meja, Tekstil Tenun Tangan, serta Objek Kayu &amp; Tata Rumah." />
  <meta name="twitter:image" content="https://kolektifrupa-demo.id/assets/images/photo-07-rose-platter.jpg" />
```

**KODE PENGGANTI:**
```html
  <title>Kategori Produk — Nama Brand Anda</title>
  <meta name="description" content="GANTI_DENGAN_RINGKASAN_KATEGORI_PRODUK_UTAMA_BRAND_ANDA" />
  <meta name="robots" content="index, follow" />
  <link rel="canonical" href="https://domainresmianda.com/pages/kategori-produk.html" />

  <meta property="og:type" content="website" />
  <meta property="og:locale" content="id_ID" />
  <meta property="og:locale:alternate" content="en_US" />
  <meta property="og:title" content="Kategori Produk — Nama Brand Anda" />
  <meta property="og:description" content="GANTI_DENGAN_RINGKASAN_KATEGORI_PRODUK_UTAMA_BRAND_ANDA" />
  <meta property="og:url" content="https://domainresmianda.com/pages/kategori-produk.html" />
  <meta property="og:image" content="https://domainresmianda.com/assets/images/photo-07-rose-platter.jpg" />

  <meta name="twitter:card" content="summary_large_image" />
  <meta name="twitter:title" content="Kategori Produk — Nama Brand Anda" />
  <meta name="twitter:description" content="GANTI_DENGAN_RINGKASAN_KATEGORI_PRODUK_UTAMA_BRAND_ANDA" />
  <meta name="twitter:image" content="https://domainresmianda.com/assets/images/photo-07-rose-platter.jpg" />
```

- **Boleh diubah:** Teks judul, deskripsi, domain, dan file gambar sosial.
- **Tidak boleh diubah:** Atribut tag meta, format `&amp;` bila memakai simbol `&`, dan `data-page="kategori"` pada `<body>`.
- **Pemeriksaan:** Periksa tautan kategori dan tampilan source `<head>`.

---

### 7A.4. `pages/katalog-produk.html` (`KOLEKTIF_RUPA_WEBSITE/pages/katalog-produk.html`)

- **Penanda pencarian (`Ctrl+F`):** `<title>Katalog Produk`
- **Posisi pemasangan:** Di dalam `<head>`.

**KODE SAAT INI:**
```html
  <title>Katalog Produk — Kolektif Rupa</title>
  <meta name="description" content="Daftar katalog produk Kolektif Rupa lengkap dengan kode SKU, harga indikatif demo, status ketersediaan, serta filter kategori interaktif." />
  <meta name="robots" content="index, follow" />
  <link rel="canonical" href="https://kolektifrupa-demo.id/pages/katalog-produk.html" />

  <meta property="og:type" content="website" />
  <meta property="og:locale" content="id_ID" />
  <meta property="og:locale:alternate" content="en_US" />
  <meta property="og:title" content="Katalog Produk — Kolektif Rupa" />
  <meta property="og:description" content="Daftar katalog produk Kolektif Rupa lengkap dengan kode SKU, harga indikatif demo, status ketersediaan, serta filter kategori interaktif." />
  <meta property="og:url" content="https://kolektifrupa-demo.id/pages/katalog-produk.html" />
  <meta property="og:image" content="https://kolektifrupa-demo.id/assets/images/photo-02-tea-set.jpg" />

  <meta name="twitter:card" content="summary_large_image" />
  <meta name="twitter:title" content="Katalog Produk — Kolektif Rupa" />
  <meta name="twitter:description" content="Daftar katalog produk Kolektif Rupa lengkap dengan kode SKU, harga indikatif demo, status ketersediaan, serta filter kategori interaktif." />
  <meta name="twitter:image" content="https://kolektifrupa-demo.id/assets/images/photo-02-tea-set.jpg" />
```

**KODE PENGGANTI:**
```html
  <title>Katalog Produk — Nama Brand Anda</title>
  <meta name="description" content="GANTI_DENGAN_DESKRIPSI_KATALOG_PRODUK_SKU_DAN_HARGA_RESMI_ANDA" />
  <meta name="robots" content="index, follow" />
  <link rel="canonical" href="https://domainresmianda.com/pages/katalog-produk.html" />

  <meta property="og:type" content="website" />
  <meta property="og:locale" content="id_ID" />
  <meta property="og:locale:alternate" content="en_US" />
  <meta property="og:title" content="Katalog Produk — Nama Brand Anda" />
  <meta property="og:description" content="GANTI_DENGAN_DESKRIPSI_KATALOG_PRODUK_SKU_DAN_HARGA_RESMI_ANDA" />
  <meta property="og:url" content="https://domainresmianda.com/pages/katalog-produk.html" />
  <meta property="og:image" content="https://domainresmianda.com/assets/images/photo-02-tea-set.jpg" />

  <meta name="twitter:card" content="summary_large_image" />
  <meta name="twitter:title" content="Katalog Produk — Nama Brand Anda" />
  <meta name="twitter:description" content="GANTI_DENGAN_DESKRIPSI_KATALOG_PRODUK_SKU_DAN_HARGA_RESMI_ANDA" />
  <meta name="twitter:image" content="https://domainresmianda.com/assets/images/photo-02-tea-set.jpg" />
```

- **Boleh diubah:** Teks judul, deskripsi (hapus kata `demo`), domain, dan gambar sosial.
- **Tidak boleh diubah:** Atribut meta, path `/pages/katalog-produk.html`, dan `data-page="katalog"`.
- **Pemeriksaan:** Pastikan filter kategori tetap bekerja dan `canonical` mengarah ke domain final.

---

### 7A.5. `pages/detail-produk.html` (`KOLEKTIF_RUPA_WEBSITE/pages/detail-produk.html`)

- **Penanda pencarian (`Ctrl+F`):** `<title>Detail Produk:`
- **Posisi pemasangan:** Di dalam `<head>`.

**KODE SAAT INI:**
```html
  <title>Detail Produk: Set Vas Senja Glasir Plum — Kolektif Rupa</title>
  <meta name="description" content="Lihat spesifikasi lengkap, pilihan warna glasir dan ukuran, dimensi, material tanah liat stoneware, serta panduan perawatan produk." />
  <meta name="robots" content="index, follow" />
  <link rel="canonical" href="https://kolektifrupa-demo.id/pages/detail-produk.html" />

  <meta property="og:type" content="product" />
  <meta property="og:locale" content="id_ID" />
  <meta property="og:locale:alternate" content="en_US" />
  <meta property="og:title" content="Detail Produk: Set Vas Senja Glasir Plum — Kolektif Rupa" />
  <meta property="og:description" content="Lihat spesifikasi lengkap, pilihan warna glasir dan ukuran, dimensi, material tanah liat stoneware, serta panduan perawatan produk." />
  <meta property="og:url" content="https://kolektifrupa-demo.id/pages/detail-produk.html" />
  <meta property="og:image" content="https://kolektifrupa-demo.id/assets/images/photo-01-hero-vessels.jpg" />

  <meta name="twitter:card" content="summary_large_image" />
  <meta name="twitter:title" content="Detail Produk: Set Vas Senja Glasir Plum — Kolektif Rupa" />
  <meta name="twitter:description" content="Lihat spesifikasi lengkap, pilihan warna glasir dan ukuran, dimensi, material tanah liat stoneware, serta panduan perawatan produk." />
  <meta name="twitter:image" content="https://kolektifrupa-demo.id/assets/images/photo-01-hero-vessels.jpg" />
```

**KODE PENGGANTI:**
```html
  <title>Detail Produk: Nama Produk Utama — Nama Brand Anda</title>
  <meta name="description" content="GANTI_DENGAN_SPESIFIKASI_MATERIAL_VARIAN_DAN_PERAWATAN_PRODUK_ANDA" />
  <meta name="robots" content="index, follow" />
  <link rel="canonical" href="https://domainresmianda.com/pages/detail-produk.html" />

  <meta property="og:type" content="product" />
  <meta property="og:locale" content="id_ID" />
  <meta property="og:locale:alternate" content="en_US" />
  <meta property="og:title" content="Detail Produk: Nama Produk Utama — Nama Brand Anda" />
  <meta property="og:description" content="GANTI_DENGAN_SPESIFIKASI_MATERIAL_VARIAN_DAN_PERAWATAN_PRODUK_ANDA" />
  <meta property="og:url" content="https://domainresmianda.com/pages/detail-produk.html" />
  <meta property="og:image" content="https://domainresmianda.com/assets/images/photo-01-hero-vessels.jpg" />

  <meta name="twitter:card" content="summary_large_image" />
  <meta name="twitter:title" content="Detail Produk: Nama Produk Utama — Nama Brand Anda" />
  <meta name="twitter:description" content="GANTI_DENGAN_SPESIFIKASI_MATERIAL_VARIAN_DAN_PERAWATAN_PRODUK_ANDA" />
  <meta name="twitter:image" content="https://domainresmianda.com/assets/images/photo-01-hero-vessels.jpg" />
```

- **Boleh diubah:** Nama produk, deskripsi, domain, dan file gambar sosial.
- **Tidak boleh diubah:** `og:type="product"`, atribut meta, path `/pages/detail-produk.html`, dan `data-page="detail"`.
- **Pemeriksaan:** Uji pemilih varian warna/ukuran tetap aktif setelah mengedit `<head>`.

---

### 7A.6. `pages/koleksi-varian.html` (`KOLEKTIF_RUPA_WEBSITE/pages/koleksi-varian.html`)

- **Penanda pencarian (`Ctrl+F`):** `<title>Koleksi &amp; Varian`
- **Posisi pemasangan:** Di dalam `<head>`.

**KODE SAAT INI:**
```html
  <title>Koleksi &amp; Varian — Kolektif Rupa</title>
  <meta name="description" content="Bandingkan koleksi musiman, palet warna khas plum, soft rose, dan warm charcoal, paket bundel rumah, serta formulir permintaan katalog." />
  <meta name="robots" content="index, follow" />
  <link rel="canonical" href="https://kolektifrupa-demo.id/pages/koleksi-varian.html" />

  <meta property="og:type" content="website" />
  <meta property="og:locale" content="id_ID" />
  <meta property="og:locale:alternate" content="en_US" />
  <meta property="og:title" content="Koleksi &amp; Varian — Kolektif Rupa" />
  <meta property="og:description" content="Bandingkan koleksi musiman, palet warna khas plum, soft rose, dan warm charcoal, paket bundel rumah, serta formulir permintaan katalog." />
  <meta property="og:url" content="https://kolektifrupa-demo.id/pages/koleksi-varian.html" />
  <meta property="og:image" content="https://kolektifrupa-demo.id/assets/images/photo-06-collection-console.jpg" />

  <meta name="twitter:card" content="summary_large_image" />
  <meta name="twitter:title" content="Koleksi &amp; Varian — Kolektif Rupa" />
  <meta name="twitter:description" content="Bandingkan koleksi musiman, palet warna khas plum, soft rose, dan warm charcoal, paket bundel rumah, serta formulir permintaan katalog." />
  <meta name="twitter:image" content="https://kolektifrupa-demo.id/assets/images/photo-06-collection-console.jpg" />
```

**KODE PENGGANTI:**
```html
  <title>Koleksi &amp; Varian — Nama Brand Anda</title>
  <meta name="description" content="GANTI_DENGAN_RINGKASAN_KOLEKSI_PALET_WARNA_DAN_PAKET_BUNDEL_ANDA" />
  <meta name="robots" content="index, follow" />
  <link rel="canonical" href="https://domainresmianda.com/pages/koleksi-varian.html" />

  <meta property="og:type" content="website" />
  <meta property="og:locale" content="id_ID" />
  <meta property="og:locale:alternate" content="en_US" />
  <meta property="og:title" content="Koleksi &amp; Varian — Nama Brand Anda" />
  <meta property="og:description" content="GANTI_DENGAN_RINGKASAN_KOLEKSI_PALET_WARNA_DAN_PAKET_BUNDEL_ANDA" />
  <meta property="og:url" content="https://domainresmianda.com/pages/koleksi-varian.html" />
  <meta property="og:image" content="https://domainresmianda.com/assets/images/photo-06-collection-console.jpg" />

  <meta name="twitter:card" content="summary_large_image" />
  <meta name="twitter:title" content="Koleksi &amp; Varian — Nama Brand Anda" />
  <meta name="twitter:description" content="GANTI_DENGAN_RINGKASAN_KOLEKSI_PALET_WARNA_DAN_PAKET_BUNDEL_ANDA" />
  <meta name="twitter:image" content="https://domainresmianda.com/assets/images/photo-06-collection-console.jpg" />
```

- **Boleh diubah:** Judul, deskripsi, domain, dan file gambar sosial.
- **Tidak boleh diubah:** Atribut tag meta, path `/pages/koleksi-varian.html`, dan `data-page="koleksi"`.
- **Pemeriksaan:** Uji pratinjau palet warna dan formulir permintaan katalog berjalan normal.

---

### 7A.7. Sinkronisasi Meta Bilingual di `assets/js/translations.js`

- **Penanda pencarian (`Ctrl+F`):** `meta: {` (terdapat 2 blok: untuk `id` dan `en`).
- Perbarui teks di dalam `title` dan `description` untuk keenam kunci (`home`, `tentang`, `kategori`, `katalog`, `detail`, `koleksi`) agar saat tombol **ID / EN** ditekan, tab browser dan meta deskripsi berubah selaras.

### 7A.8. `sitemap.xml` & `robots.txt`

- **Penanda pencarian (`Ctrl+F`):** `https://kolektifrupa-demo.id/`
- Ganti seluruh URL demo dengan domain HTTPS resmi dan perbarui `<lastmod>` ke tanggal publikasi sebenarnya.

### 7A.9. Daftar Fitur SEO/Tracking yang TIDAK DIGUNAKAN

- Google Analytics / Google Tag Manager
- Meta Pixel / TikTok Pixel
- Tag `google-site-verification`
- `hreflang` lintas domain terpisah (karena ID & EN memakai URL statis yang sama via `localStorage`)
- Schema `Product` dengan rating/review palsu (dihindari karena belum ada ulasan asli pelanggan)
