# Panduan Penggantian Website — Langkah Timur (D053)

Panduan praktis berbahasa Indonesia untuk mengubah website demo **Langkah Timur** menjadi website produksi milik pelanggan. Seluruh nama file, path, dan potongan kode di bawah **diambil langsung** dari file aktual website ini.

---

## Ringkasan Status Penggantian

| No | Item / Bagian | Status | Data yang Harus Disiapkan | Lokasi File Aktual | Cara Mengganti | Cara Memeriksa |
|---|---|---|---|---|---|---|
| 1 | Nama brand, monogram `LT`, tagline | WAJIB DIGANTI | Nama brand resmi, singkatan logo, tagline | `index.html`, `pages/*.html`, `assets/js/translations.js`, `favicon.svg` | Ganti nilai `"brand"` & `"footer.tagline"` di `translations.js` dan teks fallback HTML | Buka 8 halaman dan cek header, footer, tab browser |
| 2 | Warna & tipografi | OPSIONAL | Kode warna HEX & font resmi | `assets/css/style.css` (`:root`) | Ubah variabel `--lt-ink`, `--lt-ivory`, `--lt-brass` | Periksa kontras teks di desktop & HP |
| 3 | Seluruh teks & konten dwibahasa | WAJIB DIGANTI | Naskah asli Bahasa Indonesia & English | `assets/js/translations.js` dan fallback teks di `index.html` + `pages/*.html` | Edit setiap pasangan key pada objek `id` dan `en` | Klik `ID` dan `EN` di semua 8 halaman |
| 4 | 12 Aset foto WebP | WAJIB DIGANTI | Tepat 12 foto milik pelanggan / berlisensi | `assets/images/01-hero-padar.webp` s.d. `12-ikat-motif-detail.webp` | Timpa file dengan nama sama (rasio 16:9 / 4:3) | Buka `pages/aktivitas.html` & klik semua 12 foto |
| 5 | Nomor WhatsApp & tautan `wa.me` | WAJIB DIGANTI | Nomor aktif format `628...` | `assets/js/main.js` (`WA_NUMBER`) & atribut `href="https://wa.me/6281234567890"` di 8 file HTML | Ganti seluruh `6281234567890` | Klik tombol WA mengambang & tombol CTA |
| 6 | Email, alamat, jam buka & medsos | WAJIB DIGANTI | Email resmi, alamat lengkap, jam operasional, akun sosial | `assets/js/translations.js` & footer `index.html` + `pages/*.html` | Ganti nilai demo dengan data asli | Klik tautan `mailto:` dan tautan sosial |
| 7 | Google Maps embed & tombol peta | WAJIB DIGANTI | Alamat / koordinat kantor | `pages/transportasi.html` (`<iframe src=...>` & `<a href=...>`) | Ganti parameter `q=` pada URL peta | Buka `pages/transportasi.html` dan cek pin peta |
| 8 | Data paket, harga, itinerari, testimoni, tim | WAJIB DIGANTI | Data operasional & testimoni asli berizin | `assets/js/translations.js`, `pages/paket.html`, `pages/detail-paket.html`, `pages/tentang.html`, `index.html` | Perbarui isi ID/EN serta teks fallback HTML | Baca ulang tiap kartu & accordion |
| 9 | SEO On-Page (per halaman) | WAJIB DIGANTI | Domain final, title, description, OG image, schema | Lihat **Bagian 7A** di bawah (8 file HTML + `translations.js`) | Salin dan ganti blok sesuai kode aktual | Cek `View Page Source` setiap halaman |
| 10 | `sitemap.xml` & `robots.txt` | WAJIB DIGANTI | Domain final HTTPS | `sitemap.xml`, `robots.txt` | Ganti `https://langkahtimur-demo.id` | Akses `/sitemap.xml` & `/robots.txt` di browser |
| 11 | Google Analytics 4 / Pixel | TIDAK DIGUNAKAN | Measurement ID resmi (jika diminta) | Tidak dipasang di demo | Tambahkan hanya bila diminta pemilik | — |
| 12 | Backend formulir / database / payment | TIDAK DIGUNAKAN / BUTUH PIHAK KETIGA | Layanan form backend (mis. Formspree) | `pages/detail-paket.html` & `assets/js/main.js` | Formulir saat ini frontend-only dan mengarah ke WA | Kirim form & pastikan ringkasan tampil |

---

## Bagian 3 — Daftar Lengkap 12 Foto WebP (Batas Paket Tepat 12 Foto)

| No | File Aktual di `assets/images/` | Rasio & Resolusi Saat Ini | Dipakai Pada Halaman | Sumber & Catatan Lisensi |
|---|---|---|---|---|
| 01 | `01-hero-padar.webp` | 16:9 (`1376x768`) | `index.html` (Hero), `pages/detail-destinasi.html`, `pages/aktivitas.html` | Aset visual demo — wajib ganti dengan foto berlisensi milik pelanggan sebelum komersial |
| 02 | `02-misool-karst.webp` | 4:3 (`1200x896`) | `index.html`, `pages/destinasi.html`, `pages/paket.html`, `pages/aktivitas.html` | Aset visual demo |
| 03 | `03-phinisi-deck.webp` | 16:9 (`1376x768`) | `index.html`, `pages/paket.html`, `pages/transportasi.html`, `pages/aktivitas.html` | Aset visual demo |
| 04 | `04-sumba-wairinding.webp` | 4:3 (`1200x896`) | `index.html`, `pages/destinasi.html`, `pages/paket.html`, `pages/transportasi.html`, `pages/aktivitas.html` | Aset visual demo |
| 05 | `05-ikat-sumba.webp` | 4:3 (`1200x896`) | `index.html`, `pages/destinasi.html`, `pages/aktivitas.html` | Aset visual demo |
| 06 | `06-alor-reef.webp` | 4:3 (`1200x896`) | `index.html`, `pages/destinasi.html`, `pages/paket.html`, `pages/aktivitas.html` | Aset visual demo |
| 07 | `07-padar-phinisi-detail.webp` | 4:3 (`960x720`) | `pages/destinasi.html`, `pages/detail-destinasi.html`, `pages/detail-paket.html`, `pages/aktivitas.html` | Crop detail editorial dari aset master Padar |
| 08 | `08-padar-ridge-detail.webp` | 4:3 (`960x720`) | `pages/destinasi.html`, `pages/detail-destinasi.html`, `pages/aktivitas.html` | Crop detail editorial dari aset master Padar |
| 09 | `09-misool-lagoon-detail.webp` | 4:3 (`960x720`) | `pages/detail-destinasi.html`, `pages/aktivitas.html` | Crop detail editorial dari aset master Misool |
| 10 | `10-brass-compass-detail.webp` | 4:3 (`960x720`) | `pages/tentang.html`, `pages/transportasi.html`, `pages/aktivitas.html` | Crop detail editorial dari aset master Phinisi |
| 11 | `11-sumba-ridge-tree.webp` | 4:3 (`960x720`) | `index.html`, `pages/detail-destinasi.html`, `pages/aktivitas.html` | Crop detail editorial dari aset master Sumba |
| 12 | `12-ikat-motif-detail.webp` | 4:3 (`960x720`) | `pages/detail-destinasi.html`, `pages/aktivitas.html` | Crop detail editorial dari aset master Ikat |

---

## Bagian 6 — Penggantian Bahasa Indonesia & English

Seluruh teks yang ditampilkan kepada pengunjung dikendalikan oleh `assets/js/translations.js` (default `id`, disimpan di `localStorage` dengan key `langkah_timur_lang`).

> **Penting:** Jika Anda mengubah `<title>` atau `<meta name="description">` pada file HTML, **WAJIB** ubah pula key `"meta.<halaman>.title"` dan `"meta.<halaman>.desc"` pada objek `id` dan `en` di `assets/js/translations.js`, karena `main.js` menyinkronkan kedua tag tersebut secara otomatis sesuai bahasa aktif pengunjung.

---

## Bagian 7A — Panduan Penggantian SEO dengan Potongan Kode HTML Asli

Seluruh blok **KODE SAAT INI** di bawah disalin verbatim dari file website final.

### A. Halaman 01 — Beranda (`index.html`)

#### 1. Title Tag
- **File aktual:** `index.html`
- **Cari dengan Ctrl+F:** `<title>`

KODE SAAT INI:
```html
  <title>Langkah Timur — Operator Perjalanan &amp; Wisata Indonesia Timur</title>
```

KODE PENGGANTI:
```html
  <title>GANTI_NAMA_BRAND — GANTI_LAYANAN_UTAMA_DAN_WILAYAH</title>
```
- **Yang boleh/tidak boleh diubah:** Hanya ubah teks di antara `<title>` dan `</title>`. Pertahankan tag pembuka/penutup. Sinkronkan juga `meta.home.title` di `assets/js/translations.js`.
- **Pemeriksaan:** Buka `index.html`, pastikan judul tab browser menampilkan nama brand baru.

#### 2. Meta Description & Meta Robots
- **File aktual:** `index.html`
- **Cari dengan Ctrl+F:** `name="description"`

KODE SAAT INI:
```html
  <meta name="description" content="Ekspedisi kurasi dan perjalanan pribadi di Komodo, Raja Ampat, Sumba, dan Alor bersama Langkah Timur. Rute tenang, kapal phinisi terkurasi, dan pemandu lokal berpengalaman." />
  <meta name="robots" content="index, follow" />
```

KODE PENGGANTI:
```html
  <meta name="description" content="GANTI_DENGAN_DESKRIPSI_UNIK_BERANDA_140_160_KARAKTER" />
  <meta name="robots" content="index, follow" />
```
- **Yang boleh/tidak boleh diubah:** Ubah hanya isi `content` pada `description`. Pertahankan `index, follow` agar halaman produksi dapat diindeks mesin pencari.
- **Pemeriksaan:** Klik kanan → View Page Source, pastikan `meta name="description"` muncul satu kali dengan deskripsi unik.

#### 3. Canonical URL, Open Graph & Twitter Card
- **File aktual:** `index.html`
- **Cari dengan Ctrl+F:** `rel="canonical"`

KODE SAAT INI:
```html
  <link rel="canonical" href="https://langkahtimur-demo.id/" />
  <meta property="og:title" content="Langkah Timur — Operator Perjalanan &amp; Wisata Indonesia Timur" />
  <meta property="og:description" content="Ekspedisi kurasi dan perjalanan pribadi di Komodo, Raja Ampat, Sumba, dan Alor bersama Langkah Timur." />
  <meta property="og:type" content="website" />
  <meta property="og:url" content="https://langkahtimur-demo.id/" />
  <meta property="og:image" content="https://langkahtimur-demo.id/assets/images/01-hero-padar.webp" />
  <meta property="og:locale" content="id_ID" />
  <meta name="twitter:card" content="summary_large_image" />
  <meta name="twitter:title" content="Langkah Timur — Operator Perjalanan &amp; Wisata Indonesia Timur" />
  <meta name="twitter:description" content="Ekspedisi kurasi dan perjalanan pribadi di Komodo, Raja Ampat, Sumba, dan Alor." />
  <meta name="twitter:image" content="https://langkahtimur-demo.id/assets/images/01-hero-padar.webp" />
```

KODE PENGGANTI:
```html
  <link rel="canonical" href="https://GANTI_DOMAIN_FINAL/" />
  <meta property="og:title" content="GANTI_NAMA_BRAND — GANTI_LAYANAN_UTAMA" />
  <meta property="og:description" content="GANTI_RINGKASAN_PREVIEW_BERANDA" />
  <meta property="og:type" content="website" />
  <meta property="og:url" content="https://GANTI_DOMAIN_FINAL/" />
  <meta property="og:image" content="https://GANTI_DOMAIN_FINAL/assets/images/01-hero-padar.webp" />
  <meta property="og:locale" content="id_ID" />
  <meta name="twitter:card" content="summary_large_image" />
  <meta name="twitter:title" content="GANTI_NAMA_BRAND — GANTI_LAYANAN_UTAMA" />
  <meta name="twitter:description" content="GANTI_RINGKASAN_PREVIEW_BERANDA" />
  <meta name="twitter:image" content="https://GANTI_DOMAIN_FINAL/assets/images/01-hero-padar.webp" />
```
- **Yang boleh/tidak boleh diubah:** Jangan ubah `og:type` atau `twitter:card`. Ganti seluruh domain `langkahtimur-demo.id` dengan domain HTTPS final.
- **Pemeriksaan:** Pastikan URL `og:image` dapat dibuka langsung di tab browser setelah website online.

#### 4. Favicon
- **File aktual:** `index.html` (di halaman `pages/*.html` path menggunakan `../favicon.svg`)
- **Cari dengan Ctrl+F:** `rel="icon"`

KODE SAAT INI:
```html
  <link rel="icon" type="image/svg+xml" href="./favicon.svg" />
```

KODE PENGGANTI:
```html
  <link rel="icon" type="image/svg+xml" href="./favicon.svg" />
```
- **Yang boleh/tidak boleh diubah:** Timpa file `favicon.svg` dengan logo vektor pelanggan, atau ubah `type` dan `href` bila menggunakan PNG/ICO.
- **Pemeriksaan:** Muat ulang halaman dengan `Ctrl+Shift+R` dan pastikan ikon tab browser berubah.

#### 5. Structured Data / JSON-LD (`TravelAgency`)
- **File aktual:** `index.html`
- **Cari dengan Ctrl+F:** `application/ld+json`

KODE SAAT INI:
```html
  <script type="application/ld+json">
  {
    "@context": "https://schema.org",
    "@type": "TravelAgency",
    "name": "Langkah Timur",
    "description": "Operator perjalanan dan wisata kurasi Indonesia Timur (profil demonstrasi).",
    "url": "https://langkahtimur-demo.id/",
    "image": "https://langkahtimur-demo.id/assets/images/01-hero-padar.webp",
    "telephone": "+6281234567890",
    "email": "halo@langkahtimur-demo.id",
    "address": {
      "@type": "PostalAddress",
      "streetAddress": "Jl. Penghibur No. 12, Ujung Pandang",
      "addressLocality": "Makassar",
      "addressRegion": "Sulawesi Selatan",
      "postalCode": "90111",
      "addressCountry": "ID"
    },
    "areaServed": ["Komodo", "Raja Ampat", "Sumba", "Alor"]
  }
  </script>
```

KODE PENGGANTI:
```html
  <script type="application/ld+json">
  {
    "@context": "https://schema.org",
    "@type": "TravelAgency",
    "name": "GANTI_NAMA_BRAND",
    "description": "GANTI_DESKRIPSI_RESMI_USAHA",
    "url": "https://GANTI_DOMAIN_FINAL/",
    "image": "https://GANTI_DOMAIN_FINAL/assets/images/01-hero-padar.webp",
    "telephone": "GANTI_NOMOR_TELEPON_INTERNASIONAL",
    "email": "GANTI_EMAIL_RESMI",
    "address": {
      "@type": "PostalAddress",
      "streetAddress": "GANTI_ALAMAT_JALAN",
      "addressLocality": "GANTI_KOTA",
      "addressRegion": "GANTI_PROVINSI",
      "postalCode": "GANTI_KODE_POS",
      "addressCountry": "ID"
    },
    "areaServed": ["GANTI_AREA_LAYANAN_1", "GANTI_AREA_LAYANAN_2"]
  }
  </script>
```
- **Yang boleh/tidak boleh diubah:** Jangan menghapus tanda kutip atau koma JSON. Jangan menambahkan rating/review palsu.
- **Pemeriksaan:** Uji menggunakan Rich Results Test setelah website online.

#### 6. Heading Utama `<h1>` & Alt Text Gambar Hero
- **File aktual:** `index.html`
- **Cari dengan Ctrl+F:** `data-i18n="home.h1"` dan `01-hero-padar.webp`

KODE SAAT INI:
```html
          <h1 class="display-xl hero-split__headline" data-i18n="home.h1">Perjalanan sunyi menelusuri kepulauan timur.</h1>
```
```html
        <img src="./assets/images/01-hero-padar.webp" width="1376" height="768" fetchpriority="high" data-i18n-alt="img.01.alt" alt="Pemandangan udara puncak Pulau Padar dengan tiga teluk pirus dan kapal phinisi kayu saat matahari terbit" />
```

KODE PENGGANTI:
```html
          <h1 class="display-xl hero-split__headline" data-i18n="home.h1">GANTI_JUDUL_UTAMA_H1_BISNIS</h1>
```
```html
        <img src="./assets/images/01-hero-padar.webp" width="1376" height="768" fetchpriority="high" data-i18n-alt="img.01.alt" alt="GANTI_DESKRIPSI_FOTO_HERO_AKURAT" />
```
- **Yang boleh/tidak boleh diubah:** Pertahankan atribut `class`, `data-i18n`, `data-i18n-alt`, `width`, `height`, dan `fetchpriority="high"`. Perbarui juga nilai `home.h1` dan `img.01.alt` di `assets/js/translations.js`.
- **Pemeriksaan:** Pastikan hanya terdapat satu `<h1>` per halaman.

---

### B. Halaman 02 — Tentang Operator (`pages/tentang.html`)

- **File aktual:** `pages/tentang.html`
- **Cari dengan Ctrl+F:** `<title>` dan `rel="canonical"`

KODE SAAT INI:
```html
  <title>Tentang Operator — Langkah Timur</title>
  <meta name="description" content="Kenali profil, filosofi perjalanan, tim kurator rute, dan komitmen keberlanjutan Langkah Timur dalam melayani wisata Indonesia Timur." />
  <meta name="robots" content="index, follow" />
  <link rel="canonical" href="https://langkahtimur-demo.id/pages/tentang.html" />
  <meta property="og:title" content="Tentang Operator — Langkah Timur" />
  <meta property="og:description" content="Profil, spesialisasi destinasi, tim demo, dan komitmen perjalanan Langkah Timur di Indonesia Timur." />
  <meta property="og:type" content="website" />
  <meta property="og:url" content="https://langkahtimur-demo.id/pages/tentang.html" />
  <meta property="og:image" content="https://langkahtimur-demo.id/assets/images/10-brass-compass-detail.webp" />
  <meta property="og:locale" content="id_ID" />
  <meta name="twitter:card" content="summary_large_image" />
  <meta name="twitter:title" content="Tentang Operator — Langkah Timur" />
  <meta name="twitter:description" content="Profil dan filosofi perjalanan Langkah Timur di Indonesia Timur." />
  <meta name="twitter:image" content="https://langkahtimur-demo.id/assets/images/10-brass-compass-detail.webp" />
```

KODE PENGGANTI:
```html
  <title>Tentang Kami — GANTI_NAMA_BRAND</title>
  <meta name="description" content="GANTI_DESKRIPSI_UNIK_HALAMAN_TENTANG" />
  <meta name="robots" content="index, follow" />
  <link rel="canonical" href="https://GANTI_DOMAIN_FINAL/pages/tentang.html" />
  <meta property="og:title" content="Tentang Kami — GANTI_NAMA_BRAND" />
  <meta property="og:description" content="GANTI_DESKRIPSI_UNIK_HALAMAN_TENTANG" />
  <meta property="og:type" content="website" />
  <meta property="og:url" content="https://GANTI_DOMAIN_FINAL/pages/tentang.html" />
  <meta property="og:image" content="https://GANTI_DOMAIN_FINAL/assets/images/10-brass-compass-detail.webp" />
  <meta property="og:locale" content="id_ID" />
  <meta name="twitter:card" content="summary_large_image" />
  <meta name="twitter:title" content="Tentang Kami — GANTI_NAMA_BRAND" />
  <meta name="twitter:description" content="GANTI_DESKRIPSI_UNIK_HALAMAN_TENTANG" />
  <meta name="twitter:image" content="https://GANTI_DOMAIN_FINAL/assets/images/10-brass-compass-detail.webp" />
```
- **JSON-LD aktual (`pages/tentang.html`, cari `BreadcrumbList`):**
```html
  <script type="application/ld+json">
  {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    "itemListElement": [
      { "@type": "ListItem", "position": 1, "name": "Beranda", "item": "https://langkahtimur-demo.id/" },
      { "@type": "ListItem", "position": 2, "name": "Tentang Operator", "item": "https://langkahtimur-demo.id/pages/tentang.html" }
    ]
  }
  </script>
```
- **Heading `<h1>` aktual (cari `data-i18n="about.h1"`):**
```html
            <h1 class="display-xl" data-i18n="about.h1">Lahir dari ketertarikan pada garis pantai timur yang sepi.</h1>
```
- **Yang diganti:** Domain pada canonical, OG, Twitter, dan `BreadcrumbList`, serta sinkronkan `meta.tentang.title`, `meta.tentang.desc`, dan `about.h1` di `assets/js/translations.js`.

---

### C. Halaman 03 — Destinasi Wisata (`pages/destinasi.html`)

- **File aktual:** `pages/destinasi.html`
- **Cari dengan Ctrl+F:** `<title>`

KODE SAAT INI:
```html
  <title>Destinasi Wisata — Langkah Timur</title>
  <meta name="description" content="Jelajahi daftar destinasi Indonesia Timur pilihan Langkah Timur lengkap dengan kategori lanskap, musim terbaik, dan daya tarik utama." />
  <meta name="robots" content="index, follow" />
  <link rel="canonical" href="https://langkahtimur-demo.id/pages/destinasi.html" />
  <meta property="og:title" content="Destinasi Wisata — Langkah Timur" />
  <meta property="og:description" content="Daftar destinasi pilihan Komodo, Raja Ampat, Sumba, dan Alor dengan filter kategori dan kalender musim terbaik." />
  <meta property="og:type" content="website" />
  <meta property="og:url" content="https://langkahtimur-demo.id/pages/destinasi.html" />
  <meta property="og:image" content="https://langkahtimur-demo.id/assets/images/02-misool-karst.webp" />
  <meta property="og:locale" content="id_ID" />
  <meta name="twitter:card" content="summary_large_image" />
  <meta name="twitter:title" content="Destinasi Wisata — Langkah Timur" />
  <meta name="twitter:description" content="Atlas destinasi Indonesia Timur pilihan Langkah Timur." />
  <meta name="twitter:image" content="https://langkahtimur-demo.id/assets/images/02-misool-karst.webp" />
```

KODE PENGGANTI:
```html
  <title>Destinasi Wisata — GANTI_NAMA_BRAND</title>
  <meta name="description" content="GANTI_DESKRIPSI_UNIK_HALAMAN_DESTINASI" />
  <meta name="robots" content="index, follow" />
  <link rel="canonical" href="https://GANTI_DOMAIN_FINAL/pages/destinasi.html" />
  <meta property="og:title" content="Destinasi Wisata — GANTI_NAMA_BRAND" />
  <meta property="og:description" content="GANTI_DESKRIPSI_UNIK_HALAMAN_DESTINASI" />
  <meta property="og:type" content="website" />
  <meta property="og:url" content="https://GANTI_DOMAIN_FINAL/pages/destinasi.html" />
  <meta property="og:image" content="https://GANTI_DOMAIN_FINAL/assets/images/02-misool-karst.webp" />
  <meta property="og:locale" content="id_ID" />
  <meta name="twitter:card" content="summary_large_image" />
  <meta name="twitter:title" content="Destinasi Wisata — GANTI_NAMA_BRAND" />
  <meta name="twitter:description" content="GANTI_DESKRIPSI_UNIK_HALAMAN_DESTINASI" />
  <meta name="twitter:image" content="https://GANTI_DOMAIN_FINAL/assets/images/02-misool-karst.webp" />
```
- **Pemeriksaan:** Sinkronkan `meta.destinasi.title`, `meta.destinasi.desc`, dan `dest.h1` di `assets/js/translations.js` serta perbarui domain di `BreadcrumbList`.

---

### D. Halaman 04 — Detail Destinasi (`pages/detail-destinasi.html`)

- **File aktual:** `pages/detail-destinasi.html`
- **Cari dengan Ctrl+F:** `<title>`

KODE SAAT INI:
```html
  <title>Detail Destinasi — Langkah Timur</title>
  <meta name="description" content="Panduan mendalam lokasi unggulan Indonesia Timur: aktivitas, durasi kunjungan ideal, akses transportasi, serta tips perjalanan praktis." />
  <meta name="robots" content="index, follow" />
  <link rel="canonical" href="https://langkahtimur-demo.id/pages/detail-destinasi.html" />
  <meta property="og:title" content="Detail Destinasi — Langkah Timur" />
  <meta property="og:description" content="Sorotan lokasi, durasi, akses penerbangan, dan tips lapangan untuk Komodo, Misool, dan Sumba." />
  <meta property="og:type" content="website" />
  <meta property="og:url" content="https://langkahtimur-demo.id/pages/detail-destinasi.html" />
  <meta property="og:image" content="https://langkahtimur-demo.id/assets/images/09-misool-lagoon-detail.webp" />
  <meta property="og:locale" content="id_ID" />
  <meta name="twitter:card" content="summary_large_image" />
  <meta name="twitter:title" content="Detail Destinasi — Langkah Timur" />
  <meta name="twitter:description" content="Panduan lapangan destinasi unggulan Indonesia Timur bersama Langkah Timur." />
  <meta name="twitter:image" content="https://langkahtimur-demo.id/assets/images/09-misool-lagoon-detail.webp" />
```

KODE PENGGANTI:
```html
  <title>Detail Destinasi — GANTI_NAMA_BRAND</title>
  <meta name="description" content="GANTI_DESKRIPSI_UNIK_DETAIL_DESTINASI" />
  <meta name="robots" content="index, follow" />
  <link rel="canonical" href="https://GANTI_DOMAIN_FINAL/pages/detail-destinasi.html" />
  <meta property="og:title" content="Detail Destinasi — GANTI_NAMA_BRAND" />
  <meta property="og:description" content="GANTI_DESKRIPSI_UNIK_DETAIL_DESTINASI" />
  <meta property="og:type" content="website" />
  <meta property="og:url" content="https://GANTI_DOMAIN_FINAL/pages/detail-destinasi.html" />
  <meta property="og:image" content="https://GANTI_DOMAIN_FINAL/assets/images/09-misool-lagoon-detail.webp" />
  <meta property="og:locale" content="id_ID" />
  <meta name="twitter:card" content="summary_large_image" />
  <meta name="twitter:title" content="Detail Destinasi — GANTI_NAMA_BRAND" />
  <meta name="twitter:description" content="GANTI_DESKRIPSI_UNIK_DETAIL_DESTINASI" />
  <meta name="twitter:image" content="https://GANTI_DOMAIN_FINAL/assets/images/09-misool-lagoon-detail.webp" />
```
- **Pemeriksaan:** Sinkronkan `meta.detail_destinasi.title` dan `meta.detail_destinasi.desc` di `assets/js/translations.js` serta perbarui domain pada `BreadcrumbList`.

---

### E. Halaman 05 — Paket Perjalanan (`pages/paket.html`)

- **File aktual:** `pages/paket.html`
- **Cari dengan Ctrl+F:** `<title>`

KODE SAAT INI:
```html
  <title>Paket Perjalanan — Langkah Timur</title>
  <meta name="description" content="Pilihan paket wisata dan ekspedisi laut Indonesia Timur beserta durasi, harga indikatif, fasilitas termasuk, tidak termasuk, serta syarat umum." />
  <meta name="robots" content="index, follow" />
  <link rel="canonical" href="https://langkahtimur-demo.id/pages/paket.html" />
  <meta property="og:title" content="Paket Perjalanan — Langkah Timur" />
  <meta property="og:description" content="Daftar paket ekspedisi Komodo, Raja Ampat, Sumba, dan Alor dengan rincian fasilitas transparan." />
  <meta property="og:type" content="website" />
  <meta property="og:url" content="https://langkahtimur-demo.id/pages/paket.html" />
  <meta property="og:image" content="https://langkahtimur-demo.id/assets/images/03-phinisi-deck.webp" />
  <meta property="og:locale" content="id_ID" />
  <meta name="twitter:card" content="summary_large_image" />
  <meta name="twitter:title" content="Paket Perjalanan — Langkah Timur" />
  <meta name="twitter:description" content="Pilihan paket wisata darat dan pelayaran phinisi Langkah Timur." />
  <meta name="twitter:image" content="https://langkahtimur-demo.id/assets/images/03-phinisi-deck.webp" />
```

KODE PENGGANTI:
```html
  <title>Paket Perjalanan — GANTI_NAMA_BRAND</title>
  <meta name="description" content="GANTI_DESKRIPSI_UNIK_HALAMAN_PAKET" />
  <meta name="robots" content="index, follow" />
  <link rel="canonical" href="https://GANTI_DOMAIN_FINAL/pages/paket.html" />
  <meta property="og:title" content="Paket Perjalanan — GANTI_NAMA_BRAND" />
  <meta property="og:description" content="GANTI_DESKRIPSI_UNIK_HALAMAN_PAKET" />
  <meta property="og:type" content="website" />
  <meta property="og:url" content="https://GANTI_DOMAIN_FINAL/pages/paket.html" />
  <meta property="og:image" content="https://GANTI_DOMAIN_FINAL/assets/images/03-phinisi-deck.webp" />
  <meta property="og:locale" content="id_ID" />
  <meta name="twitter:card" content="summary_large_image" />
  <meta name="twitter:title" content="Paket Perjalanan — GANTI_NAMA_BRAND" />
  <meta name="twitter:description" content="GANTI_DESKRIPSI_UNIK_HALAMAN_PAKET" />
  <meta name="twitter:image" content="https://GANTI_DOMAIN_FINAL/assets/images/03-phinisi-deck.webp" />
```
- **Pemeriksaan:** Sinkronkan `meta.paket.title` dan `meta.paket.desc` di `assets/js/translations.js` serta domain pada `BreadcrumbList`.

---

### F. Halaman 06 — Detail Paket & Itinerari (`pages/detail-paket.html`)

- **File aktual:** `pages/detail-paket.html`
- **Cari dengan Ctrl+F:** `<title>` dan `TouristTrip`

KODE SAAT INI:
```html
  <title>Detail Paket &amp; Itinerari — Langkah Timur</title>
  <meta name="description" content="Rundown harian ekspedisi Laut Flores dan Komodo 5 hari 4 malam, pilihan akomodasi, titik kunjungan, serta formulir konsultasi rute." />
  <meta name="robots" content="index, follow" />
  <link rel="canonical" href="https://langkahtimur-demo.id/pages/detail-paket.html" />
  <meta property="og:title" content="Detail Paket &amp; Itinerari — Langkah Timur" />
  <meta property="og:description" content="Contoh rundown perjalanan 5 hari 4 malam Laut Flores &amp; Komodo beserta formulir simulasi konsultasi rute." />
  <meta property="og:type" content="website" />
  <meta property="og:url" content="https://langkahtimur-demo.id/pages/detail-paket.html" />
  <meta property="og:image" content="https://langkahtimur-demo.id/assets/images/07-padar-phinisi-detail.webp" />
  <meta property="og:locale" content="id_ID" />
  <meta name="twitter:card" content="summary_large_image" />
  <meta name="twitter:title" content="Detail Paket &amp; Itinerari — Langkah Timur" />
  <meta name="twitter:description" content="Rundown harian ekspedisi Laut Flores &amp; Komodo oleh Langkah Timur." />
  <meta name="twitter:image" content="https://langkahtimur-demo.id/assets/images/07-padar-phinisi-detail.webp" />
```
```html
  <script type="application/ld+json">
  {
    "@context": "https://schema.org",
    "@type": "TouristTrip",
    "name": "Pelayaran Laut Flores & Komodo (5 Hari 4 Malam)",
    "description": "Contoh itinerari ekspedisi phinisi 5 hari 4 malam di perairan Komodo dan Laut Flores.",
    "touristType": ["Nature lovers", "Photographers", "Small groups"],
    "provider": {
      "@type": "TravelAgency",
      "name": "Langkah Timur",
      "url": "https://langkahtimur-demo.id/"
    }
  }
  </script>
```

KODE PENGGANTI:
```html
  <title>Detail Paket &amp; Itinerari — GANTI_NAMA_BRAND</title>
  <meta name="description" content="GANTI_DESKRIPSI_UNIK_ITINERARI" />
  <meta name="robots" content="index, follow" />
  <link rel="canonical" href="https://GANTI_DOMAIN_FINAL/pages/detail-paket.html" />
  <meta property="og:title" content="Detail Paket &amp; Itinerari — GANTI_NAMA_BRAND" />
  <meta property="og:description" content="GANTI_DESKRIPSI_UNIK_ITINERARI" />
  <meta property="og:type" content="website" />
  <meta property="og:url" content="https://GANTI_DOMAIN_FINAL/pages/detail-paket.html" />
  <meta property="og:image" content="https://GANTI_DOMAIN_FINAL/assets/images/07-padar-phinisi-detail.webp" />
  <meta property="og:locale" content="id_ID" />
  <meta name="twitter:card" content="summary_large_image" />
  <meta name="twitter:title" content="Detail Paket &amp; Itinerari — GANTI_NAMA_BRAND" />
  <meta name="twitter:description" content="GANTI_DESKRIPSI_UNIK_ITINERARI" />
  <meta name="twitter:image" content="https://GANTI_DOMAIN_FINAL/assets/images/07-padar-phinisi-detail.webp" />
```
```html
  <script type="application/ld+json">
  {
    "@context": "https://schema.org",
    "@type": "TouristTrip",
    "name": "GANTI_NAMA_PAKET_UTAMA",
    "description": "GANTI_DESKRIPSI_ITINERARI_ASLI",
    "touristType": ["Nature lovers", "Photographers", "Small groups"],
    "provider": {
      "@type": "TravelAgency",
      "name": "GANTI_NAMA_BRAND",
      "url": "https://GANTI_DOMAIN_FINAL/"
    }
  }
  </script>
```
- **Pemeriksaan:** Sinkronkan `meta.detail_paket.title` dan `meta.detail_paket.desc` di `assets/js/translations.js`.

---

### G. Halaman 07 — Aktivitas & Galeri (`pages/aktivitas.html`)

- **File aktual:** `pages/aktivitas.html`
- **Cari dengan Ctrl+F:** `<title>`

KODE SAAT INI:
```html
  <title>Aktivitas &amp; Pengalaman — Langkah Timur</title>
  <meta name="description" content="Pengalaman snorkeling terumbu karang, trekking sabana, pertemuan budaya tenun ikat, fotografi lanskap, serta galeri interaktif 12 foto." />
  <meta name="robots" content="index, follow" />
  <link rel="canonical" href="https://langkahtimur-demo.id/pages/aktivitas.html" />
  <meta property="og:title" content="Aktivitas &amp; Pengalaman — Langkah Timur" />
  <meta property="og:description" content="Aktivitas pilihan dan arsip galeri interaktif 12 foto Indonesia Timur oleh Langkah Timur." />
  <meta property="og:type" content="website" />
  <meta property="og:url" content="https://langkahtimur-demo.id/pages/aktivitas.html" />
  <meta property="og:image" content="https://langkahtimur-demo.id/assets/images/06-alor-reef.webp" />
  <meta property="og:locale" content="id_ID" />
  <meta name="twitter:card" content="summary_large_image" />
  <meta name="twitter:title" content="Aktivitas &amp; Pengalaman — Langkah Timur" />
  <meta name="twitter:description" content="Galeri interaktif 12 foto dan aktivitas kurasi Indonesia Timur." />
  <meta name="twitter:image" content="https://langkahtimur-demo.id/assets/images/06-alor-reef.webp" />
```

KODE PENGGANTI:
```html
  <title>Aktivitas &amp; Pengalaman — GANTI_NAMA_BRAND</title>
  <meta name="description" content="GANTI_DESKRIPSI_UNIK_AKTIVITAS_DAN_GALERI" />
  <meta name="robots" content="index, follow" />
  <link rel="canonical" href="https://GANTI_DOMAIN_FINAL/pages/aktivitas.html" />
  <meta property="og:title" content="Aktivitas &amp; Pengalaman — GANTI_NAMA_BRAND" />
  <meta property="og:description" content="GANTI_DESKRIPSI_UNIK_AKTIVITAS_DAN_GALERI" />
  <meta property="og:type" content="website" />
  <meta property="og:url" content="https://GANTI_DOMAIN_FINAL/pages/aktivitas.html" />
  <meta property="og:image" content="https://GANTI_DOMAIN_FINAL/assets/images/06-alor-reef.webp" />
  <meta property="og:locale" content="id_ID" />
  <meta name="twitter:card" content="summary_large_image" />
  <meta name="twitter:title" content="Aktivitas &amp; Pengalaman — GANTI_NAMA_BRAND" />
  <meta name="twitter:description" content="GANTI_DESKRIPSI_UNIK_AKTIVITAS_DAN_GALERI" />
  <meta name="twitter:image" content="https://GANTI_DOMAIN_FINAL/assets/images/06-alor-reef.webp" />
```
- **Pemeriksaan:** Pastikan seluruh 12 `alt` text foto diperbarui di `pages/aktivitas.html` **dan** key `img.01.alt` s.d. `img.12.alt` di `assets/js/translations.js`.

---

### H. Halaman 08 — Transportasi & Akomodasi (`pages/transportasi.html`)

- **File aktual:** `pages/transportasi.html`
- **Cari dengan Ctrl+F:** `<title>` dan `Pantai+Losari+Makassar`

KODE SAAT INI:
```html
  <title>Transportasi &amp; Akomodasi — Langkah Timur</title>
  <meta name="description" content="Informasi armada kapal phinisi, kendaraan darat, kelas akomodasi, fasilitas, alamat kantor demo dengan Google Maps, dan FAQ." />
  <meta name="robots" content="index, follow" />
  <link rel="canonical" href="https://langkahtimur-demo.id/pages/transportasi.html" />
  <meta property="og:title" content="Transportasi &amp; Akomodasi — Langkah Timur" />
  <meta property="og:description" content="Standar armada phinisi, SUV 4x4, kelas penginapan, serta kontak dan peta lokasi kantor demo Langkah Timur." />
  <meta property="og:type" content="website" />
  <meta property="og:url" content="https://langkahtimur-demo.id/pages/transportasi.html" />
  <meta property="og:image" content="https://langkahtimur-demo.id/assets/images/03-phinisi-deck.webp" />
  <meta property="og:locale" content="id_ID" />
  <meta name="twitter:card" content="summary_large_image" />
  <meta name="twitter:title" content="Transportasi &amp; Akomodasi — Langkah Timur" />
  <meta name="twitter:description" content="Armada laut, darat, pilihan akomodasi, dan lokasi kantor demo Langkah Timur." />
  <meta name="twitter:image" content="https://langkahtimur-demo.id/assets/images/03-phinisi-deck.webp" />
```
```html
            <iframe
              class="map-frame"
              title="Lokasi Kantor Demo Langkah Timur Makassar"
              loading="lazy"
              referrerpolicy="no-referrer-when-downgrade"
              src="https://www.google.com/maps?q=Pantai+Losari+Makassar+Sulawesi+Selatan&output=embed">
            </iframe>
```

KODE PENGGANTI:
```html
  <title>Transportasi &amp; Akomodasi — GANTI_NAMA_BRAND</title>
  <meta name="description" content="GANTI_DESKRIPSI_UNIK_ARMADA_DAN_KONTAK" />
  <meta name="robots" content="index, follow" />
  <link rel="canonical" href="https://GANTI_DOMAIN_FINAL/pages/transportasi.html" />
  <meta property="og:title" content="Transportasi &amp; Akomodasi — GANTI_NAMA_BRAND" />
  <meta property="og:description" content="GANTI_DESKRIPSI_UNIK_ARMADA_DAN_KONTAK" />
  <meta property="og:type" content="website" />
  <meta property="og:url" content="https://GANTI_DOMAIN_FINAL/pages/transportasi.html" />
  <meta property="og:image" content="https://GANTI_DOMAIN_FINAL/assets/images/03-phinisi-deck.webp" />
  <meta property="og:locale" content="id_ID" />
  <meta name="twitter:card" content="summary_large_image" />
  <meta name="twitter:title" content="Transportasi &amp; Akomodasi — GANTI_NAMA_BRAND" />
  <meta name="twitter:description" content="GANTI_DESKRIPSI_UNIK_ARMADA_DAN_KONTAK" />
  <meta name="twitter:image" content="https://GANTI_DOMAIN_FINAL/assets/images/03-phinisi-deck.webp" />
```
```html
            <iframe
              class="map-frame"
              title="Lokasi Kantor GANTI_NAMA_BRAND"
              loading="lazy"
              referrerpolicy="no-referrer-when-downgrade"
              src="https://www.google.com/maps?q=GANTI_ALAMAT_ATAU_KOORDINAT_ASLI&output=embed">
            </iframe>
```
- **Pemeriksaan:** Pastikan pin Google Maps mengarah tepat ke lokasi kantor pelanggan dan sinkronkan `meta.transportasi.title` / `meta.transportasi.desc` di `assets/js/translations.js`.

---

## Bagian 8 — Technical SEO (`sitemap.xml` & `robots.txt`)

- **File aktual:** `robots.txt` dan `sitemap.xml`
- Ganti seluruh `https://langkahtimur-demo.id` dengan domain HTTPS final pelanggan.
- Setelah online, daftarkan properti domain di **Google Search Console** dan kirimkan URL `https://GANTI_DOMAIN_FINAL/sitemap.xml`.

---

## Bagian 9 — Analytics & Tracking
**TIDAK DIGUNAKAN.** Website demo ini tidak memasang Google Analytics 4, Google Tag Manager, maupun Meta Pixel agar tidak mengirim data pelacakan tanpa persetujuan pemilik.
