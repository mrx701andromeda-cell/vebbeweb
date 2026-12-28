# README PANDUAN PENGGANTIAN WEBSITE — Klin Laundry (D071)

Panduan praktis berbahasa Indonesia untuk mengubah website demo **Klin Laundry** menjadi website milik pelanggan sebenarnya. Seluruh lokasi file dan potongan kode HTML di bawah diambil langsung dari file final di dalam paket ZIP ini.

## Ringkasan Status Item Penggantian

| Item / Bagian | Status | Data yang Harus Disiapkan | Lokasi File Aktual | Cara Mengganti | Cara Memeriksa |
|---|---|---|---|---|---|
| Nama brand & monogram logo | WAJIB DIGANTI | Nama brand final, logo SVG/PNG | Semua 10 file HTML (`<span class="brand-name">`, `<svg class="brand-mark">`), `favicon.svg`, `assets/js/translations.js` | Ubah teks brand & ganti file `favicon.svg` | Periksa tab browser, header, dan footer di semua halaman |
| Warna & tipografi D071 | OPSIONAL | Palet brand (HEX) & Google Fonts | `assets/css/style.css` (`:root` baris 9–42) | Ubah `--plum`, `--rose`, `--charcoal`, `--paper` | Reload halaman dan periksa kontras teks minimal 4.5:1 |
| Konten teks ID & EN | WAJIB DIGANTI | Profil, layanan, FAQ, testimoni asli ID & EN | `assets/js/translations.js` & teks fallback HTML di 10 halaman | Perbarui kedua kunci `id` dan `en` secara serentak | Klik tombol `ID`/`EN` di setiap halaman |
| 14 foto lokal WebP | WAJIB DIGANTI | Maks. 14 foto asli/berlisensi format WebP | `assets/images/01-hero-atelier.webp` s.d. `14-hasil-lipat-presisi.webp` | Timpa file WebP dengan rasio serupa agar tidak terpotong | Buka `pages/galeri.html` & uji Lightbox |
| Nomor WhatsApp bisnis | WAJIB DIGANTI | Nomor WA format internasional (`628...`) | `assets/js/main.js` baris 12 (`WA_NUMBER`), footer & `translations.js` (`footer.phone`) | Ganti angka tanpa `+` atau spasi pada `WA_NUMBER` | Klik tombol WA mengambang & tombol konfirmasi form |
| Alamat, jam buka & email | WAJIB DIGANTI | Alamat lengkap, jam operasional, email aktif | `assets/js/translations.js` (`footer.*`), footer 10 HTML, JSON-LD | Ganti seluruh teks demo & link `mailto:` | Cek footer dan halaman `pickup-delivery.html` |
| Peta Google Maps | WAJIB DIGANTI | URL Embed Google Maps resmi | `pages/pickup-delivery.html` (`<iframe src=...>`) | Salin URL *Share → Embed a map* dari Google Maps | Pastikan pin peta mengarah ke lokasi usaha asli |
| Media sosial (IG & TikTok) | WAJIB DIGANTI | Username / URL resmi | Footer 10 HTML & `pages/pickup-delivery.html` | Ganti `klinlaundry.demo` | Klik link sosial media di footer |
| Tarif layanan & kalkulator | WAJIB DIGANTI | Daftar harga per kg/pcs/psg & durasi | `assets/js/main.js` (`PRICING_ITEMS` baris 15–27) | Ubah `price`, `nameId`, `nameEn`, `unitId`, `unitEn`, `turnId`, `turnEn` | Buka `pages/harga.html` & uji tombol `+`/`-` |
| Zona jemput & ongkir | WAJIB DIGANTI | Nama zona, koordinat, min. order, ongkir | `assets/js/main.js` (`ZONES` baris 29–36) & `pages/pickup-delivery.html` | Sesuaikan nilai di objek `ZONES` dan label kartu | Klik setiap kartu zona pada halaman Jemput |
| Kode promo contoh (`KLINPERTAMA`) | WAJIB DIGANTI | Kode promo nyata atau hapus blok promo | `index.html` & `assets/js/translations.js` (`home.promo*`) | Ubah teks promo dan `data-wa-msg-*` | Cek section promo di Beranda |
| Domain final (`GANTI_DENGAN_DOMAIN_FINAL`) | WAJIB DIGANTI | Domain HTTPS final | 10 file HTML, `sitemap.xml`, `robots.txt` | Find & Replace semua kemunculan placeholder | Cari `GANTI_DENGAN_DOMAIN_FINAL` → hasil wajib 0 |
| Formulir jemput otomatis ke server/email | BUTUH PIHAK KETIGA | Akun layanan form eksternal / backend | `pages/pickup-delivery.html` (`#pickup-demo-form`) | Saat ini frontend-only menuju WhatsApp | Uji validasi kosong & submit valid |
| Google Analytics 4 / Tag Manager / Meta Pixel | TIDAK DIGUNAKAN | Measurement ID resmi bila pemilik meminta | Belum terpasang | Tambahkan snippet resmi sebelum `</head>` bila perlu | Verifikasi melalui Realtime Report |
| Google Search Console | BUTUH PIHAK KETIGA | Akun Google pemilik domain | Verifikasi DNS/HTML file di hosting | Daftar properti lalu kirim `sitemap.xml` | Cek status indeks di panel GSC |
| Database / Login / Admin / Payment Gateway | TIDAK DIGUNAKAN | — | Tidak termasuk paket statis ini | Tidak tersedia pada website ini | — |

## 1. Daftar Lengkap 14 Aset Foto (Batas Konservatif Paket)

Seluruh foto berada di `assets/images/` dengan format **WebP** (~860 KB total). Saat mengganti dengan foto asli pelanggan, pertahankan rasio agar gambar tidak terpotong berlebihan. Pastikan sumber/lisensi aset asli telah diverifikasi sebelum penggunaan komersial.

| No | Nama File | Dimensi Saat Ini | Rasio Rekomendasi | Penggunaan Utama |
|---|---|---|---|---|
| 01 | 01-hero-atelier.webp | 1376×768 | 16:9 | Hero Beranda, OG Image Beranda, Galeri |
| 02 | 02-mesin-atelier.webp | 780×630 | 4:3 | OG Image Galeri, Galeri (Fasilitas) |
| 03 | 03-linen-rak-gantung.webp | 800×640 | 4:3 | Tentang Kami, Galeri (Fasilitas) |
| 04 | 04-dry-clean-steam.webp | 1200×670 | 16:9 | Beranda (Dry Clean), Detail Perawatan, OG Layanan, Galeri |
| 05 | 05-detail-blazer-uap.webp | 800×640 | 4:3 | Detail Perawatan (Sutra/Wol), OG Perawatan, Galeri |
| 06 | 06-deterjen-botanical.webp | 1200×670 | 16:9 | Beranda (Keunggulan), Standar, OG Standar, Galeri |
| 07 | 07-perawatan-serat.webp | 720×720 | 1:1 | Detail Perawatan (Katun/Linen), Galeri |
| 08 | 08-pita-label-kemasan.webp | 720×720 | 1:1 | Standar & Penanganan, Galeri |
| 09 | 09-perawatan-sepatu.webp | 1000×747 | 4:3 | Beranda (Spa Sepatu), Galeri |
| 10 | 10-detail-suede-kulit.webp | 800×640 | 4:3 | Detail Perawatan (Sepatu/Kulit), Galeri |
| 11 | 11-pickup-delivery.webp | 1000×747 | 4:3 | Beranda (Bedding/Antar), OG Pickup, Galeri |
| 12 | 12-kemasan-eksklusif.webp | 800×640 | 4:3 | Alur Pemesanan, OG Alur, Galeri |
| 13 | 13-area-quality-check.webp | 1000×747 | 4:3 | Beranda (Kiloan), Tentang Kami, OG Tentang, Galeri |
| 14 | 14-hasil-lipat-presisi.webp | 860×602 | 4:3 | Paket Langganan, OG Harga/Langganan, Galeri |

## 2. Panduan Bilingual (ID & EN)

Seluruh teks antarmuka dikendalikan oleh **`assets/js/translations.js`** melalui objek `window.KLIN_TRANSLATIONS.id` dan `window.KLIN_TRANSLATIONS.en`. Bahasa default saat pertama dibuka adalah **Bahasa Indonesia (`id`)** dan pilihan pengunjung disimpan di `localStorage` (`klin_lang`).

> **Catatan penting:** Saat mengganti `<title>` atau `<meta name="description">` di HTML, wajib ganti juga kunci `meta.<halaman>.title` dan `meta.<halaman>.desc` di `assets/js/translations.js` karena JavaScript menimpa judul/deskripsi mengikuti bahasa aktif.


## 3. Data Khusus Kategori Laundry

- **Tarif & kalkulator (`assets/js/main.js` → `PRICING_ITEMS`)**: perbarui harga, satuan (`kg`/`pcs`/`psg`), nama ID/EN, dan estimasi hari kerja.

- **Zona kurir (`assets/js/main.js` → `ZONES`)**: perbarui nama zona, koordinat, minimum order gratis ongkir (`min`), jumlah slot (`slots`), dan ongkir datar (`fee`).

- **Nomor WhatsApp (`assets/js/main.js` → `WA_NUMBER`)**: ubah `'6281234567890'` menjadi nomor aktif.


## 7A. Potongan Kode HTML Asli untuk Penggantian SEO (Per Halaman)

Setiap blok **KODE SAAT INI** di bawah disalin persis dari file HTML aktual di dalam ZIP ini. Gunakan `Ctrl+F` sesuai kata kunci pencarian, lalu ganti hanya bagian nilai yang diinstruksikan tanpa menghapus tag atau atribut lainnya.


---
### Halaman: Home (Beranda) (`index.html`)

**Bagian: Title Tag — Home (Beranda)**  
File: `index.html`  
Cari dengan Ctrl+F: `<title>`

KODE SAAT INI:
```html
<title>Klin Laundry — Atelier Laundry &amp; Perawatan Pakaian Premium</title>
```

KODE PENGGANTI:
```html
<title>GANTI_DENGAN_JUDUL_UNIK_HALAMAN — GANTI_NAMA_BRAND</title>
```
Yang diganti: teks di dalam `<title>...</title>` (unik untuk tiap halaman, hindari menumpuk kata kunci). Perbarui juga kunci `meta.*.title` di `assets/js/translations.js`.  
Pemeriksaan: buka tab browser dan `view-source:`, pastikan judul baru muncul satu kali.

**Bagian: Meta Description — Home (Beranda)**  
File: `index.html`  
Cari dengan Ctrl+F: `name="description"`

KODE SAAT INI:
```html
<meta name="description" content="Layanan laundry dan perawatan pakaian di Jakarta Selatan dengan pemisahan serat, deterjen nabati, dry clean presisi, dan antar jemput terjadwal." />
```

KODE PENGGANTI:
```html
<meta name="description" content="GANTI_DENGAN_DESKRIPSI_UNIK_HALAMAN_DAN_BISNIS" />
```
Yang diganti: hanya nilai `content`. Perbarui juga kunci `meta.*.desc` di `assets/js/translations.js`.  
Pemeriksaan: pastikan deskripsi baru unik dan sesuai isi halaman (sekitar 120–160 karakter).

**Bagian: Canonical URL — Home (Beranda)**  
File: `index.html`  
Cari dengan Ctrl+F: `rel="canonical"`

KODE SAAT INI:
```html
<link rel="canonical" href="https://GANTI_DENGAN_DOMAIN_FINAL/index.html" />
```

KODE PENGGANTI:
```html
<link rel="canonical" href="https://GANTI_DENGAN_DOMAIN_FINAL/index.html" />
```
Yang diganti: ganti `GANTI_DENGAN_DOMAIN_FINAL` dengan domain HTTPS final Anda.  
Pemeriksaan: pastikan URL mengarah ke halaman itu sendiri tanpa typo.

**Bagian: Meta Robots — Home (Beranda)**  
File: `index.html`  
Cari dengan Ctrl+F: `name="robots"`

KODE SAAT INI:
```html
<meta name="robots" content="index, follow" />
```

KODE PENGGANTI:
```html
<meta name="robots" content="index, follow" />
```
Yang diganti: biarkan `index, follow` agar halaman produksi dapat diindeks mesin pencari; jangan memakai `noindex` kecuali memang ingin mengecualikan halaman.  
Pemeriksaan: pastikan `noindex` tidak muncul di produksi.

**Bagian: Open Graph — Home (Beranda)**  
File: `index.html`  
Cari dengan Ctrl+F: `property="og:type"`

KODE SAAT INI:
```html
<meta property="og:type" content="website" />
  <meta property="og:title" content="Klin Laundry — Atelier Laundry &amp; Perawatan Pakaian Premium" />
  <meta property="og:description" content="Layanan laundry dan perawatan pakaian di Jakarta Selatan dengan pemisahan serat, deterjen nabati, dry clean presisi, dan antar jemput terjadwal." />
  <meta property="og:url" content="https://GANTI_DENGAN_DOMAIN_FINAL/index.html" />
  <meta property="og:image" content="https://GANTI_DENGAN_DOMAIN_FINAL/assets/images/01-hero-atelier.webp" />
  <meta property="og:locale" content="id_ID" />
  <meta property="og:locale:alternate" content="en_US" />
```

KODE PENGGANTI:
```html
<meta property="og:type" content="website" />
  <meta property="og:title" content="GANTI_NAMA_BRAND — Atelier Laundry &amp; Perawatan Pakaian Premium" />
  <meta property="og:description" content="Layanan laundry dan perawatan pakaian di Jakarta Selatan dengan pemisahan serat, deterjen nabati, dry clean presisi, dan antar jemput terjadwal." />
  <meta property="og:url" content="https://GANTI_DENGAN_DOMAIN_FINAL/index.html" />
  <meta property="og:image" content="https://GANTI_DENGAN_DOMAIN_FINAL/assets/images/01-hero-atelier.webp" />
  <meta property="og:locale" content="id_ID" />
  <meta property="og:locale:alternate" content="en_US" />
```
Yang diganti: perbarui `og:title`, `og:description`, `og:url`, dan `og:image` dengan domain HTTPS publik serta nama brand final.  
Pemeriksaan: uji URL publik dengan Open Graph debugger atau pratinjau WhatsApp.

**Bagian: Twitter/X Card — Home (Beranda)**  
File: `index.html`  
Cari dengan Ctrl+F: `name="twitter:card"`

KODE SAAT INI:
```html
<meta name="twitter:card" content="summary_large_image" />
  <meta name="twitter:title" content="Klin Laundry — Atelier Laundry &amp; Perawatan Pakaian Premium" />
  <meta name="twitter:description" content="Pencucian terpisah satu mesin satu pelanggan, formula nabati, dan antar jemput terjadwal di Jakarta Selatan." />
  <meta name="twitter:image" content="https://GANTI_DENGAN_DOMAIN_FINAL/assets/images/01-hero-atelier.webp" />
```

KODE PENGGANTI:
```html
<meta name="twitter:card" content="summary_large_image" />
  <meta name="twitter:title" content="GANTI_NAMA_BRAND — Atelier Laundry &amp; Perawatan Pakaian Premium" />
  <meta name="twitter:description" content="Pencucian terpisah satu mesin satu pelanggan, formula nabati, dan antar jemput terjadwal di Jakarta Selatan." />
  <meta name="twitter:image" content="https://GANTI_DENGAN_DOMAIN_FINAL/assets/images/01-hero-atelier.webp" />
```
Yang diganti: sesuaikan `twitter:title`, `twitter:description`, dan `twitter:image` (domain final).  
Pemeriksaan: pastikan seluruh URL gambar dapat diakses publik via HTTPS.

**Bagian: Favicon — Home (Beranda)**  
File: `index.html`  
Cari dengan Ctrl+F: `rel="icon"`

KODE SAAT INI:
```html
<link rel="icon" type="image/svg+xml" href="favicon.svg" />
```

KODE PENGGANTI:
```html
<link rel="icon" type="image/svg+xml" href="favicon.svg" />
```
Yang diganti: timpa file `favicon.svg` di root folder dengan logo ikon pelanggan (ukuran persegi SVG). Path relatif sudah benar.  
Pemeriksaan: pastikan ikon tab browser berubah setelah hard refresh.

**Bagian: Heading Utama (H1) — Home (Beranda)**  
File: `index.html`  
Cari dengan Ctrl+F: `<h1`

KODE SAAT INI:
```html
<h1 class="display-hero" data-i18n-rich="home.heroTitle">Pakaian terawat dengan <em>ketelitian</em> seperti atelier.</h1>
```

KODE PENGGANTI:
```html
<h1 class="display-hero" data-i18n-rich="home.heroTitle">GANTI_DENGAN_HEADING_H1_FINAL<em>ketelitian</em> seperti atelier.</h1>
```
Yang diganti: teks headline (pertahankan `class` dan `data-i18n-rich`, lalu perbarui pasangan teks ID & EN di `assets/js/translations.js`). Pastikan hanya ada satu `<h1>` per halaman.  
Pemeriksaan: periksa di DevTools bahwa hanya satu `<h1>` muncul dan terbaca jelas.

**Bagian: Gambar & Alt Text — Home (Beranda)**  
File: `index.html`  
Cari dengan Ctrl+F: `<img`

KODE SAAT INI:
```html
<img src="assets/images/01-hero-atelier.webp" width="1376" height="768" fetchpriority="high" data-i18n-alt="home.alt.hero" alt="Interior atelier Klin Laundry dengan rak kemeja linen, mesin charcoal berlis kuningan, dan handuk terlipat rapi" />
```

KODE PENGGANTI:
```html
<img src="assets/images/01-hero-atelier.webp" width="1376" height="768" fetchpriority="high" data-i18n-alt="GANTI_DENGAN_DESKRIPSI_FOTO_AKURAT" alt="GANTI_DENGAN_DESKRIPSI_FOTO_AKURAT" />
```
Yang diganti: hanya nilai `alt` (dan teks pasangan `data-i18n-alt` di `assets/js/translations.js`); pertahankan `src`, `width`, `height`, dan `loading`.  
Pemeriksaan: gambar tetap tampil utuh dan alt menggambarkan isi foto.

**Bagian: Structured Data (JSON-LD) — Home (Beranda)**  
File: `index.html`  
Cari dengan Ctrl+F: `application/ld+json`

KODE SAAT INI:
```html
<script type="application/ld+json">
  {
    "@context": "https://schema.org",
    "@type": "DryCleaningOrLaundry",
    "name": "Klin Laundry",
    "description": "Layanan laundry dan perawatan pakaian di Jakarta Selatan (data demo).",
    "url": "https://GANTI_DENGAN_DOMAIN_FINAL/",
    "image": "https://GANTI_DENGAN_DOMAIN_FINAL/assets/images/01-hero-atelier.webp",
    "telephone": "+62-812-3456-7890",
    "address": {
      "@type": "PostalAddress",
      "streetAddress": "Jl. Kemang Raya No. 42 (Alamat Demo)",
      "addressLocality": "Jakarta Selatan",
      "postalCode": "12730",
      "addressCountry": "ID"
    },
    "openingHours": "Mo-Su 08:00-20:00",
    "priceRange": "Rp"
  }
  </script>
```

KODE PENGGANTI:
```html
<script type="application/ld+json">
  {
    "@context": "https://schema.org",
    "@type": "DryCleaningOrLaundry",
    "name": "GANTI_NAMA_BRAND",
    "description": "Layanan laundry dan perawatan pakaian di Jakarta Selatan (data demo).",
    "url": "https://GANTI_DENGAN_DOMAIN_FINAL/",
    "image": "https://GANTI_DENGAN_DOMAIN_FINAL/assets/images/01-hero-atelier.webp",
    "telephone": "GANTI_TELEPON_BISNIS",
    "address": {
      "@type": "PostalAddress",
      "streetAddress": "GANTI_ALAMAT_ASLI",
      "addressLocality": "Jakarta Selatan",
      "postalCode": "12730",
      "addressCountry": "ID"
    },
    "openingHours": "Mo-Su 08:00-20:00",
    "priceRange": "Rp"
  }
  </script>
```
Yang diganti: seluruh nilai `name`, `url`, `image`, `telephone`, `address`, dan `openingHours` sesuai fakta bisnis (jangan memasukkan rating/review palsu).  
Pemeriksaan: validasi kode di Google Rich Results Test atau Schema.org Validator.


---
### Halaman: Tentang Kami (`pages/tentang.html`)

**Bagian: Title Tag — Tentang Kami**  
File: `pages/tentang.html`  
Cari dengan Ctrl+F: `<title>`

KODE SAAT INI:
```html
<title>Tentang Kami — Klin Laundry</title>
```

KODE PENGGANTI:
```html
<title>GANTI_DENGAN_JUDUL_UNIK_HALAMAN — GANTI_NAMA_BRAND</title>
```
Yang diganti: teks di dalam `<title>...</title>` (unik untuk tiap halaman, hindari menumpuk kata kunci). Perbarui juga kunci `meta.*.title` di `assets/js/translations.js`.  
Pemeriksaan: buka tab browser dan `view-source:`, pastikan judul baru muncul satu kali.

**Bagian: Meta Description — Tentang Kami**  
File: `pages/tentang.html`  
Cari dengan Ctrl+F: `name="description"`

KODE SAAT INI:
```html
<meta name="description" content="Kenali profil, filosofi perawatan serat, komitmen kebersihan, dan standar kerja tim Klin Laundry." />
```

KODE PENGGANTI:
```html
<meta name="description" content="GANTI_DENGAN_DESKRIPSI_UNIK_HALAMAN_DAN_BISNIS" />
```
Yang diganti: hanya nilai `content`. Perbarui juga kunci `meta.*.desc` di `assets/js/translations.js`.  
Pemeriksaan: pastikan deskripsi baru unik dan sesuai isi halaman (sekitar 120–160 karakter).

**Bagian: Canonical URL — Tentang Kami**  
File: `pages/tentang.html`  
Cari dengan Ctrl+F: `rel="canonical"`

KODE SAAT INI:
```html
<link rel="canonical" href="https://GANTI_DENGAN_DOMAIN_FINAL/pages/tentang.html" />
```

KODE PENGGANTI:
```html
<link rel="canonical" href="https://GANTI_DENGAN_DOMAIN_FINAL/pages/tentang.html" />
```
Yang diganti: ganti `GANTI_DENGAN_DOMAIN_FINAL` dengan domain HTTPS final Anda.  
Pemeriksaan: pastikan URL mengarah ke halaman itu sendiri tanpa typo.

**Bagian: Meta Robots — Tentang Kami**  
File: `pages/tentang.html`  
Cari dengan Ctrl+F: `name="robots"`

KODE SAAT INI:
```html
<meta name="robots" content="index, follow" />
```

KODE PENGGANTI:
```html
<meta name="robots" content="index, follow" />
```
Yang diganti: biarkan `index, follow` agar halaman produksi dapat diindeks mesin pencari; jangan memakai `noindex` kecuali memang ingin mengecualikan halaman.  
Pemeriksaan: pastikan `noindex` tidak muncul di produksi.

**Bagian: Open Graph — Tentang Kami**  
File: `pages/tentang.html`  
Cari dengan Ctrl+F: `property="og:type"`

KODE SAAT INI:
```html
<meta property="og:type" content="website" />
  <meta property="og:title" content="Tentang Kami — Klin Laundry" />
  <meta property="og:description" content="Kenali profil, filosofi perawatan serat, komitmen kebersihan, dan standar kerja tim Klin Laundry." />
  <meta property="og:url" content="https://GANTI_DENGAN_DOMAIN_FINAL/pages/tentang.html" />
  <meta property="og:image" content="https://GANTI_DENGAN_DOMAIN_FINAL/assets/images/13-area-quality-check.webp" />
  <meta property="og:locale" content="id_ID" />
  <meta property="og:locale:alternate" content="en_US" />
```

KODE PENGGANTI:
```html
<meta property="og:type" content="website" />
  <meta property="og:title" content="Tentang Kami — GANTI_NAMA_BRAND" />
  <meta property="og:description" content="Kenali profil, filosofi perawatan serat, komitmen kebersihan, dan standar kerja tim GANTI_NAMA_BRAND." />
  <meta property="og:url" content="https://GANTI_DENGAN_DOMAIN_FINAL/pages/tentang.html" />
  <meta property="og:image" content="https://GANTI_DENGAN_DOMAIN_FINAL/assets/images/13-area-quality-check.webp" />
  <meta property="og:locale" content="id_ID" />
  <meta property="og:locale:alternate" content="en_US" />
```
Yang diganti: perbarui `og:title`, `og:description`, `og:url`, dan `og:image` dengan domain HTTPS publik serta nama brand final.  
Pemeriksaan: uji URL publik dengan Open Graph debugger atau pratinjau WhatsApp.

**Bagian: Twitter/X Card — Tentang Kami**  
File: `pages/tentang.html`  
Cari dengan Ctrl+F: `name="twitter:card"`

KODE SAAT INI:
```html
<meta name="twitter:card" content="summary_large_image" />
  <meta name="twitter:title" content="Tentang Kami — Klin Laundry" />
  <meta name="twitter:description" content="Filosofi atelier perawatan pakaian, visi, misi, dan komitmen kebersihan Klin Laundry." />
  <meta name="twitter:image" content="https://GANTI_DENGAN_DOMAIN_FINAL/assets/images/13-area-quality-check.webp" />
```

KODE PENGGANTI:
```html
<meta name="twitter:card" content="summary_large_image" />
  <meta name="twitter:title" content="Tentang Kami — GANTI_NAMA_BRAND" />
  <meta name="twitter:description" content="Filosofi atelier perawatan pakaian, visi, misi, dan komitmen kebersihan GANTI_NAMA_BRAND." />
  <meta name="twitter:image" content="https://GANTI_DENGAN_DOMAIN_FINAL/assets/images/13-area-quality-check.webp" />
```
Yang diganti: sesuaikan `twitter:title`, `twitter:description`, dan `twitter:image` (domain final).  
Pemeriksaan: pastikan seluruh URL gambar dapat diakses publik via HTTPS.

**Bagian: Favicon — Tentang Kami**  
File: `pages/tentang.html`  
Cari dengan Ctrl+F: `rel="icon"`

KODE SAAT INI:
```html
<link rel="icon" type="image/svg+xml" href="../favicon.svg" />
```

KODE PENGGANTI:
```html
<link rel="icon" type="image/svg+xml" href="../favicon.svg" />
```
Yang diganti: timpa file `favicon.svg` di root folder dengan logo ikon pelanggan (ukuran persegi SVG). Path relatif sudah benar.  
Pemeriksaan: pastikan ikon tab browser berubah setelah hard refresh.

**Bagian: Heading Utama (H1) — Tentang Kami**  
File: `pages/tentang.html`  
Cari dengan Ctrl+F: `<h1`

KODE SAAT INI:
```html
<h1 class="display-hero" data-i18n-rich="about.title">Merawat pakaian dengan <em>sabar</em> dan disiplin craft.</h1>
```

KODE PENGGANTI:
```html
<h1 class="display-hero" data-i18n-rich="about.title">GANTI_DENGAN_HEADING_H1_FINAL<em>sabar</em> dan disiplin craft.</h1>
```
Yang diganti: teks headline (pertahankan `class` dan `data-i18n-rich`, lalu perbarui pasangan teks ID & EN di `assets/js/translations.js`). Pastikan hanya ada satu `<h1>` per halaman.  
Pemeriksaan: periksa di DevTools bahwa hanya satu `<h1>` muncul dan terbaca jelas.

**Bagian: Gambar & Alt Text — Tentang Kami**  
File: `pages/tentang.html`  
Cari dengan Ctrl+F: `<img`

KODE SAAT INI:
```html
<img src="../assets/images/13-area-quality-check.webp" width="1000" height="747" data-i18n-alt="about.alt.main" alt="Ruang inspeksi mutu dan rak penyimpanan pakaian terlipat Klin Laundry" />
```

KODE PENGGANTI:
```html
<img src="../assets/images/13-area-quality-check.webp" width="1000" height="747" data-i18n-alt="GANTI_DENGAN_DESKRIPSI_FOTO_AKURAT" alt="GANTI_DENGAN_DESKRIPSI_FOTO_AKURAT" />
```
Yang diganti: hanya nilai `alt` (dan teks pasangan `data-i18n-alt` di `assets/js/translations.js`); pertahankan `src`, `width`, `height`, dan `loading`.  
Pemeriksaan: gambar tetap tampil utuh dan alt menggambarkan isi foto.

**Bagian: Structured Data (JSON-LD) — Tentang Kami**  
Status: **TIDAK DIGUNAKAN** pada `pages/tentang.html` karena schema `DryCleaningOrLaundry` ditempatkan pada `index.html` dan `pages/pickup-delivery.html`.


---
### Halaman: Daftar Layanan (`pages/layanan.html`)

**Bagian: Title Tag — Daftar Layanan**  
File: `pages/layanan.html`  
Cari dengan Ctrl+F: `<title>`

KODE SAAT INI:
```html
<title>Daftar Layanan — Klin Laundry</title>
```

KODE PENGGANTI:
```html
<title>GANTI_DENGAN_JUDUL_UNIK_HALAMAN — GANTI_NAMA_BRAND</title>
```
Yang diganti: teks di dalam `<title>...</title>` (unik untuk tiap halaman, hindari menumpuk kata kunci). Perbarui juga kunci `meta.*.title` di `assets/js/translations.js`.  
Pemeriksaan: buka tab browser dan `view-source:`, pastikan judul baru muncul satu kali.

**Bagian: Meta Description — Daftar Layanan**  
File: `pages/layanan.html`  
Cari dengan Ctrl+F: `name="description"`

KODE SAAT INI:
```html
<meta name="description" content="Katalog layanan lengkap Klin Laundry: cuci kiloan, satuan, dry clean, setrika uap, bedding rumah, dan perawatan sepatu atau tas." />
```

KODE PENGGANTI:
```html
<meta name="description" content="GANTI_DENGAN_DESKRIPSI_UNIK_HALAMAN_DAN_BISNIS" />
```
Yang diganti: hanya nilai `content`. Perbarui juga kunci `meta.*.desc` di `assets/js/translations.js`.  
Pemeriksaan: pastikan deskripsi baru unik dan sesuai isi halaman (sekitar 120–160 karakter).

**Bagian: Canonical URL — Daftar Layanan**  
File: `pages/layanan.html`  
Cari dengan Ctrl+F: `rel="canonical"`

KODE SAAT INI:
```html
<link rel="canonical" href="https://GANTI_DENGAN_DOMAIN_FINAL/pages/layanan.html" />
```

KODE PENGGANTI:
```html
<link rel="canonical" href="https://GANTI_DENGAN_DOMAIN_FINAL/pages/layanan.html" />
```
Yang diganti: ganti `GANTI_DENGAN_DOMAIN_FINAL` dengan domain HTTPS final Anda.  
Pemeriksaan: pastikan URL mengarah ke halaman itu sendiri tanpa typo.

**Bagian: Meta Robots — Daftar Layanan**  
File: `pages/layanan.html`  
Cari dengan Ctrl+F: `name="robots"`

KODE SAAT INI:
```html
<meta name="robots" content="index, follow" />
```

KODE PENGGANTI:
```html
<meta name="robots" content="index, follow" />
```
Yang diganti: biarkan `index, follow` agar halaman produksi dapat diindeks mesin pencari; jangan memakai `noindex` kecuali memang ingin mengecualikan halaman.  
Pemeriksaan: pastikan `noindex` tidak muncul di produksi.

**Bagian: Open Graph — Daftar Layanan**  
File: `pages/layanan.html`  
Cari dengan Ctrl+F: `property="og:type"`

KODE SAAT INI:
```html
<meta property="og:type" content="website" />
  <meta property="og:title" content="Daftar Layanan — Klin Laundry" />
  <meta property="og:description" content="Katalog layanan lengkap Klin Laundry: cuci kiloan, satuan, dry clean, setrika uap, bedding rumah, dan perawatan sepatu atau tas." />
  <meta property="og:url" content="https://GANTI_DENGAN_DOMAIN_FINAL/pages/layanan.html" />
  <meta property="og:image" content="https://GANTI_DENGAN_DOMAIN_FINAL/assets/images/04-dry-clean-steam.webp" />
  <meta property="og:locale" content="id_ID" />
  <meta property="og:locale:alternate" content="en_US" />
```

KODE PENGGANTI:
```html
<meta property="og:type" content="website" />
  <meta property="og:title" content="Daftar Layanan — GANTI_NAMA_BRAND" />
  <meta property="og:description" content="Katalog layanan lengkap GANTI_NAMA_BRAND: cuci kiloan, satuan, dry clean, setrika uap, bedding rumah, dan perawatan sepatu atau tas." />
  <meta property="og:url" content="https://GANTI_DENGAN_DOMAIN_FINAL/pages/layanan.html" />
  <meta property="og:image" content="https://GANTI_DENGAN_DOMAIN_FINAL/assets/images/04-dry-clean-steam.webp" />
  <meta property="og:locale" content="id_ID" />
  <meta property="og:locale:alternate" content="en_US" />
```
Yang diganti: perbarui `og:title`, `og:description`, `og:url`, dan `og:image` dengan domain HTTPS publik serta nama brand final.  
Pemeriksaan: uji URL publik dengan Open Graph debugger atau pratinjau WhatsApp.

**Bagian: Twitter/X Card — Daftar Layanan**  
File: `pages/layanan.html`  
Cari dengan Ctrl+F: `name="twitter:card"`

KODE SAAT INI:
```html
<meta name="twitter:card" content="summary_large_image" />
  <meta name="twitter:title" content="Daftar Layanan — Klin Laundry" />
  <meta name="twitter:description" content="Solusi perawatan harian hingga dry clean, bedding rumah, dan spa sepatu kulit di Jakarta Selatan." />
  <meta name="twitter:image" content="https://GANTI_DENGAN_DOMAIN_FINAL/assets/images/04-dry-clean-steam.webp" />
```

KODE PENGGANTI:
```html
<meta name="twitter:card" content="summary_large_image" />
  <meta name="twitter:title" content="Daftar Layanan — GANTI_NAMA_BRAND" />
  <meta name="twitter:description" content="Solusi perawatan harian hingga dry clean, bedding rumah, dan spa sepatu kulit di Jakarta Selatan." />
  <meta name="twitter:image" content="https://GANTI_DENGAN_DOMAIN_FINAL/assets/images/04-dry-clean-steam.webp" />
```
Yang diganti: sesuaikan `twitter:title`, `twitter:description`, dan `twitter:image` (domain final).  
Pemeriksaan: pastikan seluruh URL gambar dapat diakses publik via HTTPS.

**Bagian: Favicon — Daftar Layanan**  
File: `pages/layanan.html`  
Cari dengan Ctrl+F: `rel="icon"`

KODE SAAT INI:
```html
<link rel="icon" type="image/svg+xml" href="../favicon.svg" />
```

KODE PENGGANTI:
```html
<link rel="icon" type="image/svg+xml" href="../favicon.svg" />
```
Yang diganti: timpa file `favicon.svg` di root folder dengan logo ikon pelanggan (ukuran persegi SVG). Path relatif sudah benar.  
Pemeriksaan: pastikan ikon tab browser berubah setelah hard refresh.

**Bagian: Heading Utama (H1) — Daftar Layanan**  
File: `pages/layanan.html`  
Cari dengan Ctrl+F: `<h1`

KODE SAAT INI:
```html
<h1 class="display-hero" data-i18n-rich="svc.title">Solusi perawatan untuk setiap <em>serat</em> dan rutinitas.</h1>
```

KODE PENGGANTI:
```html
<h1 class="display-hero" data-i18n-rich="svc.title">GANTI_DENGAN_HEADING_H1_FINAL<em>serat</em> dan rutinitas.</h1>
```
Yang diganti: teks headline (pertahankan `class` dan `data-i18n-rich`, lalu perbarui pasangan teks ID & EN di `assets/js/translations.js`). Pastikan hanya ada satu `<h1>` per halaman.  
Pemeriksaan: periksa di DevTools bahwa hanya satu `<h1>` muncul dan terbaca jelas.

**Bagian: Gambar & Alt Text — Daftar Layanan**  
Status: **TIDAK DIGUNAKAN** — Halaman `pages/layanan.html` mengutamakan katalog/tabel tipografis tanpa tag `<img>` di dalam `<main>` (semua 14 foto terdokumentasi di `pages/galeri.html`).

**Bagian: Structured Data (JSON-LD) — Daftar Layanan**  
Status: **TIDAK DIGUNAKAN** pada `pages/layanan.html` karena schema `DryCleaningOrLaundry` ditempatkan pada `index.html` dan `pages/pickup-delivery.html`.


---
### Halaman: Detail Perawatan (`pages/detail-perawatan.html`)

**Bagian: Title Tag — Detail Perawatan**  
File: `pages/detail-perawatan.html`  
Cari dengan Ctrl+F: `<title>`

KODE SAAT INI:
```html
<title>Detail Perawatan — Klin Laundry</title>
```

KODE PENGGANTI:
```html
<title>GANTI_DENGAN_JUDUL_UNIK_HALAMAN — GANTI_NAMA_BRAND</title>
```
Yang diganti: teks di dalam `<title>...</title>` (unik untuk tiap halaman, hindari menumpuk kata kunci). Perbarui juga kunci `meta.*.title` di `assets/js/translations.js`.  
Pemeriksaan: buka tab browser dan `view-source:`, pastikan judul baru muncul satu kali.

**Bagian: Meta Description — Detail Perawatan**  
File: `pages/detail-perawatan.html`  
Cari dengan Ctrl+F: `name="description"`

KODE SAAT INI:
```html
<meta name="description" content="Panduan mendalam mengenai jenis bahan, metode perawatan, estimasi proses, dan ketentuan khusus untuk kain sensitif." />
```

KODE PENGGANTI:
```html
<meta name="description" content="GANTI_DENGAN_DESKRIPSI_UNIK_HALAMAN_DAN_BISNIS" />
```
Yang diganti: hanya nilai `content`. Perbarui juga kunci `meta.*.desc` di `assets/js/translations.js`.  
Pemeriksaan: pastikan deskripsi baru unik dan sesuai isi halaman (sekitar 120–160 karakter).

**Bagian: Canonical URL — Detail Perawatan**  
File: `pages/detail-perawatan.html`  
Cari dengan Ctrl+F: `rel="canonical"`

KODE SAAT INI:
```html
<link rel="canonical" href="https://GANTI_DENGAN_DOMAIN_FINAL/pages/detail-perawatan.html" />
```

KODE PENGGANTI:
```html
<link rel="canonical" href="https://GANTI_DENGAN_DOMAIN_FINAL/pages/detail-perawatan.html" />
```
Yang diganti: ganti `GANTI_DENGAN_DOMAIN_FINAL` dengan domain HTTPS final Anda.  
Pemeriksaan: pastikan URL mengarah ke halaman itu sendiri tanpa typo.

**Bagian: Meta Robots — Detail Perawatan**  
File: `pages/detail-perawatan.html`  
Cari dengan Ctrl+F: `name="robots"`

KODE SAAT INI:
```html
<meta name="robots" content="index, follow" />
```

KODE PENGGANTI:
```html
<meta name="robots" content="index, follow" />
```
Yang diganti: biarkan `index, follow` agar halaman produksi dapat diindeks mesin pencari; jangan memakai `noindex` kecuali memang ingin mengecualikan halaman.  
Pemeriksaan: pastikan `noindex` tidak muncul di produksi.

**Bagian: Open Graph — Detail Perawatan**  
File: `pages/detail-perawatan.html`  
Cari dengan Ctrl+F: `property="og:type"`

KODE SAAT INI:
```html
<meta property="og:type" content="website" />
  <meta property="og:title" content="Detail Perawatan — Klin Laundry" />
  <meta property="og:description" content="Panduan mendalam mengenai jenis bahan, metode perawatan, estimasi proses, dan ketentuan khusus untuk kain sensitif." />
  <meta property="og:url" content="https://GANTI_DENGAN_DOMAIN_FINAL/pages/detail-perawatan.html" />
  <meta property="og:image" content="https://GANTI_DENGAN_DOMAIN_FINAL/assets/images/05-detail-blazer-uap.webp" />
  <meta property="og:locale" content="id_ID" />
  <meta property="og:locale:alternate" content="en_US" />
```

KODE PENGGANTI:
```html
<meta property="og:type" content="website" />
  <meta property="og:title" content="Detail Perawatan — GANTI_NAMA_BRAND" />
  <meta property="og:description" content="Panduan mendalam mengenai jenis bahan, metode perawatan, estimasi proses, dan ketentuan khusus untuk kain sensitif." />
  <meta property="og:url" content="https://GANTI_DENGAN_DOMAIN_FINAL/pages/detail-perawatan.html" />
  <meta property="og:image" content="https://GANTI_DENGAN_DOMAIN_FINAL/assets/images/05-detail-blazer-uap.webp" />
  <meta property="og:locale" content="id_ID" />
  <meta property="og:locale:alternate" content="en_US" />
```
Yang diganti: perbarui `og:title`, `og:description`, `og:url`, dan `og:image` dengan domain HTTPS publik serta nama brand final.  
Pemeriksaan: uji URL publik dengan Open Graph debugger atau pratinjau WhatsApp.

**Bagian: Twitter/X Card — Detail Perawatan**  
File: `pages/detail-perawatan.html`  
Cari dengan Ctrl+F: `name="twitter:card"`

KODE SAAT INI:
```html
<meta name="twitter:card" content="summary_large_image" />
  <meta name="twitter:title" content="Detail Perawatan — Klin Laundry" />
  <meta name="twitter:description" content="Metode perawatan sutra, wol, linen alami, jas formal, serta sepatu kulit dan suede." />
  <meta name="twitter:image" content="https://GANTI_DENGAN_DOMAIN_FINAL/assets/images/05-detail-blazer-uap.webp" />
```

KODE PENGGANTI:
```html
<meta name="twitter:card" content="summary_large_image" />
  <meta name="twitter:title" content="Detail Perawatan — GANTI_NAMA_BRAND" />
  <meta name="twitter:description" content="Metode perawatan sutra, wol, linen alami, jas formal, serta sepatu kulit dan suede." />
  <meta name="twitter:image" content="https://GANTI_DENGAN_DOMAIN_FINAL/assets/images/05-detail-blazer-uap.webp" />
```
Yang diganti: sesuaikan `twitter:title`, `twitter:description`, dan `twitter:image` (domain final).  
Pemeriksaan: pastikan seluruh URL gambar dapat diakses publik via HTTPS.

**Bagian: Favicon — Detail Perawatan**  
File: `pages/detail-perawatan.html`  
Cari dengan Ctrl+F: `rel="icon"`

KODE SAAT INI:
```html
<link rel="icon" type="image/svg+xml" href="../favicon.svg" />
```

KODE PENGGANTI:
```html
<link rel="icon" type="image/svg+xml" href="../favicon.svg" />
```
Yang diganti: timpa file `favicon.svg` di root folder dengan logo ikon pelanggan (ukuran persegi SVG). Path relatif sudah benar.  
Pemeriksaan: pastikan ikon tab browser berubah setelah hard refresh.

**Bagian: Heading Utama (H1) — Detail Perawatan**  
File: `pages/detail-perawatan.html`  
Cari dengan Ctrl+F: `<h1`

KODE SAAT INI:
```html
<h1 class="display-hero" data-i18n-rich="care.title">Setiap material punya <em>ritme</em> perawatan sendiri.</h1>
```

KODE PENGGANTI:
```html
<h1 class="display-hero" data-i18n-rich="care.title">GANTI_DENGAN_HEADING_H1_FINAL<em>ritme</em> perawatan sendiri.</h1>
```
Yang diganti: teks headline (pertahankan `class` dan `data-i18n-rich`, lalu perbarui pasangan teks ID & EN di `assets/js/translations.js`). Pastikan hanya ada satu `<h1>` per halaman.  
Pemeriksaan: periksa di DevTools bahwa hanya satu `<h1>` muncul dan terbaca jelas.

**Bagian: Gambar & Alt Text — Detail Perawatan**  
File: `pages/detail-perawatan.html`  
Cari dengan Ctrl+F: `<img`

KODE SAAT INI:
```html
<img src="../assets/images/05-detail-blazer-uap.webp" width="800" height="640" data-i18n-alt="care.alt.silk" alt="Detail uap pada blazer wol plum dan kerah kemeja sutra putih" />
```

KODE PENGGANTI:
```html
<img src="../assets/images/05-detail-blazer-uap.webp" width="800" height="640" data-i18n-alt="GANTI_DENGAN_DESKRIPSI_FOTO_AKURAT" alt="GANTI_DENGAN_DESKRIPSI_FOTO_AKURAT" />
```
Yang diganti: hanya nilai `alt` (dan teks pasangan `data-i18n-alt` di `assets/js/translations.js`); pertahankan `src`, `width`, `height`, dan `loading`.  
Pemeriksaan: gambar tetap tampil utuh dan alt menggambarkan isi foto.

**Bagian: Structured Data (JSON-LD) — Detail Perawatan**  
Status: **TIDAK DIGUNAKAN** pada `pages/detail-perawatan.html` karena schema `DryCleaningOrLaundry` ditempatkan pada `index.html` dan `pages/pickup-delivery.html`.


---
### Halaman: Daftar Harga (`pages/harga.html`)

**Bagian: Title Tag — Daftar Harga**  
File: `pages/harga.html`  
Cari dengan Ctrl+F: `<title>`

KODE SAAT INI:
```html
<title>Daftar Harga &amp; Kalkulator Estimasi — Klin Laundry</title>
```

KODE PENGGANTI:
```html
<title>GANTI_DENGAN_JUDUL_UNIK_HALAMAN — GANTI_NAMA_BRAND</title>
```
Yang diganti: teks di dalam `<title>...</title>` (unik untuk tiap halaman, hindari menumpuk kata kunci). Perbarui juga kunci `meta.*.title` di `assets/js/translations.js`.  
Pemeriksaan: buka tab browser dan `view-source:`, pastikan judul baru muncul satu kali.

**Bagian: Meta Description — Daftar Harga**  
File: `pages/harga.html`  
Cari dengan Ctrl+F: `name="description"`

KODE SAAT INI:
```html
<meta name="description" content="Daftar tarif cuci kiloan, satuan, dry clean, sepatu, dan linen rumah dengan kalkulator estimasi biaya transparan." />
```

KODE PENGGANTI:
```html
<meta name="description" content="GANTI_DENGAN_DESKRIPSI_UNIK_HALAMAN_DAN_BISNIS" />
```
Yang diganti: hanya nilai `content`. Perbarui juga kunci `meta.*.desc` di `assets/js/translations.js`.  
Pemeriksaan: pastikan deskripsi baru unik dan sesuai isi halaman (sekitar 120–160 karakter).

**Bagian: Canonical URL — Daftar Harga**  
File: `pages/harga.html`  
Cari dengan Ctrl+F: `rel="canonical"`

KODE SAAT INI:
```html
<link rel="canonical" href="https://GANTI_DENGAN_DOMAIN_FINAL/pages/harga.html" />
```

KODE PENGGANTI:
```html
<link rel="canonical" href="https://GANTI_DENGAN_DOMAIN_FINAL/pages/harga.html" />
```
Yang diganti: ganti `GANTI_DENGAN_DOMAIN_FINAL` dengan domain HTTPS final Anda.  
Pemeriksaan: pastikan URL mengarah ke halaman itu sendiri tanpa typo.

**Bagian: Meta Robots — Daftar Harga**  
File: `pages/harga.html`  
Cari dengan Ctrl+F: `name="robots"`

KODE SAAT INI:
```html
<meta name="robots" content="index, follow" />
```

KODE PENGGANTI:
```html
<meta name="robots" content="index, follow" />
```
Yang diganti: biarkan `index, follow` agar halaman produksi dapat diindeks mesin pencari; jangan memakai `noindex` kecuali memang ingin mengecualikan halaman.  
Pemeriksaan: pastikan `noindex` tidak muncul di produksi.

**Bagian: Open Graph — Daftar Harga**  
File: `pages/harga.html`  
Cari dengan Ctrl+F: `property="og:type"`

KODE SAAT INI:
```html
<meta property="og:type" content="website" />
  <meta property="og:title" content="Daftar Harga &amp; Kalkulator Estimasi — Klin Laundry" />
  <meta property="og:description" content="Daftar tarif cuci kiloan, satuan, dry clean, sepatu, dan linen rumah dengan kalkulator estimasi biaya transparan." />
  <meta property="og:url" content="https://GANTI_DENGAN_DOMAIN_FINAL/pages/harga.html" />
  <meta property="og:image" content="https://GANTI_DENGAN_DOMAIN_FINAL/assets/images/14-hasil-lipat-presisi.webp" />
  <meta property="og:locale" content="id_ID" />
  <meta property="og:locale:alternate" content="en_US" />
```

KODE PENGGANTI:
```html
<meta property="og:type" content="website" />
  <meta property="og:title" content="Daftar Harga &amp; Kalkulator Estimasi — GANTI_NAMA_BRAND" />
  <meta property="og:description" content="Daftar tarif cuci kiloan, satuan, dry clean, sepatu, dan linen rumah dengan kalkulator estimasi biaya transparan." />
  <meta property="og:url" content="https://GANTI_DENGAN_DOMAIN_FINAL/pages/harga.html" />
  <meta property="og:image" content="https://GANTI_DENGAN_DOMAIN_FINAL/assets/images/14-hasil-lipat-presisi.webp" />
  <meta property="og:locale" content="id_ID" />
  <meta property="og:locale:alternate" content="en_US" />
```
Yang diganti: perbarui `og:title`, `og:description`, `og:url`, dan `og:image` dengan domain HTTPS publik serta nama brand final.  
Pemeriksaan: uji URL publik dengan Open Graph debugger atau pratinjau WhatsApp.

**Bagian: Twitter/X Card — Daftar Harga**  
File: `pages/harga.html`  
Cari dengan Ctrl+F: `name="twitter:card"`

KODE SAAT INI:
```html
<meta name="twitter:card" content="summary_large_image" />
  <meta name="twitter:title" content="Daftar Harga &amp; Kalkulator Estimasi — Klin Laundry" />
  <meta name="twitter:description" content="Tarif demo terbuka untuk setiap layanan beserta simulator estimasi WhatsApp." />
  <meta name="twitter:image" content="https://GANTI_DENGAN_DOMAIN_FINAL/assets/images/14-hasil-lipat-presisi.webp" />
```

KODE PENGGANTI:
```html
<meta name="twitter:card" content="summary_large_image" />
  <meta name="twitter:title" content="Daftar Harga &amp; Kalkulator Estimasi — GANTI_NAMA_BRAND" />
  <meta name="twitter:description" content="Tarif demo terbuka untuk setiap layanan beserta simulator estimasi WhatsApp." />
  <meta name="twitter:image" content="https://GANTI_DENGAN_DOMAIN_FINAL/assets/images/14-hasil-lipat-presisi.webp" />
```
Yang diganti: sesuaikan `twitter:title`, `twitter:description`, dan `twitter:image` (domain final).  
Pemeriksaan: pastikan seluruh URL gambar dapat diakses publik via HTTPS.

**Bagian: Favicon — Daftar Harga**  
File: `pages/harga.html`  
Cari dengan Ctrl+F: `rel="icon"`

KODE SAAT INI:
```html
<link rel="icon" type="image/svg+xml" href="../favicon.svg" />
```

KODE PENGGANTI:
```html
<link rel="icon" type="image/svg+xml" href="../favicon.svg" />
```
Yang diganti: timpa file `favicon.svg` di root folder dengan logo ikon pelanggan (ukuran persegi SVG). Path relatif sudah benar.  
Pemeriksaan: pastikan ikon tab browser berubah setelah hard refresh.

**Bagian: Heading Utama (H1) — Daftar Harga**  
File: `pages/harga.html`  
Cari dengan Ctrl+F: `<h1`

KODE SAAT INI:
```html
<h1 class="display-hero" data-i18n-rich="price.title">Tarif jelas dalam satu <em>lembar</em> terbuka.</h1>
```

KODE PENGGANTI:
```html
<h1 class="display-hero" data-i18n-rich="price.title">GANTI_DENGAN_HEADING_H1_FINAL<em>lembar</em> terbuka.</h1>
```
Yang diganti: teks headline (pertahankan `class` dan `data-i18n-rich`, lalu perbarui pasangan teks ID & EN di `assets/js/translations.js`). Pastikan hanya ada satu `<h1>` per halaman.  
Pemeriksaan: periksa di DevTools bahwa hanya satu `<h1>` muncul dan terbaca jelas.

**Bagian: Gambar & Alt Text — Daftar Harga**  
Status: **TIDAK DIGUNAKAN** — Halaman `pages/harga.html` mengutamakan katalog/tabel tipografis tanpa tag `<img>` di dalam `<main>` (semua 14 foto terdokumentasi di `pages/galeri.html`).

**Bagian: Structured Data (JSON-LD) — Daftar Harga**  
Status: **TIDAK DIGUNAKAN** pada `pages/harga.html` karena schema `DryCleaningOrLaundry` ditempatkan pada `index.html` dan `pages/pickup-delivery.html`.


---
### Halaman: Alur Pemesanan & FAQ (`pages/alur-pemesanan.html`)

**Bagian: Title Tag — Alur Pemesanan & FAQ**  
File: `pages/alur-pemesanan.html`  
Cari dengan Ctrl+F: `<title>`

KODE SAAT INI:
```html
<title>Alur Pemesanan &amp; FAQ — Klin Laundry</title>
```

KODE PENGGANTI:
```html
<title>GANTI_DENGAN_JUDUL_UNIK_HALAMAN — GANTI_NAMA_BRAND</title>
```
Yang diganti: teks di dalam `<title>...</title>` (unik untuk tiap halaman, hindari menumpuk kata kunci). Perbarui juga kunci `meta.*.title` di `assets/js/translations.js`.  
Pemeriksaan: buka tab browser dan `view-source:`, pastikan judul baru muncul satu kali.

**Bagian: Meta Description — Alur Pemesanan & FAQ**  
File: `pages/alur-pemesanan.html`  
Cari dengan Ctrl+F: `name="description"`

KODE SAAT INI:
```html
<meta name="description" content="Enam langkah jelas dari drop-off atau penjemputan, pencatatan, proses pencucian, quality check, hingga pengantaran kembali." />
```

KODE PENGGANTI:
```html
<meta name="description" content="GANTI_DENGAN_DESKRIPSI_UNIK_HALAMAN_DAN_BISNIS" />
```
Yang diganti: hanya nilai `content`. Perbarui juga kunci `meta.*.desc` di `assets/js/translations.js`.  
Pemeriksaan: pastikan deskripsi baru unik dan sesuai isi halaman (sekitar 120–160 karakter).

**Bagian: Canonical URL — Alur Pemesanan & FAQ**  
File: `pages/alur-pemesanan.html`  
Cari dengan Ctrl+F: `rel="canonical"`

KODE SAAT INI:
```html
<link rel="canonical" href="https://GANTI_DENGAN_DOMAIN_FINAL/pages/alur-pemesanan.html" />
```

KODE PENGGANTI:
```html
<link rel="canonical" href="https://GANTI_DENGAN_DOMAIN_FINAL/pages/alur-pemesanan.html" />
```
Yang diganti: ganti `GANTI_DENGAN_DOMAIN_FINAL` dengan domain HTTPS final Anda.  
Pemeriksaan: pastikan URL mengarah ke halaman itu sendiri tanpa typo.

**Bagian: Meta Robots — Alur Pemesanan & FAQ**  
File: `pages/alur-pemesanan.html`  
Cari dengan Ctrl+F: `name="robots"`

KODE SAAT INI:
```html
<meta name="robots" content="index, follow" />
```

KODE PENGGANTI:
```html
<meta name="robots" content="index, follow" />
```
Yang diganti: biarkan `index, follow` agar halaman produksi dapat diindeks mesin pencari; jangan memakai `noindex` kecuali memang ingin mengecualikan halaman.  
Pemeriksaan: pastikan `noindex` tidak muncul di produksi.

**Bagian: Open Graph — Alur Pemesanan & FAQ**  
File: `pages/alur-pemesanan.html`  
Cari dengan Ctrl+F: `property="og:type"`

KODE SAAT INI:
```html
<meta property="og:type" content="website" />
  <meta property="og:title" content="Alur Pemesanan &amp; FAQ — Klin Laundry" />
  <meta property="og:description" content="Enam langkah jelas dari drop-off atau penjemputan, pencatatan, proses pencucian, quality check, hingga pengantaran kembali." />
  <meta property="og:url" content="https://GANTI_DENGAN_DOMAIN_FINAL/pages/alur-pemesanan.html" />
  <meta property="og:image" content="https://GANTI_DENGAN_DOMAIN_FINAL/assets/images/12-kemasan-eksklusif.webp" />
  <meta property="og:locale" content="id_ID" />
  <meta property="og:locale:alternate" content="en_US" />
```

KODE PENGGANTI:
```html
<meta property="og:type" content="website" />
  <meta property="og:title" content="Alur Pemesanan &amp; FAQ — GANTI_NAMA_BRAND" />
  <meta property="og:description" content="Enam langkah jelas dari drop-off atau penjemputan, pencatatan, proses pencucian, quality check, hingga pengantaran kembali." />
  <meta property="og:url" content="https://GANTI_DENGAN_DOMAIN_FINAL/pages/alur-pemesanan.html" />
  <meta property="og:image" content="https://GANTI_DENGAN_DOMAIN_FINAL/assets/images/12-kemasan-eksklusif.webp" />
  <meta property="og:locale" content="id_ID" />
  <meta property="og:locale:alternate" content="en_US" />
```
Yang diganti: perbarui `og:title`, `og:description`, `og:url`, dan `og:image` dengan domain HTTPS publik serta nama brand final.  
Pemeriksaan: uji URL publik dengan Open Graph debugger atau pratinjau WhatsApp.

**Bagian: Twitter/X Card — Alur Pemesanan & FAQ**  
File: `pages/alur-pemesanan.html`  
Cari dengan Ctrl+F: `name="twitter:card"`

KODE SAAT INI:
```html
<meta name="twitter:card" content="summary_large_image" />
  <meta name="twitter:title" content="Alur Pemesanan &amp; FAQ — Klin Laundry" />
  <meta name="twitter:description" content="Transparansi alur pemesanan laundry dan pertanyaan umum pelanggan Klin Laundry." />
  <meta name="twitter:image" content="https://GANTI_DENGAN_DOMAIN_FINAL/assets/images/12-kemasan-eksklusif.webp" />
```

KODE PENGGANTI:
```html
<meta name="twitter:card" content="summary_large_image" />
  <meta name="twitter:title" content="Alur Pemesanan &amp; FAQ — GANTI_NAMA_BRAND" />
  <meta name="twitter:description" content="Transparansi alur pemesanan laundry dan pertanyaan umum pelanggan GANTI_NAMA_BRAND." />
  <meta name="twitter:image" content="https://GANTI_DENGAN_DOMAIN_FINAL/assets/images/12-kemasan-eksklusif.webp" />
```
Yang diganti: sesuaikan `twitter:title`, `twitter:description`, dan `twitter:image` (domain final).  
Pemeriksaan: pastikan seluruh URL gambar dapat diakses publik via HTTPS.

**Bagian: Favicon — Alur Pemesanan & FAQ**  
File: `pages/alur-pemesanan.html`  
Cari dengan Ctrl+F: `rel="icon"`

KODE SAAT INI:
```html
<link rel="icon" type="image/svg+xml" href="../favicon.svg" />
```

KODE PENGGANTI:
```html
<link rel="icon" type="image/svg+xml" href="../favicon.svg" />
```
Yang diganti: timpa file `favicon.svg` di root folder dengan logo ikon pelanggan (ukuran persegi SVG). Path relatif sudah benar.  
Pemeriksaan: pastikan ikon tab browser berubah setelah hard refresh.

**Bagian: Heading Utama (H1) — Alur Pemesanan & FAQ**  
File: `pages/alur-pemesanan.html`  
Cari dengan Ctrl+F: `<h1`

KODE SAAT INI:
```html
<h1 class="display-hero" data-i18n-rich="proc.title">Enam langkah tenang dari <em>jemput</em> hingga kembali rapi.</h1>
```

KODE PENGGANTI:
```html
<h1 class="display-hero" data-i18n-rich="proc.title">GANTI_DENGAN_HEADING_H1_FINAL<em>jemput</em> hingga kembali rapi.</h1>
```
Yang diganti: teks headline (pertahankan `class` dan `data-i18n-rich`, lalu perbarui pasangan teks ID & EN di `assets/js/translations.js`). Pastikan hanya ada satu `<h1>` per halaman.  
Pemeriksaan: periksa di DevTools bahwa hanya satu `<h1>` muncul dan terbaca jelas.

**Bagian: Gambar & Alt Text — Alur Pemesanan & FAQ**  
File: `pages/alur-pemesanan.html`  
Cari dengan Ctrl+F: `<img`

KODE SAAT INI:
```html
<img src="../assets/images/12-kemasan-eksklusif.webp" width="800" height="640" loading="lazy" data-i18n-alt="proc.alt.wrap" alt="Kantong garmen kanvas plum dan tote katun untuk pengemasan eksklusif" />
```

KODE PENGGANTI:
```html
<img src="../assets/images/12-kemasan-eksklusif.webp" width="800" height="640" loading="lazy" data-i18n-alt="GANTI_DENGAN_DESKRIPSI_FOTO_AKURAT" alt="GANTI_DENGAN_DESKRIPSI_FOTO_AKURAT" />
```
Yang diganti: hanya nilai `alt` (dan teks pasangan `data-i18n-alt` di `assets/js/translations.js`); pertahankan `src`, `width`, `height`, dan `loading`.  
Pemeriksaan: gambar tetap tampil utuh dan alt menggambarkan isi foto.

**Bagian: Structured Data (JSON-LD) — Alur Pemesanan & FAQ**  
Status: **TIDAK DIGUNAKAN** pada `pages/alur-pemesanan.html` karena schema `DryCleaningOrLaundry` ditempatkan pada `index.html` dan `pages/pickup-delivery.html`.


---
### Halaman: Pickup & Delivery & Kontak (`pages/pickup-delivery.html`)

**Bagian: Title Tag — Pickup & Delivery & Kontak**  
File: `pages/pickup-delivery.html`  
Cari dengan Ctrl+F: `<title>`

KODE SAAT INI:
```html
<title>Pickup &amp; Delivery &amp; Kontak — Klin Laundry</title>
```

KODE PENGGANTI:
```html
<title>GANTI_DENGAN_JUDUL_UNIK_HALAMAN — GANTI_NAMA_BRAND</title>
```
Yang diganti: teks di dalam `<title>...</title>` (unik untuk tiap halaman, hindari menumpuk kata kunci). Perbarui juga kunci `meta.*.title` di `assets/js/translations.js`.  
Pemeriksaan: buka tab browser dan `view-source:`, pastikan judul baru muncul satu kali.

**Bagian: Meta Description — Pickup & Delivery & Kontak**  
File: `pages/pickup-delivery.html`  
Cari dengan Ctrl+F: `name="description"`

KODE SAAT INI:
```html
<meta name="description" content="Cakupan area jemput antar Jakarta Selatan, jadwal operasional, peta lokasi demo, kontak WhatsApp, dan formulir permintaan penjemputan." />
```

KODE PENGGANTI:
```html
<meta name="description" content="GANTI_DENGAN_DESKRIPSI_UNIK_HALAMAN_DAN_BISNIS" />
```
Yang diganti: hanya nilai `content`. Perbarui juga kunci `meta.*.desc` di `assets/js/translations.js`.  
Pemeriksaan: pastikan deskripsi baru unik dan sesuai isi halaman (sekitar 120–160 karakter).

**Bagian: Canonical URL — Pickup & Delivery & Kontak**  
File: `pages/pickup-delivery.html`  
Cari dengan Ctrl+F: `rel="canonical"`

KODE SAAT INI:
```html
<link rel="canonical" href="https://GANTI_DENGAN_DOMAIN_FINAL/pages/pickup-delivery.html" />
```

KODE PENGGANTI:
```html
<link rel="canonical" href="https://GANTI_DENGAN_DOMAIN_FINAL/pages/pickup-delivery.html" />
```
Yang diganti: ganti `GANTI_DENGAN_DOMAIN_FINAL` dengan domain HTTPS final Anda.  
Pemeriksaan: pastikan URL mengarah ke halaman itu sendiri tanpa typo.

**Bagian: Meta Robots — Pickup & Delivery & Kontak**  
File: `pages/pickup-delivery.html`  
Cari dengan Ctrl+F: `name="robots"`

KODE SAAT INI:
```html
<meta name="robots" content="index, follow" />
```

KODE PENGGANTI:
```html
<meta name="robots" content="index, follow" />
```
Yang diganti: biarkan `index, follow` agar halaman produksi dapat diindeks mesin pencari; jangan memakai `noindex` kecuali memang ingin mengecualikan halaman.  
Pemeriksaan: pastikan `noindex` tidak muncul di produksi.

**Bagian: Open Graph — Pickup & Delivery & Kontak**  
File: `pages/pickup-delivery.html`  
Cari dengan Ctrl+F: `property="og:type"`

KODE SAAT INI:
```html
<meta property="og:type" content="website" />
  <meta property="og:title" content="Pickup &amp; Delivery &amp; Kontak — Klin Laundry" />
  <meta property="og:description" content="Cakupan area jemput antar Jakarta Selatan, jadwal operasional, peta lokasi demo, kontak WhatsApp, dan formulir permintaan penjemputan." />
  <meta property="og:url" content="https://GANTI_DENGAN_DOMAIN_FINAL/pages/pickup-delivery.html" />
  <meta property="og:image" content="https://GANTI_DENGAN_DOMAIN_FINAL/assets/images/11-pickup-delivery.webp" />
  <meta property="og:locale" content="id_ID" />
  <meta property="og:locale:alternate" content="en_US" />
```

KODE PENGGANTI:
```html
<meta property="og:type" content="website" />
  <meta property="og:title" content="Pickup &amp; Delivery &amp; Kontak — GANTI_NAMA_BRAND" />
  <meta property="og:description" content="Cakupan area jemput antar Jakarta Selatan, jadwal operasional, peta lokasi demo, kontak WhatsApp, dan formulir permintaan penjemputan." />
  <meta property="og:url" content="https://GANTI_DENGAN_DOMAIN_FINAL/pages/pickup-delivery.html" />
  <meta property="og:image" content="https://GANTI_DENGAN_DOMAIN_FINAL/assets/images/11-pickup-delivery.webp" />
  <meta property="og:locale" content="id_ID" />
  <meta property="og:locale:alternate" content="en_US" />
```
Yang diganti: perbarui `og:title`, `og:description`, `og:url`, dan `og:image` dengan domain HTTPS publik serta nama brand final.  
Pemeriksaan: uji URL publik dengan Open Graph debugger atau pratinjau WhatsApp.

**Bagian: Twitter/X Card — Pickup & Delivery & Kontak**  
File: `pages/pickup-delivery.html`  
Cari dengan Ctrl+F: `name="twitter:card"`

KODE SAAT INI:
```html
<meta name="twitter:card" content="summary_large_image" />
  <meta name="twitter:title" content="Pickup &amp; Delivery &amp; Kontak — Klin Laundry" />
  <meta name="twitter:description" content="Jadwalkan layanan antar jemput laundry Jakarta Selatan dan temukan peta lokasi demo Klin Laundry." />
  <meta name="twitter:image" content="https://GANTI_DENGAN_DOMAIN_FINAL/assets/images/11-pickup-delivery.webp" />
```

KODE PENGGANTI:
```html
<meta name="twitter:card" content="summary_large_image" />
  <meta name="twitter:title" content="Pickup &amp; Delivery &amp; Kontak — GANTI_NAMA_BRAND" />
  <meta name="twitter:description" content="Jadwalkan layanan antar jemput laundry Jakarta Selatan dan temukan peta lokasi demo GANTI_NAMA_BRAND." />
  <meta name="twitter:image" content="https://GANTI_DENGAN_DOMAIN_FINAL/assets/images/11-pickup-delivery.webp" />
```
Yang diganti: sesuaikan `twitter:title`, `twitter:description`, dan `twitter:image` (domain final).  
Pemeriksaan: pastikan seluruh URL gambar dapat diakses publik via HTTPS.

**Bagian: Favicon — Pickup & Delivery & Kontak**  
File: `pages/pickup-delivery.html`  
Cari dengan Ctrl+F: `rel="icon"`

KODE SAAT INI:
```html
<link rel="icon" type="image/svg+xml" href="../favicon.svg" />
```

KODE PENGGANTI:
```html
<link rel="icon" type="image/svg+xml" href="../favicon.svg" />
```
Yang diganti: timpa file `favicon.svg` di root folder dengan logo ikon pelanggan (ukuran persegi SVG). Path relatif sudah benar.  
Pemeriksaan: pastikan ikon tab browser berubah setelah hard refresh.

**Bagian: Heading Utama (H1) — Pickup & Delivery & Kontak**  
File: `pages/pickup-delivery.html`  
Cari dengan Ctrl+F: `<h1`

KODE SAAT INI:
```html
<h1 class="display-hero" data-i18n-rich="pick.title">Kami datang ke <em>pintu</em> Anda sesuai jadwal.</h1>
```

KODE PENGGANTI:
```html
<h1 class="display-hero" data-i18n-rich="pick.title">GANTI_DENGAN_HEADING_H1_FINAL<em>pintu</em> Anda sesuai jadwal.</h1>
```
Yang diganti: teks headline (pertahankan `class` dan `data-i18n-rich`, lalu perbarui pasangan teks ID & EN di `assets/js/translations.js`). Pastikan hanya ada satu `<h1>` per halaman.  
Pemeriksaan: periksa di DevTools bahwa hanya satu `<h1>` muncul dan terbaca jelas.

**Bagian: Gambar & Alt Text — Pickup & Delivery & Kontak**  
Status: **TIDAK DIGUNAKAN** — Halaman `pages/pickup-delivery.html` mengutamakan katalog/tabel tipografis tanpa tag `<img>` di dalam `<main>` (semua 14 foto terdokumentasi di `pages/galeri.html`).

**Bagian: Structured Data (JSON-LD) — Pickup & Delivery & Kontak**  
File: `pages/pickup-delivery.html`  
Cari dengan Ctrl+F: `application/ld+json`

KODE SAAT INI:
```html
<script type="application/ld+json">
  {
    "@context": "https://schema.org",
    "@type": "DryCleaningOrLaundry",
    "name": "Klin Laundry",
    "url": "https://GANTI_DENGAN_DOMAIN_FINAL/pages/pickup-delivery.html",
    "telephone": "+62-812-3456-7890",
    "address": {
      "@type": "PostalAddress",
      "streetAddress": "Jl. Kemang Raya No. 42 (Alamat Demo)",
      "addressLocality": "Jakarta Selatan",
      "postalCode": "12730",
      "addressCountry": "ID"
    },
    "areaServed": "Jakarta Selatan"
  }
  </script>
```

KODE PENGGANTI:
```html
<script type="application/ld+json">
  {
    "@context": "https://schema.org",
    "@type": "DryCleaningOrLaundry",
    "name": "GANTI_NAMA_BRAND",
    "url": "https://GANTI_DENGAN_DOMAIN_FINAL/pages/pickup-delivery.html",
    "telephone": "GANTI_TELEPON_BISNIS",
    "address": {
      "@type": "PostalAddress",
      "streetAddress": "GANTI_ALAMAT_ASLI",
      "addressLocality": "Jakarta Selatan",
      "postalCode": "12730",
      "addressCountry": "ID"
    },
    "areaServed": "Jakarta Selatan"
  }
  </script>
```
Yang diganti: seluruh nilai `name`, `url`, `image`, `telephone`, `address`, dan `openingHours` sesuai fakta bisnis (jangan memasukkan rating/review palsu).  
Pemeriksaan: validasi kode di Google Rich Results Test atau Schema.org Validator.


---
### Halaman: Standar & Penanganan (`pages/standar-penanganan.html`)

**Bagian: Title Tag — Standar & Penanganan**  
File: `pages/standar-penanganan.html`  
Cari dengan Ctrl+F: `<title>`

KODE SAAT INI:
```html
<title>Standar &amp; Penanganan — Klin Laundry</title>
```

KODE PENGGANTI:
```html
<title>GANTI_DENGAN_JUDUL_UNIK_HALAMAN — GANTI_NAMA_BRAND</title>
```
Yang diganti: teks di dalam `<title>...</title>` (unik untuk tiap halaman, hindari menumpuk kata kunci). Perbarui juga kunci `meta.*.title` di `assets/js/translations.js`.  
Pemeriksaan: buka tab browser dan `view-source:`, pastikan judul baru muncul satu kali.

**Bagian: Meta Description — Standar & Penanganan**  
File: `pages/standar-penanganan.html`  
Cari dengan Ctrl+F: `name="description"`

KODE SAAT INI:
```html
<meta name="description" content="Protokol pemisahan warna dan serat, deterjen nabati, penanganan noda spesifik, dan standar penyetrikaan uap Klin Laundry." />
```

KODE PENGGANTI:
```html
<meta name="description" content="GANTI_DENGAN_DESKRIPSI_UNIK_HALAMAN_DAN_BISNIS" />
```
Yang diganti: hanya nilai `content`. Perbarui juga kunci `meta.*.desc` di `assets/js/translations.js`.  
Pemeriksaan: pastikan deskripsi baru unik dan sesuai isi halaman (sekitar 120–160 karakter).

**Bagian: Canonical URL — Standar & Penanganan**  
File: `pages/standar-penanganan.html`  
Cari dengan Ctrl+F: `rel="canonical"`

KODE SAAT INI:
```html
<link rel="canonical" href="https://GANTI_DENGAN_DOMAIN_FINAL/pages/standar-penanganan.html" />
```

KODE PENGGANTI:
```html
<link rel="canonical" href="https://GANTI_DENGAN_DOMAIN_FINAL/pages/standar-penanganan.html" />
```
Yang diganti: ganti `GANTI_DENGAN_DOMAIN_FINAL` dengan domain HTTPS final Anda.  
Pemeriksaan: pastikan URL mengarah ke halaman itu sendiri tanpa typo.

**Bagian: Meta Robots — Standar & Penanganan**  
File: `pages/standar-penanganan.html`  
Cari dengan Ctrl+F: `name="robots"`

KODE SAAT INI:
```html
<meta name="robots" content="index, follow" />
```

KODE PENGGANTI:
```html
<meta name="robots" content="index, follow" />
```
Yang diganti: biarkan `index, follow` agar halaman produksi dapat diindeks mesin pencari; jangan memakai `noindex` kecuali memang ingin mengecualikan halaman.  
Pemeriksaan: pastikan `noindex` tidak muncul di produksi.

**Bagian: Open Graph — Standar & Penanganan**  
File: `pages/standar-penanganan.html`  
Cari dengan Ctrl+F: `property="og:type"`

KODE SAAT INI:
```html
<meta property="og:type" content="website" />
  <meta property="og:title" content="Standar &amp; Penanganan — Klin Laundry" />
  <meta property="og:description" content="Protokol pemisahan warna dan serat, deterjen nabati, penanganan noda spesifik, dan standar penyetrikaan uap Klin Laundry." />
  <meta property="og:url" content="https://GANTI_DENGAN_DOMAIN_FINAL/pages/standar-penanganan.html" />
  <meta property="og:image" content="https://GANTI_DENGAN_DOMAIN_FINAL/assets/images/06-deterjen-botanical.webp" />
  <meta property="og:locale" content="id_ID" />
  <meta property="og:locale:alternate" content="en_US" />
```

KODE PENGGANTI:
```html
<meta property="og:type" content="website" />
  <meta property="og:title" content="Standar &amp; Penanganan — GANTI_NAMA_BRAND" />
  <meta property="og:description" content="Protokol pemisahan warna dan serat, deterjen nabati, penanganan noda spesifik, dan standar penyetrikaan uap GANTI_NAMA_BRAND." />
  <meta property="og:url" content="https://GANTI_DENGAN_DOMAIN_FINAL/pages/standar-penanganan.html" />
  <meta property="og:image" content="https://GANTI_DENGAN_DOMAIN_FINAL/assets/images/06-deterjen-botanical.webp" />
  <meta property="og:locale" content="id_ID" />
  <meta property="og:locale:alternate" content="en_US" />
```
Yang diganti: perbarui `og:title`, `og:description`, `og:url`, dan `og:image` dengan domain HTTPS publik serta nama brand final.  
Pemeriksaan: uji URL publik dengan Open Graph debugger atau pratinjau WhatsApp.

**Bagian: Twitter/X Card — Standar & Penanganan**  
File: `pages/standar-penanganan.html`  
Cari dengan Ctrl+F: `name="twitter:card"`

KODE SAAT INI:
```html
<meta name="twitter:card" content="summary_large_image" />
  <meta name="twitter:title" content="Standar &amp; Penanganan — Klin Laundry" />
  <meta name="twitter:description" content="Disiplin pemisahan 4 kelompok warna, formula bebas fosfat, dan panduan noda awal Klin Laundry." />
  <meta name="twitter:image" content="https://GANTI_DENGAN_DOMAIN_FINAL/assets/images/06-deterjen-botanical.webp" />
```

KODE PENGGANTI:
```html
<meta name="twitter:card" content="summary_large_image" />
  <meta name="twitter:title" content="Standar &amp; Penanganan — GANTI_NAMA_BRAND" />
  <meta name="twitter:description" content="Disiplin pemisahan 4 kelompok warna, formula bebas fosfat, dan panduan noda awal GANTI_NAMA_BRAND." />
  <meta name="twitter:image" content="https://GANTI_DENGAN_DOMAIN_FINAL/assets/images/06-deterjen-botanical.webp" />
```
Yang diganti: sesuaikan `twitter:title`, `twitter:description`, dan `twitter:image` (domain final).  
Pemeriksaan: pastikan seluruh URL gambar dapat diakses publik via HTTPS.

**Bagian: Favicon — Standar & Penanganan**  
File: `pages/standar-penanganan.html`  
Cari dengan Ctrl+F: `rel="icon"`

KODE SAAT INI:
```html
<link rel="icon" type="image/svg+xml" href="../favicon.svg" />
```

KODE PENGGANTI:
```html
<link rel="icon" type="image/svg+xml" href="../favicon.svg" />
```
Yang diganti: timpa file `favicon.svg` di root folder dengan logo ikon pelanggan (ukuran persegi SVG). Path relatif sudah benar.  
Pemeriksaan: pastikan ikon tab browser berubah setelah hard refresh.

**Bagian: Heading Utama (H1) — Standar & Penanganan**  
File: `pages/standar-penanganan.html`  
Cari dengan Ctrl+F: `<h1`

KODE SAAT INI:
```html
<h1 class="display-hero" data-i18n-rich="std.title">Disiplin di balik permukaan kain yang <em>tenang</em>.</h1>
```

KODE PENGGANTI:
```html
<h1 class="display-hero" data-i18n-rich="std.title">GANTI_DENGAN_HEADING_H1_FINAL<em>tenang</em>.</h1>
```
Yang diganti: teks headline (pertahankan `class` dan `data-i18n-rich`, lalu perbarui pasangan teks ID & EN di `assets/js/translations.js`). Pastikan hanya ada satu `<h1>` per halaman.  
Pemeriksaan: periksa di DevTools bahwa hanya satu `<h1>` muncul dan terbaca jelas.

**Bagian: Gambar & Alt Text — Standar & Penanganan**  
File: `pages/standar-penanganan.html`  
Cari dengan Ctrl+F: `<img`

KODE SAAT INI:
```html
<img src="../assets/images/06-deterjen-botanical.webp" width="1200" height="670" data-i18n-alt="std.alt.botanical" alt="Flat-lay deterjen botol kaca amber, sabun nabati, dan sikat kayu di atas batu travertine" />
```

KODE PENGGANTI:
```html
<img src="../assets/images/06-deterjen-botanical.webp" width="1200" height="670" data-i18n-alt="GANTI_DENGAN_DESKRIPSI_FOTO_AKURAT" alt="GANTI_DENGAN_DESKRIPSI_FOTO_AKURAT" />
```
Yang diganti: hanya nilai `alt` (dan teks pasangan `data-i18n-alt` di `assets/js/translations.js`); pertahankan `src`, `width`, `height`, dan `loading`.  
Pemeriksaan: gambar tetap tampil utuh dan alt menggambarkan isi foto.

**Bagian: Structured Data (JSON-LD) — Standar & Penanganan**  
Status: **TIDAK DIGUNAKAN** pada `pages/standar-penanganan.html` karena schema `DryCleaningOrLaundry` ditempatkan pada `index.html` dan `pages/pickup-delivery.html`.


---
### Halaman: Paket Langganan (`pages/paket-langganan.html`)

**Bagian: Title Tag — Paket Langganan**  
File: `pages/paket-langganan.html`  
Cari dengan Ctrl+F: `<title>`

KODE SAAT INI:
```html
<title>Paket Langganan — Klin Laundry</title>
```

KODE PENGGANTI:
```html
<title>GANTI_DENGAN_JUDUL_UNIK_HALAMAN — GANTI_NAMA_BRAND</title>
```
Yang diganti: teks di dalam `<title>...</title>` (unik untuk tiap halaman, hindari menumpuk kata kunci). Perbarui juga kunci `meta.*.title` di `assets/js/translations.js`.  
Pemeriksaan: buka tab browser dan `view-source:`, pastikan judul baru muncul satu kali.

**Bagian: Meta Description — Paket Langganan**  
File: `pages/paket-langganan.html`  
Cari dengan Ctrl+F: `name="description"`

KODE SAAT INI:
```html
<meta name="description" content="Pilihan paket bulanan untuk individu, keluarga, dan kebutuhan bisnis butik seperti kafe, villa, atau studio." />
```

KODE PENGGANTI:
```html
<meta name="description" content="GANTI_DENGAN_DESKRIPSI_UNIK_HALAMAN_DAN_BISNIS" />
```
Yang diganti: hanya nilai `content`. Perbarui juga kunci `meta.*.desc` di `assets/js/translations.js`.  
Pemeriksaan: pastikan deskripsi baru unik dan sesuai isi halaman (sekitar 120–160 karakter).

**Bagian: Canonical URL — Paket Langganan**  
File: `pages/paket-langganan.html`  
Cari dengan Ctrl+F: `rel="canonical"`

KODE SAAT INI:
```html
<link rel="canonical" href="https://GANTI_DENGAN_DOMAIN_FINAL/pages/paket-langganan.html" />
```

KODE PENGGANTI:
```html
<link rel="canonical" href="https://GANTI_DENGAN_DOMAIN_FINAL/pages/paket-langganan.html" />
```
Yang diganti: ganti `GANTI_DENGAN_DOMAIN_FINAL` dengan domain HTTPS final Anda.  
Pemeriksaan: pastikan URL mengarah ke halaman itu sendiri tanpa typo.

**Bagian: Meta Robots — Paket Langganan**  
File: `pages/paket-langganan.html`  
Cari dengan Ctrl+F: `name="robots"`

KODE SAAT INI:
```html
<meta name="robots" content="index, follow" />
```

KODE PENGGANTI:
```html
<meta name="robots" content="index, follow" />
```
Yang diganti: biarkan `index, follow` agar halaman produksi dapat diindeks mesin pencari; jangan memakai `noindex` kecuali memang ingin mengecualikan halaman.  
Pemeriksaan: pastikan `noindex` tidak muncul di produksi.

**Bagian: Open Graph — Paket Langganan**  
File: `pages/paket-langganan.html`  
Cari dengan Ctrl+F: `property="og:type"`

KODE SAAT INI:
```html
<meta property="og:type" content="website" />
  <meta property="og:title" content="Paket Langganan — Klin Laundry" />
  <meta property="og:description" content="Pilihan paket bulanan untuk individu, keluarga, dan kebutuhan bisnis butik seperti kafe, villa, atau studio." />
  <meta property="og:url" content="https://GANTI_DENGAN_DOMAIN_FINAL/pages/paket-langganan.html" />
  <meta property="og:image" content="https://GANTI_DENGAN_DOMAIN_FINAL/assets/images/14-hasil-lipat-presisi.webp" />
  <meta property="og:locale" content="id_ID" />
  <meta property="og:locale:alternate" content="en_US" />
```

KODE PENGGANTI:
```html
<meta property="og:type" content="website" />
  <meta property="og:title" content="Paket Langganan — GANTI_NAMA_BRAND" />
  <meta property="og:description" content="Pilihan paket bulanan untuk individu, keluarga, dan kebutuhan bisnis butik seperti kafe, villa, atau studio." />
  <meta property="og:url" content="https://GANTI_DENGAN_DOMAIN_FINAL/pages/paket-langganan.html" />
  <meta property="og:image" content="https://GANTI_DENGAN_DOMAIN_FINAL/assets/images/14-hasil-lipat-presisi.webp" />
  <meta property="og:locale" content="id_ID" />
  <meta property="og:locale:alternate" content="en_US" />
```
Yang diganti: perbarui `og:title`, `og:description`, `og:url`, dan `og:image` dengan domain HTTPS publik serta nama brand final.  
Pemeriksaan: uji URL publik dengan Open Graph debugger atau pratinjau WhatsApp.

**Bagian: Twitter/X Card — Paket Langganan**  
File: `pages/paket-langganan.html`  
Cari dengan Ctrl+F: `name="twitter:card"`

KODE SAAT INI:
```html
<meta name="twitter:card" content="summary_large_image" />
  <meta name="twitter:title" content="Paket Langganan — Klin Laundry" />
  <meta name="twitter:description" content="Langganan bulanan laundry personal, keluarga, dan bisnis butik di Jakarta Selatan." />
  <meta name="twitter:image" content="https://GANTI_DENGAN_DOMAIN_FINAL/assets/images/14-hasil-lipat-presisi.webp" />
```

KODE PENGGANTI:
```html
<meta name="twitter:card" content="summary_large_image" />
  <meta name="twitter:title" content="Paket Langganan — GANTI_NAMA_BRAND" />
  <meta name="twitter:description" content="Langganan bulanan laundry personal, keluarga, dan bisnis butik di Jakarta Selatan." />
  <meta name="twitter:image" content="https://GANTI_DENGAN_DOMAIN_FINAL/assets/images/14-hasil-lipat-presisi.webp" />
```
Yang diganti: sesuaikan `twitter:title`, `twitter:description`, dan `twitter:image` (domain final).  
Pemeriksaan: pastikan seluruh URL gambar dapat diakses publik via HTTPS.

**Bagian: Favicon — Paket Langganan**  
File: `pages/paket-langganan.html`  
Cari dengan Ctrl+F: `rel="icon"`

KODE SAAT INI:
```html
<link rel="icon" type="image/svg+xml" href="../favicon.svg" />
```

KODE PENGGANTI:
```html
<link rel="icon" type="image/svg+xml" href="../favicon.svg" />
```
Yang diganti: timpa file `favicon.svg` di root folder dengan logo ikon pelanggan (ukuran persegi SVG). Path relatif sudah benar.  
Pemeriksaan: pastikan ikon tab browser berubah setelah hard refresh.

**Bagian: Heading Utama (H1) — Paket Langganan**  
File: `pages/paket-langganan.html`  
Cari dengan Ctrl+F: `<h1`

KODE SAAT INI:
```html
<h1 class="display-hero" data-i18n-rich="plan.title">Rutinitas rapi sepanjang <em>bulan</em> tanpa repot.</h1>
```

KODE PENGGANTI:
```html
<h1 class="display-hero" data-i18n-rich="plan.title">GANTI_DENGAN_HEADING_H1_FINAL<em>bulan</em> tanpa repot.</h1>
```
Yang diganti: teks headline (pertahankan `class` dan `data-i18n-rich`, lalu perbarui pasangan teks ID & EN di `assets/js/translations.js`). Pastikan hanya ada satu `<h1>` per halaman.  
Pemeriksaan: periksa di DevTools bahwa hanya satu `<h1>` muncul dan terbaca jelas.

**Bagian: Gambar & Alt Text — Paket Langganan**  
File: `pages/paket-langganan.html`  
Cari dengan Ctrl+F: `<img`

KODE SAAT INI:
```html
<img src="../assets/images/14-hasil-lipat-presisi.webp" width="860" height="602" loading="lazy" data-i18n-alt="plan.alt.bundle" alt="Tumpukan linen dan handuk terikat pita plum untuk paket langganan bulanan" />
```

KODE PENGGANTI:
```html
<img src="../assets/images/14-hasil-lipat-presisi.webp" width="860" height="602" loading="lazy" data-i18n-alt="GANTI_DENGAN_DESKRIPSI_FOTO_AKURAT" alt="GANTI_DENGAN_DESKRIPSI_FOTO_AKURAT" />
```
Yang diganti: hanya nilai `alt` (dan teks pasangan `data-i18n-alt` di `assets/js/translations.js`); pertahankan `src`, `width`, `height`, dan `loading`.  
Pemeriksaan: gambar tetap tampil utuh dan alt menggambarkan isi foto.

**Bagian: Structured Data (JSON-LD) — Paket Langganan**  
Status: **TIDAK DIGUNAKAN** pada `pages/paket-langganan.html` karena schema `DryCleaningOrLaundry` ditempatkan pada `index.html` dan `pages/pickup-delivery.html`.


---
### Halaman: Galeri & Fasilitas (`pages/galeri.html`)

**Bagian: Title Tag — Galeri & Fasilitas**  
File: `pages/galeri.html`  
Cari dengan Ctrl+F: `<title>`

KODE SAAT INI:
```html
<title>Galeri &amp; Fasilitas — Klin Laundry</title>
```

KODE PENGGANTI:
```html
<title>GANTI_DENGAN_JUDUL_UNIK_HALAMAN — GANTI_NAMA_BRAND</title>
```
Yang diganti: teks di dalam `<title>...</title>` (unik untuk tiap halaman, hindari menumpuk kata kunci). Perbarui juga kunci `meta.*.title` di `assets/js/translations.js`.  
Pemeriksaan: buka tab browser dan `view-source:`, pastikan judul baru muncul satu kali.

**Bagian: Meta Description — Galeri & Fasilitas**  
File: `pages/galeri.html`  
Cari dengan Ctrl+F: `name="description"`

KODE SAAT INI:
```html
<meta name="description" content="Dokumentasi fasilitas mesin, ruang inspeksi mutu, proses setrika uap, hasil perawatan sepatu, dan contoh portofolio Klin Laundry." />
```

KODE PENGGANTI:
```html
<meta name="description" content="GANTI_DENGAN_DESKRIPSI_UNIK_HALAMAN_DAN_BISNIS" />
```
Yang diganti: hanya nilai `content`. Perbarui juga kunci `meta.*.desc` di `assets/js/translations.js`.  
Pemeriksaan: pastikan deskripsi baru unik dan sesuai isi halaman (sekitar 120–160 karakter).

**Bagian: Canonical URL — Galeri & Fasilitas**  
File: `pages/galeri.html`  
Cari dengan Ctrl+F: `rel="canonical"`

KODE SAAT INI:
```html
<link rel="canonical" href="https://GANTI_DENGAN_DOMAIN_FINAL/pages/galeri.html" />
```

KODE PENGGANTI:
```html
<link rel="canonical" href="https://GANTI_DENGAN_DOMAIN_FINAL/pages/galeri.html" />
```
Yang diganti: ganti `GANTI_DENGAN_DOMAIN_FINAL` dengan domain HTTPS final Anda.  
Pemeriksaan: pastikan URL mengarah ke halaman itu sendiri tanpa typo.

**Bagian: Meta Robots — Galeri & Fasilitas**  
File: `pages/galeri.html`  
Cari dengan Ctrl+F: `name="robots"`

KODE SAAT INI:
```html
<meta name="robots" content="index, follow" />
```

KODE PENGGANTI:
```html
<meta name="robots" content="index, follow" />
```
Yang diganti: biarkan `index, follow` agar halaman produksi dapat diindeks mesin pencari; jangan memakai `noindex` kecuali memang ingin mengecualikan halaman.  
Pemeriksaan: pastikan `noindex` tidak muncul di produksi.

**Bagian: Open Graph — Galeri & Fasilitas**  
File: `pages/galeri.html`  
Cari dengan Ctrl+F: `property="og:type"`

KODE SAAT INI:
```html
<meta property="og:type" content="website" />
  <meta property="og:title" content="Galeri &amp; Fasilitas — Klin Laundry" />
  <meta property="og:description" content="Dokumentasi fasilitas mesin, ruang inspeksi mutu, proses setrika uap, hasil perawatan sepatu, dan contoh portofolio Klin Laundry." />
  <meta property="og:url" content="https://GANTI_DENGAN_DOMAIN_FINAL/pages/galeri.html" />
  <meta property="og:image" content="https://GANTI_DENGAN_DOMAIN_FINAL/assets/images/02-mesin-atelier.webp" />
  <meta property="og:locale" content="id_ID" />
  <meta property="og:locale:alternate" content="en_US" />
```

KODE PENGGANTI:
```html
<meta property="og:type" content="website" />
  <meta property="og:title" content="Galeri &amp; Fasilitas — GANTI_NAMA_BRAND" />
  <meta property="og:description" content="Dokumentasi fasilitas mesin, ruang inspeksi mutu, proses setrika uap, hasil perawatan sepatu, dan contoh portofolio GANTI_NAMA_BRAND." />
  <meta property="og:url" content="https://GANTI_DENGAN_DOMAIN_FINAL/pages/galeri.html" />
  <meta property="og:image" content="https://GANTI_DENGAN_DOMAIN_FINAL/assets/images/02-mesin-atelier.webp" />
  <meta property="og:locale" content="id_ID" />
  <meta property="og:locale:alternate" content="en_US" />
```
Yang diganti: perbarui `og:title`, `og:description`, `og:url`, dan `og:image` dengan domain HTTPS publik serta nama brand final.  
Pemeriksaan: uji URL publik dengan Open Graph debugger atau pratinjau WhatsApp.

**Bagian: Twitter/X Card — Galeri & Fasilitas**  
File: `pages/galeri.html`  
Cari dengan Ctrl+F: `name="twitter:card"`

KODE SAAT INI:
```html
<meta name="twitter:card" content="summary_large_image" />
  <meta name="twitter:title" content="Galeri &amp; Fasilitas — Klin Laundry" />
  <meta name="twitter:description" content="Tur visual 14 foto fasilitas, mesin, proses uap, dan kemasan eksklusif Klin Laundry dengan Lightbox." />
  <meta name="twitter:image" content="https://GANTI_DENGAN_DOMAIN_FINAL/assets/images/02-mesin-atelier.webp" />
```

KODE PENGGANTI:
```html
<meta name="twitter:card" content="summary_large_image" />
  <meta name="twitter:title" content="Galeri &amp; Fasilitas — GANTI_NAMA_BRAND" />
  <meta name="twitter:description" content="Tur visual 14 foto fasilitas, mesin, proses uap, dan kemasan eksklusif GANTI_NAMA_BRAND dengan Lightbox." />
  <meta name="twitter:image" content="https://GANTI_DENGAN_DOMAIN_FINAL/assets/images/02-mesin-atelier.webp" />
```
Yang diganti: sesuaikan `twitter:title`, `twitter:description`, dan `twitter:image` (domain final).  
Pemeriksaan: pastikan seluruh URL gambar dapat diakses publik via HTTPS.

**Bagian: Favicon — Galeri & Fasilitas**  
File: `pages/galeri.html`  
Cari dengan Ctrl+F: `rel="icon"`

KODE SAAT INI:
```html
<link rel="icon" type="image/svg+xml" href="../favicon.svg" />
```

KODE PENGGANTI:
```html
<link rel="icon" type="image/svg+xml" href="../favicon.svg" />
```
Yang diganti: timpa file `favicon.svg` di root folder dengan logo ikon pelanggan (ukuran persegi SVG). Path relatif sudah benar.  
Pemeriksaan: pastikan ikon tab browser berubah setelah hard refresh.

**Bagian: Heading Utama (H1) — Galeri & Fasilitas**  
File: `pages/galeri.html`  
Cari dengan Ctrl+F: `<h1`

KODE SAAT INI:
```html
<h1 class="display-hero" data-i18n-rich="gal.title">Melihat lebih dekat ruang <em>kerja</em> dan hasil kami.</h1>
```

KODE PENGGANTI:
```html
<h1 class="display-hero" data-i18n-rich="gal.title">GANTI_DENGAN_HEADING_H1_FINAL<em>kerja</em> dan hasil kami.</h1>
```
Yang diganti: teks headline (pertahankan `class` dan `data-i18n-rich`, lalu perbarui pasangan teks ID & EN di `assets/js/translations.js`). Pastikan hanya ada satu `<h1>` per halaman.  
Pemeriksaan: periksa di DevTools bahwa hanya satu `<h1>` muncul dan terbaca jelas.

**Bagian: Gambar & Alt Text — Galeri & Fasilitas**  
File: `pages/galeri.html`  
Cari dengan Ctrl+F: `<img`

KODE SAAT INI:
```html
<img src="../assets/images/01-hero-atelier.webp" width="1376" height="768" loading="lazy" data-i18n-alt="gal.g1Title" alt="Atelier Utama &amp; Rak Linen" />
```

KODE PENGGANTI:
```html
<img src="../assets/images/01-hero-atelier.webp" width="1376" height="768" loading="lazy" data-i18n-alt="GANTI_DENGAN_DESKRIPSI_FOTO_AKURAT" alt="GANTI_DENGAN_DESKRIPSI_FOTO_AKURAT" />
```
Yang diganti: hanya nilai `alt` (dan teks pasangan `data-i18n-alt` di `assets/js/translations.js`); pertahankan `src`, `width`, `height`, dan `loading`.  
Pemeriksaan: gambar tetap tampil utuh dan alt menggambarkan isi foto.

**Bagian: Structured Data (JSON-LD) — Galeri & Fasilitas**  
Status: **TIDAK DIGUNAKAN** pada `pages/galeri.html` karena schema `DryCleaningOrLaundry` ditempatkan pada `index.html` dan `pages/pickup-delivery.html`.


---
## 8. Technical SEO (`sitemap.xml` & `robots.txt`)

### `sitemap.xml`
Cari dengan Ctrl+F: `GANTI_DENGAN_DOMAIN_FINAL`

KODE SAAT INI:
```xml
<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
  <url>
    <loc>https://GANTI_DENGAN_DOMAIN_FINAL/index.html</loc>
    <changefreq>weekly</changefreq>
    <priority>1.0</priority>
  </url>
  <url>
    <loc>https://GANTI_DENGAN_DOMAIN_FINAL/pages/tentang.html</loc>
    <changefreq>monthly</changefreq>
    <priority>0.8</priority>
  </url>
  <url>
    <loc>https://GANTI_DENGAN_DOMAIN_FINAL/pages/layanan.html</loc>
    <changefreq>weekly</changefreq>
    <priority>0.9</priority>
  </url>
  <url>
    <loc>https://GANTI_DENGAN_DOMAIN_FINAL/pages/detail-perawatan.html</loc>
    <changefreq>monthly</changefreq>
    <priority>0.8</priority>
  </url>
  <url>
    <loc>https://GANTI_DENGAN_DOMAIN_FINAL/pages/harga.html</loc>
    <changefreq>weekly</changefreq>
    <priority>0.9</priority>
  </url>
  <url>
    <loc>https://GANTI_DENGAN_DOMAIN_FINAL/pages/alur-pemesanan.html</loc>
    <changefreq>monthly</changefreq>
    <priority>0.8</priority>
  </url>
  <url>
    <loc>https://GANTI_DENGAN_DOMAIN_FINAL/pages/pickup-delivery.html</loc>
    <changefreq>weekly</changefreq>
    <priority>0.9</priority>
  </url>
  <url>
    <loc>https://GANTI_DENGAN_DOMAIN_FINAL/pages/standar-penanganan.html</loc>
    <changefreq>monthly</changefreq>
    <priority>0.8</priority>
  </url>
  <url>
    <loc>https://GANTI_DENGAN_DOMAIN_FINAL/pages/paket-langganan.html</loc>
    <changefreq>monthly</changefreq>
    <priority>0.8</priority>
  </url>
  <url>
    <loc>https://GANTI_DENGAN_DOMAIN_FINAL/pages/galeri.html</loc>
    <changefreq>monthly</changefreq>
    <priority>0.7</priority>
  </url>
</urlset>
```
Ganti seluruh `GANTI_DENGAN_DOMAIN_FINAL` dengan domain HTTPS produksi Anda.

### `robots.txt`
Cari dengan Ctrl+F: `Sitemap:`

KODE SAAT INI:
```txt
User-agent: *
Allow: /

Sitemap: https://GANTI_DENGAN_DOMAIN_FINAL/sitemap.xml
```
Ganti `GANTI_DENGAN_DOMAIN_FINAL` dengan domain HTTPS produksi Anda.


## 9. Keamanan, Performa & Serah Terima

- Aktifkan SSL/HTTPS di hosting final dan redirect HTTP → HTTPS.

- Jangan menyimpan password, token privat, atau API key di dalam HTML/CSS/JS statis.

- Tidak menjanjikan peringkat Google tertentu. Hasil SEO bergantung pada domain, konten asli, performa, dan verifikasi Google Search Console oleh pemilik website.

- Setelah seluruh penggantian selesai, jalankan **`CHECKLIST_SEBELUM_PUBLIKASI.md`** baris demi baris.
