# Panduan Penggantian Website — Lembayung Villa (D078)

Panduan praktis berbahasa Indonesia untuk mengganti website demo **Lembayung Villa** menjadi website produksi milik pelanggan. Seluruh nama file, path, dan blok **KODE SAAT INI** pada bagian **7A (SEO)** diambil secara verbatim langsung dari file final di dalam paket ZIP ini.

## 1. Identitas & Branding
| Item / Bagian | Status | Data yang Harus Disiapkan | Lokasi File Aktual | Cara Mengganti | Cara Memeriksa |
|---|---|---|---|---|---|
| Nama Brand (`Lembayung Villa`) | WAJIB DIGANTI (jika brand lain) | Nama properti resmi & nama legal | Semua 8 file HTML, `assets/js/translations.js`, `favicon.svg`, `README.md` | Cari `Lembayung Villa` dengan `Ctrl+F` lalu ganti konsisten | Pastikan tidak ada nama demo tertinggal di `<title>`, sidebar rail, footer, atau JSON-LD |
| Monogram (`LV`) & Favicon | OPSIONAL | Logo / inisial properti (`SVG`/`PNG`) | `favicon.svg`, `.rail-monogram` & `.mobile-brand-mark` di semua 8 file HTML | Ganti `LV` atau timpa `favicon.svg` (`64x64`) | Hard refresh (`Ctrl+Shift+R`), cek ikon tab browser & header rail |
| Palet Warna & Tipografi | SUDAH DIKONFIGURASI (opsional diubah) | Kode HEX brand & font jika perlu | `assets/css/style.css` (`:root`), Google Fonts di semua 8 file HTML | Ubah `--slate-900`, `--glacier`, dan `--lime` di `:root` | Periksa keterbacaan teks pada mode gelap & terang di desktop dan HP |

## 2. Seluruh Konten Website
| Item / Bagian | Status | Data yang Harus Disiapkan | Lokasi File Aktual | Cara Mengganti | Cara Memeriksa |
|---|---|---|---|---|---|
| Copy Beranda, Cerita, Fasilitas, Pengalaman, Paket & Layanan | WAJIB DIGANTI | Teks resmi bisnis properti (ID & EN) | Semua 8 file HTML & `assets/js/translations.js` (`LEMBAYUNG_I18N`) | Edit teks fallback HTML dan pasangan kuncinya pada `LEMBAYUNG_I18N` | Uji tombol `ID` dan `EN` di setiap halaman; tidak boleh ada teks campuran |
| Tarif & Syarat Demo | WAJIB DIGANTI | Harga resmi musiman, jam check-in/out, & ketentuan reservasi | `assets/js/translations.js` (`LEMBAYUNG_UNITS`), `pages/tipe-villa.html`, `pages/paket-penawaran.html`, JSON-LD `index.html` | Perbarui angka harga dan hapus keterangan `(Demo)` / `(indikatif demo)` | Pastikan harga konsisten antara Beranda, Tipe Villa, Detail Unit, dan JSON-LD |

## 3. Foto & Aset Visual (Tepat 10 Foto)
| File Aktual | Halaman Pemakai | Catatan Lisensi & Rekomendasi |
|---|---|---|
| `assets/images/01-hero-villa-twilight.jpg` | `index.html` (Hero sinematik) | Ganti dengan foto eksterior utama properti pelanggan (landscape 16:9). |
| `assets/images/02-about-courtyard-path.jpg` | `pages/tentang-villa.html` | Foto jalur halaman / privasi masuk villa. |
| `assets/images/03-unit-ridge-suite.jpg` | `pages/tipe-villa.html` (LV-01) | Juga dipakai dinamis pada `pages/detail-unit.html?id=LV-01`. |
| `assets/images/04-unit-canopy-villa.jpg` | `pages/tipe-villa.html` (LV-02) | Juga dipakai dinamis pada `pages/detail-unit.html?id=LV-02`. |
| `assets/images/05-unit-horizon-residence.jpg` | `pages/tipe-villa.html` (LV-03) | Juga dipakai dinamis pada `pages/detail-unit.html?id=LV-03`. |
| `assets/images/06-unit-sanctuary-estate.jpg` | `pages/tipe-villa.html` (LV-04) | Juga dipakai dinamis pada `pages/detail-unit.html?id=LV-04`. |
| `assets/images/07-facility-infinity-pool.jpg` | `pages/fasilitas-villa.html` | Foto fasilitas kolam renang. |
| `assets/images/08-facility-living-kitchen.jpg` | `pages/fasilitas-villa.html` | Foto dapur batu slate / ruang keluarga. |
| `assets/images/09-experience-cliffside-pool.jpg` | `pages/pengalaman-menginap.html` | Foto suasana pengalaman menginap. |
| `assets/images/10-service-breakfast-tray.jpg` | `pages/layanan-tambahan.html` | Foto layanan sarapan / hospitality. |

Catatan: Pastikan jumlah file gambar di `assets/images/` tetap **tepat 10 file unik** sesuai kuota paket **Signature Web Basic**. Verifikasi lisensi komersial setiap foto stok sebelum publikasi produksi.

## 4. Informasi Bisnis & Kontak
| Item / Bagian | Status | Data yang Harus Disiapkan | Lokasi File Aktual | Cara Mengganti | Cara Memeriksa |
|---|---|---|---|---|---|
| Nomor WhatsApp (`6281200000780`) | WAJIB DIGANTI | Nomor WA aktif format internasional (`628...`) | `assets/js/translations.js` (`LEMBAYUNG_CONFIG`), semua 8 file HTML (`wa.me/6281200000780`) | Find & Replace `6281200000780` dan `+62 812-0000-0780` | Klik tombol WA di rail samping, footer, dan tombol mengambang |
| Email (`reservasi@lembayungvilla.example`) | WAJIB DIGANTI | Email resmi reservasi | `assets/js/translations.js`, JSON-LD `index.html`, semua 8 file HTML | Cari `reservasi@lembayungvilla.example` lalu ganti | Klik tautan email di footer & cek JSON-LD |
| Alamat & Jam Check-in/Check-out | WAJIB DIGANTI | Alamat lengkap properti & jam operasional | `assets/js/translations.js`, `pages/tentang-villa.html`, footer semua HTML, JSON-LD `index.html` | Cari `Sayan Ridge` lalu ganti dengan alamat asli | Pastikan alamat sama di halaman Tentang, footer, dan peta |
| Google Maps Embed | WAJIB DIGANTI | URL `src` iframe dari Google Maps lokasi asli | `pages/tentang-villa.html` (`<iframe>`) | Gunakan fitur Bagikan -> Sematkan Peta di Google Maps | Pastikan pin peta menunjuk lokasi properti |
| Media Sosial | OPSIONAL / TIDAK DIGUNAKAN | Tautan Instagram/TikTok/Facebook resmi | Belum terpasang tautan eksternal pada demo | Tambahkan tautan ke `.footer-links` bila dimiliki pelanggan | Uji setiap tautan sosmed terbuka normal |

## 5. Data Khusus Kategori Villa
| Item / Bagian | Status | Data yang Harus Disiapkan | Lokasi File Aktual | Cara Mengganti | Cara Memeriksa |
|---|---|---|---|---|---|
| 4 Tipe Unit Villa (`LV-01` s.d. `LV-04`) | WAJIB DIGANTI | Nama unit, luas m², jumlah kamar tidur/mandi, kapasitas tamu, fasilitas privat, tarif | `assets/js/translations.js` (`LEMBAYUNG_UNITS`), `index.html`, `pages/tipe-villa.html` | Edit setiap objek unit pada `LEMBAYUNG_UNITS` dan teks statis HTML | Klik switcher & kartu unit menuju `pages/detail-unit.html?id=LV-01` s.d. `LV-04` |
| Fasilitas, Pengalaman, Paket & Layanan Tambahan | WAJIB DIGANTI | Daftar fasilitas aktual, tarif sarapan/airport transfer/chef/housekeeping | `pages/fasilitas-villa.html`, `pages/pengalaman-menginap.html`, `pages/paket-penawaran.html`, `pages/layanan-tambahan.html`, `assets/js/translations.js` | Perbarui HTML & kunci terkait di `LEMBAYUNG_I18N` | Cek tabel dan tab di HP & desktop dalam kedua bahasa |

## 6. Sistem Bahasa Indonesia & English (Bilingual)
- **Status:** SUDAH DIKONFIGURASI (default: **Bahasa Indonesia / `id`**).
- **Lokasi kamus:** `assets/js/translations.js` (`window.LEMBAYUNG_I18N.id` dan `window.LEMBAYUNG_I18N.en`).
- **Penyimpanan:** `localStorage` dikelola oleh `assets/js/main.js` sehingga pilihan bahasa tetap terbawa saat berpindah antarhalaman dan reload.
- **Aturan:** setiap penambahan/perubahan teks pada satu bahasa wajib disamakan pada bahasa pasangan.

## 7. SEO On-Page & 7A. Potongan Kode HTML Asli untuk Penggantian SEO
Setiap blok **KODE SAAT INI** berikut disalin secara verbatim dari file HTML final di dalam ZIP. Pertahankan atribut fungsi (`class`, `id`, `data-i18n*`, `href`, `src`) saat memperbarui metadata.

### Halaman: `index.html`

#### A. Title Tag — `index.html`
- **File aktual:** `index.html`
- **Cari dengan Ctrl+F:** `<title>`

KODE SAAT INI:
```html
<title>Lembayung Villa — Villa Privat &amp; Kolam Infinity di Ubud, Bali</title>
```

KODE PENGGANTI:
```html
<title>GANTI_JUDUL_HALAMAN_INDEX — GANTI_NAMA_VILLA</title>
```
- **Yang diubah:** isi teks di antara `<title>` dan `</title>`. **Pemeriksaan:** cek judul tab browser unik pada tiap halaman.

#### B. Meta Description — `index.html`
- **File aktual:** `index.html`
- **Cari dengan Ctrl+F:** `name="description"`

KODE SAAT INI:
```html
<meta name="description" content="Lembayung Villa adalah konsep demo akomodasi villa privat 1 hingga 4 kamar dengan kolam renang pribadi, dapur batu slate, dan suasana hening di tepi lembah Ubud, Bali.">
```

KODE PENGGANTI:
```html
<meta name="description" content="GANTI_DENGAN_DESKRIPSI_UNIK_PROPERY_DAN_HALAMAN">
```
- **Yang diubah:** nilai atribut `content`. **Pemeriksaan:** buka View Source (`Ctrl+U`) dan pastikan deskripsi unik muncul satu kali.

#### C. Canonical URL — `index.html`
- **File aktual:** `index.html`
- **Cari dengan Ctrl+F:** `rel="canonical"`

KODE SAAT INI:
```html
<link rel="canonical" href="https://lembayungvilla.example/index.html">
```

KODE PENGGANTI:
```html
<link rel="canonical" href="https://GANTI_DENGAN_DOMAIN_FINAL/index.html">
```
- **Yang diubah:** domain `lembayungvilla.example` ke domain HTTPS final. **Pemeriksaan:** pastikan URL bisa diakses setelah publish.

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
- **Aturan:** pertahankan `index, follow` agar halaman publik terindeks. **Pemeriksaan:** jangan sampai ada `noindex` pada situs produksi.

#### E. Open Graph — `index.html`
- **File aktual:** `index.html`
- **Cari dengan Ctrl+F:** `property="og:title"`

KODE SAAT INI:
```html
<meta property="og:type" content="website">
<meta property="og:site_name" content="Lembayung Villa">
<meta property="og:title" content="Lembayung Villa — Villa Privat &amp; Kolam Infinity di Ubud, Bali">
<meta property="og:description" content="Empat unit villa privat berdesain batu slate dengan kolam renang pribadi dan pemandangan lembah tropis (website demo).">
<meta property="og:url" content="https://lembayungvilla.example/index.html">
<meta property="og:image" content="https://lembayungvilla.example/assets/images/01-hero-villa-twilight.jpg">
<meta property="og:locale" content="id_ID">
```

KODE PENGGANTI:
```html
<meta property="og:type" content="website">
<meta property="og:site_name" content="Lembayung Villa">
<meta property="og:title" content="GANTI_JUDUL_OG">
<meta property="og:description" content="GANTI_DESKRIPSI_OG">
<meta property="og:url" content="https://GANTI_DENGAN_DOMAIN_FINAL/index.html">
<meta property="og:image" content="https://GANTI_DENGAN_DOMAIN_FINAL/assets/images/01-hero-villa-twilight.jpg">
<meta property="og:locale" content="id_ID">
```
- **Yang diubah:** nilai `content` judul, deskripsi, dan domain pada `og:url` / `og:image`. **Pemeriksaan:** uji preview tautan di WhatsApp/Facebook debugger.

#### F. Twitter/X Card — `index.html`
- **File aktual:** `index.html`
- **Cari dengan Ctrl+F:** `name="twitter:card"`

KODE SAAT INI:
```html
<meta name="twitter:card" content="summary_large_image">
<meta name="twitter:title" content="Lembayung Villa — Villa Privat &amp; Kolam Infinity di Ubud, Bali">
<meta name="twitter:description" content="Empat unit villa privat berdesain batu slate dengan kolam renang pribadi di tepi lembah Ubud, Bali.">
<meta name="twitter:image" content="https://lembayungvilla.example/assets/images/01-hero-villa-twilight.jpg">
```

KODE PENGGANTI:
```html
<meta name="twitter:card" content="summary_large_image">
<meta name="twitter:title" content="GANTI_JUDUL_TWITTER">
<meta name="twitter:description" content="GANTI_DESKRIPSI_TWITTER">
<meta name="twitter:image" content="https://GANTI_DENGAN_DOMAIN_FINAL/assets/images/01-hero-villa-twilight.jpg">
```
- **Yang diubah:** nilai `content` dan domain gambar. **Pemeriksaan:** pastikan URL gambar publik mengembalikan HTTP `200`.

#### G. Heading Utama (`<h1>`) — `index.html`
- **File aktual:** `index.html`
- **Cari dengan Ctrl+F:** `<h1`

KODE SAAT INI:
```html
<h1 id="hero-heading" class="heading-xl" data-i18n="hero_title">Ketenangan batu slate dan garis air di tepi lembah.</h1>
```

KODE PENGGANTI:
```html
<h1 id="hero-heading" class="heading-xl" data-i18n="hero_title">GANTI_DENGAN_HEADING_UTAMA_HALAMAN</h1>
```
- **Catatan:** pertahankan `id`, `class`, dan `data-i18n`! Jika memiliki `data-i18n`, perbarui pula nilainya di `assets/js/translations.js` (ID & EN).

#### H. Gambar & Alt Text (`<img>`) — `index.html`
- **File aktual:** `index.html`
- **Cari dengan Ctrl+F:** `<img src=`

KODE SAAT INI:
```html
<img src="assets/images/01-hero-villa-twilight.jpg" alt="Arsitektur batu slate Lembayung Villa dan kolam infinity yang menyala saat senja biru di tepi lembah Ubud" loading="eager" fetchpriority="high">
<img>
```

KODE PENGGANTI (hanya `alt` yang diubah):
```html
<img src="assets/images/01-hero-villa-twilight.jpg" alt="GANTI_DENGAN_DESKRIPSI_FOTO_AKURAT" loading="eager" fetchpriority="high">
<img>
```
- **Yang diubah:** nilai `alt`. **Jangan diubah:** `src`, `loading`, atau atribut fungsi.

#### I. Structured Data / JSON-LD — `index.html`
- **File aktual:** `index.html`
- **Cari dengan Ctrl+F:** `application/ld+json`

KODE SAAT INI:
```html
<script type="application/ld+json">
  {
    "@context": "https://schema.org",
    "@type": "LodgingBusiness",
    "name": "Lembayung Villa",
    "description": "Demo portofolio villa privat 1 sampai 4 kamar dengan kolam renang pribadi dan arsitektur batu slate di Sayan, Ubud, Bali.",
    "url": "https://lembayungvilla.example/",
    "image": "https://lembayungvilla.example/assets/images/01-hero-villa-twilight.jpg",
    "telephone": "+62-812-0000-0780",
    "email": "reservasi@lembayungvilla.example",
    "priceRange": "Rp 3.200.000 - Rp 12.600.000 (Demo)",
    "checkinTime": "15:00",
    "checkoutTime": "12:00",
    "address": {
      "@type": "PostalAddress",
      "streetAddress": "Jl. Sayan Ridge No. 19",
      "addressLocality": "Ubud, Gianyar",
      "addressRegion": "Bali",
      "postalCode": "80571",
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
    "name": "GANTI_NAMA_VILLA",
    "description": "Demo portofolio villa privat 1 sampai 4 kamar dengan kolam renang pribadi dan arsitektur batu slate di Sayan, Ubud, Bali.",
    "url": "https://GANTI_DENGAN_DOMAIN_FINAL/",
    "image": "https://GANTI_DENGAN_DOMAIN_FINAL/assets/images/01-hero-villa-twilight.jpg",
    "telephone": "GANTI_TELEPON_RESMI",
    "email": "GANTI_EMAIL_RESMI",
    "priceRange": "Rp 3.200.000 - Rp 12.600.000 (Demo)",
    "checkinTime": "15:00",
    "checkoutTime": "12:00",
    "address": {
      "@type": "PostalAddress",
      "streetAddress": "GANTI_ALAMAT_RESMI",
      "addressLocality": "Ubud, Gianyar",
      "addressRegion": "Bali",
      "postalCode": "80571",
      "addressCountry": "ID"
    }
  }
  </script>
```
- **Yang diubah:** nilai string sesuai bisnis nyata. **Pemeriksaan:** validasi dengan Rich Results Test atau Schema Markup Validator.

#### J. Favicon — `index.html`
- **File aktual:** `index.html`
- **Cari dengan Ctrl+F:** `rel="icon"`

KODE SAAT INI:
```html
<link rel="icon" type="image/svg+xml" href="favicon.svg">
```

KODE PENGGANTI:
```html
<link rel="icon" type="image/svg+xml" href="favicon.svg">
```
- **Pemeriksaan:** refresh keras (`Ctrl+Shift+R`) dan pastikan ikon muncul di tab browser.

### Halaman: `pages/tentang-villa.html`

#### A. Title Tag — `tentang-villa.html`
- **File aktual:** `pages/tentang-villa.html`
- **Cari dengan Ctrl+F:** `<title>`

KODE SAAT INI:
```html
<title>Tentang Villa — Konsep Arsitektur &amp; Lokasi | Lembayung Villa</title>
```

KODE PENGGANTI:
```html
<title>GANTI_JUDUL_HALAMAN_TENTANG_VILLA — GANTI_NAMA_VILLA</title>
```
- **Yang diubah:** isi teks di antara `<title>` dan `</title>`. **Pemeriksaan:** cek judul tab browser unik pada tiap halaman.

#### B. Meta Description — `tentang-villa.html`
- **File aktual:** `pages/tentang-villa.html`
- **Cari dengan Ctrl+F:** `name="description"`

KODE SAAT INI:
```html
<meta name="description" content="Kenali konsep arsitektur batu slate, filosofi privasi empat unit, dan lokasi demo Lembayung Villa di kawasan Sayan, Ubud, Bali.">
```

KODE PENGGANTI:
```html
<meta name="description" content="GANTI_DENGAN_DESKRIPSI_UNIK_PROPERY_DAN_HALAMAN">
```
- **Yang diubah:** nilai atribut `content`. **Pemeriksaan:** buka View Source (`Ctrl+U`) dan pastikan deskripsi unik muncul satu kali.

#### C. Canonical URL — `tentang-villa.html`
- **File aktual:** `pages/tentang-villa.html`
- **Cari dengan Ctrl+F:** `rel="canonical"`

KODE SAAT INI:
```html
<link rel="canonical" href="https://lembayungvilla.example/pages/tentang-villa.html">
```

KODE PENGGANTI:
```html
<link rel="canonical" href="https://GANTI_DENGAN_DOMAIN_FINAL/pages/tentang-villa.html">
```
- **Yang diubah:** domain `lembayungvilla.example` ke domain HTTPS final. **Pemeriksaan:** pastikan URL bisa diakses setelah publish.

#### D. Meta Robots — `tentang-villa.html`
- **File aktual:** `pages/tentang-villa.html`
- **Cari dengan Ctrl+F:** `name="robots"`

KODE SAAT INI:
```html
<meta name="robots" content="index, follow">
```

KODE PENGGANTI:
```html
<meta name="robots" content="index, follow">
```
- **Aturan:** pertahankan `index, follow` agar halaman publik terindeks. **Pemeriksaan:** jangan sampai ada `noindex` pada situs produksi.

#### E. Open Graph — `tentang-villa.html`
- **File aktual:** `pages/tentang-villa.html`
- **Cari dengan Ctrl+F:** `property="og:title"`

KODE SAAT INI:
```html
<meta property="og:type" content="website">
<meta property="og:site_name" content="Lembayung Villa">
<meta property="og:title" content="Tentang Villa — Konsep Arsitektur &amp; Lokasi | Lembayung Villa">
<meta property="og:description" content="Konsep privasi, material alami batu slate, dan peta lokasi demo Lembayung Villa di Ubud, Bali.">
<meta property="og:url" content="https://lembayungvilla.example/pages/tentang-villa.html">
<meta property="og:image" content="https://lembayungvilla.example/assets/images/02-about-courtyard-path.jpg">
<meta property="og:locale" content="id_ID">
```

KODE PENGGANTI:
```html
<meta property="og:type" content="website">
<meta property="og:site_name" content="Lembayung Villa">
<meta property="og:title" content="GANTI_JUDUL_OG">
<meta property="og:description" content="GANTI_DESKRIPSI_OG">
<meta property="og:url" content="https://GANTI_DENGAN_DOMAIN_FINAL/pages/tentang-villa.html">
<meta property="og:image" content="https://GANTI_DENGAN_DOMAIN_FINAL/assets/images/02-about-courtyard-path.jpg">
<meta property="og:locale" content="id_ID">
```
- **Yang diubah:** nilai `content` judul, deskripsi, dan domain pada `og:url` / `og:image`. **Pemeriksaan:** uji preview tautan di WhatsApp/Facebook debugger.

#### F. Twitter/X Card — `tentang-villa.html`
- **File aktual:** `pages/tentang-villa.html`
- **Cari dengan Ctrl+F:** `name="twitter:card"`

KODE SAAT INI:
```html
<meta name="twitter:card" content="summary_large_image">
<meta name="twitter:title" content="Tentang Villa — Konsep Arsitektur &amp; Lokasi | Lembayung Villa">
<meta name="twitter:description" content="Filosofi arsitektur batu slate dan informasi lokasi demo Lembayung Villa di Sayan, Ubud.">
<meta name="twitter:image" content="https://lembayungvilla.example/assets/images/02-about-courtyard-path.jpg">
```

KODE PENGGANTI:
```html
<meta name="twitter:card" content="summary_large_image">
<meta name="twitter:title" content="GANTI_JUDUL_TWITTER">
<meta name="twitter:description" content="GANTI_DESKRIPSI_TWITTER">
<meta name="twitter:image" content="https://GANTI_DENGAN_DOMAIN_FINAL/assets/images/02-about-courtyard-path.jpg">
```
- **Yang diubah:** nilai `content` dan domain gambar. **Pemeriksaan:** pastikan URL gambar publik mengembalikan HTTP `200`.

#### G. Heading Utama (`<h1>`) — `tentang-villa.html`
- **File aktual:** `pages/tentang-villa.html`
- **Cari dengan Ctrl+F:** `<h1`

KODE SAAT INI:
```html
<h1 class="heading-xl" data-i18n="ab_title">Arsitektur hening yang berpihak pada privasi tamu.</h1>
```

KODE PENGGANTI:
```html
<h1 class="heading-xl" data-i18n="ab_title">GANTI_DENGAN_HEADING_UTAMA_HALAMAN</h1>
```
- **Catatan:** pertahankan `id`, `class`, dan `data-i18n`! Jika memiliki `data-i18n`, perbarui pula nilainya di `assets/js/translations.js` (ID & EN).

#### H. Gambar & Alt Text (`<img>`) — `tentang-villa.html`
- **File aktual:** `pages/tentang-villa.html`
- **Cari dengan Ctrl+F:** `<img src=`

KODE SAAT INI:
```html
<img src="../assets/images/02-about-courtyard-path.jpg" alt="Dinding batu slate gelap dan jalur batu putih melayang di atas kolam pantul menuju pintu masuk Lembayung Villa" loading="lazy">
```

KODE PENGGANTI (hanya `alt` yang diubah):
```html
<img src="../assets/images/02-about-courtyard-path.jpg" alt="GANTI_DENGAN_DESKRIPSI_FOTO_AKURAT" loading="lazy">
```
- **Yang diubah:** nilai `alt`. **Jangan diubah:** `src`, `loading`, atau atribut fungsi.

#### J. Favicon — `tentang-villa.html`
- **File aktual:** `pages/tentang-villa.html`
- **Cari dengan Ctrl+F:** `rel="icon"`

KODE SAAT INI:
```html
<link rel="icon" type="image/svg+xml" href="../favicon.svg">
```

KODE PENGGANTI:
```html
<link rel="icon" type="image/svg+xml" href="../favicon.svg">
```
- **Pemeriksaan:** refresh keras (`Ctrl+Shift+R`) dan pastikan ikon muncul di tab browser.

### Halaman: `pages/tipe-villa.html`

#### A. Title Tag — `tipe-villa.html`
- **File aktual:** `pages/tipe-villa.html`
- **Cari dengan Ctrl+F:** `<title>`

KODE SAAT INI:
```html
<title>Tipe Villa &amp; Unit — Koleksi 1–4 Kamar | Lembayung Villa</title>
```

KODE PENGGANTI:
```html
<title>GANTI_JUDUL_HALAMAN_TIPE_VILLA — GANTI_NAMA_VILLA</title>
```
- **Yang diubah:** isi teks di antara `<title>` dan `</title>`. **Pemeriksaan:** cek judul tab browser unik pada tiap halaman.

#### B. Meta Description — `tipe-villa.html`
- **File aktual:** `pages/tipe-villa.html`
- **Cari dengan Ctrl+F:** `name="description"`

KODE SAAT INI:
```html
<meta name="description" content="Daftar empat tipe villa privat Lembayung Villa dari 1 hingga 4 kamar tidur dengan kolam renang pribadi dan saringan kapasitas.">
```

KODE PENGGANTI:
```html
<meta name="description" content="GANTI_DENGAN_DESKRIPSI_UNIK_PROPERY_DAN_HALAMAN">
```
- **Yang diubah:** nilai atribut `content`. **Pemeriksaan:** buka View Source (`Ctrl+U`) dan pastikan deskripsi unik muncul satu kali.

#### C. Canonical URL — `tipe-villa.html`
- **File aktual:** `pages/tipe-villa.html`
- **Cari dengan Ctrl+F:** `rel="canonical"`

KODE SAAT INI:
```html
<link rel="canonical" href="https://lembayungvilla.example/pages/tipe-villa.html">
```

KODE PENGGANTI:
```html
<link rel="canonical" href="https://GANTI_DENGAN_DOMAIN_FINAL/pages/tipe-villa.html">
```
- **Yang diubah:** domain `lembayungvilla.example` ke domain HTTPS final. **Pemeriksaan:** pastikan URL bisa diakses setelah publish.

#### D. Meta Robots — `tipe-villa.html`
- **File aktual:** `pages/tipe-villa.html`
- **Cari dengan Ctrl+F:** `name="robots"`

KODE SAAT INI:
```html
<meta name="robots" content="index, follow">
```

KODE PENGGANTI:
```html
<meta name="robots" content="index, follow">
```
- **Aturan:** pertahankan `index, follow` agar halaman publik terindeks. **Pemeriksaan:** jangan sampai ada `noindex` pada situs produksi.

#### E. Open Graph — `tipe-villa.html`
- **File aktual:** `pages/tipe-villa.html`
- **Cari dengan Ctrl+F:** `property="og:title"`

KODE SAAT INI:
```html
<meta property="og:type" content="website">
<meta property="og:site_name" content="Lembayung Villa">
<meta property="og:title" content="Tipe Villa &amp; Unit — Koleksi 1–4 Kamar | Lembayung Villa">
<meta property="og:description" content="Pilih unit Ridge Pool Suite, Canopy Pavilion, Horizon Pool Villa, atau Lembayung Estate sesuai jumlah tamu.">
<meta property="og:url" content="https://lembayungvilla.example/pages/tipe-villa.html">
<meta property="og:image" content="https://lembayungvilla.example/assets/images/03-unit-ridge-suite.jpg">
<meta property="og:locale" content="id_ID">
```

KODE PENGGANTI:
```html
<meta property="og:type" content="website">
<meta property="og:site_name" content="Lembayung Villa">
<meta property="og:title" content="GANTI_JUDUL_OG">
<meta property="og:description" content="GANTI_DESKRIPSI_OG">
<meta property="og:url" content="https://GANTI_DENGAN_DOMAIN_FINAL/pages/tipe-villa.html">
<meta property="og:image" content="https://GANTI_DENGAN_DOMAIN_FINAL/assets/images/03-unit-ridge-suite.jpg">
<meta property="og:locale" content="id_ID">
```
- **Yang diubah:** nilai `content` judul, deskripsi, dan domain pada `og:url` / `og:image`. **Pemeriksaan:** uji preview tautan di WhatsApp/Facebook debugger.

#### F. Twitter/X Card — `tipe-villa.html`
- **File aktual:** `pages/tipe-villa.html`
- **Cari dengan Ctrl+F:** `name="twitter:card"`

KODE SAAT INI:
```html
<meta name="twitter:card" content="summary_large_image">
<meta name="twitter:title" content="Tipe Villa &amp; Unit — Koleksi 1–4 Kamar | Lembayung Villa">
<meta name="twitter:description" content="Empat pilihan unit villa privat berkolam renang pribadi di Sayan, Ubud (data demo).">
<meta name="twitter:image" content="https://lembayungvilla.example/assets/images/03-unit-ridge-suite.jpg">
```

KODE PENGGANTI:
```html
<meta name="twitter:card" content="summary_large_image">
<meta name="twitter:title" content="GANTI_JUDUL_TWITTER">
<meta name="twitter:description" content="GANTI_DESKRIPSI_TWITTER">
<meta name="twitter:image" content="https://GANTI_DENGAN_DOMAIN_FINAL/assets/images/03-unit-ridge-suite.jpg">
```
- **Yang diubah:** nilai `content` dan domain gambar. **Pemeriksaan:** pastikan URL gambar publik mengembalikan HTTP `200`.

#### G. Heading Utama (`<h1>`) — `tipe-villa.html`
- **File aktual:** `pages/tipe-villa.html`
- **Cari dengan Ctrl+F:** `<h1`

KODE SAAT INI:
```html
<h1 class="heading-xl" data-i18n="tp_title">Pilih unit berdasarkan kapasitas dan ritme menginap.</h1>
```

KODE PENGGANTI:
```html
<h1 class="heading-xl" data-i18n="tp_title">GANTI_DENGAN_HEADING_UTAMA_HALAMAN</h1>
```
- **Catatan:** pertahankan `id`, `class`, dan `data-i18n`! Jika memiliki `data-i18n`, perbarui pula nilainya di `assets/js/translations.js` (ID & EN).

#### H. Gambar & Alt Text (`<img>`) — `tipe-villa.html`
- **File aktual:** `pages/tipe-villa.html`
- **Cari dengan Ctrl+F:** `<img src=`

KODE SAAT INI:
```html
<img src="../assets/images/03-unit-ridge-suite.jpg" alt="Kamar tidur minimalis satu kamar Lembayung Villa dengan dinding batu gelap dan akses langsung ke kolam renang privat menghadap bukit berkabut" loading="lazy">
<img src="../assets/images/04-unit-canopy-villa.jpg" alt="Eksterior villa modern dua lantai berlapis plafon kayu dengan kaca lebar dan kolam renang jernih di Lembayung Villa" loading="lazy">
<img src="../assets/images/05-unit-horizon-residence.jpg" alt="Teras batu slate panjang dan kolam infinity 16 meter menghadap lembah hijau di unit Horizon Pool Villa Lembayung Villa" loading="lazy">
<img src="../assets/images/06-unit-sanctuary-estate.jpg" alt="Fasad villa modern putih empat kamar tidur dengan balkon kaca dan kolam renang jernih di Lembayung Estate" loading="lazy">
```

KODE PENGGANTI (hanya `alt` yang diubah):
```html
<img src="../assets/images/03-unit-ridge-suite.jpg" alt="GANTI_DENGAN_DESKRIPSI_FOTO_AKURAT" loading="lazy">
<img src="../assets/images/04-unit-canopy-villa.jpg" alt="GANTI_DENGAN_DESKRIPSI_FOTO_AKURAT" loading="lazy">
<img src="../assets/images/05-unit-horizon-residence.jpg" alt="GANTI_DENGAN_DESKRIPSI_FOTO_AKURAT" loading="lazy">
<img src="../assets/images/06-unit-sanctuary-estate.jpg" alt="GANTI_DENGAN_DESKRIPSI_FOTO_AKURAT" loading="lazy">
```
- **Yang diubah:** nilai `alt`. **Jangan diubah:** `src`, `loading`, atau atribut fungsi.

#### J. Favicon — `tipe-villa.html`
- **File aktual:** `pages/tipe-villa.html`
- **Cari dengan Ctrl+F:** `rel="icon"`

KODE SAAT INI:
```html
<link rel="icon" type="image/svg+xml" href="../favicon.svg">
```

KODE PENGGANTI:
```html
<link rel="icon" type="image/svg+xml" href="../favicon.svg">
```
- **Pemeriksaan:** refresh keras (`Ctrl+Shift+R`) dan pastikan ikon muncul di tab browser.

### Halaman: `pages/detail-unit.html`

#### A. Title Tag — `detail-unit.html`
- **File aktual:** `pages/detail-unit.html`
- **Cari dengan Ctrl+F:** `<title>`

KODE SAAT INI:
```html
<title>Detail Unit Villa — Spesifikasi &amp; Tarif | Lembayung Villa</title>
```

KODE PENGGANTI:
```html
<title>GANTI_JUDUL_HALAMAN_DETAIL_UNIT — GANTI_NAMA_VILLA</title>
```
- **Yang diubah:** isi teks di antara `<title>` dan `</title>`. **Pemeriksaan:** cek judul tab browser unik pada tiap halaman.

#### B. Meta Description — `detail-unit.html`
- **File aktual:** `pages/detail-unit.html`
- **Cari dengan Ctrl+F:** `name="description"`

KODE SAAT INI:
```html
<meta name="description" content="Rincian ukuran bangunan, kolam renang privat, dapur, dan estimasi tarif demo untuk setiap unit Lembayung Villa.">
```

KODE PENGGANTI:
```html
<meta name="description" content="GANTI_DENGAN_DESKRIPSI_UNIK_PROPERY_DAN_HALAMAN">
```
- **Yang diubah:** nilai atribut `content`. **Pemeriksaan:** buka View Source (`Ctrl+U`) dan pastikan deskripsi unik muncul satu kali.

#### C. Canonical URL — `detail-unit.html`
- **File aktual:** `pages/detail-unit.html`
- **Cari dengan Ctrl+F:** `rel="canonical"`

KODE SAAT INI:
```html
<link rel="canonical" href="https://lembayungvilla.example/pages/detail-unit.html">
```

KODE PENGGANTI:
```html
<link rel="canonical" href="https://GANTI_DENGAN_DOMAIN_FINAL/pages/detail-unit.html">
```
- **Yang diubah:** domain `lembayungvilla.example` ke domain HTTPS final. **Pemeriksaan:** pastikan URL bisa diakses setelah publish.

#### D. Meta Robots — `detail-unit.html`
- **File aktual:** `pages/detail-unit.html`
- **Cari dengan Ctrl+F:** `name="robots"`

KODE SAAT INI:
```html
<meta name="robots" content="index, follow">
```

KODE PENGGANTI:
```html
<meta name="robots" content="index, follow">
```
- **Aturan:** pertahankan `index, follow` agar halaman publik terindeks. **Pemeriksaan:** jangan sampai ada `noindex` pada situs produksi.

#### E. Open Graph — `detail-unit.html`
- **File aktual:** `pages/detail-unit.html`
- **Cari dengan Ctrl+F:** `property="og:title"`

KODE SAAT INI:
```html
<meta property="og:type" content="website">
<meta property="og:site_name" content="Lembayung Villa">
<meta property="og:title" content="Detail Unit Villa — Spesifikasi &amp; Tarif | Lembayung Villa">
<meta property="og:description" content="Lihat spesifikasi lengkap unit LV-01 hingga LV-04 di Lembayung Villa.">
<meta property="og:url" content="https://lembayungvilla.example/pages/detail-unit.html">
<meta property="og:image" content="https://lembayungvilla.example/assets/images/03-unit-ridge-suite.jpg">
<meta property="og:locale" content="id_ID">
```

KODE PENGGANTI:
```html
<meta property="og:type" content="website">
<meta property="og:site_name" content="Lembayung Villa">
<meta property="og:title" content="GANTI_JUDUL_OG">
<meta property="og:description" content="GANTI_DESKRIPSI_OG">
<meta property="og:url" content="https://GANTI_DENGAN_DOMAIN_FINAL/pages/detail-unit.html">
<meta property="og:image" content="https://GANTI_DENGAN_DOMAIN_FINAL/assets/images/03-unit-ridge-suite.jpg">
<meta property="og:locale" content="id_ID">
```
- **Yang diubah:** nilai `content` judul, deskripsi, dan domain pada `og:url` / `og:image`. **Pemeriksaan:** uji preview tautan di WhatsApp/Facebook debugger.

#### F. Twitter/X Card — `detail-unit.html`
- **File aktual:** `pages/detail-unit.html`
- **Cari dengan Ctrl+F:** `name="twitter:card"`

KODE SAAT INI:
```html
<meta name="twitter:card" content="summary_large_image">
<meta name="twitter:title" content="Detail Unit Villa — Spesifikasi &amp; Tarif | Lembayung Villa">
<meta name="twitter:description" content="Spesifikasi kamar, kolam privat, dan fasilitas setiap unit Lembayung Villa.">
<meta name="twitter:image" content="https://lembayungvilla.example/assets/images/03-unit-ridge-suite.jpg">
```

KODE PENGGANTI:
```html
<meta name="twitter:card" content="summary_large_image">
<meta name="twitter:title" content="GANTI_JUDUL_TWITTER">
<meta name="twitter:description" content="GANTI_DESKRIPSI_TWITTER">
<meta name="twitter:image" content="https://GANTI_DENGAN_DOMAIN_FINAL/assets/images/03-unit-ridge-suite.jpg">
```
- **Yang diubah:** nilai `content` dan domain gambar. **Pemeriksaan:** pastikan URL gambar publik mengembalikan HTTP `200`.

#### G. Heading Utama (`<h1>`) — `detail-unit.html`
- **File aktual:** `pages/detail-unit.html`
- **Cari dengan Ctrl+F:** `<h1`

KODE SAAT INI:
```html
<h1 class="heading-xl" id="du-title">Ridge Pool Suite</h1>
```

KODE PENGGANTI:
```html
<h1 class="heading-xl" id="du-title">GANTI_DENGAN_HEADING_UTAMA_HALAMAN</h1>
```
- **Catatan:** pertahankan `id`, `class`, dan `data-i18n`! Jika memiliki `data-i18n`, perbarui pula nilainya di `assets/js/translations.js` (ID & EN).

#### H. Gambar & Alt Text (`<img>`) — `detail-unit.html`
- **File aktual:** `pages/detail-unit.html`
- **Cari dengan Ctrl+F:** `<img src=`

KODE SAAT INI:
```html
<img>
```

KODE PENGGANTI (hanya `alt` yang diubah):
```html
<img>
```
- **Yang diubah:** nilai `alt`. **Jangan diubah:** `src`, `loading`, atau atribut fungsi.

#### J. Favicon — `detail-unit.html`
- **File aktual:** `pages/detail-unit.html`
- **Cari dengan Ctrl+F:** `rel="icon"`

KODE SAAT INI:
```html
<link rel="icon" type="image/svg+xml" href="../favicon.svg">
```

KODE PENGGANTI:
```html
<link rel="icon" type="image/svg+xml" href="../favicon.svg">
```
- **Pemeriksaan:** refresh keras (`Ctrl+Shift+R`) dan pastikan ikon muncul di tab browser.

### Halaman: `pages/fasilitas-villa.html`

#### A. Title Tag — `fasilitas-villa.html`
- **File aktual:** `pages/fasilitas-villa.html`
- **Cari dengan Ctrl+F:** `<title>`

KODE SAAT INI:
```html
<title>Fasilitas Villa — Kolam Infinity &amp; Dapur Slate | Lembayung Villa</title>
```

KODE PENGGANTI:
```html
<title>GANTI_JUDUL_HALAMAN_FASILITAS_VILLA — GANTI_NAMA_VILLA</title>
```
- **Yang diubah:** isi teks di antara `<title>` dan `</title>`. **Pemeriksaan:** cek judul tab browser unik pada tiap halaman.

#### B. Meta Description — `fasilitas-villa.html`
- **File aktual:** `pages/fasilitas-villa.html`
- **Cari dengan Ctrl+F:** `name="description"`

KODE SAAT INI:
```html
<meta name="description" content="Fasilitas lengkap Lembayung Villa mencakup kolam renang privat, dapur pulau batu slate, ruang keluarga terbuka, Wi-Fi serat optik, dan parkir privat.">
```

KODE PENGGANTI:
```html
<meta name="description" content="GANTI_DENGAN_DESKRIPSI_UNIK_PROPERY_DAN_HALAMAN">
```
- **Yang diubah:** nilai atribut `content`. **Pemeriksaan:** buka View Source (`Ctrl+U`) dan pastikan deskripsi unik muncul satu kali.

#### C. Canonical URL — `fasilitas-villa.html`
- **File aktual:** `pages/fasilitas-villa.html`
- **Cari dengan Ctrl+F:** `rel="canonical"`

KODE SAAT INI:
```html
<link rel="canonical" href="https://lembayungvilla.example/pages/fasilitas-villa.html">
```

KODE PENGGANTI:
```html
<link rel="canonical" href="https://GANTI_DENGAN_DOMAIN_FINAL/pages/fasilitas-villa.html">
```
- **Yang diubah:** domain `lembayungvilla.example` ke domain HTTPS final. **Pemeriksaan:** pastikan URL bisa diakses setelah publish.

#### D. Meta Robots — `fasilitas-villa.html`
- **File aktual:** `pages/fasilitas-villa.html`
- **Cari dengan Ctrl+F:** `name="robots"`

KODE SAAT INI:
```html
<meta name="robots" content="index, follow">
```

KODE PENGGANTI:
```html
<meta name="robots" content="index, follow">
```
- **Aturan:** pertahankan `index, follow` agar halaman publik terindeks. **Pemeriksaan:** jangan sampai ada `noindex` pada situs produksi.

#### E. Open Graph — `fasilitas-villa.html`
- **File aktual:** `pages/fasilitas-villa.html`
- **Cari dengan Ctrl+F:** `property="og:title"`

KODE SAAT INI:
```html
<meta property="og:type" content="website">
<meta property="og:site_name" content="Lembayung Villa">
<meta property="og:title" content="Fasilitas Villa — Kolam Infinity &amp; Dapur Slate | Lembayung Villa">
<meta property="og:description" content="Presentasi fasilitas kolam renang privat, dapur batu slate terbuka, dan kenyamanan standar seluruh unit.">
<meta property="og:url" content="https://lembayungvilla.example/pages/fasilitas-villa.html">
<meta property="og:image" content="https://lembayungvilla.example/assets/images/07-facility-infinity-pool.jpg">
<meta property="og:locale" content="id_ID">
```

KODE PENGGANTI:
```html
<meta property="og:type" content="website">
<meta property="og:site_name" content="Lembayung Villa">
<meta property="og:title" content="GANTI_JUDUL_OG">
<meta property="og:description" content="GANTI_DESKRIPSI_OG">
<meta property="og:url" content="https://GANTI_DENGAN_DOMAIN_FINAL/pages/fasilitas-villa.html">
<meta property="og:image" content="https://GANTI_DENGAN_DOMAIN_FINAL/assets/images/07-facility-infinity-pool.jpg">
<meta property="og:locale" content="id_ID">
```
- **Yang diubah:** nilai `content` judul, deskripsi, dan domain pada `og:url` / `og:image`. **Pemeriksaan:** uji preview tautan di WhatsApp/Facebook debugger.

#### F. Twitter/X Card — `fasilitas-villa.html`
- **File aktual:** `pages/fasilitas-villa.html`
- **Cari dengan Ctrl+F:** `name="twitter:card"`

KODE SAAT INI:
```html
<meta name="twitter:card" content="summary_large_image">
<meta name="twitter:title" content="Fasilitas Villa — Kolam Infinity &amp; Dapur Slate | Lembayung Villa">
<meta name="twitter:description" content="Kolam infinity privat, ruang keluarga terbuka, dan amenitas standar di seluruh unit Lembayung Villa.">
<meta name="twitter:image" content="https://lembayungvilla.example/assets/images/07-facility-infinity-pool.jpg">
```

KODE PENGGANTI:
```html
<meta name="twitter:card" content="summary_large_image">
<meta name="twitter:title" content="GANTI_JUDUL_TWITTER">
<meta name="twitter:description" content="GANTI_DESKRIPSI_TWITTER">
<meta name="twitter:image" content="https://GANTI_DENGAN_DOMAIN_FINAL/assets/images/07-facility-infinity-pool.jpg">
```
- **Yang diubah:** nilai `content` dan domain gambar. **Pemeriksaan:** pastikan URL gambar publik mengembalikan HTTP `200`.

#### G. Heading Utama (`<h1>`) — `fasilitas-villa.html`
- **File aktual:** `pages/fasilitas-villa.html`
- **Cari dengan Ctrl+F:** `<h1`

KODE SAAT INI:
```html
<h1 class="heading-xl" data-i18n="fc_title">Fasilitas lengkap yang dirancang khusus untuk kenyamanan privat.</h1>
```

KODE PENGGANTI:
```html
<h1 class="heading-xl" data-i18n="fc_title">GANTI_DENGAN_HEADING_UTAMA_HALAMAN</h1>
```
- **Catatan:** pertahankan `id`, `class`, dan `data-i18n`! Jika memiliki `data-i18n`, perbarui pula nilainya di `assets/js/translations.js` (ID & EN).

#### H. Gambar & Alt Text (`<img>`) — `fasilitas-villa.html`
- **File aktual:** `pages/fasilitas-villa.html`
- **Cari dengan Ctrl+F:** `<img src=`

KODE SAAT INI:
```html
<img src="../assets/images/07-facility-infinity-pool.jpg" alt="Kolam renang jernih dan paviliun ruang duduk berdinding kaca di tepi dek batu Lembayung Villa" loading="lazy">
<img src="../assets/images/08-facility-living-kitchen.jpg" alt="Ruang keluarga terbuka Lembayung Villa dengan dapur pulau batu slate gelap dan meja makan menghadap taman tropis" loading="lazy">
```

KODE PENGGANTI (hanya `alt` yang diubah):
```html
<img src="../assets/images/07-facility-infinity-pool.jpg" alt="GANTI_DENGAN_DESKRIPSI_FOTO_AKURAT" loading="lazy">
<img src="../assets/images/08-facility-living-kitchen.jpg" alt="GANTI_DENGAN_DESKRIPSI_FOTO_AKURAT" loading="lazy">
```
- **Yang diubah:** nilai `alt`. **Jangan diubah:** `src`, `loading`, atau atribut fungsi.

#### J. Favicon — `fasilitas-villa.html`
- **File aktual:** `pages/fasilitas-villa.html`
- **Cari dengan Ctrl+F:** `rel="icon"`

KODE SAAT INI:
```html
<link rel="icon" type="image/svg+xml" href="../favicon.svg">
```

KODE PENGGANTI:
```html
<link rel="icon" type="image/svg+xml" href="../favicon.svg">
```
- **Pemeriksaan:** refresh keras (`Ctrl+Shift+R`) dan pastikan ikon muncul di tab browser.

### Halaman: `pages/pengalaman-menginap.html`

#### A. Title Tag — `pengalaman-menginap.html`
- **File aktual:** `pages/pengalaman-menginap.html`
- **Cari dengan Ctrl+F:** `<title>`

KODE SAAT INI:
```html
<title>Pengalaman Menginap — Ritual Pagi &amp; Makan Privat | Lembayung Villa</title>
```

KODE PENGGANTI:
```html
<title>GANTI_JUDUL_HALAMAN_PENGALAMAN_MENGINAP — GANTI_NAMA_VILLA</title>
```
- **Yang diubah:** isi teks di antara `<title>` dan `</title>`. **Pemeriksaan:** cek judul tab browser unik pada tiap halaman.

#### B. Meta Description — `pengalaman-menginap.html`
- **File aktual:** `pages/pengalaman-menginap.html`
- **Cari dengan Ctrl+F:** `name="description"`

KODE SAAT INI:
```html
<meta name="description" content="Rangkaian pengalaman menginap opsional di Lembayung Villa mulai dari berenang pagi, makan malam chef di teras, sesi relaksasi, hingga jalur jalan kaki bukit.">
```

KODE PENGGANTI:
```html
<meta name="description" content="GANTI_DENGAN_DESKRIPSI_UNIK_PROPERY_DAN_HALAMAN">
```
- **Yang diubah:** nilai atribut `content`. **Pemeriksaan:** buka View Source (`Ctrl+U`) dan pastikan deskripsi unik muncul satu kali.

#### C. Canonical URL — `pengalaman-menginap.html`
- **File aktual:** `pages/pengalaman-menginap.html`
- **Cari dengan Ctrl+F:** `rel="canonical"`

KODE SAAT INI:
```html
<link rel="canonical" href="https://lembayungvilla.example/pages/pengalaman-menginap.html">
```

KODE PENGGANTI:
```html
<link rel="canonical" href="https://GANTI_DENGAN_DOMAIN_FINAL/pages/pengalaman-menginap.html">
```
- **Yang diubah:** domain `lembayungvilla.example` ke domain HTTPS final. **Pemeriksaan:** pastikan URL bisa diakses setelah publish.

#### D. Meta Robots — `pengalaman-menginap.html`
- **File aktual:** `pages/pengalaman-menginap.html`
- **Cari dengan Ctrl+F:** `name="robots"`

KODE SAAT INI:
```html
<meta name="robots" content="index, follow">
```

KODE PENGGANTI:
```html
<meta name="robots" content="index, follow">
```
- **Aturan:** pertahankan `index, follow` agar halaman publik terindeks. **Pemeriksaan:** jangan sampai ada `noindex` pada situs produksi.

#### E. Open Graph — `pengalaman-menginap.html`
- **File aktual:** `pages/pengalaman-menginap.html`
- **Cari dengan Ctrl+F:** `property="og:title"`

KODE SAAT INI:
```html
<meta property="og:type" content="website">
<meta property="og:site_name" content="Lembayung Villa">
<meta property="og:title" content="Pengalaman Menginap — Ritual Pagi &amp; Makan Privat | Lembayung Villa">
<meta property="og:description" content="Suasana menginap tenang dari pagi berkabut hingga malam privat bersama chef di Lembayung Villa.">
<meta property="og:url" content="https://lembayungvilla.example/pages/pengalaman-menginap.html">
<meta property="og:image" content="https://lembayungvilla.example/assets/images/09-experience-cliffside-pool.jpg">
<meta property="og:locale" content="id_ID">
```

KODE PENGGANTI:
```html
<meta property="og:type" content="website">
<meta property="og:site_name" content="Lembayung Villa">
<meta property="og:title" content="GANTI_JUDUL_OG">
<meta property="og:description" content="GANTI_DESKRIPSI_OG">
<meta property="og:url" content="https://GANTI_DENGAN_DOMAIN_FINAL/pages/pengalaman-menginap.html">
<meta property="og:image" content="https://GANTI_DENGAN_DOMAIN_FINAL/assets/images/09-experience-cliffside-pool.jpg">
<meta property="og:locale" content="id_ID">
```
- **Yang diubah:** nilai `content` judul, deskripsi, dan domain pada `og:url` / `og:image`. **Pemeriksaan:** uji preview tautan di WhatsApp/Facebook debugger.

#### F. Twitter/X Card — `pengalaman-menginap.html`
- **File aktual:** `pages/pengalaman-menginap.html`
- **Cari dengan Ctrl+F:** `name="twitter:card"`

KODE SAAT INI:
```html
<meta name="twitter:card" content="summary_large_image">
<meta name="twitter:title" content="Pengalaman Menginap — Ritual Pagi &amp; Makan Privat | Lembayung Villa">
<meta name="twitter:description" content="Aktivitas santai opsional selama menginap di Lembayung Villa.">
<meta name="twitter:image" content="https://lembayungvilla.example/assets/images/09-experience-cliffside-pool.jpg">
```

KODE PENGGANTI:
```html
<meta name="twitter:card" content="summary_large_image">
<meta name="twitter:title" content="GANTI_JUDUL_TWITTER">
<meta name="twitter:description" content="GANTI_DESKRIPSI_TWITTER">
<meta name="twitter:image" content="https://GANTI_DENGAN_DOMAIN_FINAL/assets/images/09-experience-cliffside-pool.jpg">
```
- **Yang diubah:** nilai `content` dan domain gambar. **Pemeriksaan:** pastikan URL gambar publik mengembalikan HTTP `200`.

#### G. Heading Utama (`<h1>`) — `pengalaman-menginap.html`
- **File aktual:** `pages/pengalaman-menginap.html`
- **Cari dengan Ctrl+F:** `<h1`

KODE SAAT INI:
```html
<h1 class="heading-xl" data-i18n="ex_title">Ritual sederhana dari pagi berkabut hingga malam tenang.</h1>
```

KODE PENGGANTI:
```html
<h1 class="heading-xl" data-i18n="ex_title">GANTI_DENGAN_HEADING_UTAMA_HALAMAN</h1>
```
- **Catatan:** pertahankan `id`, `class`, dan `data-i18n`! Jika memiliki `data-i18n`, perbarui pula nilainya di `assets/js/translations.js` (ID & EN).

#### H. Gambar & Alt Text (`<img>`) — `pengalaman-menginap.html`
- **File aktual:** `pages/pengalaman-menginap.html`
- **Cari dengan Ctrl+F:** `<img src=`

KODE SAAT INI:
```html
<img src="../assets/images/09-experience-cliffside-pool.jpg" alt="Dek kolam renang tepi tebing dengan deretan payung putih dan pemandangan laut biru terbuka untuk tamu Lembayung Villa" loading="lazy">
```

KODE PENGGANTI (hanya `alt` yang diubah):
```html
<img src="../assets/images/09-experience-cliffside-pool.jpg" alt="GANTI_DENGAN_DESKRIPSI_FOTO_AKURAT" loading="lazy">
```
- **Yang diubah:** nilai `alt`. **Jangan diubah:** `src`, `loading`, atau atribut fungsi.

#### J. Favicon — `pengalaman-menginap.html`
- **File aktual:** `pages/pengalaman-menginap.html`
- **Cari dengan Ctrl+F:** `rel="icon"`

KODE SAAT INI:
```html
<link rel="icon" type="image/svg+xml" href="../favicon.svg">
```

KODE PENGGANTI:
```html
<link rel="icon" type="image/svg+xml" href="../favicon.svg">
```
- **Pemeriksaan:** refresh keras (`Ctrl+Shift+R`) dan pastikan ikon muncul di tab browser.

### Halaman: `pages/paket-penawaran.html`

#### A. Title Tag — `paket-penawaran.html`
- **File aktual:** `pages/paket-penawaran.html`
- **Cari dengan Ctrl+F:** `<title>`

KODE SAAT INI:
```html
<title>Paket &amp; Penawaran Menginap — Reservasi Demo | Lembayung Villa</title>
```

KODE PENGGANTI:
```html
<title>GANTI_JUDUL_HALAMAN_PAKET_PENAWARAN — GANTI_NAMA_VILLA</title>
```
- **Yang diubah:** isi teks di antara `<title>` dan `</title>`. **Pemeriksaan:** cek judul tab browser unik pada tiap halaman.

#### B. Meta Description — `paket-penawaran.html`
- **File aktual:** `pages/paket-penawaran.html`
- **Cari dengan Ctrl+F:** `name="description"`

KODE SAAT INI:
```html
<meta name="description" content="Tiga paket menginap demo Lembayung Villa (Weekend Reset, Extended Sanctuary, Private Gathering) lengkap dengan formulir permintaan WhatsApp sisi klien.">
```

KODE PENGGANTI:
```html
<meta name="description" content="GANTI_DENGAN_DESKRIPSI_UNIK_PROPERY_DAN_HALAMAN">
```
- **Yang diubah:** nilai atribut `content`. **Pemeriksaan:** buka View Source (`Ctrl+U`) dan pastikan deskripsi unik muncul satu kali.

#### C. Canonical URL — `paket-penawaran.html`
- **File aktual:** `pages/paket-penawaran.html`
- **Cari dengan Ctrl+F:** `rel="canonical"`

KODE SAAT INI:
```html
<link rel="canonical" href="https://lembayungvilla.example/pages/paket-penawaran.html">
```

KODE PENGGANTI:
```html
<link rel="canonical" href="https://GANTI_DENGAN_DOMAIN_FINAL/pages/paket-penawaran.html">
```
- **Yang diubah:** domain `lembayungvilla.example` ke domain HTTPS final. **Pemeriksaan:** pastikan URL bisa diakses setelah publish.

#### D. Meta Robots — `paket-penawaran.html`
- **File aktual:** `pages/paket-penawaran.html`
- **Cari dengan Ctrl+F:** `name="robots"`

KODE SAAT INI:
```html
<meta name="robots" content="index, follow">
```

KODE PENGGANTI:
```html
<meta name="robots" content="index, follow">
```
- **Aturan:** pertahankan `index, follow` agar halaman publik terindeks. **Pemeriksaan:** jangan sampai ada `noindex` pada situs produksi.

#### E. Open Graph — `paket-penawaran.html`
- **File aktual:** `pages/paket-penawaran.html`
- **Cari dengan Ctrl+F:** `property="og:title"`

KODE SAAT INI:
```html
<meta property="og:type" content="website">
<meta property="og:site_name" content="Lembayung Villa">
<meta property="og:title" content="Paket &amp; Penawaran Menginap — Reservasi Demo | Lembayung Villa">
<meta property="og:description" content="Tarif paket contoh transparan dan formulir permintaan tanggal menginap tanpa pembayaran otomatis.">
<meta property="og:url" content="https://lembayungvilla.example/pages/paket-penawaran.html">
<meta property="og:image" content="https://lembayungvilla.example/assets/images/01-hero-villa-twilight.jpg">
<meta property="og:locale" content="id_ID">
```

KODE PENGGANTI:
```html
<meta property="og:type" content="website">
<meta property="og:site_name" content="Lembayung Villa">
<meta property="og:title" content="GANTI_JUDUL_OG">
<meta property="og:description" content="GANTI_DESKRIPSI_OG">
<meta property="og:url" content="https://GANTI_DENGAN_DOMAIN_FINAL/pages/paket-penawaran.html">
<meta property="og:image" content="https://GANTI_DENGAN_DOMAIN_FINAL/assets/images/01-hero-villa-twilight.jpg">
<meta property="og:locale" content="id_ID">
```
- **Yang diubah:** nilai `content` judul, deskripsi, dan domain pada `og:url` / `og:image`. **Pemeriksaan:** uji preview tautan di WhatsApp/Facebook debugger.

#### F. Twitter/X Card — `paket-penawaran.html`
- **File aktual:** `pages/paket-penawaran.html`
- **Cari dengan Ctrl+F:** `name="twitter:card"`

KODE SAAT INI:
```html
<meta name="twitter:card" content="summary_large_image">
<meta name="twitter:title" content="Paket &amp; Penawaran Menginap — Reservasi Demo | Lembayung Villa">
<meta name="twitter:description" content="Paket menginap 2–4 malam dan formulir draf WhatsApp Lembayung Villa (demo).">
<meta name="twitter:image" content="https://lembayungvilla.example/assets/images/01-hero-villa-twilight.jpg">
```

KODE PENGGANTI:
```html
<meta name="twitter:card" content="summary_large_image">
<meta name="twitter:title" content="GANTI_JUDUL_TWITTER">
<meta name="twitter:description" content="GANTI_DESKRIPSI_TWITTER">
<meta name="twitter:image" content="https://GANTI_DENGAN_DOMAIN_FINAL/assets/images/01-hero-villa-twilight.jpg">
```
- **Yang diubah:** nilai `content` dan domain gambar. **Pemeriksaan:** pastikan URL gambar publik mengembalikan HTTP `200`.

#### G. Heading Utama (`<h1>`) — `paket-penawaran.html`
- **File aktual:** `pages/paket-penawaran.html`
- **Cari dengan Ctrl+F:** `<h1`

KODE SAAT INI:
```html
<h1 class="heading-xl" data-i18n="pk_title">Penawaran menginap transparan dan formulir permintaan.</h1>
```

KODE PENGGANTI:
```html
<h1 class="heading-xl" data-i18n="pk_title">GANTI_DENGAN_HEADING_UTAMA_HALAMAN</h1>
```
- **Catatan:** pertahankan `id`, `class`, dan `data-i18n`! Jika memiliki `data-i18n`, perbarui pula nilainya di `assets/js/translations.js` (ID & EN).

#### H. Gambar & Alt Text (`<img>`) — `paket-penawaran.html`
- **File aktual:** `pages/paket-penawaran.html`
- **Cari dengan Ctrl+F:** `<img src=`

KODE SAAT INI:
```html
<img>
```

KODE PENGGANTI (hanya `alt` yang diubah):
```html
<img>
```
- **Yang diubah:** nilai `alt`. **Jangan diubah:** `src`, `loading`, atau atribut fungsi.

#### J. Favicon — `paket-penawaran.html`
- **File aktual:** `pages/paket-penawaran.html`
- **Cari dengan Ctrl+F:** `rel="icon"`

KODE SAAT INI:
```html
<link rel="icon" type="image/svg+xml" href="../favicon.svg">
```

KODE PENGGANTI:
```html
<link rel="icon" type="image/svg+xml" href="../favicon.svg">
```
- **Pemeriksaan:** refresh keras (`Ctrl+Shift+R`) dan pastikan ikon muncul di tab browser.

### Halaman: `pages/layanan-tambahan.html`

#### A. Title Tag — `layanan-tambahan.html`
- **File aktual:** `pages/layanan-tambahan.html`
- **Cari dengan Ctrl+F:** `<title>`

KODE SAAT INI:
```html
<title>Layanan Tambahan — Sarapan In-Villa &amp; Antar-Jemput | Lembayung Villa</title>
```

KODE PENGGANTI:
```html
<title>GANTI_JUDUL_HALAMAN_LAYANAN_TAMBAHAN — GANTI_NAMA_VILLA</title>
```
- **Yang diubah:** isi teks di antara `<title>` dan `</title>`. **Pemeriksaan:** cek judul tab browser unik pada tiap halaman.

#### B. Meta Description — `layanan-tambahan.html`
- **File aktual:** `pages/layanan-tambahan.html`
- **Cari dengan Ctrl+F:** `name="description"`

KODE SAAT INI:
```html
<meta name="description" content="Daftar layanan opsional Lembayung Villa meliputi sarapan in-villa, antar-jemput bandara, housekeeping harian, makan malam chef privat, dan laundry.">
```

KODE PENGGANTI:
```html
<meta name="description" content="GANTI_DENGAN_DESKRIPSI_UNIK_PROPERY_DAN_HALAMAN">
```
- **Yang diubah:** nilai atribut `content`. **Pemeriksaan:** buka View Source (`Ctrl+U`) dan pastikan deskripsi unik muncul satu kali.

#### C. Canonical URL — `layanan-tambahan.html`
- **File aktual:** `pages/layanan-tambahan.html`
- **Cari dengan Ctrl+F:** `rel="canonical"`

KODE SAAT INI:
```html
<link rel="canonical" href="https://lembayungvilla.example/pages/layanan-tambahan.html">
```

KODE PENGGANTI:
```html
<link rel="canonical" href="https://GANTI_DENGAN_DOMAIN_FINAL/pages/layanan-tambahan.html">
```
- **Yang diubah:** domain `lembayungvilla.example` ke domain HTTPS final. **Pemeriksaan:** pastikan URL bisa diakses setelah publish.

#### D. Meta Robots — `layanan-tambahan.html`
- **File aktual:** `pages/layanan-tambahan.html`
- **Cari dengan Ctrl+F:** `name="robots"`

KODE SAAT INI:
```html
<meta name="robots" content="index, follow">
```

KODE PENGGANTI:
```html
<meta name="robots" content="index, follow">
```
- **Aturan:** pertahankan `index, follow` agar halaman publik terindeks. **Pemeriksaan:** jangan sampai ada `noindex` pada situs produksi.

#### E. Open Graph — `layanan-tambahan.html`
- **File aktual:** `pages/layanan-tambahan.html`
- **Cari dengan Ctrl+F:** `property="og:title"`

KODE SAAT INI:
```html
<meta property="og:type" content="website">
<meta property="og:site_name" content="Lembayung Villa">
<meta property="og:title" content="Layanan Tambahan — Sarapan In-Villa &amp; Antar-Jemput | Lembayung Villa">
<meta property="og:description" content="Tabel estimasi tarif demo layanan opsional dan pertanyaan umum menginap di Lembayung Villa.">
<meta property="og:url" content="https://lembayungvilla.example/pages/layanan-tambahan.html">
<meta property="og:image" content="https://lembayungvilla.example/assets/images/10-service-breakfast-tray.jpg">
<meta property="og:locale" content="id_ID">
```

KODE PENGGANTI:
```html
<meta property="og:type" content="website">
<meta property="og:site_name" content="Lembayung Villa">
<meta property="og:title" content="GANTI_JUDUL_OG">
<meta property="og:description" content="GANTI_DESKRIPSI_OG">
<meta property="og:url" content="https://GANTI_DENGAN_DOMAIN_FINAL/pages/layanan-tambahan.html">
<meta property="og:image" content="https://GANTI_DENGAN_DOMAIN_FINAL/assets/images/10-service-breakfast-tray.jpg">
<meta property="og:locale" content="id_ID">
```
- **Yang diubah:** nilai `content` judul, deskripsi, dan domain pada `og:url` / `og:image`. **Pemeriksaan:** uji preview tautan di WhatsApp/Facebook debugger.

#### F. Twitter/X Card — `layanan-tambahan.html`
- **File aktual:** `pages/layanan-tambahan.html`
- **Cari dengan Ctrl+F:** `name="twitter:card"`

KODE SAAT INI:
```html
<meta name="twitter:card" content="summary_large_image">
<meta name="twitter:title" content="Layanan Tambahan — Sarapan In-Villa &amp; Antar-Jemput | Lembayung Villa">
<meta name="twitter:description" content="Sarapan in-villa, transfer bandara, chef privat, dan FAQ layanan Lembayung Villa.">
<meta name="twitter:image" content="https://lembayungvilla.example/assets/images/10-service-breakfast-tray.jpg">
```

KODE PENGGANTI:
```html
<meta name="twitter:card" content="summary_large_image">
<meta name="twitter:title" content="GANTI_JUDUL_TWITTER">
<meta name="twitter:description" content="GANTI_DESKRIPSI_TWITTER">
<meta name="twitter:image" content="https://GANTI_DENGAN_DOMAIN_FINAL/assets/images/10-service-breakfast-tray.jpg">
```
- **Yang diubah:** nilai `content` dan domain gambar. **Pemeriksaan:** pastikan URL gambar publik mengembalikan HTTP `200`.

#### G. Heading Utama (`<h1>`) — `layanan-tambahan.html`
- **File aktual:** `pages/layanan-tambahan.html`
- **Cari dengan Ctrl+F:** `<h1`

KODE SAAT INI:
```html
<h1 class="heading-xl" data-i18n="sv_title">Layanan pendukung sesuai kebutuhan selama menginap.</h1>
```

KODE PENGGANTI:
```html
<h1 class="heading-xl" data-i18n="sv_title">GANTI_DENGAN_HEADING_UTAMA_HALAMAN</h1>
```
- **Catatan:** pertahankan `id`, `class`, dan `data-i18n`! Jika memiliki `data-i18n`, perbarui pula nilainya di `assets/js/translations.js` (ID & EN).

#### H. Gambar & Alt Text (`<img>`) — `layanan-tambahan.html`
- **File aktual:** `pages/layanan-tambahan.html`
- **Cari dengan Ctrl+F:** `<img src=`

KODE SAAT INI:
```html
<img src="../assets/images/10-service-breakfast-tray.jpg" alt="Nampan sarapan batu slate berisi buah tropis, roti panggang, dan kopi hitam di tepi kolam renang Lembayung Villa" loading="lazy">
```

KODE PENGGANTI (hanya `alt` yang diubah):
```html
<img src="../assets/images/10-service-breakfast-tray.jpg" alt="GANTI_DENGAN_DESKRIPSI_FOTO_AKURAT" loading="lazy">
```
- **Yang diubah:** nilai `alt`. **Jangan diubah:** `src`, `loading`, atau atribut fungsi.

#### J. Favicon — `layanan-tambahan.html`
- **File aktual:** `pages/layanan-tambahan.html`
- **Cari dengan Ctrl+F:** `rel="icon"`

KODE SAAT INI:
```html
<link rel="icon" type="image/svg+xml" href="../favicon.svg">
```

KODE PENGGANTI:
```html
<link rel="icon" type="image/svg+xml" href="../favicon.svg">
```
- **Pemeriksaan:** refresh keras (`Ctrl+Shift+R`) dan pastikan ikon muncul di tab browser.

## 8. Technical SEO & Search Engine
- **`sitemap.xml` & `robots.txt`:** WAJIB DIGANTI seluruh domain `https://lembayungvilla.example` ke domain final setelah publikasi.
- **Google Search Console:** opsional / membutuhkan akun pemilik untuk verifikasi domain dan pengiriman `sitemap.xml`.

## 9. Analytics & Tracking
- **GA4 / GTM / Meta Pixel:** TIDAK DIGUNAKAN pada demo ini. Tambahkan hanya jika pemilik bisnis memiliki akun dan persetujuan privasi yang sesuai.

## 10. Fitur, Formulir & Integrasi
- Formulir permintaan tanggal pada `pages/paket-penawaran.html` bersifat **frontend-only / BELUM AKTIF ke backend**: hanya memvalidasi input dan menyusun tautan `wa.me`.
- Navigasi side rail, drawer mobile, filter unit, halaman detail unit dinamis (`?id=`), tab pengalaman, Lightbox, dan tombol kembali ke atas aktif sepenuhnya di browser.

## 11. Keamanan, Privasi & Legal
- Tidak ada secret key/password pada kode frontend. Aktifkan SSL/HTTPS di hosting final.

## 12. Performa, Domain, Hosting & Serah Terima
- Seluruh 10 foto JPEG telah dioptimalkan (~158–268 KB/file) dengan `loading="lazy"` kecuali foto hero.
- Unggah isi folder `LEMBAYUNG_VILLA_WEBSITE/` ke root hosting statis, ganti seluruh `lembayungvilla.example`, lalu centang `CHECKLIST_SEBELUM_PUBLIKASI.md`.
