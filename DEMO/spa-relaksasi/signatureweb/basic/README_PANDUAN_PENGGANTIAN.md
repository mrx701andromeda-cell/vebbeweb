# Panduan Penggantian Konten, Aset & SEO — Sukha House (D084)

Panduan ini disusun mengikuti struktur folder aktual `Sukha_House_WEBSITE/`. Setiap potongan kode SEO di bawah diambil **langsung dan persis (verbatim)** dari masing-masing file HTML final.

## 1. Struktur Folder & Foto (Tepat 10 File)

Seluruh gambar disimpan lokal di `Sukha_House_WEBSITE/assets/images/`:

| No | Nama File | Peran & Sumber |
|---|---|---|
| 01 | `assets/images/01-hero-sanctuary.jpg` | Koridor masuk utama / Hero sanctuary (scene asli) |
| 02 | `assets/images/02-ruang-treatment.jpg` | Ruang treatment privat berlinens krem (scene asli) |
| 03 | `assets/images/03-ritual-botani.jpg` | Racikan lulur rempah dalam cobek batu (scene asli) |
| 04 | `assets/images/04-kolam-rendam.jpg` | Kolam rendam batu terazzo & kamboja (scene asli) |
| 05 | `assets/images/05-lounge-teh.jpg` | Lounge teh herbal & kursi rotan (scene asli) |
| 06 | `assets/images/06-sauna-shower.jpg` | Sauna kayu & rain shower kuningan (scene asli) |
| 07 | `assets/images/07-detail-minyak-herbal.jpg` | Detail botol minyak amber & dupa (crop terarah dari `02-ruang-treatment.jpg`) |
| 08 | `assets/images/08-detail-rempah-batu.jpg` | Detail cobek rempah & batu basal (crop terarah dari `03-ritual-botani.jpg`) |
| 09 | `assets/images/09-detail-teko-kuningan.jpg` | Detail teko keramik & cangkir teh (crop terarah dari `05-lounge-teh.jpg`) |
| 10 | `assets/images/10-detail-brass-sauna.jpg` | Detail ember kayu & gayung kuningan (crop terarah dari `06-sauna-shower.jpg`) |

**Cara mengganti foto:** timpa file dengan nama yang sama persis agar seluruh halaman dan Lightbox otomatis terbarui tanpa mengubah kode.

## 2. Penggantian Kontak, Harga & Bahasa

- **`assets/js/data.js`**: ubah `CONFIG.whatsappNumber`, `CONFIG.whatsappDisplay`, `CONFIG.email`, `CONFIG.addressId`, `CONFIG.addressEn`, serta array `TREATMENTS` (harga demo, durasi, manfaat, langkah perawatan).

- **`assets/js/translations.js`**: ubah teks bilingual pada blok `id` (default) dan `en`. Pastikan kedua blok memiliki kunci yang sama. Kunci berakhiran `Html` boleh memuat `<em>` atau `&copy;`; kunci biasa wajib teks polos.

- **`pages/paket.html`**: ganti URL `src` pada `<iframe>` di dalam `.map-box` dengan link *Embed a map* Google Maps resmi Anda.

## 3. Panduan Penggantian SEO Per File HTML (Verbatim)

### index.html (Beranda Spa)

- **Lokasi folder & file:** `Sukha_House_WEBSITE/index.html`
- **Kata kunci pencarian (`Ctrl+F`):** `<title>` hingga `twitter:description`
- **Instruksi posisi pemasangan:** Di dalam elemen `<head>`, ganti seluruh blok metadata dari baris `<title>` sampai `<meta name="twitter:description" ... />`.

**Potongan kode HTML asli:**
```html
<title>Sukha House — Spa &amp; Relaksasi | Sanctuary Perawatan Tenang Jakarta Selatan</title>
  <meta name="description" content="Sukha House adalah sanctuary spa dan relaksasi berkonsep ruang hangat di Jakarta Selatan. Pijat Signature, lulur rempah, facial botani, dan sauna privat (data demo)." />
  <meta name="robots" content="index, follow" />
  <link rel="canonical" href="https://sukhahouse.demo/" />
  <meta property="og:type" content="website" />
  <meta property="og:locale" content="id_ID" />
  <meta property="og:title" content="Sukha House — Spa &amp; Relaksasi | Sanctuary Perawatan Tenang" />
  <meta property="og:description" content="Sanctuary spa dan relaksasi berkonsep ruang hangat di Jakarta Selatan dengan pijat Signature, lulur rempah, dan sauna privat (data demo)." />
  <meta property="og:url" content="https://sukhahouse.demo/" />
  <meta property="og:image" content="https://sukhahouse.demo/assets/images/01-hero-sanctuary.jpg" />
  <meta name="twitter:card" content="summary_large_image" />
  <meta name="twitter:title" content="Sukha House — Spa &amp; Relaksasi" />
  <meta name="twitter:description" content="Sanctuary perawatan tenang di Jakarta Selatan dengan racikan rempah segar dan ruang privat (data demo)." />
```

**Potongan kode HTML pengganti (contoh domain `https://sukhahouse.id`):**
```html
<title>Sukha House — Spa &amp; Relaksasi | Sanctuary Perawatan Tenang Jakarta Selatan</title>
  <meta name="description" content="Sukha House adalah sanctuary spa dan relaksasi berkonsep ruang hangat di Jakarta Selatan. Pijat Signature, lulur rempah, facial botani, dan sauna privat (resmi Jakarta Selatan)." />
  <meta name="robots" content="index, follow" />
  <link rel="canonical" href="https://sukhahouse.id/" />
  <meta property="og:type" content="website" />
  <meta property="og:locale" content="id_ID" />
  <meta property="og:title" content="Sukha House — Spa &amp; Relaksasi | Sanctuary Perawatan Tenang" />
  <meta property="og:description" content="Sanctuary spa dan relaksasi berkonsep ruang hangat di Jakarta Selatan dengan pijat Signature, lulur rempah, dan sauna privat (resmi Jakarta Selatan)." />
  <meta property="og:url" content="https://sukhahouse.id/" />
  <meta property="og:image" content="https://sukhahouse.id/assets/images/01-hero-sanctuary.jpg" />
  <meta name="twitter:card" content="summary_large_image" />
  <meta name="twitter:title" content="Sukha House — Spa &amp; Relaksasi" />
  <meta name="twitter:description" content="Sanctuary perawatan tenang di Jakarta Selatan dengan racikan rempah segar dan ruang privat (resmi Jakarta Selatan)." />
```

- **Boleh diubah:** teks isi atribut `content="..."`, isi `<title>`, dan domain `https://sukhahouse.demo` menjadi domain asli Anda.
- **Tidak boleh diubah:** struktur nama tag (`<title>`, `<meta>`, `<link rel="canonical">`), nama properti `property="og:..."`, `name="twitter:..."`, serta jalur folder `assets/images/...`.
- **Langkah pemeriksaan:** buka halaman di browser, cek judul tab browser, klik kanan → *View Page Source* untuk memastikan tag `<link rel="canonical">` dan `og:url` menunjuk domain asli, serta validasi dengan Rich Results Test / Facebook Sharing Debugger.

#### Structured Data JSON-LD (`DaySpa`) — `index.html`

- **Lokasi folder & file:** `Sukha_House_WEBSITE/index.html`
- **Kata kunci pencarian (`Ctrl+F`):** `application/ld+json`
- **Instruksi posisi pemasangan:** Di dalam `<head>`, tepat setelah `<link rel="stylesheet" href="assets/css/style.css" />`.

**Potongan kode HTML asli:**
```html
<script type="application/ld+json">
  {
    "@context": "https://schema.org",
    "@type": "DaySpa",
    "name": "Sukha House",
    "description": "Sanctuary spa dan relaksasi berkonsep ruang hangat dengan pijat Signature, lulur rempah, facial botani, dan sauna privat di Jakarta Selatan (data demo).",
    "url": "https://sukhahouse.demo/",
    "image": "https://sukhahouse.demo/assets/images/01-hero-sanctuary.jpg",
    "telephone": "+62-812-0000-0840",
    "email": "halo@sukhahouse.demo",
    "address": {
      "@type": "PostalAddress",
      "streetAddress": "Jl. Dharmawangsa Dalam No. 14",
      "addressLocality": "Jakarta Selatan",
      "addressRegion": "DKI Jakarta",
      "postalCode": "12160",
      "addressCountry": "ID"
    },
    "openingHoursSpecification": {
      "@type": "OpeningHoursSpecification",
      "dayOfWeek": ["Monday","Tuesday","Wednesday","Thursday","Friday","Saturday","Sunday"],
      "opens": "10:00",
      "closes": "21:00"
    },
    "priceRange": "Rp 290.000 - Rp 1.480.000"
  }
  </script>
```

**Potongan kode HTML pengganti:**
```html
<script type="application/ld+json">
  {
    "@context": "https://schema.org",
    "@type": "DaySpa",
    "name": "Sukha House",
    "description": "Sanctuary spa dan relaksasi berkonsep ruang hangat dengan pijat Signature, lulur rempah, facial botani, dan sauna privat di Jakarta Selatan.",
    "url": "https://sukhahouse.id/",
    "image": "https://sukhahouse.id/assets/images/01-hero-sanctuary.jpg",
    "telephone": "+62-812-XXXX-XXXX",
    "email": "reservasi@sukhahouse.id",
    "address": {
      "@type": "PostalAddress",
      "streetAddress": "Jl. Dharmawangsa Dalam No. 14",
      "addressLocality": "Jakarta Selatan",
      "addressRegion": "DKI Jakarta",
      "postalCode": "12160",
      "addressCountry": "ID"
    },
    "openingHoursSpecification": {
      "@type": "OpeningHoursSpecification",
      "dayOfWeek": ["Monday","Tuesday","Wednesday","Thursday","Friday","Saturday","Sunday"],
      "opens": "10:00",
      "closes": "21:00"
    },
    "priceRange": "Rp 290.000 - Rp 1.480.000"
  }
  </script>
```

- **Boleh diubah:** `name`, `description`, `url`, `image`, `telephone`, `email`, `address`, `openingHoursSpecification`, `priceRange`.
- **Tidak boleh diubah:** tanda kurung kurawal `{ }`, tanda kutip ganda JSON, koma pemisah properti, dan `"@type": "DaySpa"`. Jangan menambahkan rating/ulasan fiktif.
- **Langkah pemeriksaan:** tempel isi JSON ke validator *Schema.org* atau *Google Rich Results Test* dan pastikan **0 error**.

### pages/tentang.html (Tentang Spa)

- **Lokasi folder & file:** `Sukha_House_WEBSITE/pages/tentang.html`
- **Kata kunci pencarian (`Ctrl+F`):** `<title>` hingga `twitter:description`
- **Instruksi posisi pemasangan:** Di dalam elemen `<head>`, ganti seluruh blok metadata dari baris `<title>` sampai `<meta name="twitter:description" ... />`.

**Potongan kode HTML asli:**
```html
<title>Tentang Sukha House — Filosofi Wellness &amp; Suasana Sanctuary</title>
  <meta name="description" content="Kenali konsep ruang tenang, filosofi perawatan tanpa tergesa, nilai layanan, serta profil singkat tim terapis Sukha House (data demo)." />
  <meta name="robots" content="index, follow" />
  <link rel="canonical" href="https://sukhahouse.demo/pages/tentang.html" />
  <meta property="og:type" content="website" />
  <meta property="og:locale" content="id_ID" />
  <meta property="og:title" content="Tentang Sukha House — Filosofi Wellness &amp; Suasana Sanctuary" />
  <meta property="og:description" content="Konsep wellness, filosofi perawatan, suasana sanctuary, dan nilai layanan Sukha House (data demo)." />
  <meta property="og:url" content="https://sukhahouse.demo/pages/tentang.html" />
  <meta property="og:image" content="https://sukhahouse.demo/assets/images/05-lounge-teh.jpg" />
  <meta name="twitter:card" content="summary_large_image" />
  <meta name="twitter:title" content="Tentang Sukha House" />
  <meta name="twitter:description" content="Filosofi ruang tenang dan perawatan botani Sukha House (data demo)." />
```

**Potongan kode HTML pengganti (contoh domain `https://sukhahouse.id`):**
```html
<title>Tentang Sukha House — Filosofi Wellness &amp; Suasana Sanctuary</title>
  <meta name="description" content="Kenali konsep ruang tenang, filosofi perawatan tanpa tergesa, nilai layanan, serta profil singkat tim terapis Sukha House (resmi Jakarta Selatan)." />
  <meta name="robots" content="index, follow" />
  <link rel="canonical" href="https://sukhahouse.id/pages/tentang.html" />
  <meta property="og:type" content="website" />
  <meta property="og:locale" content="id_ID" />
  <meta property="og:title" content="Tentang Sukha House — Filosofi Wellness &amp; Suasana Sanctuary" />
  <meta property="og:description" content="Konsep wellness, filosofi perawatan, suasana sanctuary, dan nilai layanan Sukha House (resmi Jakarta Selatan)." />
  <meta property="og:url" content="https://sukhahouse.id/pages/tentang.html" />
  <meta property="og:image" content="https://sukhahouse.id/assets/images/05-lounge-teh.jpg" />
  <meta name="twitter:card" content="summary_large_image" />
  <meta name="twitter:title" content="Tentang Sukha House" />
  <meta name="twitter:description" content="Filosofi ruang tenang dan perawatan botani Sukha House (resmi Jakarta Selatan)." />
```

- **Boleh diubah:** teks isi atribut `content="..."`, isi `<title>`, dan domain `https://sukhahouse.demo` menjadi domain asli Anda.
- **Tidak boleh diubah:** struktur nama tag (`<title>`, `<meta>`, `<link rel="canonical">`), nama properti `property="og:..."`, `name="twitter:..."`, serta jalur folder `assets/images/...`.
- **Langkah pemeriksaan:** buka halaman di browser, cek judul tab browser, klik kanan → *View Page Source* untuk memastikan tag `<link rel="canonical">` dan `og:url` menunjuk domain asli, serta validasi dengan Rich Results Test / Facebook Sharing Debugger.

### pages/treatment.html (Daftar Treatment)

- **Lokasi folder & file:** `Sukha_House_WEBSITE/pages/treatment.html`
- **Kata kunci pencarian (`Ctrl+F`):** `<title>` hingga `twitter:description`
- **Instruksi posisi pemasangan:** Di dalam elemen `<head>`, ganti seluruh blok metadata dari baris `<title>` sampai `<meta name="twitter:description" ... />`.

**Potongan kode HTML asli:**
```html
<title>Daftar Treatment — Sukha House Spa &amp; Relaksasi</title>
  <meta name="description" content="Jelajahi menu perawatan massage, body treatment, facial botani, dan ritual rendam di Sukha House dengan filter kategori dan tarif demo." />
  <meta name="robots" content="index, follow" />
  <link rel="canonical" href="https://sukhahouse.demo/pages/treatment.html" />
  <meta property="og:type" content="website" />
  <meta property="og:locale" content="id_ID" />
  <meta property="og:title" content="Daftar Treatment — Sukha House Spa &amp; Relaksasi" />
  <meta property="og:description" content="Menu massage, body treatment, facial botani, dan ritual rendam dengan filter kategori dan tarif demo." />
  <meta property="og:url" content="https://sukhahouse.demo/pages/treatment.html" />
  <meta property="og:image" content="https://sukhahouse.demo/assets/images/03-ritual-botani.jpg" />
  <meta name="twitter:card" content="summary_large_image" />
  <meta name="twitter:title" content="Daftar Treatment — Sukha House" />
  <meta name="twitter:description" content="Jelajahi menu perawatan spa dan tarif demo Sukha House." />
```

**Potongan kode HTML pengganti (contoh domain `https://sukhahouse.id`):**
```html
<title>Daftar Treatment — Sukha House Spa &amp; Relaksasi</title>
  <meta name="description" content="Jelajahi menu perawatan massage, body treatment, facial botani, dan ritual rendam di Sukha House dengan filter kategori dan tarif demo." />
  <meta name="robots" content="index, follow" />
  <link rel="canonical" href="https://sukhahouse.id/pages/treatment.html" />
  <meta property="og:type" content="website" />
  <meta property="og:locale" content="id_ID" />
  <meta property="og:title" content="Daftar Treatment — Sukha House Spa &amp; Relaksasi" />
  <meta property="og:description" content="Menu massage, body treatment, facial botani, dan ritual rendam dengan filter kategori dan tarif demo." />
  <meta property="og:url" content="https://sukhahouse.id/pages/treatment.html" />
  <meta property="og:image" content="https://sukhahouse.id/assets/images/03-ritual-botani.jpg" />
  <meta name="twitter:card" content="summary_large_image" />
  <meta name="twitter:title" content="Daftar Treatment — Sukha House" />
  <meta name="twitter:description" content="Jelajahi menu perawatan spa dan tarif demo Sukha House." />
```

- **Boleh diubah:** teks isi atribut `content="..."`, isi `<title>`, dan domain `https://sukhahouse.demo` menjadi domain asli Anda.
- **Tidak boleh diubah:** struktur nama tag (`<title>`, `<meta>`, `<link rel="canonical">`), nama properti `property="og:..."`, `name="twitter:..."`, serta jalur folder `assets/images/...`.
- **Langkah pemeriksaan:** buka halaman di browser, cek judul tab browser, klik kanan → *View Page Source* untuk memastikan tag `<link rel="canonical">` dan `og:url` menunjuk domain asli, serta validasi dengan Rich Results Test / Facebook Sharing Debugger.

### pages/detail-treatment.html (Detail Treatment)

- **Lokasi folder & file:** `Sukha_House_WEBSITE/pages/detail-treatment.html`
- **Kata kunci pencarian (`Ctrl+F`):** `<title>` hingga `twitter:description`
- **Instruksi posisi pemasangan:** Di dalam elemen `<head>`, ganti seluruh blok metadata dari baris `<title>` sampai `<meta name="twitter:description" ... />`.

**Potongan kode HTML asli:**
```html
<title>Detail Treatment — Sukha House Spa &amp; Relaksasi</title>
  <meta name="description" content="Rincian manfaat, durasi, area tubuh, langkah perawatan, harga demo, dan catatan layanan untuk setiap treatment di Sukha House." />
  <meta name="robots" content="index, follow" />
  <link rel="canonical" href="https://sukhahouse.demo/pages/detail-treatment.html" />
  <meta property="og:type" content="website" />
  <meta property="og:locale" content="id_ID" />
  <meta property="og:title" content="Detail Treatment — Sukha House Spa &amp; Relaksasi" />
  <meta property="og:description" content="Rincian manfaat, durasi, area tubuh, dan langkah perawatan setiap treatment Sukha House." />
  <meta property="og:url" content="https://sukhahouse.demo/pages/detail-treatment.html" />
  <meta property="og:image" content="https://sukhahouse.demo/assets/images/02-ruang-treatment.jpg" />
  <meta name="twitter:card" content="summary_large_image" />
  <meta name="twitter:title" content="Detail Treatment — Sukha House" />
  <meta name="twitter:description" content="Manfaat, langkah perawatan, dan tarif demo per layanan Sukha House." />
```

**Potongan kode HTML pengganti (contoh domain `https://sukhahouse.id`):**
```html
<title>Detail Treatment — Sukha House Spa &amp; Relaksasi</title>
  <meta name="description" content="Rincian manfaat, durasi, area tubuh, langkah perawatan, harga demo, dan catatan layanan untuk setiap treatment di Sukha House." />
  <meta name="robots" content="index, follow" />
  <link rel="canonical" href="https://sukhahouse.id/pages/detail-treatment.html" />
  <meta property="og:type" content="website" />
  <meta property="og:locale" content="id_ID" />
  <meta property="og:title" content="Detail Treatment — Sukha House Spa &amp; Relaksasi" />
  <meta property="og:description" content="Rincian manfaat, durasi, area tubuh, dan langkah perawatan setiap treatment Sukha House." />
  <meta property="og:url" content="https://sukhahouse.id/pages/detail-treatment.html" />
  <meta property="og:image" content="https://sukhahouse.id/assets/images/02-ruang-treatment.jpg" />
  <meta name="twitter:card" content="summary_large_image" />
  <meta name="twitter:title" content="Detail Treatment — Sukha House" />
  <meta name="twitter:description" content="Manfaat, langkah perawatan, dan tarif demo per layanan Sukha House." />
```

- **Boleh diubah:** teks isi atribut `content="..."`, isi `<title>`, dan domain `https://sukhahouse.demo` menjadi domain asli Anda.
- **Tidak boleh diubah:** struktur nama tag (`<title>`, `<meta>`, `<link rel="canonical">`), nama properti `property="og:..."`, `name="twitter:..."`, serta jalur folder `assets/images/...`.
- **Langkah pemeriksaan:** buka halaman di browser, cek judul tab browser, klik kanan → *View Page Source* untuk memastikan tag `<link rel="canonical">` dan `og:url` menunjuk domain asli, serta validasi dengan Rich Results Test / Facebook Sharing Debugger.

### pages/paket.html (Paket & Reservasi)

- **Lokasi folder & file:** `Sukha_House_WEBSITE/pages/paket.html`
- **Kata kunci pencarian (`Ctrl+F`):** `<title>` hingga `twitter:description`
- **Instruksi posisi pemasangan:** Di dalam elemen `<head>`, ganti seluruh blok metadata dari baris `<title>` sampai `<meta name="twitter:description" ... />`.

**Potongan kode HTML asli:**
```html
<title>Paket Perawatan &amp; Reservasi Demo — Sukha House</title>
  <meta name="description" content="Pilihan paket couple, relaxation, dan signature spa beserta ketentuan layanan, formulir reservasi demo WhatsApp, dan peta lokasi Jakarta Selatan." />
  <meta name="robots" content="index, follow" />
  <link rel="canonical" href="https://sukhahouse.demo/pages/paket.html" />
  <meta property="og:type" content="website" />
  <meta property="og:locale" content="id_ID" />
  <meta property="og:title" content="Paket Perawatan &amp; Reservasi Demo — Sukha House" />
  <meta property="og:description" content="Paket relaxation, signature, dan couple suite dengan formulir reservasi demo WhatsApp dan peta Dharmawangsa Jakarta Selatan." />
  <meta property="og:url" content="https://sukhahouse.demo/pages/paket.html" />
  <meta property="og:image" content="https://sukhahouse.demo/assets/images/04-kolam-rendam.jpg" />
  <meta name="twitter:card" content="summary_large_image" />
  <meta name="twitter:title" content="Paket Perawatan — Sukha House" />
  <meta name="twitter:description" content="Paket spa dan formulir reservasi demo Sukha House Jakarta Selatan." />
```

**Potongan kode HTML pengganti (contoh domain `https://sukhahouse.id`):**
```html
<title>Paket Perawatan &amp; Reservasi Demo — Sukha House</title>
  <meta name="description" content="Pilihan paket couple, relaxation, dan signature spa beserta ketentuan layanan, formulir reservasi demo WhatsApp, dan peta lokasi Jakarta Selatan." />
  <meta name="robots" content="index, follow" />
  <link rel="canonical" href="https://sukhahouse.id/pages/paket.html" />
  <meta property="og:type" content="website" />
  <meta property="og:locale" content="id_ID" />
  <meta property="og:title" content="Paket Perawatan &amp; Reservasi Demo — Sukha House" />
  <meta property="og:description" content="Paket relaxation, signature, dan couple suite dengan formulir reservasi demo WhatsApp dan peta Dharmawangsa Jakarta Selatan." />
  <meta property="og:url" content="https://sukhahouse.id/pages/paket.html" />
  <meta property="og:image" content="https://sukhahouse.id/assets/images/04-kolam-rendam.jpg" />
  <meta name="twitter:card" content="summary_large_image" />
  <meta name="twitter:title" content="Paket Perawatan — Sukha House" />
  <meta name="twitter:description" content="Paket spa dan formulir reservasi demo Sukha House Jakarta Selatan." />
```

- **Boleh diubah:** teks isi atribut `content="..."`, isi `<title>`, dan domain `https://sukhahouse.demo` menjadi domain asli Anda.
- **Tidak boleh diubah:** struktur nama tag (`<title>`, `<meta>`, `<link rel="canonical">`), nama properti `property="og:..."`, `name="twitter:..."`, serta jalur folder `assets/images/...`.
- **Langkah pemeriksaan:** buka halaman di browser, cek judul tab browser, klik kanan → *View Page Source* untuk memastikan tag `<link rel="canonical">` dan `og:url` menunjuk domain asli, serta validasi dengan Rich Results Test / Facebook Sharing Debugger.

### pages/terapis.html (Terapis & Keahlian)

- **Lokasi folder & file:** `Sukha_House_WEBSITE/pages/terapis.html`
- **Kata kunci pencarian (`Ctrl+F`):** `<title>` hingga `twitter:description`
- **Instruksi posisi pemasangan:** Di dalam elemen `<head>`, ganti seluruh blok metadata dari baris `<title>` sampai `<meta name="twitter:description" ... />`.

**Potongan kode HTML asli:**
```html
<title>Terapis &amp; Keahlian — Sukha House Spa &amp; Relaksasi</title>
  <meta name="description" content="Profil demo tim terapis bersertifikasi, pelatihan, spesialisasi pijat dan lulur rempah, serta standar profesional Sukha House." />
  <meta name="robots" content="index, follow" />
  <link rel="canonical" href="https://sukhahouse.demo/pages/terapis.html" />
  <meta property="og:type" content="website" />
  <meta property="og:locale" content="id_ID" />
  <meta property="og:title" content="Terapis &amp; Keahlian — Sukha House Spa &amp; Relaksasi" />
  <meta property="og:description" content="Profil demo tim terapis, spesialisasi perawatan, dan standar kebersihan Sukha House." />
  <meta property="og:url" content="https://sukhahouse.demo/pages/terapis.html" />
  <meta property="og:image" content="https://sukhahouse.demo/assets/images/07-detail-minyak-herbal.jpg" />
  <meta name="twitter:card" content="summary_large_image" />
  <meta name="twitter:title" content="Terapis &amp; Keahlian — Sukha House" />
  <meta name="twitter:description" content="Tim terapis demo dan standar pelatihan Sukha House." />
```

**Potongan kode HTML pengganti (contoh domain `https://sukhahouse.id`):**
```html
<title>Terapis &amp; Keahlian — Sukha House Spa &amp; Relaksasi</title>
  <meta name="description" content="Profil demo tim terapis bersertifikasi, pelatihan, spesialisasi pijat dan lulur rempah, serta standar profesional Sukha House." />
  <meta name="robots" content="index, follow" />
  <link rel="canonical" href="https://sukhahouse.id/pages/terapis.html" />
  <meta property="og:type" content="website" />
  <meta property="og:locale" content="id_ID" />
  <meta property="og:title" content="Terapis &amp; Keahlian — Sukha House Spa &amp; Relaksasi" />
  <meta property="og:description" content="Profil demo tim terapis, spesialisasi perawatan, dan standar kebersihan Sukha House." />
  <meta property="og:url" content="https://sukhahouse.id/pages/terapis.html" />
  <meta property="og:image" content="https://sukhahouse.id/assets/images/07-detail-minyak-herbal.jpg" />
  <meta name="twitter:card" content="summary_large_image" />
  <meta name="twitter:title" content="Terapis &amp; Keahlian — Sukha House" />
  <meta name="twitter:description" content="Tim terapis demo dan standar pelatihan Sukha House." />
```

- **Boleh diubah:** teks isi atribut `content="..."`, isi `<title>`, dan domain `https://sukhahouse.demo` menjadi domain asli Anda.
- **Tidak boleh diubah:** struktur nama tag (`<title>`, `<meta>`, `<link rel="canonical">`), nama properti `property="og:..."`, `name="twitter:..."`, serta jalur folder `assets/images/...`.
- **Langkah pemeriksaan:** buka halaman di browser, cek judul tab browser, klik kanan → *View Page Source* untuk memastikan tag `<link rel="canonical">` dan `og:url` menunjuk domain asli, serta validasi dengan Rich Results Test / Facebook Sharing Debugger.

### pages/fasilitas.html (Fasilitas & Galeri)

- **Lokasi folder & file:** `Sukha_House_WEBSITE/pages/fasilitas.html`
- **Kata kunci pencarian (`Ctrl+F`):** `<title>` hingga `twitter:description`
- **Instruksi posisi pemasangan:** Di dalam elemen `<head>`, ganti seluruh blok metadata dari baris `<title>` sampai `<meta name="twitter:description" ... />`.

**Potongan kode HTML asli:**
```html
<title>Fasilitas &amp; Galeri Spa — Sukha House</title>
  <meta name="description" content="Ruang treatment privat, kolam rendam terazzo, sauna kayu, rain shower kuningan, lounge teh herbal, dan galeri lengkap 10 foto Sukha House." />
  <meta name="robots" content="index, follow" />
  <link rel="canonical" href="https://sukhahouse.demo/pages/fasilitas.html" />
  <meta property="og:type" content="website" />
  <meta property="og:locale" content="id_ID" />
  <meta property="og:title" content="Fasilitas &amp; Galeri Spa — Sukha House" />
  <meta property="og:description" content="Presentasi ruang treatment, sauna, kolam rendam terazzo, lounge teh herbal, dan galeri 10 foto dengan Lightbox." />
  <meta property="og:url" content="https://sukhahouse.demo/pages/fasilitas.html" />
  <meta property="og:image" content="https://sukhahouse.demo/assets/images/06-sauna-shower.jpg" />
  <meta name="twitter:card" content="summary_large_image" />
  <meta name="twitter:title" content="Fasilitas &amp; Galeri — Sukha House" />
  <meta name="twitter:description" content="Jelajahi fasilitas dan arsip 10 foto Sukha House." />
```

**Potongan kode HTML pengganti (contoh domain `https://sukhahouse.id`):**
```html
<title>Fasilitas &amp; Galeri Spa — Sukha House</title>
  <meta name="description" content="Ruang treatment privat, kolam rendam terazzo, sauna kayu, rain shower kuningan, lounge teh herbal, dan galeri lengkap 10 foto Sukha House." />
  <meta name="robots" content="index, follow" />
  <link rel="canonical" href="https://sukhahouse.id/pages/fasilitas.html" />
  <meta property="og:type" content="website" />
  <meta property="og:locale" content="id_ID" />
  <meta property="og:title" content="Fasilitas &amp; Galeri Spa — Sukha House" />
  <meta property="og:description" content="Presentasi ruang treatment, sauna, kolam rendam terazzo, lounge teh herbal, dan galeri 10 foto dengan Lightbox." />
  <meta property="og:url" content="https://sukhahouse.id/pages/fasilitas.html" />
  <meta property="og:image" content="https://sukhahouse.id/assets/images/06-sauna-shower.jpg" />
  <meta name="twitter:card" content="summary_large_image" />
  <meta name="twitter:title" content="Fasilitas &amp; Galeri — Sukha House" />
  <meta name="twitter:description" content="Jelajahi fasilitas dan arsip 10 foto Sukha House." />
```

- **Boleh diubah:** teks isi atribut `content="..."`, isi `<title>`, dan domain `https://sukhahouse.demo` menjadi domain asli Anda.
- **Tidak boleh diubah:** struktur nama tag (`<title>`, `<meta>`, `<link rel="canonical">`), nama properti `property="og:..."`, `name="twitter:..."`, serta jalur folder `assets/images/...`.
- **Langkah pemeriksaan:** buka halaman di browser, cek judul tab browser, klik kanan → *View Page Source* untuk memastikan tag `<link rel="canonical">` dan `og:url` menunjuk domain asli, serta validasi dengan Rich Results Test / Facebook Sharing Debugger.

### pages/ritual.html (Pengalaman & Ritual)

- **Lokasi folder & file:** `Sukha_House_WEBSITE/pages/ritual.html`
- **Kata kunci pencarian (`Ctrl+F`):** `<title>` hingga `twitter:description`
- **Instruksi posisi pemasangan:** Di dalam elemen `<head>`, ganti seluruh blok metadata dari baris `<title>` sampai `<meta name="twitter:description" ... />`.

**Potongan kode HTML asli:**
```html
<title>Pengalaman &amp; Ritual 5 Langkah — Sukha House</title>
  <meta name="description" content="Alur kunjungan 5 langkah mulai kedatangan, konsultasi, persiapan, treatment, hingga aftercare di lounge teh herbal beserta FAQ tamu." />
  <meta name="robots" content="index, follow" />
  <link rel="canonical" href="https://sukhahouse.demo/pages/ritual.html" />
  <meta property="og:type" content="website" />
  <meta property="og:locale" content="id_ID" />
  <meta property="og:title" content="Pengalaman &amp; Ritual 5 Langkah — Sukha House" />
  <meta property="og:description" content="Alur kunjungan 5 langkah dengan panduan FAQ sebelum Anda tiba di Sukha House." />
  <meta property="og:url" content="https://sukhahouse.demo/pages/ritual.html" />
  <meta property="og:image" content="https://sukhahouse.demo/assets/images/10-detail-brass-sauna.jpg" />
  <meta name="twitter:card" content="summary_large_image" />
  <meta name="twitter:title" content="Pengalaman &amp; Ritual — Sukha House" />
  <meta name="twitter:description" content="Alur 5 langkah perawatan dan FAQ kunjungan Sukha House." />
```

**Potongan kode HTML pengganti (contoh domain `https://sukhahouse.id`):**
```html
<title>Pengalaman &amp; Ritual 5 Langkah — Sukha House</title>
  <meta name="description" content="Alur kunjungan 5 langkah mulai kedatangan, konsultasi, persiapan, treatment, hingga aftercare di lounge teh herbal beserta FAQ tamu." />
  <meta name="robots" content="index, follow" />
  <link rel="canonical" href="https://sukhahouse.id/pages/ritual.html" />
  <meta property="og:type" content="website" />
  <meta property="og:locale" content="id_ID" />
  <meta property="og:title" content="Pengalaman &amp; Ritual 5 Langkah — Sukha House" />
  <meta property="og:description" content="Alur kunjungan 5 langkah dengan panduan FAQ sebelum Anda tiba di Sukha House." />
  <meta property="og:url" content="https://sukhahouse.id/pages/ritual.html" />
  <meta property="og:image" content="https://sukhahouse.id/assets/images/10-detail-brass-sauna.jpg" />
  <meta name="twitter:card" content="summary_large_image" />
  <meta name="twitter:title" content="Pengalaman &amp; Ritual — Sukha House" />
  <meta name="twitter:description" content="Alur 5 langkah perawatan dan FAQ kunjungan Sukha House." />
```

- **Boleh diubah:** teks isi atribut `content="..."`, isi `<title>`, dan domain `https://sukhahouse.demo` menjadi domain asli Anda.
- **Tidak boleh diubah:** struktur nama tag (`<title>`, `<meta>`, `<link rel="canonical">`), nama properti `property="og:..."`, `name="twitter:..."`, serta jalur folder `assets/images/...`.
- **Langkah pemeriksaan:** buka halaman di browser, cek judul tab browser, klik kanan → *View Page Source* untuk memastikan tag `<link rel="canonical">` dan `og:url` menunjuk domain asli, serta validasi dengan Rich Results Test / Facebook Sharing Debugger.

## 4. Sinkronisasi Sitemap & Robots

- **`Sukha_House_WEBSITE/sitemap.xml`**: `Ctrl+F` `https://sukhahouse.demo` lalu ganti seluruhnya dengan domain produksi Anda.
- **`Sukha_House_WEBSITE/robots.txt`**: `Ctrl+F` `Sitemap:` lalu arahkan ke `https://domain-anda/sitemap.xml`.
