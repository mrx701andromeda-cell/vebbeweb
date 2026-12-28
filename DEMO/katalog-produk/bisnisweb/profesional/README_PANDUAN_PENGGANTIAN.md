# Panduan Penggantian Konten & SEO — Pola & Bahan (D069)

Panduan ini mengikuti struktur aktual folder **`Pola_dan_Bahan_WEBSITE/`** (10 file HTML, 14 aset visual, 1 CSS, 2 JS). Gunakan editor teks seperti VS Code atau Notepad++ agar pencarian `Ctrl+F` dan penyorotan sintaks HTML berjalan akurat.

---

## 1. Aturan Penting Sebelum Mengedit

- **Jangan memindahkan atau mengganti nama folder/file** agar seluruh tautan relatif (`assets/...`, `../assets/...`, `pages/...`) tetap valid.
- **Pertahankan atribut `data-i18n*`** pada elemen teks yang ingin ikut berganti ketika pengguna menekan tombol **ID / EN**.
- Selalu simpan file dalam encoding **UTF-8**.
- Setelah selesai, uji kembali dengan membuka situs lewat server lokal (`python3 -m http.server 8080`).

---

## 2. Mengganti Identitas Brand, Kontak & WhatsApp

1. **Nomor WhatsApp:** Tekan `Ctrl+Shift+F` (pencarian lintas file), cari **`6281311223344`**, lalu ganti dengan nomor WhatsApp bisnis format `62...` (tanpa `+` atau spasi). Berlaku di HTML dan `assets/js/main.js`.
2. **Telepon tampil & Email:** Cari **`+62 813-1122-3344`** dan **`halo@poladanbahan.example`** di seluruh folder (termasuk `assets/js/translations.js` dan tag JSON-LD di `<head>`).
3. **Alamat Atelier:** Cari **`Jl. Progo No. 14`** dan ganti di `pages/pengiriman-pengembalian.html`, footer HTML, `assets/js/translations.js`, serta JSON-LD.

---

## 3. Mengganti 14 Aset Visual (`assets/images/`)

Agar kode HTML tidak perlu diubah, simpan foto/diagram baru dengan **nama file yang persis sama** (atau perbarui atribut `src` jika memakai nama baru):

| Nama File | Jenis | Penggunaan Utama |
| --- | --- | --- |
| `pb-01-hero-atelier.jpg` | Foto | Hero utama `index.html` & gambar `og:image` default |
| `pb-02-linen-weave.jpg` | Foto | Tekstil linen alami (beranda, kategori, katalog, detail) |
| `pb-03-ceramic-vessels.jpg` | Foto | Keramik stoneware matte |
| `pb-04-brass-hardware.jpg` | Foto | Perangkat logam & tembaga |
| `pb-05-wood-stone-samples.jpg` | Foto | Sampel kayu & batu arsitektural |
| `pb-06-table-throw.jpg` | Foto | Tekstil meja / produk unggulan |
| `pb-07-spec-linen-sheet.svg` | Diagram SVG | Lembar spesifikasi kain (`pages/detail-produk.html`) |
| `pb-08-swatch-palette.svg` | Diagram SVG | Palet warna sampel (`pages/detail-produk.html` / `koleksi-varian.html`) |
| `pb-09-size-guide.svg` | Diagram SVG | Panduan ukuran potong (`pages/detail-produk.html`) |
| `pb-10-care-symbols.svg` | Diagram SVG | Simbol panduan perawatan (`pages/detail-produk.html`) |
| `pb-11-bundle-matrix.svg` | Diagram SVG | Matriks paket bundle (`pages/promo-penawaran.html`) |
| `pb-12-order-workflow.svg` | Diagram SVG | Diagram alur pemesanan (`pages/panduan-pemesanan.html`) |
| `pb-13-shipping-zones.svg` | Diagram SVG | Zona ekspedisi & estimasi kirim (`pages/pengiriman-pengembalian.html`) |
| `pb-14-atelier-map.svg` | Diagram SVG | Denah akses atelier (`pages/pengiriman-pengembalian.html`) |

> Jumlah total aset visual dijaga tepat **14 file unik** di `assets/images/`.

---

## 4. Mengganti Teks, Harga, SKU & Terjemahan Dwibahasa (`ID / EN`)

- Buka **`assets/js/translations.js`**.
- Terdapat dua objek simetris: `id: { ... }` (239 kunci) dan `en: { ... }` (239 kunci).
- Setiap kali Anda mengubah teks suatu kunci di blok `id`, perbarui juga padanannya di blok `en`.
- Untuk mengubah **kategori filter atau daftar kartu SKU** di `pages/katalog-produk.html`, pastikan atribut `data-category` dan teks nama/SKU pada HTML tetap sesuai agar filter dan pencarian `#pb-search` akurat.

---

## 5. Mengganti Promo, Testimoni & FAQ

- **Promo & Bundle:** `pages/promo-penawaran.html` (+ SVG `pb-11-bundle-matrix.svg` dan kunci promo di `translations.js`).
- **Produk Unggulan & Testimoni:** `pages/produk-unggulan.html` (slide testimoni di `[data-slide]`).
- **FAQ & Alur Pemesanan:** `pages/panduan-pemesanan.html` (accordion `.accordion-trigger` dan SVG `pb-12-order-workflow.svg`).

---

## 6. Mengganti `sitemap.xml` dan `robots.txt`

1. Buka **`sitemap.xml`** → `Ctrl+F`: `GANTI_DENGAN_DOMAIN_FINAL` → ganti semua dengan `www.domainbisnisanda.com` (sesuai domain HTTPS final).
2. Buka **`robots.txt`** → `Ctrl+F`: `GANTI_DENGAN_DOMAIN_FINAL` → ganti baris `Sitemap:` agar menunjuk ke `https://www.domainbisnisanda.com/sitemap.xml`.

---

## 7. Panduan Penggantian SEO Lengkap Per Halaman

### Section 7A — Kode HTML Verbatim Per Halaman (`A` s.d. `K`)

Setiap blok **`KODE SAAT INI`** di bawah ini disalin **persis sama (verbatim)** dari file HTML aktual di dalam paket ini. Anda dapat mencarinya langsung dengan `Ctrl+F` dan menggantinya dengan blok **`KODE PENGGANTI`** setelah menyesuaikan domain, judul, deskripsi, dan data bisnis Anda.

### Beranda Brand — `index.html`

#### A. Title Tag (`<title>`)

- **File:** `index.html`
- **Pencarian:** `Ctrl+F`: `<title>`
- **Posisi pemasangan:** Ganti baris yang sama di dalam blok `<head>`.

**KODE SAAT INI:**
```html
  <title>Pola &amp; Bahan — Katalog Tekstil, Keramik &amp; Material Interior</title>
```

**KODE PENGGANTI:**
```html
  <title>Judul Halaman Baru — Beranda Brand | NAMA_BRAND_ANDA</title>
```

- **Boleh / tidak boleh diubah:** Boleh diubah: teks di antara `<title>` dan `</title>` (idealnya 50–65 karakter, unik per halaman). Jangan hapus tag `<title>` dan `</title>`. Saat pengguna mengganti bahasa ID/EN, perbarui pula kunci title halaman di `assets/js/translations.js`.

#### B. Meta Description

- **File:** `index.html`
- **Pencarian:** `Ctrl+F`: `name="description"`
- **Posisi pemasangan:** Ganti baris yang sama tepat di bawah `<title>`.

**KODE SAAT INI:**
```html
  <meta name="description" content="Katalog produk kurasi tekstil linen alami, keramik matte stoneware, perangkat logam tembaga, dan sampel material arsitektural. Data demo." />
```

**KODE PENGGANTI:**
```html
  <meta name="description" content="DESKRIPSI_SINGKAT_HALAMAN_ANDA untuk Beranda Brand (idealnya 120–155 karakter)." />
```

- **Boleh / tidak boleh diubah:** Boleh diubah: isi atribut `content="..."`. Jangan ubah `name="description"` atau menghapus tanda kutip ganda.

#### C. Meta Robots

- **File:** `index.html`
- **Pencarian:** `Ctrl+F`: `name="robots"`
- **Posisi pemasangan:** Pertahankan di bawah meta description.

**KODE SAAT INI:**
```html
  <meta name="robots" content="index, follow" />
```

**KODE PENGGANTI:**
```html
  <meta name="robots" content="index, follow" />
```

- **Boleh / tidak boleh diubah:** Biarkan `index, follow` agar halaman diindeks Google. Hanya ubah ke `noindex, nofollow` selama masa staging/uji coba.

#### D. Canonical URL

- **File:** `index.html`
- **Pencarian:** `Ctrl+F`: `rel="canonical"`
- **Posisi pemasangan:** Ganti baris yang sama dengan domain HTTPS produksi.

**KODE SAAT INI:**
```html
  <link rel="canonical" href="https://GANTI_DENGAN_DOMAIN_FINAL/" />
```

**KODE PENGGANTI:**
```html
  <link rel="canonical" href="https://www.domainbisnisanda.com/" />
```

- **Boleh / tidak boleh diubah:** Boleh diubah: domain dan path di dalam `href="..."`. Jangan tambahkan parameter tracking (`?utm=...`) dan pastikan sama persis dengan URL di `sitemap.xml`.

#### E. Favicon

- **File:** `index.html`
- **Pencarian:** `Ctrl+F`: `rel="icon"`
- **Posisi pemasangan:** Ganti baris yang sama jika ingin memakai icon baru.

**KODE SAAT INI:**
```html
  <link rel="icon" type="image/svg+xml" href="favicon.svg" />
```

**KODE PENGGANTI:**
```html
  <link rel="icon" type="image/svg+xml" href="favicon.svg" />
```

- **Boleh / tidak boleh diubah:** Ganti file `favicon.svg` di root untuk mengganti logo tab browser. Jangan ubah path relatif (`favicon.svg` untuk `index.html`, `../favicon.svg` untuk `pages/*.html`).

#### F. Open Graph (`og:*`) — Preview WhatsApp / Facebook / LinkedIn

- **File:** `index.html`
- **Pencarian:** `Ctrl+F`: `property="og:type"`
- **Posisi pemasangan:** Ganti keenam baris `og:*` secara utuh di dalam `<head>`.

**KODE SAAT INI:**
```html
  <meta property="og:type" content="website" />
  <meta property="og:locale" content="id_ID" />
  <meta property="og:title" content="Pola &amp; Bahan — Katalog Tekstil, Keramik &amp; Material Interior" />
  <meta property="og:description" content="Katalog produk kurasi tekstil linen alami, keramik matte stoneware, perangkat logam tembaga, dan sampel material arsitektural. Data demo." />
  <meta property="og:url" content="https://GANTI_DENGAN_DOMAIN_FINAL/" />
  <meta property="og:image" content="https://GANTI_DENGAN_DOMAIN_FINAL/assets/images/pb-01-hero-atelier.jpg" />
```

**KODE PENGGANTI:**
```html
  <meta property="og:type" content="website" />
  <meta property="og:locale" content="id_ID" />
  <meta property="og:title" content="Judul Halaman Baru — Beranda Brand | NAMA_BRAND_ANDA" />
  <meta property="og:description" content="DESKRIPSI_SINGKAT_HALAMAN_ANDA untuk Beranda Brand (idealnya 120–155 karakter)." />
  <meta property="og:url" content="https://www.domainbisnisanda.com/" />
  <meta property="og:image" content="https://www.domainbisnisanda.com/assets/images/pb-01-hero-atelier.jpg" />
```

- **Boleh / tidak boleh diubah:** Boleh diubah: nilai `content` pada `og:title`, `og:description`, `og:url`, dan `og:image`. Gunakan URL absolut `https://` untuk `og:image` (bukan path lokal). Jangan ubah nama atribut `property="og:*"`.

#### G. Twitter Card (`twitter:*`)

- **File:** `index.html`
- **Pencarian:** `Ctrl+F`: `name="twitter:card"`
- **Posisi pemasangan:** Ganti keempat baris `twitter:*` tepat di bawah blok Open Graph.

**KODE SAAT INI:**
```html
  <meta name="twitter:card" content="summary_large_image" />
  <meta name="twitter:title" content="Pola &amp; Bahan — Katalog Tekstil, Keramik &amp; Material Interior" />
  <meta name="twitter:description" content="Katalog produk kurasi tekstil linen alami, keramik matte stoneware, perangkat logam tembaga, dan sampel material arsitektural. Data demo." />
  <meta name="twitter:image" content="https://GANTI_DENGAN_DOMAIN_FINAL/assets/images/pb-01-hero-atelier.jpg" />
```

**KODE PENGGANTI:**
```html
  <meta name="twitter:card" content="summary_large_image" />
  <meta name="twitter:title" content="Judul Halaman Baru — Beranda Brand | NAMA_BRAND_ANDA" />
  <meta name="twitter:description" content="DESKRIPSI_SINGKAT_HALAMAN_ANDA untuk Beranda Brand (idealnya 120–155 karakter)." />
  <meta name="twitter:image" content="https://www.domainbisnisanda.com/assets/images/pb-01-hero-atelier.jpg" />
```

- **Boleh / tidak boleh diubah:** Boleh diubah: `twitter:title`, `twitter:description`, dan `twitter:image`. Pertahankan `summary_large_image` agar pratinjau kartu tampil besar.

#### H. JSON-LD Structured Data (`@type: "Store"`)

- **File:** `index.html`
- **Pencarian:** `Ctrl+F`: `application/ld+json`
- **Posisi pemasangan:** Ganti satu baris `<script type="application/ld+json">...</script>` tepat sebelum `</head>`.

**KODE SAAT INI:**
```html
  <script type="application/ld+json">{"@context": "https://schema.org", "@type": "Store", "name": "Pola & Bahan", "url": "https://GANTI_DENGAN_DOMAIN_FINAL/", "description": "Katalog produk kurasi tekstil linen alami, keramik matte stoneware, perangkat logam tembaga, dan sampel material arsitektural. Data demo.", "telephone": "+62 813-1122-3344", "email": "halo@poladanbahan.example", "image": "https://GANTI_DENGAN_DOMAIN_FINAL/assets/images/pb-01-hero-atelier.jpg", "address": {"@type": "PostalAddress", "streetAddress": "Jl. Progo No. 14", "addressLocality": "Bandung", "addressRegion": "Jawa Barat", "postalCode": "40115", "addressCountry": "ID"}}</script>
```

**KODE PENGGANTI:**
```html
  <script type="application/ld+json">{"@context": "https://schema.org", "@type": "Store", "name": "NAMA_BRAND_ANDA", "url": "https://www.domainbisnisanda.com/", "description": "DESKRIPSI_SINGKAT_HALAMAN_ANDA (maks 155 karakter).", "telephone": "+62 812-3456-7890", "email": "halo@domainbisnisanda.com", "image": "https://www.domainbisnisanda.com/assets/images/pb-01-hero-atelier.jpg", "address": {"@type": "PostalAddress", "streetAddress": "Jl. Alamat Bisnis No. 1", "addressLocality": "Kota Anda", "addressRegion": "Provinsi Anda", "postalCode": "12345", "addressCountry": "ID"}}</script>
```

- **Boleh / tidak boleh diubah:** Boleh diubah: nilai `name`, `url`, `description`, `telephone`, `email`, `image`, dan `address`. Wajib format JSON valid (tanda kutip ganda, tanpa koma berlebih di akhir objek). Jangan ubah `@context` maupun `@type` kecuali bisnis memang berubah jenis schema.

#### I. Kamus Terjemahan Metadata (ID & EN)

- **File:** `index.html`
- **Pencarian:** `Ctrl+F`: `"meta.` di `assets/js/translations.js`
- **Posisi pemasangan:** Sesuaikan judul dan deskripsi halaman untuk mode Bahasa Indonesia (`id`) dan English (`en`).
- **Kondisi saat ini:** File: `assets/js/translations.js` — kunci `meta.*` (bukan di `<head>` HTML)
- **Tindakan / Pengganti:** Lihat Section 4 (Panduan Penggantian Teks & Bahasa) — perbarui kunci `meta.*` secara berpasangan pada objek `id` dan `en`.

- **Boleh / tidak boleh diubah:** Jangan hapus nama kunci, jangan sampai ada koma hilang di akhir baris JSON/JS, dan pastikan jumlah kunci `id` selalu sama dengan `en`.

#### J. Struktur Heading (`<h1>` tunggal)

- **File:** `index.html`
- **Pencarian:** `Ctrl+F`: `<h1`
- **Posisi pemasangan:** Jangan menambah `<h1>` kedua untuk judul bagian — gunakan `<h2>` atau `<h3>`.
- **Kondisi saat ini:** Pastikan tetap **tepat 1 tag `<h1>`** di dalam `<main>` pada halaman ini.
- **Tindakan / Pengganti:** Ubah teks di dalam `<h1>...</h1>` beserta padanan `data-i18n` di `assets/js/translations.js`.

- **Boleh / tidak boleh diubah:** Menjaga satu `<h1>` per halaman membantu konsistensi struktur semantik SEO.

#### K. Audit Placeholder Sebelum Upload

- **File:** `index.html`
- **Pencarian:** `Ctrl+F`: `GANTI_DENGAN_DOMAIN_FINAL`
- **Posisi pemasangan:** Setelah selesai mengedit, lakukan pencarian global di seluruh folder.
- **Kondisi saat ini:** Nilai saat ini di file ini: `Pola &amp; Bahan — Katalog Tekstil, Keramik &amp; Material I...` / `Katalog produk kurasi tekstil linen alami, keramik matt...`
- **Tindakan / Pengganti:** Pastikan **0 kemunculan** `GANTI_DENGAN_DOMAIN_FINAL`, `6281311223344`, dan `halo@poladanbahan.example` yang masih tertinggal.

- **Boleh / tidak boleh diubah:** Verifikasi juga `sitemap.xml` dan `robots.txt` sudah memakai domain yang sama.

### Tentang Brand — `pages/tentang-brand.html`

#### A. Title Tag (`<title>`)

- **File:** `pages/tentang-brand.html`
- **Pencarian:** `Ctrl+F`: `<title>`
- **Posisi pemasangan:** Ganti baris yang sama di dalam blok `<head>`.

**KODE SAAT INI:**
```html
  <title>Tentang Brand — Filosofi &amp; Kurasi | Pola &amp; Bahan</title>
```

**KODE PENGGANTI:**
```html
  <title>Judul Halaman Baru — Tentang Brand | NAMA_BRAND_ANDA</title>
```

- **Boleh / tidak boleh diubah:** Boleh diubah: teks di antara `<title>` dan `</title>` (idealnya 50–65 karakter, unik per halaman). Jangan hapus tag `<title>` dan `</title>`. Saat pengguna mengganti bahasa ID/EN, perbarui pula kunci title halaman di `assets/js/translations.js`.

#### B. Meta Description

- **File:** `pages/tentang-brand.html`
- **Pencarian:** `Ctrl+F`: `name="description"`
- **Posisi pemasangan:** Ganti baris yang sama tepat di bawah `<title>`.

**KODE SAAT INI:**
```html
  <meta name="description" content="Cerita, nilai material jujur, proses kurasi perajin lokal, dan standar kualitas Pola &amp; Bahan." />
```

**KODE PENGGANTI:**
```html
  <meta name="description" content="DESKRIPSI_SINGKAT_HALAMAN_ANDA untuk Tentang Brand (idealnya 120–155 karakter)." />
```

- **Boleh / tidak boleh diubah:** Boleh diubah: isi atribut `content="..."`. Jangan ubah `name="description"` atau menghapus tanda kutip ganda.

#### C. Meta Robots

- **File:** `pages/tentang-brand.html`
- **Pencarian:** `Ctrl+F`: `name="robots"`
- **Posisi pemasangan:** Pertahankan di bawah meta description.

**KODE SAAT INI:**
```html
  <meta name="robots" content="index, follow" />
```

**KODE PENGGANTI:**
```html
  <meta name="robots" content="index, follow" />
```

- **Boleh / tidak boleh diubah:** Biarkan `index, follow` agar halaman diindeks Google. Hanya ubah ke `noindex, nofollow` selama masa staging/uji coba.

#### D. Canonical URL

- **File:** `pages/tentang-brand.html`
- **Pencarian:** `Ctrl+F`: `rel="canonical"`
- **Posisi pemasangan:** Ganti baris yang sama dengan domain HTTPS produksi.

**KODE SAAT INI:**
```html
  <link rel="canonical" href="https://GANTI_DENGAN_DOMAIN_FINAL/pages/tentang-brand.html" />
```

**KODE PENGGANTI:**
```html
  <link rel="canonical" href="https://www.domainbisnisanda.com/pages/tentang-brand.html" />
```

- **Boleh / tidak boleh diubah:** Boleh diubah: domain dan path di dalam `href="..."`. Jangan tambahkan parameter tracking (`?utm=...`) dan pastikan sama persis dengan URL di `sitemap.xml`.

#### E. Favicon

- **File:** `pages/tentang-brand.html`
- **Pencarian:** `Ctrl+F`: `rel="icon"`
- **Posisi pemasangan:** Ganti baris yang sama jika ingin memakai icon baru.

**KODE SAAT INI:**
```html
  <link rel="icon" type="image/svg+xml" href="../favicon.svg" />
```

**KODE PENGGANTI:**
```html
  <link rel="icon" type="image/svg+xml" href="../favicon.svg" />
```

- **Boleh / tidak boleh diubah:** Ganti file `favicon.svg` di root untuk mengganti logo tab browser. Jangan ubah path relatif (`favicon.svg` untuk `index.html`, `../favicon.svg` untuk `pages/*.html`).

#### F. Open Graph (`og:*`) — Preview WhatsApp / Facebook / LinkedIn

- **File:** `pages/tentang-brand.html`
- **Pencarian:** `Ctrl+F`: `property="og:type"`
- **Posisi pemasangan:** Ganti keenam baris `og:*` secara utuh di dalam `<head>`.

**KODE SAAT INI:**
```html
  <meta property="og:type" content="website" />
  <meta property="og:locale" content="id_ID" />
  <meta property="og:title" content="Tentang Brand — Filosofi &amp; Kurasi | Pola &amp; Bahan" />
  <meta property="og:description" content="Cerita, nilai material jujur, proses kurasi perajin lokal, dan standar kualitas Pola &amp; Bahan." />
  <meta property="og:url" content="https://GANTI_DENGAN_DOMAIN_FINAL/pages/tentang-brand.html" />
  <meta property="og:image" content="https://GANTI_DENGAN_DOMAIN_FINAL/assets/images/pb-01-hero-atelier.jpg" />
```

**KODE PENGGANTI:**
```html
  <meta property="og:type" content="website" />
  <meta property="og:locale" content="id_ID" />
  <meta property="og:title" content="Judul Halaman Baru — Tentang Brand | NAMA_BRAND_ANDA" />
  <meta property="og:description" content="DESKRIPSI_SINGKAT_HALAMAN_ANDA untuk Tentang Brand (idealnya 120–155 karakter)." />
  <meta property="og:url" content="https://www.domainbisnisanda.com/pages/tentang-brand.html" />
  <meta property="og:image" content="https://www.domainbisnisanda.com/assets/images/pb-01-hero-atelier.jpg" />
```

- **Boleh / tidak boleh diubah:** Boleh diubah: nilai `content` pada `og:title`, `og:description`, `og:url`, dan `og:image`. Gunakan URL absolut `https://` untuk `og:image` (bukan path lokal). Jangan ubah nama atribut `property="og:*"`.

#### G. Twitter Card (`twitter:*`)

- **File:** `pages/tentang-brand.html`
- **Pencarian:** `Ctrl+F`: `name="twitter:card"`
- **Posisi pemasangan:** Ganti keempat baris `twitter:*` tepat di bawah blok Open Graph.

**KODE SAAT INI:**
```html
  <meta name="twitter:card" content="summary_large_image" />
  <meta name="twitter:title" content="Tentang Brand — Filosofi &amp; Kurasi | Pola &amp; Bahan" />
  <meta name="twitter:description" content="Cerita, nilai material jujur, proses kurasi perajin lokal, dan standar kualitas Pola &amp; Bahan." />
  <meta name="twitter:image" content="https://GANTI_DENGAN_DOMAIN_FINAL/assets/images/pb-01-hero-atelier.jpg" />
```

**KODE PENGGANTI:**
```html
  <meta name="twitter:card" content="summary_large_image" />
  <meta name="twitter:title" content="Judul Halaman Baru — Tentang Brand | NAMA_BRAND_ANDA" />
  <meta name="twitter:description" content="DESKRIPSI_SINGKAT_HALAMAN_ANDA untuk Tentang Brand (idealnya 120–155 karakter)." />
  <meta name="twitter:image" content="https://www.domainbisnisanda.com/assets/images/pb-01-hero-atelier.jpg" />
```

- **Boleh / tidak boleh diubah:** Boleh diubah: `twitter:title`, `twitter:description`, dan `twitter:image`. Pertahankan `summary_large_image` agar pratinjau kartu tampil besar.

#### H. JSON-LD Structured Data (`@type: "Store"`)

- **File:** `pages/tentang-brand.html`
- **Pencarian:** `Ctrl+F`: `application/ld+json`
- **Posisi pemasangan:** Ganti satu baris `<script type="application/ld+json">...</script>` tepat sebelum `</head>`.

**KODE SAAT INI:**
```html
  <script type="application/ld+json">{"@context": "https://schema.org", "@type": "Store", "name": "Pola & Bahan", "url": "https://GANTI_DENGAN_DOMAIN_FINAL/pages/tentang-brand.html", "description": "Cerita, nilai material jujur, proses kurasi perajin lokal, dan standar kualitas Pola & Bahan.", "telephone": "+62 813-1122-3344", "email": "halo@poladanbahan.example", "image": "https://GANTI_DENGAN_DOMAIN_FINAL/assets/images/pb-01-hero-atelier.jpg", "address": {"@type": "PostalAddress", "streetAddress": "Jl. Progo No. 14", "addressLocality": "Bandung", "addressRegion": "Jawa Barat", "postalCode": "40115", "addressCountry": "ID"}}</script>
```

**KODE PENGGANTI:**
```html
  <script type="application/ld+json">{"@context": "https://schema.org", "@type": "Store", "name": "NAMA_BRAND_ANDA", "url": "https://www.domainbisnisanda.com/pages/tentang-brand.html", "description": "DESKRIPSI_SINGKAT_HALAMAN_ANDA (maks 155 karakter).", "telephone": "+62 812-3456-7890", "email": "halo@domainbisnisanda.com", "image": "https://www.domainbisnisanda.com/assets/images/pb-01-hero-atelier.jpg", "address": {"@type": "PostalAddress", "streetAddress": "Jl. Alamat Bisnis No. 1", "addressLocality": "Kota Anda", "addressRegion": "Provinsi Anda", "postalCode": "12345", "addressCountry": "ID"}}</script>
```

- **Boleh / tidak boleh diubah:** Boleh diubah: nilai `name`, `url`, `description`, `telephone`, `email`, `image`, dan `address`. Wajib format JSON valid (tanda kutip ganda, tanpa koma berlebih di akhir objek). Jangan ubah `@context` maupun `@type` kecuali bisnis memang berubah jenis schema.

#### I. Kamus Terjemahan Metadata (ID & EN)

- **File:** `pages/tentang-brand.html`
- **Pencarian:** `Ctrl+F`: `"meta.` di `assets/js/translations.js`
- **Posisi pemasangan:** Sesuaikan judul dan deskripsi halaman untuk mode Bahasa Indonesia (`id`) dan English (`en`).
- **Kondisi saat ini:** File: `assets/js/translations.js` — kunci `meta.*` (bukan di `<head>` HTML)
- **Tindakan / Pengganti:** Lihat Section 4 (Panduan Penggantian Teks & Bahasa) — perbarui kunci `meta.*` secara berpasangan pada objek `id` dan `en`.

- **Boleh / tidak boleh diubah:** Jangan hapus nama kunci, jangan sampai ada koma hilang di akhir baris JSON/JS, dan pastikan jumlah kunci `id` selalu sama dengan `en`.

#### J. Struktur Heading (`<h1>` tunggal)

- **File:** `pages/tentang-brand.html`
- **Pencarian:** `Ctrl+F`: `<h1`
- **Posisi pemasangan:** Jangan menambah `<h1>` kedua untuk judul bagian — gunakan `<h2>` atau `<h3>`.
- **Kondisi saat ini:** Pastikan tetap **tepat 1 tag `<h1>`** di dalam `<main>` pada halaman ini.
- **Tindakan / Pengganti:** Ubah teks di dalam `<h1>...</h1>` beserta padanan `data-i18n` di `assets/js/translations.js`.

- **Boleh / tidak boleh diubah:** Menjaga satu `<h1>` per halaman membantu konsistensi struktur semantik SEO.

#### K. Audit Placeholder Sebelum Upload

- **File:** `pages/tentang-brand.html`
- **Pencarian:** `Ctrl+F`: `GANTI_DENGAN_DOMAIN_FINAL`
- **Posisi pemasangan:** Setelah selesai mengedit, lakukan pencarian global di seluruh folder.
- **Kondisi saat ini:** Nilai saat ini di file ini: `Tentang Brand — Filosofi &amp; Kurasi | Pola &amp; Bahan` / `Cerita, nilai material jujur, proses kurasi perajin lok...`
- **Tindakan / Pengganti:** Pastikan **0 kemunculan** `GANTI_DENGAN_DOMAIN_FINAL`, `6281311223344`, dan `halo@poladanbahan.example` yang masih tertinggal.

- **Boleh / tidak boleh diubah:** Verifikasi juga `sitemap.xml` dan `robots.txt` sudah memakai domain yang sama.

### Kategori Produk — `pages/kategori-produk.html`

#### A. Title Tag (`<title>`)

- **File:** `pages/kategori-produk.html`
- **Pencarian:** `Ctrl+F`: `<title>`
- **Posisi pemasangan:** Ganti baris yang sama di dalam blok `<head>`.

**KODE SAAT INI:**
```html
  <title>Kategori Produk — Tekstil, Keramik, Logam &amp; Sampel | Pola &amp; Bahan</title>
```

**KODE PENGGANTI:**
```html
  <title>Judul Halaman Baru — Kategori Produk | NAMA_BRAND_ANDA</title>
```

- **Boleh / tidak boleh diubah:** Boleh diubah: teks di antara `<title>` dan `</title>` (idealnya 50–65 karakter, unik per halaman). Jangan hapus tag `<title>` dan `</title>`. Saat pengguna mengganti bahasa ID/EN, perbarui pula kunci title halaman di `assets/js/translations.js`.

#### B. Meta Description

- **File:** `pages/kategori-produk.html`
- **Pencarian:** `Ctrl+F`: `name="description"`
- **Posisi pemasangan:** Ganti baris yang sama tepat di bawah `<title>`.

**KODE SAAT INI:**
```html
  <meta name="description" content="Daftar kategori utama Pola &amp; Bahan lengkap dengan deskripsi teknis, visual produk, dan tautan filter katalog." />
```

**KODE PENGGANTI:**
```html
  <meta name="description" content="DESKRIPSI_SINGKAT_HALAMAN_ANDA untuk Kategori Produk (idealnya 120–155 karakter)." />
```

- **Boleh / tidak boleh diubah:** Boleh diubah: isi atribut `content="..."`. Jangan ubah `name="description"` atau menghapus tanda kutip ganda.

#### C. Meta Robots

- **File:** `pages/kategori-produk.html`
- **Pencarian:** `Ctrl+F`: `name="robots"`
- **Posisi pemasangan:** Pertahankan di bawah meta description.

**KODE SAAT INI:**
```html
  <meta name="robots" content="index, follow" />
```

**KODE PENGGANTI:**
```html
  <meta name="robots" content="index, follow" />
```

- **Boleh / tidak boleh diubah:** Biarkan `index, follow` agar halaman diindeks Google. Hanya ubah ke `noindex, nofollow` selama masa staging/uji coba.

#### D. Canonical URL

- **File:** `pages/kategori-produk.html`
- **Pencarian:** `Ctrl+F`: `rel="canonical"`
- **Posisi pemasangan:** Ganti baris yang sama dengan domain HTTPS produksi.

**KODE SAAT INI:**
```html
  <link rel="canonical" href="https://GANTI_DENGAN_DOMAIN_FINAL/pages/kategori-produk.html" />
```

**KODE PENGGANTI:**
```html
  <link rel="canonical" href="https://www.domainbisnisanda.com/pages/kategori-produk.html" />
```

- **Boleh / tidak boleh diubah:** Boleh diubah: domain dan path di dalam `href="..."`. Jangan tambahkan parameter tracking (`?utm=...`) dan pastikan sama persis dengan URL di `sitemap.xml`.

#### E. Favicon

- **File:** `pages/kategori-produk.html`
- **Pencarian:** `Ctrl+F`: `rel="icon"`
- **Posisi pemasangan:** Ganti baris yang sama jika ingin memakai icon baru.

**KODE SAAT INI:**
```html
  <link rel="icon" type="image/svg+xml" href="../favicon.svg" />
```

**KODE PENGGANTI:**
```html
  <link rel="icon" type="image/svg+xml" href="../favicon.svg" />
```

- **Boleh / tidak boleh diubah:** Ganti file `favicon.svg` di root untuk mengganti logo tab browser. Jangan ubah path relatif (`favicon.svg` untuk `index.html`, `../favicon.svg` untuk `pages/*.html`).

#### F. Open Graph (`og:*`) — Preview WhatsApp / Facebook / LinkedIn

- **File:** `pages/kategori-produk.html`
- **Pencarian:** `Ctrl+F`: `property="og:type"`
- **Posisi pemasangan:** Ganti keenam baris `og:*` secara utuh di dalam `<head>`.

**KODE SAAT INI:**
```html
  <meta property="og:type" content="website" />
  <meta property="og:locale" content="id_ID" />
  <meta property="og:title" content="Kategori Produk — Tekstil, Keramik, Logam &amp; Sampel | Pola &amp; Bahan" />
  <meta property="og:description" content="Daftar kategori utama Pola &amp; Bahan lengkap dengan deskripsi teknis, visual produk, dan tautan filter katalog." />
  <meta property="og:url" content="https://GANTI_DENGAN_DOMAIN_FINAL/pages/kategori-produk.html" />
  <meta property="og:image" content="https://GANTI_DENGAN_DOMAIN_FINAL/assets/images/pb-01-hero-atelier.jpg" />
```

**KODE PENGGANTI:**
```html
  <meta property="og:type" content="website" />
  <meta property="og:locale" content="id_ID" />
  <meta property="og:title" content="Judul Halaman Baru — Kategori Produk | NAMA_BRAND_ANDA" />
  <meta property="og:description" content="DESKRIPSI_SINGKAT_HALAMAN_ANDA untuk Kategori Produk (idealnya 120–155 karakter)." />
  <meta property="og:url" content="https://www.domainbisnisanda.com/pages/kategori-produk.html" />
  <meta property="og:image" content="https://www.domainbisnisanda.com/assets/images/pb-01-hero-atelier.jpg" />
```

- **Boleh / tidak boleh diubah:** Boleh diubah: nilai `content` pada `og:title`, `og:description`, `og:url`, dan `og:image`. Gunakan URL absolut `https://` untuk `og:image` (bukan path lokal). Jangan ubah nama atribut `property="og:*"`.

#### G. Twitter Card (`twitter:*`)

- **File:** `pages/kategori-produk.html`
- **Pencarian:** `Ctrl+F`: `name="twitter:card"`
- **Posisi pemasangan:** Ganti keempat baris `twitter:*` tepat di bawah blok Open Graph.

**KODE SAAT INI:**
```html
  <meta name="twitter:card" content="summary_large_image" />
  <meta name="twitter:title" content="Kategori Produk — Tekstil, Keramik, Logam &amp; Sampel | Pola &amp; Bahan" />
  <meta name="twitter:description" content="Daftar kategori utama Pola &amp; Bahan lengkap dengan deskripsi teknis, visual produk, dan tautan filter katalog." />
  <meta name="twitter:image" content="https://GANTI_DENGAN_DOMAIN_FINAL/assets/images/pb-01-hero-atelier.jpg" />
```

**KODE PENGGANTI:**
```html
  <meta name="twitter:card" content="summary_large_image" />
  <meta name="twitter:title" content="Judul Halaman Baru — Kategori Produk | NAMA_BRAND_ANDA" />
  <meta name="twitter:description" content="DESKRIPSI_SINGKAT_HALAMAN_ANDA untuk Kategori Produk (idealnya 120–155 karakter)." />
  <meta name="twitter:image" content="https://www.domainbisnisanda.com/assets/images/pb-01-hero-atelier.jpg" />
```

- **Boleh / tidak boleh diubah:** Boleh diubah: `twitter:title`, `twitter:description`, dan `twitter:image`. Pertahankan `summary_large_image` agar pratinjau kartu tampil besar.

#### H. JSON-LD Structured Data (`@type: "Store"`)

- **File:** `pages/kategori-produk.html`
- **Pencarian:** `Ctrl+F`: `application/ld+json`
- **Posisi pemasangan:** Ganti satu baris `<script type="application/ld+json">...</script>` tepat sebelum `</head>`.

**KODE SAAT INI:**
```html
  <script type="application/ld+json">{"@context": "https://schema.org", "@type": "Store", "name": "Pola & Bahan", "url": "https://GANTI_DENGAN_DOMAIN_FINAL/pages/kategori-produk.html", "description": "Daftar kategori utama Pola & Bahan lengkap dengan deskripsi teknis, visual produk, dan tautan filter katalog.", "telephone": "+62 813-1122-3344", "email": "halo@poladanbahan.example", "image": "https://GANTI_DENGAN_DOMAIN_FINAL/assets/images/pb-01-hero-atelier.jpg", "address": {"@type": "PostalAddress", "streetAddress": "Jl. Progo No. 14", "addressLocality": "Bandung", "addressRegion": "Jawa Barat", "postalCode": "40115", "addressCountry": "ID"}}</script>
```

**KODE PENGGANTI:**
```html
  <script type="application/ld+json">{"@context": "https://schema.org", "@type": "Store", "name": "NAMA_BRAND_ANDA", "url": "https://www.domainbisnisanda.com/pages/kategori-produk.html", "description": "DESKRIPSI_SINGKAT_HALAMAN_ANDA (maks 155 karakter).", "telephone": "+62 812-3456-7890", "email": "halo@domainbisnisanda.com", "image": "https://www.domainbisnisanda.com/assets/images/pb-01-hero-atelier.jpg", "address": {"@type": "PostalAddress", "streetAddress": "Jl. Alamat Bisnis No. 1", "addressLocality": "Kota Anda", "addressRegion": "Provinsi Anda", "postalCode": "12345", "addressCountry": "ID"}}</script>
```

- **Boleh / tidak boleh diubah:** Boleh diubah: nilai `name`, `url`, `description`, `telephone`, `email`, `image`, dan `address`. Wajib format JSON valid (tanda kutip ganda, tanpa koma berlebih di akhir objek). Jangan ubah `@context` maupun `@type` kecuali bisnis memang berubah jenis schema.

#### I. Kamus Terjemahan Metadata (ID & EN)

- **File:** `pages/kategori-produk.html`
- **Pencarian:** `Ctrl+F`: `"meta.` di `assets/js/translations.js`
- **Posisi pemasangan:** Sesuaikan judul dan deskripsi halaman untuk mode Bahasa Indonesia (`id`) dan English (`en`).
- **Kondisi saat ini:** File: `assets/js/translations.js` — kunci `meta.*` (bukan di `<head>` HTML)
- **Tindakan / Pengganti:** Lihat Section 4 (Panduan Penggantian Teks & Bahasa) — perbarui kunci `meta.*` secara berpasangan pada objek `id` dan `en`.

- **Boleh / tidak boleh diubah:** Jangan hapus nama kunci, jangan sampai ada koma hilang di akhir baris JSON/JS, dan pastikan jumlah kunci `id` selalu sama dengan `en`.

#### J. Struktur Heading (`<h1>` tunggal)

- **File:** `pages/kategori-produk.html`
- **Pencarian:** `Ctrl+F`: `<h1`
- **Posisi pemasangan:** Jangan menambah `<h1>` kedua untuk judul bagian — gunakan `<h2>` atau `<h3>`.
- **Kondisi saat ini:** Pastikan tetap **tepat 1 tag `<h1>`** di dalam `<main>` pada halaman ini.
- **Tindakan / Pengganti:** Ubah teks di dalam `<h1>...</h1>` beserta padanan `data-i18n` di `assets/js/translations.js`.

- **Boleh / tidak boleh diubah:** Menjaga satu `<h1>` per halaman membantu konsistensi struktur semantik SEO.

#### K. Audit Placeholder Sebelum Upload

- **File:** `pages/kategori-produk.html`
- **Pencarian:** `Ctrl+F`: `GANTI_DENGAN_DOMAIN_FINAL`
- **Posisi pemasangan:** Setelah selesai mengedit, lakukan pencarian global di seluruh folder.
- **Kondisi saat ini:** Nilai saat ini di file ini: `Kategori Produk — Tekstil, Keramik, Logam &amp; Sampel | Pol...` / `Daftar kategori utama Pola &amp; Bahan lengkap dengan d...`
- **Tindakan / Pengganti:** Pastikan **0 kemunculan** `GANTI_DENGAN_DOMAIN_FINAL`, `6281311223344`, dan `halo@poladanbahan.example` yang masih tertinggal.

- **Boleh / tidak boleh diubah:** Verifikasi juga `sitemap.xml` dan `robots.txt` sudah memakai domain yang sama.

### Katalog Produk — `pages/katalog-produk.html`

#### A. Title Tag (`<title>`)

- **File:** `pages/katalog-produk.html`
- **Pencarian:** `Ctrl+F`: `<title>`
- **Posisi pemasangan:** Ganti baris yang sama di dalam blok `<head>`.

**KODE SAAT INI:**
```html
  <title>Katalog Produk — Grid SKU &amp; Filter Kategori | Pola &amp; Bahan</title>
```

**KODE PENGGANTI:**
```html
  <title>Judul Halaman Baru — Katalog Produk | NAMA_BRAND_ANDA</title>
```

- **Boleh / tidak boleh diubah:** Boleh diubah: teks di antara `<title>` dan `</title>` (idealnya 50–65 karakter, unik per halaman). Jangan hapus tag `<title>` dan `</title>`. Saat pengguna mengganti bahasa ID/EN, perbarui pula kunci title halaman di `assets/js/translations.js`.

#### B. Meta Description

- **File:** `pages/katalog-produk.html`
- **Pencarian:** `Ctrl+F`: `name="description"`
- **Posisi pemasangan:** Ganti baris yang sama tepat di bawah `<title>`.

**KODE SAAT INI:**
```html
  <meta name="description" content="Telusuri koleksi SKU lengkap Pola &amp; Bahan dengan filter kategori serta pencarian kata kunci langsung." />
```

**KODE PENGGANTI:**
```html
  <meta name="description" content="DESKRIPSI_SINGKAT_HALAMAN_ANDA untuk Katalog Produk (idealnya 120–155 karakter)." />
```

- **Boleh / tidak boleh diubah:** Boleh diubah: isi atribut `content="..."`. Jangan ubah `name="description"` atau menghapus tanda kutip ganda.

#### C. Meta Robots

- **File:** `pages/katalog-produk.html`
- **Pencarian:** `Ctrl+F`: `name="robots"`
- **Posisi pemasangan:** Pertahankan di bawah meta description.

**KODE SAAT INI:**
```html
  <meta name="robots" content="index, follow" />
```

**KODE PENGGANTI:**
```html
  <meta name="robots" content="index, follow" />
```

- **Boleh / tidak boleh diubah:** Biarkan `index, follow` agar halaman diindeks Google. Hanya ubah ke `noindex, nofollow` selama masa staging/uji coba.

#### D. Canonical URL

- **File:** `pages/katalog-produk.html`
- **Pencarian:** `Ctrl+F`: `rel="canonical"`
- **Posisi pemasangan:** Ganti baris yang sama dengan domain HTTPS produksi.

**KODE SAAT INI:**
```html
  <link rel="canonical" href="https://GANTI_DENGAN_DOMAIN_FINAL/pages/katalog-produk.html" />
```

**KODE PENGGANTI:**
```html
  <link rel="canonical" href="https://www.domainbisnisanda.com/pages/katalog-produk.html" />
```

- **Boleh / tidak boleh diubah:** Boleh diubah: domain dan path di dalam `href="..."`. Jangan tambahkan parameter tracking (`?utm=...`) dan pastikan sama persis dengan URL di `sitemap.xml`.

#### E. Favicon

- **File:** `pages/katalog-produk.html`
- **Pencarian:** `Ctrl+F`: `rel="icon"`
- **Posisi pemasangan:** Ganti baris yang sama jika ingin memakai icon baru.

**KODE SAAT INI:**
```html
  <link rel="icon" type="image/svg+xml" href="../favicon.svg" />
```

**KODE PENGGANTI:**
```html
  <link rel="icon" type="image/svg+xml" href="../favicon.svg" />
```

- **Boleh / tidak boleh diubah:** Ganti file `favicon.svg` di root untuk mengganti logo tab browser. Jangan ubah path relatif (`favicon.svg` untuk `index.html`, `../favicon.svg` untuk `pages/*.html`).

#### F. Open Graph (`og:*`) — Preview WhatsApp / Facebook / LinkedIn

- **File:** `pages/katalog-produk.html`
- **Pencarian:** `Ctrl+F`: `property="og:type"`
- **Posisi pemasangan:** Ganti keenam baris `og:*` secara utuh di dalam `<head>`.

**KODE SAAT INI:**
```html
  <meta property="og:type" content="website" />
  <meta property="og:locale" content="id_ID" />
  <meta property="og:title" content="Katalog Produk — Grid SKU &amp; Filter Kategori | Pola &amp; Bahan" />
  <meta property="og:description" content="Telusuri koleksi SKU lengkap Pola &amp; Bahan dengan filter kategori serta pencarian kata kunci langsung." />
  <meta property="og:url" content="https://GANTI_DENGAN_DOMAIN_FINAL/pages/katalog-produk.html" />
  <meta property="og:image" content="https://GANTI_DENGAN_DOMAIN_FINAL/assets/images/pb-01-hero-atelier.jpg" />
```

**KODE PENGGANTI:**
```html
  <meta property="og:type" content="website" />
  <meta property="og:locale" content="id_ID" />
  <meta property="og:title" content="Judul Halaman Baru — Katalog Produk | NAMA_BRAND_ANDA" />
  <meta property="og:description" content="DESKRIPSI_SINGKAT_HALAMAN_ANDA untuk Katalog Produk (idealnya 120–155 karakter)." />
  <meta property="og:url" content="https://www.domainbisnisanda.com/pages/katalog-produk.html" />
  <meta property="og:image" content="https://www.domainbisnisanda.com/assets/images/pb-01-hero-atelier.jpg" />
```

- **Boleh / tidak boleh diubah:** Boleh diubah: nilai `content` pada `og:title`, `og:description`, `og:url`, dan `og:image`. Gunakan URL absolut `https://` untuk `og:image` (bukan path lokal). Jangan ubah nama atribut `property="og:*"`.

#### G. Twitter Card (`twitter:*`)

- **File:** `pages/katalog-produk.html`
- **Pencarian:** `Ctrl+F`: `name="twitter:card"`
- **Posisi pemasangan:** Ganti keempat baris `twitter:*` tepat di bawah blok Open Graph.

**KODE SAAT INI:**
```html
  <meta name="twitter:card" content="summary_large_image" />
  <meta name="twitter:title" content="Katalog Produk — Grid SKU &amp; Filter Kategori | Pola &amp; Bahan" />
  <meta name="twitter:description" content="Telusuri koleksi SKU lengkap Pola &amp; Bahan dengan filter kategori serta pencarian kata kunci langsung." />
  <meta name="twitter:image" content="https://GANTI_DENGAN_DOMAIN_FINAL/assets/images/pb-01-hero-atelier.jpg" />
```

**KODE PENGGANTI:**
```html
  <meta name="twitter:card" content="summary_large_image" />
  <meta name="twitter:title" content="Judul Halaman Baru — Katalog Produk | NAMA_BRAND_ANDA" />
  <meta name="twitter:description" content="DESKRIPSI_SINGKAT_HALAMAN_ANDA untuk Katalog Produk (idealnya 120–155 karakter)." />
  <meta name="twitter:image" content="https://www.domainbisnisanda.com/assets/images/pb-01-hero-atelier.jpg" />
```

- **Boleh / tidak boleh diubah:** Boleh diubah: `twitter:title`, `twitter:description`, dan `twitter:image`. Pertahankan `summary_large_image` agar pratinjau kartu tampil besar.

#### H. JSON-LD Structured Data (`@type: "Store"`)

- **File:** `pages/katalog-produk.html`
- **Pencarian:** `Ctrl+F`: `application/ld+json`
- **Posisi pemasangan:** Ganti satu baris `<script type="application/ld+json">...</script>` tepat sebelum `</head>`.

**KODE SAAT INI:**
```html
  <script type="application/ld+json">{"@context": "https://schema.org", "@type": "Store", "name": "Pola & Bahan", "url": "https://GANTI_DENGAN_DOMAIN_FINAL/pages/katalog-produk.html", "description": "Telusuri koleksi SKU lengkap Pola & Bahan dengan filter kategori serta pencarian kata kunci langsung.", "telephone": "+62 813-1122-3344", "email": "halo@poladanbahan.example", "image": "https://GANTI_DENGAN_DOMAIN_FINAL/assets/images/pb-01-hero-atelier.jpg", "address": {"@type": "PostalAddress", "streetAddress": "Jl. Progo No. 14", "addressLocality": "Bandung", "addressRegion": "Jawa Barat", "postalCode": "40115", "addressCountry": "ID"}}</script>
```

**KODE PENGGANTI:**
```html
  <script type="application/ld+json">{"@context": "https://schema.org", "@type": "Store", "name": "NAMA_BRAND_ANDA", "url": "https://www.domainbisnisanda.com/pages/katalog-produk.html", "description": "DESKRIPSI_SINGKAT_HALAMAN_ANDA (maks 155 karakter).", "telephone": "+62 812-3456-7890", "email": "halo@domainbisnisanda.com", "image": "https://www.domainbisnisanda.com/assets/images/pb-01-hero-atelier.jpg", "address": {"@type": "PostalAddress", "streetAddress": "Jl. Alamat Bisnis No. 1", "addressLocality": "Kota Anda", "addressRegion": "Provinsi Anda", "postalCode": "12345", "addressCountry": "ID"}}</script>
```

- **Boleh / tidak boleh diubah:** Boleh diubah: nilai `name`, `url`, `description`, `telephone`, `email`, `image`, dan `address`. Wajib format JSON valid (tanda kutip ganda, tanpa koma berlebih di akhir objek). Jangan ubah `@context` maupun `@type` kecuali bisnis memang berubah jenis schema.

#### I. Kamus Terjemahan Metadata (ID & EN)

- **File:** `pages/katalog-produk.html`
- **Pencarian:** `Ctrl+F`: `"meta.` di `assets/js/translations.js`
- **Posisi pemasangan:** Sesuaikan judul dan deskripsi halaman untuk mode Bahasa Indonesia (`id`) dan English (`en`).
- **Kondisi saat ini:** File: `assets/js/translations.js` — kunci `meta.*` (bukan di `<head>` HTML)
- **Tindakan / Pengganti:** Lihat Section 4 (Panduan Penggantian Teks & Bahasa) — perbarui kunci `meta.*` secara berpasangan pada objek `id` dan `en`.

- **Boleh / tidak boleh diubah:** Jangan hapus nama kunci, jangan sampai ada koma hilang di akhir baris JSON/JS, dan pastikan jumlah kunci `id` selalu sama dengan `en`.

#### J. Struktur Heading (`<h1>` tunggal)

- **File:** `pages/katalog-produk.html`
- **Pencarian:** `Ctrl+F`: `<h1`
- **Posisi pemasangan:** Jangan menambah `<h1>` kedua untuk judul bagian — gunakan `<h2>` atau `<h3>`.
- **Kondisi saat ini:** Pastikan tetap **tepat 1 tag `<h1>`** di dalam `<main>` pada halaman ini.
- **Tindakan / Pengganti:** Ubah teks di dalam `<h1>...</h1>` beserta padanan `data-i18n` di `assets/js/translations.js`.

- **Boleh / tidak boleh diubah:** Menjaga satu `<h1>` per halaman membantu konsistensi struktur semantik SEO.

#### K. Audit Placeholder Sebelum Upload

- **File:** `pages/katalog-produk.html`
- **Pencarian:** `Ctrl+F`: `GANTI_DENGAN_DOMAIN_FINAL`
- **Posisi pemasangan:** Setelah selesai mengedit, lakukan pencarian global di seluruh folder.
- **Kondisi saat ini:** Nilai saat ini di file ini: `Katalog Produk — Grid SKU &amp; Filter Kategori | Pola &amp;...` / `Telusuri koleksi SKU lengkap Pola &amp; Bahan dengan fi...`
- **Tindakan / Pengganti:** Pastikan **0 kemunculan** `GANTI_DENGAN_DOMAIN_FINAL`, `6281311223344`, dan `halo@poladanbahan.example` yang masih tertinggal.

- **Boleh / tidak boleh diubah:** Verifikasi juga `sitemap.xml` dan `robots.txt` sudah memakai domain yang sama.

### Detail Produk — `pages/detail-produk.html`

#### A. Title Tag (`<title>`)

- **File:** `pages/detail-produk.html`
- **Pencarian:** `Ctrl+F`: `<title>`
- **Posisi pemasangan:** Ganti baris yang sama di dalam blok `<head>`.

**KODE SAAT INI:**
```html
  <title>Detail Produk — Spesifikasi, Varian &amp; Perawatan | Pola &amp; Bahan</title>
```

**KODE PENGGANTI:**
```html
  <title>Judul Halaman Baru — Detail Produk | NAMA_BRAND_ANDA</title>
```

- **Boleh / tidak boleh diubah:** Boleh diubah: teks di antara `<title>` dan `</title>` (idealnya 50–65 karakter, unik per halaman). Jangan hapus tag `<title>` dan `</title>`. Saat pengguna mengganti bahasa ID/EN, perbarui pula kunci title halaman di `assets/js/translations.js`.

#### B. Meta Description

- **File:** `pages/detail-produk.html`
- **Pencarian:** `Ctrl+F`: `name="description"`
- **Posisi pemasangan:** Ganti baris yang sama tepat di bawah `<title>`.

**KODE SAAT INI:**
```html
  <meta name="description" content="Lembar spesifikasi teknis lengkap termasuk GSM, lebar kain, palet warna, ukuran potong, dan panduan perawatan material." />
```

**KODE PENGGANTI:**
```html
  <meta name="description" content="DESKRIPSI_SINGKAT_HALAMAN_ANDA untuk Detail Produk (idealnya 120–155 karakter)." />
```

- **Boleh / tidak boleh diubah:** Boleh diubah: isi atribut `content="..."`. Jangan ubah `name="description"` atau menghapus tanda kutip ganda.

#### C. Meta Robots

- **File:** `pages/detail-produk.html`
- **Pencarian:** `Ctrl+F`: `name="robots"`
- **Posisi pemasangan:** Pertahankan di bawah meta description.

**KODE SAAT INI:**
```html
  <meta name="robots" content="index, follow" />
```

**KODE PENGGANTI:**
```html
  <meta name="robots" content="index, follow" />
```

- **Boleh / tidak boleh diubah:** Biarkan `index, follow` agar halaman diindeks Google. Hanya ubah ke `noindex, nofollow` selama masa staging/uji coba.

#### D. Canonical URL

- **File:** `pages/detail-produk.html`
- **Pencarian:** `Ctrl+F`: `rel="canonical"`
- **Posisi pemasangan:** Ganti baris yang sama dengan domain HTTPS produksi.

**KODE SAAT INI:**
```html
  <link rel="canonical" href="https://GANTI_DENGAN_DOMAIN_FINAL/pages/detail-produk.html" />
```

**KODE PENGGANTI:**
```html
  <link rel="canonical" href="https://www.domainbisnisanda.com/pages/detail-produk.html" />
```

- **Boleh / tidak boleh diubah:** Boleh diubah: domain dan path di dalam `href="..."`. Jangan tambahkan parameter tracking (`?utm=...`) dan pastikan sama persis dengan URL di `sitemap.xml`.

#### E. Favicon

- **File:** `pages/detail-produk.html`
- **Pencarian:** `Ctrl+F`: `rel="icon"`
- **Posisi pemasangan:** Ganti baris yang sama jika ingin memakai icon baru.

**KODE SAAT INI:**
```html
  <link rel="icon" type="image/svg+xml" href="../favicon.svg" />
```

**KODE PENGGANTI:**
```html
  <link rel="icon" type="image/svg+xml" href="../favicon.svg" />
```

- **Boleh / tidak boleh diubah:** Ganti file `favicon.svg` di root untuk mengganti logo tab browser. Jangan ubah path relatif (`favicon.svg` untuk `index.html`, `../favicon.svg` untuk `pages/*.html`).

#### F. Open Graph (`og:*`) — Preview WhatsApp / Facebook / LinkedIn

- **File:** `pages/detail-produk.html`
- **Pencarian:** `Ctrl+F`: `property="og:type"`
- **Posisi pemasangan:** Ganti keenam baris `og:*` secara utuh di dalam `<head>`.

**KODE SAAT INI:**
```html
  <meta property="og:type" content="website" />
  <meta property="og:locale" content="id_ID" />
  <meta property="og:title" content="Detail Produk — Spesifikasi, Varian &amp; Perawatan | Pola &amp; Bahan" />
  <meta property="og:description" content="Lembar spesifikasi teknis lengkap termasuk GSM, lebar kain, palet warna, ukuran potong, dan panduan perawatan material." />
  <meta property="og:url" content="https://GANTI_DENGAN_DOMAIN_FINAL/pages/detail-produk.html" />
  <meta property="og:image" content="https://GANTI_DENGAN_DOMAIN_FINAL/assets/images/pb-01-hero-atelier.jpg" />
```

**KODE PENGGANTI:**
```html
  <meta property="og:type" content="website" />
  <meta property="og:locale" content="id_ID" />
  <meta property="og:title" content="Judul Halaman Baru — Detail Produk | NAMA_BRAND_ANDA" />
  <meta property="og:description" content="DESKRIPSI_SINGKAT_HALAMAN_ANDA untuk Detail Produk (idealnya 120–155 karakter)." />
  <meta property="og:url" content="https://www.domainbisnisanda.com/pages/detail-produk.html" />
  <meta property="og:image" content="https://www.domainbisnisanda.com/assets/images/pb-01-hero-atelier.jpg" />
```

- **Boleh / tidak boleh diubah:** Boleh diubah: nilai `content` pada `og:title`, `og:description`, `og:url`, dan `og:image`. Gunakan URL absolut `https://` untuk `og:image` (bukan path lokal). Jangan ubah nama atribut `property="og:*"`.

#### G. Twitter Card (`twitter:*`)

- **File:** `pages/detail-produk.html`
- **Pencarian:** `Ctrl+F`: `name="twitter:card"`
- **Posisi pemasangan:** Ganti keempat baris `twitter:*` tepat di bawah blok Open Graph.

**KODE SAAT INI:**
```html
  <meta name="twitter:card" content="summary_large_image" />
  <meta name="twitter:title" content="Detail Produk — Spesifikasi, Varian &amp; Perawatan | Pola &amp; Bahan" />
  <meta name="twitter:description" content="Lembar spesifikasi teknis lengkap termasuk GSM, lebar kain, palet warna, ukuran potong, dan panduan perawatan material." />
  <meta name="twitter:image" content="https://GANTI_DENGAN_DOMAIN_FINAL/assets/images/pb-01-hero-atelier.jpg" />
```

**KODE PENGGANTI:**
```html
  <meta name="twitter:card" content="summary_large_image" />
  <meta name="twitter:title" content="Judul Halaman Baru — Detail Produk | NAMA_BRAND_ANDA" />
  <meta name="twitter:description" content="DESKRIPSI_SINGKAT_HALAMAN_ANDA untuk Detail Produk (idealnya 120–155 karakter)." />
  <meta name="twitter:image" content="https://www.domainbisnisanda.com/assets/images/pb-01-hero-atelier.jpg" />
```

- **Boleh / tidak boleh diubah:** Boleh diubah: `twitter:title`, `twitter:description`, dan `twitter:image`. Pertahankan `summary_large_image` agar pratinjau kartu tampil besar.

#### H. JSON-LD Structured Data (`@type: "Store"`)

- **File:** `pages/detail-produk.html`
- **Pencarian:** `Ctrl+F`: `application/ld+json`
- **Posisi pemasangan:** Ganti satu baris `<script type="application/ld+json">...</script>` tepat sebelum `</head>`.

**KODE SAAT INI:**
```html
  <script type="application/ld+json">{"@context": "https://schema.org", "@type": "Store", "name": "Pola & Bahan", "url": "https://GANTI_DENGAN_DOMAIN_FINAL/pages/detail-produk.html", "description": "Lembar spesifikasi teknis lengkap termasuk GSM, lebar kain, palet warna, ukuran potong, dan panduan perawatan material.", "telephone": "+62 813-1122-3344", "email": "halo@poladanbahan.example", "image": "https://GANTI_DENGAN_DOMAIN_FINAL/assets/images/pb-01-hero-atelier.jpg", "address": {"@type": "PostalAddress", "streetAddress": "Jl. Progo No. 14", "addressLocality": "Bandung", "addressRegion": "Jawa Barat", "postalCode": "40115", "addressCountry": "ID"}}</script>
```

**KODE PENGGANTI:**
```html
  <script type="application/ld+json">{"@context": "https://schema.org", "@type": "Store", "name": "NAMA_BRAND_ANDA", "url": "https://www.domainbisnisanda.com/pages/detail-produk.html", "description": "DESKRIPSI_SINGKAT_HALAMAN_ANDA (maks 155 karakter).", "telephone": "+62 812-3456-7890", "email": "halo@domainbisnisanda.com", "image": "https://www.domainbisnisanda.com/assets/images/pb-01-hero-atelier.jpg", "address": {"@type": "PostalAddress", "streetAddress": "Jl. Alamat Bisnis No. 1", "addressLocality": "Kota Anda", "addressRegion": "Provinsi Anda", "postalCode": "12345", "addressCountry": "ID"}}</script>
```

- **Boleh / tidak boleh diubah:** Boleh diubah: nilai `name`, `url`, `description`, `telephone`, `email`, `image`, dan `address`. Wajib format JSON valid (tanda kutip ganda, tanpa koma berlebih di akhir objek). Jangan ubah `@context` maupun `@type` kecuali bisnis memang berubah jenis schema.

#### I. Kamus Terjemahan Metadata (ID & EN)

- **File:** `pages/detail-produk.html`
- **Pencarian:** `Ctrl+F`: `"meta.` di `assets/js/translations.js`
- **Posisi pemasangan:** Sesuaikan judul dan deskripsi halaman untuk mode Bahasa Indonesia (`id`) dan English (`en`).
- **Kondisi saat ini:** File: `assets/js/translations.js` — kunci `meta.*` (bukan di `<head>` HTML)
- **Tindakan / Pengganti:** Lihat Section 4 (Panduan Penggantian Teks & Bahasa) — perbarui kunci `meta.*` secara berpasangan pada objek `id` dan `en`.

- **Boleh / tidak boleh diubah:** Jangan hapus nama kunci, jangan sampai ada koma hilang di akhir baris JSON/JS, dan pastikan jumlah kunci `id` selalu sama dengan `en`.

#### J. Struktur Heading (`<h1>` tunggal)

- **File:** `pages/detail-produk.html`
- **Pencarian:** `Ctrl+F`: `<h1`
- **Posisi pemasangan:** Jangan menambah `<h1>` kedua untuk judul bagian — gunakan `<h2>` atau `<h3>`.
- **Kondisi saat ini:** Pastikan tetap **tepat 1 tag `<h1>`** di dalam `<main>` pada halaman ini.
- **Tindakan / Pengganti:** Ubah teks di dalam `<h1>...</h1>` beserta padanan `data-i18n` di `assets/js/translations.js`.

- **Boleh / tidak boleh diubah:** Menjaga satu `<h1>` per halaman membantu konsistensi struktur semantik SEO.

#### K. Audit Placeholder Sebelum Upload

- **File:** `pages/detail-produk.html`
- **Pencarian:** `Ctrl+F`: `GANTI_DENGAN_DOMAIN_FINAL`
- **Posisi pemasangan:** Setelah selesai mengedit, lakukan pencarian global di seluruh folder.
- **Kondisi saat ini:** Nilai saat ini di file ini: `Detail Produk — Spesifikasi, Varian &amp; Perawatan | Pola &...` / `Lembar spesifikasi teknis lengkap termasuk GSM, lebar k...`
- **Tindakan / Pengganti:** Pastikan **0 kemunculan** `GANTI_DENGAN_DOMAIN_FINAL`, `6281311223344`, dan `halo@poladanbahan.example` yang masih tertinggal.

- **Boleh / tidak boleh diubah:** Verifikasi juga `sitemap.xml` dan `robots.txt` sudah memakai domain yang sama.

### Koleksi & Varian — `pages/koleksi-varian.html`

#### A. Title Tag (`<title>`)

- **File:** `pages/koleksi-varian.html`
- **Pencarian:** `Ctrl+F`: `<title>`
- **Posisi pemasangan:** Ganti baris yang sama di dalam blok `<head>`.

**KODE SAAT INI:**
```html
  <title>Koleksi &amp; Varian — Palet Warna, Ukuran &amp; Paket | Pola &amp; Bahan</title>
```

**KODE PENGGANTI:**
```html
  <title>Judul Halaman Baru — Koleksi & Varian | NAMA_BRAND_ANDA</title>
```

- **Boleh / tidak boleh diubah:** Boleh diubah: teks di antara `<title>` dan `</title>` (idealnya 50–65 karakter, unik per halaman). Jangan hapus tag `<title>` dan `</title>`. Saat pengguna mengganti bahasa ID/EN, perbarui pula kunci title halaman di `assets/js/translations.js`.

#### B. Meta Description

- **File:** `pages/koleksi-varian.html`
- **Pencarian:** `Ctrl+F`: `name="description"`
- **Posisi pemasangan:** Ganti baris yang sama tepat di bawah `<title>`.

**KODE SAAT INI:**
```html
  <meta name="description" content="Arsip warna pewarnaan standar, panduan panjang potong, dan pilihan varian koleksi Pola &amp; Bahan." />
```

**KODE PENGGANTI:**
```html
  <meta name="description" content="DESKRIPSI_SINGKAT_HALAMAN_ANDA untuk Koleksi & Varian (idealnya 120–155 karakter)." />
```

- **Boleh / tidak boleh diubah:** Boleh diubah: isi atribut `content="..."`. Jangan ubah `name="description"` atau menghapus tanda kutip ganda.

#### C. Meta Robots

- **File:** `pages/koleksi-varian.html`
- **Pencarian:** `Ctrl+F`: `name="robots"`
- **Posisi pemasangan:** Pertahankan di bawah meta description.

**KODE SAAT INI:**
```html
  <meta name="robots" content="index, follow" />
```

**KODE PENGGANTI:**
```html
  <meta name="robots" content="index, follow" />
```

- **Boleh / tidak boleh diubah:** Biarkan `index, follow` agar halaman diindeks Google. Hanya ubah ke `noindex, nofollow` selama masa staging/uji coba.

#### D. Canonical URL

- **File:** `pages/koleksi-varian.html`
- **Pencarian:** `Ctrl+F`: `rel="canonical"`
- **Posisi pemasangan:** Ganti baris yang sama dengan domain HTTPS produksi.

**KODE SAAT INI:**
```html
  <link rel="canonical" href="https://GANTI_DENGAN_DOMAIN_FINAL/pages/koleksi-varian.html" />
```

**KODE PENGGANTI:**
```html
  <link rel="canonical" href="https://www.domainbisnisanda.com/pages/koleksi-varian.html" />
```

- **Boleh / tidak boleh diubah:** Boleh diubah: domain dan path di dalam `href="..."`. Jangan tambahkan parameter tracking (`?utm=...`) dan pastikan sama persis dengan URL di `sitemap.xml`.

#### E. Favicon

- **File:** `pages/koleksi-varian.html`
- **Pencarian:** `Ctrl+F`: `rel="icon"`
- **Posisi pemasangan:** Ganti baris yang sama jika ingin memakai icon baru.

**KODE SAAT INI:**
```html
  <link rel="icon" type="image/svg+xml" href="../favicon.svg" />
```

**KODE PENGGANTI:**
```html
  <link rel="icon" type="image/svg+xml" href="../favicon.svg" />
```

- **Boleh / tidak boleh diubah:** Ganti file `favicon.svg` di root untuk mengganti logo tab browser. Jangan ubah path relatif (`favicon.svg` untuk `index.html`, `../favicon.svg` untuk `pages/*.html`).

#### F. Open Graph (`og:*`) — Preview WhatsApp / Facebook / LinkedIn

- **File:** `pages/koleksi-varian.html`
- **Pencarian:** `Ctrl+F`: `property="og:type"`
- **Posisi pemasangan:** Ganti keenam baris `og:*` secara utuh di dalam `<head>`.

**KODE SAAT INI:**
```html
  <meta property="og:type" content="website" />
  <meta property="og:locale" content="id_ID" />
  <meta property="og:title" content="Koleksi &amp; Varian — Palet Warna, Ukuran &amp; Paket | Pola &amp; Bahan" />
  <meta property="og:description" content="Arsip warna pewarnaan standar, panduan panjang potong, dan pilihan varian koleksi Pola &amp; Bahan." />
  <meta property="og:url" content="https://GANTI_DENGAN_DOMAIN_FINAL/pages/koleksi-varian.html" />
  <meta property="og:image" content="https://GANTI_DENGAN_DOMAIN_FINAL/assets/images/pb-01-hero-atelier.jpg" />
```

**KODE PENGGANTI:**
```html
  <meta property="og:type" content="website" />
  <meta property="og:locale" content="id_ID" />
  <meta property="og:title" content="Judul Halaman Baru — Koleksi & Varian | NAMA_BRAND_ANDA" />
  <meta property="og:description" content="DESKRIPSI_SINGKAT_HALAMAN_ANDA untuk Koleksi & Varian (idealnya 120–155 karakter)." />
  <meta property="og:url" content="https://www.domainbisnisanda.com/pages/koleksi-varian.html" />
  <meta property="og:image" content="https://www.domainbisnisanda.com/assets/images/pb-01-hero-atelier.jpg" />
```

- **Boleh / tidak boleh diubah:** Boleh diubah: nilai `content` pada `og:title`, `og:description`, `og:url`, dan `og:image`. Gunakan URL absolut `https://` untuk `og:image` (bukan path lokal). Jangan ubah nama atribut `property="og:*"`.

#### G. Twitter Card (`twitter:*`)

- **File:** `pages/koleksi-varian.html`
- **Pencarian:** `Ctrl+F`: `name="twitter:card"`
- **Posisi pemasangan:** Ganti keempat baris `twitter:*` tepat di bawah blok Open Graph.

**KODE SAAT INI:**
```html
  <meta name="twitter:card" content="summary_large_image" />
  <meta name="twitter:title" content="Koleksi &amp; Varian — Palet Warna, Ukuran &amp; Paket | Pola &amp; Bahan" />
  <meta name="twitter:description" content="Arsip warna pewarnaan standar, panduan panjang potong, dan pilihan varian koleksi Pola &amp; Bahan." />
  <meta name="twitter:image" content="https://GANTI_DENGAN_DOMAIN_FINAL/assets/images/pb-01-hero-atelier.jpg" />
```

**KODE PENGGANTI:**
```html
  <meta name="twitter:card" content="summary_large_image" />
  <meta name="twitter:title" content="Judul Halaman Baru — Koleksi & Varian | NAMA_BRAND_ANDA" />
  <meta name="twitter:description" content="DESKRIPSI_SINGKAT_HALAMAN_ANDA untuk Koleksi & Varian (idealnya 120–155 karakter)." />
  <meta name="twitter:image" content="https://www.domainbisnisanda.com/assets/images/pb-01-hero-atelier.jpg" />
```

- **Boleh / tidak boleh diubah:** Boleh diubah: `twitter:title`, `twitter:description`, dan `twitter:image`. Pertahankan `summary_large_image` agar pratinjau kartu tampil besar.

#### H. JSON-LD Structured Data (`@type: "Store"`)

- **File:** `pages/koleksi-varian.html`
- **Pencarian:** `Ctrl+F`: `application/ld+json`
- **Posisi pemasangan:** Ganti satu baris `<script type="application/ld+json">...</script>` tepat sebelum `</head>`.

**KODE SAAT INI:**
```html
  <script type="application/ld+json">{"@context": "https://schema.org", "@type": "Store", "name": "Pola & Bahan", "url": "https://GANTI_DENGAN_DOMAIN_FINAL/pages/koleksi-varian.html", "description": "Arsip warna pewarnaan standar, panduan panjang potong, dan pilihan varian koleksi Pola & Bahan.", "telephone": "+62 813-1122-3344", "email": "halo@poladanbahan.example", "image": "https://GANTI_DENGAN_DOMAIN_FINAL/assets/images/pb-01-hero-atelier.jpg", "address": {"@type": "PostalAddress", "streetAddress": "Jl. Progo No. 14", "addressLocality": "Bandung", "addressRegion": "Jawa Barat", "postalCode": "40115", "addressCountry": "ID"}}</script>
```

**KODE PENGGANTI:**
```html
  <script type="application/ld+json">{"@context": "https://schema.org", "@type": "Store", "name": "NAMA_BRAND_ANDA", "url": "https://www.domainbisnisanda.com/pages/koleksi-varian.html", "description": "DESKRIPSI_SINGKAT_HALAMAN_ANDA (maks 155 karakter).", "telephone": "+62 812-3456-7890", "email": "halo@domainbisnisanda.com", "image": "https://www.domainbisnisanda.com/assets/images/pb-01-hero-atelier.jpg", "address": {"@type": "PostalAddress", "streetAddress": "Jl. Alamat Bisnis No. 1", "addressLocality": "Kota Anda", "addressRegion": "Provinsi Anda", "postalCode": "12345", "addressCountry": "ID"}}</script>
```

- **Boleh / tidak boleh diubah:** Boleh diubah: nilai `name`, `url`, `description`, `telephone`, `email`, `image`, dan `address`. Wajib format JSON valid (tanda kutip ganda, tanpa koma berlebih di akhir objek). Jangan ubah `@context` maupun `@type` kecuali bisnis memang berubah jenis schema.

#### I. Kamus Terjemahan Metadata (ID & EN)

- **File:** `pages/koleksi-varian.html`
- **Pencarian:** `Ctrl+F`: `"meta.` di `assets/js/translations.js`
- **Posisi pemasangan:** Sesuaikan judul dan deskripsi halaman untuk mode Bahasa Indonesia (`id`) dan English (`en`).
- **Kondisi saat ini:** File: `assets/js/translations.js` — kunci `meta.*` (bukan di `<head>` HTML)
- **Tindakan / Pengganti:** Lihat Section 4 (Panduan Penggantian Teks & Bahasa) — perbarui kunci `meta.*` secara berpasangan pada objek `id` dan `en`.

- **Boleh / tidak boleh diubah:** Jangan hapus nama kunci, jangan sampai ada koma hilang di akhir baris JSON/JS, dan pastikan jumlah kunci `id` selalu sama dengan `en`.

#### J. Struktur Heading (`<h1>` tunggal)

- **File:** `pages/koleksi-varian.html`
- **Pencarian:** `Ctrl+F`: `<h1`
- **Posisi pemasangan:** Jangan menambah `<h1>` kedua untuk judul bagian — gunakan `<h2>` atau `<h3>`.
- **Kondisi saat ini:** Pastikan tetap **tepat 1 tag `<h1>`** di dalam `<main>` pada halaman ini.
- **Tindakan / Pengganti:** Ubah teks di dalam `<h1>...</h1>` beserta padanan `data-i18n` di `assets/js/translations.js`.

- **Boleh / tidak boleh diubah:** Menjaga satu `<h1>` per halaman membantu konsistensi struktur semantik SEO.

#### K. Audit Placeholder Sebelum Upload

- **File:** `pages/koleksi-varian.html`
- **Pencarian:** `Ctrl+F`: `GANTI_DENGAN_DOMAIN_FINAL`
- **Posisi pemasangan:** Setelah selesai mengedit, lakukan pencarian global di seluruh folder.
- **Kondisi saat ini:** Nilai saat ini di file ini: `Koleksi &amp; Varian — Palet Warna, Ukuran &amp; Paket | Pol...` / `Arsip warna pewarnaan standar, panduan panjang potong, ...`
- **Tindakan / Pengganti:** Pastikan **0 kemunculan** `GANTI_DENGAN_DOMAIN_FINAL`, `6281311223344`, dan `halo@poladanbahan.example` yang masih tertinggal.

- **Boleh / tidak boleh diubah:** Verifikasi juga `sitemap.xml` dan `robots.txt` sudah memakai domain yang sama.

### Produk Unggulan — `pages/produk-unggulan.html`

#### A. Title Tag (`<title>`)

- **File:** `pages/produk-unggulan.html`
- **Pencarian:** `Ctrl+F`: `<title>`
- **Posisi pemasangan:** Ganti baris yang sama di dalam blok `<head>`.

**KODE SAAT INI:**
```html
  <title>Produk Unggulan — Rekomendasi Arsitek &amp; Interior | Pola &amp; Bahan</title>
```

**KODE PENGGANTI:**
```html
  <title>Judul Halaman Baru — Produk Unggulan | NAMA_BRAND_ANDA</title>
```

- **Boleh / tidak boleh diubah:** Boleh diubah: teks di antara `<title>` dan `</title>` (idealnya 50–65 karakter, unik per halaman). Jangan hapus tag `<title>` dan `</title>`. Saat pengguna mengganti bahasa ID/EN, perbarui pula kunci title halaman di `assets/js/translations.js`.

#### B. Meta Description

- **File:** `pages/produk-unggulan.html`
- **Pencarian:** `Ctrl+F`: `name="description"`
- **Posisi pemasangan:** Ganti baris yang sama tepat di bawah `<title>`.

**KODE SAAT INI:**
```html
  <meta name="description" content="Pilihan produk prioritas dengan karakter serat tahan lama, fungsi jangka panjang, dan catatan ulasan contoh." />
```

**KODE PENGGANTI:**
```html
  <meta name="description" content="DESKRIPSI_SINGKAT_HALAMAN_ANDA untuk Produk Unggulan (idealnya 120–155 karakter)." />
```

- **Boleh / tidak boleh diubah:** Boleh diubah: isi atribut `content="..."`. Jangan ubah `name="description"` atau menghapus tanda kutip ganda.

#### C. Meta Robots

- **File:** `pages/produk-unggulan.html`
- **Pencarian:** `Ctrl+F`: `name="robots"`
- **Posisi pemasangan:** Pertahankan di bawah meta description.

**KODE SAAT INI:**
```html
  <meta name="robots" content="index, follow" />
```

**KODE PENGGANTI:**
```html
  <meta name="robots" content="index, follow" />
```

- **Boleh / tidak boleh diubah:** Biarkan `index, follow` agar halaman diindeks Google. Hanya ubah ke `noindex, nofollow` selama masa staging/uji coba.

#### D. Canonical URL

- **File:** `pages/produk-unggulan.html`
- **Pencarian:** `Ctrl+F`: `rel="canonical"`
- **Posisi pemasangan:** Ganti baris yang sama dengan domain HTTPS produksi.

**KODE SAAT INI:**
```html
  <link rel="canonical" href="https://GANTI_DENGAN_DOMAIN_FINAL/pages/produk-unggulan.html" />
```

**KODE PENGGANTI:**
```html
  <link rel="canonical" href="https://www.domainbisnisanda.com/pages/produk-unggulan.html" />
```

- **Boleh / tidak boleh diubah:** Boleh diubah: domain dan path di dalam `href="..."`. Jangan tambahkan parameter tracking (`?utm=...`) dan pastikan sama persis dengan URL di `sitemap.xml`.

#### E. Favicon

- **File:** `pages/produk-unggulan.html`
- **Pencarian:** `Ctrl+F`: `rel="icon"`
- **Posisi pemasangan:** Ganti baris yang sama jika ingin memakai icon baru.

**KODE SAAT INI:**
```html
  <link rel="icon" type="image/svg+xml" href="../favicon.svg" />
```

**KODE PENGGANTI:**
```html
  <link rel="icon" type="image/svg+xml" href="../favicon.svg" />
```

- **Boleh / tidak boleh diubah:** Ganti file `favicon.svg` di root untuk mengganti logo tab browser. Jangan ubah path relatif (`favicon.svg` untuk `index.html`, `../favicon.svg` untuk `pages/*.html`).

#### F. Open Graph (`og:*`) — Preview WhatsApp / Facebook / LinkedIn

- **File:** `pages/produk-unggulan.html`
- **Pencarian:** `Ctrl+F`: `property="og:type"`
- **Posisi pemasangan:** Ganti keenam baris `og:*` secara utuh di dalam `<head>`.

**KODE SAAT INI:**
```html
  <meta property="og:type" content="website" />
  <meta property="og:locale" content="id_ID" />
  <meta property="og:title" content="Produk Unggulan — Rekomendasi Arsitek &amp; Interior | Pola &amp; Bahan" />
  <meta property="og:description" content="Pilihan produk prioritas dengan karakter serat tahan lama, fungsi jangka panjang, dan catatan ulasan contoh." />
  <meta property="og:url" content="https://GANTI_DENGAN_DOMAIN_FINAL/pages/produk-unggulan.html" />
  <meta property="og:image" content="https://GANTI_DENGAN_DOMAIN_FINAL/assets/images/pb-01-hero-atelier.jpg" />
```

**KODE PENGGANTI:**
```html
  <meta property="og:type" content="website" />
  <meta property="og:locale" content="id_ID" />
  <meta property="og:title" content="Judul Halaman Baru — Produk Unggulan | NAMA_BRAND_ANDA" />
  <meta property="og:description" content="DESKRIPSI_SINGKAT_HALAMAN_ANDA untuk Produk Unggulan (idealnya 120–155 karakter)." />
  <meta property="og:url" content="https://www.domainbisnisanda.com/pages/produk-unggulan.html" />
  <meta property="og:image" content="https://www.domainbisnisanda.com/assets/images/pb-01-hero-atelier.jpg" />
```

- **Boleh / tidak boleh diubah:** Boleh diubah: nilai `content` pada `og:title`, `og:description`, `og:url`, dan `og:image`. Gunakan URL absolut `https://` untuk `og:image` (bukan path lokal). Jangan ubah nama atribut `property="og:*"`.

#### G. Twitter Card (`twitter:*`)

- **File:** `pages/produk-unggulan.html`
- **Pencarian:** `Ctrl+F`: `name="twitter:card"`
- **Posisi pemasangan:** Ganti keempat baris `twitter:*` tepat di bawah blok Open Graph.

**KODE SAAT INI:**
```html
  <meta name="twitter:card" content="summary_large_image" />
  <meta name="twitter:title" content="Produk Unggulan — Rekomendasi Arsitek &amp; Interior | Pola &amp; Bahan" />
  <meta name="twitter:description" content="Pilihan produk prioritas dengan karakter serat tahan lama, fungsi jangka panjang, dan catatan ulasan contoh." />
  <meta name="twitter:image" content="https://GANTI_DENGAN_DOMAIN_FINAL/assets/images/pb-01-hero-atelier.jpg" />
```

**KODE PENGGANTI:**
```html
  <meta name="twitter:card" content="summary_large_image" />
  <meta name="twitter:title" content="Judul Halaman Baru — Produk Unggulan | NAMA_BRAND_ANDA" />
  <meta name="twitter:description" content="DESKRIPSI_SINGKAT_HALAMAN_ANDA untuk Produk Unggulan (idealnya 120–155 karakter)." />
  <meta name="twitter:image" content="https://www.domainbisnisanda.com/assets/images/pb-01-hero-atelier.jpg" />
```

- **Boleh / tidak boleh diubah:** Boleh diubah: `twitter:title`, `twitter:description`, dan `twitter:image`. Pertahankan `summary_large_image` agar pratinjau kartu tampil besar.

#### H. JSON-LD Structured Data (`@type: "Store"`)

- **File:** `pages/produk-unggulan.html`
- **Pencarian:** `Ctrl+F`: `application/ld+json`
- **Posisi pemasangan:** Ganti satu baris `<script type="application/ld+json">...</script>` tepat sebelum `</head>`.

**KODE SAAT INI:**
```html
  <script type="application/ld+json">{"@context": "https://schema.org", "@type": "Store", "name": "Pola & Bahan", "url": "https://GANTI_DENGAN_DOMAIN_FINAL/pages/produk-unggulan.html", "description": "Pilihan produk prioritas dengan karakter serat tahan lama, fungsi jangka panjang, dan catatan ulasan contoh.", "telephone": "+62 813-1122-3344", "email": "halo@poladanbahan.example", "image": "https://GANTI_DENGAN_DOMAIN_FINAL/assets/images/pb-01-hero-atelier.jpg", "address": {"@type": "PostalAddress", "streetAddress": "Jl. Progo No. 14", "addressLocality": "Bandung", "addressRegion": "Jawa Barat", "postalCode": "40115", "addressCountry": "ID"}}</script>
```

**KODE PENGGANTI:**
```html
  <script type="application/ld+json">{"@context": "https://schema.org", "@type": "Store", "name": "NAMA_BRAND_ANDA", "url": "https://www.domainbisnisanda.com/pages/produk-unggulan.html", "description": "DESKRIPSI_SINGKAT_HALAMAN_ANDA (maks 155 karakter).", "telephone": "+62 812-3456-7890", "email": "halo@domainbisnisanda.com", "image": "https://www.domainbisnisanda.com/assets/images/pb-01-hero-atelier.jpg", "address": {"@type": "PostalAddress", "streetAddress": "Jl. Alamat Bisnis No. 1", "addressLocality": "Kota Anda", "addressRegion": "Provinsi Anda", "postalCode": "12345", "addressCountry": "ID"}}</script>
```

- **Boleh / tidak boleh diubah:** Boleh diubah: nilai `name`, `url`, `description`, `telephone`, `email`, `image`, dan `address`. Wajib format JSON valid (tanda kutip ganda, tanpa koma berlebih di akhir objek). Jangan ubah `@context` maupun `@type` kecuali bisnis memang berubah jenis schema.

#### I. Kamus Terjemahan Metadata (ID & EN)

- **File:** `pages/produk-unggulan.html`
- **Pencarian:** `Ctrl+F`: `"meta.` di `assets/js/translations.js`
- **Posisi pemasangan:** Sesuaikan judul dan deskripsi halaman untuk mode Bahasa Indonesia (`id`) dan English (`en`).
- **Kondisi saat ini:** File: `assets/js/translations.js` — kunci `meta.*` (bukan di `<head>` HTML)
- **Tindakan / Pengganti:** Lihat Section 4 (Panduan Penggantian Teks & Bahasa) — perbarui kunci `meta.*` secara berpasangan pada objek `id` dan `en`.

- **Boleh / tidak boleh diubah:** Jangan hapus nama kunci, jangan sampai ada koma hilang di akhir baris JSON/JS, dan pastikan jumlah kunci `id` selalu sama dengan `en`.

#### J. Struktur Heading (`<h1>` tunggal)

- **File:** `pages/produk-unggulan.html`
- **Pencarian:** `Ctrl+F`: `<h1`
- **Posisi pemasangan:** Jangan menambah `<h1>` kedua untuk judul bagian — gunakan `<h2>` atau `<h3>`.
- **Kondisi saat ini:** Pastikan tetap **tepat 1 tag `<h1>`** di dalam `<main>` pada halaman ini.
- **Tindakan / Pengganti:** Ubah teks di dalam `<h1>...</h1>` beserta padanan `data-i18n` di `assets/js/translations.js`.

- **Boleh / tidak boleh diubah:** Menjaga satu `<h1>` per halaman membantu konsistensi struktur semantik SEO.

#### K. Audit Placeholder Sebelum Upload

- **File:** `pages/produk-unggulan.html`
- **Pencarian:** `Ctrl+F`: `GANTI_DENGAN_DOMAIN_FINAL`
- **Posisi pemasangan:** Setelah selesai mengedit, lakukan pencarian global di seluruh folder.
- **Kondisi saat ini:** Nilai saat ini di file ini: `Produk Unggulan — Rekomendasi Arsitek &amp; Interior | Pola ...` / `Pilihan produk prioritas dengan karakter serat tahan la...`
- **Tindakan / Pengganti:** Pastikan **0 kemunculan** `GANTI_DENGAN_DOMAIN_FINAL`, `6281311223344`, dan `halo@poladanbahan.example` yang masih tertinggal.

- **Boleh / tidak boleh diubah:** Verifikasi juga `sitemap.xml` dan `robots.txt` sudah memakai domain yang sama.

### Promo & Penawaran — `pages/promo-penawaran.html`

#### A. Title Tag (`<title>`)

- **File:** `pages/promo-penawaran.html`
- **Pencarian:** `Ctrl+F`: `<title>`
- **Posisi pemasangan:** Ganti baris yang sama di dalam blok `<head>`.

**KODE SAAT INI:**
```html
  <title>Promo &amp; Penawaran — Bundling Sampel &amp; Trade | Pola &amp; Bahan</title>
```

**KODE PENGGANTI:**
```html
  <title>Judul Halaman Baru — Promo & Penawaran | NAMA_BRAND_ANDA</title>
```

- **Boleh / tidak boleh diubah:** Boleh diubah: teks di antara `<title>` dan `</title>` (idealnya 50–65 karakter, unik per halaman). Jangan hapus tag `<title>` dan `</title>`. Saat pengguna mengganti bahasa ID/EN, perbarui pula kunci title halaman di `assets/js/translations.js`.

#### B. Meta Description

- **File:** `pages/promo-penawaran.html`
- **Pencarian:** `Ctrl+F`: `name="description"`
- **Posisi pemasangan:** Ganti baris yang sama tepat di bawah `<title>`.

**KODE SAAT INI:**
```html
  <meta name="description" content="Paket swatch box, set atelier, dan penawaran roll grosir (demo) beserta ketentuan dan informasi stok." />
```

**KODE PENGGANTI:**
```html
  <meta name="description" content="DESKRIPSI_SINGKAT_HALAMAN_ANDA untuk Promo & Penawaran (idealnya 120–155 karakter)." />
```

- **Boleh / tidak boleh diubah:** Boleh diubah: isi atribut `content="..."`. Jangan ubah `name="description"` atau menghapus tanda kutip ganda.

#### C. Meta Robots

- **File:** `pages/promo-penawaran.html`
- **Pencarian:** `Ctrl+F`: `name="robots"`
- **Posisi pemasangan:** Pertahankan di bawah meta description.

**KODE SAAT INI:**
```html
  <meta name="robots" content="index, follow" />
```

**KODE PENGGANTI:**
```html
  <meta name="robots" content="index, follow" />
```

- **Boleh / tidak boleh diubah:** Biarkan `index, follow` agar halaman diindeks Google. Hanya ubah ke `noindex, nofollow` selama masa staging/uji coba.

#### D. Canonical URL

- **File:** `pages/promo-penawaran.html`
- **Pencarian:** `Ctrl+F`: `rel="canonical"`
- **Posisi pemasangan:** Ganti baris yang sama dengan domain HTTPS produksi.

**KODE SAAT INI:**
```html
  <link rel="canonical" href="https://GANTI_DENGAN_DOMAIN_FINAL/pages/promo-penawaran.html" />
```

**KODE PENGGANTI:**
```html
  <link rel="canonical" href="https://www.domainbisnisanda.com/pages/promo-penawaran.html" />
```

- **Boleh / tidak boleh diubah:** Boleh diubah: domain dan path di dalam `href="..."`. Jangan tambahkan parameter tracking (`?utm=...`) dan pastikan sama persis dengan URL di `sitemap.xml`.

#### E. Favicon

- **File:** `pages/promo-penawaran.html`
- **Pencarian:** `Ctrl+F`: `rel="icon"`
- **Posisi pemasangan:** Ganti baris yang sama jika ingin memakai icon baru.

**KODE SAAT INI:**
```html
  <link rel="icon" type="image/svg+xml" href="../favicon.svg" />
```

**KODE PENGGANTI:**
```html
  <link rel="icon" type="image/svg+xml" href="../favicon.svg" />
```

- **Boleh / tidak boleh diubah:** Ganti file `favicon.svg` di root untuk mengganti logo tab browser. Jangan ubah path relatif (`favicon.svg` untuk `index.html`, `../favicon.svg` untuk `pages/*.html`).

#### F. Open Graph (`og:*`) — Preview WhatsApp / Facebook / LinkedIn

- **File:** `pages/promo-penawaran.html`
- **Pencarian:** `Ctrl+F`: `property="og:type"`
- **Posisi pemasangan:** Ganti keenam baris `og:*` secara utuh di dalam `<head>`.

**KODE SAAT INI:**
```html
  <meta property="og:type" content="website" />
  <meta property="og:locale" content="id_ID" />
  <meta property="og:title" content="Promo &amp; Penawaran — Bundling Sampel &amp; Trade | Pola &amp; Bahan" />
  <meta property="og:description" content="Paket swatch box, set atelier, dan penawaran roll grosir (demo) beserta ketentuan dan informasi stok." />
  <meta property="og:url" content="https://GANTI_DENGAN_DOMAIN_FINAL/pages/promo-penawaran.html" />
  <meta property="og:image" content="https://GANTI_DENGAN_DOMAIN_FINAL/assets/images/pb-01-hero-atelier.jpg" />
```

**KODE PENGGANTI:**
```html
  <meta property="og:type" content="website" />
  <meta property="og:locale" content="id_ID" />
  <meta property="og:title" content="Judul Halaman Baru — Promo & Penawaran | NAMA_BRAND_ANDA" />
  <meta property="og:description" content="DESKRIPSI_SINGKAT_HALAMAN_ANDA untuk Promo & Penawaran (idealnya 120–155 karakter)." />
  <meta property="og:url" content="https://www.domainbisnisanda.com/pages/promo-penawaran.html" />
  <meta property="og:image" content="https://www.domainbisnisanda.com/assets/images/pb-01-hero-atelier.jpg" />
```

- **Boleh / tidak boleh diubah:** Boleh diubah: nilai `content` pada `og:title`, `og:description`, `og:url`, dan `og:image`. Gunakan URL absolut `https://` untuk `og:image` (bukan path lokal). Jangan ubah nama atribut `property="og:*"`.

#### G. Twitter Card (`twitter:*`)

- **File:** `pages/promo-penawaran.html`
- **Pencarian:** `Ctrl+F`: `name="twitter:card"`
- **Posisi pemasangan:** Ganti keempat baris `twitter:*` tepat di bawah blok Open Graph.

**KODE SAAT INI:**
```html
  <meta name="twitter:card" content="summary_large_image" />
  <meta name="twitter:title" content="Promo &amp; Penawaran — Bundling Sampel &amp; Trade | Pola &amp; Bahan" />
  <meta name="twitter:description" content="Paket swatch box, set atelier, dan penawaran roll grosir (demo) beserta ketentuan dan informasi stok." />
  <meta name="twitter:image" content="https://GANTI_DENGAN_DOMAIN_FINAL/assets/images/pb-01-hero-atelier.jpg" />
```

**KODE PENGGANTI:**
```html
  <meta name="twitter:card" content="summary_large_image" />
  <meta name="twitter:title" content="Judul Halaman Baru — Promo & Penawaran | NAMA_BRAND_ANDA" />
  <meta name="twitter:description" content="DESKRIPSI_SINGKAT_HALAMAN_ANDA untuk Promo & Penawaran (idealnya 120–155 karakter)." />
  <meta name="twitter:image" content="https://www.domainbisnisanda.com/assets/images/pb-01-hero-atelier.jpg" />
```

- **Boleh / tidak boleh diubah:** Boleh diubah: `twitter:title`, `twitter:description`, dan `twitter:image`. Pertahankan `summary_large_image` agar pratinjau kartu tampil besar.

#### H. JSON-LD Structured Data (`@type: "Store"`)

- **File:** `pages/promo-penawaran.html`
- **Pencarian:** `Ctrl+F`: `application/ld+json`
- **Posisi pemasangan:** Ganti satu baris `<script type="application/ld+json">...</script>` tepat sebelum `</head>`.

**KODE SAAT INI:**
```html
  <script type="application/ld+json">{"@context": "https://schema.org", "@type": "Store", "name": "Pola & Bahan", "url": "https://GANTI_DENGAN_DOMAIN_FINAL/pages/promo-penawaran.html", "description": "Paket swatch box, set atelier, dan penawaran roll grosir (demo) beserta ketentuan dan informasi stok.", "telephone": "+62 813-1122-3344", "email": "halo@poladanbahan.example", "image": "https://GANTI_DENGAN_DOMAIN_FINAL/assets/images/pb-01-hero-atelier.jpg", "address": {"@type": "PostalAddress", "streetAddress": "Jl. Progo No. 14", "addressLocality": "Bandung", "addressRegion": "Jawa Barat", "postalCode": "40115", "addressCountry": "ID"}}</script>
```

**KODE PENGGANTI:**
```html
  <script type="application/ld+json">{"@context": "https://schema.org", "@type": "Store", "name": "NAMA_BRAND_ANDA", "url": "https://www.domainbisnisanda.com/pages/promo-penawaran.html", "description": "DESKRIPSI_SINGKAT_HALAMAN_ANDA (maks 155 karakter).", "telephone": "+62 812-3456-7890", "email": "halo@domainbisnisanda.com", "image": "https://www.domainbisnisanda.com/assets/images/pb-01-hero-atelier.jpg", "address": {"@type": "PostalAddress", "streetAddress": "Jl. Alamat Bisnis No. 1", "addressLocality": "Kota Anda", "addressRegion": "Provinsi Anda", "postalCode": "12345", "addressCountry": "ID"}}</script>
```

- **Boleh / tidak boleh diubah:** Boleh diubah: nilai `name`, `url`, `description`, `telephone`, `email`, `image`, dan `address`. Wajib format JSON valid (tanda kutip ganda, tanpa koma berlebih di akhir objek). Jangan ubah `@context` maupun `@type` kecuali bisnis memang berubah jenis schema.

#### I. Kamus Terjemahan Metadata (ID & EN)

- **File:** `pages/promo-penawaran.html`
- **Pencarian:** `Ctrl+F`: `"meta.` di `assets/js/translations.js`
- **Posisi pemasangan:** Sesuaikan judul dan deskripsi halaman untuk mode Bahasa Indonesia (`id`) dan English (`en`).
- **Kondisi saat ini:** File: `assets/js/translations.js` — kunci `meta.*` (bukan di `<head>` HTML)
- **Tindakan / Pengganti:** Lihat Section 4 (Panduan Penggantian Teks & Bahasa) — perbarui kunci `meta.*` secara berpasangan pada objek `id` dan `en`.

- **Boleh / tidak boleh diubah:** Jangan hapus nama kunci, jangan sampai ada koma hilang di akhir baris JSON/JS, dan pastikan jumlah kunci `id` selalu sama dengan `en`.

#### J. Struktur Heading (`<h1>` tunggal)

- **File:** `pages/promo-penawaran.html`
- **Pencarian:** `Ctrl+F`: `<h1`
- **Posisi pemasangan:** Jangan menambah `<h1>` kedua untuk judul bagian — gunakan `<h2>` atau `<h3>`.
- **Kondisi saat ini:** Pastikan tetap **tepat 1 tag `<h1>`** di dalam `<main>` pada halaman ini.
- **Tindakan / Pengganti:** Ubah teks di dalam `<h1>...</h1>` beserta padanan `data-i18n` di `assets/js/translations.js`.

- **Boleh / tidak boleh diubah:** Menjaga satu `<h1>` per halaman membantu konsistensi struktur semantik SEO.

#### K. Audit Placeholder Sebelum Upload

- **File:** `pages/promo-penawaran.html`
- **Pencarian:** `Ctrl+F`: `GANTI_DENGAN_DOMAIN_FINAL`
- **Posisi pemasangan:** Setelah selesai mengedit, lakukan pencarian global di seluruh folder.
- **Kondisi saat ini:** Nilai saat ini di file ini: `Promo &amp; Penawaran — Bundling Sampel &amp; Trade | Pola &...` / `Paket swatch box, set atelier, dan penawaran roll grosi...`
- **Tindakan / Pengganti:** Pastikan **0 kemunculan** `GANTI_DENGAN_DOMAIN_FINAL`, `6281311223344`, dan `halo@poladanbahan.example` yang masih tertinggal.

- **Boleh / tidak boleh diubah:** Verifikasi juga `sitemap.xml` dan `robots.txt` sudah memakai domain yang sama.

### Panduan Pemesanan — `pages/panduan-pemesanan.html`

#### A. Title Tag (`<title>`)

- **File:** `pages/panduan-pemesanan.html`
- **Pencarian:** `Ctrl+F`: `<title>`
- **Posisi pemasangan:** Ganti baris yang sama di dalam blok `<head>`.

**KODE SAAT INI:**
```html
  <title>Panduan Pemesanan — Langkah, FAQ &amp; Form Tanya | Pola &amp; Bahan</title>
```

**KODE PENGGANTI:**
```html
  <title>Judul Halaman Baru — Panduan Pemesanan | NAMA_BRAND_ANDA</title>
```

- **Boleh / tidak boleh diubah:** Boleh diubah: teks di antara `<title>` dan `</title>` (idealnya 50–65 karakter, unik per halaman). Jangan hapus tag `<title>` dan `</title>`. Saat pengguna mengganti bahasa ID/EN, perbarui pula kunci title halaman di `assets/js/translations.js`.

#### B. Meta Description

- **File:** `pages/panduan-pemesanan.html`
- **Pencarian:** `Ctrl+F`: `name="description"`
- **Posisi pemasangan:** Ganti baris yang sama tepat di bawah `<title>`.

**KODE SAAT INI:**
```html
  <meta name="description" content="Alur konsultasi dan pemesanan produk melalui WhatsApp, pertanyaan umum, serta formulir pertanyaan frontend." />
```

**KODE PENGGANTI:**
```html
  <meta name="description" content="DESKRIPSI_SINGKAT_HALAMAN_ANDA untuk Panduan Pemesanan (idealnya 120–155 karakter)." />
```

- **Boleh / tidak boleh diubah:** Boleh diubah: isi atribut `content="..."`. Jangan ubah `name="description"` atau menghapus tanda kutip ganda.

#### C. Meta Robots

- **File:** `pages/panduan-pemesanan.html`
- **Pencarian:** `Ctrl+F`: `name="robots"`
- **Posisi pemasangan:** Pertahankan di bawah meta description.

**KODE SAAT INI:**
```html
  <meta name="robots" content="index, follow" />
```

**KODE PENGGANTI:**
```html
  <meta name="robots" content="index, follow" />
```

- **Boleh / tidak boleh diubah:** Biarkan `index, follow` agar halaman diindeks Google. Hanya ubah ke `noindex, nofollow` selama masa staging/uji coba.

#### D. Canonical URL

- **File:** `pages/panduan-pemesanan.html`
- **Pencarian:** `Ctrl+F`: `rel="canonical"`
- **Posisi pemasangan:** Ganti baris yang sama dengan domain HTTPS produksi.

**KODE SAAT INI:**
```html
  <link rel="canonical" href="https://GANTI_DENGAN_DOMAIN_FINAL/pages/panduan-pemesanan.html" />
```

**KODE PENGGANTI:**
```html
  <link rel="canonical" href="https://www.domainbisnisanda.com/pages/panduan-pemesanan.html" />
```

- **Boleh / tidak boleh diubah:** Boleh diubah: domain dan path di dalam `href="..."`. Jangan tambahkan parameter tracking (`?utm=...`) dan pastikan sama persis dengan URL di `sitemap.xml`.

#### E. Favicon

- **File:** `pages/panduan-pemesanan.html`
- **Pencarian:** `Ctrl+F`: `rel="icon"`
- **Posisi pemasangan:** Ganti baris yang sama jika ingin memakai icon baru.

**KODE SAAT INI:**
```html
  <link rel="icon" type="image/svg+xml" href="../favicon.svg" />
```

**KODE PENGGANTI:**
```html
  <link rel="icon" type="image/svg+xml" href="../favicon.svg" />
```

- **Boleh / tidak boleh diubah:** Ganti file `favicon.svg` di root untuk mengganti logo tab browser. Jangan ubah path relatif (`favicon.svg` untuk `index.html`, `../favicon.svg` untuk `pages/*.html`).

#### F. Open Graph (`og:*`) — Preview WhatsApp / Facebook / LinkedIn

- **File:** `pages/panduan-pemesanan.html`
- **Pencarian:** `Ctrl+F`: `property="og:type"`
- **Posisi pemasangan:** Ganti keenam baris `og:*` secara utuh di dalam `<head>`.

**KODE SAAT INI:**
```html
  <meta property="og:type" content="website" />
  <meta property="og:locale" content="id_ID" />
  <meta property="og:title" content="Panduan Pemesanan — Langkah, FAQ &amp; Form Tanya | Pola &amp; Bahan" />
  <meta property="og:description" content="Alur konsultasi dan pemesanan produk melalui WhatsApp, pertanyaan umum, serta formulir pertanyaan frontend." />
  <meta property="og:url" content="https://GANTI_DENGAN_DOMAIN_FINAL/pages/panduan-pemesanan.html" />
  <meta property="og:image" content="https://GANTI_DENGAN_DOMAIN_FINAL/assets/images/pb-01-hero-atelier.jpg" />
```

**KODE PENGGANTI:**
```html
  <meta property="og:type" content="website" />
  <meta property="og:locale" content="id_ID" />
  <meta property="og:title" content="Judul Halaman Baru — Panduan Pemesanan | NAMA_BRAND_ANDA" />
  <meta property="og:description" content="DESKRIPSI_SINGKAT_HALAMAN_ANDA untuk Panduan Pemesanan (idealnya 120–155 karakter)." />
  <meta property="og:url" content="https://www.domainbisnisanda.com/pages/panduan-pemesanan.html" />
  <meta property="og:image" content="https://www.domainbisnisanda.com/assets/images/pb-01-hero-atelier.jpg" />
```

- **Boleh / tidak boleh diubah:** Boleh diubah: nilai `content` pada `og:title`, `og:description`, `og:url`, dan `og:image`. Gunakan URL absolut `https://` untuk `og:image` (bukan path lokal). Jangan ubah nama atribut `property="og:*"`.

#### G. Twitter Card (`twitter:*`)

- **File:** `pages/panduan-pemesanan.html`
- **Pencarian:** `Ctrl+F`: `name="twitter:card"`
- **Posisi pemasangan:** Ganti keempat baris `twitter:*` tepat di bawah blok Open Graph.

**KODE SAAT INI:**
```html
  <meta name="twitter:card" content="summary_large_image" />
  <meta name="twitter:title" content="Panduan Pemesanan — Langkah, FAQ &amp; Form Tanya | Pola &amp; Bahan" />
  <meta name="twitter:description" content="Alur konsultasi dan pemesanan produk melalui WhatsApp, pertanyaan umum, serta formulir pertanyaan frontend." />
  <meta name="twitter:image" content="https://GANTI_DENGAN_DOMAIN_FINAL/assets/images/pb-01-hero-atelier.jpg" />
```

**KODE PENGGANTI:**
```html
  <meta name="twitter:card" content="summary_large_image" />
  <meta name="twitter:title" content="Judul Halaman Baru — Panduan Pemesanan | NAMA_BRAND_ANDA" />
  <meta name="twitter:description" content="DESKRIPSI_SINGKAT_HALAMAN_ANDA untuk Panduan Pemesanan (idealnya 120–155 karakter)." />
  <meta name="twitter:image" content="https://www.domainbisnisanda.com/assets/images/pb-01-hero-atelier.jpg" />
```

- **Boleh / tidak boleh diubah:** Boleh diubah: `twitter:title`, `twitter:description`, dan `twitter:image`. Pertahankan `summary_large_image` agar pratinjau kartu tampil besar.

#### H. JSON-LD Structured Data (`@type: "Store"`)

- **File:** `pages/panduan-pemesanan.html`
- **Pencarian:** `Ctrl+F`: `application/ld+json`
- **Posisi pemasangan:** Ganti satu baris `<script type="application/ld+json">...</script>` tepat sebelum `</head>`.

**KODE SAAT INI:**
```html
  <script type="application/ld+json">{"@context": "https://schema.org", "@type": "Store", "name": "Pola & Bahan", "url": "https://GANTI_DENGAN_DOMAIN_FINAL/pages/panduan-pemesanan.html", "description": "Alur konsultasi dan pemesanan produk melalui WhatsApp, pertanyaan umum, serta formulir pertanyaan frontend.", "telephone": "+62 813-1122-3344", "email": "halo@poladanbahan.example", "image": "https://GANTI_DENGAN_DOMAIN_FINAL/assets/images/pb-01-hero-atelier.jpg", "address": {"@type": "PostalAddress", "streetAddress": "Jl. Progo No. 14", "addressLocality": "Bandung", "addressRegion": "Jawa Barat", "postalCode": "40115", "addressCountry": "ID"}}</script>
```

**KODE PENGGANTI:**
```html
  <script type="application/ld+json">{"@context": "https://schema.org", "@type": "Store", "name": "NAMA_BRAND_ANDA", "url": "https://www.domainbisnisanda.com/pages/panduan-pemesanan.html", "description": "DESKRIPSI_SINGKAT_HALAMAN_ANDA (maks 155 karakter).", "telephone": "+62 812-3456-7890", "email": "halo@domainbisnisanda.com", "image": "https://www.domainbisnisanda.com/assets/images/pb-01-hero-atelier.jpg", "address": {"@type": "PostalAddress", "streetAddress": "Jl. Alamat Bisnis No. 1", "addressLocality": "Kota Anda", "addressRegion": "Provinsi Anda", "postalCode": "12345", "addressCountry": "ID"}}</script>
```

- **Boleh / tidak boleh diubah:** Boleh diubah: nilai `name`, `url`, `description`, `telephone`, `email`, `image`, dan `address`. Wajib format JSON valid (tanda kutip ganda, tanpa koma berlebih di akhir objek). Jangan ubah `@context` maupun `@type` kecuali bisnis memang berubah jenis schema.

#### I. Kamus Terjemahan Metadata (ID & EN)

- **File:** `pages/panduan-pemesanan.html`
- **Pencarian:** `Ctrl+F`: `"meta.` di `assets/js/translations.js`
- **Posisi pemasangan:** Sesuaikan judul dan deskripsi halaman untuk mode Bahasa Indonesia (`id`) dan English (`en`).
- **Kondisi saat ini:** File: `assets/js/translations.js` — kunci `meta.*` (bukan di `<head>` HTML)
- **Tindakan / Pengganti:** Lihat Section 4 (Panduan Penggantian Teks & Bahasa) — perbarui kunci `meta.*` secara berpasangan pada objek `id` dan `en`.

- **Boleh / tidak boleh diubah:** Jangan hapus nama kunci, jangan sampai ada koma hilang di akhir baris JSON/JS, dan pastikan jumlah kunci `id` selalu sama dengan `en`.

#### J. Struktur Heading (`<h1>` tunggal)

- **File:** `pages/panduan-pemesanan.html`
- **Pencarian:** `Ctrl+F`: `<h1`
- **Posisi pemasangan:** Jangan menambah `<h1>` kedua untuk judul bagian — gunakan `<h2>` atau `<h3>`.
- **Kondisi saat ini:** Pastikan tetap **tepat 1 tag `<h1>`** di dalam `<main>` pada halaman ini.
- **Tindakan / Pengganti:** Ubah teks di dalam `<h1>...</h1>` beserta padanan `data-i18n` di `assets/js/translations.js`.

- **Boleh / tidak boleh diubah:** Menjaga satu `<h1>` per halaman membantu konsistensi struktur semantik SEO.

#### K. Audit Placeholder Sebelum Upload

- **File:** `pages/panduan-pemesanan.html`
- **Pencarian:** `Ctrl+F`: `GANTI_DENGAN_DOMAIN_FINAL`
- **Posisi pemasangan:** Setelah selesai mengedit, lakukan pencarian global di seluruh folder.
- **Kondisi saat ini:** Nilai saat ini di file ini: `Panduan Pemesanan — Langkah, FAQ &amp; Form Tanya | Pola &am...` / `Alur konsultasi dan pemesanan produk melalui WhatsApp, ...`
- **Tindakan / Pengganti:** Pastikan **0 kemunculan** `GANTI_DENGAN_DOMAIN_FINAL`, `6281311223344`, dan `halo@poladanbahan.example` yang masih tertinggal.

- **Boleh / tidak boleh diubah:** Verifikasi juga `sitemap.xml` dan `robots.txt` sudah memakai domain yang sama.

### Pengiriman & Pengembalian — `pages/pengiriman-pengembalian.html`

#### A. Title Tag (`<title>`)

- **File:** `pages/pengiriman-pengembalian.html`
- **Pencarian:** `Ctrl+F`: `<title>`
- **Posisi pemasangan:** Ganti baris yang sama di dalam blok `<head>`.

**KODE SAAT INI:**
```html
  <title>Pengiriman &amp; Pengembalian — Zona, Estimasi &amp; Retur | Pola &amp; Bahan</title>
```

**KODE PENGGANTI:**
```html
  <title>Judul Halaman Baru — Pengiriman & Pengembalian | NAMA_BRAND_ANDA</title>
```

- **Boleh / tidak boleh diubah:** Boleh diubah: teks di antara `<title>` dan `</title>` (idealnya 50–65 karakter, unik per halaman). Jangan hapus tag `<title>` dan `</title>`. Saat pengguna mengganti bahasa ID/EN, perbarui pula kunci title halaman di `assets/js/translations.js`.

#### B. Meta Description

- **File:** `pages/pengiriman-pengembalian.html`
- **Pencarian:** `Ctrl+F`: `name="description"`
- **Posisi pemasangan:** Ganti baris yang sama tepat di bawah `<title>`.

**KODE SAAT INI:**
```html
  <meta name="description" content="Informasi zona kirim, estimasi waktu contoh, jenis kemasan aman keramik, syarat retur, dan peta showroom demo." />
```

**KODE PENGGANTI:**
```html
  <meta name="description" content="DESKRIPSI_SINGKAT_HALAMAN_ANDA untuk Pengiriman & Pengembalian (idealnya 120–155 karakter)." />
```

- **Boleh / tidak boleh diubah:** Boleh diubah: isi atribut `content="..."`. Jangan ubah `name="description"` atau menghapus tanda kutip ganda.

#### C. Meta Robots

- **File:** `pages/pengiriman-pengembalian.html`
- **Pencarian:** `Ctrl+F`: `name="robots"`
- **Posisi pemasangan:** Pertahankan di bawah meta description.

**KODE SAAT INI:**
```html
  <meta name="robots" content="index, follow" />
```

**KODE PENGGANTI:**
```html
  <meta name="robots" content="index, follow" />
```

- **Boleh / tidak boleh diubah:** Biarkan `index, follow` agar halaman diindeks Google. Hanya ubah ke `noindex, nofollow` selama masa staging/uji coba.

#### D. Canonical URL

- **File:** `pages/pengiriman-pengembalian.html`
- **Pencarian:** `Ctrl+F`: `rel="canonical"`
- **Posisi pemasangan:** Ganti baris yang sama dengan domain HTTPS produksi.

**KODE SAAT INI:**
```html
  <link rel="canonical" href="https://GANTI_DENGAN_DOMAIN_FINAL/pages/pengiriman-pengembalian.html" />
```

**KODE PENGGANTI:**
```html
  <link rel="canonical" href="https://www.domainbisnisanda.com/pages/pengiriman-pengembalian.html" />
```

- **Boleh / tidak boleh diubah:** Boleh diubah: domain dan path di dalam `href="..."`. Jangan tambahkan parameter tracking (`?utm=...`) dan pastikan sama persis dengan URL di `sitemap.xml`.

#### E. Favicon

- **File:** `pages/pengiriman-pengembalian.html`
- **Pencarian:** `Ctrl+F`: `rel="icon"`
- **Posisi pemasangan:** Ganti baris yang sama jika ingin memakai icon baru.

**KODE SAAT INI:**
```html
  <link rel="icon" type="image/svg+xml" href="../favicon.svg" />
```

**KODE PENGGANTI:**
```html
  <link rel="icon" type="image/svg+xml" href="../favicon.svg" />
```

- **Boleh / tidak boleh diubah:** Ganti file `favicon.svg` di root untuk mengganti logo tab browser. Jangan ubah path relatif (`favicon.svg` untuk `index.html`, `../favicon.svg` untuk `pages/*.html`).

#### F. Open Graph (`og:*`) — Preview WhatsApp / Facebook / LinkedIn

- **File:** `pages/pengiriman-pengembalian.html`
- **Pencarian:** `Ctrl+F`: `property="og:type"`
- **Posisi pemasangan:** Ganti keenam baris `og:*` secara utuh di dalam `<head>`.

**KODE SAAT INI:**
```html
  <meta property="og:type" content="website" />
  <meta property="og:locale" content="id_ID" />
  <meta property="og:title" content="Pengiriman &amp; Pengembalian — Zona, Estimasi &amp; Retur | Pola &amp; Bahan" />
  <meta property="og:description" content="Informasi zona kirim, estimasi waktu contoh, jenis kemasan aman keramik, syarat retur, dan peta showroom demo." />
  <meta property="og:url" content="https://GANTI_DENGAN_DOMAIN_FINAL/pages/pengiriman-pengembalian.html" />
  <meta property="og:image" content="https://GANTI_DENGAN_DOMAIN_FINAL/assets/images/pb-01-hero-atelier.jpg" />
```

**KODE PENGGANTI:**
```html
  <meta property="og:type" content="website" />
  <meta property="og:locale" content="id_ID" />
  <meta property="og:title" content="Judul Halaman Baru — Pengiriman & Pengembalian | NAMA_BRAND_ANDA" />
  <meta property="og:description" content="DESKRIPSI_SINGKAT_HALAMAN_ANDA untuk Pengiriman & Pengembalian (idealnya 120–155 karakter)." />
  <meta property="og:url" content="https://www.domainbisnisanda.com/pages/pengiriman-pengembalian.html" />
  <meta property="og:image" content="https://www.domainbisnisanda.com/assets/images/pb-01-hero-atelier.jpg" />
```

- **Boleh / tidak boleh diubah:** Boleh diubah: nilai `content` pada `og:title`, `og:description`, `og:url`, dan `og:image`. Gunakan URL absolut `https://` untuk `og:image` (bukan path lokal). Jangan ubah nama atribut `property="og:*"`.

#### G. Twitter Card (`twitter:*`)

- **File:** `pages/pengiriman-pengembalian.html`
- **Pencarian:** `Ctrl+F`: `name="twitter:card"`
- **Posisi pemasangan:** Ganti keempat baris `twitter:*` tepat di bawah blok Open Graph.

**KODE SAAT INI:**
```html
  <meta name="twitter:card" content="summary_large_image" />
  <meta name="twitter:title" content="Pengiriman &amp; Pengembalian — Zona, Estimasi &amp; Retur | Pola &amp; Bahan" />
  <meta name="twitter:description" content="Informasi zona kirim, estimasi waktu contoh, jenis kemasan aman keramik, syarat retur, dan peta showroom demo." />
  <meta name="twitter:image" content="https://GANTI_DENGAN_DOMAIN_FINAL/assets/images/pb-01-hero-atelier.jpg" />
```

**KODE PENGGANTI:**
```html
  <meta name="twitter:card" content="summary_large_image" />
  <meta name="twitter:title" content="Judul Halaman Baru — Pengiriman & Pengembalian | NAMA_BRAND_ANDA" />
  <meta name="twitter:description" content="DESKRIPSI_SINGKAT_HALAMAN_ANDA untuk Pengiriman & Pengembalian (idealnya 120–155 karakter)." />
  <meta name="twitter:image" content="https://www.domainbisnisanda.com/assets/images/pb-01-hero-atelier.jpg" />
```

- **Boleh / tidak boleh diubah:** Boleh diubah: `twitter:title`, `twitter:description`, dan `twitter:image`. Pertahankan `summary_large_image` agar pratinjau kartu tampil besar.

#### H. JSON-LD Structured Data (`@type: "Store"`)

- **File:** `pages/pengiriman-pengembalian.html`
- **Pencarian:** `Ctrl+F`: `application/ld+json`
- **Posisi pemasangan:** Ganti satu baris `<script type="application/ld+json">...</script>` tepat sebelum `</head>`.

**KODE SAAT INI:**
```html
  <script type="application/ld+json">{"@context": "https://schema.org", "@type": "Store", "name": "Pola & Bahan", "url": "https://GANTI_DENGAN_DOMAIN_FINAL/pages/pengiriman-pengembalian.html", "description": "Informasi zona kirim, estimasi waktu contoh, jenis kemasan aman keramik, syarat retur, dan peta showroom demo.", "telephone": "+62 813-1122-3344", "email": "halo@poladanbahan.example", "image": "https://GANTI_DENGAN_DOMAIN_FINAL/assets/images/pb-01-hero-atelier.jpg", "address": {"@type": "PostalAddress", "streetAddress": "Jl. Progo No. 14", "addressLocality": "Bandung", "addressRegion": "Jawa Barat", "postalCode": "40115", "addressCountry": "ID"}}</script>
```

**KODE PENGGANTI:**
```html
  <script type="application/ld+json">{"@context": "https://schema.org", "@type": "Store", "name": "NAMA_BRAND_ANDA", "url": "https://www.domainbisnisanda.com/pages/pengiriman-pengembalian.html", "description": "DESKRIPSI_SINGKAT_HALAMAN_ANDA (maks 155 karakter).", "telephone": "+62 812-3456-7890", "email": "halo@domainbisnisanda.com", "image": "https://www.domainbisnisanda.com/assets/images/pb-01-hero-atelier.jpg", "address": {"@type": "PostalAddress", "streetAddress": "Jl. Alamat Bisnis No. 1", "addressLocality": "Kota Anda", "addressRegion": "Provinsi Anda", "postalCode": "12345", "addressCountry": "ID"}}</script>
```

- **Boleh / tidak boleh diubah:** Boleh diubah: nilai `name`, `url`, `description`, `telephone`, `email`, `image`, dan `address`. Wajib format JSON valid (tanda kutip ganda, tanpa koma berlebih di akhir objek). Jangan ubah `@context` maupun `@type` kecuali bisnis memang berubah jenis schema.

#### I. Kamus Terjemahan Metadata (ID & EN)

- **File:** `pages/pengiriman-pengembalian.html`
- **Pencarian:** `Ctrl+F`: `"meta.` di `assets/js/translations.js`
- **Posisi pemasangan:** Sesuaikan judul dan deskripsi halaman untuk mode Bahasa Indonesia (`id`) dan English (`en`).
- **Kondisi saat ini:** File: `assets/js/translations.js` — kunci `meta.*` (bukan di `<head>` HTML)
- **Tindakan / Pengganti:** Lihat Section 4 (Panduan Penggantian Teks & Bahasa) — perbarui kunci `meta.*` secara berpasangan pada objek `id` dan `en`.

- **Boleh / tidak boleh diubah:** Jangan hapus nama kunci, jangan sampai ada koma hilang di akhir baris JSON/JS, dan pastikan jumlah kunci `id` selalu sama dengan `en`.

#### J. Struktur Heading (`<h1>` tunggal)

- **File:** `pages/pengiriman-pengembalian.html`
- **Pencarian:** `Ctrl+F`: `<h1`
- **Posisi pemasangan:** Jangan menambah `<h1>` kedua untuk judul bagian — gunakan `<h2>` atau `<h3>`.
- **Kondisi saat ini:** Pastikan tetap **tepat 1 tag `<h1>`** di dalam `<main>` pada halaman ini.
- **Tindakan / Pengganti:** Ubah teks di dalam `<h1>...</h1>` beserta padanan `data-i18n` di `assets/js/translations.js`.

- **Boleh / tidak boleh diubah:** Menjaga satu `<h1>` per halaman membantu konsistensi struktur semantik SEO.

#### K. Audit Placeholder Sebelum Upload

- **File:** `pages/pengiriman-pengembalian.html`
- **Pencarian:** `Ctrl+F`: `GANTI_DENGAN_DOMAIN_FINAL`
- **Posisi pemasangan:** Setelah selesai mengedit, lakukan pencarian global di seluruh folder.
- **Kondisi saat ini:** Nilai saat ini di file ini: `Pengiriman &amp; Pengembalian — Zona, Estimasi &amp; Retur |...` / `Informasi zona kirim, estimasi waktu contoh, jenis kema...`
- **Tindakan / Pengganti:** Pastikan **0 kemunculan** `GANTI_DENGAN_DOMAIN_FINAL`, `6281311223344`, dan `halo@poladanbahan.example` yang masih tertinggal.

- **Boleh / tidak boleh diubah:** Verifikasi juga `sitemap.xml` dan `robots.txt` sudah memakai domain yang sama.


---

### Section 7B — Cara Mengecek SEO Setelah Live

1. Buka halaman utama di browser, tekan `Ctrl+U` (*View Page Source*), pastikan `<title>`, `description`, `canonical`, `og:image`, dan JSON-LD tidak lagi berisi `GANTI_DENGAN_DOMAIN_FINAL`.
2. Kirim tautan halaman ke WhatsApp untuk menguji *preview* judul, deskripsi, dan gambar.
3. Validasi JSON-LD di Google Rich Results Test atau Schema Markup Validator.
4. Daftarkan `sitemap.xml` ke Google Search Console.
