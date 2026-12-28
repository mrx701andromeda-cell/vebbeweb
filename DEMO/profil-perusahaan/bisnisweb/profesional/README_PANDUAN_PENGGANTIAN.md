# Panduan Lengkap Penggantian Website — Citra Karya

Panduan ini menjelaskan secara rinci **setiap bagian yang wajib diganti, opsional, sudah dikonfigurasi, membutuhkan layanan pihak ketiga, atau tidak digunakan** sebelum website profil perusahaan **Citra Karya** dipublikasikan untuk pelanggan sebenarnya.

Seluruh nama file, path aset, dan potongan kode HTML pada dokumen ini **diambil langsung dari file aktual** di dalam folder `Citra_Karya_WEBSITE/`.

## Status Legenda
- **WAJIB DIGANTI / WAJIB DIISI**: data demo/placeholder yang harus diganti sebelum rilis.
- **OPSIONAL**: boleh diubah sesuai kebutuhan pelanggan.
- **SUDAH DIKONFIGURASI**: fitur/markup siap pakai.
- **MEMBUTUHKAN PIHAK KETIGA**: butuh akun, domain, hosting, atau endpoint eksternal.
- **TIDAK DIGUNAKAN**: tidak tersedia/tidak dipakai pada website ini.

## 1. Identitas & Branding

| Item / Bagian | Status | Data yang Disiapkan | Lokasi File Aktual | Cara Mengganti | Cara Memeriksa |
|---|---|---|---|---|---|
| Nama brand (`Citra Karya`) | WAJIB DIGANTI | Nama brand/PT resmi | Seluruh 10 file HTML, `assets/js/translations.js` (`common.brand`, `seo.*`, `footer.copyright`), `sitemap.xml` | Cari `Citra Karya` dengan Ctrl+F di semua file lalu ganti dengan nama brand final | Buka tiap halaman, pastikan judul tab, header, teks, dan footer bersih dari nama demo |
| Logo monogram SVG header & footer | OPSIONAL | File SVG/PNG logo resmi (latar transparan) | `.brand-mark` di seluruh 10 file HTML | Ganti elemen `<svg class="brand-mark">...</svg>` dengan `<img src="..." alt="Logo">` | Periksa header desktop, mobile, dan footer tidak terpotong |
| Favicon | OPSIONAL | File SVG/PNG ikon 64x64 px | `favicon.svg` + `<link rel="icon" ...>` di 10 HTML | Timpa `favicon.svg` dengan ikon brand resmi | Muat ulang browser dengan hard refresh (`Ctrl+Shift+R`) dan cek ikon tab |
| Palet warna (Aubergine Obsidian, Champagne Rose, Warm Silk Ivory) | OPSIONAL | Kode HEX warna brand | `assets/css/style.css` (`:root`) | Ubah variabel `--bg-obsidian`, `--accent-plum`, `--accent-rose`, `--bg-ivory`, `--ink-primary` | Cek kontras teks terhadap latar di semua section & tombol |
| Font (`Cormorant Garamond` & `Plus Jakarta Sans`) | OPSIONAL | Nama Google Fonts pilihan | `<link href="https://fonts.googleapis.com/...">` di 10 HTML + `--font-display`, `--font-body` di `assets/css/style.css` | Ganti URL font dan nilai variabel CSS | Cek tampilan heading & paragraf di browser |

## 2. Konten Website & Bahasa Indonesia / Inggris (Bilingual)

| Item / Bagian | Status | Data yang Disiapkan | Lokasi File Aktual | Cara Mengganti | Cara Memeriksa |
|---|---|---|---|---|---|
| Kamus teks lengkap ID & EN | WAJIB DIGANTI | Teks asli profil, layanan, proyek, testimoni, FAQ, CTA | `assets/js/translations.js` (objek `id` dan `en`) | Edit nilai setiap kunci di `id` **dan** padanannya di `en` (jangan hapus nama kunci) | Klik tombol `ID` dan `EN` di setiap halaman; pastikan tidak ada teks lama tertinggal |
| Teks HTML default (sebelum JS berjalan) | WAJIB DIGANTI | Teks Bahasa Indonesia final | Seluruh 10 file HTML (`index.html`, `pages/*.html`) | Samakan teks default dalam tag HTML dengan isi kamus `id` di `translations.js` | Buka `View Page Source` untuk memastikan crawler membaca teks resmi |
| Bahasa default (`id`) | SUDAH DIKONFIGURASI | — | `assets/js/main.js` (`const DEFAULT_LANG = 'id'`) | Ubah ke `'en'` hanya jika pelanggan menginginkan Bahasa Inggris sebagai default | Hapus localStorage browser dan muat ulang halaman |

## 3. Daftar Lengkap Aset Foto & Diagram Visual (Tepat 14 File)

Sesuai catatan konsistensi spesifikasi paket, website ini memakai batas konservatif **14 aset visual** di `assets/images/` (6 foto editorial `.jpg` + 8 plate diagram arsitektural `.svg`).

| No | File Aktual | Jenis | Fungsi & Halaman Pemakai | Rekomendasi Ukuran | Status |
|---|---|---|---|---|---|
| 01 | `assets/images/ck-01-hero-workspace.jpg` | Foto JPG | Hero Beranda (`index.html`), Portofolio (`portofolio-proyek.html`), OG Image default | 16:9 / 1600×900 px (WebP/JPG) | WAJIB DIGANTI |
| 02 | `assets/images/ck-02-about-studio.jpg` | Foto JPG | Positioning Beranda (`index.html`), Profil (`profil-sejarah.html`), Portofolio | 4:3 / 1200×900 px | WAJIB DIGANTI |
| 03 | `assets/images/ck-03-team-leadership.jpg` | Foto JPG | Pimpinan Inti (`pages/tim-manajemen.html`) | 4:3 / 1200×900 px | WAJIB DIGANTI |
| 04 | `assets/images/ck-04-service-materials.jpg` | Foto JPG | Beranda, Detail Layanan (`detail-layanan.html`), Portofolio | 4:3 / 1200×900 px | WAJIB DIGANTI |
| 05 | `assets/images/ck-05-project-atrium.jpg` | Foto JPG | Proyek Unggulan Beranda (`index.html`), Portofolio (`portofolio-proyek.html`) | 16:9 / 1280×720 px | WAJIB DIGANTI |
| 06 | `assets/images/ck-06-project-boardroom.jpg` | Foto JPG | Proyek Unggulan Beranda (`index.html`), Portofolio (`portofolio-proyek.html`) | 4:3 / 1200×900 px | WAJIB DIGANTI |
| 07 | `assets/images/ck-07-solution-finance.svg` | Diagram SVG | Solusi Industri (`solusi-industri.html`), Portofolio | 800×600 viewBox | OPSIONAL |
| 08 | `assets/images/ck-08-solution-health.svg` | Diagram SVG | Solusi Industri (`solusi-industri.html`), Portofolio | 800×600 viewBox | OPSIONAL |
| 09 | `assets/images/ck-09-solution-tech.svg` | Diagram SVG | Solusi Industri (`solusi-industri.html`), Portofolio | 800×600 viewBox | OPSIONAL |
| 10 | `assets/images/ck-10-standard-acoustic.svg` | Diagram SVG | Keunggulan & Standar (`keunggulan-standar.html`) | 800×600 viewBox | OPSIONAL |
| 11 | `assets/images/ck-11-standard-workflow.svg` | Diagram SVG | Keunggulan & Standar (`keunggulan-standar.html`) | 800×600 viewBox | OPSIONAL |
| 12 | `assets/images/ck-12-case-study-flow.svg` | Diagram SVG | Studi Kasus (`studi-kasus.html`) | 800×600 viewBox | OPSIONAL |
| 13 | `assets/images/ck-13-case-study-metrics.svg` | Diagram SVG | Studi Kasus (`studi-kasus.html`) | 800×600 viewBox | OPSIONAL |
| 14 | `assets/images/ck-14-partners-ecosystem.svg` | Diagram SVG | Klien & Mitra (`klien-mitra.html`) | 800×600 viewBox | OPSIONAL |

*Catatan lisensi:* 6 foto JPG (`ck-01` s.d. `ck-06`) dibuat khusus untuk keperluan demo Citra Karya. Ganti dengan dokumentasi asli milik pelanggan sebelum penggunaan komersial final.

## 4. Informasi Bisnis, Kontak, WhatsApp & Google Maps

| Item / Bagian | Status | Data yang Disiapkan | Lokasi File Aktual | Cara Mengganti | Cara Memeriksa |
|---|---|---|---|---|---|
| Nomor WhatsApp (`6281234567890`) | WAJIB DIGANTI | Nomor WA bisnis format internasional tanpa `+` atau spasi | Semua 10 HTML (`wa.me/6281234567890`), `assets/js/main.js` (fungsi `applyLanguage`), `assets/js/translations.js` (`footer.phone`, `common.waMessage`) | Cari `6281234567890` di seluruh proyek dan ganti semuanya | Klik tombol WA mengambang & tombol CTA; pastikan membuka nomor resmi |
| Email (`halo@citrakarya-demo.id`) | WAJIB DIGANTI | Email resmi perusahaan | Semua 10 HTML (`mailto:halo@citrakarya-demo.id`), `assets/js/translations.js` (`footer.email`) | Ganti alamat email pada `href="mailto:..."` dan teks di `translations.js` | Klik email di footer |
| Alamat & jam operasional | WAJIB DIGANTI | Alamat kantor lengkap & jam kerja | `assets/js/translations.js` (`footer.address`, `footer.hours`), JSON-LD `index.html`, teks default 10 HTML | Ubah nilai ID dan EN agar sinkron | Cek footer semua halaman & kartu peta di `pages/klien-mitra.html` |
| Google Maps Embed | WAJIB DIGANTI | Embed URL lokasi kantor asli | `pages/klien-mitra.html` (tag `<iframe>` di dalam `.map-frame`) | Buka Google Maps → Bagikan → Sematkan peta → salin URL `src` | Buka `pages/klien-mitra.html#kontak` dan pastikan pin sesuai |
| Media sosial | WAJIB DIGANTI | URL profil resmi Instagram, LinkedIn, YouTube | Footer `.footer-social` di seluruh 10 HTML | Ganti URL placeholder `https://instagram.com/`, dll. | Klik tautan sosial di footer |
| Formulir kontak | MEMBUTUHKAN PIHAK KETIGA | Endpoint backend / Formspree / Web3Forms | `pages/klien-mitra.html` (`#ck-contact-form`), `assets/js/main.js` (`initContactForm`) | Saat ini **BELUM AKTIF** mengirim ke email/database. Hubungkan ke layanan pihak ketiga atau server sendiri | Uji submit form dan pastikan masuk ke inbox tujuan |

## 5. Data Khusus Kategori: Profil Perusahaan

- **Profil, sejarah, visi, misi, nilai & timeline** (`pages/profil-sejarah.html` & `translations.js` bagian `profil.*`) — **WAJIB DIGANTI** dengan sejarah dan arah bisnis asli.

- **Susunan tim & manajemen** (`pages/tim-manajemen.html` & `translations.js` bagian `tim.*`) — **WAJIB DIGANTI** dengan nama, inisial avatar, dan jabatan resmi.

- **Layanan, ruang lingkup, estimasi durasi** (`pages/layanan-utama.html`, `pages/detail-layanan.html` & `translations.js` `layanan.*`, `detail.*`) — **WAJIB DIGANTI** sesuai penawaran resmi.

- **Standar kenyamanan & klaim angka** (`index.html`, `pages/keunggulan-standar.html`, `pages/studi-kasus.html`) — **WAJIB DIGANTI / DIVERIFIKASI**. Jangan mengklaim sertifikasi (ISO/WELL) tanpa bukti resmi.

- **Daftar klien, mitra & testimoni** (`pages/klien-mitra.html`, `index.html`, `translations.js` `test.*`) — **WAJIB DIGANTI** dengan pihak yang sudah memberi izin publikasi.

## 6. Analytics, Tracking & Keamanan

- **Google Analytics 4 / GTM / Meta Pixel:** **TIDAK DIGUNAKAN** pada paket demo ini. Tidak ada Measurement ID fiktif yang disisipkan.

- **Google Search Console:** **MEMBUTUHKAN AKUN PELANGGAN**. Setelah domain aktif, verifikasi property dan kirim `sitemap.xml`.

- **Keamanan & Privasi:** Gunakan hosting ber-HTTPS/SSL, jangan menaruh API key atau password di file frontend publik, dan tambahkan halaman Kebijakan Privasi bila formulir mulai mengumpulkan data pribadi aktif.

## 7A. Panduan Penggantian SEO On-Page (Potongan Kode HTML Asli Per Halaman)

Seluruh blok **KODE SAAT INI** di bawah disalin **persis** dari file HTML final di ZIP ini. Gunakan `Ctrl+F` sesuai penanda untuk menemukan baris secara cepat.

> **Penting untuk Bilingual:** Karena `assets/js/main.js` juga memperbarui `<title>` dan `<meta name="description">` secara dinamis saat tombol `ID`/`EN` diklik, **pastikan juga memperbarui kunci `seo.<page>.title` dan `seo.<page>.desc` di `assets/js/translations.js`** agar metadata sinkron dengan HTML.

### 7A.1. Halaman 01: Beranda Perusahaan (Home) (`index.html`)

**A. Title Tag** — File: `index.html` | Cari dengan Ctrl+F: `<title>`

KODE SAAT INI:
```html
<title>Citra Karya — Konsultan Strategi Ruang Kerja &amp; Pengalaman Korporat</title>
```
KODE PENGGANTI:
```html
<title>GANTI_DENGAN_JUDUL_UNIK_HOME — NAMA_BRAND_FINAL</title>
```
Yang diubah: teks di dalam tag `<title>...</title>` (juga sesuaikan `seo.home.title` di `assets/js/translations.js`).  
Pemeriksaan: buka halaman di browser dan cek judul tab browser sudah unik dan tidak melebihi ~60 karakter.

**B. Meta Description** — File: `index.html` | Cari dengan Ctrl+F: `name="description"`

KODE SAAT INI:
```html
<meta name="description" content="Citra Karya membantu perusahaan merancang ruang kerja tenang, strategi budaya organisasi, dan lingkungan kerja berorientasi manusia di Indonesia." />
```
KODE PENGGANTI:
```html
<meta name="description" content="GANTI_DENGAN_DESKRIPSI_UNIK_120_160_KARAKTER_UNTUK_HALAMAN_HOME" />
```
Yang diubah: hanya nilai atribut `content` (juga sesuaikan `seo.home.desc` di `assets/js/translations.js`).  
Pemeriksaan: lihat `View Page Source` dan pastikan tag muncul satu kali.

**C. Canonical URL** — File: `index.html` | Cari dengan Ctrl+F: `rel="canonical"`

KODE SAAT INI:
```html
<link rel="canonical" href="https://GANTI_DENGAN_DOMAIN_FINAL/" />
```
KODE PENGGANTI:
```html
<link rel="canonical" href="https://DOMAIN_FINAL_ANDA.COM/" />
```
Yang diubah: ganti `GANTI_DENGAN_DOMAIN_FINAL` dengan domain HTTPS produksi Anda.  
Pemeriksaan: pastikan URL mengarah ke halaman ini sendiri tanpa typo.

**D. Meta Robots** — File: `index.html` | Cari dengan Ctrl+F: `name="robots"`

KODE SAAT INI:
```html
<meta name="robots" content="index, follow" />
```
KODE PENGGANTI (pertahankan untuk halaman publik yang ingin diindeks):
```html
<meta name="robots" content="index, follow" />
```
Yang diubah: tidak perlu diubah kecuali halaman memang tidak boleh diindeks (`noindex, nofollow`).  
Pemeriksaan: pastikan halaman produksi tidak sengaja memakai `noindex`.

**E. Open Graph** — File: `index.html` | Cari dengan Ctrl+F: `property="og:title"`

KODE SAAT INI:
```html
<meta property="og:type" content="website" />
  <meta property="og:site_name" content="Citra Karya" />
  <meta property="og:title" content="Citra Karya — Konsultan Strategi Ruang Kerja &amp; Pengalaman Korporat" />
  <meta property="og:description" content="Citra Karya membantu perusahaan merancang ruang kerja tenang, strategi budaya organisasi, dan lingkungan kerja berorientasi manusia di Indonesia." />
  <meta property="og:url" content="https://GANTI_DENGAN_DOMAIN_FINAL/" />
  <meta property="og:image" content="https://GANTI_DENGAN_DOMAIN_FINAL/assets/images/ck-01-hero-workspace.jpg" />
  <meta property="og:locale" content="id_ID" />
```
KODE PENGGANTI:
```html
<meta property="og:type" content="website" />
  <meta property="og:site_name" content="NAMA_BRAND_FINAL" />
  <meta property="og:title" content="GANTI_DENGAN_JUDUL_OG_HOME" />
  <meta property="og:description" content="GANTI_DENGAN_DESKRIPSI_OG_HOME" />
  <meta property="og:url" content="https://DOMAIN_FINAL_ANDA.COM/" />
  <meta property="og:image" content="https://DOMAIN_FINAL_ANDA.COM/assets/images/ck-01-hero-workspace.jpg" />
  <meta property="og:locale" content="id_ID" />
```
Yang diubah: `og:site_name`, `og:title`, `og:description`, `og:url`, dan domain pada `og:image`.  
Pemeriksaan: uji tautan menggunakan Facebook Sharing Debugger atau LinkedIn Post Inspector setelah tayang.

**F. Twitter / X Card** — File: `index.html` | Cari dengan Ctrl+F: `name="twitter:card"`

KODE SAAT INI:
```html
<meta name="twitter:card" content="summary_large_image" />
  <meta name="twitter:title" content="Citra Karya — Konsultan Strategi Ruang Kerja &amp; Pengalaman Korporat" />
  <meta name="twitter:description" content="Citra Karya membantu perusahaan merancang ruang kerja tenang, strategi budaya organisasi, dan lingkungan kerja berorientasi manusia di Indonesia." />
  <meta name="twitter:image" content="https://GANTI_DENGAN_DOMAIN_FINAL/assets/images/ck-01-hero-workspace.jpg" />
```
KODE PENGGANTI:
```html
<meta name="twitter:card" content="summary_large_image" />
  <meta name="twitter:title" content="GANTI_DENGAN_JUDUL_TWITTER_HOME" />
  <meta name="twitter:description" content="GANTI_DENGAN_DESKRIPSI_TWITTER_HOME" />
  <meta name="twitter:image" content="https://DOMAIN_FINAL_ANDA.COM/assets/images/ck-01-hero-workspace.jpg" />
```
Yang diubah: `twitter:title`, `twitter:description`, dan URL publik `twitter:image`.  
Pemeriksaan: pastikan URL gambar dapat diakses publik via HTTPS.

**G. Heading Utama (`<h1>`)** — File: `index.html` | Cari dengan Ctrl+F: `<h1`

KODE SAAT INI:
```html
<h1 class="display-title hero-editorial-title" data-i18n="home.heroTitle">Merancang ruang kerja yang tenang, fungsional, dan selaras dengan budaya perusahaan.</h1>
```
KODE PENGGANTI (pertahankan `class` dan `data-i18n`):
```html
<h1 class="display-title hero-editorial-title" data-i18n="home.heroTitle">GANTI_DENGAN_HEADING_UTAMA_HALAMAN</h1>
```
Yang diubah: isi teks heading (serta kunci `data-i18n` yang sama di `assets/js/translations.js`).  
Pemeriksaan: pastikan tetap hanya ada **satu** tag `<h1>` per halaman.

**H. Contoh Gambar & Alt Text** — File: `index.html` | Cari dengan Ctrl+F: `<img src=`

KODE SAAT INI:
```html
<img src="assets/images/ck-01-hero-workspace.jpg" width="1600" height="900" loading="eager" data-i18n-alt="alt.hero" alt="Lounge kantor utama kontemporer Citra Karya dengan lengkungan plester hangat dan sofa plum" />
```
KODE PENGGANTI (pertahankan `src`, `width`, `height`, `loading`, dan `data-i18n-alt`):
```html
<img src="assets/images/ck-01-hero-workspace.jpg" width="1600" height="900" loading="eager" data-i18n-alt="GANTI_DENGAN_DESKRIPSI_GAMBAR_YANG_AKURAT" alt="GANTI_DENGAN_DESKRIPSI_GAMBAR_YANG_AKURAT" />
```
Yang diubah: hanya nilai atribut `alt` (dan perbarui kunci `alt.hero` di `assets/js/translations.js`).  
Pemeriksaan: pastikan gambar tampil tajam dan `alt` menjelaskan objek foto secara alami.

**I. Structured Data / JSON-LD** — File: `index.html` | Cari dengan Ctrl+F: `application/ld+json`

KODE SAAT INI:
```html
<script type="application/ld+json">
  {
    "@context": "https://schema.org",
    "@type": "Organization",
    "name": "Citra Karya",
    "url": "https://GANTI_DENGAN_DOMAIN_FINAL/",
    "logo": "https://GANTI_DENGAN_DOMAIN_FINAL/favicon.svg",
    "description": "Konsultan strategi ruang kerja, desain wellness korporat, dan pengembangan pengalaman organisasi.",
    "address": {
      "@type": "PostalAddress",
      "streetAddress": "Jl. Jend. Sudirman Kav. 52-53 (Alamat Contoh Demo)",
      "addressLocality": "Jakarta Selatan",
      "postalCode": "12190",
      "addressCountry": "ID"
    },
    "contactPoint": {
      "@type": "ContactPoint",
      "telephone": "+62-812-3456-7890",
      "contactType": "customer service",
      "availableLanguage": ["Indonesian", "English"]
    }
  }
  </script>
```
KODE PENGGANTI:
```html
<script type="application/ld+json">
  {
    "@context": "https://schema.org",
    "@type": "Organization",
    "name": "NAMA_BRAND_FINAL",
    "url": "https://DOMAIN_FINAL_ANDA.COM/",
    "logo": "https://DOMAIN_FINAL_ANDA.COM/favicon.svg",
    "description": "Konsultan strategi ruang kerja, desain wellness korporat, dan pengembangan pengalaman organisasi.",
    "address": {
      "@type": "PostalAddress",
      "streetAddress": "Jl. Jend. Sudirman Kav. 52-53 (Alamat Contoh Demo)",
      "addressLocality": "Jakarta Selatan",
      "postalCode": "12190",
      "addressCountry": "ID"
    },
    "contactPoint": {
      "@type": "ContactPoint",
      "telephone": "+62-812-3456-7890",
      "contactType": "customer service",
      "availableLanguage": ["Indonesian", "English"]
    }
  }
  </script>
```
Yang diubah: sesuaikan `name`, `url`, `description`, serta alamat/telepon (pada `index.html`) dengan data asli bisnis.  
Pemeriksaan: uji melalui [Google Rich Results Test](https://search.google.com/test/rich-results) atau Schema Markup Validator.

**J. Favicon** — File: `index.html` | Cari dengan Ctrl+F: `rel="icon"`

KODE SAAT INI:
```html
<link rel="icon" type="image/svg+xml" href="favicon.svg" />
```
KODE PENGGANTI (bila mengganti format ke PNG):
```html
<link rel="icon" type="image/png" href="favicon.png" />
```
Yang diubah: `type` dan `href` bila menggunakan file selain `favicon.svg`.  
Pemeriksaan: muat ulang halaman dan cek ikon pada tab browser.

**K. Breadcrumb** — File: `index.html`: **TIDAK DIGUNAKAN** pada halaman Beranda (`index.html`).

### 7A.2. Halaman 02: Profil & Sejarah (`pages/profil-sejarah.html`)

**A. Title Tag** — File: `pages/profil-sejarah.html` | Cari dengan Ctrl+F: `<title>`

KODE SAAT INI:
```html
<title>Profil &amp; Sejarah — Citra Karya</title>
```
KODE PENGGANTI:
```html
<title>GANTI_DENGAN_JUDUL_UNIK_PROFIL — NAMA_BRAND_FINAL</title>
```
Yang diubah: teks di dalam tag `<title>...</title>` (juga sesuaikan `seo.profil.title` di `assets/js/translations.js`).  
Pemeriksaan: buka halaman di browser dan cek judul tab browser sudah unik dan tidak melebihi ~60 karakter.

**B. Meta Description** — File: `pages/profil-sejarah.html` | Cari dengan Ctrl+F: `name="description"`

KODE SAAT INI:
```html
<meta name="description" content="Pelajari perjalanan, visi, misi, nilai inti, dan arah bisnis Citra Karya sejak berdiri sebagai konsultan pengalaman ruang kerja." />
```
KODE PENGGANTI:
```html
<meta name="description" content="GANTI_DENGAN_DESKRIPSI_UNIK_120_160_KARAKTER_UNTUK_HALAMAN_PROFIL" />
```
Yang diubah: hanya nilai atribut `content` (juga sesuaikan `seo.profil.desc` di `assets/js/translations.js`).  
Pemeriksaan: lihat `View Page Source` dan pastikan tag muncul satu kali.

**C. Canonical URL** — File: `pages/profil-sejarah.html` | Cari dengan Ctrl+F: `rel="canonical"`

KODE SAAT INI:
```html
<link rel="canonical" href="https://GANTI_DENGAN_DOMAIN_FINAL/pages/profil-sejarah.html" />
```
KODE PENGGANTI:
```html
<link rel="canonical" href="https://DOMAIN_FINAL_ANDA.COM/pages/profil-sejarah.html" />
```
Yang diubah: ganti `GANTI_DENGAN_DOMAIN_FINAL` dengan domain HTTPS produksi Anda.  
Pemeriksaan: pastikan URL mengarah ke halaman ini sendiri tanpa typo.

**D. Meta Robots** — File: `pages/profil-sejarah.html` | Cari dengan Ctrl+F: `name="robots"`

KODE SAAT INI:
```html
<meta name="robots" content="index, follow" />
```
KODE PENGGANTI (pertahankan untuk halaman publik yang ingin diindeks):
```html
<meta name="robots" content="index, follow" />
```
Yang diubah: tidak perlu diubah kecuali halaman memang tidak boleh diindeks (`noindex, nofollow`).  
Pemeriksaan: pastikan halaman produksi tidak sengaja memakai `noindex`.

**E. Open Graph** — File: `pages/profil-sejarah.html` | Cari dengan Ctrl+F: `property="og:title"`

KODE SAAT INI:
```html
<meta property="og:type" content="website" />
  <meta property="og:site_name" content="Citra Karya" />
  <meta property="og:title" content="Profil &amp; Sejarah — Citra Karya" />
  <meta property="og:description" content="Pelajari perjalanan, visi, misi, nilai inti, dan arah bisnis Citra Karya sejak berdiri sebagai konsultan pengalaman ruang kerja." />
  <meta property="og:url" content="https://GANTI_DENGAN_DOMAIN_FINAL/pages/profil-sejarah.html" />
  <meta property="og:image" content="https://GANTI_DENGAN_DOMAIN_FINAL/assets/images/ck-02-about-studio.jpg" />
  <meta property="og:locale" content="id_ID" />
```
KODE PENGGANTI:
```html
<meta property="og:type" content="website" />
  <meta property="og:site_name" content="NAMA_BRAND_FINAL" />
  <meta property="og:title" content="GANTI_DENGAN_JUDUL_OG_PROFIL" />
  <meta property="og:description" content="GANTI_DENGAN_DESKRIPSI_OG_PROFIL" />
  <meta property="og:url" content="https://DOMAIN_FINAL_ANDA.COM/pages/profil-sejarah.html" />
  <meta property="og:image" content="https://DOMAIN_FINAL_ANDA.COM/assets/images/ck-02-about-studio.jpg" />
  <meta property="og:locale" content="id_ID" />
```
Yang diubah: `og:site_name`, `og:title`, `og:description`, `og:url`, dan domain pada `og:image`.  
Pemeriksaan: uji tautan menggunakan Facebook Sharing Debugger atau LinkedIn Post Inspector setelah tayang.

**F. Twitter / X Card** — File: `pages/profil-sejarah.html` | Cari dengan Ctrl+F: `name="twitter:card"`

KODE SAAT INI:
```html
<meta name="twitter:card" content="summary_large_image" />
  <meta name="twitter:title" content="Profil &amp; Sejarah — Citra Karya" />
  <meta name="twitter:description" content="Pelajari perjalanan, visi, misi, nilai inti, dan arah bisnis Citra Karya sejak berdiri sebagai konsultan pengalaman ruang kerja." />
  <meta name="twitter:image" content="https://GANTI_DENGAN_DOMAIN_FINAL/assets/images/ck-02-about-studio.jpg" />
```
KODE PENGGANTI:
```html
<meta name="twitter:card" content="summary_large_image" />
  <meta name="twitter:title" content="GANTI_DENGAN_JUDUL_TWITTER_PROFIL" />
  <meta name="twitter:description" content="GANTI_DENGAN_DESKRIPSI_TWITTER_PROFIL" />
  <meta name="twitter:image" content="https://DOMAIN_FINAL_ANDA.COM/assets/images/ck-02-about-studio.jpg" />
```
Yang diubah: `twitter:title`, `twitter:description`, dan URL publik `twitter:image`.  
Pemeriksaan: pastikan URL gambar dapat diakses publik via HTTPS.

**G. Heading Utama (`<h1>`)** — File: `pages/profil-sejarah.html` | Cari dengan Ctrl+F: `<h1`

KODE SAAT INI:
```html
<h1 class="page-title" data-i18n="profil.title">Tumbuh dari keyakinan bahwa lingkungan yang baik menjaga energi manusia.</h1>
```
KODE PENGGANTI (pertahankan `class` dan `data-i18n`):
```html
<h1 class="page-title" data-i18n="profil.title">GANTI_DENGAN_HEADING_UTAMA_HALAMAN</h1>
```
Yang diubah: isi teks heading (serta kunci `data-i18n` yang sama di `assets/js/translations.js`).  
Pemeriksaan: pastikan tetap hanya ada **satu** tag `<h1>` per halaman.

**H. Contoh Gambar & Alt Text** — File: `pages/profil-sejarah.html` | Cari dengan Ctrl+F: `<img src=`

KODE SAAT INI:
```html
<img src="../assets/images/ck-02-about-studio.jpg" width="800" height="600" loading="lazy" data-i18n-alt="alt.studio" alt="Ruang diskusi studio Citra Karya dengan meja travertine oval dan pencahayaan alami" />
```
KODE PENGGANTI (pertahankan `src`, `width`, `height`, `loading`, dan `data-i18n-alt`):
```html
<img src="../assets/images/ck-02-about-studio.jpg" width="800" height="600" loading="lazy" data-i18n-alt="GANTI_DENGAN_DESKRIPSI_GAMBAR_YANG_AKURAT" alt="GANTI_DENGAN_DESKRIPSI_GAMBAR_YANG_AKURAT" />
```
Yang diubah: hanya nilai atribut `alt` (dan perbarui kunci `alt.studio` di `assets/js/translations.js`).  
Pemeriksaan: pastikan gambar tampil tajam dan `alt` menjelaskan objek foto secara alami.

**I. Structured Data / JSON-LD** — File: `pages/profil-sejarah.html` | Cari dengan Ctrl+F: `application/ld+json`

KODE SAAT INI:
```html
<script type="application/ld+json">
  {
    "@context": "https://schema.org",
    "@type": "AboutPage",
    "name": "Profil & Sejarah — Citra Karya",
    "url": "https://GANTI_DENGAN_DOMAIN_FINAL/pages/profil-sejarah.html",
    "description": "Latar belakang, visi, misi, perjalanan, dan nilai inti perusahaan Citra Karya."
  }
  </script>
```
KODE PENGGANTI:
```html
<script type="application/ld+json">
  {
    "@context": "https://schema.org",
    "@type": "AboutPage",
    "name": "Profil & Sejarah — NAMA_BRAND_FINAL",
    "url": "https://DOMAIN_FINAL_ANDA.COM/pages/profil-sejarah.html",
    "description": "Latar belakang, visi, misi, perjalanan, dan nilai inti perusahaan NAMA_BRAND_FINAL."
  }
  </script>
```
Yang diubah: sesuaikan `name`, `url`, `description`, serta alamat/telepon (pada `index.html`) dengan data asli bisnis.  
Pemeriksaan: uji melalui [Google Rich Results Test](https://search.google.com/test/rich-results) atau Schema Markup Validator.

**J. Favicon** — File: `pages/profil-sejarah.html` | Cari dengan Ctrl+F: `rel="icon"`

KODE SAAT INI:
```html
<link rel="icon" type="image/svg+xml" href="../favicon.svg" />
```
KODE PENGGANTI (bila mengganti format ke PNG):
```html
<link rel="icon" type="image/png" href="../favicon.png" />
```
Yang diubah: `type` dan `href` bila menggunakan file selain `favicon.svg`.  
Pemeriksaan: muat ulang halaman dan cek ikon pada tab browser.

**K. Breadcrumb & Tautan Internal** — File: `pages/profil-sejarah.html` | Cari dengan Ctrl+F: `class="breadcrumb"`

KODE SAAT INI:
```html
<nav class="breadcrumb" aria-label="Breadcrumb">
          <a href="../index.html" data-i18n="common.home">Beranda</a>
          <span aria-hidden="true">/</span>
          <span data-i18n="nav.p02">Profil &amp; Sejarah</span>
        </nav>
```
KODE PENGGANTI (bila mengganti nama file atau label halaman):
```html
<nav class="breadcrumb" aria-label="Breadcrumb">
          <a href="../index.html" data-i18n="common.home">Beranda</a>
          <span aria-hidden="true">/</span>
          <span data-i18n="nav.p02">Profil &amp; Sejarah</span>
        </nav>
```
Yang diubah: sesuaikan atribut `href` hanya bila nama file `index.html` atau `pages/*.html` diubah; perbarui label juga di `assets/js/translations.js`.  
Pemeriksaan: klik tautan breadcrumb dan pastikan mengarah ke Beranda tanpa `404`.

### 7A.3. Halaman 03: Tim & Manajemen (`pages/tim-manajemen.html`)

**A. Title Tag** — File: `pages/tim-manajemen.html` | Cari dengan Ctrl+F: `<title>`

KODE SAAT INI:
```html
<title>Tim &amp; Manajemen — Citra Karya</title>
```
KODE PENGGANTI:
```html
<title>GANTI_DENGAN_JUDUL_UNIK_TIM — NAMA_BRAND_FINAL</title>
```
Yang diubah: teks di dalam tag `<title>...</title>` (juga sesuaikan `seo.tim.title` di `assets/js/translations.js`).  
Pemeriksaan: buka halaman di browser dan cek judul tab browser sudah unik dan tidak melebihi ~60 karakter.

**B. Meta Description** — File: `pages/tim-manajemen.html` | Cari dengan Ctrl+F: `name="description"`

KODE SAAT INI:
```html
<meta name="description" content="Kenali jajaran pimpinan, direktur strategi, dan tim multidisiplin Citra Karya yang mendampingi transformasi ruang dan organisasi." />
```
KODE PENGGANTI:
```html
<meta name="description" content="GANTI_DENGAN_DESKRIPSI_UNIK_120_160_KARAKTER_UNTUK_HALAMAN_TIM" />
```
Yang diubah: hanya nilai atribut `content` (juga sesuaikan `seo.tim.desc` di `assets/js/translations.js`).  
Pemeriksaan: lihat `View Page Source` dan pastikan tag muncul satu kali.

**C. Canonical URL** — File: `pages/tim-manajemen.html` | Cari dengan Ctrl+F: `rel="canonical"`

KODE SAAT INI:
```html
<link rel="canonical" href="https://GANTI_DENGAN_DOMAIN_FINAL/pages/tim-manajemen.html" />
```
KODE PENGGANTI:
```html
<link rel="canonical" href="https://DOMAIN_FINAL_ANDA.COM/pages/tim-manajemen.html" />
```
Yang diubah: ganti `GANTI_DENGAN_DOMAIN_FINAL` dengan domain HTTPS produksi Anda.  
Pemeriksaan: pastikan URL mengarah ke halaman ini sendiri tanpa typo.

**D. Meta Robots** — File: `pages/tim-manajemen.html` | Cari dengan Ctrl+F: `name="robots"`

KODE SAAT INI:
```html
<meta name="robots" content="index, follow" />
```
KODE PENGGANTI (pertahankan untuk halaman publik yang ingin diindeks):
```html
<meta name="robots" content="index, follow" />
```
Yang diubah: tidak perlu diubah kecuali halaman memang tidak boleh diindeks (`noindex, nofollow`).  
Pemeriksaan: pastikan halaman produksi tidak sengaja memakai `noindex`.

**E. Open Graph** — File: `pages/tim-manajemen.html` | Cari dengan Ctrl+F: `property="og:title"`

KODE SAAT INI:
```html
<meta property="og:type" content="website" />
  <meta property="og:site_name" content="Citra Karya" />
  <meta property="og:title" content="Tim &amp; Manajemen — Citra Karya" />
  <meta property="og:description" content="Kenali jajaran pimpinan, direktur strategi, dan tim multidisiplin Citra Karya yang mendampingi transformasi ruang dan organisasi." />
  <meta property="og:url" content="https://GANTI_DENGAN_DOMAIN_FINAL/pages/tim-manajemen.html" />
  <meta property="og:image" content="https://GANTI_DENGAN_DOMAIN_FINAL/assets/images/ck-03-team-leadership.jpg" />
  <meta property="og:locale" content="id_ID" />
```
KODE PENGGANTI:
```html
<meta property="og:type" content="website" />
  <meta property="og:site_name" content="NAMA_BRAND_FINAL" />
  <meta property="og:title" content="GANTI_DENGAN_JUDUL_OG_TIM" />
  <meta property="og:description" content="GANTI_DENGAN_DESKRIPSI_OG_TIM" />
  <meta property="og:url" content="https://DOMAIN_FINAL_ANDA.COM/pages/tim-manajemen.html" />
  <meta property="og:image" content="https://DOMAIN_FINAL_ANDA.COM/assets/images/ck-03-team-leadership.jpg" />
  <meta property="og:locale" content="id_ID" />
```
Yang diubah: `og:site_name`, `og:title`, `og:description`, `og:url`, dan domain pada `og:image`.  
Pemeriksaan: uji tautan menggunakan Facebook Sharing Debugger atau LinkedIn Post Inspector setelah tayang.

**F. Twitter / X Card** — File: `pages/tim-manajemen.html` | Cari dengan Ctrl+F: `name="twitter:card"`

KODE SAAT INI:
```html
<meta name="twitter:card" content="summary_large_image" />
  <meta name="twitter:title" content="Tim &amp; Manajemen — Citra Karya" />
  <meta name="twitter:description" content="Kenali jajaran pimpinan, direktur strategi, dan tim multidisiplin Citra Karya yang mendampingi transformasi ruang dan organisasi." />
  <meta name="twitter:image" content="https://GANTI_DENGAN_DOMAIN_FINAL/assets/images/ck-03-team-leadership.jpg" />
```
KODE PENGGANTI:
```html
<meta name="twitter:card" content="summary_large_image" />
  <meta name="twitter:title" content="GANTI_DENGAN_JUDUL_TWITTER_TIM" />
  <meta name="twitter:description" content="GANTI_DENGAN_DESKRIPSI_TWITTER_TIM" />
  <meta name="twitter:image" content="https://DOMAIN_FINAL_ANDA.COM/assets/images/ck-03-team-leadership.jpg" />
```
Yang diubah: `twitter:title`, `twitter:description`, dan URL publik `twitter:image`.  
Pemeriksaan: pastikan URL gambar dapat diakses publik via HTTPS.

**G. Heading Utama (`<h1>`)** — File: `pages/tim-manajemen.html` | Cari dengan Ctrl+F: `<h1`

KODE SAAT INI:
```html
<h1 class="page-title" data-i18n="tim.title">Kolaborasi multidisiplin di balik setiap proyek yang tenang dan rapi.</h1>
```
KODE PENGGANTI (pertahankan `class` dan `data-i18n`):
```html
<h1 class="page-title" data-i18n="tim.title">GANTI_DENGAN_HEADING_UTAMA_HALAMAN</h1>
```
Yang diubah: isi teks heading (serta kunci `data-i18n` yang sama di `assets/js/translations.js`).  
Pemeriksaan: pastikan tetap hanya ada **satu** tag `<h1>` per halaman.

**H. Contoh Gambar & Alt Text** — File: `pages/tim-manajemen.html` | Cari dengan Ctrl+F: `<img src=`

KODE SAAT INI:
```html
<img src="../assets/images/ck-03-team-leadership.jpg" width="800" height="600" loading="lazy" data-i18n-alt="alt.team" alt="Tiga pimpinan Citra Karya sedang berdiskusi meninjau rancangan tata ruang" />
```
KODE PENGGANTI (pertahankan `src`, `width`, `height`, `loading`, dan `data-i18n-alt`):
```html
<img src="../assets/images/ck-03-team-leadership.jpg" width="800" height="600" loading="lazy" data-i18n-alt="GANTI_DENGAN_DESKRIPSI_GAMBAR_YANG_AKURAT" alt="GANTI_DENGAN_DESKRIPSI_GAMBAR_YANG_AKURAT" />
```
Yang diubah: hanya nilai atribut `alt` (dan perbarui kunci `alt.team` di `assets/js/translations.js`).  
Pemeriksaan: pastikan gambar tampil tajam dan `alt` menjelaskan objek foto secara alami.

**I. Structured Data / JSON-LD** — File: `pages/tim-manajemen.html` | Cari dengan Ctrl+F: `application/ld+json`

KODE SAAT INI:
```html
<script type="application/ld+json">
  {
    "@context": "https://schema.org",
    "@type": "WebPage",
    "name": "Tim & Manajemen — Citra Karya",
    "url": "https://GANTI_DENGAN_DOMAIN_FINAL/pages/tim-manajemen.html",
    "description": "Struktur pimpinan, direktur praktik, dan spesialis multidisiplin Citra Karya."
  }
  </script>
```
KODE PENGGANTI:
```html
<script type="application/ld+json">
  {
    "@context": "https://schema.org",
    "@type": "WebPage",
    "name": "Tim & Manajemen — NAMA_BRAND_FINAL",
    "url": "https://DOMAIN_FINAL_ANDA.COM/pages/tim-manajemen.html",
    "description": "Struktur pimpinan, direktur praktik, dan spesialis multidisiplin NAMA_BRAND_FINAL."
  }
  </script>
```
Yang diubah: sesuaikan `name`, `url`, `description`, serta alamat/telepon (pada `index.html`) dengan data asli bisnis.  
Pemeriksaan: uji melalui [Google Rich Results Test](https://search.google.com/test/rich-results) atau Schema Markup Validator.

**J. Favicon** — File: `pages/tim-manajemen.html` | Cari dengan Ctrl+F: `rel="icon"`

KODE SAAT INI:
```html
<link rel="icon" type="image/svg+xml" href="../favicon.svg" />
```
KODE PENGGANTI (bila mengganti format ke PNG):
```html
<link rel="icon" type="image/png" href="../favicon.png" />
```
Yang diubah: `type` dan `href` bila menggunakan file selain `favicon.svg`.  
Pemeriksaan: muat ulang halaman dan cek ikon pada tab browser.

**K. Breadcrumb & Tautan Internal** — File: `pages/tim-manajemen.html` | Cari dengan Ctrl+F: `class="breadcrumb"`

KODE SAAT INI:
```html
<nav class="breadcrumb" aria-label="Breadcrumb">
          <a href="../index.html" data-i18n="common.home">Beranda</a>
          <span aria-hidden="true">/</span>
          <span data-i18n="nav.p03">Tim &amp; Manajemen</span>
        </nav>
```
KODE PENGGANTI (bila mengganti nama file atau label halaman):
```html
<nav class="breadcrumb" aria-label="Breadcrumb">
          <a href="../index.html" data-i18n="common.home">Beranda</a>
          <span aria-hidden="true">/</span>
          <span data-i18n="nav.p03">Tim &amp; Manajemen</span>
        </nav>
```
Yang diubah: sesuaikan atribut `href` hanya bila nama file `index.html` atau `pages/*.html` diubah; perbarui label juga di `assets/js/translations.js`.  
Pemeriksaan: klik tautan breadcrumb dan pastikan mengarah ke Beranda tanpa `404`.

### 7A.4. Halaman 04: Layanan Utama (`pages/layanan-utama.html`)

**A. Title Tag** — File: `pages/layanan-utama.html` | Cari dengan Ctrl+F: `<title>`

KODE SAAT INI:
```html
<title>Layanan Utama — Citra Karya</title>
```
KODE PENGGANTI:
```html
<title>GANTI_DENGAN_JUDUL_UNIK_LAYANAN — NAMA_BRAND_FINAL</title>
```
Yang diubah: teks di dalam tag `<title>...</title>` (juga sesuaikan `seo.layanan.title` di `assets/js/translations.js`).  
Pemeriksaan: buka halaman di browser dan cek judul tab browser sudah unik dan tidak melebihi ~60 karakter.

**B. Meta Description** — File: `pages/layanan-utama.html` | Cari dengan Ctrl+F: `name="description"`

KODE SAAT INI:
```html
<meta name="description" content="Jelajahi empat pilar layanan Citra Karya: strategi ruang kerja, desain wellness korporat, transformasi budaya, dan pendampingan implementasi." />
```
KODE PENGGANTI:
```html
<meta name="description" content="GANTI_DENGAN_DESKRIPSI_UNIK_120_160_KARAKTER_UNTUK_HALAMAN_LAYANAN" />
```
Yang diubah: hanya nilai atribut `content` (juga sesuaikan `seo.layanan.desc` di `assets/js/translations.js`).  
Pemeriksaan: lihat `View Page Source` dan pastikan tag muncul satu kali.

**C. Canonical URL** — File: `pages/layanan-utama.html` | Cari dengan Ctrl+F: `rel="canonical"`

KODE SAAT INI:
```html
<link rel="canonical" href="https://GANTI_DENGAN_DOMAIN_FINAL/pages/layanan-utama.html" />
```
KODE PENGGANTI:
```html
<link rel="canonical" href="https://DOMAIN_FINAL_ANDA.COM/pages/layanan-utama.html" />
```
Yang diubah: ganti `GANTI_DENGAN_DOMAIN_FINAL` dengan domain HTTPS produksi Anda.  
Pemeriksaan: pastikan URL mengarah ke halaman ini sendiri tanpa typo.

**D. Meta Robots** — File: `pages/layanan-utama.html` | Cari dengan Ctrl+F: `name="robots"`

KODE SAAT INI:
```html
<meta name="robots" content="index, follow" />
```
KODE PENGGANTI (pertahankan untuk halaman publik yang ingin diindeks):
```html
<meta name="robots" content="index, follow" />
```
Yang diubah: tidak perlu diubah kecuali halaman memang tidak boleh diindeks (`noindex, nofollow`).  
Pemeriksaan: pastikan halaman produksi tidak sengaja memakai `noindex`.

**E. Open Graph** — File: `pages/layanan-utama.html` | Cari dengan Ctrl+F: `property="og:title"`

KODE SAAT INI:
```html
<meta property="og:type" content="website" />
  <meta property="og:site_name" content="Citra Karya" />
  <meta property="og:title" content="Layanan Utama — Citra Karya" />
  <meta property="og:description" content="Jelajahi empat pilar layanan Citra Karya: strategi ruang kerja, desain wellness korporat, transformasi budaya, dan pendampingan implementasi." />
  <meta property="og:url" content="https://GANTI_DENGAN_DOMAIN_FINAL/pages/layanan-utama.html" />
  <meta property="og:image" content="https://GANTI_DENGAN_DOMAIN_FINAL/assets/images/ck-04-service-materials.jpg" />
  <meta property="og:locale" content="id_ID" />
```
KODE PENGGANTI:
```html
<meta property="og:type" content="website" />
  <meta property="og:site_name" content="NAMA_BRAND_FINAL" />
  <meta property="og:title" content="GANTI_DENGAN_JUDUL_OG_LAYANAN" />
  <meta property="og:description" content="GANTI_DENGAN_DESKRIPSI_OG_LAYANAN" />
  <meta property="og:url" content="https://DOMAIN_FINAL_ANDA.COM/pages/layanan-utama.html" />
  <meta property="og:image" content="https://DOMAIN_FINAL_ANDA.COM/assets/images/ck-04-service-materials.jpg" />
  <meta property="og:locale" content="id_ID" />
```
Yang diubah: `og:site_name`, `og:title`, `og:description`, `og:url`, dan domain pada `og:image`.  
Pemeriksaan: uji tautan menggunakan Facebook Sharing Debugger atau LinkedIn Post Inspector setelah tayang.

**F. Twitter / X Card** — File: `pages/layanan-utama.html` | Cari dengan Ctrl+F: `name="twitter:card"`

KODE SAAT INI:
```html
<meta name="twitter:card" content="summary_large_image" />
  <meta name="twitter:title" content="Layanan Utama — Citra Karya" />
  <meta name="twitter:description" content="Jelajahi empat pilar layanan Citra Karya: strategi ruang kerja, desain wellness korporat, transformasi budaya, dan pendampingan implementasi." />
  <meta name="twitter:image" content="https://GANTI_DENGAN_DOMAIN_FINAL/assets/images/ck-04-service-materials.jpg" />
```
KODE PENGGANTI:
```html
<meta name="twitter:card" content="summary_large_image" />
  <meta name="twitter:title" content="GANTI_DENGAN_JUDUL_TWITTER_LAYANAN" />
  <meta name="twitter:description" content="GANTI_DENGAN_DESKRIPSI_TWITTER_LAYANAN" />
  <meta name="twitter:image" content="https://DOMAIN_FINAL_ANDA.COM/assets/images/ck-04-service-materials.jpg" />
```
Yang diubah: `twitter:title`, `twitter:description`, dan URL publik `twitter:image`.  
Pemeriksaan: pastikan URL gambar dapat diakses publik via HTTPS.

**G. Heading Utama (`<h1>`)** — File: `pages/layanan-utama.html` | Cari dengan Ctrl+F: `<h1`

KODE SAAT INI:
```html
<h1 class="page-title" data-i18n="layanan.title">Solusi end-to-end dari riset hingga ruang siap dihuni.</h1>
```
KODE PENGGANTI (pertahankan `class` dan `data-i18n`):
```html
<h1 class="page-title" data-i18n="layanan.title">GANTI_DENGAN_HEADING_UTAMA_HALAMAN</h1>
```
Yang diubah: isi teks heading (serta kunci `data-i18n` yang sama di `assets/js/translations.js`).  
Pemeriksaan: pastikan tetap hanya ada **satu** tag `<h1>` per halaman.

**H. Gambar & Alt Text** — File: `pages/layanan-utama.html`: Halaman ini memakai kartu tipografi/vektor inline tanpa elemen `<img>` tambahan. Untuk gambar utama & logo, lihat bagian 3.

**I. Structured Data / JSON-LD** — File: `pages/layanan-utama.html` | Cari dengan Ctrl+F: `application/ld+json`

KODE SAAT INI:
```html
<script type="application/ld+json">
  {
    "@context": "https://schema.org",
    "@type": "Service",
    "name": "Layanan Konsultansi Ruang Kerja & Wellness — Citra Karya",
    "provider": {
      "@type": "Organization",
      "name": "Citra Karya"
    },
    "areaServed": "Indonesia",
    "url": "https://GANTI_DENGAN_DOMAIN_FINAL/pages/layanan-utama.html"
  }
  </script>
```
KODE PENGGANTI:
```html
<script type="application/ld+json">
  {
    "@context": "https://schema.org",
    "@type": "Service",
    "name": "Layanan Konsultansi Ruang Kerja & Wellness — NAMA_BRAND_FINAL",
    "provider": {
      "@type": "Organization",
      "name": "NAMA_BRAND_FINAL"
    },
    "areaServed": "Indonesia",
    "url": "https://DOMAIN_FINAL_ANDA.COM/pages/layanan-utama.html"
  }
  </script>
```
Yang diubah: sesuaikan `name`, `url`, `description`, serta alamat/telepon (pada `index.html`) dengan data asli bisnis.  
Pemeriksaan: uji melalui [Google Rich Results Test](https://search.google.com/test/rich-results) atau Schema Markup Validator.

**J. Favicon** — File: `pages/layanan-utama.html` | Cari dengan Ctrl+F: `rel="icon"`

KODE SAAT INI:
```html
<link rel="icon" type="image/svg+xml" href="../favicon.svg" />
```
KODE PENGGANTI (bila mengganti format ke PNG):
```html
<link rel="icon" type="image/png" href="../favicon.png" />
```
Yang diubah: `type` dan `href` bila menggunakan file selain `favicon.svg`.  
Pemeriksaan: muat ulang halaman dan cek ikon pada tab browser.

**K. Breadcrumb & Tautan Internal** — File: `pages/layanan-utama.html` | Cari dengan Ctrl+F: `class="breadcrumb"`

KODE SAAT INI:
```html
<nav class="breadcrumb" aria-label="Breadcrumb"><a href="../index.html" data-i18n="common.home">Beranda</a><span aria-hidden="true">/</span><span data-i18n="nav.p04">Layanan Utama</span></nav>
```
KODE PENGGANTI (bila mengganti nama file atau label halaman):
```html
<nav class="breadcrumb" aria-label="Breadcrumb"><a href="../index.html" data-i18n="common.home">Beranda</a><span aria-hidden="true">/</span><span data-i18n="nav.p04">Layanan Utama</span></nav>
```
Yang diubah: sesuaikan atribut `href` hanya bila nama file `index.html` atau `pages/*.html` diubah; perbarui label juga di `assets/js/translations.js`.  
Pemeriksaan: klik tautan breadcrumb dan pastikan mengarah ke Beranda tanpa `404`.

### 7A.5. Halaman 05: Detail Layanan (`pages/detail-layanan.html`)

**A. Title Tag** — File: `pages/detail-layanan.html` | Cari dengan Ctrl+F: `<title>`

KODE SAAT INI:
```html
<title>Detail Layanan — Citra Karya</title>
```
KODE PENGGANTI:
```html
<title>GANTI_DENGAN_JUDUL_UNIK_DETAIL — NAMA_BRAND_FINAL</title>
```
Yang diubah: teks di dalam tag `<title>...</title>` (juga sesuaikan `seo.detail.title` di `assets/js/translations.js`).  
Pemeriksaan: buka halaman di browser dan cek judul tab browser sudah unik dan tidak melebihi ~60 karakter.

**B. Meta Description** — File: `pages/detail-layanan.html` | Cari dengan Ctrl+F: `name="description"`

KODE SAAT INI:
```html
<meta name="description" content="Pelajari ruang lingkup, tahapan kerja, keluaran utama, persyaratan awal, dan FAQ konsultasi layanan Citra Karya." />
```
KODE PENGGANTI:
```html
<meta name="description" content="GANTI_DENGAN_DESKRIPSI_UNIK_120_160_KARAKTER_UNTUK_HALAMAN_DETAIL" />
```
Yang diubah: hanya nilai atribut `content` (juga sesuaikan `seo.detail.desc` di `assets/js/translations.js`).  
Pemeriksaan: lihat `View Page Source` dan pastikan tag muncul satu kali.

**C. Canonical URL** — File: `pages/detail-layanan.html` | Cari dengan Ctrl+F: `rel="canonical"`

KODE SAAT INI:
```html
<link rel="canonical" href="https://GANTI_DENGAN_DOMAIN_FINAL/pages/detail-layanan.html" />
```
KODE PENGGANTI:
```html
<link rel="canonical" href="https://DOMAIN_FINAL_ANDA.COM/pages/detail-layanan.html" />
```
Yang diubah: ganti `GANTI_DENGAN_DOMAIN_FINAL` dengan domain HTTPS produksi Anda.  
Pemeriksaan: pastikan URL mengarah ke halaman ini sendiri tanpa typo.

**D. Meta Robots** — File: `pages/detail-layanan.html` | Cari dengan Ctrl+F: `name="robots"`

KODE SAAT INI:
```html
<meta name="robots" content="index, follow" />
```
KODE PENGGANTI (pertahankan untuk halaman publik yang ingin diindeks):
```html
<meta name="robots" content="index, follow" />
```
Yang diubah: tidak perlu diubah kecuali halaman memang tidak boleh diindeks (`noindex, nofollow`).  
Pemeriksaan: pastikan halaman produksi tidak sengaja memakai `noindex`.

**E. Open Graph** — File: `pages/detail-layanan.html` | Cari dengan Ctrl+F: `property="og:title"`

KODE SAAT INI:
```html
<meta property="og:type" content="website" />
  <meta property="og:site_name" content="Citra Karya" />
  <meta property="og:title" content="Detail Layanan — Citra Karya" />
  <meta property="og:description" content="Pelajari ruang lingkup, tahapan kerja, keluaran utama, persyaratan awal, dan FAQ konsultasi layanan Citra Karya." />
  <meta property="og:url" content="https://GANTI_DENGAN_DOMAIN_FINAL/pages/detail-layanan.html" />
  <meta property="og:image" content="https://GANTI_DENGAN_DOMAIN_FINAL/assets/images/ck-04-service-materials.jpg" />
  <meta property="og:locale" content="id_ID" />
```
KODE PENGGANTI:
```html
<meta property="og:type" content="website" />
  <meta property="og:site_name" content="NAMA_BRAND_FINAL" />
  <meta property="og:title" content="GANTI_DENGAN_JUDUL_OG_DETAIL" />
  <meta property="og:description" content="GANTI_DENGAN_DESKRIPSI_OG_DETAIL" />
  <meta property="og:url" content="https://DOMAIN_FINAL_ANDA.COM/pages/detail-layanan.html" />
  <meta property="og:image" content="https://DOMAIN_FINAL_ANDA.COM/assets/images/ck-04-service-materials.jpg" />
  <meta property="og:locale" content="id_ID" />
```
Yang diubah: `og:site_name`, `og:title`, `og:description`, `og:url`, dan domain pada `og:image`.  
Pemeriksaan: uji tautan menggunakan Facebook Sharing Debugger atau LinkedIn Post Inspector setelah tayang.

**F. Twitter / X Card** — File: `pages/detail-layanan.html` | Cari dengan Ctrl+F: `name="twitter:card"`

KODE SAAT INI:
```html
<meta name="twitter:card" content="summary_large_image" />
  <meta name="twitter:title" content="Detail Layanan — Citra Karya" />
  <meta name="twitter:description" content="Pelajari ruang lingkup, tahapan kerja, keluaran utama, persyaratan awal, dan FAQ konsultasi layanan Citra Karya." />
  <meta name="twitter:image" content="https://GANTI_DENGAN_DOMAIN_FINAL/assets/images/ck-04-service-materials.jpg" />
```
KODE PENGGANTI:
```html
<meta name="twitter:card" content="summary_large_image" />
  <meta name="twitter:title" content="GANTI_DENGAN_JUDUL_TWITTER_DETAIL" />
  <meta name="twitter:description" content="GANTI_DENGAN_DESKRIPSI_TWITTER_DETAIL" />
  <meta name="twitter:image" content="https://DOMAIN_FINAL_ANDA.COM/assets/images/ck-04-service-materials.jpg" />
```
Yang diubah: `twitter:title`, `twitter:description`, dan URL publik `twitter:image`.  
Pemeriksaan: pastikan URL gambar dapat diakses publik via HTTPS.

**G. Heading Utama (`<h1>`)** — File: `pages/detail-layanan.html` | Cari dengan Ctrl+F: `<h1`

KODE SAAT INI:
```html
<h1 class="page-title" data-i18n="detail.title">Transparansi ruang lingkup, alur kerja, dan keluaran di setiap tahap.</h1>
```
KODE PENGGANTI (pertahankan `class` dan `data-i18n`):
```html
<h1 class="page-title" data-i18n="detail.title">GANTI_DENGAN_HEADING_UTAMA_HALAMAN</h1>
```
Yang diubah: isi teks heading (serta kunci `data-i18n` yang sama di `assets/js/translations.js`).  
Pemeriksaan: pastikan tetap hanya ada **satu** tag `<h1>` per halaman.

**H. Contoh Gambar & Alt Text** — File: `pages/detail-layanan.html` | Cari dengan Ctrl+F: `<img src=`

KODE SAAT INI:
```html
<img src="../assets/images/ck-04-service-materials.jpg" width="800" height="600" loading="lazy" data-i18n-alt="alt.materials" alt="Papan sampel material wool plum, batu soft rose, slate charcoal, dan aksesori kuningan" />
```
KODE PENGGANTI (pertahankan `src`, `width`, `height`, `loading`, dan `data-i18n-alt`):
```html
<img src="../assets/images/ck-04-service-materials.jpg" width="800" height="600" loading="lazy" data-i18n-alt="GANTI_DENGAN_DESKRIPSI_GAMBAR_YANG_AKURAT" alt="GANTI_DENGAN_DESKRIPSI_GAMBAR_YANG_AKURAT" />
```
Yang diubah: hanya nilai atribut `alt` (dan perbarui kunci `alt.materials` di `assets/js/translations.js`).  
Pemeriksaan: pastikan gambar tampil tajam dan `alt` menjelaskan objek foto secara alami.

**I. Structured Data / JSON-LD** — File: `pages/detail-layanan.html` | Cari dengan Ctrl+F: `application/ld+json`

KODE SAAT INI:
```html
<script type="application/ld+json">
  {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    "mainEntity": [
      {
        "@type": "Question",
        "name": "Apakah Citra Karya dapat bekerja sama dengan kontraktor internal perusahaan?",
        "acceptedAnswer": {
          "@type": "Answer",
          "text": "Ya. Kami terbiasa berkoordinasi dengan kontraktor pelaksana atau tim gedung yang sudah ditunjuk oleh klien selama spesifikasi teknis disepakati bersama."
        }
      },
      {
        "@type": "Question",
        "name": "Berapa lama estimasi awal pengerjaan satu lantai perkantoran?",
        "acceptedAnswer": {
          "@type": "Answer",
          "text": "Sebagai gambaran demo, tahap riset hingga konsep biasanya memerlukan 6–10 minggu, tergantung luas lantai dan kecepatan umpan balik internal."
        }
      }
    ]
  }
  </script>
```
KODE PENGGANTI:
```html
<script type="application/ld+json">
  {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    "mainEntity": [
      {
        "@type": "Question",
        "name": "Apakah NAMA_BRAND_FINAL dapat bekerja sama dengan kontraktor internal perusahaan?",
        "acceptedAnswer": {
          "@type": "Answer",
          "text": "Ya. Kami terbiasa berkoordinasi dengan kontraktor pelaksana atau tim gedung yang sudah ditunjuk oleh klien selama spesifikasi teknis disepakati bersama."
        }
      },
      {
        "@type": "Question",
        "name": "Berapa lama estimasi awal pengerjaan satu lantai perkantoran?",
        "acceptedAnswer": {
          "@type": "Answer",
          "text": "Sebagai gambaran demo, tahap riset hingga konsep biasanya memerlukan 6–10 minggu, tergantung luas lantai dan kecepatan umpan balik internal."
        }
      }
    ]
  }
  </script>
```
Yang diubah: sesuaikan `name`, `url`, `description`, serta alamat/telepon (pada `index.html`) dengan data asli bisnis.  
Pemeriksaan: uji melalui [Google Rich Results Test](https://search.google.com/test/rich-results) atau Schema Markup Validator.

**J. Favicon** — File: `pages/detail-layanan.html` | Cari dengan Ctrl+F: `rel="icon"`

KODE SAAT INI:
```html
<link rel="icon" type="image/svg+xml" href="../favicon.svg" />
```
KODE PENGGANTI (bila mengganti format ke PNG):
```html
<link rel="icon" type="image/png" href="../favicon.png" />
```
Yang diubah: `type` dan `href` bila menggunakan file selain `favicon.svg`.  
Pemeriksaan: muat ulang halaman dan cek ikon pada tab browser.

**K. Breadcrumb & Tautan Internal** — File: `pages/detail-layanan.html` | Cari dengan Ctrl+F: `class="breadcrumb"`

KODE SAAT INI:
```html
<nav class="breadcrumb" aria-label="Breadcrumb"><a href="../index.html" data-i18n="common.home">Beranda</a><span aria-hidden="true">/</span><span data-i18n="nav.p05">Detail Layanan</span></nav>
```
KODE PENGGANTI (bila mengganti nama file atau label halaman):
```html
<nav class="breadcrumb" aria-label="Breadcrumb"><a href="../index.html" data-i18n="common.home">Beranda</a><span aria-hidden="true">/</span><span data-i18n="nav.p05">Detail Layanan</span></nav>
```
Yang diubah: sesuaikan atribut `href` hanya bila nama file `index.html` atau `pages/*.html` diubah; perbarui label juga di `assets/js/translations.js`.  
Pemeriksaan: klik tautan breadcrumb dan pastikan mengarah ke Beranda tanpa `404`.

### 7A.6. Halaman 06: Solusi Industri (`pages/solusi-industri.html`)

**A. Title Tag** — File: `pages/solusi-industri.html` | Cari dengan Ctrl+F: `<title>`

KODE SAAT INI:
```html
<title>Solusi Industri — Citra Karya</title>
```
KODE PENGGANTI:
```html
<title>GANTI_DENGAN_JUDUL_UNIK_SOLUSI — NAMA_BRAND_FINAL</title>
```
Yang diubah: teks di dalam tag `<title>...</title>` (juga sesuaikan `seo.solusi.title` di `assets/js/translations.js`).  
Pemeriksaan: buka halaman di browser dan cek judul tab browser sudah unik dan tidak melebihi ~60 karakter.

**B. Meta Description** — File: `pages/solusi-industri.html` | Cari dengan Ctrl+F: `name="description"`

KODE SAAT INI:
```html
<meta name="description" content="Pendekatan ruang kerja dan pengalaman korporat yang disesuaikan untuk sektor perbankan, kesehatan, teknologi, serta pendidikan." />
```
KODE PENGGANTI:
```html
<meta name="description" content="GANTI_DENGAN_DESKRIPSI_UNIK_120_160_KARAKTER_UNTUK_HALAMAN_SOLUSI" />
```
Yang diubah: hanya nilai atribut `content` (juga sesuaikan `seo.solusi.desc` di `assets/js/translations.js`).  
Pemeriksaan: lihat `View Page Source` dan pastikan tag muncul satu kali.

**C. Canonical URL** — File: `pages/solusi-industri.html` | Cari dengan Ctrl+F: `rel="canonical"`

KODE SAAT INI:
```html
<link rel="canonical" href="https://GANTI_DENGAN_DOMAIN_FINAL/pages/solusi-industri.html" />
```
KODE PENGGANTI:
```html
<link rel="canonical" href="https://DOMAIN_FINAL_ANDA.COM/pages/solusi-industri.html" />
```
Yang diubah: ganti `GANTI_DENGAN_DOMAIN_FINAL` dengan domain HTTPS produksi Anda.  
Pemeriksaan: pastikan URL mengarah ke halaman ini sendiri tanpa typo.

**D. Meta Robots** — File: `pages/solusi-industri.html` | Cari dengan Ctrl+F: `name="robots"`

KODE SAAT INI:
```html
<meta name="robots" content="index, follow" />
```
KODE PENGGANTI (pertahankan untuk halaman publik yang ingin diindeks):
```html
<meta name="robots" content="index, follow" />
```
Yang diubah: tidak perlu diubah kecuali halaman memang tidak boleh diindeks (`noindex, nofollow`).  
Pemeriksaan: pastikan halaman produksi tidak sengaja memakai `noindex`.

**E. Open Graph** — File: `pages/solusi-industri.html` | Cari dengan Ctrl+F: `property="og:title"`

KODE SAAT INI:
```html
<meta property="og:type" content="website" />
  <meta property="og:site_name" content="Citra Karya" />
  <meta property="og:title" content="Solusi Industri — Citra Karya" />
  <meta property="og:description" content="Pendekatan ruang kerja dan pengalaman korporat yang disesuaikan untuk sektor perbankan, kesehatan, teknologi, serta pendidikan." />
  <meta property="og:url" content="https://GANTI_DENGAN_DOMAIN_FINAL/pages/solusi-industri.html" />
  <meta property="og:image" content="https://GANTI_DENGAN_DOMAIN_FINAL/assets/images/ck-01-hero-workspace.jpg" />
  <meta property="og:locale" content="id_ID" />
```
KODE PENGGANTI:
```html
<meta property="og:type" content="website" />
  <meta property="og:site_name" content="NAMA_BRAND_FINAL" />
  <meta property="og:title" content="GANTI_DENGAN_JUDUL_OG_SOLUSI" />
  <meta property="og:description" content="GANTI_DENGAN_DESKRIPSI_OG_SOLUSI" />
  <meta property="og:url" content="https://DOMAIN_FINAL_ANDA.COM/pages/solusi-industri.html" />
  <meta property="og:image" content="https://DOMAIN_FINAL_ANDA.COM/assets/images/ck-01-hero-workspace.jpg" />
  <meta property="og:locale" content="id_ID" />
```
Yang diubah: `og:site_name`, `og:title`, `og:description`, `og:url`, dan domain pada `og:image`.  
Pemeriksaan: uji tautan menggunakan Facebook Sharing Debugger atau LinkedIn Post Inspector setelah tayang.

**F. Twitter / X Card** — File: `pages/solusi-industri.html` | Cari dengan Ctrl+F: `name="twitter:card"`

KODE SAAT INI:
```html
<meta name="twitter:card" content="summary_large_image" />
  <meta name="twitter:title" content="Solusi Industri — Citra Karya" />
  <meta name="twitter:description" content="Pendekatan ruang kerja dan pengalaman korporat yang disesuaikan untuk sektor perbankan, kesehatan, teknologi, serta pendidikan." />
  <meta name="twitter:image" content="https://GANTI_DENGAN_DOMAIN_FINAL/assets/images/ck-01-hero-workspace.jpg" />
```
KODE PENGGANTI:
```html
<meta name="twitter:card" content="summary_large_image" />
  <meta name="twitter:title" content="GANTI_DENGAN_JUDUL_TWITTER_SOLUSI" />
  <meta name="twitter:description" content="GANTI_DENGAN_DESKRIPSI_TWITTER_SOLUSI" />
  <meta name="twitter:image" content="https://DOMAIN_FINAL_ANDA.COM/assets/images/ck-01-hero-workspace.jpg" />
```
Yang diubah: `twitter:title`, `twitter:description`, dan URL publik `twitter:image`.  
Pemeriksaan: pastikan URL gambar dapat diakses publik via HTTPS.

**G. Heading Utama (`<h1>`)** — File: `pages/solusi-industri.html` | Cari dengan Ctrl+F: `<h1`

KODE SAAT INI:
```html
<h1 class="page-title" data-i18n="solusi.title">Pendekatan ruang kerja yang peka terhadap karakter setiap sektor.</h1>
```
KODE PENGGANTI (pertahankan `class` dan `data-i18n`):
```html
<h1 class="page-title" data-i18n="solusi.title">GANTI_DENGAN_HEADING_UTAMA_HALAMAN</h1>
```
Yang diubah: isi teks heading (serta kunci `data-i18n` yang sama di `assets/js/translations.js`).  
Pemeriksaan: pastikan tetap hanya ada **satu** tag `<h1>` per halaman.

**H. Contoh Gambar & Alt Text** — File: `pages/solusi-industri.html` | Cari dengan Ctrl+F: `<img src=`

KODE SAAT INI:
```html
<img src="../assets/images/ck-07-solution-finance.svg" width="800" height="600" loading="lazy" data-i18n-alt="alt.plateFinance" alt="Diagram zoning tata ruang untuk sektor perbankan dan layanan finansial" />
```
KODE PENGGANTI (pertahankan `src`, `width`, `height`, `loading`, dan `data-i18n-alt`):
```html
<img src="../assets/images/ck-07-solution-finance.svg" width="800" height="600" loading="lazy" data-i18n-alt="GANTI_DENGAN_DESKRIPSI_GAMBAR_YANG_AKURAT" alt="GANTI_DENGAN_DESKRIPSI_GAMBAR_YANG_AKURAT" />
```
Yang diubah: hanya nilai atribut `alt` (dan perbarui kunci `alt.plateFinance` di `assets/js/translations.js`).  
Pemeriksaan: pastikan gambar tampil tajam dan `alt` menjelaskan objek foto secara alami.

**I. Structured Data / JSON-LD** — File: `pages/solusi-industri.html` | Cari dengan Ctrl+F: `application/ld+json`

KODE SAAT INI:
```html
<script type="application/ld+json">
  {
    "@context": "https://schema.org",
    "@type": "WebPage",
    "name": "Solusi Industri — Citra Karya",
    "url": "https://GANTI_DENGAN_DOMAIN_FINAL/pages/solusi-industri.html",
    "description": "Solusi ruang kerja lintas sektor oleh Citra Karya."
  }
  </script>
```
KODE PENGGANTI:
```html
<script type="application/ld+json">
  {
    "@context": "https://schema.org",
    "@type": "WebPage",
    "name": "Solusi Industri — NAMA_BRAND_FINAL",
    "url": "https://DOMAIN_FINAL_ANDA.COM/pages/solusi-industri.html",
    "description": "Solusi ruang kerja lintas sektor oleh NAMA_BRAND_FINAL."
  }
  </script>
```
Yang diubah: sesuaikan `name`, `url`, `description`, serta alamat/telepon (pada `index.html`) dengan data asli bisnis.  
Pemeriksaan: uji melalui [Google Rich Results Test](https://search.google.com/test/rich-results) atau Schema Markup Validator.

**J. Favicon** — File: `pages/solusi-industri.html` | Cari dengan Ctrl+F: `rel="icon"`

KODE SAAT INI:
```html
<link rel="icon" type="image/svg+xml" href="../favicon.svg" />
```
KODE PENGGANTI (bila mengganti format ke PNG):
```html
<link rel="icon" type="image/png" href="../favicon.png" />
```
Yang diubah: `type` dan `href` bila menggunakan file selain `favicon.svg`.  
Pemeriksaan: muat ulang halaman dan cek ikon pada tab browser.

**K. Breadcrumb & Tautan Internal** — File: `pages/solusi-industri.html` | Cari dengan Ctrl+F: `class="breadcrumb"`

KODE SAAT INI:
```html
<nav class="breadcrumb" aria-label="Breadcrumb"><a href="../index.html" data-i18n="common.home">Beranda</a><span aria-hidden="true">/</span><span data-i18n="nav.p06">Solusi Industri</span></nav>
```
KODE PENGGANTI (bila mengganti nama file atau label halaman):
```html
<nav class="breadcrumb" aria-label="Breadcrumb"><a href="../index.html" data-i18n="common.home">Beranda</a><span aria-hidden="true">/</span><span data-i18n="nav.p06">Solusi Industri</span></nav>
```
Yang diubah: sesuaikan atribut `href` hanya bila nama file `index.html` atau `pages/*.html` diubah; perbarui label juga di `assets/js/translations.js`.  
Pemeriksaan: klik tautan breadcrumb dan pastikan mengarah ke Beranda tanpa `404`.

### 7A.7. Halaman 07: Keunggulan & Standar (`pages/keunggulan-standar.html`)

**A. Title Tag** — File: `pages/keunggulan-standar.html` | Cari dengan Ctrl+F: `<title>`

KODE SAAT INI:
```html
<title>Keunggulan &amp; Standar — Citra Karya</title>
```
KODE PENGGANTI:
```html
<title>GANTI_DENGAN_JUDUL_UNIK_KEUNGGULAN — NAMA_BRAND_FINAL</title>
```
Yang diubah: teks di dalam tag `<title>...</title>` (juga sesuaikan `seo.keunggulan.title` di `assets/js/translations.js`).  
Pemeriksaan: buka halaman di browser dan cek judul tab browser sudah unik dan tidak melebihi ~60 karakter.

**B. Meta Description** — File: `pages/keunggulan-standar.html` | Cari dengan Ctrl+F: `name="description"`

KODE SAAT INI:
```html
<meta name="description" content="Komitmen mutu Citra Karya mencakup akustik ruangan, pencahayaan sirkadian, ergonomi kerja, dan alur kerja transparan." />
```
KODE PENGGANTI:
```html
<meta name="description" content="GANTI_DENGAN_DESKRIPSI_UNIK_120_160_KARAKTER_UNTUK_HALAMAN_KEUNGGULAN" />
```
Yang diubah: hanya nilai atribut `content` (juga sesuaikan `seo.keunggulan.desc` di `assets/js/translations.js`).  
Pemeriksaan: lihat `View Page Source` dan pastikan tag muncul satu kali.

**C. Canonical URL** — File: `pages/keunggulan-standar.html` | Cari dengan Ctrl+F: `rel="canonical"`

KODE SAAT INI:
```html
<link rel="canonical" href="https://GANTI_DENGAN_DOMAIN_FINAL/pages/keunggulan-standar.html" />
```
KODE PENGGANTI:
```html
<link rel="canonical" href="https://DOMAIN_FINAL_ANDA.COM/pages/keunggulan-standar.html" />
```
Yang diubah: ganti `GANTI_DENGAN_DOMAIN_FINAL` dengan domain HTTPS produksi Anda.  
Pemeriksaan: pastikan URL mengarah ke halaman ini sendiri tanpa typo.

**D. Meta Robots** — File: `pages/keunggulan-standar.html` | Cari dengan Ctrl+F: `name="robots"`

KODE SAAT INI:
```html
<meta name="robots" content="index, follow" />
```
KODE PENGGANTI (pertahankan untuk halaman publik yang ingin diindeks):
```html
<meta name="robots" content="index, follow" />
```
Yang diubah: tidak perlu diubah kecuali halaman memang tidak boleh diindeks (`noindex, nofollow`).  
Pemeriksaan: pastikan halaman produksi tidak sengaja memakai `noindex`.

**E. Open Graph** — File: `pages/keunggulan-standar.html` | Cari dengan Ctrl+F: `property="og:title"`

KODE SAAT INI:
```html
<meta property="og:type" content="website" />
  <meta property="og:site_name" content="Citra Karya" />
  <meta property="og:title" content="Keunggulan &amp; Standar — Citra Karya" />
  <meta property="og:description" content="Komitmen mutu Citra Karya mencakup akustik ruangan, pencahayaan sirkadian, ergonomi kerja, dan alur kerja transparan." />
  <meta property="og:url" content="https://GANTI_DENGAN_DOMAIN_FINAL/pages/keunggulan-standar.html" />
  <meta property="og:image" content="https://GANTI_DENGAN_DOMAIN_FINAL/assets/images/ck-01-hero-workspace.jpg" />
  <meta property="og:locale" content="id_ID" />
```
KODE PENGGANTI:
```html
<meta property="og:type" content="website" />
  <meta property="og:site_name" content="NAMA_BRAND_FINAL" />
  <meta property="og:title" content="GANTI_DENGAN_JUDUL_OG_KEUNGGULAN" />
  <meta property="og:description" content="GANTI_DENGAN_DESKRIPSI_OG_KEUNGGULAN" />
  <meta property="og:url" content="https://DOMAIN_FINAL_ANDA.COM/pages/keunggulan-standar.html" />
  <meta property="og:image" content="https://DOMAIN_FINAL_ANDA.COM/assets/images/ck-01-hero-workspace.jpg" />
  <meta property="og:locale" content="id_ID" />
```
Yang diubah: `og:site_name`, `og:title`, `og:description`, `og:url`, dan domain pada `og:image`.  
Pemeriksaan: uji tautan menggunakan Facebook Sharing Debugger atau LinkedIn Post Inspector setelah tayang.

**F. Twitter / X Card** — File: `pages/keunggulan-standar.html` | Cari dengan Ctrl+F: `name="twitter:card"`

KODE SAAT INI:
```html
<meta name="twitter:card" content="summary_large_image" />
  <meta name="twitter:title" content="Keunggulan &amp; Standar — Citra Karya" />
  <meta name="twitter:description" content="Komitmen mutu Citra Karya mencakup akustik ruangan, pencahayaan sirkadian, ergonomi kerja, dan alur kerja transparan." />
  <meta name="twitter:image" content="https://GANTI_DENGAN_DOMAIN_FINAL/assets/images/ck-01-hero-workspace.jpg" />
```
KODE PENGGANTI:
```html
<meta name="twitter:card" content="summary_large_image" />
  <meta name="twitter:title" content="GANTI_DENGAN_JUDUL_TWITTER_KEUNGGULAN" />
  <meta name="twitter:description" content="GANTI_DENGAN_DESKRIPSI_TWITTER_KEUNGGULAN" />
  <meta name="twitter:image" content="https://DOMAIN_FINAL_ANDA.COM/assets/images/ck-01-hero-workspace.jpg" />
```
Yang diubah: `twitter:title`, `twitter:description`, dan URL publik `twitter:image`.  
Pemeriksaan: pastikan URL gambar dapat diakses publik via HTTPS.

**G. Heading Utama (`<h1>`)** — File: `pages/keunggulan-standar.html` | Cari dengan Ctrl+F: `<h1`

KODE SAAT INI:
```html
<h1 class="page-title" data-i18n="keunggulan.title">Standar kenyamanan ruang yang terukur, transparan, dan mudah dirawat.</h1>
```
KODE PENGGANTI (pertahankan `class` dan `data-i18n`):
```html
<h1 class="page-title" data-i18n="keunggulan.title">GANTI_DENGAN_HEADING_UTAMA_HALAMAN</h1>
```
Yang diubah: isi teks heading (serta kunci `data-i18n` yang sama di `assets/js/translations.js`).  
Pemeriksaan: pastikan tetap hanya ada **satu** tag `<h1>` per halaman.

**H. Contoh Gambar & Alt Text** — File: `pages/keunggulan-standar.html` | Cari dengan Ctrl+F: `<img src=`

KODE SAAT INI:
```html
<img src="../assets/images/ck-10-standard-acoustic.svg" width="800" height="600" loading="lazy" data-i18n-alt="alt.plateStandards" alt="Diagram tiga pilar standar kenyamanan ruang: akustik, cahaya sirkadian, dan ergonomi" />
```
KODE PENGGANTI (pertahankan `src`, `width`, `height`, `loading`, dan `data-i18n-alt`):
```html
<img src="../assets/images/ck-10-standard-acoustic.svg" width="800" height="600" loading="lazy" data-i18n-alt="GANTI_DENGAN_DESKRIPSI_GAMBAR_YANG_AKURAT" alt="GANTI_DENGAN_DESKRIPSI_GAMBAR_YANG_AKURAT" />
```
Yang diubah: hanya nilai atribut `alt` (dan perbarui kunci `alt.plateStandards` di `assets/js/translations.js`).  
Pemeriksaan: pastikan gambar tampil tajam dan `alt` menjelaskan objek foto secara alami.

**I. Structured Data / JSON-LD** — File: `pages/keunggulan-standar.html` | Cari dengan Ctrl+F: `application/ld+json`

KODE SAAT INI:
```html
<script type="application/ld+json">
  {
    "@context": "https://schema.org",
    "@type": "WebPage",
    "name": "Keunggulan & Standar — Citra Karya",
    "url": "https://GANTI_DENGAN_DOMAIN_FINAL/pages/keunggulan-standar.html",
    "description": "Standar kenyamanan internal dan komitmen layanan Citra Karya."
  }
  </script>
```
KODE PENGGANTI:
```html
<script type="application/ld+json">
  {
    "@context": "https://schema.org",
    "@type": "WebPage",
    "name": "Keunggulan & Standar — NAMA_BRAND_FINAL",
    "url": "https://DOMAIN_FINAL_ANDA.COM/pages/keunggulan-standar.html",
    "description": "Standar kenyamanan internal dan komitmen layanan NAMA_BRAND_FINAL."
  }
  </script>
```
Yang diubah: sesuaikan `name`, `url`, `description`, serta alamat/telepon (pada `index.html`) dengan data asli bisnis.  
Pemeriksaan: uji melalui [Google Rich Results Test](https://search.google.com/test/rich-results) atau Schema Markup Validator.

**J. Favicon** — File: `pages/keunggulan-standar.html` | Cari dengan Ctrl+F: `rel="icon"`

KODE SAAT INI:
```html
<link rel="icon" type="image/svg+xml" href="../favicon.svg" />
```
KODE PENGGANTI (bila mengganti format ke PNG):
```html
<link rel="icon" type="image/png" href="../favicon.png" />
```
Yang diubah: `type` dan `href` bila menggunakan file selain `favicon.svg`.  
Pemeriksaan: muat ulang halaman dan cek ikon pada tab browser.

**K. Breadcrumb & Tautan Internal** — File: `pages/keunggulan-standar.html` | Cari dengan Ctrl+F: `class="breadcrumb"`

KODE SAAT INI:
```html
<nav class="breadcrumb" aria-label="Breadcrumb"><a href="../index.html" data-i18n="common.home">Beranda</a><span aria-hidden="true">/</span><span data-i18n="nav.p07">Keunggulan &amp; Standar</span></nav>
```
KODE PENGGANTI (bila mengganti nama file atau label halaman):
```html
<nav class="breadcrumb" aria-label="Breadcrumb"><a href="../index.html" data-i18n="common.home">Beranda</a><span aria-hidden="true">/</span><span data-i18n="nav.p07">Keunggulan &amp; Standar</span></nav>
```
Yang diubah: sesuaikan atribut `href` hanya bila nama file `index.html` atau `pages/*.html` diubah; perbarui label juga di `assets/js/translations.js`.  
Pemeriksaan: klik tautan breadcrumb dan pastikan mengarah ke Beranda tanpa `404`.

### 7A.8. Halaman 08: Portofolio & Proyek (`pages/portofolio-proyek.html`)

**A. Title Tag** — File: `pages/portofolio-proyek.html` | Cari dengan Ctrl+F: `<title>`

KODE SAAT INI:
```html
<title>Portofolio &amp; Proyek — Citra Karya</title>
```
KODE PENGGANTI:
```html
<title>GANTI_DENGAN_JUDUL_UNIK_PORTOFOLIO — NAMA_BRAND_FINAL</title>
```
Yang diubah: teks di dalam tag `<title>...</title>` (juga sesuaikan `seo.portofolio.title` di `assets/js/translations.js`).  
Pemeriksaan: buka halaman di browser dan cek judul tab browser sudah unik dan tidak melebihi ~60 karakter.

**B. Meta Description** — File: `pages/portofolio-proyek.html` | Cari dengan Ctrl+F: `name="description"`

KODE SAAT INI:
```html
<meta name="description" content="Lihat dokumentasi proyek, galeri interaktif dengan lightbox, peran perusahaan, dan ringkasan hasil yang telah dirancang Citra Karya." />
```
KODE PENGGANTI:
```html
<meta name="description" content="GANTI_DENGAN_DESKRIPSI_UNIK_120_160_KARAKTER_UNTUK_HALAMAN_PORTOFOLIO" />
```
Yang diubah: hanya nilai atribut `content` (juga sesuaikan `seo.portofolio.desc` di `assets/js/translations.js`).  
Pemeriksaan: lihat `View Page Source` dan pastikan tag muncul satu kali.

**C. Canonical URL** — File: `pages/portofolio-proyek.html` | Cari dengan Ctrl+F: `rel="canonical"`

KODE SAAT INI:
```html
<link rel="canonical" href="https://GANTI_DENGAN_DOMAIN_FINAL/pages/portofolio-proyek.html" />
```
KODE PENGGANTI:
```html
<link rel="canonical" href="https://DOMAIN_FINAL_ANDA.COM/pages/portofolio-proyek.html" />
```
Yang diubah: ganti `GANTI_DENGAN_DOMAIN_FINAL` dengan domain HTTPS produksi Anda.  
Pemeriksaan: pastikan URL mengarah ke halaman ini sendiri tanpa typo.

**D. Meta Robots** — File: `pages/portofolio-proyek.html` | Cari dengan Ctrl+F: `name="robots"`

KODE SAAT INI:
```html
<meta name="robots" content="index, follow" />
```
KODE PENGGANTI (pertahankan untuk halaman publik yang ingin diindeks):
```html
<meta name="robots" content="index, follow" />
```
Yang diubah: tidak perlu diubah kecuali halaman memang tidak boleh diindeks (`noindex, nofollow`).  
Pemeriksaan: pastikan halaman produksi tidak sengaja memakai `noindex`.

**E. Open Graph** — File: `pages/portofolio-proyek.html` | Cari dengan Ctrl+F: `property="og:title"`

KODE SAAT INI:
```html
<meta property="og:type" content="website" />
  <meta property="og:site_name" content="Citra Karya" />
  <meta property="og:title" content="Portofolio &amp; Proyek — Citra Karya" />
  <meta property="og:description" content="Lihat dokumentasi proyek, galeri interaktif dengan lightbox, peran perusahaan, dan ringkasan hasil yang telah dirancang Citra Karya." />
  <meta property="og:url" content="https://GANTI_DENGAN_DOMAIN_FINAL/pages/portofolio-proyek.html" />
  <meta property="og:image" content="https://GANTI_DENGAN_DOMAIN_FINAL/assets/images/ck-05-project-atrium.jpg" />
  <meta property="og:locale" content="id_ID" />
```
KODE PENGGANTI:
```html
<meta property="og:type" content="website" />
  <meta property="og:site_name" content="NAMA_BRAND_FINAL" />
  <meta property="og:title" content="GANTI_DENGAN_JUDUL_OG_PORTOFOLIO" />
  <meta property="og:description" content="GANTI_DENGAN_DESKRIPSI_OG_PORTOFOLIO" />
  <meta property="og:url" content="https://DOMAIN_FINAL_ANDA.COM/pages/portofolio-proyek.html" />
  <meta property="og:image" content="https://DOMAIN_FINAL_ANDA.COM/assets/images/ck-05-project-atrium.jpg" />
  <meta property="og:locale" content="id_ID" />
```
Yang diubah: `og:site_name`, `og:title`, `og:description`, `og:url`, dan domain pada `og:image`.  
Pemeriksaan: uji tautan menggunakan Facebook Sharing Debugger atau LinkedIn Post Inspector setelah tayang.

**F. Twitter / X Card** — File: `pages/portofolio-proyek.html` | Cari dengan Ctrl+F: `name="twitter:card"`

KODE SAAT INI:
```html
<meta name="twitter:card" content="summary_large_image" />
  <meta name="twitter:title" content="Portofolio &amp; Proyek — Citra Karya" />
  <meta name="twitter:description" content="Lihat dokumentasi proyek, galeri interaktif dengan lightbox, peran perusahaan, dan ringkasan hasil yang telah dirancang Citra Karya." />
  <meta name="twitter:image" content="https://GANTI_DENGAN_DOMAIN_FINAL/assets/images/ck-05-project-atrium.jpg" />
```
KODE PENGGANTI:
```html
<meta name="twitter:card" content="summary_large_image" />
  <meta name="twitter:title" content="GANTI_DENGAN_JUDUL_TWITTER_PORTOFOLIO" />
  <meta name="twitter:description" content="GANTI_DENGAN_DESKRIPSI_TWITTER_PORTOFOLIO" />
  <meta name="twitter:image" content="https://DOMAIN_FINAL_ANDA.COM/assets/images/ck-05-project-atrium.jpg" />
```
Yang diubah: `twitter:title`, `twitter:description`, dan URL publik `twitter:image`.  
Pemeriksaan: pastikan URL gambar dapat diakses publik via HTTPS.

**G. Heading Utama (`<h1>`)** — File: `pages/portofolio-proyek.html` | Cari dengan Ctrl+F: `<h1`

KODE SAAT INI:
```html
<h1 class="page-title" data-i18n="portofolio.title">Dokumentasi karya, ruang, dan studi konsep pilihan Citra Karya.</h1>
```
KODE PENGGANTI (pertahankan `class` dan `data-i18n`):
```html
<h1 class="page-title" data-i18n="portofolio.title">GANTI_DENGAN_HEADING_UTAMA_HALAMAN</h1>
```
Yang diubah: isi teks heading (serta kunci `data-i18n` yang sama di `assets/js/translations.js`).  
Pemeriksaan: pastikan tetap hanya ada **satu** tag `<h1>` per halaman.

**H. Contoh Gambar & Alt Text** — File: `pages/portofolio-proyek.html` | Cari dengan Ctrl+F: `<img src=`

KODE SAAT INI:
```html
<img src="../assets/images/ck-01-hero-workspace.jpg" width="800" height="600" loading="lazy" data-i18n-alt="alt.hero" alt="Lounge kantor utama kontemporer Citra Karya dengan lengkungan plester hangat dan sofa plum" />
```
KODE PENGGANTI (pertahankan `src`, `width`, `height`, `loading`, dan `data-i18n-alt`):
```html
<img src="../assets/images/ck-01-hero-workspace.jpg" width="800" height="600" loading="lazy" data-i18n-alt="GANTI_DENGAN_DESKRIPSI_GAMBAR_YANG_AKURAT" alt="GANTI_DENGAN_DESKRIPSI_GAMBAR_YANG_AKURAT" />
```
Yang diubah: hanya nilai atribut `alt` (dan perbarui kunci `alt.hero` di `assets/js/translations.js`).  
Pemeriksaan: pastikan gambar tampil tajam dan `alt` menjelaskan objek foto secara alami.

**I. Structured Data / JSON-LD** — File: `pages/portofolio-proyek.html` | Cari dengan Ctrl+F: `application/ld+json`

KODE SAAT INI:
```html
<script type="application/ld+json">
  {
    "@context": "https://schema.org",
    "@type": "CollectionPage",
    "name": "Portofolio & Proyek — Citra Karya",
    "url": "https://GANTI_DENGAN_DOMAIN_FINAL/pages/portofolio-proyek.html",
    "description": "Galeri proyek dan dokumentasi ruang kerja rancangan Citra Karya."
  }
  </script>
```
KODE PENGGANTI:
```html
<script type="application/ld+json">
  {
    "@context": "https://schema.org",
    "@type": "CollectionPage",
    "name": "Portofolio & Proyek — NAMA_BRAND_FINAL",
    "url": "https://DOMAIN_FINAL_ANDA.COM/pages/portofolio-proyek.html",
    "description": "Galeri proyek dan dokumentasi ruang kerja rancangan NAMA_BRAND_FINAL."
  }
  </script>
```
Yang diubah: sesuaikan `name`, `url`, `description`, serta alamat/telepon (pada `index.html`) dengan data asli bisnis.  
Pemeriksaan: uji melalui [Google Rich Results Test](https://search.google.com/test/rich-results) atau Schema Markup Validator.

**J. Favicon** — File: `pages/portofolio-proyek.html` | Cari dengan Ctrl+F: `rel="icon"`

KODE SAAT INI:
```html
<link rel="icon" type="image/svg+xml" href="../favicon.svg" />
```
KODE PENGGANTI (bila mengganti format ke PNG):
```html
<link rel="icon" type="image/png" href="../favicon.png" />
```
Yang diubah: `type` dan `href` bila menggunakan file selain `favicon.svg`.  
Pemeriksaan: muat ulang halaman dan cek ikon pada tab browser.

**K. Breadcrumb & Tautan Internal** — File: `pages/portofolio-proyek.html` | Cari dengan Ctrl+F: `class="breadcrumb"`

KODE SAAT INI:
```html
<nav class="breadcrumb" aria-label="Breadcrumb"><a href="../index.html" data-i18n="common.home">Beranda</a><span aria-hidden="true">/</span><span data-i18n="nav.p08">Portofolio &amp; Proyek</span></nav>
```
KODE PENGGANTI (bila mengganti nama file atau label halaman):
```html
<nav class="breadcrumb" aria-label="Breadcrumb"><a href="../index.html" data-i18n="common.home">Beranda</a><span aria-hidden="true">/</span><span data-i18n="nav.p08">Portofolio &amp; Proyek</span></nav>
```
Yang diubah: sesuaikan atribut `href` hanya bila nama file `index.html` atau `pages/*.html` diubah; perbarui label juga di `assets/js/translations.js`.  
Pemeriksaan: klik tautan breadcrumb dan pastikan mengarah ke Beranda tanpa `404`.

### 7A.9. Halaman 09: Studi Kasus (`pages/studi-kasus.html`)

**A. Title Tag** — File: `pages/studi-kasus.html` | Cari dengan Ctrl+F: `<title>`

KODE SAAT INI:
```html
<title>Studi Kasus — Citra Karya</title>
```
KODE PENGGANTI:
```html
<title>GANTI_DENGAN_JUDUL_UNIK_KASUS — NAMA_BRAND_FINAL</title>
```
Yang diubah: teks di dalam tag `<title>...</title>` (juga sesuaikan `seo.kasus.title` di `assets/js/translations.js`).  
Pemeriksaan: buka halaman di browser dan cek judul tab browser sudah unik dan tidak melebihi ~60 karakter.

**B. Meta Description** — File: `pages/studi-kasus.html` | Cari dengan Ctrl+F: `name="description"`

KODE SAAT INI:
```html
<meta name="description" content="Ulasan mendalam mengenai latar masalah, pendekatan strategi, proses penataan, dan hasil ilustrasi studi kasus proyek Citra Karya." />
```
KODE PENGGANTI:
```html
<meta name="description" content="GANTI_DENGAN_DESKRIPSI_UNIK_120_160_KARAKTER_UNTUK_HALAMAN_KASUS" />
```
Yang diubah: hanya nilai atribut `content` (juga sesuaikan `seo.kasus.desc` di `assets/js/translations.js`).  
Pemeriksaan: lihat `View Page Source` dan pastikan tag muncul satu kali.

**C. Canonical URL** — File: `pages/studi-kasus.html` | Cari dengan Ctrl+F: `rel="canonical"`

KODE SAAT INI:
```html
<link rel="canonical" href="https://GANTI_DENGAN_DOMAIN_FINAL/pages/studi-kasus.html" />
```
KODE PENGGANTI:
```html
<link rel="canonical" href="https://DOMAIN_FINAL_ANDA.COM/pages/studi-kasus.html" />
```
Yang diubah: ganti `GANTI_DENGAN_DOMAIN_FINAL` dengan domain HTTPS produksi Anda.  
Pemeriksaan: pastikan URL mengarah ke halaman ini sendiri tanpa typo.

**D. Meta Robots** — File: `pages/studi-kasus.html` | Cari dengan Ctrl+F: `name="robots"`

KODE SAAT INI:
```html
<meta name="robots" content="index, follow" />
```
KODE PENGGANTI (pertahankan untuk halaman publik yang ingin diindeks):
```html
<meta name="robots" content="index, follow" />
```
Yang diubah: tidak perlu diubah kecuali halaman memang tidak boleh diindeks (`noindex, nofollow`).  
Pemeriksaan: pastikan halaman produksi tidak sengaja memakai `noindex`.

**E. Open Graph** — File: `pages/studi-kasus.html` | Cari dengan Ctrl+F: `property="og:title"`

KODE SAAT INI:
```html
<meta property="og:type" content="website" />
  <meta property="og:site_name" content="Citra Karya" />
  <meta property="og:title" content="Studi Kasus — Citra Karya" />
  <meta property="og:description" content="Ulasan mendalam mengenai latar masalah, pendekatan strategi, proses penataan, dan hasil ilustrasi studi kasus proyek Citra Karya." />
  <meta property="og:url" content="https://GANTI_DENGAN_DOMAIN_FINAL/pages/studi-kasus.html" />
  <meta property="og:image" content="https://GANTI_DENGAN_DOMAIN_FINAL/assets/images/ck-06-project-boardroom.jpg" />
  <meta property="og:locale" content="id_ID" />
```
KODE PENGGANTI:
```html
<meta property="og:type" content="website" />
  <meta property="og:site_name" content="NAMA_BRAND_FINAL" />
  <meta property="og:title" content="GANTI_DENGAN_JUDUL_OG_KASUS" />
  <meta property="og:description" content="GANTI_DENGAN_DESKRIPSI_OG_KASUS" />
  <meta property="og:url" content="https://DOMAIN_FINAL_ANDA.COM/pages/studi-kasus.html" />
  <meta property="og:image" content="https://DOMAIN_FINAL_ANDA.COM/assets/images/ck-06-project-boardroom.jpg" />
  <meta property="og:locale" content="id_ID" />
```
Yang diubah: `og:site_name`, `og:title`, `og:description`, `og:url`, dan domain pada `og:image`.  
Pemeriksaan: uji tautan menggunakan Facebook Sharing Debugger atau LinkedIn Post Inspector setelah tayang.

**F. Twitter / X Card** — File: `pages/studi-kasus.html` | Cari dengan Ctrl+F: `name="twitter:card"`

KODE SAAT INI:
```html
<meta name="twitter:card" content="summary_large_image" />
  <meta name="twitter:title" content="Studi Kasus — Citra Karya" />
  <meta name="twitter:description" content="Ulasan mendalam mengenai latar masalah, pendekatan strategi, proses penataan, dan hasil ilustrasi studi kasus proyek Citra Karya." />
  <meta name="twitter:image" content="https://GANTI_DENGAN_DOMAIN_FINAL/assets/images/ck-06-project-boardroom.jpg" />
```
KODE PENGGANTI:
```html
<meta name="twitter:card" content="summary_large_image" />
  <meta name="twitter:title" content="GANTI_DENGAN_JUDUL_TWITTER_KASUS" />
  <meta name="twitter:description" content="GANTI_DENGAN_DESKRIPSI_TWITTER_KASUS" />
  <meta name="twitter:image" content="https://DOMAIN_FINAL_ANDA.COM/assets/images/ck-06-project-boardroom.jpg" />
```
Yang diubah: `twitter:title`, `twitter:description`, dan URL publik `twitter:image`.  
Pemeriksaan: pastikan URL gambar dapat diakses publik via HTTPS.

**G. Heading Utama (`<h1>`)** — File: `pages/studi-kasus.html` | Cari dengan Ctrl+F: `<h1`

KODE SAAT INI:
```html
<h1 class="page-title" data-i18n="kasus.title">Dari tantangan nyata menjadi solusi ruang yang berdampak.</h1>
```
KODE PENGGANTI (pertahankan `class` dan `data-i18n`):
```html
<h1 class="page-title" data-i18n="kasus.title">GANTI_DENGAN_HEADING_UTAMA_HALAMAN</h1>
```
Yang diubah: isi teks heading (serta kunci `data-i18n` yang sama di `assets/js/translations.js`).  
Pemeriksaan: pastikan tetap hanya ada **satu** tag `<h1>` per halaman.

**H. Contoh Gambar & Alt Text** — File: `pages/studi-kasus.html` | Cari dengan Ctrl+F: `<img src=`

KODE SAAT INI:
```html
<img src="../assets/images/ck-12-case-study-flow.svg" width="800" height="600" loading="lazy" data-i18n-alt="alt.plateBeforeAfter" alt="Diagram perbandingan alokasi ruang kerja sebelum dan sesudah penataan" />
```
KODE PENGGANTI (pertahankan `src`, `width`, `height`, `loading`, dan `data-i18n-alt`):
```html
<img src="../assets/images/ck-12-case-study-flow.svg" width="800" height="600" loading="lazy" data-i18n-alt="GANTI_DENGAN_DESKRIPSI_GAMBAR_YANG_AKURAT" alt="GANTI_DENGAN_DESKRIPSI_GAMBAR_YANG_AKURAT" />
```
Yang diubah: hanya nilai atribut `alt` (dan perbarui kunci `alt.plateBeforeAfter` di `assets/js/translations.js`).  
Pemeriksaan: pastikan gambar tampil tajam dan `alt` menjelaskan objek foto secara alami.

**I. Structured Data / JSON-LD** — File: `pages/studi-kasus.html` | Cari dengan Ctrl+F: `application/ld+json`

KODE SAAT INI:
```html
<script type="application/ld+json">
  {
    "@context": "https://schema.org",
    "@type": "WebPage",
    "name": "Studi Kasus — Citra Karya",
    "url": "https://GANTI_DENGAN_DOMAIN_FINAL/pages/studi-kasus.html",
    "description": "Studi kasus transformasi ruang kerja dan budaya perusahaan oleh Citra Karya."
  }
  </script>
```
KODE PENGGANTI:
```html
<script type="application/ld+json">
  {
    "@context": "https://schema.org",
    "@type": "WebPage",
    "name": "Studi Kasus — NAMA_BRAND_FINAL",
    "url": "https://DOMAIN_FINAL_ANDA.COM/pages/studi-kasus.html",
    "description": "Studi kasus transformasi ruang kerja dan budaya perusahaan oleh NAMA_BRAND_FINAL."
  }
  </script>
```
Yang diubah: sesuaikan `name`, `url`, `description`, serta alamat/telepon (pada `index.html`) dengan data asli bisnis.  
Pemeriksaan: uji melalui [Google Rich Results Test](https://search.google.com/test/rich-results) atau Schema Markup Validator.

**J. Favicon** — File: `pages/studi-kasus.html` | Cari dengan Ctrl+F: `rel="icon"`

KODE SAAT INI:
```html
<link rel="icon" type="image/svg+xml" href="../favicon.svg" />
```
KODE PENGGANTI (bila mengganti format ke PNG):
```html
<link rel="icon" type="image/png" href="../favicon.png" />
```
Yang diubah: `type` dan `href` bila menggunakan file selain `favicon.svg`.  
Pemeriksaan: muat ulang halaman dan cek ikon pada tab browser.

**K. Breadcrumb & Tautan Internal** — File: `pages/studi-kasus.html` | Cari dengan Ctrl+F: `class="breadcrumb"`

KODE SAAT INI:
```html
<nav class="breadcrumb" aria-label="Breadcrumb"><a href="../index.html" data-i18n="common.home">Beranda</a><span aria-hidden="true">/</span><span data-i18n="nav.p09">Studi Kasus</span></nav>
```
KODE PENGGANTI (bila mengganti nama file atau label halaman):
```html
<nav class="breadcrumb" aria-label="Breadcrumb"><a href="../index.html" data-i18n="common.home">Beranda</a><span aria-hidden="true">/</span><span data-i18n="nav.p09">Studi Kasus</span></nav>
```
Yang diubah: sesuaikan atribut `href` hanya bila nama file `index.html` atau `pages/*.html` diubah; perbarui label juga di `assets/js/translations.js`.  
Pemeriksaan: klik tautan breadcrumb dan pastikan mengarah ke Beranda tanpa `404`.

### 7A.10. Halaman 10: Klien, Mitra & Kontak (`pages/klien-mitra.html`)

**A. Title Tag** — File: `pages/klien-mitra.html` | Cari dengan Ctrl+F: `<title>`

KODE SAAT INI:
```html
<title>Klien, Mitra &amp; Kontak — Citra Karya</title>
```
KODE PENGGANTI:
```html
<title>GANTI_DENGAN_JUDUL_UNIK_KLIEN — NAMA_BRAND_FINAL</title>
```
Yang diubah: teks di dalam tag `<title>...</title>` (juga sesuaikan `seo.klien.title` di `assets/js/translations.js`).  
Pemeriksaan: buka halaman di browser dan cek judul tab browser sudah unik dan tidak melebihi ~60 karakter.

**B. Meta Description** — File: `pages/klien-mitra.html` | Cari dengan Ctrl+F: `name="description"`

KODE SAAT INI:
```html
<meta name="description" content="Daftar contoh klien dan mitra kolaborasi, ulasan pelanggan, FAQ umum, formulir konsultasi demo, serta lokasi kantor Citra Karya." />
```
KODE PENGGANTI:
```html
<meta name="description" content="GANTI_DENGAN_DESKRIPSI_UNIK_120_160_KARAKTER_UNTUK_HALAMAN_KLIEN" />
```
Yang diubah: hanya nilai atribut `content` (juga sesuaikan `seo.klien.desc` di `assets/js/translations.js`).  
Pemeriksaan: lihat `View Page Source` dan pastikan tag muncul satu kali.

**C. Canonical URL** — File: `pages/klien-mitra.html` | Cari dengan Ctrl+F: `rel="canonical"`

KODE SAAT INI:
```html
<link rel="canonical" href="https://GANTI_DENGAN_DOMAIN_FINAL/pages/klien-mitra.html" />
```
KODE PENGGANTI:
```html
<link rel="canonical" href="https://DOMAIN_FINAL_ANDA.COM/pages/klien-mitra.html" />
```
Yang diubah: ganti `GANTI_DENGAN_DOMAIN_FINAL` dengan domain HTTPS produksi Anda.  
Pemeriksaan: pastikan URL mengarah ke halaman ini sendiri tanpa typo.

**D. Meta Robots** — File: `pages/klien-mitra.html` | Cari dengan Ctrl+F: `name="robots"`

KODE SAAT INI:
```html
<meta name="robots" content="index, follow" />
```
KODE PENGGANTI (pertahankan untuk halaman publik yang ingin diindeks):
```html
<meta name="robots" content="index, follow" />
```
Yang diubah: tidak perlu diubah kecuali halaman memang tidak boleh diindeks (`noindex, nofollow`).  
Pemeriksaan: pastikan halaman produksi tidak sengaja memakai `noindex`.

**E. Open Graph** — File: `pages/klien-mitra.html` | Cari dengan Ctrl+F: `property="og:title"`

KODE SAAT INI:
```html
<meta property="og:type" content="website" />
  <meta property="og:site_name" content="Citra Karya" />
  <meta property="og:title" content="Klien, Mitra &amp; Kontak — Citra Karya" />
  <meta property="og:description" content="Daftar contoh klien dan mitra kolaborasi, ulasan pelanggan, FAQ umum, formulir konsultasi demo, serta lokasi kantor Citra Karya." />
  <meta property="og:url" content="https://GANTI_DENGAN_DOMAIN_FINAL/pages/klien-mitra.html" />
  <meta property="og:image" content="https://GANTI_DENGAN_DOMAIN_FINAL/assets/images/ck-01-hero-workspace.jpg" />
  <meta property="og:locale" content="id_ID" />
```
KODE PENGGANTI:
```html
<meta property="og:type" content="website" />
  <meta property="og:site_name" content="NAMA_BRAND_FINAL" />
  <meta property="og:title" content="GANTI_DENGAN_JUDUL_OG_KLIEN" />
  <meta property="og:description" content="GANTI_DENGAN_DESKRIPSI_OG_KLIEN" />
  <meta property="og:url" content="https://DOMAIN_FINAL_ANDA.COM/pages/klien-mitra.html" />
  <meta property="og:image" content="https://DOMAIN_FINAL_ANDA.COM/assets/images/ck-01-hero-workspace.jpg" />
  <meta property="og:locale" content="id_ID" />
```
Yang diubah: `og:site_name`, `og:title`, `og:description`, `og:url`, dan domain pada `og:image`.  
Pemeriksaan: uji tautan menggunakan Facebook Sharing Debugger atau LinkedIn Post Inspector setelah tayang.

**F. Twitter / X Card** — File: `pages/klien-mitra.html` | Cari dengan Ctrl+F: `name="twitter:card"`

KODE SAAT INI:
```html
<meta name="twitter:card" content="summary_large_image" />
  <meta name="twitter:title" content="Klien, Mitra &amp; Kontak — Citra Karya" />
  <meta name="twitter:description" content="Daftar contoh klien dan mitra kolaborasi, ulasan pelanggan, FAQ umum, formulir konsultasi demo, serta lokasi kantor Citra Karya." />
  <meta name="twitter:image" content="https://GANTI_DENGAN_DOMAIN_FINAL/assets/images/ck-01-hero-workspace.jpg" />
```
KODE PENGGANTI:
```html
<meta name="twitter:card" content="summary_large_image" />
  <meta name="twitter:title" content="GANTI_DENGAN_JUDUL_TWITTER_KLIEN" />
  <meta name="twitter:description" content="GANTI_DENGAN_DESKRIPSI_TWITTER_KLIEN" />
  <meta name="twitter:image" content="https://DOMAIN_FINAL_ANDA.COM/assets/images/ck-01-hero-workspace.jpg" />
```
Yang diubah: `twitter:title`, `twitter:description`, dan URL publik `twitter:image`.  
Pemeriksaan: pastikan URL gambar dapat diakses publik via HTTPS.

**G. Heading Utama (`<h1>`)** — File: `pages/klien-mitra.html` | Cari dengan Ctrl+F: `<h1`

KODE SAAT INI:
```html
<h1 class="page-title" data-i18n="klien.title">Ekosistem kolaborasi lintas sektor dan akses konsultasi langsung.</h1>
```
KODE PENGGANTI (pertahankan `class` dan `data-i18n`):
```html
<h1 class="page-title" data-i18n="klien.title">GANTI_DENGAN_HEADING_UTAMA_HALAMAN</h1>
```
Yang diubah: isi teks heading (serta kunci `data-i18n` yang sama di `assets/js/translations.js`).  
Pemeriksaan: pastikan tetap hanya ada **satu** tag `<h1>` per halaman.

**H. Contoh Gambar & Alt Text** — File: `pages/klien-mitra.html` | Cari dengan Ctrl+F: `<img src=`

KODE SAAT INI:
```html
<img src="../assets/images/ck-14-partners-ecosystem.svg" width="800" height="600" loading="lazy" data-i18n-alt="alt.plateEcosystem" alt="Peta ekosistem kolaborasi klien dan mitra spesialis Citra Karya" />
```
KODE PENGGANTI (pertahankan `src`, `width`, `height`, `loading`, dan `data-i18n-alt`):
```html
<img src="../assets/images/ck-14-partners-ecosystem.svg" width="800" height="600" loading="lazy" data-i18n-alt="GANTI_DENGAN_DESKRIPSI_GAMBAR_YANG_AKURAT" alt="GANTI_DENGAN_DESKRIPSI_GAMBAR_YANG_AKURAT" />
```
Yang diubah: hanya nilai atribut `alt` (dan perbarui kunci `alt.plateEcosystem` di `assets/js/translations.js`).  
Pemeriksaan: pastikan gambar tampil tajam dan `alt` menjelaskan objek foto secara alami.

**I. Structured Data / JSON-LD** — File: `pages/klien-mitra.html` | Cari dengan Ctrl+F: `application/ld+json`

KODE SAAT INI:
```html
<script type="application/ld+json">
  {
    "@context": "https://schema.org",
    "@type": "ContactPage",
    "name": "Klien, Mitra & Kontak — Citra Karya",
    "url": "https://GANTI_DENGAN_DOMAIN_FINAL/pages/klien-mitra.html",
    "description": "Daftar mitra, testimoni, FAQ, formulir konsultasi demo, dan lokasi Citra Karya."
  }
  </script>
```
KODE PENGGANTI:
```html
<script type="application/ld+json">
  {
    "@context": "https://schema.org",
    "@type": "ContactPage",
    "name": "Klien, Mitra & Kontak — NAMA_BRAND_FINAL",
    "url": "https://DOMAIN_FINAL_ANDA.COM/pages/klien-mitra.html",
    "description": "Daftar mitra, testimoni, FAQ, formulir konsultasi demo, dan lokasi NAMA_BRAND_FINAL."
  }
  </script>
```
Yang diubah: sesuaikan `name`, `url`, `description`, serta alamat/telepon (pada `index.html`) dengan data asli bisnis.  
Pemeriksaan: uji melalui [Google Rich Results Test](https://search.google.com/test/rich-results) atau Schema Markup Validator.

**J. Favicon** — File: `pages/klien-mitra.html` | Cari dengan Ctrl+F: `rel="icon"`

KODE SAAT INI:
```html
<link rel="icon" type="image/svg+xml" href="../favicon.svg" />
```
KODE PENGGANTI (bila mengganti format ke PNG):
```html
<link rel="icon" type="image/png" href="../favicon.png" />
```
Yang diubah: `type` dan `href` bila menggunakan file selain `favicon.svg`.  
Pemeriksaan: muat ulang halaman dan cek ikon pada tab browser.

**K. Breadcrumb & Tautan Internal** — File: `pages/klien-mitra.html` | Cari dengan Ctrl+F: `class="breadcrumb"`

KODE SAAT INI:
```html
<nav class="breadcrumb" aria-label="Breadcrumb"><a href="../index.html" data-i18n="common.home">Beranda</a><span aria-hidden="true">/</span><span data-i18n="nav.p10">Klien &amp; Mitra</span></nav>
```
KODE PENGGANTI (bila mengganti nama file atau label halaman):
```html
<nav class="breadcrumb" aria-label="Breadcrumb"><a href="../index.html" data-i18n="common.home">Beranda</a><span aria-hidden="true">/</span><span data-i18n="nav.p10">Klien &amp; Mitra</span></nav>
```
Yang diubah: sesuaikan atribut `href` hanya bila nama file `index.html` atau `pages/*.html` diubah; perbarui label juga di `assets/js/translations.js`.  
Pemeriksaan: klik tautan breadcrumb dan pastikan mengarah ke Beranda tanpa `404`.

## 8. Technical SEO: `sitemap.xml` & `robots.txt`

Cari dan ganti seluruh teks `GANTI_DENGAN_DOMAIN_FINAL` pada:

1. `sitemap.xml` — berisi daftar seluruh 10 URL halaman final.

2. `robots.txt` — berisi baris `Sitemap: https://GANTI_DENGAN_DOMAIN_FINAL/sitemap.xml`.


Potongan aktual `robots.txt`:
```text
User-agent: *
Allow: /

Sitemap: https://GANTI_DENGAN_DOMAIN_FINAL/sitemap.xml
```

## 9. Pengemasan & Publikasi

Setelah seluruh item `WAJIB DIGANTI` selesai:

1. Periksa ulang dengan daftar centang di `CHECKLIST_SEBELUM_PUBLIKASI.md`.

2. Unggah **isi** folder `Citra_Karya_WEBSITE/` ke root publik hosting (`public_html/`, Cloudflare Pages, Netlify, atau Vercel Static).

3. Pastikan HTTPS aktif dan redirect HTTP→HTTPS berjalan.
