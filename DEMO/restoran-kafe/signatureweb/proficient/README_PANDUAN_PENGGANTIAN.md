# README PANDUAN PENGGANTIAN WEBSITE — Sambal Sore (D086)

Panduan ini dibuat khusus untuk **website statis multipage Sambal Sore** (Paket **Signature Web Proficient**, **10 halaman HTML**, **14 foto WebP**). Seluruh nama file, folder, variabel, dan potongan kode di bawah **diambil langsung dari file aktual** di dalam paket ZIP ini.

## 1. Status Item Penggantian Cepat

| Item / Bagian | Status | Data yang Harus Disiapkan | Lokasi File Aktual | Cara Mengganti | Cara Memeriksa |
|---|---|---|---|---|---|
| Nama Brand & Logo | **WAJIB DIGANTI** | Nama restoran asli & logo SVG | `favicon.svg`, `index.html`, semua `pages/*.html`, `assets/js/translations.js` | Ganti teks `Sambal Sore` & `<svg>` monogram | Cari `Sambal Sore` di seluruh proyek |
| Nomor WhatsApp (`6281200000860`) | **WAJIB DIGANTI** | Nomor WA aktif format internasional tanpa `+` | `assets/js/main.js` (`WA_NUMBER`), semua HTML (`wa.me/`) | Cari & ganti `6281200000860` | Klik tombol WA melayang & reservasi |
| Alamat, Email, Jam Buka, Medsos | **WAJIB DIGANTI** | Alamat asli, email resmi, jam buka, akun IG/TikTok | `assets/js/translations.js` (`footer.*`), semua HTML | Edit teks ID & EN di `translations.js` + footer | Cek footer pada mode ID dan EN |
| Peta Lokasi (Embed & Link) | **WAJIB DIGANTI** | Embed iframe & tautan Google Maps resmi | `index.html`, `pages/reservasi.html` (`<iframe title="`) | Ganti atribut `src` iframe & `href` Maps | Pastikan pin peta menunjuk alamat benar |
| 14 Foto Makanan, Minuman & Ruang | **WAJIB DIGANTI** | Maksimal 14 foto WebP/JPG (16:9 / 4:3) | `assets/images/01-...webp` s/d `14-...webp` | Timpa file dengan nama sama agar path tetap aman | Cek semua 10 halaman & lightbox galeri |
| Konten Bilingual (ID & EN) | **WAJIB DIGANTI** | Copy final Bahasa Indonesia & English | `assets/js/translations.js`, `data-text-id`/`data-text-en` | Edit setiap pasangan ID dan EN | Klik toggle `ID / EN` di setiap halaman |
| Menu, Harga, Porsi, Alergen | **WAJIB DIGANTI** | Data menu & harga resmi | `pages/menu-makanan.html`, `pages/detail-menu.html`, `pages/menu-minuman.html`, `pages/paket-promo.html`, `pages/catering-acara.html`, `assets/js/translations.js` | Edit HTML & array `window.SAMBAL_SORE_DISHES` | Uji filter & kalkulator tambahan |
| Domain Demo (`sambalsore-demo.id`) | **WAJIB DIGANTI** | Domain final HTTPS | Semua 10 HTML, `sitemap.xml`, `robots.txt` | Cari & ganti `https://sambalsore-demo.id` | Periksa canonical, OG, sitemap |
| Reservasi & Catering Otomatis | **BUTUH PIHAK KETIGA** | Backend / Formspree / CRM / API booking | `pages/reservasi.html`, `pages/catering-acara.html`, `assets/js/main.js` | Saat ini simulasi frontend + handoff WhatsApp | Submit form & cek pesan ringkasan WA |
| Analytics / Meta Pixel | **TIDAK DIGUNAKAN** | Measurement ID pelanggan | Tidak dipasang pada demo ini | Tambahkan snippet resmi sebelum `</head>` jika ada | Uji via Realtime / Tag Assistant |
| Testimoni Demo | **WAJIB DIGANTI** | Ulasan pelanggan asli terverifikasi | `index.html`, `assets/js/translations.js` (`home.testi.*`) | Ganti kutipan & nama contoh | Uji slider testimoni di Beranda |

---

## 2. Inventaris 14 Foto Aktual (`assets/images/`)

| No | File | Dimensi / Rasio | Penggunaan |
|---|---|---|---|
| 01 | `01-hero-meja-sore.webp` | 1376×768 (16:9) | `index.html` (Hero), `pages/suasana-area.html` (Galeri), OG Image utama |
| 02 | `02-ayam-panggang-kecombrang.webp` | 590×438 (4:3) | `index.html`, `menu-makanan.html`, `detail-menu.html`, `suasana-area.html` |
| 03 | `03-iga-bakar-sambal-bajak.webp` | 590×438 (4:3) | `index.html`, `menu-makanan.html`, `detail-menu.html`, `suasana-area.html` |
| 04 | `04-bebek-asap-matah.webp` | 590×438 (4:3) | `index.html`, `menu-makanan.html`, `detail-menu.html`, `suasana-area.html` |
| 05 | `05-gurame-sambal-mangga.webp` | 590×438 (4:3) | `index.html`, `menu-makanan.html`, `detail-menu.html`, `suasana-area.html` |
| 06 | `06-nasi-liwet-periuk.webp` | 590×438 (4:3) | `menu-makanan.html`, `paket-promo.html`, `suasana-area.html` |
| 07 | `07-sate-maranggi-arang.webp` | 590×438 (4:3) | `menu-makanan.html`, `paket-promo.html`, `suasana-area.html` |
| 08 | `08-trio-sambal-cobek.webp` | 590×438 (4:3) | `tentang.html`, `menu-makanan.html`, `detail-menu.html`, `suasana-area.html` |
| 09 | `09-cumi-bakar-cabai-hijau.webp` | 590×438 (4:3) | `menu-makanan.html`, `detail-menu.html`, `suasana-area.html` |
| 10 | `10-es-kopi-gula-aren.webp` | 590×438 (4:3) | `menu-minuman.html`, `paket-promo.html`, `suasana-area.html` |
| 11 | `11-es-serai-jeruk-kunci.webp` | 590×438 (4:3) | `menu-minuman.html`, `suasana-area.html` |
| 12 | `12-wedang-rempah-panas.webp` | 590×438 (4:3) | `tentang.html`, `menu-minuman.html`, `suasana-area.html` |
| 13 | `13-ruang-makan-indoor.webp` | 1376×768 (16:9) | `index.html`, `suasana-area.html`, `fasilitas.html` |
| 14 | `14-teras-outdoor-sore.webp` | 1376×768 (16:9) | `suasana-area.html`, `catering-acara.html` |

*Total tepat **14 file foto** di seluruh website (sesuai batas paket).*

---

## 3. Panduan Penggantian Kode SEO Aktual (Per Halaman)

### Halaman: 01. Beranda Restoran (`index.html`)

#### A. Title Tag
- **File aktual**: `index.html`
- **Cari dengan Ctrl+F**: `<title>`

KODE SAAT INI:
```html
<title>Sambal Sore — Restoran &amp; Kafe Nusantara | Beranda</title>
```

KODE PENGGANTI:
```html
<title>GANTI_DENGAN_JUDUL_HALAMAN_UNIK — GANTI_DENGAN_NAMA_BRAND</title>
```
- **Yang diubah**: Hanya teks di antara `<title>` dan `</title>`. Perbarui juga `page.*.title` di `assets/js/translations.js` agar ikut berubah saat mode `ID / EN` ditekan.
- **Pemeriksaan**: Buka halaman di browser dan pastikan judul tab unik dan sesuai isi halaman.

#### B. Meta Description
- **File aktual**: `index.html`
- **Cari dengan Ctrl+F**: `name="description"`

KODE SAAT INI:
```html
<meta name="description" content="Nikmati ayam panggang kecombrang, iga bakar sambal bajak, kopi gula aren, dan suasana senja hangat di Sambal Sore." />
```

KODE PENGGANTI:
```html
<meta name="description" content="GANTI_DENGAN_DESKRIPSI_UNIK_HALAMAN_120_HINGGA_155_KARAKTER" />
```
- **Yang diubah**: Hanya nilai `content="..."`. Perbarui juga `page.*.desc` di `assets/js/translations.js`.
- **Pemeriksaan**: View Page Source dan pastikan tag muncul satu kali tanpa terpotong.

#### C. Canonical URL
- **File aktual**: `index.html`
- **Cari dengan Ctrl+F**: `rel="canonical"`

KODE SAAT INI:
```html
<link rel="canonical" href="https://sambalsore-demo.id/" />
```

KODE PENGGANTI:
```html
<link rel="canonical" href="https://GANTI_DENGAN_DOMAIN_FINAL/" />
```
- **Yang diubah**: Ganti domain demo `https://sambalsore-demo.id` dengan domain final HTTPS milik Anda.

#### D. Meta Robots
- **File aktual**: `index.html`
- **Cari dengan Ctrl+F**: `name="robots"`

KODE SAAT INI:
```html
<meta name="robots" content="index, follow" />
```

KODE PENGGANTI:
```html
<meta name="robots" content="index, follow" />
```

#### E. Open Graph
- **File aktual**: `index.html`
- **Cari dengan Ctrl+F**: `property="og:type"`

KODE SAAT INI:
```html
<meta property="og:type" content="website" />
  <meta property="og:locale" content="id_ID" />
  <meta property="og:locale:alternate" content="en_US" />
  <meta property="og:site_name" content="Sambal Sore" />
  <meta property="og:title" content="Sambal Sore — Restoran &amp; Kafe Nusantara | Beranda" />
  <meta property="og:description" content="Nikmati ayam panggang kecombrang, iga bakar sambal bajak, kopi gula aren, dan suasana senja hangat di Sambal Sore." />
  <meta property="og:url" content="https://sambalsore-demo.id/" />
  <meta property="og:image" content="https://sambalsore-demo.id/assets/images/01-hero-meja-sore.webp" />
```

KODE PENGGANTI:
```html
<meta property="og:type" content="website" />
  <meta property="og:locale" content="id_ID" />
  <meta property="og:locale:alternate" content="en_US" />
  <meta property="og:site_name" content="GANTI_DENGAN_NAMA_BRAND" />
  <meta property="og:title" content="GANTI_DENGAN_JUDUL_HALAMAN" />
  <meta property="og:description" content="GANTI_DENGAN_DESKRIPSI_SINGKAT_HALAMAN" />
  <meta property="og:url" content="https://GANTI_DENGAN_DOMAIN_FINAL/" />
  <meta property="og:image" content="https://GANTI_DENGAN_DOMAIN_FINAL/assets/images/GANTI_DENGAN_FOTO_OG.webp" />
```

#### F. Twitter / X Card
- **File aktual**: `index.html`
- **Cari dengan Ctrl+F**: `name="twitter:card"`

KODE SAAT INI:
```html
<meta name="twitter:card" content="summary_large_image" />
  <meta name="twitter:title" content="Sambal Sore — Restoran &amp; Kafe Nusantara | Beranda" />
  <meta name="twitter:description" content="Nikmati ayam panggang kecombrang, iga bakar sambal bajak, kopi gula aren, dan suasana senja hangat di Sambal Sore." />
  <meta name="twitter:image" content="https://sambalsore-demo.id/assets/images/01-hero-meja-sore.webp" />
```

KODE PENGGANTI:
```html
<meta name="twitter:card" content="summary_large_image" />
  <meta name="twitter:title" content="GANTI_DENGAN_JUDUL_HALAMAN" />
  <meta name="twitter:description" content="GANTI_DENGAN_DESKRIPSI_SINGKAT_HALAMAN" />
  <meta name="twitter:image" content="https://GANTI_DENGAN_DOMAIN_FINAL/assets/images/GANTI_DENGAN_FOTO_OG.webp" />
```

#### G. Heading Utama (H1)
- **File aktual**: `index.html`
- **Cari dengan Ctrl+F**: `<h1`

KODE SAAT INI:
```html
<h1 data-i18n="home.hero.h1">Meja sore untuk sambal ulek segar dan panggangan arang.</h1>
```

KODE PENGGANTI:
```html
<h1 data-i18n="home.hero.h1">GANTI_DENGAN_HEADING_UTAMA_HALAMAN</h1>
```
- **Catatan**: Pertahankan atribut `data-i18n="..."` dan sesuaikan teks Bahasa Indonesia & Inggris pada `assets/js/translations.js`.

#### H. Gambar & Alt Text Utama
- **File aktual**: `index.html`
- **Cari dengan Ctrl+F**: `<img `

KODE SAAT INI:
```html
<img src="assets/images/01-hero-meja-sore.webp" alt="Meja makan Sambal Sore dengan ayam panggang, iga bakar, nasi liwet periuk, dan cobek sambal segar" fetchpriority="high" />
```

KODE PENGGANTI:
```html
<img src="assets/images/01-hero-meja-sore.webp" alt="GANTI_DENGAN_DESKRIPSI_FOTO_SESUAI_BISNIS" fetchpriority="high" />
```
- **Catatan**: Pertahankan `src`, `loading`, dan `fetchpriority` kecuali jika Anda mengganti nama file gambar.

#### I. Favicon
- **File aktual**: `index.html`
- **Cari dengan Ctrl+F**: `rel="icon"`

KODE SAAT INI:
```html
<link rel="icon" type="image/svg+xml" href="favicon.svg" />
```

KODE PENGGANTI:
```html
<link rel="icon" type="image/svg+xml" href="favicon.svg" />
```

---

### Halaman: 02. Tentang Restoran (`pages/tentang.html`)

#### A. Title Tag
- **File aktual**: `pages/tentang.html`
- **Cari dengan Ctrl+F**: `<title>`

KODE SAAT INI:
```html
<title>Tentang Restoran — Sambal Sore</title>
```

KODE PENGGANTI:
```html
<title>GANTI_DENGAN_JUDUL_HALAMAN_UNIK — GANTI_DENGAN_NAMA_BRAND</title>
```
- **Yang diubah**: Hanya teks di antara `<title>` dan `</title>`. Perbarui juga `page.*.title` di `assets/js/translations.js` agar ikut berubah saat mode `ID / EN` ditekan.
- **Pemeriksaan**: Buka halaman di browser dan pastikan judul tab unik dan sesuai isi halaman.

#### B. Meta Description
- **File aktual**: `pages/tentang.html`
- **Cari dengan Ctrl+F**: `name="description"`

KODE SAAT INI:
```html
<meta name="description" content="Kenali cerita brand Sambal Sore, filosofi sambal cobek segar, pemilihan bahan lokal, dan pengalaman bersantap kami." />
```

KODE PENGGANTI:
```html
<meta name="description" content="GANTI_DENGAN_DESKRIPSI_UNIK_HALAMAN_120_HINGGA_155_KARAKTER" />
```
- **Yang diubah**: Hanya nilai `content="..."`. Perbarui juga `page.*.desc` di `assets/js/translations.js`.
- **Pemeriksaan**: View Page Source dan pastikan tag muncul satu kali tanpa terpotong.

#### C. Canonical URL
- **File aktual**: `pages/tentang.html`
- **Cari dengan Ctrl+F**: `rel="canonical"`

KODE SAAT INI:
```html
<link rel="canonical" href="https://sambalsore-demo.id/pages/tentang.html" />
```

KODE PENGGANTI:
```html
<link rel="canonical" href="https://GANTI_DENGAN_DOMAIN_FINAL/pages/tentang.html" />
```
- **Yang diubah**: Ganti domain demo `https://sambalsore-demo.id` dengan domain final HTTPS milik Anda.

#### D. Meta Robots
- **File aktual**: `pages/tentang.html`
- **Cari dengan Ctrl+F**: `name="robots"`

KODE SAAT INI:
```html
<meta name="robots" content="index, follow" />
```

KODE PENGGANTI:
```html
<meta name="robots" content="index, follow" />
```

#### E. Open Graph
- **File aktual**: `pages/tentang.html`
- **Cari dengan Ctrl+F**: `property="og:type"`

KODE SAAT INI:
```html
<meta property="og:type" content="website" />
  <meta property="og:locale" content="id_ID" />
  <meta property="og:locale:alternate" content="en_US" />
  <meta property="og:site_name" content="Sambal Sore" />
  <meta property="og:title" content="Tentang Restoran — Sambal Sore" />
  <meta property="og:description" content="Kenali cerita brand Sambal Sore, filosofi sambal cobek segar, pemilihan bahan lokal, dan pengalaman bersantap kami." />
  <meta property="og:url" content="https://sambalsore-demo.id/pages/tentang.html" />
  <meta property="og:image" content="https://sambalsore-demo.id/assets/images/08-trio-sambal-cobek.webp" />
```

KODE PENGGANTI:
```html
<meta property="og:type" content="website" />
  <meta property="og:locale" content="id_ID" />
  <meta property="og:locale:alternate" content="en_US" />
  <meta property="og:site_name" content="GANTI_DENGAN_NAMA_BRAND" />
  <meta property="og:title" content="GANTI_DENGAN_JUDUL_HALAMAN" />
  <meta property="og:description" content="GANTI_DENGAN_DESKRIPSI_SINGKAT_HALAMAN" />
  <meta property="og:url" content="https://GANTI_DENGAN_DOMAIN_FINAL/pages/tentang.html" />
  <meta property="og:image" content="https://GANTI_DENGAN_DOMAIN_FINAL/assets/images/GANTI_DENGAN_FOTO_OG.webp" />
```

#### F. Twitter / X Card
- **File aktual**: `pages/tentang.html`
- **Cari dengan Ctrl+F**: `name="twitter:card"`

KODE SAAT INI:
```html
<meta name="twitter:card" content="summary_large_image" />
  <meta name="twitter:title" content="Tentang Restoran — Sambal Sore" />
  <meta name="twitter:description" content="Kenali cerita brand Sambal Sore, filosofi sambal cobek segar, pemilihan bahan lokal, dan pengalaman bersantap kami." />
  <meta name="twitter:image" content="https://sambalsore-demo.id/assets/images/08-trio-sambal-cobek.webp" />
```

KODE PENGGANTI:
```html
<meta name="twitter:card" content="summary_large_image" />
  <meta name="twitter:title" content="GANTI_DENGAN_JUDUL_HALAMAN" />
  <meta name="twitter:description" content="GANTI_DENGAN_DESKRIPSI_SINGKAT_HALAMAN" />
  <meta name="twitter:image" content="https://GANTI_DENGAN_DOMAIN_FINAL/assets/images/GANTI_DENGAN_FOTO_OG.webp" />
```

#### G. Heading Utama (H1)
- **File aktual**: `pages/tentang.html`
- **Cari dengan Ctrl+F**: `<h1`

KODE SAAT INI:
```html
<h1 data-i18n="about.h1">Cerita di balik hangatnya dapur dan meja sore kami.</h1>
```

KODE PENGGANTI:
```html
<h1 data-i18n="about.h1">GANTI_DENGAN_HEADING_UTAMA_HALAMAN</h1>
```
- **Catatan**: Pertahankan atribut `data-i18n="..."` dan sesuaikan teks Bahasa Indonesia & Inggris pada `assets/js/translations.js`.

#### H. Gambar & Alt Text Utama
- **File aktual**: `pages/tentang.html`
- **Cari dengan Ctrl+F**: `<img `

KODE SAAT INI:
```html
<img src="../assets/images/08-trio-sambal-cobek.webp" alt="Tiga cobek batu vulkanik berisi sambal bawang, sambal ijo, dan sambal terasi segar" loading="lazy" />
```

KODE PENGGANTI:
```html
<img src="../assets/images/08-trio-sambal-cobek.webp" alt="GANTI_DENGAN_DESKRIPSI_FOTO_SESUAI_BISNIS" loading="lazy" />
```
- **Catatan**: Pertahankan `src`, `loading`, dan `fetchpriority` kecuali jika Anda mengganti nama file gambar.

#### I. Favicon
- **File aktual**: `pages/tentang.html`
- **Cari dengan Ctrl+F**: `rel="icon"`

KODE SAAT INI:
```html
<link rel="icon" type="image/svg+xml" href="../favicon.svg" />
```

KODE PENGGANTI:
```html
<link rel="icon" type="image/svg+xml" href="../favicon.svg" />
```

---

### Halaman: 03. Menu Makanan (`pages/menu-makanan.html`)

#### A. Title Tag
- **File aktual**: `pages/menu-makanan.html`
- **Cari dengan Ctrl+F**: `<title>`

KODE SAAT INI:
```html
<title>Menu Makanan — Sambal Sore</title>
```

KODE PENGGANTI:
```html
<title>GANTI_DENGAN_JUDUL_HALAMAN_UNIK — GANTI_DENGAN_NAMA_BRAND</title>
```
- **Yang diubah**: Hanya teks di antara `<title>` dan `</title>`. Perbarui juga `page.*.title` di `assets/js/translations.js` agar ikut berubah saat mode `ID / EN` ditekan.
- **Pemeriksaan**: Buka halaman di browser dan pastikan judul tab unik dan sesuai isi halaman.

#### B. Meta Description
- **File aktual**: `pages/menu-makanan.html`
- **Cari dengan Ctrl+F**: `name="description"`

KODE SAAT INI:
```html
<meta name="description" content="Katalog lengkap makanan Sambal Sore dengan filter kategori, deskripsi, harga, label favorit, dan informasi alergen." />
```

KODE PENGGANTI:
```html
<meta name="description" content="GANTI_DENGAN_DESKRIPSI_UNIK_HALAMAN_120_HINGGA_155_KARAKTER" />
```
- **Yang diubah**: Hanya nilai `content="..."`. Perbarui juga `page.*.desc` di `assets/js/translations.js`.
- **Pemeriksaan**: View Page Source dan pastikan tag muncul satu kali tanpa terpotong.

#### C. Canonical URL
- **File aktual**: `pages/menu-makanan.html`
- **Cari dengan Ctrl+F**: `rel="canonical"`

KODE SAAT INI:
```html
<link rel="canonical" href="https://sambalsore-demo.id/pages/menu-makanan.html" />
```

KODE PENGGANTI:
```html
<link rel="canonical" href="https://GANTI_DENGAN_DOMAIN_FINAL/pages/menu-makanan.html" />
```
- **Yang diubah**: Ganti domain demo `https://sambalsore-demo.id` dengan domain final HTTPS milik Anda.

#### D. Meta Robots
- **File aktual**: `pages/menu-makanan.html`
- **Cari dengan Ctrl+F**: `name="robots"`

KODE SAAT INI:
```html
<meta name="robots" content="index, follow" />
```

KODE PENGGANTI:
```html
<meta name="robots" content="index, follow" />
```

#### E. Open Graph
- **File aktual**: `pages/menu-makanan.html`
- **Cari dengan Ctrl+F**: `property="og:type"`

KODE SAAT INI:
```html
<meta property="og:type" content="website" />
  <meta property="og:locale" content="id_ID" />
  <meta property="og:locale:alternate" content="en_US" />
  <meta property="og:site_name" content="Sambal Sore" />
  <meta property="og:title" content="Menu Makanan — Sambal Sore" />
  <meta property="og:description" content="Katalog lengkap makanan Sambal Sore dengan filter kategori, deskripsi, harga, label favorit, dan informasi alergen." />
  <meta property="og:url" content="https://sambalsore-demo.id/pages/menu-makanan.html" />
  <meta property="og:image" content="https://sambalsore-demo.id/assets/images/02-ayam-panggang-kecombrang.webp" />
```

KODE PENGGANTI:
```html
<meta property="og:type" content="website" />
  <meta property="og:locale" content="id_ID" />
  <meta property="og:locale:alternate" content="en_US" />
  <meta property="og:site_name" content="GANTI_DENGAN_NAMA_BRAND" />
  <meta property="og:title" content="GANTI_DENGAN_JUDUL_HALAMAN" />
  <meta property="og:description" content="GANTI_DENGAN_DESKRIPSI_SINGKAT_HALAMAN" />
  <meta property="og:url" content="https://GANTI_DENGAN_DOMAIN_FINAL/pages/menu-makanan.html" />
  <meta property="og:image" content="https://GANTI_DENGAN_DOMAIN_FINAL/assets/images/GANTI_DENGAN_FOTO_OG.webp" />
```

#### F. Twitter / X Card
- **File aktual**: `pages/menu-makanan.html`
- **Cari dengan Ctrl+F**: `name="twitter:card"`

KODE SAAT INI:
```html
<meta name="twitter:card" content="summary_large_image" />
  <meta name="twitter:title" content="Menu Makanan — Sambal Sore" />
  <meta name="twitter:description" content="Katalog lengkap makanan Sambal Sore dengan filter kategori, deskripsi, harga, label favorit, dan informasi alergen." />
  <meta name="twitter:image" content="https://sambalsore-demo.id/assets/images/02-ayam-panggang-kecombrang.webp" />
```

KODE PENGGANTI:
```html
<meta name="twitter:card" content="summary_large_image" />
  <meta name="twitter:title" content="GANTI_DENGAN_JUDUL_HALAMAN" />
  <meta name="twitter:description" content="GANTI_DENGAN_DESKRIPSI_SINGKAT_HALAMAN" />
  <meta name="twitter:image" content="https://GANTI_DENGAN_DOMAIN_FINAL/assets/images/GANTI_DENGAN_FOTO_OG.webp" />
```

#### G. Heading Utama (H1)
- **File aktual**: `pages/menu-makanan.html`
- **Cari dengan Ctrl+F**: `<h1`

KODE SAAT INI:
```html
<h1 data-i18n="food.h1">Daftar hidangan utama, bakaran arang, dan sambal cobek.</h1>
```

KODE PENGGANTI:
```html
<h1 data-i18n="food.h1">GANTI_DENGAN_HEADING_UTAMA_HALAMAN</h1>
```
- **Catatan**: Pertahankan atribut `data-i18n="..."` dan sesuaikan teks Bahasa Indonesia & Inggris pada `assets/js/translations.js`.

#### H. Gambar & Alt Text Utama
- **File aktual**: `pages/menu-makanan.html`
- **Cari dengan Ctrl+F**: `<img `

KODE SAAT INI:
```html
<img src="../assets/images/02-ayam-panggang-kecombrang.webp" alt="Ayam Panggang Kecombrang — Sambal Sore" loading="lazy" />
```

KODE PENGGANTI:
```html
<img src="../assets/images/02-ayam-panggang-kecombrang.webp" alt="GANTI_DENGAN_DESKRIPSI_FOTO_SESUAI_BISNIS" loading="lazy" />
```
- **Catatan**: Pertahankan `src`, `loading`, dan `fetchpriority` kecuali jika Anda mengganti nama file gambar.

#### I. Favicon
- **File aktual**: `pages/menu-makanan.html`
- **Cari dengan Ctrl+F**: `rel="icon"`

KODE SAAT INI:
```html
<link rel="icon" type="image/svg+xml" href="../favicon.svg" />
```

KODE PENGGANTI:
```html
<link rel="icon" type="image/svg+xml" href="../favicon.svg" />
```

---

### Halaman: 04. Detail Menu (`pages/detail-menu.html`)

#### A. Title Tag
- **File aktual**: `pages/detail-menu.html`
- **Cari dengan Ctrl+F**: `<title>`

KODE SAAT INI:
```html
<title>Detail Menu — Sambal Sore</title>
```

KODE PENGGANTI:
```html
<title>GANTI_DENGAN_JUDUL_HALAMAN_UNIK — GANTI_DENGAN_NAMA_BRAND</title>
```
- **Yang diubah**: Hanya teks di antara `<title>` dan `</title>`. Perbarui juga `page.*.title` di `assets/js/translations.js` agar ikut berubah saat mode `ID / EN` ditekan.
- **Pemeriksaan**: Buka halaman di browser dan pastikan judul tab unik dan sesuai isi halaman.

#### B. Meta Description
- **File aktual**: `pages/detail-menu.html`
- **Cari dengan Ctrl+F**: `name="description"`

KODE SAAT INI:
```html
<meta name="description" content="Informasi mendalam tentang hidangan unggulan Sambal Sore: komposisi, porsi, tingkat kepedasan, tambahan, dan rekomendasi pasangan." />
```

KODE PENGGANTI:
```html
<meta name="description" content="GANTI_DENGAN_DESKRIPSI_UNIK_HALAMAN_120_HINGGA_155_KARAKTER" />
```
- **Yang diubah**: Hanya nilai `content="..."`. Perbarui juga `page.*.desc` di `assets/js/translations.js`.
- **Pemeriksaan**: View Page Source dan pastikan tag muncul satu kali tanpa terpotong.

#### C. Canonical URL
- **File aktual**: `pages/detail-menu.html`
- **Cari dengan Ctrl+F**: `rel="canonical"`

KODE SAAT INI:
```html
<link rel="canonical" href="https://sambalsore-demo.id/pages/detail-menu.html" />
```

KODE PENGGANTI:
```html
<link rel="canonical" href="https://GANTI_DENGAN_DOMAIN_FINAL/pages/detail-menu.html" />
```
- **Yang diubah**: Ganti domain demo `https://sambalsore-demo.id` dengan domain final HTTPS milik Anda.

#### D. Meta Robots
- **File aktual**: `pages/detail-menu.html`
- **Cari dengan Ctrl+F**: `name="robots"`

KODE SAAT INI:
```html
<meta name="robots" content="index, follow" />
```

KODE PENGGANTI:
```html
<meta name="robots" content="index, follow" />
```

#### E. Open Graph
- **File aktual**: `pages/detail-menu.html`
- **Cari dengan Ctrl+F**: `property="og:type"`

KODE SAAT INI:
```html
<meta property="og:type" content="website" />
  <meta property="og:locale" content="id_ID" />
  <meta property="og:locale:alternate" content="en_US" />
  <meta property="og:site_name" content="Sambal Sore" />
  <meta property="og:title" content="Detail Menu — Sambal Sore" />
  <meta property="og:description" content="Informasi mendalam tentang hidangan unggulan Sambal Sore: komposisi, porsi, tingkat kepedasan, tambahan, dan rekomendasi pasangan." />
  <meta property="og:url" content="https://sambalsore-demo.id/pages/detail-menu.html" />
  <meta property="og:image" content="https://sambalsore-demo.id/assets/images/02-ayam-panggang-kecombrang.webp" />
```

KODE PENGGANTI:
```html
<meta property="og:type" content="website" />
  <meta property="og:locale" content="id_ID" />
  <meta property="og:locale:alternate" content="en_US" />
  <meta property="og:site_name" content="GANTI_DENGAN_NAMA_BRAND" />
  <meta property="og:title" content="GANTI_DENGAN_JUDUL_HALAMAN" />
  <meta property="og:description" content="GANTI_DENGAN_DESKRIPSI_SINGKAT_HALAMAN" />
  <meta property="og:url" content="https://GANTI_DENGAN_DOMAIN_FINAL/pages/detail-menu.html" />
  <meta property="og:image" content="https://GANTI_DENGAN_DOMAIN_FINAL/assets/images/GANTI_DENGAN_FOTO_OG.webp" />
```

#### F. Twitter / X Card
- **File aktual**: `pages/detail-menu.html`
- **Cari dengan Ctrl+F**: `name="twitter:card"`

KODE SAAT INI:
```html
<meta name="twitter:card" content="summary_large_image" />
  <meta name="twitter:title" content="Detail Menu — Sambal Sore" />
  <meta name="twitter:description" content="Informasi mendalam tentang hidangan unggulan Sambal Sore: komposisi, porsi, tingkat kepedasan, tambahan, dan rekomendasi pasangan." />
  <meta name="twitter:image" content="https://sambalsore-demo.id/assets/images/02-ayam-panggang-kecombrang.webp" />
```

KODE PENGGANTI:
```html
<meta name="twitter:card" content="summary_large_image" />
  <meta name="twitter:title" content="GANTI_DENGAN_JUDUL_HALAMAN" />
  <meta name="twitter:description" content="GANTI_DENGAN_DESKRIPSI_SINGKAT_HALAMAN" />
  <meta name="twitter:image" content="https://GANTI_DENGAN_DOMAIN_FINAL/assets/images/GANTI_DENGAN_FOTO_OG.webp" />
```

#### G. Heading Utama (H1)
- **File aktual**: `pages/detail-menu.html`
- **Cari dengan Ctrl+F**: `<h1`

KODE SAAT INI:
```html
<h1 data-i18n="detail.h1">Lembar detail komposisi, porsi, dan tingkat kepedasan.</h1>
```

KODE PENGGANTI:
```html
<h1 data-i18n="detail.h1">GANTI_DENGAN_HEADING_UTAMA_HALAMAN</h1>
```
- **Catatan**: Pertahankan atribut `data-i18n="..."` dan sesuaikan teks Bahasa Indonesia & Inggris pada `assets/js/translations.js`.

#### H. Gambar & Alt Text Utama
- **File aktual**: `pages/detail-menu.html`
- **Cari dengan Ctrl+F**: `<img `

KODE SAAT INI:
```html
<img id="detail-img" src="../assets/images/02-ayam-panggang-kecombrang.webp" alt="Ayam Panggang Kecombrang" />
```

KODE PENGGANTI:
```html
<img id="detail-img" src="../assets/images/02-ayam-panggang-kecombrang.webp" alt="GANTI_DENGAN_DESKRIPSI_FOTO_SESUAI_BISNIS" />
```
- **Catatan**: Pertahankan `src`, `loading`, dan `fetchpriority` kecuali jika Anda mengganti nama file gambar.

#### I. Favicon
- **File aktual**: `pages/detail-menu.html`
- **Cari dengan Ctrl+F**: `rel="icon"`

KODE SAAT INI:
```html
<link rel="icon" type="image/svg+xml" href="../favicon.svg" />
```

KODE PENGGANTI:
```html
<link rel="icon" type="image/svg+xml" href="../favicon.svg" />
```

---

### Halaman: 05. Menu Minuman (`pages/menu-minuman.html`)

#### A. Title Tag
- **File aktual**: `pages/menu-minuman.html`
- **Cari dengan Ctrl+F**: `<title>`

KODE SAAT INI:
```html
<title>Menu Minuman — Sambal Sore</title>
```

KODE PENGGANTI:
```html
<title>GANTI_DENGAN_JUDUL_HALAMAN_UNIK — GANTI_DENGAN_NAMA_BRAND</title>
```
- **Yang diubah**: Hanya teks di antara `<title>` dan `</title>`. Perbarui juga `page.*.title` di `assets/js/translations.js` agar ikut berubah saat mode `ID / EN` ditekan.
- **Pemeriksaan**: Buka halaman di browser dan pastikan judul tab unik dan sesuai isi halaman.

#### B. Meta Description
- **File aktual**: `pages/menu-minuman.html`
- **Cari dengan Ctrl+F**: `name="description"`

KODE SAAT INI:
```html
<meta name="description" content="Pilihan kopi gula aren, minuman segar jeruk kunci serai, dan wedang rempah hangat dengan opsi ukuran serta panas/dingin." />
```

KODE PENGGANTI:
```html
<meta name="description" content="GANTI_DENGAN_DESKRIPSI_UNIK_HALAMAN_120_HINGGA_155_KARAKTER" />
```
- **Yang diubah**: Hanya nilai `content="..."`. Perbarui juga `page.*.desc` di `assets/js/translations.js`.
- **Pemeriksaan**: View Page Source dan pastikan tag muncul satu kali tanpa terpotong.

#### C. Canonical URL
- **File aktual**: `pages/menu-minuman.html`
- **Cari dengan Ctrl+F**: `rel="canonical"`

KODE SAAT INI:
```html
<link rel="canonical" href="https://sambalsore-demo.id/pages/menu-minuman.html" />
```

KODE PENGGANTI:
```html
<link rel="canonical" href="https://GANTI_DENGAN_DOMAIN_FINAL/pages/menu-minuman.html" />
```
- **Yang diubah**: Ganti domain demo `https://sambalsore-demo.id` dengan domain final HTTPS milik Anda.

#### D. Meta Robots
- **File aktual**: `pages/menu-minuman.html`
- **Cari dengan Ctrl+F**: `name="robots"`

KODE SAAT INI:
```html
<meta name="robots" content="index, follow" />
```

KODE PENGGANTI:
```html
<meta name="robots" content="index, follow" />
```

#### E. Open Graph
- **File aktual**: `pages/menu-minuman.html`
- **Cari dengan Ctrl+F**: `property="og:type"`

KODE SAAT INI:
```html
<meta property="og:type" content="website" />
  <meta property="og:locale" content="id_ID" />
  <meta property="og:locale:alternate" content="en_US" />
  <meta property="og:site_name" content="Sambal Sore" />
  <meta property="og:title" content="Menu Minuman — Sambal Sore" />
  <meta property="og:description" content="Pilihan kopi gula aren, minuman segar jeruk kunci serai, dan wedang rempah hangat dengan opsi ukuran serta panas/dingin." />
  <meta property="og:url" content="https://sambalsore-demo.id/pages/menu-minuman.html" />
  <meta property="og:image" content="https://sambalsore-demo.id/assets/images/10-es-kopi-gula-aren.webp" />
```

KODE PENGGANTI:
```html
<meta property="og:type" content="website" />
  <meta property="og:locale" content="id_ID" />
  <meta property="og:locale:alternate" content="en_US" />
  <meta property="og:site_name" content="GANTI_DENGAN_NAMA_BRAND" />
  <meta property="og:title" content="GANTI_DENGAN_JUDUL_HALAMAN" />
  <meta property="og:description" content="GANTI_DENGAN_DESKRIPSI_SINGKAT_HALAMAN" />
  <meta property="og:url" content="https://GANTI_DENGAN_DOMAIN_FINAL/pages/menu-minuman.html" />
  <meta property="og:image" content="https://GANTI_DENGAN_DOMAIN_FINAL/assets/images/GANTI_DENGAN_FOTO_OG.webp" />
```

#### F. Twitter / X Card
- **File aktual**: `pages/menu-minuman.html`
- **Cari dengan Ctrl+F**: `name="twitter:card"`

KODE SAAT INI:
```html
<meta name="twitter:card" content="summary_large_image" />
  <meta name="twitter:title" content="Menu Minuman — Sambal Sore" />
  <meta name="twitter:description" content="Pilihan kopi gula aren, minuman segar jeruk kunci serai, dan wedang rempah hangat dengan opsi ukuran serta panas/dingin." />
  <meta name="twitter:image" content="https://sambalsore-demo.id/assets/images/10-es-kopi-gula-aren.webp" />
```

KODE PENGGANTI:
```html
<meta name="twitter:card" content="summary_large_image" />
  <meta name="twitter:title" content="GANTI_DENGAN_JUDUL_HALAMAN" />
  <meta name="twitter:description" content="GANTI_DENGAN_DESKRIPSI_SINGKAT_HALAMAN" />
  <meta name="twitter:image" content="https://GANTI_DENGAN_DOMAIN_FINAL/assets/images/GANTI_DENGAN_FOTO_OG.webp" />
```

#### G. Heading Utama (H1)
- **File aktual**: `pages/menu-minuman.html`
- **Cari dengan Ctrl+F**: `<h1`

KODE SAAT INI:
```html
<h1 data-i18n="drinks.h1">Kopi sore, penyegar citrus, dan seduhan rempah hangat.</h1>
```

KODE PENGGANTI:
```html
<h1 data-i18n="drinks.h1">GANTI_DENGAN_HEADING_UTAMA_HALAMAN</h1>
```
- **Catatan**: Pertahankan atribut `data-i18n="..."` dan sesuaikan teks Bahasa Indonesia & Inggris pada `assets/js/translations.js`.

#### H. Gambar & Alt Text Utama
- **File aktual**: `pages/menu-minuman.html`
- **Cari dengan Ctrl+F**: `<img `

KODE SAAT INI:
```html
<img src="../assets/images/10-es-kopi-gula-aren.webp" alt="Es Kopi Susu Gula Aren Sambal Sore" loading="lazy" />
```

KODE PENGGANTI:
```html
<img src="../assets/images/10-es-kopi-gula-aren.webp" alt="GANTI_DENGAN_DESKRIPSI_FOTO_SESUAI_BISNIS" loading="lazy" />
```
- **Catatan**: Pertahankan `src`, `loading`, dan `fetchpriority` kecuali jika Anda mengganti nama file gambar.

#### I. Favicon
- **File aktual**: `pages/menu-minuman.html`
- **Cari dengan Ctrl+F**: `rel="icon"`

KODE SAAT INI:
```html
<link rel="icon" type="image/svg+xml" href="../favicon.svg" />
```

KODE PENGGANTI:
```html
<link rel="icon" type="image/svg+xml" href="../favicon.svg" />
```

---

### Halaman: 06. Paket & Promo (`pages/paket-promo.html`)

#### A. Title Tag
- **File aktual**: `pages/paket-promo.html`
- **Cari dengan Ctrl+F**: `<title>`

KODE SAAT INI:
```html
<title>Paket &amp; Promo — Sambal Sore</title>
```

KODE PENGGANTI:
```html
<title>GANTI_DENGAN_JUDUL_HALAMAN_UNIK — GANTI_DENGAN_NAMA_BRAND</title>
```
- **Yang diubah**: Hanya teks di antara `<title>` dan `</title>`. Perbarui juga `page.*.title` di `assets/js/translations.js` agar ikut berubah saat mode `ID / EN` ditekan.
- **Pemeriksaan**: Buka halaman di browser dan pastikan judul tab unik dan sesuai isi halaman.

#### B. Meta Description
- **File aktual**: `pages/paket-promo.html`
- **Cari dengan Ctrl+F**: `name="description"`

KODE SAAT INI:
```html
<meta name="description" content="Paket makan berdua, meja keluarga, bundling sore, dan promo musiman lengkap dengan syarat serta periode berlaku." />
```

KODE PENGGANTI:
```html
<meta name="description" content="GANTI_DENGAN_DESKRIPSI_UNIK_HALAMAN_120_HINGGA_155_KARAKTER" />
```
- **Yang diubah**: Hanya nilai `content="..."`. Perbarui juga `page.*.desc` di `assets/js/translations.js`.
- **Pemeriksaan**: View Page Source dan pastikan tag muncul satu kali tanpa terpotong.

#### C. Canonical URL
- **File aktual**: `pages/paket-promo.html`
- **Cari dengan Ctrl+F**: `rel="canonical"`

KODE SAAT INI:
```html
<link rel="canonical" href="https://sambalsore-demo.id/pages/paket-promo.html" />
```

KODE PENGGANTI:
```html
<link rel="canonical" href="https://GANTI_DENGAN_DOMAIN_FINAL/pages/paket-promo.html" />
```
- **Yang diubah**: Ganti domain demo `https://sambalsore-demo.id` dengan domain final HTTPS milik Anda.

#### D. Meta Robots
- **File aktual**: `pages/paket-promo.html`
- **Cari dengan Ctrl+F**: `name="robots"`

KODE SAAT INI:
```html
<meta name="robots" content="index, follow" />
```

KODE PENGGANTI:
```html
<meta name="robots" content="index, follow" />
```

#### E. Open Graph
- **File aktual**: `pages/paket-promo.html`
- **Cari dengan Ctrl+F**: `property="og:type"`

KODE SAAT INI:
```html
<meta property="og:type" content="website" />
  <meta property="og:locale" content="id_ID" />
  <meta property="og:locale:alternate" content="en_US" />
  <meta property="og:site_name" content="Sambal Sore" />
  <meta property="og:title" content="Paket &amp; Promo — Sambal Sore" />
  <meta property="og:description" content="Paket makan berdua, meja keluarga, bundling sore, dan promo musiman lengkap dengan syarat serta periode berlaku." />
  <meta property="og:url" content="https://sambalsore-demo.id/pages/paket-promo.html" />
  <meta property="og:image" content="https://sambalsore-demo.id/assets/images/06-nasi-liwet-periuk.webp" />
```

KODE PENGGANTI:
```html
<meta property="og:type" content="website" />
  <meta property="og:locale" content="id_ID" />
  <meta property="og:locale:alternate" content="en_US" />
  <meta property="og:site_name" content="GANTI_DENGAN_NAMA_BRAND" />
  <meta property="og:title" content="GANTI_DENGAN_JUDUL_HALAMAN" />
  <meta property="og:description" content="GANTI_DENGAN_DESKRIPSI_SINGKAT_HALAMAN" />
  <meta property="og:url" content="https://GANTI_DENGAN_DOMAIN_FINAL/pages/paket-promo.html" />
  <meta property="og:image" content="https://GANTI_DENGAN_DOMAIN_FINAL/assets/images/GANTI_DENGAN_FOTO_OG.webp" />
```

#### F. Twitter / X Card
- **File aktual**: `pages/paket-promo.html`
- **Cari dengan Ctrl+F**: `name="twitter:card"`

KODE SAAT INI:
```html
<meta name="twitter:card" content="summary_large_image" />
  <meta name="twitter:title" content="Paket &amp; Promo — Sambal Sore" />
  <meta name="twitter:description" content="Paket makan berdua, meja keluarga, bundling sore, dan promo musiman lengkap dengan syarat serta periode berlaku." />
  <meta name="twitter:image" content="https://sambalsore-demo.id/assets/images/06-nasi-liwet-periuk.webp" />
```

KODE PENGGANTI:
```html
<meta name="twitter:card" content="summary_large_image" />
  <meta name="twitter:title" content="GANTI_DENGAN_JUDUL_HALAMAN" />
  <meta name="twitter:description" content="GANTI_DENGAN_DESKRIPSI_SINGKAT_HALAMAN" />
  <meta name="twitter:image" content="https://GANTI_DENGAN_DOMAIN_FINAL/assets/images/GANTI_DENGAN_FOTO_OG.webp" />
```

#### G. Heading Utama (H1)
- **File aktual**: `pages/paket-promo.html`
- **Cari dengan Ctrl+F**: `<h1`

KODE SAAT INI:
```html
<h1 data-i18n="packages.h1">Paket makan hemat untuk berdua, keluarga, dan tim.</h1>
```

KODE PENGGANTI:
```html
<h1 data-i18n="packages.h1">GANTI_DENGAN_HEADING_UTAMA_HALAMAN</h1>
```
- **Catatan**: Pertahankan atribut `data-i18n="..."` dan sesuaikan teks Bahasa Indonesia & Inggris pada `assets/js/translations.js`.

#### H. Gambar & Alt Text Utama
- **File aktual**: `pages/paket-promo.html`
- **Cari dengan Ctrl+F**: `<img `

KODE SAAT INI:
```html
<img src="../assets/images/06-nasi-liwet-periuk.webp" alt="Set Senja Berdua Nasi Liwet Periuk" loading="lazy" />
```

KODE PENGGANTI:
```html
<img src="../assets/images/06-nasi-liwet-periuk.webp" alt="GANTI_DENGAN_DESKRIPSI_FOTO_SESUAI_BISNIS" loading="lazy" />
```
- **Catatan**: Pertahankan `src`, `loading`, dan `fetchpriority` kecuali jika Anda mengganti nama file gambar.

#### I. Favicon
- **File aktual**: `pages/paket-promo.html`
- **Cari dengan Ctrl+F**: `rel="icon"`

KODE SAAT INI:
```html
<link rel="icon" type="image/svg+xml" href="../favicon.svg" />
```

KODE PENGGANTI:
```html
<link rel="icon" type="image/svg+xml" href="../favicon.svg" />
```

---

### Halaman: 07. Suasana & Area (`pages/suasana-area.html`)

#### A. Title Tag
- **File aktual**: `pages/suasana-area.html`
- **Cari dengan Ctrl+F**: `<title>`

KODE SAAT INI:
```html
<title>Suasana &amp; Area — Sambal Sore</title>
```

KODE PENGGANTI:
```html
<title>GANTI_DENGAN_JUDUL_HALAMAN_UNIK — GANTI_DENGAN_NAMA_BRAND</title>
```
- **Yang diubah**: Hanya teks di antara `<title>` dan `</title>`. Perbarui juga `page.*.title` di `assets/js/translations.js` agar ikut berubah saat mode `ID / EN` ditekan.
- **Pemeriksaan**: Buka halaman di browser dan pastikan judul tab unik dan sesuai isi halaman.

#### B. Meta Description
- **File aktual**: `pages/suasana-area.html`
- **Cari dengan Ctrl+F**: `name="description"`

KODE SAAT INI:
```html
<meta name="description" content="Jelajahi area makan indoor, teras taman outdoor, meja privat, kapasitas, dan galeri contact-sheet 14 foto Sambal Sore." />
```

KODE PENGGANTI:
```html
<meta name="description" content="GANTI_DENGAN_DESKRIPSI_UNIK_HALAMAN_120_HINGGA_155_KARAKTER" />
```
- **Yang diubah**: Hanya nilai `content="..."`. Perbarui juga `page.*.desc` di `assets/js/translations.js`.
- **Pemeriksaan**: View Page Source dan pastikan tag muncul satu kali tanpa terpotong.

#### C. Canonical URL
- **File aktual**: `pages/suasana-area.html`
- **Cari dengan Ctrl+F**: `rel="canonical"`

KODE SAAT INI:
```html
<link rel="canonical" href="https://sambalsore-demo.id/pages/suasana-area.html" />
```

KODE PENGGANTI:
```html
<link rel="canonical" href="https://GANTI_DENGAN_DOMAIN_FINAL/pages/suasana-area.html" />
```
- **Yang diubah**: Ganti domain demo `https://sambalsore-demo.id` dengan domain final HTTPS milik Anda.

#### D. Meta Robots
- **File aktual**: `pages/suasana-area.html`
- **Cari dengan Ctrl+F**: `name="robots"`

KODE SAAT INI:
```html
<meta name="robots" content="index, follow" />
```

KODE PENGGANTI:
```html
<meta name="robots" content="index, follow" />
```

#### E. Open Graph
- **File aktual**: `pages/suasana-area.html`
- **Cari dengan Ctrl+F**: `property="og:type"`

KODE SAAT INI:
```html
<meta property="og:type" content="website" />
  <meta property="og:locale" content="id_ID" />
  <meta property="og:locale:alternate" content="en_US" />
  <meta property="og:site_name" content="Sambal Sore" />
  <meta property="og:title" content="Suasana &amp; Area — Sambal Sore" />
  <meta property="og:description" content="Jelajahi area makan indoor, teras taman outdoor, meja privat, kapasitas, dan galeri contact-sheet 14 foto Sambal Sore." />
  <meta property="og:url" content="https://sambalsore-demo.id/pages/suasana-area.html" />
  <meta property="og:image" content="https://sambalsore-demo.id/assets/images/14-teras-outdoor-sore.webp" />
```

KODE PENGGANTI:
```html
<meta property="og:type" content="website" />
  <meta property="og:locale" content="id_ID" />
  <meta property="og:locale:alternate" content="en_US" />
  <meta property="og:site_name" content="GANTI_DENGAN_NAMA_BRAND" />
  <meta property="og:title" content="GANTI_DENGAN_JUDUL_HALAMAN" />
  <meta property="og:description" content="GANTI_DENGAN_DESKRIPSI_SINGKAT_HALAMAN" />
  <meta property="og:url" content="https://GANTI_DENGAN_DOMAIN_FINAL/pages/suasana-area.html" />
  <meta property="og:image" content="https://GANTI_DENGAN_DOMAIN_FINAL/assets/images/GANTI_DENGAN_FOTO_OG.webp" />
```

#### F. Twitter / X Card
- **File aktual**: `pages/suasana-area.html`
- **Cari dengan Ctrl+F**: `name="twitter:card"`

KODE SAAT INI:
```html
<meta name="twitter:card" content="summary_large_image" />
  <meta name="twitter:title" content="Suasana &amp; Area — Sambal Sore" />
  <meta name="twitter:description" content="Jelajahi area makan indoor, teras taman outdoor, meja privat, kapasitas, dan galeri contact-sheet 14 foto Sambal Sore." />
  <meta name="twitter:image" content="https://sambalsore-demo.id/assets/images/14-teras-outdoor-sore.webp" />
```

KODE PENGGANTI:
```html
<meta name="twitter:card" content="summary_large_image" />
  <meta name="twitter:title" content="GANTI_DENGAN_JUDUL_HALAMAN" />
  <meta name="twitter:description" content="GANTI_DENGAN_DESKRIPSI_SINGKAT_HALAMAN" />
  <meta name="twitter:image" content="https://GANTI_DENGAN_DOMAIN_FINAL/assets/images/GANTI_DENGAN_FOTO_OG.webp" />
```

#### G. Heading Utama (H1)
- **File aktual**: `pages/suasana-area.html`
- **Cari dengan Ctrl+F**: `<h1`

KODE SAAT INI:
```html
<h1 data-i18n="atmo.h1">Tiga area bersantap dengan karakter cahaya dan kapasitas berbeda.</h1>
```

KODE PENGGANTI:
```html
<h1 data-i18n="atmo.h1">GANTI_DENGAN_HEADING_UTAMA_HALAMAN</h1>
```
- **Catatan**: Pertahankan atribut `data-i18n="..."` dan sesuaikan teks Bahasa Indonesia & Inggris pada `assets/js/translations.js`.

#### H. Gambar & Alt Text Utama
- **File aktual**: `pages/suasana-area.html`
- **Cari dengan Ctrl+F**: `<img `

KODE SAAT INI:
```html
<img src="../assets/images/13-ruang-makan-indoor.webp" alt="Ruang makan indoor Sambal Sore" loading="lazy" />
```

KODE PENGGANTI:
```html
<img src="../assets/images/13-ruang-makan-indoor.webp" alt="GANTI_DENGAN_DESKRIPSI_FOTO_SESUAI_BISNIS" loading="lazy" />
```
- **Catatan**: Pertahankan `src`, `loading`, dan `fetchpriority` kecuali jika Anda mengganti nama file gambar.

#### I. Favicon
- **File aktual**: `pages/suasana-area.html`
- **Cari dengan Ctrl+F**: `rel="icon"`

KODE SAAT INI:
```html
<link rel="icon" type="image/svg+xml" href="../favicon.svg" />
```

KODE PENGGANTI:
```html
<link rel="icon" type="image/svg+xml" href="../favicon.svg" />
```

---

### Halaman: 08. Fasilitas Restoran (`pages/fasilitas.html`)

#### A. Title Tag
- **File aktual**: `pages/fasilitas.html`
- **Cari dengan Ctrl+F**: `<title>`

KODE SAAT INI:
```html
<title>Fasilitas Restoran — Sambal Sore</title>
```

KODE PENGGANTI:
```html
<title>GANTI_DENGAN_JUDUL_HALAMAN_UNIK — GANTI_DENGAN_NAMA_BRAND</title>
```
- **Yang diubah**: Hanya teks di antara `<title>` dan `</title>`. Perbarui juga `page.*.title` di `assets/js/translations.js` agar ikut berubah saat mode `ID / EN` ditekan.
- **Pemeriksaan**: Buka halaman di browser dan pastikan judul tab unik dan sesuai isi halaman.

#### B. Meta Description
- **File aktual**: `pages/fasilitas.html`
- **Cari dengan Ctrl+F**: `name="description"`

KODE SAAT INI:
```html
<meta name="description" content="Informasi fasilitas Sambal Sore: Wi-Fi, parkir, ruang keluarga, aksesibilitas kursi roda, metode pembayaran, dan mushola." />
```

KODE PENGGANTI:
```html
<meta name="description" content="GANTI_DENGAN_DESKRIPSI_UNIK_HALAMAN_120_HINGGA_155_KARAKTER" />
```
- **Yang diubah**: Hanya nilai `content="..."`. Perbarui juga `page.*.desc` di `assets/js/translations.js`.
- **Pemeriksaan**: View Page Source dan pastikan tag muncul satu kali tanpa terpotong.

#### C. Canonical URL
- **File aktual**: `pages/fasilitas.html`
- **Cari dengan Ctrl+F**: `rel="canonical"`

KODE SAAT INI:
```html
<link rel="canonical" href="https://sambalsore-demo.id/pages/fasilitas.html" />
```

KODE PENGGANTI:
```html
<link rel="canonical" href="https://GANTI_DENGAN_DOMAIN_FINAL/pages/fasilitas.html" />
```
- **Yang diubah**: Ganti domain demo `https://sambalsore-demo.id` dengan domain final HTTPS milik Anda.

#### D. Meta Robots
- **File aktual**: `pages/fasilitas.html`
- **Cari dengan Ctrl+F**: `name="robots"`

KODE SAAT INI:
```html
<meta name="robots" content="index, follow" />
```

KODE PENGGANTI:
```html
<meta name="robots" content="index, follow" />
```

#### E. Open Graph
- **File aktual**: `pages/fasilitas.html`
- **Cari dengan Ctrl+F**: `property="og:type"`

KODE SAAT INI:
```html
<meta property="og:type" content="website" />
  <meta property="og:locale" content="id_ID" />
  <meta property="og:locale:alternate" content="en_US" />
  <meta property="og:site_name" content="Sambal Sore" />
  <meta property="og:title" content="Fasilitas Restoran — Sambal Sore" />
  <meta property="og:description" content="Informasi fasilitas Sambal Sore: Wi-Fi, parkir, ruang keluarga, aksesibilitas kursi roda, metode pembayaran, dan mushola." />
  <meta property="og:url" content="https://sambalsore-demo.id/pages/fasilitas.html" />
  <meta property="og:image" content="https://sambalsore-demo.id/assets/images/13-ruang-makan-indoor.webp" />
```

KODE PENGGANTI:
```html
<meta property="og:type" content="website" />
  <meta property="og:locale" content="id_ID" />
  <meta property="og:locale:alternate" content="en_US" />
  <meta property="og:site_name" content="GANTI_DENGAN_NAMA_BRAND" />
  <meta property="og:title" content="GANTI_DENGAN_JUDUL_HALAMAN" />
  <meta property="og:description" content="GANTI_DENGAN_DESKRIPSI_SINGKAT_HALAMAN" />
  <meta property="og:url" content="https://GANTI_DENGAN_DOMAIN_FINAL/pages/fasilitas.html" />
  <meta property="og:image" content="https://GANTI_DENGAN_DOMAIN_FINAL/assets/images/GANTI_DENGAN_FOTO_OG.webp" />
```

#### F. Twitter / X Card
- **File aktual**: `pages/fasilitas.html`
- **Cari dengan Ctrl+F**: `name="twitter:card"`

KODE SAAT INI:
```html
<meta name="twitter:card" content="summary_large_image" />
  <meta name="twitter:title" content="Fasilitas Restoran — Sambal Sore" />
  <meta name="twitter:description" content="Informasi fasilitas Sambal Sore: Wi-Fi, parkir, ruang keluarga, aksesibilitas kursi roda, metode pembayaran, dan mushola." />
  <meta name="twitter:image" content="https://sambalsore-demo.id/assets/images/13-ruang-makan-indoor.webp" />
```

KODE PENGGANTI:
```html
<meta name="twitter:card" content="summary_large_image" />
  <meta name="twitter:title" content="GANTI_DENGAN_JUDUL_HALAMAN" />
  <meta name="twitter:description" content="GANTI_DENGAN_DESKRIPSI_SINGKAT_HALAMAN" />
  <meta name="twitter:image" content="https://GANTI_DENGAN_DOMAIN_FINAL/assets/images/GANTI_DENGAN_FOTO_OG.webp" />
```

#### G. Heading Utama (H1)
- **File aktual**: `pages/fasilitas.html`
- **Cari dengan Ctrl+F**: `<h1`

KODE SAAT INI:
```html
<h1 data-i18n="fac.h1">Fasilitas pendukung untuk makan siang cepat maupun sore panjang.</h1>
```

KODE PENGGANTI:
```html
<h1 data-i18n="fac.h1">GANTI_DENGAN_HEADING_UTAMA_HALAMAN</h1>
```
- **Catatan**: Pertahankan atribut `data-i18n="..."` dan sesuaikan teks Bahasa Indonesia & Inggris pada `assets/js/translations.js`.

#### H. Gambar & Alt Text Utama
- **File aktual**: `pages/fasilitas.html`
- **Cari dengan Ctrl+F**: `<img `

KODE SAAT INI:
```html
<img src="../assets/images/13-ruang-makan-indoor.webp" alt="Interior ruang makan Sambal Sore yang luas dan aksesibel" loading="lazy" />
```

KODE PENGGANTI:
```html
<img src="../assets/images/13-ruang-makan-indoor.webp" alt="GANTI_DENGAN_DESKRIPSI_FOTO_SESUAI_BISNIS" loading="lazy" />
```
- **Catatan**: Pertahankan `src`, `loading`, dan `fetchpriority` kecuali jika Anda mengganti nama file gambar.

#### I. Favicon
- **File aktual**: `pages/fasilitas.html`
- **Cari dengan Ctrl+F**: `rel="icon"`

KODE SAAT INI:
```html
<link rel="icon" type="image/svg+xml" href="../favicon.svg" />
```

KODE PENGGANTI:
```html
<link rel="icon" type="image/svg+xml" href="../favicon.svg" />
```

---

### Halaman: 09. Reservasi Meja (`pages/reservasi.html`)

#### A. Title Tag
- **File aktual**: `pages/reservasi.html`
- **Cari dengan Ctrl+F**: `<title>`

KODE SAAT INI:
```html
<title>Reservasi Meja — Sambal Sore</title>
```

KODE PENGGANTI:
```html
<title>GANTI_DENGAN_JUDUL_HALAMAN_UNIK — GANTI_DENGAN_NAMA_BRAND</title>
```
- **Yang diubah**: Hanya teks di antara `<title>` dan `</title>`. Perbarui juga `page.*.title` di `assets/js/translations.js` agar ikut berubah saat mode `ID / EN` ditekan.
- **Pemeriksaan**: Buka halaman di browser dan pastikan judul tab unik dan sesuai isi halaman.

#### B. Meta Description
- **File aktual**: `pages/reservasi.html`
- **Cari dengan Ctrl+F**: `name="description"`

KODE SAAT INI:
```html
<meta name="description" content="Panduan reservasi meja Sambal Sore, pilihan area duduk, jam layanan, dan formulir permintaan reservasi non-otomatis." />
```

KODE PENGGANTI:
```html
<meta name="description" content="GANTI_DENGAN_DESKRIPSI_UNIK_HALAMAN_120_HINGGA_155_KARAKTER" />
```
- **Yang diubah**: Hanya nilai `content="..."`. Perbarui juga `page.*.desc` di `assets/js/translations.js`.
- **Pemeriksaan**: View Page Source dan pastikan tag muncul satu kali tanpa terpotong.

#### C. Canonical URL
- **File aktual**: `pages/reservasi.html`
- **Cari dengan Ctrl+F**: `rel="canonical"`

KODE SAAT INI:
```html
<link rel="canonical" href="https://sambalsore-demo.id/pages/reservasi.html" />
```

KODE PENGGANTI:
```html
<link rel="canonical" href="https://GANTI_DENGAN_DOMAIN_FINAL/pages/reservasi.html" />
```
- **Yang diubah**: Ganti domain demo `https://sambalsore-demo.id` dengan domain final HTTPS milik Anda.

#### D. Meta Robots
- **File aktual**: `pages/reservasi.html`
- **Cari dengan Ctrl+F**: `name="robots"`

KODE SAAT INI:
```html
<meta name="robots" content="index, follow" />
```

KODE PENGGANTI:
```html
<meta name="robots" content="index, follow" />
```

#### E. Open Graph
- **File aktual**: `pages/reservasi.html`
- **Cari dengan Ctrl+F**: `property="og:type"`

KODE SAAT INI:
```html
<meta property="og:type" content="website" />
  <meta property="og:locale" content="id_ID" />
  <meta property="og:locale:alternate" content="en_US" />
  <meta property="og:site_name" content="Sambal Sore" />
  <meta property="og:title" content="Reservasi Meja — Sambal Sore" />
  <meta property="og:description" content="Panduan reservasi meja Sambal Sore, pilihan area duduk, jam layanan, dan formulir permintaan reservasi non-otomatis." />
  <meta property="og:url" content="https://sambalsore-demo.id/pages/reservasi.html" />
  <meta property="og:image" content="https://sambalsore-demo.id/assets/images/14-teras-outdoor-sore.webp" />
```

KODE PENGGANTI:
```html
<meta property="og:type" content="website" />
  <meta property="og:locale" content="id_ID" />
  <meta property="og:locale:alternate" content="en_US" />
  <meta property="og:site_name" content="GANTI_DENGAN_NAMA_BRAND" />
  <meta property="og:title" content="GANTI_DENGAN_JUDUL_HALAMAN" />
  <meta property="og:description" content="GANTI_DENGAN_DESKRIPSI_SINGKAT_HALAMAN" />
  <meta property="og:url" content="https://GANTI_DENGAN_DOMAIN_FINAL/pages/reservasi.html" />
  <meta property="og:image" content="https://GANTI_DENGAN_DOMAIN_FINAL/assets/images/GANTI_DENGAN_FOTO_OG.webp" />
```

#### F. Twitter / X Card
- **File aktual**: `pages/reservasi.html`
- **Cari dengan Ctrl+F**: `name="twitter:card"`

KODE SAAT INI:
```html
<meta name="twitter:card" content="summary_large_image" />
  <meta name="twitter:title" content="Reservasi Meja — Sambal Sore" />
  <meta name="twitter:description" content="Panduan reservasi meja Sambal Sore, pilihan area duduk, jam layanan, dan formulir permintaan reservasi non-otomatis." />
  <meta name="twitter:image" content="https://sambalsore-demo.id/assets/images/14-teras-outdoor-sore.webp" />
```

KODE PENGGANTI:
```html
<meta name="twitter:card" content="summary_large_image" />
  <meta name="twitter:title" content="GANTI_DENGAN_JUDUL_HALAMAN" />
  <meta name="twitter:description" content="GANTI_DENGAN_DESKRIPSI_SINGKAT_HALAMAN" />
  <meta name="twitter:image" content="https://GANTI_DENGAN_DOMAIN_FINAL/assets/images/GANTI_DENGAN_FOTO_OG.webp" />
```

#### G. Heading Utama (H1)
- **File aktual**: `pages/reservasi.html`
- **Cari dengan Ctrl+F**: `<h1`

KODE SAAT INI:
```html
<h1 data-i18n="res.h1">Ajukan permintaan reservasi meja lebih awal.</h1>
```

KODE PENGGANTI:
```html
<h1 data-i18n="res.h1">GANTI_DENGAN_HEADING_UTAMA_HALAMAN</h1>
```
- **Catatan**: Pertahankan atribut `data-i18n="..."` dan sesuaikan teks Bahasa Indonesia & Inggris pada `assets/js/translations.js`.

#### H. Gambar & Alt Text Utama
- **File aktual**: `pages/reservasi.html`
- **Cari dengan Ctrl+F**: `<img `

KODE SAAT INI:
```html

```

KODE PENGGANTI:
```html

```
- **Catatan**: Pertahankan `src`, `loading`, dan `fetchpriority` kecuali jika Anda mengganti nama file gambar.

#### I. Favicon
- **File aktual**: `pages/reservasi.html`
- **Cari dengan Ctrl+F**: `rel="icon"`

KODE SAAT INI:
```html
<link rel="icon" type="image/svg+xml" href="../favicon.svg" />
```

KODE PENGGANTI:
```html
<link rel="icon" type="image/svg+xml" href="../favicon.svg" />
```

---

### Halaman: 10. Catering & Acara (`pages/catering-acara.html`)

#### A. Title Tag
- **File aktual**: `pages/catering-acara.html`
- **Cari dengan Ctrl+F**: `<title>`

KODE SAAT INI:
```html
<title>Catering &amp; Acara — Sambal Sore</title>
```

KODE PENGGANTI:
```html
<title>GANTI_DENGAN_JUDUL_HALAMAN_UNIK — GANTI_DENGAN_NAMA_BRAND</title>
```
- **Yang diubah**: Hanya teks di antara `<title>` dan `</title>`. Perbarui juga `page.*.title` di `assets/js/translations.js` agar ikut berubah saat mode `ID / EN` ditekan.
- **Pemeriksaan**: Buka halaman di browser dan pastikan judul tab unik dan sesuai isi halaman.

#### B. Meta Description
- **File aktual**: `pages/catering-acara.html`
- **Cari dengan Ctrl+F**: `name="description"`

KODE SAAT INI:
```html
<meta name="description" content="Paket catering nasi box, tampah Nusantara, prasmanan, dan jamuan acara privat di teras Sambal Sore beserta permintaan penawaran." />
```

KODE PENGGANTI:
```html
<meta name="description" content="GANTI_DENGAN_DESKRIPSI_UNIK_HALAMAN_120_HINGGA_155_KARAKTER" />
```
- **Yang diubah**: Hanya nilai `content="..."`. Perbarui juga `page.*.desc` di `assets/js/translations.js`.
- **Pemeriksaan**: View Page Source dan pastikan tag muncul satu kali tanpa terpotong.

#### C. Canonical URL
- **File aktual**: `pages/catering-acara.html`
- **Cari dengan Ctrl+F**: `rel="canonical"`

KODE SAAT INI:
```html
<link rel="canonical" href="https://sambalsore-demo.id/pages/catering-acara.html" />
```

KODE PENGGANTI:
```html
<link rel="canonical" href="https://GANTI_DENGAN_DOMAIN_FINAL/pages/catering-acara.html" />
```
- **Yang diubah**: Ganti domain demo `https://sambalsore-demo.id` dengan domain final HTTPS milik Anda.

#### D. Meta Robots
- **File aktual**: `pages/catering-acara.html`
- **Cari dengan Ctrl+F**: `name="robots"`

KODE SAAT INI:
```html
<meta name="robots" content="index, follow" />
```

KODE PENGGANTI:
```html
<meta name="robots" content="index, follow" />
```

#### E. Open Graph
- **File aktual**: `pages/catering-acara.html`
- **Cari dengan Ctrl+F**: `property="og:type"`

KODE SAAT INI:
```html
<meta property="og:type" content="website" />
  <meta property="og:locale" content="id_ID" />
  <meta property="og:locale:alternate" content="en_US" />
  <meta property="og:site_name" content="Sambal Sore" />
  <meta property="og:title" content="Catering &amp; Acara — Sambal Sore" />
  <meta property="og:description" content="Paket catering nasi box, tampah Nusantara, prasmanan, dan jamuan acara privat di teras Sambal Sore beserta permintaan penawaran." />
  <meta property="og:url" content="https://sambalsore-demo.id/pages/catering-acara.html" />
  <meta property="og:image" content="https://sambalsore-demo.id/assets/images/14-teras-outdoor-sore.webp" />
```

KODE PENGGANTI:
```html
<meta property="og:type" content="website" />
  <meta property="og:locale" content="id_ID" />
  <meta property="og:locale:alternate" content="en_US" />
  <meta property="og:site_name" content="GANTI_DENGAN_NAMA_BRAND" />
  <meta property="og:title" content="GANTI_DENGAN_JUDUL_HALAMAN" />
  <meta property="og:description" content="GANTI_DENGAN_DESKRIPSI_SINGKAT_HALAMAN" />
  <meta property="og:url" content="https://GANTI_DENGAN_DOMAIN_FINAL/pages/catering-acara.html" />
  <meta property="og:image" content="https://GANTI_DENGAN_DOMAIN_FINAL/assets/images/GANTI_DENGAN_FOTO_OG.webp" />
```

#### F. Twitter / X Card
- **File aktual**: `pages/catering-acara.html`
- **Cari dengan Ctrl+F**: `name="twitter:card"`

KODE SAAT INI:
```html
<meta name="twitter:card" content="summary_large_image" />
  <meta name="twitter:title" content="Catering &amp; Acara — Sambal Sore" />
  <meta name="twitter:description" content="Paket catering nasi box, tampah Nusantara, prasmanan, dan jamuan acara privat di teras Sambal Sore beserta permintaan penawaran." />
  <meta name="twitter:image" content="https://sambalsore-demo.id/assets/images/14-teras-outdoor-sore.webp" />
```

KODE PENGGANTI:
```html
<meta name="twitter:card" content="summary_large_image" />
  <meta name="twitter:title" content="GANTI_DENGAN_JUDUL_HALAMAN" />
  <meta name="twitter:description" content="GANTI_DENGAN_DESKRIPSI_SINGKAT_HALAMAN" />
  <meta name="twitter:image" content="https://GANTI_DENGAN_DOMAIN_FINAL/assets/images/GANTI_DENGAN_FOTO_OG.webp" />
```

#### G. Heading Utama (H1)
- **File aktual**: `pages/catering-acara.html`
- **Cari dengan Ctrl+F**: `<h1`

KODE SAAT INI:
```html
<h1 data-i18n="cat.h1">Layanan catering dan acara privat untuk momen bersama.</h1>
```

KODE PENGGANTI:
```html
<h1 data-i18n="cat.h1">GANTI_DENGAN_HEADING_UTAMA_HALAMAN</h1>
```
- **Catatan**: Pertahankan atribut `data-i18n="..."` dan sesuaikan teks Bahasa Indonesia & Inggris pada `assets/js/translations.js`.

#### H. Gambar & Alt Text Utama
- **File aktual**: `pages/catering-acara.html`
- **Cari dengan Ctrl+F**: `<img `

KODE SAAT INI:
```html
<img src="../assets/images/14-teras-outdoor-sore.webp" alt="Penataan meja jamuan privat di teras taman Sambal Sore" loading="lazy" />
```

KODE PENGGANTI:
```html
<img src="../assets/images/14-teras-outdoor-sore.webp" alt="GANTI_DENGAN_DESKRIPSI_FOTO_SESUAI_BISNIS" loading="lazy" />
```
- **Catatan**: Pertahankan `src`, `loading`, dan `fetchpriority` kecuali jika Anda mengganti nama file gambar.

#### I. Favicon
- **File aktual**: `pages/catering-acara.html`
- **Cari dengan Ctrl+F**: `rel="icon"`

KODE SAAT INI:
```html
<link rel="icon" type="image/svg+xml" href="../favicon.svg" />
```

KODE PENGGANTI:
```html
<link rel="icon" type="image/svg+xml" href="../favicon.svg" />
```

---
### Structured Data / JSON-LD (`index.html` saja)
- **File aktual**: `index.html` (halaman di dalam `pages/` **TIDAK DIGUNAKAN** agar tidak menduplikasi schema Restaurant).
- **Cari dengan Ctrl+F**: `application/ld+json`

KODE SAAT INI:
```html
<script type="application/ld+json">
  {
    "@context": "https://schema.org",
    "@type": "Restaurant",
    "name": "Sambal Sore",
    "description": "Restoran dan kafe Nusantara dengan aneka sambal ulek segar, panggangan arang, dan kopi sore di Bandung (Data Demo).",
    "url": "https://sambalsore-demo.id/",
    "image": "https://sambalsore-demo.id/assets/images/01-hero-meja-sore.webp",
    "servesCuisine": "Indonesian",
    "priceRange": "Rp24.000 - Rp145.000",
    "telephone": "+62-812-0000-0860",
    "address": {
      "@type": "PostalAddress",
      "streetAddress": "Jl. Cikapundung Barat No. 28, Braga",
      "addressLocality": "Bandung",
      "addressRegion": "Jawa Barat",
      "postalCode": "40111",
      "addressCountry": "ID"
    },
    "openingHoursSpecification": [
      {
        "@type": "OpeningHoursSpecification",
        "dayOfWeek": ["Monday","Tuesday","Wednesday","Thursday","Friday","Saturday","Sunday"],
        "opens": "11:00",
        "closes": "22:00"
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
    "@type": "Restaurant",
    "name": "GANTI_DENGAN_NAMA_RESTORAN",
    "description": "GANTI_DENGAN_DESKRIPSI_SINGKAT_RESTORAN",
    "url": "https://GANTI_DENGAN_DOMAIN_FINAL/",
    "image": "https://GANTI_DENGAN_DOMAIN_FINAL/assets/images/01-hero-meja-sore.webp",
    "servesCuisine": "Indonesian",
    "priceRange": "RpXX.000 - RpXXX.000",
    "telephone": "+62-XXX-XXXX-XXXX",
    "address": {
      "@type": "PostalAddress",
      "streetAddress": "GANTI_DENGAN_ALAMAT_JALAN",
      "addressLocality": "GANTI_DENGAN_KOTA",
      "addressRegion": "GANTI_DENGAN_PROVINSI",
      "postalCode": "GANTI_DENGAN_KODE_POS",
      "addressCountry": "ID"
    },
    "openingHoursSpecification": [
      {
        "@type": "OpeningHoursSpecification",
        "dayOfWeek": ["Monday","Tuesday","Wednesday","Thursday","Friday","Saturday","Sunday"],
        "opens": "11:00",
        "closes": "22:00"
      }
    ]
  }
  </script>
```

### Technical SEO (`sitemap.xml` & `robots.txt`)
- **File aktual**: `sitemap.xml`, `robots.txt`
- **Cari dengan Ctrl+F**: `https://sambalsore-demo.id`
- Ganti seluruh domain demo menjadi domain final HTTPS milik Anda. Setelah live, daftarkan `https://DOMAIN_FINAL/sitemap.xml` di Google Search Console.
