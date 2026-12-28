# README PANDUAN PENGGANTIAN WEBSITE — Rafi Wiratama (D094)

Panduan praktis berbahasa Indonesia untuk mengganti data demo pada website portofolio **Rafi Wiratama** menjadi data asli milik pelanggan. Seluruh potongan **KODE SAAT INI** diambil langsung dari file HTML final di dalam folder `RAFI_WIRATAMA_WEBSITE/`.

## Ringkasan Status Penggantian

| Item / Bagian | Status | Data yang Harus Disiapkan | Lokasi File Aktual | Cara Mengganti | Cara Memeriksa |
|---|---|---|---|---|---|
| Nama Brand & Monogram RW | **WAJIB DIGANTI** | Nama lengkap/brand, inisial logo | `favicon.svg`, `assets/icons/mark-rw.svg`, header/footer 10 HTML, `assets/js/translations.js` | Cari `Rafi Wiratama` dan `RW` dengan Ctrl+F lalu ganti | Buka semua halaman, periksa tab browser, header, dan footer |
| Warna & Tipografi | OPSIONAL | Kode warna HEX & font (jika berubah) | `assets/css/style.css` (`:root`), `<head>` 10 HTML | Ubah nilai `--bg-teal`, `--accent-clay`, `--bg-cream` | Muat ulang halaman & cek kontras keterbacaan teks |
| Seluruh Konten & Terjemahan ID/EN | **WAJIB DIGANTI** | Copy asli Bahasa Indonesia & Inggris | Teks default di 10 HTML + `assets/js/translations.js` | Ubah isi tag HTML dan kunci pasangan `id`/`en` di `translations.js` | Uji tombol `ID` dan `EN` di setiap halaman |
| 14 Foto Portofolio (WebP) | **WAJIB DIGANTI** | 14 foto asli berlisensi (rasio sesuai tabel) | `assets/images/foto-01` s/d `foto-14.webp` | Timpa file dengan nama sama agar tautan HTML tetap utuh | Periksa ketajaman, orientasi, dan pastikan tidak ada gambar pecah |
| Nomor WhatsApp, Telepon, Email, Alamat | **WAJIB DIGANTI** | Nomor internasional tanpa `+`, email & alamat asli | `assets/js/main.js` (`WHATSAPP_NUMBER`), 10 HTML, `assets/js/translations.js` | Ganti `6281288904410`, `halo@rafiwiratama.demo`, dan alamat Kemang | Klik tombol WA & email dari HP/desktop |
| Google Maps Embed | **WAJIB DIGANTI** | URL embed Google Maps lokasi asli | `pages/tentang.html`, `pages/klien-kolaborasi.html` (`<iframe>`) | Ambil kode Embed di Google Maps lalu ganti atribut `src` | Buka kedua halaman dan pastikan pin peta tepat |
| Formulir Brief Proyek | **MEMBUTUHKAN LAYANAN PIHAK KETIGA** | Endpoint Formspree / Web3Forms / server | `pages/klien-kolaborasi.html` (`#rw-contact-form`), `assets/js/main.js` | Saat ini **BELUM AKTIF** (hanya validasi demo frontend); hubungkan endpoint email | Kirim formulir uji dan cek inbox penerima |
| Domain Final, Canonical, Sitemap & Robots | **WAJIB DIGANTI** | Domain resmi HTTPS | `sitemap.xml`, `robots.txt`, tag SEO di 10 HTML | Ganti `https://rafiwiratama.demo` ke domain final | Cek source halaman & akses `/sitemap.xml` |
| Google Analytics / Tag Manager / Pixel | TIDAK DIGUNAKAN | ID pengukuran (opsional) | Tidak terpasang di file proyek | Tambahkan di `<head>` bila diminta | Verifikasi via Tag Assistant |
| CMS / Database / Login / Payment | TIDAK DIGUNAKAN | — | Tidak termasuk dalam paket statis | Memerlukan pengembangan backend tambahan | — |

## Daftar 14 Aset Foto Aktual (`assets/images/`)

Total file foto di seluruh website **tepat 14 file** (tidak kurang, tidak lebih):

| No | Nama File | Halaman Pemakai | Ukuran Aktual (px) | Rekomendasi Rasio & Fungsi |
|---:|---|---|---|---|
| 01 | `assets/images/foto-01-hero-rafi.webp` | `index.html` | 860 x 1152 | 3:4 Vertikal — Potret utama bingkai lengkung Hero |
| 02 | `assets/images/foto-02-proyek-arsitektur.webp` | `index.html` | 880 x 760 | 4:3 Editorial — Proyek unggulan 1 (bingkai lengkung) |
| 03 | `assets/images/foto-03-proyek-botanika.webp` | `index.html` | 1200 x 675 | 16:9 Lanskap — Proyek unggulan 2 |
| 04 | `assets/images/foto-04-studio-tentang.webp` | `pages/tentang.html` | 1200 x 675 | 16:9 Lanskap — Foto utama studio / ruang kerja |
| 05 | `assets/images/foto-05-alat-keahlian.webp` | `pages/keahlian.html` | 720 x 960 | 3:4 Vertikal — Detail perangkat & sketsa kerja |
| 06 | `assets/images/foto-06-layanan-identitas.webp` | `pages/layanan.html` | 880 x 760 | 4:3 Editorial — Monograf & kartu identitas |
| 07 | `assets/images/foto-07-portofolio-ruang.webp` | `pages/portofolio.html` | 720 x 840 | 5:6 Vertikal — Galeri Lightbox item 1 |
| 08 | `assets/images/foto-08-portofolio-kemasan.webp` | `pages/portofolio.html` | 720 x 840 | 5:6 Vertikal — Galeri Lightbox item 2 |
| 09 | `assets/images/foto-09-portofolio-lounge.webp` | `pages/portofolio.html` | 720 x 840 | 5:6 Vertikal — Galeri Lightbox item 3 |
| 10 | `assets/images/foto-10-studi-kasus-utama.webp` | `pages/studi-kasus.html` | 1200 x 675 | 16:9 Lanskap — Foto monokrom studi kasus unggulan |
| 11 | `assets/images/foto-11-pengalaman-meja.webp` | `pages/pengalaman.html` | 780 x 880 | 5:6 Vertikal — Foto arsitektural halaman pengalaman |
| 12 | `assets/images/foto-12-pendidikan-monograf.webp` | `pages/pendidikan.html` | 720 x 840 | 5:6 Vertikal — Foto monograf halaman pendidikan |
| 13 | `assets/images/foto-13-proses-tinjauan.webp` | `pages/proses-kerja.html` | 800 x 880 | 5:6 Vertikal — Dokumentasi tinjauan wireframe |
| 14 | `assets/images/foto-14-kolaborasi-meja.webp` | `pages/klien-kolaborasi.html` | 800 x 880 | 5:6 Vertikal — Suasana meja kolaborasi klien |

**Catatan Sumber Aset Demo:** Ke-14 file WebP ini diturunkan dan dioptimasi secara lokal dari aset visual demo proyek; wajib diganti dengan foto asli pelanggan atau aset berlisensi komersial sebelum publikasi.

## Panduan Penggantian SEO On-Page (Kode HTML Asli per Halaman)

Catatan penting: Karena website mendukung bilingual (`ID`/`EN`), nilai `<title>` dan `<meta name="description">` juga diperbarui secara dinamis oleh JavaScript melalui `assets/js/translations.js` pada objek `meta`. **Wajib ubah keduanya** (tag HTML untuk bot/crawler awal + objek `meta` di `assets/js/translations.js`).

- **Google Tag / Analytics:** TIDAK DIGUNAKAN pada website ini.

---

### 01. Beranda Personal (`index.html`)

#### Bagian: Title Tag — 01. Beranda Personal
- **File aktual:** `index.html`
- **Cari dengan Ctrl+F:** `<title>`
- **Instruksi posisi pemasangan:** ganti tepat baris `<title>...</title>` di dalam `<head>` (dan samakan nilai `meta.<halaman>.title` di `assets/js/translations.js`).

KODE SAAT INI:
```html
<title>Rafi Wiratama — Desainer Produk &amp; Direktur Kreatif</title>
```

KODE PENGGANTI:
```html
<title>GANTI_DENGAN_JUDUL_HALAMAN_UNIK — GANTI_NAMA_BRAND</title>
```

Yang boleh diubah: teks di antara `<title>` dan `</title>` (disarankan 30–60 karakter). Jangan menghapus tag pembuka/penutup atau CSS/JS di bawahnya.
Pemeriksaan: buka halaman di browser dan pastikan judul tab sesuai serta unik.

#### Bagian: Meta Description — 01. Beranda Personal
- **File aktual:** `index.html`
- **Cari dengan Ctrl+F:** `name="description"`
- **Instruksi posisi pemasangan:** ganti nilai atribut `content` pada tag tersebut (dan samakan di `assets/js/translations.js`).

KODE SAAT INI:
```html
<meta name="description" content="Portofolio pribadi Rafi Wiratama, desainer produk independen dan direktur kreatif di Jakarta yang merancang identitas digital, sistem desain, dan pengalaman web berkarakter.">
```

KODE PENGGANTI:
```html
<meta name="description" content="GANTI_DENGAN_DESKRIPSI_UNIK_HALAMAN_120_SD_160_KARAKTER">
```

Yang boleh diubah: hanya nilai `content`. Jangan menghapus `name="description"`.
Pemeriksaan: tekan Ctrl+U (View Source) dan pastikan deskripsi baru muncul tepat satu kali.

#### Bagian: Canonical URL, Meta Robots & Favicon — 01. Beranda Personal
- **File aktual:** `index.html`
- **Cari dengan Ctrl+F:** `rel="canonical"`
- **Instruksi posisi pemasangan:** ganti domain placeholder `https://rafiwiratama.demo` dengan domain final HTTPS milik Anda.

KODE SAAT INI:
```html
<meta name="robots" content="index, follow">
<link rel="canonical" href="https://rafiwiratama.demo/">
<link rel="icon" type="image/svg+xml" href="favicon.svg">
```

KODE PENGGANTI:
```html
<meta name="robots" content="index, follow">
<link rel="canonical" href="https://GANTI_DENGAN_DOMAIN_FINAL/">
<link rel="icon" type="image/svg+xml" href="favicon.svg">
```

Yang boleh diubah: URL pada `href` canonical dan file `favicon.svg` bila mengganti ikon. Jangan ubah `content="index, follow"` menjadi `noindex` pada halaman publik.
Pemeriksaan: pastikan URL canonical membuka halaman itu sendiri (status 200) di domain final.

#### Bagian: Open Graph & Twitter/X Card — 01. Beranda Personal
- **File aktual:** `index.html`
- **Cari dengan Ctrl+F:** `property="og:title"`
- **Instruksi posisi pemasangan:** perbarui seluruh nilai `content` agar judul, deskripsi, URL halaman, dan URL absolut gambar pratinjau memakai domain final.

KODE SAAT INI:
```html
<meta property="og:type" content="website">
<meta property="og:site_name" content="Rafi Wiratama">
<meta property="og:locale" content="id_ID">
<meta property="og:locale:alternate" content="en_US">
<meta property="og:title" content="Rafi Wiratama — Desainer Produk &amp; Direktur Kreatif">
<meta property="og:description" content="Portofolio pribadi Rafi Wiratama, desainer produk independen dan direktur kreatif di Jakarta yang merancang identitas digital, sistem desain, dan pengalaman web berkarakter.">
<meta property="og:url" content="https://rafiwiratama.demo/">
<meta property="og:image" content="https://rafiwiratama.demo/assets/images/foto-01-hero-rafi.webp">
<meta name="twitter:card" content="summary_large_image">
<meta name="twitter:title" content="Rafi Wiratama — Desainer Produk &amp; Direktur Kreatif">
<meta name="twitter:description" content="Portofolio pribadi Rafi Wiratama, desainer produk independen dan direktur kreatif di Jakarta.">
<meta name="twitter:image" content="https://rafiwiratama.demo/assets/images/foto-01-hero-rafi.webp">
```

KODE PENGGANTI:
```html
<meta property="og:type" content="website">
<meta property="og:site_name" content="GANTI_NAMA_BRAND">
<meta property="og:locale" content="id_ID">
<meta property="og:locale:alternate" content="en_US">
<meta property="og:title" content="GANTI_DENGAN_JUDUL_HALAMAN_UNIK">
<meta property="og:description" content="GANTI_DENGAN_DESKRIPSI_UNIK_HALAMAN">
<meta property="og:url" content="https://GANTI_DENGAN_DOMAIN_FINAL/">
<meta property="og:image" content="https://GANTI_DENGAN_DOMAIN_FINAL/assets/images/foto-01-hero-rafi.webp">
<meta name="twitter:card" content="summary_large_image">
<meta name="twitter:title" content="GANTI_DENGAN_JUDUL_HALAMAN_UNIK">
<meta name="twitter:description" content="GANTI_DENGAN_DESKRIPSI_SINGKAT_HALAMAN">
<meta name="twitter:image" content="https://GANTI_DENGAN_DOMAIN_FINAL/assets/images/foto-01-hero-rafi.webp">
```

Yang boleh diubah: nilai `content`. Pertahankan `og:type`, `og:locale`, dan `twitter:card` sesuai fungsinya.
Pemeriksaan: uji tautan menggunakan Facebook Sharing Debugger atau OpenGraph Checker setelah live.

#### Bagian: Structured Data (JSON-LD) — 01. Beranda Personal
- **File aktual:** `index.html`
- **Cari dengan Ctrl+F:** `application/ld+json`
- **Instruksi posisi pemasangan:** perbarui seluruh nilai properti JSON agar identik dengan fakta bisnis dan domain final.

KODE SAAT INI:
```html
<script type="application/ld+json">
  {
    "@context": "https://schema.org",
    "@type": "Person",
    "name": "Rafi Wiratama",
    "jobTitle": "Desainer Produk & Direktur Kreatif",
    "url": "https://rafiwiratama.demo/",
    "image": "https://rafiwiratama.demo/assets/images/foto-01-hero-rafi.webp",
    "email": "mailto:halo@rafiwiratama.demo",
    "telephone": "+6281288904410",
    "address": {
      "@type": "PostalAddress",
      "streetAddress": "Jl. Kemang Selatan VIII No. 42",
      "addressLocality": "Jakarta Selatan",
      "postalCode": "12730",
      "addressCountry": "ID"
    }
  }
  </script>
```

KODE PENGGANTI:
```html
<script type="application/ld+json">
  {
    "@context": "https://schema.org",
    "@type": "Person",
    "name": "Rafi Wiratama",
    "jobTitle": "Desainer Produk & Direktur Kreatif",
    "url": "https://GANTI_DENGAN_DOMAIN_FINAL/",
    "image": "https://GANTI_DENGAN_DOMAIN_FINAL/assets/images/foto-01-hero-rafi.webp",
    "email": "mailto:GANTI_EMAIL_ASLI",
    "telephone": "+62GANTI_NOMOR_ASLI",
    "address": {
      "@type": "PostalAddress",
      "streetAddress": "Jl. Kemang Selatan VIII No. 42",
      "addressLocality": "Jakarta Selatan",
      "postalCode": "12730",
      "addressCountry": "ID"
    }
  }
  </script>
```

Yang boleh diubah: nilai string (`name`, `jobTitle`, `url`, `image`, `email`, `telephone`, `address`). Pastikan format JSON valid (tanda kutip ganda & koma tepat).
Pemeriksaan: validasi di Google Rich Results Test atau Schema.org Validator tanpa error sintaks.

#### Bagian: Heading Utama (`<h1>`) — 01. Beranda Personal
- **File aktual:** `index.html`
- **Cari dengan Ctrl+F:** `<h1`
- **Instruksi posisi pemasangan:** pertahankan atribut `class` dan `data-i18n`, lalu perbarui teks default Bahasa Indonesia (dan pasangan `id`/`en` di `assets/js/translations.js`).

KODE SAAT INI:
```html
<h1 class="display-xl hero-title" data-i18n="home.hero_title">Merancang sistem digital yang <span class="serif-italic">jernih</span> dan tahan lama.</h1>
```

KODE PENGGANTI:
```html
<h1 class="display-xl hero-title" data-i18n="home.hero_title">GANTI_DENGAN_JUDUL_UTAMA_HALAMAN</h1>
```

Yang boleh diubah: isi teks di dalam `<h1>`. Jangan menambahkan `<h1>` kedua di halaman yang sama dan jangan hapus atribut `data-i18n`.
Pemeriksaan: pastikan hanya ada satu `<h1>` per halaman dan teksnya berganti normal saat menekan tombol `EN`.

#### Bagian: Gambar & Alt Text (`<img>`) — 01. Beranda Personal
- **File aktual:** `index.html`
- **Cari dengan Ctrl+F:** `<img src=`
- **Instruksi posisi pemasangan:** jika mengganti foto dengan nama file sama di `assets/images/`, cukup ubah nilai `alt` agar deskriptif (dan perbarui kunci `data-i18n-alt` di `assets/js/translations.js`).

KODE SAAT INI:
```html
<img src="assets/images/foto-01-hero-rafi.webp" width="860" height="1152" alt="Potret editorial Rafi Wiratama di depan dinding plester lengkung studio" data-i18n-alt="home.hero_img_alt" loading="eager">
<img src="assets/images/foto-02-proyek-arsitektur.webp" width="880" height="760" alt="Interior lounge melengkung Sora House Kemang dengan pencahayaan alami dan elemen kayu hangat" data-i18n-alt="home.w1_alt" loading="lazy">
<img src="assets/images/foto-03-proyek-botanika.webp" width="1200" height="675" alt="Komposisi botol perawatan kulit kaca amber dan keramik Nara Botanica di atas balok batu kapur" data-i18n-alt="home.w2_alt" loading="lazy">
```

KODE PENGGANTI:
```html
<img src="assets/images/foto-01-hero-rafi.webp" width="860" height="1152" alt="GANTI_DENGAN_DESKRIPSI_FOTO_AKURAT" data-i18n-alt="GANTI_DENGAN_DESKRIPSI_FOTO_AKURAT" loading="eager">
<img src="assets/images/foto-02-proyek-arsitektur.webp" width="880" height="760" alt="GANTI_DENGAN_DESKRIPSI_FOTO_AKURAT" data-i18n-alt="GANTI_DENGAN_DESKRIPSI_FOTO_AKURAT" loading="lazy">
<img src="assets/images/foto-03-proyek-botanika.webp" width="1200" height="675" alt="GANTI_DENGAN_DESKRIPSI_FOTO_AKURAT" data-i18n-alt="GANTI_DENGAN_DESKRIPSI_FOTO_AKURAT" loading="lazy">
```

Yang boleh diubah: nilai `alt` (dan `src` hanya jika nama file berubah). Pertahankan `width`, `height`, `loading`, dan `data-i18n-alt`.
Pemeriksaan: buka halaman dan pastikan semua gambar tampil tajam serta teks `alt` deskriptif di Inspect Element.

---

### 02. Tentang Saya (`pages/tentang.html`)

#### Bagian: Title Tag — 02. Tentang Saya
- **File aktual:** `pages/tentang.html`
- **Cari dengan Ctrl+F:** `<title>`
- **Instruksi posisi pemasangan:** ganti tepat baris `<title>...</title>` di dalam `<head>` (dan samakan nilai `meta.<halaman>.title` di `assets/js/translations.js`).

KODE SAAT INI:
```html
<title>Tentang Saya — Rafi Wiratama</title>
```

KODE PENGGANTI:
```html
<title>GANTI_DENGAN_JUDUL_HALAMAN_UNIK — GANTI_NAMA_BRAND</title>
```

Yang boleh diubah: teks di antara `<title>` dan `</title>` (disarankan 30–60 karakter). Jangan menghapus tag pembuka/penutup atau CSS/JS di bawahnya.
Pemeriksaan: buka halaman di browser dan pastikan judul tab sesuai serta unik.

#### Bagian: Meta Description — 02. Tentang Saya
- **File aktual:** `pages/tentang.html`
- **Cari dengan Ctrl+F:** `name="description"`
- **Instruksi posisi pemasangan:** ganti nilai atribut `content` pada tag tersebut (dan samakan di `assets/js/translations.js`).

KODE SAAT INI:
```html
<meta name="description" content="Kenali biografi profesional, perjalanan karier, nilai kerja, visi, dan pendekatan desain Rafi Wiratama di Jakarta Selatan.">
```

KODE PENGGANTI:
```html
<meta name="description" content="GANTI_DENGAN_DESKRIPSI_UNIK_HALAMAN_120_SD_160_KARAKTER">
```

Yang boleh diubah: hanya nilai `content`. Jangan menghapus `name="description"`.
Pemeriksaan: tekan Ctrl+U (View Source) dan pastikan deskripsi baru muncul tepat satu kali.

#### Bagian: Canonical URL, Meta Robots & Favicon — 02. Tentang Saya
- **File aktual:** `pages/tentang.html`
- **Cari dengan Ctrl+F:** `rel="canonical"`
- **Instruksi posisi pemasangan:** ganti domain placeholder `https://rafiwiratama.demo` dengan domain final HTTPS milik Anda.

KODE SAAT INI:
```html
<meta name="robots" content="index, follow">
<link rel="canonical" href="https://rafiwiratama.demo/pages/tentang.html">
<link rel="icon" type="image/svg+xml" href="../favicon.svg">
```

KODE PENGGANTI:
```html
<meta name="robots" content="index, follow">
<link rel="canonical" href="https://GANTI_DENGAN_DOMAIN_FINAL/pages/tentang.html">
<link rel="icon" type="image/svg+xml" href="../favicon.svg">
```

Yang boleh diubah: URL pada `href` canonical dan file `favicon.svg` bila mengganti ikon. Jangan ubah `content="index, follow"` menjadi `noindex` pada halaman publik.
Pemeriksaan: pastikan URL canonical membuka halaman itu sendiri (status 200) di domain final.

#### Bagian: Open Graph & Twitter/X Card — 02. Tentang Saya
- **File aktual:** `pages/tentang.html`
- **Cari dengan Ctrl+F:** `property="og:title"`
- **Instruksi posisi pemasangan:** perbarui seluruh nilai `content` agar judul, deskripsi, URL halaman, dan URL absolut gambar pratinjau memakai domain final.

KODE SAAT INI:
```html
<meta property="og:type" content="profile">
<meta property="og:site_name" content="Rafi Wiratama">
<meta property="og:locale" content="id_ID">
<meta property="og:title" content="Tentang Saya — Rafi Wiratama">
<meta property="og:description" content="Kenali biografi profesional, perjalanan karier, nilai kerja, visi, dan pendekatan desain Rafi Wiratama di Jakarta Selatan.">
<meta property="og:url" content="https://rafiwiratama.demo/pages/tentang.html">
<meta property="og:image" content="https://rafiwiratama.demo/assets/images/foto-04-studio-tentang.webp">
<meta name="twitter:card" content="summary_large_image">
<meta name="twitter:title" content="Tentang Saya — Rafi Wiratama">
<meta name="twitter:description" content="Biografi profesional, nilai kerja, dan studio Rafi Wiratama di Jakarta Selatan.">
<meta name="twitter:image" content="https://rafiwiratama.demo/assets/images/foto-04-studio-tentang.webp">
```

KODE PENGGANTI:
```html
<meta property="og:type" content="profile">
<meta property="og:site_name" content="GANTI_NAMA_BRAND">
<meta property="og:locale" content="id_ID">
<meta property="og:title" content="GANTI_DENGAN_JUDUL_HALAMAN_UNIK">
<meta property="og:description" content="GANTI_DENGAN_DESKRIPSI_UNIK_HALAMAN">
<meta property="og:url" content="https://GANTI_DENGAN_DOMAIN_FINAL/pages/tentang.html">
<meta property="og:image" content="https://GANTI_DENGAN_DOMAIN_FINAL/assets/images/foto-04-studio-tentang.webp">
<meta name="twitter:card" content="summary_large_image">
<meta name="twitter:title" content="GANTI_DENGAN_JUDUL_HALAMAN_UNIK">
<meta name="twitter:description" content="GANTI_DENGAN_DESKRIPSI_SINGKAT_HALAMAN">
<meta name="twitter:image" content="https://GANTI_DENGAN_DOMAIN_FINAL/assets/images/foto-04-studio-tentang.webp">
```

Yang boleh diubah: nilai `content`. Pertahankan `og:type`, `og:locale`, dan `twitter:card` sesuai fungsinya.
Pemeriksaan: uji tautan menggunakan Facebook Sharing Debugger atau OpenGraph Checker setelah live.

#### Bagian: Structured Data (JSON-LD) — 02. Tentang Saya
- **File aktual:** `pages/tentang.html`
- **Cari dengan Ctrl+F:** `application/ld+json`
- **Instruksi posisi pemasangan:** perbarui seluruh nilai properti JSON agar identik dengan fakta bisnis dan domain final.

KODE SAAT INI:
```html
<script type="application/ld+json">
  {
    "@context": "https://schema.org",
    "@type": "AboutPage",
    "name": "Tentang Saya — Rafi Wiratama",
    "url": "https://rafiwiratama.demo/pages/tentang.html",
    "about": {
      "@type": "Person",
      "name": "Rafi Wiratama",
      "jobTitle": "Desainer Produk & Direktur Kreatif"
    }
  }
  </script>
```

KODE PENGGANTI:
```html
<script type="application/ld+json">
  {
    "@context": "https://schema.org",
    "@type": "AboutPage",
    "name": "Tentang Saya — Rafi Wiratama",
    "url": "https://GANTI_DENGAN_DOMAIN_FINAL/pages/tentang.html",
    "about": {
      "@type": "Person",
      "name": "Rafi Wiratama",
      "jobTitle": "Desainer Produk & Direktur Kreatif"
    }
  }
  </script>
```

Yang boleh diubah: nilai string (`name`, `jobTitle`, `url`, `image`, `email`, `telephone`, `address`). Pastikan format JSON valid (tanda kutip ganda & koma tepat).
Pemeriksaan: validasi di Google Rich Results Test atau Schema.org Validator tanpa error sintaks.

#### Bagian: Heading Utama (`<h1>`) — 02. Tentang Saya
- **File aktual:** `pages/tentang.html`
- **Cari dengan Ctrl+F:** `<h1`
- **Instruksi posisi pemasangan:** pertahankan atribut `class` dan `data-i18n`, lalu perbarui teks default Bahasa Indonesia (dan pasangan `id`/`en` di `assets/js/translations.js`).

KODE SAAT INI:
```html
<h1 class="display-xl" style="margin-top:12px;" data-i18n="about.title">Desain sebagai jembatan antara <span class="serif-italic">ketenangan</span> dan fungsi.</h1>
```

KODE PENGGANTI:
```html
<h1 class="display-xl" style="margin-top:12px;" data-i18n="about.title">GANTI_DENGAN_JUDUL_UTAMA_HALAMAN</h1>
```

Yang boleh diubah: isi teks di dalam `<h1>`. Jangan menambahkan `<h1>` kedua di halaman yang sama dan jangan hapus atribut `data-i18n`.
Pemeriksaan: pastikan hanya ada satu `<h1>` per halaman dan teksnya berganti normal saat menekan tombol `EN`.

#### Bagian: Gambar & Alt Text (`<img>`) — 02. Tentang Saya
- **File aktual:** `pages/tentang.html`
- **Cari dengan Ctrl+F:** `<img src=`
- **Instruksi posisi pemasangan:** jika mengganti foto dengan nama file sama di `assets/images/`, cukup ubah nilai `alt` agar deskriptif (dan perbarui kunci `data-i18n-alt` di `assets/js/translations.js`).

KODE SAAT INI:
```html
<img src="../assets/images/foto-04-studio-tentang.webp" width="1200" height="675" alt="Interior studio kerja Rafi Wiratama di Jakarta dengan meja travertine, jendela lengkung, dan kursi aksen deep teal" data-i18n-alt="about.img_alt" loading="eager">
```

KODE PENGGANTI:
```html
<img src="../assets/images/foto-04-studio-tentang.webp" width="1200" height="675" alt="GANTI_DENGAN_DESKRIPSI_FOTO_AKURAT" data-i18n-alt="GANTI_DENGAN_DESKRIPSI_FOTO_AKURAT" loading="eager">
```

Yang boleh diubah: nilai `alt` (dan `src` hanya jika nama file berubah). Pertahankan `width`, `height`, `loading`, dan `data-i18n-alt`.
Pemeriksaan: buka halaman dan pastikan semua gambar tampil tajam serta teks `alt` deskriptif di Inspect Element.

---

### 03. Keahlian & Kompetensi (`pages/keahlian.html`)

#### Bagian: Title Tag — 03. Keahlian & Kompetensi
- **File aktual:** `pages/keahlian.html`
- **Cari dengan Ctrl+F:** `<title>`
- **Instruksi posisi pemasangan:** ganti tepat baris `<title>...</title>` di dalam `<head>` (dan samakan nilai `meta.<halaman>.title` di `assets/js/translations.js`).

KODE SAAT INI:
```html
<title>Keahlian &amp; Kompetensi — Rafi Wiratama</title>
```

KODE PENGGANTI:
```html
<title>GANTI_DENGAN_JUDUL_HALAMAN_UNIK — GANTI_NAMA_BRAND</title>
```

Yang boleh diubah: teks di antara `<title>` dan `</title>` (disarankan 30–60 karakter). Jangan menghapus tag pembuka/penutup atau CSS/JS di bawahnya.
Pemeriksaan: buka halaman di browser dan pastikan judul tab sesuai serta unik.

#### Bagian: Meta Description — 03. Keahlian & Kompetensi
- **File aktual:** `pages/keahlian.html`
- **Cari dengan Ctrl+F:** `name="description"`
- **Instruksi posisi pemasangan:** ganti nilai atribut `content` pada tag tersebut (dan samakan di `assets/js/translations.js`).

KODE SAAT INI:
```html
<meta name="description" content="Daftar keahlian utama, perangkat kerja, spesialisasi desain produk, riset pengguna, dan arsitektur front-end Rafi Wiratama.">
```

KODE PENGGANTI:
```html
<meta name="description" content="GANTI_DENGAN_DESKRIPSI_UNIK_HALAMAN_120_SD_160_KARAKTER">
```

Yang boleh diubah: hanya nilai `content`. Jangan menghapus `name="description"`.
Pemeriksaan: tekan Ctrl+U (View Source) dan pastikan deskripsi baru muncul tepat satu kali.

#### Bagian: Canonical URL, Meta Robots & Favicon — 03. Keahlian & Kompetensi
- **File aktual:** `pages/keahlian.html`
- **Cari dengan Ctrl+F:** `rel="canonical"`
- **Instruksi posisi pemasangan:** ganti domain placeholder `https://rafiwiratama.demo` dengan domain final HTTPS milik Anda.

KODE SAAT INI:
```html
<meta name="robots" content="index, follow">
<link rel="canonical" href="https://rafiwiratama.demo/pages/keahlian.html">
<link rel="icon" type="image/svg+xml" href="../favicon.svg">
```

KODE PENGGANTI:
```html
<meta name="robots" content="index, follow">
<link rel="canonical" href="https://GANTI_DENGAN_DOMAIN_FINAL/pages/keahlian.html">
<link rel="icon" type="image/svg+xml" href="../favicon.svg">
```

Yang boleh diubah: URL pada `href` canonical dan file `favicon.svg` bila mengganti ikon. Jangan ubah `content="index, follow"` menjadi `noindex` pada halaman publik.
Pemeriksaan: pastikan URL canonical membuka halaman itu sendiri (status 200) di domain final.

#### Bagian: Open Graph & Twitter/X Card — 03. Keahlian & Kompetensi
- **File aktual:** `pages/keahlian.html`
- **Cari dengan Ctrl+F:** `property="og:title"`
- **Instruksi posisi pemasangan:** perbarui seluruh nilai `content` agar judul, deskripsi, URL halaman, dan URL absolut gambar pratinjau memakai domain final.

KODE SAAT INI:
```html
<meta property="og:type" content="website">
<meta property="og:site_name" content="Rafi Wiratama">
<meta property="og:title" content="Keahlian &amp; Kompetensi — Rafi Wiratama">
<meta property="og:description" content="Daftar keahlian utama, perangkat kerja, spesialisasi desain produk, dan arsitektur front-end Rafi Wiratama.">
<meta property="og:url" content="https://rafiwiratama.demo/pages/keahlian.html">
<meta property="og:image" content="https://rafiwiratama.demo/assets/images/foto-05-alat-keahlian.webp">
<meta name="twitter:card" content="summary_large_image">
<meta name="twitter:title" content="Keahlian &amp; Kompetensi — Rafi Wiratama">
<meta name="twitter:description" content="Spesialisasi UI/UX, arah kreatif, sistem desain, dan implementasi front-end.">
<meta name="twitter:image" content="https://rafiwiratama.demo/assets/images/foto-05-alat-keahlian.webp">
```

KODE PENGGANTI:
```html
<meta property="og:type" content="website">
<meta property="og:site_name" content="GANTI_NAMA_BRAND">
<meta property="og:title" content="GANTI_DENGAN_JUDUL_HALAMAN_UNIK">
<meta property="og:description" content="GANTI_DENGAN_DESKRIPSI_UNIK_HALAMAN">
<meta property="og:url" content="https://GANTI_DENGAN_DOMAIN_FINAL/pages/keahlian.html">
<meta property="og:image" content="https://GANTI_DENGAN_DOMAIN_FINAL/assets/images/foto-05-alat-keahlian.webp">
<meta name="twitter:card" content="summary_large_image">
<meta name="twitter:title" content="GANTI_DENGAN_JUDUL_HALAMAN_UNIK">
<meta name="twitter:description" content="GANTI_DENGAN_DESKRIPSI_SINGKAT_HALAMAN">
<meta name="twitter:image" content="https://GANTI_DENGAN_DOMAIN_FINAL/assets/images/foto-05-alat-keahlian.webp">
```

Yang boleh diubah: nilai `content`. Pertahankan `og:type`, `og:locale`, dan `twitter:card` sesuai fungsinya.
Pemeriksaan: uji tautan menggunakan Facebook Sharing Debugger atau OpenGraph Checker setelah live.

#### Bagian: Structured Data (JSON-LD) — 03. Keahlian & Kompetensi
- **Status:** TIDAK DIGUNAKAN pada halaman ini (schema utama diletakkan di `index.html`, `pages/tentang.html`, dan `pages/studi-kasus.html`).

#### Bagian: Heading Utama (`<h1>`) — 03. Keahlian & Kompetensi
- **File aktual:** `pages/keahlian.html`
- **Cari dengan Ctrl+F:** `<h1`
- **Instruksi posisi pemasangan:** pertahankan atribut `class` dan `data-i18n`, lalu perbarui teks default Bahasa Indonesia (dan pasangan `id`/`en` di `assets/js/translations.js`).

KODE SAAT INI:
```html
<h1 class="display-xl" style="margin-top:12px;" data-i18n="skills.title">Perpaduan <span class="serif-italic">sensitivitas visual</span> dan disiplin rekayasa.</h1>
```

KODE PENGGANTI:
```html
<h1 class="display-xl" style="margin-top:12px;" data-i18n="skills.title">GANTI_DENGAN_JUDUL_UTAMA_HALAMAN</h1>
```

Yang boleh diubah: isi teks di dalam `<h1>`. Jangan menambahkan `<h1>` kedua di halaman yang sama dan jangan hapus atribut `data-i18n`.
Pemeriksaan: pastikan hanya ada satu `<h1>` per halaman dan teksnya berganti normal saat menekan tombol `EN`.

#### Bagian: Gambar & Alt Text (`<img>`) — 03. Keahlian & Kompetensi
- **File aktual:** `pages/keahlian.html`
- **Cari dengan Ctrl+F:** `<img src=`
- **Instruksi posisi pemasangan:** jika mengganti foto dengan nama file sama di `assets/images/`, cukup ubah nilai `alt` agar deskriptif (dan perbarui kunci `data-i18n-alt` di `assets/js/translations.js`).

KODE SAAT INI:
```html
<img src="../assets/images/foto-05-alat-keahlian.webp" width="720" height="960" alt="Tampilan meja kerja dengan sketsa arsitektur, ponsel prototipe antarmuka, dan contoh warna clay serta deep teal" data-i18n-alt="skills.img_alt" loading="lazy">
```

KODE PENGGANTI:
```html
<img src="../assets/images/foto-05-alat-keahlian.webp" width="720" height="960" alt="GANTI_DENGAN_DESKRIPSI_FOTO_AKURAT" data-i18n-alt="GANTI_DENGAN_DESKRIPSI_FOTO_AKURAT" loading="lazy">
```

Yang boleh diubah: nilai `alt` (dan `src` hanya jika nama file berubah). Pertahankan `width`, `height`, `loading`, dan `data-i18n-alt`.
Pemeriksaan: buka halaman dan pastikan semua gambar tampil tajam serta teks `alt` deskriptif di Inspect Element.

---

### 04. Layanan Profesional (`pages/layanan.html`)

#### Bagian: Title Tag — 04. Layanan Profesional
- **File aktual:** `pages/layanan.html`
- **Cari dengan Ctrl+F:** `<title>`
- **Instruksi posisi pemasangan:** ganti tepat baris `<title>...</title>` di dalam `<head>` (dan samakan nilai `meta.<halaman>.title` di `assets/js/translations.js`).

KODE SAAT INI:
```html
<title>Layanan Profesional — Rafi Wiratama</title>
```

KODE PENGGANTI:
```html
<title>GANTI_DENGAN_JUDUL_HALAMAN_UNIK — GANTI_NAMA_BRAND</title>
```

Yang boleh diubah: teks di antara `<title>` dan `</title>` (disarankan 30–60 karakter). Jangan menghapus tag pembuka/penutup atau CSS/JS di bawahnya.
Pemeriksaan: buka halaman di browser dan pastikan judul tab sesuai serta unik.

#### Bagian: Meta Description — 04. Layanan Profesional
- **File aktual:** `pages/layanan.html`
- **Cari dengan Ctrl+F:** `name="description"`
- **Instruksi posisi pemasangan:** ganti nilai atribut `content` pada tag tersebut (dan samakan di `assets/js/translations.js`).

KODE SAAT INI:
```html
<meta name="description" content="Layanan strategi merek, desain produk UI/UX, sistem desain, dan paket kolaborasi profesional bersama Rafi Wiratama.">
```

KODE PENGGANTI:
```html
<meta name="description" content="GANTI_DENGAN_DESKRIPSI_UNIK_HALAMAN_120_SD_160_KARAKTER">
```

Yang boleh diubah: hanya nilai `content`. Jangan menghapus `name="description"`.
Pemeriksaan: tekan Ctrl+U (View Source) dan pastikan deskripsi baru muncul tepat satu kali.

#### Bagian: Canonical URL, Meta Robots & Favicon — 04. Layanan Profesional
- **File aktual:** `pages/layanan.html`
- **Cari dengan Ctrl+F:** `rel="canonical"`
- **Instruksi posisi pemasangan:** ganti domain placeholder `https://rafiwiratama.demo` dengan domain final HTTPS milik Anda.

KODE SAAT INI:
```html
<meta name="robots" content="index, follow">
<link rel="canonical" href="https://rafiwiratama.demo/pages/layanan.html">
<link rel="icon" type="image/svg+xml" href="../favicon.svg">
```

KODE PENGGANTI:
```html
<meta name="robots" content="index, follow">
<link rel="canonical" href="https://GANTI_DENGAN_DOMAIN_FINAL/pages/layanan.html">
<link rel="icon" type="image/svg+xml" href="../favicon.svg">
```

Yang boleh diubah: URL pada `href` canonical dan file `favicon.svg` bila mengganti ikon. Jangan ubah `content="index, follow"` menjadi `noindex` pada halaman publik.
Pemeriksaan: pastikan URL canonical membuka halaman itu sendiri (status 200) di domain final.

#### Bagian: Open Graph & Twitter/X Card — 04. Layanan Profesional
- **File aktual:** `pages/layanan.html`
- **Cari dengan Ctrl+F:** `property="og:title"`
- **Instruksi posisi pemasangan:** perbarui seluruh nilai `content` agar judul, deskripsi, URL halaman, dan URL absolut gambar pratinjau memakai domain final.

KODE SAAT INI:
```html
<meta property="og:type" content="website">
<meta property="og:site_name" content="Rafi Wiratama">
<meta property="og:title" content="Layanan Profesional — Rafi Wiratama">
<meta property="og:description" content="Layanan strategi merek, desain produk UI/UX, sistem desain, dan paket kolaborasi profesional bersama Rafi Wiratama.">
<meta property="og:url" content="https://rafiwiratama.demo/pages/layanan.html">
<meta property="og:image" content="https://rafiwiratama.demo/assets/images/foto-06-layanan-identitas.webp">
<meta name="twitter:card" content="summary_large_image">
<meta name="twitter:title" content="Layanan Profesional — Rafi Wiratama">
<meta name="twitter:description" content="Identitas digital, UI/UX produk, sistem desain, dan paket kolaborasi Rafi Wiratama.">
<meta name="twitter:image" content="https://rafiwiratama.demo/assets/images/foto-06-layanan-identitas.webp">
```

KODE PENGGANTI:
```html
<meta property="og:type" content="website">
<meta property="og:site_name" content="GANTI_NAMA_BRAND">
<meta property="og:title" content="GANTI_DENGAN_JUDUL_HALAMAN_UNIK">
<meta property="og:description" content="GANTI_DENGAN_DESKRIPSI_UNIK_HALAMAN">
<meta property="og:url" content="https://GANTI_DENGAN_DOMAIN_FINAL/pages/layanan.html">
<meta property="og:image" content="https://GANTI_DENGAN_DOMAIN_FINAL/assets/images/foto-06-layanan-identitas.webp">
<meta name="twitter:card" content="summary_large_image">
<meta name="twitter:title" content="GANTI_DENGAN_JUDUL_HALAMAN_UNIK">
<meta name="twitter:description" content="GANTI_DENGAN_DESKRIPSI_SINGKAT_HALAMAN">
<meta name="twitter:image" content="https://GANTI_DENGAN_DOMAIN_FINAL/assets/images/foto-06-layanan-identitas.webp">
```

Yang boleh diubah: nilai `content`. Pertahankan `og:type`, `og:locale`, dan `twitter:card` sesuai fungsinya.
Pemeriksaan: uji tautan menggunakan Facebook Sharing Debugger atau OpenGraph Checker setelah live.

#### Bagian: Structured Data (JSON-LD) — 04. Layanan Profesional
- **Status:** TIDAK DIGUNAKAN pada halaman ini (schema utama diletakkan di `index.html`, `pages/tentang.html`, dan `pages/studi-kasus.html`).

#### Bagian: Heading Utama (`<h1>`) — 04. Layanan Profesional
- **File aktual:** `pages/layanan.html`
- **Cari dengan Ctrl+F:** `<h1`
- **Instruksi posisi pemasangan:** pertahankan atribut `class` dan `data-i18n`, lalu perbarui teks default Bahasa Indonesia (dan pasangan `id`/`en` di `assets/js/translations.js`).

KODE SAAT INI:
```html
<h1 class="display-xl" style="margin-top:12px;" data-i18n="services.title">Solusi desain yang <span class="serif-italic">terarah</span> untuk pertumbuhan merek.</h1>
```

KODE PENGGANTI:
```html
<h1 class="display-xl" style="margin-top:12px;" data-i18n="services.title">GANTI_DENGAN_JUDUL_UTAMA_HALAMAN</h1>
```

Yang boleh diubah: isi teks di dalam `<h1>`. Jangan menambahkan `<h1>` kedua di halaman yang sama dan jangan hapus atribut `data-i18n`.
Pemeriksaan: pastikan hanya ada satu `<h1>` per halaman dan teksnya berganti normal saat menekan tombol `EN`.

#### Bagian: Gambar & Alt Text (`<img>`) — 04. Layanan Profesional
- **File aktual:** `pages/layanan.html`
- **Cari dengan Ctrl+F:** `<img src=`
- **Instruksi posisi pemasangan:** jika mengganti foto dengan nama file sama di `assets/images/`, cukup ubah nilai `alt` agar deskriptif (dan perbarui kunci `data-i18n-alt` di `assets/js/translations.js`).

KODE SAAT INI:
```html
<img src="../assets/images/foto-06-layanan-identitas.webp" width="880" height="760" alt="Monograf cetak editorial, kartu nama kertas clay, dan penggaris kuningan di atas batu kapur krem" data-i18n-alt="services.img_alt" loading="lazy">
```

KODE PENGGANTI:
```html
<img src="../assets/images/foto-06-layanan-identitas.webp" width="880" height="760" alt="GANTI_DENGAN_DESKRIPSI_FOTO_AKURAT" data-i18n-alt="GANTI_DENGAN_DESKRIPSI_FOTO_AKURAT" loading="lazy">
```

Yang boleh diubah: nilai `alt` (dan `src` hanya jika nama file berubah). Pertahankan `width`, `height`, `loading`, dan `data-i18n-alt`.
Pemeriksaan: buka halaman dan pastikan semua gambar tampil tajam serta teks `alt` deskriptif di Inspect Element.

---

### 05. Portofolio Proyek (`pages/portofolio.html`)

#### Bagian: Title Tag — 05. Portofolio Proyek
- **File aktual:** `pages/portofolio.html`
- **Cari dengan Ctrl+F:** `<title>`
- **Instruksi posisi pemasangan:** ganti tepat baris `<title>...</title>` di dalam `<head>` (dan samakan nilai `meta.<halaman>.title` di `assets/js/translations.js`).

KODE SAAT INI:
```html
<title>Portofolio Proyek — Rafi Wiratama</title>
```

KODE PENGGANTI:
```html
<title>GANTI_DENGAN_JUDUL_HALAMAN_UNIK — GANTI_NAMA_BRAND</title>
```

Yang boleh diubah: teks di antara `<title>` dan `</title>` (disarankan 30–60 karakter). Jangan menghapus tag pembuka/penutup atau CSS/JS di bawahnya.
Pemeriksaan: buka halaman di browser dan pastikan judul tab sesuai serta unik.

#### Bagian: Meta Description — 05. Portofolio Proyek
- **File aktual:** `pages/portofolio.html`
- **Cari dengan Ctrl+F:** `name="description"`
- **Instruksi posisi pemasangan:** ganti nilai atribut `content` pada tag tersebut (dan samakan di `assets/js/translations.js`).

KODE SAAT INI:
```html
<meta name="description" content="Kumpulan proyek terpilih Rafi Wiratama dalam kategori identitas digital, produk aplikasi, hospitalitas, dan sistem desain dengan galeri interaktif.">
```

KODE PENGGANTI:
```html
<meta name="description" content="GANTI_DENGAN_DESKRIPSI_UNIK_HALAMAN_120_SD_160_KARAKTER">
```

Yang boleh diubah: hanya nilai `content`. Jangan menghapus `name="description"`.
Pemeriksaan: tekan Ctrl+U (View Source) dan pastikan deskripsi baru muncul tepat satu kali.

#### Bagian: Canonical URL, Meta Robots & Favicon — 05. Portofolio Proyek
- **File aktual:** `pages/portofolio.html`
- **Cari dengan Ctrl+F:** `rel="canonical"`
- **Instruksi posisi pemasangan:** ganti domain placeholder `https://rafiwiratama.demo` dengan domain final HTTPS milik Anda.

KODE SAAT INI:
```html
<meta name="robots" content="index, follow">
<link rel="canonical" href="https://rafiwiratama.demo/pages/portofolio.html">
<link rel="icon" type="image/svg+xml" href="../favicon.svg">
```

KODE PENGGANTI:
```html
<meta name="robots" content="index, follow">
<link rel="canonical" href="https://GANTI_DENGAN_DOMAIN_FINAL/pages/portofolio.html">
<link rel="icon" type="image/svg+xml" href="../favicon.svg">
```

Yang boleh diubah: URL pada `href` canonical dan file `favicon.svg` bila mengganti ikon. Jangan ubah `content="index, follow"` menjadi `noindex` pada halaman publik.
Pemeriksaan: pastikan URL canonical membuka halaman itu sendiri (status 200) di domain final.

#### Bagian: Open Graph & Twitter/X Card — 05. Portofolio Proyek
- **File aktual:** `pages/portofolio.html`
- **Cari dengan Ctrl+F:** `property="og:title"`
- **Instruksi posisi pemasangan:** perbarui seluruh nilai `content` agar judul, deskripsi, URL halaman, dan URL absolut gambar pratinjau memakai domain final.

KODE SAAT INI:
```html
<meta property="og:type" content="website">
<meta property="og:site_name" content="Rafi Wiratama">
<meta property="og:title" content="Portofolio Proyek — Rafi Wiratama">
<meta property="og:description" content="Kumpulan proyek terpilih Rafi Wiratama dalam kategori identitas digital, produk aplikasi, hospitalitas, dan sistem desain.">
<meta property="og:url" content="https://rafiwiratama.demo/pages/portofolio.html">
<meta property="og:image" content="https://rafiwiratama.demo/assets/images/foto-07-portofolio-ruang.webp">
<meta name="twitter:card" content="summary_large_image">
<meta name="twitter:title" content="Portofolio Proyek — Rafi Wiratama">
<meta name="twitter:description" content="Arsip proyek pilihan dengan filter kategori dan galeri Lightbox interaktif.">
<meta name="twitter:image" content="https://rafiwiratama.demo/assets/images/foto-07-portofolio-ruang.webp">
```

KODE PENGGANTI:
```html
<meta property="og:type" content="website">
<meta property="og:site_name" content="GANTI_NAMA_BRAND">
<meta property="og:title" content="GANTI_DENGAN_JUDUL_HALAMAN_UNIK">
<meta property="og:description" content="GANTI_DENGAN_DESKRIPSI_UNIK_HALAMAN">
<meta property="og:url" content="https://GANTI_DENGAN_DOMAIN_FINAL/pages/portofolio.html">
<meta property="og:image" content="https://GANTI_DENGAN_DOMAIN_FINAL/assets/images/foto-07-portofolio-ruang.webp">
<meta name="twitter:card" content="summary_large_image">
<meta name="twitter:title" content="GANTI_DENGAN_JUDUL_HALAMAN_UNIK">
<meta name="twitter:description" content="GANTI_DENGAN_DESKRIPSI_SINGKAT_HALAMAN">
<meta name="twitter:image" content="https://GANTI_DENGAN_DOMAIN_FINAL/assets/images/foto-07-portofolio-ruang.webp">
```

Yang boleh diubah: nilai `content`. Pertahankan `og:type`, `og:locale`, dan `twitter:card` sesuai fungsinya.
Pemeriksaan: uji tautan menggunakan Facebook Sharing Debugger atau OpenGraph Checker setelah live.

#### Bagian: Structured Data (JSON-LD) — 05. Portofolio Proyek
- **Status:** TIDAK DIGUNAKAN pada halaman ini (schema utama diletakkan di `index.html`, `pages/tentang.html`, dan `pages/studi-kasus.html`).

#### Bagian: Heading Utama (`<h1>`) — 05. Portofolio Proyek
- **File aktual:** `pages/portofolio.html`
- **Cari dengan Ctrl+F:** `<h1`
- **Instruksi posisi pemasangan:** pertahankan atribut `class` dan `data-i18n`, lalu perbarui teks default Bahasa Indonesia (dan pasangan `id`/`en` di `assets/js/translations.js`).

KODE SAAT INI:
```html
<h1 class="display-xl" style="margin-top:12px;" data-i18n="portfolio.title">Proyek yang dibangun dengan <span class="serif-italic">niat</span> dan ketelitian.</h1>
```

KODE PENGGANTI:
```html
<h1 class="display-xl" style="margin-top:12px;" data-i18n="portfolio.title">GANTI_DENGAN_JUDUL_UTAMA_HALAMAN</h1>
```

Yang boleh diubah: isi teks di dalam `<h1>`. Jangan menambahkan `<h1>` kedua di halaman yang sama dan jangan hapus atribut `data-i18n`.
Pemeriksaan: pastikan hanya ada satu `<h1>` per halaman dan teksnya berganti normal saat menekan tombol `EN`.

#### Bagian: Gambar & Alt Text (`<img>`) — 05. Portofolio Proyek
- **File aktual:** `pages/portofolio.html`
- **Cari dengan Ctrl+F:** `<img src=`
- **Instruksi posisi pemasangan:** jika mengganti foto dengan nama file sama di `assets/images/`, cukup ubah nilai `alt` agar deskriptif (dan perbarui kunci `data-i18n-alt` di `assets/js/translations.js`).

KODE SAAT INI:
```html
<img src="../assets/images/foto-07-portofolio-ruang.webp" width="720" height="840" alt="Sudut studio berlapis plester tanah liat dengan kursi aksen deep teal dan vas keramik" data-i18n-alt="portfolio.g1_alt" loading="lazy">
<img src="../assets/images/foto-08-portofolio-kemasan.webp" width="720" height="840" alt="Botol kaca amber perawatan kulit botani dan wadah keramik pada alas batu alam" data-i18n-alt="portfolio.g2_alt" loading="lazy">
<img src="../assets/images/foto-09-portofolio-lounge.webp" width="720" height="840" alt="Tablet hitam minimalis dan vas keramik deep teal di atas meja travertine lobi hotel butik" data-i18n-alt="portfolio.g3_alt" loading="lazy">
<img data-lb-img src="data:image/gif;base64,R0lGODlhAQABAIAAAAAAAP///yH5BAEAAAAALAAAAAABAAEAAAIBRAA7" alt="">
```

KODE PENGGANTI:
```html
<img src="../assets/images/foto-07-portofolio-ruang.webp" width="720" height="840" alt="GANTI_DENGAN_DESKRIPSI_FOTO_AKURAT" data-i18n-alt="GANTI_DENGAN_DESKRIPSI_FOTO_AKURAT" loading="lazy">
<img src="../assets/images/foto-08-portofolio-kemasan.webp" width="720" height="840" alt="GANTI_DENGAN_DESKRIPSI_FOTO_AKURAT" data-i18n-alt="GANTI_DENGAN_DESKRIPSI_FOTO_AKURAT" loading="lazy">
<img src="../assets/images/foto-09-portofolio-lounge.webp" width="720" height="840" alt="GANTI_DENGAN_DESKRIPSI_FOTO_AKURAT" data-i18n-alt="GANTI_DENGAN_DESKRIPSI_FOTO_AKURAT" loading="lazy">
<img data-lb-img src="data:image/gif;base64,R0lGODlhAQABAIAAAAAAAP///yH5BAEAAAAALAAAAAABAAEAAAIBRAA7" alt="">
```

Yang boleh diubah: nilai `alt` (dan `src` hanya jika nama file berubah). Pertahankan `width`, `height`, `loading`, dan `data-i18n-alt`.
Pemeriksaan: buka halaman dan pastikan semua gambar tampil tajam serta teks `alt` deskriptif di Inspect Element.

---

### 06. Detail Studi Kasus (`pages/studi-kasus.html`)

#### Bagian: Title Tag — 06. Detail Studi Kasus
- **File aktual:** `pages/studi-kasus.html`
- **Cari dengan Ctrl+F:** `<title>`
- **Instruksi posisi pemasangan:** ganti tepat baris `<title>...</title>` di dalam `<head>` (dan samakan nilai `meta.<halaman>.title` di `assets/js/translations.js`).

KODE SAAT INI:
```html
<title>Detail Studi Kasus — Rafi Wiratama</title>
```

KODE PENGGANTI:
```html
<title>GANTI_DENGAN_JUDUL_HALAMAN_UNIK — GANTI_NAMA_BRAND</title>
```

Yang boleh diubah: teks di antara `<title>` dan `</title>` (disarankan 30–60 karakter). Jangan menghapus tag pembuka/penutup atau CSS/JS di bawahnya.
Pemeriksaan: buka halaman di browser dan pastikan judul tab sesuai serta unik.

#### Bagian: Meta Description — 06. Detail Studi Kasus
- **File aktual:** `pages/studi-kasus.html`
- **Cari dengan Ctrl+F:** `name="description"`
- **Instruksi posisi pemasangan:** ganti nilai atribut `content` pada tag tersebut (dan samakan di `assets/js/translations.js`).

KODE SAAT INI:
```html
<meta name="description" content="Ulasan mendalam latar belakang, tantangan, proses perancangan, kontribusi, dan dampak terukur dari proyek unggulan Rafi Wiratama.">
```

KODE PENGGANTI:
```html
<meta name="description" content="GANTI_DENGAN_DESKRIPSI_UNIK_HALAMAN_120_SD_160_KARAKTER">
```

Yang boleh diubah: hanya nilai `content`. Jangan menghapus `name="description"`.
Pemeriksaan: tekan Ctrl+U (View Source) dan pastikan deskripsi baru muncul tepat satu kali.

#### Bagian: Canonical URL, Meta Robots & Favicon — 06. Detail Studi Kasus
- **File aktual:** `pages/studi-kasus.html`
- **Cari dengan Ctrl+F:** `rel="canonical"`
- **Instruksi posisi pemasangan:** ganti domain placeholder `https://rafiwiratama.demo` dengan domain final HTTPS milik Anda.

KODE SAAT INI:
```html
<meta name="robots" content="index, follow">
<link rel="canonical" href="https://rafiwiratama.demo/pages/studi-kasus.html">
<link rel="icon" type="image/svg+xml" href="../favicon.svg">
```

KODE PENGGANTI:
```html
<meta name="robots" content="index, follow">
<link rel="canonical" href="https://GANTI_DENGAN_DOMAIN_FINAL/pages/studi-kasus.html">
<link rel="icon" type="image/svg+xml" href="../favicon.svg">
```

Yang boleh diubah: URL pada `href` canonical dan file `favicon.svg` bila mengganti ikon. Jangan ubah `content="index, follow"` menjadi `noindex` pada halaman publik.
Pemeriksaan: pastikan URL canonical membuka halaman itu sendiri (status 200) di domain final.

#### Bagian: Open Graph & Twitter/X Card — 06. Detail Studi Kasus
- **File aktual:** `pages/studi-kasus.html`
- **Cari dengan Ctrl+F:** `property="og:title"`
- **Instruksi posisi pemasangan:** perbarui seluruh nilai `content` agar judul, deskripsi, URL halaman, dan URL absolut gambar pratinjau memakai domain final.

KODE SAAT INI:
```html
<meta property="og:type" content="article">
<meta property="og:site_name" content="Rafi Wiratama">
<meta property="og:title" content="Detail Studi Kasus — Rafi Wiratama">
<meta property="og:description" content="Ulasan mendalam proyek unggulan Sora House Kemang oleh Rafi Wiratama.">
<meta property="og:url" content="https://rafiwiratama.demo/pages/studi-kasus.html">
<meta property="og:image" content="https://rafiwiratama.demo/assets/images/foto-10-studi-kasus-utama.webp">
<meta name="twitter:card" content="summary_large_image">
<meta name="twitter:title" content="Detail Studi Kasus — Rafi Wiratama">
<meta name="twitter:description" content="Studi kasus lengkap Sora House Kemang — dari tantangan hingga hasil terukur.">
<meta name="twitter:image" content="https://rafiwiratama.demo/assets/images/foto-10-studi-kasus-utama.webp">
```

KODE PENGGANTI:
```html
<meta property="og:type" content="article">
<meta property="og:site_name" content="GANTI_NAMA_BRAND">
<meta property="og:title" content="GANTI_DENGAN_JUDUL_HALAMAN_UNIK">
<meta property="og:description" content="GANTI_DENGAN_DESKRIPSI_UNIK_HALAMAN">
<meta property="og:url" content="https://GANTI_DENGAN_DOMAIN_FINAL/pages/studi-kasus.html">
<meta property="og:image" content="https://GANTI_DENGAN_DOMAIN_FINAL/assets/images/foto-10-studi-kasus-utama.webp">
<meta name="twitter:card" content="summary_large_image">
<meta name="twitter:title" content="GANTI_DENGAN_JUDUL_HALAMAN_UNIK">
<meta name="twitter:description" content="GANTI_DENGAN_DESKRIPSI_SINGKAT_HALAMAN">
<meta name="twitter:image" content="https://GANTI_DENGAN_DOMAIN_FINAL/assets/images/foto-10-studi-kasus-utama.webp">
```

Yang boleh diubah: nilai `content`. Pertahankan `og:type`, `og:locale`, dan `twitter:card` sesuai fungsinya.
Pemeriksaan: uji tautan menggunakan Facebook Sharing Debugger atau OpenGraph Checker setelah live.

#### Bagian: Structured Data (JSON-LD) — 06. Detail Studi Kasus
- **File aktual:** `pages/studi-kasus.html`
- **Cari dengan Ctrl+F:** `application/ld+json`
- **Instruksi posisi pemasangan:** perbarui seluruh nilai properti JSON agar identik dengan fakta bisnis dan domain final.

KODE SAAT INI:
```html
<script type="application/ld+json">
  {
    "@context": "https://schema.org",
    "@type": "CreativeWork",
    "name": "Studi Kasus: Sora House Kemang",
    "creator": { "@type": "Person", "name": "Rafi Wiratama" },
    "datePublished": "2026",
    "image": "https://rafiwiratama.demo/assets/images/foto-10-studi-kasus-utama.webp"
  }
  </script>
```

KODE PENGGANTI:
```html
<script type="application/ld+json">
  {
    "@context": "https://schema.org",
    "@type": "CreativeWork",
    "name": "Studi Kasus: Sora House Kemang",
    "creator": { "@type": "Person", "name": "Rafi Wiratama" },
    "datePublished": "2026",
    "image": "https://GANTI_DENGAN_DOMAIN_FINAL/assets/images/foto-10-studi-kasus-utama.webp"
  }
  </script>
```

Yang boleh diubah: nilai string (`name`, `jobTitle`, `url`, `image`, `email`, `telephone`, `address`). Pastikan format JSON valid (tanda kutip ganda & koma tepat).
Pemeriksaan: validasi di Google Rich Results Test atau Schema.org Validator tanpa error sintaks.

#### Bagian: Heading Utama (`<h1>`) — 06. Detail Studi Kasus
- **File aktual:** `pages/studi-kasus.html`
- **Cari dengan Ctrl+F:** `<h1`
- **Instruksi posisi pemasangan:** pertahankan atribut `class` dan `data-i18n`, lalu perbarui teks default Bahasa Indonesia (dan pasangan `id`/`en` di `assets/js/translations.js`).

KODE SAAT INI:
```html
<h1 class="display-xl" style="margin-top:12px;" data-i18n="casestudy.title">Sora House Kemang: <span class="serif-italic">Ketenangan</span> Digital untuk Ruang Butik.</h1>
```

KODE PENGGANTI:
```html
<h1 class="display-xl" style="margin-top:12px;" data-i18n="casestudy.title">GANTI_DENGAN_JUDUL_UTAMA_HALAMAN</h1>
```

Yang boleh diubah: isi teks di dalam `<h1>`. Jangan menambahkan `<h1>` kedua di halaman yang sama dan jangan hapus atribut `data-i18n`.
Pemeriksaan: pastikan hanya ada satu `<h1>` per halaman dan teksnya berganti normal saat menekan tombol `EN`.

#### Bagian: Gambar & Alt Text (`<img>`) — 06. Detail Studi Kasus
- **File aktual:** `pages/studi-kasus.html`
- **Cari dengan Ctrl+F:** `<img src=`
- **Instruksi posisi pemasangan:** jika mengganti foto dengan nama file sama di `assets/images/`, cukup ubah nilai `alt` agar deskriptif (dan perbarui kunci `data-i18n-alt` di `assets/js/translations.js`).

KODE SAAT INI:
```html
<img src="../assets/images/foto-10-studi-kasus-utama.webp" width="1200" height="675" alt="Dokumentasi monokrom kontras tinggi arsitektur lengkung lobi Sora House Kemang" data-i18n-alt="casestudy.img_alt" loading="eager">
```

KODE PENGGANTI:
```html
<img src="../assets/images/foto-10-studi-kasus-utama.webp" width="1200" height="675" alt="GANTI_DENGAN_DESKRIPSI_FOTO_AKURAT" data-i18n-alt="GANTI_DENGAN_DESKRIPSI_FOTO_AKURAT" loading="eager">
```

Yang boleh diubah: nilai `alt` (dan `src` hanya jika nama file berubah). Pertahankan `width`, `height`, `loading`, dan `data-i18n-alt`.
Pemeriksaan: buka halaman dan pastikan semua gambar tampil tajam serta teks `alt` deskriptif di Inspect Element.

---

### 07. Pengalaman Kerja (`pages/pengalaman.html`)

#### Bagian: Title Tag — 07. Pengalaman Kerja
- **File aktual:** `pages/pengalaman.html`
- **Cari dengan Ctrl+F:** `<title>`
- **Instruksi posisi pemasangan:** ganti tepat baris `<title>...</title>` di dalam `<head>` (dan samakan nilai `meta.<halaman>.title` di `assets/js/translations.js`).

KODE SAAT INI:
```html
<title>Pengalaman Kerja — Rafi Wiratama</title>
```

KODE PENGGANTI:
```html
<title>GANTI_DENGAN_JUDUL_HALAMAN_UNIK — GANTI_NAMA_BRAND</title>
```

Yang boleh diubah: teks di antara `<title>` dan `</title>` (disarankan 30–60 karakter). Jangan menghapus tag pembuka/penutup atau CSS/JS di bawahnya.
Pemeriksaan: buka halaman di browser dan pastikan judul tab sesuai serta unik.

#### Bagian: Meta Description — 07. Pengalaman Kerja
- **File aktual:** `pages/pengalaman.html`
- **Cari dengan Ctrl+F:** `name="description"`
- **Instruksi posisi pemasangan:** ganti nilai atribut `content` pada tag tersebut (dan samakan di `assets/js/translations.js`).

KODE SAAT INI:
```html
<meta name="description" content="Riwayat pengalaman profesional, posisi kepemimpinan desain, tanggung jawab, dan sorotan karier Rafi Wiratama sejak 2017.">
```

KODE PENGGANTI:
```html
<meta name="description" content="GANTI_DENGAN_DESKRIPSI_UNIK_HALAMAN_120_SD_160_KARAKTER">
```

Yang boleh diubah: hanya nilai `content`. Jangan menghapus `name="description"`.
Pemeriksaan: tekan Ctrl+U (View Source) dan pastikan deskripsi baru muncul tepat satu kali.

#### Bagian: Canonical URL, Meta Robots & Favicon — 07. Pengalaman Kerja
- **File aktual:** `pages/pengalaman.html`
- **Cari dengan Ctrl+F:** `rel="canonical"`
- **Instruksi posisi pemasangan:** ganti domain placeholder `https://rafiwiratama.demo` dengan domain final HTTPS milik Anda.

KODE SAAT INI:
```html
<meta name="robots" content="index, follow">
<link rel="canonical" href="https://rafiwiratama.demo/pages/pengalaman.html">
<link rel="icon" type="image/svg+xml" href="../favicon.svg">
```

KODE PENGGANTI:
```html
<meta name="robots" content="index, follow">
<link rel="canonical" href="https://GANTI_DENGAN_DOMAIN_FINAL/pages/pengalaman.html">
<link rel="icon" type="image/svg+xml" href="../favicon.svg">
```

Yang boleh diubah: URL pada `href` canonical dan file `favicon.svg` bila mengganti ikon. Jangan ubah `content="index, follow"` menjadi `noindex` pada halaman publik.
Pemeriksaan: pastikan URL canonical membuka halaman itu sendiri (status 200) di domain final.

#### Bagian: Open Graph & Twitter/X Card — 07. Pengalaman Kerja
- **File aktual:** `pages/pengalaman.html`
- **Cari dengan Ctrl+F:** `property="og:title"`
- **Instruksi posisi pemasangan:** perbarui seluruh nilai `content` agar judul, deskripsi, URL halaman, dan URL absolut gambar pratinjau memakai domain final.

KODE SAAT INI:
```html
<meta property="og:type" content="website">
<meta property="og:site_name" content="Rafi Wiratama">
<meta property="og:title" content="Pengalaman Kerja — Rafi Wiratama">
<meta property="og:description" content="Riwayat pengalaman profesional dan sorotan karier Rafi Wiratama sejak 2017.">
<meta property="og:url" content="https://rafiwiratama.demo/pages/pengalaman.html">
<meta property="og:image" content="https://rafiwiratama.demo/assets/images/foto-11-pengalaman-meja.webp">
<meta name="twitter:card" content="summary_large_image">
<meta name="twitter:title" content="Pengalaman Kerja — Rafi Wiratama">
<meta name="twitter:description" content="Perjalanan karier kepemimpinan desain produk dan arah kreatif sejak 2017.">
<meta name="twitter:image" content="https://rafiwiratama.demo/assets/images/foto-11-pengalaman-meja.webp">
```

KODE PENGGANTI:
```html
<meta property="og:type" content="website">
<meta property="og:site_name" content="GANTI_NAMA_BRAND">
<meta property="og:title" content="GANTI_DENGAN_JUDUL_HALAMAN_UNIK">
<meta property="og:description" content="GANTI_DENGAN_DESKRIPSI_UNIK_HALAMAN">
<meta property="og:url" content="https://GANTI_DENGAN_DOMAIN_FINAL/pages/pengalaman.html">
<meta property="og:image" content="https://GANTI_DENGAN_DOMAIN_FINAL/assets/images/foto-11-pengalaman-meja.webp">
<meta name="twitter:card" content="summary_large_image">
<meta name="twitter:title" content="GANTI_DENGAN_JUDUL_HALAMAN_UNIK">
<meta name="twitter:description" content="GANTI_DENGAN_DESKRIPSI_SINGKAT_HALAMAN">
<meta name="twitter:image" content="https://GANTI_DENGAN_DOMAIN_FINAL/assets/images/foto-11-pengalaman-meja.webp">
```

Yang boleh diubah: nilai `content`. Pertahankan `og:type`, `og:locale`, dan `twitter:card` sesuai fungsinya.
Pemeriksaan: uji tautan menggunakan Facebook Sharing Debugger atau OpenGraph Checker setelah live.

#### Bagian: Structured Data (JSON-LD) — 07. Pengalaman Kerja
- **Status:** TIDAK DIGUNAKAN pada halaman ini (schema utama diletakkan di `index.html`, `pages/tentang.html`, dan `pages/studi-kasus.html`).

#### Bagian: Heading Utama (`<h1>`) — 07. Pengalaman Kerja
- **File aktual:** `pages/pengalaman.html`
- **Cari dengan Ctrl+F:** `<h1`
- **Instruksi posisi pemasangan:** pertahankan atribut `class` dan `data-i18n`, lalu perbarui teks default Bahasa Indonesia (dan pasangan `id`/`en` di `assets/js/translations.js`).

KODE SAAT INI:
```html
<h1 class="display-xl" style="margin-top:12px;" data-i18n="experience.title">Delapan tahun membangun <span class="serif-italic">kepercayaan</span> lewat karya.</h1>
```

KODE PENGGANTI:
```html
<h1 class="display-xl" style="margin-top:12px;" data-i18n="experience.title">GANTI_DENGAN_JUDUL_UTAMA_HALAMAN</h1>
```

Yang boleh diubah: isi teks di dalam `<h1>`. Jangan menambahkan `<h1>` kedua di halaman yang sama dan jangan hapus atribut `data-i18n`.
Pemeriksaan: pastikan hanya ada satu `<h1>` per halaman dan teksnya berganti normal saat menekan tombol `EN`.

#### Bagian: Gambar & Alt Text (`<img>`) — 07. Pengalaman Kerja
- **File aktual:** `pages/pengalaman.html`
- **Cari dengan Ctrl+F:** `<img src=`
- **Instruksi posisi pemasangan:** jika mengganti foto dengan nama file sama di `assets/images/`, cukup ubah nilai `alt` agar deskriptif (dan perbarui kunci `data-i18n-alt` di `assets/js/translations.js`).

KODE SAAT INI:
```html
<img src="../assets/images/foto-11-pengalaman-meja.webp" width="780" height="880" alt="Foto monokrom meja kerja travertine dengan lampu kuningan dan jendela lengkung studio" data-i18n-alt="experience.img_alt" loading="lazy">
```

KODE PENGGANTI:
```html
<img src="../assets/images/foto-11-pengalaman-meja.webp" width="780" height="880" alt="GANTI_DENGAN_DESKRIPSI_FOTO_AKURAT" data-i18n-alt="GANTI_DENGAN_DESKRIPSI_FOTO_AKURAT" loading="lazy">
```

Yang boleh diubah: nilai `alt` (dan `src` hanya jika nama file berubah). Pertahankan `width`, `height`, `loading`, dan `data-i18n-alt`.
Pemeriksaan: buka halaman dan pastikan semua gambar tampil tajam serta teks `alt` deskriptif di Inspect Element.

---

### 08. Pendidikan & Sertifikasi (`pages/pendidikan.html`)

#### Bagian: Title Tag — 08. Pendidikan & Sertifikasi
- **File aktual:** `pages/pendidikan.html`
- **Cari dengan Ctrl+F:** `<title>`
- **Instruksi posisi pemasangan:** ganti tepat baris `<title>...</title>` di dalam `<head>` (dan samakan nilai `meta.<halaman>.title` di `assets/js/translations.js`).

KODE SAAT INI:
```html
<title>Pendidikan &amp; Sertifikasi — Rafi Wiratama</title>
```

KODE PENGGANTI:
```html
<title>GANTI_DENGAN_JUDUL_HALAMAN_UNIK — GANTI_NAMA_BRAND</title>
```

Yang boleh diubah: teks di antara `<title>` dan `</title>` (disarankan 30–60 karakter). Jangan menghapus tag pembuka/penutup atau CSS/JS di bawahnya.
Pemeriksaan: buka halaman di browser dan pastikan judul tab sesuai serta unik.

#### Bagian: Meta Description — 08. Pendidikan & Sertifikasi
- **File aktual:** `pages/pendidikan.html`
- **Cari dengan Ctrl+F:** `name="description"`
- **Instruksi posisi pemasangan:** ganti nilai atribut `content` pada tag tersebut (dan samakan di `assets/js/translations.js`).

KODE SAAT INI:
```html
<meta name="description" content="Latar belakang pendidikan formal, pelatihan profesional, sertifikasi desain, penghargaan, dan publikasi Rafi Wiratama.">
```

KODE PENGGANTI:
```html
<meta name="description" content="GANTI_DENGAN_DESKRIPSI_UNIK_HALAMAN_120_SD_160_KARAKTER">
```

Yang boleh diubah: hanya nilai `content`. Jangan menghapus `name="description"`.
Pemeriksaan: tekan Ctrl+U (View Source) dan pastikan deskripsi baru muncul tepat satu kali.

#### Bagian: Canonical URL, Meta Robots & Favicon — 08. Pendidikan & Sertifikasi
- **File aktual:** `pages/pendidikan.html`
- **Cari dengan Ctrl+F:** `rel="canonical"`
- **Instruksi posisi pemasangan:** ganti domain placeholder `https://rafiwiratama.demo` dengan domain final HTTPS milik Anda.

KODE SAAT INI:
```html
<meta name="robots" content="index, follow">
<link rel="canonical" href="https://rafiwiratama.demo/pages/pendidikan.html">
<link rel="icon" type="image/svg+xml" href="../favicon.svg">
```

KODE PENGGANTI:
```html
<meta name="robots" content="index, follow">
<link rel="canonical" href="https://GANTI_DENGAN_DOMAIN_FINAL/pages/pendidikan.html">
<link rel="icon" type="image/svg+xml" href="../favicon.svg">
```

Yang boleh diubah: URL pada `href` canonical dan file `favicon.svg` bila mengganti ikon. Jangan ubah `content="index, follow"` menjadi `noindex` pada halaman publik.
Pemeriksaan: pastikan URL canonical membuka halaman itu sendiri (status 200) di domain final.

#### Bagian: Open Graph & Twitter/X Card — 08. Pendidikan & Sertifikasi
- **File aktual:** `pages/pendidikan.html`
- **Cari dengan Ctrl+F:** `property="og:title"`
- **Instruksi posisi pemasangan:** perbarui seluruh nilai `content` agar judul, deskripsi, URL halaman, dan URL absolut gambar pratinjau memakai domain final.

KODE SAAT INI:
```html
<meta property="og:type" content="website">
<meta property="og:site_name" content="Rafi Wiratama">
<meta property="og:title" content="Pendidikan &amp; Sertifikasi — Rafi Wiratama">
<meta property="og:description" content="Latar belakang pendidikan formal, pelatihan profesional, dan sertifikasi desain Rafi Wiratama.">
<meta property="og:url" content="https://rafiwiratama.demo/pages/pendidikan.html">
<meta property="og:image" content="https://rafiwiratama.demo/assets/images/foto-12-pendidikan-monograf.webp">
<meta name="twitter:card" content="summary_large_image">
<meta name="twitter:title" content="Pendidikan &amp; Sertifikasi — Rafi Wiratama">
<meta name="twitter:description" content="Fondasi akademik desain komunikasi visual dan sertifikasi profesional.">
<meta name="twitter:image" content="https://rafiwiratama.demo/assets/images/foto-12-pendidikan-monograf.webp">
```

KODE PENGGANTI:
```html
<meta property="og:type" content="website">
<meta property="og:site_name" content="GANTI_NAMA_BRAND">
<meta property="og:title" content="GANTI_DENGAN_JUDUL_HALAMAN_UNIK">
<meta property="og:description" content="GANTI_DENGAN_DESKRIPSI_UNIK_HALAMAN">
<meta property="og:url" content="https://GANTI_DENGAN_DOMAIN_FINAL/pages/pendidikan.html">
<meta property="og:image" content="https://GANTI_DENGAN_DOMAIN_FINAL/assets/images/foto-12-pendidikan-monograf.webp">
<meta name="twitter:card" content="summary_large_image">
<meta name="twitter:title" content="GANTI_DENGAN_JUDUL_HALAMAN_UNIK">
<meta name="twitter:description" content="GANTI_DENGAN_DESKRIPSI_SINGKAT_HALAMAN">
<meta name="twitter:image" content="https://GANTI_DENGAN_DOMAIN_FINAL/assets/images/foto-12-pendidikan-monograf.webp">
```

Yang boleh diubah: nilai `content`. Pertahankan `og:type`, `og:locale`, dan `twitter:card` sesuai fungsinya.
Pemeriksaan: uji tautan menggunakan Facebook Sharing Debugger atau OpenGraph Checker setelah live.

#### Bagian: Structured Data (JSON-LD) — 08. Pendidikan & Sertifikasi
- **Status:** TIDAK DIGUNAKAN pada halaman ini (schema utama diletakkan di `index.html`, `pages/tentang.html`, dan `pages/studi-kasus.html`).

#### Bagian: Heading Utama (`<h1>`) — 08. Pendidikan & Sertifikasi
- **File aktual:** `pages/pendidikan.html`
- **Cari dengan Ctrl+F:** `<h1`
- **Instruksi posisi pemasangan:** pertahankan atribut `class` dan `data-i18n`, lalu perbarui teks default Bahasa Indonesia (dan pasangan `id`/`en` di `assets/js/translations.js`).

KODE SAAT INI:
```html
<h1 class="display-xl" style="margin-top:12px;" data-i18n="education.title">Fondasi <span class="serif-italic">disiplin</span> yang terus diperbarui.</h1>
```

KODE PENGGANTI:
```html
<h1 class="display-xl" style="margin-top:12px;" data-i18n="education.title">GANTI_DENGAN_JUDUL_UTAMA_HALAMAN</h1>
```

Yang boleh diubah: isi teks di dalam `<h1>`. Jangan menambahkan `<h1>` kedua di halaman yang sama dan jangan hapus atribut `data-i18n`.
Pemeriksaan: pastikan hanya ada satu `<h1>` per halaman dan teksnya berganti normal saat menekan tombol `EN`.

#### Bagian: Gambar & Alt Text (`<img>`) — 08. Pendidikan & Sertifikasi
- **File aktual:** `pages/pendidikan.html`
- **Cari dengan Ctrl+F:** `<img src=`
- **Instruksi posisi pemasangan:** jika mengganti foto dengan nama file sama di `assets/images/`, cukup ubah nilai `alt` agar deskriptif (dan perbarui kunci `data-i18n-alt` di `assets/js/translations.js`).

KODE SAAT INI:
```html
<img src="../assets/images/foto-12-pendidikan-monograf.webp" width="720" height="840" alt="Tangkapan dekat halaman buku monograf arsitektur monokrom di atas batu kapur" data-i18n-alt="education.img_alt" loading="lazy">
```

KODE PENGGANTI:
```html
<img src="../assets/images/foto-12-pendidikan-monograf.webp" width="720" height="840" alt="GANTI_DENGAN_DESKRIPSI_FOTO_AKURAT" data-i18n-alt="GANTI_DENGAN_DESKRIPSI_FOTO_AKURAT" loading="lazy">
```

Yang boleh diubah: nilai `alt` (dan `src` hanya jika nama file berubah). Pertahankan `width`, `height`, `loading`, dan `data-i18n-alt`.
Pemeriksaan: buka halaman dan pastikan semua gambar tampil tajam serta teks `alt` deskriptif di Inspect Element.

---

### 09. Proses Kerja (`pages/proses-kerja.html`)

#### Bagian: Title Tag — 09. Proses Kerja
- **File aktual:** `pages/proses-kerja.html`
- **Cari dengan Ctrl+F:** `<title>`
- **Instruksi posisi pemasangan:** ganti tepat baris `<title>...</title>` di dalam `<head>` (dan samakan nilai `meta.<halaman>.title` di `assets/js/translations.js`).

KODE SAAT INI:
```html
<title>Proses Kerja — Rafi Wiratama</title>
```

KODE PENGGANTI:
```html
<title>GANTI_DENGAN_JUDUL_HALAMAN_UNIK — GANTI_NAMA_BRAND</title>
```

Yang boleh diubah: teks di antara `<title>` dan `</title>` (disarankan 30–60 karakter). Jangan menghapus tag pembuka/penutup atau CSS/JS di bawahnya.
Pemeriksaan: buka halaman di browser dan pastikan judul tab sesuai serta unik.

#### Bagian: Meta Description — 09. Proses Kerja
- **File aktual:** `pages/proses-kerja.html`
- **Cari dengan Ctrl+F:** `name="description"`
- **Instruksi posisi pemasangan:** ganti nilai atribut `content` pada tag tersebut (dan samakan di `assets/js/translations.js`).

KODE SAAT INI:
```html
<meta name="description" content="Tahapan kerja terstruktur dari briefing awal, perancangan konsep, pengembangan, tinjauan iteratif, hingga serah terima akhir.">
```

KODE PENGGANTI:
```html
<meta name="description" content="GANTI_DENGAN_DESKRIPSI_UNIK_HALAMAN_120_SD_160_KARAKTER">
```

Yang boleh diubah: hanya nilai `content`. Jangan menghapus `name="description"`.
Pemeriksaan: tekan Ctrl+U (View Source) dan pastikan deskripsi baru muncul tepat satu kali.

#### Bagian: Canonical URL, Meta Robots & Favicon — 09. Proses Kerja
- **File aktual:** `pages/proses-kerja.html`
- **Cari dengan Ctrl+F:** `rel="canonical"`
- **Instruksi posisi pemasangan:** ganti domain placeholder `https://rafiwiratama.demo` dengan domain final HTTPS milik Anda.

KODE SAAT INI:
```html
<meta name="robots" content="index, follow">
<link rel="canonical" href="https://rafiwiratama.demo/pages/proses-kerja.html">
<link rel="icon" type="image/svg+xml" href="../favicon.svg">
```

KODE PENGGANTI:
```html
<meta name="robots" content="index, follow">
<link rel="canonical" href="https://GANTI_DENGAN_DOMAIN_FINAL/pages/proses-kerja.html">
<link rel="icon" type="image/svg+xml" href="../favicon.svg">
```

Yang boleh diubah: URL pada `href` canonical dan file `favicon.svg` bila mengganti ikon. Jangan ubah `content="index, follow"` menjadi `noindex` pada halaman publik.
Pemeriksaan: pastikan URL canonical membuka halaman itu sendiri (status 200) di domain final.

#### Bagian: Open Graph & Twitter/X Card — 09. Proses Kerja
- **File aktual:** `pages/proses-kerja.html`
- **Cari dengan Ctrl+F:** `property="og:title"`
- **Instruksi posisi pemasangan:** perbarui seluruh nilai `content` agar judul, deskripsi, URL halaman, dan URL absolut gambar pratinjau memakai domain final.

KODE SAAT INI:
```html
<meta property="og:type" content="website">
<meta property="og:site_name" content="Rafi Wiratama">
<meta property="og:title" content="Proses Kerja — Rafi Wiratama">
<meta property="og:description" content="Metodologi kolaborasi lima tahap dari briefing hingga dokumentasi serah terima.">
<meta property="og:url" content="https://rafiwiratama.demo/pages/proses-kerja.html">
<meta property="og:image" content="https://rafiwiratama.demo/assets/images/foto-13-proses-tinjauan.webp">
<meta name="twitter:card" content="summary_large_image">
<meta name="twitter:title" content="Proses Kerja — Rafi Wiratama">
<meta name="twitter:description" content="Alur kerja transparan lima tahap bersama Rafi Wiratama.">
<meta name="twitter:image" content="https://rafiwiratama.demo/assets/images/foto-13-proses-tinjauan.webp">
```

KODE PENGGANTI:
```html
<meta property="og:type" content="website">
<meta property="og:site_name" content="GANTI_NAMA_BRAND">
<meta property="og:title" content="GANTI_DENGAN_JUDUL_HALAMAN_UNIK">
<meta property="og:description" content="GANTI_DENGAN_DESKRIPSI_UNIK_HALAMAN">
<meta property="og:url" content="https://GANTI_DENGAN_DOMAIN_FINAL/pages/proses-kerja.html">
<meta property="og:image" content="https://GANTI_DENGAN_DOMAIN_FINAL/assets/images/foto-13-proses-tinjauan.webp">
<meta name="twitter:card" content="summary_large_image">
<meta name="twitter:title" content="GANTI_DENGAN_JUDUL_HALAMAN_UNIK">
<meta name="twitter:description" content="GANTI_DENGAN_DESKRIPSI_SINGKAT_HALAMAN">
<meta name="twitter:image" content="https://GANTI_DENGAN_DOMAIN_FINAL/assets/images/foto-13-proses-tinjauan.webp">
```

Yang boleh diubah: nilai `content`. Pertahankan `og:type`, `og:locale`, dan `twitter:card` sesuai fungsinya.
Pemeriksaan: uji tautan menggunakan Facebook Sharing Debugger atau OpenGraph Checker setelah live.

#### Bagian: Structured Data (JSON-LD) — 09. Proses Kerja
- **Status:** TIDAK DIGUNAKAN pada halaman ini (schema utama diletakkan di `index.html`, `pages/tentang.html`, dan `pages/studi-kasus.html`).

#### Bagian: Heading Utama (`<h1>`) — 09. Proses Kerja
- **File aktual:** `pages/proses-kerja.html`
- **Cari dengan Ctrl+F:** `<h1`
- **Instruksi posisi pemasangan:** pertahankan atribut `class` dan `data-i18n`, lalu perbarui teks default Bahasa Indonesia (dan pasangan `id`/`en` di `assets/js/translations.js`).

KODE SAAT INI:
```html
<h1 class="display-xl" style="margin-top:12px;" data-i18n="process.title">Alur kolaborasi yang <span class="serif-italic">rapi</span> dan mudah dipantau.</h1>
```

KODE PENGGANTI:
```html
<h1 class="display-xl" style="margin-top:12px;" data-i18n="process.title">GANTI_DENGAN_JUDUL_UTAMA_HALAMAN</h1>
```

Yang boleh diubah: isi teks di dalam `<h1>`. Jangan menambahkan `<h1>` kedua di halaman yang sama dan jangan hapus atribut `data-i18n`.
Pemeriksaan: pastikan hanya ada satu `<h1>` per halaman dan teksnya berganti normal saat menekan tombol `EN`.

#### Bagian: Gambar & Alt Text (`<img>`) — 09. Proses Kerja
- **File aktual:** `pages/proses-kerja.html`
- **Cari dengan Ctrl+F:** `<img src=`
- **Instruksi posisi pemasangan:** jika mengganti foto dengan nama file sama di `assets/images/`, cukup ubah nilai `alt` agar deskriptif (dan perbarui kunci `data-i18n-alt` di `assets/js/translations.js`).

KODE SAAT INI:
```html
<img src="../assets/images/foto-13-proses-tinjauan.webp" width="800" height="880" alt="Dua desainer meninjau lembar wireframe arsitektur yang terpasang di dinding plester studio" data-i18n-alt="process.img_alt" loading="lazy">
```

KODE PENGGANTI:
```html
<img src="../assets/images/foto-13-proses-tinjauan.webp" width="800" height="880" alt="GANTI_DENGAN_DESKRIPSI_FOTO_AKURAT" data-i18n-alt="GANTI_DENGAN_DESKRIPSI_FOTO_AKURAT" loading="lazy">
```

Yang boleh diubah: nilai `alt` (dan `src` hanya jika nama file berubah). Pertahankan `width`, `height`, `loading`, dan `data-i18n-alt`.
Pemeriksaan: buka halaman dan pastikan semua gambar tampil tajam serta teks `alt` deskriptif di Inspect Element.

---

### 10. Klien & Kolaborasi (`pages/klien-kolaborasi.html`)

#### Bagian: Title Tag — 10. Klien & Kolaborasi
- **File aktual:** `pages/klien-kolaborasi.html`
- **Cari dengan Ctrl+F:** `<title>`
- **Instruksi posisi pemasangan:** ganti tepat baris `<title>...</title>` di dalam `<head>` (dan samakan nilai `meta.<halaman>.title` di `assets/js/translations.js`).

KODE SAAT INI:
```html
<title>Klien &amp; Kolaborasi — Rafi Wiratama</title>
```

KODE PENGGANTI:
```html
<title>GANTI_DENGAN_JUDUL_HALAMAN_UNIK — GANTI_NAMA_BRAND</title>
```

Yang boleh diubah: teks di antara `<title>` dan `</title>` (disarankan 30–60 karakter). Jangan menghapus tag pembuka/penutup atau CSS/JS di bawahnya.
Pemeriksaan: buka halaman di browser dan pastikan judul tab sesuai serta unik.

#### Bagian: Meta Description — 10. Klien & Kolaborasi
- **File aktual:** `pages/klien-kolaborasi.html`
- **Cari dengan Ctrl+F:** `name="description"`
- **Instruksi posisi pemasangan:** ganti nilai atribut `content` pada tag tersebut (dan samakan di `assets/js/translations.js`).

KODE SAAT INI:
```html
<meta name="description" content="Daftar klien, mitra studio, pertanyaan umum (FAQ), lokasi studio, dan formulir kerja sama bersama Rafi Wiratama.">
```

KODE PENGGANTI:
```html
<meta name="description" content="GANTI_DENGAN_DESKRIPSI_UNIK_HALAMAN_120_SD_160_KARAKTER">
```

Yang boleh diubah: hanya nilai `content`. Jangan menghapus `name="description"`.
Pemeriksaan: tekan Ctrl+U (View Source) dan pastikan deskripsi baru muncul tepat satu kali.

#### Bagian: Canonical URL, Meta Robots & Favicon — 10. Klien & Kolaborasi
- **File aktual:** `pages/klien-kolaborasi.html`
- **Cari dengan Ctrl+F:** `rel="canonical"`
- **Instruksi posisi pemasangan:** ganti domain placeholder `https://rafiwiratama.demo` dengan domain final HTTPS milik Anda.

KODE SAAT INI:
```html
<meta name="robots" content="index, follow">
<link rel="canonical" href="https://rafiwiratama.demo/pages/klien-kolaborasi.html">
<link rel="icon" type="image/svg+xml" href="../favicon.svg">
```

KODE PENGGANTI:
```html
<meta name="robots" content="index, follow">
<link rel="canonical" href="https://GANTI_DENGAN_DOMAIN_FINAL/pages/klien-kolaborasi.html">
<link rel="icon" type="image/svg+xml" href="../favicon.svg">
```

Yang boleh diubah: URL pada `href` canonical dan file `favicon.svg` bila mengganti ikon. Jangan ubah `content="index, follow"` menjadi `noindex` pada halaman publik.
Pemeriksaan: pastikan URL canonical membuka halaman itu sendiri (status 200) di domain final.

#### Bagian: Open Graph & Twitter/X Card — 10. Klien & Kolaborasi
- **File aktual:** `pages/klien-kolaborasi.html`
- **Cari dengan Ctrl+F:** `property="og:title"`
- **Instruksi posisi pemasangan:** perbarui seluruh nilai `content` agar judul, deskripsi, URL halaman, dan URL absolut gambar pratinjau memakai domain final.

KODE SAAT INI:
```html
<meta property="og:type" content="website">
<meta property="og:site_name" content="Rafi Wiratama">
<meta property="og:title" content="Klien &amp; Kolaborasi — Rafi Wiratama">
<meta property="og:description" content="Klien pilihan, formulir kolaborasi, lokasi studio, dan FAQ Rafi Wiratama.">
<meta property="og:url" content="https://rafiwiratama.demo/pages/klien-kolaborasi.html">
<meta property="og:image" content="https://rafiwiratama.demo/assets/images/foto-14-kolaborasi-meja.webp">
<meta name="twitter:card" content="summary_large_image">
<meta name="twitter:title" content="Klien &amp; Kolaborasi — Rafi Wiratama">
<meta name="twitter:description" content="Mulai kolaborasi proyek bersama Rafi Wiratama di Jakarta atau jarak jauh.">
<meta name="twitter:image" content="https://rafiwiratama.demo/assets/images/foto-14-kolaborasi-meja.webp">
```

KODE PENGGANTI:
```html
<meta property="og:type" content="website">
<meta property="og:site_name" content="GANTI_NAMA_BRAND">
<meta property="og:title" content="GANTI_DENGAN_JUDUL_HALAMAN_UNIK">
<meta property="og:description" content="GANTI_DENGAN_DESKRIPSI_UNIK_HALAMAN">
<meta property="og:url" content="https://GANTI_DENGAN_DOMAIN_FINAL/pages/klien-kolaborasi.html">
<meta property="og:image" content="https://GANTI_DENGAN_DOMAIN_FINAL/assets/images/foto-14-kolaborasi-meja.webp">
<meta name="twitter:card" content="summary_large_image">
<meta name="twitter:title" content="GANTI_DENGAN_JUDUL_HALAMAN_UNIK">
<meta name="twitter:description" content="GANTI_DENGAN_DESKRIPSI_SINGKAT_HALAMAN">
<meta name="twitter:image" content="https://GANTI_DENGAN_DOMAIN_FINAL/assets/images/foto-14-kolaborasi-meja.webp">
```

Yang boleh diubah: nilai `content`. Pertahankan `og:type`, `og:locale`, dan `twitter:card` sesuai fungsinya.
Pemeriksaan: uji tautan menggunakan Facebook Sharing Debugger atau OpenGraph Checker setelah live.

#### Bagian: Structured Data (JSON-LD) — 10. Klien & Kolaborasi
- **Status:** TIDAK DIGUNAKAN pada halaman ini (schema utama diletakkan di `index.html`, `pages/tentang.html`, dan `pages/studi-kasus.html`).

#### Bagian: Heading Utama (`<h1>`) — 10. Klien & Kolaborasi
- **File aktual:** `pages/klien-kolaborasi.html`
- **Cari dengan Ctrl+F:** `<h1`
- **Instruksi posisi pemasangan:** pertahankan atribut `class` dan `data-i18n`, lalu perbarui teks default Bahasa Indonesia (dan pasangan `id`/`en` di `assets/js/translations.js`).

KODE SAAT INI:
```html
<h1 class="display-xl" style="margin-top:12px;" data-i18n="clients.title">Mari memulai <span class="serif-italic">percakapan</span> yang bermakna.</h1>
```

KODE PENGGANTI:
```html
<h1 class="display-xl" style="margin-top:12px;" data-i18n="clients.title">GANTI_DENGAN_JUDUL_UTAMA_HALAMAN</h1>
```

Yang boleh diubah: isi teks di dalam `<h1>`. Jangan menambahkan `<h1>` kedua di halaman yang sama dan jangan hapus atribut `data-i18n`.
Pemeriksaan: pastikan hanya ada satu `<h1>` per halaman dan teksnya berganti normal saat menekan tombol `EN`.

#### Bagian: Gambar & Alt Text (`<img>`) — 10. Klien & Kolaborasi
- **File aktual:** `pages/klien-kolaborasi.html`
- **Cari dengan Ctrl+F:** `<img src=`
- **Instruksi posisi pemasangan:** jika mengganti foto dengan nama file sama di `assets/images/`, cukup ubah nilai `alt` agar deskriptif (dan perbarui kunci `data-i18n-alt` di `assets/js/translations.js`).

KODE SAAT INI:
```html
<img src="../assets/images/foto-14-kolaborasi-meja.webp" width="800" height="880" alt="Meja rapat studio diterangi matahari dengan buku catatan, cangkir keramik, dan sampel material" data-i18n-alt="clients.img_alt" loading="lazy">
```

KODE PENGGANTI:
```html
<img src="../assets/images/foto-14-kolaborasi-meja.webp" width="800" height="880" alt="GANTI_DENGAN_DESKRIPSI_FOTO_AKURAT" data-i18n-alt="GANTI_DENGAN_DESKRIPSI_FOTO_AKURAT" loading="lazy">
```

Yang boleh diubah: nilai `alt` (dan `src` hanya jika nama file berubah). Pertahankan `width`, `height`, `loading`, dan `data-i18n-alt`.
Pemeriksaan: buka halaman dan pastikan semua gambar tampil tajam serta teks `alt` deskriptif di Inspect Element.

---

## Technical SEO: `sitemap.xml` & `robots.txt`

### File: `sitemap.xml`
- **Cari dengan Ctrl+F:** `https://rafiwiratama.demo`

KODE SAAT INI:
```xml
<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
  <url>
    <loc>https://rafiwiratama.demo/</loc>
    <lastmod>2026-12-20</lastmod>
    <priority>1.0</priority>
  </url>
  <url>
    <loc>https://rafiwiratama.demo/pages/tentang.html</loc>
    <lastmod>2026-12-20</lastmod>
    <priority>0.9</priority>
  </url>
  <url>
    <loc>https://rafiwiratama.demo/pages/keahlian.html</loc>
    <lastmod>2026-12-20</lastmod>
    <priority>0.8</priority>
  </url>
  <url>
    <loc>https://rafiwiratama.demo/pages/layanan.html</loc>
    <lastmod>2026-12-20</lastmod>
    <priority>0.9</priority>
  </url>
  <url>
    <loc>https://rafiwiratama.demo/pages/portofolio.html</loc>
    <lastmod>2026-12-20</lastmod>
    <priority>0.9</priority>
  </url>
  <url>
    <loc>https://rafiwiratama.demo/pages/studi-kasus.html</loc>
    <lastmod>2026-12-20</lastmod>
    <priority>0.8</priority>
  </url>
  <url>
    <loc>https://rafiwiratama.demo/pages/pengalaman.html</loc>
    <lastmod>2026-12-20</lastmod>
    <priority>0.8</priority>
  </url>
  <url>
    <loc>https://rafiwiratama.demo/pages/pendidikan.html</loc>
    <lastmod>2026-12-20</lastmod>
    <priority>0.7</priority>
  </url>
  <url>
    <loc>https://rafiwiratama.demo/pages/proses-kerja.html</loc>
    <lastmod>2026-12-20</lastmod>
    <priority>0.8</priority>
  </url>
  <url>
    <loc>https://rafiwiratama.demo/pages/klien-kolaborasi.html</loc>
    <lastmod>2026-12-20</lastmod>
    <priority>0.9</priority>
  </url>
</urlset>
```

KODE PENGGANTI (ganti domain pada setiap `<loc>`):
```xml
<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
  <url>
    <loc>https://GANTI_DENGAN_DOMAIN_FINAL/</loc>
    <lastmod>2026-12-20</lastmod>
    <priority>1.0</priority>
  </url>
  <url>
    <loc>https://GANTI_DENGAN_DOMAIN_FINAL/pages/tentang.html</loc>
    <lastmod>2026-12-20</lastmod>
    <priority>0.9</priority>
  </url>
  <url>
    <loc>https://GANTI_DENGAN_DOMAIN_FINAL/pages/keahlian.html</loc>
    <lastmod>2026-12-20</lastmod>
    <priority>0.8</priority>
  </url>
  <url>
    <loc>https://GANTI_DENGAN_DOMAIN_FINAL/pages/layanan.html</loc>
    <lastmod>2026-12-20</lastmod>
    <priority>0.9</priority>
  </url>
  <url>
    <loc>https://GANTI_DENGAN_DOMAIN_FINAL/pages/portofolio.html</loc>
    <lastmod>2026-12-20</lastmod>
    <priority>0.9</priority>
  </url>
  <url>
    <loc>https://GANTI_DENGAN_DOMAIN_FINAL/pages/studi-kasus.html</loc>
    <lastmod>2026-12-20</lastmod>
    <priority>0.8</priority>
  </url>
  <url>
    <loc>https://GANTI_DENGAN_DOMAIN_FINAL/pages/pengalaman.html</loc>
    <lastmod>2026-12-20</lastmod>
    <priority>0.8</priority>
  </url>
  <url>
    <loc>https://GANTI_DENGAN_DOMAIN_FINAL/pages/pendidikan.html</loc>
    <lastmod>2026-12-20</lastmod>
    <priority>0.7</priority>
  </url>
  <url>
    <loc>https://GANTI_DENGAN_DOMAIN_FINAL/pages/proses-kerja.html</loc>
    <lastmod>2026-12-20</lastmod>
    <priority>0.8</priority>
  </url>
  <url>
    <loc>https://GANTI_DENGAN_DOMAIN_FINAL/pages/klien-kolaborasi.html</loc>
    <lastmod>2026-12-20</lastmod>
    <priority>0.9</priority>
  </url>
</urlset>
```

### File: `robots.txt`
- **Cari dengan Ctrl+F:** `Sitemap:`

KODE SAAT INI:
```text
User-agent: *
Allow: /

Sitemap: https://rafiwiratama.demo/sitemap.xml
```

KODE PENGGANTI:
```text
User-agent: *
Allow: /

Sitemap: https://GANTI_DENGAN_DOMAIN_FINAL/sitemap.xml
```

## Konfigurasi Nomor WhatsApp & Sistem Bilingual

- **Nomor WhatsApp:** buka `assets/js/main.js`, cari dengan Ctrl+F `WHATSAPP_NUMBER`, lalu ganti `'6281288904410'` dengan nomor internasional pelanggan (tanpa `+` atau spasi). Ganti juga tautan `https://wa.me/6281288904410` di seluruh 10 file HTML sebagai cadangan tanpa JavaScript.
- **Pengalih Bahasa:** bahasa default adalah Bahasa Indonesia (`DEFAULT_LANG = 'id'` di `assets/js/main.js`). Seluruh teks ID dan EN berada di `assets/js/translations.js`.
