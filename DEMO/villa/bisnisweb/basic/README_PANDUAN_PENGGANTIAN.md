# Panduan Penggantian Konten & SEO — Kalyana Retreat (D042)

Panduan ini mengikuti struktur aktual folder `KALYANA_RETREAT_WEBSITE/`. Setiap item penggantian SEO memuat: lokasi file, kata kunci pencarian (`Ctrl+F`), potongan kode asli (**verbatim**), posisi pemasangan, kode pengganti lengkap, bagian yang boleh/tidak boleh diubah, dan langkah pemeriksaan.

---

## Bagian 1 — Struktur File yang Akan Diedit
- `index.html` — Beranda Villa + JSON-LD `LodgingBusiness` + kontak & peta embed
- `pages/tentang.html` — Tentang Villa
- `pages/tipe-villa.html` — Tipe Villa & Unit
- `pages/detail-unit.html` — Detail Unit Villa
- `pages/fasilitas.html` — Fasilitas Villa
- `pages/pengalaman.html` — Pengalaman Menginap & FAQ
- `assets/js/translations.js` — Data global kontak, katalog 3 unit villa, teks ID/EN, dan `meta` dinamis
- `assets/images/` — 8 file foto JPG (batas resmi paket: **tepat 8 foto**, jangan ditambah/dikurangi)
- `sitemap.xml` & `robots.txt` — Peta situs dan aturan crawler

---

## Bagian 2 — Penggantian Foto (Batas Tepat 8 Foto)
Lokasi folder: `assets/images/`

Cara paling aman: **ganti isi file JPG dengan foto baru menggunakan nama file yang sama persis**, agar semua HTML, JS, dan `og:image` tetap valid tanpa edit tambahan.

| Nama File | Fungsi Utama | Orientasi / Dimensi Demo |
| --- | --- | --- |
| `01-villa-kolam-utama.jpg` | Hero utama Beranda, unit 1 kamar, `og:image` Beranda & Tipe Villa | Lanskap (`1376×768`) |
| `02-kamar-utama-suite.jpg` | Hero kedua Beranda, halaman Tentang, `og:image` Tentang | Lanskap (`1200×896`) |
| `03-paviliun-keluarga-dapur.jpg` | Unit 2 kamar, galeri Fasilitas, `og:image` Detail Unit | Lanskap (`1200×896`) |
| `04-kamar-mandi-batu-taman.jpg` | Galeri Beranda & Fasilitas, `og:image` Fasilitas | Potret (`896×1200`) |
| `05-taman-refleksi-senja.jpg` | Konsep ruang Beranda, unit 3 kamar, halaman Pengalaman | Lanskap (`1376×768`) |
| `06-sarapan-tepi-kolam.jpg` | Galeri Beranda, halaman Pengalaman, `og:image` Pengalaman | Lanskap (`1200×896`) |
| `07-detail-teras-santai.jpg` | Galeri Beranda, halaman Tentang, sekunder unit 3 kamar | Lanskap (`660×522`) |
| `08-detail-dapur-minimalis.jpg` | Galeri Beranda, strip detail Fasilitas | Mendatar (`624×582`) |

---

## Bagian 3 — Penggantian Data Global, Kontak & Teks ID/EN
Lokasi file: `assets/js/translations.js`

1. Tekan `Ctrl+F` → cari `window.KALYANA_CONFIG`.
2. Ganti `brand`, `whatsappNumber` (tanpa `+`/spasi), `phoneDisplay`, `email`, `instagramUrl`, `instagramHandle`, `facebookUrl`, dan `mapsUrl`.
3. Untuk mengganti katalog unit (nama, kapasitas, luas, ukuran kolam, tarif per malam, deskripsi ID/EN), tekan `Ctrl+F` → cari `window.KALYANA_UNITS`.
4. Untuk mengganti seluruh teks statis berbahasa Indonesia dan Inggris, perbarui bagian `window.KALYANA_I18N.id` dan `window.KALYANA_I18N.en`.
5. **Penting:** Untuk teks fallback di footer, alamat, nomor telepon, dan surel yang tampil sebelum JavaScript berjalan, lakukan juga *Find & Replace* di seluruh 6 file HTML:
   - `Jl. Raya Tegallalang No. 88, Ubud, Gianyar, Bali 80561`
   - `+62 813-4567-8901`
   - `(0361) 555-0188`
   - `6281345678901`
   - `stay@kalyanaretreat.id`
   - `@kalyanaretreat.demo`
   - `kalyanaretreat.demo`

---

## Bagian 4 — Panduan SEO HTML Lengkap per File (Verbatim)

> Pada setiap contoh pengganti di bawah, ganti `https://domainklien.com` dengan domain HTTPS final milik klien, dan sesuaikan kalimat dengan identitas asli properti.

---

### 4.1. SEO `index.html` (Beranda)
- **Lokasi file:** `index.html` (folder root `KALYANA_RETREAT_WEBSITE/`)
- **Kata kunci pencarian (`Ctrl+F`):** `<title>Kalyana Retreat — Villa Privat`
- **Posisi pemasangan:** Di dalam tag `<head>...</head>`, gantikan blok baris 6 sampai 21.

**KODE SAAT INI (asli di file):**
```html
  <title>Kalyana Retreat — Villa Privat &amp; Penginapan Arsitektural Bali</title>
  <meta name="description" content="Website demo Kalyana Retreat: villa privat di Ubud dengan kolam infinity teal, taman batu kapur, paviliun terbuka, dan suasana tenang.">
  <meta name="robots" content="index, follow">
  <link rel="canonical" href="https://GANTI_DENGAN_DOMAIN_FINAL.com/index.html">
  <link rel="icon" type="image/svg+xml" href="favicon.svg">
  <meta property="og:type" content="website">
  <meta property="og:title" content="Kalyana Retreat — Villa Privat &amp; Penginapan Arsitektural Bali">
  <meta property="og:description" content="Villa privat di Ubud dengan kolam infinity teal, taman batu kapur, dan paviliun terbuka.">
  <meta property="og:url" content="https://GANTI_DENGAN_DOMAIN_FINAL.com/index.html">
  <meta property="og:image" content="https://GANTI_DENGAN_DOMAIN_FINAL.com/assets/images/01-villa-kolam-utama.jpg">
  <meta property="og:locale" content="id_ID">
  <meta property="og:locale:alternate" content="en_US">
  <meta name="twitter:card" content="summary_large_image">
  <meta name="twitter:title" content="Kalyana Retreat — Villa Privat &amp; Penginapan Arsitektural Bali">
  <meta name="twitter:description" content="Villa privat di Ubud dengan kolam infinity teal dan taman batu kapur.">
  <meta name="twitter:image" content="https://GANTI_DENGAN_DOMAIN_FINAL.com/assets/images/01-villa-kolam-utama.jpg">
```

**KODE PENGGANTI (contoh siap pakai):**
```html
  <title>Nama Villa Klien — Villa Privat di Ubud, Bali</title>
  <meta name="description" content="Menginap di Nama Villa Klien: villa privat di Ubud dengan kolam renang pribadi, taman tenang, dan pilihan 1 hingga 3 kamar tidur.">
  <meta name="robots" content="index, follow">
  <link rel="canonical" href="https://domainklien.com/index.html">
  <link rel="icon" type="image/svg+xml" href="favicon.svg">
  <meta property="og:type" content="website">
  <meta property="og:title" content="Nama Villa Klien — Villa Privat di Ubud, Bali">
  <meta property="og:description" content="Villa privat dengan kolam renang pribadi, taman tenang, dan pilihan 1 hingga 3 kamar tidur.">
  <meta property="og:url" content="https://domainklien.com/index.html">
  <meta property="og:image" content="https://domainklien.com/assets/images/01-villa-kolam-utama.jpg">
  <meta property="og:locale" content="id_ID">
  <meta property="og:locale:alternate" content="en_US">
  <meta name="twitter:card" content="summary_large_image">
  <meta name="twitter:title" content="Nama Villa Klien — Villa Privat di Ubud, Bali">
  <meta name="twitter:description" content="Villa privat dengan kolam renang pribadi di Ubud, Bali.">
  <meta name="twitter:image" content="https://domainklien.com/assets/images/01-villa-kolam-utama.jpg">
```
- **Boleh diubah:** teks di dalam `<title>` dan nilai `content="..."` serta URL domain pada `canonical`, `og:url`, `og:image`, `twitter:image`. Gunakan `&amp;` untuk karakter `&` di HTML.
- **Jangan diubah:** nama atribut `name`, `property`, `rel`, nilai `robots`, `og:type`, `twitter:card`, dan tautan `<link rel="icon" href="favicon.svg">`.
- **Pemeriksaan setelah ganti:** muat ulang `index.html`, cek judul tab browser, klik kanan → *View Page Source*, pastikan kata `GANTI_DENGAN_DOMAIN_FINAL` sudah tidak ada.

---

### 4.2. Data Terstruktur JSON-LD `LodgingBusiness` (`index.html`)
- **Lokasi file:** `index.html` (folder root `KALYANA_RETREAT_WEBSITE/`)
- **Kata kunci pencarian (`Ctrl+F`):** `"@type": "LodgingBusiness"`
- **Posisi pemasangan:** Di dalam tag `<script type="application/ld+json">...</script>` sebelum `</head>` (baris 23–41).

**KODE SAAT INI (asli di file):**
```html
  <script type="application/ld+json">
  {
    "@context": "https://schema.org",
    "@type": "LodgingBusiness",
    "name": "Kalyana Retreat",
    "description": "Villa privat dengan kolam renang teal dan taman batu kapur di Ubud (data contoh demo).",
    "url": "https://GANTI_DENGAN_DOMAIN_FINAL.com/index.html",
    "image": "https://GANTI_DENGAN_DOMAIN_FINAL.com/assets/images/01-villa-kolam-utama.jpg",
    "telephone": "+62-813-4567-8901",
    "address": {
      "@type": "PostalAddress",
      "streetAddress": "Jl. Raya Tegallalang No. 88, Ubud",
      "addressLocality": "Gianyar",
      "addressRegion": "Bali",
      "postalCode": "80561",
      "addressCountry": "ID"
    }
  }
  </script>
```

**KODE PENGGANTI:**
```html
  <script type="application/ld+json">
  {
    "@context": "https://schema.org",
    "@type": "LodgingBusiness",
    "name": "Nama Villa Klien",
    "description": "Deskripsi singkat asli mengenai villa dan lokasi klien.",
    "url": "https://domainklien.com/index.html",
    "image": "https://domainklien.com/assets/images/01-villa-kolam-utama.jpg",
    "telephone": "+62-812-0000-0000",
    "address": {
      "@type": "PostalAddress",
      "streetAddress": "Alamat Jalan Lengkap Asli",
      "addressLocality": "Kota/Kabupaten",
      "addressRegion": "Provinsi",
      "postalCode": "KodePos",
      "addressCountry": "ID"
    }
  }
  </script>
```
- **Boleh diubah:** nilai teks di sebelah kanan tanda `:` (`name`, `description`, `url`, `image`, `telephone`, `streetAddress`, `addressLocality`, `addressRegion`, `postalCode`).
- **Jangan diubah:** tanda kutip ganda, koma antar baris, `@context`, `@type`, dan nama kunci JSON.
- **Pemeriksaan setelah ganti:** salin isi blok JSON ke validator JSON / *Rich Results Test* untuk memastikan tidak ada galat koma atau tanda kutip.

---

### 4.3. SEO `pages/tentang.html`
- **Lokasi file:** `pages/tentang.html`
- **Kata kunci pencarian (`Ctrl+F`):** `<title>Tentang Villa`
- **Posisi pemasangan:** Di dalam `<head>...</head>`, baris 6–21.

**KODE SAAT INI (asli di file):**
```html
  <title>Tentang Villa — Kalyana Retreat</title>
  <meta name="description" content="Konsep arsitektur Kalyana Retreat, cerita properti di Tegallalang Ubud, prinsip privasi, serta karakter ruang tanah liat dan krem.">
  <meta name="robots" content="index, follow">
  <link rel="canonical" href="https://GANTI_DENGAN_DOMAIN_FINAL.com/pages/tentang.html">
  <link rel="icon" type="image/svg+xml" href="../favicon.svg">
  <meta property="og:type" content="website">
  <meta property="og:title" content="Tentang Villa — Kalyana Retreat">
  <meta property="og:description" content="Konsep arsitektur Kalyana Retreat, cerita properti di Tegallalang Ubud, prinsip privasi, serta karakter ruang tanah liat dan krem.">
  <meta property="og:url" content="https://GANTI_DENGAN_DOMAIN_FINAL.com/pages/tentang.html">
  <meta property="og:image" content="https://GANTI_DENGAN_DOMAIN_FINAL.com/assets/images/02-kamar-utama-suite.jpg">
  <meta property="og:locale" content="id_ID">
  <meta property="og:locale:alternate" content="en_US">
  <meta name="twitter:card" content="summary_large_image">
  <meta name="twitter:title" content="Tentang Villa — Kalyana Retreat">
  <meta name="twitter:description" content="Cerita dan filosofi arsitektur Kalyana Retreat di Tegallalang, Ubud, Bali.">
  <meta name="twitter:image" content="https://GANTI_DENGAN_DOMAIN_FINAL.com/assets/images/02-kamar-utama-suite.jpg">
```

**KODE PENGGANTI:**
```html
  <title>Tentang Kami — Nama Villa Klien</title>
  <meta name="description" content="Cerita, konsep arsitektur, dan komitmen privasi dari Nama Villa Klien di lokasi asli properti.">
  <meta name="robots" content="index, follow">
  <link rel="canonical" href="https://domainklien.com/pages/tentang.html">
  <link rel="icon" type="image/svg+xml" href="../favicon.svg">
  <meta property="og:type" content="website">
  <meta property="og:title" content="Tentang Kami — Nama Villa Klien">
  <meta property="og:description" content="Cerita, konsep arsitektur, dan komitmen privasi dari Nama Villa Klien.">
  <meta property="og:url" content="https://domainklien.com/pages/tentang.html">
  <meta property="og:image" content="https://domainklien.com/assets/images/02-kamar-utama-suite.jpg">
  <meta property="og:locale" content="id_ID">
  <meta property="og:locale:alternate" content="en_US">
  <meta name="twitter:card" content="summary_large_image">
  <meta name="twitter:title" content="Tentang Kami — Nama Villa Klien">
  <meta name="twitter:description" content="Cerita dan filosofi ruang dari Nama Villa Klien.">
  <meta name="twitter:image" content="https://domainklien.com/assets/images/02-kamar-utama-suite.jpg">
```
- **Jangan diubah:** path relatif `../favicon.svg`, struktur meta tags, dan path `/pages/tentang.html`.
- **Pemeriksaan setelah ganti:** buka `pages/tentang.html` di browser dan pastikan judul tab serta favicon tampil normal.

---

### 4.4. SEO `pages/tipe-villa.html`
- **Lokasi file:** `pages/tipe-villa.html`
- **Kata kunci pencarian (`Ctrl+F`):** `<title>Tipe Villa`
- **Posisi pemasangan:** Di dalam `<head>...</head>`, baris 6–21.

**KODE SAAT INI (asli di file):**
```html
  <title>Tipe Villa &amp; Unit — Kalyana Retreat</title>
  <meta name="description" content="Daftar lengkap tipe villa 1, 2, dan 3 kamar tidur beserta luas bangunan, kapasitas tamu, ukuran kolam privat, dan tarif contoh.">
  <meta name="robots" content="index, follow">
  <link rel="canonical" href="https://GANTI_DENGAN_DOMAIN_FINAL.com/pages/tipe-villa.html">
  <link rel="icon" type="image/svg+xml" href="../favicon.svg">
  <meta property="og:type" content="website">
  <meta property="og:title" content="Tipe Villa &amp; Unit — Kalyana Retreat">
  <meta property="og:description" content="Daftar lengkap tipe villa 1, 2, dan 3 kamar tidur beserta luas bangunan, kapasitas tamu, ukuran kolam privat, dan tarif contoh.">
  <meta property="og:url" content="https://GANTI_DENGAN_DOMAIN_FINAL.com/pages/tipe-villa.html">
  <meta property="og:image" content="https://GANTI_DENGAN_DOMAIN_FINAL.com/assets/images/01-villa-kolam-utama.jpg">
  <meta property="og:locale" content="id_ID">
  <meta property="og:locale:alternate" content="en_US">
  <meta name="twitter:card" content="summary_large_image">
  <meta name="twitter:title" content="Tipe Villa &amp; Unit — Kalyana Retreat">
  <meta name="twitter:description" content="Katalog villa 1, 2, dan 3 kamar tidur di Kalyana Retreat Ubud.">
  <meta name="twitter:image" content="https://GANTI_DENGAN_DOMAIN_FINAL.com/assets/images/01-villa-kolam-utama.jpg">
```

**KODE PENGGANTI:**
```html
  <title>Tipe Villa &amp; Unit — Nama Villa Klien</title>
  <meta name="description" content="Pilihan unit villa 1, 2, dan 3 kamar tidur di Nama Villa Klien lengkap dengan luas bangunan, kapasitas tamu, dan tarif terbaru.">
  <meta name="robots" content="index, follow">
  <link rel="canonical" href="https://domainklien.com/pages/tipe-villa.html">
  <link rel="icon" type="image/svg+xml" href="../favicon.svg">
  <meta property="og:type" content="website">
  <meta property="og:title" content="Tipe Villa &amp; Unit — Nama Villa Klien">
  <meta property="og:description" content="Pilihan unit villa 1, 2, dan 3 kamar tidur lengkap dengan luas bangunan, kapasitas tamu, dan tarif terbaru.">
  <meta property="og:url" content="https://domainklien.com/pages/tipe-villa.html">
  <meta property="og:image" content="https://domainklien.com/assets/images/01-villa-kolam-utama.jpg">
  <meta property="og:locale" content="id_ID">
  <meta property="og:locale:alternate" content="en_US">
  <meta name="twitter:card" content="summary_large_image">
  <meta name="twitter:title" content="Tipe Villa &amp; Unit — Nama Villa Klien">
  <meta name="twitter:description" content="Katalog villa privat 1, 2, dan 3 kamar tidur di Nama Villa Klien.">
  <meta name="twitter:image" content="https://domainklien.com/assets/images/01-villa-kolam-utama.jpg">
```
- **Jangan diubah:** path relatif `../favicon.svg`, struktur meta tags, dan URL `/pages/tipe-villa.html`.
- **Pemeriksaan setelah ganti:** cek *View Page Source*, pastikan tidak ada sisa kata `tarif contoh` atau `GANTI_DENGAN_DOMAIN_FINAL`.

---

### 4.5. SEO `pages/detail-unit.html`
- **Lokasi file:** `pages/detail-unit.html`
- **Kata kunci pencarian (`Ctrl+F`):** `<title>Detail Unit Villa`
- **Posisi pemasangan:** Di dalam `<head>...</head>`, baris 6–21.

**KODE SAAT INI (asli di file):**
```html
  <title>Detail Unit Villa — Kalyana Retreat</title>
  <meta name="description" content="Spesifikasi lengkap setiap unit villa: foto arsitektur, tata letak kamar, kamar mandi batu, dapur privat, kolam, dan kalkulator malam menginap.">
  <meta name="robots" content="index, follow">
  <link rel="canonical" href="https://GANTI_DENGAN_DOMAIN_FINAL.com/pages/detail-unit.html">
  <link rel="icon" type="image/svg+xml" href="../favicon.svg">
  <meta property="og:type" content="website">
  <meta property="og:title" content="Detail Unit Villa — Kalyana Retreat">
  <meta property="og:description" content="Spesifikasi lengkap setiap unit villa: foto arsitektur, tata letak kamar, kamar mandi batu, dapur privat, kolam, dan kalkulator malam menginap.">
  <meta property="og:url" content="https://GANTI_DENGAN_DOMAIN_FINAL.com/pages/detail-unit.html">
  <meta property="og:image" content="https://GANTI_DENGAN_DOMAIN_FINAL.com/assets/images/03-paviliun-keluarga-dapur.jpg">
  <meta property="og:locale" content="id_ID">
  <meta property="og:locale:alternate" content="en_US">
  <meta name="twitter:card" content="summary_large_image">
  <meta name="twitter:title" content="Detail Unit Villa — Kalyana Retreat">
  <meta name="twitter:description" content="Lembar spesifikasi unit dan estimasi malam menginap di Kalyana Retreat.">
  <meta name="twitter:image" content="https://GANTI_DENGAN_DOMAIN_FINAL.com/assets/images/03-paviliun-keluarga-dapur.jpg">
```

**KODE PENGGANTI:**
```html
  <title>Detail Unit Villa — Nama Villa Klien</title>
  <meta name="description" content="Spesifikasi lengkap unit villa Nama Villa Klien: tata letak kamar tidur, kamar mandi privat, dapur, kolam, dan estimasi menginap.">
  <meta name="robots" content="index, follow">
  <link rel="canonical" href="https://domainklien.com/pages/detail-unit.html">
  <link rel="icon" type="image/svg+xml" href="../favicon.svg">
  <meta property="og:type" content="website">
  <meta property="og:title" content="Detail Unit Villa — Nama Villa Klien">
  <meta property="og:description" content="Spesifikasi lengkap unit villa: tata letak kamar, kamar mandi privat, dapur, kolam, dan estimasi menginap.">
  <meta property="og:url" content="https://domainklien.com/pages/detail-unit.html">
  <meta property="og:image" content="https://domainklien.com/assets/images/03-paviliun-keluarga-dapur.jpg">
  <meta property="og:locale" content="id_ID">
  <meta property="og:locale:alternate" content="en_US">
  <meta name="twitter:card" content="summary_large_image">
  <meta name="twitter:title" content="Detail Unit Villa — Nama Villa Klien">
  <meta name="twitter:description" content="Spesifikasi lengkap dan estimasi biaya menginap di Nama Villa Klien.">
  <meta name="twitter:image" content="https://domainklien.com/assets/images/03-paviliun-keluarga-dapur.jpg">
```
- **Pemeriksaan setelah ganti:** buka `pages/detail-unit.html` dan uji tombol pemilih unit serta kalkulator jumlah malam.

---

### 4.6. SEO `pages/fasilitas.html`
- **Lokasi file:** `pages/fasilitas.html`
- **Kata kunci pencarian (`Ctrl+F`):** `<title>Fasilitas Villa`
- **Posisi pemasangan:** Di dalam `<head>...</head>`, baris 6–21.

**KODE SAAT INI (asli di file):**
```html
  <title>Fasilitas Villa — Kalyana Retreat</title>
  <meta name="description" content="Fasilitas aktual Kalyana Retreat: kolam renang teal, taman refleksi senja, dapur pulau batu, ruang keluarga terbuka, dan layanan pendukung.">
  <meta name="robots" content="index, follow">
  <link rel="canonical" href="https://GANTI_DENGAN_DOMAIN_FINAL.com/pages/fasilitas.html">
  <link rel="icon" type="image/svg+xml" href="../favicon.svg">
  <meta property="og:type" content="website">
  <meta property="og:title" content="Fasilitas Villa — Kalyana Retreat">
  <meta property="og:description" content="Fasilitas aktual Kalyana Retreat: kolam renang teal, taman refleksi senja, dapur pulau batu, ruang keluarga terbuka, dan layanan pendukung.">
  <meta property="og:url" content="https://GANTI_DENGAN_DOMAIN_FINAL.com/pages/fasilitas.html">
  <meta property="og:image" content="https://GANTI_DENGAN_DOMAIN_FINAL.com/assets/images/04-kamar-mandi-batu-taman.jpg">
  <meta property="og:locale" content="id_ID">
  <meta property="og:locale:alternate" content="en_US">
  <meta name="twitter:card" content="summary_large_image">
  <meta name="twitter:title" content="Fasilitas Villa — Kalyana Retreat">
  <meta name="twitter:description" content="Fasilitas kolam renang teal, dapur batu, paviliun terbuka, dan kamar mandi taman Kalyana Retreat.">
  <meta name="twitter:image" content="https://GANTI_DENGAN_DOMAIN_FINAL.com/assets/images/04-kamar-mandi-batu-taman.jpg">
```

**KODE PENGGANTI:**
```html
  <title>Fasilitas Villa — Nama Villa Klien</title>
  <meta name="description" content="Fasilitas lengkap yang tersedia di Nama Villa Klien: kolam renang privat, dapur, ruang keluarga terbuka, taman, dan layanan concierge.">
  <meta name="robots" content="index, follow">
  <link rel="canonical" href="https://domainklien.com/pages/fasilitas.html">
  <link rel="icon" type="image/svg+xml" href="../favicon.svg">
  <meta property="og:type" content="website">
  <meta property="og:title" content="Fasilitas Villa — Nama Villa Klien">
  <meta property="og:description" content="Fasilitas lengkap di Nama Villa Klien untuk kenyamanan menginap harian maupun jangka panjang.">
  <meta property="og:url" content="https://domainklien.com/pages/fasilitas.html">
  <meta property="og:image" content="https://domainklien.com/assets/images/04-kamar-mandi-batu-taman.jpg">
  <meta property="og:locale" content="id_ID">
  <meta property="og:locale:alternate" content="en_US">
  <meta name="twitter:card" content="summary_large_image">
  <meta name="twitter:title" content="Fasilitas Villa — Nama Villa Klien">
  <meta name="twitter:description" content="Ringkasan fasilitas aktual di Nama Villa Klien.">
  <meta name="twitter:image" content="https://domainklien.com/assets/images/04-kamar-mandi-batu-taman.jpg">
```
- **Pemeriksaan setelah ganti:** pastikan daftar fasilitas pada deskripsi cocok dengan kondisi asli di lokasi klien.

---

### 4.7. SEO `pages/pengalaman.html`
- **Lokasi file:** `pages/pengalaman.html`
- **Kata kunci pencarian (`Ctrl+F`):** `<title>Pengalaman Menginap`
- **Posisi pemasangan:** Di dalam `<head>...</head>`, baris 6–21.

**KODE SAAT INI (asli di file):**
```html
  <title>Pengalaman Menginap — Kalyana Retreat</title>
  <meta name="description" content="Aktivitas pagi di tepi kolam, sarapan privat, relaksasi spa kamar, panduan suasana sekitar Ubud, dan ketentuan menginap.">
  <meta name="robots" content="index, follow">
  <link rel="canonical" href="https://GANTI_DENGAN_DOMAIN_FINAL.com/pages/pengalaman.html">
  <link rel="icon" type="image/svg+xml" href="../favicon.svg">
  <meta property="og:type" content="website">
  <meta property="og:title" content="Pengalaman Menginap — Kalyana Retreat">
  <meta property="og:description" content="Aktivitas pagi di tepi kolam, sarapan privat, relaksasi spa kamar, panduan suasana sekitar Ubud, dan ketentuan menginap.">
  <meta property="og:url" content="https://GANTI_DENGAN_DOMAIN_FINAL.com/pages/pengalaman.html">
  <meta property="og:image" content="https://GANTI_DENGAN_DOMAIN_FINAL.com/assets/images/06-sarapan-tepi-kolam.jpg">
  <meta property="og:locale" content="id_ID">
  <meta property="og:locale:alternate" content="en_US">
  <meta name="twitter:card" content="summary_large_image">
  <meta name="twitter:title" content="Pengalaman Menginap — Kalyana Retreat">
  <meta name="twitter:description" content="Ritme pagi dan senja, pertanyaan umum, dan formulir ketersediaan demo Kalyana Retreat.">
  <meta name="twitter:image" content="https://GANTI_DENGAN_DOMAIN_FINAL.com/assets/images/06-sarapan-tepi-kolam.jpg">
```

**KODE PENGGANTI:**
```html
  <title>Pengalaman Menginap — Nama Villa Klien</title>
  <meta name="description" content="Nikmati sarapan tepi kolam, suasana senja yang tenang, pertanyaan umum tamu, dan formulir pertanyaan ketersediaan di Nama Villa Klien.">
  <meta name="robots" content="index, follow">
  <link rel="canonical" href="https://domainklien.com/pages/pengalaman.html">
  <link rel="icon" type="image/svg+xml" href="../favicon.svg">
  <meta property="og:type" content="website">
  <meta property="og:title" content="Pengalaman Menginap — Nama Villa Klien">
  <meta property="og:description" content="Suasana menginap, panduan ketentuan tamu, dan formulir pertanyaan ketersediaan di Nama Villa Klien.">
  <meta property="og:url" content="https://domainklien.com/pages/pengalaman.html">
  <meta property="og:image" content="https://domainklien.com/assets/images/06-sarapan-tepi-kolam.jpg">
  <meta property="og:locale" content="id_ID">
  <meta property="og:locale:alternate" content="en_US">
  <meta name="twitter:card" content="summary_large_image">
  <meta name="twitter:title" content="Pengalaman Menginap — Nama Villa Klien">
  <meta name="twitter:description" content="Panduan pengalaman menginap, FAQ, dan pertanyaan ketersediaan Nama Villa Klien.">
  <meta name="twitter:image" content="https://domainklien.com/assets/images/06-sarapan-tepi-kolam.jpg">
```
- **Pemeriksaan setelah ganti:** muat ulang halaman dan uji akordeon FAQ serta formulir inline.

---

### 4.8. Sinkronisasi Metadata Dwibahasa (`assets/js/translations.js`)
Karena JavaScript otomatis menimpa `<title>`, `description`, `og:title`, dan `og:description` saat halaman dimuat dan saat tombol bahasa `ID/EN` ditekan, **bagian ini wajib disamakan** dengan edit HTML di atas.
- **Lokasi file:** `assets/js/translations.js`
- **Kata kunci pencarian (`Ctrl+F`):** `meta: {` (terdapat dua blok: satu di `id`, satu di `en`).

**KODE SAAT INI (contoh blok `id` di baris 140–165):**
```javascript
    meta: {
      home: {
        title: 'Kalyana Retreat — Villa Privat & Penginapan Arsitektural Bali',
        desc: 'Website demo Kalyana Retreat: villa privat di Ubud dengan kolam infinity teal, taman batu kapur, paviliun terbuka, dan suasana tenang.'
      },
      about: {
        title: 'Tentang Villa — Kalyana Retreat',
        desc: 'Konsep arsitektur Kalyana Retreat, cerita properti di Tegallalang Ubud, prinsip privasi, serta karakter ruang tanah liat dan krem.'
      },
      units: {
        title: 'Tipe Villa & Unit — Kalyana Retreat',
        desc: 'Daftar lengkap tipe villa 1, 2, dan 3 kamar tidur beserta luas bangunan, kapasitas tamu, ukuran kolam privat, dan tarif contoh.'
      },
      detail: {
        title: 'Detail Unit Villa — Kalyana Retreat',
        desc: 'Spesifikasi lengkap setiap unit villa: foto arsitektur, tata letak kamar, kamar mandi batu, dapur privat, kolam, dan kalkulator malam menginap.'
      },
      facilities: {
        title: 'Fasilitas Villa — Kalyana Retreat',
        desc: 'Fasilitas aktual Kalyana Retreat: kolam renang teal, taman refleksi senja, dapur pulau batu, ruang keluarga terbuka, dan layanan pendukung.'
      },
      experience: {
        title: 'Pengalaman Menginap — Kalyana Retreat',
        desc: 'Aktivitas pagi di tepi kolam, sarapan privat, relaksasi spa kamar, panduan suasana sekitar Ubud, dan ketentuan menginap.'
      }
    },
```
- **Instruksi:** ganti nilai string `title` dan `desc` di dalam kedua blok `meta` (`id` dan `en`) agar cocok dengan tag `<title>` dan `<meta name="description">` HTML.
- **Jangan diubah:** nama kunci objek (`home`, `about`, `units`, `detail`, `facilities`, `experience`, `title`, `desc`), tanda petik, dan koma.
- **Pemeriksaan setelah ganti:** klik tombol **ID → EN → ID** di navigasi atas, lalu amati judul tab browser ikut berubah tanpa muncul teks lama `Kalyana Retreat` atau `demo`.

---

### 4.9. `sitemap.xml` & `robots.txt`
- **Lokasi file:** `sitemap.xml` (root folder)
- **Kata kunci pencarian (`Ctrl+F`):** `GANTI_DENGAN_DOMAIN_FINAL`

**KODE SAAT INI (`sitemap.xml`):**
```xml
<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
  <url>
    <loc>https://GANTI_DENGAN_DOMAIN_FINAL.com/index.html</loc>
    <lastmod>2026-12-23</lastmod>
    <changefreq>weekly</changefreq>
    <priority>1.0</priority>
  </url>
  <url>
    <loc>https://GANTI_DENGAN_DOMAIN_FINAL.com/pages/tentang.html</loc>
    <lastmod>2026-12-23</lastmod>
    <changefreq>monthly</changefreq>
    <priority>0.8</priority>
  </url>
  <url>
    <loc>https://GANTI_DENGAN_DOMAIN_FINAL.com/pages/tipe-villa.html</loc>
    <lastmod>2026-12-23</lastmod>
    <changefreq>weekly</changefreq>
    <priority>0.9</priority>
  </url>
  <url>
    <loc>https://GANTI_DENGAN_DOMAIN_FINAL.com/pages/detail-unit.html</loc>
    <lastmod>2026-12-23</lastmod>
    <changefreq>weekly</changefreq>
    <priority>0.8</priority>
  </url>
  <url>
    <loc>https://GANTI_DENGAN_DOMAIN_FINAL.com/pages/fasilitas.html</loc>
    <lastmod>2026-12-23</lastmod>
    <changefreq>monthly</changefreq>
    <priority>0.8</priority>
  </url>
  <url>
    <loc>https://GANTI_DENGAN_DOMAIN_FINAL.com/pages/pengalaman.html</loc>
    <lastmod>2026-12-23</lastmod>
    <changefreq>weekly</changefreq>
    <priority>0.8</priority>
  </url>
</urlset>
```
- **Instruksi:** ganti `https://GANTI_DENGAN_DOMAIN_FINAL.com` dengan domain final klien dan perbarui `<lastmod>` ke tanggal publikasi (`YYYY-MM-DD`). Jangan ubah tag XML.

- **Lokasi file:** `robots.txt` (root folder)
- **Kata kunci pencarian (`Ctrl+F`):** `Sitemap:`

**KODE SAAT INI (`robots.txt`):**
```text
User-agent: *
Allow: /

Sitemap: https://GANTI_DENGAN_DOMAIN_FINAL.com/sitemap.xml
```

**KODE PENGGANTI (`robots.txt`):**
```text
User-agent: *
Allow: /

Sitemap: https://domainklien.com/sitemap.xml
```
- **Pemeriksaan setelah ganti:** jalankan pencarian global `GANTI_DENGAN_DOMAIN_FINAL` di seluruh folder `KALYANA_RETREAT_WEBSITE/` — pastikan hasil pencarian **0**.

---

### 4.10. Contoh Penggantian Atribut `alt` Foto & `<h1>`
- **Lokasi contoh (`alt`):** `index.html` (baris 122)
- **Kata kunci pencarian (`Ctrl+F`):** `01-villa-kolam-utama.jpg`

**KODE SAAT INI:**
```html
<img src="assets/images/01-villa-kolam-utama.jpg" alt="Kolam Infinity Lembah Palem — Kalyana Retreat" width="1376" height="768" data-cap-alt="0">
```
**KODE PENGGANTI:**
```html
<img src="assets/images/01-villa-kolam-utama.jpg" alt="Kolam renang utama menghadap lembah hijau — Nama Villa Klien" width="1376" height="768" data-cap-alt="0">
```
> Karena foto bertanda `data-cap-alt="0"` sampai `"7"` diperbarui oleh `translations.js`, perbarui juga array `home.caps` (di blok `id` dan `en`) agar teks `alt` dan keterangan di bawah bingkai ikut berubah.

- **Lokasi contoh (`<h1>`):** `index.html` (baris 107)
- **Kata kunci pencarian (`Ctrl+F`):** `hero-title`

**KODE SAAT INI:**
```html
<h1 class="hero-title" data-i18n="home.heroTitle">Ruang Tenang di Antara Tanah Liat &amp; Lembah.</h1>
```
**KODE PENGGANTI:**
```html
<h1 class="hero-title" data-i18n="home.heroTitle">Judul Utama Asli Villa Klien.</h1>
```
> Jangan menghapus atribut `data-i18n="home.heroTitle"`, lalu perbarui nilai `home.heroTitle` di `assets/js/translations.js` (blok `id` dan `en`) agar judul utama tidak kembali ke teks demo saat halaman selesai dimuat.
