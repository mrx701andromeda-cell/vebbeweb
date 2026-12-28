# Panduan Lengkap Penggantian Website — Arah Mobility (Rental Mobil)

Dokumen ini dibuat berdasarkan isi aktual seluruh 10 halaman HTML di folder `Arah_Mobility_WEBSITE/`. Website ini khusus **rental mobil saja (roda empat)**.

## 1. Identitas & Branding
| Item | Status | Data Disiapkan | Lokasi File Aktual | Cara Mengganti | Pemeriksaan |
|---|---|---|---|---|---|
| Nama brand (`Arah Mobility`) | WAJIB DIGANTI | Nama brand resmi | 10 file HTML, `assets/js/translations.js`, `sitemap.xml` | Cari `Arah Mobility` lalu ganti di semua file | Cek tab browser, header, footer |
| Logo arah (`<svg class="brand-mark">`) | OPSIONAL | SVG/PNG logo resmi | Header & footer 10 HTML | Ganti elemen `<svg class="brand-mark">` | Cek desktop & mobile tidak terpotong |
| Favicon | OPSIONAL | SVG/PNG 64×64 | `favicon.svg` + `<link rel="icon">` | Timpa `favicon.svg` | Hard refresh browser |
| Palet (Deep Forest, Limestone, Copper) | OPSIONAL | HEX brand | `assets/css/style.css` (`:root`) | Edit `--forest`, `--limestone`, `--copper` | Cek kontras teks & tombol |
| Font (`Syne`, `DM Sans`, `IBM Plex Mono`) | OPSIONAL | Google Fonts | `<link>` 10 HTML + `assets/css/style.css` | Ganti URL font & variabel `--font-*` | Cek heading & tabel |

## 2. Daftar Lengkap Aset Visual (Tepat 14 File)
| No | File Aktual | Jenis | Fungsi | Status |
|---|---|---|---|---|
| 01 | `assets/images/am-01-hero-suv.jpg` | JPG | Hero Beranda, Katalog, Detail, OG Image | WAJIB DIGANTI / OPSIONAL |
| 02 | `assets/images/am-02-interior-cabin.jpg` | JPG | Hero Contact-Sheet, Detail Kabin | WAJIB DIGANTI / OPSIONAL |
| 03 | `assets/images/am-03-sedan-executive.jpg` | JPG | Beranda & Katalog Sedan | WAJIB DIGANTI / OPSIONAL |
| 04 | `assets/images/am-04-mpv-family.jpg` | JPG | Beranda & Katalog MPV | WAJIB DIGANTI / OPSIONAL |
| 05 | `assets/images/am-05-ev-hatchback.jpg` | JPG | Beranda & Katalog City EV | WAJIB DIGANTI / OPSIONAL |
| 06 | `assets/images/am-06-chauffeur-handover.jpg` | JPG | Beranda Protokol & Tentang Rental | WAJIB DIGANTI / OPSIONAL |
| 07–14 | `assets/images/am-07..14.svg` | SVG | Matriks dimensi, paket, SIM A, zona, alur, asuransi, inspeksi, peta | OPSIONAL |

## 3. Kontak, WhatsApp, Maps & Formulir
- Nomor WhatsApp (`6281398765432`): **WAJIB DIGANTI** di 10 HTML, `assets/js/main.js` (`WA_NUMBER`), dan `assets/js/translations.js` (`footer.phone`).
- Email (`halo@arahmobility-demo.id`) & alamat demo: **WAJIB DIGANTI** di 10 HTML dan `assets/js/translations.js`.
- Google Maps iframe: **WAJIB DIGANTI** di `pages/area-layanan.html` dalam `.map-frame`.
- Formulir `#am-inquiry-form`: **BELUM AKTIF KE SERVER** (frontend-only demo).

## 4. Data Khusus Kategori Rental Mobil
- Daftar unit, transmisi, kapasitas penumpang/bagasi, tahun unit, tarif harian/mingguan/bulanan, deposit, usia minimum, dokumen SIM A, area antar-jemput, dan kebijakan asuransi: **WAJIB DIGANTI / DIVERIFIKASI** sesuai operasional nyata.

## 7A. Panduan Penggantian SEO On-Page (Potongan Kode HTML Asli)
Seluruh blok **KODE SAAT INI** diekstrak langsung dari file HTML final di dalam ZIP ini. Ingat juga memperbarui kunci `seo.<page>.title` dan `seo.<page>.desc` di `assets/js/translations.js`.

### 7A.1. Halaman 01: Beranda Rental (`index.html`)

**A. Title Tag** — File: `index.html` | Cari dengan Ctrl+F: `<title>`

KODE SAAT INI:
```html
<title>Arah Mobility — Rental Mobil Modern Harian, Mingguan &amp; Korporat</title>
```
KODE PENGGANTI:
```html
<title>GANTI_DENGAN_JUDUL_UNIK_HOME — NAMA_BRAND_FINAL</title>
```
Yang diubah: Ganti teks judul (dan `seo.home.title` di `assets/js/translations.js`).

**B. Meta Description** — File: `index.html` | Cari dengan Ctrl+F: `name="description"`

KODE SAAT INI:
```html
<meta name="description" content="Sewa mobil pilihan lepas kunci atau dengan pengemudi di Jakarta &amp; sekitarnya. Armada SUV, MPV, Sedan Eksekutif, dan Mobil Listrik terawat." />
```
KODE PENGGANTI:
```html
<meta name="description" content="GANTI_DENGAN_DESKRIPSI_UNIK_HOME" />
```
Yang diubah: Ganti nilai `content` (dan `seo.home.desc` di `assets/js/translations.js`).

**C. Canonical URL** — File: `index.html` | Cari dengan Ctrl+F: `rel="canonical"`

KODE SAAT INI:
```html
<link rel="canonical" href="https://GANTI_DENGAN_DOMAIN_FINAL/" />
```
KODE PENGGANTI:
```html
<link rel="canonical" href="https://DOMAIN_FINAL_ANDA.COM/" />
```
Yang diubah: Ganti `GANTI_DENGAN_DOMAIN_FINAL` dengan domain HTTPS produksi.

**D. Meta Robots** — File: `index.html` | Cari dengan Ctrl+F: `name="robots"`

KODE SAAT INI:
```html
<meta name="robots" content="index, follow" />
```
KODE PENGGANTI:
```html
<meta name="robots" content="index, follow" />
```
Yang diubah: Pertahankan untuk halaman publik yang ingin diindeks.

**E. Open Graph** — File: `index.html` | Cari dengan Ctrl+F: `property="og:type"`

KODE SAAT INI:
```html
<meta property="og:type" content="website" />
  <meta property="og:site_name" content="Arah Mobility" />
  <meta property="og:title" content="Arah Mobility — Rental Mobil Modern Harian, Mingguan &amp; Korporat" />
  <meta property="og:description" content="Sewa mobil pilihan lepas kunci atau dengan pengemudi di Jakarta &amp; sekitarnya. Armada SUV, MPV, Sedan Eksekutif, dan Mobil Listrik terawat." />
  <meta property="og:url" content="https://GANTI_DENGAN_DOMAIN_FINAL/" />
  <meta property="og:image" content="https://GANTI_DENGAN_DOMAIN_FINAL/assets/images/am-01-hero-suv.jpg" />
  <meta property="og:locale" content="id_ID" />
```
KODE PENGGANTI:
```html
<meta property="og:type" content="website" />
  <meta property="og:site_name" content="NAMA_BRAND_FINAL" />
  <meta property="og:title" content="GANTI_DENGAN_JUDUL_OG_HOME" />
  <meta property="og:description" content="GANTI_DENGAN_DESKRIPSI_OG_HOME" />
  <meta property="og:url" content="https://DOMAIN_FINAL_ANDA.COM/" />
  <meta property="og:image" content="https://DOMAIN_FINAL_ANDA.COM/assets/images/GANTI_GAMBAR.jpg" />
  <meta property="og:locale" content="id_ID" />
```
Yang diubah: Perbarui nama brand, judul, deskripsi, URL halaman, dan URL publik gambar OG.

**F. Twitter / X Card** — File: `index.html` | Cari dengan Ctrl+F: `name="twitter:card"`

KODE SAAT INI:
```html
<meta name="twitter:card" content="summary_large_image" />
  <meta name="twitter:title" content="Arah Mobility — Rental Mobil Modern Harian, Mingguan &amp; Korporat" />
  <meta name="twitter:description" content="Sewa mobil pilihan lepas kunci atau dengan pengemudi di Jakarta &amp; sekitarnya. Armada SUV, MPV, Sedan Eksekutif, dan Mobil Listrik terawat." />
  <meta name="twitter:image" content="https://GANTI_DENGAN_DOMAIN_FINAL/assets/images/am-01-hero-suv.jpg" />
```
KODE PENGGANTI:
```html
<meta name="twitter:card" content="summary_large_image" />
  <meta name="twitter:title" content="GANTI_DENGAN_JUDUL_TWITTER_HOME" />
  <meta name="twitter:description" content="GANTI_DENGAN_DESKRIPSI_TWITTER_HOME" />
  <meta name="twitter:image" content="https://DOMAIN_FINAL_ANDA.COM/assets/images/GANTI_GAMBAR.jpg" />
```
Yang diubah: Sesuaikan judul, deskripsi, dan URL gambar preview.

**G. Heading Utama (<h1>)** — File: `index.html` | Cari dengan Ctrl+F: `<h1`

KODE SAAT INI:
```html
<h1 class="display-title" data-i18n="home.heroTitle">Armada mobil pilihan untuk setiap arah perjalanan Anda.</h1>
```
KODE PENGGANTI:
```html
<h1 class="display-title" data-i18n="home.heroTitle">GANTI_DENGAN_HEADING_UTAMA</h1>
```
Yang diubah: Ganti teks di dalam tag `<h1>`; pertahankan tepat satu `<h1>` per halaman.

**H. Gambar Utama & Alt Text** — File: `index.html` | Cari dengan Ctrl+F: `<img src=`

KODE SAAT INI:
```html
<img src="assets/images/am-01-hero-suv.jpg" width="1600" height="900" loading="eager" data-i18n-alt="alt.suv" alt="SUV eksekutif hijau hutan tua Arah Mobility terparkir di depan paviliun beton batu kapur saat sore hari" />
```
KODE PENGGANTI:
```html
<img src="assets/images/am-01-hero-suv.jpg" width="1600" height="900" loading="eager" data-i18n-alt="GANTI_DENGAN_ALT_GAMBAR_AKURAT" alt="GANTI_DENGAN_ALT_GAMBAR_AKURAT" />
```
Yang diubah: Ganti atribut `alt` (dan kunci `data-i18n-alt` di `assets/js/translations.js`).

**I. Structured Data / JSON-LD** — File: `index.html` | Cari dengan Ctrl+F: `application/ld+json`

KODE SAAT INI:
```html
<script type="application/ld+json">
  {
    "@context": "https://schema.org",
    "@type": "AutoRental",
    "name": "Arah Mobility",
    "url": "https://GANTI_DENGAN_DOMAIN_FINAL/",
    "logo": "https://GANTI_DENGAN_DOMAIN_FINAL/favicon.svg",
    "description": "Layanan rental mobil khusus armada roda empat lepas kunci dan dengan pengemudi di Jakarta.",
    "address": {
      "@type": "PostalAddress",
      "streetAddress": "Jl. Panglima Polim Raya No. 88 (Alamat Contoh Demo)",
      "addressLocality": "Jakarta Selatan",
      "postalCode": "12160",
      "addressCountry": "ID"
    },
    "telephone": "+62-813-9876-5432"
  }
  </script>
```
KODE PENGGANTI:
```html
<script type="application/ld+json">
  {
    "@context": "https://schema.org",
    "@type": "AutoRental",
    "name": "NAMA_BRAND_FINAL",
    "url": "https://DOMAIN_FINAL_ANDA.COM/",
    "logo": "https://DOMAIN_FINAL_ANDA.COM/favicon.svg",
    "description": "Layanan rental mobil khusus armada roda empat lepas kunci dan dengan pengemudi di Jakarta.",
    "address": {
      "@type": "PostalAddress",
      "streetAddress": "Jl. Panglima Polim Raya No. 88 (Alamat Contoh Demo)",
      "addressLocality": "Jakarta Selatan",
      "postalCode": "12160",
      "addressCountry": "ID"
    },
    "telephone": "+62-813-9876-5432"
  }
  </script>
```
Yang diubah: Sesuaikan seluruh nilai JSON-LD dengan identitas dan alamat asli perusahaan.

**J. Favicon** — File: `index.html` | Cari dengan Ctrl+F: `rel="icon"`

KODE SAAT INI:
```html
<link rel="icon" type="image/svg+xml" href="favicon.svg" />
```
KODE PENGGANTI:
```html
<link rel="icon" type="image/svg+xml" href="favicon.svg" />
```
Yang diubah: Pertahankan `favicon.svg` atau ganti `type`/`href` bila memakai PNG.

**K. Breadcrumb** — File: `index.html`: **TIDAK DIGUNAKAN** pada halaman Beranda.

### 7A.2. Halaman 02: Tentang Rental (`pages/tentang-rental.html`)

**A. Title Tag** — File: `pages/tentang-rental.html` | Cari dengan Ctrl+F: `<title>`

KODE SAAT INI:
```html
<title>Tentang Rental — Arah Mobility</title>
```
KODE PENGGANTI:
```html
<title>GANTI_DENGAN_JUDUL_UNIK_TENTANG — NAMA_BRAND_FINAL</title>
```
Yang diubah: Ganti teks judul (dan `seo.tentang.title` di `assets/js/translations.js`).

**B. Meta Description** — File: `pages/tentang-rental.html` | Cari dengan Ctrl+F: `name="description"`

KODE SAAT INI:
```html
<meta name="description" content="Profil operasional, pengalaman armada roda empat, komitmen kebersihan kabin, dan standar layanan Arah Mobility." />
```
KODE PENGGANTI:
```html
<meta name="description" content="GANTI_DENGAN_DESKRIPSI_UNIK_TENTANG" />
```
Yang diubah: Ganti nilai `content` (dan `seo.tentang.desc` di `assets/js/translations.js`).

**C. Canonical URL** — File: `pages/tentang-rental.html` | Cari dengan Ctrl+F: `rel="canonical"`

KODE SAAT INI:
```html
<link rel="canonical" href="https://GANTI_DENGAN_DOMAIN_FINAL/pages/tentang-rental.html" />
```
KODE PENGGANTI:
```html
<link rel="canonical" href="https://DOMAIN_FINAL_ANDA.COM/pages/tentang-rental.html" />
```
Yang diubah: Ganti `GANTI_DENGAN_DOMAIN_FINAL` dengan domain HTTPS produksi.

**D. Meta Robots** — File: `pages/tentang-rental.html` | Cari dengan Ctrl+F: `name="robots"`

KODE SAAT INI:
```html
<meta name="robots" content="index, follow" />
```
KODE PENGGANTI:
```html
<meta name="robots" content="index, follow" />
```
Yang diubah: Pertahankan untuk halaman publik yang ingin diindeks.

**E. Open Graph** — File: `pages/tentang-rental.html` | Cari dengan Ctrl+F: `property="og:type"`

KODE SAAT INI:
```html
<meta property="og:type" content="website" />
  <meta property="og:site_name" content="Arah Mobility" />
  <meta property="og:title" content="Tentang Rental — Arah Mobility" />
  <meta property="og:description" content="Profil operasional, pengalaman armada roda empat, komitmen kebersihan kabin, dan standar layanan Arah Mobility." />
  <meta property="og:url" content="https://GANTI_DENGAN_DOMAIN_FINAL/pages/tentang-rental.html" />
  <meta property="og:image" content="https://GANTI_DENGAN_DOMAIN_FINAL/assets/images/am-06-chauffeur-handover.jpg" />
  <meta property="og:locale" content="id_ID" />
```
KODE PENGGANTI:
```html
<meta property="og:type" content="website" />
  <meta property="og:site_name" content="NAMA_BRAND_FINAL" />
  <meta property="og:title" content="GANTI_DENGAN_JUDUL_OG_TENTANG" />
  <meta property="og:description" content="GANTI_DENGAN_DESKRIPSI_OG_TENTANG" />
  <meta property="og:url" content="https://DOMAIN_FINAL_ANDA.COM/pages/tentang-rental.html" />
  <meta property="og:image" content="https://DOMAIN_FINAL_ANDA.COM/assets/images/GANTI_GAMBAR.jpg" />
  <meta property="og:locale" content="id_ID" />
```
Yang diubah: Perbarui nama brand, judul, deskripsi, URL halaman, dan URL publik gambar OG.

**F. Twitter / X Card** — File: `pages/tentang-rental.html` | Cari dengan Ctrl+F: `name="twitter:card"`

KODE SAAT INI:
```html
<meta name="twitter:card" content="summary_large_image" />
  <meta name="twitter:title" content="Tentang Rental — Arah Mobility" />
  <meta name="twitter:description" content="Profil operasional, pengalaman armada roda empat, komitmen kebersihan kabin, dan standar layanan Arah Mobility." />
  <meta name="twitter:image" content="https://GANTI_DENGAN_DOMAIN_FINAL/assets/images/am-06-chauffeur-handover.jpg" />
```
KODE PENGGANTI:
```html
<meta name="twitter:card" content="summary_large_image" />
  <meta name="twitter:title" content="GANTI_DENGAN_JUDUL_TWITTER_TENTANG" />
  <meta name="twitter:description" content="GANTI_DENGAN_DESKRIPSI_TWITTER_TENTANG" />
  <meta name="twitter:image" content="https://DOMAIN_FINAL_ANDA.COM/assets/images/GANTI_GAMBAR.jpg" />
```
Yang diubah: Sesuaikan judul, deskripsi, dan URL gambar preview.

**G. Heading Utama (<h1>)** — File: `pages/tentang-rental.html` | Cari dengan Ctrl+F: `<h1`

KODE SAAT INI:
```html
<h1 class="page-title" data-i18n="tentang.title">Mobilitas roda empat yang terukur, bersih, dan tepat jadwal.</h1>
```
KODE PENGGANTI:
```html
<h1 class="page-title" data-i18n="tentang.title">GANTI_DENGAN_HEADING_UTAMA</h1>
```
Yang diubah: Ganti teks di dalam tag `<h1>`; pertahankan tepat satu `<h1>` per halaman.

**H. Gambar Utama & Alt Text** — File: `pages/tentang-rental.html` | Cari dengan Ctrl+F: `<img src=`

KODE SAAT INI:
```html
<img src="../assets/images/am-06-chauffeur-handover.jpg" width="1200" height="900" loading="lazy" data-i18n-alt="alt.chauffeur" alt="Pengemudi profesional berseragam jas hijau tua menyerahkan kunci mobil di depan lobi hotel modern" />
```
KODE PENGGANTI:
```html
<img src="../assets/images/am-06-chauffeur-handover.jpg" width="1200" height="900" loading="lazy" data-i18n-alt="GANTI_DENGAN_ALT_GAMBAR_AKURAT" alt="GANTI_DENGAN_ALT_GAMBAR_AKURAT" />
```
Yang diubah: Ganti atribut `alt` (dan kunci `data-i18n-alt` di `assets/js/translations.js`).

**I. Structured Data / JSON-LD** — File: `pages/tentang-rental.html` | Cari dengan Ctrl+F: `application/ld+json`

KODE SAAT INI:
```html
<script type="application/ld+json">
  {"@context":"https://schema.org","@type":"AboutPage","name":"Tentang Rental — Arah Mobility","url":"https://GANTI_DENGAN_DOMAIN_FINAL/pages/tentang-rental.html"}
  </script>
```
KODE PENGGANTI:
```html
<script type="application/ld+json">
  {"@context":"https://schema.org","@type":"AboutPage","name":"Tentang Rental — NAMA_BRAND_FINAL","url":"https://DOMAIN_FINAL_ANDA.COM/pages/tentang-rental.html"}
  </script>
```
Yang diubah: Sesuaikan seluruh nilai JSON-LD dengan identitas dan alamat asli perusahaan.

**J. Favicon** — File: `pages/tentang-rental.html` | Cari dengan Ctrl+F: `rel="icon"`

KODE SAAT INI:
```html
<link rel="icon" type="image/svg+xml" href="../favicon.svg" />
```
KODE PENGGANTI:
```html
<link rel="icon" type="image/svg+xml" href="../favicon.svg" />
```
Yang diubah: Pertahankan `favicon.svg` atau ganti `type`/`href` bila memakai PNG.

**K. Breadcrumb** — File: `pages/tentang-rental.html` | Cari dengan Ctrl+F: `class="breadcrumb"`

KODE SAAT INI:
```html
<nav class="breadcrumb" aria-label="Breadcrumb">
          <a href="../index.html" data-i18n="common.home">Beranda</a>
          <span aria-hidden="true">/</span>
          <span data-i18n="nav.p02">Tentang Rental</span>
        </nav>
```
KODE PENGGANTI:
```html
<nav class="breadcrumb" aria-label="Breadcrumb">
          <a href="../index.html" data-i18n="common.home">Beranda</a>
          <span aria-hidden="true">/</span>
          <span data-i18n="nav.p02">Tentang Rental</span>
        </nav>
```
Yang diubah: sesuaikan `href` hanya bila nama file berubah.

### 7A.3. Halaman 03: Katalog Mobil (`pages/katalog-mobil.html`)

**A. Title Tag** — File: `pages/katalog-mobil.html` | Cari dengan Ctrl+F: `<title>`

KODE SAAT INI:
```html
<title>Katalog Mobil — Arah Mobility</title>
```
KODE PENGGANTI:
```html
<title>GANTI_DENGAN_JUDUL_UNIK_KATALOG — NAMA_BRAND_FINAL</title>
```
Yang diubah: Ganti teks judul (dan `seo.katalog.title` di `assets/js/translations.js`).

**B. Meta Description** — File: `pages/katalog-mobil.html` | Cari dengan Ctrl+F: `name="description"`

KODE SAAT INI:
```html
<meta name="description" content="Pilih unit sewa mobil terbaik: City &amp; EV, Sedan Eksekutif, MPV Keluarga, dan SUV Premium lengkap dengan tarif ilustrasi." />
```
KODE PENGGANTI:
```html
<meta name="description" content="GANTI_DENGAN_DESKRIPSI_UNIK_KATALOG" />
```
Yang diubah: Ganti nilai `content` (dan `seo.katalog.desc` di `assets/js/translations.js`).

**C. Canonical URL** — File: `pages/katalog-mobil.html` | Cari dengan Ctrl+F: `rel="canonical"`

KODE SAAT INI:
```html
<link rel="canonical" href="https://GANTI_DENGAN_DOMAIN_FINAL/pages/katalog-mobil.html" />
```
KODE PENGGANTI:
```html
<link rel="canonical" href="https://DOMAIN_FINAL_ANDA.COM/pages/katalog-mobil.html" />
```
Yang diubah: Ganti `GANTI_DENGAN_DOMAIN_FINAL` dengan domain HTTPS produksi.

**D. Meta Robots** — File: `pages/katalog-mobil.html` | Cari dengan Ctrl+F: `name="robots"`

KODE SAAT INI:
```html
<meta name="robots" content="index, follow" />
```
KODE PENGGANTI:
```html
<meta name="robots" content="index, follow" />
```
Yang diubah: Pertahankan untuk halaman publik yang ingin diindeks.

**E. Open Graph** — File: `pages/katalog-mobil.html` | Cari dengan Ctrl+F: `property="og:type"`

KODE SAAT INI:
```html
<meta property="og:type" content="website" />
  <meta property="og:site_name" content="Arah Mobility" />
  <meta property="og:title" content="Katalog Mobil — Arah Mobility" />
  <meta property="og:description" content="Pilih unit sewa mobil terbaik: City &amp; EV, Sedan Eksekutif, MPV Keluarga, dan SUV Premium lengkap dengan tarif ilustrasi." />
  <meta property="og:url" content="https://GANTI_DENGAN_DOMAIN_FINAL/pages/katalog-mobil.html" />
  <meta property="og:image" content="https://GANTI_DENGAN_DOMAIN_FINAL/assets/images/am-03-sedan-executive.jpg" />
  <meta property="og:locale" content="id_ID" />
```
KODE PENGGANTI:
```html
<meta property="og:type" content="website" />
  <meta property="og:site_name" content="NAMA_BRAND_FINAL" />
  <meta property="og:title" content="GANTI_DENGAN_JUDUL_OG_KATALOG" />
  <meta property="og:description" content="GANTI_DENGAN_DESKRIPSI_OG_KATALOG" />
  <meta property="og:url" content="https://DOMAIN_FINAL_ANDA.COM/pages/katalog-mobil.html" />
  <meta property="og:image" content="https://DOMAIN_FINAL_ANDA.COM/assets/images/GANTI_GAMBAR.jpg" />
  <meta property="og:locale" content="id_ID" />
```
Yang diubah: Perbarui nama brand, judul, deskripsi, URL halaman, dan URL publik gambar OG.

**F. Twitter / X Card** — File: `pages/katalog-mobil.html` | Cari dengan Ctrl+F: `name="twitter:card"`

KODE SAAT INI:
```html
<meta name="twitter:card" content="summary_large_image" />
  <meta name="twitter:title" content="Katalog Mobil — Arah Mobility" />
  <meta name="twitter:description" content="Pilih unit sewa mobil terbaik: City &amp; EV, Sedan Eksekutif, MPV Keluarga, dan SUV Premium lengkap dengan tarif ilustrasi." />
  <meta name="twitter:image" content="https://GANTI_DENGAN_DOMAIN_FINAL/assets/images/am-03-sedan-executive.jpg" />
```
KODE PENGGANTI:
```html
<meta name="twitter:card" content="summary_large_image" />
  <meta name="twitter:title" content="GANTI_DENGAN_JUDUL_TWITTER_KATALOG" />
  <meta name="twitter:description" content="GANTI_DENGAN_DESKRIPSI_TWITTER_KATALOG" />
  <meta name="twitter:image" content="https://DOMAIN_FINAL_ANDA.COM/assets/images/GANTI_GAMBAR.jpg" />
```
Yang diubah: Sesuaikan judul, deskripsi, dan URL gambar preview.

**G. Heading Utama (<h1>)** — File: `pages/katalog-mobil.html` | Cari dengan Ctrl+F: `<h1`

KODE SAAT INI:
```html
<h1 class="page-title" data-i18n="katalog.title">Pilihan lengkap armada roda empat sesuai kebutuhan Anda.</h1>
```
KODE PENGGANTI:
```html
<h1 class="page-title" data-i18n="katalog.title">GANTI_DENGAN_HEADING_UTAMA</h1>
```
Yang diubah: Ganti teks di dalam tag `<h1>`; pertahankan tepat satu `<h1>` per halaman.

**H. Gambar Utama & Alt Text** — File: `pages/katalog-mobil.html` | Cari dengan Ctrl+F: `<img src=`

KODE SAAT INI:
```html
<img src="../assets/images/am-01-hero-suv.jpg" width="1200" height="800" loading="lazy" data-i18n-alt="alt.suv" alt="SUV eksekutif hijau hutan tua Arah Mobility" />
```
KODE PENGGANTI:
```html
<img src="../assets/images/am-01-hero-suv.jpg" width="1200" height="800" loading="lazy" data-i18n-alt="GANTI_DENGAN_ALT_GAMBAR_AKURAT" alt="GANTI_DENGAN_ALT_GAMBAR_AKURAT" />
```
Yang diubah: Ganti atribut `alt` (dan kunci `data-i18n-alt` di `assets/js/translations.js`).

**I. Structured Data / JSON-LD** — File: `pages/katalog-mobil.html` | Cari dengan Ctrl+F: `application/ld+json`

KODE SAAT INI:
```html
<script type="application/ld+json">
  {"@context":"https://schema.org","@type":"CollectionPage","name":"Katalog Mobil — Arah Mobility","url":"https://GANTI_DENGAN_DOMAIN_FINAL/pages/katalog-mobil.html"}
  </script>
```
KODE PENGGANTI:
```html
<script type="application/ld+json">
  {"@context":"https://schema.org","@type":"CollectionPage","name":"Katalog Mobil — NAMA_BRAND_FINAL","url":"https://DOMAIN_FINAL_ANDA.COM/pages/katalog-mobil.html"}
  </script>
```
Yang diubah: Sesuaikan seluruh nilai JSON-LD dengan identitas dan alamat asli perusahaan.

**J. Favicon** — File: `pages/katalog-mobil.html` | Cari dengan Ctrl+F: `rel="icon"`

KODE SAAT INI:
```html
<link rel="icon" type="image/svg+xml" href="../favicon.svg" />
```
KODE PENGGANTI:
```html
<link rel="icon" type="image/svg+xml" href="../favicon.svg" />
```
Yang diubah: Pertahankan `favicon.svg` atau ganti `type`/`href` bila memakai PNG.

**K. Breadcrumb** — File: `pages/katalog-mobil.html` | Cari dengan Ctrl+F: `class="breadcrumb"`

KODE SAAT INI:
```html
<nav class="breadcrumb" aria-label="Breadcrumb">
          <a href="../index.html" data-i18n="common.home">Beranda</a>
          <span aria-hidden="true">/</span>
          <span data-i18n="nav.p03">Katalog Mobil</span>
        </nav>
```
KODE PENGGANTI:
```html
<nav class="breadcrumb" aria-label="Breadcrumb">
          <a href="../index.html" data-i18n="common.home">Beranda</a>
          <span aria-hidden="true">/</span>
          <span data-i18n="nav.p03">Katalog Mobil</span>
        </nav>
```
Yang diubah: sesuaikan `href` hanya bila nama file berubah.

### 7A.4. Halaman 04: Detail Mobil (`pages/detail-mobil.html`)

**A. Title Tag** — File: `pages/detail-mobil.html` | Cari dengan Ctrl+F: `<title>`

KODE SAAT INI:
```html
<title>Detail Mobil — Arah Mobility</title>
```
KODE PENGGANTI:
```html
<title>GANTI_DENGAN_JUDUL_UNIK_DETAIL — NAMA_BRAND_FINAL</title>
```
Yang diubah: Ganti teks judul (dan `seo.detail.title` di `assets/js/translations.js`).

**B. Meta Description** — File: `pages/detail-mobil.html` | Cari dengan Ctrl+F: `name="description"`

KODE SAAT INI:
```html
<meta name="description" content="Lihat spesifikasi lengkap, interior kabin, fitur kenyamanan, transmisi otomatis, dan ketentuan konfirmasi unit." />
```
KODE PENGGANTI:
```html
<meta name="description" content="GANTI_DENGAN_DESKRIPSI_UNIK_DETAIL" />
```
Yang diubah: Ganti nilai `content` (dan `seo.detail.desc` di `assets/js/translations.js`).

**C. Canonical URL** — File: `pages/detail-mobil.html` | Cari dengan Ctrl+F: `rel="canonical"`

KODE SAAT INI:
```html
<link rel="canonical" href="https://GANTI_DENGAN_DOMAIN_FINAL/pages/detail-mobil.html" />
```
KODE PENGGANTI:
```html
<link rel="canonical" href="https://DOMAIN_FINAL_ANDA.COM/pages/detail-mobil.html" />
```
Yang diubah: Ganti `GANTI_DENGAN_DOMAIN_FINAL` dengan domain HTTPS produksi.

**D. Meta Robots** — File: `pages/detail-mobil.html` | Cari dengan Ctrl+F: `name="robots"`

KODE SAAT INI:
```html
<meta name="robots" content="index, follow" />
```
KODE PENGGANTI:
```html
<meta name="robots" content="index, follow" />
```
Yang diubah: Pertahankan untuk halaman publik yang ingin diindeks.

**E. Open Graph** — File: `pages/detail-mobil.html` | Cari dengan Ctrl+F: `property="og:type"`

KODE SAAT INI:
```html
<meta property="og:type" content="website" />
  <meta property="og:site_name" content="Arah Mobility" />
  <meta property="og:title" content="Detail Mobil — Arah Mobility" />
  <meta property="og:description" content="Lihat spesifikasi lengkap, interior kabin, fitur kenyamanan, transmisi otomatis, dan ketentuan konfirmasi unit." />
  <meta property="og:url" content="https://GANTI_DENGAN_DOMAIN_FINAL/pages/detail-mobil.html" />
  <meta property="og:image" content="https://GANTI_DENGAN_DOMAIN_FINAL/assets/images/am-02-interior-cabin.jpg" />
  <meta property="og:locale" content="id_ID" />
```
KODE PENGGANTI:
```html
<meta property="og:type" content="website" />
  <meta property="og:site_name" content="NAMA_BRAND_FINAL" />
  <meta property="og:title" content="GANTI_DENGAN_JUDUL_OG_DETAIL" />
  <meta property="og:description" content="GANTI_DENGAN_DESKRIPSI_OG_DETAIL" />
  <meta property="og:url" content="https://DOMAIN_FINAL_ANDA.COM/pages/detail-mobil.html" />
  <meta property="og:image" content="https://DOMAIN_FINAL_ANDA.COM/assets/images/GANTI_GAMBAR.jpg" />
  <meta property="og:locale" content="id_ID" />
```
Yang diubah: Perbarui nama brand, judul, deskripsi, URL halaman, dan URL publik gambar OG.

**F. Twitter / X Card** — File: `pages/detail-mobil.html` | Cari dengan Ctrl+F: `name="twitter:card"`

KODE SAAT INI:
```html
<meta name="twitter:card" content="summary_large_image" />
  <meta name="twitter:title" content="Detail Mobil — Arah Mobility" />
  <meta name="twitter:description" content="Lihat spesifikasi lengkap, interior kabin, fitur kenyamanan, transmisi otomatis, dan ketentuan konfirmasi unit." />
  <meta name="twitter:image" content="https://GANTI_DENGAN_DOMAIN_FINAL/assets/images/am-02-interior-cabin.jpg" />
```
KODE PENGGANTI:
```html
<meta name="twitter:card" content="summary_large_image" />
  <meta name="twitter:title" content="GANTI_DENGAN_JUDUL_TWITTER_DETAIL" />
  <meta name="twitter:description" content="GANTI_DENGAN_DESKRIPSI_TWITTER_DETAIL" />
  <meta name="twitter:image" content="https://DOMAIN_FINAL_ANDA.COM/assets/images/GANTI_GAMBAR.jpg" />
```
Yang diubah: Sesuaikan judul, deskripsi, dan URL gambar preview.

**G. Heading Utama (<h1>)** — File: `pages/detail-mobil.html` | Cari dengan Ctrl+F: `<h1`

KODE SAAT INI:
```html
<h1 class="page-title" data-i18n="detail.title">Emerald Touring SUV — Flagship perjalanan jarak dekat &amp; luar kota.</h1>
```
KODE PENGGANTI:
```html
<h1 class="page-title" data-i18n="detail.title">GANTI_DENGAN_HEADING_UTAMA</h1>
```
Yang diubah: Ganti teks di dalam tag `<h1>`; pertahankan tepat satu `<h1>` per halaman.

**H. Gambar Utama & Alt Text** — File: `pages/detail-mobil.html` | Cari dengan Ctrl+F: `<img src=`

KODE SAAT INI:
```html
<img src="../assets/images/am-01-hero-suv.jpg" width="1200" height="800" loading="lazy" data-i18n-alt="alt.suv" alt="SUV eksekutif hijau hutan tua" />
```
KODE PENGGANTI:
```html
<img src="../assets/images/am-01-hero-suv.jpg" width="1200" height="800" loading="lazy" data-i18n-alt="GANTI_DENGAN_ALT_GAMBAR_AKURAT" alt="GANTI_DENGAN_ALT_GAMBAR_AKURAT" />
```
Yang diubah: Ganti atribut `alt` (dan kunci `data-i18n-alt` di `assets/js/translations.js`).

**I. Structured Data / JSON-LD** — File: `pages/detail-mobil.html` | Cari dengan Ctrl+F: `application/ld+json`

KODE SAAT INI:
```html
<script type="application/ld+json">
  {"@context":"https://schema.org","@type":"Product","name":"Emerald Touring SUV — Arah Mobility","description":"SUV eksekutif sewa harian, mingguan, dan bulanan."}
  </script>
```
KODE PENGGANTI:
```html
<script type="application/ld+json">
  {"@context":"https://schema.org","@type":"Product","name":"Emerald Touring SUV — NAMA_BRAND_FINAL","description":"SUV eksekutif sewa harian, mingguan, dan bulanan."}
  </script>
```
Yang diubah: Sesuaikan seluruh nilai JSON-LD dengan identitas dan alamat asli perusahaan.

**J. Favicon** — File: `pages/detail-mobil.html` | Cari dengan Ctrl+F: `rel="icon"`

KODE SAAT INI:
```html
<link rel="icon" type="image/svg+xml" href="../favicon.svg" />
```
KODE PENGGANTI:
```html
<link rel="icon" type="image/svg+xml" href="../favicon.svg" />
```
Yang diubah: Pertahankan `favicon.svg` atau ganti `type`/`href` bila memakai PNG.

**K. Breadcrumb** — File: `pages/detail-mobil.html` | Cari dengan Ctrl+F: `class="breadcrumb"`

KODE SAAT INI:
```html
<nav class="breadcrumb" aria-label="Breadcrumb">
          <a href="../index.html" data-i18n="common.home">Beranda</a>
          <span aria-hidden="true">/</span>
          <span data-i18n="nav.p04">Detail Mobil</span>
        </nav>
```
KODE PENGGANTI:
```html
<nav class="breadcrumb" aria-label="Breadcrumb">
          <a href="../index.html" data-i18n="common.home">Beranda</a>
          <span aria-hidden="true">/</span>
          <span data-i18n="nav.p04">Detail Mobil</span>
        </nav>
```
Yang diubah: sesuaikan `href` hanya bila nama file berubah.

### 7A.5. Halaman 05: Paket Sewa (`pages/paket-sewa.html`)

**A. Title Tag** — File: `pages/paket-sewa.html` | Cari dengan Ctrl+F: `<title>`

KODE SAAT INI:
```html
<title>Paket Sewa — Arah Mobility</title>
```
KODE PENGGANTI:
```html
<title>GANTI_DENGAN_JUDUL_UNIK_PAKET — NAMA_BRAND_FINAL</title>
```
Yang diubah: Ganti teks judul (dan `seo.paket.title` di `assets/js/translations.js`).

**B. Meta Description** — File: `pages/paket-sewa.html` | Cari dengan Ctrl+F: `name="description"`

KODE SAAT INI:
```html
<meta name="description" content="Bandingkan paket sewa mobil harian, mingguan, dan bulanan korporat lengkap dengan skema lepas kunci atau dengan pengemudi." />
```
KODE PENGGANTI:
```html
<meta name="description" content="GANTI_DENGAN_DESKRIPSI_UNIK_PAKET" />
```
Yang diubah: Ganti nilai `content` (dan `seo.paket.desc` di `assets/js/translations.js`).

**C. Canonical URL** — File: `pages/paket-sewa.html` | Cari dengan Ctrl+F: `rel="canonical"`

KODE SAAT INI:
```html
<link rel="canonical" href="https://GANTI_DENGAN_DOMAIN_FINAL/pages/paket-sewa.html" />
```
KODE PENGGANTI:
```html
<link rel="canonical" href="https://DOMAIN_FINAL_ANDA.COM/pages/paket-sewa.html" />
```
Yang diubah: Ganti `GANTI_DENGAN_DOMAIN_FINAL` dengan domain HTTPS produksi.

**D. Meta Robots** — File: `pages/paket-sewa.html` | Cari dengan Ctrl+F: `name="robots"`

KODE SAAT INI:
```html
<meta name="robots" content="index, follow" />
```
KODE PENGGANTI:
```html
<meta name="robots" content="index, follow" />
```
Yang diubah: Pertahankan untuk halaman publik yang ingin diindeks.

**E. Open Graph** — File: `pages/paket-sewa.html` | Cari dengan Ctrl+F: `property="og:type"`

KODE SAAT INI:
```html
<meta property="og:type" content="website" />
  <meta property="og:site_name" content="Arah Mobility" />
  <meta property="og:title" content="Paket Sewa — Arah Mobility" />
  <meta property="og:description" content="Bandingkan paket sewa mobil harian, mingguan, dan bulanan korporat lengkap dengan skema lepas kunci atau dengan pengemudi." />
  <meta property="og:url" content="https://GANTI_DENGAN_DOMAIN_FINAL/pages/paket-sewa.html" />
  <meta property="og:image" content="https://GANTI_DENGAN_DOMAIN_FINAL/assets/images/am-08-package-matrix.svg" />
  <meta property="og:locale" content="id_ID" />
```
KODE PENGGANTI:
```html
<meta property="og:type" content="website" />
  <meta property="og:site_name" content="NAMA_BRAND_FINAL" />
  <meta property="og:title" content="GANTI_DENGAN_JUDUL_OG_PAKET" />
  <meta property="og:description" content="GANTI_DENGAN_DESKRIPSI_OG_PAKET" />
  <meta property="og:url" content="https://DOMAIN_FINAL_ANDA.COM/pages/paket-sewa.html" />
  <meta property="og:image" content="https://DOMAIN_FINAL_ANDA.COM/assets/images/GANTI_GAMBAR.jpg" />
  <meta property="og:locale" content="id_ID" />
```
Yang diubah: Perbarui nama brand, judul, deskripsi, URL halaman, dan URL publik gambar OG.

**F. Twitter / X Card** — File: `pages/paket-sewa.html` | Cari dengan Ctrl+F: `name="twitter:card"`

KODE SAAT INI:
```html
<meta name="twitter:card" content="summary_large_image" />
  <meta name="twitter:title" content="Paket Sewa — Arah Mobility" />
  <meta name="twitter:description" content="Bandingkan paket sewa mobil harian, mingguan, dan bulanan korporat lengkap dengan skema lepas kunci atau dengan pengemudi." />
  <meta name="twitter:image" content="https://GANTI_DENGAN_DOMAIN_FINAL/assets/images/am-08-package-matrix.svg" />
```
KODE PENGGANTI:
```html
<meta name="twitter:card" content="summary_large_image" />
  <meta name="twitter:title" content="GANTI_DENGAN_JUDUL_TWITTER_PAKET" />
  <meta name="twitter:description" content="GANTI_DENGAN_DESKRIPSI_TWITTER_PAKET" />
  <meta name="twitter:image" content="https://DOMAIN_FINAL_ANDA.COM/assets/images/GANTI_GAMBAR.jpg" />
```
Yang diubah: Sesuaikan judul, deskripsi, dan URL gambar preview.

**G. Heading Utama (<h1>)** — File: `pages/paket-sewa.html` | Cari dengan Ctrl+F: `<h1`

KODE SAAT INI:
```html
<h1 class="page-title" data-i18n="paket.title">Pilihan durasi fleksibel untuk pribadi maupun perusahaan.</h1>
```
KODE PENGGANTI:
```html
<h1 class="page-title" data-i18n="paket.title">GANTI_DENGAN_HEADING_UTAMA</h1>
```
Yang diubah: Ganti teks di dalam tag `<h1>`; pertahankan tepat satu `<h1>` per halaman.

**H. Gambar Utama & Alt Text** — File: `pages/paket-sewa.html` | Cari dengan Ctrl+F: `<img src=`

KODE SAAT INI:
```html
<img src="../assets/images/am-08-package-matrix.svg" width="800" height="600" loading="lazy" data-i18n-alt="alt.plate08" alt="Diagram struktur paket durasi sewa mobil harian, mingguan, dan bulanan" />
```
KODE PENGGANTI:
```html
<img src="../assets/images/am-08-package-matrix.svg" width="800" height="600" loading="lazy" data-i18n-alt="GANTI_DENGAN_ALT_GAMBAR_AKURAT" alt="GANTI_DENGAN_ALT_GAMBAR_AKURAT" />
```
Yang diubah: Ganti atribut `alt` (dan kunci `data-i18n-alt` di `assets/js/translations.js`).

**I. Structured Data / JSON-LD** — File: `pages/paket-sewa.html` | Cari dengan Ctrl+F: `application/ld+json`

KODE SAAT INI:
```html
<script type="application/ld+json">
  {"@context":"https://schema.org","@type":"OfferCatalog","name":"Paket Sewa Mobil — Arah Mobility"}
  </script>
```
KODE PENGGANTI:
```html
<script type="application/ld+json">
  {"@context":"https://schema.org","@type":"OfferCatalog","name":"Paket Sewa Mobil — NAMA_BRAND_FINAL"}
  </script>
```
Yang diubah: Sesuaikan seluruh nilai JSON-LD dengan identitas dan alamat asli perusahaan.

**J. Favicon** — File: `pages/paket-sewa.html` | Cari dengan Ctrl+F: `rel="icon"`

KODE SAAT INI:
```html
<link rel="icon" type="image/svg+xml" href="../favicon.svg" />
```
KODE PENGGANTI:
```html
<link rel="icon" type="image/svg+xml" href="../favicon.svg" />
```
Yang diubah: Pertahankan `favicon.svg` atau ganti `type`/`href` bila memakai PNG.

**K. Breadcrumb** — File: `pages/paket-sewa.html` | Cari dengan Ctrl+F: `class="breadcrumb"`

KODE SAAT INI:
```html
<nav class="breadcrumb" aria-label="Breadcrumb">
          <a href="../index.html" data-i18n="common.home">Beranda</a>
          <span aria-hidden="true">/</span>
          <span data-i18n="nav.p05">Paket Sewa</span>
        </nav>
```
KODE PENGGANTI:
```html
<nav class="breadcrumb" aria-label="Breadcrumb">
          <a href="../index.html" data-i18n="common.home">Beranda</a>
          <span aria-hidden="true">/</span>
          <span data-i18n="nav.p05">Paket Sewa</span>
        </nav>
```
Yang diubah: sesuaikan `href` hanya bila nama file berubah.

### 7A.6. Halaman 06: Syarat Penyewaan (`pages/syarat-penyewaan.html`)

**A. Title Tag** — File: `pages/syarat-penyewaan.html` | Cari dengan Ctrl+F: `<title>`

KODE SAAT INI:
```html
<title>Syarat Penyewaan — Arah Mobility</title>
```
KODE PENGGANTI:
```html
<title>GANTI_DENGAN_JUDUL_UNIK_SYARAT — NAMA_BRAND_FINAL</title>
```
Yang diubah: Ganti teks judul (dan `seo.syarat.title` di `assets/js/translations.js`).

**B. Meta Description** — File: `pages/syarat-penyewaan.html` | Cari dengan Ctrl+F: `name="description"`

KODE SAAT INI:
```html
<meta name="description" content="Ketentuan dokumen KTP, SIM A, usia minimum penyewa, deposit jaminan, dan aturan penggunaan mobil." />
```
KODE PENGGANTI:
```html
<meta name="description" content="GANTI_DENGAN_DESKRIPSI_UNIK_SYARAT" />
```
Yang diubah: Ganti nilai `content` (dan `seo.syarat.desc` di `assets/js/translations.js`).

**C. Canonical URL** — File: `pages/syarat-penyewaan.html` | Cari dengan Ctrl+F: `rel="canonical"`

KODE SAAT INI:
```html
<link rel="canonical" href="https://GANTI_DENGAN_DOMAIN_FINAL/pages/syarat-penyewaan.html" />
```
KODE PENGGANTI:
```html
<link rel="canonical" href="https://DOMAIN_FINAL_ANDA.COM/pages/syarat-penyewaan.html" />
```
Yang diubah: Ganti `GANTI_DENGAN_DOMAIN_FINAL` dengan domain HTTPS produksi.

**D. Meta Robots** — File: `pages/syarat-penyewaan.html` | Cari dengan Ctrl+F: `name="robots"`

KODE SAAT INI:
```html
<meta name="robots" content="index, follow" />
```
KODE PENGGANTI:
```html
<meta name="robots" content="index, follow" />
```
Yang diubah: Pertahankan untuk halaman publik yang ingin diindeks.

**E. Open Graph** — File: `pages/syarat-penyewaan.html` | Cari dengan Ctrl+F: `property="og:type"`

KODE SAAT INI:
```html
<meta property="og:type" content="website" />
  <meta property="og:site_name" content="Arah Mobility" />
  <meta property="og:title" content="Syarat Penyewaan — Arah Mobility" />
  <meta property="og:description" content="Ketentuan dokumen KTP, SIM A, usia minimum penyewa, deposit jaminan, dan aturan penggunaan mobil." />
  <meta property="og:url" content="https://GANTI_DENGAN_DOMAIN_FINAL/pages/syarat-penyewaan.html" />
  <meta property="og:image" content="https://GANTI_DENGAN_DOMAIN_FINAL/assets/images/am-09-rental-terms.svg" />
  <meta property="og:locale" content="id_ID" />
```
KODE PENGGANTI:
```html
<meta property="og:type" content="website" />
  <meta property="og:site_name" content="NAMA_BRAND_FINAL" />
  <meta property="og:title" content="GANTI_DENGAN_JUDUL_OG_SYARAT" />
  <meta property="og:description" content="GANTI_DENGAN_DESKRIPSI_OG_SYARAT" />
  <meta property="og:url" content="https://DOMAIN_FINAL_ANDA.COM/pages/syarat-penyewaan.html" />
  <meta property="og:image" content="https://DOMAIN_FINAL_ANDA.COM/assets/images/GANTI_GAMBAR.jpg" />
  <meta property="og:locale" content="id_ID" />
```
Yang diubah: Perbarui nama brand, judul, deskripsi, URL halaman, dan URL publik gambar OG.

**F. Twitter / X Card** — File: `pages/syarat-penyewaan.html` | Cari dengan Ctrl+F: `name="twitter:card"`

KODE SAAT INI:
```html
<meta name="twitter:card" content="summary_large_image" />
  <meta name="twitter:title" content="Syarat Penyewaan — Arah Mobility" />
  <meta name="twitter:description" content="Ketentuan dokumen KTP, SIM A, usia minimum penyewa, deposit jaminan, dan aturan penggunaan mobil." />
  <meta name="twitter:image" content="https://GANTI_DENGAN_DOMAIN_FINAL/assets/images/am-09-rental-terms.svg" />
```
KODE PENGGANTI:
```html
<meta name="twitter:card" content="summary_large_image" />
  <meta name="twitter:title" content="GANTI_DENGAN_JUDUL_TWITTER_SYARAT" />
  <meta name="twitter:description" content="GANTI_DENGAN_DESKRIPSI_TWITTER_SYARAT" />
  <meta name="twitter:image" content="https://DOMAIN_FINAL_ANDA.COM/assets/images/GANTI_GAMBAR.jpg" />
```
Yang diubah: Sesuaikan judul, deskripsi, dan URL gambar preview.

**G. Heading Utama (<h1>)** — File: `pages/syarat-penyewaan.html` | Cari dengan Ctrl+F: `<h1`

KODE SAAT INI:
```html
<h1 class="page-title" data-i18n="syarat.title">Dokumen dan ketentuan jelas agar serah terima berlangsung cepat.</h1>
```
KODE PENGGANTI:
```html
<h1 class="page-title" data-i18n="syarat.title">GANTI_DENGAN_HEADING_UTAMA</h1>
```
Yang diubah: Ganti teks di dalam tag `<h1>`; pertahankan tepat satu `<h1>` per halaman.

**H. Gambar Utama & Alt Text** — File: `pages/syarat-penyewaan.html` | Cari dengan Ctrl+F: `<img src=`

KODE SAAT INI:
```html
<img src="../assets/images/am-09-rental-terms.svg" width="800" height="600" loading="lazy" data-i18n-alt="alt.plate09" alt="Ilustrasi daftar periksa verifikasi dokumen KTP, SIM A, usia minimum, dan deposit" />
```
KODE PENGGANTI:
```html
<img src="../assets/images/am-09-rental-terms.svg" width="800" height="600" loading="lazy" data-i18n-alt="GANTI_DENGAN_ALT_GAMBAR_AKURAT" alt="GANTI_DENGAN_ALT_GAMBAR_AKURAT" />
```
Yang diubah: Ganti atribut `alt` (dan kunci `data-i18n-alt` di `assets/js/translations.js`).

**I. Structured Data / JSON-LD** — File: `pages/syarat-penyewaan.html` | Cari dengan Ctrl+F: `application/ld+json`

KODE SAAT INI:
```html
<script type="application/ld+json">
  {"@context":"https://schema.org","@type":"WebPage","name":"Syarat Penyewaan — Arah Mobility"}
  </script>
```
KODE PENGGANTI:
```html
<script type="application/ld+json">
  {"@context":"https://schema.org","@type":"WebPage","name":"Syarat Penyewaan — NAMA_BRAND_FINAL"}
  </script>
```
Yang diubah: Sesuaikan seluruh nilai JSON-LD dengan identitas dan alamat asli perusahaan.

**J. Favicon** — File: `pages/syarat-penyewaan.html` | Cari dengan Ctrl+F: `rel="icon"`

KODE SAAT INI:
```html
<link rel="icon" type="image/svg+xml" href="../favicon.svg" />
```
KODE PENGGANTI:
```html
<link rel="icon" type="image/svg+xml" href="../favicon.svg" />
```
Yang diubah: Pertahankan `favicon.svg` atau ganti `type`/`href` bila memakai PNG.

**K. Breadcrumb** — File: `pages/syarat-penyewaan.html` | Cari dengan Ctrl+F: `class="breadcrumb"`

KODE SAAT INI:
```html
<nav class="breadcrumb" aria-label="Breadcrumb">
          <a href="../index.html" data-i18n="common.home">Beranda</a>
          <span aria-hidden="true">/</span>
          <span data-i18n="nav.p06">Syarat Penyewaan</span>
        </nav>
```
KODE PENGGANTI:
```html
<nav class="breadcrumb" aria-label="Breadcrumb">
          <a href="../index.html" data-i18n="common.home">Beranda</a>
          <span aria-hidden="true">/</span>
          <span data-i18n="nav.p06">Syarat Penyewaan</span>
        </nav>
```
Yang diubah: sesuaikan `href` hanya bila nama file berubah.

### 7A.7. Halaman 07: Layanan Antar-Jemput (`pages/antar-jemput.html`)

**A. Title Tag** — File: `pages/antar-jemput.html` | Cari dengan Ctrl+F: `<title>`

KODE SAAT INI:
```html
<title>Layanan Antar-Jemput — Arah Mobility</title>
```
KODE PENGGANTI:
```html
<title>GANTI_DENGAN_JUDUL_UNIK_ANTAR — NAMA_BRAND_FINAL</title>
```
Yang diubah: Ganti teks judul (dan `seo.antar.title` di `assets/js/translations.js`).

**B. Meta Description** — File: `pages/antar-jemput.html` | Cari dengan Ctrl+F: `name="description"`

KODE SAAT INI:
```html
<meta name="description" content="Layanan pengantaran dan penjemputan mobil ke Bandara Soekarno-Hatta, Halim, hotel, rumah, dan kantor." />
```
KODE PENGGANTI:
```html
<meta name="description" content="GANTI_DENGAN_DESKRIPSI_UNIK_ANTAR" />
```
Yang diubah: Ganti nilai `content` (dan `seo.antar.desc` di `assets/js/translations.js`).

**C. Canonical URL** — File: `pages/antar-jemput.html` | Cari dengan Ctrl+F: `rel="canonical"`

KODE SAAT INI:
```html
<link rel="canonical" href="https://GANTI_DENGAN_DOMAIN_FINAL/pages/antar-jemput.html" />
```
KODE PENGGANTI:
```html
<link rel="canonical" href="https://DOMAIN_FINAL_ANDA.COM/pages/antar-jemput.html" />
```
Yang diubah: Ganti `GANTI_DENGAN_DOMAIN_FINAL` dengan domain HTTPS produksi.

**D. Meta Robots** — File: `pages/antar-jemput.html` | Cari dengan Ctrl+F: `name="robots"`

KODE SAAT INI:
```html
<meta name="robots" content="index, follow" />
```
KODE PENGGANTI:
```html
<meta name="robots" content="index, follow" />
```
Yang diubah: Pertahankan untuk halaman publik yang ingin diindeks.

**E. Open Graph** — File: `pages/antar-jemput.html` | Cari dengan Ctrl+F: `property="og:type"`

KODE SAAT INI:
```html
<meta property="og:type" content="website" />
  <meta property="og:site_name" content="Arah Mobility" />
  <meta property="og:title" content="Layanan Antar-Jemput — Arah Mobility" />
  <meta property="og:description" content="Layanan pengantaran dan penjemputan mobil ke Bandara Soekarno-Hatta, Halim, hotel, rumah, dan kantor." />
  <meta property="og:url" content="https://GANTI_DENGAN_DOMAIN_FINAL/pages/antar-jemput.html" />
  <meta property="og:image" content="https://GANTI_DENGAN_DOMAIN_FINAL/assets/images/am-10-transfer-zones.svg" />
  <meta property="og:locale" content="id_ID" />
```
KODE PENGGANTI:
```html
<meta property="og:type" content="website" />
  <meta property="og:site_name" content="NAMA_BRAND_FINAL" />
  <meta property="og:title" content="GANTI_DENGAN_JUDUL_OG_ANTAR" />
  <meta property="og:description" content="GANTI_DENGAN_DESKRIPSI_OG_ANTAR" />
  <meta property="og:url" content="https://DOMAIN_FINAL_ANDA.COM/pages/antar-jemput.html" />
  <meta property="og:image" content="https://DOMAIN_FINAL_ANDA.COM/assets/images/GANTI_GAMBAR.jpg" />
  <meta property="og:locale" content="id_ID" />
```
Yang diubah: Perbarui nama brand, judul, deskripsi, URL halaman, dan URL publik gambar OG.

**F. Twitter / X Card** — File: `pages/antar-jemput.html` | Cari dengan Ctrl+F: `name="twitter:card"`

KODE SAAT INI:
```html
<meta name="twitter:card" content="summary_large_image" />
  <meta name="twitter:title" content="Layanan Antar-Jemput — Arah Mobility" />
  <meta name="twitter:description" content="Layanan pengantaran dan penjemputan mobil ke Bandara Soekarno-Hatta, Halim, hotel, rumah, dan kantor." />
  <meta name="twitter:image" content="https://GANTI_DENGAN_DOMAIN_FINAL/assets/images/am-10-transfer-zones.svg" />
```
KODE PENGGANTI:
```html
<meta name="twitter:card" content="summary_large_image" />
  <meta name="twitter:title" content="GANTI_DENGAN_JUDUL_TWITTER_ANTAR" />
  <meta name="twitter:description" content="GANTI_DENGAN_DESKRIPSI_TWITTER_ANTAR" />
  <meta name="twitter:image" content="https://DOMAIN_FINAL_ANDA.COM/assets/images/GANTI_GAMBAR.jpg" />
```
Yang diubah: Sesuaikan judul, deskripsi, dan URL gambar preview.

**G. Heading Utama (<h1>)** — File: `pages/antar-jemput.html` | Cari dengan Ctrl+F: `<h1`

KODE SAAT INI:
```html
<h1 class="page-title" data-i18n="antar.title">Mobil diantar ke lokasi Anda, siap digunakan saat tiba.</h1>
```
KODE PENGGANTI:
```html
<h1 class="page-title" data-i18n="antar.title">GANTI_DENGAN_HEADING_UTAMA</h1>
```
Yang diubah: Ganti teks di dalam tag `<h1>`; pertahankan tepat satu `<h1>` per halaman.

**H. Gambar Utama & Alt Text** — File: `pages/antar-jemput.html` | Cari dengan Ctrl+F: `<img src=`

KODE SAAT INI:
```html
<img src="../assets/images/am-10-transfer-zones.svg" width="800" height="600" loading="lazy" data-i18n-alt="alt.plate10" alt="Diagram zona pengantaran dan penjemputan mobil untuk pusat kota dan bandara" />
```
KODE PENGGANTI:
```html
<img src="../assets/images/am-10-transfer-zones.svg" width="800" height="600" loading="lazy" data-i18n-alt="GANTI_DENGAN_ALT_GAMBAR_AKURAT" alt="GANTI_DENGAN_ALT_GAMBAR_AKURAT" />
```
Yang diubah: Ganti atribut `alt` (dan kunci `data-i18n-alt` di `assets/js/translations.js`).

**I. Structured Data / JSON-LD** — File: `pages/antar-jemput.html` | Cari dengan Ctrl+F: `application/ld+json`

KODE SAAT INI:
```html
<script type="application/ld+json">
  {"@context":"https://schema.org","@type":"Service","name":"Layanan Antar-Jemput Mobil — Arah Mobility"}
  </script>
```
KODE PENGGANTI:
```html
<script type="application/ld+json">
  {"@context":"https://schema.org","@type":"Service","name":"Layanan Antar-Jemput Mobil — NAMA_BRAND_FINAL"}
  </script>
```
Yang diubah: Sesuaikan seluruh nilai JSON-LD dengan identitas dan alamat asli perusahaan.

**J. Favicon** — File: `pages/antar-jemput.html` | Cari dengan Ctrl+F: `rel="icon"`

KODE SAAT INI:
```html
<link rel="icon" type="image/svg+xml" href="../favicon.svg" />
```
KODE PENGGANTI:
```html
<link rel="icon" type="image/svg+xml" href="../favicon.svg" />
```
Yang diubah: Pertahankan `favicon.svg` atau ganti `type`/`href` bila memakai PNG.

**K. Breadcrumb** — File: `pages/antar-jemput.html` | Cari dengan Ctrl+F: `class="breadcrumb"`

KODE SAAT INI:
```html
<nav class="breadcrumb" aria-label="Breadcrumb">
          <a href="../index.html" data-i18n="common.home">Beranda</a>
          <span aria-hidden="true">/</span>
          <span data-i18n="nav.p07">Layanan Antar-Jemput</span>
        </nav>
```
KODE PENGGANTI:
```html
<nav class="breadcrumb" aria-label="Breadcrumb">
          <a href="../index.html" data-i18n="common.home">Beranda</a>
          <span aria-hidden="true">/</span>
          <span data-i18n="nav.p07">Layanan Antar-Jemput</span>
        </nav>
```
Yang diubah: sesuaikan `href` hanya bila nama file berubah.

### 7A.8. Halaman 08: Panduan Penyewaan (`pages/panduan-penyewaan.html`)

**A. Title Tag** — File: `pages/panduan-penyewaan.html` | Cari dengan Ctrl+F: `<title>`

KODE SAAT INI:
```html
<title>Panduan Penyewaan — Arah Mobility</title>
```
KODE PENGGANTI:
```html
<title>GANTI_DENGAN_JUDUL_UNIK_PANDUAN — NAMA_BRAND_FINAL</title>
```
Yang diubah: Ganti teks judul (dan `seo.panduan.title` di `assets/js/translations.js`).

**B. Meta Description** — File: `pages/panduan-penyewaan.html` | Cari dengan Ctrl+F: `name="description"`

KODE SAAT INI:
```html
<meta name="description" content="Lima langkah mudah pemesanan, konfirmasi ketersediaan, pembayaran, serah terima, dan pengembalian mobil." />
```
KODE PENGGANTI:
```html
<meta name="description" content="GANTI_DENGAN_DESKRIPSI_UNIK_PANDUAN" />
```
Yang diubah: Ganti nilai `content` (dan `seo.panduan.desc` di `assets/js/translations.js`).

**C. Canonical URL** — File: `pages/panduan-penyewaan.html` | Cari dengan Ctrl+F: `rel="canonical"`

KODE SAAT INI:
```html
<link rel="canonical" href="https://GANTI_DENGAN_DOMAIN_FINAL/pages/panduan-penyewaan.html" />
```
KODE PENGGANTI:
```html
<link rel="canonical" href="https://DOMAIN_FINAL_ANDA.COM/pages/panduan-penyewaan.html" />
```
Yang diubah: Ganti `GANTI_DENGAN_DOMAIN_FINAL` dengan domain HTTPS produksi.

**D. Meta Robots** — File: `pages/panduan-penyewaan.html` | Cari dengan Ctrl+F: `name="robots"`

KODE SAAT INI:
```html
<meta name="robots" content="index, follow" />
```
KODE PENGGANTI:
```html
<meta name="robots" content="index, follow" />
```
Yang diubah: Pertahankan untuk halaman publik yang ingin diindeks.

**E. Open Graph** — File: `pages/panduan-penyewaan.html` | Cari dengan Ctrl+F: `property="og:type"`

KODE SAAT INI:
```html
<meta property="og:type" content="website" />
  <meta property="og:site_name" content="Arah Mobility" />
  <meta property="og:title" content="Panduan Penyewaan — Arah Mobility" />
  <meta property="og:description" content="Lima langkah mudah pemesanan, konfirmasi ketersediaan, pembayaran, serah terima, dan pengembalian mobil." />
  <meta property="og:url" content="https://GANTI_DENGAN_DOMAIN_FINAL/pages/panduan-penyewaan.html" />
  <meta property="og:image" content="https://GANTI_DENGAN_DOMAIN_FINAL/assets/images/am-11-booking-timeline.svg" />
  <meta property="og:locale" content="id_ID" />
```
KODE PENGGANTI:
```html
<meta property="og:type" content="website" />
  <meta property="og:site_name" content="NAMA_BRAND_FINAL" />
  <meta property="og:title" content="GANTI_DENGAN_JUDUL_OG_PANDUAN" />
  <meta property="og:description" content="GANTI_DENGAN_DESKRIPSI_OG_PANDUAN" />
  <meta property="og:url" content="https://DOMAIN_FINAL_ANDA.COM/pages/panduan-penyewaan.html" />
  <meta property="og:image" content="https://DOMAIN_FINAL_ANDA.COM/assets/images/GANTI_GAMBAR.jpg" />
  <meta property="og:locale" content="id_ID" />
```
Yang diubah: Perbarui nama brand, judul, deskripsi, URL halaman, dan URL publik gambar OG.

**F. Twitter / X Card** — File: `pages/panduan-penyewaan.html` | Cari dengan Ctrl+F: `name="twitter:card"`

KODE SAAT INI:
```html
<meta name="twitter:card" content="summary_large_image" />
  <meta name="twitter:title" content="Panduan Penyewaan — Arah Mobility" />
  <meta name="twitter:description" content="Lima langkah mudah pemesanan, konfirmasi ketersediaan, pembayaran, serah terima, dan pengembalian mobil." />
  <meta name="twitter:image" content="https://GANTI_DENGAN_DOMAIN_FINAL/assets/images/am-11-booking-timeline.svg" />
```
KODE PENGGANTI:
```html
<meta name="twitter:card" content="summary_large_image" />
  <meta name="twitter:title" content="GANTI_DENGAN_JUDUL_TWITTER_PANDUAN" />
  <meta name="twitter:description" content="GANTI_DENGAN_DESKRIPSI_TWITTER_PANDUAN" />
  <meta name="twitter:image" content="https://DOMAIN_FINAL_ANDA.COM/assets/images/GANTI_GAMBAR.jpg" />
```
Yang diubah: Sesuaikan judul, deskripsi, dan URL gambar preview.

**G. Heading Utama (<h1>)** — File: `pages/panduan-penyewaan.html` | Cari dengan Ctrl+F: `<h1`

KODE SAAT INI:
```html
<h1 class="page-title" data-i18n="panduan.title">Lima tahap sederhana dari pilih unit hingga pengembalian.</h1>
```
KODE PENGGANTI:
```html
<h1 class="page-title" data-i18n="panduan.title">GANTI_DENGAN_HEADING_UTAMA</h1>
```
Yang diubah: Ganti teks di dalam tag `<h1>`; pertahankan tepat satu `<h1>` per halaman.

**H. Gambar Utama & Alt Text** — File: `pages/panduan-penyewaan.html` | Cari dengan Ctrl+F: `<img src=`

KODE SAAT INI:
```html
<img src="../assets/images/am-11-booking-timeline.svg" width="800" height="600" loading="lazy" data-i18n-alt="alt.plate11" alt="Alur lima langkah pemesanan hingga pengembalian unit sewa mobil" />
```
KODE PENGGANTI:
```html
<img src="../assets/images/am-11-booking-timeline.svg" width="800" height="600" loading="lazy" data-i18n-alt="GANTI_DENGAN_ALT_GAMBAR_AKURAT" alt="GANTI_DENGAN_ALT_GAMBAR_AKURAT" />
```
Yang diubah: Ganti atribut `alt` (dan kunci `data-i18n-alt` di `assets/js/translations.js`).

**I. Structured Data / JSON-LD** — File: `pages/panduan-penyewaan.html` | Cari dengan Ctrl+F: `application/ld+json`

KODE SAAT INI:
```html
<script type="application/ld+json">
  {"@context":"https://schema.org","@type":"HowTo","name":"Panduan Penyewaan Mobil Arah Mobility"}
  </script>
```
KODE PENGGANTI:
```html
<script type="application/ld+json">
  {"@context":"https://schema.org","@type":"HowTo","name":"Panduan Penyewaan Mobil NAMA_BRAND_FINAL"}
  </script>
```
Yang diubah: Sesuaikan seluruh nilai JSON-LD dengan identitas dan alamat asli perusahaan.

**J. Favicon** — File: `pages/panduan-penyewaan.html` | Cari dengan Ctrl+F: `rel="icon"`

KODE SAAT INI:
```html
<link rel="icon" type="image/svg+xml" href="../favicon.svg" />
```
KODE PENGGANTI:
```html
<link rel="icon" type="image/svg+xml" href="../favicon.svg" />
```
Yang diubah: Pertahankan `favicon.svg` atau ganti `type`/`href` bila memakai PNG.

**K. Breadcrumb** — File: `pages/panduan-penyewaan.html` | Cari dengan Ctrl+F: `class="breadcrumb"`

KODE SAAT INI:
```html
<nav class="breadcrumb" aria-label="Breadcrumb">
          <a href="../index.html" data-i18n="common.home">Beranda</a>
          <span aria-hidden="true">/</span>
          <span data-i18n="nav.p08">Panduan Penyewaan</span>
        </nav>
```
KODE PENGGANTI:
```html
<nav class="breadcrumb" aria-label="Breadcrumb">
          <a href="../index.html" data-i18n="common.home">Beranda</a>
          <span aria-hidden="true">/</span>
          <span data-i18n="nav.p08">Panduan Penyewaan</span>
        </nav>
```
Yang diubah: sesuaikan `href` hanya bila nama file berubah.

### 7A.9. Halaman 09: Asuransi & Keamanan (`pages/asuransi-keamanan.html`)

**A. Title Tag** — File: `pages/asuransi-keamanan.html` | Cari dengan Ctrl+F: `<title>`

KODE SAAT INI:
```html
<title>Asuransi &amp; Keamanan — Arah Mobility</title>
```
KODE PENGGANTI:
```html
<title>GANTI_DENGAN_JUDUL_UNIK_ASURANSI — NAMA_BRAND_FINAL</title>
```
Yang diubah: Ganti teks judul (dan `seo.asuransi.title` di `assets/js/translations.js`).

**B. Meta Description** — File: `pages/asuransi-keamanan.html` | Cari dengan Ctrl+F: `name="description"`

KODE SAAT INI:
```html
<meta name="description" content="Kebijakan perlindungan kendaraan, inspeksi 12 titik sebelum berangkat, dan dukungan darurat jalan raya." />
```
KODE PENGGANTI:
```html
<meta name="description" content="GANTI_DENGAN_DESKRIPSI_UNIK_ASURANSI" />
```
Yang diubah: Ganti nilai `content` (dan `seo.asuransi.desc` di `assets/js/translations.js`).

**C. Canonical URL** — File: `pages/asuransi-keamanan.html` | Cari dengan Ctrl+F: `rel="canonical"`

KODE SAAT INI:
```html
<link rel="canonical" href="https://GANTI_DENGAN_DOMAIN_FINAL/pages/asuransi-keamanan.html" />
```
KODE PENGGANTI:
```html
<link rel="canonical" href="https://DOMAIN_FINAL_ANDA.COM/pages/asuransi-keamanan.html" />
```
Yang diubah: Ganti `GANTI_DENGAN_DOMAIN_FINAL` dengan domain HTTPS produksi.

**D. Meta Robots** — File: `pages/asuransi-keamanan.html` | Cari dengan Ctrl+F: `name="robots"`

KODE SAAT INI:
```html
<meta name="robots" content="index, follow" />
```
KODE PENGGANTI:
```html
<meta name="robots" content="index, follow" />
```
Yang diubah: Pertahankan untuk halaman publik yang ingin diindeks.

**E. Open Graph** — File: `pages/asuransi-keamanan.html` | Cari dengan Ctrl+F: `property="og:type"`

KODE SAAT INI:
```html
<meta property="og:type" content="website" />
  <meta property="og:site_name" content="Arah Mobility" />
  <meta property="og:title" content="Asuransi &amp; Keamanan — Arah Mobility" />
  <meta property="og:description" content="Kebijakan perlindungan kendaraan, inspeksi 12 titik sebelum berangkat, dan dukungan darurat jalan raya." />
  <meta property="og:url" content="https://GANTI_DENGAN_DOMAIN_FINAL/pages/asuransi-keamanan.html" />
  <meta property="og:image" content="https://GANTI_DENGAN_DOMAIN_FINAL/assets/images/am-12-insurance-coverage.svg" />
  <meta property="og:locale" content="id_ID" />
```
KODE PENGGANTI:
```html
<meta property="og:type" content="website" />
  <meta property="og:site_name" content="NAMA_BRAND_FINAL" />
  <meta property="og:title" content="GANTI_DENGAN_JUDUL_OG_ASURANSI" />
  <meta property="og:description" content="GANTI_DENGAN_DESKRIPSI_OG_ASURANSI" />
  <meta property="og:url" content="https://DOMAIN_FINAL_ANDA.COM/pages/asuransi-keamanan.html" />
  <meta property="og:image" content="https://DOMAIN_FINAL_ANDA.COM/assets/images/GANTI_GAMBAR.jpg" />
  <meta property="og:locale" content="id_ID" />
```
Yang diubah: Perbarui nama brand, judul, deskripsi, URL halaman, dan URL publik gambar OG.

**F. Twitter / X Card** — File: `pages/asuransi-keamanan.html` | Cari dengan Ctrl+F: `name="twitter:card"`

KODE SAAT INI:
```html
<meta name="twitter:card" content="summary_large_image" />
  <meta name="twitter:title" content="Asuransi &amp; Keamanan — Arah Mobility" />
  <meta name="twitter:description" content="Kebijakan perlindungan kendaraan, inspeksi 12 titik sebelum berangkat, dan dukungan darurat jalan raya." />
  <meta name="twitter:image" content="https://GANTI_DENGAN_DOMAIN_FINAL/assets/images/am-12-insurance-coverage.svg" />
```
KODE PENGGANTI:
```html
<meta name="twitter:card" content="summary_large_image" />
  <meta name="twitter:title" content="GANTI_DENGAN_JUDUL_TWITTER_ASURANSI" />
  <meta name="twitter:description" content="GANTI_DENGAN_DESKRIPSI_TWITTER_ASURANSI" />
  <meta name="twitter:image" content="https://DOMAIN_FINAL_ANDA.COM/assets/images/GANTI_GAMBAR.jpg" />
```
Yang diubah: Sesuaikan judul, deskripsi, dan URL gambar preview.

**G. Heading Utama (<h1>)** — File: `pages/asuransi-keamanan.html` | Cari dengan Ctrl+F: `<h1`

KODE SAAT INI:
```html
<h1 class="page-title" data-i18n="asuransi.title">Perlindungan transparan dan kesiapan bantuan sepanjang perjalanan.</h1>
```
KODE PENGGANTI:
```html
<h1 class="page-title" data-i18n="asuransi.title">GANTI_DENGAN_HEADING_UTAMA</h1>
```
Yang diubah: Ganti teks di dalam tag `<h1>`; pertahankan tepat satu `<h1>` per halaman.

**H. Gambar Utama & Alt Text** — File: `pages/asuransi-keamanan.html` | Cari dengan Ctrl+F: `<img src=`

KODE SAAT INI:
```html
<img src="../assets/images/am-12-insurance-coverage.svg" width="800" height="600" loading="lazy" data-i18n-alt="alt.plate12" alt="Skema perlindungan asuransi, bantuan jalan raya, dan batas pengecualian" />
```
KODE PENGGANTI:
```html
<img src="../assets/images/am-12-insurance-coverage.svg" width="800" height="600" loading="lazy" data-i18n-alt="GANTI_DENGAN_ALT_GAMBAR_AKURAT" alt="GANTI_DENGAN_ALT_GAMBAR_AKURAT" />
```
Yang diubah: Ganti atribut `alt` (dan kunci `data-i18n-alt` di `assets/js/translations.js`).

**I. Structured Data / JSON-LD** — File: `pages/asuransi-keamanan.html` | Cari dengan Ctrl+F: `application/ld+json`

KODE SAAT INI:
```html
<script type="application/ld+json">
  {"@context":"https://schema.org","@type":"WebPage","name":"Asuransi & Keamanan — Arah Mobility"}
  </script>
```
KODE PENGGANTI:
```html
<script type="application/ld+json">
  {"@context":"https://schema.org","@type":"WebPage","name":"Asuransi & Keamanan — NAMA_BRAND_FINAL"}
  </script>
```
Yang diubah: Sesuaikan seluruh nilai JSON-LD dengan identitas dan alamat asli perusahaan.

**J. Favicon** — File: `pages/asuransi-keamanan.html` | Cari dengan Ctrl+F: `rel="icon"`

KODE SAAT INI:
```html
<link rel="icon" type="image/svg+xml" href="../favicon.svg" />
```
KODE PENGGANTI:
```html
<link rel="icon" type="image/svg+xml" href="../favicon.svg" />
```
Yang diubah: Pertahankan `favicon.svg` atau ganti `type`/`href` bila memakai PNG.

**K. Breadcrumb** — File: `pages/asuransi-keamanan.html` | Cari dengan Ctrl+F: `class="breadcrumb"`

KODE SAAT INI:
```html
<nav class="breadcrumb" aria-label="Breadcrumb">
          <a href="../index.html" data-i18n="common.home">Beranda</a>
          <span aria-hidden="true">/</span>
          <span data-i18n="nav.p09">Asuransi &amp; Keamanan</span>
        </nav>
```
KODE PENGGANTI:
```html
<nav class="breadcrumb" aria-label="Breadcrumb">
          <a href="../index.html" data-i18n="common.home">Beranda</a>
          <span aria-hidden="true">/</span>
          <span data-i18n="nav.p09">Asuransi &amp; Keamanan</span>
        </nav>
```
Yang diubah: sesuaikan `href` hanya bila nama file berubah.

### 7A.10. Halaman 10: Area Layanan & Kontak (`pages/area-layanan.html`)

**A. Title Tag** — File: `pages/area-layanan.html` | Cari dengan Ctrl+F: `<title>`

KODE SAAT INI:
```html
<title>Area Layanan &amp; Kontak — Arah Mobility</title>
```
KODE PENGGANTI:
```html
<title>GANTI_DENGAN_JUDUL_UNIK_AREA — NAMA_BRAND_FINAL</title>
```
Yang diubah: Ganti teks judul (dan `seo.area.title` di `assets/js/translations.js`).

**B. Meta Description** — File: `pages/area-layanan.html` | Cari dengan Ctrl+F: `name="description"`

KODE SAAT INI:
```html
<meta name="description" content="Cakupan wilayah operasional Jakarta, Tangerang, Bekasi, Depok, Bogor, testimoni, FAQ, dan formulir permintaan demo." />
```
KODE PENGGANTI:
```html
<meta name="description" content="GANTI_DENGAN_DESKRIPSI_UNIK_AREA" />
```
Yang diubah: Ganti nilai `content` (dan `seo.area.desc` di `assets/js/translations.js`).

**C. Canonical URL** — File: `pages/area-layanan.html` | Cari dengan Ctrl+F: `rel="canonical"`

KODE SAAT INI:
```html
<link rel="canonical" href="https://GANTI_DENGAN_DOMAIN_FINAL/pages/area-layanan.html" />
```
KODE PENGGANTI:
```html
<link rel="canonical" href="https://DOMAIN_FINAL_ANDA.COM/pages/area-layanan.html" />
```
Yang diubah: Ganti `GANTI_DENGAN_DOMAIN_FINAL` dengan domain HTTPS produksi.

**D. Meta Robots** — File: `pages/area-layanan.html` | Cari dengan Ctrl+F: `name="robots"`

KODE SAAT INI:
```html
<meta name="robots" content="index, follow" />
```
KODE PENGGANTI:
```html
<meta name="robots" content="index, follow" />
```
Yang diubah: Pertahankan untuk halaman publik yang ingin diindeks.

**E. Open Graph** — File: `pages/area-layanan.html` | Cari dengan Ctrl+F: `property="og:type"`

KODE SAAT INI:
```html
<meta property="og:type" content="website" />
  <meta property="og:site_name" content="Arah Mobility" />
  <meta property="og:title" content="Area Layanan &amp; Kontak — Arah Mobility" />
  <meta property="og:description" content="Cakupan wilayah operasional Jakarta, Tangerang, Bekasi, Depok, Bogor, testimoni, FAQ, dan formulir permintaan demo." />
  <meta property="og:url" content="https://GANTI_DENGAN_DOMAIN_FINAL/pages/area-layanan.html" />
  <meta property="og:image" content="https://GANTI_DENGAN_DOMAIN_FINAL/assets/images/am-14-service-area-map.svg" />
  <meta property="og:locale" content="id_ID" />
```
KODE PENGGANTI:
```html
<meta property="og:type" content="website" />
  <meta property="og:site_name" content="NAMA_BRAND_FINAL" />
  <meta property="og:title" content="GANTI_DENGAN_JUDUL_OG_AREA" />
  <meta property="og:description" content="GANTI_DENGAN_DESKRIPSI_OG_AREA" />
  <meta property="og:url" content="https://DOMAIN_FINAL_ANDA.COM/pages/area-layanan.html" />
  <meta property="og:image" content="https://DOMAIN_FINAL_ANDA.COM/assets/images/GANTI_GAMBAR.jpg" />
  <meta property="og:locale" content="id_ID" />
```
Yang diubah: Perbarui nama brand, judul, deskripsi, URL halaman, dan URL publik gambar OG.

**F. Twitter / X Card** — File: `pages/area-layanan.html` | Cari dengan Ctrl+F: `name="twitter:card"`

KODE SAAT INI:
```html
<meta name="twitter:card" content="summary_large_image" />
  <meta name="twitter:title" content="Area Layanan &amp; Kontak — Arah Mobility" />
  <meta name="twitter:description" content="Cakupan wilayah operasional Jakarta, Tangerang, Bekasi, Depok, Bogor, testimoni, FAQ, dan formulir permintaan demo." />
  <meta name="twitter:image" content="https://GANTI_DENGAN_DOMAIN_FINAL/assets/images/am-14-service-area-map.svg" />
```
KODE PENGGANTI:
```html
<meta name="twitter:card" content="summary_large_image" />
  <meta name="twitter:title" content="GANTI_DENGAN_JUDUL_TWITTER_AREA" />
  <meta name="twitter:description" content="GANTI_DENGAN_DESKRIPSI_TWITTER_AREA" />
  <meta name="twitter:image" content="https://DOMAIN_FINAL_ANDA.COM/assets/images/GANTI_GAMBAR.jpg" />
```
Yang diubah: Sesuaikan judul, deskripsi, dan URL gambar preview.

**G. Heading Utama (<h1>)** — File: `pages/area-layanan.html` | Cari dengan Ctrl+F: `<h1`

KODE SAAT INI:
```html
<h1 class="page-title" data-i18n="area.title">Jangkauan Jabodetabek, koridor Bandung, dan titik penjemputan.</h1>
```
KODE PENGGANTI:
```html
<h1 class="page-title" data-i18n="area.title">GANTI_DENGAN_HEADING_UTAMA</h1>
```
Yang diubah: Ganti teks di dalam tag `<h1>`; pertahankan tepat satu `<h1>` per halaman.

**H. Gambar Utama & Alt Text** — File: `pages/area-layanan.html` | Cari dengan Ctrl+F: `<img src=`

KODE SAAT INI:
```html
<img src="../assets/images/am-14-service-area-map.svg" width="800" height="600" loading="lazy" data-i18n-alt="alt.plate14" alt="Peta skematik jangkauan area layanan Jabodetabek dan koridor Bandung" />
```
KODE PENGGANTI:
```html
<img src="../assets/images/am-14-service-area-map.svg" width="800" height="600" loading="lazy" data-i18n-alt="GANTI_DENGAN_ALT_GAMBAR_AKURAT" alt="GANTI_DENGAN_ALT_GAMBAR_AKURAT" />
```
Yang diubah: Ganti atribut `alt` (dan kunci `data-i18n-alt` di `assets/js/translations.js`).

**I. Structured Data / JSON-LD** — File: `pages/area-layanan.html` | Cari dengan Ctrl+F: `application/ld+json`

KODE SAAT INI:
```html
<script type="application/ld+json">
  {"@context":"https://schema.org","@type":"ContactPage","name":"Area Layanan & Kontak — Arah Mobility"}
  </script>
```
KODE PENGGANTI:
```html
<script type="application/ld+json">
  {"@context":"https://schema.org","@type":"ContactPage","name":"Area Layanan & Kontak — NAMA_BRAND_FINAL"}
  </script>
```
Yang diubah: Sesuaikan seluruh nilai JSON-LD dengan identitas dan alamat asli perusahaan.

**J. Favicon** — File: `pages/area-layanan.html` | Cari dengan Ctrl+F: `rel="icon"`

KODE SAAT INI:
```html
<link rel="icon" type="image/svg+xml" href="../favicon.svg" />
```
KODE PENGGANTI:
```html
<link rel="icon" type="image/svg+xml" href="../favicon.svg" />
```
Yang diubah: Pertahankan `favicon.svg` atau ganti `type`/`href` bila memakai PNG.

**K. Breadcrumb** — File: `pages/area-layanan.html` | Cari dengan Ctrl+F: `class="breadcrumb"`

KODE SAAT INI:
```html
<nav class="breadcrumb" aria-label="Breadcrumb">
          <a href="../index.html" data-i18n="common.home">Beranda</a>
          <span aria-hidden="true">/</span>
          <span data-i18n="nav.p10">Area Layanan</span>
        </nav>
```
KODE PENGGANTI:
```html
<nav class="breadcrumb" aria-label="Breadcrumb">
          <a href="../index.html" data-i18n="common.home">Beranda</a>
          <span aria-hidden="true">/</span>
          <span data-i18n="nav.p10">Area Layanan</span>
        </nav>
```
Yang diubah: sesuaikan `href` hanya bila nama file berubah.
