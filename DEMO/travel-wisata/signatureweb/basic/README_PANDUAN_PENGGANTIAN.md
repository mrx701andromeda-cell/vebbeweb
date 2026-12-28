# Panduan Penggantian Website — Peta Rasa Travel (D077)

Panduan praktis berbahasa Indonesia untuk mengubah website demo **Peta Rasa Travel** menjadi website produksi pelanggan. Seluruh nama file, path, dan potongan kode pada bagian **7A (SEO)** disalin langsung dari file final di dalam paket ini.

## 1. Identitas & Branding
| Item / Bagian | Status | Data yang Harus Disiapkan | Lokasi File Aktual | Cara Mengganti | Cara Memeriksa |
|---|---|---|---|---|---|
| Nama Brand (`Peta Rasa Travel`) | WAJIB DIGANTI (jika brand lain) | Nama usaha resmi & nama legal | Semua 8 file HTML, `assets/js/translations.js`, `favicon.svg`, `README.md` | Cari `Peta Rasa Travel` dengan `Ctrl+F` lalu ganti konsisten | Pastikan tidak ada nama demo tertinggal di judul, footer, JSON-LD, atau alt text |
| Monogram Logo (`PR`) & Favicon | OPSIONAL | Inisial / logo SVG pelanggan | `favicon.svg` & `<span class="brand-stamp">PR</span>` di semua 8 file HTML | Edit teks `PR` atau ganti file `favicon.svg` dengan logo baru (`64x64`) | Refresh browser dengan `Ctrl+Shift+R`, cek ikon tab browser & pojok kiri header |
| Palet Warna & Tipografi | SUDAH DIKONFIGURASI (opsional diubah) | Kode HEX brand jika ingin disesuaikan | `assets/css/style.css` (`:root`), `<link>` Google Fonts di semua 8 file HTML | Ubah variabel `--moss`, `--oat`, `--espresso` di `:root` | Periksa kontras teks di desktop dan HP agar tetap mudah dibaca |

## 2. Seluruh Konten Website
| Item / Bagian | Status | Data yang Harus Disiapkan | Lokasi File Aktual | Cara Mengganti | Cara Memeriksa |
|---|---|---|---|---|---|
| Copy Beranda, Profil, Aktivitas, Transportasi, FAQ & Footer | WAJIB DIGANTI | Narasi resmi bisnis pelanggan (ID & EN) | Semua 8 file HTML & `assets/js/translations.js` (`PETA_RASA_I18N`) | Ubah teks statis HTML dan padanan kuncinya di `translations.js` | Uji mode `ID` dan `EN` di semua 8 halaman; tidak boleh ada teks campuran |
| Profil Tim Contoh (`Nadia Kusuma`, `Bima Prasetyo`, `Rani Wulandari`) | WAJIB DIGANTI | Nama, peran, dan bio tim asli | `pages/tentang-operator.html` & `assets/js/translations.js` | Edit kunci `team_1_*` s.d. `team_3_*` beserta fallback HTML | Buka `pages/tentang-operator.html` dalam ID dan EN |
| Klaim / Harga / Syarat Demo | WAJIB DIGANTI | Tarif resmi & syarat pemesanan terverifikasi | `assets/js/translations.js` (`PETA_RASA_PACKAGES`), `pages/paket-perjalanan.html` | Perbarui angka harga, fasilitas termasuk/tidak termasuk, & hapus catatan `demo` | Pastikan harga di halaman paket sama persis dengan halaman detail itinerary |

## 3. Foto & Aset Visual (Tepat 10 Foto)
| File Aktual | Halaman Pemakai | Ukuran / Rasio Rekomendasi | Catatan Lisensi & Alt Text |
|---|---|---|---|
| `assets/images/01-hero-archipelago-coast.jpg` | `index.html` (Hero lengkung) | Portrait 3:4 (`960x1280`) | Aset editorial lokal demo. Ganti dengan foto utama destinasi pelanggan jika diperlukan. |
| `assets/images/02-dest-raja-ampat-lagoon.jpg` | `pages/destinasi-wisata.html` (PR-01) | Landscape 4:3 (`1280x960`) | Aset editorial lokal demo. Juga dipakai dinamis di `detail-destinasi` / `detail-paket`. |
| `assets/images/03-dest-dieng-highlands.jpg` | `pages/destinasi-wisata.html` (PR-02) | Landscape 4:3 (`1280x960`) | Aset editorial lokal demo. |
| `assets/images/04-dest-jogja-heritage.jpg` | `pages/destinasi-wisata.html` (PR-03) | Landscape 4:3 (`1280x960`) | Aset editorial lokal demo. |
| `assets/images/05-dest-tanah-lot-coast.jpg` | `pages/destinasi-wisata.html` (PR-04) | Landscape 4:3 (`1200x900`) | Aset stok Unsplash — verifikasi lisensi komersial sebelum rilis pelanggan. |
| `assets/images/06-dest-bedugul-lake.jpg` | `pages/destinasi-wisata.html` (PR-05) | Landscape 4:3 (`1200x900`) | Aset stok Unsplash — verifikasi lisensi komersial sebelum rilis pelanggan. |
| `assets/images/07-dest-culinary-trail.jpg` | `pages/destinasi-wisata.html` (PR-06) | Landscape 4:3 (`1200x900`) | Aset stok Unsplash — verifikasi lisensi komersial sebelum rilis pelanggan. |
| `assets/images/08-about-travel-journal.jpg` | `pages/tentang-operator.html` | Landscape 4:3 (`1280x960`) | Aset editorial lokal demo. |
| `assets/images/09-activity-snorkeling-reef.jpg` | `pages/aktivitas-pengalaman.html` | Landscape 4:3 (`1200x900`) | Aset stok Unsplash — verifikasi lisensi komersial sebelum rilis pelanggan. |
| `assets/images/10-stay-eco-lodge.jpg` | `pages/transportasi-akomodasi.html` | Landscape 4:3 (`1280x960`) | Aset editorial lokal demo. |

Catatan: Total file foto di `assets/images/` wajib tetap **10 file unik** sesuai kuota paket **Signature Web Basic**.

## 4. Informasi Bisnis & Kontak
| Item / Bagian | Status | Data yang Harus Disiapkan | Lokasi File Aktual | Cara Mengganti | Cara Memeriksa |
|---|---|---|---|---|---|
| Nomor WhatsApp (`6281200000770`) | WAJIB DIGANTI | Nomor WA bisnis format internasional tanpa `+`/`-` | `assets/js/translations.js` (`whatsappNumber`), semua 8 file HTML (`wa.me/6281200000770` & `tel:+6281200000770`) | Gunakan Find & Replace `6281200000770` dan `+62 812-0000-0770` | Klik tombol WA mengambang & link footer; pastikan membuka nomor yang benar |
| Email (`halo@petarasatravel.example`) | WAJIB DIGANTI | Alamat email bisnis aktif | `assets/js/translations.js`, JSON-LD `index.html`, semua 8 file HTML | Cari `halo@petarasatravel.example` lalu ganti | Klik tautan email di footer & periksa JSON-LD |
| Alamat & Jam Operasional | WAJIB DIGANTI | Alamat resmi & jam buka | `assets/js/translations.js`, `pages/tentang-operator.html`, footer semua HTML, JSON-LD `index.html` | Cari `Prawirotaman` dan `09.00–18.00` lalu ganti | Cek konsistensi alamat pada halaman Tentang, footer, dan peta |
| Google Maps Embed & Tautan | WAJIB DIGANTI | URL embed Google Maps lokasi asli | `pages/tentang-operator.html` (`<iframe>`), `assets/js/translations.js` (`mapsEmbed`, `mapsLink`) | Salin URL `src` dari fitur Sematkan Peta Google Maps | Pastikan pin peta menunjuk alamat pelanggan |
| Media Sosial (IG / TikTok / FB) | TIDAK DIGUNAKAN | Tautan akun media sosial resmi | Tidak ada tautan sosmed demo aktif pada footer saat ini | Tambahkan `<li><a href="...">` pada `.footer-links` jika pelanggan memiliki akun | Pastikan setiap tautan membuka profil yang benar |

## 5. Data Khusus Kategori Travel & Wisata
| Item / Bagian | Status | Data yang Harus Disiapkan | Lokasi File Aktual | Cara Mengganti | Cara Memeriksa |
|---|---|---|---|---|---|
| Data 6 Destinasi | WAJIB DIGANTI | Nama, koordinat, wilayah, musim, durasi, akses, aktivitas, tips (ID & EN) | `assets/js/translations.js` (`PETA_RASA_DESTINATIONS`) & `pages/destinasi-wisata.html` | Ubah objek pada array `PETA_RASA_DESTINATIONS` dan fallback teks kartu | Uji filter kategori dan buka tiap `detail-destinasi.html?slug=...` |
| Data 4 Paket & Itinerary Harian | WAJIB DIGANTI | Nama paket, durasi, harga indikatif, fasilitas termasuk/tidak termasuk, jadwal per hari | `assets/js/translations.js` (`PETA_RASA_PACKAGES`) & `pages/paket-perjalanan.html` | Edit setiap objek paket & array `itinerary` | Uji filter durasi dan buka accordion tiap hari di `detail-paket.html?id=...` |
| Tabel Aktivitas & Moda Transportasi | WAJIB DIGANTI | Jenis aktivitas, lokasi, durasi, tingkat, kapasitas kendaraan, kelas penginapan | `pages/aktivitas-pengalaman.html`, `pages/transportasi-akomodasi.html`, `assets/js/translations.js` | Sesuaikan baris `<tbody>` dan teks tab/kartu | Periksa tabel di layar HP (scroll horizontal lancar) |

## 6. Sistem Bahasa Indonesia & English (Bilingual)
- **Status:** SUDAH DIKONFIGURASI (default: **Bahasa Indonesia / `id`**).
- **Lokasi kamus:** `assets/js/translations.js` (`window.PETA_RASA_I18N.id` dan `window.PETA_RASA_I18N.en`).
- **Mekanisme penyimpanan:** `localStorage["peta_rasa_lang"]` yang dibaca otomatis oleh `assets/js/main.js` pada setiap halaman.
- **Cara mengubah teks:** selalu perbarui kedua blok (`id` dan `en`) agar tidak ada kunci hilang atau teks yang tertinggal.
- **Cara mengubah bahasa default menjadi Inggris:** ubah baris `return saved === "en" ? "en" : "id";` di `assets/js/main.js` menjadi `return saved === "id" ? "id" : "en";` dan ganti teks awal di HTML.

## 7. SEO On-Page & 7A. Potongan Kode HTML Asli untuk Penggantian SEO
Seluruh blok **KODE SAAT INI** di bawah diambil langsung secara verbatim dari file final di dalam paket ZIP. Jangan menghapus tag CSS, JS, atau atribut `data-i18n*` saat mengganti konten SEO.

### Halaman: `index.html`

#### A. Title Tag — `index.html`
- **File aktual:** `index.html`
- **Cari dengan Ctrl+F:** `<title>`

KODE SAAT INI:
```html
<title>Peta Rasa Travel — Perjalanan Kurasi Kelompok Kecil di Indonesia</title>
```

KODE PENGGANTI:
```html
<title>GANTI_DENGAN_JUDUL_UNIK_INDEX — GANTI_NAMA_BRAND</title>
```
- **Yang boleh diubah:** teks di antara `<title>` dan `</title>`. **Jangan diubah:** tag `<title>` dan `</title>`.
- **Langkah pemeriksaan:** buka halaman di browser dan pastikan judul tab sesuai serta unik antarhalaman.

#### B. Meta Description — `index.html`
- **File aktual:** `index.html`
- **Cari dengan Ctrl+F:** `name="description"`

KODE SAAT INI:
```html
<meta name="description" content="Peta Rasa Travel merancang perjalanan darat, bahari, budaya, dan kuliner untuk kelompok kecil di Indonesia dengan ritme tenang dan panduan lokal.">
```

KODE PENGGANTI:
```html
<meta name="description" content="GANTI_DENGAN_DESKRIPSI_UNIK_HALAMAN_140_SAMPAI_160_KARAKTER">
```
- **Yang boleh diubah:** nilai atribut `content`. **Jangan diubah:** `name="description"`.
- **Langkah pemeriksaan:** buka View Source (`Ctrl+U`), pastikan hanya ada satu tag description dan sesuai isi halaman.

#### C. Canonical URL — `index.html`
- **File aktual:** `index.html`
- **Cari dengan Ctrl+F:** `rel="canonical"`

KODE SAAT INI:
```html
<link rel="canonical" href="https://petarasatravel.example/index.html">
```

KODE PENGGANTI:
```html
<link rel="canonical" href="https://GANTI_DENGAN_DOMAIN_FINAL/index.html">
```
- **Yang boleh diubah:** domain `petarasatravel.example` menjadi domain HTTPS final. **Jangan diubah:** `rel="canonical"` dan path halaman.
- **Langkah pemeriksaan:** pastikan URL canonical dapat dibuka tanpa `404` setelah publish.

#### D. Meta Robots — `index.html`
- **File aktual:** `index.html`
- **Cari dengan Ctrl+F:** `name="robots"`

KODE SAAT INI:
```html
<meta name="robots" content="index, follow">
```

KODE PENGGANTI:
```html
<meta name="robots" content="index, follow">
```
- **Aturan:** pertahankan `index, follow` agar halaman publik dapat diindeks. Ubah ke `noindex, nofollow` hanya jika halaman sengaja disembunyikan sementara.
- **Langkah pemeriksaan:** cek View Source dan pastikan tidak ada `noindex` pada halaman produksi.

#### E. Open Graph — `index.html`
- **File aktual:** `index.html`
- **Cari dengan Ctrl+F:** `property="og:title"`

KODE SAAT INI:
```html
<meta property="og:title" content="Peta Rasa Travel — Perjalanan Kurasi Kelompok Kecil di Indonesia">
<meta property="og:description" content="Rute bahari, dataran tinggi, warisan budaya, dan jejak kuliner Nusantara bersama pemandu lokal.">
<meta property="og:type" content="website">
<meta property="og:url" content="https://petarasatravel.example/index.html">
<meta property="og:image" content="https://petarasatravel.example/assets/images/01-hero-archipelago-coast.jpg">
<meta property="og:locale" content="id_ID">
<meta property="og:locale:alternate" content="en_US">
```

KODE PENGGANTI:
```html
<meta property="og:title" content="GANTI_DENGAN_JUDUL_HALAMAN">
<meta property="og:description" content="GANTI_DENGAN_RINGKASAN_HALAMAN">
<meta property="og:type" content="website">
<meta property="og:url" content="https://GANTI_DENGAN_DOMAIN_FINAL/index.html">
<meta property="og:image" content="https://GANTI_DENGAN_DOMAIN_FINAL/assets/images/01-hero-archipelago-coast.jpg">
<meta property="og:locale" content="id_ID">
<meta property="og:locale:alternate" content="en_US">
```
- **Yang boleh diubah:** nilai `content` (terutama domain pada `og:url` dan `og:image`). **Jangan diubah:** atribut `property`.
- **Langkah pemeriksaan:** pastikan URL `og:image` dapat diakses publik saat diuji di debugger tautan WhatsApp/Facebook.

#### F. Twitter/X Card — `index.html`
- **File aktual:** `index.html`
- **Cari dengan Ctrl+F:** `name="twitter:card"`

KODE SAAT INI:
```html
<meta name="twitter:card" content="summary_large_image">
<meta name="twitter:title" content="Peta Rasa Travel — Perjalanan Kurasi Kelompok Kecil">
<meta name="twitter:description" content="Rute bahari, dataran tinggi, dan kuliner lokal Nusantara untuk kelompok kecil.">
<meta name="twitter:image" content="https://petarasatravel.example/assets/images/01-hero-archipelago-coast.jpg">
```

KODE PENGGANTI:
```html
<meta name="twitter:card" content="summary_large_image">
<meta name="twitter:title" content="GANTI_DENGAN_JUDUL_HALAMAN">
<meta name="twitter:description" content="GANTI_DENGAN_RINGKASAN_HALAMAN">
<meta name="twitter:image" content="https://GANTI_DENGAN_DOMAIN_FINAL/assets/images/01-hero-archipelago-coast.jpg">
```
- **Yang boleh diubah:** nilai `content` judul, deskripsi, dan domain gambar. **Jangan diubah:** `summary_large_image` atau nama tag.
- **Langkah pemeriksaan:** pastikan URL gambar mengarah ke file JPEG publik.

#### G. Heading Utama (`<h1>`) — `index.html`
- **File aktual:** `index.html`
- **Cari dengan Ctrl+F:** `<h1`

KODE SAAT INI:
```html
<h1 class="display-h1" data-i18n="hero_title">Perjalanan lambat mengikuti rasa, lanskap, dan cerita lokal.</h1>
```

KODE PENGGANTI:
```html
<h1 class="display-h1" data-i18n="hero_title">GANTI_DENGAN_HEADING_UTAMA_HALAMAN</h1>
```
- **Catatan penting:** pertahankan atribut `class`, `id`, dan `data-i18n`! Jika memakai `data-i18n`, perbarui juga nilai kunci yang sama di `assets/js/translations.js` (ID & EN). Halaman ini wajib memiliki tepat satu `<h1>`.
- **Langkah pemeriksaan:** pastikan hanya ada 1 `<h1>` per halaman dan terbaca jelas di HP/desktop.

#### H. Gambar & Alt Text (`<img>`) — `index.html`
- **File aktual:** `index.html`
- **Cari dengan Ctrl+F:** `<img src=`

KODE SAAT INI:
```html
<img src="assets/images/01-hero-archipelago-coast.jpg" alt="Perahu kayu tradisional melaju di antara tebing pulau karst hijau dan laguna biru di Indonesia" loading="eager" width="960" height="1280">
```

KODE PENGGANTI (hanya nilai `alt` yang diubah):
```html
<img src="assets/images/01-hero-archipelago-coast.jpg" alt="GANTI_DENGAN_DESKRIPSI_GAMBAR_YANG_AKURAT" loading="eager" width="960" height="1280">
```
- **Yang boleh diubah:** teks atribut `alt`. **Jangan diubah:** `src`, `width`, `height`, `loading`, atau path file.
- **Langkah pemeriksaan:** muat ulang halaman dan pastikan seluruh gambar tampil tajam tanpa broken image.

#### I. Structured Data / JSON-LD — `index.html`
- **File aktual:** `index.html`
- **Cari dengan Ctrl+F:** `application/ld+json`

KODE SAAT INI:
```html
<script type="application/ld+json">
  {
    "@context": "https://schema.org",
    "@type": "TravelAgency",
    "name": "Peta Rasa Travel",
    "description": "Demo operator perjalanan kurasi kelompok kecil di Indonesia untuk rute bahari, dataran tinggi, budaya, dan kuliner.",
    "url": "https://petarasatravel.example/",
    "telephone": "+62-812-0000-0770",
    "email": "halo@petarasatravel.example",
    "address": {
      "@type": "PostalAddress",
      "streetAddress": "Jl. Prawirotaman No. 48 (Alamat Demo)",
      "addressLocality": "Yogyakarta",
      "postalCode": "55153",
      "addressCountry": "ID"
    },
    "openingHours": "Mo-Sa 09:00-18:00"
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
    "description": "Demo operator perjalanan kurasi kelompok kecil di Indonesia untuk rute bahari, dataran tinggi, budaya, dan kuliner.",
    "url": "https://GANTI_DENGAN_DOMAIN_FINAL/",
    "telephone": "GANTI_NOMOR_TELEPON_BISNIS",
    "email": "GANTI_EMAIL_BISNIS",
    "address": {
      "@type": "PostalAddress",
      "streetAddress": "GANTI_ALAMAT_RESMI_BISNIS",
      "addressLocality": "Yogyakarta",
      "postalCode": "55153",
      "addressCountry": "ID"
    },
    "openingHours": "Mo-Sa 09:00-18:00"
  }
  </script>
```
- **Yang boleh diubah:** nilai string (`name`, `description`, `url`, `telephone`, `email`, `address`, `openingHours`). **Jangan diubah:** tanda kutip, koma, dan struktur `@type: "TravelAgency"`.
- **Langkah pemeriksaan:** uji dengan Google Rich Results Test atau Schema Markup Validator.

#### J. Favicon — `index.html`
- **File aktual:** `index.html`
- **Cari dengan Ctrl+F:** `rel="icon"`

KODE SAAT INI:
```html
<link rel="icon" href="favicon.svg" type="image/svg+xml">
```

KODE PENGGANTI (bila mengganti ke PNG/ICO):
```html
<link rel="icon" href="favicon.svg" type="image/svg+xml">
```
- **Yang boleh diubah:** path `href` dan `type` jika format file ikon diganti. **Langkah pemeriksaan:** refresh keras browser (`Ctrl+Shift+R`).

### Halaman: `pages/tentang-operator.html`

#### A. Title Tag — `tentang-operator.html`
- **File aktual:** `pages/tentang-operator.html`
- **Cari dengan Ctrl+F:** `<title>`

KODE SAAT INI:
```html
<title>Tentang Operator — Peta Rasa Travel</title>
```

KODE PENGGANTI:
```html
<title>GANTI_DENGAN_JUDUL_UNIK_TENTANG_OPERATOR — GANTI_NAMA_BRAND</title>
```
- **Yang boleh diubah:** teks di antara `<title>` dan `</title>`. **Jangan diubah:** tag `<title>` dan `</title>`.
- **Langkah pemeriksaan:** buka halaman di browser dan pastikan judul tab sesuai serta unik antarhalaman.

#### B. Meta Description — `tentang-operator.html`
- **File aktual:** `pages/tentang-operator.html`
- **Cari dengan Ctrl+F:** `name="description"`

KODE SAAT INI:
```html
<meta name="description" content="Profil operator perjalanan Peta Rasa Travel, cerita kurasi kelompok kecil, spesialisasi rute Indonesia, tim contoh, dan lokasi konsultasi Yogyakarta.">
```

KODE PENGGANTI:
```html
<meta name="description" content="GANTI_DENGAN_DESKRIPSI_UNIK_HALAMAN_140_SAMPAI_160_KARAKTER">
```
- **Yang boleh diubah:** nilai atribut `content`. **Jangan diubah:** `name="description"`.
- **Langkah pemeriksaan:** buka View Source (`Ctrl+U`), pastikan hanya ada satu tag description dan sesuai isi halaman.

#### C. Canonical URL — `tentang-operator.html`
- **File aktual:** `pages/tentang-operator.html`
- **Cari dengan Ctrl+F:** `rel="canonical"`

KODE SAAT INI:
```html
<link rel="canonical" href="https://petarasatravel.example/pages/tentang-operator.html">
```

KODE PENGGANTI:
```html
<link rel="canonical" href="https://GANTI_DENGAN_DOMAIN_FINAL/pages/tentang-operator.html">
```
- **Yang boleh diubah:** domain `petarasatravel.example` menjadi domain HTTPS final. **Jangan diubah:** `rel="canonical"` dan path halaman.
- **Langkah pemeriksaan:** pastikan URL canonical dapat dibuka tanpa `404` setelah publish.

#### D. Meta Robots — `tentang-operator.html`
- **File aktual:** `pages/tentang-operator.html`
- **Cari dengan Ctrl+F:** `name="robots"`

KODE SAAT INI:
```html
<meta name="robots" content="index, follow">
```

KODE PENGGANTI:
```html
<meta name="robots" content="index, follow">
```
- **Aturan:** pertahankan `index, follow` agar halaman publik dapat diindeks. Ubah ke `noindex, nofollow` hanya jika halaman sengaja disembunyikan sementara.
- **Langkah pemeriksaan:** cek View Source dan pastikan tidak ada `noindex` pada halaman produksi.

#### E. Open Graph — `tentang-operator.html`
- **File aktual:** `pages/tentang-operator.html`
- **Cari dengan Ctrl+F:** `property="og:title"`

KODE SAAT INI:
```html
<meta property="og:title" content="Tentang Operator — Peta Rasa Travel">
<meta property="og:description" content="Kenali pendekatan perjalanan lambat, tim kurator contoh, dan lokasi demo Peta Rasa Travel di Yogyakarta.">
<meta property="og:type" content="website">
<meta property="og:url" content="https://petarasatravel.example/pages/tentang-operator.html">
<meta property="og:image" content="https://petarasatravel.example/assets/images/08-about-travel-journal.jpg">
<meta property="og:locale" content="id_ID">
```

KODE PENGGANTI:
```html
<meta property="og:title" content="GANTI_DENGAN_JUDUL_HALAMAN">
<meta property="og:description" content="GANTI_DENGAN_RINGKASAN_HALAMAN">
<meta property="og:type" content="website">
<meta property="og:url" content="https://GANTI_DENGAN_DOMAIN_FINAL/pages/tentang-operator.html">
<meta property="og:image" content="https://GANTI_DENGAN_DOMAIN_FINAL/assets/images/08-about-travel-journal.jpg">
<meta property="og:locale" content="id_ID">
```
- **Yang boleh diubah:** nilai `content` (terutama domain pada `og:url` dan `og:image`). **Jangan diubah:** atribut `property`.
- **Langkah pemeriksaan:** pastikan URL `og:image` dapat diakses publik saat diuji di debugger tautan WhatsApp/Facebook.

#### F. Twitter/X Card — `tentang-operator.html`
- **File aktual:** `pages/tentang-operator.html`
- **Cari dengan Ctrl+F:** `name="twitter:card"`

KODE SAAT INI:
```html
<meta name="twitter:card" content="summary_large_image">
<meta name="twitter:title" content="Tentang Operator — Peta Rasa Travel">
<meta name="twitter:description" content="Profil operator, tim kurator demo, dan lokasi konsultasi Yogyakarta.">
<meta name="twitter:image" content="https://petarasatravel.example/assets/images/08-about-travel-journal.jpg">
```

KODE PENGGANTI:
```html
<meta name="twitter:card" content="summary_large_image">
<meta name="twitter:title" content="GANTI_DENGAN_JUDUL_HALAMAN">
<meta name="twitter:description" content="GANTI_DENGAN_RINGKASAN_HALAMAN">
<meta name="twitter:image" content="https://GANTI_DENGAN_DOMAIN_FINAL/assets/images/08-about-travel-journal.jpg">
```
- **Yang boleh diubah:** nilai `content` judul, deskripsi, dan domain gambar. **Jangan diubah:** `summary_large_image` atau nama tag.
- **Langkah pemeriksaan:** pastikan URL gambar mengarah ke file JPEG publik.

#### G. Heading Utama (`<h1>`) — `tentang-operator.html`
- **File aktual:** `pages/tentang-operator.html`
- **Cari dengan Ctrl+F:** `<h1`

KODE SAAT INI:
```html
<h1 class="display-h1" data-i18n="about_title">Merancang rute dengan tenang sejak langkah pertama.</h1>
```

KODE PENGGANTI:
```html
<h1 class="display-h1" data-i18n="about_title">GANTI_DENGAN_HEADING_UTAMA_HALAMAN</h1>
```
- **Catatan penting:** pertahankan atribut `class`, `id`, dan `data-i18n`! Jika memakai `data-i18n`, perbarui juga nilai kunci yang sama di `assets/js/translations.js` (ID & EN). Halaman ini wajib memiliki tepat satu `<h1>`.
- **Langkah pemeriksaan:** pastikan hanya ada 1 `<h1>` per halaman dan terbaca jelas di HP/desktop.

#### H. Gambar & Alt Text (`<img>`) — `tentang-operator.html`
- **File aktual:** `pages/tentang-operator.html`
- **Cari dengan Ctrl+F:** `<img src=`

KODE SAAT INI:
```html
<img src="../assets/images/08-about-travel-journal.jpg" alt="Peta topografi pulau yang terlipat, buku catatan linen, kompas kuningan, dan secangkir kopi hitam di atas nampan rotan" loading="lazy" width="1280" height="960">
```

KODE PENGGANTI (hanya nilai `alt` yang diubah):
```html
<img src="../assets/images/08-about-travel-journal.jpg" alt="GANTI_DENGAN_DESKRIPSI_GAMBAR_YANG_AKURAT" loading="lazy" width="1280" height="960">
```
- **Yang boleh diubah:** teks atribut `alt`. **Jangan diubah:** `src`, `width`, `height`, `loading`, atau path file.
- **Langkah pemeriksaan:** muat ulang halaman dan pastikan seluruh gambar tampil tajam tanpa broken image.

#### J. Favicon — `tentang-operator.html`
- **File aktual:** `pages/tentang-operator.html`
- **Cari dengan Ctrl+F:** `rel="icon"`

KODE SAAT INI:
```html
<link rel="icon" href="../favicon.svg" type="image/svg+xml">
```

KODE PENGGANTI (bila mengganti ke PNG/ICO):
```html
<link rel="icon" href="../favicon.svg" type="image/svg+xml">
```
- **Yang boleh diubah:** path `href` dan `type` jika format file ikon diganti. **Langkah pemeriksaan:** refresh keras browser (`Ctrl+Shift+R`).

### Halaman: `pages/destinasi-wisata.html`

#### A. Title Tag — `destinasi-wisata.html`
- **File aktual:** `pages/destinasi-wisata.html`
- **Cari dengan Ctrl+F:** `<title>`

KODE SAAT INI:
```html
<title>Destinasi Wisata — Peta Rasa Travel</title>
```

KODE PENGGANTI:
```html
<title>GANTI_DENGAN_JUDUL_UNIK_DESTINASI_WISATA — GANTI_NAMA_BRAND</title>
```
- **Yang boleh diubah:** teks di antara `<title>` dan `</title>`. **Jangan diubah:** tag `<title>` dan `</title>`.
- **Langkah pemeriksaan:** buka halaman di browser dan pastikan judul tab sesuai serta unik antarhalaman.

#### B. Meta Description — `destinasi-wisata.html`
- **File aktual:** `pages/destinasi-wisata.html`
- **Cari dengan Ctrl+F:** `name="description"`

KODE SAAT INI:
```html
<meta name="description" content="Daftar enam destinasi kurasi Peta Rasa Travel di kategori bahari, pegunungan, budaya, dan kuliner beserta musim terbaik dan galeri Lightbox.">
```

KODE PENGGANTI:
```html
<meta name="description" content="GANTI_DENGAN_DESKRIPSI_UNIK_HALAMAN_140_SAMPAI_160_KARAKTER">
```
- **Yang boleh diubah:** nilai atribut `content`. **Jangan diubah:** `name="description"`.
- **Langkah pemeriksaan:** buka View Source (`Ctrl+U`), pastikan hanya ada satu tag description dan sesuai isi halaman.

#### C. Canonical URL — `destinasi-wisata.html`
- **File aktual:** `pages/destinasi-wisata.html`
- **Cari dengan Ctrl+F:** `rel="canonical"`

KODE SAAT INI:
```html
<link rel="canonical" href="https://petarasatravel.example/pages/destinasi-wisata.html">
```

KODE PENGGANTI:
```html
<link rel="canonical" href="https://GANTI_DENGAN_DOMAIN_FINAL/pages/destinasi-wisata.html">
```
- **Yang boleh diubah:** domain `petarasatravel.example` menjadi domain HTTPS final. **Jangan diubah:** `rel="canonical"` dan path halaman.
- **Langkah pemeriksaan:** pastikan URL canonical dapat dibuka tanpa `404` setelah publish.

#### D. Meta Robots — `destinasi-wisata.html`
- **File aktual:** `pages/destinasi-wisata.html`
- **Cari dengan Ctrl+F:** `name="robots"`

KODE SAAT INI:
```html
<meta name="robots" content="index, follow">
```

KODE PENGGANTI:
```html
<meta name="robots" content="index, follow">
```
- **Aturan:** pertahankan `index, follow` agar halaman publik dapat diindeks. Ubah ke `noindex, nofollow` hanya jika halaman sengaja disembunyikan sementara.
- **Langkah pemeriksaan:** cek View Source dan pastikan tidak ada `noindex` pada halaman produksi.

#### E. Open Graph — `destinasi-wisata.html`
- **File aktual:** `pages/destinasi-wisata.html`
- **Cari dengan Ctrl+F:** `property="og:title"`

KODE SAAT INI:
```html
<meta property="og:title" content="Destinasi Wisata — Peta Rasa Travel">
<meta property="og:description" content="Jelajahi destinasi bahari, pegunungan, budaya, dan kuliner Nusantara kurasi Peta Rasa Travel.">
<meta property="og:type" content="website">
<meta property="og:url" content="https://petarasatravel.example/pages/destinasi-wisata.html">
<meta property="og:image" content="https://petarasatravel.example/assets/images/02-dest-raja-ampat-lagoon.jpg">
<meta property="og:locale" content="id_ID">
```

KODE PENGGANTI:
```html
<meta property="og:title" content="GANTI_DENGAN_JUDUL_HALAMAN">
<meta property="og:description" content="GANTI_DENGAN_RINGKASAN_HALAMAN">
<meta property="og:type" content="website">
<meta property="og:url" content="https://GANTI_DENGAN_DOMAIN_FINAL/pages/destinasi-wisata.html">
<meta property="og:image" content="https://GANTI_DENGAN_DOMAIN_FINAL/assets/images/02-dest-raja-ampat-lagoon.jpg">
<meta property="og:locale" content="id_ID">
```
- **Yang boleh diubah:** nilai `content` (terutama domain pada `og:url` dan `og:image`). **Jangan diubah:** atribut `property`.
- **Langkah pemeriksaan:** pastikan URL `og:image` dapat diakses publik saat diuji di debugger tautan WhatsApp/Facebook.

#### F. Twitter/X Card — `destinasi-wisata.html`
- **File aktual:** `pages/destinasi-wisata.html`
- **Cari dengan Ctrl+F:** `name="twitter:card"`

KODE SAAT INI:
```html
<meta name="twitter:card" content="summary_large_image">
<meta name="twitter:title" content="Destinasi Wisata — Peta Rasa Travel">
<meta name="twitter:description" content="Enam destinasi pilihan dari Raja Ampat hingga Yogyakarta dan Bali.">
<meta name="twitter:image" content="https://petarasatravel.example/assets/images/02-dest-raja-ampat-lagoon.jpg">
```

KODE PENGGANTI:
```html
<meta name="twitter:card" content="summary_large_image">
<meta name="twitter:title" content="GANTI_DENGAN_JUDUL_HALAMAN">
<meta name="twitter:description" content="GANTI_DENGAN_RINGKASAN_HALAMAN">
<meta name="twitter:image" content="https://GANTI_DENGAN_DOMAIN_FINAL/assets/images/02-dest-raja-ampat-lagoon.jpg">
```
- **Yang boleh diubah:** nilai `content` judul, deskripsi, dan domain gambar. **Jangan diubah:** `summary_large_image` atau nama tag.
- **Langkah pemeriksaan:** pastikan URL gambar mengarah ke file JPEG publik.

#### G. Heading Utama (`<h1>`) — `destinasi-wisata.html`
- **File aktual:** `pages/destinasi-wisata.html`
- **Cari dengan Ctrl+F:** `<h1`

KODE SAAT INI:
```html
<h1 class="display-h1" data-i18n="dest_title">Pilih lanskap dan ritme perjalanan Anda.</h1>
```

KODE PENGGANTI:
```html
<h1 class="display-h1" data-i18n="dest_title">GANTI_DENGAN_HEADING_UTAMA_HALAMAN</h1>
```
- **Catatan penting:** pertahankan atribut `class`, `id`, dan `data-i18n`! Jika memakai `data-i18n`, perbarui juga nilai kunci yang sama di `assets/js/translations.js` (ID & EN). Halaman ini wajib memiliki tepat satu `<h1>`.
- **Langkah pemeriksaan:** pastikan hanya ada 1 `<h1>` per halaman dan terbaca jelas di HP/desktop.

#### H. Gambar & Alt Text (`<img>`) — `destinasi-wisata.html`
- **File aktual:** `pages/destinasi-wisata.html`
- **Cari dengan Ctrl+F:** `<img src=`

KODE SAAT INI:
```html
<img src="../assets/images/02-dest-raja-ampat-lagoon.jpg" alt="Laguna biru jernih dikelilingi tebing karst hijau dan perahu kayu lokal di Raja Ampat" loading="lazy" width="1280" height="960">
<img src="../assets/images/03-dest-dieng-highlands.jpg" alt="Kabut pagi melintasi lembah hijau bertingkat dan punggungan gunung di Dataran Tinggi Dieng" loading="lazy" width="1280" height="960">
<img src="../assets/images/04-dest-jogja-heritage.jpg" alt="Halaman pendopo kayu tradisional berukir dengan atap limasan dan taman tropis di Yogyakarta" loading="lazy" width="1280" height="960">
<img src="../assets/images/05-dest-tanah-lot-coast.jpg" alt="Siluet pura di atas tebing karang laut saat matahari terbenam di pesisir Tanah Lot Bali" loading="lazy" width="1200" height="900">
<img src="../assets/images/06-dest-bedugul-lake.jpg" alt="Pura bertingkat di tepi Danau Bratan Bedugul yang tenang dengan kabut tipis pegunungan" loading="lazy" width="1200" height="900">
<img src="../assets/images/07-dest-culinary-trail.jpg" alt="Sajian sate bakaran rempah Nusantara dengan sambal merah dan lalapan panggang di atas meja kayu" loading="lazy" width="1200" height="900">
```

KODE PENGGANTI (hanya nilai `alt` yang diubah):
```html
<img src="../assets/images/02-dest-raja-ampat-lagoon.jpg" alt="GANTI_DENGAN_DESKRIPSI_GAMBAR_YANG_AKURAT" loading="lazy" width="1280" height="960">
<img src="../assets/images/03-dest-dieng-highlands.jpg" alt="GANTI_DENGAN_DESKRIPSI_GAMBAR_YANG_AKURAT" loading="lazy" width="1280" height="960">
<img src="../assets/images/04-dest-jogja-heritage.jpg" alt="GANTI_DENGAN_DESKRIPSI_GAMBAR_YANG_AKURAT" loading="lazy" width="1280" height="960">
<img src="../assets/images/05-dest-tanah-lot-coast.jpg" alt="GANTI_DENGAN_DESKRIPSI_GAMBAR_YANG_AKURAT" loading="lazy" width="1200" height="900">
<img src="../assets/images/06-dest-bedugul-lake.jpg" alt="GANTI_DENGAN_DESKRIPSI_GAMBAR_YANG_AKURAT" loading="lazy" width="1200" height="900">
<img src="../assets/images/07-dest-culinary-trail.jpg" alt="GANTI_DENGAN_DESKRIPSI_GAMBAR_YANG_AKURAT" loading="lazy" width="1200" height="900">
```
- **Yang boleh diubah:** teks atribut `alt`. **Jangan diubah:** `src`, `width`, `height`, `loading`, atau path file.
- **Langkah pemeriksaan:** muat ulang halaman dan pastikan seluruh gambar tampil tajam tanpa broken image.

#### J. Favicon — `destinasi-wisata.html`
- **File aktual:** `pages/destinasi-wisata.html`
- **Cari dengan Ctrl+F:** `rel="icon"`

KODE SAAT INI:
```html
<link rel="icon" href="../favicon.svg" type="image/svg+xml">
```

KODE PENGGANTI (bila mengganti ke PNG/ICO):
```html
<link rel="icon" href="../favicon.svg" type="image/svg+xml">
```
- **Yang boleh diubah:** path `href` dan `type` jika format file ikon diganti. **Langkah pemeriksaan:** refresh keras browser (`Ctrl+Shift+R`).

### Halaman: `pages/detail-destinasi.html`

#### A. Title Tag — `detail-destinasi.html`
- **File aktual:** `pages/detail-destinasi.html`
- **Cari dengan Ctrl+F:** `<title>`

KODE SAAT INI:
```html
<title>Detail Destinasi — Peta Rasa Travel</title>
```

KODE PENGGANTI:
```html
<title>GANTI_DENGAN_JUDUL_UNIK_DETAIL_DESTINASI — GANTI_NAMA_BRAND</title>
```
- **Yang boleh diubah:** teks di antara `<title>` dan `</title>`. **Jangan diubah:** tag `<title>` dan `</title>`.
- **Langkah pemeriksaan:** buka halaman di browser dan pastikan judul tab sesuai serta unik antarhalaman.

#### B. Meta Description — `detail-destinasi.html`
- **File aktual:** `pages/detail-destinasi.html`
- **Cari dengan Ctrl+F:** `name="description"`

KODE SAAT INI:
```html
<meta name="description" content="Lembar detail destinasi Peta Rasa Travel lengkap dengan koordinat, musim terbaik, durasi ideal, akses menuju lokasi, aktivitas utama, dan tips wisata.">
```

KODE PENGGANTI:
```html
<meta name="description" content="GANTI_DENGAN_DESKRIPSI_UNIK_HALAMAN_140_SAMPAI_160_KARAKTER">
```
- **Yang boleh diubah:** nilai atribut `content`. **Jangan diubah:** `name="description"`.
- **Langkah pemeriksaan:** buka View Source (`Ctrl+U`), pastikan hanya ada satu tag description dan sesuai isi halaman.

#### C. Canonical URL — `detail-destinasi.html`
- **File aktual:** `pages/detail-destinasi.html`
- **Cari dengan Ctrl+F:** `rel="canonical"`

KODE SAAT INI:
```html
<link rel="canonical" href="https://petarasatravel.example/pages/detail-destinasi.html">
```

KODE PENGGANTI:
```html
<link rel="canonical" href="https://GANTI_DENGAN_DOMAIN_FINAL/pages/detail-destinasi.html">
```
- **Yang boleh diubah:** domain `petarasatravel.example` menjadi domain HTTPS final. **Jangan diubah:** `rel="canonical"` dan path halaman.
- **Langkah pemeriksaan:** pastikan URL canonical dapat dibuka tanpa `404` setelah publish.

#### D. Meta Robots — `detail-destinasi.html`
- **File aktual:** `pages/detail-destinasi.html`
- **Cari dengan Ctrl+F:** `name="robots"`

KODE SAAT INI:
```html
<meta name="robots" content="index, follow">
```

KODE PENGGANTI:
```html
<meta name="robots" content="index, follow">
```
- **Aturan:** pertahankan `index, follow` agar halaman publik dapat diindeks. Ubah ke `noindex, nofollow` hanya jika halaman sengaja disembunyikan sementara.
- **Langkah pemeriksaan:** cek View Source dan pastikan tidak ada `noindex` pada halaman produksi.

#### E. Open Graph — `detail-destinasi.html`
- **File aktual:** `pages/detail-destinasi.html`
- **Cari dengan Ctrl+F:** `property="og:title"`

KODE SAAT INI:
```html
<meta property="og:title" content="Detail Destinasi — Peta Rasa Travel">
<meta property="og:description" content="Panduan akses lokasi, aktivitas, durasi kunjungan, dan tips praktis setiap destinasi Peta Rasa Travel.">
<meta property="og:type" content="article">
<meta property="og:url" content="https://petarasatravel.example/pages/detail-destinasi.html">
<meta property="og:image" content="https://petarasatravel.example/assets/images/02-dest-raja-ampat-lagoon.jpg">
<meta property="og:locale" content="id_ID">
```

KODE PENGGANTI:
```html
<meta property="og:title" content="GANTI_DENGAN_JUDUL_HALAMAN">
<meta property="og:description" content="GANTI_DENGAN_RINGKASAN_HALAMAN">
<meta property="og:type" content="article">
<meta property="og:url" content="https://GANTI_DENGAN_DOMAIN_FINAL/pages/detail-destinasi.html">
<meta property="og:image" content="https://GANTI_DENGAN_DOMAIN_FINAL/assets/images/02-dest-raja-ampat-lagoon.jpg">
<meta property="og:locale" content="id_ID">
```
- **Yang boleh diubah:** nilai `content` (terutama domain pada `og:url` dan `og:image`). **Jangan diubah:** atribut `property`.
- **Langkah pemeriksaan:** pastikan URL `og:image` dapat diakses publik saat diuji di debugger tautan WhatsApp/Facebook.

#### F. Twitter/X Card — `detail-destinasi.html`
- **File aktual:** `pages/detail-destinasi.html`
- **Cari dengan Ctrl+F:** `name="twitter:card"`

KODE SAAT INI:
```html
<meta name="twitter:card" content="summary_large_image">
<meta name="twitter:title" content="Detail Destinasi — Peta Rasa Travel">
<meta name="twitter:description" content="Highlight lokasi, aktivitas, akses, dan tips wisata.">
<meta name="twitter:image" content="https://petarasatravel.example/assets/images/02-dest-raja-ampat-lagoon.jpg">
```

KODE PENGGANTI:
```html
<meta name="twitter:card" content="summary_large_image">
<meta name="twitter:title" content="GANTI_DENGAN_JUDUL_HALAMAN">
<meta name="twitter:description" content="GANTI_DENGAN_RINGKASAN_HALAMAN">
<meta name="twitter:image" content="https://GANTI_DENGAN_DOMAIN_FINAL/assets/images/02-dest-raja-ampat-lagoon.jpg">
```
- **Yang boleh diubah:** nilai `content` judul, deskripsi, dan domain gambar. **Jangan diubah:** `summary_large_image` atau nama tag.
- **Langkah pemeriksaan:** pastikan URL gambar mengarah ke file JPEG publik.

#### G. Heading Utama (`<h1>`) — `detail-destinasi.html`
- **File aktual:** `pages/detail-destinasi.html`
- **Cari dengan Ctrl+F:** `<h1`

KODE SAAT INI:
```html
<h1 id="dd-title" class="display-h1" style="margin-top:8px;">Teluk Karst Raja Ampat</h1>
```

KODE PENGGANTI:
```html
<h1 id="dd-title" class="display-h1" style="margin-top:8px;">GANTI_DENGAN_HEADING_UTAMA_HALAMAN</h1>
```
- **Catatan penting:** pertahankan atribut `class`, `id`, dan `data-i18n`! Jika memakai `data-i18n`, perbarui juga nilai kunci yang sama di `assets/js/translations.js` (ID & EN). Halaman ini wajib memiliki tepat satu `<h1>`.
- **Langkah pemeriksaan:** pastikan hanya ada 1 `<h1>` per halaman dan terbaca jelas di HP/desktop.

#### H. Gambar & Alt Text (`<img>`) — `detail-destinasi.html`
- **TIDAK ADA `<img>` STATIS** pada file HTML ini. Gambar & `alt` text dirender dinamis oleh `assets/js/main.js` dari data `assets/js/translations.js` (`altId`/`altEn` atau `titleId`/`titleEn`).

#### J. Favicon — `detail-destinasi.html`
- **File aktual:** `pages/detail-destinasi.html`
- **Cari dengan Ctrl+F:** `rel="icon"`

KODE SAAT INI:
```html
<link rel="icon" href="../favicon.svg" type="image/svg+xml">
```

KODE PENGGANTI (bila mengganti ke PNG/ICO):
```html
<link rel="icon" href="../favicon.svg" type="image/svg+xml">
```
- **Yang boleh diubah:** path `href` dan `type` jika format file ikon diganti. **Langkah pemeriksaan:** refresh keras browser (`Ctrl+Shift+R`).

### Halaman: `pages/paket-perjalanan.html`

#### A. Title Tag — `paket-perjalanan.html`
- **File aktual:** `pages/paket-perjalanan.html`
- **Cari dengan Ctrl+F:** `<title>`

KODE SAAT INI:
```html
<title>Paket Perjalanan — Peta Rasa Travel</title>
```

KODE PENGGANTI:
```html
<title>GANTI_DENGAN_JUDUL_UNIK_PAKET_PERJALANAN — GANTI_NAMA_BRAND</title>
```
- **Yang boleh diubah:** teks di antara `<title>` dan `</title>`. **Jangan diubah:** tag `<title>` dan `</title>`.
- **Langkah pemeriksaan:** buka halaman di browser dan pastikan judul tab sesuai serta unik antarhalaman.

#### B. Meta Description — `paket-perjalanan.html`
- **File aktual:** `pages/paket-perjalanan.html`
- **Cari dengan Ctrl+F:** `name="description"`

KODE SAAT INI:
```html
<meta name="description" content="Pilihan paket perjalanan kelompok kecil Peta Rasa Travel lengkap dengan durasi, harga indikatif demo, fasilitas termasuk dan tidak termasuk, serta syarat.">
```

KODE PENGGANTI:
```html
<meta name="description" content="GANTI_DENGAN_DESKRIPSI_UNIK_HALAMAN_140_SAMPAI_160_KARAKTER">
```
- **Yang boleh diubah:** nilai atribut `content`. **Jangan diubah:** `name="description"`.
- **Langkah pemeriksaan:** buka View Source (`Ctrl+U`), pastikan hanya ada satu tag description dan sesuai isi halaman.

#### C. Canonical URL — `paket-perjalanan.html`
- **File aktual:** `pages/paket-perjalanan.html`
- **Cari dengan Ctrl+F:** `rel="canonical"`

KODE SAAT INI:
```html
<link rel="canonical" href="https://petarasatravel.example/pages/paket-perjalanan.html">
```

KODE PENGGANTI:
```html
<link rel="canonical" href="https://GANTI_DENGAN_DOMAIN_FINAL/pages/paket-perjalanan.html">
```
- **Yang boleh diubah:** domain `petarasatravel.example` menjadi domain HTTPS final. **Jangan diubah:** `rel="canonical"` dan path halaman.
- **Langkah pemeriksaan:** pastikan URL canonical dapat dibuka tanpa `404` setelah publish.

#### D. Meta Robots — `paket-perjalanan.html`
- **File aktual:** `pages/paket-perjalanan.html`
- **Cari dengan Ctrl+F:** `name="robots"`

KODE SAAT INI:
```html
<meta name="robots" content="index, follow">
```

KODE PENGGANTI:
```html
<meta name="robots" content="index, follow">
```
- **Aturan:** pertahankan `index, follow` agar halaman publik dapat diindeks. Ubah ke `noindex, nofollow` hanya jika halaman sengaja disembunyikan sementara.
- **Langkah pemeriksaan:** cek View Source dan pastikan tidak ada `noindex` pada halaman produksi.

#### E. Open Graph — `paket-perjalanan.html`
- **File aktual:** `pages/paket-perjalanan.html`
- **Cari dengan Ctrl+F:** `property="og:title"`

KODE SAAT INI:
```html
<meta property="og:title" content="Paket Perjalanan — Peta Rasa Travel">
<meta property="og:description" content="Empat paket perjalanan contoh dengan fasilitas transparan dan harga indikatif demo.">
<meta property="og:type" content="website">
<meta property="og:url" content="https://petarasatravel.example/pages/paket-perjalanan.html">
<meta property="og:image" content="https://petarasatravel.example/assets/images/01-hero-archipelago-coast.jpg">
<meta property="og:locale" content="id_ID">
```

KODE PENGGANTI:
```html
<meta property="og:title" content="GANTI_DENGAN_JUDUL_HALAMAN">
<meta property="og:description" content="GANTI_DENGAN_RINGKASAN_HALAMAN">
<meta property="og:type" content="website">
<meta property="og:url" content="https://GANTI_DENGAN_DOMAIN_FINAL/pages/paket-perjalanan.html">
<meta property="og:image" content="https://GANTI_DENGAN_DOMAIN_FINAL/assets/images/01-hero-archipelago-coast.jpg">
<meta property="og:locale" content="id_ID">
```
- **Yang boleh diubah:** nilai `content` (terutama domain pada `og:url` dan `og:image`). **Jangan diubah:** atribut `property`.
- **Langkah pemeriksaan:** pastikan URL `og:image` dapat diakses publik saat diuji di debugger tautan WhatsApp/Facebook.

#### F. Twitter/X Card — `paket-perjalanan.html`
- **File aktual:** `pages/paket-perjalanan.html`
- **Cari dengan Ctrl+F:** `name="twitter:card"`

KODE SAAT INI:
```html
<meta name="twitter:card" content="summary_large_image">
<meta name="twitter:title" content="Paket Perjalanan — Peta Rasa Travel">
<meta name="twitter:description" content="Paket 2–3 hari dan 4–5 hari kelompok kecil dengan rincian terbuka.">
<meta name="twitter:image" content="https://petarasatravel.example/assets/images/01-hero-archipelago-coast.jpg">
```

KODE PENGGANTI:
```html
<meta name="twitter:card" content="summary_large_image">
<meta name="twitter:title" content="GANTI_DENGAN_JUDUL_HALAMAN">
<meta name="twitter:description" content="GANTI_DENGAN_RINGKASAN_HALAMAN">
<meta name="twitter:image" content="https://GANTI_DENGAN_DOMAIN_FINAL/assets/images/01-hero-archipelago-coast.jpg">
```
- **Yang boleh diubah:** nilai `content` judul, deskripsi, dan domain gambar. **Jangan diubah:** `summary_large_image` atau nama tag.
- **Langkah pemeriksaan:** pastikan URL gambar mengarah ke file JPEG publik.

#### G. Heading Utama (`<h1>`) — `paket-perjalanan.html`
- **File aktual:** `pages/paket-perjalanan.html`
- **Cari dengan Ctrl+F:** `<h1`

KODE SAAT INI:
```html
<h1 class="display-h1" data-i18n="pkg_title">Paket kelompok kecil dengan rincian terbuka.</h1>
```

KODE PENGGANTI:
```html
<h1 class="display-h1" data-i18n="pkg_title">GANTI_DENGAN_HEADING_UTAMA_HALAMAN</h1>
```
- **Catatan penting:** pertahankan atribut `class`, `id`, dan `data-i18n`! Jika memakai `data-i18n`, perbarui juga nilai kunci yang sama di `assets/js/translations.js` (ID & EN). Halaman ini wajib memiliki tepat satu `<h1>`.
- **Langkah pemeriksaan:** pastikan hanya ada 1 `<h1>` per halaman dan terbaca jelas di HP/desktop.

#### H. Gambar & Alt Text (`<img>`) — `paket-perjalanan.html`
- **TIDAK DIGUNAKAN** pada halaman ini (menggunakan komposisi tipografi neo-brutalist untuk menjaga batas tepat 10 foto).

#### J. Favicon — `paket-perjalanan.html`
- **File aktual:** `pages/paket-perjalanan.html`
- **Cari dengan Ctrl+F:** `rel="icon"`

KODE SAAT INI:
```html
<link rel="icon" href="../favicon.svg" type="image/svg+xml">
```

KODE PENGGANTI (bila mengganti ke PNG/ICO):
```html
<link rel="icon" href="../favicon.svg" type="image/svg+xml">
```
- **Yang boleh diubah:** path `href` dan `type` jika format file ikon diganti. **Langkah pemeriksaan:** refresh keras browser (`Ctrl+Shift+R`).

### Halaman: `pages/detail-paket.html`

#### A. Title Tag — `detail-paket.html`
- **File aktual:** `pages/detail-paket.html`
- **Cari dengan Ctrl+F:** `<title>`

KODE SAAT INI:
```html
<title>Detail Paket &amp; Itinerary — Peta Rasa Travel</title>
```

KODE PENGGANTI:
```html
<title>GANTI_DENGAN_JUDUL_UNIK_DETAIL_PAKET — GANTI_NAMA_BRAND</title>
```
- **Yang boleh diubah:** teks di antara `<title>` dan `</title>`. **Jangan diubah:** tag `<title>` dan `</title>`.
- **Langkah pemeriksaan:** buka halaman di browser dan pastikan judul tab sesuai serta unik antarhalaman.

#### B. Meta Description — `detail-paket.html`
- **File aktual:** `pages/detail-paket.html`
- **Cari dengan Ctrl+F:** `name="description"`

KODE SAAT INI:
```html
<meta name="description" content="Rundown perjalanan harian, jadwal kunjungan, akomodasi, fasilitas termasuk dan tidak termasuk, serta formulir konsultasi WhatsApp demo.">
```

KODE PENGGANTI:
```html
<meta name="description" content="GANTI_DENGAN_DESKRIPSI_UNIK_HALAMAN_140_SAMPAI_160_KARAKTER">
```
- **Yang boleh diubah:** nilai atribut `content`. **Jangan diubah:** `name="description"`.
- **Langkah pemeriksaan:** buka View Source (`Ctrl+U`), pastikan hanya ada satu tag description dan sesuai isi halaman.

#### C. Canonical URL — `detail-paket.html`
- **File aktual:** `pages/detail-paket.html`
- **Cari dengan Ctrl+F:** `rel="canonical"`

KODE SAAT INI:
```html
<link rel="canonical" href="https://petarasatravel.example/pages/detail-paket.html">
```

KODE PENGGANTI:
```html
<link rel="canonical" href="https://GANTI_DENGAN_DOMAIN_FINAL/pages/detail-paket.html">
```
- **Yang boleh diubah:** domain `petarasatravel.example` menjadi domain HTTPS final. **Jangan diubah:** `rel="canonical"` dan path halaman.
- **Langkah pemeriksaan:** pastikan URL canonical dapat dibuka tanpa `404` setelah publish.

#### D. Meta Robots — `detail-paket.html`
- **File aktual:** `pages/detail-paket.html`
- **Cari dengan Ctrl+F:** `name="robots"`

KODE SAAT INI:
```html
<meta name="robots" content="index, follow">
```

KODE PENGGANTI:
```html
<meta name="robots" content="index, follow">
```
- **Aturan:** pertahankan `index, follow` agar halaman publik dapat diindeks. Ubah ke `noindex, nofollow` hanya jika halaman sengaja disembunyikan sementara.
- **Langkah pemeriksaan:** cek View Source dan pastikan tidak ada `noindex` pada halaman produksi.

#### E. Open Graph — `detail-paket.html`
- **File aktual:** `pages/detail-paket.html`
- **Cari dengan Ctrl+F:** `property="og:title"`

KODE SAAT INI:
```html
<meta property="og:title" content="Detail Paket &amp; Itinerary — Peta Rasa Travel">
<meta property="og:description" content="Jadwal perjalanan per hari, fasilitas lengkap, dan konsultasi rute Peta Rasa Travel.">
<meta property="og:type" content="article">
<meta property="og:url" content="https://petarasatravel.example/pages/detail-paket.html">
<meta property="og:image" content="https://petarasatravel.example/assets/images/02-dest-raja-ampat-lagoon.jpg">
<meta property="og:locale" content="id_ID">
```

KODE PENGGANTI:
```html
<meta property="og:title" content="GANTI_DENGAN_JUDUL_HALAMAN">
<meta property="og:description" content="GANTI_DENGAN_RINGKASAN_HALAMAN">
<meta property="og:type" content="article">
<meta property="og:url" content="https://GANTI_DENGAN_DOMAIN_FINAL/pages/detail-paket.html">
<meta property="og:image" content="https://GANTI_DENGAN_DOMAIN_FINAL/assets/images/02-dest-raja-ampat-lagoon.jpg">
<meta property="og:locale" content="id_ID">
```
- **Yang boleh diubah:** nilai `content` (terutama domain pada `og:url` dan `og:image`). **Jangan diubah:** atribut `property`.
- **Langkah pemeriksaan:** pastikan URL `og:image` dapat diakses publik saat diuji di debugger tautan WhatsApp/Facebook.

#### F. Twitter/X Card — `detail-paket.html`
- **File aktual:** `pages/detail-paket.html`
- **Cari dengan Ctrl+F:** `name="twitter:card"`

KODE SAAT INI:
```html
<meta name="twitter:card" content="summary_large_image">
<meta name="twitter:title" content="Detail Paket &amp; Itinerary — Peta Rasa Travel">
<meta name="twitter:description" content="Rundown harian, penginapan, dan formulir konsultasi WhatsApp demo.">
<meta name="twitter:image" content="https://petarasatravel.example/assets/images/02-dest-raja-ampat-lagoon.jpg">
```

KODE PENGGANTI:
```html
<meta name="twitter:card" content="summary_large_image">
<meta name="twitter:title" content="GANTI_DENGAN_JUDUL_HALAMAN">
<meta name="twitter:description" content="GANTI_DENGAN_RINGKASAN_HALAMAN">
<meta name="twitter:image" content="https://GANTI_DENGAN_DOMAIN_FINAL/assets/images/02-dest-raja-ampat-lagoon.jpg">
```
- **Yang boleh diubah:** nilai `content` judul, deskripsi, dan domain gambar. **Jangan diubah:** `summary_large_image` atau nama tag.
- **Langkah pemeriksaan:** pastikan URL gambar mengarah ke file JPEG publik.

#### G. Heading Utama (`<h1>`) — `detail-paket.html`
- **File aktual:** `pages/detail-paket.html`
- **Cari dengan Ctrl+F:** `<h1`

KODE SAAT INI:
```html
<h1 id="dp-title" class="display-h1" style="margin-top:8px;">Rute Bahari Raja Ampat 4H3M</h1>
```

KODE PENGGANTI:
```html
<h1 id="dp-title" class="display-h1" style="margin-top:8px;">GANTI_DENGAN_HEADING_UTAMA_HALAMAN</h1>
```
- **Catatan penting:** pertahankan atribut `class`, `id`, dan `data-i18n`! Jika memakai `data-i18n`, perbarui juga nilai kunci yang sama di `assets/js/translations.js` (ID & EN). Halaman ini wajib memiliki tepat satu `<h1>`.
- **Langkah pemeriksaan:** pastikan hanya ada 1 `<h1>` per halaman dan terbaca jelas di HP/desktop.

#### H. Gambar & Alt Text (`<img>`) — `detail-paket.html`
- **TIDAK ADA `<img>` STATIS** pada file HTML ini. Gambar & `alt` text dirender dinamis oleh `assets/js/main.js` dari data `assets/js/translations.js` (`altId`/`altEn` atau `titleId`/`titleEn`).

#### J. Favicon — `detail-paket.html`
- **File aktual:** `pages/detail-paket.html`
- **Cari dengan Ctrl+F:** `rel="icon"`

KODE SAAT INI:
```html
<link rel="icon" href="../favicon.svg" type="image/svg+xml">
```

KODE PENGGANTI (bila mengganti ke PNG/ICO):
```html
<link rel="icon" href="../favicon.svg" type="image/svg+xml">
```
- **Yang boleh diubah:** path `href` dan `type` jika format file ikon diganti. **Langkah pemeriksaan:** refresh keras browser (`Ctrl+Shift+R`).

### Halaman: `pages/aktivitas-pengalaman.html`

#### A. Title Tag — `aktivitas-pengalaman.html`
- **File aktual:** `pages/aktivitas-pengalaman.html`
- **Cari dengan Ctrl+F:** `<title>`

KODE SAAT INI:
```html
<title>Aktivitas &amp; Pengalaman — Peta Rasa Travel</title>
```

KODE PENGGANTI:
```html
<title>GANTI_DENGAN_JUDUL_UNIK_AKTIVITAS_PENGALAMAN — GANTI_NAMA_BRAND</title>
```
- **Yang boleh diubah:** teks di antara `<title>` dan `</title>`. **Jangan diubah:** tag `<title>` dan `</title>`.
- **Langkah pemeriksaan:** buka halaman di browser dan pastikan judul tab sesuai serta unik antarhalaman.

#### B. Meta Description — `aktivitas-pengalaman.html`
- **File aktual:** `pages/aktivitas-pengalaman.html`
- **Cari dengan Ctrl+F:** `name="description"`

KODE SAAT INI:
```html
<meta name="description" content="Pilihan aktivitas bahari snorkeling, trekking ringan pegunungan, lokakarya batik tulis, serta tur kuliner pasar subuh bersama Peta Rasa Travel.">
```

KODE PENGGANTI:
```html
<meta name="description" content="GANTI_DENGAN_DESKRIPSI_UNIK_HALAMAN_140_SAMPAI_160_KARAKTER">
```
- **Yang boleh diubah:** nilai atribut `content`. **Jangan diubah:** `name="description"`.
- **Langkah pemeriksaan:** buka View Source (`Ctrl+U`), pastikan hanya ada satu tag description dan sesuai isi halaman.

#### C. Canonical URL — `aktivitas-pengalaman.html`
- **File aktual:** `pages/aktivitas-pengalaman.html`
- **Cari dengan Ctrl+F:** `rel="canonical"`

KODE SAAT INI:
```html
<link rel="canonical" href="https://petarasatravel.example/pages/aktivitas-pengalaman.html">
```

KODE PENGGANTI:
```html
<link rel="canonical" href="https://GANTI_DENGAN_DOMAIN_FINAL/pages/aktivitas-pengalaman.html">
```
- **Yang boleh diubah:** domain `petarasatravel.example` menjadi domain HTTPS final. **Jangan diubah:** `rel="canonical"` dan path halaman.
- **Langkah pemeriksaan:** pastikan URL canonical dapat dibuka tanpa `404` setelah publish.

#### D. Meta Robots — `aktivitas-pengalaman.html`
- **File aktual:** `pages/aktivitas-pengalaman.html`
- **Cari dengan Ctrl+F:** `name="robots"`

KODE SAAT INI:
```html
<meta name="robots" content="index, follow">
```

KODE PENGGANTI:
```html
<meta name="robots" content="index, follow">
```
- **Aturan:** pertahankan `index, follow` agar halaman publik dapat diindeks. Ubah ke `noindex, nofollow` hanya jika halaman sengaja disembunyikan sementara.
- **Langkah pemeriksaan:** cek View Source dan pastikan tidak ada `noindex` pada halaman produksi.

#### E. Open Graph — `aktivitas-pengalaman.html`
- **File aktual:** `pages/aktivitas-pengalaman.html`
- **Cari dengan Ctrl+F:** `property="og:title"`

KODE SAAT INI:
```html
<meta property="og:title" content="Aktivitas &amp; Pengalaman — Peta Rasa Travel">
<meta property="og:description" content="Snorkeling, trekking ringan, kriya lokal, dan jejak kuliner lapangan bersama pemandu lokal.">
<meta property="og:type" content="website">
<meta property="og:url" content="https://petarasatravel.example/pages/aktivitas-pengalaman.html">
<meta property="og:image" content="https://petarasatravel.example/assets/images/09-activity-snorkeling-reef.jpg">
<meta property="og:locale" content="id_ID">
```

KODE PENGGANTI:
```html
<meta property="og:title" content="GANTI_DENGAN_JUDUL_HALAMAN">
<meta property="og:description" content="GANTI_DENGAN_RINGKASAN_HALAMAN">
<meta property="og:type" content="website">
<meta property="og:url" content="https://GANTI_DENGAN_DOMAIN_FINAL/pages/aktivitas-pengalaman.html">
<meta property="og:image" content="https://GANTI_DENGAN_DOMAIN_FINAL/assets/images/09-activity-snorkeling-reef.jpg">
<meta property="og:locale" content="id_ID">
```
- **Yang boleh diubah:** nilai `content` (terutama domain pada `og:url` dan `og:image`). **Jangan diubah:** atribut `property`.
- **Langkah pemeriksaan:** pastikan URL `og:image` dapat diakses publik saat diuji di debugger tautan WhatsApp/Facebook.

#### F. Twitter/X Card — `aktivitas-pengalaman.html`
- **File aktual:** `pages/aktivitas-pengalaman.html`
- **Cari dengan Ctrl+F:** `name="twitter:card"`

KODE SAAT INI:
```html
<meta name="twitter:card" content="summary_large_image">
<meta name="twitter:title" content="Aktivitas &amp; Pengalaman — Peta Rasa Travel">
<meta name="twitter:description" content="Snorkeling, jalan pagi pegunungan, lokakarya kriya, dan kuliner lokal.">
<meta name="twitter:image" content="https://petarasatravel.example/assets/images/09-activity-snorkeling-reef.jpg">
```

KODE PENGGANTI:
```html
<meta name="twitter:card" content="summary_large_image">
<meta name="twitter:title" content="GANTI_DENGAN_JUDUL_HALAMAN">
<meta name="twitter:description" content="GANTI_DENGAN_RINGKASAN_HALAMAN">
<meta name="twitter:image" content="https://GANTI_DENGAN_DOMAIN_FINAL/assets/images/09-activity-snorkeling-reef.jpg">
```
- **Yang boleh diubah:** nilai `content` judul, deskripsi, dan domain gambar. **Jangan diubah:** `summary_large_image` atau nama tag.
- **Langkah pemeriksaan:** pastikan URL gambar mengarah ke file JPEG publik.

#### G. Heading Utama (`<h1>`) — `aktivitas-pengalaman.html`
- **File aktual:** `pages/aktivitas-pengalaman.html`
- **Cari dengan Ctrl+F:** `<h1`

KODE SAAT INI:
```html
<h1 class="display-h1" data-i18n="act_title">Bukan sekadar foto, tapi keterlibatan langsung.</h1>
```

KODE PENGGANTI:
```html
<h1 class="display-h1" data-i18n="act_title">GANTI_DENGAN_HEADING_UTAMA_HALAMAN</h1>
```
- **Catatan penting:** pertahankan atribut `class`, `id`, dan `data-i18n`! Jika memakai `data-i18n`, perbarui juga nilai kunci yang sama di `assets/js/translations.js` (ID & EN). Halaman ini wajib memiliki tepat satu `<h1>`.
- **Langkah pemeriksaan:** pastikan hanya ada 1 `<h1>` per halaman dan terbaca jelas di HP/desktop.

#### H. Gambar & Alt Text (`<img>`) — `aktivitas-pengalaman.html`
- **File aktual:** `pages/aktivitas-pengalaman.html`
- **Cari dengan Ctrl+F:** `<img src=`

KODE SAAT INI:
```html
<img src="../assets/images/09-activity-snorkeling-reef.jpg" alt="Penyelam mengamati kawanan ikan bergaris kuning di sekitar dinding terumbu karang tropis" loading="lazy" width="1200" height="900">
```

KODE PENGGANTI (hanya nilai `alt` yang diubah):
```html
<img src="../assets/images/09-activity-snorkeling-reef.jpg" alt="GANTI_DENGAN_DESKRIPSI_GAMBAR_YANG_AKURAT" loading="lazy" width="1200" height="900">
```
- **Yang boleh diubah:** teks atribut `alt`. **Jangan diubah:** `src`, `width`, `height`, `loading`, atau path file.
- **Langkah pemeriksaan:** muat ulang halaman dan pastikan seluruh gambar tampil tajam tanpa broken image.

#### J. Favicon — `aktivitas-pengalaman.html`
- **File aktual:** `pages/aktivitas-pengalaman.html`
- **Cari dengan Ctrl+F:** `rel="icon"`

KODE SAAT INI:
```html
<link rel="icon" href="../favicon.svg" type="image/svg+xml">
```

KODE PENGGANTI (bila mengganti ke PNG/ICO):
```html
<link rel="icon" href="../favicon.svg" type="image/svg+xml">
```
- **Yang boleh diubah:** path `href` dan `type` jika format file ikon diganti. **Langkah pemeriksaan:** refresh keras browser (`Ctrl+Shift+R`).

### Halaman: `pages/transportasi-akomodasi.html`

#### A. Title Tag — `transportasi-akomodasi.html`
- **File aktual:** `pages/transportasi-akomodasi.html`
- **Cari dengan Ctrl+F:** `<title>`

KODE SAAT INI:
```html
<title>Transportasi &amp; Akomodasi — Peta Rasa Travel</title>
```

KODE PENGGANTI:
```html
<title>GANTI_DENGAN_JUDUL_UNIK_TRANSPORTASI_AKOMODASI — GANTI_NAMA_BRAND</title>
```
- **Yang boleh diubah:** teks di antara `<title>` dan `</title>`. **Jangan diubah:** tag `<title>` dan `</title>`.
- **Langkah pemeriksaan:** buka halaman di browser dan pastikan judul tab sesuai serta unik antarhalaman.

#### B. Meta Description — `transportasi-akomodasi.html`
- **File aktual:** `pages/transportasi-akomodasi.html`
- **Cari dengan Ctrl+F:** `name="description"`

KODE SAAT INI:
```html
<meta name="description" content="Daftar moda transportasi darat dan laut, pilihan kelas penginapan eco-lodge, heritage guesthouse, homestay pesisir, serta FAQ logistik Peta Rasa Travel.">
```

KODE PENGGANTI:
```html
<meta name="description" content="GANTI_DENGAN_DESKRIPSI_UNIK_HALAMAN_140_SAMPAI_160_KARAKTER">
```
- **Yang boleh diubah:** nilai atribut `content`. **Jangan diubah:** `name="description"`.
- **Langkah pemeriksaan:** buka View Source (`Ctrl+U`), pastikan hanya ada satu tag description dan sesuai isi halaman.

#### C. Canonical URL — `transportasi-akomodasi.html`
- **File aktual:** `pages/transportasi-akomodasi.html`
- **Cari dengan Ctrl+F:** `rel="canonical"`

KODE SAAT INI:
```html
<link rel="canonical" href="https://petarasatravel.example/pages/transportasi-akomodasi.html">
```

KODE PENGGANTI:
```html
<link rel="canonical" href="https://GANTI_DENGAN_DOMAIN_FINAL/pages/transportasi-akomodasi.html">
```
- **Yang boleh diubah:** domain `petarasatravel.example` menjadi domain HTTPS final. **Jangan diubah:** `rel="canonical"` dan path halaman.
- **Langkah pemeriksaan:** pastikan URL canonical dapat dibuka tanpa `404` setelah publish.

#### D. Meta Robots — `transportasi-akomodasi.html`
- **File aktual:** `pages/transportasi-akomodasi.html`
- **Cari dengan Ctrl+F:** `name="robots"`

KODE SAAT INI:
```html
<meta name="robots" content="index, follow">
```

KODE PENGGANTI:
```html
<meta name="robots" content="index, follow">
```
- **Aturan:** pertahankan `index, follow` agar halaman publik dapat diindeks. Ubah ke `noindex, nofollow` hanya jika halaman sengaja disembunyikan sementara.
- **Langkah pemeriksaan:** cek View Source dan pastikan tidak ada `noindex` pada halaman produksi.

#### E. Open Graph — `transportasi-akomodasi.html`
- **File aktual:** `pages/transportasi-akomodasi.html`
- **Cari dengan Ctrl+F:** `property="og:title"`

KODE SAAT INI:
```html
<meta property="og:title" content="Transportasi &amp; Akomodasi — Peta Rasa Travel">
<meta property="og:description" content="Opsi kendaraan, kapal lokal, kelas penginapan, dan panduan bagasi Peta Rasa Travel.">
<meta property="og:type" content="website">
<meta property="og:url" content="https://petarasatravel.example/pages/transportasi-akomodasi.html">
<meta property="og:image" content="https://petarasatravel.example/assets/images/10-stay-eco-lodge.jpg">
<meta property="og:locale" content="id_ID">
```

KODE PENGGANTI:
```html
<meta property="og:title" content="GANTI_DENGAN_JUDUL_HALAMAN">
<meta property="og:description" content="GANTI_DENGAN_RINGKASAN_HALAMAN">
<meta property="og:type" content="website">
<meta property="og:url" content="https://GANTI_DENGAN_DOMAIN_FINAL/pages/transportasi-akomodasi.html">
<meta property="og:image" content="https://GANTI_DENGAN_DOMAIN_FINAL/assets/images/10-stay-eco-lodge.jpg">
<meta property="og:locale" content="id_ID">
```
- **Yang boleh diubah:** nilai `content` (terutama domain pada `og:url` dan `og:image`). **Jangan diubah:** atribut `property`.
- **Langkah pemeriksaan:** pastikan URL `og:image` dapat diakses publik saat diuji di debugger tautan WhatsApp/Facebook.

#### F. Twitter/X Card — `transportasi-akomodasi.html`
- **File aktual:** `pages/transportasi-akomodasi.html`
- **Cari dengan Ctrl+F:** `name="twitter:card"`

KODE SAAT INI:
```html
<meta name="twitter:card" content="summary_large_image">
<meta name="twitter:title" content="Transportasi &amp; Akomodasi — Peta Rasa Travel">
<meta name="twitter:description" content="Armada darat/laut dan kelas akomodasi kurasi sesuai paket.">
<meta name="twitter:image" content="https://petarasatravel.example/assets/images/10-stay-eco-lodge.jpg">
```

KODE PENGGANTI:
```html
<meta name="twitter:card" content="summary_large_image">
<meta name="twitter:title" content="GANTI_DENGAN_JUDUL_HALAMAN">
<meta name="twitter:description" content="GANTI_DENGAN_RINGKASAN_HALAMAN">
<meta name="twitter:image" content="https://GANTI_DENGAN_DOMAIN_FINAL/assets/images/10-stay-eco-lodge.jpg">
```
- **Yang boleh diubah:** nilai `content` judul, deskripsi, dan domain gambar. **Jangan diubah:** `summary_large_image` atau nama tag.
- **Langkah pemeriksaan:** pastikan URL gambar mengarah ke file JPEG publik.

#### G. Heading Utama (`<h1>`) — `transportasi-akomodasi.html`
- **File aktual:** `pages/transportasi-akomodasi.html`
- **Cari dengan Ctrl+F:** `<h1`

KODE SAAT INI:
```html
<h1 class="display-h1" data-i18n="stay_title">Armada nyaman dan tempat singgah berkarakter.</h1>
```

KODE PENGGANTI:
```html
<h1 class="display-h1" data-i18n="stay_title">GANTI_DENGAN_HEADING_UTAMA_HALAMAN</h1>
```
- **Catatan penting:** pertahankan atribut `class`, `id`, dan `data-i18n`! Jika memakai `data-i18n`, perbarui juga nilai kunci yang sama di `assets/js/translations.js` (ID & EN). Halaman ini wajib memiliki tepat satu `<h1>`.
- **Langkah pemeriksaan:** pastikan hanya ada 1 `<h1>` per halaman dan terbaca jelas di HP/desktop.

#### H. Gambar & Alt Text (`<img>`) — `transportasi-akomodasi.html`
- **File aktual:** `pages/transportasi-akomodasi.html`
- **Cari dengan Ctrl+F:** `<img src=`

KODE SAAT INI:
```html
<img src="../assets/images/10-stay-eco-lodge.jpg" alt="Pintu lengkung kayu jati pada vila eco-lodge berdinding plester kapur menghadap taman tropis berlumut" loading="lazy" width="1280" height="960">
```

KODE PENGGANTI (hanya nilai `alt` yang diubah):
```html
<img src="../assets/images/10-stay-eco-lodge.jpg" alt="GANTI_DENGAN_DESKRIPSI_GAMBAR_YANG_AKURAT" loading="lazy" width="1280" height="960">
```
- **Yang boleh diubah:** teks atribut `alt`. **Jangan diubah:** `src`, `width`, `height`, `loading`, atau path file.
- **Langkah pemeriksaan:** muat ulang halaman dan pastikan seluruh gambar tampil tajam tanpa broken image.

#### J. Favicon — `transportasi-akomodasi.html`
- **File aktual:** `pages/transportasi-akomodasi.html`
- **Cari dengan Ctrl+F:** `rel="icon"`

KODE SAAT INI:
```html
<link rel="icon" href="../favicon.svg" type="image/svg+xml">
```

KODE PENGGANTI (bila mengganti ke PNG/ICO):
```html
<link rel="icon" href="../favicon.svg" type="image/svg+xml">
```
- **Yang boleh diubah:** path `href` dan `type` jika format file ikon diganti. **Langkah pemeriksaan:** refresh keras browser (`Ctrl+Shift+R`).

## 8. Technical SEO & Search Engine
| Item | Status | Lokasi File Aktual | Petunjuk |
|---|---|---|---|
| `sitemap.xml` | WAJIB DIGANTI | `sitemap.xml` | Ganti seluruh `https://petarasatravel.example` dengan domain HTTPS final setelah publish. |
| `robots.txt` | WAJIB DIGANTI | `robots.txt` | Ganti baris `Sitemap: https://petarasatravel.example/sitemap.xml` dengan domain final. |
| Google Search Console | BUTUH PIHAK KETIGA | Tidak terpasang | Pemilik memverifikasi domain di Search Console lalu mengirim `sitemap.xml`. |
| Google Business Profile | OPSIONAL | Di luar kode website | Buat/perbarui profil lokasi usaha asli jika pelanggan memenuhi syarat. |

## 9. Analytics & Tracking
- **GA4 / GTM / Meta Pixel:** TIDAK DIGUNAKAN / tidak terpasang pada demo ini. Jangan menambahkan ID fiktif; pasang hanya dengan persetujuan pemilik akun.

## 10. Fitur, Formulir & Integrasi
- **Formulir `#pr-inquiry-form` (`pages/detail-paket.html`):** BELUM AKTIF ke backend. Saat disubmit, JavaScript hanya memvalidasi input dan menghasilkan tautan pesan `wa.me`. Untuk penyimpanan data/email otomatis, hubungkan ke layanan pihak ketiga atau backend tambahan.
- **Navigasi, filter, tab, accordion, Lightbox, scroll reveal, kembali ke atas:** sudah berjalan penuh di sisi klien melalui `assets/js/main.js`.

## 11. Keamanan, Privasi & Legal
- Aktifkan HTTPS/SSL pada hosting saat publikasi.
- Tidak ada API key, password, atau kredensial rahasia di dalam kode frontend.
- Tambahkan halaman/dokumen Kebijakan Privasi & Ketentuan Layanan resmi milik bisnis jika formulir kelak terhubung ke penyimpanan data.

## 12. Performa & Aksesibilitas
- Seluruh 10 JPEG sudah dioptimalkan (`~181–337 KB` per file, total `~2,6 MB`) dan memakai atribut `loading="lazy"` (kecuali foto Hero `loading="eager"`).
- Mendukung `prefers-reduced-motion`, navigasi keyboard (`Tab`, `Escape`), skip-link, `aria-current`, dan kontras tinggi (Espresso di atas Oat & Oat di atas Moss).

## 13. Domain, Hosting & Publikasi
- Unggah seluruh isi folder `PETA_RASA_TRAVEL_WEBSITE/` ke direktori root hosting statis (tanpa folder pembungkus ganda).
- Setelah domain aktif, ganti seluruh kemunculan `petarasatravel.example` di 8 HTML, `sitemap.xml`, `robots.txt`, dan `assets/js/translations.js`.
- Paket **Signature Web Basic** tidak mencakup biaya perpanjangan domain `.com` maupun pengembangan backend lanjutan.

## 14. Pemeriksaan Akhir & Serah Terima
- Gunakan `CHECKLIST_SEBELUM_PUBLIKASI.md` sebagai lembar centang akhir sebelum menyerahkan website ke pelanggan.
