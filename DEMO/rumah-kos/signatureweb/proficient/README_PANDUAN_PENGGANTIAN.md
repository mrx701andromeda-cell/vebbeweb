# Panduan Penggantian Website — Kos Tumbuh (D092)

Dokumen ini menjelaskan **semua bagian** yang perlu diganti, diisi, atau dikonfigurasi sebelum website statis **Kos Tumbuh** dipublikasikan untuk pelanggan sebenarnya. Seluruh nama file, variabel, dan **potongan kode HTML asli** di bawah diambil langsung dari file final di dalam paket ini.

## Keterangan Status
- **WAJIB DIGANTI / WAJIB DIISI**: data demo/placeholder yang harus diganti sebelum rilis.
- **OPSIONAL / JIKA DIMILIKI PELANGGAN**: boleh disesuaikan jika diperlukan.
- **SUDAH DIKONFIGURASI**: fitur frontend sudah siap pakai.
- **MEMBUTUHKAN AKUN / PIHAK KETIGA**: memerlukan akun eksternal (domain, Search Console, Google Maps, form email).
- **TIDAK DIGUNAKAN / TIDAK TERMASUK**: fitur di luar paket statis ini.

---

## 1. Ringkasan Bagian Non-SEO yang Wajib Diganti

| Item / Bagian | Status | Data yang Disiapkan | Lokasi File Aktual | Cara Mengganti | Cara Memeriksa |
| --- | --- | --- | --- | --- | --- |
| Nama Brand & Wordmark | WAJIB DIGANTI | Nama kos resmi | `assets/js/data.js`, `assets/js/translations.js`, `index.html`, `pages/*.html` | Gunakan Find & Replace `Kos Tumbuh` secara hati-hati tanpa merusak nama file/class | Buka semua halaman, cek header, footer, judul tab |
| Logo & Favicon | OPSIONAL | File SVG/PNG logo resmi | `favicon.svg` + blok `<svg class="brand-mark">` di 10 HTML | Ganti `favicon.svg` dan SVG inline header/footer | Refresh halaman (Ctrl+F5), cek ikon tab & navbar |
| Palet Warna & Font | OPSIONAL | Kode warna HEX brand | `assets/css/style.css` (`:root`) | Ubah `--plum`, `--rose`, `--charcoal` dan link Google Fonts bila perlu | Cek kontras teks terang/gelap di semua halaman |
| Nomor WhatsApp & Kontak | WAJIB DIGANTI | Nomor `628...`, telepon, email, alamat, jam layanan | `assets/js/data.js` (`brand`) + footer & tombol WA di 10 HTML | Ganti `6281200009202`, `+62 812-0000-9202`, `halo@kostumbuh.example` | Klik tombol WA mengambang & link telepon/email |
| Data Kamar & Harga | WAJIB DIGANTI | Nama tipe, luas, kapasitas, harga bulanan/tahunan, deposit, unit tersedia | `assets/js/data.js` (`rooms`, `unitsRoster`) | Edit nilai objek per tipe kamar dalam kedua bahasa (`id` dan `en`) | Cek halaman `tipe-kamar.html`, `detail-kamar.html`, `harga-sewa.html`, `ketersediaan.html` |
| Testimoni & FAQ | WAJIB DIGANTI | Ulasan penghuni asli (dengan izin) & FAQ operasional | `assets/js/data.js` (`testimonials`, `faqs`) | Edit array objek ID/EN atau hapus entri demo | Cek slider di `index.html` dan akordeon di `pages/aturan.html` |
| Teks Antarmuka Bilingual | WAJIB DIGANTI | Revisi copywriting ID & EN | `assets/js/translations.js` | Edit pasangan nilai kunci `id` dan `en` secara serentak | Beralih antara tombol `ID` dan `EN` di setiap halaman |
| Google Maps Embed | WAJIB DIGANTI | Kode iframe Google Maps alamat asli | `pages/lokasi.html` & `assets/js/data.js` (`mapsUrl`, `mapsEmbed`) | Ganti URL koordinat `-7.7755,110.3775` dengan titik resmi | Buka `pages/lokasi.html`, pastikan pin benar |
| Media Sosial | WAJIB DIGANTI | URL Instagram & TikTok resmi | Footer di seluruh 10 HTML | Ganti `kostumbuh.demo` dengan username asli | Klik link footer dan pastikan menuju akun valid |
| 14 Aset Foto & Denah | WAJIB DIGANTI | Foto kamar, mandi, dapur, parkir, denah asli | `assets/images/01-...` s.d. `14-...` | Timpa file dengan nama yang sama (rasio serupa) agar path tetap utuh | Buka `pages/galeri.html`, pastikan semua 14 gambar tampil |
| Analytics / Tracking (GA4 / Pixel) | TIDAK DIGUNAKAN | Akun GA4 / GTM jika diminta | Tidak terpasang pada website ini | Tempel skrip resmi sebelum `</head>` jika sudah punya akun | Cek di dashboard Analytics real-time |
| Database / Booking Real-Time | TIDAK DIGUNAKAN | Backend & server tambahan | Tidak tersedia di website statis | Gunakan WhatsApp atau tambah pengembangan backend terpisah | Tidak ada panggilan API database di `main.js` |

### Daftar 14 Aset Visual Aktual di `assets/images/`
1. `01-fasad-utama.jpg` (16:9, hero beranda & galeri)
2. `02-kamar-studio.jpg` (4:3, kamar Deluxe & thumbnail)
3. `03-kamar-mandi-dalam.jpg` (4:3, kamar mandi dalam)
4. `04-dapur-bersama.jpg` (16:9, fasilitas dapur bersama)
5. `05-ruang-kerja-bersama.jpg` (4:3, ruang kerja & halaman tentang)
6. `06-area-parkir-pergola.jpg` (4:3, area parkir motor beratap)
7. `07-detail-meja-belajar.jpg` (4:3, kamar Standar & sudut belajar)
8. `08-detail-balkon-bougenvil.jpg` (16:10, Studio Balkon)
9. `09-detail-sudut-mandi.jpg` (4:3, Standar Plus & detail wastafel)
10. `10-detail-sofa-pustaka.jpg` (4:3, Duo Sharing & aturan penghuni)
11. `11-detail-konter-dapur.jpg` (16:10, detail dapur induksi)
12. `12-denah-lantai-kos.svg` (SVG skematis lantai 1–3)
13. `13-peta-lokasi-akses.svg` (SVG radius akses lokasi)
14. `14-diagram-tipologi-kamar.svg` (SVG perbandingan 4 tipe kamar)

> **Catatan lisensi:** Foto JPG `01`–`11` adalah visual demonstrasi buatan AI khusus untuk demo Kos Tumbuh. Sebelum penggunaan komersial, sangat disarankan mengganti seluruhnya dengan foto asli properti milik pelanggan.

---

## 2. Panduan Penggantian SEO On-Page (Potongan Kode HTML Aktual per Halaman)

> **Penting tentang bilingual:** Saat pengunjung menekan tombol `EN`, JavaScript (`assets/js/main.js`) memperbarui `<title>` dan `<meta name="description">` di sisi klien menggunakan kunci `meta.*` pada `assets/js/translations.js`. Untuk **pengindeksan mesin pencari awal (Bahasa Indonesia)**, ubah kode HTML di bawah ini **dan** sesuaikan juga padanannya di `assets/js/translations.js`.


---

### Halaman: Beranda Kos (`index.html`)

#### A. Title Tag — Beranda Kos
File: `index.html`  
Cari dengan Ctrl+F: `<title>`

KODE SAAT INI:
```html
<title>Kos Tumbuh — Rumah Kos Minimalis Nyaman & Teratur</title>
```

KODE PENGGANTI:
```html
<title>GANTI_DENGAN_JUDUL_UNIK_HALAMAN_BERANDA_KOS — NAMA_BRAND_FINAL</title>
```
Yang diubah: hanya teks di antara `<title>` dan `</title>`.  
Pemeriksaan: buka halaman di browser dan pastikan judul tab sesuai serta unik antarhalaman.

#### B. Meta Description — Beranda Kos
File: `index.html`  
Cari dengan Ctrl+F: `name="description"`

KODE SAAT INI:
```html
<meta name="description" content="Kos Tumbuh menghadirkan hunian kos 3 lantai dengan kamar mandi dalam, dapur bersama bersih, ruang kerja terang, dan aturan tertib.">
```

KODE PENGGANTI:
```html
<meta name="description" content="GANTI_DENGAN_DESKRIPSI_UNIK_120_155_KARAKTER_UNTUK_HALAMAN_BERANDA_KOS">
```
Yang diubah: hanya isi atribut `content`.  
Pemeriksaan: buka *View Page Source* (`Ctrl+U`) dan pastikan deskripsi baru muncul satu kali.

#### C. Canonical URL & Meta Robots — Beranda Kos
File: `index.html`  
Cari dengan Ctrl+F: `rel="canonical"`

KODE SAAT INI:
```html
<meta name="robots" content="index, follow">
<link rel="canonical" href="https://GANTI-DENGAN-DOMAIN-FINAL.example/index.html">
```

KODE PENGGANTI:
```html
<meta name="robots" content="index, follow">
<link rel="canonical" href="https://GANTI_DENGAN_DOMAIN_FINAL/index.html">
```
Yang diubah: ganti `GANTI-DENGAN-DOMAIN-FINAL.example` dengan domain resmi HTTPS Anda. Pertahankan `index, follow` untuk halaman publik.  
Pemeriksaan: pastikan URL canonical sesuai alamat halaman yang dibuka (bukan domain demo).

#### D. Open Graph — Beranda Kos
File: `index.html`  
Cari dengan Ctrl+F: `property="og:type"`

KODE SAAT INI:
```html
<meta property="og:type" content="website">
<meta property="og:locale" content="id_ID">
<meta property="og:title" content="Kos Tumbuh — Rumah Kos Minimalis Nyaman & Teratur">
<meta property="og:description" content="Kos Tumbuh menghadirkan hunian kos 3 lantai dengan kamar mandi dalam, dapur bersama bersih, ruang kerja terang, dan aturan tertib.">
<meta property="og:url" content="https://GANTI-DENGAN-DOMAIN-FINAL.example/index.html">
<meta property="og:image" content="https://GANTI-DENGAN-DOMAIN-FINAL.example/assets/images/01-fasad-utama.jpg">
```

KODE PENGGANTI:
```html
<meta property="og:type" content="website">
<meta property="og:locale" content="id_ID">
<meta property="og:title" content="GANTI_DENGAN_JUDUL_OG_BERANDA_KOS">
<meta property="og:description" content="GANTI_DENGAN_DESKRIPSI_OG_HALAMAN">
<meta property="og:url" content="https://GANTI_DENGAN_DOMAIN_FINAL/index.html">
<meta property="og:image" content="https://GANTI_DENGAN_DOMAIN_FINAL/assets/images/GANTI_DENGAN_FILE_GAMBAR_PREVIEW.jpg">
```
Yang diubah: nilai `content` pada `og:title`, `og:description`, `og:url`, dan `og:image`. URL gambar wajib URL absolut HTTPS publik.  
Pemeriksaan: bagikan URL di debugger media sosial atau cek lewat *View Page Source*.

#### E. Twitter/X Card — Beranda Kos
File: `index.html`  
Cari dengan Ctrl+F: `name="twitter:card"`

KODE SAAT INI:
```html
<meta name="twitter:card" content="summary_large_image">
<meta name="twitter:title" content="Kos Tumbuh — Rumah Kos Minimalis Nyaman & Teratur">
<meta name="twitter:description" content="Kos Tumbuh menghadirkan hunian kos 3 lantai dengan kamar mandi dalam, dapur bersama bersih, ruang kerja terang, dan aturan tertib.">
<meta name="twitter:image" content="https://GANTI-DENGAN-DOMAIN-FINAL.example/assets/images/01-fasad-utama.jpg">
```

KODE PENGGANTI:
```html
<meta name="twitter:card" content="summary_large_image">
<meta name="twitter:title" content="GANTI_DENGAN_JUDUL_TWITTER">
<meta name="twitter:description" content="GANTI_DENGAN_DESKRIPSI_TWITTER">
<meta name="twitter:image" content="https://GANTI_DENGAN_DOMAIN_FINAL/assets/images/GANTI_DENGAN_FILE_GAMBAR_PREVIEW.jpg">
```
Yang diubah: isi `content` pada `twitter:title`, `twitter:description`, dan `twitter:image`. Jangan hapus `summary_large_image`.  
Pemeriksaan: pastikan nilai selaras dengan Open Graph.

#### F. Heading Utama (`<h1>`) — Beranda Kos
File: `index.html`  
Cari dengan Ctrl+F: `class="display-xl"`

KODE SAAT INI:
```html
<h1 class="display-xl" data-i18n="home.h1">Hunian Kos Rapi untuk Belajar, Bekerja, dan Beristirahat.</h1>
```

KODE PENGGANTI:
```html
<h1 class="display-xl" data-i18n="home.h1">GANTI_DENGAN_HEADING_UTAMA_HALAMAN</h1>
```
Yang diubah: teks di dalam `<h1>`. Pertahankan atribut `class` dan `data-i18n` (dan perbarui kunci `data-i18n` yang sama di `assets/js/translations.js` agar saat tombol bahasa diklik teks tidak kembali ke teks demo!).  
Pemeriksaan: pastikan hanya ada satu `<h1>` per halaman dan teks tetap terbaca di desktop/HP.

#### G. Gambar Utama & Alt Text — Beranda Kos
File: `index.html`  
Cari dengan Ctrl+F: `assets/images/01-fasad-utama.jpg`

KODE SAAT INI:
```html
<img src="assets/images/01-fasad-utama.jpg" alt="Fasad utama bangunan 3 lantai Kos Tumbuh dengan balkon kayu dan tanaman bougenvil" width="1376" height="768">
```

KODE PENGGANTI:
```html
<img src="assets/images/01-fasad-utama.jpg" alt="GANTI_DENGAN_DESKRIPSI_GAMBAR_AKURAT" width="1376" height="768">
```
Yang diubah: hanya nilai `alt`. Pertahankan `src`, `loading`, `width`, dan `height` jika nama file tidak diubah.  
Pemeriksaan: gambar tampil tajam tanpa broken image; teks `alt` menggambarkan isi foto dengan jujur.

#### I. Favicon — Beranda Kos
File: `index.html`  
Cari dengan Ctrl+F: `rel="icon"`

KODE SAAT INI:
```html
<link rel="icon" type="image/svg+xml" href="favicon.svg">
```

KODE PENGGANTI:
```html
<link rel="icon" type="image/svg+xml" href="favicon.svg">
```
Yang diubah: timpa file `favicon.svg` di root folder dengan ikon SVG brand pelanggan (atau ganti atribut `href` dan `type` jika menggunakan `.png`).  
Pemeriksaan: tekan `Ctrl+Shift+R` di browser dan cek ikon pada tab browser.

#### J. Structured Data / JSON-LD — Beranda Kos
File: `index.html`  
Cari dengan Ctrl+F: `application/ld+json`

KODE SAAT INI:
```html
<script type="application/ld+json">
  {
    "@context": "https://schema.org",
    "@type": "LodgingBusiness",
    "name": "Kos Tumbuh",
    "description": "Kos Tumbuh menghadirkan hunian kos 3 lantai dengan kamar mandi dalam, dapur bersama bersih, ruang kerja terang, dan aturan tertib.",
    "url": "https://GANTI-DENGAN-DOMAIN-FINAL.example/index.html",
    "image": "https://GANTI-DENGAN-DOMAIN-FINAL.example/assets/images/01-fasad-utama.jpg",
    "telephone": "+62-812-0000-9202",
    "priceRange": "Rp 1.450.000 - Rp 2.650.000",
    "address": {
      "@type": "PostalAddress",
      "streetAddress": "Jl. Melati Barat No. 24, Kelurahan Sukaasih (Alamat Demo)",
      "addressLocality": "Yogyakarta",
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
    "@type": "LodgingBusiness",
    "name": "GANTI_NAMA_BRAND_RESMI",
    "description": "GANTI_DESKRIPSI_BISNIS_SINGKAT",
    "url": "https://GANTI_DENGAN_DOMAIN_FINAL/index.html",
    "image": "https://GANTI_DENGAN_DOMAIN_FINAL/assets/images/01-fasad-utama.jpg",
    "telephone": "GANTI_NOMOR_TELEPON_RESMI",
    "priceRange": "GANTI_RENTANG_HARGA_RESMI",
    "address": {
      "@type": "PostalAddress",
      "streetAddress": "GANTI_ALAMAT_JALAN_LENGKAP",
      "addressLocality": "GANTI_KOTA",
      "addressCountry": "ID"
    }
  }
  </script>
```
Yang diubah: seluruh field placeholder dengan data bisnis terverifikasi. Jangan mengisi rating atau ulasan palsu.  
Pemeriksaan: uji URL final menggunakan Google Rich Results Test atau Schema.org Validator.

---

### Halaman: Tentang Hunian (`pages/tentang.html`)

#### A. Title Tag — Tentang Hunian
File: `pages/tentang.html`  
Cari dengan Ctrl+F: `<title>`

KODE SAAT INI:
```html
<title>Tentang Hunian — Kos Tumbuh</title>
```

KODE PENGGANTI:
```html
<title>GANTI_DENGAN_JUDUL_UNIK_HALAMAN_TENTANG_HUNIAN — NAMA_BRAND_FINAL</title>
```
Yang diubah: hanya teks di antara `<title>` dan `</title>`.  
Pemeriksaan: buka halaman di browser dan pastikan judul tab sesuai serta unik antarhalaman.

#### B. Meta Description — Tentang Hunian
File: `pages/tentang.html`  
Cari dengan Ctrl+F: `name="description"`

KODE SAAT INI:
```html
<meta name="description" content="Profil pengelola, konsep rumah kos yang tenang dan rapi, serta prinsip hunian harian di Kos Tumbuh.">
```

KODE PENGGANTI:
```html
<meta name="description" content="GANTI_DENGAN_DESKRIPSI_UNIK_120_155_KARAKTER_UNTUK_HALAMAN_TENTANG_HUNIAN">
```
Yang diubah: hanya isi atribut `content`.  
Pemeriksaan: buka *View Page Source* (`Ctrl+U`) dan pastikan deskripsi baru muncul satu kali.

#### C. Canonical URL & Meta Robots — Tentang Hunian
File: `pages/tentang.html`  
Cari dengan Ctrl+F: `rel="canonical"`

KODE SAAT INI:
```html
<meta name="robots" content="index, follow">
<link rel="canonical" href="https://GANTI-DENGAN-DOMAIN-FINAL.example/pages/tentang.html">
```

KODE PENGGANTI:
```html
<meta name="robots" content="index, follow">
<link rel="canonical" href="https://GANTI_DENGAN_DOMAIN_FINAL/pages/tentang.html">
```
Yang diubah: ganti `GANTI-DENGAN-DOMAIN-FINAL.example` dengan domain resmi HTTPS Anda. Pertahankan `index, follow` untuk halaman publik.  
Pemeriksaan: pastikan URL canonical sesuai alamat halaman yang dibuka (bukan domain demo).

#### D. Open Graph — Tentang Hunian
File: `pages/tentang.html`  
Cari dengan Ctrl+F: `property="og:type"`

KODE SAAT INI:
```html
<meta property="og:type" content="website">
<meta property="og:locale" content="id_ID">
<meta property="og:title" content="Tentang Hunian — Kos Tumbuh">
<meta property="og:description" content="Profil pengelola, konsep rumah kos yang tenang dan rapi, serta prinsip hunian harian di Kos Tumbuh.">
<meta property="og:url" content="https://GANTI-DENGAN-DOMAIN-FINAL.example/pages/tentang.html">
<meta property="og:image" content="https://GANTI-DENGAN-DOMAIN-FINAL.example/assets/images/05-ruang-kerja-bersama.jpg">
```

KODE PENGGANTI:
```html
<meta property="og:type" content="website">
<meta property="og:locale" content="id_ID">
<meta property="og:title" content="GANTI_DENGAN_JUDUL_OG_TENTANG_HUNIAN">
<meta property="og:description" content="GANTI_DENGAN_DESKRIPSI_OG_HALAMAN">
<meta property="og:url" content="https://GANTI_DENGAN_DOMAIN_FINAL/pages/tentang.html">
<meta property="og:image" content="https://GANTI_DENGAN_DOMAIN_FINAL/assets/images/GANTI_DENGAN_FILE_GAMBAR_PREVIEW.jpg">
```
Yang diubah: nilai `content` pada `og:title`, `og:description`, `og:url`, dan `og:image`. URL gambar wajib URL absolut HTTPS publik.  
Pemeriksaan: bagikan URL di debugger media sosial atau cek lewat *View Page Source*.

#### E. Twitter/X Card — Tentang Hunian
File: `pages/tentang.html`  
Cari dengan Ctrl+F: `name="twitter:card"`

KODE SAAT INI:
```html
<meta name="twitter:card" content="summary_large_image">
<meta name="twitter:title" content="Tentang Hunian — Kos Tumbuh">
<meta name="twitter:description" content="Profil pengelola, konsep rumah kos yang tenang dan rapi, serta prinsip hunian harian di Kos Tumbuh.">
<meta name="twitter:image" content="https://GANTI-DENGAN-DOMAIN-FINAL.example/assets/images/05-ruang-kerja-bersama.jpg">
```

KODE PENGGANTI:
```html
<meta name="twitter:card" content="summary_large_image">
<meta name="twitter:title" content="GANTI_DENGAN_JUDUL_TWITTER">
<meta name="twitter:description" content="GANTI_DENGAN_DESKRIPSI_TWITTER">
<meta name="twitter:image" content="https://GANTI_DENGAN_DOMAIN_FINAL/assets/images/GANTI_DENGAN_FILE_GAMBAR_PREVIEW.jpg">
```
Yang diubah: isi `content` pada `twitter:title`, `twitter:description`, dan `twitter:image`. Jangan hapus `summary_large_image`.  
Pemeriksaan: pastikan nilai selaras dengan Open Graph.

#### F. Heading Utama (`<h1>`) — Tentang Hunian
File: `pages/tentang.html`  
Cari dengan Ctrl+F: `class="display-xl"`

KODE SAAT INI:
```html
<h1 class="display-xl" data-i18n="about.h1">Rumah Kos yang Dirancang untuk Bertumbuh dengan Tenang</h1>
```

KODE PENGGANTI:
```html
<h1 class="display-xl" data-i18n="about.h1">GANTI_DENGAN_HEADING_UTAMA_HALAMAN</h1>
```
Yang diubah: teks di dalam `<h1>`. Pertahankan atribut `class` dan `data-i18n` (dan perbarui kunci `data-i18n` yang sama di `assets/js/translations.js` agar saat tombol bahasa diklik teks tidak kembali ke teks demo!).  
Pemeriksaan: pastikan hanya ada satu `<h1>` per halaman dan teks tetap terbaca di desktop/HP.

#### G. Gambar Utama & Alt Text — Tentang Hunian
File: `pages/tentang.html`  
Cari dengan Ctrl+F: `../assets/images/05-ruang-kerja-bersama.jpg`

KODE SAAT INI:
```html
<img src="../assets/images/05-ruang-kerja-bersama.jpg" alt="Suasana ruang kerja dan baca bersama di Kos Tumbuh" width="1200" height="896">
```

KODE PENGGANTI:
```html
<img src="../assets/images/05-ruang-kerja-bersama.jpg" alt="GANTI_DENGAN_DESKRIPSI_GAMBAR_AKURAT" width="1200" height="896">
```
Yang diubah: hanya nilai `alt`. Pertahankan `src`, `loading`, `width`, dan `height` jika nama file tidak diubah.  
Pemeriksaan: gambar tampil tajam tanpa broken image; teks `alt` menggambarkan isi foto dengan jujur.

#### H. Breadcrumb Navigasi — Tentang Hunian
File: `pages/tentang.html`  
Cari dengan Ctrl+F: `class="breadcrumb"`

KODE SAAT INI:
```html
<nav class="breadcrumb" aria-label="Breadcrumb">
          <a href="../index.html" data-i18n="common.backHome">Beranda</a>
          <span aria-hidden="true">/</span>
          <span data-i18n="about.cap">Tentang Hunian</span>
        </nav>
```

KODE PENGGANTI:
```html
<nav class="breadcrumb" aria-label="Breadcrumb">
          <a href="../index.html" data-i18n="common.backHome">Beranda</a>
          <span aria-hidden="true">/</span>
          <span data-i18n="about.cap">Tentang Hunian</span>
        </nav>
```
Yang diubah: hanya jika Anda mengubah nama file `index.html` atau label halaman (pertahankan tautan `../index.html` selama halaman masih berada di folder `pages/`).  
Pemeriksaan: klik tautan `Beranda` pada breadcrumb dan pastikan kembali ke `index.html`.

#### I. Favicon — Tentang Hunian
File: `pages/tentang.html`  
Cari dengan Ctrl+F: `rel="icon"`

KODE SAAT INI:
```html
<link rel="icon" type="image/svg+xml" href="../favicon.svg">
```

KODE PENGGANTI:
```html
<link rel="icon" type="image/svg+xml" href="../favicon.svg">
```
Yang diubah: timpa file `favicon.svg` di root folder dengan ikon SVG brand pelanggan (atau ganti atribut `href` dan `type` jika menggunakan `.png`).  
Pemeriksaan: tekan `Ctrl+Shift+R` di browser dan cek ikon pada tab browser.

#### J. Structured Data / JSON-LD — Tentang Hunian
Status: **TIDAK DIGUNAKAN** pada `pages/tentang.html`. Schema `LodgingBusiness` hanya dipasang terpusat di `index.html` agar tidak terjadi duplikasi entitas lokasi.

---

### Halaman: Tipe Kamar (`pages/tipe-kamar.html`)

#### A. Title Tag — Tipe Kamar
File: `pages/tipe-kamar.html`  
Cari dengan Ctrl+F: `<title>`

KODE SAAT INI:
```html
<title>Tipe Kamar — Kos Tumbuh</title>
```

KODE PENGGANTI:
```html
<title>GANTI_DENGAN_JUDUL_UNIK_HALAMAN_TIPE_KAMAR — NAMA_BRAND_FINAL</title>
```
Yang diubah: hanya teks di antara `<title>` dan `</title>`.  
Pemeriksaan: buka halaman di browser dan pastikan judul tab sesuai serta unik antarhalaman.

#### B. Meta Description — Tipe Kamar
File: `pages/tipe-kamar.html`  
Cari dengan Ctrl+F: `name="description"`

KODE SAAT INI:
```html
<meta name="description" content="Pilihan tipe kamar Standar, Standar Plus, Deluxe, Studio Balkon, dan Duo Sharing lengkap dengan ukuran dan fasilitas.">
```

KODE PENGGANTI:
```html
<meta name="description" content="GANTI_DENGAN_DESKRIPSI_UNIK_120_155_KARAKTER_UNTUK_HALAMAN_TIPE_KAMAR">
```
Yang diubah: hanya isi atribut `content`.  
Pemeriksaan: buka *View Page Source* (`Ctrl+U`) dan pastikan deskripsi baru muncul satu kali.

#### C. Canonical URL & Meta Robots — Tipe Kamar
File: `pages/tipe-kamar.html`  
Cari dengan Ctrl+F: `rel="canonical"`

KODE SAAT INI:
```html
<meta name="robots" content="index, follow">
<link rel="canonical" href="https://GANTI-DENGAN-DOMAIN-FINAL.example/pages/tipe-kamar.html">
```

KODE PENGGANTI:
```html
<meta name="robots" content="index, follow">
<link rel="canonical" href="https://GANTI_DENGAN_DOMAIN_FINAL/pages/tipe-kamar.html">
```
Yang diubah: ganti `GANTI-DENGAN-DOMAIN-FINAL.example` dengan domain resmi HTTPS Anda. Pertahankan `index, follow` untuk halaman publik.  
Pemeriksaan: pastikan URL canonical sesuai alamat halaman yang dibuka (bukan domain demo).

#### D. Open Graph — Tipe Kamar
File: `pages/tipe-kamar.html`  
Cari dengan Ctrl+F: `property="og:type"`

KODE SAAT INI:
```html
<meta property="og:type" content="website">
<meta property="og:locale" content="id_ID">
<meta property="og:title" content="Tipe Kamar — Kos Tumbuh">
<meta property="og:description" content="Pilihan tipe kamar Standar, Standar Plus, Deluxe, Studio Balkon, dan Duo Sharing lengkap dengan ukuran dan fasilitas.">
<meta property="og:url" content="https://GANTI-DENGAN-DOMAIN-FINAL.example/pages/tipe-kamar.html">
<meta property="og:image" content="https://GANTI-DENGAN-DOMAIN-FINAL.example/assets/images/02-kamar-studio.jpg">
```

KODE PENGGANTI:
```html
<meta property="og:type" content="website">
<meta property="og:locale" content="id_ID">
<meta property="og:title" content="GANTI_DENGAN_JUDUL_OG_TIPE_KAMAR">
<meta property="og:description" content="GANTI_DENGAN_DESKRIPSI_OG_HALAMAN">
<meta property="og:url" content="https://GANTI_DENGAN_DOMAIN_FINAL/pages/tipe-kamar.html">
<meta property="og:image" content="https://GANTI_DENGAN_DOMAIN_FINAL/assets/images/GANTI_DENGAN_FILE_GAMBAR_PREVIEW.jpg">
```
Yang diubah: nilai `content` pada `og:title`, `og:description`, `og:url`, dan `og:image`. URL gambar wajib URL absolut HTTPS publik.  
Pemeriksaan: bagikan URL di debugger media sosial atau cek lewat *View Page Source*.

#### E. Twitter/X Card — Tipe Kamar
File: `pages/tipe-kamar.html`  
Cari dengan Ctrl+F: `name="twitter:card"`

KODE SAAT INI:
```html
<meta name="twitter:card" content="summary_large_image">
<meta name="twitter:title" content="Tipe Kamar — Kos Tumbuh">
<meta name="twitter:description" content="Pilihan tipe kamar Standar, Standar Plus, Deluxe, Studio Balkon, dan Duo Sharing lengkap dengan ukuran dan fasilitas.">
<meta name="twitter:image" content="https://GANTI-DENGAN-DOMAIN-FINAL.example/assets/images/02-kamar-studio.jpg">
```

KODE PENGGANTI:
```html
<meta name="twitter:card" content="summary_large_image">
<meta name="twitter:title" content="GANTI_DENGAN_JUDUL_TWITTER">
<meta name="twitter:description" content="GANTI_DENGAN_DESKRIPSI_TWITTER">
<meta name="twitter:image" content="https://GANTI_DENGAN_DOMAIN_FINAL/assets/images/GANTI_DENGAN_FILE_GAMBAR_PREVIEW.jpg">
```
Yang diubah: isi `content` pada `twitter:title`, `twitter:description`, dan `twitter:image`. Jangan hapus `summary_large_image`.  
Pemeriksaan: pastikan nilai selaras dengan Open Graph.

#### F. Heading Utama (`<h1>`) — Tipe Kamar
File: `pages/tipe-kamar.html`  
Cari dengan Ctrl+F: `class="display-xl"`

KODE SAAT INI:
```html
<h1 class="display-xl" data-i18n="tipe.h1">Lima Tipe Kamar untuk Beragam Kebutuhan</h1>
```

KODE PENGGANTI:
```html
<h1 class="display-xl" data-i18n="tipe.h1">GANTI_DENGAN_HEADING_UTAMA_HALAMAN</h1>
```
Yang diubah: teks di dalam `<h1>`. Pertahankan atribut `class` dan `data-i18n` (dan perbarui kunci `data-i18n` yang sama di `assets/js/translations.js` agar saat tombol bahasa diklik teks tidak kembali ke teks demo!).  
Pemeriksaan: pastikan hanya ada satu `<h1>` per halaman dan teks tetap terbaca di desktop/HP.

#### G. Gambar Utama & Alt Text — Tipe Kamar
File: `pages/tipe-kamar.html`  
Cari dengan Ctrl+F: `../assets/images/14-diagram-tipologi-kamar.svg`

KODE SAAT INI:
```html
<img src="../assets/images/14-diagram-tipologi-kamar.svg" alt="Diagram perbandingan ukuran dan tata letak 4 tipe kamar Kos Tumbuh" loading="lazy">
```

KODE PENGGANTI:
```html
<img src="../assets/images/14-diagram-tipologi-kamar.svg" alt="GANTI_DENGAN_DESKRIPSI_GAMBAR_AKURAT" loading="lazy">
```
Yang diubah: hanya nilai `alt`. Pertahankan `src`, `loading`, `width`, dan `height` jika nama file tidak diubah.  
Pemeriksaan: gambar tampil tajam tanpa broken image; teks `alt` menggambarkan isi foto dengan jujur.

#### H. Breadcrumb Navigasi — Tipe Kamar
File: `pages/tipe-kamar.html`  
Cari dengan Ctrl+F: `class="breadcrumb"`

KODE SAAT INI:
```html
<nav class="breadcrumb" aria-label="Breadcrumb">
          <a href="../index.html" data-i18n="common.backHome">Beranda</a>
          <span aria-hidden="true">/</span>
          <span data-i18n="tipe.cap">Katalog Kamar</span>
        </nav>
```

KODE PENGGANTI:
```html
<nav class="breadcrumb" aria-label="Breadcrumb">
          <a href="../index.html" data-i18n="common.backHome">Beranda</a>
          <span aria-hidden="true">/</span>
          <span data-i18n="tipe.cap">Katalog Kamar</span>
        </nav>
```
Yang diubah: hanya jika Anda mengubah nama file `index.html` atau label halaman (pertahankan tautan `../index.html` selama halaman masih berada di folder `pages/`).  
Pemeriksaan: klik tautan `Beranda` pada breadcrumb dan pastikan kembali ke `index.html`.

#### I. Favicon — Tipe Kamar
File: `pages/tipe-kamar.html`  
Cari dengan Ctrl+F: `rel="icon"`

KODE SAAT INI:
```html
<link rel="icon" type="image/svg+xml" href="../favicon.svg">
```

KODE PENGGANTI:
```html
<link rel="icon" type="image/svg+xml" href="../favicon.svg">
```
Yang diubah: timpa file `favicon.svg` di root folder dengan ikon SVG brand pelanggan (atau ganti atribut `href` dan `type` jika menggunakan `.png`).  
Pemeriksaan: tekan `Ctrl+Shift+R` di browser dan cek ikon pada tab browser.

#### J. Structured Data / JSON-LD — Tipe Kamar
Status: **TIDAK DIGUNAKAN** pada `pages/tipe-kamar.html`. Schema `LodgingBusiness` hanya dipasang terpusat di `index.html` agar tidak terjadi duplikasi entitas lokasi.

---

### Halaman: Detail Kamar (`pages/detail-kamar.html`)

#### A. Title Tag — Detail Kamar
File: `pages/detail-kamar.html`  
Cari dengan Ctrl+F: `<title>`

KODE SAAT INI:
```html
<title>Detail Kamar — Kos Tumbuh</title>
```

KODE PENGGANTI:
```html
<title>GANTI_DENGAN_JUDUL_UNIK_HALAMAN_DETAIL_KAMAR — NAMA_BRAND_FINAL</title>
```
Yang diubah: hanya teks di antara `<title>` dan `</title>`.  
Pemeriksaan: buka halaman di browser dan pastikan judul tab sesuai serta unik antarhalaman.

#### B. Meta Description — Detail Kamar
File: `pages/detail-kamar.html`  
Cari dengan Ctrl+F: `name="description"`

KODE SAAT INI:
```html
<meta name="description" content="Foto kamar, rincian fasilitas dalam kamar, ukuran, harga indikatif, deposit, dan panduan konfirmasi unit.">
```

KODE PENGGANTI:
```html
<meta name="description" content="GANTI_DENGAN_DESKRIPSI_UNIK_120_155_KARAKTER_UNTUK_HALAMAN_DETAIL_KAMAR">
```
Yang diubah: hanya isi atribut `content`.  
Pemeriksaan: buka *View Page Source* (`Ctrl+U`) dan pastikan deskripsi baru muncul satu kali.

#### C. Canonical URL & Meta Robots — Detail Kamar
File: `pages/detail-kamar.html`  
Cari dengan Ctrl+F: `rel="canonical"`

KODE SAAT INI:
```html
<meta name="robots" content="index, follow">
<link rel="canonical" href="https://GANTI-DENGAN-DOMAIN-FINAL.example/pages/detail-kamar.html">
```

KODE PENGGANTI:
```html
<meta name="robots" content="index, follow">
<link rel="canonical" href="https://GANTI_DENGAN_DOMAIN_FINAL/pages/detail-kamar.html">
```
Yang diubah: ganti `GANTI-DENGAN-DOMAIN-FINAL.example` dengan domain resmi HTTPS Anda. Pertahankan `index, follow` untuk halaman publik.  
Pemeriksaan: pastikan URL canonical sesuai alamat halaman yang dibuka (bukan domain demo).

#### D. Open Graph — Detail Kamar
File: `pages/detail-kamar.html`  
Cari dengan Ctrl+F: `property="og:type"`

KODE SAAT INI:
```html
<meta property="og:type" content="website">
<meta property="og:locale" content="id_ID">
<meta property="og:title" content="Detail Kamar — Kos Tumbuh">
<meta property="og:description" content="Foto kamar, rincian fasilitas dalam kamar, ukuran, harga indikatif, deposit, dan panduan konfirmasi unit.">
<meta property="og:url" content="https://GANTI-DENGAN-DOMAIN-FINAL.example/pages/detail-kamar.html">
<meta property="og:image" content="https://GANTI-DENGAN-DOMAIN-FINAL.example/assets/images/02-kamar-studio.jpg">
```

KODE PENGGANTI:
```html
<meta property="og:type" content="website">
<meta property="og:locale" content="id_ID">
<meta property="og:title" content="GANTI_DENGAN_JUDUL_OG_DETAIL_KAMAR">
<meta property="og:description" content="GANTI_DENGAN_DESKRIPSI_OG_HALAMAN">
<meta property="og:url" content="https://GANTI_DENGAN_DOMAIN_FINAL/pages/detail-kamar.html">
<meta property="og:image" content="https://GANTI_DENGAN_DOMAIN_FINAL/assets/images/GANTI_DENGAN_FILE_GAMBAR_PREVIEW.jpg">
```
Yang diubah: nilai `content` pada `og:title`, `og:description`, `og:url`, dan `og:image`. URL gambar wajib URL absolut HTTPS publik.  
Pemeriksaan: bagikan URL di debugger media sosial atau cek lewat *View Page Source*.

#### E. Twitter/X Card — Detail Kamar
File: `pages/detail-kamar.html`  
Cari dengan Ctrl+F: `name="twitter:card"`

KODE SAAT INI:
```html
<meta name="twitter:card" content="summary_large_image">
<meta name="twitter:title" content="Detail Kamar — Kos Tumbuh">
<meta name="twitter:description" content="Foto kamar, rincian fasilitas dalam kamar, ukuran, harga indikatif, deposit, dan panduan konfirmasi unit.">
<meta name="twitter:image" content="https://GANTI-DENGAN-DOMAIN-FINAL.example/assets/images/02-kamar-studio.jpg">
```

KODE PENGGANTI:
```html
<meta name="twitter:card" content="summary_large_image">
<meta name="twitter:title" content="GANTI_DENGAN_JUDUL_TWITTER">
<meta name="twitter:description" content="GANTI_DENGAN_DESKRIPSI_TWITTER">
<meta name="twitter:image" content="https://GANTI_DENGAN_DOMAIN_FINAL/assets/images/GANTI_DENGAN_FILE_GAMBAR_PREVIEW.jpg">
```
Yang diubah: isi `content` pada `twitter:title`, `twitter:description`, dan `twitter:image`. Jangan hapus `summary_large_image`.  
Pemeriksaan: pastikan nilai selaras dengan Open Graph.

#### F. Heading Utama (`<h1>`) — Detail Kamar
File: `pages/detail-kamar.html`  
Cari dengan Ctrl+F: `class="display-xl"`

KODE SAAT INI:
```html
<h1 class="display-xl" data-i18n="detail.h1">Rincian Ruang, Fasilitas Dalam Kamar & Deposit</h1>
```

KODE PENGGANTI:
```html
<h1 class="display-xl" data-i18n="detail.h1">GANTI_DENGAN_HEADING_UTAMA_HALAMAN</h1>
```
Yang diubah: teks di dalam `<h1>`. Pertahankan atribut `class` dan `data-i18n` (dan perbarui kunci `data-i18n` yang sama di `assets/js/translations.js` agar saat tombol bahasa diklik teks tidak kembali ke teks demo!).  
Pemeriksaan: pastikan hanya ada satu `<h1>` per halaman dan teks tetap terbaca di desktop/HP.

#### G. Gambar Utama & Alt Text — Detail Kamar
File: `pages/detail-kamar.html`  
**Catatan:** Gambar pada halaman ini dirender dinamis oleh JavaScript (`assets/js/main.js`) menggunakan daftar `rooms` dan `gallery` di `assets/js/data.js`. Ubah teks judul/alt langsung di `assets/js/data.js`.

#### H. Breadcrumb Navigasi — Detail Kamar
File: `pages/detail-kamar.html`  
Cari dengan Ctrl+F: `class="breadcrumb"`

KODE SAAT INI:
```html
<nav class="breadcrumb" aria-label="Breadcrumb">
          <a href="../index.html" data-i18n="common.backHome">Beranda</a>
          <span aria-hidden="true">/</span>
          <span data-i18n="detail.cap">Detail Kamar</span>
        </nav>
```

KODE PENGGANTI:
```html
<nav class="breadcrumb" aria-label="Breadcrumb">
          <a href="../index.html" data-i18n="common.backHome">Beranda</a>
          <span aria-hidden="true">/</span>
          <span data-i18n="detail.cap">Detail Kamar</span>
        </nav>
```
Yang diubah: hanya jika Anda mengubah nama file `index.html` atau label halaman (pertahankan tautan `../index.html` selama halaman masih berada di folder `pages/`).  
Pemeriksaan: klik tautan `Beranda` pada breadcrumb dan pastikan kembali ke `index.html`.

#### I. Favicon — Detail Kamar
File: `pages/detail-kamar.html`  
Cari dengan Ctrl+F: `rel="icon"`

KODE SAAT INI:
```html
<link rel="icon" type="image/svg+xml" href="../favicon.svg">
```

KODE PENGGANTI:
```html
<link rel="icon" type="image/svg+xml" href="../favicon.svg">
```
Yang diubah: timpa file `favicon.svg` di root folder dengan ikon SVG brand pelanggan (atau ganti atribut `href` dan `type` jika menggunakan `.png`).  
Pemeriksaan: tekan `Ctrl+Shift+R` di browser dan cek ikon pada tab browser.

#### J. Structured Data / JSON-LD — Detail Kamar
Status: **TIDAK DIGUNAKAN** pada `pages/detail-kamar.html`. Schema `LodgingBusiness` hanya dipasang terpusat di `index.html` agar tidak terjadi duplikasi entitas lokasi.

---

### Halaman: Fasilitas Bersama (`pages/fasilitas.html`)

#### A. Title Tag — Fasilitas Bersama
File: `pages/fasilitas.html`  
Cari dengan Ctrl+F: `<title>`

KODE SAAT INI:
```html
<title>Fasilitas Bersama — Kos Tumbuh</title>
```

KODE PENGGANTI:
```html
<title>GANTI_DENGAN_JUDUL_UNIK_HALAMAN_FASILITAS_BERSAMA — NAMA_BRAND_FINAL</title>
```
Yang diubah: hanya teks di antara `<title>` dan `</title>`.  
Pemeriksaan: buka halaman di browser dan pastikan judul tab sesuai serta unik antarhalaman.

#### B. Meta Description — Fasilitas Bersama
File: `pages/fasilitas.html`  
Cari dengan Ctrl+F: `name="description"`

KODE SAAT INI:
```html
<meta name="description" content="Dapur bersama, ruang kerja tenang, parkir motor beratap, area cuci jemur, Wi-Fi, dan sistem keamanan akses kartu.">
```

KODE PENGGANTI:
```html
<meta name="description" content="GANTI_DENGAN_DESKRIPSI_UNIK_120_155_KARAKTER_UNTUK_HALAMAN_FASILITAS_BERSAMA">
```
Yang diubah: hanya isi atribut `content`.  
Pemeriksaan: buka *View Page Source* (`Ctrl+U`) dan pastikan deskripsi baru muncul satu kali.

#### C. Canonical URL & Meta Robots — Fasilitas Bersama
File: `pages/fasilitas.html`  
Cari dengan Ctrl+F: `rel="canonical"`

KODE SAAT INI:
```html
<meta name="robots" content="index, follow">
<link rel="canonical" href="https://GANTI-DENGAN-DOMAIN-FINAL.example/pages/fasilitas.html">
```

KODE PENGGANTI:
```html
<meta name="robots" content="index, follow">
<link rel="canonical" href="https://GANTI_DENGAN_DOMAIN_FINAL/pages/fasilitas.html">
```
Yang diubah: ganti `GANTI-DENGAN-DOMAIN-FINAL.example` dengan domain resmi HTTPS Anda. Pertahankan `index, follow` untuk halaman publik.  
Pemeriksaan: pastikan URL canonical sesuai alamat halaman yang dibuka (bukan domain demo).

#### D. Open Graph — Fasilitas Bersama
File: `pages/fasilitas.html`  
Cari dengan Ctrl+F: `property="og:type"`

KODE SAAT INI:
```html
<meta property="og:type" content="website">
<meta property="og:locale" content="id_ID">
<meta property="og:title" content="Fasilitas Bersama — Kos Tumbuh">
<meta property="og:description" content="Dapur bersama, ruang kerja tenang, parkir motor beratap, area cuci jemur, Wi-Fi, dan sistem keamanan akses kartu.">
<meta property="og:url" content="https://GANTI-DENGAN-DOMAIN-FINAL.example/pages/fasilitas.html">
<meta property="og:image" content="https://GANTI-DENGAN-DOMAIN-FINAL.example/assets/images/04-dapur-bersama.jpg">
```

KODE PENGGANTI:
```html
<meta property="og:type" content="website">
<meta property="og:locale" content="id_ID">
<meta property="og:title" content="GANTI_DENGAN_JUDUL_OG_FASILITAS_BERSAMA">
<meta property="og:description" content="GANTI_DENGAN_DESKRIPSI_OG_HALAMAN">
<meta property="og:url" content="https://GANTI_DENGAN_DOMAIN_FINAL/pages/fasilitas.html">
<meta property="og:image" content="https://GANTI_DENGAN_DOMAIN_FINAL/assets/images/GANTI_DENGAN_FILE_GAMBAR_PREVIEW.jpg">
```
Yang diubah: nilai `content` pada `og:title`, `og:description`, `og:url`, dan `og:image`. URL gambar wajib URL absolut HTTPS publik.  
Pemeriksaan: bagikan URL di debugger media sosial atau cek lewat *View Page Source*.

#### E. Twitter/X Card — Fasilitas Bersama
File: `pages/fasilitas.html`  
Cari dengan Ctrl+F: `name="twitter:card"`

KODE SAAT INI:
```html
<meta name="twitter:card" content="summary_large_image">
<meta name="twitter:title" content="Fasilitas Bersama — Kos Tumbuh">
<meta name="twitter:description" content="Dapur bersama, ruang kerja tenang, parkir motor beratap, area cuci jemur, Wi-Fi, dan sistem keamanan akses kartu.">
<meta name="twitter:image" content="https://GANTI-DENGAN-DOMAIN-FINAL.example/assets/images/04-dapur-bersama.jpg">
```

KODE PENGGANTI:
```html
<meta name="twitter:card" content="summary_large_image">
<meta name="twitter:title" content="GANTI_DENGAN_JUDUL_TWITTER">
<meta name="twitter:description" content="GANTI_DENGAN_DESKRIPSI_TWITTER">
<meta name="twitter:image" content="https://GANTI_DENGAN_DOMAIN_FINAL/assets/images/GANTI_DENGAN_FILE_GAMBAR_PREVIEW.jpg">
```
Yang diubah: isi `content` pada `twitter:title`, `twitter:description`, dan `twitter:image`. Jangan hapus `summary_large_image`.  
Pemeriksaan: pastikan nilai selaras dengan Open Graph.

#### F. Heading Utama (`<h1>`) — Fasilitas Bersama
File: `pages/fasilitas.html`  
Cari dengan Ctrl+F: `class="display-xl"`

KODE SAAT INI:
```html
<h1 class="display-xl" data-i18n="fas.h1">Ruang Komunal yang Mendukung Keseharian</h1>
```

KODE PENGGANTI:
```html
<h1 class="display-xl" data-i18n="fas.h1">GANTI_DENGAN_HEADING_UTAMA_HALAMAN</h1>
```
Yang diubah: teks di dalam `<h1>`. Pertahankan atribut `class` dan `data-i18n` (dan perbarui kunci `data-i18n` yang sama di `assets/js/translations.js` agar saat tombol bahasa diklik teks tidak kembali ke teks demo!).  
Pemeriksaan: pastikan hanya ada satu `<h1>` per halaman dan teks tetap terbaca di desktop/HP.

#### G. Gambar Utama & Alt Text — Fasilitas Bersama
File: `pages/fasilitas.html`  
Cari dengan Ctrl+F: `../assets/images/04-dapur-bersama.jpg`

KODE SAAT INI:
```html
<img src="../assets/images/04-dapur-bersama.jpg" alt="Dapur bersama Kos Tumbuh dengan kompor induksi dan rak penyimpanan rapi" width="1376" height="768">
```

KODE PENGGANTI:
```html
<img src="../assets/images/04-dapur-bersama.jpg" alt="GANTI_DENGAN_DESKRIPSI_GAMBAR_AKURAT" width="1376" height="768">
```
Yang diubah: hanya nilai `alt`. Pertahankan `src`, `loading`, `width`, dan `height` jika nama file tidak diubah.  
Pemeriksaan: gambar tampil tajam tanpa broken image; teks `alt` menggambarkan isi foto dengan jujur.

#### H. Breadcrumb Navigasi — Fasilitas Bersama
File: `pages/fasilitas.html`  
Cari dengan Ctrl+F: `class="breadcrumb"`

KODE SAAT INI:
```html
<nav class="breadcrumb" aria-label="Breadcrumb">
          <a href="../index.html" data-i18n="common.backHome">Beranda</a>
          <span aria-hidden="true">/</span>
          <span data-i18n="fas.cap">Fasilitas Bersama</span>
        </nav>
```

KODE PENGGANTI:
```html
<nav class="breadcrumb" aria-label="Breadcrumb">
          <a href="../index.html" data-i18n="common.backHome">Beranda</a>
          <span aria-hidden="true">/</span>
          <span data-i18n="fas.cap">Fasilitas Bersama</span>
        </nav>
```
Yang diubah: hanya jika Anda mengubah nama file `index.html` atau label halaman (pertahankan tautan `../index.html` selama halaman masih berada di folder `pages/`).  
Pemeriksaan: klik tautan `Beranda` pada breadcrumb dan pastikan kembali ke `index.html`.

#### I. Favicon — Fasilitas Bersama
File: `pages/fasilitas.html`  
Cari dengan Ctrl+F: `rel="icon"`

KODE SAAT INI:
```html
<link rel="icon" type="image/svg+xml" href="../favicon.svg">
```

KODE PENGGANTI:
```html
<link rel="icon" type="image/svg+xml" href="../favicon.svg">
```
Yang diubah: timpa file `favicon.svg` di root folder dengan ikon SVG brand pelanggan (atau ganti atribut `href` dan `type` jika menggunakan `.png`).  
Pemeriksaan: tekan `Ctrl+Shift+R` di browser dan cek ikon pada tab browser.

#### J. Structured Data / JSON-LD — Fasilitas Bersama
Status: **TIDAK DIGUNAKAN** pada `pages/fasilitas.html`. Schema `LodgingBusiness` hanya dipasang terpusat di `index.html` agar tidak terjadi duplikasi entitas lokasi.

---

### Halaman: Harga & Periode Sewa (`pages/harga-sewa.html`)

#### A. Title Tag — Harga & Periode Sewa
File: `pages/harga-sewa.html`  
Cari dengan Ctrl+F: `<title>`

KODE SAAT INI:
```html
<title>Harga & Periode Sewa — Kos Tumbuh</title>
```

KODE PENGGANTI:
```html
<title>GANTI_DENGAN_JUDUL_UNIK_HALAMAN_HARGA_&_PERIODE_SEWA — NAMA_BRAND_FINAL</title>
```
Yang diubah: hanya teks di antara `<title>` dan `</title>`.  
Pemeriksaan: buka halaman di browser dan pastikan judul tab sesuai serta unik antarhalaman.

#### B. Meta Description — Harga & Periode Sewa
File: `pages/harga-sewa.html`  
Cari dengan Ctrl+F: `name="description"`

KODE SAAT INI:
```html
<meta name="description" content="Daftar tarif sewa bulanan dan tahunan, rincian deposit, biaya tambahan, serta kalkulator estimasi sewa.">
```

KODE PENGGANTI:
```html
<meta name="description" content="GANTI_DENGAN_DESKRIPSI_UNIK_120_155_KARAKTER_UNTUK_HALAMAN_HARGA_&_PERIODE_SEWA">
```
Yang diubah: hanya isi atribut `content`.  
Pemeriksaan: buka *View Page Source* (`Ctrl+U`) dan pastikan deskripsi baru muncul satu kali.

#### C. Canonical URL & Meta Robots — Harga & Periode Sewa
File: `pages/harga-sewa.html`  
Cari dengan Ctrl+F: `rel="canonical"`

KODE SAAT INI:
```html
<meta name="robots" content="index, follow">
<link rel="canonical" href="https://GANTI-DENGAN-DOMAIN-FINAL.example/pages/harga-sewa.html">
```

KODE PENGGANTI:
```html
<meta name="robots" content="index, follow">
<link rel="canonical" href="https://GANTI_DENGAN_DOMAIN_FINAL/pages/harga-sewa.html">
```
Yang diubah: ganti `GANTI-DENGAN-DOMAIN-FINAL.example` dengan domain resmi HTTPS Anda. Pertahankan `index, follow` untuk halaman publik.  
Pemeriksaan: pastikan URL canonical sesuai alamat halaman yang dibuka (bukan domain demo).

#### D. Open Graph — Harga & Periode Sewa
File: `pages/harga-sewa.html`  
Cari dengan Ctrl+F: `property="og:type"`

KODE SAAT INI:
```html
<meta property="og:type" content="website">
<meta property="og:locale" content="id_ID">
<meta property="og:title" content="Harga & Periode Sewa — Kos Tumbuh">
<meta property="og:description" content="Daftar tarif sewa bulanan dan tahunan, rincian deposit, biaya tambahan, serta kalkulator estimasi sewa.">
<meta property="og:url" content="https://GANTI-DENGAN-DOMAIN-FINAL.example/pages/harga-sewa.html">
<meta property="og:image" content="https://GANTI-DENGAN-DOMAIN-FINAL.example/assets/images/07-detail-meja-belajar.jpg">
```

KODE PENGGANTI:
```html
<meta property="og:type" content="website">
<meta property="og:locale" content="id_ID">
<meta property="og:title" content="GANTI_DENGAN_JUDUL_OG_HARGA_&_PERIODE_SEWA">
<meta property="og:description" content="GANTI_DENGAN_DESKRIPSI_OG_HALAMAN">
<meta property="og:url" content="https://GANTI_DENGAN_DOMAIN_FINAL/pages/harga-sewa.html">
<meta property="og:image" content="https://GANTI_DENGAN_DOMAIN_FINAL/assets/images/GANTI_DENGAN_FILE_GAMBAR_PREVIEW.jpg">
```
Yang diubah: nilai `content` pada `og:title`, `og:description`, `og:url`, dan `og:image`. URL gambar wajib URL absolut HTTPS publik.  
Pemeriksaan: bagikan URL di debugger media sosial atau cek lewat *View Page Source*.

#### E. Twitter/X Card — Harga & Periode Sewa
File: `pages/harga-sewa.html`  
Cari dengan Ctrl+F: `name="twitter:card"`

KODE SAAT INI:
```html
<meta name="twitter:card" content="summary_large_image">
<meta name="twitter:title" content="Harga & Periode Sewa — Kos Tumbuh">
<meta name="twitter:description" content="Daftar tarif sewa bulanan dan tahunan, rincian deposit, biaya tambahan, serta kalkulator estimasi sewa.">
<meta name="twitter:image" content="https://GANTI-DENGAN-DOMAIN-FINAL.example/assets/images/07-detail-meja-belajar.jpg">
```

KODE PENGGANTI:
```html
<meta name="twitter:card" content="summary_large_image">
<meta name="twitter:title" content="GANTI_DENGAN_JUDUL_TWITTER">
<meta name="twitter:description" content="GANTI_DENGAN_DESKRIPSI_TWITTER">
<meta name="twitter:image" content="https://GANTI_DENGAN_DOMAIN_FINAL/assets/images/GANTI_DENGAN_FILE_GAMBAR_PREVIEW.jpg">
```
Yang diubah: isi `content` pada `twitter:title`, `twitter:description`, dan `twitter:image`. Jangan hapus `summary_large_image`.  
Pemeriksaan: pastikan nilai selaras dengan Open Graph.

#### F. Heading Utama (`<h1>`) — Harga & Periode Sewa
File: `pages/harga-sewa.html`  
Cari dengan Ctrl+F: `class="display-xl"`

KODE SAAT INI:
```html
<h1 class="display-xl" data-i18n="harga.h1">Struktur Tarif Jelas Tanpa Biaya Tersembunyi</h1>
```

KODE PENGGANTI:
```html
<h1 class="display-xl" data-i18n="harga.h1">GANTI_DENGAN_HEADING_UTAMA_HALAMAN</h1>
```
Yang diubah: teks di dalam `<h1>`. Pertahankan atribut `class` dan `data-i18n` (dan perbarui kunci `data-i18n` yang sama di `assets/js/translations.js` agar saat tombol bahasa diklik teks tidak kembali ke teks demo!).  
Pemeriksaan: pastikan hanya ada satu `<h1>` per halaman dan teks tetap terbaca di desktop/HP.

#### G. Gambar Utama & Alt Text — Harga & Periode Sewa
File: `pages/harga-sewa.html`  
**Catatan:** Gambar pada halaman ini dirender dinamis oleh JavaScript (`assets/js/main.js`) menggunakan daftar `rooms` dan `gallery` di `assets/js/data.js`. Ubah teks judul/alt langsung di `assets/js/data.js`.

#### H. Breadcrumb Navigasi — Harga & Periode Sewa
File: `pages/harga-sewa.html`  
Cari dengan Ctrl+F: `class="breadcrumb"`

KODE SAAT INI:
```html
<nav class="breadcrumb" aria-label="Breadcrumb">
          <a href="../index.html" data-i18n="common.backHome">Beranda</a>
          <span aria-hidden="true">/</span>
          <span data-i18n="harga.cap">Harga & Periode Sewa</span>
        </nav>
```

KODE PENGGANTI:
```html
<nav class="breadcrumb" aria-label="Breadcrumb">
          <a href="../index.html" data-i18n="common.backHome">Beranda</a>
          <span aria-hidden="true">/</span>
          <span data-i18n="harga.cap">Harga & Periode Sewa</span>
        </nav>
```
Yang diubah: hanya jika Anda mengubah nama file `index.html` atau label halaman (pertahankan tautan `../index.html` selama halaman masih berada di folder `pages/`).  
Pemeriksaan: klik tautan `Beranda` pada breadcrumb dan pastikan kembali ke `index.html`.

#### I. Favicon — Harga & Periode Sewa
File: `pages/harga-sewa.html`  
Cari dengan Ctrl+F: `rel="icon"`

KODE SAAT INI:
```html
<link rel="icon" type="image/svg+xml" href="../favicon.svg">
```

KODE PENGGANTI:
```html
<link rel="icon" type="image/svg+xml" href="../favicon.svg">
```
Yang diubah: timpa file `favicon.svg` di root folder dengan ikon SVG brand pelanggan (atau ganti atribut `href` dan `type` jika menggunakan `.png`).  
Pemeriksaan: tekan `Ctrl+Shift+R` di browser dan cek ikon pada tab browser.

#### J. Structured Data / JSON-LD — Harga & Periode Sewa
Status: **TIDAK DIGUNAKAN** pada `pages/harga-sewa.html`. Schema `LodgingBusiness` hanya dipasang terpusat di `index.html` agar tidak terjadi duplikasi entitas lokasi.

---

### Halaman: Lokasi & Lingkungan (`pages/lokasi.html`)

#### A. Title Tag — Lokasi & Lingkungan
File: `pages/lokasi.html`  
Cari dengan Ctrl+F: `<title>`

KODE SAAT INI:
```html
<title>Lokasi & Lingkungan — Kos Tumbuh</title>
```

KODE PENGGANTI:
```html
<title>GANTI_DENGAN_JUDUL_UNIK_HALAMAN_LOKASI_&_LINGKUNGAN — NAMA_BRAND_FINAL</title>
```
Yang diubah: hanya teks di antara `<title>` dan `</title>`.  
Pemeriksaan: buka halaman di browser dan pastikan judul tab sesuai serta unik antarhalaman.

#### B. Meta Description — Lokasi & Lingkungan
File: `pages/lokasi.html`  
Cari dengan Ctrl+F: `name="description"`

KODE SAAT INI:
```html
<meta name="description" content="Peta lokasi, jarak ke kampus, perkantoran, halte transportasi, serta fasilitas kebutuhan harian sekitar Kos Tumbuh.">
```

KODE PENGGANTI:
```html
<meta name="description" content="GANTI_DENGAN_DESKRIPSI_UNIK_120_155_KARAKTER_UNTUK_HALAMAN_LOKASI_&_LINGKUNGAN">
```
Yang diubah: hanya isi atribut `content`.  
Pemeriksaan: buka *View Page Source* (`Ctrl+U`) dan pastikan deskripsi baru muncul satu kali.

#### C. Canonical URL & Meta Robots — Lokasi & Lingkungan
File: `pages/lokasi.html`  
Cari dengan Ctrl+F: `rel="canonical"`

KODE SAAT INI:
```html
<meta name="robots" content="index, follow">
<link rel="canonical" href="https://GANTI-DENGAN-DOMAIN-FINAL.example/pages/lokasi.html">
```

KODE PENGGANTI:
```html
<meta name="robots" content="index, follow">
<link rel="canonical" href="https://GANTI_DENGAN_DOMAIN_FINAL/pages/lokasi.html">
```
Yang diubah: ganti `GANTI-DENGAN-DOMAIN-FINAL.example` dengan domain resmi HTTPS Anda. Pertahankan `index, follow` untuk halaman publik.  
Pemeriksaan: pastikan URL canonical sesuai alamat halaman yang dibuka (bukan domain demo).

#### D. Open Graph — Lokasi & Lingkungan
File: `pages/lokasi.html`  
Cari dengan Ctrl+F: `property="og:type"`

KODE SAAT INI:
```html
<meta property="og:type" content="website">
<meta property="og:locale" content="id_ID">
<meta property="og:title" content="Lokasi & Lingkungan — Kos Tumbuh">
<meta property="og:description" content="Peta lokasi, jarak ke kampus, perkantoran, halte transportasi, serta fasilitas kebutuhan harian sekitar Kos Tumbuh.">
<meta property="og:url" content="https://GANTI-DENGAN-DOMAIN-FINAL.example/pages/lokasi.html">
<meta property="og:image" content="https://GANTI-DENGAN-DOMAIN-FINAL.example/assets/images/06-area-parkir-pergola.jpg">
```

KODE PENGGANTI:
```html
<meta property="og:type" content="website">
<meta property="og:locale" content="id_ID">
<meta property="og:title" content="GANTI_DENGAN_JUDUL_OG_LOKASI_&_LINGKUNGAN">
<meta property="og:description" content="GANTI_DENGAN_DESKRIPSI_OG_HALAMAN">
<meta property="og:url" content="https://GANTI_DENGAN_DOMAIN_FINAL/pages/lokasi.html">
<meta property="og:image" content="https://GANTI_DENGAN_DOMAIN_FINAL/assets/images/GANTI_DENGAN_FILE_GAMBAR_PREVIEW.jpg">
```
Yang diubah: nilai `content` pada `og:title`, `og:description`, `og:url`, dan `og:image`. URL gambar wajib URL absolut HTTPS publik.  
Pemeriksaan: bagikan URL di debugger media sosial atau cek lewat *View Page Source*.

#### E. Twitter/X Card — Lokasi & Lingkungan
File: `pages/lokasi.html`  
Cari dengan Ctrl+F: `name="twitter:card"`

KODE SAAT INI:
```html
<meta name="twitter:card" content="summary_large_image">
<meta name="twitter:title" content="Lokasi & Lingkungan — Kos Tumbuh">
<meta name="twitter:description" content="Peta lokasi, jarak ke kampus, perkantoran, halte transportasi, serta fasilitas kebutuhan harian sekitar Kos Tumbuh.">
<meta name="twitter:image" content="https://GANTI-DENGAN-DOMAIN-FINAL.example/assets/images/06-area-parkir-pergola.jpg">
```

KODE PENGGANTI:
```html
<meta name="twitter:card" content="summary_large_image">
<meta name="twitter:title" content="GANTI_DENGAN_JUDUL_TWITTER">
<meta name="twitter:description" content="GANTI_DENGAN_DESKRIPSI_TWITTER">
<meta name="twitter:image" content="https://GANTI_DENGAN_DOMAIN_FINAL/assets/images/GANTI_DENGAN_FILE_GAMBAR_PREVIEW.jpg">
```
Yang diubah: isi `content` pada `twitter:title`, `twitter:description`, dan `twitter:image`. Jangan hapus `summary_large_image`.  
Pemeriksaan: pastikan nilai selaras dengan Open Graph.

#### F. Heading Utama (`<h1>`) — Lokasi & Lingkungan
File: `pages/lokasi.html`  
Cari dengan Ctrl+F: `class="display-xl"`

KODE SAAT INI:
```html
<h1 class="display-xl" data-i18n="lok.h1">Akses Mudah ke Kampus, Halte & Kebutuhan Harian</h1>
```

KODE PENGGANTI:
```html
<h1 class="display-xl" data-i18n="lok.h1">GANTI_DENGAN_HEADING_UTAMA_HALAMAN</h1>
```
Yang diubah: teks di dalam `<h1>`. Pertahankan atribut `class` dan `data-i18n` (dan perbarui kunci `data-i18n` yang sama di `assets/js/translations.js` agar saat tombol bahasa diklik teks tidak kembali ke teks demo!).  
Pemeriksaan: pastikan hanya ada satu `<h1>` per halaman dan teks tetap terbaca di desktop/HP.

#### G. Gambar Utama & Alt Text — Lokasi & Lingkungan
File: `pages/lokasi.html`  
Cari dengan Ctrl+F: `../assets/images/13-peta-lokasi-akses.svg`

KODE SAAT INI:
```html
<img src="../assets/images/13-peta-lokasi-akses.svg" alt="Peta skematis radius akses lokasi Kos Tumbuh" loading="lazy">
```

KODE PENGGANTI:
```html
<img src="../assets/images/13-peta-lokasi-akses.svg" alt="GANTI_DENGAN_DESKRIPSI_GAMBAR_AKURAT" loading="lazy">
```
Yang diubah: hanya nilai `alt`. Pertahankan `src`, `loading`, `width`, dan `height` jika nama file tidak diubah.  
Pemeriksaan: gambar tampil tajam tanpa broken image; teks `alt` menggambarkan isi foto dengan jujur.

#### H. Breadcrumb Navigasi — Lokasi & Lingkungan
File: `pages/lokasi.html`  
Cari dengan Ctrl+F: `class="breadcrumb"`

KODE SAAT INI:
```html
<nav class="breadcrumb" aria-label="Breadcrumb">
          <a href="../index.html" data-i18n="common.backHome">Beranda</a>
          <span aria-hidden="true">/</span>
          <span data-i18n="lok.cap">Lokasi & Lingkungan</span>
        </nav>
```

KODE PENGGANTI:
```html
<nav class="breadcrumb" aria-label="Breadcrumb">
          <a href="../index.html" data-i18n="common.backHome">Beranda</a>
          <span aria-hidden="true">/</span>
          <span data-i18n="lok.cap">Lokasi & Lingkungan</span>
        </nav>
```
Yang diubah: hanya jika Anda mengubah nama file `index.html` atau label halaman (pertahankan tautan `../index.html` selama halaman masih berada di folder `pages/`).  
Pemeriksaan: klik tautan `Beranda` pada breadcrumb dan pastikan kembali ke `index.html`.

#### I. Favicon — Lokasi & Lingkungan
File: `pages/lokasi.html`  
Cari dengan Ctrl+F: `rel="icon"`

KODE SAAT INI:
```html
<link rel="icon" type="image/svg+xml" href="../favicon.svg">
```

KODE PENGGANTI:
```html
<link rel="icon" type="image/svg+xml" href="../favicon.svg">
```
Yang diubah: timpa file `favicon.svg` di root folder dengan ikon SVG brand pelanggan (atau ganti atribut `href` dan `type` jika menggunakan `.png`).  
Pemeriksaan: tekan `Ctrl+Shift+R` di browser dan cek ikon pada tab browser.

#### J. Structured Data / JSON-LD — Lokasi & Lingkungan
Status: **TIDAK DIGUNAKAN** pada `pages/lokasi.html`. Schema `LodgingBusiness` hanya dipasang terpusat di `index.html` agar tidak terjadi duplikasi entitas lokasi.

---

### Halaman: Aturan Penghuni (`pages/aturan.html`)

#### A. Title Tag — Aturan Penghuni
File: `pages/aturan.html`  
Cari dengan Ctrl+F: `<title>`

KODE SAAT INI:
```html
<title>Aturan Penghuni — Kos Tumbuh</title>
```

KODE PENGGANTI:
```html
<title>GANTI_DENGAN_JUDUL_UNIK_HALAMAN_ATURAN_PENGHUNI — NAMA_BRAND_FINAL</title>
```
Yang diubah: hanya teks di antara `<title>` dan `</title>`.  
Pemeriksaan: buka halaman di browser dan pastikan judul tab sesuai serta unik antarhalaman.

#### B. Meta Description — Aturan Penghuni
File: `pages/aturan.html`  
Cari dengan Ctrl+F: `name="description"`

KODE SAAT INI:
```html
<meta name="description" content="Tata tertib hunian mengenai jam bertamu, kebersihan, keamanan, ketenangan, pembayaran, dan FAQ penghuni.">
```

KODE PENGGANTI:
```html
<meta name="description" content="GANTI_DENGAN_DESKRIPSI_UNIK_120_155_KARAKTER_UNTUK_HALAMAN_ATURAN_PENGHUNI">
```
Yang diubah: hanya isi atribut `content`.  
Pemeriksaan: buka *View Page Source* (`Ctrl+U`) dan pastikan deskripsi baru muncul satu kali.

#### C. Canonical URL & Meta Robots — Aturan Penghuni
File: `pages/aturan.html`  
Cari dengan Ctrl+F: `rel="canonical"`

KODE SAAT INI:
```html
<meta name="robots" content="index, follow">
<link rel="canonical" href="https://GANTI-DENGAN-DOMAIN-FINAL.example/pages/aturan.html">
```

KODE PENGGANTI:
```html
<meta name="robots" content="index, follow">
<link rel="canonical" href="https://GANTI_DENGAN_DOMAIN_FINAL/pages/aturan.html">
```
Yang diubah: ganti `GANTI-DENGAN-DOMAIN-FINAL.example` dengan domain resmi HTTPS Anda. Pertahankan `index, follow` untuk halaman publik.  
Pemeriksaan: pastikan URL canonical sesuai alamat halaman yang dibuka (bukan domain demo).

#### D. Open Graph — Aturan Penghuni
File: `pages/aturan.html`  
Cari dengan Ctrl+F: `property="og:type"`

KODE SAAT INI:
```html
<meta property="og:type" content="website">
<meta property="og:locale" content="id_ID">
<meta property="og:title" content="Aturan Penghuni — Kos Tumbuh">
<meta property="og:description" content="Tata tertib hunian mengenai jam bertamu, kebersihan, keamanan, ketenangan, pembayaran, dan FAQ penghuni.">
<meta property="og:url" content="https://GANTI-DENGAN-DOMAIN-FINAL.example/pages/aturan.html">
<meta property="og:image" content="https://GANTI-DENGAN-DOMAIN-FINAL.example/assets/images/10-detail-sofa-pustaka.jpg">
```

KODE PENGGANTI:
```html
<meta property="og:type" content="website">
<meta property="og:locale" content="id_ID">
<meta property="og:title" content="GANTI_DENGAN_JUDUL_OG_ATURAN_PENGHUNI">
<meta property="og:description" content="GANTI_DENGAN_DESKRIPSI_OG_HALAMAN">
<meta property="og:url" content="https://GANTI_DENGAN_DOMAIN_FINAL/pages/aturan.html">
<meta property="og:image" content="https://GANTI_DENGAN_DOMAIN_FINAL/assets/images/GANTI_DENGAN_FILE_GAMBAR_PREVIEW.jpg">
```
Yang diubah: nilai `content` pada `og:title`, `og:description`, `og:url`, dan `og:image`. URL gambar wajib URL absolut HTTPS publik.  
Pemeriksaan: bagikan URL di debugger media sosial atau cek lewat *View Page Source*.

#### E. Twitter/X Card — Aturan Penghuni
File: `pages/aturan.html`  
Cari dengan Ctrl+F: `name="twitter:card"`

KODE SAAT INI:
```html
<meta name="twitter:card" content="summary_large_image">
<meta name="twitter:title" content="Aturan Penghuni — Kos Tumbuh">
<meta name="twitter:description" content="Tata tertib hunian mengenai jam bertamu, kebersihan, keamanan, ketenangan, pembayaran, dan FAQ penghuni.">
<meta name="twitter:image" content="https://GANTI-DENGAN-DOMAIN-FINAL.example/assets/images/10-detail-sofa-pustaka.jpg">
```

KODE PENGGANTI:
```html
<meta name="twitter:card" content="summary_large_image">
<meta name="twitter:title" content="GANTI_DENGAN_JUDUL_TWITTER">
<meta name="twitter:description" content="GANTI_DENGAN_DESKRIPSI_TWITTER">
<meta name="twitter:image" content="https://GANTI_DENGAN_DOMAIN_FINAL/assets/images/GANTI_DENGAN_FILE_GAMBAR_PREVIEW.jpg">
```
Yang diubah: isi `content` pada `twitter:title`, `twitter:description`, dan `twitter:image`. Jangan hapus `summary_large_image`.  
Pemeriksaan: pastikan nilai selaras dengan Open Graph.

#### F. Heading Utama (`<h1>`) — Aturan Penghuni
File: `pages/aturan.html`  
Cari dengan Ctrl+F: `class="display-xl"`

KODE SAAT INI:
```html
<h1 class="display-xl" data-i18n="rul.h1">Tata Tertib Bersama demi Kenyamanan Semua</h1>
```

KODE PENGGANTI:
```html
<h1 class="display-xl" data-i18n="rul.h1">GANTI_DENGAN_HEADING_UTAMA_HALAMAN</h1>
```
Yang diubah: teks di dalam `<h1>`. Pertahankan atribut `class` dan `data-i18n` (dan perbarui kunci `data-i18n` yang sama di `assets/js/translations.js` agar saat tombol bahasa diklik teks tidak kembali ke teks demo!).  
Pemeriksaan: pastikan hanya ada satu `<h1>` per halaman dan teks tetap terbaca di desktop/HP.

#### G. Gambar Utama & Alt Text — Aturan Penghuni
File: `pages/aturan.html`  
Cari dengan Ctrl+F: `../assets/images/10-detail-sofa-pustaka.jpg`

KODE SAAT INI:
```html
<img src="../assets/images/10-detail-sofa-pustaka.jpg" alt="Sudut baca tenang dan rak pustaka bersama Kos Tumbuh" width="1000" height="750">
```

KODE PENGGANTI:
```html
<img src="../assets/images/10-detail-sofa-pustaka.jpg" alt="GANTI_DENGAN_DESKRIPSI_GAMBAR_AKURAT" width="1000" height="750">
```
Yang diubah: hanya nilai `alt`. Pertahankan `src`, `loading`, `width`, dan `height` jika nama file tidak diubah.  
Pemeriksaan: gambar tampil tajam tanpa broken image; teks `alt` menggambarkan isi foto dengan jujur.

#### H. Breadcrumb Navigasi — Aturan Penghuni
File: `pages/aturan.html`  
Cari dengan Ctrl+F: `class="breadcrumb"`

KODE SAAT INI:
```html
<nav class="breadcrumb" aria-label="Breadcrumb">
          <a href="../index.html" data-i18n="common.backHome">Beranda</a>
          <span aria-hidden="true">/</span>
          <span data-i18n="rul.cap">Aturan Penghuni</span>
        </nav>
```

KODE PENGGANTI:
```html
<nav class="breadcrumb" aria-label="Breadcrumb">
          <a href="../index.html" data-i18n="common.backHome">Beranda</a>
          <span aria-hidden="true">/</span>
          <span data-i18n="rul.cap">Aturan Penghuni</span>
        </nav>
```
Yang diubah: hanya jika Anda mengubah nama file `index.html` atau label halaman (pertahankan tautan `../index.html` selama halaman masih berada di folder `pages/`).  
Pemeriksaan: klik tautan `Beranda` pada breadcrumb dan pastikan kembali ke `index.html`.

#### I. Favicon — Aturan Penghuni
File: `pages/aturan.html`  
Cari dengan Ctrl+F: `rel="icon"`

KODE SAAT INI:
```html
<link rel="icon" type="image/svg+xml" href="../favicon.svg">
```

KODE PENGGANTI:
```html
<link rel="icon" type="image/svg+xml" href="../favicon.svg">
```
Yang diubah: timpa file `favicon.svg` di root folder dengan ikon SVG brand pelanggan (atau ganti atribut `href` dan `type` jika menggunakan `.png`).  
Pemeriksaan: tekan `Ctrl+Shift+R` di browser dan cek ikon pada tab browser.

#### J. Structured Data / JSON-LD — Aturan Penghuni
Status: **TIDAK DIGUNAKAN** pada `pages/aturan.html`. Schema `LodgingBusiness` hanya dipasang terpusat di `index.html` agar tidak terjadi duplikasi entitas lokasi.

---

### Halaman: Galeri Hunian (`pages/galeri.html`)

#### A. Title Tag — Galeri Hunian
File: `pages/galeri.html`  
Cari dengan Ctrl+F: `<title>`

KODE SAAT INI:
```html
<title>Galeri Hunian — Kos Tumbuh</title>
```

KODE PENGGANTI:
```html
<title>GANTI_DENGAN_JUDUL_UNIK_HALAMAN_GALERI_HUNIAN — NAMA_BRAND_FINAL</title>
```
Yang diubah: hanya teks di antara `<title>` dan `</title>`.  
Pemeriksaan: buka halaman di browser dan pastikan judul tab sesuai serta unik antarhalaman.

#### B. Meta Description — Galeri Hunian
File: `pages/galeri.html`  
Cari dengan Ctrl+F: `name="description"`

KODE SAAT INI:
```html
<meta name="description" content="14 dokumentasi foto kamar, kamar mandi, dapur bersama, ruang kerja, parkir, dan denah lantai Kos Tumbuh.">
```

KODE PENGGANTI:
```html
<meta name="description" content="GANTI_DENGAN_DESKRIPSI_UNIK_120_155_KARAKTER_UNTUK_HALAMAN_GALERI_HUNIAN">
```
Yang diubah: hanya isi atribut `content`.  
Pemeriksaan: buka *View Page Source* (`Ctrl+U`) dan pastikan deskripsi baru muncul satu kali.

#### C. Canonical URL & Meta Robots — Galeri Hunian
File: `pages/galeri.html`  
Cari dengan Ctrl+F: `rel="canonical"`

KODE SAAT INI:
```html
<meta name="robots" content="index, follow">
<link rel="canonical" href="https://GANTI-DENGAN-DOMAIN-FINAL.example/pages/galeri.html">
```

KODE PENGGANTI:
```html
<meta name="robots" content="index, follow">
<link rel="canonical" href="https://GANTI_DENGAN_DOMAIN_FINAL/pages/galeri.html">
```
Yang diubah: ganti `GANTI-DENGAN-DOMAIN-FINAL.example` dengan domain resmi HTTPS Anda. Pertahankan `index, follow` untuk halaman publik.  
Pemeriksaan: pastikan URL canonical sesuai alamat halaman yang dibuka (bukan domain demo).

#### D. Open Graph — Galeri Hunian
File: `pages/galeri.html`  
Cari dengan Ctrl+F: `property="og:type"`

KODE SAAT INI:
```html
<meta property="og:type" content="website">
<meta property="og:locale" content="id_ID">
<meta property="og:title" content="Galeri Hunian — Kos Tumbuh">
<meta property="og:description" content="14 dokumentasi foto kamar, kamar mandi, dapur bersama, ruang kerja, parkir, dan denah lantai Kos Tumbuh.">
<meta property="og:url" content="https://GANTI-DENGAN-DOMAIN-FINAL.example/pages/galeri.html">
<meta property="og:image" content="https://GANTI-DENGAN-DOMAIN-FINAL.example/assets/images/01-fasad-utama.jpg">
```

KODE PENGGANTI:
```html
<meta property="og:type" content="website">
<meta property="og:locale" content="id_ID">
<meta property="og:title" content="GANTI_DENGAN_JUDUL_OG_GALERI_HUNIAN">
<meta property="og:description" content="GANTI_DENGAN_DESKRIPSI_OG_HALAMAN">
<meta property="og:url" content="https://GANTI_DENGAN_DOMAIN_FINAL/pages/galeri.html">
<meta property="og:image" content="https://GANTI_DENGAN_DOMAIN_FINAL/assets/images/GANTI_DENGAN_FILE_GAMBAR_PREVIEW.jpg">
```
Yang diubah: nilai `content` pada `og:title`, `og:description`, `og:url`, dan `og:image`. URL gambar wajib URL absolut HTTPS publik.  
Pemeriksaan: bagikan URL di debugger media sosial atau cek lewat *View Page Source*.

#### E. Twitter/X Card — Galeri Hunian
File: `pages/galeri.html`  
Cari dengan Ctrl+F: `name="twitter:card"`

KODE SAAT INI:
```html
<meta name="twitter:card" content="summary_large_image">
<meta name="twitter:title" content="Galeri Hunian — Kos Tumbuh">
<meta name="twitter:description" content="14 dokumentasi foto kamar, kamar mandi, dapur bersama, ruang kerja, parkir, dan denah lantai Kos Tumbuh.">
<meta name="twitter:image" content="https://GANTI-DENGAN-DOMAIN-FINAL.example/assets/images/01-fasad-utama.jpg">
```

KODE PENGGANTI:
```html
<meta name="twitter:card" content="summary_large_image">
<meta name="twitter:title" content="GANTI_DENGAN_JUDUL_TWITTER">
<meta name="twitter:description" content="GANTI_DENGAN_DESKRIPSI_TWITTER">
<meta name="twitter:image" content="https://GANTI_DENGAN_DOMAIN_FINAL/assets/images/GANTI_DENGAN_FILE_GAMBAR_PREVIEW.jpg">
```
Yang diubah: isi `content` pada `twitter:title`, `twitter:description`, dan `twitter:image`. Jangan hapus `summary_large_image`.  
Pemeriksaan: pastikan nilai selaras dengan Open Graph.

#### F. Heading Utama (`<h1>`) — Galeri Hunian
File: `pages/galeri.html`  
Cari dengan Ctrl+F: `class="display-xl"`

KODE SAAT INI:
```html
<h1 class="display-xl" data-i18n="gal.h1">14 Dokumentasi Foto, Ruang Bersama & Denah</h1>
```

KODE PENGGANTI:
```html
<h1 class="display-xl" data-i18n="gal.h1">GANTI_DENGAN_HEADING_UTAMA_HALAMAN</h1>
```
Yang diubah: teks di dalam `<h1>`. Pertahankan atribut `class` dan `data-i18n` (dan perbarui kunci `data-i18n` yang sama di `assets/js/translations.js` agar saat tombol bahasa diklik teks tidak kembali ke teks demo!).  
Pemeriksaan: pastikan hanya ada satu `<h1>` per halaman dan teks tetap terbaca di desktop/HP.

#### G. Gambar Utama & Alt Text — Galeri Hunian
File: `pages/galeri.html`  
Cari dengan Ctrl+F: `../assets/images/01-fasad-utama.jpg`

KODE SAAT INI:
```html
<img id="lb-img" src="../assets/images/01-fasad-utama.jpg" alt="">
```

KODE PENGGANTI:
```html
<img id="lb-img" src="../assets/images/01-fasad-utama.jpg" alt="GANTI_DENGAN_DESKRIPSI_GAMBAR_AKURAT">
```
Yang diubah: hanya nilai `alt`. Pertahankan `src`, `loading`, `width`, dan `height` jika nama file tidak diubah.  
Pemeriksaan: gambar tampil tajam tanpa broken image; teks `alt` menggambarkan isi foto dengan jujur.

#### H. Breadcrumb Navigasi — Galeri Hunian
File: `pages/galeri.html`  
Cari dengan Ctrl+F: `class="breadcrumb"`

KODE SAAT INI:
```html
<nav class="breadcrumb" aria-label="Breadcrumb">
          <a href="../index.html" data-i18n="common.backHome">Beranda</a>
          <span aria-hidden="true">/</span>
          <span data-i18n="gal.cap">Galeri Hunian</span>
        </nav>
```

KODE PENGGANTI:
```html
<nav class="breadcrumb" aria-label="Breadcrumb">
          <a href="../index.html" data-i18n="common.backHome">Beranda</a>
          <span aria-hidden="true">/</span>
          <span data-i18n="gal.cap">Galeri Hunian</span>
        </nav>
```
Yang diubah: hanya jika Anda mengubah nama file `index.html` atau label halaman (pertahankan tautan `../index.html` selama halaman masih berada di folder `pages/`).  
Pemeriksaan: klik tautan `Beranda` pada breadcrumb dan pastikan kembali ke `index.html`.

#### I. Favicon — Galeri Hunian
File: `pages/galeri.html`  
Cari dengan Ctrl+F: `rel="icon"`

KODE SAAT INI:
```html
<link rel="icon" type="image/svg+xml" href="../favicon.svg">
```

KODE PENGGANTI:
```html
<link rel="icon" type="image/svg+xml" href="../favicon.svg">
```
Yang diubah: timpa file `favicon.svg` di root folder dengan ikon SVG brand pelanggan (atau ganti atribut `href` dan `type` jika menggunakan `.png`).  
Pemeriksaan: tekan `Ctrl+Shift+R` di browser dan cek ikon pada tab browser.

#### J. Structured Data / JSON-LD — Galeri Hunian
Status: **TIDAK DIGUNAKAN** pada `pages/galeri.html`. Schema `LodgingBusiness` hanya dipasang terpusat di `index.html` agar tidak terjadi duplikasi entitas lokasi.

---

### Halaman: Ketersediaan Kamar (`pages/ketersediaan.html`)

#### A. Title Tag — Ketersediaan Kamar
File: `pages/ketersediaan.html`  
Cari dengan Ctrl+F: `<title>`

KODE SAAT INI:
```html
<title>Ketersediaan Kamar & Survei — Kos Tumbuh</title>
```

KODE PENGGANTI:
```html
<title>GANTI_DENGAN_JUDUL_UNIK_HALAMAN_KETERSEDIAAN_KAMAR — NAMA_BRAND_FINAL</title>
```
Yang diubah: hanya teks di antara `<title>` dan `</title>`.  
Pemeriksaan: buka halaman di browser dan pastikan judul tab sesuai serta unik antarhalaman.

#### B. Meta Description — Ketersediaan Kamar
File: `pages/ketersediaan.html`  
Cari dengan Ctrl+F: `name="description"`

KODE SAAT INI:
```html
<meta name="description" content="Daftar ilustratif status kamar per lantai dan formulir permintaan konfirmasi jadwal survei.">
```

KODE PENGGANTI:
```html
<meta name="description" content="GANTI_DENGAN_DESKRIPSI_UNIK_120_155_KARAKTER_UNTUK_HALAMAN_KETERSEDIAAN_KAMAR">
```
Yang diubah: hanya isi atribut `content`.  
Pemeriksaan: buka *View Page Source* (`Ctrl+U`) dan pastikan deskripsi baru muncul satu kali.

#### C. Canonical URL & Meta Robots — Ketersediaan Kamar
File: `pages/ketersediaan.html`  
Cari dengan Ctrl+F: `rel="canonical"`

KODE SAAT INI:
```html
<meta name="robots" content="index, follow">
<link rel="canonical" href="https://GANTI-DENGAN-DOMAIN-FINAL.example/pages/ketersediaan.html">
```

KODE PENGGANTI:
```html
<meta name="robots" content="index, follow">
<link rel="canonical" href="https://GANTI_DENGAN_DOMAIN_FINAL/pages/ketersediaan.html">
```
Yang diubah: ganti `GANTI-DENGAN-DOMAIN-FINAL.example` dengan domain resmi HTTPS Anda. Pertahankan `index, follow` untuk halaman publik.  
Pemeriksaan: pastikan URL canonical sesuai alamat halaman yang dibuka (bukan domain demo).

#### D. Open Graph — Ketersediaan Kamar
File: `pages/ketersediaan.html`  
Cari dengan Ctrl+F: `property="og:type"`

KODE SAAT INI:
```html
<meta property="og:type" content="website">
<meta property="og:locale" content="id_ID">
<meta property="og:title" content="Ketersediaan Kamar & Survei — Kos Tumbuh">
<meta property="og:description" content="Daftar ilustratif status kamar per lantai dan formulir permintaan konfirmasi jadwal survei.">
<meta property="og:url" content="https://GANTI-DENGAN-DOMAIN-FINAL.example/pages/ketersediaan.html">
<meta property="og:image" content="https://GANTI-DENGAN-DOMAIN-FINAL.example/assets/images/08-detail-balkon-bougenvil.jpg">
```

KODE PENGGANTI:
```html
<meta property="og:type" content="website">
<meta property="og:locale" content="id_ID">
<meta property="og:title" content="GANTI_DENGAN_JUDUL_OG_KETERSEDIAAN_KAMAR">
<meta property="og:description" content="GANTI_DENGAN_DESKRIPSI_OG_HALAMAN">
<meta property="og:url" content="https://GANTI_DENGAN_DOMAIN_FINAL/pages/ketersediaan.html">
<meta property="og:image" content="https://GANTI_DENGAN_DOMAIN_FINAL/assets/images/GANTI_DENGAN_FILE_GAMBAR_PREVIEW.jpg">
```
Yang diubah: nilai `content` pada `og:title`, `og:description`, `og:url`, dan `og:image`. URL gambar wajib URL absolut HTTPS publik.  
Pemeriksaan: bagikan URL di debugger media sosial atau cek lewat *View Page Source*.

#### E. Twitter/X Card — Ketersediaan Kamar
File: `pages/ketersediaan.html`  
Cari dengan Ctrl+F: `name="twitter:card"`

KODE SAAT INI:
```html
<meta name="twitter:card" content="summary_large_image">
<meta name="twitter:title" content="Ketersediaan Kamar & Survei — Kos Tumbuh">
<meta name="twitter:description" content="Daftar ilustratif status kamar per lantai dan formulir permintaan konfirmasi jadwal survei.">
<meta name="twitter:image" content="https://GANTI-DENGAN-DOMAIN-FINAL.example/assets/images/08-detail-balkon-bougenvil.jpg">
```

KODE PENGGANTI:
```html
<meta name="twitter:card" content="summary_large_image">
<meta name="twitter:title" content="GANTI_DENGAN_JUDUL_TWITTER">
<meta name="twitter:description" content="GANTI_DENGAN_DESKRIPSI_TWITTER">
<meta name="twitter:image" content="https://GANTI_DENGAN_DOMAIN_FINAL/assets/images/GANTI_DENGAN_FILE_GAMBAR_PREVIEW.jpg">
```
Yang diubah: isi `content` pada `twitter:title`, `twitter:description`, dan `twitter:image`. Jangan hapus `summary_large_image`.  
Pemeriksaan: pastikan nilai selaras dengan Open Graph.

#### F. Heading Utama (`<h1>`) — Ketersediaan Kamar
File: `pages/ketersediaan.html`  
Cari dengan Ctrl+F: `class="display-xl"`

KODE SAAT INI:
```html
<h1 class="display-xl" data-i18n="av.h1">Daftar Status Unit & Permintaan Konfirmasi</h1>
```

KODE PENGGANTI:
```html
<h1 class="display-xl" data-i18n="av.h1">GANTI_DENGAN_HEADING_UTAMA_HALAMAN</h1>
```
Yang diubah: teks di dalam `<h1>`. Pertahankan atribut `class` dan `data-i18n` (dan perbarui kunci `data-i18n` yang sama di `assets/js/translations.js` agar saat tombol bahasa diklik teks tidak kembali ke teks demo!).  
Pemeriksaan: pastikan hanya ada satu `<h1>` per halaman dan teks tetap terbaca di desktop/HP.

#### G. Gambar Utama & Alt Text — Ketersediaan Kamar
File: `pages/ketersediaan.html`  
**Catatan:** Gambar pada halaman ini dirender dinamis oleh JavaScript (`assets/js/main.js`) menggunakan daftar `rooms` dan `gallery` di `assets/js/data.js`. Ubah teks judul/alt langsung di `assets/js/data.js`.

#### H. Breadcrumb Navigasi — Ketersediaan Kamar
File: `pages/ketersediaan.html`  
Cari dengan Ctrl+F: `class="breadcrumb"`

KODE SAAT INI:
```html
<nav class="breadcrumb" aria-label="Breadcrumb">
          <a href="../index.html" data-i18n="common.backHome">Beranda</a>
          <span aria-hidden="true">/</span>
          <span data-i18n="av.cap">Ketersediaan Kamar</span>
        </nav>
```

KODE PENGGANTI:
```html
<nav class="breadcrumb" aria-label="Breadcrumb">
          <a href="../index.html" data-i18n="common.backHome">Beranda</a>
          <span aria-hidden="true">/</span>
          <span data-i18n="av.cap">Ketersediaan Kamar</span>
        </nav>
```
Yang diubah: hanya jika Anda mengubah nama file `index.html` atau label halaman (pertahankan tautan `../index.html` selama halaman masih berada di folder `pages/`).  
Pemeriksaan: klik tautan `Beranda` pada breadcrumb dan pastikan kembali ke `index.html`.

#### I. Favicon — Ketersediaan Kamar
File: `pages/ketersediaan.html`  
Cari dengan Ctrl+F: `rel="icon"`

KODE SAAT INI:
```html
<link rel="icon" type="image/svg+xml" href="../favicon.svg">
```

KODE PENGGANTI:
```html
<link rel="icon" type="image/svg+xml" href="../favicon.svg">
```
Yang diubah: timpa file `favicon.svg` di root folder dengan ikon SVG brand pelanggan (atau ganti atribut `href` dan `type` jika menggunakan `.png`).  
Pemeriksaan: tekan `Ctrl+Shift+R` di browser dan cek ikon pada tab browser.

#### J. Structured Data / JSON-LD — Ketersediaan Kamar
Status: **TIDAK DIGUNAKAN** pada `pages/ketersediaan.html`. Schema `LodgingBusiness` hanya dipasang terpusat di `index.html` agar tidak terjadi duplikasi entitas lokasi.

---

## 3. Technical SEO (`sitemap.xml` & `robots.txt`)

### File: `sitemap.xml`
Cari dengan Ctrl+F: `GANTI-DENGAN-DOMAIN-FINAL.example`

KODE SAAT INI:
```xml
<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
  <url><loc>https://GANTI-DENGAN-DOMAIN-FINAL.example/index.html</loc><changefreq>weekly</changefreq><priority>1.0</priority></url>
  <url><loc>https://GANTI-DENGAN-DOMAIN-FINAL.example/pages/tentang.html</loc><changefreq>monthly</changefreq><priority>0.8</priority></url>
  <url><loc>https://GANTI-DENGAN-DOMAIN-FINAL.example/pages/tipe-kamar.html</loc><changefreq>weekly</changefreq><priority>0.9</priority></url>
  <url><loc>https://GANTI-DENGAN-DOMAIN-FINAL.example/pages/detail-kamar.html</loc><changefreq>weekly</changefreq><priority>0.9</priority></url>
  <url><loc>https://GANTI-DENGAN-DOMAIN-FINAL.example/pages/fasilitas.html</loc><changefreq>monthly</changefreq><priority>0.8</priority></url>
  <url><loc>https://GANTI-DENGAN-DOMAIN-FINAL.example/pages/harga-sewa.html</loc><changefreq>weekly</changefreq><priority>0.9</priority></url>
  <url><loc>https://GANTI-DENGAN-DOMAIN-FINAL.example/pages/lokasi.html</loc><changefreq>monthly</changefreq><priority>0.8</priority></url>
  <url><loc>https://GANTI-DENGAN-DOMAIN-FINAL.example/pages/aturan.html</loc><changefreq>monthly</changefreq><priority>0.7</priority></url>
  <url><loc>https://GANTI-DENGAN-DOMAIN-FINAL.example/pages/galeri.html</loc><changefreq>monthly</changefreq><priority>0.8</priority></url>
  <url><loc>https://GANTI-DENGAN-DOMAIN-FINAL.example/pages/ketersediaan.html</loc><changefreq>weekly</changefreq><priority>0.9</priority></url>
</urlset>
```

Ganti seluruh `https://GANTI-DENGAN-DOMAIN-FINAL.example` dengan domain resmi HTTPS Anda.

### File: `robots.txt`
Cari dengan Ctrl+F: `Sitemap:`

KODE SAAT INI:
```text
User-agent: *
Allow: /

Sitemap: https://GANTI-DENGAN-DOMAIN-FINAL.example/sitemap.xml
```

Ganti domain placeholder pada baris `Sitemap:` dengan domain resmi HTTPS Anda, lalu kirim URL `sitemap.xml` di Google Search Console.
