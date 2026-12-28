# Panduan Penggantian Data, Foto & SEO — Kost Senandika (D044)

Panduan ini mengikuti **struktur folder sebenarnya** di dalam `KOST_SENANDIKA_WEBSITE/`. Seluruh potongan kode `KODE ASLI` diambil persis dari file HTML/JS hasil akhir agar bisa langsung dicari (`Ctrl+F`) dan diganti tanpa merusak tata letak.

## 1. Status Data Contoh yang Wajib Diganti

| Bagian | File Lokasi | Status Saat Ini |
|---|---|---|
| Nomor WhatsApp, Email, Alamat, Domain | `assets/js/translations.js` | Data contoh (`6281200000044`, `kostsenandika-demo.example`) |
| Data Tipe Kamar, Tarif & Deposit | `assets/js/translations.js` (`window.KS_ROOMS`) | Data contoh (4 tipe kamar) |
| 6 Foto Arsitektur & Interior | `assets/images/` | Foto ilustrasi khusus Kost Senandika (2 slot opsional tersisa dari batas 8) |
| Meta SEO & Open Graph (6 Halaman) | `index.html` & `pages/*.html` | Placeholder domain `https://www.kostsenandika-demo.example` |
| Data Terstruktur JSON-LD | `index.html` | `LodgingBusiness` contoh (tanpa rating palsu) |
| Google Maps Embed | `pages/harga.html` | Koordinat contoh Bandung (`-6.89148,107.610659`) |

## 2. Penggantian File Foto (`assets/images/`)

Ganti file di `assets/images/` dengan **nama file yang sama persis** agar seluruh referensi HTML dan `translations.js` tetap berjalan otomatis.

| Nama File | Fungsi | Rasio Disarankan |
|---|---|---|
| `facade-hero.jpg` | Hero Beranda & Tentang | 16:9 (min. 1440×810 px) |
| `kamar-deluxe.jpg` | Kamar Deluxe Balkon & Superior Kerja | 4:3 (min. 960×720 px) |
| `kamar-standar.jpg` | Kamar Studio Standar & Suite Sudut | 4:3 (min. 960×720 px) |
| `kamar-mandi.jpg` | Galeri Kamar Mandi Dalam & Fasilitas | 4:3 (min. 960×720 px) |
| `dapur-bersama.jpg` | Dapur Bersama & Bar Makan | 4:3 (min. 960×720 px) |
| `ruang-bersama-parkir.jpg` | Teras Komunal & Area Parkir | 4:3 (min. 960×720 px) |

*Catatan slot opsional*: Saat ini terdapat **6 foto unik**. Anda dapat menambahkan maksimal **2 foto tambahan** (total 8 foto) misalnya `area-laundry.jpg` dan `parkir-detail.jpg`, lalu memasukkannya ke array `gallery` di `assets/js/translations.js` atau section galeri di `pages/fasilitas.html`.

---

## 3. Panduan Penggantian SEO Eksak per Halaman

### 3.1 `index.html` (Root) — Title, Description, Canonical, OG & Twitter Card

- **Lokasi file**: `KOST_SENANDIKA_WEBSITE/index.html`
- **Kata kunci `Ctrl+F`**: `kostsenandika-demo.example` atau `<title>Kost Senandika`
- **Posisi pemasangan**: Di dalam blok `<head>...</head>`, tepat sebelum `<link rel="icon"`.
- **Kode HTML asli yang harus ditemukan**:
```html
  <title>Kost Senandika | Rumah Kos Kurasi Nyaman &amp; Tenang di Bandung</title>
  <meta name="description" content="Kost Senandika adalah rumah kos modern berarsitektur hangat dengan kamar mandi dalam, cahaya alami, dapur bersama, dan sewa bulanan maupun tahunan.">
  <link rel="canonical" href="https://www.kostsenandika-demo.example/">
  <meta name="robots" content="index, follow">
  <meta property="og:title" content="Kost Senandika | Rumah Kos Kurasi Nyaman &amp; Tenang">
  <meta property="og:description" content="Pilihan kamar kos berdesain tenang dengan kamar mandi dalam, dapur bersama, dan akses lokasi strategis (data contoh).">
  <meta property="og:type" content="website">
  <meta property="og:url" content="https://www.kostsenandika-demo.example/">
  <meta property="og:image" content="https://www.kostsenandika-demo.example/assets/images/facade-hero.jpg">
  <meta property="og:locale" content="id_ID">
  <meta property="og:locale:alternate" content="en_US">
  <meta name="twitter:card" content="summary_large_image">
  <meta name="twitter:title" content="Kost Senandika | Rumah Kos Kurasi Nyaman &amp; Tenang">
  <meta name="twitter:description" content="Rumah kos modern dengan nuansa pasir, terakota, dan zaitun gelap untuk kenyamanan tinggal harian.">
  <meta name="twitter:image" content="https://www.kostsenandika-demo.example/assets/images/facade-hero.jpg">
```
- **Kode HTML pengganti lengkap (contoh dengan domain resmi)**:
```html
  <title>Kost Senandika | Rumah Kos Eksklusif Nyaman di Dago, Bandung</title>
  <meta name="description" content="Kost Senandika di Dago, Bandung menyediakan kamar kos modern berkamar mandi dalam, dapur bersama, Wi-Fi fiber, dan opsi sewa bulanan atau tahunan.">
  <link rel="canonical" href="https://www.kostsenandika.id/">
  <meta name="robots" content="index, follow">
  <meta property="og:title" content="Kost Senandika | Rumah Kos Eksklusif di Dago, Bandung">
  <meta property="og:description" content="Kamar kos nyaman dengan pencahayaan alami, kamar mandi dalam, dapur bersama, dan akses mudah.">
  <meta property="og:type" content="website">
  <meta property="og:url" content="https://www.kostsenandika.id/">
  <meta property="og:image" content="https://www.kostsenandika.id/assets/images/facade-hero.jpg">
  <meta property="og:locale" content="id_ID">
  <meta property="og:locale:alternate" content="en_US">
  <meta name="twitter:card" content="summary_large_image">
  <meta name="twitter:title" content="Kost Senandika | Rumah Kos Eksklusif di Dago, Bandung">
  <meta name="twitter:description" content="Kamar kos nyaman dengan pencahayaan alami, kamar mandi dalam, dan dapur bersama.">
  <meta name="twitter:image" content="https://www.kostsenandika.id/assets/images/facade-hero.jpg">
```
- **Boleh diubah**: Isi teks `title`, `content` pada `description`, `og:title`, `og:description`, `twitter:title`, `twitter:description`, dan URL domain asli pada `canonical`, `og:url`, `og:image`, `twitter:image`.
- **Tidak boleh diubah**: Nama atribut (`name`, `property`, `rel`, `content`, `href`), `content="summary_large_image"`, `og:type="website"`, dan `og:locale`.
- **Langkah pemeriksaan**: Simpan file, buka halaman di browser, cek judul tab browser, lalu klik kanan **View Page Source** dan pastikan tidak ada lagi teks `kostsenandika-demo.example`.

---

### 3.2 `index.html` (Root) — Data Terstruktur JSON-LD (`LodgingBusiness`)

- **Lokasi file**: `KOST_SENANDIKA_WEBSITE/index.html`
- **Kata kunci `Ctrl+F`**: `application/ld+json`
- **Posisi pemasangan**: Di dalam `<head>`, setelah `<link rel="stylesheet" href="assets/css/style.css">`.
- **Kode HTML asli yang harus ditemukan**:
```html
  <script type="application/ld+json">
  {
    "@context": "https://schema.org",
    "@type": "LodgingBusiness",
    "name": "Kost Senandika",
    "description": "Rumah kos modern dengan kamar mandi dalam, pencahayaan alami, dapur bersama, dan opsi sewa bulanan maupun tahunan (data contoh).",
    "url": "https://www.kostsenandika-demo.example/",
    "image": "https://www.kostsenandika-demo.example/assets/images/facade-hero.jpg",
    "telephone": "+6281200000044",
    "priceRange": "Rp 1.850.000 - Rp 3.250.000 / bulan (contoh)",
    "address": {
      "@type": "PostalAddress",
      "streetAddress": "Jl. Senandika Asri No. 14 (Alamat Contoh)",
      "addressLocality": "Bandung",
      "addressRegion": "Jawa Barat",
      "postalCode": "40132",
      "addressCountry": "ID"
    }
  }
  </script>
```
- **Kode HTML pengganti lengkap**:
```html
  <script type="application/ld+json">
  {
    "@context": "https://schema.org",
    "@type": "LodgingBusiness",
    "name": "Kost Senandika",
    "description": "Rumah kos modern dengan kamar mandi dalam, pencahayaan alami, dapur bersama, dan opsi sewa bulanan maupun tahunan.",
    "url": "https://www.kostsenandika.id/",
    "image": "https://www.kostsenandika.id/assets/images/facade-hero.jpg",
    "telephone": "+6281234567890",
    "priceRange": "Rp 1.850.000 - Rp 3.250.000 / bulan",
    "address": {
      "@type": "PostalAddress",
      "streetAddress": "Jl. Nama Jalan Resmi No. XX",
      "addressLocality": "Bandung",
      "addressRegion": "Jawa Barat",
      "postalCode": "40132",
      "addressCountry": "ID"
    }
  }
  </script>
```
- **Boleh diubah**: Nilai string pada `name`, `description`, `url`, `image`, `telephone`, `priceRange`, `streetAddress`, `addressLocality`, `addressRegion`, `postalCode`.
- **Tidak boleh diubah**: Tanda kutip ganda JSON, koma pemisah baris, `"@context"`, `"@type"`, dan struktur objek `"address"`. Jangan menambahkan `aggregateRating` palsu.
- **Langkah pemeriksaan**: Setelah online, uji URL di **Google Rich Results Test** untuk memastikan JSON-LD valid tanpa error sintaks.

---

### 3.3 `pages/tentang.html` — Meta SEO & Open Graph

- **Lokasi file**: `KOST_SENANDIKA_WEBSITE/pages/tentang.html`
- **Kata kunci `Ctrl+F`**: `Tentang Hunian | Kost Senandika`
- **Posisi pemasangan**: Di dalam `<head>`, tepat sebelum `<link rel="icon" type="image/svg+xml" href="../favicon.svg">`.
- **Kode HTML asli yang harus ditemukan**:
```html
  <title>Tentang Hunian | Kost Senandika — Konsep &amp; Tata Tertib</title>
  <meta name="description" content="Kenali filosofi arsitektur, profil pengelola, tata tertib umum, serta keunggulan lokasi lingkungan sekitar Kost Senandika.">
  <link rel="canonical" href="https://www.kostsenandika-demo.example/pages/tentang.html">
  <meta name="robots" content="index, follow">
  <meta property="og:title" content="Tentang Hunian | Kost Senandika">
  <meta property="og:description" content="Konsep hunian kos yang tenang, tata tertib yang jelas, dan pengelolaan yang responsif.">
  <meta property="og:type" content="website">
  <meta property="og:url" content="https://www.kostsenandika-demo.example/pages/tentang.html">
  <meta property="og:image" content="https://www.kostsenandika-demo.example/assets/images/facade-hero.jpg">
  <meta property="og:locale" content="id_ID">
  <meta property="og:locale:alternate" content="en_US">
  <meta name="twitter:card" content="summary_large_image">
  <meta name="twitter:title" content="Tentang Hunian | Kost Senandika">
  <meta name="twitter:description" content="Filosofi hunian dan standar pengelolaan Kost Senandika.">
  <meta name="twitter:image" content="https://www.kostsenandika-demo.example/assets/images/facade-hero.jpg">
```
- **Kode HTML pengganti lengkap**:
```html
  <title>Tentang Hunian | Kost Senandika Bandung — Konsep &amp; Tata Tertib</title>
  <meta name="description" content="Kenali profil pengelola, konsep hunian tenang, tata tertib penghuni, dan keunggulan akses lokasi Kost Senandika Bandung.">
  <link rel="canonical" href="https://www.kostsenandika.id/pages/tentang.html">
  <meta name="robots" content="index, follow">
  <meta property="og:title" content="Tentang Hunian | Kost Senandika Bandung">
  <meta property="og:description" content="Konsep hunian kos yang tenang, tata tertib yang jelas, dan pengelolaan yang responsif.">
  <meta property="og:type" content="website">
  <meta property="og:url" content="https://www.kostsenandika.id/pages/tentang.html">
  <meta property="og:image" content="https://www.kostsenandika.id/assets/images/facade-hero.jpg">
  <meta property="og:locale" content="id_ID">
  <meta property="og:locale:alternate" content="en_US">
  <meta name="twitter:card" content="summary_large_image">
  <meta name="twitter:title" content="Tentang Hunian | Kost Senandika Bandung">
  <meta name="twitter:description" content="Filosofi hunian dan standar pengelolaan Kost Senandika.">
  <meta name="twitter:image" content="https://www.kostsenandika.id/assets/images/facade-hero.jpg">
```
- **Boleh diubah**: Teks judul, deskripsi, dan domain pada URL.
- **Tidak boleh diubah**: Path `/pages/tentang.html` dan struktur tag HTML.
- **Langkah pemeriksaan**: Cek View Page Source di `pages/tentang.html` dan pastikan `canonical` mengarah ke URL halaman tentang yang benar.

---

### 3.4 `pages/tipe-kamar.html` — Meta SEO & Open Graph

- **Lokasi file**: `KOST_SENANDIKA_WEBSITE/pages/tipe-kamar.html`
- **Kata kunci `Ctrl+F`**: `Tipe Kamar | Kost Senandika`
- **Posisi pemasangan**: Di dalam `<head>`, tepat sebelum `<link rel="icon" type="image/svg+xml" href="../favicon.svg">`.
- **Kode HTML asli yang harus ditemukan**:
```html
  <title>Tipe Kamar | Kost Senandika — Katalog &amp; Filter Ruang</title>
  <meta name="description" content="Bandingkan tipe kamar Kost Senandika berdasarkan kategori ruang, ukuran, kamar mandi dalam, kapasitas penghuni, dan urutan tarif contoh.">
  <link rel="canonical" href="https://www.kostsenandika-demo.example/pages/tipe-kamar.html">
  <meta name="robots" content="index, follow">
  <meta property="og:title" content="Tipe Kamar | Kost Senandika">
  <meta property="og:description" content="Katalog tipe kamar Deluxe, Superior, Standar, dan Suite dengan kamar mandi dalam.">
  <meta property="og:type" content="website">
  <meta property="og:url" content="https://www.kostsenandika-demo.example/pages/tipe-kamar.html">
  <meta property="og:image" content="https://www.kostsenandika-demo.example/assets/images/kamar-deluxe.jpg">
  <meta property="og:locale" content="id_ID">
  <meta property="og:locale:alternate" content="en_US">
  <meta name="twitter:card" content="summary_large_image">
  <meta name="twitter:title" content="Tipe Kamar | Kost Senandika">
  <meta name="twitter:description" content="Saring pilihan kamar kos sesuai ukuran, kapasitas, dan estimasi tarif.">
  <meta name="twitter:image" content="https://www.kostsenandika-demo.example/assets/images/kamar-deluxe.jpg">
```
- **Kode HTML pengganti lengkap**:
```html
  <title>Tipe Kamar | Kost Senandika Bandung — Deluxe, Superior &amp; Standar</title>
  <meta name="description" content="Bandingkan tipe kamar Kost Senandika Bandung berdasarkan luas ruang, kamar mandi dalam, kapasitas penghuni, dan tarif bulanan atau tahunan.">
  <link rel="canonical" href="https://www.kostsenandika.id/pages/tipe-kamar.html">
  <meta name="robots" content="index, follow">
  <meta property="og:title" content="Tipe Kamar | Kost Senandika Bandung">
  <meta property="og:description" content="Katalog tipe kamar Deluxe, Superior, Standar, dan Suite dengan kamar mandi dalam.">
  <meta property="og:type" content="website">
  <meta property="og:url" content="https://www.kostsenandika.id/pages/tipe-kamar.html">
  <meta property="og:image" content="https://www.kostsenandika.id/assets/images/kamar-deluxe.jpg">
  <meta property="og:locale" content="id_ID">
  <meta property="og:locale:alternate" content="en_US">
  <meta name="twitter:card" content="summary_large_image">
  <meta name="twitter:title" content="Tipe Kamar | Kost Senandika Bandung">
  <meta name="twitter:description" content="Saring pilihan kamar kos sesuai ukuran, kapasitas, dan tarif resmi.">
  <meta name="twitter:image" content="https://www.kostsenandika.id/assets/images/kamar-deluxe.jpg">
```
- **Boleh diubah**: Deskripsi, judul, dan domain resmi.
- **Tidak boleh diubah**: Path `/pages/tipe-kamar.html`, atribut OG/Twitter, dan link CSS.
- **Langkah pemeriksaan**: Verifikasi tab browser menampilkan judul baru dan tidak ada kata `contoh` pada meta description.

---

### 3.5 `pages/detail-kamar.html` — Meta SEO & Open Graph

- **Lokasi file**: `KOST_SENANDIKA_WEBSITE/pages/detail-kamar.html`
- **Kata kunci `Ctrl+F`**: `Detail Kamar | Kost Senandika`
- **Posisi pemasangan**: Di dalam `<head>`, tepat sebelum `<link rel="icon" type="image/svg+xml" href="../favicon.svg">`.
- **Kode HTML asli yang harus ditemukan**:
```html
  <title>Detail Kamar | Kost Senandika — Spesifikasi &amp; Estimasi Sewa</title>
  <meta name="description" content="Lihat detail foto kamar, fasilitas dalam kamar, ukuran, deposit, estimasi sewa bulanan atau tahunan, dan formulir simulasi survei Kost Senandika.">
  <link rel="canonical" href="https://www.kostsenandika-demo.example/pages/detail-kamar.html">
  <meta name="robots" content="index, follow">
  <meta property="og:title" content="Detail Kamar | Kost Senandika">
  <meta property="og:description" content="Spesifikasi kamar, estimasi biaya awal, dan simulasi jadwal survei Kost Senandika.">
  <meta property="og:type" content="website">
  <meta property="og:url" content="https://www.kostsenandika-demo.example/pages/detail-kamar.html">
  <meta property="og:image" content="https://www.kostsenandika-demo.example/assets/images/kamar-standar.jpg">
  <meta property="og:locale" content="id_ID">
  <meta property="og:locale:alternate" content="en_US">
  <meta name="twitter:card" content="summary_large_image">
  <meta name="twitter:title" content="Detail Kamar | Kost Senandika">
  <meta name="twitter:description" content="Tinjau detail ruangan, fasilitas dalam kamar, dan hitung estimasi sewa.">
  <meta name="twitter:image" content="https://www.kostsenandika-demo.example/assets/images/kamar-standar.jpg">
```
- **Kode HTML pengganti lengkap**:
```html
  <title>Detail Kamar | Kost Senandika Bandung — Spesifikasi &amp; Jadwal Survei</title>
  <meta name="description" content="Lihat foto kamar, fasilitas dalam kamar, ukuran m², deposit, estimasi sewa bulanan atau tahunan, dan ajukan jadwal survei Kost Senandika.">
  <link rel="canonical" href="https://www.kostsenandika.id/pages/detail-kamar.html">
  <meta name="robots" content="index, follow">
  <meta property="og:title" content="Detail Kamar | Kost Senandika Bandung">
  <meta property="og:description" content="Spesifikasi lengkap kamar, estimasi biaya awal, dan jadwal survei lokasi.">
  <meta property="og:type" content="website">
  <meta property="og:url" content="https://www.kostsenandika.id/pages/detail-kamar.html">
  <meta property="og:image" content="https://www.kostsenandika.id/assets/images/kamar-standar.jpg">
  <meta property="og:locale" content="id_ID">
  <meta property="og:locale:alternate" content="en_US">
  <meta name="twitter:card" content="summary_large_image">
  <meta name="twitter:title" content="Detail Kamar | Kost Senandika Bandung">
  <meta name="twitter:description" content="Tinjau detail ruangan, fasilitas dalam kamar, dan hitung estimasi sewa.">
  <meta name="twitter:image" content="https://www.kostsenandika.id/assets/images/kamar-standar.jpg">
```
- **Boleh diubah**: Teks judul, deskripsi, URL domain, dan gambar preview bila ingin memakai foto unit unggulan.
- **Tidak boleh diubah**: Path `/pages/detail-kamar.html` serta seluruh atribut `meta`/`link`.
- **Langkah pemeriksaan**: Pastikan switcher tipe kamar (`?id=deluxe-balkon`) tetap bekerja dan gambar OG dapat diakses via URL publik setelah upload.

---

### 3.6 `pages/fasilitas.html` — Meta SEO & Open Graph

- **Lokasi file**: `KOST_SENANDIKA_WEBSITE/pages/fasilitas.html`
- **Kata kunci `Ctrl+F`**: `Fasilitas Bersama | Kost Senandika`
- **Posisi pemasangan**: Di dalam `<head>`, tepat sebelum `<link rel="icon" type="image/svg+xml" href="../favicon.svg">`.
- **Kode HTML asli yang harus ditemukan**:
```html
  <title>Fasilitas Bersama | Kost Senandika — Dapur, Parkir &amp; Area Komunal</title>
  <meta name="description" content="Fasilitas bersama Kost Senandika meliputi dapur komunal, ruang makan, area laundry, Wi-Fi fiber optik, parkir terbatas, teras hijau, dan keamanan dasar.">
  <link rel="canonical" href="https://www.kostsenandika-demo.example/pages/fasilitas.html">
  <meta name="robots" content="index, follow">
  <meta property="og:title" content="Fasilitas Bersama | Kost Senandika">
  <meta property="og:description" content="Ruang komunal fungsional dan bersih penunjang aktivitas harian penghuni Kost Senandika.">
  <meta property="og:type" content="website">
  <meta property="og:url" content="https://www.kostsenandika-demo.example/pages/fasilitas.html">
  <meta property="og:image" content="https://www.kostsenandika-demo.example/assets/images/dapur-bersama.jpg">
  <meta property="og:locale" content="id_ID">
  <meta property="og:locale:alternate" content="en_US">
  <meta name="twitter:card" content="summary_large_image">
  <meta name="twitter:title" content="Fasilitas Bersama | Kost Senandika">
  <meta name="twitter:description" content="Dapur bersama, laundry, Wi-Fi, teras komunal, dan parkir terbatas.">
  <meta name="twitter:image" content="https://www.kostsenandika-demo.example/assets/images/dapur-bersama.jpg">
```
- **Kode HTML pengganti lengkap**:
```html
  <title>Fasilitas Bersama | Kost Senandika Bandung — Dapur, Wi-Fi &amp; Parkir</title>
  <meta name="description" content="Fasilitas bersama aktual di Kost Senandika Bandung: dapur komunal, laundry, Wi-Fi fiber optik, teras hijau, parkir terbatas, dan keamanan dasar.">
  <link rel="canonical" href="https://www.kostsenandika.id/pages/fasilitas.html">
  <meta name="robots" content="index, follow">
  <meta property="og:title" content="Fasilitas Bersama | Kost Senandika Bandung">
  <meta property="og:description" content="Ruang komunal fungsional dan bersih penunjang aktivitas harian penghuni.">
  <meta property="og:type" content="website">
  <meta property="og:url" content="https://www.kostsenandika.id/pages/fasilitas.html">
  <meta property="og:image" content="https://www.kostsenandika.id/assets/images/dapur-bersama.jpg">
  <meta property="og:locale" content="id_ID">
  <meta property="og:locale:alternate" content="en_US">
  <meta name="twitter:card" content="summary_large_image">
  <meta name="twitter:title" content="Fasilitas Bersama | Kost Senandika Bandung">
  <meta name="twitter:description" content="Dapur bersama, laundry, Wi-Fi, teras komunal, dan parkir terbatas.">
  <meta name="twitter:image" content="https://www.kostsenandika.id/assets/images/dapur-bersama.jpg">
```
- **Boleh diubah**: Judul, deskripsi (sesuaikan dengan fasilitas aktual di lokasi), dan domain.
- **Tidak boleh diubah**: Path `/pages/fasilitas.html` dan struktur tag meta.
- **Langkah pemeriksaan**: Pastikan fasilitas yang tertera di meta description sama dengan yang benar-benar tersedia di bangunan.

---

### 3.7 `pages/harga.html` — Meta SEO & Google Maps Embed

- **Lokasi file**: `KOST_SENANDIKA_WEBSITE/pages/harga.html`
- **Kata kunci `Ctrl+F` (SEO)**: `Harga &amp; Periode Sewa | Kost Senandika`
- **Kode HTML asli yang harus ditemukan (SEO)**:
```html
  <title>Harga &amp; Periode Sewa | Kost Senandika — Tarif, FAQ &amp; Kontak</title>
  <meta name="description" content="Daftar contoh tarif bulanan dan tahunan Kost Senandika, ketentuan deposit, biaya tambahan, pertanyaan umum (FAQ), peta lokasi, dan formulir kontak demo.">
  <link rel="canonical" href="https://www.kostsenandika-demo.example/pages/harga.html">
  <meta name="robots" content="index, follow">
  <meta property="og:title" content="Harga &amp; Periode Sewa | Kost Senandika">
  <meta property="og:description" content="Rincian contoh tarif sewa, ketentuan pembayaran, FAQ, lokasi Google Maps, dan kontak pengelola.">
  <meta property="og:type" content="website">
  <meta property="og:url" content="https://www.kostsenandika-demo.example/pages/harga.html">
  <meta property="og:image" content="https://www.kostsenandika-demo.example/assets/images/facade-hero.jpg">
  <meta property="og:locale" content="id_ID">
  <meta property="og:locale:alternate" content="en_US">
  <meta name="twitter:card" content="summary_large_image">
  <meta name="twitter:title" content="Harga &amp; Periode Sewa | Kost Senandika">
  <meta name="twitter:description" content="Tarif bulanan/tahunan, deposit, FAQ, dan kontak resmi Kost Senandika.">
  <meta name="twitter:image" content="https://www.kostsenandika-demo.example/assets/images/facade-hero.jpg">
```
- **Kode HTML pengganti lengkap (SEO)**:
```html
  <title>Harga &amp; Periode Sewa | Kost Senandika Bandung — Tarif, FAQ &amp; Kontak</title>
  <meta name="description" content="Daftar tarif bulanan dan tahunan Kost Senandika Bandung, ketentuan deposit, biaya tambahan, FAQ, peta lokasi resmi, dan kontak pengelola.">
  <link rel="canonical" href="https://www.kostsenandika.id/pages/harga.html">
  <meta name="robots" content="index, follow">
  <meta property="og:title" content="Harga &amp; Periode Sewa | Kost Senandika Bandung">
  <meta property="og:description" content="Rincian tarif sewa, ketentuan pembayaran, FAQ, lokasi Google Maps, dan kontak pengelola.">
  <meta property="og:type" content="website">
  <meta property="og:url" content="https://www.kostsenandika.id/pages/harga.html">
  <meta property="og:image" content="https://www.kostsenandika.id/assets/images/facade-hero.jpg">
  <meta property="og:locale" content="id_ID">
  <meta property="og:locale:alternate" content="en_US">
  <meta name="twitter:card" content="summary_large_image">
  <meta name="twitter:title" content="Harga &amp; Periode Sewa | Kost Senandika Bandung">
  <meta name="twitter:description" content="Tarif bulanan/tahunan, deposit, FAQ, dan kontak resmi Kost Senandika.">
  <meta name="twitter:image" content="https://www.kostsenandika.id/assets/images/facade-hero.jpg">
```
- **Kata kunci `Ctrl+F` (Google Maps)**: `GOOGLE_MAPS_EMBED_DEMO`
- **Kode HTML asli yang harus ditemukan (Maps)**:
```html
              <!-- GOOGLE_MAPS_EMBED_DEMO: Ganti URL src dengan embed lokasi resmi Kost Senandika -->
              <iframe title="Peta Lokasi Contoh Kost Senandika Bandung" src="https://www.google.com/maps?q=-6.89148,107.610659&amp;z=15&amp;output=embed" loading="lazy" referrerpolicy="no-referrer-when-downgrade"></iframe>
```
- **Kode HTML pengganti (Maps)**: Ganti koordinat atau tempel URL `src` dari menu Google Maps → **Bagikan** → **Sematkan peta**.
```html
              <iframe title="Peta Lokasi Resmi Kost Senandika Bandung" src="https://www.google.com/maps/embed?pb=GANTI_DENGAN_KODE_EMBED_RESMI" loading="lazy" referrerpolicy="no-referrer-when-downgrade"></iframe>
```
- **Boleh diubah**: `title` dan `src` iframe, serta `href` pada tombol **Buka di Google Maps**.
- **Tidak boleh diubah**: Atribut `loading="lazy"`, `referrerpolicy="no-referrer-when-downgrade"`, dan div pembungkus `<div class="map-frame">`.
- **Langkah pemeriksaan**: Refresh `pages/harga.html`, pastikan pin peta mengarah tepat ke lokasi bangunan Kost Senandika.

---

### 3.8 Alt Text Dinamis (`assets/js/translations.js`) & File Root SEO

- Untuk teks `alt` kartu kamar yang dirender dinamis oleh JavaScript, buka `assets/js/translations.js`, cari `alt:` di dalam `window.KS_ROOMS`, lalu sesuaikan kalimat bahasa `id` dan `en` dengan foto aktual masing-masing tipe kamar.
- Untuk `sitemap.xml` dan `robots.txt`, cari `https://www.kostsenandika-demo.example` (`Ctrl+F`) dan ganti seluruhnya dengan domain resmi (`https://www.kostsenandika.id`).
- Untuk `favicon.svg`, ganti langsung dengan logo/monogram resmi (gunakan rasio 1:1) tanpa mengubah nama file `favicon.svg`.
