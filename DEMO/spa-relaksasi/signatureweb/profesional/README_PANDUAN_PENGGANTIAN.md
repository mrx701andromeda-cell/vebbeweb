# README PANDUAN PENGGANTIAN WEBSITE — LOKA PULIH (D108)

Panduan praktis berbahasa Indonesia untuk mengganti data demo **Loka Pulih** (Paket **Signature Web Professional — 12 Halaman · 18 Foto**) menjadi website bisnis pelanggan yang siap dipublikasikan.

> Seluruh path dan potongan kode di dokumen ini diambil langsung dari file aktual di dalam ZIP `Loka_Pulih_WEBSITE/`.

---

## 1. Identitas & Branding

| Item / Bagian | Status | Data yang Harus Disiapkan | Lokasi File Aktual | Cara Mengganti | Cara Memeriksa |
|---|---|---|---|---|---|
| Nama brand (`Loka Pulih`) | WAJIB DIGANTI | Nama bisnis resmi | Semua 12 file HTML, `assets/js/translations.js`, `README*.md`, `sitemap.xml` | Gunakan Find & Replace di editor kode, periksa hasil satu per satu | Tidak ada teks `Loka Pulih` tersisa |
| Monogram header/footer (`LP`) | WAJIB DIGANTI | 1–2 huruf inisial atau SVG logo | Semua 12 file HTML (`class="brand-monogram"`) | Ubah huruf `LP` atau ganti `<span class="brand-monogram">` dengan `<img src="...">` | Cek tampilan desktop dan mobile |
| Favicon SVG | WAJIB DIGANTI | Logo/monogram SVG persegi | `favicon.svg` | Timpa `favicon.svg` dengan ikon brand (64×64 viewBox) | Refresh keras browser (`Ctrl+Shift+R`) |
| Palet warna & font | OPSIONAL | Kode HEX brand & Google Fonts | `assets/css/style.css` (`:root`), `<head>` 12 HTML | Ubah variabel `--oat`, `--moss`, `--espresso` | Uji kontras teks di semua halaman |
| Domain demo (`lokapulih-demo.example`) | WAJIB DIGANTI | Domain HTTPS final | 12 HTML, `sitemap.xml`, `robots.txt` | Ganti seluruh kemunculan `lokapulih-demo.example` | View Source canonical/OG/schema |

---

## 2. Seluruh Konten Website & Sistem Bilingual (ID / EN)

| Item / Bagian | Status | Data yang Harus Disiapkan | Lokasi File Aktual | Cara Mengganti | Cara Memeriksa |
|---|---|---|---|---|---|
| Kamus Bahasa Indonesia (default) | WAJIB DIGANTI | Copy bisnis ID yang akurat | `assets/js/translations.js` (objek `const id = {...}`) | Edit nilai string tanpa mengubah nama key | Buka website dalam mode `ID` |
| Kamus Bahasa Inggris | WAJIB DIGANTI | Padanan EN natural | `assets/js/translations.js` (objek `const en = {...}`) | Edit nilai string tanpa mengubah nama key | Klik tombol `EN` di header pada semua halaman |
| Bahasa default | SUDAH DIKONFIGURASI | `id` (default) | `assets/js/main.js` (`return "id";`) | Ubah `"id"` ke `"en"` bila ingin default Inggris | Buka lewat incognito / hapus localStorage |
| Catatan demo (alamat, tarif, profil, testimoni) | WAJIB DIGANTI | Data pelanggan terverifikasi | `assets/js/translations.js` & `pages/testimoni.html` | Ganti profil terapis demo, tarif demo, dan ulasan demo dengan data berizin | Tidak ada kata `(Demo)` / `(data demo)` tersisa |

---

## 3. Daftar Lengkap 18 Foto (`assets/images/`)

Website ini memuat **tepat 18 foto unik berformat `.webp`** sesuai batas paket **Signature Web Professional (Maksimal 18 Foto)**.

| No | File Aktual | Fungsi / Kategori | Status | Catatan Penggantian |
|---|---|---|---|---|
| `01` | `assets/images/banner-tea-lounge.webp` | Foto kurasi WebP | WAJIB DIGANTI jika menggunakan foto bisnis asli | Siapkan foto berlisensi asli, pertahankan nama file atau perbarui referensi `src` |
| `02` | `assets/images/facility-sauna.webp` | Foto kurasi WebP | WAJIB DIGANTI jika menggunakan foto bisnis asli | Siapkan foto berlisensi asli, pertahankan nama file atau perbarui referensi `src` |
| `03` | `assets/images/facility-shower.webp` | Foto kurasi WebP | WAJIB DIGANTI jika menggunakan foto bisnis asli | Siapkan foto berlisensi asli, pertahankan nama file atau perbarui referensi `src` |
| `04` | `assets/images/facility-suite-couple.webp` | Foto kurasi WebP | WAJIB DIGANTI jika menggunakan foto bisnis asli | Siapkan foto berlisensi asli, pertahankan nama file atau perbarui referensi `src` |
| `05` | `assets/images/facility-suite-single.webp` | Foto kurasi WebP | WAJIB DIGANTI jika menggunakan foto bisnis asli | Siapkan foto berlisensi asli, pertahankan nama file atau perbarui referensi `src` |
| `06` | `assets/images/hero-sanctuary.webp` | Foto kurasi WebP | WAJIB DIGANTI jika menggunakan foto bisnis asli | Siapkan foto berlisensi asli, pertahankan nama file atau perbarui referensi `src` |
| `07` | `assets/images/ritual-bath-soak.webp` | Foto kurasi WebP | WAJIB DIGANTI jika menggunakan foto bisnis asli | Siapkan foto berlisensi asli, pertahankan nama file atau perbarui referensi `src` |
| `08` | `assets/images/ritual-footbath.webp` | Foto kurasi WebP | WAJIB DIGANTI jika menggunakan foto bisnis asli | Siapkan foto berlisensi asli, pertahankan nama file atau perbarui referensi `src` |
| `09` | `assets/images/ritual-herbal-tea.webp` | Foto kurasi WebP | WAJIB DIGANTI jika menggunakan foto bisnis asli | Siapkan foto berlisensi asli, pertahankan nama file atau perbarui referensi `src` |
| `10` | `assets/images/ritual-reception.webp` | Foto kurasi WebP | WAJIB DIGANTI jika menggunakan foto bisnis asli | Siapkan foto berlisensi asli, pertahankan nama file atau perbarui referensi `src` |
| `11` | `assets/images/therapist-bagas.webp` | Foto kurasi WebP | WAJIB DIGANTI jika menggunakan foto bisnis asli | Siapkan foto berlisensi asli, pertahankan nama file atau perbarui referensi `src` |
| `12` | `assets/images/therapist-ratna.webp` | Foto kurasi WebP | WAJIB DIGANTI jika menggunakan foto bisnis asli | Siapkan foto berlisensi asli, pertahankan nama file atau perbarui referensi `src` |
| `13` | `assets/images/therapist-sari.webp` | Foto kurasi WebP | WAJIB DIGANTI jika menggunakan foto bisnis asli | Siapkan foto berlisensi asli, pertahankan nama file atau perbarui referensi `src` |
| `14` | `assets/images/treatment-aromatherapy.webp` | Foto kurasi WebP | WAJIB DIGANTI jika menggunakan foto bisnis asli | Siapkan foto berlisensi asli, pertahankan nama file atau perbarui referensi `src` |
| `15` | `assets/images/treatment-bodyscrub.webp` | Foto kurasi WebP | WAJIB DIGANTI jika menggunakan foto bisnis asli | Siapkan foto berlisensi asli, pertahankan nama file atau perbarui referensi `src` |
| `16` | `assets/images/treatment-facial.webp` | Foto kurasi WebP | WAJIB DIGANTI jika menggunakan foto bisnis asli | Siapkan foto berlisensi asli, pertahankan nama file atau perbarui referensi `src` |
| `17` | `assets/images/treatment-massage.webp` | Foto kurasi WebP | WAJIB DIGANTI jika menggunakan foto bisnis asli | Siapkan foto berlisensi asli, pertahankan nama file atau perbarui referensi `src` |
| `18` | `assets/images/voucher-gift-set.webp` | Foto kurasi WebP | WAJIB DIGANTI jika menggunakan foto bisnis asli | Siapkan foto berlisensi asli, pertahankan nama file atau perbarui referensi `src` |

> **Catatan lisensi:** 18 gambar demo di dalam ZIP ini dihasilkan khusus untuk demonstrasi Loka Pulih. Saat digunakan oleh pelanggan, ganti dengan foto asli milik bisnis atau aset stok bebas lisensi yang telah diverifikasi hak pakai komersialnya.

---

## 4. Informasi Bisnis, Kontak & Media Sosial

| Item / Bagian | Status | Data yang Harus Disiapkan | Lokasi File Aktual | Cara Mengganti | Cara Memeriksa |
|---|---|---|---|---|---|
| Nomor WhatsApp demo (`6281234567890`) | WAJIB DIGANTI | Format internasional tanpa `+` | `assets/js/main.js` (`const WA_NUMBER`), footer 12 HTML (`wa.me/6281234567890`), `pages/promo.html`, `index.html` | Cari `6281234567890` di seluruh folder lalu ganti | Klik tombol WhatsApp mengarah ke nomor asli |
| Email demo (`halo@lokapulih-demo.example`) | WAJIB DIGANTI | Email bisnis aktif | Footer 12 HTML & `assets/js/translations.js` (`footer.email`) | Find & Replace `halo@lokapulih-demo.example` | Klik tautan email |
| Alamat & Jam buka | WAJIB DIGANTI | Alamat lengkap + jam operasional | `assets/js/translations.js` (`footer.address`, `footer.hours`, `footer.lastcall`, `nav.drawer.*`), JSON-LD `index.html` | Edit kedua bahasa ID & EN dan blok JSON-LD | Cek footer & halaman Testimoni |
| Peta Google Maps embed | WAJIB DIGANTI | URL embed Google Maps lokasi bisnis | `pages/testimoni.html` (`class="map-frame"`), footer 12 HTML (`maps.google.com/?q=...`) | Klik Share → Embed a map di Google Maps, salin `src` ke `<iframe class="map-frame">` | Peta menampilkan titik lokasi benar |
| Media sosial | OPSIONAL | URL Instagram, Facebook, TikTok | Footer 12 HTML (`instagram.com/lokapulih.demo`, dll.) | Ganti URL atau hapus `<li>` yang tidak dimiliki | Klik tautan sosial di tab baru |

---

## 5. Data Khusus Kategori Spa & Relaksasi

| Item / Bagian | Status | Lokasi File Aktual | Cara Mengganti |
|---|---|---|---|
| Kategori & Daftar Treatment (8 item) | WAJIB DIGANTI | `assets/js/translations.js` (`t.1.*` s/d `t.8.*`), `pages/treatment.html` | Sesuaikan nama, durasi, tarif, deskripsi, dan atribut `data-category` |
| Detail Treatment (4 tab unggulan) | WAJIB DIGANTI | `assets/js/translations.js` (`det.1.*` s/d `det.4.*`), `pages/detail-treatment.html` | Perbarui manfaat, langkah perawatan, area tubuh, dan catatan kontraindikasi |
| Paket Perawatan (Solo, Pasangan, Signature) | WAJIB DIGANTI | `assets/js/translations.js` (`pkg.1.*` s/d `pkg.3.*`), `pages/paket.html` | Perbarui isi paket, durasi, harga, dan ketentuan |
| Profil Terapis & Standar | WAJIB DIGANTI | `assets/js/translations.js` (`ther.*`), `pages/terapis.html` | Pastikan nama, foto, dan kredensial sesuai tim asli pelanggan |
| Fasilitas & Amenities | WAJIB DIGANTI | `assets/js/translations.js` (`fac.*`), `pages/fasilitas.html` | Tampilkan hanya fasilitas yang benar-benar tersedia |
| Pengalaman & Ritual (5 tahap) | OPSIONAL | `assets/js/translations.js` (`exp.*`), `pages/pengalaman.html` | Sesuaikan dengan SOP kunjungan spa |
| Harga & Add-on | WAJIB DIGANTI | `assets/js/translations.js` (`t.*.price`, `prc.*`), `pages/harga.html` | Sesuaikan tarif terkini dan keterangan pajak |
| Promo & Gift Voucher | WAJIB DIGANTI | `assets/js/translations.js` (`pro.*`), `pages/promo.html` | Sesuaikan periode promo, nominal voucher, dan syarat penukaran |
| Testimoni & FAQ | WAJIB DIGANTI | `assets/js/translations.js` (`tes.*`, `faq.*`), `pages/testimoni.html` | Gunakan ulasan asli yang sudah diberi izin publikasi |

---

## 6. Analytics, Tracking & Integrasi Eksternal

- **Google Analytics 4 / GTM / Meta Pixel:** **TIDAK DIGUNAKAN / TIDAK TERMASUK** pada website statis demo ini. Bila diperlukan di masa depan, tambahkan skrip resmi sebelum `</head>` di seluruh 12 file HTML setelah mendapat persetujuan pemilik bisnis.
- **Sistem Booking / Payment Gateway / Database:** **TIDAK DIGUNAKAN / TIDAK TERMASUK** dalam paket ini. Formulir reservasi di `pages/testimoni.html` adalah simulasi frontend lokal (validasi + ringkasan menuju WhatsApp).

---

## 7. Panduan Penggantian Kode SEO On-Page Aktual (Semua 12 Halaman)

Setiap potongan kode di bawah disalin **apa adanya** dari file HTML final di dalam ZIP ini agar dapat dicari langsung dengan `Ctrl+F`.

### Halaman: Home / Beranda Spa (`index.html`)

#### A. Title Tag — Home / Beranda Spa
- **Lokasi file:** `index.html`
- **Cari dengan Ctrl+F:** `<title>`

**KODE SAAT INI:**
```html
<title>Loka Pulih — Spa &amp; Relaksasi Arsitektural di Ubud</title>
```

**KODE PENGGANTI:**
```html
<title>GANTI_JUDUL_INDEX — GANTI_NAMA_BRAND</title>
```
- **Yang harus diubah:** teks di dalam `<title>...</title>` (disarankan 30–60 karakter, unik per halaman, tanpa keyword stuffing). Ingat juga mengganti `meta.*.title` di `assets/js/translations.js` karena JavaScript menyinkronkan `<title>` saat bahasa ID/EN berganti.
- **Cara memeriksa:** buka halaman di browser, cek teks pada tab browser dan View Source (`Ctrl+U`).

#### B. Meta Description — Home / Beranda Spa
- **Lokasi file:** `index.html`
- **Cari dengan Ctrl+F:** `name="description"`

**KODE SAAT INI:**
```html
<meta name="description" content="Temukan ketenangan tubuh dan pikiran di Loka Pulih. Perawatan pijat botani, suite privat, sauna kayu, dan ritual pemulihan di ruang bernuansa oat dan lumut.">
```

**KODE PENGGANTI:**
```html
<meta name="description" content="GANTI_DENGAN_DESKRIPSI_UNIK_HALAMAN_INDEX_120_160_KARAKTER">
```
- **Yang harus diubah:** hanya nilai `content="..."`. Sinkronkan juga `meta.*.desc` di `assets/js/translations.js`.
- **Cara memeriksa:** buka View Source, pastikan hanya ada satu tag `name="description"` dengan deskripsi unik.

#### C. Canonical URL — Home / Beranda Spa
- **Lokasi file:** `index.html`
- **Cari dengan Ctrl+F:** `rel="canonical"`

**KODE SAAT INI:**
```html
<link rel="canonical" href="https://lokapulih-demo.example/">
```

**KODE PENGGANTI:**
```html
<link rel="canonical" href="https://GANTI_DENGAN_DOMAIN_FINAL/">
```
- **Yang harus diubah:** ganti `lokapulih-demo.example` dengan domain produksi HTTPS final milik pelanggan.
- **Cara memeriksa:** pastikan URL mengarah ke halaman ini sendiri tanpa typo.

#### D. Meta Robots — Home / Beranda Spa
- **Lokasi file:** `index.html`
- **Cari dengan Ctrl+F:** `name="robots"`

**KODE SAAT INI:**
```html
<meta name="robots" content="index, follow">
```

**KODE PENGGANTI:**
```html
<meta name="robots" content="index, follow">
```
- **Yang harus diubah:** biarkan `index, follow` agar halaman dapat diindeks mesin pencari. Gunakan `noindex, nofollow` hanya untuk halaman staging/demo privat.
- **Cara memeriksa:** pastikan website produksi tidak memakai `noindex`.

#### E. Open Graph (Preview WhatsApp/Facebook/LinkedIn) — Home / Beranda Spa
- **Lokasi file:** `index.html`
- **Cari dengan Ctrl+F:** `property="og:type"`

**KODE SAAT INI:**
```html
<meta property="og:type" content="website">
<meta property="og:site_name" content="Loka Pulih">
<meta property="og:title" content="Loka Pulih — Spa &amp; Relaksasi Arsitektural di Ubud">
<meta property="og:description" content="Temukan ketenangan tubuh dan pikiran di Loka Pulih. Perawatan pijat botani, suite privat, sauna kayu, dan ritual pemulihan di ruang bernuansa oat dan lumut.">
<meta property="og:url" content="https://lokapulih-demo.example/">
<meta property="og:image" content="https://lokapulih-demo.example/assets/images/hero-sanctuary.webp">
<meta property="og:locale" content="id_ID">
<meta property="og:locale:alternate" content="en_US">
```

**KODE PENGGANTI:**
```html
<meta property="og:type" content="website">
<meta property="og:site_name" content="GANTI_NAMA_BRAND">
<meta property="og:title" content="GANTI_JUDUL_INDEX — GANTI_NAMA_BRAND">
<meta property="og:description" content="GANTI_DENGAN_DESKRIPSI_UNIK_HALAMAN_INDEX">
<meta property="og:url" content="https://GANTI_DENGAN_DOMAIN_FINAL/">
<meta property="og:image" content="https://GANTI_DENGAN_DOMAIN_FINAL/assets/images/GANTI_GAMBAR_OG.webp">
<meta property="og:locale" content="id_ID">
<meta property="og:locale:alternate" content="en_US">
```
- **Yang harus diubah:** `og:site_name`, `og:title`, `og:description`, `og:url`, dan `og:image` (pastikan URL absolut HTTPS yang bisa diakses publik).
- **Cara memeriksa:** uji URL publik menggunakan OpenGraph debugger / pratinjau kirim tautan di WhatsApp.

#### F. Twitter / X Card — Home / Beranda Spa
- **Lokasi file:** `index.html`
- **Cari dengan Ctrl+F:** `name="twitter:card"`

**KODE SAAT INI:**
```html
<meta name="twitter:card" content="summary_large_image">
<meta name="twitter:title" content="Loka Pulih — Spa &amp; Relaksasi Arsitektural di Ubud">
<meta name="twitter:description" content="Temukan ketenangan tubuh dan pikiran di Loka Pulih. Perawatan pijat botani, suite privat, sauna kayu, dan ritual pemulihan di ruang bernuansa oat dan lumut.">
<meta name="twitter:image" content="https://lokapulih-demo.example/assets/images/hero-sanctuary.webp">
```

**KODE PENGGANTI:**
```html
<meta name="twitter:card" content="summary_large_image">
<meta name="twitter:title" content="GANTI_JUDUL_INDEX — GANTI_NAMA_BRAND">
<meta name="twitter:description" content="GANTI_DENGAN_DESKRIPSI_UNIK_HALAMAN_INDEX">
<meta name="twitter:image" content="https://GANTI_DENGAN_DOMAIN_FINAL/assets/images/GANTI_GAMBAR_OG.webp">
```
- **Yang harus diubah:** nilai `content` pada `twitter:title`, `twitter:description`, dan `twitter:image`. Pertahankan `summary_large_image`.
- **Cara memeriksa:** buka View Source dan pastikan URL gambar memakai domain final.

#### G. Heading Utama (H1 & Contoh H2) — Home / Beranda Spa
- **Lokasi file:** `index.html`
- **Cari dengan Ctrl+F:** `<h1`

**KODE SAAT INI:**
```html
<h1 class="h-display" style="color:var(--oat-light);" data-i18n="home.hero.title">Ruang hening bagi tubuh untuk kembali ke ritmenya.</h1>
<h2 class="h-section mb-3" data-i18n="home.intro.title">Istirahat yang dirancang dengan ketepatan arsitektur.</h2>
```

**KODE PENGGANTI:**
```html
GANTI_H1_DENGAN_ATRIBUT_DATA_I18N_TETAP_DIJAGA (edit teks default di HTML dan nilainya di assets/js/translations.js)
```
- **Yang harus diubah:** teks judul utama dan subjudul. Pertahankan **hanya satu `<h1>`** per halaman serta atribut `class` dan `data-i18n` agar sistem bilingual dan desain tidak rusak.
- **Cara memeriksa:** buka halaman dalam mode ID dan EN, pastikan hanya ada satu `<h1>` yang tampil wajar.

#### H. Gambar & Alt Text Utama — Home / Beranda Spa
- **Lokasi file:** `index.html`
- **Cari dengan Ctrl+F:** `<img `

**KODE SAAT INI:**
```html
<img src="assets/images/hero-sanctuary.webp" width="1376" height="768" alt="Kolam rendam batu lumut dan dinding kisi kayu espresso di Loka Pulih Ubud" data-i18n-alt="gal.c.01" fetchpriority="high">
```

**KODE PENGGANTI:**
```html
Pertahankan src, width, height, loading, dan data-i18n-alt; ganti nilai atribut alt="..." dengan deskripsi akurat foto pelanggan (serta ubah teks gal.c.* di assets/js/translations.js).
```
- **Cara memeriksa:** pastikan gambar tampil tanpa ikon broken image dan atribut `alt` sesuai isi foto.

#### I. Structured Data / JSON-LD — Home / Beranda Spa
- **Lokasi file:** `index.html`
- **Cari dengan Ctrl+F:** `application/ld+json`

**KODE SAAT INI:**
```html
<script type="application/ld+json">
{
  "@context": "https://schema.org",
  "@type": "DaySpa",
  "name": "Loka Pulih",
  "url": "https://lokapulih-demo.example/",
  "image": "https://lokapulih-demo.example/assets/images/hero-sanctuary.webp",
  "telephone": "+62-812-3456-7890",
  "priceRange": "Rp360.000 - Rp1.750.000",
  "address": {
    "@type": "PostalAddress",
    "streetAddress": "Jl. Kajeng No. 28 (Demo)",
    "addressLocality": "Ubud",
    "addressRegion": "Bali",
    "postalCode": "80571",
    "addressCountry": "ID"
  },
  "openingHours": "Mo-Su 09:00-21:00"
}
  </script>
```

**KODE PENGGANTI:**
```html
<script type="application/ld+json">
(Ganti URL "lokapulih-demo.example" dengan domain final, sesuaikan "name", "telephone", "address", "openingHours", "priceRange", serta pertanyaan FAQ dengan data resmi bisnis pelanggan.)
</script>
```
- **Yang harus diubah:** hanya data faktual milik bisnis. Jangan menulis rating/review palsu dan pastikan JSON tetap valid (tidak ada koma berlebih).
- **Cara memeriksa:** tempel URL atau kode HTML ke Google Rich Results Test / Schema.org Validator.

#### J. Favicon — Home / Beranda Spa
- **Lokasi file:** `index.html`
- **Cari dengan Ctrl+F:** `rel="icon"`

**KODE SAAT INI:**
```html
<link rel="icon" type="image/svg+xml" href="favicon.svg">
```

**KODE PENGGANTI:**
```html
<link rel="icon" type="image/svg+xml" href="favicon.svg">
```
- **Yang harus diubah:** ganti file `favicon.svg` di root folder dengan ikon SVG monogram/logo pelanggan (tag `<link>` tidak perlu diubah bila nama file tetap `favicon.svg`).
- **Cara memeriksa:** refresh keras (`Ctrl+Shift+R`) dan pastikan ikon baru tampil di tab browser.
### Halaman: Tentang Spa (`pages/tentang.html`)

#### A. Title Tag — Tentang Spa
- **Lokasi file:** `pages/tentang.html`
- **Cari dengan Ctrl+F:** `<title>`

**KODE SAAT INI:**
```html
<title>Tentang Spa — Loka Pulih | Filosofi &amp; Cerita Brand</title>
```

**KODE PENGGANTI:**
```html
<title>GANTI_JUDUL_TENTANG — GANTI_NAMA_BRAND</title>
```
- **Yang harus diubah:** teks di dalam `<title>...</title>` (disarankan 30–60 karakter, unik per halaman, tanpa keyword stuffing). Ingat juga mengganti `meta.*.title` di `assets/js/translations.js` karena JavaScript menyinkronkan `<title>` saat bahasa ID/EN berganti.
- **Cara memeriksa:** buka halaman di browser, cek teks pada tab browser dan View Source (`Ctrl+U`).

#### B. Meta Description — Tentang Spa
- **Lokasi file:** `pages/tentang.html`
- **Cari dengan Ctrl+F:** `name="description"`

**KODE SAAT INI:**
```html
<meta name="description" content="Kenali filosofi pemulihan tenang Loka Pulih, nilai pelayanan, material arsitektural alami, dan standar perawatan kami.">
```

**KODE PENGGANTI:**
```html
<meta name="description" content="GANTI_DENGAN_DESKRIPSI_UNIK_HALAMAN_TENTANG_120_160_KARAKTER">
```
- **Yang harus diubah:** hanya nilai `content="..."`. Sinkronkan juga `meta.*.desc` di `assets/js/translations.js`.
- **Cara memeriksa:** buka View Source, pastikan hanya ada satu tag `name="description"` dengan deskripsi unik.

#### C. Canonical URL — Tentang Spa
- **Lokasi file:** `pages/tentang.html`
- **Cari dengan Ctrl+F:** `rel="canonical"`

**KODE SAAT INI:**
```html
<link rel="canonical" href="https://lokapulih-demo.example/pages/tentang.html">
```

**KODE PENGGANTI:**
```html
<link rel="canonical" href="https://GANTI_DENGAN_DOMAIN_FINAL/pages/tentang.html">
```
- **Yang harus diubah:** ganti `lokapulih-demo.example` dengan domain produksi HTTPS final milik pelanggan.
- **Cara memeriksa:** pastikan URL mengarah ke halaman ini sendiri tanpa typo.

#### D. Meta Robots — Tentang Spa
- **Lokasi file:** `pages/tentang.html`
- **Cari dengan Ctrl+F:** `name="robots"`

**KODE SAAT INI:**
```html
<meta name="robots" content="index, follow">
```

**KODE PENGGANTI:**
```html
<meta name="robots" content="index, follow">
```
- **Yang harus diubah:** biarkan `index, follow` agar halaman dapat diindeks mesin pencari. Gunakan `noindex, nofollow` hanya untuk halaman staging/demo privat.
- **Cara memeriksa:** pastikan website produksi tidak memakai `noindex`.

#### E. Open Graph (Preview WhatsApp/Facebook/LinkedIn) — Tentang Spa
- **Lokasi file:** `pages/tentang.html`
- **Cari dengan Ctrl+F:** `property="og:type"`

**KODE SAAT INI:**
```html
<meta property="og:type" content="website">
<meta property="og:site_name" content="Loka Pulih">
<meta property="og:title" content="Tentang Spa — Loka Pulih | Filosofi &amp; Cerita Brand">
<meta property="og:description" content="Kenali filosofi pemulihan tenang Loka Pulih, nilai pelayanan, material arsitektural alami, dan standar perawatan kami.">
<meta property="og:url" content="https://lokapulih-demo.example/pages/tentang.html">
<meta property="og:image" content="https://lokapulih-demo.example/assets/images/banner-tea-lounge.webp">
<meta property="og:locale" content="id_ID">
<meta property="og:locale:alternate" content="en_US">
```

**KODE PENGGANTI:**
```html
<meta property="og:type" content="website">
<meta property="og:site_name" content="GANTI_NAMA_BRAND">
<meta property="og:title" content="GANTI_JUDUL_TENTANG — GANTI_NAMA_BRAND">
<meta property="og:description" content="GANTI_DENGAN_DESKRIPSI_UNIK_HALAMAN_TENTANG">
<meta property="og:url" content="https://GANTI_DENGAN_DOMAIN_FINAL/pages/tentang.html">
<meta property="og:image" content="https://GANTI_DENGAN_DOMAIN_FINAL/assets/images/GANTI_GAMBAR_OG.webp">
<meta property="og:locale" content="id_ID">
<meta property="og:locale:alternate" content="en_US">
```
- **Yang harus diubah:** `og:site_name`, `og:title`, `og:description`, `og:url`, dan `og:image` (pastikan URL absolut HTTPS yang bisa diakses publik).
- **Cara memeriksa:** uji URL publik menggunakan OpenGraph debugger / pratinjau kirim tautan di WhatsApp.

#### F. Twitter / X Card — Tentang Spa
- **Lokasi file:** `pages/tentang.html`
- **Cari dengan Ctrl+F:** `name="twitter:card"`

**KODE SAAT INI:**
```html
<meta name="twitter:card" content="summary_large_image">
<meta name="twitter:title" content="Tentang Spa — Loka Pulih | Filosofi &amp; Cerita Brand">
<meta name="twitter:description" content="Kenali filosofi pemulihan tenang Loka Pulih, nilai pelayanan, material arsitektural alami, dan standar perawatan kami.">
<meta name="twitter:image" content="https://lokapulih-demo.example/assets/images/banner-tea-lounge.webp">
```

**KODE PENGGANTI:**
```html
<meta name="twitter:card" content="summary_large_image">
<meta name="twitter:title" content="GANTI_JUDUL_TENTANG — GANTI_NAMA_BRAND">
<meta name="twitter:description" content="GANTI_DENGAN_DESKRIPSI_UNIK_HALAMAN_TENTANG">
<meta name="twitter:image" content="https://GANTI_DENGAN_DOMAIN_FINAL/assets/images/GANTI_GAMBAR_OG.webp">
```
- **Yang harus diubah:** nilai `content` pada `twitter:title`, `twitter:description`, dan `twitter:image`. Pertahankan `summary_large_image`.
- **Cara memeriksa:** buka View Source dan pastikan URL gambar memakai domain final.

#### G. Heading Utama (H1 & Contoh H2) — Tentang Spa
- **Lokasi file:** `pages/tentang.html`
- **Cari dengan Ctrl+F:** `<h1`

**KODE SAAT INI:**
```html
<h1 class="h-page" data-i18n="about.title">Menghadirkan ketenangan yang terasa jujur dan tidak berlebihan.</h1>
<h2 class="h-section mb-3" data-i18n="about.story.title">Terinspirasi dari rumah peristirahatan tropis dan tradisi perawatan rempah.</h2>
```

**KODE PENGGANTI:**
```html
GANTI_H1_DENGAN_ATRIBUT_DATA_I18N_TETAP_DIJAGA (edit teks default di HTML dan nilainya di assets/js/translations.js)
```
- **Yang harus diubah:** teks judul utama dan subjudul. Pertahankan **hanya satu `<h1>`** per halaman serta atribut `class` dan `data-i18n` agar sistem bilingual dan desain tidak rusak.
- **Cara memeriksa:** buka halaman dalam mode ID dan EN, pastikan hanya ada satu `<h1>` yang tampil wajar.

#### H. Gambar & Alt Text Utama — Tentang Spa
- **Lokasi file:** `pages/tentang.html`
- **Cari dengan Ctrl+F:** `<img `

**KODE SAAT INI:**
```html
<img src="../assets/images/banner-tea-lounge.webp" width="1376" height="768" loading="lazy" alt="Paviliun teh terbuka dan taman lumut Loka Pulih" data-i18n-alt="gal.c.02">
```

**KODE PENGGANTI:**
```html
Pertahankan src, width, height, loading, dan data-i18n-alt; ganti nilai atribut alt="..." dengan deskripsi akurat foto pelanggan (serta ubah teks gal.c.* di assets/js/translations.js).
```
- **Cara memeriksa:** pastikan gambar tampil tanpa ikon broken image dan atribut `alt` sesuai isi foto.

#### I. Structured Data / JSON-LD — Tentang Spa
- **Lokasi file:** `pages/tentang.html`
- **Cari dengan Ctrl+F:** `application/ld+json`

**KODE SAAT INI:**
```html
<script type="application/ld+json">
{
  "@context": "https://schema.org",
  "@type": "BreadcrumbList",
  "itemListElement": [
    {
      "@type": "ListItem",
      "position": 1,
      "name": "Loka Pulih",
      "item": "https://lokapulih-demo.example/"
    },
    {
      "@type": "ListItem",
      "position": 2,
      "name": "Tentang Spa",
      "item": "https://lokapulih-demo.example/pages/tentang.html"
    }
  ]
}
  </script>
```

**KODE PENGGANTI:**
```html
<script type="application/ld+json">
(Ganti URL "lokapulih-demo.example" dengan domain final, sesuaikan "name", "telephone", "address", "openingHours", "priceRange", serta pertanyaan FAQ dengan data resmi bisnis pelanggan.)
</script>
```
- **Yang harus diubah:** hanya data faktual milik bisnis. Jangan menulis rating/review palsu dan pastikan JSON tetap valid (tidak ada koma berlebih).
- **Cara memeriksa:** tempel URL atau kode HTML ke Google Rich Results Test / Schema.org Validator.

#### J. Favicon — Tentang Spa
- **Lokasi file:** `pages/tentang.html`
- **Cari dengan Ctrl+F:** `rel="icon"`

**KODE SAAT INI:**
```html
<link rel="icon" type="image/svg+xml" href="../favicon.svg">
```

**KODE PENGGANTI:**
```html
<link rel="icon" type="image/svg+xml" href="../favicon.svg">
```
- **Yang harus diubah:** ganti file `favicon.svg` di root folder dengan ikon SVG monogram/logo pelanggan (tag `<link>` tidak perlu diubah bila nama file tetap `favicon.svg`).
- **Cara memeriksa:** refresh keras (`Ctrl+Shift+R`) dan pastikan ikon baru tampil di tab browser.

#### K. Breadcrumb & Tautan Internal — Tentang Spa
- **Lokasi file:** `pages/tentang.html`
- **Cari dengan Ctrl+F:** `class="breadcrumb"`

**KODE SAAT INI:**
```html
<nav class="breadcrumb" aria-label="Breadcrumb">
      <a href="../index.html" data-i18n="breadcrumb.home">Beranda</a>
      <span aria-hidden="true">/</span>
      <span data-i18n="nav.about">Tentang Spa</span>
    </nav>
```

**KODE PENGGANTI:**
```html
Pertahankan href="../index.html" jika nama file tidak berubah; ganti teks label bila slug/nama menu diubah di HTML dan di assets/js/translations.js.
```
- **Cara memeriksa:** klik tautan Beranda pada breadcrumb dan pastikan menuju halaman utama.
### Halaman: Daftar Treatment (`pages/treatment.html`)

#### A. Title Tag — Daftar Treatment
- **Lokasi file:** `pages/treatment.html`
- **Cari dengan Ctrl+F:** `<title>`

**KODE SAAT INI:**
```html
<title>Daftar Treatment — Loka Pulih | Pijat, Tubuh, Facial &amp; Ritual</title>
```

**KODE PENGGANTI:**
```html
<title>GANTI_JUDUL_TREATMENT — GANTI_NAMA_BRAND</title>
```
- **Yang harus diubah:** teks di dalam `<title>...</title>` (disarankan 30–60 karakter, unik per halaman, tanpa keyword stuffing). Ingat juga mengganti `meta.*.title` di `assets/js/translations.js` karena JavaScript menyinkronkan `<title>` saat bahasa ID/EN berganti.
- **Cara memeriksa:** buka halaman di browser, cek teks pada tab browser dan View Source (`Ctrl+U`).

#### B. Meta Description — Daftar Treatment
- **Lokasi file:** `pages/treatment.html`
- **Cari dengan Ctrl+F:** `name="description"`

**KODE SAAT INI:**
```html
<meta name="description" content="Jelajahi kurasi perawatan pijat tradisional, lulur rempah, facial botani, dan ritual pemulihan Loka Pulih lengkap dengan filter kategori.">
```

**KODE PENGGANTI:**
```html
<meta name="description" content="GANTI_DENGAN_DESKRIPSI_UNIK_HALAMAN_TREATMENT_120_160_KARAKTER">
```
- **Yang harus diubah:** hanya nilai `content="..."`. Sinkronkan juga `meta.*.desc` di `assets/js/translations.js`.
- **Cara memeriksa:** buka View Source, pastikan hanya ada satu tag `name="description"` dengan deskripsi unik.

#### C. Canonical URL — Daftar Treatment
- **Lokasi file:** `pages/treatment.html`
- **Cari dengan Ctrl+F:** `rel="canonical"`

**KODE SAAT INI:**
```html
<link rel="canonical" href="https://lokapulih-demo.example/pages/treatment.html">
```

**KODE PENGGANTI:**
```html
<link rel="canonical" href="https://GANTI_DENGAN_DOMAIN_FINAL/pages/treatment.html">
```
- **Yang harus diubah:** ganti `lokapulih-demo.example` dengan domain produksi HTTPS final milik pelanggan.
- **Cara memeriksa:** pastikan URL mengarah ke halaman ini sendiri tanpa typo.

#### D. Meta Robots — Daftar Treatment
- **Lokasi file:** `pages/treatment.html`
- **Cari dengan Ctrl+F:** `name="robots"`

**KODE SAAT INI:**
```html
<meta name="robots" content="index, follow">
```

**KODE PENGGANTI:**
```html
<meta name="robots" content="index, follow">
```
- **Yang harus diubah:** biarkan `index, follow` agar halaman dapat diindeks mesin pencari. Gunakan `noindex, nofollow` hanya untuk halaman staging/demo privat.
- **Cara memeriksa:** pastikan website produksi tidak memakai `noindex`.

#### E. Open Graph (Preview WhatsApp/Facebook/LinkedIn) — Daftar Treatment
- **Lokasi file:** `pages/treatment.html`
- **Cari dengan Ctrl+F:** `property="og:type"`

**KODE SAAT INI:**
```html
<meta property="og:type" content="website">
<meta property="og:site_name" content="Loka Pulih">
<meta property="og:title" content="Daftar Treatment — Loka Pulih | Pijat, Tubuh, Facial &amp; Ritual">
<meta property="og:description" content="Jelajahi kurasi perawatan pijat tradisional, lulur rempah, facial botani, dan ritual pemulihan Loka Pulih lengkap dengan filter kategori.">
<meta property="og:url" content="https://lokapulih-demo.example/pages/treatment.html">
<meta property="og:image" content="https://lokapulih-demo.example/assets/images/treatment-massage.webp">
<meta property="og:locale" content="id_ID">
<meta property="og:locale:alternate" content="en_US">
```

**KODE PENGGANTI:**
```html
<meta property="og:type" content="website">
<meta property="og:site_name" content="GANTI_NAMA_BRAND">
<meta property="og:title" content="GANTI_JUDUL_TREATMENT — GANTI_NAMA_BRAND">
<meta property="og:description" content="GANTI_DENGAN_DESKRIPSI_UNIK_HALAMAN_TREATMENT">
<meta property="og:url" content="https://GANTI_DENGAN_DOMAIN_FINAL/pages/treatment.html">
<meta property="og:image" content="https://GANTI_DENGAN_DOMAIN_FINAL/assets/images/GANTI_GAMBAR_OG.webp">
<meta property="og:locale" content="id_ID">
<meta property="og:locale:alternate" content="en_US">
```
- **Yang harus diubah:** `og:site_name`, `og:title`, `og:description`, `og:url`, dan `og:image` (pastikan URL absolut HTTPS yang bisa diakses publik).
- **Cara memeriksa:** uji URL publik menggunakan OpenGraph debugger / pratinjau kirim tautan di WhatsApp.

#### F. Twitter / X Card — Daftar Treatment
- **Lokasi file:** `pages/treatment.html`
- **Cari dengan Ctrl+F:** `name="twitter:card"`

**KODE SAAT INI:**
```html
<meta name="twitter:card" content="summary_large_image">
<meta name="twitter:title" content="Daftar Treatment — Loka Pulih | Pijat, Tubuh, Facial &amp; Ritual">
<meta name="twitter:description" content="Jelajahi kurasi perawatan pijat tradisional, lulur rempah, facial botani, dan ritual pemulihan Loka Pulih lengkap dengan filter kategori.">
<meta name="twitter:image" content="https://lokapulih-demo.example/assets/images/treatment-massage.webp">
```

**KODE PENGGANTI:**
```html
<meta name="twitter:card" content="summary_large_image">
<meta name="twitter:title" content="GANTI_JUDUL_TREATMENT — GANTI_NAMA_BRAND">
<meta name="twitter:description" content="GANTI_DENGAN_DESKRIPSI_UNIK_HALAMAN_TREATMENT">
<meta name="twitter:image" content="https://GANTI_DENGAN_DOMAIN_FINAL/assets/images/GANTI_GAMBAR_OG.webp">
```
- **Yang harus diubah:** nilai `content` pada `twitter:title`, `twitter:description`, dan `twitter:image`. Pertahankan `summary_large_image`.
- **Cara memeriksa:** buka View Source dan pastikan URL gambar memakai domain final.

#### G. Heading Utama (H1 & Contoh H2) — Daftar Treatment
- **Lokasi file:** `pages/treatment.html`
- **Cari dengan Ctrl+F:** `<h1`

**KODE SAAT INI:**
```html
<h1 class="h-page" data-i18n="treat.title">Daftar Treatment</h1>
<h2 class="h-card mb-1" data-i18n="t.1.name">Treatment</h2>
```

**KODE PENGGANTI:**
```html
GANTI_H1_DENGAN_ATRIBUT_DATA_I18N_TETAP_DIJAGA (edit teks default di HTML dan nilainya di assets/js/translations.js)
```
- **Yang harus diubah:** teks judul utama dan subjudul. Pertahankan **hanya satu `<h1>`** per halaman serta atribut `class` dan `data-i18n` agar sistem bilingual dan desain tidak rusak.
- **Cara memeriksa:** buka halaman dalam mode ID dan EN, pastikan hanya ada satu `<h1>` yang tampil wajar.

#### H. Gambar & Alt Text Utama — Daftar Treatment
- **Lokasi file:** `pages/treatment.html`
- **Cari dengan Ctrl+F:** `<img `

**KODE SAAT INI:**
```html
<img src="../assets/images/treatment-massage.webp" width="960" height="712" loading="lazy" alt="Layanan Loka Pulih" data-i18n-alt="gal.c.03">
```

**KODE PENGGANTI:**
```html
Pertahankan src, width, height, loading, dan data-i18n-alt; ganti nilai atribut alt="..." dengan deskripsi akurat foto pelanggan (serta ubah teks gal.c.* di assets/js/translations.js).
```
- **Cara memeriksa:** pastikan gambar tampil tanpa ikon broken image dan atribut `alt` sesuai isi foto.

#### I. Structured Data / JSON-LD — Daftar Treatment
- **Lokasi file:** `pages/treatment.html`
- **Cari dengan Ctrl+F:** `application/ld+json`

**KODE SAAT INI:**
```html
<script type="application/ld+json">
{
  "@context": "https://schema.org",
  "@type": "BreadcrumbList",
  "itemListElement": [
    {
      "@type": "ListItem",
      "position": 1,
      "name": "Loka Pulih",
      "item": "https://lokapulih-demo.example/"
    },
    {
      "@type": "ListItem",
      "position": 2,
      "name": "Daftar Treatment",
      "item": "https://lokapulih-demo.example/pages/treatment.html"
    }
  ]
}
  </script>
```

**KODE PENGGANTI:**
```html
<script type="application/ld+json">
(Ganti URL "lokapulih-demo.example" dengan domain final, sesuaikan "name", "telephone", "address", "openingHours", "priceRange", serta pertanyaan FAQ dengan data resmi bisnis pelanggan.)
</script>
```
- **Yang harus diubah:** hanya data faktual milik bisnis. Jangan menulis rating/review palsu dan pastikan JSON tetap valid (tidak ada koma berlebih).
- **Cara memeriksa:** tempel URL atau kode HTML ke Google Rich Results Test / Schema.org Validator.

#### J. Favicon — Daftar Treatment
- **Lokasi file:** `pages/treatment.html`
- **Cari dengan Ctrl+F:** `rel="icon"`

**KODE SAAT INI:**
```html
<link rel="icon" type="image/svg+xml" href="../favicon.svg">
```

**KODE PENGGANTI:**
```html
<link rel="icon" type="image/svg+xml" href="../favicon.svg">
```
- **Yang harus diubah:** ganti file `favicon.svg` di root folder dengan ikon SVG monogram/logo pelanggan (tag `<link>` tidak perlu diubah bila nama file tetap `favicon.svg`).
- **Cara memeriksa:** refresh keras (`Ctrl+Shift+R`) dan pastikan ikon baru tampil di tab browser.

#### K. Breadcrumb & Tautan Internal — Daftar Treatment
- **Lokasi file:** `pages/treatment.html`
- **Cari dengan Ctrl+F:** `class="breadcrumb"`

**KODE SAAT INI:**
```html
<nav class="breadcrumb" aria-label="Breadcrumb">
      <a href="../index.html" data-i18n="breadcrumb.home">Beranda</a>
      <span aria-hidden="true">/</span>
      <span data-i18n="nav.treatments">Daftar Treatment</span>
    </nav>
```

**KODE PENGGANTI:**
```html
Pertahankan href="../index.html" jika nama file tidak berubah; ganti teks label bila slug/nama menu diubah di HTML dan di assets/js/translations.js.
```
- **Cara memeriksa:** klik tautan Beranda pada breadcrumb dan pastikan menuju halaman utama.
### Halaman: Detail Treatment (`pages/detail-treatment.html`)

#### A. Title Tag — Detail Treatment
- **Lokasi file:** `pages/detail-treatment.html`
- **Cari dengan Ctrl+F:** `<title>`

**KODE SAAT INI:**
```html
<title>Detail Treatment — Loka Pulih | Tahapan, Manfaat &amp; Harga</title>
```

**KODE PENGGANTI:**
```html
<title>GANTI_JUDUL_DETAIL-TREATMENT — GANTI_NAMA_BRAND</title>
```
- **Yang harus diubah:** teks di dalam `<title>...</title>` (disarankan 30–60 karakter, unik per halaman, tanpa keyword stuffing). Ingat juga mengganti `meta.*.title` di `assets/js/translations.js` karena JavaScript menyinkronkan `<title>` saat bahasa ID/EN berganti.
- **Cara memeriksa:** buka halaman di browser, cek teks pada tab browser dan View Source (`Ctrl+U`).

#### B. Meta Description — Detail Treatment
- **Lokasi file:** `pages/detail-treatment.html`
- **Cari dengan Ctrl+F:** `name="description"`

**KODE SAAT INI:**
```html
<meta name="description" content="Rincian lengkap setiap treatment unggulan Loka Pulih: durasi, intensitas tekanan, area tubuh, bahan botani, tahapan perawatan, dan tarif.">
```

**KODE PENGGANTI:**
```html
<meta name="description" content="GANTI_DENGAN_DESKRIPSI_UNIK_HALAMAN_DETAIL-TREATMENT_120_160_KARAKTER">
```
- **Yang harus diubah:** hanya nilai `content="..."`. Sinkronkan juga `meta.*.desc` di `assets/js/translations.js`.
- **Cara memeriksa:** buka View Source, pastikan hanya ada satu tag `name="description"` dengan deskripsi unik.

#### C. Canonical URL — Detail Treatment
- **Lokasi file:** `pages/detail-treatment.html`
- **Cari dengan Ctrl+F:** `rel="canonical"`

**KODE SAAT INI:**
```html
<link rel="canonical" href="https://lokapulih-demo.example/pages/detail-treatment.html">
```

**KODE PENGGANTI:**
```html
<link rel="canonical" href="https://GANTI_DENGAN_DOMAIN_FINAL/pages/detail-treatment.html">
```
- **Yang harus diubah:** ganti `lokapulih-demo.example` dengan domain produksi HTTPS final milik pelanggan.
- **Cara memeriksa:** pastikan URL mengarah ke halaman ini sendiri tanpa typo.

#### D. Meta Robots — Detail Treatment
- **Lokasi file:** `pages/detail-treatment.html`
- **Cari dengan Ctrl+F:** `name="robots"`

**KODE SAAT INI:**
```html
<meta name="robots" content="index, follow">
```

**KODE PENGGANTI:**
```html
<meta name="robots" content="index, follow">
```
- **Yang harus diubah:** biarkan `index, follow` agar halaman dapat diindeks mesin pencari. Gunakan `noindex, nofollow` hanya untuk halaman staging/demo privat.
- **Cara memeriksa:** pastikan website produksi tidak memakai `noindex`.

#### E. Open Graph (Preview WhatsApp/Facebook/LinkedIn) — Detail Treatment
- **Lokasi file:** `pages/detail-treatment.html`
- **Cari dengan Ctrl+F:** `property="og:type"`

**KODE SAAT INI:**
```html
<meta property="og:type" content="website">
<meta property="og:site_name" content="Loka Pulih">
<meta property="og:title" content="Detail Treatment — Loka Pulih | Tahapan, Manfaat &amp; Harga">
<meta property="og:description" content="Rincian lengkap setiap treatment unggulan Loka Pulih: durasi, intensitas tekanan, area tubuh, bahan botani, tahapan perawatan, dan tarif.">
<meta property="og:url" content="https://lokapulih-demo.example/pages/detail-treatment.html">
<meta property="og:image" content="https://lokapulih-demo.example/assets/images/treatment-aromatherapy.webp">
<meta property="og:locale" content="id_ID">
<meta property="og:locale:alternate" content="en_US">
```

**KODE PENGGANTI:**
```html
<meta property="og:type" content="website">
<meta property="og:site_name" content="GANTI_NAMA_BRAND">
<meta property="og:title" content="GANTI_JUDUL_DETAIL-TREATMENT — GANTI_NAMA_BRAND">
<meta property="og:description" content="GANTI_DENGAN_DESKRIPSI_UNIK_HALAMAN_DETAIL-TREATMENT">
<meta property="og:url" content="https://GANTI_DENGAN_DOMAIN_FINAL/pages/detail-treatment.html">
<meta property="og:image" content="https://GANTI_DENGAN_DOMAIN_FINAL/assets/images/GANTI_GAMBAR_OG.webp">
<meta property="og:locale" content="id_ID">
<meta property="og:locale:alternate" content="en_US">
```
- **Yang harus diubah:** `og:site_name`, `og:title`, `og:description`, `og:url`, dan `og:image` (pastikan URL absolut HTTPS yang bisa diakses publik).
- **Cara memeriksa:** uji URL publik menggunakan OpenGraph debugger / pratinjau kirim tautan di WhatsApp.

#### F. Twitter / X Card — Detail Treatment
- **Lokasi file:** `pages/detail-treatment.html`
- **Cari dengan Ctrl+F:** `name="twitter:card"`

**KODE SAAT INI:**
```html
<meta name="twitter:card" content="summary_large_image">
<meta name="twitter:title" content="Detail Treatment — Loka Pulih | Tahapan, Manfaat &amp; Harga">
<meta name="twitter:description" content="Rincian lengkap setiap treatment unggulan Loka Pulih: durasi, intensitas tekanan, area tubuh, bahan botani, tahapan perawatan, dan tarif.">
<meta name="twitter:image" content="https://lokapulih-demo.example/assets/images/treatment-aromatherapy.webp">
```

**KODE PENGGANTI:**
```html
<meta name="twitter:card" content="summary_large_image">
<meta name="twitter:title" content="GANTI_JUDUL_DETAIL-TREATMENT — GANTI_NAMA_BRAND">
<meta name="twitter:description" content="GANTI_DENGAN_DESKRIPSI_UNIK_HALAMAN_DETAIL-TREATMENT">
<meta name="twitter:image" content="https://GANTI_DENGAN_DOMAIN_FINAL/assets/images/GANTI_GAMBAR_OG.webp">
```
- **Yang harus diubah:** nilai `content` pada `twitter:title`, `twitter:description`, dan `twitter:image`. Pertahankan `summary_large_image`.
- **Cara memeriksa:** buka View Source dan pastikan URL gambar memakai domain final.

#### G. Heading Utama (H1 & Contoh H2) — Detail Treatment
- **Lokasi file:** `pages/detail-treatment.html`
- **Cari dengan Ctrl+F:** `<h1`

**KODE SAAT INI:**
```html
<h1 class="h-page" data-i18n="det.title">Detail Treatment Unggulan</h1>
<h2 class="h-section mb-3" data-i18n="det.1.title">Detail Treatment</h2>
```

**KODE PENGGANTI:**
```html
GANTI_H1_DENGAN_ATRIBUT_DATA_I18N_TETAP_DIJAGA (edit teks default di HTML dan nilainya di assets/js/translations.js)
```
- **Yang harus diubah:** teks judul utama dan subjudul. Pertahankan **hanya satu `<h1>`** per halaman serta atribut `class` dan `data-i18n` agar sistem bilingual dan desain tidak rusak.
- **Cara memeriksa:** buka halaman dalam mode ID dan EN, pastikan hanya ada satu `<h1>` yang tampil wajar.

#### H. Gambar & Alt Text Utama — Detail Treatment
- **Lokasi file:** `pages/detail-treatment.html`
- **Cari dengan Ctrl+F:** `<img `

**KODE SAAT INI:**
```html
<img src="../assets/images/treatment-massage.webp" width="960" height="712" loading="lazy" alt="Detail treatment" data-i18n-alt="gal.c.03">
```

**KODE PENGGANTI:**
```html
Pertahankan src, width, height, loading, dan data-i18n-alt; ganti nilai atribut alt="..." dengan deskripsi akurat foto pelanggan (serta ubah teks gal.c.* di assets/js/translations.js).
```
- **Cara memeriksa:** pastikan gambar tampil tanpa ikon broken image dan atribut `alt` sesuai isi foto.

#### I. Structured Data / JSON-LD — Detail Treatment
- **Lokasi file:** `pages/detail-treatment.html`
- **Cari dengan Ctrl+F:** `application/ld+json`

**KODE SAAT INI:**
```html
<script type="application/ld+json">
{
  "@context": "https://schema.org",
  "@type": "BreadcrumbList",
  "itemListElement": [
    {
      "@type": "ListItem",
      "position": 1,
      "name": "Loka Pulih",
      "item": "https://lokapulih-demo.example/"
    },
    {
      "@type": "ListItem",
      "position": 2,
      "name": "Detail Treatment",
      "item": "https://lokapulih-demo.example/pages/detail-treatment.html"
    }
  ]
}
  </script>
```

**KODE PENGGANTI:**
```html
<script type="application/ld+json">
(Ganti URL "lokapulih-demo.example" dengan domain final, sesuaikan "name", "telephone", "address", "openingHours", "priceRange", serta pertanyaan FAQ dengan data resmi bisnis pelanggan.)
</script>
```
- **Yang harus diubah:** hanya data faktual milik bisnis. Jangan menulis rating/review palsu dan pastikan JSON tetap valid (tidak ada koma berlebih).
- **Cara memeriksa:** tempel URL atau kode HTML ke Google Rich Results Test / Schema.org Validator.

#### J. Favicon — Detail Treatment
- **Lokasi file:** `pages/detail-treatment.html`
- **Cari dengan Ctrl+F:** `rel="icon"`

**KODE SAAT INI:**
```html
<link rel="icon" type="image/svg+xml" href="../favicon.svg">
```

**KODE PENGGANTI:**
```html
<link rel="icon" type="image/svg+xml" href="../favicon.svg">
```
- **Yang harus diubah:** ganti file `favicon.svg` di root folder dengan ikon SVG monogram/logo pelanggan (tag `<link>` tidak perlu diubah bila nama file tetap `favicon.svg`).
- **Cara memeriksa:** refresh keras (`Ctrl+Shift+R`) dan pastikan ikon baru tampil di tab browser.

#### K. Breadcrumb & Tautan Internal — Detail Treatment
- **Lokasi file:** `pages/detail-treatment.html`
- **Cari dengan Ctrl+F:** `class="breadcrumb"`

**KODE SAAT INI:**
```html
<nav class="breadcrumb" aria-label="Breadcrumb">
      <a href="../index.html" data-i18n="breadcrumb.home">Beranda</a>
      <span aria-hidden="true">/</span>
      <span data-i18n="nav.detail">Detail Treatment</span>
    </nav>
```

**KODE PENGGANTI:**
```html
Pertahankan href="../index.html" jika nama file tidak berubah; ganti teks label bila slug/nama menu diubah di HTML dan di assets/js/translations.js.
```
- **Cara memeriksa:** klik tautan Beranda pada breadcrumb dan pastikan menuju halaman utama.
### Halaman: Paket Perawatan (`pages/paket.html`)

#### A. Title Tag — Paket Perawatan
- **Lokasi file:** `pages/paket.html`
- **Cari dengan Ctrl+F:** `<title>`

**KODE SAAT INI:**
```html
<title>Paket Perawatan — Loka Pulih | Couple, Relaxation &amp; Signature</title>
```

**KODE PENGGANTI:**
```html
<title>GANTI_JUDUL_PAKET — GANTI_NAMA_BRAND</title>
```
- **Yang harus diubah:** teks di dalam `<title>...</title>` (disarankan 30–60 karakter, unik per halaman, tanpa keyword stuffing). Ingat juga mengganti `meta.*.title` di `assets/js/translations.js` karena JavaScript menyinkronkan `<title>` saat bahasa ID/EN berganti.
- **Cara memeriksa:** buka halaman di browser, cek teks pada tab browser dan View Source (`Ctrl+U`).

#### B. Meta Description — Paket Perawatan
- **Lokasi file:** `pages/paket.html`
- **Cari dengan Ctrl+F:** `name="description"`

**KODE SAAT INI:**
```html
<meta name="description" content="Pilihan paket spa kurasi untuk pasangan, relaksasi setengah hari, dan pemulihan penuh lengkap dengan manfaat serta ketentuan.">
```

**KODE PENGGANTI:**
```html
<meta name="description" content="GANTI_DENGAN_DESKRIPSI_UNIK_HALAMAN_PAKET_120_160_KARAKTER">
```
- **Yang harus diubah:** hanya nilai `content="..."`. Sinkronkan juga `meta.*.desc` di `assets/js/translations.js`.
- **Cara memeriksa:** buka View Source, pastikan hanya ada satu tag `name="description"` dengan deskripsi unik.

#### C. Canonical URL — Paket Perawatan
- **Lokasi file:** `pages/paket.html`
- **Cari dengan Ctrl+F:** `rel="canonical"`

**KODE SAAT INI:**
```html
<link rel="canonical" href="https://lokapulih-demo.example/pages/paket.html">
```

**KODE PENGGANTI:**
```html
<link rel="canonical" href="https://GANTI_DENGAN_DOMAIN_FINAL/pages/paket.html">
```
- **Yang harus diubah:** ganti `lokapulih-demo.example` dengan domain produksi HTTPS final milik pelanggan.
- **Cara memeriksa:** pastikan URL mengarah ke halaman ini sendiri tanpa typo.

#### D. Meta Robots — Paket Perawatan
- **Lokasi file:** `pages/paket.html`
- **Cari dengan Ctrl+F:** `name="robots"`

**KODE SAAT INI:**
```html
<meta name="robots" content="index, follow">
```

**KODE PENGGANTI:**
```html
<meta name="robots" content="index, follow">
```
- **Yang harus diubah:** biarkan `index, follow` agar halaman dapat diindeks mesin pencari. Gunakan `noindex, nofollow` hanya untuk halaman staging/demo privat.
- **Cara memeriksa:** pastikan website produksi tidak memakai `noindex`.

#### E. Open Graph (Preview WhatsApp/Facebook/LinkedIn) — Paket Perawatan
- **Lokasi file:** `pages/paket.html`
- **Cari dengan Ctrl+F:** `property="og:type"`

**KODE SAAT INI:**
```html
<meta property="og:type" content="website">
<meta property="og:site_name" content="Loka Pulih">
<meta property="og:title" content="Paket Perawatan — Loka Pulih | Couple, Relaxation &amp; Signature">
<meta property="og:description" content="Pilihan paket spa kurasi untuk pasangan, relaksasi setengah hari, dan pemulihan penuh lengkap dengan manfaat serta ketentuan.">
<meta property="og:url" content="https://lokapulih-demo.example/pages/paket.html">
<meta property="og:image" content="https://lokapulih-demo.example/assets/images/facility-suite-couple.webp">
<meta property="og:locale" content="id_ID">
<meta property="og:locale:alternate" content="en_US">
```

**KODE PENGGANTI:**
```html
<meta property="og:type" content="website">
<meta property="og:site_name" content="GANTI_NAMA_BRAND">
<meta property="og:title" content="GANTI_JUDUL_PAKET — GANTI_NAMA_BRAND">
<meta property="og:description" content="GANTI_DENGAN_DESKRIPSI_UNIK_HALAMAN_PAKET">
<meta property="og:url" content="https://GANTI_DENGAN_DOMAIN_FINAL/pages/paket.html">
<meta property="og:image" content="https://GANTI_DENGAN_DOMAIN_FINAL/assets/images/GANTI_GAMBAR_OG.webp">
<meta property="og:locale" content="id_ID">
<meta property="og:locale:alternate" content="en_US">
```
- **Yang harus diubah:** `og:site_name`, `og:title`, `og:description`, `og:url`, dan `og:image` (pastikan URL absolut HTTPS yang bisa diakses publik).
- **Cara memeriksa:** uji URL publik menggunakan OpenGraph debugger / pratinjau kirim tautan di WhatsApp.

#### F. Twitter / X Card — Paket Perawatan
- **Lokasi file:** `pages/paket.html`
- **Cari dengan Ctrl+F:** `name="twitter:card"`

**KODE SAAT INI:**
```html
<meta name="twitter:card" content="summary_large_image">
<meta name="twitter:title" content="Paket Perawatan — Loka Pulih | Couple, Relaxation &amp; Signature">
<meta name="twitter:description" content="Pilihan paket spa kurasi untuk pasangan, relaksasi setengah hari, dan pemulihan penuh lengkap dengan manfaat serta ketentuan.">
<meta name="twitter:image" content="https://lokapulih-demo.example/assets/images/facility-suite-couple.webp">
```

**KODE PENGGANTI:**
```html
<meta name="twitter:card" content="summary_large_image">
<meta name="twitter:title" content="GANTI_JUDUL_PAKET — GANTI_NAMA_BRAND">
<meta name="twitter:description" content="GANTI_DENGAN_DESKRIPSI_UNIK_HALAMAN_PAKET">
<meta name="twitter:image" content="https://GANTI_DENGAN_DOMAIN_FINAL/assets/images/GANTI_GAMBAR_OG.webp">
```
- **Yang harus diubah:** nilai `content` pada `twitter:title`, `twitter:description`, dan `twitter:image`. Pertahankan `summary_large_image`.
- **Cara memeriksa:** buka View Source dan pastikan URL gambar memakai domain final.

#### G. Heading Utama (H1 & Contoh H2) — Paket Perawatan
- **Lokasi file:** `pages/paket.html`
- **Cari dengan Ctrl+F:** `<h1`

**KODE SAAT INI:**
```html
<h1 class="h-page" data-i18n="pkg.title">Paket Perawatan</h1>
<h2 class="h-card mb-1" data-i18n="pkg.1.name">Jeda Senja</h2>
```

**KODE PENGGANTI:**
```html
GANTI_H1_DENGAN_ATRIBUT_DATA_I18N_TETAP_DIJAGA (edit teks default di HTML dan nilainya di assets/js/translations.js)
```
- **Yang harus diubah:** teks judul utama dan subjudul. Pertahankan **hanya satu `<h1>`** per halaman serta atribut `class` dan `data-i18n` agar sistem bilingual dan desain tidak rusak.
- **Cara memeriksa:** buka halaman dalam mode ID dan EN, pastikan hanya ada satu `<h1>` yang tampil wajar.

#### H. Gambar & Alt Text Utama — Paket Perawatan
- **Lokasi file:** `pages/paket.html`
- **Cari dengan Ctrl+F:** `<img `

**KODE SAAT INI:**
```html
<img src="../assets/images/treatment-aromatherapy.webp" width="960" height="712" loading="lazy" alt="Paket Jeda Senja Loka Pulih" data-i18n-alt="gal.c.04">
```

**KODE PENGGANTI:**
```html
Pertahankan src, width, height, loading, dan data-i18n-alt; ganti nilai atribut alt="..." dengan deskripsi akurat foto pelanggan (serta ubah teks gal.c.* di assets/js/translations.js).
```
- **Cara memeriksa:** pastikan gambar tampil tanpa ikon broken image dan atribut `alt` sesuai isi foto.

#### I. Structured Data / JSON-LD — Paket Perawatan
- **Lokasi file:** `pages/paket.html`
- **Cari dengan Ctrl+F:** `application/ld+json`

**KODE SAAT INI:**
```html
<script type="application/ld+json">
{
  "@context": "https://schema.org",
  "@type": "BreadcrumbList",
  "itemListElement": [
    {
      "@type": "ListItem",
      "position": 1,
      "name": "Loka Pulih",
      "item": "https://lokapulih-demo.example/"
    },
    {
      "@type": "ListItem",
      "position": 2,
      "name": "Paket Perawatan",
      "item": "https://lokapulih-demo.example/pages/paket.html"
    }
  ]
}
  </script>
```

**KODE PENGGANTI:**
```html
<script type="application/ld+json">
(Ganti URL "lokapulih-demo.example" dengan domain final, sesuaikan "name", "telephone", "address", "openingHours", "priceRange", serta pertanyaan FAQ dengan data resmi bisnis pelanggan.)
</script>
```
- **Yang harus diubah:** hanya data faktual milik bisnis. Jangan menulis rating/review palsu dan pastikan JSON tetap valid (tidak ada koma berlebih).
- **Cara memeriksa:** tempel URL atau kode HTML ke Google Rich Results Test / Schema.org Validator.

#### J. Favicon — Paket Perawatan
- **Lokasi file:** `pages/paket.html`
- **Cari dengan Ctrl+F:** `rel="icon"`

**KODE SAAT INI:**
```html
<link rel="icon" type="image/svg+xml" href="../favicon.svg">
```

**KODE PENGGANTI:**
```html
<link rel="icon" type="image/svg+xml" href="../favicon.svg">
```
- **Yang harus diubah:** ganti file `favicon.svg` di root folder dengan ikon SVG monogram/logo pelanggan (tag `<link>` tidak perlu diubah bila nama file tetap `favicon.svg`).
- **Cara memeriksa:** refresh keras (`Ctrl+Shift+R`) dan pastikan ikon baru tampil di tab browser.

#### K. Breadcrumb & Tautan Internal — Paket Perawatan
- **Lokasi file:** `pages/paket.html`
- **Cari dengan Ctrl+F:** `class="breadcrumb"`

**KODE SAAT INI:**
```html
<nav class="breadcrumb" aria-label="Breadcrumb">
      <a href="../index.html" data-i18n="breadcrumb.home">Beranda</a>
      <span aria-hidden="true">/</span>
      <span data-i18n="nav.packages">Paket Perawatan</span>
    </nav>
```

**KODE PENGGANTI:**
```html
Pertahankan href="../index.html" jika nama file tidak berubah; ganti teks label bila slug/nama menu diubah di HTML dan di assets/js/translations.js.
```
- **Cara memeriksa:** klik tautan Beranda pada breadcrumb dan pastikan menuju halaman utama.
### Halaman: Terapis & Keahlian (`pages/terapis.html`)

#### A. Title Tag — Terapis & Keahlian
- **Lokasi file:** `pages/terapis.html`
- **Cari dengan Ctrl+F:** `<title>`

**KODE SAAT INI:**
```html
<title>Terapis &amp; Keahlian — Loka Pulih | Praktisi Wellness Terlatih</title>
```

**KODE PENGGANTI:**
```html
<title>GANTI_JUDUL_TERAPIS — GANTI_NAMA_BRAND</title>
```
- **Yang harus diubah:** teks di dalam `<title>...</title>` (disarankan 30–60 karakter, unik per halaman, tanpa keyword stuffing). Ingat juga mengganti `meta.*.title` di `assets/js/translations.js` karena JavaScript menyinkronkan `<title>` saat bahasa ID/EN berganti.
- **Cara memeriksa:** buka halaman di browser, cek teks pada tab browser dan View Source (`Ctrl+U`).

#### B. Meta Description — Terapis & Keahlian
- **Lokasi file:** `pages/terapis.html`
- **Cari dengan Ctrl+F:** `name="description"`

**KODE SAAT INI:**
```html
<meta name="description" content="Temui tim terapis Loka Pulih beserta spesialisasi pijat, pelatihan anatomi, perawatan wajah botani, dan standar etika sesi.">
```

**KODE PENGGANTI:**
```html
<meta name="description" content="GANTI_DENGAN_DESKRIPSI_UNIK_HALAMAN_TERAPIS_120_160_KARAKTER">
```
- **Yang harus diubah:** hanya nilai `content="..."`. Sinkronkan juga `meta.*.desc` di `assets/js/translations.js`.
- **Cara memeriksa:** buka View Source, pastikan hanya ada satu tag `name="description"` dengan deskripsi unik.

#### C. Canonical URL — Terapis & Keahlian
- **Lokasi file:** `pages/terapis.html`
- **Cari dengan Ctrl+F:** `rel="canonical"`

**KODE SAAT INI:**
```html
<link rel="canonical" href="https://lokapulih-demo.example/pages/terapis.html">
```

**KODE PENGGANTI:**
```html
<link rel="canonical" href="https://GANTI_DENGAN_DOMAIN_FINAL/pages/terapis.html">
```
- **Yang harus diubah:** ganti `lokapulih-demo.example` dengan domain produksi HTTPS final milik pelanggan.
- **Cara memeriksa:** pastikan URL mengarah ke halaman ini sendiri tanpa typo.

#### D. Meta Robots — Terapis & Keahlian
- **Lokasi file:** `pages/terapis.html`
- **Cari dengan Ctrl+F:** `name="robots"`

**KODE SAAT INI:**
```html
<meta name="robots" content="index, follow">
```

**KODE PENGGANTI:**
```html
<meta name="robots" content="index, follow">
```
- **Yang harus diubah:** biarkan `index, follow` agar halaman dapat diindeks mesin pencari. Gunakan `noindex, nofollow` hanya untuk halaman staging/demo privat.
- **Cara memeriksa:** pastikan website produksi tidak memakai `noindex`.

#### E. Open Graph (Preview WhatsApp/Facebook/LinkedIn) — Terapis & Keahlian
- **Lokasi file:** `pages/terapis.html`
- **Cari dengan Ctrl+F:** `property="og:type"`

**KODE SAAT INI:**
```html
<meta property="og:type" content="website">
<meta property="og:site_name" content="Loka Pulih">
<meta property="og:title" content="Terapis &amp; Keahlian — Loka Pulih | Praktisi Wellness Terlatih">
<meta property="og:description" content="Temui tim terapis Loka Pulih beserta spesialisasi pijat, pelatihan anatomi, perawatan wajah botani, dan standar etika sesi.">
<meta property="og:url" content="https://lokapulih-demo.example/pages/terapis.html">
<meta property="og:image" content="https://lokapulih-demo.example/assets/images/therapist-ratna.webp">
<meta property="og:locale" content="id_ID">
<meta property="og:locale:alternate" content="en_US">
```

**KODE PENGGANTI:**
```html
<meta property="og:type" content="website">
<meta property="og:site_name" content="GANTI_NAMA_BRAND">
<meta property="og:title" content="GANTI_JUDUL_TERAPIS — GANTI_NAMA_BRAND">
<meta property="og:description" content="GANTI_DENGAN_DESKRIPSI_UNIK_HALAMAN_TERAPIS">
<meta property="og:url" content="https://GANTI_DENGAN_DOMAIN_FINAL/pages/terapis.html">
<meta property="og:image" content="https://GANTI_DENGAN_DOMAIN_FINAL/assets/images/GANTI_GAMBAR_OG.webp">
<meta property="og:locale" content="id_ID">
<meta property="og:locale:alternate" content="en_US">
```
- **Yang harus diubah:** `og:site_name`, `og:title`, `og:description`, `og:url`, dan `og:image` (pastikan URL absolut HTTPS yang bisa diakses publik).
- **Cara memeriksa:** uji URL publik menggunakan OpenGraph debugger / pratinjau kirim tautan di WhatsApp.

#### F. Twitter / X Card — Terapis & Keahlian
- **Lokasi file:** `pages/terapis.html`
- **Cari dengan Ctrl+F:** `name="twitter:card"`

**KODE SAAT INI:**
```html
<meta name="twitter:card" content="summary_large_image">
<meta name="twitter:title" content="Terapis &amp; Keahlian — Loka Pulih | Praktisi Wellness Terlatih">
<meta name="twitter:description" content="Temui tim terapis Loka Pulih beserta spesialisasi pijat, pelatihan anatomi, perawatan wajah botani, dan standar etika sesi.">
<meta name="twitter:image" content="https://lokapulih-demo.example/assets/images/therapist-ratna.webp">
```

**KODE PENGGANTI:**
```html
<meta name="twitter:card" content="summary_large_image">
<meta name="twitter:title" content="GANTI_JUDUL_TERAPIS — GANTI_NAMA_BRAND">
<meta name="twitter:description" content="GANTI_DENGAN_DESKRIPSI_UNIK_HALAMAN_TERAPIS">
<meta name="twitter:image" content="https://GANTI_DENGAN_DOMAIN_FINAL/assets/images/GANTI_GAMBAR_OG.webp">
```
- **Yang harus diubah:** nilai `content` pada `twitter:title`, `twitter:description`, dan `twitter:image`. Pertahankan `summary_large_image`.
- **Cara memeriksa:** buka View Source dan pastikan URL gambar memakai domain final.

#### G. Heading Utama (H1 & Contoh H2) — Terapis & Keahlian
- **Lokasi file:** `pages/terapis.html`
- **Cari dengan Ctrl+F:** `<h1`

**KODE SAAT INI:**
```html
<h1 class="h-page" data-i18n="ther.title">Terapis & Keahlian</h1>
<h2 class="h-card mb-1" data-i18n="ther.1.name">Ratna Kusuma</h2>
```

**KODE PENGGANTI:**
```html
GANTI_H1_DENGAN_ATRIBUT_DATA_I18N_TETAP_DIJAGA (edit teks default di HTML dan nilainya di assets/js/translations.js)
```
- **Yang harus diubah:** teks judul utama dan subjudul. Pertahankan **hanya satu `<h1>`** per halaman serta atribut `class` dan `data-i18n` agar sistem bilingual dan desain tidak rusak.
- **Cara memeriksa:** buka halaman dalam mode ID dan EN, pastikan hanya ada satu `<h1>` yang tampil wajar.

#### H. Gambar & Alt Text Utama — Terapis & Keahlian
- **Lokasi file:** `pages/terapis.html`
- **Cari dengan Ctrl+F:** `<img `

**KODE SAAT INI:**
```html
<img src="../assets/images/therapist-ratna.webp" width="960" height="712" loading="lazy" alt="Ratna Kusuma, Lead Holistic Therapist" data-i18n-alt="gal.c.15">
```

**KODE PENGGANTI:**
```html
Pertahankan src, width, height, loading, dan data-i18n-alt; ganti nilai atribut alt="..." dengan deskripsi akurat foto pelanggan (serta ubah teks gal.c.* di assets/js/translations.js).
```
- **Cara memeriksa:** pastikan gambar tampil tanpa ikon broken image dan atribut `alt` sesuai isi foto.

#### I. Structured Data / JSON-LD — Terapis & Keahlian
- **Lokasi file:** `pages/terapis.html`
- **Cari dengan Ctrl+F:** `application/ld+json`

**KODE SAAT INI:**
```html
<script type="application/ld+json">
{
  "@context": "https://schema.org",
  "@type": "BreadcrumbList",
  "itemListElement": [
    {
      "@type": "ListItem",
      "position": 1,
      "name": "Loka Pulih",
      "item": "https://lokapulih-demo.example/"
    },
    {
      "@type": "ListItem",
      "position": 2,
      "name": "Terapis & Keahlian",
      "item": "https://lokapulih-demo.example/pages/terapis.html"
    }
  ]
}
  </script>
```

**KODE PENGGANTI:**
```html
<script type="application/ld+json">
(Ganti URL "lokapulih-demo.example" dengan domain final, sesuaikan "name", "telephone", "address", "openingHours", "priceRange", serta pertanyaan FAQ dengan data resmi bisnis pelanggan.)
</script>
```
- **Yang harus diubah:** hanya data faktual milik bisnis. Jangan menulis rating/review palsu dan pastikan JSON tetap valid (tidak ada koma berlebih).
- **Cara memeriksa:** tempel URL atau kode HTML ke Google Rich Results Test / Schema.org Validator.

#### J. Favicon — Terapis & Keahlian
- **Lokasi file:** `pages/terapis.html`
- **Cari dengan Ctrl+F:** `rel="icon"`

**KODE SAAT INI:**
```html
<link rel="icon" type="image/svg+xml" href="../favicon.svg">
```

**KODE PENGGANTI:**
```html
<link rel="icon" type="image/svg+xml" href="../favicon.svg">
```
- **Yang harus diubah:** ganti file `favicon.svg` di root folder dengan ikon SVG monogram/logo pelanggan (tag `<link>` tidak perlu diubah bila nama file tetap `favicon.svg`).
- **Cara memeriksa:** refresh keras (`Ctrl+Shift+R`) dan pastikan ikon baru tampil di tab browser.

#### K. Breadcrumb & Tautan Internal — Terapis & Keahlian
- **Lokasi file:** `pages/terapis.html`
- **Cari dengan Ctrl+F:** `class="breadcrumb"`

**KODE SAAT INI:**
```html
<nav class="breadcrumb" aria-label="Breadcrumb">
      <a href="../index.html" data-i18n="breadcrumb.home">Beranda</a>
      <span aria-hidden="true">/</span>
      <span data-i18n="nav.therapists">Terapis & Keahlian</span>
    </nav>
```

**KODE PENGGANTI:**
```html
Pertahankan href="../index.html" jika nama file tidak berubah; ganti teks label bila slug/nama menu diubah di HTML dan di assets/js/translations.js.
```
- **Cara memeriksa:** klik tautan Beranda pada breadcrumb dan pastikan menuju halaman utama.
### Halaman: Fasilitas Spa (`pages/fasilitas.html`)

#### A. Title Tag — Fasilitas Spa
- **Lokasi file:** `pages/fasilitas.html`
- **Cari dengan Ctrl+F:** `<title>`

**KODE SAAT INI:**
```html
<title>Fasilitas Spa — Loka Pulih | Suite, Sauna, Shower &amp; Lounge</title>
```

**KODE PENGGANTI:**
```html
<title>GANTI_JUDUL_FASILITAS — GANTI_NAMA_BRAND</title>
```
- **Yang harus diubah:** teks di dalam `<title>...</title>` (disarankan 30–60 karakter, unik per halaman, tanpa keyword stuffing). Ingat juga mengganti `meta.*.title` di `assets/js/translations.js` karena JavaScript menyinkronkan `<title>` saat bahasa ID/EN berganti.
- **Cara memeriksa:** buka halaman di browser, cek teks pada tab browser dan View Source (`Ctrl+U`).

#### B. Meta Description — Fasilitas Spa
- **Lokasi file:** `pages/fasilitas.html`
- **Cari dengan Ctrl+F:** `name="description"`

**KODE SAAT INI:**
```html
<meta name="description" content="Lihat ruang treatment privat, suite pasangan dengan bak batu, sauna kayu kering, pancuran taman hujan, dan lounge teh herbal.">
```

**KODE PENGGANTI:**
```html
<meta name="description" content="GANTI_DENGAN_DESKRIPSI_UNIK_HALAMAN_FASILITAS_120_160_KARAKTER">
```
- **Yang harus diubah:** hanya nilai `content="..."`. Sinkronkan juga `meta.*.desc` di `assets/js/translations.js`.
- **Cara memeriksa:** buka View Source, pastikan hanya ada satu tag `name="description"` dengan deskripsi unik.

#### C. Canonical URL — Fasilitas Spa
- **Lokasi file:** `pages/fasilitas.html`
- **Cari dengan Ctrl+F:** `rel="canonical"`

**KODE SAAT INI:**
```html
<link rel="canonical" href="https://lokapulih-demo.example/pages/fasilitas.html">
```

**KODE PENGGANTI:**
```html
<link rel="canonical" href="https://GANTI_DENGAN_DOMAIN_FINAL/pages/fasilitas.html">
```
- **Yang harus diubah:** ganti `lokapulih-demo.example` dengan domain produksi HTTPS final milik pelanggan.
- **Cara memeriksa:** pastikan URL mengarah ke halaman ini sendiri tanpa typo.

#### D. Meta Robots — Fasilitas Spa
- **Lokasi file:** `pages/fasilitas.html`
- **Cari dengan Ctrl+F:** `name="robots"`

**KODE SAAT INI:**
```html
<meta name="robots" content="index, follow">
```

**KODE PENGGANTI:**
```html
<meta name="robots" content="index, follow">
```
- **Yang harus diubah:** biarkan `index, follow` agar halaman dapat diindeks mesin pencari. Gunakan `noindex, nofollow` hanya untuk halaman staging/demo privat.
- **Cara memeriksa:** pastikan website produksi tidak memakai `noindex`.

#### E. Open Graph (Preview WhatsApp/Facebook/LinkedIn) — Fasilitas Spa
- **Lokasi file:** `pages/fasilitas.html`
- **Cari dengan Ctrl+F:** `property="og:type"`

**KODE SAAT INI:**
```html
<meta property="og:type" content="website">
<meta property="og:site_name" content="Loka Pulih">
<meta property="og:title" content="Fasilitas Spa — Loka Pulih | Suite, Sauna, Shower &amp; Lounge">
<meta property="og:description" content="Lihat ruang treatment privat, suite pasangan dengan bak batu, sauna kayu kering, pancuran taman hujan, dan lounge teh herbal.">
<meta property="og:url" content="https://lokapulih-demo.example/pages/fasilitas.html">
<meta property="og:image" content="https://lokapulih-demo.example/assets/images/facility-suite-single.webp">
<meta property="og:locale" content="id_ID">
<meta property="og:locale:alternate" content="en_US">
```

**KODE PENGGANTI:**
```html
<meta property="og:type" content="website">
<meta property="og:site_name" content="GANTI_NAMA_BRAND">
<meta property="og:title" content="GANTI_JUDUL_FASILITAS — GANTI_NAMA_BRAND">
<meta property="og:description" content="GANTI_DENGAN_DESKRIPSI_UNIK_HALAMAN_FASILITAS">
<meta property="og:url" content="https://GANTI_DENGAN_DOMAIN_FINAL/pages/fasilitas.html">
<meta property="og:image" content="https://GANTI_DENGAN_DOMAIN_FINAL/assets/images/GANTI_GAMBAR_OG.webp">
<meta property="og:locale" content="id_ID">
<meta property="og:locale:alternate" content="en_US">
```
- **Yang harus diubah:** `og:site_name`, `og:title`, `og:description`, `og:url`, dan `og:image` (pastikan URL absolut HTTPS yang bisa diakses publik).
- **Cara memeriksa:** uji URL publik menggunakan OpenGraph debugger / pratinjau kirim tautan di WhatsApp.

#### F. Twitter / X Card — Fasilitas Spa
- **Lokasi file:** `pages/fasilitas.html`
- **Cari dengan Ctrl+F:** `name="twitter:card"`

**KODE SAAT INI:**
```html
<meta name="twitter:card" content="summary_large_image">
<meta name="twitter:title" content="Fasilitas Spa — Loka Pulih | Suite, Sauna, Shower &amp; Lounge">
<meta name="twitter:description" content="Lihat ruang treatment privat, suite pasangan dengan bak batu, sauna kayu kering, pancuran taman hujan, dan lounge teh herbal.">
<meta name="twitter:image" content="https://lokapulih-demo.example/assets/images/facility-suite-single.webp">
```

**KODE PENGGANTI:**
```html
<meta name="twitter:card" content="summary_large_image">
<meta name="twitter:title" content="GANTI_JUDUL_FASILITAS — GANTI_NAMA_BRAND">
<meta name="twitter:description" content="GANTI_DENGAN_DESKRIPSI_UNIK_HALAMAN_FASILITAS">
<meta name="twitter:image" content="https://GANTI_DENGAN_DOMAIN_FINAL/assets/images/GANTI_GAMBAR_OG.webp">
```
- **Yang harus diubah:** nilai `content` pada `twitter:title`, `twitter:description`, dan `twitter:image`. Pertahankan `summary_large_image`.
- **Cara memeriksa:** buka View Source dan pastikan URL gambar memakai domain final.

#### G. Heading Utama (H1 & Contoh H2) — Fasilitas Spa
- **Lokasi file:** `pages/fasilitas.html`
- **Cari dengan Ctrl+F:** `<h1`

**KODE SAAT INI:**
```html
<h1 class="h-page" data-i18n="fac.title">Fasilitas Spa</h1>
<h2 class="h-section mb-3" data-i18n="fac.1.t">Ruang</h2>
```

**KODE PENGGANTI:**
```html
GANTI_H1_DENGAN_ATRIBUT_DATA_I18N_TETAP_DIJAGA (edit teks default di HTML dan nilainya di assets/js/translations.js)
```
- **Yang harus diubah:** teks judul utama dan subjudul. Pertahankan **hanya satu `<h1>`** per halaman serta atribut `class` dan `data-i18n` agar sistem bilingual dan desain tidak rusak.
- **Cara memeriksa:** buka halaman dalam mode ID dan EN, pastikan hanya ada satu `<h1>` yang tampil wajar.

#### H. Gambar & Alt Text Utama — Fasilitas Spa
- **Lokasi file:** `pages/fasilitas.html`
- **Cari dengan Ctrl+F:** `<img `

**KODE SAAT INI:**
```html
<img src="../assets/images/facility-suite-single.webp" width="960" height="712" loading="lazy" alt="Fasilitas Loka Pulih" data-i18n-alt="gal.c.07">
```

**KODE PENGGANTI:**
```html
Pertahankan src, width, height, loading, dan data-i18n-alt; ganti nilai atribut alt="..." dengan deskripsi akurat foto pelanggan (serta ubah teks gal.c.* di assets/js/translations.js).
```
- **Cara memeriksa:** pastikan gambar tampil tanpa ikon broken image dan atribut `alt` sesuai isi foto.

#### I. Structured Data / JSON-LD — Fasilitas Spa
- **Lokasi file:** `pages/fasilitas.html`
- **Cari dengan Ctrl+F:** `application/ld+json`

**KODE SAAT INI:**
```html
<script type="application/ld+json">
{
  "@context": "https://schema.org",
  "@type": "BreadcrumbList",
  "itemListElement": [
    {
      "@type": "ListItem",
      "position": 1,
      "name": "Loka Pulih",
      "item": "https://lokapulih-demo.example/"
    },
    {
      "@type": "ListItem",
      "position": 2,
      "name": "Fasilitas Spa",
      "item": "https://lokapulih-demo.example/pages/fasilitas.html"
    }
  ]
}
  </script>
```

**KODE PENGGANTI:**
```html
<script type="application/ld+json">
(Ganti URL "lokapulih-demo.example" dengan domain final, sesuaikan "name", "telephone", "address", "openingHours", "priceRange", serta pertanyaan FAQ dengan data resmi bisnis pelanggan.)
</script>
```
- **Yang harus diubah:** hanya data faktual milik bisnis. Jangan menulis rating/review palsu dan pastikan JSON tetap valid (tidak ada koma berlebih).
- **Cara memeriksa:** tempel URL atau kode HTML ke Google Rich Results Test / Schema.org Validator.

#### J. Favicon — Fasilitas Spa
- **Lokasi file:** `pages/fasilitas.html`
- **Cari dengan Ctrl+F:** `rel="icon"`

**KODE SAAT INI:**
```html
<link rel="icon" type="image/svg+xml" href="../favicon.svg">
```

**KODE PENGGANTI:**
```html
<link rel="icon" type="image/svg+xml" href="../favicon.svg">
```
- **Yang harus diubah:** ganti file `favicon.svg` di root folder dengan ikon SVG monogram/logo pelanggan (tag `<link>` tidak perlu diubah bila nama file tetap `favicon.svg`).
- **Cara memeriksa:** refresh keras (`Ctrl+Shift+R`) dan pastikan ikon baru tampil di tab browser.

#### K. Breadcrumb & Tautan Internal — Fasilitas Spa
- **Lokasi file:** `pages/fasilitas.html`
- **Cari dengan Ctrl+F:** `class="breadcrumb"`

**KODE SAAT INI:**
```html
<nav class="breadcrumb" aria-label="Breadcrumb">
      <a href="../index.html" data-i18n="breadcrumb.home">Beranda</a>
      <span aria-hidden="true">/</span>
      <span data-i18n="nav.facilities">Fasilitas Spa</span>
    </nav>
```

**KODE PENGGANTI:**
```html
Pertahankan href="../index.html" jika nama file tidak berubah; ganti teks label bila slug/nama menu diubah di HTML dan di assets/js/translations.js.
```
- **Cara memeriksa:** klik tautan Beranda pada breadcrumb dan pastikan menuju halaman utama.
### Halaman: Pengalaman & Ritual (`pages/pengalaman.html`)

#### A. Title Tag — Pengalaman & Ritual
- **Lokasi file:** `pages/pengalaman.html`
- **Cari dengan Ctrl+F:** `<title>`

**KODE SAAT INI:**
```html
<title>Pengalaman &amp; Ritual — Loka Pulih | Alur Kedatangan hingga Aftercare</title>
```

**KODE PENGGANTI:**
```html
<title>GANTI_JUDUL_PENGALAMAN — GANTI_NAMA_BRAND</title>
```
- **Yang harus diubah:** teks di dalam `<title>...</title>` (disarankan 30–60 karakter, unik per halaman, tanpa keyword stuffing). Ingat juga mengganti `meta.*.title` di `assets/js/translations.js` karena JavaScript menyinkronkan `<title>` saat bahasa ID/EN berganti.
- **Cara memeriksa:** buka halaman di browser, cek teks pada tab browser dan View Source (`Ctrl+U`).

#### B. Meta Description — Pengalaman & Ritual
- **Lokasi file:** `pages/pengalaman.html`
- **Cari dengan Ctrl+F:** `name="description"`

**KODE SAAT INI:**
```html
<meta name="description" content="Pahami alur kunjungan Anda di Loka Pulih mulai dari penyambutan, konsultasi aroma, persiapan, sesi terapi, hingga hidangan teh pemulihan.">
```

**KODE PENGGANTI:**
```html
<meta name="description" content="GANTI_DENGAN_DESKRIPSI_UNIK_HALAMAN_PENGALAMAN_120_160_KARAKTER">
```
- **Yang harus diubah:** hanya nilai `content="..."`. Sinkronkan juga `meta.*.desc` di `assets/js/translations.js`.
- **Cara memeriksa:** buka View Source, pastikan hanya ada satu tag `name="description"` dengan deskripsi unik.

#### C. Canonical URL — Pengalaman & Ritual
- **Lokasi file:** `pages/pengalaman.html`
- **Cari dengan Ctrl+F:** `rel="canonical"`

**KODE SAAT INI:**
```html
<link rel="canonical" href="https://lokapulih-demo.example/pages/pengalaman.html">
```

**KODE PENGGANTI:**
```html
<link rel="canonical" href="https://GANTI_DENGAN_DOMAIN_FINAL/pages/pengalaman.html">
```
- **Yang harus diubah:** ganti `lokapulih-demo.example` dengan domain produksi HTTPS final milik pelanggan.
- **Cara memeriksa:** pastikan URL mengarah ke halaman ini sendiri tanpa typo.

#### D. Meta Robots — Pengalaman & Ritual
- **Lokasi file:** `pages/pengalaman.html`
- **Cari dengan Ctrl+F:** `name="robots"`

**KODE SAAT INI:**
```html
<meta name="robots" content="index, follow">
```

**KODE PENGGANTI:**
```html
<meta name="robots" content="index, follow">
```
- **Yang harus diubah:** biarkan `index, follow` agar halaman dapat diindeks mesin pencari. Gunakan `noindex, nofollow` hanya untuk halaman staging/demo privat.
- **Cara memeriksa:** pastikan website produksi tidak memakai `noindex`.

#### E. Open Graph (Preview WhatsApp/Facebook/LinkedIn) — Pengalaman & Ritual
- **Lokasi file:** `pages/pengalaman.html`
- **Cari dengan Ctrl+F:** `property="og:type"`

**KODE SAAT INI:**
```html
<meta property="og:type" content="website">
<meta property="og:site_name" content="Loka Pulih">
<meta property="og:title" content="Pengalaman &amp; Ritual — Loka Pulih | Alur Kedatangan hingga Aftercare">
<meta property="og:description" content="Pahami alur kunjungan Anda di Loka Pulih mulai dari penyambutan, konsultasi aroma, persiapan, sesi terapi, hingga hidangan teh pemulihan.">
<meta property="og:url" content="https://lokapulih-demo.example/pages/pengalaman.html">
<meta property="og:image" content="https://lokapulih-demo.example/assets/images/ritual-footbath.webp">
<meta property="og:locale" content="id_ID">
<meta property="og:locale:alternate" content="en_US">
```

**KODE PENGGANTI:**
```html
<meta property="og:type" content="website">
<meta property="og:site_name" content="GANTI_NAMA_BRAND">
<meta property="og:title" content="GANTI_JUDUL_PENGALAMAN — GANTI_NAMA_BRAND">
<meta property="og:description" content="GANTI_DENGAN_DESKRIPSI_UNIK_HALAMAN_PENGALAMAN">
<meta property="og:url" content="https://GANTI_DENGAN_DOMAIN_FINAL/pages/pengalaman.html">
<meta property="og:image" content="https://GANTI_DENGAN_DOMAIN_FINAL/assets/images/GANTI_GAMBAR_OG.webp">
<meta property="og:locale" content="id_ID">
<meta property="og:locale:alternate" content="en_US">
```
- **Yang harus diubah:** `og:site_name`, `og:title`, `og:description`, `og:url`, dan `og:image` (pastikan URL absolut HTTPS yang bisa diakses publik).
- **Cara memeriksa:** uji URL publik menggunakan OpenGraph debugger / pratinjau kirim tautan di WhatsApp.

#### F. Twitter / X Card — Pengalaman & Ritual
- **Lokasi file:** `pages/pengalaman.html`
- **Cari dengan Ctrl+F:** `name="twitter:card"`

**KODE SAAT INI:**
```html
<meta name="twitter:card" content="summary_large_image">
<meta name="twitter:title" content="Pengalaman &amp; Ritual — Loka Pulih | Alur Kedatangan hingga Aftercare">
<meta name="twitter:description" content="Pahami alur kunjungan Anda di Loka Pulih mulai dari penyambutan, konsultasi aroma, persiapan, sesi terapi, hingga hidangan teh pemulihan.">
<meta name="twitter:image" content="https://lokapulih-demo.example/assets/images/ritual-footbath.webp">
```

**KODE PENGGANTI:**
```html
<meta name="twitter:card" content="summary_large_image">
<meta name="twitter:title" content="GANTI_JUDUL_PENGALAMAN — GANTI_NAMA_BRAND">
<meta name="twitter:description" content="GANTI_DENGAN_DESKRIPSI_UNIK_HALAMAN_PENGALAMAN">
<meta name="twitter:image" content="https://GANTI_DENGAN_DOMAIN_FINAL/assets/images/GANTI_GAMBAR_OG.webp">
```
- **Yang harus diubah:** nilai `content` pada `twitter:title`, `twitter:description`, dan `twitter:image`. Pertahankan `summary_large_image`.
- **Cara memeriksa:** buka View Source dan pastikan URL gambar memakai domain final.

#### G. Heading Utama (H1 & Contoh H2) — Pengalaman & Ritual
- **Lokasi file:** `pages/pengalaman.html`
- **Cari dengan Ctrl+F:** `<h1`

**KODE SAAT INI:**
```html
<h1 class="h-page" data-i18n="exp.title">Pengalaman & Ritual</h1>
<h2 class="h-card mb-2" data-i18n="exp.s1.t">Tahap 01</h2>
```

**KODE PENGGANTI:**
```html
GANTI_H1_DENGAN_ATRIBUT_DATA_I18N_TETAP_DIJAGA (edit teks default di HTML dan nilainya di assets/js/translations.js)
```
- **Yang harus diubah:** teks judul utama dan subjudul. Pertahankan **hanya satu `<h1>`** per halaman serta atribut `class` dan `data-i18n` agar sistem bilingual dan desain tidak rusak.
- **Cara memeriksa:** buka halaman dalam mode ID dan EN, pastikan hanya ada satu `<h1>` yang tampil wajar.

#### H. Gambar & Alt Text Utama — Pengalaman & Ritual
- **Lokasi file:** `pages/pengalaman.html`
- **Cari dengan Ctrl+F:** `<img `

**KODE SAAT INI:**
```html
<img src="../assets/images/ritual-reception.webp" width="960" height="712" loading="lazy" alt="Tahap pengalaman Loka Pulih" data-i18n-alt="gal.c.14">
```

**KODE PENGGANTI:**
```html
Pertahankan src, width, height, loading, dan data-i18n-alt; ganti nilai atribut alt="..." dengan deskripsi akurat foto pelanggan (serta ubah teks gal.c.* di assets/js/translations.js).
```
- **Cara memeriksa:** pastikan gambar tampil tanpa ikon broken image dan atribut `alt` sesuai isi foto.

#### I. Structured Data / JSON-LD — Pengalaman & Ritual
- **Lokasi file:** `pages/pengalaman.html`
- **Cari dengan Ctrl+F:** `application/ld+json`

**KODE SAAT INI:**
```html
<script type="application/ld+json">
{
  "@context": "https://schema.org",
  "@type": "BreadcrumbList",
  "itemListElement": [
    {
      "@type": "ListItem",
      "position": 1,
      "name": "Loka Pulih",
      "item": "https://lokapulih-demo.example/"
    },
    {
      "@type": "ListItem",
      "position": 2,
      "name": "Pengalaman & Ritual",
      "item": "https://lokapulih-demo.example/pages/pengalaman.html"
    }
  ]
}
  </script>
```

**KODE PENGGANTI:**
```html
<script type="application/ld+json">
(Ganti URL "lokapulih-demo.example" dengan domain final, sesuaikan "name", "telephone", "address", "openingHours", "priceRange", serta pertanyaan FAQ dengan data resmi bisnis pelanggan.)
</script>
```
- **Yang harus diubah:** hanya data faktual milik bisnis. Jangan menulis rating/review palsu dan pastikan JSON tetap valid (tidak ada koma berlebih).
- **Cara memeriksa:** tempel URL atau kode HTML ke Google Rich Results Test / Schema.org Validator.

#### J. Favicon — Pengalaman & Ritual
- **Lokasi file:** `pages/pengalaman.html`
- **Cari dengan Ctrl+F:** `rel="icon"`

**KODE SAAT INI:**
```html
<link rel="icon" type="image/svg+xml" href="../favicon.svg">
```

**KODE PENGGANTI:**
```html
<link rel="icon" type="image/svg+xml" href="../favicon.svg">
```
- **Yang harus diubah:** ganti file `favicon.svg` di root folder dengan ikon SVG monogram/logo pelanggan (tag `<link>` tidak perlu diubah bila nama file tetap `favicon.svg`).
- **Cara memeriksa:** refresh keras (`Ctrl+Shift+R`) dan pastikan ikon baru tampil di tab browser.

#### K. Breadcrumb & Tautan Internal — Pengalaman & Ritual
- **Lokasi file:** `pages/pengalaman.html`
- **Cari dengan Ctrl+F:** `class="breadcrumb"`

**KODE SAAT INI:**
```html
<nav class="breadcrumb" aria-label="Breadcrumb">
      <a href="../index.html" data-i18n="breadcrumb.home">Beranda</a>
      <span aria-hidden="true">/</span>
      <span data-i18n="nav.experience">Pengalaman & Ritual</span>
    </nav>
```

**KODE PENGGANTI:**
```html
Pertahankan href="../index.html" jika nama file tidak berubah; ganti teks label bila slug/nama menu diubah di HTML dan di assets/js/translations.js.
```
- **Cara memeriksa:** klik tautan Beranda pada breadcrumb dan pastikan menuju halaman utama.
### Halaman: Harga & Add-on (`pages/harga.html`)

#### A. Title Tag — Harga & Add-on
- **Lokasi file:** `pages/harga.html`
- **Cari dengan Ctrl+F:** `<title>`

**KODE SAAT INI:**
```html
<title>Harga &amp; Add-on — Loka Pulih | Daftar Tarif &amp; Durasi Ekstra</title>
```

**KODE PENGGANTI:**
```html
<title>GANTI_JUDUL_HARGA — GANTI_NAMA_BRAND</title>
```
- **Yang harus diubah:** teks di dalam `<title>...</title>` (disarankan 30–60 karakter, unik per halaman, tanpa keyword stuffing). Ingat juga mengganti `meta.*.title` di `assets/js/translations.js` karena JavaScript menyinkronkan `<title>` saat bahasa ID/EN berganti.
- **Cara memeriksa:** buka halaman di browser, cek teks pada tab browser dan View Source (`Ctrl+U`).

#### B. Meta Description — Harga & Add-on
- **Lokasi file:** `pages/harga.html`
- **Cari dengan Ctrl+F:** `name="description"`

**KODE SAAT INI:**
```html
<meta name="description" content="Daftar harga transparan seluruh layanan spa, tambahan durasi 30 menit, upgrade ruang pasangan, dan ketentuan reservasi.">
```

**KODE PENGGANTI:**
```html
<meta name="description" content="GANTI_DENGAN_DESKRIPSI_UNIK_HALAMAN_HARGA_120_160_KARAKTER">
```
- **Yang harus diubah:** hanya nilai `content="..."`. Sinkronkan juga `meta.*.desc` di `assets/js/translations.js`.
- **Cara memeriksa:** buka View Source, pastikan hanya ada satu tag `name="description"` dengan deskripsi unik.

#### C. Canonical URL — Harga & Add-on
- **Lokasi file:** `pages/harga.html`
- **Cari dengan Ctrl+F:** `rel="canonical"`

**KODE SAAT INI:**
```html
<link rel="canonical" href="https://lokapulih-demo.example/pages/harga.html">
```

**KODE PENGGANTI:**
```html
<link rel="canonical" href="https://GANTI_DENGAN_DOMAIN_FINAL/pages/harga.html">
```
- **Yang harus diubah:** ganti `lokapulih-demo.example` dengan domain produksi HTTPS final milik pelanggan.
- **Cara memeriksa:** pastikan URL mengarah ke halaman ini sendiri tanpa typo.

#### D. Meta Robots — Harga & Add-on
- **Lokasi file:** `pages/harga.html`
- **Cari dengan Ctrl+F:** `name="robots"`

**KODE SAAT INI:**
```html
<meta name="robots" content="index, follow">
```

**KODE PENGGANTI:**
```html
<meta name="robots" content="index, follow">
```
- **Yang harus diubah:** biarkan `index, follow` agar halaman dapat diindeks mesin pencari. Gunakan `noindex, nofollow` hanya untuk halaman staging/demo privat.
- **Cara memeriksa:** pastikan website produksi tidak memakai `noindex`.

#### E. Open Graph (Preview WhatsApp/Facebook/LinkedIn) — Harga & Add-on
- **Lokasi file:** `pages/harga.html`
- **Cari dengan Ctrl+F:** `property="og:type"`

**KODE SAAT INI:**
```html
<meta property="og:type" content="website">
<meta property="og:site_name" content="Loka Pulih">
<meta property="og:title" content="Harga &amp; Add-on — Loka Pulih | Daftar Tarif &amp; Durasi Ekstra">
<meta property="og:description" content="Daftar harga transparan seluruh layanan spa, tambahan durasi 30 menit, upgrade ruang pasangan, dan ketentuan reservasi.">
<meta property="og:url" content="https://lokapulih-demo.example/pages/harga.html">
<meta property="og:image" content="https://lokapulih-demo.example/assets/images/ritual-reception.webp">
<meta property="og:locale" content="id_ID">
<meta property="og:locale:alternate" content="en_US">
```

**KODE PENGGANTI:**
```html
<meta property="og:type" content="website">
<meta property="og:site_name" content="GANTI_NAMA_BRAND">
<meta property="og:title" content="GANTI_JUDUL_HARGA — GANTI_NAMA_BRAND">
<meta property="og:description" content="GANTI_DENGAN_DESKRIPSI_UNIK_HALAMAN_HARGA">
<meta property="og:url" content="https://GANTI_DENGAN_DOMAIN_FINAL/pages/harga.html">
<meta property="og:image" content="https://GANTI_DENGAN_DOMAIN_FINAL/assets/images/GANTI_GAMBAR_OG.webp">
<meta property="og:locale" content="id_ID">
<meta property="og:locale:alternate" content="en_US">
```
- **Yang harus diubah:** `og:site_name`, `og:title`, `og:description`, `og:url`, dan `og:image` (pastikan URL absolut HTTPS yang bisa diakses publik).
- **Cara memeriksa:** uji URL publik menggunakan OpenGraph debugger / pratinjau kirim tautan di WhatsApp.

#### F. Twitter / X Card — Harga & Add-on
- **Lokasi file:** `pages/harga.html`
- **Cari dengan Ctrl+F:** `name="twitter:card"`

**KODE SAAT INI:**
```html
<meta name="twitter:card" content="summary_large_image">
<meta name="twitter:title" content="Harga &amp; Add-on — Loka Pulih | Daftar Tarif &amp; Durasi Ekstra">
<meta name="twitter:description" content="Daftar harga transparan seluruh layanan spa, tambahan durasi 30 menit, upgrade ruang pasangan, dan ketentuan reservasi.">
<meta name="twitter:image" content="https://lokapulih-demo.example/assets/images/ritual-reception.webp">
```

**KODE PENGGANTI:**
```html
<meta name="twitter:card" content="summary_large_image">
<meta name="twitter:title" content="GANTI_JUDUL_HARGA — GANTI_NAMA_BRAND">
<meta name="twitter:description" content="GANTI_DENGAN_DESKRIPSI_UNIK_HALAMAN_HARGA">
<meta name="twitter:image" content="https://GANTI_DENGAN_DOMAIN_FINAL/assets/images/GANTI_GAMBAR_OG.webp">
```
- **Yang harus diubah:** nilai `content` pada `twitter:title`, `twitter:description`, dan `twitter:image`. Pertahankan `summary_large_image`.
- **Cara memeriksa:** buka View Source dan pastikan URL gambar memakai domain final.

#### G. Heading Utama (H1 & Contoh H2) — Harga & Add-on
- **Lokasi file:** `pages/harga.html`
- **Cari dengan Ctrl+F:** `<h1`

**KODE SAAT INI:**
```html
<h1 class="h-page" data-i18n="prc.title">Harga & Add-on</h1>
<h2 class="h-section mb-3 reveal" data-i18n="prc.sec1.t">Layanan Utama</h2>
```

**KODE PENGGANTI:**
```html
GANTI_H1_DENGAN_ATRIBUT_DATA_I18N_TETAP_DIJAGA (edit teks default di HTML dan nilainya di assets/js/translations.js)
```
- **Yang harus diubah:** teks judul utama dan subjudul. Pertahankan **hanya satu `<h1>`** per halaman serta atribut `class` dan `data-i18n` agar sistem bilingual dan desain tidak rusak.
- **Cara memeriksa:** buka halaman dalam mode ID dan EN, pastikan hanya ada satu `<h1>` yang tampil wajar.

#### H. Gambar & Alt Text Utama — Harga & Add-on
- **Lokasi file:** `pages/harga.html`
- **Cari dengan Ctrl+F:** `<img `

**KODE SAAT INI:**
```html

```

**KODE PENGGANTI:**
```html
Pertahankan src, width, height, loading, dan data-i18n-alt; ganti nilai atribut alt="..." dengan deskripsi akurat foto pelanggan (serta ubah teks gal.c.* di assets/js/translations.js).
```
- **Cara memeriksa:** pastikan gambar tampil tanpa ikon broken image dan atribut `alt` sesuai isi foto.

#### I. Structured Data / JSON-LD — Harga & Add-on
- **Lokasi file:** `pages/harga.html`
- **Cari dengan Ctrl+F:** `application/ld+json`

**KODE SAAT INI:**
```html
<script type="application/ld+json">
{
  "@context": "https://schema.org",
  "@type": "BreadcrumbList",
  "itemListElement": [
    {
      "@type": "ListItem",
      "position": 1,
      "name": "Loka Pulih",
      "item": "https://lokapulih-demo.example/"
    },
    {
      "@type": "ListItem",
      "position": 2,
      "name": "Harga & Add-on",
      "item": "https://lokapulih-demo.example/pages/harga.html"
    }
  ]
}
  </script>
```

**KODE PENGGANTI:**
```html
<script type="application/ld+json">
(Ganti URL "lokapulih-demo.example" dengan domain final, sesuaikan "name", "telephone", "address", "openingHours", "priceRange", serta pertanyaan FAQ dengan data resmi bisnis pelanggan.)
</script>
```
- **Yang harus diubah:** hanya data faktual milik bisnis. Jangan menulis rating/review palsu dan pastikan JSON tetap valid (tidak ada koma berlebih).
- **Cara memeriksa:** tempel URL atau kode HTML ke Google Rich Results Test / Schema.org Validator.

#### J. Favicon — Harga & Add-on
- **Lokasi file:** `pages/harga.html`
- **Cari dengan Ctrl+F:** `rel="icon"`

**KODE SAAT INI:**
```html
<link rel="icon" type="image/svg+xml" href="../favicon.svg">
```

**KODE PENGGANTI:**
```html
<link rel="icon" type="image/svg+xml" href="../favicon.svg">
```
- **Yang harus diubah:** ganti file `favicon.svg` di root folder dengan ikon SVG monogram/logo pelanggan (tag `<link>` tidak perlu diubah bila nama file tetap `favicon.svg`).
- **Cara memeriksa:** refresh keras (`Ctrl+Shift+R`) dan pastikan ikon baru tampil di tab browser.

#### K. Breadcrumb & Tautan Internal — Harga & Add-on
- **Lokasi file:** `pages/harga.html`
- **Cari dengan Ctrl+F:** `class="breadcrumb"`

**KODE SAAT INI:**
```html
<nav class="breadcrumb" aria-label="Breadcrumb">
      <a href="../index.html" data-i18n="breadcrumb.home">Beranda</a>
      <span aria-hidden="true">/</span>
      <span data-i18n="nav.pricing">Harga & Add-on</span>
    </nav>
```

**KODE PENGGANTI:**
```html
Pertahankan href="../index.html" jika nama file tidak berubah; ganti teks label bila slug/nama menu diubah di HTML dan di assets/js/translations.js.
```
- **Cara memeriksa:** klik tautan Beranda pada breadcrumb dan pastikan menuju halaman utama.
### Halaman: Galeri Spa (`pages/galeri.html`)

#### A. Title Tag — Galeri Spa
- **Lokasi file:** `pages/galeri.html`
- **Cari dengan Ctrl+F:** `<title>`

**KODE SAAT INI:**
```html
<title>Galeri Spa — Loka Pulih | Arsitektur, Ruang &amp; Suasana</title>
```

**KODE PENGGANTI:**
```html
<title>GANTI_JUDUL_GALERI — GANTI_NAMA_BRAND</title>
```
- **Yang harus diubah:** teks di dalam `<title>...</title>` (disarankan 30–60 karakter, unik per halaman, tanpa keyword stuffing). Ingat juga mengganti `meta.*.title` di `assets/js/translations.js` karena JavaScript menyinkronkan `<title>` saat bahasa ID/EN berganti.
- **Cara memeriksa:** buka halaman di browser, cek teks pada tab browser dan View Source (`Ctrl+U`).

#### B. Meta Description — Galeri Spa
- **Lokasi file:** `pages/galeri.html`
- **Cari dengan Ctrl+F:** `name="description"`

**KODE SAAT INI:**
```html
<meta name="description" content="Koleksi 18 foto kurasi interior, ruang perawatan, material batu alam, ritual herbal, dan tim terapis Loka Pulih dengan tampilan lightbox.">
```

**KODE PENGGANTI:**
```html
<meta name="description" content="GANTI_DENGAN_DESKRIPSI_UNIK_HALAMAN_GALERI_120_160_KARAKTER">
```
- **Yang harus diubah:** hanya nilai `content="..."`. Sinkronkan juga `meta.*.desc` di `assets/js/translations.js`.
- **Cara memeriksa:** buka View Source, pastikan hanya ada satu tag `name="description"` dengan deskripsi unik.

#### C. Canonical URL — Galeri Spa
- **Lokasi file:** `pages/galeri.html`
- **Cari dengan Ctrl+F:** `rel="canonical"`

**KODE SAAT INI:**
```html
<link rel="canonical" href="https://lokapulih-demo.example/pages/galeri.html">
```

**KODE PENGGANTI:**
```html
<link rel="canonical" href="https://GANTI_DENGAN_DOMAIN_FINAL/pages/galeri.html">
```
- **Yang harus diubah:** ganti `lokapulih-demo.example` dengan domain produksi HTTPS final milik pelanggan.
- **Cara memeriksa:** pastikan URL mengarah ke halaman ini sendiri tanpa typo.

#### D. Meta Robots — Galeri Spa
- **Lokasi file:** `pages/galeri.html`
- **Cari dengan Ctrl+F:** `name="robots"`

**KODE SAAT INI:**
```html
<meta name="robots" content="index, follow">
```

**KODE PENGGANTI:**
```html
<meta name="robots" content="index, follow">
```
- **Yang harus diubah:** biarkan `index, follow` agar halaman dapat diindeks mesin pencari. Gunakan `noindex, nofollow` hanya untuk halaman staging/demo privat.
- **Cara memeriksa:** pastikan website produksi tidak memakai `noindex`.

#### E. Open Graph (Preview WhatsApp/Facebook/LinkedIn) — Galeri Spa
- **Lokasi file:** `pages/galeri.html`
- **Cari dengan Ctrl+F:** `property="og:type"`

**KODE SAAT INI:**
```html
<meta property="og:type" content="website">
<meta property="og:site_name" content="Loka Pulih">
<meta property="og:title" content="Galeri Spa — Loka Pulih | Arsitektur, Ruang &amp; Suasana">
<meta property="og:description" content="Koleksi 18 foto kurasi interior, ruang perawatan, material batu alam, ritual herbal, dan tim terapis Loka Pulih dengan tampilan lightbox.">
<meta property="og:url" content="https://lokapulih-demo.example/pages/galeri.html">
<meta property="og:image" content="https://lokapulih-demo.example/assets/images/hero-sanctuary.webp">
<meta property="og:locale" content="id_ID">
<meta property="og:locale:alternate" content="en_US">
```

**KODE PENGGANTI:**
```html
<meta property="og:type" content="website">
<meta property="og:site_name" content="GANTI_NAMA_BRAND">
<meta property="og:title" content="GANTI_JUDUL_GALERI — GANTI_NAMA_BRAND">
<meta property="og:description" content="GANTI_DENGAN_DESKRIPSI_UNIK_HALAMAN_GALERI">
<meta property="og:url" content="https://GANTI_DENGAN_DOMAIN_FINAL/pages/galeri.html">
<meta property="og:image" content="https://GANTI_DENGAN_DOMAIN_FINAL/assets/images/GANTI_GAMBAR_OG.webp">
<meta property="og:locale" content="id_ID">
<meta property="og:locale:alternate" content="en_US">
```
- **Yang harus diubah:** `og:site_name`, `og:title`, `og:description`, `og:url`, dan `og:image` (pastikan URL absolut HTTPS yang bisa diakses publik).
- **Cara memeriksa:** uji URL publik menggunakan OpenGraph debugger / pratinjau kirim tautan di WhatsApp.

#### F. Twitter / X Card — Galeri Spa
- **Lokasi file:** `pages/galeri.html`
- **Cari dengan Ctrl+F:** `name="twitter:card"`

**KODE SAAT INI:**
```html
<meta name="twitter:card" content="summary_large_image">
<meta name="twitter:title" content="Galeri Spa — Loka Pulih | Arsitektur, Ruang &amp; Suasana">
<meta name="twitter:description" content="Koleksi 18 foto kurasi interior, ruang perawatan, material batu alam, ritual herbal, dan tim terapis Loka Pulih dengan tampilan lightbox.">
<meta name="twitter:image" content="https://lokapulih-demo.example/assets/images/hero-sanctuary.webp">
```

**KODE PENGGANTI:**
```html
<meta name="twitter:card" content="summary_large_image">
<meta name="twitter:title" content="GANTI_JUDUL_GALERI — GANTI_NAMA_BRAND">
<meta name="twitter:description" content="GANTI_DENGAN_DESKRIPSI_UNIK_HALAMAN_GALERI">
<meta name="twitter:image" content="https://GANTI_DENGAN_DOMAIN_FINAL/assets/images/GANTI_GAMBAR_OG.webp">
```
- **Yang harus diubah:** nilai `content` pada `twitter:title`, `twitter:description`, dan `twitter:image`. Pertahankan `summary_large_image`.
- **Cara memeriksa:** buka View Source dan pastikan URL gambar memakai domain final.

#### G. Heading Utama (H1 & Contoh H2) — Galeri Spa
- **Lokasi file:** `pages/galeri.html`
- **Cari dengan Ctrl+F:** `<h1`

**KODE SAAT INI:**
```html
<h1 class="h-page" data-i18n="gal.title">Galeri Spa</h1>

```

**KODE PENGGANTI:**
```html
GANTI_H1_DENGAN_ATRIBUT_DATA_I18N_TETAP_DIJAGA (edit teks default di HTML dan nilainya di assets/js/translations.js)
```
- **Yang harus diubah:** teks judul utama dan subjudul. Pertahankan **hanya satu `<h1>`** per halaman serta atribut `class` dan `data-i18n` agar sistem bilingual dan desain tidak rusak.
- **Cara memeriksa:** buka halaman dalam mode ID dan EN, pastikan hanya ada satu `<h1>` yang tampil wajar.

#### H. Gambar & Alt Text Utama — Galeri Spa
- **Lokasi file:** `pages/galeri.html`
- **Cari dengan Ctrl+F:** `<img `

**KODE SAAT INI:**
```html
<img src="../assets/images/hero-sanctuary.webp" width="960" height="712" loading="lazy" alt="Galeri Loka Pulih 01" data-i18n-alt="gal.c.01">
```

**KODE PENGGANTI:**
```html
Pertahankan src, width, height, loading, dan data-i18n-alt; ganti nilai atribut alt="..." dengan deskripsi akurat foto pelanggan (serta ubah teks gal.c.* di assets/js/translations.js).
```
- **Cara memeriksa:** pastikan gambar tampil tanpa ikon broken image dan atribut `alt` sesuai isi foto.

#### I. Structured Data / JSON-LD — Galeri Spa
- **Lokasi file:** `pages/galeri.html`
- **Cari dengan Ctrl+F:** `application/ld+json`

**KODE SAAT INI:**
```html
<script type="application/ld+json">
{
  "@context": "https://schema.org",
  "@type": "BreadcrumbList",
  "itemListElement": [
    {
      "@type": "ListItem",
      "position": 1,
      "name": "Loka Pulih",
      "item": "https://lokapulih-demo.example/"
    },
    {
      "@type": "ListItem",
      "position": 2,
      "name": "Galeri Spa",
      "item": "https://lokapulih-demo.example/pages/galeri.html"
    }
  ]
}
  </script>
```

**KODE PENGGANTI:**
```html
<script type="application/ld+json">
(Ganti URL "lokapulih-demo.example" dengan domain final, sesuaikan "name", "telephone", "address", "openingHours", "priceRange", serta pertanyaan FAQ dengan data resmi bisnis pelanggan.)
</script>
```
- **Yang harus diubah:** hanya data faktual milik bisnis. Jangan menulis rating/review palsu dan pastikan JSON tetap valid (tidak ada koma berlebih).
- **Cara memeriksa:** tempel URL atau kode HTML ke Google Rich Results Test / Schema.org Validator.

#### J. Favicon — Galeri Spa
- **Lokasi file:** `pages/galeri.html`
- **Cari dengan Ctrl+F:** `rel="icon"`

**KODE SAAT INI:**
```html
<link rel="icon" type="image/svg+xml" href="../favicon.svg">
```

**KODE PENGGANTI:**
```html
<link rel="icon" type="image/svg+xml" href="../favicon.svg">
```
- **Yang harus diubah:** ganti file `favicon.svg` di root folder dengan ikon SVG monogram/logo pelanggan (tag `<link>` tidak perlu diubah bila nama file tetap `favicon.svg`).
- **Cara memeriksa:** refresh keras (`Ctrl+Shift+R`) dan pastikan ikon baru tampil di tab browser.

#### K. Breadcrumb & Tautan Internal — Galeri Spa
- **Lokasi file:** `pages/galeri.html`
- **Cari dengan Ctrl+F:** `class="breadcrumb"`

**KODE SAAT INI:**
```html
<nav class="breadcrumb" aria-label="Breadcrumb">
      <a href="../index.html" data-i18n="breadcrumb.home">Beranda</a>
      <span aria-hidden="true">/</span>
      <span data-i18n="nav.gallery">Galeri Spa</span>
    </nav>
```

**KODE PENGGANTI:**
```html
Pertahankan href="../index.html" jika nama file tidak berubah; ganti teks label bila slug/nama menu diubah di HTML dan di assets/js/translations.js.
```
- **Cara memeriksa:** klik tautan Beranda pada breadcrumb dan pastikan menuju halaman utama.
### Halaman: Promo & Gift Voucher (`pages/promo.html`)

#### A. Title Tag — Promo & Gift Voucher
- **Lokasi file:** `pages/promo.html`
- **Cari dengan Ctrl+F:** `<title>`

**KODE SAAT INI:**
```html
<title>Promo &amp; Gift Voucher — Loka Pulih | Penawaran &amp; Hadiah Tenang</title>
```

**KODE PENGGANTI:**
```html
<title>GANTI_JUDUL_PROMO — GANTI_NAMA_BRAND</title>
```
- **Yang harus diubah:** teks di dalam `<title>...</title>` (disarankan 30–60 karakter, unik per halaman, tanpa keyword stuffing). Ingat juga mengganti `meta.*.title` di `assets/js/translations.js` karena JavaScript menyinkronkan `<title>` saat bahasa ID/EN berganti.
- **Cara memeriksa:** buka halaman di browser, cek teks pada tab browser dan View Source (`Ctrl+U`).

#### B. Meta Description — Promo & Gift Voucher
- **Lokasi file:** `pages/promo.html`
- **Cari dengan Ctrl+F:** `name="description"`

**KODE SAAT INI:**
```html
<meta name="description" content="Penawaran musiman pilihan dan gift voucher fisik maupun digital dari Loka Pulih untuk momen beristirahat yang bermakna.">
```

**KODE PENGGANTI:**
```html
<meta name="description" content="GANTI_DENGAN_DESKRIPSI_UNIK_HALAMAN_PROMO_120_160_KARAKTER">
```
- **Yang harus diubah:** hanya nilai `content="..."`. Sinkronkan juga `meta.*.desc` di `assets/js/translations.js`.
- **Cara memeriksa:** buka View Source, pastikan hanya ada satu tag `name="description"` dengan deskripsi unik.

#### C. Canonical URL — Promo & Gift Voucher
- **Lokasi file:** `pages/promo.html`
- **Cari dengan Ctrl+F:** `rel="canonical"`

**KODE SAAT INI:**
```html
<link rel="canonical" href="https://lokapulih-demo.example/pages/promo.html">
```

**KODE PENGGANTI:**
```html
<link rel="canonical" href="https://GANTI_DENGAN_DOMAIN_FINAL/pages/promo.html">
```
- **Yang harus diubah:** ganti `lokapulih-demo.example` dengan domain produksi HTTPS final milik pelanggan.
- **Cara memeriksa:** pastikan URL mengarah ke halaman ini sendiri tanpa typo.

#### D. Meta Robots — Promo & Gift Voucher
- **Lokasi file:** `pages/promo.html`
- **Cari dengan Ctrl+F:** `name="robots"`

**KODE SAAT INI:**
```html
<meta name="robots" content="index, follow">
```

**KODE PENGGANTI:**
```html
<meta name="robots" content="index, follow">
```
- **Yang harus diubah:** biarkan `index, follow` agar halaman dapat diindeks mesin pencari. Gunakan `noindex, nofollow` hanya untuk halaman staging/demo privat.
- **Cara memeriksa:** pastikan website produksi tidak memakai `noindex`.

#### E. Open Graph (Preview WhatsApp/Facebook/LinkedIn) — Promo & Gift Voucher
- **Lokasi file:** `pages/promo.html`
- **Cari dengan Ctrl+F:** `property="og:type"`

**KODE SAAT INI:**
```html
<meta property="og:type" content="website">
<meta property="og:site_name" content="Loka Pulih">
<meta property="og:title" content="Promo &amp; Gift Voucher — Loka Pulih | Penawaran &amp; Hadiah Tenang">
<meta property="og:description" content="Penawaran musiman pilihan dan gift voucher fisik maupun digital dari Loka Pulih untuk momen beristirahat yang bermakna.">
<meta property="og:url" content="https://lokapulih-demo.example/pages/promo.html">
<meta property="og:image" content="https://lokapulih-demo.example/assets/images/voucher-gift-set.webp">
<meta property="og:locale" content="id_ID">
<meta property="og:locale:alternate" content="en_US">
```

**KODE PENGGANTI:**
```html
<meta property="og:type" content="website">
<meta property="og:site_name" content="GANTI_NAMA_BRAND">
<meta property="og:title" content="GANTI_JUDUL_PROMO — GANTI_NAMA_BRAND">
<meta property="og:description" content="GANTI_DENGAN_DESKRIPSI_UNIK_HALAMAN_PROMO">
<meta property="og:url" content="https://GANTI_DENGAN_DOMAIN_FINAL/pages/promo.html">
<meta property="og:image" content="https://GANTI_DENGAN_DOMAIN_FINAL/assets/images/GANTI_GAMBAR_OG.webp">
<meta property="og:locale" content="id_ID">
<meta property="og:locale:alternate" content="en_US">
```
- **Yang harus diubah:** `og:site_name`, `og:title`, `og:description`, `og:url`, dan `og:image` (pastikan URL absolut HTTPS yang bisa diakses publik).
- **Cara memeriksa:** uji URL publik menggunakan OpenGraph debugger / pratinjau kirim tautan di WhatsApp.

#### F. Twitter / X Card — Promo & Gift Voucher
- **Lokasi file:** `pages/promo.html`
- **Cari dengan Ctrl+F:** `name="twitter:card"`

**KODE SAAT INI:**
```html
<meta name="twitter:card" content="summary_large_image">
<meta name="twitter:title" content="Promo &amp; Gift Voucher — Loka Pulih | Penawaran &amp; Hadiah Tenang">
<meta name="twitter:description" content="Penawaran musiman pilihan dan gift voucher fisik maupun digital dari Loka Pulih untuk momen beristirahat yang bermakna.">
<meta name="twitter:image" content="https://lokapulih-demo.example/assets/images/voucher-gift-set.webp">
```

**KODE PENGGANTI:**
```html
<meta name="twitter:card" content="summary_large_image">
<meta name="twitter:title" content="GANTI_JUDUL_PROMO — GANTI_NAMA_BRAND">
<meta name="twitter:description" content="GANTI_DENGAN_DESKRIPSI_UNIK_HALAMAN_PROMO">
<meta name="twitter:image" content="https://GANTI_DENGAN_DOMAIN_FINAL/assets/images/GANTI_GAMBAR_OG.webp">
```
- **Yang harus diubah:** nilai `content` pada `twitter:title`, `twitter:description`, dan `twitter:image`. Pertahankan `summary_large_image`.
- **Cara memeriksa:** buka View Source dan pastikan URL gambar memakai domain final.

#### G. Heading Utama (H1 & Contoh H2) — Promo & Gift Voucher
- **Lokasi file:** `pages/promo.html`
- **Cari dengan Ctrl+F:** `<h1`

**KODE SAAT INI:**
```html
<h1 class="h-page" data-i18n="pro.title">Promo & Gift Voucher</h1>
<h2 class="h-section mb-2" data-i18n="pro.1.t">Ketenangan Pagi</h2>
```

**KODE PENGGANTI:**
```html
GANTI_H1_DENGAN_ATRIBUT_DATA_I18N_TETAP_DIJAGA (edit teks default di HTML dan nilainya di assets/js/translations.js)
```
- **Yang harus diubah:** teks judul utama dan subjudul. Pertahankan **hanya satu `<h1>`** per halaman serta atribut `class` dan `data-i18n` agar sistem bilingual dan desain tidak rusak.
- **Cara memeriksa:** buka halaman dalam mode ID dan EN, pastikan hanya ada satu `<h1>` yang tampil wajar.

#### H. Gambar & Alt Text Utama — Promo & Gift Voucher
- **Lokasi file:** `pages/promo.html`
- **Cari dengan Ctrl+F:** `<img `

**KODE SAAT INI:**
```html
<img src="../assets/images/voucher-gift-set.webp" width="960" height="712" loading="lazy" alt="Amplop gift voucher Loka Pulih kertas katun bersegel lilin" data-i18n-alt="gal.c.18">
```

**KODE PENGGANTI:**
```html
Pertahankan src, width, height, loading, dan data-i18n-alt; ganti nilai atribut alt="..." dengan deskripsi akurat foto pelanggan (serta ubah teks gal.c.* di assets/js/translations.js).
```
- **Cara memeriksa:** pastikan gambar tampil tanpa ikon broken image dan atribut `alt` sesuai isi foto.

#### I. Structured Data / JSON-LD — Promo & Gift Voucher
- **Lokasi file:** `pages/promo.html`
- **Cari dengan Ctrl+F:** `application/ld+json`

**KODE SAAT INI:**
```html
<script type="application/ld+json">
{
  "@context": "https://schema.org",
  "@type": "BreadcrumbList",
  "itemListElement": [
    {
      "@type": "ListItem",
      "position": 1,
      "name": "Loka Pulih",
      "item": "https://lokapulih-demo.example/"
    },
    {
      "@type": "ListItem",
      "position": 2,
      "name": "Promo & Gift Voucher",
      "item": "https://lokapulih-demo.example/pages/promo.html"
    }
  ]
}
  </script>
```

**KODE PENGGANTI:**
```html
<script type="application/ld+json">
(Ganti URL "lokapulih-demo.example" dengan domain final, sesuaikan "name", "telephone", "address", "openingHours", "priceRange", serta pertanyaan FAQ dengan data resmi bisnis pelanggan.)
</script>
```
- **Yang harus diubah:** hanya data faktual milik bisnis. Jangan menulis rating/review palsu dan pastikan JSON tetap valid (tidak ada koma berlebih).
- **Cara memeriksa:** tempel URL atau kode HTML ke Google Rich Results Test / Schema.org Validator.

#### J. Favicon — Promo & Gift Voucher
- **Lokasi file:** `pages/promo.html`
- **Cari dengan Ctrl+F:** `rel="icon"`

**KODE SAAT INI:**
```html
<link rel="icon" type="image/svg+xml" href="../favicon.svg">
```

**KODE PENGGANTI:**
```html
<link rel="icon" type="image/svg+xml" href="../favicon.svg">
```
- **Yang harus diubah:** ganti file `favicon.svg` di root folder dengan ikon SVG monogram/logo pelanggan (tag `<link>` tidak perlu diubah bila nama file tetap `favicon.svg`).
- **Cara memeriksa:** refresh keras (`Ctrl+Shift+R`) dan pastikan ikon baru tampil di tab browser.

#### K. Breadcrumb & Tautan Internal — Promo & Gift Voucher
- **Lokasi file:** `pages/promo.html`
- **Cari dengan Ctrl+F:** `class="breadcrumb"`

**KODE SAAT INI:**
```html
<nav class="breadcrumb" aria-label="Breadcrumb">
      <a href="../index.html" data-i18n="breadcrumb.home">Beranda</a>
      <span aria-hidden="true">/</span>
      <span data-i18n="nav.promo">Promo & Voucher</span>
    </nav>
```

**KODE PENGGANTI:**
```html
Pertahankan href="../index.html" jika nama file tidak berubah; ganti teks label bila slug/nama menu diubah di HTML dan di assets/js/translations.js.
```
- **Cara memeriksa:** klik tautan Beranda pada breadcrumb dan pastikan menuju halaman utama.
### Halaman: Testimoni, FAQ & Reservasi (`pages/testimoni.html`)

#### A. Title Tag — Testimoni, FAQ & Reservasi
- **Lokasi file:** `pages/testimoni.html`
- **Cari dengan Ctrl+F:** `<title>`

**KODE SAAT INI:**
```html
<title>Testimoni &amp; FAQ — Loka Pulih | Ulasan Tamu &amp; Informasi Reservasi</title>
```

**KODE PENGGANTI:**
```html
<title>GANTI_JUDUL_TESTIMONI — GANTI_NAMA_BRAND</title>
```
- **Yang harus diubah:** teks di dalam `<title>...</title>` (disarankan 30–60 karakter, unik per halaman, tanpa keyword stuffing). Ingat juga mengganti `meta.*.title` di `assets/js/translations.js` karena JavaScript menyinkronkan `<title>` saat bahasa ID/EN berganti.
- **Cara memeriksa:** buka halaman di browser, cek teks pada tab browser dan View Source (`Ctrl+U`).

#### B. Meta Description — Testimoni, FAQ & Reservasi
- **Lokasi file:** `pages/testimoni.html`
- **Cari dengan Ctrl+F:** `name="description"`

**KODE SAAT INI:**
```html
<meta name="description" content="Baca pengalaman tamu Loka Pulih, pertanyaan umum seputar kunjungan spa, peta lokasi demo, dan formulir permintaan reservasi.">
```

**KODE PENGGANTI:**
```html
<meta name="description" content="GANTI_DENGAN_DESKRIPSI_UNIK_HALAMAN_TESTIMONI_120_160_KARAKTER">
```
- **Yang harus diubah:** hanya nilai `content="..."`. Sinkronkan juga `meta.*.desc` di `assets/js/translations.js`.
- **Cara memeriksa:** buka View Source, pastikan hanya ada satu tag `name="description"` dengan deskripsi unik.

#### C. Canonical URL — Testimoni, FAQ & Reservasi
- **Lokasi file:** `pages/testimoni.html`
- **Cari dengan Ctrl+F:** `rel="canonical"`

**KODE SAAT INI:**
```html
<link rel="canonical" href="https://lokapulih-demo.example/pages/testimoni.html">
```

**KODE PENGGANTI:**
```html
<link rel="canonical" href="https://GANTI_DENGAN_DOMAIN_FINAL/pages/testimoni.html">
```
- **Yang harus diubah:** ganti `lokapulih-demo.example` dengan domain produksi HTTPS final milik pelanggan.
- **Cara memeriksa:** pastikan URL mengarah ke halaman ini sendiri tanpa typo.

#### D. Meta Robots — Testimoni, FAQ & Reservasi
- **Lokasi file:** `pages/testimoni.html`
- **Cari dengan Ctrl+F:** `name="robots"`

**KODE SAAT INI:**
```html
<meta name="robots" content="index, follow">
```

**KODE PENGGANTI:**
```html
<meta name="robots" content="index, follow">
```
- **Yang harus diubah:** biarkan `index, follow` agar halaman dapat diindeks mesin pencari. Gunakan `noindex, nofollow` hanya untuk halaman staging/demo privat.
- **Cara memeriksa:** pastikan website produksi tidak memakai `noindex`.

#### E. Open Graph (Preview WhatsApp/Facebook/LinkedIn) — Testimoni, FAQ & Reservasi
- **Lokasi file:** `pages/testimoni.html`
- **Cari dengan Ctrl+F:** `property="og:type"`

**KODE SAAT INI:**
```html
<meta property="og:type" content="website">
<meta property="og:site_name" content="Loka Pulih">
<meta property="og:title" content="Testimoni &amp; FAQ — Loka Pulih | Ulasan Tamu &amp; Informasi Reservasi">
<meta property="og:description" content="Baca pengalaman tamu Loka Pulih, pertanyaan umum seputar kunjungan spa, peta lokasi demo, dan formulir permintaan reservasi.">
<meta property="og:url" content="https://lokapulih-demo.example/pages/testimoni.html">
<meta property="og:image" content="https://lokapulih-demo.example/assets/images/ritual-herbal-tea.webp">
<meta property="og:locale" content="id_ID">
<meta property="og:locale:alternate" content="en_US">
```

**KODE PENGGANTI:**
```html
<meta property="og:type" content="website">
<meta property="og:site_name" content="GANTI_NAMA_BRAND">
<meta property="og:title" content="GANTI_JUDUL_TESTIMONI — GANTI_NAMA_BRAND">
<meta property="og:description" content="GANTI_DENGAN_DESKRIPSI_UNIK_HALAMAN_TESTIMONI">
<meta property="og:url" content="https://GANTI_DENGAN_DOMAIN_FINAL/pages/testimoni.html">
<meta property="og:image" content="https://GANTI_DENGAN_DOMAIN_FINAL/assets/images/GANTI_GAMBAR_OG.webp">
<meta property="og:locale" content="id_ID">
<meta property="og:locale:alternate" content="en_US">
```
- **Yang harus diubah:** `og:site_name`, `og:title`, `og:description`, `og:url`, dan `og:image` (pastikan URL absolut HTTPS yang bisa diakses publik).
- **Cara memeriksa:** uji URL publik menggunakan OpenGraph debugger / pratinjau kirim tautan di WhatsApp.

#### F. Twitter / X Card — Testimoni, FAQ & Reservasi
- **Lokasi file:** `pages/testimoni.html`
- **Cari dengan Ctrl+F:** `name="twitter:card"`

**KODE SAAT INI:**
```html
<meta name="twitter:card" content="summary_large_image">
<meta name="twitter:title" content="Testimoni &amp; FAQ — Loka Pulih | Ulasan Tamu &amp; Informasi Reservasi">
<meta name="twitter:description" content="Baca pengalaman tamu Loka Pulih, pertanyaan umum seputar kunjungan spa, peta lokasi demo, dan formulir permintaan reservasi.">
<meta name="twitter:image" content="https://lokapulih-demo.example/assets/images/ritual-herbal-tea.webp">
```

**KODE PENGGANTI:**
```html
<meta name="twitter:card" content="summary_large_image">
<meta name="twitter:title" content="GANTI_JUDUL_TESTIMONI — GANTI_NAMA_BRAND">
<meta name="twitter:description" content="GANTI_DENGAN_DESKRIPSI_UNIK_HALAMAN_TESTIMONI">
<meta name="twitter:image" content="https://GANTI_DENGAN_DOMAIN_FINAL/assets/images/GANTI_GAMBAR_OG.webp">
```
- **Yang harus diubah:** nilai `content` pada `twitter:title`, `twitter:description`, dan `twitter:image`. Pertahankan `summary_large_image`.
- **Cara memeriksa:** buka View Source dan pastikan URL gambar memakai domain final.

#### G. Heading Utama (H1 & Contoh H2) — Testimoni, FAQ & Reservasi
- **Lokasi file:** `pages/testimoni.html`
- **Cari dengan Ctrl+F:** `<h1`

**KODE SAAT INI:**
```html
<h1 class="h-page" data-i18n="tes.title">Testimoni, FAQ & Informasi Reservasi</h1>
<h2 class="h-section mb-4 reveal" data-i18n="faq.title">FAQ Kunjungan Spa</h2>
```

**KODE PENGGANTI:**
```html
GANTI_H1_DENGAN_ATRIBUT_DATA_I18N_TETAP_DIJAGA (edit teks default di HTML dan nilainya di assets/js/translations.js)
```
- **Yang harus diubah:** teks judul utama dan subjudul. Pertahankan **hanya satu `<h1>`** per halaman serta atribut `class` dan `data-i18n` agar sistem bilingual dan desain tidak rusak.
- **Cara memeriksa:** buka halaman dalam mode ID dan EN, pastikan hanya ada satu `<h1>` yang tampil wajar.

#### H. Gambar & Alt Text Utama — Testimoni, FAQ & Reservasi
- **Lokasi file:** `pages/testimoni.html`
- **Cari dengan Ctrl+F:** `<img `

**KODE SAAT INI:**
```html
<img src="../assets/images/ritual-herbal-tea.webp" width="960" height="712" loading="lazy" alt="Seduhan teh jahe sereh hangat di Loka Pulih" data-i18n-alt="gal.c.12">
```

**KODE PENGGANTI:**
```html
Pertahankan src, width, height, loading, dan data-i18n-alt; ganti nilai atribut alt="..." dengan deskripsi akurat foto pelanggan (serta ubah teks gal.c.* di assets/js/translations.js).
```
- **Cara memeriksa:** pastikan gambar tampil tanpa ikon broken image dan atribut `alt` sesuai isi foto.

#### I. Structured Data / JSON-LD — Testimoni, FAQ & Reservasi
- **Lokasi file:** `pages/testimoni.html`
- **Cari dengan Ctrl+F:** `application/ld+json`

**KODE SAAT INI:**
```html
<script type="application/ld+json">
[
  {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    "itemListElement": [
      {
        "@type": "ListItem",
        "position": 1,
        "name": "Loka Pulih",
        "item": "https://lokapulih-demo.example/"
      },
      {
        "@type": "ListItem",
        "position": 2,
        "name": "Testimoni & FAQ",
        "item": "https://lokapulih-demo.example/pages/testimoni.html"
      }
    ]
  },
  {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    "mainEntity": [
      {
        "@type": "Question",
        "name": "Apakah saya perlu melakukan reservasi terlebih dahulu?",
        "acceptedAnswer": {
          "@type": "Answer",
          "text": "Ya, kami sangat menyarankan reservasi minimal H-1 karena kapasitas ruang privat dibatasi empat suite."
        }
      },
      {
        "@type": "Question",
        "name": "Apa yang sebaiknya saya kenakan saat datang?",
        "acceptedAnswer": {
          "@type": "Answer",
          "text": "Kenakan pakaian santai yang mudah diganti. Kami menyediakan jubah linen oat dan sandal tenun."
        }
      }
    ]
  }
]
  </script>
```

**KODE PENGGANTI:**
```html
<script type="application/ld+json">
(Ganti URL "lokapulih-demo.example" dengan domain final, sesuaikan "name", "telephone", "address", "openingHours", "priceRange", serta pertanyaan FAQ dengan data resmi bisnis pelanggan.)
</script>
```
- **Yang harus diubah:** hanya data faktual milik bisnis. Jangan menulis rating/review palsu dan pastikan JSON tetap valid (tidak ada koma berlebih).
- **Cara memeriksa:** tempel URL atau kode HTML ke Google Rich Results Test / Schema.org Validator.

#### J. Favicon — Testimoni, FAQ & Reservasi
- **Lokasi file:** `pages/testimoni.html`
- **Cari dengan Ctrl+F:** `rel="icon"`

**KODE SAAT INI:**
```html
<link rel="icon" type="image/svg+xml" href="../favicon.svg">
```

**KODE PENGGANTI:**
```html
<link rel="icon" type="image/svg+xml" href="../favicon.svg">
```
- **Yang harus diubah:** ganti file `favicon.svg` di root folder dengan ikon SVG monogram/logo pelanggan (tag `<link>` tidak perlu diubah bila nama file tetap `favicon.svg`).
- **Cara memeriksa:** refresh keras (`Ctrl+Shift+R`) dan pastikan ikon baru tampil di tab browser.

#### K. Breadcrumb & Tautan Internal — Testimoni, FAQ & Reservasi
- **Lokasi file:** `pages/testimoni.html`
- **Cari dengan Ctrl+F:** `class="breadcrumb"`

**KODE SAAT INI:**
```html
<nav class="breadcrumb" aria-label="Breadcrumb">
      <a href="../index.html" data-i18n="breadcrumb.home">Beranda</a>
      <span aria-hidden="true">/</span>
      <span data-i18n="nav.testimonials">Testimoni</span>
    </nav>
```

**KODE PENGGANTI:**
```html
Pertahankan href="../index.html" jika nama file tidak berubah; ganti teks label bila slug/nama menu diubah di HTML dan di assets/js/translations.js.
```
- **Cara memeriksa:** klik tautan Beranda pada breadcrumb dan pastikan menuju halaman utama.


---

## 8. Technical SEO (`sitemap.xml` & `robots.txt`)

- **`sitemap.xml`**: Ganti seluruh `https://lokapulih-demo.example/` menjadi domain produksi final HTTPS, lalu perbarui tanggal `<lastmod>`.
- **`robots.txt`**: Ganti baris `Sitemap: https://lokapulih-demo.example/sitemap.xml` menjadi domain produksi final.
- **Google Search Console & Google Business Profile**: Belum terhubung (membutuhkan akun pemilik bisnis). Setelah domain aktif, verifikasi properti domain lalu kirim URL `sitemap.xml`.
