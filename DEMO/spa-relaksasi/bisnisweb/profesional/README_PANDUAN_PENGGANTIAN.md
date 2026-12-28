# README PANDUAN PENGGANTIAN — Nadi Wellness (D072)

Panduan praktis berbahasa Indonesia untuk mengubah website demo **Nadi Wellness** menjadi website produksi milik pelanggan. Seluruh path file, variabel, dan potongan kode HTML di dokumen ini diambil **langsung dari file final** di dalam folder `NADI_WELLNESS_WEBSITE/`.

> **Catatan Status:**
> - `WAJIB DIGANTI` — data contoh/demo yang harus diganti sebelum publikasi.
> - `OPSIONAL` — diganti jika pelanggan memiliki preferensi/aset tambahan.
> - `SUDAH DIKONFIGURASI` — sudah berfungsi dan tidak wajib diubah.
> - `BUTUH PIHAK KETIGA` — memerlukan akun/layanan eksternal di luar paket statis.
> - `TIDAK DIGUNAKAN` — tidak ada/tidak termasuk pada website ini.

---

## 1. Identitas & Branding

| Item / Bagian | Status | Data yang Harus Disiapkan | Lokasi File Aktual | Cara Mengganti / Mengonfigurasi | Cara Memeriksa Hasil |
|---|---|---|---|---|---|
| Nama Brand & Wordmark | `WAJIB DIGANTI` | Nama bisnis resmi pelanggan | Semua 10 HTML (`<span class="brand-text">`), `assets/js/translations.js` (`PAGE_META` & `I18N`), `sitemap.xml` | Gunakan *Find & Replace* hati-hati untuk `Nadi Wellness` | Buka ke-10 halaman di browser; cek header, footer, judul tab, dan teks |
| Monogram Logo SVG (Header/Footer) | `OPSIONAL` | Logo SVG pelanggan (rasio 1:1 atau horizontal) | Inline `<svg class="brand-mark">` di semua 10 HTML & `favicon.svg` | Ganti isi `<svg>` atau ganti dengan `<img src="...logo.svg" alt="Nama Brand">` | Cek ketajaman logo di desktop, mobile drawer, dan tab browser |
| Favicon | `WAJIB DIGANTI` | Ikon brand `.svg` (64×64 disarankan) | `favicon.svg` | Timpa file `favicon.svg` dengan ikon milik pelanggan | Refresh keras (`Ctrl+Shift+R`) dan lihat ikon di tab browser |
| Palet Warna Brand | `OPSIONAL` | Kode hex warna utama, kanvas, aksen | `assets/css/style.css` (`:root` baris `--parchment`, `--oxblood`, `--gold`) | Ubah nilai hex pada variabel `:root` | Periksa keterbacaan teks (kontras) di semua halaman |
| Tipografi / Font | `SUDAH DIKONFIGURASI` | Font pilihan (jika ingin diganti) | `<link>` Google Fonts di 10 HTML & `--font-display`, `--font-body`, `--font-mono` di `assets/css/style.css` | Ganti URL Google Fonts & nama `font-family` di `:root` | Cek tab Network DevTools & tampilan judul/paragraf |
| Label Demo Portofolio | `WAJIB DIGANTI` | Konfirmasi hapus teks demo | `assets/js/translations.js` (`footer.demoNotice`, `label.demoBadge`, `nav.drawerNote`, kata `(Demo)`) | Bersihkan seluruh penanda demo sebelum rilis | Cari kata `demo` di halaman publik (`Ctrl+F`) |

---

## 2. Konten Website & Bahasa (ID / EN)

| Item / Bagian | Status | Data yang Harus Disiapkan | Lokasi File Aktual | Cara Mengganti / Mengonfigurasi | Cara Memeriksa Hasil |
|---|---|---|---|---|---|
| Seluruh Teks Antarmuka & Konten ID/EN | `WAJIB DIGANTI` | Copy final Bahasa Indonesia & Inggris | `assets/js/translations.js` (objek `I18N.id` dan `I18N.en`) | Edit nilai teks di kedua blok `id` dan `en` tanpa mengubah nama kunci (`key`) | Uji tombol `ID` dan `EN` di ke-10 halaman |
| Meta Title & Meta Description Dinamis | `WAJIB DIGANTI` | Judul & deskripsi unik 10 halaman (ID & EN) | `assets/js/translations.js` (`PAGE_META`) **dan** tag `<title>` / `<meta name="description">` di 10 file HTML | Perbarui keduanya agar versi awal (HTML) & versi switch bahasa tetap sinkron | Ganti bahasa `ID`/`EN`, lihat judul tab browser |
| Data Profil Terapis (Contoh) | `WAJIB DIGANTI` | Nama, jabatan, bio, spesialisasi, pelatihan terapis asli | `pages/terapis.html` dan `translations.js` (`th.t1*` s.d. `th.t4*`) | Perbarui monogram 2 huruf di HTML & teks di `translations.js` | Buka `pages/terapis.html` pada ID & EN |
| Testimoni Pengunjung (Contoh) | `WAJIB DIGANTI` | Ulasan asli yang telah disetujui pelanggan | `index.html` dan `translations.js` (`home.tSlide*`) | Ganti kutipan & nama pengulas | Klik panah slider testimoni di Beranda |
| Bahasa Default | `SUDAH DIKONFIGURASI` | Default `'id'` (Bahasa Indonesia) | `assets/js/main.js` (`var DEFAULT_LANG = 'id';`) | Ubah ke `'en'` jika ingin default Inggris | Buka di tab Incognito, cek bahasa awal |

---

## 3. Foto, Aset Visual & Batas Paket (14 Foto WebP Lokal)

| Item / Bagian | Status | Data yang Harus Disiapkan | Lokasi File Aktual | Cara Mengganti / Mengonfigurasi | Cara Memeriksa Hasil |
|---|---|---|---|---|---|
| 01 Hero Sanctuary (`3:4`) | `WAJIB DIGANTI` | Foto vertikal interior utama (`.webp`, disarankan ≥896×1200) | `assets/images/01-arch-sanctuary-hero.webp` | Timpa file dengan nama persis sama | Buka `index.html` & `pages/galeri.html` |
| 02 Couple Suite (`4:3`) | `WAJIB DIGANTI` | Foto horizontal ruang pasangan | `assets/images/02-couple-vault-suite.webp` | Timpa file dengan nama persis sama | Buka `index.html`, `pages/paket.html`, `pages/fasilitas.html` |
| 03 Thermal Sauna (`4:3`) | `WAJIB DIGANTI` | Foto area sauna/kolam hangat | `assets/images/03-thermal-basalt-sauna.webp` | Timpa file dengan nama persis sama | Buka `pages/fasilitas.html` & `pages/detail-treatment.html` |
| 04 Botanical Apothecary (`4:3`) | `WAJIB DIGANTI` | Foto produk/ramuan rempah | `assets/images/04-botanical-apothecary.webp` | Timpa file dengan nama persis sama | Buka `pages/treatment.html` & `pages/galeri.html` |
| 05 Courtyard Tea Lounge (`4:3`) | `WAJIB DIGANTI` | Foto ruang tunggu/lounge | `assets/images/05-courtyard-tea-lounge.webp` | Timpa file dengan nama persis sama | Buka `pages/tentang.html` & `pages/paket.html` |
| 06 Warm Oil Ritual (`3:4`) | `WAJIB DIGANTI` | Foto proses treatment/minyak | `assets/images/06-warm-oil-ritual.webp` | Timpa file dengan nama persis sama | Buka `pages/detail-treatment.html` & `index.html` |
| 07–14 Detail Pelat Galeri | `WAJIB DIGANTI` | 8 foto detail interior, suite, fasilitas, produk | `assets/images/07-single-suite-plinth.webp` s.d. `14-tea-parlor-table.webp` | Timpa dengan nama yang sama (sesuaikan `alt` & judul di `NADI_GALLERY`) | Buka `pages/galeri.html`, klik Lightbox satu per satu |

> **Lisensi Aset Demo:** 14 gambar saat ini terdiri dari 6 komposisi arsitektural buatan khusus untuk demo Nadi Wellness dan 8 potongan detail dari seri tersebut agar nada warna konsisten. Untuk penggunaan komersial pelanggan, ganti dengan foto asli atau aset stok berlisensi sah.

---

## 4. Informasi Bisnis, Kontak & Data Khusus Kategori Spa

| Item / Bagian | Status | Data yang Harus Disiapkan | Lokasi File Aktual | Cara Mengganti / Mengonfigurasi | Cara Memeriksa Hasil |
|---|---|---|---|---|---|
| Nomor WhatsApp & Tautan `wa.me` | `WAJIB DIGANTI` | Nomor WA bisnis format internasional tanpa `+` (contoh `62812...`) | `assets/js/translations.js` (`WA_NUMBER`), dan fallback `href` di 10 HTML | Ganti `6281234567890` di semua lokasi | Klik tombol WA mengambang & tombol WA di modal |
| Alamat, Telepon & Email | `WAJIB DIGANTI` | Alamat lengkap, nomor telepon, email bisnis | `assets/js/translations.js` (`SITE_META`), footer 10 HTML, JSON-LD `index.html`, `#kontak` di `index.html`, `pages/harga.html` | Perbarui semua lokasi secara seragam | Buka footer setiap halaman & cek teks |
| Jam Operasional | `WAJIB DIGANTI` | Hari & jam buka resmi | `translations.js` (`footer.hoursVal`, `home.stat3Val`), JSON-LD `index.html` | Edit teks jam operasional ID & EN | Cek Beranda & Footer |
| Google Maps Embed & Link | `WAJIB DIGANTI` | URL embed Google Maps & link lokasi | `index.html` (`#kontak`) & `pages/harga.html` (`#reservasi`) | Ambil kode *Embed a map* dari Google Maps, ganti nilai `src` pada `<iframe>` | Pastikan pin peta menunjuk alamat pelanggan |
| Media Sosial (IG/FB/TikTok) | `OPSIONAL` | URL akun resmi | `index.html` (`.social-row`) & `translations.js` (`SITE_META`) | Ganti URL atau hapus ikon yang tidak dipakai | Klik ikon sosial di footer |
| Daftar Treatment, Paket & Tarif | `WAJIB DIGANTI` | Menu final, durasi, langkah, kontraindikasi, harga | `pages/treatment.html`, `pages/paket.html`, `translations.js` (`NADI_DETAILS`, `NADI_PRICING`, `form.serviceOpt*`) | Perbarui seluruh item di kedua bahasa | Bandingkan harga di kartu, detail, dropdown form, dan tabel harga |

---

## 5. SEO On-Page, Technical SEO, Analytics & Keamanan

| Item / Bagian | Status | Data yang Harus Disiapkan | Lokasi File Aktual | Cara Mengganti / Mengonfigurasi | Cara Memeriksa Hasil |
|---|---|---|---|---|---|
| `sitemap.xml` | `WAJIB DIGANTI` | Domain final HTTPS (contoh `https://namabisnis.com`) | `sitemap.xml` | Ganti seluruh `https://nadiwellness-demo.id` dengan domain final | Buka `/sitemap.xml` di browser |
| `robots.txt` | `WAJIB DIGANTI` | Domain final HTTPS | `robots.txt` | Ganti `https://nadiwellness-demo.id/sitemap.xml` | Buka `/robots.txt` di browser |
| Google Analytics 4 / Meta Pixel / GTM | `TIDAK DIGUNAKAN` | ID pengukuran bila diinginkan | Belum dipasang | Tambahkan snippet resmi sebelum `</head>` bila sudah punya akun | Uji via Tag Assistant / GA4 Realtime |
| Formulir Reservasi Otomatis (Email/DB) | `BUTUH PIHAK KETIGA` | Layanan form (Formspree/Web3Forms) atau backend | `assets/js/main.js` (`[data-reserve-form]`) | Saat ini **BELUM AKTIF** ke server; hanya menampilkan draf + tautan WhatsApp | Kirim form, periksa draf & tombol WA |
| Google Search Console | `BUTUH PIHAK KETIGA` | Akses DNS / akun Google pemilik domain | Konfigurasi eksternal | Verifikasi domain setelah live & kirim `sitemap.xml` | Pantau status *Indexing* di GSC |
| Kebijakan Privasi / Syarat Layanan | `OPSIONAL` | Dokumen legal yang disetujui pemilik | Belum ditambahkan | Tambahkan jika pelanggan menggunakan tracking/form backend | Periksa bersama pemilik usaha |

---

## 7A. PANDUAN KODE HTML ASLI — PENGGANTIAN SEO PER HALAMAN

> **Penting:** Potongan `KODE SAAT INI` di bawah disalin **persis** dari file HTML final di folder ini. Jangan menghapus tag `<link rel="stylesheet">`, `<script>`, atau atribut `data-i18n` saat mengganti metadata SEO.

### 1. Halaman Beranda — `index.html`

#### A. Title Tag — `index.html`
Cari dengan Ctrl+F: `<title>Nadi Wellness`

KODE SAAT INI:
```html
  <title>Nadi Wellness — Spa &amp; Sanctuary Relaksasi Arsitektural Jakarta</title>
```
KODE PENGGANTI:
```html
  <title>GANTI_NAMA_BRAND — GANTI_KATEGORI_DAN_LOKASI_UTAMA</title>
```
Yang diganti: hanya teks di antara `<title>` dan `</title>` (jangan lupa perbarui juga `PAGE_META.home` di `assets/js/translations.js` agar sinkron saat bahasa ID/EN diganti).
Pemeriksaan: buka halaman Beranda dan lihat judul pada tab browser.

#### B. Meta Description — `index.html`
Cari dengan Ctrl+F: `name="description"`

KODE SAAT INI:
```html
  <meta name="description" content="Ruang spa dan pemulihan menyeluruh dengan pijat rempah Nusantara, ritual batu basalt, suite pasangan, sauna cedar, dan ruang teh tenang di Kemang Selatan." />
```
KODE PENGGANTI:
```html
  <meta name="description" content="GANTI_DENGAN_DESKRIPSI_UNIK_HALAMAN_BERANDA_MAX_160_KARAKTER" />
```
Yang diganti: nilai `content` saja (perbarui juga `PAGE_META.home` di `assets/js/translations.js`).
Pemeriksaan: klik kanan → *View Page Source*, pastikan deskripsi baru muncul satu kali.

#### C. Canonical & Meta Robots — `index.html`
Cari dengan Ctrl+F: `rel="canonical"`

KODE SAAT INI:
```html
  <meta name="robots" content="index, follow" />
  <link rel="canonical" href="https://nadiwellness-demo.id/" />
```
KODE PENGGANTI:
```html
  <meta name="robots" content="index, follow" />
  <link rel="canonical" href="https://GANTI_DOMAIN_FINAL/" />
```
Yang diganti: domain `nadiwellness-demo.id` diganti domain produksi HTTPS. Pertahankan `index, follow` agar boleh diindeks.
Pemeriksaan: pastikan URL canonical bisa dibuka dengan status HTTP 200.

#### D. Favicon — `index.html` (sama dengan `href="../favicon.svg"` pada ke-9 file di `pages/`)
Cari dengan Ctrl+F: `rel="icon"`

KODE SAAT INI:
```html
  <link rel="icon" type="image/svg+xml" href="./favicon.svg" />
```
KODE PENGGANTI:
```html
  <link rel="icon" type="image/svg+xml" href="./GANTI_NAMA_FAVICON.svg" />
```
Yang diganti: nama file jika tidak menimpa `favicon.svg`.
Pemeriksaan: refresh keras browser dan cek ikon tab.

#### E. Open Graph & Twitter Card — `index.html`
Cari dengan Ctrl+F: `property="og:type"`

KODE SAAT INI:
```html
  <meta property="og:type" content="website" />
  <meta property="og:site_name" content="Nadi Wellness" />
  <meta property="og:locale" content="id_ID" />
  <meta property="og:locale:alternate" content="en_US" />
  <meta property="og:url" content="https://nadiwellness-demo.id/" />
  <meta property="og:title" content="Nadi Wellness — Spa &amp; Sanctuary Relaksasi Arsitektural Jakarta" />
  <meta property="og:description" content="Ruang spa dan pemulihan menyeluruh dengan pijat rempah Nusantara, ritual batu basalt, suite pasangan, sauna cedar, dan ruang teh tenang di Kemang Selatan." />
  <meta property="og:image" content="https://nadiwellness-demo.id/assets/images/01-arch-sanctuary-hero.webp" />

  <meta name="twitter:card" content="summary_large_image" />
  <meta name="twitter:title" content="Nadi Wellness — Spa &amp; Sanctuary Relaksasi Arsitektural Jakarta" />
  <meta name="twitter:description" content="Pijat rempah Nusantara, terapi batu basalt, suite lengkung pasangan, sauna cedar, dan lounge teh tenang." />
  <meta name="twitter:image" content="https://nadiwellness-demo.id/assets/images/01-arch-sanctuary-hero.webp" />
```
KODE PENGGANTI:
```html
  <meta property="og:type" content="website" />
  <meta property="og:site_name" content="GANTI_NAMA_BRAND" />
  <meta property="og:locale" content="id_ID" />
  <meta property="og:locale:alternate" content="en_US" />
  <meta property="og:url" content="https://GANTI_DOMAIN_FINAL/" />
  <meta property="og:title" content="GANTI_JUDUL_OG_BERANDA" />
  <meta property="og:description" content="GANTI_DESKRIPSI_OG_BERANDA" />
  <meta property="og:image" content="https://GANTI_DOMAIN_FINAL/assets/images/01-arch-sanctuary-hero.webp" />

  <meta name="twitter:card" content="summary_large_image" />
  <meta name="twitter:title" content="GANTI_JUDUL_TWITTER_BERANDA" />
  <meta name="twitter:description" content="GANTI_DESKRIPSI_TWITTER_BERANDA" />
  <meta name="twitter:image" content="https://GANTI_DOMAIN_FINAL/assets/images/01-arch-sanctuary-hero.webp" />
```
Yang diganti: `site_name`, `url`, `title`, `description`, dan domain `image`. Pastikan gambar preview dapat diakses publik lewat HTTPS.
Pemeriksaan: uji tautan domain di debugger pratinjau media sosial.

#### F. Structured Data JSON-LD (`DaySpa`) — `index.html`
Cari dengan Ctrl+F: `application/ld+json`

KODE SAAT INI:
```html
  <script type="application/ld+json">
  {
    "@context": "https://schema.org",
    "@type": "DaySpa",
    "name": "Nadi Wellness",
    "url": "https://nadiwellness-demo.id/",
    "image": "https://nadiwellness-demo.id/assets/images/01-arch-sanctuary-hero.webp",
    "description": "Demo website spa dan relaksasi arsitektural di Kemang Selatan, Jakarta Selatan.",
    "telephone": "+62-812-3456-7890",
    "email": "reservasi@nadiwellness-demo.id",
    "address": {
      "@type": "PostalAddress",
      "streetAddress": "Jl. Kemang Selatan VIII No. 42",
      "addressLocality": "Jakarta Selatan",
      "postalCode": "12730",
      "addressCountry": "ID"
    },
    "openingHoursSpecification": [
      {
        "@type": "OpeningHoursSpecification",
        "dayOfWeek": ["Monday","Tuesday","Wednesday","Thursday","Friday","Saturday","Sunday"],
        "opens": "09:00",
        "closes": "21:00"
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
    "@type": "DaySpa",
    "name": "GANTI_NAMA_BRAND",
    "url": "https://GANTI_DOMAIN_FINAL/",
    "image": "https://GANTI_DOMAIN_FINAL/assets/images/01-arch-sanctuary-hero.webp",
    "description": "GANTI_DESKRIPSI_SINGKAT_BISNIS_ASLI",
    "telephone": "GANTI_NOMOR_TELEPON_INTERNASIONAL",
    "email": "GANTI_EMAIL_RESMI",
    "address": {
      "@type": "PostalAddress",
      "streetAddress": "GANTI_ALAMAT_JALAN",
      "addressLocality": "GANTI_KOTA",
      "postalCode": "GANTI_KODE_POS",
      "addressCountry": "ID"
    },
    "openingHoursSpecification": [
      {
        "@type": "OpeningHoursSpecification",
        "dayOfWeek": ["Monday","Tuesday","Wednesday","Thursday","Friday","Saturday","Sunday"],
        "opens": "09:00",
        "closes": "21:00"
      }
    ]
  }
  </script>
```
Yang diganti: seluruh nilai bisnis demo. **Jangan** menambahkan `aggregateRating` atau `review` fiktif.
Pemeriksaan: tempelkan URL final di Google Rich Results Test.

#### G. Heading H1 & Gambar Hero (`alt`) — `index.html`
Cari dengan Ctrl+F: `class="hero-title"`

KODE SAAT INI:
```html
          <h1 class="hero-title">
            <span data-i18n="home.h1a">Ritme Pemulihan</span><br />
            <span class="hero-title-accent" data-i18n="home.h1b">Dalam Presisi</span><br />
            <span data-i18n="home.h1c">Arsitektur Lengkung.</span>
          </h1>
```
KODE PENGGANTI:
```html
          <h1 class="hero-title">
            <span data-i18n="home.h1a">GANTI_BARIS_1_H1</span><br />
            <span class="hero-title-accent" data-i18n="home.h1b">GANTI_BARIS_2_H1</span><br />
            <span data-i18n="home.h1c">GANTI_BARIS_3_H1</span>
          </h1>
```
Cari dengan Ctrl+F: `01-arch-sanctuary-hero.webp`

KODE SAAT INI:
```html
            <img src="./assets/images/01-arch-sanctuary-hero.webp" alt="Ruang perawatan utama Nadi Wellness berbingkai lengkung plester hangat dengan tirai oxblood" width="896" height="1200" fetchpriority="high" />
```
KODE PENGGANTI:
```html
            <img src="./assets/images/01-arch-sanctuary-hero.webp" alt="GANTI_DESKRIPSI_AKURAT_FOTO_HERO_PELANGGAN" width="896" height="1200" fetchpriority="high" />
```
Yang diganti: nilai `alt` saja (pertahankan `src`, `width`, `height`, `fetchpriority`). Perbarui juga `home.h1a`, `home.h1b`, `home.h1c` di `assets/js/translations.js` agar perubahan tidak tertimpa saat script berjalan!

---

### 2. Ringkasan Kode Aktual untuk Halaman 02–10 (`pages/*.html`)

Catatan: **JSON-LD (`application/ld+json`)** hanya dipasang pada `index.html` (`TIDAK DIGUNAKAN` di 9 halaman sub-folder). Seluruh 9 file di `pages/` memiliki `<meta name="robots" content="index, follow" />` dan `<link rel="icon" type="image/svg+xml" href="../favicon.svg" />`.

#### Halaman 02 — `pages/tentang.html`
Cari dengan Ctrl+F: `rel="canonical"`

KODE SAAT INI:
```html
  <title>Tentang Spa — Filosofi &amp; Konsep Wellness | Nadi Wellness</title>
  <meta name="description" content="Pelajari filosofi Nadi Wellness tentang irama pemulihan tubuh, desain arsitektur lengkung yang menenangkan, visi, misi, dan standar layanan kami." />
  <meta name="robots" content="index, follow" />
  <link rel="canonical" href="https://nadiwellness-demo.id/pages/tentang.html" />
```
KODE PENGGANTI:
```html
  <title>GANTI_JUDUL_HALAMAN_TENTANG | GANTI_NAMA_BRAND</title>
  <meta name="description" content="GANTI_DESKRIPSI_UNIK_HALAMAN_TENTANG" />
  <meta name="robots" content="index, follow" />
  <link rel="canonical" href="https://GANTI_DOMAIN_FINAL/pages/tentang.html" />
```
H1 aktual (`data-i18n="about.h1"` — ubah juga di `translations.js`):
```html
            <h1 data-i18n="about.h1">Tentang Nadi Wellness</h1>
```
Pengganti: `<h1 data-i18n="about.h1">GANTI_JUDUL_H1_TENTANG</h1>`

#### Halaman 03 — `pages/treatment.html`
Cari dengan Ctrl+F: `rel="canonical"`

KODE SAAT INI:
```html
  <title>Daftar Treatment — Massage, Body Care, Facial &amp; Ritual | Nadi Wellness</title>
  <meta name="description" content="Jelajahi katalog lengkap layanan spa: pijat rempah, perawatan tubuh tradisional, facial botani, dan ritual pemulihan dengan filter kategori interaktif." />
  <meta name="robots" content="index, follow" />
  <link rel="canonical" href="https://nadiwellness-demo.id/pages/treatment.html" />
```
KODE PENGGANTI:
```html
  <title>GANTI_JUDUL_DAFTAR_TREATMENT | GANTI_NAMA_BRAND</title>
  <meta name="description" content="GANTI_DESKRIPSI_UNIK_DAFTAR_TREATMENT" />
  <meta name="robots" content="index, follow" />
  <link rel="canonical" href="https://GANTI_DOMAIN_FINAL/pages/treatment.html" />
```
H1 aktual (`data-i18n="treat.h1"`): `<h1 data-i18n="treat.h1">Daftar Treatment</h1>`

#### Halaman 04 — `pages/detail-treatment.html`
Cari dengan Ctrl+F: `rel="canonical"`

KODE SAAT INI:
```html
  <title>Detail Treatment — Manfaat, Durasi, Tahapan &amp; Area Tubuh | Nadi Wellness</title>
  <meta name="description" content="Panduan spesifikasi lengkap tiap treatment unggulan: manfaat fisiologis, durasi, urutan langkah perawatan, area fokus tubuh, harga, dan catatan layanan." />
  <meta name="robots" content="index, follow" />
  <link rel="canonical" href="https://nadiwellness-demo.id/pages/detail-treatment.html" />
```
KODE PENGGANTI:
```html
  <title>GANTI_JUDUL_DETAIL_TREATMENT | GANTI_NAMA_BRAND</title>
  <meta name="description" content="GANTI_DESKRIPSI_UNIK_DETAIL_TREATMENT" />
  <meta name="robots" content="index, follow" />
  <link rel="canonical" href="https://GANTI_DOMAIN_FINAL/pages/detail-treatment.html" />
```
Catatan gambar & konten dinamis: `alt` dan teks detail di halaman ini dikendalikan oleh objek `TREATMENT_DETAILS` di `assets/js/translations.js`.

#### Halaman 05 — `pages/paket.html`
Cari dengan Ctrl+F: `rel="canonical"`

KODE SAAT INI:
```html
  <title>Paket Perawatan — Couple, Relaxation &amp; Signature | Nadi Wellness</title>
  <meta name="description" content="Pilihan paket spa terpadu untuk pasangan, relaksasi setengah hari, dan perjalanan Signature Nadi lengkap dengan durasi, manfaat, dan ketentuan." />
  <meta name="robots" content="index, follow" />
  <link rel="canonical" href="https://nadiwellness-demo.id/pages/paket.html" />
```
KODE PENGGANTI:
```html
  <title>GANTI_JUDUL_PAKET | GANTI_NAMA_BRAND</title>
  <meta name="description" content="GANTI_DESKRIPSI_UNIK_PAKET" />
  <meta name="robots" content="index, follow" />
  <link rel="canonical" href="https://GANTI_DOMAIN_FINAL/pages/paket.html" />
```

#### Halaman 06 — `pages/terapis.html`
Cari dengan Ctrl+F: `rel="canonical"`

KODE SAAT INI:
```html
  <title>Terapis &amp; Keahlian — Tim Praktisi &amp; Standar | Nadi Wellness</title>
  <meta name="description" content="Kenali profil praktisi spa (data demo), jalur pelatihan, spesialisasi teknik pijat, panduan skala tekanan, dan standar kebersihan ruang perawatan." />
  <meta name="robots" content="index, follow" />
  <link rel="canonical" href="https://nadiwellness-demo.id/pages/terapis.html" />
```
KODE PENGGANTI:
```html
  <title>GANTI_JUDUL_TERAPIS | GANTI_NAMA_BRAND</title>
  <meta name="description" content="GANTI_DESKRIPSI_UNIK_TERAPIS" />
  <meta name="robots" content="index, follow" />
  <link rel="canonical" href="https://GANTI_DOMAIN_FINAL/pages/terapis.html" />
```

#### Halaman 07 — `pages/fasilitas.html`
Cari dengan Ctrl+F: `rel="canonical"`

KODE SAAT INI:
```html
  <title>Fasilitas Spa — Suite, Sauna, Shower &amp; Lounge | Nadi Wellness</title>
  <meta name="description" content="Tinjau fasilitas arsitektural Nadi Wellness: suite perawatan privat, rain shower hangat, sauna kering cedar, ruang uap herbal, lounge teh, dan amenitas." />
  <meta name="robots" content="index, follow" />
  <link rel="canonical" href="https://nadiwellness-demo.id/pages/fasilitas.html" />
```
KODE PENGGANTI:
```html
  <title>GANTI_JUDUL_FASILITAS | GANTI_NAMA_BRAND</title>
  <meta name="description" content="GANTI_DESKRIPSI_UNIK_FASILITAS" />
  <meta name="robots" content="index, follow" />
  <link rel="canonical" href="https://GANTI_DOMAIN_FINAL/pages/fasilitas.html" />
```

#### Halaman 08 — `pages/ritual.html`
Cari dengan Ctrl+F: `rel="canonical"`

KODE SAAT INI:
```html
  <title>Pengalaman &amp; Ritual — Alur Kedatangan hingga Aftercare | Nadi Wellness</title>
  <meta name="description" content="Tahapan pengalaman tamu dari penyambutan dan rendam kaki, konsultasi tekanan, persiapan termal, sesi perawatan, hingga ritual teh aftercare." />
  <meta name="robots" content="index, follow" />
  <link rel="canonical" href="https://nadiwellness-demo.id/pages/ritual.html" />
```
KODE PENGGANTI:
```html
  <title>GANTI_JUDUL_RITUAL | GANTI_NAMA_BRAND</title>
  <meta name="description" content="GANTI_DESKRIPSI_UNIK_RITUAL" />
  <meta name="robots" content="index, follow" />
  <link rel="canonical" href="https://GANTI_DOMAIN_FINAL/pages/ritual.html" />
```

#### Halaman 09 — `pages/harga.html`
Cari dengan Ctrl+F: `rel="canonical"`

KODE SAAT INI:
```html
  <title>Harga &amp; Add-on — Daftar Tarif, Tambahan &amp; Ketentuan | Nadi Wellness</title>
  <meta name="description" content="Daftar tarif transparan untuk treatment, layanan add-on, perpanjangan durasi, paket perawatan, tanya jawab pemesanan, dan formulir reservasi demo." />
  <meta name="robots" content="index, follow" />
  <link rel="canonical" href="https://nadiwellness-demo.id/pages/harga.html" />
```
KODE PENGGANTI:
```html
  <title>GANTI_JUDUL_HARGA | GANTI_NAMA_BRAND</title>
  <meta name="description" content="GANTI_DESKRIPSI_UNIK_HARGA" />
  <meta name="robots" content="index, follow" />
  <link rel="canonical" href="https://GANTI_DOMAIN_FINAL/pages/harga.html" />
```

#### Halaman 10 — `pages/galeri.html`
Cari dengan Ctrl+F: `rel="canonical"`

KODE SAAT INI:
```html
  <title>Galeri Spa — Interior, Ruang Treatment &amp; Fasilitas | Nadi Wellness</title>
  <meta name="description" content="Dokumentasi visual arsitektur lengkung, suite pasangan, sauna basal, ramuan apotek herbal, dan suasana ruang teh tenang dengan fitur Lightbox." />
  <meta name="robots" content="index, follow" />
  <link rel="canonical" href="https://nadiwellness-demo.id/pages/galeri.html" />
```
KODE PENGGANTI:
```html
  <title>GANTI_JUDUL_GALERI | GANTI_NAMA_BRAND</title>
  <meta name="description" content="GANTI_DESKRIPSI_UNIK_GALERI" />
  <meta name="robots" content="index, follow" />
  <link rel="canonical" href="https://GANTI_DOMAIN_FINAL/pages/galeri.html" />
```

#### Open Graph & Twitter Card untuk Halaman 02–10
Cari di masing-masing file `pages/*.html` dengan Ctrl+F: `property="og:url"` dan `name="twitter:image"`. Ganti `https://nadiwellness-demo.id` dengan domain final HTTPS pelanggan, serta perbarui `og:title`, `og:description`, `twitter:title`, dan `twitter:description` sesuai isi masing-masing halaman.

#### Alt Text Dinamis Galeri — `assets/js/translations.js`
Cari dengan Ctrl+F: `var GALLERY_PLATES = [`

KODE SAAT INI (contoh entri 1):
```html
title: { id: 'Elevasi Lengkung Sanctuary Utama', en: 'Primary Arched Sanctuary Elevation' },
```
KODE PENGGANTI:
```html
title: { id: 'GANTI_JUDUL_DAN_ALT_FOTO_ID', en: 'GANTI_JUDUL_DAN_ALT_FOTO_EN' },
```
Pemeriksaan: buka `pages/galeri.html`, klik kanan salah satu foto → *Inspect*, pastikan atribut `alt` sesuai foto pelanggan.

#### Breadcrumb & Internal Linking — `pages/*.html`
Cari dengan Ctrl+F: `class="breadcrumb"`

KODE SAAT INI (`pages/tentang.html`):
```html
        <nav class="breadcrumb" aria-label="Breadcrumb">
          <a href="../index.html" data-i18n="bc.home">Beranda</a>
          <span>/</span>
          <span data-i18n="nav.tentang">Tentang</span>
        </nav>
```
KODE PENGGANTI (hanya jika nama file diubah):
```html
        <nav class="breadcrumb" aria-label="Breadcrumb">
          <a href="../index.html" data-i18n="bc.home">Beranda</a>
          <span>/</span>
          <span data-i18n="nav.tentang">GANTI_NAMA_HALAMAN</span>
        </nav>
```
Pemeriksaan: klik tautan Beranda di breadcrumb dan pastikan kembali ke `index.html` tanpa error 404.

---

## 6. Cara Pengemasan Ulang ZIP Setelah Diedit
1. Pastikan hanya ada **1 folder utama** `NADI_WELLNESS_WEBSITE/` (tanpa `node_modules` atau file sementara).
2. Klik kanan folder `NADI_WELLNESS_WEBSITE` → *Compress to ZIP* (Windows/macOS) atau jalankan:
   ```bash
   zip -r 072_Nadi_Wellness_WEBSITE_FINAL.zip NADI_WELLNESS_WEBSITE/
   ```
3. Ekstrak ulang di folder baru dan jalankan `CHECKLIST_SEBELUM_PUBLIKASI.md` sebelum diunggah ke hosting.
