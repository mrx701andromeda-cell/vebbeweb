# README Panduan Penggantian — Website Rute Cerita

Dokumen ini disusun berdasarkan file **aktual** di dalam folder `Rute_Cerita_WEBSITE/`. Setiap item memiliki status jelas agar pemilik website dan tim VEBBEWEB tahu persis bagian mana yang **wajib diganti** sebelum website dipublikasikan.

## Daftar Status
- **WAJIB DIGANTI / WAJIB DIISI** — berisi data contoh/demo yang harus diganti data resmi klien.
- **OPSIONAL / JIKA DIMILIKI PELANGGAN** — sesuaikan jika pelanggan memiliki aset/akun terkait.
- **SUDAH DIKONFIGURASI** — struktur kode siap pakai.
- **BUTUH PIHAK KETIGA** — memerlukan akun, server, atau layanan eksternal.
- **TIDAK DIGUNAKAN** — tidak termasuk dalam paket/website statis ini.

---

## 1. Identitas & Branding

| Item | Status | Data yang Disiapkan | Lokasi File Aktual | Cara Mengganti | Cara Memeriksa |
|---|---|---|---|---|---|
| Nama Brand & Tagline | WAJIB DIGANTI | Nama bisnis resmi & slogan | `index.html`, `pages/*.html`, `assets/js/translations.js` | Cari `Rute Cerita` dan ubah teks `brand.name` serta `brand.tagline` (ID & EN) | Pastikan nama demo tidak tersisa di header, footer, tab browser |
| Logo & Emblem SVG | WAJIB DIGANTI | Logo vektor SVG sederhana | `assets/icons/emblem.svg` & fungsi `emblem` inline di header/footer HTML | Ganti SVG di `favicon.svg`, `assets/icons/emblem.svg`, serta `<svg class="brand-mark">` di setiap HTML | Cek tampilan logo di header desktop, mobile drawer, dan footer |
| Favicon | WAJIB DIGANTI | Ikon merek 64×64 SVG/PNG | `favicon.svg` | Timpa file `favicon.svg` dengan ikon bisnis Anda | Reload browser (`Ctrl+Shift+R`) dan cek ikon tab |
| Palet Warna | OPSIONAL | Kode HEX merek (Primary, Dark, Surface) | `assets/css/style.css` (`:root`) | Ubah variabel `--cobalt`, `--cobalt-deep`, `--cloud`, `--graphite` | Pastikan kontras teks terbaca jelas (WCAG AA) |
| Tipografi / Font | SUDAH DIKONFIGURASI | Google Fonts (`Bricolage Grotesque`, `Plus Jakarta Sans`, `JetBrains Mono`) | Tag `<link href="https://fonts.googleapis.com...">` di semua HTML & `assets/css/style.css` | Jika mengganti font, perbarui tag link Google Fonts & variabel `--font-display`/`--font-body` | Cek tab *Network* browser bahwa font dimuat status 200 |

---

## 2. Konten Website & Bahasa (ID / EN)

| Item | Status | Data yang Disiapkan | Lokasi File Aktual | Cara Mengganti | Cara Memeriksa |
|---|---|---|---|---|---|
| Seluruh Teks ID & EN | WAJIB DIGANTI | Copy resmi bisnis dalam Bahasa Indonesia & Inggris | `assets/js/translations.js` (`id` & `en`) | Edit nilai string untuk setiap key tanpa menghapus nama key | Klik tombol `ID` dan `EN` di setiap halaman; pastikan 100% teks berganti |
| Bahasa Default | SUDAH DIKONFIGURASI | Bahasa Indonesia (`id`) | `assets/js/main.js` (`DEFAULT_LANG = "id"`) | Ubah `"id"` ke `"en"` bila ingin default Inggris | Bersihkan `localStorage` lalu buka `index.html` |
| Teks Statis Cadangan HTML | WAJIB DIGANTI | Teks ID awal di dalam file HTML (untuk SEO & pembaca tanpa JS) | `index.html`, `pages/*.html` | Sesuaikan teks di dalam elemen ber-atribut `data-i18n` agar identik dengan versi ID di `translations.js` | Matikan JS sesaat atau buka *View Page Source* |
| Ulasan / Testimoni | WAJIB DIGANTI | Testimoni asli dengan izin pelanggan | `pages/testimoni.html`, `index.html`, `assets/js/translations.js` (`test.*`, `home.testi_*`) | Ganti kutipan, nama, dan keterangan rute; hapus label `(contoh)` | Pastikan tidak ada ulasan fiktif tersisa saat live |
| Nama Tim Operator | WAJIB DIGANTI | Nama, jabatan, dan deskripsi anggota asli | `pages/tentang.html` & `assets/js/translations.js` (`about.t*`) | Ganti nama contoh (`Bagas Mahendra`, `Rara Kusuma`, `Dimas Santoso`) | Baca ulang seluruh profil pada kedua bahasa |

---

## 3. Foto & Aset Visual (Total Tepat 18 Foto)

Seluruh file foto tersimpan lokal di `assets/images/` dan berjumlah **tepat 18 file**. Pertahankan nama file saat mengganti agar seluruh `src` dan Lightbox tetap terhubung otomatis.

| File Gambar | Lokasi Penggunaan | Rekomendasi Ukuran | Sumber Demo (Wajib Diganti) |
|---|---|---|---|
| `assets/images/01-raja-ampat-hero.jpg` | Hero Beranda, Destinasi, Galeri | 1440×810 (16:9) | Foto utama generasi AI (demo) |
| `assets/images/02-labuan-bajo-padar.jpg` | Beranda, Destinasi, Detail Paket, Galeri | 1200×900 (4:3) | Foto utama generasi AI (demo) |
| `assets/images/03-bromo-sunrise.jpg` | Beranda, Destinasi, Galeri | 1200×900 (4:3) | Foto utama generasi AI (demo) |
| `assets/images/04-ubud-terrace.jpg` | Destinasi, Transportasi, Galeri | 1200×900 (4:3) | Foto utama generasi AI (demo) |
| `assets/images/05-snorkeling-reef.jpg` | Beranda, Aktivitas, Galeri | 1200×900 (4:3) | Foto utama generasi AI (demo) |
| `assets/images/06-phinisi-deck.jpg` | Tentang, Aktivitas, Transportasi, Galeri | 1440×810 (16:9) | Foto utama generasi AI (demo) |
| `assets/images/07-raja-ampat-lagoon.jpg` | Beranda, Detail Destinasi, Galeri | 1200×800 (3:2) | Turunan crop & grade dari foto 01 (demo) |
| `assets/images/08-padar-crescent-bay.jpg` | Destinasi, Galeri | 1200×800 (3:2) | Turunan crop & grade dari foto 02 (demo) |
| `assets/images/09-bromo-caldera-cone.jpg` | Aktivitas, Galeri | 1200×800 (3:2) | Turunan crop & grade dari foto 03 (demo) |
| `assets/images/10-ubud-palm-ridge.jpg` | Aktivitas, Galeri | 1200×800 (3:2) | Turunan crop & grade dari foto 04 (demo) |
| `assets/images/11-coral-sunbeams.jpg` | Detail Destinasi, Galeri | 1200×800 (3:2) | Turunan crop & grade dari foto 05 (demo) |
| `assets/images/12-phinisi-horizon.jpg` | Detail Paket, Transportasi, Galeri | 1200×800 (3:2) | Turunan crop & grade dari foto 06 (demo) |
| `assets/images/13-wayag-cobalt-view.jpg` | Destinasi, Galeri | 1000×750 (4:3) | Turunan crop kobalt dari foto 01 (demo) |
| `assets/images/14-flores-ridge-trail.jpg` | Aktivitas, Galeri | 900×1125 (4:5) | Turunan crop vertikal dari foto 02 (demo) |
| `assets/images/15-tengger-mist-field.jpg` | Transportasi, Galeri | 1200×675 (16:9) | Turunan crop panorama dari foto 03 (demo) |
| `assets/images/16-bali-subak-path.jpg` | Aktivitas, Galeri | 1000×750 (4:3) | Turunan crop dari foto 04 (demo) |
| `assets/images/17-marine-coral-garden.jpg` | Detail Destinasi, Galeri | 1000×750 (4:3) | Turunan crop dari foto 05 (demo) |
| `assets/images/18-og-rute-cerita.jpg` | Meta Open Graph / Twitter semua halaman & Galeri | 1200×630 (OG) | Turunan crop OG dari foto 06 (demo) |

- **Status:** WAJIB DIGANTI sebelum komersialisasi. Foto `01`–`06` adalah visual demo generasi AI, sedangkan `07`–`18` adalah potongan/varian warna editorial darinya agar kuota tepat 18 foto terpenuhi tanpa broken link. Ganti ke-18 file dengan foto asli berhak pakai milik bisnis Anda.
- **Cara mengganti:** Timpa file di `assets/images/` dengan nama file yang sama persis, berformat JPG/WebP terkompresi (≤ 300 KB per gambar).
- **Cara memeriksa:** Buka `pages/galeri.html` dan pastikan seluruh **18 foto** muncul tajam, tidak pecah, dan bisa dibuka di Lightbox.

---

## 4. Informasi Bisnis, Kontak, Peta & Media Sosial

| Item | Status | Data yang Disiapkan | Lokasi File Aktual | Cara Mengganti | Cara Memeriksa |
|---|---|---|---|---|---|
| Nomor WhatsApp (`6281234567890`) | WAJIB DIGANTI | Nomor WA format internasional tanpa `+`/spasi | Semua 12 file HTML (`data-wa-base="https://wa.me/..."` & `href`) dan `assets/js/main.js` baris form handoff | Gunakan *Find & Replace* di seluruh proyek: ganti `6281234567890` dengan nomor asli | Klik tombol WA mengambang & kirim tes dari form di `pages/privat-grup.html` |
| Email (`halo@rutecerita.example`) | WAJIB DIGANTI | Email bisnis aktif | Semua 12 HTML (`mailto:`), JSON-LD `index.html`, dan `assets/js/translations.js` (`footer.email`) | Ganti `halo@rutecerita.example` di semua file | Klik tautan email di footer |
| Alamat & Jam Operasional | WAJIB DIGANTI | Alamat kantor & jam buka asli | `assets/js/translations.js` (`footer.address`, `footer.hours`), JSON-LD `index.html` | Ganti alamat contoh Kemang Selatan | Periksa footer di seluruh halaman & JSON-LD |
| Peta Google Maps | WAJIB DIGANTI | Koordinat / URL embed Google Maps resmi | `pages/privat-grup.html` (tag `<iframe class="map-frame">` & `<a ... maps.google.com>`) | Salin *Embed a map* dari Google Maps, ganti atribut `src` dan `href` | Buka `pages/privat-grup.html`, pastikan pin lokasi tepat |
| Media Sosial | OPSIONAL | URL Instagram, YouTube, TikTok asli | Footer pada seluruh HTML & key `footer.social` di `translations.js` | Ubah teks statis `footer.social` menjadi tautan `<a>` ke profil resmi | Klik tiap tautan di tab baru |

---

## 5. Data Khusus Kategori Travel & Wisata

- **Status:** WAJIB DIGANTI pada `assets/js/translations.js` serta halaman HTML terkait:
  1. Daftar destinasi, musim terbaik, dan durasi ideal (`pages/destinasi.html` & `dest.*`).
  2. Detail lokasi, akses bandara, dan tips wisata (`pages/detail-destinasi.html` & `dd.*`).
  3. Paket perjalanan, harga indikatif, fasilitas termasuk/tidak termasuk, serta syarat (`pages/paket.html` & `pkg.*`).
  4. Rundown jadwal per hari (Hari 1–4) dan titik temu (`pages/detail-paket.html` & `pd.*`).
  5. Jenis aktivitas, durasi, dan tingkat kebugaran (`pages/aktivitas.html` & `act.*`).
  6. Spesifikasi armada kapal phinisi/kendaraan & kelas kamar (`pages/transportasi.html` & `tr.*`).
  7. Kapasitas privat/grup & aturan keselamatan (`pages/privat-grup.html`, `pages/panduan.html`).

---

## 6. Penggantian Kode SEO Per Halaman (Kode Aktual Proyek)

Bagian ini menampilkan potongan kode **persis sebagaimana tertulis di file final proyek** agar Anda dapat menemukannya dengan `Ctrl+F` dan menggantinya tanpa menebak-nebak.

> **Penting mengenai bilingual & `hreflang`:** Karena website statis ini mengganti bahasa ID/EN di sisi klien pada URL yang sama (bukan folder `/en/` terpisah), tag `<link rel="alternate" hreflang="...">` ke URL terpisah **TIDAK DIGUNAKAN** agar tidak mengirim sinyal URL palsu ke mesin pencari. Metadata default HTML disajikan dalam Bahasa Indonesia (`lang="id"`), lalu diperbarui secara dinamis oleh `assets/js/main.js` saat pengunjung memilih `EN`.

---

### Halaman 01. Beranda Travel (`index.html`)

#### A. Title Tag — 01. Beranda Travel
- **File:** `index.html`
- **Cari dengan Ctrl+F:** `<title>`
- **Posisi pemasangan:** Di dalam tag `<head>` baris atas.

**KODE SAAT INI:**
```html
<title>Rute Cerita — Kurasi Travel &amp; Wisata Nusantara Terencana</title>
```

**KODE PENGGANTI:**
```html
<title>GANTI_DENGAN_JUDUL_UNIK_HOME — GANTI_DENGAN_NAMA_BRAND</title>
```
- **Yang boleh diubah:** teks di antara `<title>` dan `</title>` (disarankan 30–60 karakter). **Jangan ubah:** penulisan tag pembuka/penutup. **Catatan bilingual:** perbarui juga key `seo.home.title` di `assets/js/translations.js` agar judul tetap cocok saat pengunjung mengganti bahasa.
- **Pemeriksaan:** Buka `index.html` di browser, lihat teks tab browser, dan pastikan muncul tepat satu `<title>` di *View Page Source*.

#### B. Meta Description — 01. Beranda Travel
- **File:** `index.html`
- **Cari dengan Ctrl+F:** `name="description"`
- **Posisi pemasangan:** Di dalam `<head>`, tepat di bawah `<title>`.

**KODE SAAT INI:**
```html
<meta name="description" content="Operator perjalanan demo Rute Cerita menghadirkan rute wisata Raja Ampat, Labuan Bajo, Bromo, dan Ubud dengan itinerary rapi dan layanan privat maupun grup.">
```

**KODE PENGGANTI:**
```html
<meta name="description" content="GANTI_DENGAN_DESKRIPSI_UNIK_HALAMAN_HOME_120_SD_160_KARAKTER">
```
- **Yang boleh diubah:** hanya nilai atribut `content` (dan key `seo.home.desc` di `assets/js/translations.js`). **Jangan hapus:** atribut `name="description"`.
- **Pemeriksaan:** Pastikan nilai `content` unik untuk halaman ini dan tidak menyalin deskripsi halaman lain.

#### C. Canonical URL — 01. Beranda Travel
- **File:** `index.html`
- **Cari dengan Ctrl+F:** `rel="canonical"`
- **Posisi pemasangan:** Di dalam `<head>`, setelah meta robots.

**KODE SAAT INI:**
```html
<link rel="canonical" href="https://GANTI_DENGAN_DOMAIN_FINAL/">
```

**KODE PENGGANTI:**
```html
<link rel="canonical" href="https://DOMAINANDA.COM/">
```
- **Yang boleh diubah:** ganti `https://DOMAINANDA.COM` dengan domain HTTPS final Anda. **Jangan ubah:** atribut `rel="canonical"`.
- **Pemeriksaan:** Pastikan URL canonical dapat dibuka dan mengarah ke halaman ini sendiri (status HTTP 200).

#### D. Meta Robots — 01. Beranda Travel
- **File:** `index.html`
- **Cari dengan Ctrl+F:** `name="robots"`
- **Posisi pemasangan:** Di dalam `<head>`, tepat di bawah meta description.

**KODE SAAT INI:**
```html
<meta name="robots" content="index, follow">
```

**KODE PENGGANTI (pertahankan untuk produksi yang boleh diindeks):**
```html
<meta name="robots" content="index, follow">
```
- **Catatan:** Jangan ubah menjadi `noindex, nofollow` pada halaman publik kecuali memang ingin disembunyikan dari mesin pencari.
- **Pemeriksaan:** Cek *View Page Source* bahwa `content="index, follow"` terpasang pada halaman publik.

#### E. Open Graph — 01. Beranda Travel
- **File:** `index.html`
- **Cari dengan Ctrl+F:** `property="og:type"`
- **Posisi pemasangan:** Di dalam `<head>`, setelah canonical URL.

**KODE SAAT INI:**
```html
<meta property="og:type" content="website">
<meta property="og:site_name" content="Rute Cerita">
<meta property="og:title" content="Rute Cerita — Kurasi Travel &amp; Wisata Nusantara Terencana">
<meta property="og:description" content="Operator perjalanan demo Rute Cerita menghadirkan rute wisata Raja Ampat, Labuan Bajo, Bromo, dan Ubud dengan itinerary rapi dan layanan privat maupun grup.">
<meta property="og:url" content="https://GANTI_DENGAN_DOMAIN_FINAL/">
<meta property="og:image" content="https://GANTI_DENGAN_DOMAIN_FINAL/assets/images/18-og-rute-cerita.jpg">
<meta property="og:locale" content="id_ID">
<meta property="og:locale:alternate" content="en_US">
```

**KODE PENGGANTI:**
```html
<meta property="og:type" content="website">
<meta property="og:site_name" content="GANTI_DENGAN_NAMA_BRAND">
<meta property="og:title" content="GANTI_DENGAN_JUDUL_OG_HOME">
<meta property="og:description" content="GANTI_DENGAN_DESKRIPSI_OG_HOME">
<meta property="og:url" content="https://DOMAINANDA.COM/">
<meta property="og:image" content="https://DOMAINANDA.COM/assets/images/18-og-rute-cerita.jpg">
<meta property="og:locale" content="id_ID">
<meta property="og:locale:alternate" content="en_US">
```
- **Yang boleh diubah:** nilai `content` pada `og:site_name`, `og:title`, `og:description`, `og:url`, dan `og:image`. Pastikan URL `og:image` dapat diakses publik tanpa login. **Jangan hapus:** baris `og:type` atau `og:locale`.
- **Pemeriksaan:** Uji tautan halaman di alat debugger Open Graph (mis. Facebook Sharing Debugger) setelah online.

#### F. Twitter / X Card — 01. Beranda Travel
- **File:** `index.html`
- **Cari dengan Ctrl+F:** `name="twitter:card"`
- **Posisi pemasangan:** Di dalam `<head>`, tepat di bawah blok Open Graph.

**KODE SAAT INI:**
```html
<meta name="twitter:card" content="summary_large_image">
<meta name="twitter:title" content="Rute Cerita — Kurasi Travel &amp; Wisata Nusantara Terencana">
<meta name="twitter:description" content="Operator perjalanan demo Rute Cerita menghadirkan rute wisata Raja Ampat, Labuan Bajo, Bromo, dan Ubud dengan itinerary rapi dan layanan privat maupun grup.">
<meta name="twitter:image" content="https://GANTI_DENGAN_DOMAIN_FINAL/assets/images/18-og-rute-cerita.jpg">
```

**KODE PENGGANTI:**
```html
<meta name="twitter:card" content="summary_large_image">
<meta name="twitter:title" content="GANTI_DENGAN_JUDUL_TWITTER_HOME">
<meta name="twitter:description" content="GANTI_DENGAN_DESKRIPSI_TWITTER_HOME">
<meta name="twitter:image" content="https://DOMAINANDA.COM/assets/images/18-og-rute-cerita.jpg">
```
- **Yang boleh diubah:** nilai `content` pada `twitter:title`, `twitter:description`, dan `twitter:image`. **Jangan ubah:** `twitter:card="summary_large_image"` kecuali memakai gambar kecil.
- **Pemeriksaan:** Pastikan URL `twitter:image` mengarah ke file gambar 1200×630 valid di domain final.

#### G. Heading Utama (`<h1>`) — 01. Beranda Travel
- **File:** `index.html`
- **Cari dengan Ctrl+F:** `<h1`
- **Posisi pemasangan:** Di dalam `<main>` pada bagian hero halaman.

**KODE SAAT INI:**
```html
<h1 class="display-xl" data-i18n="home.title">Rancang rute wisata yang terasa utuh dari hari pertama.</h1>
```

**KODE PENGGANTI:**
```html
<h1 class="display-xl" data-i18n="home.title">GANTI_DENGAN_HEADING_UTAMA_HOME</h1>
```
- **Yang boleh diubah:** teks heading utama dan padanan terjemahannya di `assets/js/translations.js` sesuai atribut `data-i18n`. **Jangan ubah:** kelas CSS (`display-xl`) atau membuat lebih dari satu `<h1>` dalam satu halaman.
- **Pemeriksaan:** Pastikan hanya terdapat tepat **1 tag `<h1>`** di `index.html` dan tampil terbaca di layar HP maupun desktop.

#### H. Gambar Utama & Alt Text — 01. Beranda Travel
- **File:** `index.html`
- **Cari dengan Ctrl+F:** `loading="eager"`
- **Posisi pemasangan:** Di dalam `<main>` pada hero atau kartu visual utama.

**KODE SAAT INI:**
```html
<img src="assets/images/01-raja-ampat-hero.jpg" alt="Laguna karst biru Raja Ampat dengan kapal phinisi di pagi hari" loading="eager" width="1440" height="810" data-i18n-alt="gal.c1">
```

**KODE PENGGANTI:**
```html
<img src="assets/images/01-raja-ampat-hero.jpg" alt="GANTI_DENGAN_ALT_DESKRIPTIF_FOTO_ASLI" loading="eager" width="1440" height="810" data-i18n-alt="GANTI_DENGAN_ALT_DESKRIPTIF_FOTO_ASLI">
```
- **Yang boleh diubah:** nilai atribut `alt` (serta `src` bila mengganti nama file gambar). **Jangan ubah:** atribut `loading`, `width`, `height`, atau `data-i18n-alt` (kecuali ikut memperbarui teksnya di `assets/js/translations.js`).
- **Pemeriksaan:** Inspect elemen `<img>` di browser dan pastikan gambar tampil penuh tanpa ikon broken image serta `alt` menjelaskan objek foto secara akurat.

#### I. Structured Data (JSON-LD) — 01. Beranda Travel
- **File:** `index.html`
- **Cari dengan Ctrl+F:** `application/ld+json`
- **Posisi pemasangan:** Di bagian paling bawah dalam `<head>`, sebelum `</head>`.

**KODE SAAT INI:**
```html
<script type="application/ld+json">
{
  "@context": "https://schema.org",
  "@type": "TravelAgency",
  "name": "Rute Cerita",
  "url": "https://GANTI_DENGAN_DOMAIN_FINAL/",
  "description": "Operator perjalanan demo Rute Cerita menghadirkan rute wisata Raja Ampat, Labuan Bajo, Bromo, dan Ubud dengan itinerary rapi dan layanan privat maupun grup.",
  "image": "https://GANTI_DENGAN_DOMAIN_FINAL/assets/images/18-og-rute-cerita.jpg",
  "telephone": "+62-812-3456-7890",
  "email": "halo@rutecerita.example",
  "address": {
    "@type": "PostalAddress",
    "streetAddress": "Jl. Kemang Selatan VIII No. 14",
    "addressLocality": "Jakarta Selatan",
    "addressCountry": "ID"
  },
  "areaServed": "Indonesia"
}
  </script>
```

**KODE PENGGANTI:**
```html
<script type="application/ld+json">
{
  "@context": "https://schema.org",
  "@type": "WebPage",
  "name": "GANTI_DENGAN_JUDUL_HALAMAN_RESMI",
  "url": "https://DOMAINANDA.COM/",
  "description": "GANTI_DENGAN_DESKRIPSI_RESMI_HALAMAN"
}
</script>
```
- **Catatan penting:** Pada `index.html` tipe schema adalah `TravelAgency` (isi nama legal, telepon, email, alamat asli Anda). Pada `pages/detail-paket.html` bertipe `TouristTrip`. Pada `pages/panduan.html` bertipe `FAQPage`. **Dilarang menambahkan** rating, review, atau `aggregateRating` fiktif.
- **Pemeriksaan:** Uji validitas JSON-LD menggunakan Google Rich Results Test / Schema Markup Validator setelah situs online.

#### J. Favicon — 01. Beranda Travel
- **File:** `index.html`
- **Cari dengan Ctrl+F:** `rel="icon"`
- **Posisi pemasangan:** Di dalam `<head>`, di bawah Twitter Card.

**KODE SAAT INI:**
```html
<link rel="icon" type="image/svg+xml" href="favicon.svg">
```

**KODE PENGGANTI (bila mengganti format ke PNG/ICO):**
```html
<link rel="icon" type="image/svg+xml" href="favicon.svg">
```
- **Yang boleh diubah:** ganti isi file `favicon.svg` di root folder tanpa mengubah path HTML ini.
- **Pemeriksaan:** Muat ulang halaman dengan `Ctrl+Shift+R` dan pastikan ikon tab browser menampilkan logo bisnis Anda.
---

### Halaman 02. Tentang Operator (`pages/tentang.html`)

#### A. Title Tag — 02. Tentang Operator
- **File:** `pages/tentang.html`
- **Cari dengan Ctrl+F:** `<title>`
- **Posisi pemasangan:** Di dalam tag `<head>` baris atas.

**KODE SAAT INI:**
```html
<title>Tentang Operator — Rute Cerita Travel &amp; Wisata</title>
```

**KODE PENGGANTI:**
```html
<title>GANTI_DENGAN_JUDUL_UNIK_ABOUT — GANTI_DENGAN_NAMA_BRAND</title>
```
- **Yang boleh diubah:** teks di antara `<title>` dan `</title>` (disarankan 30–60 karakter). **Jangan ubah:** penulisan tag pembuka/penutup. **Catatan bilingual:** perbarui juga key `seo.about.title` di `assets/js/translations.js` agar judul tetap cocok saat pengunjung mengganti bahasa.
- **Pemeriksaan:** Buka `pages/tentang.html` di browser, lihat teks tab browser, dan pastikan muncul tepat satu `<title>` di *View Page Source*.

#### B. Meta Description — 02. Tentang Operator
- **File:** `pages/tentang.html`
- **Cari dengan Ctrl+F:** `name="description"`
- **Posisi pemasangan:** Di dalam `<head>`, tepat di bawah `<title>`.

**KODE SAAT INI:**
```html
<meta name="description" content="Kenali profil, sejarah, spesialisasi destinasi, nilai kerja, dan tim kurator perjalanan di balik Rute Cerita.">
```

**KODE PENGGANTI:**
```html
<meta name="description" content="GANTI_DENGAN_DESKRIPSI_UNIK_HALAMAN_ABOUT_120_SD_160_KARAKTER">
```
- **Yang boleh diubah:** hanya nilai atribut `content` (dan key `seo.about.desc` di `assets/js/translations.js`). **Jangan hapus:** atribut `name="description"`.
- **Pemeriksaan:** Pastikan nilai `content` unik untuk halaman ini dan tidak menyalin deskripsi halaman lain.

#### C. Canonical URL — 02. Tentang Operator
- **File:** `pages/tentang.html`
- **Cari dengan Ctrl+F:** `rel="canonical"`
- **Posisi pemasangan:** Di dalam `<head>`, setelah meta robots.

**KODE SAAT INI:**
```html
<link rel="canonical" href="https://GANTI_DENGAN_DOMAIN_FINAL/pages/tentang.html">
```

**KODE PENGGANTI:**
```html
<link rel="canonical" href="https://DOMAINANDA.COM/pages/tentang.html">
```
- **Yang boleh diubah:** ganti `https://DOMAINANDA.COM` dengan domain HTTPS final Anda. **Jangan ubah:** atribut `rel="canonical"`.
- **Pemeriksaan:** Pastikan URL canonical dapat dibuka dan mengarah ke halaman ini sendiri (status HTTP 200).

#### D. Meta Robots — 02. Tentang Operator
- **File:** `pages/tentang.html`
- **Cari dengan Ctrl+F:** `name="robots"`
- **Posisi pemasangan:** Di dalam `<head>`, tepat di bawah meta description.

**KODE SAAT INI:**
```html
<meta name="robots" content="index, follow">
```

**KODE PENGGANTI (pertahankan untuk produksi yang boleh diindeks):**
```html
<meta name="robots" content="index, follow">
```
- **Catatan:** Jangan ubah menjadi `noindex, nofollow` pada halaman publik kecuali memang ingin disembunyikan dari mesin pencari.
- **Pemeriksaan:** Cek *View Page Source* bahwa `content="index, follow"` terpasang pada halaman publik.

#### E. Open Graph — 02. Tentang Operator
- **File:** `pages/tentang.html`
- **Cari dengan Ctrl+F:** `property="og:type"`
- **Posisi pemasangan:** Di dalam `<head>`, setelah canonical URL.

**KODE SAAT INI:**
```html
<meta property="og:type" content="website">
<meta property="og:site_name" content="Rute Cerita">
<meta property="og:title" content="Tentang Operator — Rute Cerita Travel &amp; Wisata">
<meta property="og:description" content="Kenali profil, sejarah, spesialisasi destinasi, nilai kerja, dan tim kurator perjalanan di balik Rute Cerita.">
<meta property="og:url" content="https://GANTI_DENGAN_DOMAIN_FINAL/pages/tentang.html">
<meta property="og:image" content="https://GANTI_DENGAN_DOMAIN_FINAL/assets/images/18-og-rute-cerita.jpg">
<meta property="og:locale" content="id_ID">
<meta property="og:locale:alternate" content="en_US">
```

**KODE PENGGANTI:**
```html
<meta property="og:type" content="website">
<meta property="og:site_name" content="GANTI_DENGAN_NAMA_BRAND">
<meta property="og:title" content="GANTI_DENGAN_JUDUL_OG_ABOUT">
<meta property="og:description" content="GANTI_DENGAN_DESKRIPSI_OG_ABOUT">
<meta property="og:url" content="https://DOMAINANDA.COM/pages/tentang.html">
<meta property="og:image" content="https://DOMAINANDA.COM/assets/images/18-og-rute-cerita.jpg">
<meta property="og:locale" content="id_ID">
<meta property="og:locale:alternate" content="en_US">
```
- **Yang boleh diubah:** nilai `content` pada `og:site_name`, `og:title`, `og:description`, `og:url`, dan `og:image`. Pastikan URL `og:image` dapat diakses publik tanpa login. **Jangan hapus:** baris `og:type` atau `og:locale`.
- **Pemeriksaan:** Uji tautan halaman di alat debugger Open Graph (mis. Facebook Sharing Debugger) setelah online.

#### F. Twitter / X Card — 02. Tentang Operator
- **File:** `pages/tentang.html`
- **Cari dengan Ctrl+F:** `name="twitter:card"`
- **Posisi pemasangan:** Di dalam `<head>`, tepat di bawah blok Open Graph.

**KODE SAAT INI:**
```html
<meta name="twitter:card" content="summary_large_image">
<meta name="twitter:title" content="Tentang Operator — Rute Cerita Travel &amp; Wisata">
<meta name="twitter:description" content="Kenali profil, sejarah, spesialisasi destinasi, nilai kerja, dan tim kurator perjalanan di balik Rute Cerita.">
<meta name="twitter:image" content="https://GANTI_DENGAN_DOMAIN_FINAL/assets/images/18-og-rute-cerita.jpg">
```

**KODE PENGGANTI:**
```html
<meta name="twitter:card" content="summary_large_image">
<meta name="twitter:title" content="GANTI_DENGAN_JUDUL_TWITTER_ABOUT">
<meta name="twitter:description" content="GANTI_DENGAN_DESKRIPSI_TWITTER_ABOUT">
<meta name="twitter:image" content="https://DOMAINANDA.COM/assets/images/18-og-rute-cerita.jpg">
```
- **Yang boleh diubah:** nilai `content` pada `twitter:title`, `twitter:description`, dan `twitter:image`. **Jangan ubah:** `twitter:card="summary_large_image"` kecuali memakai gambar kecil.
- **Pemeriksaan:** Pastikan URL `twitter:image` mengarah ke file gambar 1200×630 valid di domain final.

#### G. Heading Utama (`<h1>`) — 02. Tentang Operator
- **File:** `pages/tentang.html`
- **Cari dengan Ctrl+F:** `<h1`
- **Posisi pemasangan:** Di dalam `<main>` pada bagian hero halaman.

**KODE SAAT INI:**
```html
<h1 class="display-xl" data-i18n="about.title">Merangkai perjalanan dengan presisi logistik dan kepekaan cerita.</h1>
```

**KODE PENGGANTI:**
```html
<h1 class="display-xl" data-i18n="about.title">GANTI_DENGAN_HEADING_UTAMA_ABOUT</h1>
```
- **Yang boleh diubah:** teks heading utama dan padanan terjemahannya di `assets/js/translations.js` sesuai atribut `data-i18n`. **Jangan ubah:** kelas CSS (`display-xl`) atau membuat lebih dari satu `<h1>` dalam satu halaman.
- **Pemeriksaan:** Pastikan hanya terdapat tepat **1 tag `<h1>`** di `pages/tentang.html` dan tampil terbaca di layar HP maupun desktop.

#### H. Gambar Utama & Alt Text — 02. Tentang Operator
- **File:** `pages/tentang.html`
- **Cari dengan Ctrl+F:** `loading="eager"`
- **Posisi pemasangan:** Di dalam `<main>` pada hero atau kartu visual utama.

**KODE SAAT INI:**
```html
<img src="../assets/images/06-phinisi-deck.jpg" alt="Dek kayu jati kapal phinisi menghadap laut tenang saat senja" loading="eager" width="1440" height="810" data-i18n-alt="gal.c6">
```

**KODE PENGGANTI:**
```html
<img src="../assets/images/06-phinisi-deck.jpg" alt="GANTI_DENGAN_ALT_DESKRIPTIF_FOTO_ASLI" loading="eager" width="1440" height="810" data-i18n-alt="GANTI_DENGAN_ALT_DESKRIPTIF_FOTO_ASLI">
```
- **Yang boleh diubah:** nilai atribut `alt` (serta `src` bila mengganti nama file gambar). **Jangan ubah:** atribut `loading`, `width`, `height`, atau `data-i18n-alt` (kecuali ikut memperbarui teksnya di `assets/js/translations.js`).
- **Pemeriksaan:** Inspect elemen `<img>` di browser dan pastikan gambar tampil penuh tanpa ikon broken image serta `alt` menjelaskan objek foto secara akurat.

#### I. Structured Data (JSON-LD) — 02. Tentang Operator
- **File:** `pages/tentang.html`
- **Cari dengan Ctrl+F:** `application/ld+json`
- **Posisi pemasangan:** Di bagian paling bawah dalam `<head>`, sebelum `</head>`.

**KODE SAAT INI:**
```html
<script type="application/ld+json">
{
  "@context": "https://schema.org",
  "@type": "WebPage",
  "name": "Tentang Operator — Rute Cerita Travel & Wisata",
  "url": "https://GANTI_DENGAN_DOMAIN_FINAL/pages/tentang.html",
  "description": "Kenali profil, sejarah, spesialisasi destinasi, nilai kerja, dan tim kurator perjalanan di balik Rute Cerita.",
  "isPartOf": {
    "@type": "WebSite",
    "name": "Rute Cerita",
    "url": "https://GANTI_DENGAN_DOMAIN_FINAL/"
  }
}
  </script>
```

**KODE PENGGANTI:**
```html
<script type="application/ld+json">
{
  "@context": "https://schema.org",
  "@type": "WebPage",
  "name": "GANTI_DENGAN_JUDUL_HALAMAN_RESMI",
  "url": "https://DOMAINANDA.COM/pages/tentang.html",
  "description": "GANTI_DENGAN_DESKRIPSI_RESMI_HALAMAN"
}
</script>
```
- **Catatan penting:** Pada `index.html` tipe schema adalah `TravelAgency` (isi nama legal, telepon, email, alamat asli Anda). Pada `pages/detail-paket.html` bertipe `TouristTrip`. Pada `pages/panduan.html` bertipe `FAQPage`. **Dilarang menambahkan** rating, review, atau `aggregateRating` fiktif.
- **Pemeriksaan:** Uji validitas JSON-LD menggunakan Google Rich Results Test / Schema Markup Validator setelah situs online.

#### J. Favicon — 02. Tentang Operator
- **File:** `pages/tentang.html`
- **Cari dengan Ctrl+F:** `rel="icon"`
- **Posisi pemasangan:** Di dalam `<head>`, di bawah Twitter Card.

**KODE SAAT INI:**
```html
<link rel="icon" type="image/svg+xml" href="../favicon.svg">
```

**KODE PENGGANTI (bila mengganti format ke PNG/ICO):**
```html
<link rel="icon" type="image/svg+xml" href="../favicon.svg">
```
- **Yang boleh diubah:** ganti isi file `favicon.svg` di root folder tanpa mengubah path HTML ini.
- **Pemeriksaan:** Muat ulang halaman dengan `Ctrl+Shift+R` dan pastikan ikon tab browser menampilkan logo bisnis Anda.

#### K. Breadcrumb & Tautan Internal — 02. Tentang Operator
- **File:** `pages/tentang.html`
- **Cari dengan Ctrl+F:** `class="breadcrumb"`
- **Posisi pemasangan:** Di bagian atas `<section class="page-hero">`.

**KODE SAAT INI:**
```html
<nav class="breadcrumb" aria-label="Breadcrumb">
      <a href="../index.html" data-i18n="common.home">Beranda</a>
      <span aria-hidden="true">/</span>
      <span aria-current="page" data-i18n="nav.about">Tentang</span>
    </nav>
```

**KODE PENGGANTI (hanya ubah jika nama file atau struktur berubah):**
```html
<nav class="breadcrumb" aria-label="Breadcrumb">
      <a href="../GANTI_NAMA_FILE_BERANDA_JIKA_BERUBAH.html" data-i18n="common.home">Beranda</a>
      <span aria-hidden="true">/</span>
      <span aria-current="page" data-i18n="nav.about">Tentang</span>
    </nav>
```
- **Yang tidak boleh diubah:** struktur `aria-label="Breadcrumb"` dan `aria-current="page"`.
- **Pemeriksaan:** Klik tautan **Beranda** pada breadcrumb dan pastikan kembali ke `index.html` tanpa error 404.
---

### Halaman 03. Destinasi Wisata (`pages/destinasi.html`)

#### A. Title Tag — 03. Destinasi Wisata
- **File:** `pages/destinasi.html`
- **Cari dengan Ctrl+F:** `<title>`
- **Posisi pemasangan:** Di dalam tag `<head>` baris atas.

**KODE SAAT INI:**
```html
<title>Destinasi Wisata Pilihan — Rute Cerita</title>
```

**KODE PENGGANTI:**
```html
<title>GANTI_DENGAN_JUDUL_UNIK_DESTINASI — GANTI_DENGAN_NAMA_BRAND</title>
```
- **Yang boleh diubah:** teks di antara `<title>` dan `</title>` (disarankan 30–60 karakter). **Jangan ubah:** penulisan tag pembuka/penutup. **Catatan bilingual:** perbarui juga key `seo.destinasi.title` di `assets/js/translations.js` agar judul tetap cocok saat pengunjung mengganti bahasa.
- **Pemeriksaan:** Buka `pages/destinasi.html` di browser, lihat teks tab browser, dan pastikan muncul tepat satu `<title>` di *View Page Source*.

#### B. Meta Description — 03. Destinasi Wisata
- **File:** `pages/destinasi.html`
- **Cari dengan Ctrl+F:** `name="description"`
- **Posisi pemasangan:** Di dalam `<head>`, tepat di bawah `<title>`.

**KODE SAAT INI:**
```html
<meta name="description" content="Jelajahi daftar destinasi bahari, pegunungan, dan budaya Nusantara lengkap dengan musim terbaik serta durasi ideal.">
```

**KODE PENGGANTI:**
```html
<meta name="description" content="GANTI_DENGAN_DESKRIPSI_UNIK_HALAMAN_DESTINASI_120_SD_160_KARAKTER">
```
- **Yang boleh diubah:** hanya nilai atribut `content` (dan key `seo.destinasi.desc` di `assets/js/translations.js`). **Jangan hapus:** atribut `name="description"`.
- **Pemeriksaan:** Pastikan nilai `content` unik untuk halaman ini dan tidak menyalin deskripsi halaman lain.

#### C. Canonical URL — 03. Destinasi Wisata
- **File:** `pages/destinasi.html`
- **Cari dengan Ctrl+F:** `rel="canonical"`
- **Posisi pemasangan:** Di dalam `<head>`, setelah meta robots.

**KODE SAAT INI:**
```html
<link rel="canonical" href="https://GANTI_DENGAN_DOMAIN_FINAL/pages/destinasi.html">
```

**KODE PENGGANTI:**
```html
<link rel="canonical" href="https://DOMAINANDA.COM/pages/destinasi.html">
```
- **Yang boleh diubah:** ganti `https://DOMAINANDA.COM` dengan domain HTTPS final Anda. **Jangan ubah:** atribut `rel="canonical"`.
- **Pemeriksaan:** Pastikan URL canonical dapat dibuka dan mengarah ke halaman ini sendiri (status HTTP 200).

#### D. Meta Robots — 03. Destinasi Wisata
- **File:** `pages/destinasi.html`
- **Cari dengan Ctrl+F:** `name="robots"`
- **Posisi pemasangan:** Di dalam `<head>`, tepat di bawah meta description.

**KODE SAAT INI:**
```html
<meta name="robots" content="index, follow">
```

**KODE PENGGANTI (pertahankan untuk produksi yang boleh diindeks):**
```html
<meta name="robots" content="index, follow">
```
- **Catatan:** Jangan ubah menjadi `noindex, nofollow` pada halaman publik kecuali memang ingin disembunyikan dari mesin pencari.
- **Pemeriksaan:** Cek *View Page Source* bahwa `content="index, follow"` terpasang pada halaman publik.

#### E. Open Graph — 03. Destinasi Wisata
- **File:** `pages/destinasi.html`
- **Cari dengan Ctrl+F:** `property="og:type"`
- **Posisi pemasangan:** Di dalam `<head>`, setelah canonical URL.

**KODE SAAT INI:**
```html
<meta property="og:type" content="website">
<meta property="og:site_name" content="Rute Cerita">
<meta property="og:title" content="Destinasi Wisata Pilihan — Rute Cerita">
<meta property="og:description" content="Jelajahi daftar destinasi bahari, pegunungan, dan budaya Nusantara lengkap dengan musim terbaik serta durasi ideal.">
<meta property="og:url" content="https://GANTI_DENGAN_DOMAIN_FINAL/pages/destinasi.html">
<meta property="og:image" content="https://GANTI_DENGAN_DOMAIN_FINAL/assets/images/18-og-rute-cerita.jpg">
<meta property="og:locale" content="id_ID">
<meta property="og:locale:alternate" content="en_US">
```

**KODE PENGGANTI:**
```html
<meta property="og:type" content="website">
<meta property="og:site_name" content="GANTI_DENGAN_NAMA_BRAND">
<meta property="og:title" content="GANTI_DENGAN_JUDUL_OG_DESTINASI">
<meta property="og:description" content="GANTI_DENGAN_DESKRIPSI_OG_DESTINASI">
<meta property="og:url" content="https://DOMAINANDA.COM/pages/destinasi.html">
<meta property="og:image" content="https://DOMAINANDA.COM/assets/images/18-og-rute-cerita.jpg">
<meta property="og:locale" content="id_ID">
<meta property="og:locale:alternate" content="en_US">
```
- **Yang boleh diubah:** nilai `content` pada `og:site_name`, `og:title`, `og:description`, `og:url`, dan `og:image`. Pastikan URL `og:image` dapat diakses publik tanpa login. **Jangan hapus:** baris `og:type` atau `og:locale`.
- **Pemeriksaan:** Uji tautan halaman di alat debugger Open Graph (mis. Facebook Sharing Debugger) setelah online.

#### F. Twitter / X Card — 03. Destinasi Wisata
- **File:** `pages/destinasi.html`
- **Cari dengan Ctrl+F:** `name="twitter:card"`
- **Posisi pemasangan:** Di dalam `<head>`, tepat di bawah blok Open Graph.

**KODE SAAT INI:**
```html
<meta name="twitter:card" content="summary_large_image">
<meta name="twitter:title" content="Destinasi Wisata Pilihan — Rute Cerita">
<meta name="twitter:description" content="Jelajahi daftar destinasi bahari, pegunungan, dan budaya Nusantara lengkap dengan musim terbaik serta durasi ideal.">
<meta name="twitter:image" content="https://GANTI_DENGAN_DOMAIN_FINAL/assets/images/18-og-rute-cerita.jpg">
```

**KODE PENGGANTI:**
```html
<meta name="twitter:card" content="summary_large_image">
<meta name="twitter:title" content="GANTI_DENGAN_JUDUL_TWITTER_DESTINASI">
<meta name="twitter:description" content="GANTI_DENGAN_DESKRIPSI_TWITTER_DESTINASI">
<meta name="twitter:image" content="https://DOMAINANDA.COM/assets/images/18-og-rute-cerita.jpg">
```
- **Yang boleh diubah:** nilai `content` pada `twitter:title`, `twitter:description`, dan `twitter:image`. **Jangan ubah:** `twitter:card="summary_large_image"` kecuali memakai gambar kecil.
- **Pemeriksaan:** Pastikan URL `twitter:image` mengarah ke file gambar 1200×630 valid di domain final.

#### G. Heading Utama (`<h1>`) — 03. Destinasi Wisata
- **File:** `pages/destinasi.html`
- **Cari dengan Ctrl+F:** `<h1`
- **Posisi pemasangan:** Di dalam `<main>` pada bagian hero halaman.

**KODE SAAT INI:**
```html
<h1 class="display-xl" style="max-width:20ch;" data-i18n="dest.title">Empat koridor Nusantara dengan karakter lanskap berbeda.</h1>
```

**KODE PENGGANTI:**
```html
<h1 class="display-xl" style="max-width:20ch;" data-i18n="dest.title">GANTI_DENGAN_HEADING_UTAMA_DESTINASI</h1>
```
- **Yang boleh diubah:** teks heading utama dan padanan terjemahannya di `assets/js/translations.js` sesuai atribut `data-i18n`. **Jangan ubah:** kelas CSS (`display-xl`) atau membuat lebih dari satu `<h1>` dalam satu halaman.
- **Pemeriksaan:** Pastikan hanya terdapat tepat **1 tag `<h1>`** di `pages/destinasi.html` dan tampil terbaca di layar HP maupun desktop.

#### H. Gambar Utama & Alt Text — 03. Destinasi Wisata
- **File:** `pages/destinasi.html`
- **Cari dengan Ctrl+F:** `loading="eager"`
- **Posisi pemasangan:** Di dalam `<main>` pada hero atau kartu visual utama.

**KODE SAAT INI:**
```html
<img src="../assets/images/01-raja-ampat-hero.jpg" alt="Laguna Karst Raja Ampat" loading="lazy" width="1200" height="800" data-i18n-alt="gal.c1">
```

**KODE PENGGANTI:**
```html
<img src="../assets/images/01-raja-ampat-hero.jpg" alt="GANTI_DENGAN_ALT_DESKRIPTIF_FOTO_ASLI" loading="lazy" width="1200" height="800" data-i18n-alt="GANTI_DENGAN_ALT_DESKRIPTIF_FOTO_ASLI">
```
- **Yang boleh diubah:** nilai atribut `alt` (serta `src` bila mengganti nama file gambar). **Jangan ubah:** atribut `loading`, `width`, `height`, atau `data-i18n-alt` (kecuali ikut memperbarui teksnya di `assets/js/translations.js`).
- **Pemeriksaan:** Inspect elemen `<img>` di browser dan pastikan gambar tampil penuh tanpa ikon broken image serta `alt` menjelaskan objek foto secara akurat.

#### I. Structured Data (JSON-LD) — 03. Destinasi Wisata
- **File:** `pages/destinasi.html`
- **Cari dengan Ctrl+F:** `application/ld+json`
- **Posisi pemasangan:** Di bagian paling bawah dalam `<head>`, sebelum `</head>`.

**KODE SAAT INI:**
```html
<script type="application/ld+json">
{
  "@context": "https://schema.org",
  "@type": "WebPage",
  "name": "Destinasi Wisata Pilihan — Rute Cerita",
  "url": "https://GANTI_DENGAN_DOMAIN_FINAL/pages/destinasi.html",
  "description": "Jelajahi daftar destinasi bahari, pegunungan, dan budaya Nusantara lengkap dengan musim terbaik serta durasi ideal.",
  "isPartOf": {
    "@type": "WebSite",
    "name": "Rute Cerita",
    "url": "https://GANTI_DENGAN_DOMAIN_FINAL/"
  }
}
  </script>
```

**KODE PENGGANTI:**
```html
<script type="application/ld+json">
{
  "@context": "https://schema.org",
  "@type": "WebPage",
  "name": "GANTI_DENGAN_JUDUL_HALAMAN_RESMI",
  "url": "https://DOMAINANDA.COM/pages/destinasi.html",
  "description": "GANTI_DENGAN_DESKRIPSI_RESMI_HALAMAN"
}
</script>
```
- **Catatan penting:** Pada `index.html` tipe schema adalah `TravelAgency` (isi nama legal, telepon, email, alamat asli Anda). Pada `pages/detail-paket.html` bertipe `TouristTrip`. Pada `pages/panduan.html` bertipe `FAQPage`. **Dilarang menambahkan** rating, review, atau `aggregateRating` fiktif.
- **Pemeriksaan:** Uji validitas JSON-LD menggunakan Google Rich Results Test / Schema Markup Validator setelah situs online.

#### J. Favicon — 03. Destinasi Wisata
- **File:** `pages/destinasi.html`
- **Cari dengan Ctrl+F:** `rel="icon"`
- **Posisi pemasangan:** Di dalam `<head>`, di bawah Twitter Card.

**KODE SAAT INI:**
```html
<link rel="icon" type="image/svg+xml" href="../favicon.svg">
```

**KODE PENGGANTI (bila mengganti format ke PNG/ICO):**
```html
<link rel="icon" type="image/svg+xml" href="../favicon.svg">
```
- **Yang boleh diubah:** ganti isi file `favicon.svg` di root folder tanpa mengubah path HTML ini.
- **Pemeriksaan:** Muat ulang halaman dengan `Ctrl+Shift+R` dan pastikan ikon tab browser menampilkan logo bisnis Anda.

#### K. Breadcrumb & Tautan Internal — 03. Destinasi Wisata
- **File:** `pages/destinasi.html`
- **Cari dengan Ctrl+F:** `class="breadcrumb"`
- **Posisi pemasangan:** Di bagian atas `<section class="page-hero">`.

**KODE SAAT INI:**
```html
<nav class="breadcrumb" aria-label="Breadcrumb">
      <a href="../index.html" data-i18n="common.home">Beranda</a>
      <span aria-hidden="true">/</span>
      <span aria-current="page" data-i18n="nav.destinations">Destinasi</span>
    </nav>
```

**KODE PENGGANTI (hanya ubah jika nama file atau struktur berubah):**
```html
<nav class="breadcrumb" aria-label="Breadcrumb">
      <a href="../GANTI_NAMA_FILE_BERANDA_JIKA_BERUBAH.html" data-i18n="common.home">Beranda</a>
      <span aria-hidden="true">/</span>
      <span aria-current="page" data-i18n="nav.destinations">Destinasi</span>
    </nav>
```
- **Yang tidak boleh diubah:** struktur `aria-label="Breadcrumb"` dan `aria-current="page"`.
- **Pemeriksaan:** Klik tautan **Beranda** pada breadcrumb dan pastikan kembali ke `index.html` tanpa error 404.
---

### Halaman 04. Detail Destinasi (`pages/detail-destinasi.html`)

#### A. Title Tag — 04. Detail Destinasi
- **File:** `pages/detail-destinasi.html`
- **Cari dengan Ctrl+F:** `<title>`
- **Posisi pemasangan:** Di dalam tag `<head>` baris atas.

**KODE SAAT INI:**
```html
<title>Detail Destinasi Raja Ampat — Rute Cerita</title>
```

**KODE PENGGANTI:**
```html
<title>GANTI_DENGAN_JUDUL_UNIK_DETAIL-DESTINASI — GANTI_DENGAN_NAMA_BRAND</title>
```
- **Yang boleh diubah:** teks di antara `<title>` dan `</title>` (disarankan 30–60 karakter). **Jangan ubah:** penulisan tag pembuka/penutup. **Catatan bilingual:** perbarui juga key `seo.detail-destinasi.title` di `assets/js/translations.js` agar judul tetap cocok saat pengunjung mengganti bahasa.
- **Pemeriksaan:** Buka `pages/detail-destinasi.html` di browser, lihat teks tab browser, dan pastikan muncul tepat satu `<title>` di *View Page Source*.

#### B. Meta Description — 04. Detail Destinasi
- **File:** `pages/detail-destinasi.html`
- **Cari dengan Ctrl+F:** `name="description"`
- **Posisi pemasangan:** Di dalam `<head>`, tepat di bawah `<title>`.

**KODE SAAT INI:**
```html
<meta name="description" content="Panduan mendalam lokasi, aktivitas snorkeling, akses transportasi, durasi kunjungan, dan tips musim terbaik ke Raja Ampat.">
```

**KODE PENGGANTI:**
```html
<meta name="description" content="GANTI_DENGAN_DESKRIPSI_UNIK_HALAMAN_DETAIL-DESTINASI_120_SD_160_KARAKTER">
```
- **Yang boleh diubah:** hanya nilai atribut `content` (dan key `seo.detail-destinasi.desc` di `assets/js/translations.js`). **Jangan hapus:** atribut `name="description"`.
- **Pemeriksaan:** Pastikan nilai `content` unik untuk halaman ini dan tidak menyalin deskripsi halaman lain.

#### C. Canonical URL — 04. Detail Destinasi
- **File:** `pages/detail-destinasi.html`
- **Cari dengan Ctrl+F:** `rel="canonical"`
- **Posisi pemasangan:** Di dalam `<head>`, setelah meta robots.

**KODE SAAT INI:**
```html
<link rel="canonical" href="https://GANTI_DENGAN_DOMAIN_FINAL/pages/detail-destinasi.html">
```

**KODE PENGGANTI:**
```html
<link rel="canonical" href="https://DOMAINANDA.COM/pages/detail-destinasi.html">
```
- **Yang boleh diubah:** ganti `https://DOMAINANDA.COM` dengan domain HTTPS final Anda. **Jangan ubah:** atribut `rel="canonical"`.
- **Pemeriksaan:** Pastikan URL canonical dapat dibuka dan mengarah ke halaman ini sendiri (status HTTP 200).

#### D. Meta Robots — 04. Detail Destinasi
- **File:** `pages/detail-destinasi.html`
- **Cari dengan Ctrl+F:** `name="robots"`
- **Posisi pemasangan:** Di dalam `<head>`, tepat di bawah meta description.

**KODE SAAT INI:**
```html
<meta name="robots" content="index, follow">
```

**KODE PENGGANTI (pertahankan untuk produksi yang boleh diindeks):**
```html
<meta name="robots" content="index, follow">
```
- **Catatan:** Jangan ubah menjadi `noindex, nofollow` pada halaman publik kecuali memang ingin disembunyikan dari mesin pencari.
- **Pemeriksaan:** Cek *View Page Source* bahwa `content="index, follow"` terpasang pada halaman publik.

#### E. Open Graph — 04. Detail Destinasi
- **File:** `pages/detail-destinasi.html`
- **Cari dengan Ctrl+F:** `property="og:type"`
- **Posisi pemasangan:** Di dalam `<head>`, setelah canonical URL.

**KODE SAAT INI:**
```html
<meta property="og:type" content="website">
<meta property="og:site_name" content="Rute Cerita">
<meta property="og:title" content="Detail Destinasi Raja Ampat — Rute Cerita">
<meta property="og:description" content="Panduan mendalam lokasi, aktivitas snorkeling, akses transportasi, durasi kunjungan, dan tips musim terbaik ke Raja Ampat.">
<meta property="og:url" content="https://GANTI_DENGAN_DOMAIN_FINAL/pages/detail-destinasi.html">
<meta property="og:image" content="https://GANTI_DENGAN_DOMAIN_FINAL/assets/images/18-og-rute-cerita.jpg">
<meta property="og:locale" content="id_ID">
<meta property="og:locale:alternate" content="en_US">
```

**KODE PENGGANTI:**
```html
<meta property="og:type" content="website">
<meta property="og:site_name" content="GANTI_DENGAN_NAMA_BRAND">
<meta property="og:title" content="GANTI_DENGAN_JUDUL_OG_DETAIL-DESTINASI">
<meta property="og:description" content="GANTI_DENGAN_DESKRIPSI_OG_DETAIL-DESTINASI">
<meta property="og:url" content="https://DOMAINANDA.COM/pages/detail-destinasi.html">
<meta property="og:image" content="https://DOMAINANDA.COM/assets/images/18-og-rute-cerita.jpg">
<meta property="og:locale" content="id_ID">
<meta property="og:locale:alternate" content="en_US">
```
- **Yang boleh diubah:** nilai `content` pada `og:site_name`, `og:title`, `og:description`, `og:url`, dan `og:image`. Pastikan URL `og:image` dapat diakses publik tanpa login. **Jangan hapus:** baris `og:type` atau `og:locale`.
- **Pemeriksaan:** Uji tautan halaman di alat debugger Open Graph (mis. Facebook Sharing Debugger) setelah online.

#### F. Twitter / X Card — 04. Detail Destinasi
- **File:** `pages/detail-destinasi.html`
- **Cari dengan Ctrl+F:** `name="twitter:card"`
- **Posisi pemasangan:** Di dalam `<head>`, tepat di bawah blok Open Graph.

**KODE SAAT INI:**
```html
<meta name="twitter:card" content="summary_large_image">
<meta name="twitter:title" content="Detail Destinasi Raja Ampat — Rute Cerita">
<meta name="twitter:description" content="Panduan mendalam lokasi, aktivitas snorkeling, akses transportasi, durasi kunjungan, dan tips musim terbaik ke Raja Ampat.">
<meta name="twitter:image" content="https://GANTI_DENGAN_DOMAIN_FINAL/assets/images/18-og-rute-cerita.jpg">
```

**KODE PENGGANTI:**
```html
<meta name="twitter:card" content="summary_large_image">
<meta name="twitter:title" content="GANTI_DENGAN_JUDUL_TWITTER_DETAIL-DESTINASI">
<meta name="twitter:description" content="GANTI_DENGAN_DESKRIPSI_TWITTER_DETAIL-DESTINASI">
<meta name="twitter:image" content="https://DOMAINANDA.COM/assets/images/18-og-rute-cerita.jpg">
```
- **Yang boleh diubah:** nilai `content` pada `twitter:title`, `twitter:description`, dan `twitter:image`. **Jangan ubah:** `twitter:card="summary_large_image"` kecuali memakai gambar kecil.
- **Pemeriksaan:** Pastikan URL `twitter:image` mengarah ke file gambar 1200×630 valid di domain final.

#### G. Heading Utama (`<h1>`) — 04. Detail Destinasi
- **File:** `pages/detail-destinasi.html`
- **Cari dengan Ctrl+F:** `<h1`
- **Posisi pemasangan:** Di dalam `<main>` pada bagian hero halaman.

**KODE SAAT INI:**
```html
<h1 class="display-xl" style="max-width:24ch;" data-i18n="dd.title">Raja Ampat: gugusan laguna karst &amp; terumbu karang sehat.</h1>
```

**KODE PENGGANTI:**
```html
<h1 class="display-xl" style="max-width:24ch;" data-i18n="dd.title">GANTI_DENGAN_HEADING_UTAMA_DETAIL-DESTINASI</h1>
```
- **Yang boleh diubah:** teks heading utama dan padanan terjemahannya di `assets/js/translations.js` sesuai atribut `data-i18n`. **Jangan ubah:** kelas CSS (`display-xl`) atau membuat lebih dari satu `<h1>` dalam satu halaman.
- **Pemeriksaan:** Pastikan hanya terdapat tepat **1 tag `<h1>`** di `pages/detail-destinasi.html` dan tampil terbaca di layar HP maupun desktop.

#### H. Gambar Utama & Alt Text — 04. Detail Destinasi
- **File:** `pages/detail-destinasi.html`
- **Cari dengan Ctrl+F:** `loading="eager"`
- **Posisi pemasangan:** Di dalam `<main>` pada hero atau kartu visual utama.

**KODE SAAT INI:**
```html
<img src="../assets/images/07-raja-ampat-lagoon.jpg" alt="Laguna biru dan gugusan pulau kapur Raja Ampat" loading="eager" width="1200" height="800" data-i18n-alt="gal.c7">
```

**KODE PENGGANTI:**
```html
<img src="../assets/images/07-raja-ampat-lagoon.jpg" alt="GANTI_DENGAN_ALT_DESKRIPTIF_FOTO_ASLI" loading="eager" width="1200" height="800" data-i18n-alt="GANTI_DENGAN_ALT_DESKRIPTIF_FOTO_ASLI">
```
- **Yang boleh diubah:** nilai atribut `alt` (serta `src` bila mengganti nama file gambar). **Jangan ubah:** atribut `loading`, `width`, `height`, atau `data-i18n-alt` (kecuali ikut memperbarui teksnya di `assets/js/translations.js`).
- **Pemeriksaan:** Inspect elemen `<img>` di browser dan pastikan gambar tampil penuh tanpa ikon broken image serta `alt` menjelaskan objek foto secara akurat.

#### I. Structured Data (JSON-LD) — 04. Detail Destinasi
- **File:** `pages/detail-destinasi.html`
- **Cari dengan Ctrl+F:** `application/ld+json`
- **Posisi pemasangan:** Di bagian paling bawah dalam `<head>`, sebelum `</head>`.

**KODE SAAT INI:**
```html
<script type="application/ld+json">
{
  "@context": "https://schema.org",
  "@type": "WebPage",
  "name": "Detail Destinasi Raja Ampat — Rute Cerita",
  "url": "https://GANTI_DENGAN_DOMAIN_FINAL/pages/detail-destinasi.html",
  "description": "Panduan mendalam lokasi, aktivitas snorkeling, akses transportasi, durasi kunjungan, dan tips musim terbaik ke Raja Ampat.",
  "isPartOf": {
    "@type": "WebSite",
    "name": "Rute Cerita",
    "url": "https://GANTI_DENGAN_DOMAIN_FINAL/"
  }
}
  </script>
```

**KODE PENGGANTI:**
```html
<script type="application/ld+json">
{
  "@context": "https://schema.org",
  "@type": "WebPage",
  "name": "GANTI_DENGAN_JUDUL_HALAMAN_RESMI",
  "url": "https://DOMAINANDA.COM/pages/detail-destinasi.html",
  "description": "GANTI_DENGAN_DESKRIPSI_RESMI_HALAMAN"
}
</script>
```
- **Catatan penting:** Pada `index.html` tipe schema adalah `TravelAgency` (isi nama legal, telepon, email, alamat asli Anda). Pada `pages/detail-paket.html` bertipe `TouristTrip`. Pada `pages/panduan.html` bertipe `FAQPage`. **Dilarang menambahkan** rating, review, atau `aggregateRating` fiktif.
- **Pemeriksaan:** Uji validitas JSON-LD menggunakan Google Rich Results Test / Schema Markup Validator setelah situs online.

#### J. Favicon — 04. Detail Destinasi
- **File:** `pages/detail-destinasi.html`
- **Cari dengan Ctrl+F:** `rel="icon"`
- **Posisi pemasangan:** Di dalam `<head>`, di bawah Twitter Card.

**KODE SAAT INI:**
```html
<link rel="icon" type="image/svg+xml" href="../favicon.svg">
```

**KODE PENGGANTI (bila mengganti format ke PNG/ICO):**
```html
<link rel="icon" type="image/svg+xml" href="../favicon.svg">
```
- **Yang boleh diubah:** ganti isi file `favicon.svg` di root folder tanpa mengubah path HTML ini.
- **Pemeriksaan:** Muat ulang halaman dengan `Ctrl+Shift+R` dan pastikan ikon tab browser menampilkan logo bisnis Anda.

#### K. Breadcrumb & Tautan Internal — 04. Detail Destinasi
- **File:** `pages/detail-destinasi.html`
- **Cari dengan Ctrl+F:** `class="breadcrumb"`
- **Posisi pemasangan:** Di bagian atas `<section class="page-hero">`.

**KODE SAAT INI:**
```html
<nav class="breadcrumb" aria-label="Breadcrumb">
      <a href="../index.html" data-i18n="common.home">Beranda</a>
      <span aria-hidden="true">/</span>
      <span aria-current="page" data-i18n="nav.dest_detail">Detail Destinasi</span>
    </nav>
```

**KODE PENGGANTI (hanya ubah jika nama file atau struktur berubah):**
```html
<nav class="breadcrumb" aria-label="Breadcrumb">
      <a href="../GANTI_NAMA_FILE_BERANDA_JIKA_BERUBAH.html" data-i18n="common.home">Beranda</a>
      <span aria-hidden="true">/</span>
      <span aria-current="page" data-i18n="nav.dest_detail">Detail Destinasi</span>
    </nav>
```
- **Yang tidak boleh diubah:** struktur `aria-label="Breadcrumb"` dan `aria-current="page"`.
- **Pemeriksaan:** Klik tautan **Beranda** pada breadcrumb dan pastikan kembali ke `index.html` tanpa error 404.
---

### Halaman 05. Paket Perjalanan (`pages/paket.html`)

#### A. Title Tag — 05. Paket Perjalanan
- **File:** `pages/paket.html`
- **Cari dengan Ctrl+F:** `<title>`
- **Posisi pemasangan:** Di dalam tag `<head>` baris atas.

**KODE SAAT INI:**
```html
<title>Paket Perjalanan &amp; Harga Indikatif — Rute Cerita</title>
```

**KODE PENGGANTI:**
```html
<title>GANTI_DENGAN_JUDUL_UNIK_PAKET — GANTI_DENGAN_NAMA_BRAND</title>
```
- **Yang boleh diubah:** teks di antara `<title>` dan `</title>` (disarankan 30–60 karakter). **Jangan ubah:** penulisan tag pembuka/penutup. **Catatan bilingual:** perbarui juga key `seo.paket.title` di `assets/js/translations.js` agar judul tetap cocok saat pengunjung mengganti bahasa.
- **Pemeriksaan:** Buka `pages/paket.html` di browser, lihat teks tab browser, dan pastikan muncul tepat satu `<title>` di *View Page Source*.

#### B. Meta Description — 05. Paket Perjalanan
- **File:** `pages/paket.html`
- **Cari dengan Ctrl+F:** `name="description"`
- **Posisi pemasangan:** Di dalam `<head>`, tepat di bawah `<title>`.

**KODE SAAT INI:**
```html
<meta name="description" content="Bandingkan pilihan paket wisata Raja Ampat, Labuan Bajo, Bromo, dan Ubud lengkap dengan fasilitas termasuk, tidak termasuk, dan syarat.">
```

**KODE PENGGANTI:**
```html
<meta name="description" content="GANTI_DENGAN_DESKRIPSI_UNIK_HALAMAN_PAKET_120_SD_160_KARAKTER">
```
- **Yang boleh diubah:** hanya nilai atribut `content` (dan key `seo.paket.desc` di `assets/js/translations.js`). **Jangan hapus:** atribut `name="description"`.
- **Pemeriksaan:** Pastikan nilai `content` unik untuk halaman ini dan tidak menyalin deskripsi halaman lain.

#### C. Canonical URL — 05. Paket Perjalanan
- **File:** `pages/paket.html`
- **Cari dengan Ctrl+F:** `rel="canonical"`
- **Posisi pemasangan:** Di dalam `<head>`, setelah meta robots.

**KODE SAAT INI:**
```html
<link rel="canonical" href="https://GANTI_DENGAN_DOMAIN_FINAL/pages/paket.html">
```

**KODE PENGGANTI:**
```html
<link rel="canonical" href="https://DOMAINANDA.COM/pages/paket.html">
```
- **Yang boleh diubah:** ganti `https://DOMAINANDA.COM` dengan domain HTTPS final Anda. **Jangan ubah:** atribut `rel="canonical"`.
- **Pemeriksaan:** Pastikan URL canonical dapat dibuka dan mengarah ke halaman ini sendiri (status HTTP 200).

#### D. Meta Robots — 05. Paket Perjalanan
- **File:** `pages/paket.html`
- **Cari dengan Ctrl+F:** `name="robots"`
- **Posisi pemasangan:** Di dalam `<head>`, tepat di bawah meta description.

**KODE SAAT INI:**
```html
<meta name="robots" content="index, follow">
```

**KODE PENGGANTI (pertahankan untuk produksi yang boleh diindeks):**
```html
<meta name="robots" content="index, follow">
```
- **Catatan:** Jangan ubah menjadi `noindex, nofollow` pada halaman publik kecuali memang ingin disembunyikan dari mesin pencari.
- **Pemeriksaan:** Cek *View Page Source* bahwa `content="index, follow"` terpasang pada halaman publik.

#### E. Open Graph — 05. Paket Perjalanan
- **File:** `pages/paket.html`
- **Cari dengan Ctrl+F:** `property="og:type"`
- **Posisi pemasangan:** Di dalam `<head>`, setelah canonical URL.

**KODE SAAT INI:**
```html
<meta property="og:type" content="website">
<meta property="og:site_name" content="Rute Cerita">
<meta property="og:title" content="Paket Perjalanan &amp; Harga Indikatif — Rute Cerita">
<meta property="og:description" content="Bandingkan pilihan paket wisata Raja Ampat, Labuan Bajo, Bromo, dan Ubud lengkap dengan fasilitas termasuk, tidak termasuk, dan syarat.">
<meta property="og:url" content="https://GANTI_DENGAN_DOMAIN_FINAL/pages/paket.html">
<meta property="og:image" content="https://GANTI_DENGAN_DOMAIN_FINAL/assets/images/18-og-rute-cerita.jpg">
<meta property="og:locale" content="id_ID">
<meta property="og:locale:alternate" content="en_US">
```

**KODE PENGGANTI:**
```html
<meta property="og:type" content="website">
<meta property="og:site_name" content="GANTI_DENGAN_NAMA_BRAND">
<meta property="og:title" content="GANTI_DENGAN_JUDUL_OG_PAKET">
<meta property="og:description" content="GANTI_DENGAN_DESKRIPSI_OG_PAKET">
<meta property="og:url" content="https://DOMAINANDA.COM/pages/paket.html">
<meta property="og:image" content="https://DOMAINANDA.COM/assets/images/18-og-rute-cerita.jpg">
<meta property="og:locale" content="id_ID">
<meta property="og:locale:alternate" content="en_US">
```
- **Yang boleh diubah:** nilai `content` pada `og:site_name`, `og:title`, `og:description`, `og:url`, dan `og:image`. Pastikan URL `og:image` dapat diakses publik tanpa login. **Jangan hapus:** baris `og:type` atau `og:locale`.
- **Pemeriksaan:** Uji tautan halaman di alat debugger Open Graph (mis. Facebook Sharing Debugger) setelah online.

#### F. Twitter / X Card — 05. Paket Perjalanan
- **File:** `pages/paket.html`
- **Cari dengan Ctrl+F:** `name="twitter:card"`
- **Posisi pemasangan:** Di dalam `<head>`, tepat di bawah blok Open Graph.

**KODE SAAT INI:**
```html
<meta name="twitter:card" content="summary_large_image">
<meta name="twitter:title" content="Paket Perjalanan &amp; Harga Indikatif — Rute Cerita">
<meta name="twitter:description" content="Bandingkan pilihan paket wisata Raja Ampat, Labuan Bajo, Bromo, dan Ubud lengkap dengan fasilitas termasuk, tidak termasuk, dan syarat.">
<meta name="twitter:image" content="https://GANTI_DENGAN_DOMAIN_FINAL/assets/images/18-og-rute-cerita.jpg">
```

**KODE PENGGANTI:**
```html
<meta name="twitter:card" content="summary_large_image">
<meta name="twitter:title" content="GANTI_DENGAN_JUDUL_TWITTER_PAKET">
<meta name="twitter:description" content="GANTI_DENGAN_DESKRIPSI_TWITTER_PAKET">
<meta name="twitter:image" content="https://DOMAINANDA.COM/assets/images/18-og-rute-cerita.jpg">
```
- **Yang boleh diubah:** nilai `content` pada `twitter:title`, `twitter:description`, dan `twitter:image`. **Jangan ubah:** `twitter:card="summary_large_image"` kecuali memakai gambar kecil.
- **Pemeriksaan:** Pastikan URL `twitter:image` mengarah ke file gambar 1200×630 valid di domain final.

#### G. Heading Utama (`<h1>`) — 05. Paket Perjalanan
- **File:** `pages/paket.html`
- **Cari dengan Ctrl+F:** `<h1`
- **Posisi pemasangan:** Di dalam `<main>` pada bagian hero halaman.

**KODE SAAT INI:**
```html
<h1 class="display-xl" style="max-width:22ch;" data-i18n="pkg.title">Pilihan paket terstruktur dengan rincian harga indikatif.</h1>
```

**KODE PENGGANTI:**
```html
<h1 class="display-xl" style="max-width:22ch;" data-i18n="pkg.title">GANTI_DENGAN_HEADING_UTAMA_PAKET</h1>
```
- **Yang boleh diubah:** teks heading utama dan padanan terjemahannya di `assets/js/translations.js` sesuai atribut `data-i18n`. **Jangan ubah:** kelas CSS (`display-xl`) atau membuat lebih dari satu `<h1>` dalam satu halaman.
- **Pemeriksaan:** Pastikan hanya terdapat tepat **1 tag `<h1>`** di `pages/paket.html` dan tampil terbaca di layar HP maupun desktop.

#### I. Structured Data (JSON-LD) — 05. Paket Perjalanan
- **File:** `pages/paket.html`
- **Cari dengan Ctrl+F:** `application/ld+json`
- **Posisi pemasangan:** Di bagian paling bawah dalam `<head>`, sebelum `</head>`.

**KODE SAAT INI:**
```html
<script type="application/ld+json">
{
  "@context": "https://schema.org",
  "@type": "WebPage",
  "name": "Paket Perjalanan & Harga Indikatif — Rute Cerita",
  "url": "https://GANTI_DENGAN_DOMAIN_FINAL/pages/paket.html",
  "description": "Bandingkan pilihan paket wisata Raja Ampat, Labuan Bajo, Bromo, dan Ubud lengkap dengan fasilitas termasuk, tidak termasuk, dan syarat.",
  "isPartOf": {
    "@type": "WebSite",
    "name": "Rute Cerita",
    "url": "https://GANTI_DENGAN_DOMAIN_FINAL/"
  }
}
  </script>
```

**KODE PENGGANTI:**
```html
<script type="application/ld+json">
{
  "@context": "https://schema.org",
  "@type": "WebPage",
  "name": "GANTI_DENGAN_JUDUL_HALAMAN_RESMI",
  "url": "https://DOMAINANDA.COM/pages/paket.html",
  "description": "GANTI_DENGAN_DESKRIPSI_RESMI_HALAMAN"
}
</script>
```
- **Catatan penting:** Pada `index.html` tipe schema adalah `TravelAgency` (isi nama legal, telepon, email, alamat asli Anda). Pada `pages/detail-paket.html` bertipe `TouristTrip`. Pada `pages/panduan.html` bertipe `FAQPage`. **Dilarang menambahkan** rating, review, atau `aggregateRating` fiktif.
- **Pemeriksaan:** Uji validitas JSON-LD menggunakan Google Rich Results Test / Schema Markup Validator setelah situs online.

#### J. Favicon — 05. Paket Perjalanan
- **File:** `pages/paket.html`
- **Cari dengan Ctrl+F:** `rel="icon"`
- **Posisi pemasangan:** Di dalam `<head>`, di bawah Twitter Card.

**KODE SAAT INI:**
```html
<link rel="icon" type="image/svg+xml" href="../favicon.svg">
```

**KODE PENGGANTI (bila mengganti format ke PNG/ICO):**
```html
<link rel="icon" type="image/svg+xml" href="../favicon.svg">
```
- **Yang boleh diubah:** ganti isi file `favicon.svg` di root folder tanpa mengubah path HTML ini.
- **Pemeriksaan:** Muat ulang halaman dengan `Ctrl+Shift+R` dan pastikan ikon tab browser menampilkan logo bisnis Anda.

#### K. Breadcrumb & Tautan Internal — 05. Paket Perjalanan
- **File:** `pages/paket.html`
- **Cari dengan Ctrl+F:** `class="breadcrumb"`
- **Posisi pemasangan:** Di bagian atas `<section class="page-hero">`.

**KODE SAAT INI:**
```html
<nav class="breadcrumb" aria-label="Breadcrumb">
      <a href="../index.html" data-i18n="common.home">Beranda</a>
      <span aria-hidden="true">/</span>
      <span aria-current="page" data-i18n="nav.packages">Paket</span>
    </nav>
```

**KODE PENGGANTI (hanya ubah jika nama file atau struktur berubah):**
```html
<nav class="breadcrumb" aria-label="Breadcrumb">
      <a href="../GANTI_NAMA_FILE_BERANDA_JIKA_BERUBAH.html" data-i18n="common.home">Beranda</a>
      <span aria-hidden="true">/</span>
      <span aria-current="page" data-i18n="nav.packages">Paket</span>
    </nav>
```
- **Yang tidak boleh diubah:** struktur `aria-label="Breadcrumb"` dan `aria-current="page"`.
- **Pemeriksaan:** Klik tautan **Beranda** pada breadcrumb dan pastikan kembali ke `index.html` tanpa error 404.
---

### Halaman 06. Detail Paket & Itinerary (`pages/detail-paket.html`)

#### A. Title Tag — 06. Detail Paket & Itinerary
- **File:** `pages/detail-paket.html`
- **Cari dengan Ctrl+F:** `<title>`
- **Posisi pemasangan:** Di dalam tag `<head>` baris atas.

**KODE SAAT INI:**
```html
<title>Detail Paket &amp; Itinerary Labuan Bajo 4H3M — Rute Cerita</title>
```

**KODE PENGGANTI:**
```html
<title>GANTI_DENGAN_JUDUL_UNIK_DETAIL-PAKET — GANTI_DENGAN_NAMA_BRAND</title>
```
- **Yang boleh diubah:** teks di antara `<title>` dan `</title>` (disarankan 30–60 karakter). **Jangan ubah:** penulisan tag pembuka/penutup. **Catatan bilingual:** perbarui juga key `seo.detail-paket.title` di `assets/js/translations.js` agar judul tetap cocok saat pengunjung mengganti bahasa.
- **Pemeriksaan:** Buka `pages/detail-paket.html` di browser, lihat teks tab browser, dan pastikan muncul tepat satu `<title>` di *View Page Source*.

#### B. Meta Description — 06. Detail Paket & Itinerary
- **File:** `pages/detail-paket.html`
- **Cari dengan Ctrl+F:** `name="description"`
- **Posisi pemasangan:** Di dalam `<head>`, tepat di bawah `<title>`.

**KODE SAAT INI:**
```html
<meta name="description" content="Rundown lengkap hari ke-1 sampai hari ke-4 ekspedisi phinisi Labuan Bajo dan Pulau Padar beserta akomodasi dan titik temu.">
```

**KODE PENGGANTI:**
```html
<meta name="description" content="GANTI_DENGAN_DESKRIPSI_UNIK_HALAMAN_DETAIL-PAKET_120_SD_160_KARAKTER">
```
- **Yang boleh diubah:** hanya nilai atribut `content` (dan key `seo.detail-paket.desc` di `assets/js/translations.js`). **Jangan hapus:** atribut `name="description"`.
- **Pemeriksaan:** Pastikan nilai `content` unik untuk halaman ini dan tidak menyalin deskripsi halaman lain.

#### C. Canonical URL — 06. Detail Paket & Itinerary
- **File:** `pages/detail-paket.html`
- **Cari dengan Ctrl+F:** `rel="canonical"`
- **Posisi pemasangan:** Di dalam `<head>`, setelah meta robots.

**KODE SAAT INI:**
```html
<link rel="canonical" href="https://GANTI_DENGAN_DOMAIN_FINAL/pages/detail-paket.html">
```

**KODE PENGGANTI:**
```html
<link rel="canonical" href="https://DOMAINANDA.COM/pages/detail-paket.html">
```
- **Yang boleh diubah:** ganti `https://DOMAINANDA.COM` dengan domain HTTPS final Anda. **Jangan ubah:** atribut `rel="canonical"`.
- **Pemeriksaan:** Pastikan URL canonical dapat dibuka dan mengarah ke halaman ini sendiri (status HTTP 200).

#### D. Meta Robots — 06. Detail Paket & Itinerary
- **File:** `pages/detail-paket.html`
- **Cari dengan Ctrl+F:** `name="robots"`
- **Posisi pemasangan:** Di dalam `<head>`, tepat di bawah meta description.

**KODE SAAT INI:**
```html
<meta name="robots" content="index, follow">
```

**KODE PENGGANTI (pertahankan untuk produksi yang boleh diindeks):**
```html
<meta name="robots" content="index, follow">
```
- **Catatan:** Jangan ubah menjadi `noindex, nofollow` pada halaman publik kecuali memang ingin disembunyikan dari mesin pencari.
- **Pemeriksaan:** Cek *View Page Source* bahwa `content="index, follow"` terpasang pada halaman publik.

#### E. Open Graph — 06. Detail Paket & Itinerary
- **File:** `pages/detail-paket.html`
- **Cari dengan Ctrl+F:** `property="og:type"`
- **Posisi pemasangan:** Di dalam `<head>`, setelah canonical URL.

**KODE SAAT INI:**
```html
<meta property="og:type" content="website">
<meta property="og:site_name" content="Rute Cerita">
<meta property="og:title" content="Detail Paket &amp; Itinerary Labuan Bajo 4H3M — Rute Cerita">
<meta property="og:description" content="Rundown lengkap hari ke-1 sampai hari ke-4 ekspedisi phinisi Labuan Bajo dan Pulau Padar beserta akomodasi dan titik temu.">
<meta property="og:url" content="https://GANTI_DENGAN_DOMAIN_FINAL/pages/detail-paket.html">
<meta property="og:image" content="https://GANTI_DENGAN_DOMAIN_FINAL/assets/images/18-og-rute-cerita.jpg">
<meta property="og:locale" content="id_ID">
<meta property="og:locale:alternate" content="en_US">
```

**KODE PENGGANTI:**
```html
<meta property="og:type" content="website">
<meta property="og:site_name" content="GANTI_DENGAN_NAMA_BRAND">
<meta property="og:title" content="GANTI_DENGAN_JUDUL_OG_DETAIL-PAKET">
<meta property="og:description" content="GANTI_DENGAN_DESKRIPSI_OG_DETAIL-PAKET">
<meta property="og:url" content="https://DOMAINANDA.COM/pages/detail-paket.html">
<meta property="og:image" content="https://DOMAINANDA.COM/assets/images/18-og-rute-cerita.jpg">
<meta property="og:locale" content="id_ID">
<meta property="og:locale:alternate" content="en_US">
```
- **Yang boleh diubah:** nilai `content` pada `og:site_name`, `og:title`, `og:description`, `og:url`, dan `og:image`. Pastikan URL `og:image` dapat diakses publik tanpa login. **Jangan hapus:** baris `og:type` atau `og:locale`.
- **Pemeriksaan:** Uji tautan halaman di alat debugger Open Graph (mis. Facebook Sharing Debugger) setelah online.

#### F. Twitter / X Card — 06. Detail Paket & Itinerary
- **File:** `pages/detail-paket.html`
- **Cari dengan Ctrl+F:** `name="twitter:card"`
- **Posisi pemasangan:** Di dalam `<head>`, tepat di bawah blok Open Graph.

**KODE SAAT INI:**
```html
<meta name="twitter:card" content="summary_large_image">
<meta name="twitter:title" content="Detail Paket &amp; Itinerary Labuan Bajo 4H3M — Rute Cerita">
<meta name="twitter:description" content="Rundown lengkap hari ke-1 sampai hari ke-4 ekspedisi phinisi Labuan Bajo dan Pulau Padar beserta akomodasi dan titik temu.">
<meta name="twitter:image" content="https://GANTI_DENGAN_DOMAIN_FINAL/assets/images/18-og-rute-cerita.jpg">
```

**KODE PENGGANTI:**
```html
<meta name="twitter:card" content="summary_large_image">
<meta name="twitter:title" content="GANTI_DENGAN_JUDUL_TWITTER_DETAIL-PAKET">
<meta name="twitter:description" content="GANTI_DENGAN_DESKRIPSI_TWITTER_DETAIL-PAKET">
<meta name="twitter:image" content="https://DOMAINANDA.COM/assets/images/18-og-rute-cerita.jpg">
```
- **Yang boleh diubah:** nilai `content` pada `twitter:title`, `twitter:description`, dan `twitter:image`. **Jangan ubah:** `twitter:card="summary_large_image"` kecuali memakai gambar kecil.
- **Pemeriksaan:** Pastikan URL `twitter:image` mengarah ke file gambar 1200×630 valid di domain final.

#### G. Heading Utama (`<h1>`) — 06. Detail Paket & Itinerary
- **File:** `pages/detail-paket.html`
- **Cari dengan Ctrl+F:** `<h1`
- **Posisi pemasangan:** Di dalam `<main>` pada bagian hero halaman.

**KODE SAAT INI:**
```html
<h1 class="display-xl" data-i18n="pd.title">Ekspedisi Phinisi Labuan Bajo — 4 Hari 3 Malam.</h1>
```

**KODE PENGGANTI:**
```html
<h1 class="display-xl" data-i18n="pd.title">GANTI_DENGAN_HEADING_UTAMA_DETAIL-PAKET</h1>
```
- **Yang boleh diubah:** teks heading utama dan padanan terjemahannya di `assets/js/translations.js` sesuai atribut `data-i18n`. **Jangan ubah:** kelas CSS (`display-xl`) atau membuat lebih dari satu `<h1>` dalam satu halaman.
- **Pemeriksaan:** Pastikan hanya terdapat tepat **1 tag `<h1>`** di `pages/detail-paket.html` dan tampil terbaca di layar HP maupun desktop.

#### H. Gambar Utama & Alt Text — 06. Detail Paket & Itinerary
- **File:** `pages/detail-paket.html`
- **Cari dengan Ctrl+F:** `loading="eager"`
- **Posisi pemasangan:** Di dalam `<main>` pada hero atau kartu visual utama.

**KODE SAAT INI:**
```html
<img src="../assets/images/02-labuan-bajo-padar.jpg" alt="Bukit Pulau Padar dan tiga teluk Labuan Bajo" loading="eager" width="1200" height="900" data-i18n-alt="gal.c2">
```

**KODE PENGGANTI:**
```html
<img src="../assets/images/02-labuan-bajo-padar.jpg" alt="GANTI_DENGAN_ALT_DESKRIPTIF_FOTO_ASLI" loading="eager" width="1200" height="900" data-i18n-alt="GANTI_DENGAN_ALT_DESKRIPTIF_FOTO_ASLI">
```
- **Yang boleh diubah:** nilai atribut `alt` (serta `src` bila mengganti nama file gambar). **Jangan ubah:** atribut `loading`, `width`, `height`, atau `data-i18n-alt` (kecuali ikut memperbarui teksnya di `assets/js/translations.js`).
- **Pemeriksaan:** Inspect elemen `<img>` di browser dan pastikan gambar tampil penuh tanpa ikon broken image serta `alt` menjelaskan objek foto secara akurat.

#### I. Structured Data (JSON-LD) — 06. Detail Paket & Itinerary
- **File:** `pages/detail-paket.html`
- **Cari dengan Ctrl+F:** `application/ld+json`
- **Posisi pemasangan:** Di bagian paling bawah dalam `<head>`, sebelum `</head>`.

**KODE SAAT INI:**
```html
<script type="application/ld+json">
{
  "@context": "https://schema.org",
  "@type": "TouristTrip",
  "name": "Ekspedisi Phinisi Labuan Bajo 4 Hari 3 Malam",
  "description": "Rundown lengkap hari ke-1 sampai hari ke-4 ekspedisi phinisi Labuan Bajo dan Pulau Padar beserta akomodasi dan titik temu.",
  "provider": {
    "@type": "TravelAgency",
    "name": "Rute Cerita"
  },
  "touristType": "Family, Private & Small Group"
}
  </script>
```

**KODE PENGGANTI:**
```html
<script type="application/ld+json">
{
  "@context": "https://schema.org",
  "@type": "WebPage",
  "name": "GANTI_DENGAN_JUDUL_HALAMAN_RESMI",
  "url": "https://DOMAINANDA.COM/pages/detail-paket.html",
  "description": "GANTI_DENGAN_DESKRIPSI_RESMI_HALAMAN"
}
</script>
```
- **Catatan penting:** Pada `index.html` tipe schema adalah `TravelAgency` (isi nama legal, telepon, email, alamat asli Anda). Pada `pages/detail-paket.html` bertipe `TouristTrip`. Pada `pages/panduan.html` bertipe `FAQPage`. **Dilarang menambahkan** rating, review, atau `aggregateRating` fiktif.
- **Pemeriksaan:** Uji validitas JSON-LD menggunakan Google Rich Results Test / Schema Markup Validator setelah situs online.

#### J. Favicon — 06. Detail Paket & Itinerary
- **File:** `pages/detail-paket.html`
- **Cari dengan Ctrl+F:** `rel="icon"`
- **Posisi pemasangan:** Di dalam `<head>`, di bawah Twitter Card.

**KODE SAAT INI:**
```html
<link rel="icon" type="image/svg+xml" href="../favicon.svg">
```

**KODE PENGGANTI (bila mengganti format ke PNG/ICO):**
```html
<link rel="icon" type="image/svg+xml" href="../favicon.svg">
```
- **Yang boleh diubah:** ganti isi file `favicon.svg` di root folder tanpa mengubah path HTML ini.
- **Pemeriksaan:** Muat ulang halaman dengan `Ctrl+Shift+R` dan pastikan ikon tab browser menampilkan logo bisnis Anda.

#### K. Breadcrumb & Tautan Internal — 06. Detail Paket & Itinerary
- **File:** `pages/detail-paket.html`
- **Cari dengan Ctrl+F:** `class="breadcrumb"`
- **Posisi pemasangan:** Di bagian atas `<section class="page-hero">`.

**KODE SAAT INI:**
```html
<nav class="breadcrumb" aria-label="Breadcrumb">
      <a href="../index.html" data-i18n="common.home">Beranda</a>
      <span aria-hidden="true">/</span>
      <span aria-current="page" data-i18n="nav.pkg_detail">Detail Paket</span>
    </nav>
```

**KODE PENGGANTI (hanya ubah jika nama file atau struktur berubah):**
```html
<nav class="breadcrumb" aria-label="Breadcrumb">
      <a href="../GANTI_NAMA_FILE_BERANDA_JIKA_BERUBAH.html" data-i18n="common.home">Beranda</a>
      <span aria-hidden="true">/</span>
      <span aria-current="page" data-i18n="nav.pkg_detail">Detail Paket</span>
    </nav>
```
- **Yang tidak boleh diubah:** struktur `aria-label="Breadcrumb"` dan `aria-current="page"`.
- **Pemeriksaan:** Klik tautan **Beranda** pada breadcrumb dan pastikan kembali ke `index.html` tanpa error 404.
---

### Halaman 07. Aktivitas & Pengalaman (`pages/aktivitas.html`)

#### A. Title Tag — 07. Aktivitas & Pengalaman
- **File:** `pages/aktivitas.html`
- **Cari dengan Ctrl+F:** `<title>`
- **Posisi pemasangan:** Di dalam tag `<head>` baris atas.

**KODE SAAT INI:**
```html
<title>Aktivitas &amp; Pengalaman Wisata — Rute Cerita</title>
```

**KODE PENGGANTI:**
```html
<title>GANTI_DENGAN_JUDUL_UNIK_AKTIVITAS — GANTI_DENGAN_NAMA_BRAND</title>
```
- **Yang boleh diubah:** teks di antara `<title>` dan `</title>` (disarankan 30–60 karakter). **Jangan ubah:** penulisan tag pembuka/penutup. **Catatan bilingual:** perbarui juga key `seo.aktivitas.title` di `assets/js/translations.js` agar judul tetap cocok saat pengunjung mengganti bahasa.
- **Pemeriksaan:** Buka `pages/aktivitas.html` di browser, lihat teks tab browser, dan pastikan muncul tepat satu `<title>` di *View Page Source*.

#### B. Meta Description — 07. Aktivitas & Pengalaman
- **File:** `pages/aktivitas.html`
- **Cari dengan Ctrl+F:** `name="description"`
- **Posisi pemasangan:** Di dalam `<head>`, tepat di bawah `<title>`.

**KODE SAAT INI:**
```html
<meta name="description" content="Pilihan aktivitas snorkeling terumbu karang, trekking punggungan bukit, jelajah sunrise kaldera, hingga jalan santai budaya lokal.">
```

**KODE PENGGANTI:**
```html
<meta name="description" content="GANTI_DENGAN_DESKRIPSI_UNIK_HALAMAN_AKTIVITAS_120_SD_160_KARAKTER">
```
- **Yang boleh diubah:** hanya nilai atribut `content` (dan key `seo.aktivitas.desc` di `assets/js/translations.js`). **Jangan hapus:** atribut `name="description"`.
- **Pemeriksaan:** Pastikan nilai `content` unik untuk halaman ini dan tidak menyalin deskripsi halaman lain.

#### C. Canonical URL — 07. Aktivitas & Pengalaman
- **File:** `pages/aktivitas.html`
- **Cari dengan Ctrl+F:** `rel="canonical"`
- **Posisi pemasangan:** Di dalam `<head>`, setelah meta robots.

**KODE SAAT INI:**
```html
<link rel="canonical" href="https://GANTI_DENGAN_DOMAIN_FINAL/pages/aktivitas.html">
```

**KODE PENGGANTI:**
```html
<link rel="canonical" href="https://DOMAINANDA.COM/pages/aktivitas.html">
```
- **Yang boleh diubah:** ganti `https://DOMAINANDA.COM` dengan domain HTTPS final Anda. **Jangan ubah:** atribut `rel="canonical"`.
- **Pemeriksaan:** Pastikan URL canonical dapat dibuka dan mengarah ke halaman ini sendiri (status HTTP 200).

#### D. Meta Robots — 07. Aktivitas & Pengalaman
- **File:** `pages/aktivitas.html`
- **Cari dengan Ctrl+F:** `name="robots"`
- **Posisi pemasangan:** Di dalam `<head>`, tepat di bawah meta description.

**KODE SAAT INI:**
```html
<meta name="robots" content="index, follow">
```

**KODE PENGGANTI (pertahankan untuk produksi yang boleh diindeks):**
```html
<meta name="robots" content="index, follow">
```
- **Catatan:** Jangan ubah menjadi `noindex, nofollow` pada halaman publik kecuali memang ingin disembunyikan dari mesin pencari.
- **Pemeriksaan:** Cek *View Page Source* bahwa `content="index, follow"` terpasang pada halaman publik.

#### E. Open Graph — 07. Aktivitas & Pengalaman
- **File:** `pages/aktivitas.html`
- **Cari dengan Ctrl+F:** `property="og:type"`
- **Posisi pemasangan:** Di dalam `<head>`, setelah canonical URL.

**KODE SAAT INI:**
```html
<meta property="og:type" content="website">
<meta property="og:site_name" content="Rute Cerita">
<meta property="og:title" content="Aktivitas &amp; Pengalaman Wisata — Rute Cerita">
<meta property="og:description" content="Pilihan aktivitas snorkeling terumbu karang, trekking punggungan bukit, jelajah sunrise kaldera, hingga jalan santai budaya lokal.">
<meta property="og:url" content="https://GANTI_DENGAN_DOMAIN_FINAL/pages/aktivitas.html">
<meta property="og:image" content="https://GANTI_DENGAN_DOMAIN_FINAL/assets/images/18-og-rute-cerita.jpg">
<meta property="og:locale" content="id_ID">
<meta property="og:locale:alternate" content="en_US">
```

**KODE PENGGANTI:**
```html
<meta property="og:type" content="website">
<meta property="og:site_name" content="GANTI_DENGAN_NAMA_BRAND">
<meta property="og:title" content="GANTI_DENGAN_JUDUL_OG_AKTIVITAS">
<meta property="og:description" content="GANTI_DENGAN_DESKRIPSI_OG_AKTIVITAS">
<meta property="og:url" content="https://DOMAINANDA.COM/pages/aktivitas.html">
<meta property="og:image" content="https://DOMAINANDA.COM/assets/images/18-og-rute-cerita.jpg">
<meta property="og:locale" content="id_ID">
<meta property="og:locale:alternate" content="en_US">
```
- **Yang boleh diubah:** nilai `content` pada `og:site_name`, `og:title`, `og:description`, `og:url`, dan `og:image`. Pastikan URL `og:image` dapat diakses publik tanpa login. **Jangan hapus:** baris `og:type` atau `og:locale`.
- **Pemeriksaan:** Uji tautan halaman di alat debugger Open Graph (mis. Facebook Sharing Debugger) setelah online.

#### F. Twitter / X Card — 07. Aktivitas & Pengalaman
- **File:** `pages/aktivitas.html`
- **Cari dengan Ctrl+F:** `name="twitter:card"`
- **Posisi pemasangan:** Di dalam `<head>`, tepat di bawah blok Open Graph.

**KODE SAAT INI:**
```html
<meta name="twitter:card" content="summary_large_image">
<meta name="twitter:title" content="Aktivitas &amp; Pengalaman Wisata — Rute Cerita">
<meta name="twitter:description" content="Pilihan aktivitas snorkeling terumbu karang, trekking punggungan bukit, jelajah sunrise kaldera, hingga jalan santai budaya lokal.">
<meta name="twitter:image" content="https://GANTI_DENGAN_DOMAIN_FINAL/assets/images/18-og-rute-cerita.jpg">
```

**KODE PENGGANTI:**
```html
<meta name="twitter:card" content="summary_large_image">
<meta name="twitter:title" content="GANTI_DENGAN_JUDUL_TWITTER_AKTIVITAS">
<meta name="twitter:description" content="GANTI_DENGAN_DESKRIPSI_TWITTER_AKTIVITAS">
<meta name="twitter:image" content="https://DOMAINANDA.COM/assets/images/18-og-rute-cerita.jpg">
```
- **Yang boleh diubah:** nilai `content` pada `twitter:title`, `twitter:description`, dan `twitter:image`. **Jangan ubah:** `twitter:card="summary_large_image"` kecuali memakai gambar kecil.
- **Pemeriksaan:** Pastikan URL `twitter:image` mengarah ke file gambar 1200×630 valid di domain final.

#### G. Heading Utama (`<h1>`) — 07. Aktivitas & Pengalaman
- **File:** `pages/aktivitas.html`
- **Cari dengan Ctrl+F:** `<h1`
- **Posisi pemasangan:** Di dalam `<main>` pada bagian hero halaman.

**KODE SAAT INI:**
```html
<h1 class="display-xl" style="max-width:24ch;" data-i18n="act.title">Pengalaman nyata yang bisa disesuaikan dengan energi rombongan.</h1>
```

**KODE PENGGANTI:**
```html
<h1 class="display-xl" style="max-width:24ch;" data-i18n="act.title">GANTI_DENGAN_HEADING_UTAMA_AKTIVITAS</h1>
```
- **Yang boleh diubah:** teks heading utama dan padanan terjemahannya di `assets/js/translations.js` sesuai atribut `data-i18n`. **Jangan ubah:** kelas CSS (`display-xl`) atau membuat lebih dari satu `<h1>` dalam satu halaman.
- **Pemeriksaan:** Pastikan hanya terdapat tepat **1 tag `<h1>`** di `pages/aktivitas.html` dan tampil terbaca di layar HP maupun desktop.

#### H. Gambar Utama & Alt Text — 07. Aktivitas & Pengalaman
- **File:** `pages/aktivitas.html`
- **Cari dengan Ctrl+F:** `loading="eager"`
- **Posisi pemasangan:** Di dalam `<main>` pada hero atau kartu visual utama.

**KODE SAAT INI:**
```html
<img src="../assets/images/05-snorkeling-reef.jpg" alt="Terumbu Karang Jernih" loading="lazy" width="1200" height="800" data-i18n-alt="gal.c5">
```

**KODE PENGGANTI:**
```html
<img src="../assets/images/05-snorkeling-reef.jpg" alt="GANTI_DENGAN_ALT_DESKRIPTIF_FOTO_ASLI" loading="lazy" width="1200" height="800" data-i18n-alt="GANTI_DENGAN_ALT_DESKRIPTIF_FOTO_ASLI">
```
- **Yang boleh diubah:** nilai atribut `alt` (serta `src` bila mengganti nama file gambar). **Jangan ubah:** atribut `loading`, `width`, `height`, atau `data-i18n-alt` (kecuali ikut memperbarui teksnya di `assets/js/translations.js`).
- **Pemeriksaan:** Inspect elemen `<img>` di browser dan pastikan gambar tampil penuh tanpa ikon broken image serta `alt` menjelaskan objek foto secara akurat.

#### I. Structured Data (JSON-LD) — 07. Aktivitas & Pengalaman
- **File:** `pages/aktivitas.html`
- **Cari dengan Ctrl+F:** `application/ld+json`
- **Posisi pemasangan:** Di bagian paling bawah dalam `<head>`, sebelum `</head>`.

**KODE SAAT INI:**
```html
<script type="application/ld+json">
{
  "@context": "https://schema.org",
  "@type": "WebPage",
  "name": "Aktivitas & Pengalaman Wisata — Rute Cerita",
  "url": "https://GANTI_DENGAN_DOMAIN_FINAL/pages/aktivitas.html",
  "description": "Pilihan aktivitas snorkeling terumbu karang, trekking punggungan bukit, jelajah sunrise kaldera, hingga jalan santai budaya lokal.",
  "isPartOf": {
    "@type": "WebSite",
    "name": "Rute Cerita",
    "url": "https://GANTI_DENGAN_DOMAIN_FINAL/"
  }
}
  </script>
```

**KODE PENGGANTI:**
```html
<script type="application/ld+json">
{
  "@context": "https://schema.org",
  "@type": "WebPage",
  "name": "GANTI_DENGAN_JUDUL_HALAMAN_RESMI",
  "url": "https://DOMAINANDA.COM/pages/aktivitas.html",
  "description": "GANTI_DENGAN_DESKRIPSI_RESMI_HALAMAN"
}
</script>
```
- **Catatan penting:** Pada `index.html` tipe schema adalah `TravelAgency` (isi nama legal, telepon, email, alamat asli Anda). Pada `pages/detail-paket.html` bertipe `TouristTrip`. Pada `pages/panduan.html` bertipe `FAQPage`. **Dilarang menambahkan** rating, review, atau `aggregateRating` fiktif.
- **Pemeriksaan:** Uji validitas JSON-LD menggunakan Google Rich Results Test / Schema Markup Validator setelah situs online.

#### J. Favicon — 07. Aktivitas & Pengalaman
- **File:** `pages/aktivitas.html`
- **Cari dengan Ctrl+F:** `rel="icon"`
- **Posisi pemasangan:** Di dalam `<head>`, di bawah Twitter Card.

**KODE SAAT INI:**
```html
<link rel="icon" type="image/svg+xml" href="../favicon.svg">
```

**KODE PENGGANTI (bila mengganti format ke PNG/ICO):**
```html
<link rel="icon" type="image/svg+xml" href="../favicon.svg">
```
- **Yang boleh diubah:** ganti isi file `favicon.svg` di root folder tanpa mengubah path HTML ini.
- **Pemeriksaan:** Muat ulang halaman dengan `Ctrl+Shift+R` dan pastikan ikon tab browser menampilkan logo bisnis Anda.

#### K. Breadcrumb & Tautan Internal — 07. Aktivitas & Pengalaman
- **File:** `pages/aktivitas.html`
- **Cari dengan Ctrl+F:** `class="breadcrumb"`
- **Posisi pemasangan:** Di bagian atas `<section class="page-hero">`.

**KODE SAAT INI:**
```html
<nav class="breadcrumb" aria-label="Breadcrumb">
      <a href="../index.html" data-i18n="common.home">Beranda</a>
      <span aria-hidden="true">/</span>
      <span aria-current="page" data-i18n="nav.activities">Aktivitas</span>
    </nav>
```

**KODE PENGGANTI (hanya ubah jika nama file atau struktur berubah):**
```html
<nav class="breadcrumb" aria-label="Breadcrumb">
      <a href="../GANTI_NAMA_FILE_BERANDA_JIKA_BERUBAH.html" data-i18n="common.home">Beranda</a>
      <span aria-hidden="true">/</span>
      <span aria-current="page" data-i18n="nav.activities">Aktivitas</span>
    </nav>
```
- **Yang tidak boleh diubah:** struktur `aria-label="Breadcrumb"` dan `aria-current="page"`.
- **Pemeriksaan:** Klik tautan **Beranda** pada breadcrumb dan pastikan kembali ke `index.html` tanpa error 404.
---

### Halaman 08. Transportasi & Akomodasi (`pages/transportasi.html`)

#### A. Title Tag — 08. Transportasi & Akomodasi
- **File:** `pages/transportasi.html`
- **Cari dengan Ctrl+F:** `<title>`
- **Posisi pemasangan:** Di dalam tag `<head>` baris atas.

**KODE SAAT INI:**
```html
<title>Transportasi &amp; Akomodasi — Rute Cerita</title>
```

**KODE PENGGANTI:**
```html
<title>GANTI_DENGAN_JUDUL_UNIK_TRANSPORTASI — GANTI_DENGAN_NAMA_BRAND</title>
```
- **Yang boleh diubah:** teks di antara `<title>` dan `</title>` (disarankan 30–60 karakter). **Jangan ubah:** penulisan tag pembuka/penutup. **Catatan bilingual:** perbarui juga key `seo.transportasi.title` di `assets/js/translations.js` agar judul tetap cocok saat pengunjung mengganti bahasa.
- **Pemeriksaan:** Buka `pages/transportasi.html` di browser, lihat teks tab browser, dan pastikan muncul tepat satu `<title>` di *View Page Source*.

#### B. Meta Description — 08. Transportasi & Akomodasi
- **File:** `pages/transportasi.html`
- **Cari dengan Ctrl+F:** `name="description"`
- **Posisi pemasangan:** Di dalam `<head>`, tepat di bawah `<title>`.

**KODE SAAT INI:**
```html
<meta name="description" content="Kenali armada kapal phinisi, kendaraan darat ber-AC, kelas kabin, serta opsi penginapan yang sesuai dengan setiap paket perjalanan.">
```

**KODE PENGGANTI:**
```html
<meta name="description" content="GANTI_DENGAN_DESKRIPSI_UNIK_HALAMAN_TRANSPORTASI_120_SD_160_KARAKTER">
```
- **Yang boleh diubah:** hanya nilai atribut `content` (dan key `seo.transportasi.desc` di `assets/js/translations.js`). **Jangan hapus:** atribut `name="description"`.
- **Pemeriksaan:** Pastikan nilai `content` unik untuk halaman ini dan tidak menyalin deskripsi halaman lain.

#### C. Canonical URL — 08. Transportasi & Akomodasi
- **File:** `pages/transportasi.html`
- **Cari dengan Ctrl+F:** `rel="canonical"`
- **Posisi pemasangan:** Di dalam `<head>`, setelah meta robots.

**KODE SAAT INI:**
```html
<link rel="canonical" href="https://GANTI_DENGAN_DOMAIN_FINAL/pages/transportasi.html">
```

**KODE PENGGANTI:**
```html
<link rel="canonical" href="https://DOMAINANDA.COM/pages/transportasi.html">
```
- **Yang boleh diubah:** ganti `https://DOMAINANDA.COM` dengan domain HTTPS final Anda. **Jangan ubah:** atribut `rel="canonical"`.
- **Pemeriksaan:** Pastikan URL canonical dapat dibuka dan mengarah ke halaman ini sendiri (status HTTP 200).

#### D. Meta Robots — 08. Transportasi & Akomodasi
- **File:** `pages/transportasi.html`
- **Cari dengan Ctrl+F:** `name="robots"`
- **Posisi pemasangan:** Di dalam `<head>`, tepat di bawah meta description.

**KODE SAAT INI:**
```html
<meta name="robots" content="index, follow">
```

**KODE PENGGANTI (pertahankan untuk produksi yang boleh diindeks):**
```html
<meta name="robots" content="index, follow">
```
- **Catatan:** Jangan ubah menjadi `noindex, nofollow` pada halaman publik kecuali memang ingin disembunyikan dari mesin pencari.
- **Pemeriksaan:** Cek *View Page Source* bahwa `content="index, follow"` terpasang pada halaman publik.

#### E. Open Graph — 08. Transportasi & Akomodasi
- **File:** `pages/transportasi.html`
- **Cari dengan Ctrl+F:** `property="og:type"`
- **Posisi pemasangan:** Di dalam `<head>`, setelah canonical URL.

**KODE SAAT INI:**
```html
<meta property="og:type" content="website">
<meta property="og:site_name" content="Rute Cerita">
<meta property="og:title" content="Transportasi &amp; Akomodasi — Rute Cerita">
<meta property="og:description" content="Kenali armada kapal phinisi, kendaraan darat ber-AC, kelas kabin, serta opsi penginapan yang sesuai dengan setiap paket perjalanan.">
<meta property="og:url" content="https://GANTI_DENGAN_DOMAIN_FINAL/pages/transportasi.html">
<meta property="og:image" content="https://GANTI_DENGAN_DOMAIN_FINAL/assets/images/18-og-rute-cerita.jpg">
<meta property="og:locale" content="id_ID">
<meta property="og:locale:alternate" content="en_US">
```

**KODE PENGGANTI:**
```html
<meta property="og:type" content="website">
<meta property="og:site_name" content="GANTI_DENGAN_NAMA_BRAND">
<meta property="og:title" content="GANTI_DENGAN_JUDUL_OG_TRANSPORTASI">
<meta property="og:description" content="GANTI_DENGAN_DESKRIPSI_OG_TRANSPORTASI">
<meta property="og:url" content="https://DOMAINANDA.COM/pages/transportasi.html">
<meta property="og:image" content="https://DOMAINANDA.COM/assets/images/18-og-rute-cerita.jpg">
<meta property="og:locale" content="id_ID">
<meta property="og:locale:alternate" content="en_US">
```
- **Yang boleh diubah:** nilai `content` pada `og:site_name`, `og:title`, `og:description`, `og:url`, dan `og:image`. Pastikan URL `og:image` dapat diakses publik tanpa login. **Jangan hapus:** baris `og:type` atau `og:locale`.
- **Pemeriksaan:** Uji tautan halaman di alat debugger Open Graph (mis. Facebook Sharing Debugger) setelah online.

#### F. Twitter / X Card — 08. Transportasi & Akomodasi
- **File:** `pages/transportasi.html`
- **Cari dengan Ctrl+F:** `name="twitter:card"`
- **Posisi pemasangan:** Di dalam `<head>`, tepat di bawah blok Open Graph.

**KODE SAAT INI:**
```html
<meta name="twitter:card" content="summary_large_image">
<meta name="twitter:title" content="Transportasi &amp; Akomodasi — Rute Cerita">
<meta name="twitter:description" content="Kenali armada kapal phinisi, kendaraan darat ber-AC, kelas kabin, serta opsi penginapan yang sesuai dengan setiap paket perjalanan.">
<meta name="twitter:image" content="https://GANTI_DENGAN_DOMAIN_FINAL/assets/images/18-og-rute-cerita.jpg">
```

**KODE PENGGANTI:**
```html
<meta name="twitter:card" content="summary_large_image">
<meta name="twitter:title" content="GANTI_DENGAN_JUDUL_TWITTER_TRANSPORTASI">
<meta name="twitter:description" content="GANTI_DENGAN_DESKRIPSI_TWITTER_TRANSPORTASI">
<meta name="twitter:image" content="https://DOMAINANDA.COM/assets/images/18-og-rute-cerita.jpg">
```
- **Yang boleh diubah:** nilai `content` pada `twitter:title`, `twitter:description`, dan `twitter:image`. **Jangan ubah:** `twitter:card="summary_large_image"` kecuali memakai gambar kecil.
- **Pemeriksaan:** Pastikan URL `twitter:image` mengarah ke file gambar 1200×630 valid di domain final.

#### G. Heading Utama (`<h1>`) — 08. Transportasi & Akomodasi
- **File:** `pages/transportasi.html`
- **Cari dengan Ctrl+F:** `<h1`
- **Posisi pemasangan:** Di dalam `<main>` pada bagian hero halaman.

**KODE SAAT INI:**
```html
<h1 class="display-xl" style="max-width:24ch;" data-i18n="tr.title">Kenyamanan perjalanan darat dan laut dalam satu sistem rapi.</h1>
```

**KODE PENGGANTI:**
```html
<h1 class="display-xl" style="max-width:24ch;" data-i18n="tr.title">GANTI_DENGAN_HEADING_UTAMA_TRANSPORTASI</h1>
```
- **Yang boleh diubah:** teks heading utama dan padanan terjemahannya di `assets/js/translations.js` sesuai atribut `data-i18n`. **Jangan ubah:** kelas CSS (`display-xl`) atau membuat lebih dari satu `<h1>` dalam satu halaman.
- **Pemeriksaan:** Pastikan hanya terdapat tepat **1 tag `<h1>`** di `pages/transportasi.html` dan tampil terbaca di layar HP maupun desktop.

#### H. Gambar Utama & Alt Text — 08. Transportasi & Akomodasi
- **File:** `pages/transportasi.html`
- **Cari dengan Ctrl+F:** `loading="eager"`
- **Posisi pemasangan:** Di dalam `<main>` pada hero atau kartu visual utama.

**KODE SAAT INI:**
```html
<img src="../assets/images/06-phinisi-deck.jpg" alt="Dek kayu phinisi Rute Cerita" loading="eager" width="1440" height="810" data-i18n-alt="gal.c6">
```

**KODE PENGGANTI:**
```html
<img src="../assets/images/06-phinisi-deck.jpg" alt="GANTI_DENGAN_ALT_DESKRIPTIF_FOTO_ASLI" loading="eager" width="1440" height="810" data-i18n-alt="GANTI_DENGAN_ALT_DESKRIPTIF_FOTO_ASLI">
```
- **Yang boleh diubah:** nilai atribut `alt` (serta `src` bila mengganti nama file gambar). **Jangan ubah:** atribut `loading`, `width`, `height`, atau `data-i18n-alt` (kecuali ikut memperbarui teksnya di `assets/js/translations.js`).
- **Pemeriksaan:** Inspect elemen `<img>` di browser dan pastikan gambar tampil penuh tanpa ikon broken image serta `alt` menjelaskan objek foto secara akurat.

#### I. Structured Data (JSON-LD) — 08. Transportasi & Akomodasi
- **File:** `pages/transportasi.html`
- **Cari dengan Ctrl+F:** `application/ld+json`
- **Posisi pemasangan:** Di bagian paling bawah dalam `<head>`, sebelum `</head>`.

**KODE SAAT INI:**
```html
<script type="application/ld+json">
{
  "@context": "https://schema.org",
  "@type": "WebPage",
  "name": "Transportasi & Akomodasi — Rute Cerita",
  "url": "https://GANTI_DENGAN_DOMAIN_FINAL/pages/transportasi.html",
  "description": "Kenali armada kapal phinisi, kendaraan darat ber-AC, kelas kabin, serta opsi penginapan yang sesuai dengan setiap paket perjalanan.",
  "isPartOf": {
    "@type": "WebSite",
    "name": "Rute Cerita",
    "url": "https://GANTI_DENGAN_DOMAIN_FINAL/"
  }
}
  </script>
```

**KODE PENGGANTI:**
```html
<script type="application/ld+json">
{
  "@context": "https://schema.org",
  "@type": "WebPage",
  "name": "GANTI_DENGAN_JUDUL_HALAMAN_RESMI",
  "url": "https://DOMAINANDA.COM/pages/transportasi.html",
  "description": "GANTI_DENGAN_DESKRIPSI_RESMI_HALAMAN"
}
</script>
```
- **Catatan penting:** Pada `index.html` tipe schema adalah `TravelAgency` (isi nama legal, telepon, email, alamat asli Anda). Pada `pages/detail-paket.html` bertipe `TouristTrip`. Pada `pages/panduan.html` bertipe `FAQPage`. **Dilarang menambahkan** rating, review, atau `aggregateRating` fiktif.
- **Pemeriksaan:** Uji validitas JSON-LD menggunakan Google Rich Results Test / Schema Markup Validator setelah situs online.

#### J. Favicon — 08. Transportasi & Akomodasi
- **File:** `pages/transportasi.html`
- **Cari dengan Ctrl+F:** `rel="icon"`
- **Posisi pemasangan:** Di dalam `<head>`, di bawah Twitter Card.

**KODE SAAT INI:**
```html
<link rel="icon" type="image/svg+xml" href="../favicon.svg">
```

**KODE PENGGANTI (bila mengganti format ke PNG/ICO):**
```html
<link rel="icon" type="image/svg+xml" href="../favicon.svg">
```
- **Yang boleh diubah:** ganti isi file `favicon.svg` di root folder tanpa mengubah path HTML ini.
- **Pemeriksaan:** Muat ulang halaman dengan `Ctrl+Shift+R` dan pastikan ikon tab browser menampilkan logo bisnis Anda.

#### K. Breadcrumb & Tautan Internal — 08. Transportasi & Akomodasi
- **File:** `pages/transportasi.html`
- **Cari dengan Ctrl+F:** `class="breadcrumb"`
- **Posisi pemasangan:** Di bagian atas `<section class="page-hero">`.

**KODE SAAT INI:**
```html
<nav class="breadcrumb" aria-label="Breadcrumb">
      <a href="../index.html" data-i18n="common.home">Beranda</a>
      <span aria-hidden="true">/</span>
      <span aria-current="page" data-i18n="nav.transport">Transportasi</span>
    </nav>
```

**KODE PENGGANTI (hanya ubah jika nama file atau struktur berubah):**
```html
<nav class="breadcrumb" aria-label="Breadcrumb">
      <a href="../GANTI_NAMA_FILE_BERANDA_JIKA_BERUBAH.html" data-i18n="common.home">Beranda</a>
      <span aria-hidden="true">/</span>
      <span aria-current="page" data-i18n="nav.transport">Transportasi</span>
    </nav>
```
- **Yang tidak boleh diubah:** struktur `aria-label="Breadcrumb"` dan `aria-current="page"`.
- **Pemeriksaan:** Klik tautan **Beranda** pada breadcrumb dan pastikan kembali ke `index.html` tanpa error 404.
---

### Halaman 09. Paket Privat & Grup (`pages/privat-grup.html`)

#### A. Title Tag — 09. Paket Privat & Grup
- **File:** `pages/privat-grup.html`
- **Cari dengan Ctrl+F:** `<title>`
- **Posisi pemasangan:** Di dalam tag `<head>` baris atas.

**KODE SAAT INI:**
```html
<title>Paket Privat &amp; Grup Kustom — Rute Cerita</title>
```

**KODE PENGGANTI:**
```html
<title>GANTI_DENGAN_JUDUL_UNIK_PRIVAT-GRUP — GANTI_DENGAN_NAMA_BRAND</title>
```
- **Yang boleh diubah:** teks di antara `<title>` dan `</title>` (disarankan 30–60 karakter). **Jangan ubah:** penulisan tag pembuka/penutup. **Catatan bilingual:** perbarui juga key `seo.privat-grup.title` di `assets/js/translations.js` agar judul tetap cocok saat pengunjung mengganti bahasa.
- **Pemeriksaan:** Buka `pages/privat-grup.html` di browser, lihat teks tab browser, dan pastikan muncul tepat satu `<title>` di *View Page Source*.

#### B. Meta Description — 09. Paket Privat & Grup
- **File:** `pages/privat-grup.html`
- **Cari dengan Ctrl+F:** `name="description"`
- **Posisi pemasangan:** Di dalam `<head>`, tepat di bawah `<title>`.

**KODE SAAT INI:**
```html
<meta name="description" content="Rancang perjalanan privat keluarga, gathering perusahaan, atau trip komunitas dengan jadwal fleksibel dan formulir permintaan demo.">
```

**KODE PENGGANTI:**
```html
<meta name="description" content="GANTI_DENGAN_DESKRIPSI_UNIK_HALAMAN_PRIVAT-GRUP_120_SD_160_KARAKTER">
```
- **Yang boleh diubah:** hanya nilai atribut `content` (dan key `seo.privat-grup.desc` di `assets/js/translations.js`). **Jangan hapus:** atribut `name="description"`.
- **Pemeriksaan:** Pastikan nilai `content` unik untuk halaman ini dan tidak menyalin deskripsi halaman lain.

#### C. Canonical URL — 09. Paket Privat & Grup
- **File:** `pages/privat-grup.html`
- **Cari dengan Ctrl+F:** `rel="canonical"`
- **Posisi pemasangan:** Di dalam `<head>`, setelah meta robots.

**KODE SAAT INI:**
```html
<link rel="canonical" href="https://GANTI_DENGAN_DOMAIN_FINAL/pages/privat-grup.html">
```

**KODE PENGGANTI:**
```html
<link rel="canonical" href="https://DOMAINANDA.COM/pages/privat-grup.html">
```
- **Yang boleh diubah:** ganti `https://DOMAINANDA.COM` dengan domain HTTPS final Anda. **Jangan ubah:** atribut `rel="canonical"`.
- **Pemeriksaan:** Pastikan URL canonical dapat dibuka dan mengarah ke halaman ini sendiri (status HTTP 200).

#### D. Meta Robots — 09. Paket Privat & Grup
- **File:** `pages/privat-grup.html`
- **Cari dengan Ctrl+F:** `name="robots"`
- **Posisi pemasangan:** Di dalam `<head>`, tepat di bawah meta description.

**KODE SAAT INI:**
```html
<meta name="robots" content="index, follow">
```

**KODE PENGGANTI (pertahankan untuk produksi yang boleh diindeks):**
```html
<meta name="robots" content="index, follow">
```
- **Catatan:** Jangan ubah menjadi `noindex, nofollow` pada halaman publik kecuali memang ingin disembunyikan dari mesin pencari.
- **Pemeriksaan:** Cek *View Page Source* bahwa `content="index, follow"` terpasang pada halaman publik.

#### E. Open Graph — 09. Paket Privat & Grup
- **File:** `pages/privat-grup.html`
- **Cari dengan Ctrl+F:** `property="og:type"`
- **Posisi pemasangan:** Di dalam `<head>`, setelah canonical URL.

**KODE SAAT INI:**
```html
<meta property="og:type" content="website">
<meta property="og:site_name" content="Rute Cerita">
<meta property="og:title" content="Paket Privat &amp; Grup Kustom — Rute Cerita">
<meta property="og:description" content="Rancang perjalanan privat keluarga, gathering perusahaan, atau trip komunitas dengan jadwal fleksibel dan formulir permintaan demo.">
<meta property="og:url" content="https://GANTI_DENGAN_DOMAIN_FINAL/pages/privat-grup.html">
<meta property="og:image" content="https://GANTI_DENGAN_DOMAIN_FINAL/assets/images/18-og-rute-cerita.jpg">
<meta property="og:locale" content="id_ID">
<meta property="og:locale:alternate" content="en_US">
```

**KODE PENGGANTI:**
```html
<meta property="og:type" content="website">
<meta property="og:site_name" content="GANTI_DENGAN_NAMA_BRAND">
<meta property="og:title" content="GANTI_DENGAN_JUDUL_OG_PRIVAT-GRUP">
<meta property="og:description" content="GANTI_DENGAN_DESKRIPSI_OG_PRIVAT-GRUP">
<meta property="og:url" content="https://DOMAINANDA.COM/pages/privat-grup.html">
<meta property="og:image" content="https://DOMAINANDA.COM/assets/images/18-og-rute-cerita.jpg">
<meta property="og:locale" content="id_ID">
<meta property="og:locale:alternate" content="en_US">
```
- **Yang boleh diubah:** nilai `content` pada `og:site_name`, `og:title`, `og:description`, `og:url`, dan `og:image`. Pastikan URL `og:image` dapat diakses publik tanpa login. **Jangan hapus:** baris `og:type` atau `og:locale`.
- **Pemeriksaan:** Uji tautan halaman di alat debugger Open Graph (mis. Facebook Sharing Debugger) setelah online.

#### F. Twitter / X Card — 09. Paket Privat & Grup
- **File:** `pages/privat-grup.html`
- **Cari dengan Ctrl+F:** `name="twitter:card"`
- **Posisi pemasangan:** Di dalam `<head>`, tepat di bawah blok Open Graph.

**KODE SAAT INI:**
```html
<meta name="twitter:card" content="summary_large_image">
<meta name="twitter:title" content="Paket Privat &amp; Grup Kustom — Rute Cerita">
<meta name="twitter:description" content="Rancang perjalanan privat keluarga, gathering perusahaan, atau trip komunitas dengan jadwal fleksibel dan formulir permintaan demo.">
<meta name="twitter:image" content="https://GANTI_DENGAN_DOMAIN_FINAL/assets/images/18-og-rute-cerita.jpg">
```

**KODE PENGGANTI:**
```html
<meta name="twitter:card" content="summary_large_image">
<meta name="twitter:title" content="GANTI_DENGAN_JUDUL_TWITTER_PRIVAT-GRUP">
<meta name="twitter:description" content="GANTI_DENGAN_DESKRIPSI_TWITTER_PRIVAT-GRUP">
<meta name="twitter:image" content="https://DOMAINANDA.COM/assets/images/18-og-rute-cerita.jpg">
```
- **Yang boleh diubah:** nilai `content` pada `twitter:title`, `twitter:description`, dan `twitter:image`. **Jangan ubah:** `twitter:card="summary_large_image"` kecuali memakai gambar kecil.
- **Pemeriksaan:** Pastikan URL `twitter:image` mengarah ke file gambar 1200×630 valid di domain final.

#### G. Heading Utama (`<h1>`) — 09. Paket Privat & Grup
- **File:** `pages/privat-grup.html`
- **Cari dengan Ctrl+F:** `<h1`
- **Posisi pemasangan:** Di dalam `<main>` pada bagian hero halaman.

**KODE SAAT INI:**
```html
<h1 class="display-xl" style="max-width:24ch;" data-i18n="pg.title">Rute eksklusif dengan jadwal yang mengikuti ritme rombongan Anda.</h1>
```

**KODE PENGGANTI:**
```html
<h1 class="display-xl" style="max-width:24ch;" data-i18n="pg.title">GANTI_DENGAN_HEADING_UTAMA_PRIVAT-GRUP</h1>
```
- **Yang boleh diubah:** teks heading utama dan padanan terjemahannya di `assets/js/translations.js` sesuai atribut `data-i18n`. **Jangan ubah:** kelas CSS (`display-xl`) atau membuat lebih dari satu `<h1>` dalam satu halaman.
- **Pemeriksaan:** Pastikan hanya terdapat tepat **1 tag `<h1>`** di `pages/privat-grup.html` dan tampil terbaca di layar HP maupun desktop.

#### I. Structured Data (JSON-LD) — 09. Paket Privat & Grup
- **File:** `pages/privat-grup.html`
- **Cari dengan Ctrl+F:** `application/ld+json`
- **Posisi pemasangan:** Di bagian paling bawah dalam `<head>`, sebelum `</head>`.

**KODE SAAT INI:**
```html
<script type="application/ld+json">
{
  "@context": "https://schema.org",
  "@type": "WebPage",
  "name": "Paket Privat & Grup Kustom — Rute Cerita",
  "url": "https://GANTI_DENGAN_DOMAIN_FINAL/pages/privat-grup.html",
  "description": "Rancang perjalanan privat keluarga, gathering perusahaan, atau trip komunitas dengan jadwal fleksibel dan formulir permintaan demo.",
  "isPartOf": {
    "@type": "WebSite",
    "name": "Rute Cerita",
    "url": "https://GANTI_DENGAN_DOMAIN_FINAL/"
  }
}
  </script>
```

**KODE PENGGANTI:**
```html
<script type="application/ld+json">
{
  "@context": "https://schema.org",
  "@type": "WebPage",
  "name": "GANTI_DENGAN_JUDUL_HALAMAN_RESMI",
  "url": "https://DOMAINANDA.COM/pages/privat-grup.html",
  "description": "GANTI_DENGAN_DESKRIPSI_RESMI_HALAMAN"
}
</script>
```
- **Catatan penting:** Pada `index.html` tipe schema adalah `TravelAgency` (isi nama legal, telepon, email, alamat asli Anda). Pada `pages/detail-paket.html` bertipe `TouristTrip`. Pada `pages/panduan.html` bertipe `FAQPage`. **Dilarang menambahkan** rating, review, atau `aggregateRating` fiktif.
- **Pemeriksaan:** Uji validitas JSON-LD menggunakan Google Rich Results Test / Schema Markup Validator setelah situs online.

#### J. Favicon — 09. Paket Privat & Grup
- **File:** `pages/privat-grup.html`
- **Cari dengan Ctrl+F:** `rel="icon"`
- **Posisi pemasangan:** Di dalam `<head>`, di bawah Twitter Card.

**KODE SAAT INI:**
```html
<link rel="icon" type="image/svg+xml" href="../favicon.svg">
```

**KODE PENGGANTI (bila mengganti format ke PNG/ICO):**
```html
<link rel="icon" type="image/svg+xml" href="../favicon.svg">
```
- **Yang boleh diubah:** ganti isi file `favicon.svg` di root folder tanpa mengubah path HTML ini.
- **Pemeriksaan:** Muat ulang halaman dengan `Ctrl+Shift+R` dan pastikan ikon tab browser menampilkan logo bisnis Anda.

#### K. Breadcrumb & Tautan Internal — 09. Paket Privat & Grup
- **File:** `pages/privat-grup.html`
- **Cari dengan Ctrl+F:** `class="breadcrumb"`
- **Posisi pemasangan:** Di bagian atas `<section class="page-hero">`.

**KODE SAAT INI:**
```html
<nav class="breadcrumb" aria-label="Breadcrumb">
      <a href="../index.html" data-i18n="common.home">Beranda</a>
      <span aria-hidden="true">/</span>
      <span aria-current="page" data-i18n="nav.private">Privat &amp; Grup</span>
    </nav>
```

**KODE PENGGANTI (hanya ubah jika nama file atau struktur berubah):**
```html
<nav class="breadcrumb" aria-label="Breadcrumb">
      <a href="../GANTI_NAMA_FILE_BERANDA_JIKA_BERUBAH.html" data-i18n="common.home">Beranda</a>
      <span aria-hidden="true">/</span>
      <span aria-current="page" data-i18n="nav.private">Privat &amp; Grup</span>
    </nav>
```
- **Yang tidak boleh diubah:** struktur `aria-label="Breadcrumb"` dan `aria-current="page"`.
- **Pemeriksaan:** Klik tautan **Beranda** pada breadcrumb dan pastikan kembali ke `index.html` tanpa error 404.
---

### Halaman 10. Panduan Perjalanan (`pages/panduan.html`)

#### A. Title Tag — 10. Panduan Perjalanan
- **File:** `pages/panduan.html`
- **Cari dengan Ctrl+F:** `<title>`
- **Posisi pemasangan:** Di dalam tag `<head>` baris atas.

**KODE SAAT INI:**
```html
<title>Panduan Perjalanan &amp; FAQ — Rute Cerita</title>
```

**KODE PENGGANTI:**
```html
<title>GANTI_DENGAN_JUDUL_UNIK_PANDUAN — GANTI_DENGAN_NAMA_BRAND</title>
```
- **Yang boleh diubah:** teks di antara `<title>` dan `</title>` (disarankan 30–60 karakter). **Jangan ubah:** penulisan tag pembuka/penutup. **Catatan bilingual:** perbarui juga key `seo.panduan.title` di `assets/js/translations.js` agar judul tetap cocok saat pengunjung mengganti bahasa.
- **Pemeriksaan:** Buka `pages/panduan.html` di browser, lihat teks tab browser, dan pastikan muncul tepat satu `<title>` di *View Page Source*.

#### B. Meta Description — 10. Panduan Perjalanan
- **File:** `pages/panduan.html`
- **Cari dengan Ctrl+F:** `name="description"`
- **Posisi pemasangan:** Di dalam `<head>`, tepat di bawah `<title>`.

**KODE SAAT INI:**
```html
<meta name="description" content="Persiapan perlengkapan, daftar barang bawaan, informasi musim, etika konservasi, dan pertanyaan umum sebelum keberangkatan.">
```

**KODE PENGGANTI:**
```html
<meta name="description" content="GANTI_DENGAN_DESKRIPSI_UNIK_HALAMAN_PANDUAN_120_SD_160_KARAKTER">
```
- **Yang boleh diubah:** hanya nilai atribut `content` (dan key `seo.panduan.desc` di `assets/js/translations.js`). **Jangan hapus:** atribut `name="description"`.
- **Pemeriksaan:** Pastikan nilai `content` unik untuk halaman ini dan tidak menyalin deskripsi halaman lain.

#### C. Canonical URL — 10. Panduan Perjalanan
- **File:** `pages/panduan.html`
- **Cari dengan Ctrl+F:** `rel="canonical"`
- **Posisi pemasangan:** Di dalam `<head>`, setelah meta robots.

**KODE SAAT INI:**
```html
<link rel="canonical" href="https://GANTI_DENGAN_DOMAIN_FINAL/pages/panduan.html">
```

**KODE PENGGANTI:**
```html
<link rel="canonical" href="https://DOMAINANDA.COM/pages/panduan.html">
```
- **Yang boleh diubah:** ganti `https://DOMAINANDA.COM` dengan domain HTTPS final Anda. **Jangan ubah:** atribut `rel="canonical"`.
- **Pemeriksaan:** Pastikan URL canonical dapat dibuka dan mengarah ke halaman ini sendiri (status HTTP 200).

#### D. Meta Robots — 10. Panduan Perjalanan
- **File:** `pages/panduan.html`
- **Cari dengan Ctrl+F:** `name="robots"`
- **Posisi pemasangan:** Di dalam `<head>`, tepat di bawah meta description.

**KODE SAAT INI:**
```html
<meta name="robots" content="index, follow">
```

**KODE PENGGANTI (pertahankan untuk produksi yang boleh diindeks):**
```html
<meta name="robots" content="index, follow">
```
- **Catatan:** Jangan ubah menjadi `noindex, nofollow` pada halaman publik kecuali memang ingin disembunyikan dari mesin pencari.
- **Pemeriksaan:** Cek *View Page Source* bahwa `content="index, follow"` terpasang pada halaman publik.

#### E. Open Graph — 10. Panduan Perjalanan
- **File:** `pages/panduan.html`
- **Cari dengan Ctrl+F:** `property="og:type"`
- **Posisi pemasangan:** Di dalam `<head>`, setelah canonical URL.

**KODE SAAT INI:**
```html
<meta property="og:type" content="website">
<meta property="og:site_name" content="Rute Cerita">
<meta property="og:title" content="Panduan Perjalanan &amp; FAQ — Rute Cerita">
<meta property="og:description" content="Persiapan perlengkapan, daftar barang bawaan, informasi musim, etika konservasi, dan pertanyaan umum sebelum keberangkatan.">
<meta property="og:url" content="https://GANTI_DENGAN_DOMAIN_FINAL/pages/panduan.html">
<meta property="og:image" content="https://GANTI_DENGAN_DOMAIN_FINAL/assets/images/18-og-rute-cerita.jpg">
<meta property="og:locale" content="id_ID">
<meta property="og:locale:alternate" content="en_US">
```

**KODE PENGGANTI:**
```html
<meta property="og:type" content="website">
<meta property="og:site_name" content="GANTI_DENGAN_NAMA_BRAND">
<meta property="og:title" content="GANTI_DENGAN_JUDUL_OG_PANDUAN">
<meta property="og:description" content="GANTI_DENGAN_DESKRIPSI_OG_PANDUAN">
<meta property="og:url" content="https://DOMAINANDA.COM/pages/panduan.html">
<meta property="og:image" content="https://DOMAINANDA.COM/assets/images/18-og-rute-cerita.jpg">
<meta property="og:locale" content="id_ID">
<meta property="og:locale:alternate" content="en_US">
```
- **Yang boleh diubah:** nilai `content` pada `og:site_name`, `og:title`, `og:description`, `og:url`, dan `og:image`. Pastikan URL `og:image` dapat diakses publik tanpa login. **Jangan hapus:** baris `og:type` atau `og:locale`.
- **Pemeriksaan:** Uji tautan halaman di alat debugger Open Graph (mis. Facebook Sharing Debugger) setelah online.

#### F. Twitter / X Card — 10. Panduan Perjalanan
- **File:** `pages/panduan.html`
- **Cari dengan Ctrl+F:** `name="twitter:card"`
- **Posisi pemasangan:** Di dalam `<head>`, tepat di bawah blok Open Graph.

**KODE SAAT INI:**
```html
<meta name="twitter:card" content="summary_large_image">
<meta name="twitter:title" content="Panduan Perjalanan &amp; FAQ — Rute Cerita">
<meta name="twitter:description" content="Persiapan perlengkapan, daftar barang bawaan, informasi musim, etika konservasi, dan pertanyaan umum sebelum keberangkatan.">
<meta name="twitter:image" content="https://GANTI_DENGAN_DOMAIN_FINAL/assets/images/18-og-rute-cerita.jpg">
```

**KODE PENGGANTI:**
```html
<meta name="twitter:card" content="summary_large_image">
<meta name="twitter:title" content="GANTI_DENGAN_JUDUL_TWITTER_PANDUAN">
<meta name="twitter:description" content="GANTI_DENGAN_DESKRIPSI_TWITTER_PANDUAN">
<meta name="twitter:image" content="https://DOMAINANDA.COM/assets/images/18-og-rute-cerita.jpg">
```
- **Yang boleh diubah:** nilai `content` pada `twitter:title`, `twitter:description`, dan `twitter:image`. **Jangan ubah:** `twitter:card="summary_large_image"` kecuali memakai gambar kecil.
- **Pemeriksaan:** Pastikan URL `twitter:image` mengarah ke file gambar 1200×630 valid di domain final.

#### G. Heading Utama (`<h1>`) — 10. Panduan Perjalanan
- **File:** `pages/panduan.html`
- **Cari dengan Ctrl+F:** `<h1`
- **Posisi pemasangan:** Di dalam `<main>` pada bagian hero halaman.

**KODE SAAT INI:**
```html
<h1 class="display-xl" style="max-width:24ch;" data-i18n="guide.title">Persiapan sederhana agar perjalanan berlangsung tenang dan aman.</h1>
```

**KODE PENGGANTI:**
```html
<h1 class="display-xl" style="max-width:24ch;" data-i18n="guide.title">GANTI_DENGAN_HEADING_UTAMA_PANDUAN</h1>
```
- **Yang boleh diubah:** teks heading utama dan padanan terjemahannya di `assets/js/translations.js` sesuai atribut `data-i18n`. **Jangan ubah:** kelas CSS (`display-xl`) atau membuat lebih dari satu `<h1>` dalam satu halaman.
- **Pemeriksaan:** Pastikan hanya terdapat tepat **1 tag `<h1>`** di `pages/panduan.html` dan tampil terbaca di layar HP maupun desktop.

#### I. Structured Data (JSON-LD) — 10. Panduan Perjalanan
- **File:** `pages/panduan.html`
- **Cari dengan Ctrl+F:** `application/ld+json`
- **Posisi pemasangan:** Di bagian paling bawah dalam `<head>`, sebelum `</head>`.

**KODE SAAT INI:**
```html
<script type="application/ld+json">
{
  "@context": "https://schema.org",
  "@type": "FAQPage",
  "mainEntity": [
    {
      "@type": "Question",
      "name": "Apakah anak-anak dan lansia bisa ikut?",
      "acceptedAnswer": {
        "@type": "Answer",
        "text": "Bisa untuk rute tertentu seperti Ubud atau pelayaran privat santai. Tim kami akan menyesuaikan durasi berjalan dan tangga sesuai kondisi peserta."
      }
    },
    {
      "@type": "Question",
      "name": "Apakah tersedia opsi makanan vegetarian atau bebas alergi?",
      "acceptedAnswer": {
        "@type": "Answer",
        "text": "Tersedia jika diinformasikan paling lambat 7 hari sebelum keberangkatan agar dapur kapal atau penginapan dapat menyiapkan bahan."
      }
    },
    {
      "@type": "Question",
      "name": "Bagaimana jika terjadi cuaca buruk atau ombak tinggi?",
      "acceptedAnswer": {
        "@type": "Answer",
        "text": "Keselamatan menjadi prioritas. Rute laut dapat dialihkan ke titik berlindung yang disetujui otoritas pelabuhan setempat."
      }
    }
  ]
}
  </script>
```

**KODE PENGGANTI:**
```html
<script type="application/ld+json">
{
  "@context": "https://schema.org",
  "@type": "WebPage",
  "name": "GANTI_DENGAN_JUDUL_HALAMAN_RESMI",
  "url": "https://DOMAINANDA.COM/pages/panduan.html",
  "description": "GANTI_DENGAN_DESKRIPSI_RESMI_HALAMAN"
}
</script>
```
- **Catatan penting:** Pada `index.html` tipe schema adalah `TravelAgency` (isi nama legal, telepon, email, alamat asli Anda). Pada `pages/detail-paket.html` bertipe `TouristTrip`. Pada `pages/panduan.html` bertipe `FAQPage`. **Dilarang menambahkan** rating, review, atau `aggregateRating` fiktif.
- **Pemeriksaan:** Uji validitas JSON-LD menggunakan Google Rich Results Test / Schema Markup Validator setelah situs online.

#### J. Favicon — 10. Panduan Perjalanan
- **File:** `pages/panduan.html`
- **Cari dengan Ctrl+F:** `rel="icon"`
- **Posisi pemasangan:** Di dalam `<head>`, di bawah Twitter Card.

**KODE SAAT INI:**
```html
<link rel="icon" type="image/svg+xml" href="../favicon.svg">
```

**KODE PENGGANTI (bila mengganti format ke PNG/ICO):**
```html
<link rel="icon" type="image/svg+xml" href="../favicon.svg">
```
- **Yang boleh diubah:** ganti isi file `favicon.svg` di root folder tanpa mengubah path HTML ini.
- **Pemeriksaan:** Muat ulang halaman dengan `Ctrl+Shift+R` dan pastikan ikon tab browser menampilkan logo bisnis Anda.

#### K. Breadcrumb & Tautan Internal — 10. Panduan Perjalanan
- **File:** `pages/panduan.html`
- **Cari dengan Ctrl+F:** `class="breadcrumb"`
- **Posisi pemasangan:** Di bagian atas `<section class="page-hero">`.

**KODE SAAT INI:**
```html
<nav class="breadcrumb" aria-label="Breadcrumb">
      <a href="../index.html" data-i18n="common.home">Beranda</a>
      <span aria-hidden="true">/</span>
      <span aria-current="page" data-i18n="nav.guide">Panduan</span>
    </nav>
```

**KODE PENGGANTI (hanya ubah jika nama file atau struktur berubah):**
```html
<nav class="breadcrumb" aria-label="Breadcrumb">
      <a href="../GANTI_NAMA_FILE_BERANDA_JIKA_BERUBAH.html" data-i18n="common.home">Beranda</a>
      <span aria-hidden="true">/</span>
      <span aria-current="page" data-i18n="nav.guide">Panduan</span>
    </nav>
```
- **Yang tidak boleh diubah:** struktur `aria-label="Breadcrumb"` dan `aria-current="page"`.
- **Pemeriksaan:** Klik tautan **Beranda** pada breadcrumb dan pastikan kembali ke `index.html` tanpa error 404.
---

### Halaman 11. Galeri Perjalanan (`pages/galeri.html`)

#### A. Title Tag — 11. Galeri Perjalanan
- **File:** `pages/galeri.html`
- **Cari dengan Ctrl+F:** `<title>`
- **Posisi pemasangan:** Di dalam tag `<head>` baris atas.

**KODE SAAT INI:**
```html
<title>Galeri Perjalanan (18 Foto) — Rute Cerita</title>
```

**KODE PENGGANTI:**
```html
<title>GANTI_DENGAN_JUDUL_UNIK_GALERI — GANTI_DENGAN_NAMA_BRAND</title>
```
- **Yang boleh diubah:** teks di antara `<title>` dan `</title>` (disarankan 30–60 karakter). **Jangan ubah:** penulisan tag pembuka/penutup. **Catatan bilingual:** perbarui juga key `seo.galeri.title` di `assets/js/translations.js` agar judul tetap cocok saat pengunjung mengganti bahasa.
- **Pemeriksaan:** Buka `pages/galeri.html` di browser, lihat teks tab browser, dan pastikan muncul tepat satu `<title>` di *View Page Source*.

#### B. Meta Description — 11. Galeri Perjalanan
- **File:** `pages/galeri.html`
- **Cari dengan Ctrl+F:** `name="description"`
- **Posisi pemasangan:** Di dalam `<head>`, tepat di bawah `<title>`.

**KODE SAAT INI:**
```html
<meta name="description" content="Dokumentasi visual 18 foto destinasi, aktivitas bahari, lanskap gunung, serta armada phinisi Rute Cerita dengan lightbox interaktif.">
```

**KODE PENGGANTI:**
```html
<meta name="description" content="GANTI_DENGAN_DESKRIPSI_UNIK_HALAMAN_GALERI_120_SD_160_KARAKTER">
```
- **Yang boleh diubah:** hanya nilai atribut `content` (dan key `seo.galeri.desc` di `assets/js/translations.js`). **Jangan hapus:** atribut `name="description"`.
- **Pemeriksaan:** Pastikan nilai `content` unik untuk halaman ini dan tidak menyalin deskripsi halaman lain.

#### C. Canonical URL — 11. Galeri Perjalanan
- **File:** `pages/galeri.html`
- **Cari dengan Ctrl+F:** `rel="canonical"`
- **Posisi pemasangan:** Di dalam `<head>`, setelah meta robots.

**KODE SAAT INI:**
```html
<link rel="canonical" href="https://GANTI_DENGAN_DOMAIN_FINAL/pages/galeri.html">
```

**KODE PENGGANTI:**
```html
<link rel="canonical" href="https://DOMAINANDA.COM/pages/galeri.html">
```
- **Yang boleh diubah:** ganti `https://DOMAINANDA.COM` dengan domain HTTPS final Anda. **Jangan ubah:** atribut `rel="canonical"`.
- **Pemeriksaan:** Pastikan URL canonical dapat dibuka dan mengarah ke halaman ini sendiri (status HTTP 200).

#### D. Meta Robots — 11. Galeri Perjalanan
- **File:** `pages/galeri.html`
- **Cari dengan Ctrl+F:** `name="robots"`
- **Posisi pemasangan:** Di dalam `<head>`, tepat di bawah meta description.

**KODE SAAT INI:**
```html
<meta name="robots" content="index, follow">
```

**KODE PENGGANTI (pertahankan untuk produksi yang boleh diindeks):**
```html
<meta name="robots" content="index, follow">
```
- **Catatan:** Jangan ubah menjadi `noindex, nofollow` pada halaman publik kecuali memang ingin disembunyikan dari mesin pencari.
- **Pemeriksaan:** Cek *View Page Source* bahwa `content="index, follow"` terpasang pada halaman publik.

#### E. Open Graph — 11. Galeri Perjalanan
- **File:** `pages/galeri.html`
- **Cari dengan Ctrl+F:** `property="og:type"`
- **Posisi pemasangan:** Di dalam `<head>`, setelah canonical URL.

**KODE SAAT INI:**
```html
<meta property="og:type" content="website">
<meta property="og:site_name" content="Rute Cerita">
<meta property="og:title" content="Galeri Perjalanan (18 Foto) — Rute Cerita">
<meta property="og:description" content="Dokumentasi visual 18 foto destinasi, aktivitas bahari, lanskap gunung, serta armada phinisi Rute Cerita dengan lightbox interaktif.">
<meta property="og:url" content="https://GANTI_DENGAN_DOMAIN_FINAL/pages/galeri.html">
<meta property="og:image" content="https://GANTI_DENGAN_DOMAIN_FINAL/assets/images/18-og-rute-cerita.jpg">
<meta property="og:locale" content="id_ID">
<meta property="og:locale:alternate" content="en_US">
```

**KODE PENGGANTI:**
```html
<meta property="og:type" content="website">
<meta property="og:site_name" content="GANTI_DENGAN_NAMA_BRAND">
<meta property="og:title" content="GANTI_DENGAN_JUDUL_OG_GALERI">
<meta property="og:description" content="GANTI_DENGAN_DESKRIPSI_OG_GALERI">
<meta property="og:url" content="https://DOMAINANDA.COM/pages/galeri.html">
<meta property="og:image" content="https://DOMAINANDA.COM/assets/images/18-og-rute-cerita.jpg">
<meta property="og:locale" content="id_ID">
<meta property="og:locale:alternate" content="en_US">
```
- **Yang boleh diubah:** nilai `content` pada `og:site_name`, `og:title`, `og:description`, `og:url`, dan `og:image`. Pastikan URL `og:image` dapat diakses publik tanpa login. **Jangan hapus:** baris `og:type` atau `og:locale`.
- **Pemeriksaan:** Uji tautan halaman di alat debugger Open Graph (mis. Facebook Sharing Debugger) setelah online.

#### F. Twitter / X Card — 11. Galeri Perjalanan
- **File:** `pages/galeri.html`
- **Cari dengan Ctrl+F:** `name="twitter:card"`
- **Posisi pemasangan:** Di dalam `<head>`, tepat di bawah blok Open Graph.

**KODE SAAT INI:**
```html
<meta name="twitter:card" content="summary_large_image">
<meta name="twitter:title" content="Galeri Perjalanan (18 Foto) — Rute Cerita">
<meta name="twitter:description" content="Dokumentasi visual 18 foto destinasi, aktivitas bahari, lanskap gunung, serta armada phinisi Rute Cerita dengan lightbox interaktif.">
<meta name="twitter:image" content="https://GANTI_DENGAN_DOMAIN_FINAL/assets/images/18-og-rute-cerita.jpg">
```

**KODE PENGGANTI:**
```html
<meta name="twitter:card" content="summary_large_image">
<meta name="twitter:title" content="GANTI_DENGAN_JUDUL_TWITTER_GALERI">
<meta name="twitter:description" content="GANTI_DENGAN_DESKRIPSI_TWITTER_GALERI">
<meta name="twitter:image" content="https://DOMAINANDA.COM/assets/images/18-og-rute-cerita.jpg">
```
- **Yang boleh diubah:** nilai `content` pada `twitter:title`, `twitter:description`, dan `twitter:image`. **Jangan ubah:** `twitter:card="summary_large_image"` kecuali memakai gambar kecil.
- **Pemeriksaan:** Pastikan URL `twitter:image` mengarah ke file gambar 1200×630 valid di domain final.

#### G. Heading Utama (`<h1>`) — 11. Galeri Perjalanan
- **File:** `pages/galeri.html`
- **Cari dengan Ctrl+F:** `<h1`
- **Posisi pemasangan:** Di dalam `<main>` pada bagian hero halaman.

**KODE SAAT INI:**
```html
<h1 class="display-xl" style="max-width:24ch;" data-i18n="gal.title">18 dokumentasi visual destinasi, aktivitas, dan armada.</h1>
```

**KODE PENGGANTI:**
```html
<h1 class="display-xl" style="max-width:24ch;" data-i18n="gal.title">GANTI_DENGAN_HEADING_UTAMA_GALERI</h1>
```
- **Yang boleh diubah:** teks heading utama dan padanan terjemahannya di `assets/js/translations.js` sesuai atribut `data-i18n`. **Jangan ubah:** kelas CSS (`display-xl`) atau membuat lebih dari satu `<h1>` dalam satu halaman.
- **Pemeriksaan:** Pastikan hanya terdapat tepat **1 tag `<h1>`** di `pages/galeri.html` dan tampil terbaca di layar HP maupun desktop.

#### H. Gambar Utama & Alt Text — 11. Galeri Perjalanan
- **File:** `pages/galeri.html`
- **Cari dengan Ctrl+F:** `loading="eager"`
- **Posisi pemasangan:** Di dalam `<main>` pada hero atau kartu visual utama.

**KODE SAAT INI:**
```html
<img src="../assets/images/01-raja-ampat-hero.jpg" alt="Laguna Karst Raja Ampat" loading="eager" width="1200" height="800" data-i18n-alt="gal.c1">
```

**KODE PENGGANTI:**
```html
<img src="../assets/images/01-raja-ampat-hero.jpg" alt="GANTI_DENGAN_ALT_DESKRIPTIF_FOTO_ASLI" loading="eager" width="1200" height="800" data-i18n-alt="GANTI_DENGAN_ALT_DESKRIPTIF_FOTO_ASLI">
```
- **Yang boleh diubah:** nilai atribut `alt` (serta `src` bila mengganti nama file gambar). **Jangan ubah:** atribut `loading`, `width`, `height`, atau `data-i18n-alt` (kecuali ikut memperbarui teksnya di `assets/js/translations.js`).
- **Pemeriksaan:** Inspect elemen `<img>` di browser dan pastikan gambar tampil penuh tanpa ikon broken image serta `alt` menjelaskan objek foto secara akurat.

#### I. Structured Data (JSON-LD) — 11. Galeri Perjalanan
- **File:** `pages/galeri.html`
- **Cari dengan Ctrl+F:** `application/ld+json`
- **Posisi pemasangan:** Di bagian paling bawah dalam `<head>`, sebelum `</head>`.

**KODE SAAT INI:**
```html
<script type="application/ld+json">
{
  "@context": "https://schema.org",
  "@type": "WebPage",
  "name": "Galeri Perjalanan (18 Foto) — Rute Cerita",
  "url": "https://GANTI_DENGAN_DOMAIN_FINAL/pages/galeri.html",
  "description": "Dokumentasi visual 18 foto destinasi, aktivitas bahari, lanskap gunung, serta armada phinisi Rute Cerita dengan lightbox interaktif.",
  "isPartOf": {
    "@type": "WebSite",
    "name": "Rute Cerita",
    "url": "https://GANTI_DENGAN_DOMAIN_FINAL/"
  }
}
  </script>
```

**KODE PENGGANTI:**
```html
<script type="application/ld+json">
{
  "@context": "https://schema.org",
  "@type": "WebPage",
  "name": "GANTI_DENGAN_JUDUL_HALAMAN_RESMI",
  "url": "https://DOMAINANDA.COM/pages/galeri.html",
  "description": "GANTI_DENGAN_DESKRIPSI_RESMI_HALAMAN"
}
</script>
```
- **Catatan penting:** Pada `index.html` tipe schema adalah `TravelAgency` (isi nama legal, telepon, email, alamat asli Anda). Pada `pages/detail-paket.html` bertipe `TouristTrip`. Pada `pages/panduan.html` bertipe `FAQPage`. **Dilarang menambahkan** rating, review, atau `aggregateRating` fiktif.
- **Pemeriksaan:** Uji validitas JSON-LD menggunakan Google Rich Results Test / Schema Markup Validator setelah situs online.

#### J. Favicon — 11. Galeri Perjalanan
- **File:** `pages/galeri.html`
- **Cari dengan Ctrl+F:** `rel="icon"`
- **Posisi pemasangan:** Di dalam `<head>`, di bawah Twitter Card.

**KODE SAAT INI:**
```html
<link rel="icon" type="image/svg+xml" href="../favicon.svg">
```

**KODE PENGGANTI (bila mengganti format ke PNG/ICO):**
```html
<link rel="icon" type="image/svg+xml" href="../favicon.svg">
```
- **Yang boleh diubah:** ganti isi file `favicon.svg` di root folder tanpa mengubah path HTML ini.
- **Pemeriksaan:** Muat ulang halaman dengan `Ctrl+Shift+R` dan pastikan ikon tab browser menampilkan logo bisnis Anda.

#### K. Breadcrumb & Tautan Internal — 11. Galeri Perjalanan
- **File:** `pages/galeri.html`
- **Cari dengan Ctrl+F:** `class="breadcrumb"`
- **Posisi pemasangan:** Di bagian atas `<section class="page-hero">`.

**KODE SAAT INI:**
```html
<nav class="breadcrumb" aria-label="Breadcrumb">
      <a href="../index.html" data-i18n="common.home">Beranda</a>
      <span aria-hidden="true">/</span>
      <span aria-current="page" data-i18n="nav.gallery">Galeri</span>
    </nav>
```

**KODE PENGGANTI (hanya ubah jika nama file atau struktur berubah):**
```html
<nav class="breadcrumb" aria-label="Breadcrumb">
      <a href="../GANTI_NAMA_FILE_BERANDA_JIKA_BERUBAH.html" data-i18n="common.home">Beranda</a>
      <span aria-hidden="true">/</span>
      <span aria-current="page" data-i18n="nav.gallery">Galeri</span>
    </nav>
```
- **Yang tidak boleh diubah:** struktur `aria-label="Breadcrumb"` dan `aria-current="page"`.
- **Pemeriksaan:** Klik tautan **Beranda** pada breadcrumb dan pastikan kembali ke `index.html` tanpa error 404.
---

### Halaman 12. Testimoni Wisatawan (`pages/testimoni.html`)

#### A. Title Tag — 12. Testimoni Wisatawan
- **File:** `pages/testimoni.html`
- **Cari dengan Ctrl+F:** `<title>`
- **Posisi pemasangan:** Di dalam tag `<head>` baris atas.

**KODE SAAT INI:**
```html
<title>Testimoni Wisatawan — Rute Cerita</title>
```

**KODE PENGGANTI:**
```html
<title>GANTI_DENGAN_JUDUL_UNIK_TESTIMONI — GANTI_DENGAN_NAMA_BRAND</title>
```
- **Yang boleh diubah:** teks di antara `<title>` dan `</title>` (disarankan 30–60 karakter). **Jangan ubah:** penulisan tag pembuka/penutup. **Catatan bilingual:** perbarui juga key `seo.testimoni.title` di `assets/js/translations.js` agar judul tetap cocok saat pengunjung mengganti bahasa.
- **Pemeriksaan:** Buka `pages/testimoni.html` di browser, lihat teks tab browser, dan pastikan muncul tepat satu `<title>` di *View Page Source*.

#### B. Meta Description — 12. Testimoni Wisatawan
- **File:** `pages/testimoni.html`
- **Cari dengan Ctrl+F:** `name="description"`
- **Posisi pemasangan:** Di dalam `<head>`, tepat di bawah `<title>`.

**KODE SAAT INI:**
```html
<meta name="description" content="Kumpulan cerita dan ulasan ilustrasi demo dari wisatawan yang merencanakan rute perjalanan bersama Rute Cerita.">
```

**KODE PENGGANTI:**
```html
<meta name="description" content="GANTI_DENGAN_DESKRIPSI_UNIK_HALAMAN_TESTIMONI_120_SD_160_KARAKTER">
```
- **Yang boleh diubah:** hanya nilai atribut `content` (dan key `seo.testimoni.desc` di `assets/js/translations.js`). **Jangan hapus:** atribut `name="description"`.
- **Pemeriksaan:** Pastikan nilai `content` unik untuk halaman ini dan tidak menyalin deskripsi halaman lain.

#### C. Canonical URL — 12. Testimoni Wisatawan
- **File:** `pages/testimoni.html`
- **Cari dengan Ctrl+F:** `rel="canonical"`
- **Posisi pemasangan:** Di dalam `<head>`, setelah meta robots.

**KODE SAAT INI:**
```html
<link rel="canonical" href="https://GANTI_DENGAN_DOMAIN_FINAL/pages/testimoni.html">
```

**KODE PENGGANTI:**
```html
<link rel="canonical" href="https://DOMAINANDA.COM/pages/testimoni.html">
```
- **Yang boleh diubah:** ganti `https://DOMAINANDA.COM` dengan domain HTTPS final Anda. **Jangan ubah:** atribut `rel="canonical"`.
- **Pemeriksaan:** Pastikan URL canonical dapat dibuka dan mengarah ke halaman ini sendiri (status HTTP 200).

#### D. Meta Robots — 12. Testimoni Wisatawan
- **File:** `pages/testimoni.html`
- **Cari dengan Ctrl+F:** `name="robots"`
- **Posisi pemasangan:** Di dalam `<head>`, tepat di bawah meta description.

**KODE SAAT INI:**
```html
<meta name="robots" content="index, follow">
```

**KODE PENGGANTI (pertahankan untuk produksi yang boleh diindeks):**
```html
<meta name="robots" content="index, follow">
```
- **Catatan:** Jangan ubah menjadi `noindex, nofollow` pada halaman publik kecuali memang ingin disembunyikan dari mesin pencari.
- **Pemeriksaan:** Cek *View Page Source* bahwa `content="index, follow"` terpasang pada halaman publik.

#### E. Open Graph — 12. Testimoni Wisatawan
- **File:** `pages/testimoni.html`
- **Cari dengan Ctrl+F:** `property="og:type"`
- **Posisi pemasangan:** Di dalam `<head>`, setelah canonical URL.

**KODE SAAT INI:**
```html
<meta property="og:type" content="website">
<meta property="og:site_name" content="Rute Cerita">
<meta property="og:title" content="Testimoni Wisatawan — Rute Cerita">
<meta property="og:description" content="Kumpulan cerita dan ulasan ilustrasi demo dari wisatawan yang merencanakan rute perjalanan bersama Rute Cerita.">
<meta property="og:url" content="https://GANTI_DENGAN_DOMAIN_FINAL/pages/testimoni.html">
<meta property="og:image" content="https://GANTI_DENGAN_DOMAIN_FINAL/assets/images/18-og-rute-cerita.jpg">
<meta property="og:locale" content="id_ID">
<meta property="og:locale:alternate" content="en_US">
```

**KODE PENGGANTI:**
```html
<meta property="og:type" content="website">
<meta property="og:site_name" content="GANTI_DENGAN_NAMA_BRAND">
<meta property="og:title" content="GANTI_DENGAN_JUDUL_OG_TESTIMONI">
<meta property="og:description" content="GANTI_DENGAN_DESKRIPSI_OG_TESTIMONI">
<meta property="og:url" content="https://DOMAINANDA.COM/pages/testimoni.html">
<meta property="og:image" content="https://DOMAINANDA.COM/assets/images/18-og-rute-cerita.jpg">
<meta property="og:locale" content="id_ID">
<meta property="og:locale:alternate" content="en_US">
```
- **Yang boleh diubah:** nilai `content` pada `og:site_name`, `og:title`, `og:description`, `og:url`, dan `og:image`. Pastikan URL `og:image` dapat diakses publik tanpa login. **Jangan hapus:** baris `og:type` atau `og:locale`.
- **Pemeriksaan:** Uji tautan halaman di alat debugger Open Graph (mis. Facebook Sharing Debugger) setelah online.

#### F. Twitter / X Card — 12. Testimoni Wisatawan
- **File:** `pages/testimoni.html`
- **Cari dengan Ctrl+F:** `name="twitter:card"`
- **Posisi pemasangan:** Di dalam `<head>`, tepat di bawah blok Open Graph.

**KODE SAAT INI:**
```html
<meta name="twitter:card" content="summary_large_image">
<meta name="twitter:title" content="Testimoni Wisatawan — Rute Cerita">
<meta name="twitter:description" content="Kumpulan cerita dan ulasan ilustrasi demo dari wisatawan yang merencanakan rute perjalanan bersama Rute Cerita.">
<meta name="twitter:image" content="https://GANTI_DENGAN_DOMAIN_FINAL/assets/images/18-og-rute-cerita.jpg">
```

**KODE PENGGANTI:**
```html
<meta name="twitter:card" content="summary_large_image">
<meta name="twitter:title" content="GANTI_DENGAN_JUDUL_TWITTER_TESTIMONI">
<meta name="twitter:description" content="GANTI_DENGAN_DESKRIPSI_TWITTER_TESTIMONI">
<meta name="twitter:image" content="https://DOMAINANDA.COM/assets/images/18-og-rute-cerita.jpg">
```
- **Yang boleh diubah:** nilai `content` pada `twitter:title`, `twitter:description`, dan `twitter:image`. **Jangan ubah:** `twitter:card="summary_large_image"` kecuali memakai gambar kecil.
- **Pemeriksaan:** Pastikan URL `twitter:image` mengarah ke file gambar 1200×630 valid di domain final.

#### G. Heading Utama (`<h1>`) — 12. Testimoni Wisatawan
- **File:** `pages/testimoni.html`
- **Cari dengan Ctrl+F:** `<h1`
- **Posisi pemasangan:** Di dalam `<main>` pada bagian hero halaman.

**KODE SAAT INI:**
```html
<h1 class="display-xl" style="max-width:24ch;" data-i18n="test.title">Catatan pengalaman dari peserta perjalanan (ilustrasi demo).</h1>
```

**KODE PENGGANTI:**
```html
<h1 class="display-xl" style="max-width:24ch;" data-i18n="test.title">GANTI_DENGAN_HEADING_UTAMA_TESTIMONI</h1>
```
- **Yang boleh diubah:** teks heading utama dan padanan terjemahannya di `assets/js/translations.js` sesuai atribut `data-i18n`. **Jangan ubah:** kelas CSS (`display-xl`) atau membuat lebih dari satu `<h1>` dalam satu halaman.
- **Pemeriksaan:** Pastikan hanya terdapat tepat **1 tag `<h1>`** di `pages/testimoni.html` dan tampil terbaca di layar HP maupun desktop.

#### I. Structured Data (JSON-LD) — 12. Testimoni Wisatawan
- **File:** `pages/testimoni.html`
- **Cari dengan Ctrl+F:** `application/ld+json`
- **Posisi pemasangan:** Di bagian paling bawah dalam `<head>`, sebelum `</head>`.

**KODE SAAT INI:**
```html
<script type="application/ld+json">
{
  "@context": "https://schema.org",
  "@type": "WebPage",
  "name": "Testimoni Wisatawan — Rute Cerita",
  "url": "https://GANTI_DENGAN_DOMAIN_FINAL/pages/testimoni.html",
  "description": "Kumpulan cerita dan ulasan ilustrasi demo dari wisatawan yang merencanakan rute perjalanan bersama Rute Cerita.",
  "isPartOf": {
    "@type": "WebSite",
    "name": "Rute Cerita",
    "url": "https://GANTI_DENGAN_DOMAIN_FINAL/"
  }
}
  </script>
```

**KODE PENGGANTI:**
```html
<script type="application/ld+json">
{
  "@context": "https://schema.org",
  "@type": "WebPage",
  "name": "GANTI_DENGAN_JUDUL_HALAMAN_RESMI",
  "url": "https://DOMAINANDA.COM/pages/testimoni.html",
  "description": "GANTI_DENGAN_DESKRIPSI_RESMI_HALAMAN"
}
</script>
```
- **Catatan penting:** Pada `index.html` tipe schema adalah `TravelAgency` (isi nama legal, telepon, email, alamat asli Anda). Pada `pages/detail-paket.html` bertipe `TouristTrip`. Pada `pages/panduan.html` bertipe `FAQPage`. **Dilarang menambahkan** rating, review, atau `aggregateRating` fiktif.
- **Pemeriksaan:** Uji validitas JSON-LD menggunakan Google Rich Results Test / Schema Markup Validator setelah situs online.

#### J. Favicon — 12. Testimoni Wisatawan
- **File:** `pages/testimoni.html`
- **Cari dengan Ctrl+F:** `rel="icon"`
- **Posisi pemasangan:** Di dalam `<head>`, di bawah Twitter Card.

**KODE SAAT INI:**
```html
<link rel="icon" type="image/svg+xml" href="../favicon.svg">
```

**KODE PENGGANTI (bila mengganti format ke PNG/ICO):**
```html
<link rel="icon" type="image/svg+xml" href="../favicon.svg">
```
- **Yang boleh diubah:** ganti isi file `favicon.svg` di root folder tanpa mengubah path HTML ini.
- **Pemeriksaan:** Muat ulang halaman dengan `Ctrl+Shift+R` dan pastikan ikon tab browser menampilkan logo bisnis Anda.

#### K. Breadcrumb & Tautan Internal — 12. Testimoni Wisatawan
- **File:** `pages/testimoni.html`
- **Cari dengan Ctrl+F:** `class="breadcrumb"`
- **Posisi pemasangan:** Di bagian atas `<section class="page-hero">`.

**KODE SAAT INI:**
```html
<nav class="breadcrumb" aria-label="Breadcrumb">
      <a href="../index.html" data-i18n="common.home">Beranda</a>
      <span aria-hidden="true">/</span>
      <span aria-current="page" data-i18n="nav.testimonials">Testimoni</span>
    </nav>
```

**KODE PENGGANTI (hanya ubah jika nama file atau struktur berubah):**
```html
<nav class="breadcrumb" aria-label="Breadcrumb">
      <a href="../GANTI_NAMA_FILE_BERANDA_JIKA_BERUBAH.html" data-i18n="common.home">Beranda</a>
      <span aria-hidden="true">/</span>
      <span aria-current="page" data-i18n="nav.testimonials">Testimoni</span>
    </nav>
```
- **Yang tidak boleh diubah:** struktur `aria-label="Breadcrumb"` dan `aria-current="page"`.
- **Pemeriksaan:** Klik tautan **Beranda** pada breadcrumb dan pastikan kembali ke `index.html` tanpa error 404.


---

## 7. Technical SEO (`sitemap.xml` & `robots.txt`)

- **File:** `sitemap.xml`
- **Cari dengan Ctrl+F:** `GANTI_DENGAN_DOMAIN_FINAL`
- **Cara mengganti:** Lakukan *Find & Replace* `https://GANTI_DENGAN_DOMAIN_FINAL` menjadi `https://DOMAINANDA.COM` di dalam `sitemap.xml` dan `robots.txt`.
- **Pemeriksaan:** Setelah online, buka `https://DOMAINANDA.COM/sitemap.xml` dan `https://DOMAINANDA.COM/robots.txt` lalu daftarkan di **Google Search Console** (status saat ini: belum terhubung).

## 8. Analytics & Tracking
- **Status:** **TIDAK DIGUNAKAN** pada demo ini (tidak ada ID GA4, GTM, atau Meta Pixel palsu yang ditanamkan). Bila pelanggan menginginkan tracking, pasang script resmi di `<head>` seluruh 12 file HTML setelah mendapatkan persetujuan pemilik dan kebijakan privasi yang sesuai.

## 9. Formulir & Backend
- **Status:** **DEMO FRONTEND (BELUM TERKIRIM KE SERVER)**. Formulir di `pages/privat-grup.html` memvalidasi input sisi klien dan menyusun tautan WhatsApp otomatis. Untuk pengiriman email/database otomatis, integrasikan dengan Formspree, EmailJS, atau backend khusus di luar paket statis ini.

## 10. Keamanan, Domain & Hosting
- Aktifkan HTTPS/SSL di penyedia hosting Anda dan arahkan HTTP ke HTTPS.
- Jangan menaruh password, API key, atau kredensial rahasia di file HTML/JS frontend.
- Paket ini mencakup estimasi hosting gratis 3 bulan (sesuai dukungan penyedia) dan **belum termasuk domain `.com`**.
