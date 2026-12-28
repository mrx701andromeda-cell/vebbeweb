# README PANDUAN PENGGANTIAN — SAGARA PROPERTI (D091)

Panduan ini disusun khusus mengikuti struktur aktual folder `SAGARA_PROPERTI_WEBSITE/` untuk mengganti seluruh elemen demo menjadi website resmi milik pelanggan.

Keterangan status:
- **WAJIB DIGANTI** — Harus diubah sebelum website dipublikasikan.
- **OPSIONAL** — Diubah hanya jika pelanggan memiliki data/aset terkait.
- **SUDAH DIKONFIGURASI** — Telah aktif di kode sumber.
- **BUTUH PIHAK KETIGA** — Memerlukan akun/layanan eksternal di luar paket statis.
- **TIDAK DIGUNAKAN** — Tidak ada pada website ini.

---

## 1. Identitas, Branding & Tampilan

| Item / Bagian | Status | Data yang Harus Disiapkan | Lokasi File Aktual | Cara Mengganti / Mengonfigurasi | Cara Memeriksa Hasil |
|---|---|---|---|---|---|
| Nama Brand & Wordmark | WAJIB DIGANTI | Nama resmi bisnis | Semua 10 file `.html` (`<header>`, `<footer>`, `<div class="drawer-header">`) dan `assets/js/translations.js` (`brandName`) | Cari teks `SAGARA` / `Sagara Properti` dan ganti dengan nama brand pelanggan | Buka seluruh 10 halaman dan pastikan tidak ada nama demo tersisa |
| Favicon | OPSIONAL | File SVG/PNG ikon brand persegi (min. 64x64 px) | `favicon.svg` (root) | Timpa file `favicon.svg` dengan logo ikon pelanggan | Muat ulang browser dan cek ikon di tab |
| Palet Warna | OPSIONAL | Kode warna HEX brand (utama, netral, aksen) | `assets/css/style.css` (`:root`) | Ubah variabel `--terracotta-500`, `--sand-100`, `--olive-900` | Pastikan kontras teks tetap terbaca jelas (WCAG AA) |
| Tipografi / Font | SUDAH DIKONFIGURASI | Font alternatif bila diinginkan | Tag `<link>` Google Fonts di 10 file `.html` + `--font-display`, `--font-body`, `--font-mono` di `assets/css/style.css` | Ganti URL font di `<head>` dan variabel CSS terkait | Periksa *Computed Font* di DevTools browser |
| Catatan Footer / Hak Cipta | WAJIB DIGANTI | Nama legal perusahaan & tahun | `assets/js/translations.js` (`footer.rights`) + teks statis di `<footer>` 10 file `.html` | Ganti `© 2026 Sagara Properti...` | Scroll ke bagian bawah setiap halaman dalam mode ID dan EN |

---

## 2. Informasi Bisnis, Kontak & Media Sosial

| Item / Bagian | Status | Data yang Harus Disiapkan | Lokasi File Aktual | Cara Mengganti / Mengonfigurasi | Cara Memeriksa Hasil |
|---|---|---|---|---|---|
| Nomor WhatsApp (`wa.me`) | WAJIB DIGANTI | Nomor aktif format internasional tanpa `+` atau spasi (contoh: `6281122334455`) | `assets/js/translations.js` (`window.SAGARA_CONFIG.whatsappNumber`) dan fallback `href="https://wa.me/6281234567890"` di 10 file `.html` | Ganti seluruh `6281234567890` dengan nomor WA bisnis | Klik tombol WA melayang & tombol WA di Detail Unit |
| Nomor Telepon & Email | WAJIB DIGANTI | Telepon kantor & email bisnis aktif | `assets/js/translations.js` (`phoneDisplay`, `email`), footer 10 file `.html`, `pages/lokasi-akses.html`, JSON-LD `index.html` | Cari `+62 812-3456-7890` dan `halo@sagaraproperti-demo.id` lalu ganti | Periksa tampilan footer dan halaman Lokasi & Kontak |
| Alamat Kantor & Jam Buka | WAJIB DIGANTI | Alamat jalan lengkap + jam operasional | `assets/js/translations.js` (`officeAddress`, `officeHours`), footer 10 file `.html`, `pages/lokasi-akses.html`, JSON-LD `index.html` | Edit teks alamat & hapus keterangan `(Demo)` | Bandingkan dengan alamat resmi di Google Maps |
| Google Maps Embed & Link | WAJIB DIGANTI | Koordinat lintang,bujur atau embed iframe Google Maps resmi | `pages/lokasi-akses.html` (`<iframe src="...">` dan `href`) & `assets/js/translations.js` (`mapsEmbedUrl`, `mapsExternalUrl`) | Ganti `-6.8588,107.6305` dengan koordinat proyek asli | Buka `pages/lokasi-akses.html` dan cek pin peta |
| Media Sosial | OPSIONAL | URL profil Instagram, YouTube, LinkedIn aktif | `assets/js/translations.js` (`socials`) & footer `index.html` | Ganti URL `_demo` atau hapus tautan yang tidak dimiliki | Klik setiap tautan sosial di footer |

---

## 3. Daftar Aset Visual & Foto (Tepat 14 Aset — Batas Paket)

Seluruh file visual disimpan di `assets/images/`. Pertahankan jumlah total **tepat 14 file** agar sesuai kuota paket Signature Web Proficient.

| No | Nama File di `assets/images/` | Jenis & Rasio | Dipakai di Halaman | Status | Catatan Penggantian / Lisensi |
|---|---|---|---|---|---|
| 01 | `01-hero-residensi.jpg` | Render foto demo (16:9) | `index.html`, `pages/detail-properti.html`, `pages/proyek-kawasan.html`, `pages/galeri.html` | WAJIB DIGANTI | Foto hero utama & gambar OG/Twitter. Ganti dengan foto proyek asli (format JPG/WebP, maks. 300–500 KB disarankan) |
| 02 | `02-interior-ruang-tamu.jpg` | Render foto demo (4:3) | `index.html`, `pages/profil.html`, `pages/katalog.html`, `pages/galeri.html` | WAJIB DIGANTI | Foto interior ruang utama / unit contoh |
| 03 | `03-fasad-apartemen.jpg` | Render foto demo (3:4) | `index.html`, `pages/proyek-kawasan.html`, `pages/katalog.html`, `pages/galeri.html` | WAJIB DIGANTI | Fasad apartemen/hunian vertikal (terdapat papan nama `THE LOUVER HOUSE` pada gambar demo) |
| 04 | `04-kavling-tanah-bukit.jpg` | Render foto demo (16:9) | `index.html`, `pages/proyek-kawasan.html`, `pages/katalog.html`, `pages/galeri.html` | WAJIB DIGANTI | Foto udara lahan / kavling siap bangun |
| 05 | `05-ruang-komersial.jpg` | Render foto demo (4:3) | `index.html`, `pages/fasilitas.html`, `pages/katalog.html`, `pages/galeri.html` | WAJIB DIGANTI | Foto ruko/galeri/komersial kawasan |
| 06 | `06-kolam-clubhouse.jpg` | Render foto demo (16:9) | `pages/fasilitas.html`, `pages/skema-pembelian.html`, `pages/katalog.html`, `pages/galeri.html` | WAJIB DIGANTI | Foto fasilitas clubhouse / kolam renang |
| 07 | `07-siteplan-master.svg` | Diagram vektor demo (16:10) | `pages/proyek-kawasan.html`, `pages/galeri.html` | WAJIB DIGANTI | Ganti dengan master site plan resmi dari arsitek/developer |
| 08 | `08-denah-tipe-sagara.svg` | Denah vektor demo (16:10) | `pages/tipe-unit.html`, `pages/detail-properti.html`, `pages/galeri.html` | WAJIB DIGANTI | Ganti dengan denah lantai resmi tipe unit 1 |
| 09 | `09-denah-tipe-taraka.svg` | Denah vektor demo (16:10) | `pages/tipe-unit.html`, `pages/detail-properti.html`, `pages/galeri.html` | WAJIB DIGANTI | Ganti dengan denah lantai resmi tipe unit 2 |
| 10 | `10-denah-tipe-karsa.svg` | Denah vektor demo (16:10) | `pages/tipe-unit.html`, `pages/detail-properti.html`, `pages/galeri.html` | WAJIB DIGANTI | Ganti dengan denah lantai resmi tipe unit 3 |
| 11 | `11-tampak-potongan.svg` | Gambar potongan demo (16:9) | `pages/profil.html`, `pages/galeri.html` | OPSIONAL | Ganti dengan tampak/potongan arsitektur asli |
| 12 | `12-peta-koridor-akses.svg` | Diagram akses demo (16:10) | `pages/lokasi-akses.html`, `pages/galeri.html` | WAJIB DIGANTI | Sesuaikan nama gerbang tol, stasiun, rumah sakit & jarak sebenarnya |
| 13 | `13-palet-material.svg` | Papan material demo (16:9) | `pages/fasilitas.html`, `pages/galeri.html` | OPSIONAL | Sesuaikan spesifikasi material bangunan asli |
| 14 | `14-progres-konstruksi.svg` | Timeline progres demo (16:9) | `pages/proyek-kawasan.html`, `pages/galeri.html` | WAJIB DIGANTI | Sesuaikan persentase & jadwal tahap konstruksi sebenarnya |

> **Catatan lisensi:** 6 foto render (`01`–`06`) dibuat khusus untuk keperluan demo ini dan 8 diagram SVG (`07`–`14`) adalah ilustrasi teknis demo. Ganti dengan materi foto/CAD resmi klien sebelum digunakan secara komersial.

---

## 4. Data Khusus Kategori Properti & Bilingual (ID / EN)

Seluruh data unit properti, testimoni, FAQ, dan teks antarmuka **dua bahasa** tersimpan terpusat di:
- **File:** `assets/js/translations.js`
  - `window.SAGARA_PROPERTIES`: berisi 6 properti (nama, kategori `rumah`/`apartemen`/`tanah`/`komersial`, `locationKey`, `priceNum`, `landArea`, `buildArea`, `bedrooms`, `bathrooms`, `carport`, `floors`, `status`, `legal`, `summary`, `description`, `specs`).
  - `window.SAGARA_GALLERY`: metadata judul, koordinat, dan caption untuk 14 aset.
  - `window.SAGARA_I18N.id` dan `window.SAGARA_I18N.en`: pasangan lengkap seluruh teks antarmuka.
- **File tambahan:** `pages/tipe-unit.html` (caption gambar denah) & `assets/js/main.js` (`renderUnitComparison()` untuk baris angka tabel perbandingan unit).
- **Status:** WAJIB DIGANTI dengan data nyata (jangan gunakan harga, legalitas SHM/SHGB, stok, atau testimoni fiktif).
- **Cara memeriksa:** buka setiap halaman, klik tombol `ID` lalu `EN`, dan pastikan tidak ada kalimat yang masih tertinggal dalam bahasa sebelumnya.

---

## 5. Analitik, Tracking & Formulir

- **Google Analytics 4 / GTM / Meta Pixel:** **TIDAK DIGUNAKAN** pada paket demo ini (tidak ada script pelacakan eksternal).
- **Formulir Jadwal Kunjungan (`pages/lokasi-akses.html`):** Status **FRONTEND ONLY (BELUM AKTIF mengirim ke server/database)**. Untuk menerima email otomatis, hubungkan `<form id="visit-form">` ke layanan pihak ketiga (mis. Formspree/Web3Forms) atau backend khusus.

---

## 6. Sitemap XML & Robots.txt

### 6.1 File `sitemap.xml`
- **Status:** WAJIB DIGANTI
- **Cari dengan Ctrl+F:** `GANTI_DENGAN_DOMAIN_FINAL`
- **KODE SAAT INI (contoh baris pertama di `sitemap.xml`):**
```html
<loc>https://GANTI_DENGAN_DOMAIN_FINAL/index.html</loc>
```
- **KODE PENGGANTI:**
```html
<loc>https://namadomainanda.com/index.html</loc>
```
- **Yang boleh / tidak boleh diubah:** ganti **hanya** `GANTI_DENGAN_DOMAIN_FINAL` di seluruh 10 entri `<url>` dan perbarui `<lastmod>` sesuai tanggal perubahan. Jangan mengubah tag XML `<urlset>`, `<url>`, atau `<loc>`.
- **Pemeriksaan:** akses `https://namadomainanda.com/sitemap.xml` setelah online dan pastikan seluruh 10 URL terbuka tanpa error 404.

### 6.2 File `robots.txt`
- **Status:** WAJIB DIGANTI
- **Cari dengan Ctrl+F:** `Sitemap:`
- **KODE SAAT INI:**
```html
User-agent: *
Allow: /

# Ganti domain placeholder di bawah dengan domain produksi final Anda
Sitemap: https://GANTI_DENGAN_DOMAIN_FINAL/sitemap.xml
```
- **KODE PENGGANTI:**
```html
User-agent: *
Allow: /

Sitemap: https://namadomainanda.com/sitemap.xml
```
- **Pemeriksaan:** pastikan baris `Allow: /` tetap ada agar halaman produksi tidak terblokir dari mesin pencari.

---

## 7A. Panduan Penggantian SEO Per Halaman (Potongan Kode HTML Asli)

> **Catatan penting bilingual:** Saat pengguna menekan tombol `ID` atau `EN`, JavaScript di `assets/js/main.js` juga memperbarui `<title>` dan `<meta name="description">` secara dinamis dari `assets/js/translations.js` (`SAGARA_I18N.id.pageTitles` / `pageDescs` dan `SAGARA_I18N.en.pageTitles` / `pageDescs`). Karena itu, pastikan Anda memperbarui **kedua tempat**: tag statis HTML di bawah (untuk mesin pencari & preview media sosial) **dan** objek `pageTitles` / `pageDescs` di `assets/js/translations.js`.

### Catatan Elemen yang Identik di Seluruh 10 Halaman
- **Meta Robots** (`index.html` dan seluruh 9 file di `pages/`):
  - **Cari dengan Ctrl+F:** `name="robots"`
  - **KODE SAAT INI:**
```html
<meta name="robots" content="index, follow">
```
  - **KODE PENGGANTI (tetap biarkan jika website siap tampil di Google):**
```html
<meta name="robots" content="index, follow">
```
  - **Yang tidak boleh diubah:** jangan mengganti menjadi `noindex, nofollow` pada website produksi kecuali halaman memang tidak boleh muncul di Google.
- **Favicon** (`index.html` memakai `href="favicon.svg"`; seluruh 9 file di `pages/` memakai `href="../favicon.svg"`):
  - **Cari dengan Ctrl+F:** `rel="icon"`
  - **KODE SAAT INI (`index.html`):**
```html
<link rel="icon" type="image/svg+xml" href="favicon.svg">
```
  - **KODE SAAT INI (seluruh 9 file di `pages/`):**
```html
<link rel="icon" type="image/svg+xml" href="../favicon.svg">
```
  - **KODE PENGGANTI:** cukup ganti file `favicon.svg` di root; jangan mengubah path relatif `../favicon.svg` pada folder `pages/`.

---

### Halaman 01 — `index.html` (Beranda)

**A. Title, Meta Description, Canonical, Open Graph & Twitter Card**  
File: `index.html`  
Cari dengan Ctrl+F: `<title>Sagara Properti`

KODE SAAT INI:
```html
  <title>Sagara Properti — Hunian &amp; Kawasan Arsitektural</title>
  <meta name="description" content="Sagara Properti menghadirkan hunian berkontur, apartemen butik, kavling bukit, dan ruang komersial berarsitektur terakota di lokasi strategis.">
  <meta name="robots" content="index, follow">
  <link rel="canonical" href="https://GANTI_DENGAN_DOMAIN_FINAL/index.html">
  <link rel="icon" type="image/svg+xml" href="favicon.svg">
  <meta property="og:type" content="website">
  <meta property="og:locale" content="id_ID">
  <meta property="og:locale:alternate" content="en_US">
  <meta property="og:title" content="Sagara Properti — Hunian &amp; Kawasan Arsitektural">
  <meta property="og:description" content="Kurasi hunian berkontur, apartemen butik, kavling bukit siap bangun, serta ruang komersial berarkade terakota.">
  <meta property="og:url" content="https://GANTI_DENGAN_DOMAIN_FINAL/index.html">
  <meta property="og:image" content="https://GANTI_DENGAN_DOMAIN_FINAL/assets/images/01-hero-residensi.jpg">
  <meta name="twitter:card" content="summary_large_image">
  <meta name="twitter:title" content="Sagara Properti — Hunian &amp; Kawasan Arsitektural">
  <meta name="twitter:description" content="Kurasi hunian berkontur, apartemen butik, kavling bukit siap bangun, serta ruang komersial berarkade terakota.">
  <meta name="twitter:image" content="https://GANTI_DENGAN_DOMAIN_FINAL/assets/images/01-hero-residensi.jpg">
```

KODE PENGGANTI:
```html
  <title>GANTI_DENGAN_JUDUL_UNIK_BERANDA_BISNIS</title>
  <meta name="description" content="GANTI_DENGAN_DESKRIPSI_UNIK_BERANDA_MAKS_160_KARAKTER">
  <meta name="robots" content="index, follow">
  <link rel="canonical" href="https://GANTI_DENGAN_DOMAIN_FINAL/index.html">
  <link rel="icon" type="image/svg+xml" href="favicon.svg">
  <meta property="og:type" content="website">
  <meta property="og:locale" content="id_ID">
  <meta property="og:locale:alternate" content="en_US">
  <meta property="og:title" content="GANTI_DENGAN_JUDUL_UNIK_BERANDA_BISNIS">
  <meta property="og:description" content="GANTI_DENGAN_DESKRIPSI_PREVIEW_SOSIAL_BERANDA">
  <meta property="og:url" content="https://GANTI_DENGAN_DOMAIN_FINAL/index.html">
  <meta property="og:image" content="https://GANTI_DENGAN_DOMAIN_FINAL/assets/images/01-hero-residensi.jpg">
  <meta name="twitter:card" content="summary_large_image">
  <meta name="twitter:title" content="GANTI_DENGAN_JUDUL_UNIK_BERANDA_BISNIS">
  <meta name="twitter:description" content="GANTI_DENGAN_DESKRIPSI_PREVIEW_SOSIAL_BERANDA">
  <meta name="twitter:image" content="https://GANTI_DENGAN_DOMAIN_FINAL/assets/images/01-hero-residensi.jpg">
```
Yang boleh diubah: teks judul, isi `content`, dan domain pada `href`/`content`. Jangan hapus atribut `property`, `name`, `rel`, atau `<link rel="icon">`.  
Pemeriksaan: View Source (`Ctrl+U`) dan pastikan seluruh meta muncul tepat satu kali dengan URL HTTPS final.

**B. Structured Data (JSON-LD `RealEstateAgent`)**  
File: `index.html`  
Cari dengan Ctrl+F: `application/ld+json`

KODE SAAT INI:
```html
  <script type="application/ld+json">
  {
    "@context": "https://schema.org",
    "@type": "RealEstateAgent",
    "name": "Sagara Properti",
    "url": "https://GANTI_DENGAN_DOMAIN_FINAL/",
    "image": "https://GANTI_DENGAN_DOMAIN_FINAL/assets/images/01-hero-residensi.jpg",
    "telephone": "+62-812-3456-7890",
    "email": "halo@sagaraproperti-demo.id",
    "address": {
      "@type": "PostalAddress",
      "streetAddress": "Jl. Bukit Dago Timur No. 48, Cimenyan (Alamat Demo)",
      "addressLocality": "Bandung",
      "addressRegion": "Jawa Barat",
      "postalCode": "40198",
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
    "@type": "RealEstateAgent",
    "name": "GANTI_DENGAN_NAMA_BISNIS_RESMI",
    "url": "https://GANTI_DENGAN_DOMAIN_FINAL/",
    "image": "https://GANTI_DENGAN_DOMAIN_FINAL/assets/images/01-hero-residensi.jpg",
    "telephone": "+62-GANTI-NOMOR-TELEPON",
    "email": "GANTI_DENGAN_EMAIL_BISNIS",
    "address": {
      "@type": "PostalAddress",
      "streetAddress": "GANTI_DENGAN_ALAMAT_JALAN_LENGKAP",
      "addressLocality": "GANTI_DENGAN_KOTA",
      "addressRegion": "GANTI_DENGAN_PROVINSI",
      "postalCode": "GANTI_KODE_POS",
      "addressCountry": "ID"
    }
  }
  </script>
```
Yang tidak boleh diubah: jangan hapus tanda kutip/koma JSON valid, dan jangan menambah rating/review fiktif.  
Pemeriksaan: uji URL produksi menggunakan Google Rich Results Test.

**C. Heading Utama (`<h1>`) & Gambar Hero (`alt`)**  
File: `index.html`  
Cari dengan Ctrl+F: `data-i18n="home.heroTitle"` dan `fetchpriority="high"`

KODE SAAT INI:
```html
<img src="assets/images/01-hero-residensi.jpg" alt="Villa Sagara 240 dengan fasad bata terakota, plester pasir, dan kolam refleksi menghadap lembah Bandung Utara" width="1600" height="900" fetchpriority="high">
```
```html
<h1 data-i18n="home.heroTitle">Ruang Hidup yang Dibentuk oleh Tanah, Cahaya &amp; Terakota</h1>
```

KODE PENGGANTI:
```html
<img src="assets/images/01-hero-residensi.jpg" alt="GANTI_DENGAN_DESKRIPSI_FOTO_UTAMA_PROYEK_ANDA" width="1600" height="900" fetchpriority="high">
```
```html
<h1 data-i18n="home.heroTitle">GANTI_DENGAN_HEADLINE_UTAMA_BISNIS_ANDA</h1>
```
Jangan hapus atribut `data-i18n="home.heroTitle"` — dan samakan pula nilainya di `assets/js/translations.js` (`home.heroTitle`).

---

### Halaman 02 — `pages/profil.html`

File: `pages/profil.html`  
Cari dengan Ctrl+F: `<title>Profil Developer`

KODE SAAT INI:
```html
  <title>Profil Developer &amp; Filosofi | Sagara Properti</title>
  <meta name="description" content="Kenali sejarah, visi misi, pendekatan arsitektur tropis, dan kredensial legalitas demo dari Sagara Properti.">
  <meta name="robots" content="index, follow">
  <link rel="canonical" href="https://GANTI_DENGAN_DOMAIN_FINAL/pages/profil.html">
  <link rel="icon" type="image/svg+xml" href="../favicon.svg">
  <meta property="og:type" content="website">
  <meta property="og:title" content="Profil Developer &amp; Filosofi | Sagara Properti">
  <meta property="og:description" content="Pendekatan arsitektur tropis, material lokal tahan lama, dan layanan pendampingan Sagara Properti.">
  <meta property="og:url" content="https://GANTI_DENGAN_DOMAIN_FINAL/pages/profil.html">
  <meta property="og:image" content="https://GANTI_DENGAN_DOMAIN_FINAL/assets/images/02-interior-ruang-tamu.jpg">
  <meta name="twitter:card" content="summary_large_image">
  <meta name="twitter:title" content="Profil Developer &amp; Filosofi | Sagara Properti">
  <meta name="twitter:description" content="Pendekatan arsitektur tropis, material lokal tahan lama, dan layanan pendampingan Sagara Properti.">
  <meta name="twitter:image" content="https://GANTI_DENGAN_DOMAIN_FINAL/assets/images/02-interior-ruang-tamu.jpg">
```
```html
<h1 data-i18n="profil.title">Membangun Ruang Berumur Panjang dengan Kejujuran Material</h1>
```
```html
<img src="../assets/images/02-interior-ruang-tamu.jpg" alt="Interior double-height Villa Sagara dengan material travertine, kayu zaitun, dan terakota" width="800" height="600">
```

KODE PENGGANTI:
```html
  <title>GANTI_DENGAN_JUDUL_HALAMAN_PROFIL | GANTI_NAMA_BRAND</title>
  <meta name="description" content="GANTI_DENGAN_DESKRIPSI_PROFIL_PERUSAHAAN_ANDA">
  <meta name="robots" content="index, follow">
  <link rel="canonical" href="https://GANTI_DENGAN_DOMAIN_FINAL/pages/profil.html">
  <link rel="icon" type="image/svg+xml" href="../favicon.svg">
  <meta property="og:type" content="website">
  <meta property="og:title" content="GANTI_DENGAN_JUDUL_HALAMAN_PROFIL | GANTI_NAMA_BRAND">
  <meta property="og:description" content="GANTI_DENGAN_DESKRIPSI_PROFIL_PERUSAHAAN_ANDA">
  <meta property="og:url" content="https://GANTI_DENGAN_DOMAIN_FINAL/pages/profil.html">
  <meta property="og:image" content="https://GANTI_DENGAN_DOMAIN_FINAL/assets/images/02-interior-ruang-tamu.jpg">
  <meta name="twitter:card" content="summary_large_image">
  <meta name="twitter:title" content="GANTI_DENGAN_JUDUL_HALAMAN_PROFIL | GANTI_NAMA_BRAND">
  <meta name="twitter:description" content="GANTI_DENGAN_DESKRIPSI_PROFIL_PERUSAHAAN_ANDA">
  <meta name="twitter:image" content="https://GANTI_DENGAN_DOMAIN_FINAL/assets/images/02-interior-ruang-tamu.jpg">
```
```html
<h1 data-i18n="profil.title">GANTI_DENGAN_HEADING_PROFIL_PERUSAHAAN</h1>
```
```html
<img src="../assets/images/02-interior-ruang-tamu.jpg" alt="GANTI_DENGAN_DESKRIPSI_FOTO_INTERIOR_PROFIL" width="800" height="600">
```
Pemeriksaan: pastikan nilai `profil.title` di `assets/js/translations.js` turut diperbarui.

---

### Halaman 03 — `pages/katalog.html`

File: `pages/katalog.html`  
Cari dengan Ctrl+F: `<title>Katalog Properti`

KODE SAAT INI:
```html
  <title>Katalog Properti | Sagara Properti</title>
  <meta name="description" content="Telusuri katalog rumah, apartemen, tanah kavling, dan ruang komersial Sagara Properti dengan filter lokasi dan harga.">
  <meta name="robots" content="index, follow">
  <link rel="canonical" href="https://GANTI_DENGAN_DOMAIN_FINAL/pages/katalog.html">
  <link rel="icon" type="image/svg+xml" href="../favicon.svg">
  <meta property="og:type" content="website">
  <meta property="og:title" content="Katalog Properti | Sagara Properti">
  <meta property="og:description" content="Filter pilihan rumah, apartemen butik, kavling bukit, dan ruang komersial Sagara Properti.">
  <meta property="og:url" content="https://GANTI_DENGAN_DOMAIN_FINAL/pages/katalog.html">
  <meta property="og:image" content="https://GANTI_DENGAN_DOMAIN_FINAL/assets/images/01-hero-residensi.jpg">
  <meta name="twitter:card" content="summary_large_image">
  <meta name="twitter:title" content="Katalog Properti | Sagara Properti">
  <meta name="twitter:description" content="Filter pilihan rumah, apartemen butik, kavling bukit, dan ruang komersial Sagara Properti.">
  <meta name="twitter:image" content="https://GANTI_DENGAN_DOMAIN_FINAL/assets/images/01-hero-residensi.jpg">
```
```html
<h1 data-i18n="katalog.title">Jelajahi Koleksi Hunian, Kavling &amp; Komersial</h1>
```

KODE PENGGANTI:
```html
  <title>GANTI_DENGAN_JUDUL_HALAMAN_KATALOG | GANTI_NAMA_BRAND</title>
  <meta name="description" content="GANTI_DENGAN_DESKRIPSI_KATALOG_LISTING_ANDA">
  <meta name="robots" content="index, follow">
  <link rel="canonical" href="https://GANTI_DENGAN_DOMAIN_FINAL/pages/katalog.html">
  <link rel="icon" type="image/svg+xml" href="../favicon.svg">
  <meta property="og:type" content="website">
  <meta property="og:title" content="GANTI_DENGAN_JUDUL_HALAMAN_KATALOG | GANTI_NAMA_BRAND">
  <meta property="og:description" content="GANTI_DENGAN_DESKRIPSI_KATALOG_LISTING_ANDA">
  <meta property="og:url" content="https://GANTI_DENGAN_DOMAIN_FINAL/pages/katalog.html">
  <meta property="og:image" content="https://GANTI_DENGAN_DOMAIN_FINAL/assets/images/01-hero-residensi.jpg">
  <meta name="twitter:card" content="summary_large_image">
  <meta name="twitter:title" content="GANTI_DENGAN_JUDUL_HALAMAN_KATALOG | GANTI_NAMA_BRAND">
  <meta name="twitter:description" content="GANTI_DENGAN_DESKRIPSI_KATALOG_LISTING_ANDA">
  <meta name="twitter:image" content="https://GANTI_DENGAN_DOMAIN_FINAL/assets/images/01-hero-residensi.jpg">
```
```html
<h1 data-i18n="katalog.title">GANTI_DENGAN_HEADING_KATALOG_PROPERTI</h1>
```
Catatan: teks `alt` gambar kartu properti pada katalog dibangkitkan oleh `buildPropertyCard()` di `assets/js/main.js` dari `prop.title[lang]` dan `prop.locationLabel[lang]` di `assets/js/translations.js`.

---

### Halaman 04 — `pages/detail-properti.html`

File: `pages/detail-properti.html`  
Cari dengan Ctrl+F: `<title>Detail Properti`

KODE SAAT INI:
```html
  <title>Detail Properti &amp; Spesifikasi | Sagara Properti</title>
  <meta name="description" content="Informasi lengkap luas tanah, bangunan, spesifikasi material, foto, denah, serta status ketersediaan unit Sagara Properti.">
  <meta name="robots" content="index, follow">
  <link rel="canonical" href="https://GANTI_DENGAN_DOMAIN_FINAL/pages/detail-properti.html">
  <link rel="icon" type="image/svg+xml" href="../favicon.svg">
  <meta property="og:type" content="website">
  <meta property="og:title" content="Detail Properti &amp; Spesifikasi | Sagara Properti">
  <meta property="og:description" content="Tinjau spesifikasi material, luas tanah/bangunan, galeri foto, dan legalitas demo unit Sagara Properti.">
  <meta property="og:url" content="https://GANTI_DENGAN_DOMAIN_FINAL/pages/detail-properti.html">
  <meta property="og:image" content="https://GANTI_DENGAN_DOMAIN_FINAL/assets/images/01-hero-residensi.jpg">
  <meta name="twitter:card" content="summary_large_image">
  <meta name="twitter:title" content="Detail Properti &amp; Spesifikasi | Sagara Properti">
  <meta name="twitter:description" content="Tinjau spesifikasi material, luas tanah/bangunan, galeri foto, dan legalitas demo unit Sagara Properti.">
  <meta name="twitter:image" content="https://GANTI_DENGAN_DOMAIN_FINAL/assets/images/01-hero-residensi.jpg">
```
```html
<h1 id="detail-title">Villa Sagara 240</h1>
```
```html
<img id="detail-main-img" src="../assets/images/01-hero-residensi.jpg" alt="Villa Sagara 240" width="960" height="600">
```

KODE PENGGANTI:
```html
  <title>GANTI_DENGAN_JUDUL_HALAMAN_DETAIL | GANTI_NAMA_BRAND</title>
  <meta name="description" content="GANTI_DENGAN_DESKRIPSI_DETAIL_UNIT_DAN_SPESIFIKASI">
  <meta name="robots" content="index, follow">
  <link rel="canonical" href="https://GANTI_DENGAN_DOMAIN_FINAL/pages/detail-properti.html">
  <link rel="icon" type="image/svg+xml" href="../favicon.svg">
  <meta property="og:type" content="website">
  <meta property="og:title" content="GANTI_DENGAN_JUDUL_HALAMAN_DETAIL | GANTI_NAMA_BRAND">
  <meta property="og:description" content="GANTI_DENGAN_DESKRIPSI_DETAIL_UNIT_DAN_SPESIFIKASI">
  <meta property="og:url" content="https://GANTI_DENGAN_DOMAIN_FINAL/pages/detail-properti.html">
  <meta property="og:image" content="https://GANTI_DENGAN_DOMAIN_FINAL/assets/images/01-hero-residensi.jpg">
  <meta name="twitter:card" content="summary_large_image">
  <meta name="twitter:title" content="GANTI_DENGAN_JUDUL_HALAMAN_DETAIL | GANTI_NAMA_BRAND">
  <meta name="twitter:description" content="GANTI_DENGAN_DESKRIPSI_DETAIL_UNIT_DAN_SPESIFIKASI">
  <meta name="twitter:image" content="https://GANTI_DENGAN_DOMAIN_FINAL/assets/images/01-hero-residensi.jpg">
```
```html
<h1 id="detail-title">GANTI_DENGAN_NAMA_UNIT_DEFAULT</h1>
```
```html
<img id="detail-main-img" src="../assets/images/01-hero-residensi.jpg" alt="GANTI_DENGAN_ALT_UNIT_DEFAULT" width="960" height="600">
```
Jangan menghapus atribut `id="detail-title"` atau `id="detail-main-img"` karena dipakai oleh `renderDetailPage()` di `assets/js/main.js`.

---

### Halaman 05 — `pages/proyek-kawasan.html`

File: `pages/proyek-kawasan.html`  
Cari dengan Ctrl+F: `<title>Proyek &amp; Kawasan`

KODE SAAT INI:
```html
  <title>Proyek &amp; Kawasan | Sagara Properti</title>
  <meta name="description" content="Daftar proyek dan konsep masterplan 12,4 hektar Sagara Hills beserta peta jalan progres konstruksi demo.">
  <meta name="robots" content="index, follow">
  <link rel="canonical" href="https://GANTI_DENGAN_DOMAIN_FINAL/pages/proyek-kawasan.html">
  <link rel="icon" type="image/svg+xml" href="../favicon.svg">
  <meta property="og:type" content="website">
  <meta property="og:title" content="Proyek &amp; Kawasan | Sagara Properti">
  <meta property="og:description" content="Masterplan 12,4 hektar, zonasi klaster, serta tahapan pembangunan Sagara Properti.">
  <meta property="og:url" content="https://GANTI_DENGAN_DOMAIN_FINAL/pages/proyek-kawasan.html">
  <meta property="og:image" content="https://GANTI_DENGAN_DOMAIN_FINAL/assets/images/04-kavling-tanah-bukit.jpg">
  <meta name="twitter:card" content="summary_large_image">
  <meta name="twitter:title" content="Proyek &amp; Kawasan | Sagara Properti">
  <meta name="twitter:description" content="Masterplan 12,4 hektar, zonasi klaster, serta tahapan pembangunan Sagara Properti.">
  <meta name="twitter:image" content="https://GANTI_DENGAN_DOMAIN_FINAL/assets/images/04-kavling-tanah-bukit.jpg">
```
```html
<h1 data-i18n="proyek.title">Masterplan &amp; Peta Jalan Pengembangan</h1>
```
```html
<img src="../assets/images/07-siteplan-master.svg" alt="Master Site Plan Sagara Hills 12,4 hektar menampilkan klaster villa, townhouse, clubhouse, dan kavling bukit" width="1200" height="760">
```

KODE PENGGANTI:
```html
  <title>GANTI_DENGAN_JUDUL_PROYEK_KAWASAN | GANTI_NAMA_BRAND</title>
  <meta name="description" content="GANTI_DENGAN_DESKRIPSI_MASTERPLAN_DAN_PROGRES_PROYEK">
  <meta name="robots" content="index, follow">
  <link rel="canonical" href="https://GANTI_DENGAN_DOMAIN_FINAL/pages/proyek-kawasan.html">
  <link rel="icon" type="image/svg+xml" href="../favicon.svg">
  <meta property="og:type" content="website">
  <meta property="og:title" content="GANTI_DENGAN_JUDUL_PROYEK_KAWASAN | GANTI_NAMA_BRAND">
  <meta property="og:description" content="GANTI_DENGAN_DESKRIPSI_MASTERPLAN_DAN_PROGRES_PROYEK">
  <meta property="og:url" content="https://GANTI_DENGAN_DOMAIN_FINAL/pages/proyek-kawasan.html">
  <meta property="og:image" content="https://GANTI_DENGAN_DOMAIN_FINAL/assets/images/04-kavling-tanah-bukit.jpg">
  <meta name="twitter:card" content="summary_large_image">
  <meta name="twitter:title" content="GANTI_DENGAN_JUDUL_PROYEK_KAWASAN | GANTI_NAMA_BRAND">
  <meta name="twitter:description" content="GANTI_DENGAN_DESKRIPSI_MASTERPLAN_DAN_PROGRES_PROYEK">
  <meta name="twitter:image" content="https://GANTI_DENGAN_DOMAIN_FINAL/assets/images/04-kavling-tanah-bukit.jpg">
```
```html
<h1 data-i18n="proyek.title">GANTI_DENGAN_HEADING_PROYEK_KAWASAN</h1>
```
```html
<img src="../assets/images/07-siteplan-master.svg" alt="GANTI_DENGAN_DESKRIPSI_SITEPLAN_PROYEK_ANDA" width="1200" height="760">
```

---

### Halaman 06 — `pages/tipe-unit.html`

File: `pages/tipe-unit.html`  
Cari dengan Ctrl+F: `<title>Tipe Unit`

KODE SAAT INI:
```html
  <title>Tipe Unit &amp; Denah | Sagara Properti</title>
  <meta name="description" content="Bandingkan tipe unit Villa Sagara 240, Townhouse Taraka 148, dan Loft Karsa 92 lengkap dengan denah arsitektural.">
  <meta name="robots" content="index, follow">
  <link rel="canonical" href="https://GANTI_DENGAN_DOMAIN_FINAL/pages/tipe-unit.html">
  <link rel="icon" type="image/svg+xml" href="../favicon.svg">
  <meta property="og:type" content="website">
  <meta property="og:title" content="Tipe Unit &amp; Denah | Sagara Properti">
  <meta property="og:description" content="Denah lantai dan tabel perbandingan ukuran untuk tiga tipe hunian unggulan Sagara Properti.">
  <meta property="og:url" content="https://GANTI_DENGAN_DOMAIN_FINAL/pages/tipe-unit.html">
  <meta property="og:image" content="https://GANTI_DENGAN_DOMAIN_FINAL/assets/images/01-hero-residensi.jpg">
  <meta name="twitter:card" content="summary_large_image">
  <meta name="twitter:title" content="Tipe Unit &amp; Denah | Sagara Properti">
  <meta name="twitter:description" content="Denah lantai dan tabel perbandingan ukuran untuk tiga tipe hunian unggulan Sagara Properti.">
  <meta name="twitter:image" content="https://GANTI_DENGAN_DOMAIN_FINAL/assets/images/01-hero-residensi.jpg">
```
```html
<h1 data-i18n="unit.title">Perbandingan Tata Ruang &amp; Dimensi</h1>
```

KODE PENGGANTI:
```html
  <title>GANTI_DENGAN_JUDUL_TIPE_UNIT_DAN_DENAH | GANTI_NAMA_BRAND</title>
  <meta name="description" content="GANTI_DENGAN_DESKRIPSI_TIPE_UNIT_DAN_DENAH_ANDA">
  <meta name="robots" content="index, follow">
  <link rel="canonical" href="https://GANTI_DENGAN_DOMAIN_FINAL/pages/tipe-unit.html">
  <link rel="icon" type="image/svg+xml" href="../favicon.svg">
  <meta property="og:type" content="website">
  <meta property="og:title" content="GANTI_DENGAN_JUDUL_TIPE_UNIT_DAN_DENAH | GANTI_NAMA_BRAND">
  <meta property="og:description" content="GANTI_DENGAN_DESKRIPSI_TIPE_UNIT_DAN_DENAH_ANDA">
  <meta property="og:url" content="https://GANTI_DENGAN_DOMAIN_FINAL/pages/tipe-unit.html">
  <meta property="og:image" content="https://GANTI_DENGAN_DOMAIN_FINAL/assets/images/01-hero-residensi.jpg">
  <meta name="twitter:card" content="summary_large_image">
  <meta name="twitter:title" content="GANTI_DENGAN_JUDUL_TIPE_UNIT_DAN_DENAH | GANTI_NAMA_BRAND">
  <meta name="twitter:description" content="GANTI_DENGAN_DESKRIPSI_TIPE_UNIT_DAN_DENAH_ANDA">
  <meta name="twitter:image" content="https://GANTI_DENGAN_DOMAIN_FINAL/assets/images/01-hero-residensi.jpg">
```
```html
<h1 data-i18n="unit.title">GANTI_DENGAN_HEADING_TIPE_UNIT_DENAH</h1>
```

---

### Halaman 07 — `pages/fasilitas.html`

File: `pages/fasilitas.html`  
Cari dengan Ctrl+F: `<title>Fasilitas &amp; Lingkungan`

KODE SAAT INI:
```html
  <title>Fasilitas &amp; Lingkungan | Sagara Properti</title>
  <meta name="description" content="Fasilitas kawasan Sagara Properti meliputi clubhouse, kolam basalt 25m, jalur hijau, dan keamanan terpadu.">
  <meta name="robots" content="index, follow">
  <link rel="canonical" href="https://GANTI_DENGAN_DOMAIN_FINAL/pages/fasilitas.html">
  <link rel="icon" type="image/svg+xml" href="../favicon.svg">
  <meta property="og:type" content="website">
  <meta property="og:title" content="Fasilitas &amp; Lingkungan | Sagara Properti">
  <meta property="og:description" content="Ekosistem hijau 60%, clubhouse dengan kolam basalt, dan palet material tropis Sagara Properti.">
  <meta property="og:url" content="https://GANTI_DENGAN_DOMAIN_FINAL/pages/fasilitas.html">
  <meta property="og:image" content="https://GANTI_DENGAN_DOMAIN_FINAL/assets/images/06-kolam-clubhouse.jpg">
  <meta name="twitter:card" content="summary_large_image">
  <meta name="twitter:title" content="Fasilitas &amp; Lingkungan | Sagara Properti">
  <meta name="twitter:description" content="Ekosistem hijau 60%, clubhouse dengan kolam basalt, dan palet material tropis Sagara Properti.">
  <meta name="twitter:image" content="https://GANTI_DENGAN_DOMAIN_FINAL/assets/images/06-kolam-clubhouse.jpg">
```
```html
<h1 data-i18n="fasilitas.title">Ekosistem Harian yang Tenang &amp; Fungsional</h1>
```

KODE PENGGANTI:
```html
  <title>GANTI_DENGAN_JUDUL_FASILITAS | GANTI_NAMA_BRAND</title>
  <meta name="description" content="GANTI_DENGAN_DESKRIPSI_FASILITAS_KAWASAN_ANDA">
  <meta name="robots" content="index, follow">
  <link rel="canonical" href="https://GANTI_DENGAN_DOMAIN_FINAL/pages/fasilitas.html">
  <link rel="icon" type="image/svg+xml" href="../favicon.svg">
  <meta property="og:type" content="website">
  <meta property="og:title" content="GANTI_DENGAN_JUDUL_FASILITAS | GANTI_NAMA_BRAND">
  <meta property="og:description" content="GANTI_DENGAN_DESKRIPSI_FASILITAS_KAWASAN_ANDA">
  <meta property="og:url" content="https://GANTI_DENGAN_DOMAIN_FINAL/pages/fasilitas.html">
  <meta property="og:image" content="https://GANTI_DENGAN_DOMAIN_FINAL/assets/images/06-kolam-clubhouse.jpg">
  <meta name="twitter:card" content="summary_large_image">
  <meta name="twitter:title" content="GANTI_DENGAN_JUDUL_FASILITAS | GANTI_NAMA_BRAND">
  <meta name="twitter:description" content="GANTI_DENGAN_DESKRIPSI_FASILITAS_KAWASAN_ANDA">
  <meta name="twitter:image" content="https://GANTI_DENGAN_DOMAIN_FINAL/assets/images/06-kolam-clubhouse.jpg">
```
```html
<h1 data-i18n="fasilitas.title">GANTI_DENGAN_HEADING_FASILITAS_KAWASAN</h1>
```

---

### Halaman 08 — `pages/skema-pembelian.html`

File: `pages/skema-pembelian.html`  
Cari dengan Ctrl+F: `<title>Skema Pembelian`

KODE SAAT INI:
```html
  <title>Skema Pembelian &amp; Simulasi KPR | Sagara Properti</title>
  <meta name="description" content="Pilihan skema pembelian tunai keras, cicilan bertahap, dan simulasi KPR interaktif untuk perencanaan hunian Anda.">
  <meta name="robots" content="index, follow">
  <link rel="canonical" href="https://GANTI_DENGAN_DOMAIN_FINAL/pages/skema-pembelian.html">
  <link rel="icon" type="image/svg+xml" href="../favicon.svg">
  <meta property="og:type" content="website">
  <meta property="og:title" content="Skema Pembelian &amp; Simulasi KPR | Sagara Properti">
  <meta property="og:description" content="Hitung simulasi cicilan KPR dan pelajari opsi pembayaran Tunai Keras serta Cicilan Bertahap.">
  <meta property="og:url" content="https://GANTI_DENGAN_DOMAIN_FINAL/pages/skema-pembelian.html">
  <meta property="og:image" content="https://GANTI_DENGAN_DOMAIN_FINAL/assets/images/06-kolam-clubhouse.jpg">
  <meta name="twitter:card" content="summary_large_image">
  <meta name="twitter:title" content="Skema Pembelian &amp; Simulasi KPR | Sagara Properti">
  <meta name="twitter:description" content="Hitung simulasi cicilan KPR dan pelajari opsi pembayaran Tunai Keras serta Cicilan Bertahap.">
  <meta name="twitter:image" content="https://GANTI_DENGAN_DOMAIN_FINAL/assets/images/06-kolam-clubhouse.jpg">
```
```html
<h1 data-i18n="skema.title">Transparansi Harga &amp; Simulasi Pembiayaan</h1>
```

KODE PENGGANTI:
```html
  <title>GANTI_DENGAN_JUDUL_SKEMA_PEMBELIAN | GANTI_NAMA_BRAND</title>
  <meta name="description" content="GANTI_DENGAN_DESKRIPSI_SKEMA_PEMBELIAN_DAN_KPR">
  <meta name="robots" content="index, follow">
  <link rel="canonical" href="https://GANTI_DENGAN_DOMAIN_FINAL/pages/skema-pembelian.html">
  <link rel="icon" type="image/svg+xml" href="../favicon.svg">
  <meta property="og:type" content="website">
  <meta property="og:title" content="GANTI_DENGAN_JUDUL_SKEMA_PEMBELIAN | GANTI_NAMA_BRAND">
  <meta property="og:description" content="GANTI_DENGAN_DESKRIPSI_SKEMA_PEMBELIAN_DAN_KPR">
  <meta property="og:url" content="https://GANTI_DENGAN_DOMAIN_FINAL/pages/skema-pembelian.html">
  <meta property="og:image" content="https://GANTI_DENGAN_DOMAIN_FINAL/assets/images/06-kolam-clubhouse.jpg">
  <meta name="twitter:card" content="summary_large_image">
  <meta name="twitter:title" content="GANTI_DENGAN_JUDUL_SKEMA_PEMBELIAN | GANTI_NAMA_BRAND">
  <meta name="twitter:description" content="GANTI_DENGAN_DESKRIPSI_SKEMA_PEMBELIAN_DAN_KPR">
  <meta name="twitter:image" content="https://GANTI_DENGAN_DOMAIN_FINAL/assets/images/06-kolam-clubhouse.jpg">
```
```html
<h1 data-i18n="skema.title">GANTI_DENGAN_HEADING_SKEMA_PEMBELIAN</h1>
```

---

### Halaman 09 — `pages/galeri.html`

File: `pages/galeri.html`  
Cari dengan Ctrl+F: `<title>Galeri &amp; Visualisasi`

KODE SAAT INI:
```html
  <title>Galeri &amp; Visualisasi Proyek | Sagara Properti</title>
  <meta name="description" content="Galeri visual interaktif 14 aset foto arsitektur, interior, site plan, denah, material, dan progres proyek Sagara Properti.">
  <meta name="robots" content="index, follow">
  <link rel="canonical" href="https://GANTI_DENGAN_DOMAIN_FINAL/pages/galeri.html">
  <link rel="icon" type="image/svg+xml" href="../favicon.svg">
  <meta property="og:type" content="website">
  <meta property="og:title" content="Galeri &amp; Visualisasi Proyek | Sagara Properti">
  <meta property="og:description" content="Lihat 14 foto arsitektur, interior, site plan, denah, serta progres proyek Sagara Properti dengan Lightbox.">
  <meta property="og:url" content="https://GANTI_DENGAN_DOMAIN_FINAL/pages/galeri.html">
  <meta property="og:image" content="https://GANTI_DENGAN_DOMAIN_FINAL/assets/images/01-hero-residensi.jpg">
  <meta name="twitter:card" content="summary_large_image">
  <meta name="twitter:title" content="Galeri &amp; Visualisasi Proyek | Sagara Properti">
  <meta name="twitter:description" content="Lihat 14 foto arsitektur, interior, site plan, denah, serta progres proyek Sagara Properti dengan Lightbox.">
  <meta name="twitter:image" content="https://GANTI_DENGAN_DOMAIN_FINAL/assets/images/01-hero-residensi.jpg">
```
```html
<h1 data-i18n="galeri.title">Arsip 14 Visual Arsitektur, Denah &amp; Kawasan</h1>
```

KODE PENGGANTI:
```html
  <title>GANTI_DENGAN_JUDUL_GALERI | GANTI_NAMA_BRAND</title>
  <meta name="description" content="GANTI_DENGAN_DESKRIPSI_GALERI_PROYEK_ANDA">
  <meta name="robots" content="index, follow">
  <link rel="canonical" href="https://GANTI_DENGAN_DOMAIN_FINAL/pages/galeri.html">
  <link rel="icon" type="image/svg+xml" href="../favicon.svg">
  <meta property="og:type" content="website">
  <meta property="og:title" content="GANTI_DENGAN_JUDUL_GALERI | GANTI_NAMA_BRAND">
  <meta property="og:description" content="GANTI_DENGAN_DESKRIPSI_GALERI_PROYEK_ANDA">
  <meta property="og:url" content="https://GANTI_DENGAN_DOMAIN_FINAL/pages/galeri.html">
  <meta property="og:image" content="https://GANTI_DENGAN_DOMAIN_FINAL/assets/images/01-hero-residensi.jpg">
  <meta name="twitter:card" content="summary_large_image">
  <meta name="twitter:title" content="GANTI_DENGAN_JUDUL_GALERI | GANTI_NAMA_BRAND">
  <meta name="twitter:description" content="GANTI_DENGAN_DESKRIPSI_GALERI_PROYEK_ANDA">
  <meta name="twitter:image" content="https://GANTI_DENGAN_DOMAIN_FINAL/assets/images/01-hero-residensi.jpg">
```
```html
<h1 data-i18n="galeri.title">GANTI_DENGAN_HEADING_GALERI</h1>
```
Catatan: teks `alt` dan caption untuk seluruh 14 item galeri dikendalikan melalui `window.SAGARA_GALLERY` di `assets/js/translations.js`.

---

### Halaman 10 — `pages/lokasi-akses.html`

File: `pages/lokasi-akses.html`  
Cari dengan Ctrl+F: `<title>Lokasi, Akses`

KODE SAAT INI:
```html
  <title>Lokasi, Akses &amp; Konsultasi | Sagara Properti</title>
  <meta name="description" content="Peta lokasi demo, diagram aksesibilitas, informasi sekitar, tanya jawab umum, dan formulir jadwal kunjungan Sagara Properti.">
  <meta name="robots" content="index, follow">
  <link rel="canonical" href="https://GANTI_DENGAN_DOMAIN_FINAL/pages/lokasi-akses.html">
  <link rel="icon" type="image/svg+xml" href="../favicon.svg">
  <meta property="og:type" content="website">
  <meta property="og:title" content="Lokasi, Akses &amp; Konsultasi | Sagara Properti">
  <meta property="og:description" content="Akses jalan tol, fasilitas sekitar, peta Google Maps demo, dan formulir jadwal kunjungan Sagara Properti.">
  <meta property="og:url" content="https://GANTI_DENGAN_DOMAIN_FINAL/pages/lokasi-akses.html">
  <meta property="og:image" content="https://GANTI_DENGAN_DOMAIN_FINAL/assets/images/04-kavling-tanah-bukit.jpg">
  <meta name="twitter:card" content="summary_large_image">
  <meta name="twitter:title" content="Lokasi, Akses &amp; Konsultasi | Sagara Properti">
  <meta name="twitter:description" content="Akses jalan tol, fasilitas sekitar, peta Google Maps demo, dan formulir jadwal kunjungan Sagara Properti.">
  <meta name="twitter:image" content="https://GANTI_DENGAN_DOMAIN_FINAL/assets/images/04-kavling-tanah-bukit.jpg">
```
```html
<h1 data-i18n="lokasi.title">Konektivitas Strategis &amp; Jadwal Kunjungan</h1>
```
```html
<img src="../assets/images/12-peta-koridor-akses.svg" alt="Diagram konektivitas radial 5 sampai 30 menit dari Sagara Hills" loading="lazy" width="1200" height="720">
```

KODE PENGGANTI:
```html
  <title>GANTI_DENGAN_JUDUL_LOKASI_DAN_KONTAK | GANTI_NAMA_BRAND</title>
  <meta name="description" content="GANTI_DENGAN_DESKRIPSI_LOKASI_AKSES_DAN_KONTAK">
  <meta name="robots" content="index, follow">
  <link rel="canonical" href="https://GANTI_DENGAN_DOMAIN_FINAL/pages/lokasi-akses.html">
  <link rel="icon" type="image/svg+xml" href="../favicon.svg">
  <meta property="og:type" content="website">
  <meta property="og:title" content="GANTI_DENGAN_JUDUL_LOKASI_DAN_KONTAK | GANTI_NAMA_BRAND">
  <meta property="og:description" content="GANTI_DENGAN_DESKRIPSI_LOKASI_AKSES_DAN_KONTAK">
  <meta property="og:url" content="https://GANTI_DENGAN_DOMAIN_FINAL/pages/lokasi-akses.html">
  <meta property="og:image" content="https://GANTI_DENGAN_DOMAIN_FINAL/assets/images/04-kavling-tanah-bukit.jpg">
  <meta name="twitter:card" content="summary_large_image">
  <meta name="twitter:title" content="GANTI_DENGAN_JUDUL_LOKASI_DAN_KONTAK | GANTI_NAMA_BRAND">
  <meta name="twitter:description" content="GANTI_DENGAN_DESKRIPSI_LOKASI_AKSES_DAN_KONTAK">
  <meta name="twitter:image" content="https://GANTI_DENGAN_DOMAIN_FINAL/assets/images/04-kavling-tanah-bukit.jpg">
```
```html
<h1 data-i18n="lokasi.title">GANTI_DENGAN_HEADING_LOKASI_DAN_AKSES</h1>
```
```html
<img src="../assets/images/12-peta-koridor-akses.svg" alt="GANTI_DENGAN_DESKRIPSI_DIAGRAM_AKSES_LOKASI" loading="lazy" width="1200" height="720">
```

---

### Bagian JavaScript yang Mengatur Title & Meta Description Saat Pergantian Bahasa

File: `assets/js/translations.js`  
Cari dengan Ctrl+F: `pageTitles:`

KODE SAAT INI (potongan ID):
```html
    pageTitles: {
      home: 'Sagara Properti — Hunian & Kawasan Arsitektural',
      profil: 'Profil Developer & Filosofi | Sagara Properti',
      katalog: 'Katalog Properti | Sagara Properti',
      detail: 'Detail Properti & Spesifikasi | Sagara Properti',
      proyek: 'Proyek & Kawasan | Sagara Properti',
      unit: 'Tipe Unit & Denah | Sagara Properti',
      fasilitas: 'Fasilitas & Lingkungan | Sagara Properti',
      skema: 'Skema Pembelian & Simulasi KPR | Sagara Properti',
      galeri: 'Galeri & Visualisasi Proyek | Sagara Properti',
      lokasi: 'Lokasi, Akses & Konsultasi | Sagara Properti'
    },
```

KODE PENGGANTI:
```html
    pageTitles: {
      home: 'GANTI_JUDUL_BERANDA_ID',
      profil: 'GANTI_JUDUL_PROFIL_ID',
      katalog: 'GANTI_JUDUL_KATALOG_ID',
      detail: 'GANTI_JUDUL_DETAIL_ID',
      proyek: 'GANTI_JUDUL_PROYEK_ID',
      unit: 'GANTI_JUDUL_UNIT_ID',
      fasilitas: 'GANTI_JUDUL_FASILITAS_ID',
      skema: 'GANTI_JUDUL_SKEMA_ID',
      galeri: 'GANTI_JUDUL_GALERI_ID',
      lokasi: 'GANTI_JUDUL_LOKASI_ID'
    },
```
Ulangi langkah yang sama untuk bagian `pageDescs` di `id` serta pasangan `pageTitles` dan `pageDescs` di `en`.

---

## 8. Pemeriksaan Akhir Sebelum Publikasi

1. Jalankan pencarian global (`Ctrl+Shift+F`) untuk: `GANTI_DENGAN_DOMAIN_FINAL`, `sagaraproperti-demo.id`, `6281234567890`, dan `(Demo)`.
2. Pastikan jumlah file `.html` = **10** dan jumlah file di `assets/images/` = **14**.
3. Lihat checklist centang lengkap di `CHECKLIST_SEBELUM_PUBLIKASI.md`.
