# Panduan Penggantian Website — Kamar Kawan (D068)

Dokumen ini memandu pemilik website dan tim **VEBBEWEB** mengganti seluruh data demo menjadi data bisnis asli secara tepat sesuai struktur file aktual di dalam `KAMAR_KAWAN_WEBSITE/`.

## 1. Ringkasan Item Utama (Format Status & Lokasi Aktual)

| Item / Bagian | Status | Data yang Harus Disiapkan | Lokasi File Aktual | Cara Mengganti / Mengonfigurasi | Cara Memeriksa Hasil |
| --- | --- | --- | --- | --- | --- |
| Nama Brand & Wordmark | WAJIB DIGANTI | Nama kos resmi | `index.html`, `pages/*.html` (10 file), `assets/js/translations.js` | Ganti teks `Kamar Kawan` & `<span class="brand-wordmark">`. | Buka setiap halaman, cek header, title tab, dan footer. |
| Logo Monogram & Favicon | OPSIONAL | File SVG/PNG logo resmi | `favicon.svg` & inline `<svg>` di header/footer 10 HTML | Ganti `favicon.svg` dan markup SVG inline dengan logo final. | Cek ikon tab browser & header desktop/mobile. |
| Warna & Font | OPSIONAL | Kode warna hex & font brand | `assets/css/style.css` (`:root`), tag Google Fonts di `<head>` | Ubah variabel `--cream`, `--clay`, `--teal`, `--ink`. | Periksa kontras teks di desktop & HP. |
| Nomor WhatsApp & Telepon | WAJIB DIGANTI | Nomor aktif format `628...` | `assets/js/utils.js` (`DEMO_WA_PHONE`), 10 file HTML (`wa.me/6281390806868`, `tel:+6281390806868`) | Ganti semua kemunculan nomor demo dengan nomor resmi. | Klik tombol floating WhatsApp, link footer, dan tombol kalkulator. |
| Alamat, Jam Survei & Email | WAJIB DIGANTI | Alamat lengkap, jam buka, email | `assets/js/translations.js`, footer 10 HTML, JSON-LD `index.html` | Perbarui nilai ID dan EN di `translations.js` serta HTML statis. | Pastikan ID & EN menampilkan alamat dan jam resmi yang sama. |
| Peta Google Maps | WAJIB DIGANTI | URL embed Google Maps lokasi asli | `pages/lokasi-lingkungan.html` (`iframe.map-frame`) | Salin URL `src` dari fitur Bagikan -> Sematkan Peta di Google Maps. | Buka halaman Lokasi dan pastikan pin peta akurat. |
| Tarif Kamar, Diskon & Deposit | WAJIB DIGANTI | Tarif bulanan, deposit, diskon periode | `assets/js/translations.js`, `assets/js/utils.js` (`estimateRentCost`), `pages/harga-sewa.html`, `pages/tipe-kamar.html`, `pages/detail-kamar.html` | Sesuaikan angka tampilan & nilai `<option value="...">`. | Uji kalkulator 1, 6, dan 12 bulan. |
| Status Ketersediaan Unit | WAJIB DIGANTI | Daftar nomor unit & status aktual | `pages/ketersediaan.html` | Edit baris `<tr>` tabel sesuai unit kosong/terisi terbaru. | Filter status `Semua`, `Tersedia`, `Segera Kosong`. |
| Foto Hunian (6 Aset) | WAJIB DIGANTI | Foto asli kamar, kamar mandi, dapur, fasad, parkir | `assets/images/*.jpg` (6 file) | Timpa file dengan nama sama atau ubah atribut `src` di HTML. | Buka `pages/galeri.html` & beranda, pastikan semua foto tampil. |
| Kamus Bilingual ID / EN | WAJIB DIGANTI | Teks final Indonesia & Inggris | `assets/js/translations.js` | Edit pasangan nilai kunci `id` dan `en` secara seimbang. | Uji tombol `ID / EN` di setiap halaman. |
| Google Search Console / GA4 | BUTUH PIHAK KETIGA | Kode verifikasi / Measurement ID | Tidak dipasang pada kode demo ini | Tambahkan di `<head>` semua halaman setelah akun dibuat. | Cek verifikasi di panel Google. |
| Backend Booking / Pembayaran | TIDAK DIGUNAKAN | — | Tidak termasuk dalam paket statis ini | — | — |

## 2. Daftar Lengkap 6 Aset Foto & Rekomendasi Penggantian

| File Aktual | Fungsi / Penempatan | Rasio Disarankan |
| --- | --- | --- |
| `assets/images/kamar-hero-facade.jpg` | Hero Beranda, `og:image`, Galeri | `16:9` (landscape) |
| `assets/images/kamar-suite-interior.jpg` | Inset Hero, Kartu Deluxe, Detail Kamar, Galeri | `4:3` (landscape) |
| `assets/images/kamar-compact-studio.jpg` | Kartu Standar, Detail Kamar, Tentang, Galeri | `4:3` (landscape) |
| `assets/images/kamar-bathroom-clean.jpg` | Kartu Studio, Inset Konsep, Detail Kamar, Galeri | `3:4` (portrait) |
| `assets/images/kamar-shared-kitchen.jpg` | Split Konsep Beranda, Fasilitas, Galeri | `4:3` (landscape) |
| `assets/images/kamar-courtyard-parking.jpg` | Lokasi Beranda, Fasilitas, Galeri | `4:3` (landscape) |

> Catatan lisensi: Seluruh 6 file foto di atas adalah aset visual demo untuk portofolio. Sebelum publikasi komersial pelanggan, ganti dengan foto asli properti milik pelanggan agar akurat dan bebas sengketa.

## 3. Panduan Penggantian SEO Aktual Per Halaman (A–K)

Seluruh blok **KODE SAAT INI** di bawah ini diambil langsung dari file HTML final hasil pembuatan. Gunakan `Ctrl+F` untuk menemukan baris yang sama persis.


---

### File: `index.html`

**A. Title Tag — `index.html`**  
Cari dengan `Ctrl+F`: `<title>`

KODE SAAT INI:
```html
<title>Kamar Kawan — Rumah Kos Minimalis & Nyaman di Yogyakarta</title>
```

KODE PENGGANTI:
```html
<title>GANTI_DENGAN_JUDUL_UNIK_HALAMAN — GANTI_NAMA_BRAND</title>
```
Yang diubah: teks di antara `<title>` dan `</title>` (jangan hapus tag). Perbarui juga kunci `meta.*.title` terkait di `assets/js/translations.js` agar sinkron saat pengguna beralih bahasa.  
Pemeriksaan: buka halaman di browser dan pastikan teks tab berubah sesuai judul baru.

**B. Meta Description — `index.html`**  
Cari dengan `Ctrl+F`: `name="description"`

KODE SAAT INI:
```html
<meta name="description" content="Kamar Kawan adalah rumah kos modern bergaya arsitektural di Pogung Baru, Sleman, Yogyakarta. Kamar mandi dalam, dapur bersama, parkir luas, dan suasana tenang." />
```

KODE PENGGANTI:
```html
<meta name="description" content="GANTI_DENGAN_DESKRIPSI_UNIK_HALAMAN_140_160_KARAKTER" />
```
Yang diubah: hanya nilai atribut `content`. Perbarui juga kunci `meta.*.desc` di `assets/js/translations.js`.  
Pemeriksaan: lihat source halaman (`Ctrl+U`) dan pastikan deskripsi baru muncul satu kali.

**C. Canonical URL — `index.html`**  
Cari dengan `Ctrl+F`: `rel="canonical"`

KODE SAAT INI:
```html
<link rel="canonical" href="https://kamarkawan.example/" />
```

KODE PENGGANTI:
```html
<link rel="canonical" href="https://GANTI_DENGAN_DOMAIN_FINAL/" />
```
Yang diubah: ganti `https://kamarkawan.example` dengan domain resmi ber-HTTPS Anda.  
Pemeriksaan: pastikan URL canonical dapat dibuka di browser tanpa error 404 atau redirect ganda.

**D. Meta Robots — `index.html`**  
Cari dengan `Ctrl+F`: `name="robots"`

KODE SAAT INI:
```html
<meta name="robots" content="index, follow" />
```

KODE PENGGANTI:
```html
<meta name="robots" content="index, follow" />
```
Yang diubah: biarkan `index, follow` agar halaman dapat diindeks mesin pencari. Gunakan `noindex, nofollow` hanya bila halaman bersifat privat/draft.  
Pemeriksaan: cek `<head>` tidak memuat `noindex` secara tidak sengaja saat website siap rilis.

**E. Open Graph Metadata — `index.html`**  
Cari dengan `Ctrl+F`: `property="og:type"`

KODE SAAT INI:
```html
<meta property="og:type" content="website" />
<meta property="og:locale" content="id_ID" />
<meta property="og:site_name" content="Kamar Kawan" />
<meta property="og:title" content="Kamar Kawan — Rumah Kos Minimalis & Nyaman di Yogyakarta" />
<meta property="og:description" content="Kamar Kawan adalah rumah kos modern bergaya arsitektural di Pogung Baru, Sleman, Yogyakarta. Kamar mandi dalam, dapur bersama, parkir luas, dan suasana tenang." />
<meta property="og:url" content="https://kamarkawan.example/" />
<meta property="og:image" content="https://kamarkawan.example/assets/images/kamar-hero-facade.jpg" />
```

KODE PENGGANTI:
```html
<meta property="og:type" content="website" />
<meta property="og:locale" content="id_ID" />
<meta property="og:site_name" content="GANTI_NAMA_BRAND" />
<meta property="og:title" content="Kamar Kawan — Rumah Kos Minimalis & Nyaman di Yogyakarta" />
<meta property="og:description" content="Kamar Kawan adalah rumah kos modern bergaya arsitektural di Pogung Baru, Sleman, Yogyakarta. Kamar mandi dalam, dapur bersama, parkir luas, dan suasana tenang." />
<meta property="og:url" content="https://GANTI_DENGAN_DOMAIN_FINAL/" />
<meta property="og:image" content="https://GANTI_DENGAN_DOMAIN_FINAL/assets/images/kamar-hero-facade.jpg" />
```
Yang diubah: `og:site_name`, `og:title`, `og:description`, `og:url`, dan `og:image` (gunakan gambar pratinjau publik berukuran sekitar `1200×630` px).  
Pemeriksaan: uji tautan menggunakan debugger pratinjau media sosial setelah website online.

**F. Twitter/X Card — `index.html`**  
Cari dengan `Ctrl+F`: `name="twitter:card"`

KODE SAAT INI:
```html
<meta name="twitter:card" content="summary_large_image" />
<meta name="twitter:title" content="Kamar Kawan — Rumah Kos Minimalis & Nyaman di Yogyakarta" />
<meta name="twitter:description" content="Kamar Kawan adalah rumah kos modern bergaya arsitektural di Pogung Baru, Sleman, Yogyakarta. Kamar mandi dalam, dapur bersama, parkir luas, dan suasana tenang." />
<meta name="twitter:image" content="https://kamarkawan.example/assets/images/kamar-hero-facade.jpg" />
```

KODE PENGGANTI:
```html
<meta name="twitter:card" content="summary_large_image" />
<meta name="twitter:title" content="Kamar Kawan — Rumah Kos Minimalis & Nyaman di Yogyakarta" />
<meta name="twitter:description" content="Kamar Kawan adalah rumah kos modern bergaya arsitektural di Pogung Baru, Sleman, Yogyakarta. Kamar mandi dalam, dapur bersama, parkir luas, dan suasana tenang." />
<meta name="twitter:image" content="https://GANTI_DENGAN_DOMAIN_FINAL/assets/images/kamar-hero-facade.jpg" />
```
Yang diubah: `twitter:title`, `twitter:description`, dan `twitter:image`. Pertahankan `summary_large_image`.  
Pemeriksaan: pastikan URL `twitter:image` dapat diakses publik tanpa login.

**G. Heading Utama (`<h1>`) — `index.html`**  
Cari dengan `Ctrl+F`: `<h1`

KODE SAAT INI:
```html
<h1 data-i18n-html="home.h1">Hunian kos yang tenang untuk <span>fokus &amp; istirahat.</span></h1>
```

KODE PENGGANTI:
```html
<h1 data-i18n-html="home.h1">GANTI_DENGAN_JUDUL_UTAMA_HALAMAN</h1>
```
Yang diubah: teks di dalam `<h1>` dan kunci `home.h1` di `assets/js/translations.js` (versi ID dan EN). Pastikan hanya ada satu `<h1>` per halaman.  
Pemeriksaan: inspect element dan pastikan tag `<h1>` tetap berjumlah tepat 1.

**H. Gambar dan Alt Text (contoh utama) — `index.html`**  
Cari dengan `Ctrl+F`: `<img src=`

KODE SAAT INI:
```html
<img src="./assets/images/kamar-hero-facade.jpg" alt="Fasad depan rumah kos Kamar Kawan dengan roster tanah liat dan gerbang baja deep teal" />
```

KODE PENGGANTI:
```html
<img src="./assets/images/kamar-hero-facade.jpg" alt="GANTI_DENGAN_DESKRIPSI_FOTO_YANG_AKURAT" />
```
Yang diubah: hanya nilai atribut `alt` (dan `src` jika nama file foto baru berbeda). Pertahankan `loading="lazy"` bila ada.  
Pemeriksaan: buka halaman dan pastikan gambar tampil tajam serta teks `alt` deskriptif.

**I. Structured Data / JSON-LD — `index.html`**  
Cari dengan `Ctrl+F`: `application/ld+json`

KODE SAAT INI:
```html
<script type="application/ld+json">
{
  "@context": "https://schema.org",
  "@type": "LodgingBusiness",
  "name": "Kamar Kawan",
  "description": "Rumah kos modern bergaya arsitektural di Pogung Baru, Sleman, Yogyakarta (data demo).",
  "url": "https://kamarkawan.example/",
  "telephone": "+6281390806868",
  "email": "halo@kamarkawan.example",
  "image": "https://kamarkawan.example/assets/images/kamar-hero-facade.jpg",
  "address": {
    "@type": "PostalAddress",
    "streetAddress": "Jl. Pogung Baru Blok C-14, Sinduadi, Mlati",
    "addressLocality": "Sleman",
    "addressRegion": "DI Yogyakarta",
    "postalCode": "55284",
    "addressCountry": "ID"
  },
  "openingHours": "Mo-Su 08:30-19:30"
}
  </script>
```

KODE PENGGANTI:
```html
<script type="application/ld+json">
{
  "@context": "https://schema.org",
  "@type": "LodgingBusiness",
  "name": "GANTI_NAMA_BRAND",
  "description": "Rumah kos modern bergaya arsitektural di Pogung Baru, Sleman, Yogyakarta (data demo).",
  "url": "https://GANTI_DENGAN_DOMAIN_FINAL/",
  "telephone": "GANTI_NOMOR_TELEPON_BISNIS",
  "email": "GANTI_EMAIL_BISNIS",
  "image": "https://GANTI_DENGAN_DOMAIN_FINAL/assets/images/kamar-hero-facade.jpg",
  "address": {
    "@type": "PostalAddress",
    "streetAddress": "GANTI_ALAMAT_RESMI",
    "addressLocality": "Sleman",
    "addressRegion": "DI Yogyakarta",
    "postalCode": "55284",
    "addressCountry": "ID"
  },
  "openingHours": "Mo-Su 08:30-19:30"
}
  </script>
```
Yang diubah: `name`, `description`, `url`, `telephone`, `email`, `image`, `address`, dan `openingHours` sesuai fakta bisnis sebenarnya. Jangan menambah rating/review palsu.  
Pemeriksaan: validasi dengan Rich Results Test atau Schema Markup Validator setelah online.

**J. Favicon — `index.html`**  
Cari dengan `Ctrl+F`: `rel="icon"`

KODE SAAT INI:
```html
<link rel="icon" type="image/svg+xml" href="./favicon.svg" />
```

KODE PENGGANTI:
```html
<link rel="icon" type="image/svg+xml" href="./favicon.svg" />
```
Yang diubah: ganti isi file `favicon.svg` di root proyek (atau ubah nilai `href` jika mengganti ke `.png` / `.ico`).  
Pemeriksaan: segarkan keras browser (`Ctrl+Shift+R`) dan cek ikon tab.

**K. Breadcrumb & Tautan Internal — `index.html`**: Beranda tidak memakai breadcrumb; periksa tautan menu utama di `<header>` dan `<footer>` bila nama file di `pages/` diubah.


---

### File: `pages/aturan-penghuni.html`

**A. Title Tag — `pages/aturan-penghuni.html`**  
Cari dengan `Ctrl+F`: `<title>`

KODE SAAT INI:
```html
<title>Aturan Penghuni & FAQ — Kamar Kawan</title>
```

KODE PENGGANTI:
```html
<title>GANTI_DENGAN_JUDUL_UNIK_HALAMAN — GANTI_NAMA_BRAND</title>
```
Yang diubah: teks di antara `<title>` dan `</title>` (jangan hapus tag). Perbarui juga kunci `meta.*.title` terkait di `assets/js/translations.js` agar sinkron saat pengguna beralih bahasa.  
Pemeriksaan: buka halaman di browser dan pastikan teks tab berubah sesuai judul baru.

**B. Meta Description — `pages/aturan-penghuni.html`**  
Cari dengan `Ctrl+F`: `name="description"`

KODE SAAT INI:
```html
<meta name="description" content="Tata tertib jam bertamu, jam tenang, kebersihan, keamanan, pembayaran, dan jawaban pertanyaan umum seputar Kamar Kawan." />
```

KODE PENGGANTI:
```html
<meta name="description" content="GANTI_DENGAN_DESKRIPSI_UNIK_HALAMAN_140_160_KARAKTER" />
```
Yang diubah: hanya nilai atribut `content`. Perbarui juga kunci `meta.*.desc` di `assets/js/translations.js`.  
Pemeriksaan: lihat source halaman (`Ctrl+U`) dan pastikan deskripsi baru muncul satu kali.

**C. Canonical URL — `pages/aturan-penghuni.html`**  
Cari dengan `Ctrl+F`: `rel="canonical"`

KODE SAAT INI:
```html
<link rel="canonical" href="https://kamarkawan.example/pages/aturan-penghuni.html" />
```

KODE PENGGANTI:
```html
<link rel="canonical" href="https://GANTI_DENGAN_DOMAIN_FINAL/pages/aturan-penghuni.html" />
```
Yang diubah: ganti `https://kamarkawan.example` dengan domain resmi ber-HTTPS Anda.  
Pemeriksaan: pastikan URL canonical dapat dibuka di browser tanpa error 404 atau redirect ganda.

**D. Meta Robots — `pages/aturan-penghuni.html`**  
Cari dengan `Ctrl+F`: `name="robots"`

KODE SAAT INI:
```html
<meta name="robots" content="index, follow" />
```

KODE PENGGANTI:
```html
<meta name="robots" content="index, follow" />
```
Yang diubah: biarkan `index, follow` agar halaman dapat diindeks mesin pencari. Gunakan `noindex, nofollow` hanya bila halaman bersifat privat/draft.  
Pemeriksaan: cek `<head>` tidak memuat `noindex` secara tidak sengaja saat website siap rilis.

**E. Open Graph Metadata — `pages/aturan-penghuni.html`**  
Cari dengan `Ctrl+F`: `property="og:type"`

KODE SAAT INI:
```html
<meta property="og:type" content="website" />
<meta property="og:locale" content="id_ID" />
<meta property="og:site_name" content="Kamar Kawan" />
<meta property="og:title" content="Aturan Penghuni & FAQ — Kamar Kawan" />
<meta property="og:description" content="Tata tertib jam bertamu, jam tenang, kebersihan, keamanan, pembayaran, dan jawaban pertanyaan umum seputar Kamar Kawan." />
<meta property="og:url" content="https://kamarkawan.example/pages/aturan-penghuni.html" />
<meta property="og:image" content="https://kamarkawan.example/assets/images/kamar-hero-facade.jpg" />
```

KODE PENGGANTI:
```html
<meta property="og:type" content="website" />
<meta property="og:locale" content="id_ID" />
<meta property="og:site_name" content="GANTI_NAMA_BRAND" />
<meta property="og:title" content="Aturan Penghuni & FAQ — Kamar Kawan" />
<meta property="og:description" content="Tata tertib jam bertamu, jam tenang, kebersihan, keamanan, pembayaran, dan jawaban pertanyaan umum seputar Kamar Kawan." />
<meta property="og:url" content="https://GANTI_DENGAN_DOMAIN_FINAL/pages/aturan-penghuni.html" />
<meta property="og:image" content="https://GANTI_DENGAN_DOMAIN_FINAL/assets/images/kamar-hero-facade.jpg" />
```
Yang diubah: `og:site_name`, `og:title`, `og:description`, `og:url`, dan `og:image` (gunakan gambar pratinjau publik berukuran sekitar `1200×630` px).  
Pemeriksaan: uji tautan menggunakan debugger pratinjau media sosial setelah website online.

**F. Twitter/X Card — `pages/aturan-penghuni.html`**  
Cari dengan `Ctrl+F`: `name="twitter:card"`

KODE SAAT INI:
```html
<meta name="twitter:card" content="summary_large_image" />
<meta name="twitter:title" content="Aturan Penghuni & FAQ — Kamar Kawan" />
<meta name="twitter:description" content="Tata tertib jam bertamu, jam tenang, kebersihan, keamanan, pembayaran, dan jawaban pertanyaan umum seputar Kamar Kawan." />
<meta name="twitter:image" content="https://kamarkawan.example/assets/images/kamar-hero-facade.jpg" />
```

KODE PENGGANTI:
```html
<meta name="twitter:card" content="summary_large_image" />
<meta name="twitter:title" content="Aturan Penghuni & FAQ — Kamar Kawan" />
<meta name="twitter:description" content="Tata tertib jam bertamu, jam tenang, kebersihan, keamanan, pembayaran, dan jawaban pertanyaan umum seputar Kamar Kawan." />
<meta name="twitter:image" content="https://GANTI_DENGAN_DOMAIN_FINAL/assets/images/kamar-hero-facade.jpg" />
```
Yang diubah: `twitter:title`, `twitter:description`, dan `twitter:image`. Pertahankan `summary_large_image`.  
Pemeriksaan: pastikan URL `twitter:image` dapat diakses publik tanpa login.

**G. Heading Utama (`<h1>`) — `pages/aturan-penghuni.html`**  
Cari dengan `Ctrl+F`: `<h1`

KODE SAAT INI:
```html
<h1 data-i18n-html="rules.h1">Kesepakatan bersama untuk <span>kenyamanan semua.</span></h1>
```

KODE PENGGANTI:
```html
<h1 data-i18n-html="rules.h1">GANTI_DENGAN_JUDUL_UTAMA_HALAMAN</h1>
```
Yang diubah: teks di dalam `<h1>` dan kunci `rules.h1` di `assets/js/translations.js` (versi ID dan EN). Pastikan hanya ada satu `<h1>` per halaman.  
Pemeriksaan: inspect element dan pastikan tag `<h1>` tetap berjumlah tepat 1.

**H. Gambar dan Alt Text — `pages/aturan-penghuni.html`**: TIDAK DIGUNAKAN (halaman ini tidak memuat tag `<img>` konten utama; hanya logo SVG inline).

**I. Structured Data / JSON-LD — `pages/aturan-penghuni.html`**: TIDAK DIGUNAKAN (schema `LodgingBusiness` terpusat di `index.html`).

**J. Favicon — `pages/aturan-penghuni.html`**  
Cari dengan `Ctrl+F`: `rel="icon"`

KODE SAAT INI:
```html
<link rel="icon" type="image/svg+xml" href="../favicon.svg" />
```

KODE PENGGANTI:
```html
<link rel="icon" type="image/svg+xml" href="../favicon.svg" />
```
Yang diubah: ganti isi file `favicon.svg` di root proyek (atau ubah nilai `href` jika mengganti ke `.png` / `.ico`).  
Pemeriksaan: segarkan keras browser (`Ctrl+Shift+R`) dan cek ikon tab.

**K. Breadcrumb & Tautan Internal — `pages/aturan-penghuni.html`**  
Cari dengan `Ctrl+F`: `class="breadcrumb"`

KODE SAAT INI:
```html
<nav class="breadcrumb" aria-label="Breadcrumb">
          <a href="../index.html" data-i18n="crumb.home">Beranda</a>
          <span aria-hidden="true">/</span>
          <span data-i18n="nav.rules">Aturan Penghuni</span>
        </nav>
```

KODE PENGGANTI:
```html
<nav class="breadcrumb" aria-label="Breadcrumb">
          <a href="../index.html" data-i18n="crumb.home">Beranda</a>
          <span aria-hidden="true">/</span>
          <span data-i18n="nav.rules">Aturan Penghuni</span>
        </nav>
```
Yang diubah: jika Anda mengganti nama file halaman di folder `pages/`, perbarui seluruh tautan `href` di header, drawer mobile, footer, breadcrumb, dan `sitemap.xml`.  
Pemeriksaan: klik tautan Beranda pada breadcrumb untuk memastikan rute kembali tepat.


---

### File: `pages/detail-kamar.html`

**A. Title Tag — `pages/detail-kamar.html`**  
Cari dengan `Ctrl+F`: `<title>`

KODE SAAT INI:
```html
<title>Detail Kamar — Kamar Kawan</title>
```

KODE PENGGANTI:
```html
<title>GANTI_DENGAN_JUDUL_UNIK_HALAMAN — GANTI_NAMA_BRAND</title>
```
Yang diubah: teks di antara `<title>` dan `</title>` (jangan hapus tag). Perbarui juga kunci `meta.*.title` terkait di `assets/js/translations.js` agar sinkron saat pengguna beralih bahasa.  
Pemeriksaan: buka halaman di browser dan pastikan teks tab berubah sesuai judul baru.

**B. Meta Description — `pages/detail-kamar.html`**  
Cari dengan `Ctrl+F`: `name="description"`

KODE SAAT INI:
```html
<meta name="description" content="Rincian lengkap fasilitas dalam kamar, ukuran, tarif sewa, deposit jaminan, dan status konfirmasi manual Kamar Kawan." />
```

KODE PENGGANTI:
```html
<meta name="description" content="GANTI_DENGAN_DESKRIPSI_UNIK_HALAMAN_140_160_KARAKTER" />
```
Yang diubah: hanya nilai atribut `content`. Perbarui juga kunci `meta.*.desc` di `assets/js/translations.js`.  
Pemeriksaan: lihat source halaman (`Ctrl+U`) dan pastikan deskripsi baru muncul satu kali.

**C. Canonical URL — `pages/detail-kamar.html`**  
Cari dengan `Ctrl+F`: `rel="canonical"`

KODE SAAT INI:
```html
<link rel="canonical" href="https://kamarkawan.example/pages/detail-kamar.html" />
```

KODE PENGGANTI:
```html
<link rel="canonical" href="https://GANTI_DENGAN_DOMAIN_FINAL/pages/detail-kamar.html" />
```
Yang diubah: ganti `https://kamarkawan.example` dengan domain resmi ber-HTTPS Anda.  
Pemeriksaan: pastikan URL canonical dapat dibuka di browser tanpa error 404 atau redirect ganda.

**D. Meta Robots — `pages/detail-kamar.html`**  
Cari dengan `Ctrl+F`: `name="robots"`

KODE SAAT INI:
```html
<meta name="robots" content="index, follow" />
```

KODE PENGGANTI:
```html
<meta name="robots" content="index, follow" />
```
Yang diubah: biarkan `index, follow` agar halaman dapat diindeks mesin pencari. Gunakan `noindex, nofollow` hanya bila halaman bersifat privat/draft.  
Pemeriksaan: cek `<head>` tidak memuat `noindex` secara tidak sengaja saat website siap rilis.

**E. Open Graph Metadata — `pages/detail-kamar.html`**  
Cari dengan `Ctrl+F`: `property="og:type"`

KODE SAAT INI:
```html
<meta property="og:type" content="website" />
<meta property="og:locale" content="id_ID" />
<meta property="og:site_name" content="Kamar Kawan" />
<meta property="og:title" content="Detail Kamar — Kamar Kawan" />
<meta property="og:description" content="Rincian lengkap fasilitas dalam kamar, ukuran, tarif sewa, deposit jaminan, dan status konfirmasi manual Kamar Kawan." />
<meta property="og:url" content="https://kamarkawan.example/pages/detail-kamar.html" />
<meta property="og:image" content="https://kamarkawan.example/assets/images/kamar-hero-facade.jpg" />
```

KODE PENGGANTI:
```html
<meta property="og:type" content="website" />
<meta property="og:locale" content="id_ID" />
<meta property="og:site_name" content="GANTI_NAMA_BRAND" />
<meta property="og:title" content="Detail Kamar — Kamar Kawan" />
<meta property="og:description" content="Rincian lengkap fasilitas dalam kamar, ukuran, tarif sewa, deposit jaminan, dan status konfirmasi manual Kamar Kawan." />
<meta property="og:url" content="https://GANTI_DENGAN_DOMAIN_FINAL/pages/detail-kamar.html" />
<meta property="og:image" content="https://GANTI_DENGAN_DOMAIN_FINAL/assets/images/kamar-hero-facade.jpg" />
```
Yang diubah: `og:site_name`, `og:title`, `og:description`, `og:url`, dan `og:image` (gunakan gambar pratinjau publik berukuran sekitar `1200×630` px).  
Pemeriksaan: uji tautan menggunakan debugger pratinjau media sosial setelah website online.

**F. Twitter/X Card — `pages/detail-kamar.html`**  
Cari dengan `Ctrl+F`: `name="twitter:card"`

KODE SAAT INI:
```html
<meta name="twitter:card" content="summary_large_image" />
<meta name="twitter:title" content="Detail Kamar — Kamar Kawan" />
<meta name="twitter:description" content="Rincian lengkap fasilitas dalam kamar, ukuran, tarif sewa, deposit jaminan, dan status konfirmasi manual Kamar Kawan." />
<meta name="twitter:image" content="https://kamarkawan.example/assets/images/kamar-hero-facade.jpg" />
```

KODE PENGGANTI:
```html
<meta name="twitter:card" content="summary_large_image" />
<meta name="twitter:title" content="Detail Kamar — Kamar Kawan" />
<meta name="twitter:description" content="Rincian lengkap fasilitas dalam kamar, ukuran, tarif sewa, deposit jaminan, dan status konfirmasi manual Kamar Kawan." />
<meta name="twitter:image" content="https://GANTI_DENGAN_DOMAIN_FINAL/assets/images/kamar-hero-facade.jpg" />
```
Yang diubah: `twitter:title`, `twitter:description`, dan `twitter:image`. Pertahankan `summary_large_image`.  
Pemeriksaan: pastikan URL `twitter:image` dapat diakses publik tanpa login.

**G. Heading Utama (`<h1>`) — `pages/detail-kamar.html`**  
Cari dengan `Ctrl+F`: `<h1`

KODE SAAT INI:
```html
<h1 data-i18n-html="detail.h1">Spesifikasi lengkap <span>tiap unit hunian.</span></h1>
```

KODE PENGGANTI:
```html
<h1 data-i18n-html="detail.h1">GANTI_DENGAN_JUDUL_UTAMA_HALAMAN</h1>
```
Yang diubah: teks di dalam `<h1>` dan kunci `detail.h1` di `assets/js/translations.js` (versi ID dan EN). Pastikan hanya ada satu `<h1>` per halaman.  
Pemeriksaan: inspect element dan pastikan tag `<h1>` tetap berjumlah tepat 1.

**H. Gambar dan Alt Text (contoh utama) — `pages/detail-kamar.html`**  
Cari dengan `Ctrl+F`: `<img src=`

KODE SAAT INI:
```html
<img src="../assets/images/kamar-suite-interior.jpg" alt="Kamar Deluxe Kamar Kawan" />
```

KODE PENGGANTI:
```html
<img src="../assets/images/kamar-suite-interior.jpg" alt="GANTI_DENGAN_DESKRIPSI_FOTO_YANG_AKURAT" />
```
Yang diubah: hanya nilai atribut `alt` (dan `src` jika nama file foto baru berbeda). Pertahankan `loading="lazy"` bila ada.  
Pemeriksaan: buka halaman dan pastikan gambar tampil tajam serta teks `alt` deskriptif.

**I. Structured Data / JSON-LD — `pages/detail-kamar.html`**: TIDAK DIGUNAKAN (schema `LodgingBusiness` terpusat di `index.html`).

**J. Favicon — `pages/detail-kamar.html`**  
Cari dengan `Ctrl+F`: `rel="icon"`

KODE SAAT INI:
```html
<link rel="icon" type="image/svg+xml" href="../favicon.svg" />
```

KODE PENGGANTI:
```html
<link rel="icon" type="image/svg+xml" href="../favicon.svg" />
```
Yang diubah: ganti isi file `favicon.svg` di root proyek (atau ubah nilai `href` jika mengganti ke `.png` / `.ico`).  
Pemeriksaan: segarkan keras browser (`Ctrl+Shift+R`) dan cek ikon tab.

**K. Breadcrumb & Tautan Internal — `pages/detail-kamar.html`**  
Cari dengan `Ctrl+F`: `class="breadcrumb"`

KODE SAAT INI:
```html
<nav class="breadcrumb" aria-label="Breadcrumb">
          <a href="../index.html" data-i18n="crumb.home">Beranda</a>
          <span aria-hidden="true">/</span>
          <span data-i18n="nav.roomDetail">Detail Kamar</span>
        </nav>
```

KODE PENGGANTI:
```html
<nav class="breadcrumb" aria-label="Breadcrumb">
          <a href="../index.html" data-i18n="crumb.home">Beranda</a>
          <span aria-hidden="true">/</span>
          <span data-i18n="nav.roomDetail">Detail Kamar</span>
        </nav>
```
Yang diubah: jika Anda mengganti nama file halaman di folder `pages/`, perbarui seluruh tautan `href` di header, drawer mobile, footer, breadcrumb, dan `sitemap.xml`.  
Pemeriksaan: klik tautan Beranda pada breadcrumb untuk memastikan rute kembali tepat.


---

### File: `pages/fasilitas-bersama.html`

**A. Title Tag — `pages/fasilitas-bersama.html`**  
Cari dengan `Ctrl+F`: `<title>`

KODE SAAT INI:
```html
<title>Fasilitas Bersama — Kamar Kawan</title>
```

KODE PENGGANTI:
```html
<title>GANTI_DENGAN_JUDUL_UNIK_HALAMAN — GANTI_NAMA_BRAND</title>
```
Yang diubah: teks di antara `<title>` dan `</title>` (jangan hapus tag). Perbarui juga kunci `meta.*.title` terkait di `assets/js/translations.js` agar sinkron saat pengguna beralih bahasa.  
Pemeriksaan: buka halaman di browser dan pastikan teks tab berubah sesuai judul baru.

**B. Meta Description — `pages/fasilitas-bersama.html`**  
Cari dengan `Ctrl+F`: `name="description"`

KODE SAAT INI:
```html
<meta name="description" content="Dapur bersama, area laundry, parkir mobil dan motor beratap, Wi-Fi bersama, ruang santai, dan keamanan akses gerbang." />
```

KODE PENGGANTI:
```html
<meta name="description" content="GANTI_DENGAN_DESKRIPSI_UNIK_HALAMAN_140_160_KARAKTER" />
```
Yang diubah: hanya nilai atribut `content`. Perbarui juga kunci `meta.*.desc` di `assets/js/translations.js`.  
Pemeriksaan: lihat source halaman (`Ctrl+U`) dan pastikan deskripsi baru muncul satu kali.

**C. Canonical URL — `pages/fasilitas-bersama.html`**  
Cari dengan `Ctrl+F`: `rel="canonical"`

KODE SAAT INI:
```html
<link rel="canonical" href="https://kamarkawan.example/pages/fasilitas-bersama.html" />
```

KODE PENGGANTI:
```html
<link rel="canonical" href="https://GANTI_DENGAN_DOMAIN_FINAL/pages/fasilitas-bersama.html" />
```
Yang diubah: ganti `https://kamarkawan.example` dengan domain resmi ber-HTTPS Anda.  
Pemeriksaan: pastikan URL canonical dapat dibuka di browser tanpa error 404 atau redirect ganda.

**D. Meta Robots — `pages/fasilitas-bersama.html`**  
Cari dengan `Ctrl+F`: `name="robots"`

KODE SAAT INI:
```html
<meta name="robots" content="index, follow" />
```

KODE PENGGANTI:
```html
<meta name="robots" content="index, follow" />
```
Yang diubah: biarkan `index, follow` agar halaman dapat diindeks mesin pencari. Gunakan `noindex, nofollow` hanya bila halaman bersifat privat/draft.  
Pemeriksaan: cek `<head>` tidak memuat `noindex` secara tidak sengaja saat website siap rilis.

**E. Open Graph Metadata — `pages/fasilitas-bersama.html`**  
Cari dengan `Ctrl+F`: `property="og:type"`

KODE SAAT INI:
```html
<meta property="og:type" content="website" />
<meta property="og:locale" content="id_ID" />
<meta property="og:site_name" content="Kamar Kawan" />
<meta property="og:title" content="Fasilitas Bersama — Kamar Kawan" />
<meta property="og:description" content="Dapur bersama, area laundry, parkir mobil dan motor beratap, Wi-Fi bersama, ruang santai, dan keamanan akses gerbang." />
<meta property="og:url" content="https://kamarkawan.example/pages/fasilitas-bersama.html" />
<meta property="og:image" content="https://kamarkawan.example/assets/images/kamar-hero-facade.jpg" />
```

KODE PENGGANTI:
```html
<meta property="og:type" content="website" />
<meta property="og:locale" content="id_ID" />
<meta property="og:site_name" content="GANTI_NAMA_BRAND" />
<meta property="og:title" content="Fasilitas Bersama — Kamar Kawan" />
<meta property="og:description" content="Dapur bersama, area laundry, parkir mobil dan motor beratap, Wi-Fi bersama, ruang santai, dan keamanan akses gerbang." />
<meta property="og:url" content="https://GANTI_DENGAN_DOMAIN_FINAL/pages/fasilitas-bersama.html" />
<meta property="og:image" content="https://GANTI_DENGAN_DOMAIN_FINAL/assets/images/kamar-hero-facade.jpg" />
```
Yang diubah: `og:site_name`, `og:title`, `og:description`, `og:url`, dan `og:image` (gunakan gambar pratinjau publik berukuran sekitar `1200×630` px).  
Pemeriksaan: uji tautan menggunakan debugger pratinjau media sosial setelah website online.

**F. Twitter/X Card — `pages/fasilitas-bersama.html`**  
Cari dengan `Ctrl+F`: `name="twitter:card"`

KODE SAAT INI:
```html
<meta name="twitter:card" content="summary_large_image" />
<meta name="twitter:title" content="Fasilitas Bersama — Kamar Kawan" />
<meta name="twitter:description" content="Dapur bersama, area laundry, parkir mobil dan motor beratap, Wi-Fi bersama, ruang santai, dan keamanan akses gerbang." />
<meta name="twitter:image" content="https://kamarkawan.example/assets/images/kamar-hero-facade.jpg" />
```

KODE PENGGANTI:
```html
<meta name="twitter:card" content="summary_large_image" />
<meta name="twitter:title" content="Fasilitas Bersama — Kamar Kawan" />
<meta name="twitter:description" content="Dapur bersama, area laundry, parkir mobil dan motor beratap, Wi-Fi bersama, ruang santai, dan keamanan akses gerbang." />
<meta name="twitter:image" content="https://GANTI_DENGAN_DOMAIN_FINAL/assets/images/kamar-hero-facade.jpg" />
```
Yang diubah: `twitter:title`, `twitter:description`, dan `twitter:image`. Pertahankan `summary_large_image`.  
Pemeriksaan: pastikan URL `twitter:image` dapat diakses publik tanpa login.

**G. Heading Utama (`<h1>`) — `pages/fasilitas-bersama.html`**  
Cari dengan `Ctrl+F`: `<h1`

KODE SAAT INI:
```html
<h1 data-i18n-html="fac.page.h1">Area bersama yang <span>terawat setiap hari.</span></h1>
```

KODE PENGGANTI:
```html
<h1 data-i18n-html="fac.page.h1">GANTI_DENGAN_JUDUL_UTAMA_HALAMAN</h1>
```
Yang diubah: teks di dalam `<h1>` dan kunci `fac.page.h1` di `assets/js/translations.js` (versi ID dan EN). Pastikan hanya ada satu `<h1>` per halaman.  
Pemeriksaan: inspect element dan pastikan tag `<h1>` tetap berjumlah tepat 1.

**H. Gambar dan Alt Text (contoh utama) — `pages/fasilitas-bersama.html`**  
Cari dengan `Ctrl+F`: `<img src=`

KODE SAAT INI:
```html
<img src="../assets/images/kamar-shared-kitchen.jpg" alt="Dapur bersama dengan pulau beton cream dan lampu gantung clay" loading="lazy" />
```

KODE PENGGANTI:
```html
<img src="../assets/images/kamar-shared-kitchen.jpg" alt="GANTI_DENGAN_DESKRIPSI_FOTO_YANG_AKURAT" loading="lazy" />
```
Yang diubah: hanya nilai atribut `alt` (dan `src` jika nama file foto baru berbeda). Pertahankan `loading="lazy"` bila ada.  
Pemeriksaan: buka halaman dan pastikan gambar tampil tajam serta teks `alt` deskriptif.

**I. Structured Data / JSON-LD — `pages/fasilitas-bersama.html`**: TIDAK DIGUNAKAN (schema `LodgingBusiness` terpusat di `index.html`).

**J. Favicon — `pages/fasilitas-bersama.html`**  
Cari dengan `Ctrl+F`: `rel="icon"`

KODE SAAT INI:
```html
<link rel="icon" type="image/svg+xml" href="../favicon.svg" />
```

KODE PENGGANTI:
```html
<link rel="icon" type="image/svg+xml" href="../favicon.svg" />
```
Yang diubah: ganti isi file `favicon.svg` di root proyek (atau ubah nilai `href` jika mengganti ke `.png` / `.ico`).  
Pemeriksaan: segarkan keras browser (`Ctrl+Shift+R`) dan cek ikon tab.

**K. Breadcrumb & Tautan Internal — `pages/fasilitas-bersama.html`**  
Cari dengan `Ctrl+F`: `class="breadcrumb"`

KODE SAAT INI:
```html
<nav class="breadcrumb" aria-label="Breadcrumb">
          <a href="../index.html" data-i18n="crumb.home">Beranda</a>
          <span aria-hidden="true">/</span>
          <span data-i18n="nav.facilities">Fasilitas Bersama</span>
        </nav>
```

KODE PENGGANTI:
```html
<nav class="breadcrumb" aria-label="Breadcrumb">
          <a href="../index.html" data-i18n="crumb.home">Beranda</a>
          <span aria-hidden="true">/</span>
          <span data-i18n="nav.facilities">Fasilitas Bersama</span>
        </nav>
```
Yang diubah: jika Anda mengganti nama file halaman di folder `pages/`, perbarui seluruh tautan `href` di header, drawer mobile, footer, breadcrumb, dan `sitemap.xml`.  
Pemeriksaan: klik tautan Beranda pada breadcrumb untuk memastikan rute kembali tepat.


---

### File: `pages/galeri.html`

**A. Title Tag — `pages/galeri.html`**  
Cari dengan `Ctrl+F`: `<title>`

KODE SAAT INI:
```html
<title>Galeri Hunian — Kamar Kawan</title>
```

KODE PENGGANTI:
```html
<title>GANTI_DENGAN_JUDUL_UNIK_HALAMAN — GANTI_NAMA_BRAND</title>
```
Yang diubah: teks di antara `<title>` dan `</title>` (jangan hapus tag). Perbarui juga kunci `meta.*.title` terkait di `assets/js/translations.js` agar sinkron saat pengguna beralih bahasa.  
Pemeriksaan: buka halaman di browser dan pastikan teks tab berubah sesuai judul baru.

**B. Meta Description — `pages/galeri.html`**  
Cari dengan `Ctrl+F`: `name="description"`

KODE SAAT INI:
```html
<meta name="description" content="Dokumentasi foto kamar, kamar mandi dalam, dapur bersama, fasad bangunan, dan area parkir dengan tampilan Lightbox." />
```

KODE PENGGANTI:
```html
<meta name="description" content="GANTI_DENGAN_DESKRIPSI_UNIK_HALAMAN_140_160_KARAKTER" />
```
Yang diubah: hanya nilai atribut `content`. Perbarui juga kunci `meta.*.desc` di `assets/js/translations.js`.  
Pemeriksaan: lihat source halaman (`Ctrl+U`) dan pastikan deskripsi baru muncul satu kali.

**C. Canonical URL — `pages/galeri.html`**  
Cari dengan `Ctrl+F`: `rel="canonical"`

KODE SAAT INI:
```html
<link rel="canonical" href="https://kamarkawan.example/pages/galeri.html" />
```

KODE PENGGANTI:
```html
<link rel="canonical" href="https://GANTI_DENGAN_DOMAIN_FINAL/pages/galeri.html" />
```
Yang diubah: ganti `https://kamarkawan.example` dengan domain resmi ber-HTTPS Anda.  
Pemeriksaan: pastikan URL canonical dapat dibuka di browser tanpa error 404 atau redirect ganda.

**D. Meta Robots — `pages/galeri.html`**  
Cari dengan `Ctrl+F`: `name="robots"`

KODE SAAT INI:
```html
<meta name="robots" content="index, follow" />
```

KODE PENGGANTI:
```html
<meta name="robots" content="index, follow" />
```
Yang diubah: biarkan `index, follow` agar halaman dapat diindeks mesin pencari. Gunakan `noindex, nofollow` hanya bila halaman bersifat privat/draft.  
Pemeriksaan: cek `<head>` tidak memuat `noindex` secara tidak sengaja saat website siap rilis.

**E. Open Graph Metadata — `pages/galeri.html`**  
Cari dengan `Ctrl+F`: `property="og:type"`

KODE SAAT INI:
```html
<meta property="og:type" content="website" />
<meta property="og:locale" content="id_ID" />
<meta property="og:site_name" content="Kamar Kawan" />
<meta property="og:title" content="Galeri Hunian — Kamar Kawan" />
<meta property="og:description" content="Dokumentasi foto kamar, kamar mandi dalam, dapur bersama, fasad bangunan, dan area parkir dengan tampilan Lightbox." />
<meta property="og:url" content="https://kamarkawan.example/pages/galeri.html" />
<meta property="og:image" content="https://kamarkawan.example/assets/images/kamar-hero-facade.jpg" />
```

KODE PENGGANTI:
```html
<meta property="og:type" content="website" />
<meta property="og:locale" content="id_ID" />
<meta property="og:site_name" content="GANTI_NAMA_BRAND" />
<meta property="og:title" content="Galeri Hunian — Kamar Kawan" />
<meta property="og:description" content="Dokumentasi foto kamar, kamar mandi dalam, dapur bersama, fasad bangunan, dan area parkir dengan tampilan Lightbox." />
<meta property="og:url" content="https://GANTI_DENGAN_DOMAIN_FINAL/pages/galeri.html" />
<meta property="og:image" content="https://GANTI_DENGAN_DOMAIN_FINAL/assets/images/kamar-hero-facade.jpg" />
```
Yang diubah: `og:site_name`, `og:title`, `og:description`, `og:url`, dan `og:image` (gunakan gambar pratinjau publik berukuran sekitar `1200×630` px).  
Pemeriksaan: uji tautan menggunakan debugger pratinjau media sosial setelah website online.

**F. Twitter/X Card — `pages/galeri.html`**  
Cari dengan `Ctrl+F`: `name="twitter:card"`

KODE SAAT INI:
```html
<meta name="twitter:card" content="summary_large_image" />
<meta name="twitter:title" content="Galeri Hunian — Kamar Kawan" />
<meta name="twitter:description" content="Dokumentasi foto kamar, kamar mandi dalam, dapur bersama, fasad bangunan, dan area parkir dengan tampilan Lightbox." />
<meta name="twitter:image" content="https://kamarkawan.example/assets/images/kamar-hero-facade.jpg" />
```

KODE PENGGANTI:
```html
<meta name="twitter:card" content="summary_large_image" />
<meta name="twitter:title" content="Galeri Hunian — Kamar Kawan" />
<meta name="twitter:description" content="Dokumentasi foto kamar, kamar mandi dalam, dapur bersama, fasad bangunan, dan area parkir dengan tampilan Lightbox." />
<meta name="twitter:image" content="https://GANTI_DENGAN_DOMAIN_FINAL/assets/images/kamar-hero-facade.jpg" />
```
Yang diubah: `twitter:title`, `twitter:description`, dan `twitter:image`. Pertahankan `summary_large_image`.  
Pemeriksaan: pastikan URL `twitter:image` dapat diakses publik tanpa login.

**G. Heading Utama (`<h1>`) — `pages/galeri.html`**  
Cari dengan `Ctrl+F`: `<h1`

KODE SAAT INI:
```html
<h1 data-i18n-html="gal.h1">Potret asli suasana <span>Kamar Kawan.</span></h1>
```

KODE PENGGANTI:
```html
<h1 data-i18n-html="gal.h1">GANTI_DENGAN_JUDUL_UTAMA_HALAMAN</h1>
```
Yang diubah: teks di dalam `<h1>` dan kunci `gal.h1` di `assets/js/translations.js` (versi ID dan EN). Pastikan hanya ada satu `<h1>` per halaman.  
Pemeriksaan: inspect element dan pastikan tag `<h1>` tetap berjumlah tepat 1.

**H. Gambar dan Alt Text (contoh utama) — `pages/galeri.html`**  
Cari dengan `Ctrl+F`: `<img src=`

KODE SAAT INI:
```html
<img src="../assets/images/kamar-hero-facade.jpg" alt="Fasad depan Kamar Kawan dengan dinding roster tanah liat, gerbang baja deep teal, dan tanaman tropis." loading="lazy" />
```

KODE PENGGANTI:
```html
<img src="../assets/images/kamar-hero-facade.jpg" alt="GANTI_DENGAN_DESKRIPSI_FOTO_YANG_AKURAT" loading="lazy" />
```
Yang diubah: hanya nilai atribut `alt` (dan `src` jika nama file foto baru berbeda). Pertahankan `loading="lazy"` bila ada.  
Pemeriksaan: buka halaman dan pastikan gambar tampil tajam serta teks `alt` deskriptif.

**I. Structured Data / JSON-LD — `pages/galeri.html`**: TIDAK DIGUNAKAN (schema `LodgingBusiness` terpusat di `index.html`).

**J. Favicon — `pages/galeri.html`**  
Cari dengan `Ctrl+F`: `rel="icon"`

KODE SAAT INI:
```html
<link rel="icon" type="image/svg+xml" href="../favicon.svg" />
```

KODE PENGGANTI:
```html
<link rel="icon" type="image/svg+xml" href="../favicon.svg" />
```
Yang diubah: ganti isi file `favicon.svg` di root proyek (atau ubah nilai `href` jika mengganti ke `.png` / `.ico`).  
Pemeriksaan: segarkan keras browser (`Ctrl+Shift+R`) dan cek ikon tab.

**K. Breadcrumb & Tautan Internal — `pages/galeri.html`**  
Cari dengan `Ctrl+F`: `class="breadcrumb"`

KODE SAAT INI:
```html
<nav class="breadcrumb" aria-label="Breadcrumb">
          <a href="../index.html" data-i18n="crumb.home">Beranda</a>
          <span aria-hidden="true">/</span>
          <span data-i18n="nav.gallery">Galeri Hunian</span>
        </nav>
```

KODE PENGGANTI:
```html
<nav class="breadcrumb" aria-label="Breadcrumb">
          <a href="../index.html" data-i18n="crumb.home">Beranda</a>
          <span aria-hidden="true">/</span>
          <span data-i18n="nav.gallery">Galeri Hunian</span>
        </nav>
```
Yang diubah: jika Anda mengganti nama file halaman di folder `pages/`, perbarui seluruh tautan `href` di header, drawer mobile, footer, breadcrumb, dan `sitemap.xml`.  
Pemeriksaan: klik tautan Beranda pada breadcrumb untuk memastikan rute kembali tepat.


---

### File: `pages/harga-sewa.html`

**A. Title Tag — `pages/harga-sewa.html`**  
Cari dengan `Ctrl+F`: `<title>`

KODE SAAT INI:
```html
<title>Harga & Periode Sewa — Kamar Kawan</title>
```

KODE PENGGANTI:
```html
<title>GANTI_DENGAN_JUDUL_UNIK_HALAMAN — GANTI_NAMA_BRAND</title>
```
Yang diubah: teks di antara `<title>` dan `</title>` (jangan hapus tag). Perbarui juga kunci `meta.*.title` terkait di `assets/js/translations.js` agar sinkron saat pengguna beralih bahasa.  
Pemeriksaan: buka halaman di browser dan pastikan teks tab berubah sesuai judul baru.

**B. Meta Description — `pages/harga-sewa.html`**  
Cari dengan `Ctrl+F`: `name="description"`

KODE SAAT INI:
```html
<meta name="description" content="Daftar tarif sewa bulanan hingga tahunan, ketentuan deposit, biaya tambahan opsional, dan kalkulator estimasi biaya kos." />
```

KODE PENGGANTI:
```html
<meta name="description" content="GANTI_DENGAN_DESKRIPSI_UNIK_HALAMAN_140_160_KARAKTER" />
```
Yang diubah: hanya nilai atribut `content`. Perbarui juga kunci `meta.*.desc` di `assets/js/translations.js`.  
Pemeriksaan: lihat source halaman (`Ctrl+U`) dan pastikan deskripsi baru muncul satu kali.

**C. Canonical URL — `pages/harga-sewa.html`**  
Cari dengan `Ctrl+F`: `rel="canonical"`

KODE SAAT INI:
```html
<link rel="canonical" href="https://kamarkawan.example/pages/harga-sewa.html" />
```

KODE PENGGANTI:
```html
<link rel="canonical" href="https://GANTI_DENGAN_DOMAIN_FINAL/pages/harga-sewa.html" />
```
Yang diubah: ganti `https://kamarkawan.example` dengan domain resmi ber-HTTPS Anda.  
Pemeriksaan: pastikan URL canonical dapat dibuka di browser tanpa error 404 atau redirect ganda.

**D. Meta Robots — `pages/harga-sewa.html`**  
Cari dengan `Ctrl+F`: `name="robots"`

KODE SAAT INI:
```html
<meta name="robots" content="index, follow" />
```

KODE PENGGANTI:
```html
<meta name="robots" content="index, follow" />
```
Yang diubah: biarkan `index, follow` agar halaman dapat diindeks mesin pencari. Gunakan `noindex, nofollow` hanya bila halaman bersifat privat/draft.  
Pemeriksaan: cek `<head>` tidak memuat `noindex` secara tidak sengaja saat website siap rilis.

**E. Open Graph Metadata — `pages/harga-sewa.html`**  
Cari dengan `Ctrl+F`: `property="og:type"`

KODE SAAT INI:
```html
<meta property="og:type" content="website" />
<meta property="og:locale" content="id_ID" />
<meta property="og:site_name" content="Kamar Kawan" />
<meta property="og:title" content="Harga & Periode Sewa — Kamar Kawan" />
<meta property="og:description" content="Daftar tarif sewa bulanan hingga tahunan, ketentuan deposit, biaya tambahan opsional, dan kalkulator estimasi biaya kos." />
<meta property="og:url" content="https://kamarkawan.example/pages/harga-sewa.html" />
<meta property="og:image" content="https://kamarkawan.example/assets/images/kamar-hero-facade.jpg" />
```

KODE PENGGANTI:
```html
<meta property="og:type" content="website" />
<meta property="og:locale" content="id_ID" />
<meta property="og:site_name" content="GANTI_NAMA_BRAND" />
<meta property="og:title" content="Harga & Periode Sewa — Kamar Kawan" />
<meta property="og:description" content="Daftar tarif sewa bulanan hingga tahunan, ketentuan deposit, biaya tambahan opsional, dan kalkulator estimasi biaya kos." />
<meta property="og:url" content="https://GANTI_DENGAN_DOMAIN_FINAL/pages/harga-sewa.html" />
<meta property="og:image" content="https://GANTI_DENGAN_DOMAIN_FINAL/assets/images/kamar-hero-facade.jpg" />
```
Yang diubah: `og:site_name`, `og:title`, `og:description`, `og:url`, dan `og:image` (gunakan gambar pratinjau publik berukuran sekitar `1200×630` px).  
Pemeriksaan: uji tautan menggunakan debugger pratinjau media sosial setelah website online.

**F. Twitter/X Card — `pages/harga-sewa.html`**  
Cari dengan `Ctrl+F`: `name="twitter:card"`

KODE SAAT INI:
```html
<meta name="twitter:card" content="summary_large_image" />
<meta name="twitter:title" content="Harga & Periode Sewa — Kamar Kawan" />
<meta name="twitter:description" content="Daftar tarif sewa bulanan hingga tahunan, ketentuan deposit, biaya tambahan opsional, dan kalkulator estimasi biaya kos." />
<meta name="twitter:image" content="https://kamarkawan.example/assets/images/kamar-hero-facade.jpg" />
```

KODE PENGGANTI:
```html
<meta name="twitter:card" content="summary_large_image" />
<meta name="twitter:title" content="Harga & Periode Sewa — Kamar Kawan" />
<meta name="twitter:description" content="Daftar tarif sewa bulanan hingga tahunan, ketentuan deposit, biaya tambahan opsional, dan kalkulator estimasi biaya kos." />
<meta name="twitter:image" content="https://GANTI_DENGAN_DOMAIN_FINAL/assets/images/kamar-hero-facade.jpg" />
```
Yang diubah: `twitter:title`, `twitter:description`, dan `twitter:image`. Pertahankan `summary_large_image`.  
Pemeriksaan: pastikan URL `twitter:image` dapat diakses publik tanpa login.

**G. Heading Utama (`<h1>`) — `pages/harga-sewa.html`**  
Cari dengan `Ctrl+F`: `<h1`

KODE SAAT INI:
```html
<h1 data-i18n-html="price.h1">Tarif transparan dengan <span>hemat jangka panjang.</span></h1>
```

KODE PENGGANTI:
```html
<h1 data-i18n-html="price.h1">GANTI_DENGAN_JUDUL_UTAMA_HALAMAN</h1>
```
Yang diubah: teks di dalam `<h1>` dan kunci `price.h1` di `assets/js/translations.js` (versi ID dan EN). Pastikan hanya ada satu `<h1>` per halaman.  
Pemeriksaan: inspect element dan pastikan tag `<h1>` tetap berjumlah tepat 1.

**H. Gambar dan Alt Text — `pages/harga-sewa.html`**: TIDAK DIGUNAKAN (halaman ini tidak memuat tag `<img>` konten utama; hanya logo SVG inline).

**I. Structured Data / JSON-LD — `pages/harga-sewa.html`**: TIDAK DIGUNAKAN (schema `LodgingBusiness` terpusat di `index.html`).

**J. Favicon — `pages/harga-sewa.html`**  
Cari dengan `Ctrl+F`: `rel="icon"`

KODE SAAT INI:
```html
<link rel="icon" type="image/svg+xml" href="../favicon.svg" />
```

KODE PENGGANTI:
```html
<link rel="icon" type="image/svg+xml" href="../favicon.svg" />
```
Yang diubah: ganti isi file `favicon.svg` di root proyek (atau ubah nilai `href` jika mengganti ke `.png` / `.ico`).  
Pemeriksaan: segarkan keras browser (`Ctrl+Shift+R`) dan cek ikon tab.

**K. Breadcrumb & Tautan Internal — `pages/harga-sewa.html`**  
Cari dengan `Ctrl+F`: `class="breadcrumb"`

KODE SAAT INI:
```html
<nav class="breadcrumb" aria-label="Breadcrumb">
          <a href="../index.html" data-i18n="crumb.home">Beranda</a>
          <span aria-hidden="true">/</span>
          <span data-i18n="nav.pricing">Harga</span>
        </nav>
```

KODE PENGGANTI:
```html
<nav class="breadcrumb" aria-label="Breadcrumb">
          <a href="../index.html" data-i18n="crumb.home">Beranda</a>
          <span aria-hidden="true">/</span>
          <span data-i18n="nav.pricing">Harga</span>
        </nav>
```
Yang diubah: jika Anda mengganti nama file halaman di folder `pages/`, perbarui seluruh tautan `href` di header, drawer mobile, footer, breadcrumb, dan `sitemap.xml`.  
Pemeriksaan: klik tautan Beranda pada breadcrumb untuk memastikan rute kembali tepat.


---

### File: `pages/ketersediaan.html`

**A. Title Tag — `pages/ketersediaan.html`**  
Cari dengan `Ctrl+F`: `<title>`

KODE SAAT INI:
```html
<title>Ketersediaan Kamar — Kamar Kawan</title>
```

KODE PENGGANTI:
```html
<title>GANTI_DENGAN_JUDUL_UNIK_HALAMAN — GANTI_NAMA_BRAND</title>
```
Yang diubah: teks di antara `<title>` dan `</title>` (jangan hapus tag). Perbarui juga kunci `meta.*.title` terkait di `assets/js/translations.js` agar sinkron saat pengguna beralih bahasa.  
Pemeriksaan: buka halaman di browser dan pastikan teks tab berubah sesuai judul baru.

**B. Meta Description — `pages/ketersediaan.html`**  
Cari dengan `Ctrl+F`: `name="description"`

KODE SAAT INI:
```html
<meta name="description" content="Daftar indikatif status unit kamar (konfirmasi manual, bukan inventori real-time) dan formulir pengajuan survei via WhatsApp." />
```

KODE PENGGANTI:
```html
<meta name="description" content="GANTI_DENGAN_DESKRIPSI_UNIK_HALAMAN_140_160_KARAKTER" />
```
Yang diubah: hanya nilai atribut `content`. Perbarui juga kunci `meta.*.desc` di `assets/js/translations.js`.  
Pemeriksaan: lihat source halaman (`Ctrl+U`) dan pastikan deskripsi baru muncul satu kali.

**C. Canonical URL — `pages/ketersediaan.html`**  
Cari dengan `Ctrl+F`: `rel="canonical"`

KODE SAAT INI:
```html
<link rel="canonical" href="https://kamarkawan.example/pages/ketersediaan.html" />
```

KODE PENGGANTI:
```html
<link rel="canonical" href="https://GANTI_DENGAN_DOMAIN_FINAL/pages/ketersediaan.html" />
```
Yang diubah: ganti `https://kamarkawan.example` dengan domain resmi ber-HTTPS Anda.  
Pemeriksaan: pastikan URL canonical dapat dibuka di browser tanpa error 404 atau redirect ganda.

**D. Meta Robots — `pages/ketersediaan.html`**  
Cari dengan `Ctrl+F`: `name="robots"`

KODE SAAT INI:
```html
<meta name="robots" content="index, follow" />
```

KODE PENGGANTI:
```html
<meta name="robots" content="index, follow" />
```
Yang diubah: biarkan `index, follow` agar halaman dapat diindeks mesin pencari. Gunakan `noindex, nofollow` hanya bila halaman bersifat privat/draft.  
Pemeriksaan: cek `<head>` tidak memuat `noindex` secara tidak sengaja saat website siap rilis.

**E. Open Graph Metadata — `pages/ketersediaan.html`**  
Cari dengan `Ctrl+F`: `property="og:type"`

KODE SAAT INI:
```html
<meta property="og:type" content="website" />
<meta property="og:locale" content="id_ID" />
<meta property="og:site_name" content="Kamar Kawan" />
<meta property="og:title" content="Ketersediaan Kamar — Kamar Kawan" />
<meta property="og:description" content="Daftar indikatif status unit kamar (konfirmasi manual, bukan inventori real-time) dan formulir pengajuan survei via WhatsApp." />
<meta property="og:url" content="https://kamarkawan.example/pages/ketersediaan.html" />
<meta property="og:image" content="https://kamarkawan.example/assets/images/kamar-hero-facade.jpg" />
```

KODE PENGGANTI:
```html
<meta property="og:type" content="website" />
<meta property="og:locale" content="id_ID" />
<meta property="og:site_name" content="GANTI_NAMA_BRAND" />
<meta property="og:title" content="Ketersediaan Kamar — Kamar Kawan" />
<meta property="og:description" content="Daftar indikatif status unit kamar (konfirmasi manual, bukan inventori real-time) dan formulir pengajuan survei via WhatsApp." />
<meta property="og:url" content="https://GANTI_DENGAN_DOMAIN_FINAL/pages/ketersediaan.html" />
<meta property="og:image" content="https://GANTI_DENGAN_DOMAIN_FINAL/assets/images/kamar-hero-facade.jpg" />
```
Yang diubah: `og:site_name`, `og:title`, `og:description`, `og:url`, dan `og:image` (gunakan gambar pratinjau publik berukuran sekitar `1200×630` px).  
Pemeriksaan: uji tautan menggunakan debugger pratinjau media sosial setelah website online.

**F. Twitter/X Card — `pages/ketersediaan.html`**  
Cari dengan `Ctrl+F`: `name="twitter:card"`

KODE SAAT INI:
```html
<meta name="twitter:card" content="summary_large_image" />
<meta name="twitter:title" content="Ketersediaan Kamar — Kamar Kawan" />
<meta name="twitter:description" content="Daftar indikatif status unit kamar (konfirmasi manual, bukan inventori real-time) dan formulir pengajuan survei via WhatsApp." />
<meta name="twitter:image" content="https://kamarkawan.example/assets/images/kamar-hero-facade.jpg" />
```

KODE PENGGANTI:
```html
<meta name="twitter:card" content="summary_large_image" />
<meta name="twitter:title" content="Ketersediaan Kamar — Kamar Kawan" />
<meta name="twitter:description" content="Daftar indikatif status unit kamar (konfirmasi manual, bukan inventori real-time) dan formulir pengajuan survei via WhatsApp." />
<meta name="twitter:image" content="https://GANTI_DENGAN_DOMAIN_FINAL/assets/images/kamar-hero-facade.jpg" />
```
Yang diubah: `twitter:title`, `twitter:description`, dan `twitter:image`. Pertahankan `summary_large_image`.  
Pemeriksaan: pastikan URL `twitter:image` dapat diakses publik tanpa login.

**G. Heading Utama (`<h1>`) — `pages/ketersediaan.html`**  
Cari dengan `Ctrl+F`: `<h1`

KODE SAAT INI:
```html
<h1 data-i18n-html="avail.h1">Status unit &amp; <span>konfirmasi survei.</span></h1>
```

KODE PENGGANTI:
```html
<h1 data-i18n-html="avail.h1">GANTI_DENGAN_JUDUL_UTAMA_HALAMAN</h1>
```
Yang diubah: teks di dalam `<h1>` dan kunci `avail.h1` di `assets/js/translations.js` (versi ID dan EN). Pastikan hanya ada satu `<h1>` per halaman.  
Pemeriksaan: inspect element dan pastikan tag `<h1>` tetap berjumlah tepat 1.

**H. Gambar dan Alt Text — `pages/ketersediaan.html`**: TIDAK DIGUNAKAN (halaman ini tidak memuat tag `<img>` konten utama; hanya logo SVG inline).

**I. Structured Data / JSON-LD — `pages/ketersediaan.html`**: TIDAK DIGUNAKAN (schema `LodgingBusiness` terpusat di `index.html`).

**J. Favicon — `pages/ketersediaan.html`**  
Cari dengan `Ctrl+F`: `rel="icon"`

KODE SAAT INI:
```html
<link rel="icon" type="image/svg+xml" href="../favicon.svg" />
```

KODE PENGGANTI:
```html
<link rel="icon" type="image/svg+xml" href="../favicon.svg" />
```
Yang diubah: ganti isi file `favicon.svg` di root proyek (atau ubah nilai `href` jika mengganti ke `.png` / `.ico`).  
Pemeriksaan: segarkan keras browser (`Ctrl+Shift+R`) dan cek ikon tab.

**K. Breadcrumb & Tautan Internal — `pages/ketersediaan.html`**  
Cari dengan `Ctrl+F`: `class="breadcrumb"`

KODE SAAT INI:
```html
<nav class="breadcrumb" aria-label="Breadcrumb">
          <a href="../index.html" data-i18n="crumb.home">Beranda</a>
          <span aria-hidden="true">/</span>
          <span data-i18n="nav.availability">Ketersediaan</span>
        </nav>
```

KODE PENGGANTI:
```html
<nav class="breadcrumb" aria-label="Breadcrumb">
          <a href="../index.html" data-i18n="crumb.home">Beranda</a>
          <span aria-hidden="true">/</span>
          <span data-i18n="nav.availability">Ketersediaan</span>
        </nav>
```
Yang diubah: jika Anda mengganti nama file halaman di folder `pages/`, perbarui seluruh tautan `href` di header, drawer mobile, footer, breadcrumb, dan `sitemap.xml`.  
Pemeriksaan: klik tautan Beranda pada breadcrumb untuk memastikan rute kembali tepat.


---

### File: `pages/lokasi-lingkungan.html`

**A. Title Tag — `pages/lokasi-lingkungan.html`**  
Cari dengan `Ctrl+F`: `<title>`

KODE SAAT INI:
```html
<title>Lokasi & Lingkungan — Kamar Kawan</title>
```

KODE PENGGANTI:
```html
<title>GANTI_DENGAN_JUDUL_UNIK_HALAMAN — GANTI_NAMA_BRAND</title>
```
Yang diubah: teks di antara `<title>` dan `</title>` (jangan hapus tag). Perbarui juga kunci `meta.*.title` terkait di `assets/js/translations.js` agar sinkron saat pengguna beralih bahasa.  
Pemeriksaan: buka halaman di browser dan pastikan teks tab berubah sesuai judul baru.

**B. Meta Description — `pages/lokasi-lingkungan.html`**  
Cari dengan `Ctrl+F`: `name="description"`

KODE SAAT INI:
```html
<meta name="description" content="Peta Google Maps Kamar Kawan di Pogung Baru, jarak ke kampus, rumah sakit, transportasi umum, dan fasilitas sekitar." />
```

KODE PENGGANTI:
```html
<meta name="description" content="GANTI_DENGAN_DESKRIPSI_UNIK_HALAMAN_140_160_KARAKTER" />
```
Yang diubah: hanya nilai atribut `content`. Perbarui juga kunci `meta.*.desc` di `assets/js/translations.js`.  
Pemeriksaan: lihat source halaman (`Ctrl+U`) dan pastikan deskripsi baru muncul satu kali.

**C. Canonical URL — `pages/lokasi-lingkungan.html`**  
Cari dengan `Ctrl+F`: `rel="canonical"`

KODE SAAT INI:
```html
<link rel="canonical" href="https://kamarkawan.example/pages/lokasi-lingkungan.html" />
```

KODE PENGGANTI:
```html
<link rel="canonical" href="https://GANTI_DENGAN_DOMAIN_FINAL/pages/lokasi-lingkungan.html" />
```
Yang diubah: ganti `https://kamarkawan.example` dengan domain resmi ber-HTTPS Anda.  
Pemeriksaan: pastikan URL canonical dapat dibuka di browser tanpa error 404 atau redirect ganda.

**D. Meta Robots — `pages/lokasi-lingkungan.html`**  
Cari dengan `Ctrl+F`: `name="robots"`

KODE SAAT INI:
```html
<meta name="robots" content="index, follow" />
```

KODE PENGGANTI:
```html
<meta name="robots" content="index, follow" />
```
Yang diubah: biarkan `index, follow` agar halaman dapat diindeks mesin pencari. Gunakan `noindex, nofollow` hanya bila halaman bersifat privat/draft.  
Pemeriksaan: cek `<head>` tidak memuat `noindex` secara tidak sengaja saat website siap rilis.

**E. Open Graph Metadata — `pages/lokasi-lingkungan.html`**  
Cari dengan `Ctrl+F`: `property="og:type"`

KODE SAAT INI:
```html
<meta property="og:type" content="website" />
<meta property="og:locale" content="id_ID" />
<meta property="og:site_name" content="Kamar Kawan" />
<meta property="og:title" content="Lokasi & Lingkungan — Kamar Kawan" />
<meta property="og:description" content="Peta Google Maps Kamar Kawan di Pogung Baru, jarak ke kampus, rumah sakit, transportasi umum, dan fasilitas sekitar." />
<meta property="og:url" content="https://kamarkawan.example/pages/lokasi-lingkungan.html" />
<meta property="og:image" content="https://kamarkawan.example/assets/images/kamar-hero-facade.jpg" />
```

KODE PENGGANTI:
```html
<meta property="og:type" content="website" />
<meta property="og:locale" content="id_ID" />
<meta property="og:site_name" content="GANTI_NAMA_BRAND" />
<meta property="og:title" content="Lokasi & Lingkungan — Kamar Kawan" />
<meta property="og:description" content="Peta Google Maps Kamar Kawan di Pogung Baru, jarak ke kampus, rumah sakit, transportasi umum, dan fasilitas sekitar." />
<meta property="og:url" content="https://GANTI_DENGAN_DOMAIN_FINAL/pages/lokasi-lingkungan.html" />
<meta property="og:image" content="https://GANTI_DENGAN_DOMAIN_FINAL/assets/images/kamar-hero-facade.jpg" />
```
Yang diubah: `og:site_name`, `og:title`, `og:description`, `og:url`, dan `og:image` (gunakan gambar pratinjau publik berukuran sekitar `1200×630` px).  
Pemeriksaan: uji tautan menggunakan debugger pratinjau media sosial setelah website online.

**F. Twitter/X Card — `pages/lokasi-lingkungan.html`**  
Cari dengan `Ctrl+F`: `name="twitter:card"`

KODE SAAT INI:
```html
<meta name="twitter:card" content="summary_large_image" />
<meta name="twitter:title" content="Lokasi & Lingkungan — Kamar Kawan" />
<meta name="twitter:description" content="Peta Google Maps Kamar Kawan di Pogung Baru, jarak ke kampus, rumah sakit, transportasi umum, dan fasilitas sekitar." />
<meta name="twitter:image" content="https://kamarkawan.example/assets/images/kamar-hero-facade.jpg" />
```

KODE PENGGANTI:
```html
<meta name="twitter:card" content="summary_large_image" />
<meta name="twitter:title" content="Lokasi & Lingkungan — Kamar Kawan" />
<meta name="twitter:description" content="Peta Google Maps Kamar Kawan di Pogung Baru, jarak ke kampus, rumah sakit, transportasi umum, dan fasilitas sekitar." />
<meta name="twitter:image" content="https://GANTI_DENGAN_DOMAIN_FINAL/assets/images/kamar-hero-facade.jpg" />
```
Yang diubah: `twitter:title`, `twitter:description`, dan `twitter:image`. Pertahankan `summary_large_image`.  
Pemeriksaan: pastikan URL `twitter:image` dapat diakses publik tanpa login.

**G. Heading Utama (`<h1>`) — `pages/lokasi-lingkungan.html`**  
Cari dengan `Ctrl+F`: `<h1`

KODE SAAT INI:
```html
<h1 data-i18n-html="loc.page.h1">Tenang di dalam blok, <span>mudah dijangkau.</span></h1>
```

KODE PENGGANTI:
```html
<h1 data-i18n-html="loc.page.h1">GANTI_DENGAN_JUDUL_UTAMA_HALAMAN</h1>
```
Yang diubah: teks di dalam `<h1>` dan kunci `loc.page.h1` di `assets/js/translations.js` (versi ID dan EN). Pastikan hanya ada satu `<h1>` per halaman.  
Pemeriksaan: inspect element dan pastikan tag `<h1>` tetap berjumlah tepat 1.

**H. Gambar dan Alt Text — `pages/lokasi-lingkungan.html`**: TIDAK DIGUNAKAN (halaman ini tidak memuat tag `<img>` konten utama; hanya logo SVG inline).

**I. Structured Data / JSON-LD — `pages/lokasi-lingkungan.html`**: TIDAK DIGUNAKAN (schema `LodgingBusiness` terpusat di `index.html`).

**J. Favicon — `pages/lokasi-lingkungan.html`**  
Cari dengan `Ctrl+F`: `rel="icon"`

KODE SAAT INI:
```html
<link rel="icon" type="image/svg+xml" href="../favicon.svg" />
```

KODE PENGGANTI:
```html
<link rel="icon" type="image/svg+xml" href="../favicon.svg" />
```
Yang diubah: ganti isi file `favicon.svg` di root proyek (atau ubah nilai `href` jika mengganti ke `.png` / `.ico`).  
Pemeriksaan: segarkan keras browser (`Ctrl+Shift+R`) dan cek ikon tab.

**K. Breadcrumb & Tautan Internal — `pages/lokasi-lingkungan.html`**  
Cari dengan `Ctrl+F`: `class="breadcrumb"`

KODE SAAT INI:
```html
<nav class="breadcrumb" aria-label="Breadcrumb">
          <a href="../index.html" data-i18n="crumb.home">Beranda</a>
          <span aria-hidden="true">/</span>
          <span data-i18n="nav.location">Lokasi</span>
        </nav>
```

KODE PENGGANTI:
```html
<nav class="breadcrumb" aria-label="Breadcrumb">
          <a href="../index.html" data-i18n="crumb.home">Beranda</a>
          <span aria-hidden="true">/</span>
          <span data-i18n="nav.location">Lokasi</span>
        </nav>
```
Yang diubah: jika Anda mengganti nama file halaman di folder `pages/`, perbarui seluruh tautan `href` di header, drawer mobile, footer, breadcrumb, dan `sitemap.xml`.  
Pemeriksaan: klik tautan Beranda pada breadcrumb untuk memastikan rute kembali tepat.


---

### File: `pages/tentang.html`

**A. Title Tag — `pages/tentang.html`**  
Cari dengan `Ctrl+F`: `<title>`

KODE SAAT INI:
```html
<title>Tentang Hunian — Kamar Kawan</title>
```

KODE PENGGANTI:
```html
<title>GANTI_DENGAN_JUDUL_UNIK_HALAMAN — GANTI_NAMA_BRAND</title>
```
Yang diubah: teks di antara `<title>` dan `</title>` (jangan hapus tag). Perbarui juga kunci `meta.*.title` terkait di `assets/js/translations.js` agar sinkron saat pengguna beralih bahasa.  
Pemeriksaan: buka halaman di browser dan pastikan teks tab berubah sesuai judul baru.

**B. Meta Description — `pages/tentang.html`**  
Cari dengan `Ctrl+F`: `name="description"`

KODE SAAT INI:
```html
<meta name="description" content="Profil pengelola, filosofi ruang tenang, visi misi, dan keunggulan lokasi Kamar Kawan di Yogyakarta." />
```

KODE PENGGANTI:
```html
<meta name="description" content="GANTI_DENGAN_DESKRIPSI_UNIK_HALAMAN_140_160_KARAKTER" />
```
Yang diubah: hanya nilai atribut `content`. Perbarui juga kunci `meta.*.desc` di `assets/js/translations.js`.  
Pemeriksaan: lihat source halaman (`Ctrl+U`) dan pastikan deskripsi baru muncul satu kali.

**C. Canonical URL — `pages/tentang.html`**  
Cari dengan `Ctrl+F`: `rel="canonical"`

KODE SAAT INI:
```html
<link rel="canonical" href="https://kamarkawan.example/pages/tentang.html" />
```

KODE PENGGANTI:
```html
<link rel="canonical" href="https://GANTI_DENGAN_DOMAIN_FINAL/pages/tentang.html" />
```
Yang diubah: ganti `https://kamarkawan.example` dengan domain resmi ber-HTTPS Anda.  
Pemeriksaan: pastikan URL canonical dapat dibuka di browser tanpa error 404 atau redirect ganda.

**D. Meta Robots — `pages/tentang.html`**  
Cari dengan `Ctrl+F`: `name="robots"`

KODE SAAT INI:
```html
<meta name="robots" content="index, follow" />
```

KODE PENGGANTI:
```html
<meta name="robots" content="index, follow" />
```
Yang diubah: biarkan `index, follow` agar halaman dapat diindeks mesin pencari. Gunakan `noindex, nofollow` hanya bila halaman bersifat privat/draft.  
Pemeriksaan: cek `<head>` tidak memuat `noindex` secara tidak sengaja saat website siap rilis.

**E. Open Graph Metadata — `pages/tentang.html`**  
Cari dengan `Ctrl+F`: `property="og:type"`

KODE SAAT INI:
```html
<meta property="og:type" content="website" />
<meta property="og:locale" content="id_ID" />
<meta property="og:site_name" content="Kamar Kawan" />
<meta property="og:title" content="Tentang Hunian — Kamar Kawan" />
<meta property="og:description" content="Profil pengelola, filosofi ruang tenang, visi misi, dan keunggulan lokasi Kamar Kawan di Yogyakarta." />
<meta property="og:url" content="https://kamarkawan.example/pages/tentang.html" />
<meta property="og:image" content="https://kamarkawan.example/assets/images/kamar-hero-facade.jpg" />
```

KODE PENGGANTI:
```html
<meta property="og:type" content="website" />
<meta property="og:locale" content="id_ID" />
<meta property="og:site_name" content="GANTI_NAMA_BRAND" />
<meta property="og:title" content="Tentang Hunian — Kamar Kawan" />
<meta property="og:description" content="Profil pengelola, filosofi ruang tenang, visi misi, dan keunggulan lokasi Kamar Kawan di Yogyakarta." />
<meta property="og:url" content="https://GANTI_DENGAN_DOMAIN_FINAL/pages/tentang.html" />
<meta property="og:image" content="https://GANTI_DENGAN_DOMAIN_FINAL/assets/images/kamar-hero-facade.jpg" />
```
Yang diubah: `og:site_name`, `og:title`, `og:description`, `og:url`, dan `og:image` (gunakan gambar pratinjau publik berukuran sekitar `1200×630` px).  
Pemeriksaan: uji tautan menggunakan debugger pratinjau media sosial setelah website online.

**F. Twitter/X Card — `pages/tentang.html`**  
Cari dengan `Ctrl+F`: `name="twitter:card"`

KODE SAAT INI:
```html
<meta name="twitter:card" content="summary_large_image" />
<meta name="twitter:title" content="Tentang Hunian — Kamar Kawan" />
<meta name="twitter:description" content="Profil pengelola, filosofi ruang tenang, visi misi, dan keunggulan lokasi Kamar Kawan di Yogyakarta." />
<meta name="twitter:image" content="https://kamarkawan.example/assets/images/kamar-hero-facade.jpg" />
```

KODE PENGGANTI:
```html
<meta name="twitter:card" content="summary_large_image" />
<meta name="twitter:title" content="Tentang Hunian — Kamar Kawan" />
<meta name="twitter:description" content="Profil pengelola, filosofi ruang tenang, visi misi, dan keunggulan lokasi Kamar Kawan di Yogyakarta." />
<meta name="twitter:image" content="https://GANTI_DENGAN_DOMAIN_FINAL/assets/images/kamar-hero-facade.jpg" />
```
Yang diubah: `twitter:title`, `twitter:description`, dan `twitter:image`. Pertahankan `summary_large_image`.  
Pemeriksaan: pastikan URL `twitter:image` dapat diakses publik tanpa login.

**G. Heading Utama (`<h1>`) — `pages/tentang.html`**  
Cari dengan `Ctrl+F`: `<h1`

KODE SAAT INI:
```html
<h1 data-i18n-html="about.h1">Rumah kos yang mengutamakan <span>kenyamanan harian.</span></h1>
```

KODE PENGGANTI:
```html
<h1 data-i18n-html="about.h1">GANTI_DENGAN_JUDUL_UTAMA_HALAMAN</h1>
```
Yang diubah: teks di dalam `<h1>` dan kunci `about.h1` di `assets/js/translations.js` (versi ID dan EN). Pastikan hanya ada satu `<h1>` per halaman.  
Pemeriksaan: inspect element dan pastikan tag `<h1>` tetap berjumlah tepat 1.

**H. Gambar dan Alt Text (contoh utama) — `pages/tentang.html`**  
Cari dengan `Ctrl+F`: `<img src=`

KODE SAAT INI:
```html
<img src="../assets/images/kamar-hero-facade.jpg" alt="Fasad bangunan Kamar Kawan dengan dinding roster tanah liat" loading="lazy" />
```

KODE PENGGANTI:
```html
<img src="../assets/images/kamar-hero-facade.jpg" alt="GANTI_DENGAN_DESKRIPSI_FOTO_YANG_AKURAT" loading="lazy" />
```
Yang diubah: hanya nilai atribut `alt` (dan `src` jika nama file foto baru berbeda). Pertahankan `loading="lazy"` bila ada.  
Pemeriksaan: buka halaman dan pastikan gambar tampil tajam serta teks `alt` deskriptif.

**I. Structured Data / JSON-LD — `pages/tentang.html`**: TIDAK DIGUNAKAN (schema `LodgingBusiness` terpusat di `index.html`).

**J. Favicon — `pages/tentang.html`**  
Cari dengan `Ctrl+F`: `rel="icon"`

KODE SAAT INI:
```html
<link rel="icon" type="image/svg+xml" href="../favicon.svg" />
```

KODE PENGGANTI:
```html
<link rel="icon" type="image/svg+xml" href="../favicon.svg" />
```
Yang diubah: ganti isi file `favicon.svg` di root proyek (atau ubah nilai `href` jika mengganti ke `.png` / `.ico`).  
Pemeriksaan: segarkan keras browser (`Ctrl+Shift+R`) dan cek ikon tab.

**K. Breadcrumb & Tautan Internal — `pages/tentang.html`**  
Cari dengan `Ctrl+F`: `class="breadcrumb"`

KODE SAAT INI:
```html
<nav class="breadcrumb" aria-label="Breadcrumb">
          <a href="../index.html" data-i18n="crumb.home">Beranda</a>
          <span aria-hidden="true">/</span>
          <span data-i18n="nav.about">Tentang Hunian</span>
        </nav>
```

KODE PENGGANTI:
```html
<nav class="breadcrumb" aria-label="Breadcrumb">
          <a href="../index.html" data-i18n="crumb.home">Beranda</a>
          <span aria-hidden="true">/</span>
          <span data-i18n="nav.about">Tentang Hunian</span>
        </nav>
```
Yang diubah: jika Anda mengganti nama file halaman di folder `pages/`, perbarui seluruh tautan `href` di header, drawer mobile, footer, breadcrumb, dan `sitemap.xml`.  
Pemeriksaan: klik tautan Beranda pada breadcrumb untuk memastikan rute kembali tepat.


---

### File: `pages/tipe-kamar.html`

**A. Title Tag — `pages/tipe-kamar.html`**  
Cari dengan `Ctrl+F`: `<title>`

KODE SAAT INI:
```html
<title>Tipe Kamar — Kamar Kawan</title>
```

KODE PENGGANTI:
```html
<title>GANTI_DENGAN_JUDUL_UNIK_HALAMAN — GANTI_NAMA_BRAND</title>
```
Yang diubah: teks di antara `<title>` dan `</title>` (jangan hapus tag). Perbarui juga kunci `meta.*.title` terkait di `assets/js/translations.js` agar sinkron saat pengguna beralih bahasa.  
Pemeriksaan: buka halaman di browser dan pastikan teks tab berubah sesuai judul baru.

**B. Meta Description — `pages/tipe-kamar.html`**  
Cari dengan `Ctrl+F`: `name="description"`

KODE SAAT INI:
```html
<meta name="description" content="Pilihan tipe kamar kos Standar, Deluxe, dan Studio dengan rincian luas, kapasitas, kamar mandi, dan harga demo." />
```

KODE PENGGANTI:
```html
<meta name="description" content="GANTI_DENGAN_DESKRIPSI_UNIK_HALAMAN_140_160_KARAKTER" />
```
Yang diubah: hanya nilai atribut `content`. Perbarui juga kunci `meta.*.desc` di `assets/js/translations.js`.  
Pemeriksaan: lihat source halaman (`Ctrl+U`) dan pastikan deskripsi baru muncul satu kali.

**C. Canonical URL — `pages/tipe-kamar.html`**  
Cari dengan `Ctrl+F`: `rel="canonical"`

KODE SAAT INI:
```html
<link rel="canonical" href="https://kamarkawan.example/pages/tipe-kamar.html" />
```

KODE PENGGANTI:
```html
<link rel="canonical" href="https://GANTI_DENGAN_DOMAIN_FINAL/pages/tipe-kamar.html" />
```
Yang diubah: ganti `https://kamarkawan.example` dengan domain resmi ber-HTTPS Anda.  
Pemeriksaan: pastikan URL canonical dapat dibuka di browser tanpa error 404 atau redirect ganda.

**D. Meta Robots — `pages/tipe-kamar.html`**  
Cari dengan `Ctrl+F`: `name="robots"`

KODE SAAT INI:
```html
<meta name="robots" content="index, follow" />
```

KODE PENGGANTI:
```html
<meta name="robots" content="index, follow" />
```
Yang diubah: biarkan `index, follow` agar halaman dapat diindeks mesin pencari. Gunakan `noindex, nofollow` hanya bila halaman bersifat privat/draft.  
Pemeriksaan: cek `<head>` tidak memuat `noindex` secara tidak sengaja saat website siap rilis.

**E. Open Graph Metadata — `pages/tipe-kamar.html`**  
Cari dengan `Ctrl+F`: `property="og:type"`

KODE SAAT INI:
```html
<meta property="og:type" content="website" />
<meta property="og:locale" content="id_ID" />
<meta property="og:site_name" content="Kamar Kawan" />
<meta property="og:title" content="Tipe Kamar — Kamar Kawan" />
<meta property="og:description" content="Pilihan tipe kamar kos Standar, Deluxe, dan Studio dengan rincian luas, kapasitas, kamar mandi, dan harga demo." />
<meta property="og:url" content="https://kamarkawan.example/pages/tipe-kamar.html" />
<meta property="og:image" content="https://kamarkawan.example/assets/images/kamar-hero-facade.jpg" />
```

KODE PENGGANTI:
```html
<meta property="og:type" content="website" />
<meta property="og:locale" content="id_ID" />
<meta property="og:site_name" content="GANTI_NAMA_BRAND" />
<meta property="og:title" content="Tipe Kamar — Kamar Kawan" />
<meta property="og:description" content="Pilihan tipe kamar kos Standar, Deluxe, dan Studio dengan rincian luas, kapasitas, kamar mandi, dan harga demo." />
<meta property="og:url" content="https://GANTI_DENGAN_DOMAIN_FINAL/pages/tipe-kamar.html" />
<meta property="og:image" content="https://GANTI_DENGAN_DOMAIN_FINAL/assets/images/kamar-hero-facade.jpg" />
```
Yang diubah: `og:site_name`, `og:title`, `og:description`, `og:url`, dan `og:image` (gunakan gambar pratinjau publik berukuran sekitar `1200×630` px).  
Pemeriksaan: uji tautan menggunakan debugger pratinjau media sosial setelah website online.

**F. Twitter/X Card — `pages/tipe-kamar.html`**  
Cari dengan `Ctrl+F`: `name="twitter:card"`

KODE SAAT INI:
```html
<meta name="twitter:card" content="summary_large_image" />
<meta name="twitter:title" content="Tipe Kamar — Kamar Kawan" />
<meta name="twitter:description" content="Pilihan tipe kamar kos Standar, Deluxe, dan Studio dengan rincian luas, kapasitas, kamar mandi, dan harga demo." />
<meta name="twitter:image" content="https://kamarkawan.example/assets/images/kamar-hero-facade.jpg" />
```

KODE PENGGANTI:
```html
<meta name="twitter:card" content="summary_large_image" />
<meta name="twitter:title" content="Tipe Kamar — Kamar Kawan" />
<meta name="twitter:description" content="Pilihan tipe kamar kos Standar, Deluxe, dan Studio dengan rincian luas, kapasitas, kamar mandi, dan harga demo." />
<meta name="twitter:image" content="https://GANTI_DENGAN_DOMAIN_FINAL/assets/images/kamar-hero-facade.jpg" />
```
Yang diubah: `twitter:title`, `twitter:description`, dan `twitter:image`. Pertahankan `summary_large_image`.  
Pemeriksaan: pastikan URL `twitter:image` dapat diakses publik tanpa login.

**G. Heading Utama (`<h1>`) — `pages/tipe-kamar.html`**  
Cari dengan `Ctrl+F`: `<h1`

KODE SAAT INI:
```html
<h1 data-i18n-html="rooms.h1">Pilih ruang yang sesuai <span>ritme &amp; anggaran.</span></h1>
```

KODE PENGGANTI:
```html
<h1 data-i18n-html="rooms.h1">GANTI_DENGAN_JUDUL_UTAMA_HALAMAN</h1>
```
Yang diubah: teks di dalam `<h1>` dan kunci `rooms.h1` di `assets/js/translations.js` (versi ID dan EN). Pastikan hanya ada satu `<h1>` per halaman.  
Pemeriksaan: inspect element dan pastikan tag `<h1>` tetap berjumlah tepat 1.

**H. Gambar dan Alt Text (contoh utama) — `pages/tipe-kamar.html`**  
Cari dengan `Ctrl+F`: `<img src=`

KODE SAAT INI:
```html
<img src="../assets/images/kamar-compact-studio.jpg" alt="Kamar Standar Kamar Kawan" loading="lazy" />
```

KODE PENGGANTI:
```html
<img src="../assets/images/kamar-compact-studio.jpg" alt="GANTI_DENGAN_DESKRIPSI_FOTO_YANG_AKURAT" loading="lazy" />
```
Yang diubah: hanya nilai atribut `alt` (dan `src` jika nama file foto baru berbeda). Pertahankan `loading="lazy"` bila ada.  
Pemeriksaan: buka halaman dan pastikan gambar tampil tajam serta teks `alt` deskriptif.

**I. Structured Data / JSON-LD — `pages/tipe-kamar.html`**: TIDAK DIGUNAKAN (schema `LodgingBusiness` terpusat di `index.html`).

**J. Favicon — `pages/tipe-kamar.html`**  
Cari dengan `Ctrl+F`: `rel="icon"`

KODE SAAT INI:
```html
<link rel="icon" type="image/svg+xml" href="../favicon.svg" />
```

KODE PENGGANTI:
```html
<link rel="icon" type="image/svg+xml" href="../favicon.svg" />
```
Yang diubah: ganti isi file `favicon.svg` di root proyek (atau ubah nilai `href` jika mengganti ke `.png` / `.ico`).  
Pemeriksaan: segarkan keras browser (`Ctrl+Shift+R`) dan cek ikon tab.

**K. Breadcrumb & Tautan Internal — `pages/tipe-kamar.html`**  
Cari dengan `Ctrl+F`: `class="breadcrumb"`

KODE SAAT INI:
```html
<nav class="breadcrumb" aria-label="Breadcrumb">
          <a href="../index.html" data-i18n="crumb.home">Beranda</a>
          <span aria-hidden="true">/</span>
          <span data-i18n="nav.rooms">Tipe Kamar</span>
        </nav>
```

KODE PENGGANTI:
```html
<nav class="breadcrumb" aria-label="Breadcrumb">
          <a href="../index.html" data-i18n="crumb.home">Beranda</a>
          <span aria-hidden="true">/</span>
          <span data-i18n="nav.rooms">Tipe Kamar</span>
        </nav>
```
Yang diubah: jika Anda mengganti nama file halaman di folder `pages/`, perbarui seluruh tautan `href` di header, drawer mobile, footer, breadcrumb, dan `sitemap.xml`.  
Pemeriksaan: klik tautan Beranda pada breadcrumb untuk memastikan rute kembali tepat.


---

## 4. Technical SEO: `sitemap.xml`, `robots.txt`, Search Console & Analytics

- **`sitemap.xml`**: Ganti semua `https://kamarkawan.example` dengan domain resmi Anda.
- **`robots.txt`**: Perbarui baris `Sitemap: https://kamarkawan.example/sitemap.xml`.
- **Google Search Console (Opsional/Akun Pemilik)**: Belum terhubung. Verifikasi kepemilikan domain setelah website online, lalu kirimkan URL `sitemap.xml`.
- **Google Analytics 4 / Tag Manager**: **TIDAK DIGUNAKAN** pada paket demo ini (tidak ada ID tracking palsu). Jika pemilik memiliki akun, tempelkan snippet resmi di dalam `<head>` seluruh 10 file HTML.
