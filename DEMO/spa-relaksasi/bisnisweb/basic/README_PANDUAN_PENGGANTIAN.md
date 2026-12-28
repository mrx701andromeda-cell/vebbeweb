# Panduan Penggantian Data, Foto & SEO — Ruang Hening (D048)

Panduan ini mengikuti **struktur folder sebenarnya** pada `RUANG_HENING_WEBSITE/`. Seluruh potongan `KODE SAAT INI` disalin persis dari file final agar bisa dicari (`Ctrl+F`) dan diganti langsung dengan aman.

## 1. Status Data Contoh

| Bagian | File Lokasi | Status |
|---|---|---|
| Nomor WhatsApp, Email, Alamat, Domain | `assets/js/translations.js` | WAJIB DIGANTI (data contoh `6281200000048`) |
| Data Treatment, Paket & Profil Terapis | `assets/js/translations.js` | WAJIB DIGANTI (data contoh) |
| 6 Foto Interior & Ritual Spa | `assets/images/` | OPSIONAL / GANTI FOTO ASLI (2 slot opsional tersisa dari batas 8) |
| Meta SEO, Canonical, OG, Twitter (6 Halaman) | `index.html` & `pages/*.html` | WAJIB DIGANTI (domain contoh `ruanghening-demo.example`) |
| Data Terstruktur JSON-LD (`DaySpa`) | `index.html` | WAJIB DIGANTI (tanpa rating palsu) |
| Google Maps Embed | `pages/paket.html` | WAJIB DIGANTI (koordinat contoh Kemang) |
| Formulir Reservasi Demo | `pages/detail-treatment.html` | BUTUH PIHAK KETIGA / BACKEND jika ingin pengiriman otomatis |

## 2. Penggantian Foto (`assets/images/`)

Gunakan **nama file yang sama persis** agar seluruh referensi HTML dan `translations.js` tetap terhubung.

| Nama File | Penggunaan | Rasio Disarankan |
|---|---|---|
| `hero-sanctuary.jpg` | Hero Beranda | 16:9 (min. 1440×810 px) |
| `ruang-massage.jpg` | Treatment Pijat & Galeri | 4:3 (min. 960×720 px) |
| `body-ritual.jpg` | Batu Basal, Lulur Rempah & Detail | 4:3 (min. 960×720 px) |
| `ruang-facial.jpg` | Facial Botani & Galeri | 4:3 (min. 960×720 px) |
| `couple-bath.jpg` | Ritual Berendam, Paket Couple & Galeri | 4:3 (min. 960×720 px) |
| `tea-lounge.jpg` | Tentang Spa, Jeda Sore & Galeri | 4:3 (min. 960×720 px) |

---

## 3. Panduan Penggantian SEO Eksak per Halaman

### 3.1 `index.html` — Title, Meta Description, Canonical, OG & Twitter Card

- **Lokasi file**: `RUANG_HENING_WEBSITE/index.html`
- **Kata kunci `Ctrl+F`**: `Ruang Hening | Spa &amp; Relaksasi Privat Bernuansa Alam`
- **Posisi pemasangan**: Di dalam `<head>...</head>`, sebelum `<link rel="icon"`.
- **KODE SAAT INI**:
```html
  <title>Ruang Hening | Spa &amp; Relaksasi Privat Bernuansa Alam</title>
  <meta name="description" content="Ruang Hening adalah spa dan ruang relaksasi modern dengan pijat aromaterapi, body treatment rempah, facial botani, dan paket suite pasangan.">
  <link rel="canonical" href="https://www.ruanghening-demo.example/">
  <meta name="robots" content="index, follow">
  <meta property="og:title" content="Ruang Hening | Spa &amp; Relaksasi Privat">
  <meta property="og:description" content="Hening sejenak, pulihkan irama tubuh Anda dengan ritual pijat, lulur rempah, dan suite berendam batu kapur.">
  <meta property="og:type" content="website">
  <meta property="og:url" content="https://www.ruanghening-demo.example/">
  <meta property="og:image" content="https://www.ruanghening-demo.example/assets/images/hero-sanctuary.jpg">
  <meta property="og:locale" content="id_ID">
  <meta property="og:locale:alternate" content="en_US">
  <meta name="twitter:card" content="summary_large_image">
  <meta name="twitter:title" content="Ruang Hening | Spa &amp; Relaksasi Privat">
  <meta name="twitter:description" content="Spa modern berpalet hutan dalam, batu kapur, dan tembaga lembut.">
  <meta name="twitter:image" content="https://www.ruanghening-demo.example/assets/images/hero-sanctuary.jpg">
```
- **KODE PENGGANTI**:
```html
  <title>Ruang Hening | Spa &amp; Relaksasi Privat di GANTI_KOTA</title>
  <meta name="description" content="GANTI_DENGAN_DESKRIPSI_RESMI_SPA_MAKSIMAL_155_KARAKTER">
  <link rel="canonical" href="https://GANTI_DOMAIN_FINAL/">
  <meta name="robots" content="index, follow">
  <meta property="og:title" content="Ruang Hening | Spa &amp; Relaksasi Privat">
  <meta property="og:description" content="GANTI_DENGAN_DESKRIPSI_SOSIAL_RUANG_HENING">
  <meta property="og:type" content="website">
  <meta property="og:url" content="https://GANTI_DOMAIN_FINAL/">
  <meta property="og:image" content="https://GANTI_DOMAIN_FINAL/assets/images/hero-sanctuary.jpg">
  <meta property="og:locale" content="id_ID">
  <meta property="og:locale:alternate" content="en_US">
  <meta name="twitter:card" content="summary_large_image">
  <meta name="twitter:title" content="Ruang Hening | Spa &amp; Relaksasi Privat">
  <meta name="twitter:description" content="GANTI_DENGAN_DESKRIPSI_SINGKAT_RUANG_HENING">
  <meta name="twitter:image" content="https://GANTI_DOMAIN_FINAL/assets/images/hero-sanctuary.jpg">
```
- **Yang boleh diubah**: Teks `title`, nilai `content` deskripsi, dan domain final.
- **Tidak boleh diubah**: Nama atribut tag, `og:type="website"`, `twitter:card="summary_large_image"`, dan `robots`.
- **Pemeriksaan**: Buka **View Page Source** di `index.html`, pastikan `ruanghening-demo.example` sudah tidak muncul.

---

### 3.2 `index.html` — Data Terstruktur JSON-LD (`DaySpa`)

- **Lokasi file**: `RUANG_HENING_WEBSITE/index.html`
- **Kata kunci `Ctrl+F`**: `"@type": "DaySpa"`
- **Posisi pemasangan**: Di dalam `<head>`, tepat setelah `<link rel="stylesheet" href="assets/css/style.css">`.
- **KODE SAAT INI**:
```html
  <script type="application/ld+json">
  {
    "@context": "https://schema.org",
    "@type": "DaySpa",
    "name": "Ruang Hening",
    "description": "Spa dan ruang relaksasi modern dengan layanan pijat aromaterapi, lulur rempah, facial botani, dan ritual suite privat (data contoh).",
    "url": "https://www.ruanghening-demo.example/",
    "image": "https://www.ruanghening-demo.example/assets/images/hero-sanctuary.jpg",
    "telephone": "+6281200000048",
    "priceRange": "Rp 295.000 - Rp 1.450.000 (contoh)",
    "address": {
      "@type": "PostalAddress",
      "streetAddress": "Jl. Hening Raya No. 28 (Alamat Contoh)",
      "addressLocality": "Jakarta Selatan",
      "addressRegion": "DKI Jakarta",
      "postalCode": "12730",
      "addressCountry": "ID"
    }
  }
  </script>
```
- **KODE PENGGANTI**:
```html
  <script type="application/ld+json">
  {
    "@context": "https://schema.org",
    "@type": "DaySpa",
    "name": "Ruang Hening",
    "description": "GANTI_DENGAN_DESKRIPSI_LAYANAN_RESMI",
    "url": "https://GANTI_DOMAIN_FINAL/",
    "image": "https://GANTI_DOMAIN_FINAL/assets/images/hero-sanctuary.jpg",
    "telephone": "+628XXXXXXXXXX",
    "priceRange": "Rp XXX.XXX - Rp X.XXX.XXX",
    "address": {
      "@type": "PostalAddress",
      "streetAddress": "GANTI_DENGAN_ALAMAT_RESMI",
      "addressLocality": "GANTI_KOTA",
      "addressRegion": "GANTI_PROVINSI",
      "postalCode": "GANTI_KODEPOS",
      "addressCountry": "ID"
    }
  }
  </script>
```
- **Yang boleh diubah**: Seluruh nilai string data bisnis.
- **Tidak boleh diubah**: `"@context"`, `"@type": "DaySpa"`, tanda kutip ganda, dan koma JSON. Jangan menambahkan rating/ulasan fiktif.
- **Pemeriksaan**: Uji halaman publik dengan **Google Rich Results Test**.

---

### 3.3 `pages/tentang.html` — Meta SEO & Open Graph

- **Lokasi file**: `RUANG_HENING_WEBSITE/pages/tentang.html`
- **Kata kunci `Ctrl+F`**: `Tentang Spa | Ruang Hening`
- **KODE SAAT INI**:
```html
  <title>Tentang Spa | Ruang Hening — Filosofi &amp; Konsep Wellness</title>
  <meta name="description" content="Kenali konsep wellness, filosofi ketenangan, pemilihan bahan botani lokal, dan suasana ruang privat di Ruang Hening.">
  <link rel="canonical" href="https://www.ruanghening-demo.example/pages/tentang.html">
  <meta name="robots" content="index, follow">
  <meta property="og:title" content="Tentang Spa | Ruang Hening">
  <meta property="og:description" content="Filosofi ketenangan dan material alami yang menenangkan indra di Ruang Hening.">
  <meta property="og:type" content="website">
  <meta property="og:url" content="https://www.ruanghening-demo.example/pages/tentang.html">
  <meta property="og:image" content="https://www.ruanghening-demo.example/assets/images/tea-lounge.jpg">
  <meta property="og:locale" content="id_ID">
  <meta property="og:locale:alternate" content="en_US">
  <meta name="twitter:card" content="summary_large_image">
  <meta name="twitter:title" content="Tentang Spa | Ruang Hening">
  <meta name="twitter:description" content="Konsep wellness dan bahan botani lokal terkurasi Ruang Hening.">
  <meta name="twitter:image" content="https://www.ruanghening-demo.example/assets/images/tea-lounge.jpg">
```
- **KODE PENGGANTI**:
```html
  <title>Tentang Spa | Ruang Hening — Filosofi &amp; Konsep Wellness</title>
  <meta name="description" content="GANTI_DENGAN_DESKRIPSI_FILOSOFI_DAN_PROFIL_SPA">
  <link rel="canonical" href="https://GANTI_DOMAIN_FINAL/pages/tentang.html">
  <meta name="robots" content="index, follow">
  <meta property="og:title" content="Tentang Spa | Ruang Hening">
  <meta property="og:description" content="GANTI_DENGAN_DESKRIPSI_SOSIAL_HALAMAN_TENTANG">
  <meta property="og:type" content="website">
  <meta property="og:url" content="https://GANTI_DOMAIN_FINAL/pages/tentang.html">
  <meta property="og:image" content="https://GANTI_DOMAIN_FINAL/assets/images/tea-lounge.jpg">
  <meta property="og:locale" content="id_ID">
  <meta property="og:locale:alternate" content="en_US">
  <meta name="twitter:card" content="summary_large_image">
  <meta name="twitter:title" content="Tentang Spa | Ruang Hening">
  <meta name="twitter:description" content="GANTI_DENGAN_DESKRIPSI_SINGKAT_TENTANG">
  <meta name="twitter:image" content="https://GANTI_DOMAIN_FINAL/assets/images/tea-lounge.jpg">
```
- **Yang boleh/tidak boleh diubah**: Ubah teks deskripsi dan domain; jangan ubah path `/pages/tentang.html`.
- **Pemeriksaan**: Pastikan canonical mengarah tepat ke URL halaman tentang final.

---

### 3.4 `pages/treatment.html` — Meta SEO & Open Graph

- **Lokasi file**: `RUANG_HENING_WEBSITE/pages/treatment.html`
- **Kata kunci `Ctrl+F`**: `Daftar Treatment | Ruang Hening`
- **KODE SAAT INI**:
```html
  <title>Daftar Treatment | Ruang Hening — Massage, Body, Facial &amp; Ritual</title>
  <meta name="description" content="Jelajahi katalog lengkap treatment Ruang Hening: pijat aromaterapi, batu basal hangat, lulur rempah, facial botani, dan ritual berendam bunga.">
  <link rel="canonical" href="https://www.ruanghening-demo.example/pages/treatment.html">
  <meta name="robots" content="index, follow">
  <meta property="og:title" content="Daftar Treatment | Ruang Hening">
  <meta property="og:description" content="Menu perawatan tubuh, wajah, massage, dan ritual relaksasi di Ruang Hening.">
  <meta property="og:type" content="website">
  <meta property="og:url" content="https://www.ruanghening-demo.example/pages/treatment.html">
  <meta property="og:image" content="https://www.ruanghening-demo.example/assets/images/ruang-massage.jpg">
  <meta property="og:locale" content="id_ID">
  <meta property="og:locale:alternate" content="en_US">
  <meta name="twitter:card" content="summary_large_image">
  <meta name="twitter:title" content="Daftar Treatment | Ruang Hening">
  <meta name="twitter:description" content="Saring kategori perawatan spa sesuai durasi dan kebutuhan Anda.">
  <meta name="twitter:image" content="https://www.ruanghening-demo.example/assets/images/ruang-massage.jpg">
```
- **KODE PENGGANTI**:
```html
  <title>Daftar Treatment | Ruang Hening — Menu Layanan Spa</title>
  <meta name="description" content="GANTI_DENGAN_DESKRIPSI_MENU_TREATMENT_AKTUAL">
  <link rel="canonical" href="https://GANTI_DOMAIN_FINAL/pages/treatment.html">
  <meta name="robots" content="index, follow">
  <meta property="og:title" content="Daftar Treatment | Ruang Hening">
  <meta property="og:description" content="GANTI_DENGAN_RINGKASAN_MENU_TREATMENT">
  <meta property="og:type" content="website">
  <meta property="og:url" content="https://GANTI_DOMAIN_FINAL/pages/treatment.html">
  <meta property="og:image" content="https://GANTI_DOMAIN_FINAL/assets/images/ruang-massage.jpg">
  <meta property="og:locale" content="id_ID">
  <meta property="og:locale:alternate" content="en_US">
  <meta name="twitter:card" content="summary_large_image">
  <meta name="twitter:title" content="Daftar Treatment | Ruang Hening">
  <meta name="twitter:description" content="GANTI_DENGAN_RINGKASAN_MENU_TREATMENT">
  <meta name="twitter:image" content="https://GANTI_DOMAIN_FINAL/assets/images/ruang-massage.jpg">
```
- **Pemeriksaan**: Cek judul tab dan pastikan filter kategori horizontal tetap bekerja.

---

### 3.5 `pages/detail-treatment.html` — Meta SEO & Open Graph

- **Lokasi file**: `RUANG_HENING_WEBSITE/pages/detail-treatment.html`
- **Kata kunci `Ctrl+F`**: `Detail Treatment | Ruang Hening`
- **KODE SAAT INI**:
```html
  <title>Detail Treatment | Ruang Hening — Manfaat, Tahapan &amp; Tarif</title>
  <meta name="description" content="Lihat rincian manfaat, durasi, area tubuh, langkah perawatan, tarif contoh, dan formulir simulasi reservasi spa Ruang Hening.">
  <link rel="canonical" href="https://www.ruanghening-demo.example/pages/detail-treatment.html">
  <meta name="robots" content="index, follow">
  <meta property="og:title" content="Detail Treatment | Ruang Hening">
  <meta property="og:description" content="Tahapan perawatan lengkap, durasi, dan simulasi jadwal reservasi Ruang Hening.">
  <meta property="og:type" content="website">
  <meta property="og:url" content="https://www.ruanghening-demo.example/pages/detail-treatment.html">
  <meta property="og:image" content="https://www.ruanghening-demo.example/assets/images/body-ritual.jpg">
  <meta property="og:locale" content="id_ID">
  <meta property="og:locale:alternate" content="en_US">
  <meta name="twitter:card" content="summary_large_image">
  <meta name="twitter:title" content="Detail Treatment | Ruang Hening">
  <meta name="twitter:description" content="Rincian durasi, manfaat relaksasi, dan alur tiap layanan spa.">
  <meta name="twitter:image" content="https://www.ruanghening-demo.example/assets/images/body-ritual.jpg">
```
- **KODE PENGGANTI**:
```html
  <title>Detail Treatment | Ruang Hening — Manfaat &amp; Tahapan</title>
  <meta name="description" content="GANTI_DENGAN_DESKRIPSI_DETAIL_LAYANAN_DAN_TARIF">
  <link rel="canonical" href="https://GANTI_DOMAIN_FINAL/pages/detail-treatment.html">
  <meta name="robots" content="index, follow">
  <meta property="og:title" content="Detail Treatment | Ruang Hening">
  <meta property="og:description" content="GANTI_DENGAN_RINGKASAN_DETAIL_LAYANAN">
  <meta property="og:type" content="website">
  <meta property="og:url" content="https://GANTI_DOMAIN_FINAL/pages/detail-treatment.html">
  <meta property="og:image" content="https://GANTI_DOMAIN_FINAL/assets/images/body-ritual.jpg">
  <meta property="og:locale" content="id_ID">
  <meta property="og:locale:alternate" content="en_US">
  <meta name="twitter:card" content="summary_large_image">
  <meta name="twitter:title" content="Detail Treatment | Ruang Hening">
  <meta name="twitter:description" content="GANTI_DENGAN_RINGKASAN_DETAIL_LAYANAN">
  <meta name="twitter:image" content="https://GANTI_DOMAIN_FINAL/assets/images/body-ritual.jpg">
```
- **Pemeriksaan**: Uji pembukaan `pages/detail-treatment.html?id=ritual-berendam-bunga` dan pastikan View Source bersih dari domain demo.

---

### 3.6 `pages/paket.html` — Meta SEO & Google Maps Embed

- **Lokasi file**: `RUANG_HENING_WEBSITE/pages/paket.html`
- **Kata kunci `Ctrl+F` (SEO)**: `Paket Perawatan | Ruang Hening`
- **KODE SAAT INI (SEO)**:
```html
  <title>Paket Perawatan | Ruang Hening — Couple, Relaxation &amp; Signature</title>
  <meta name="description" content="Pilihan paket spa Ruang Hening: paket solo relaxation, signature ritual 180 menit, paket pasangan couple suite, FAQ, dan peta lokasi contoh.">
  <link rel="canonical" href="https://www.ruanghening-demo.example/pages/paket.html">
  <meta name="robots" content="index, follow">
  <meta property="og:title" content="Paket Perawatan | Ruang Hening">
  <meta property="og:description" content="Rangkaian paket spa lengkap durasi panjang untuk sendiri maupun berdua.">
  <meta property="og:type" content="website">
  <meta property="og:url" content="https://www.ruanghening-demo.example/pages/paket.html">
  <meta property="og:image" content="https://www.ruanghening-demo.example/assets/images/couple-bath.jpg">
  <meta property="og:locale" content="id_ID">
  <meta property="og:locale:alternate" content="en_US">
  <meta name="twitter:card" content="summary_large_image">
  <meta name="twitter:title" content="Paket Perawatan | Ruang Hening">
  <meta name="twitter:description" content="Paket couple, relaxation, dan signature lengkap di Ruang Hening.">
  <meta name="twitter:image" content="https://www.ruanghening-demo.example/assets/images/couple-bath.jpg">
```
- **KODE PENGGANTI (SEO)**:
```html
  <title>Paket Perawatan | Ruang Hening — Couple, Relaxation &amp; Signature</title>
  <meta name="description" content="GANTI_DENGAN_DESKRIPSI_PAKET_SPA_RESMI">
  <link rel="canonical" href="https://GANTI_DOMAIN_FINAL/pages/paket.html">
  <meta name="robots" content="index, follow">
  <meta property="og:title" content="Paket Perawatan | Ruang Hening">
  <meta property="og:description" content="GANTI_DENGAN_DESKRIPSI_PAKET_SOSIAL">
  <meta property="og:type" content="website">
  <meta property="og:url" content="https://GANTI_DOMAIN_FINAL/pages/paket.html">
  <meta property="og:image" content="https://GANTI_DOMAIN_FINAL/assets/images/couple-bath.jpg">
  <meta property="og:locale" content="id_ID">
  <meta property="og:locale:alternate" content="en_US">
  <meta name="twitter:card" content="summary_large_image">
  <meta name="twitter:title" content="Paket Perawatan | Ruang Hening">
  <meta name="twitter:description" content="GANTI_DENGAN_DESKRIPSI_PAKET_SOSIAL">
  <meta name="twitter:image" content="https://GANTI_DOMAIN_FINAL/assets/images/couple-bath.jpg">
```
- **Kata kunci `Ctrl+F` (Google Maps)**: `GOOGLE_MAPS_EMBED_DEMO`
- **KODE SAAT INI (Maps)**:
```html
              <!-- GOOGLE_MAPS_EMBED_DEMO: Ganti URL src dengan titik resmi Ruang Hening -->
              <iframe title="Peta Lokasi Contoh Ruang Hening Jakarta Selatan" src="https://www.google.com/maps?q=-6.260718,106.813301&amp;z=15&amp;output=embed" loading="lazy" referrerpolicy="no-referrer-when-downgrade"></iframe>
```
- **KODE PENGGANTI (Maps)**:
```html
              <iframe title="Peta Lokasi Resmi Ruang Hening" src="https://www.google.com/maps/embed?pb=GANTI_KODE_EMBED_RESMI" loading="lazy" referrerpolicy="no-referrer-when-downgrade"></iframe>
```
- **Pemeriksaan**: Refresh halaman `pages/paket.html#lokasi` dan pastikan pin peta mengarah ke lokasi resmi spa.

---

### 3.7 `pages/terapis.html` — Meta SEO & Open Graph

- **Lokasi file**: `RUANG_HENING_WEBSITE/pages/terapis.html`
- **Kata kunci `Ctrl+F`**: `Terapis &amp; Keahlian | Ruang Hening`
- **KODE SAAT INI**:
```html
  <title>Terapis &amp; Keahlian | Ruang Hening — Standar Layanan Spa</title>
  <meta name="description" content="Profil contoh tim terapis, spesialisasi perawatan, pelatihan internal, dan standar kebersihan serta privasi di Ruang Hening.">
  <link rel="canonical" href="https://www.ruanghening-demo.example/pages/terapis.html">
  <meta name="robots" content="index, follow">
  <meta property="og:title" content="Terapis &amp; Keahlian | Ruang Hening">
  <meta property="og:description" content="Standar kebersihan suite, etika privasi tamu, dan profil contoh tim terapis Ruang Hening.">
  <meta property="og:type" content="website">
  <meta property="og:url" content="https://www.ruanghening-demo.example/pages/terapis.html">
  <meta property="og:image" content="https://www.ruanghening-demo.example/assets/images/ruang-facial.jpg">
  <meta property="og:locale" content="id_ID">
  <meta property="og:locale:alternate" content="en_US">
  <meta name="twitter:card" content="summary_large_image">
  <meta name="twitter:title" content="Terapis &amp; Keahlian | Ruang Hening">
  <meta name="twitter:description" content="Tim terapis dan standar kenyamanan Ruang Hening.">
  <meta name="twitter:image" content="https://www.ruanghening-demo.example/assets/images/ruang-facial.jpg">
```
- **KODE PENGGANTI**:
```html
  <title>Terapis &amp; Keahlian | Ruang Hening — Standar Layanan</title>
  <meta name="description" content="GANTI_DENGAN_DESKRIPSI_TIM_TERAPIS_DAN_STANDAR_RESMI">
  <link rel="canonical" href="https://GANTI_DOMAIN_FINAL/pages/terapis.html">
  <meta name="robots" content="index, follow">
  <meta property="og:title" content="Terapis &amp; Keahlian | Ruang Hening">
  <meta property="og:description" content="GANTI_DENGAN_DESKRIPSI_SOSIAL_TIM_TERAPIS">
  <meta property="og:type" content="website">
  <meta property="og:url" content="https://GANTI_DOMAIN_FINAL/pages/terapis.html">
  <meta property="og:image" content="https://GANTI_DOMAIN_FINAL/assets/images/ruang-facial.jpg">
  <meta property="og:locale" content="id_ID">
  <meta property="og:locale:alternate" content="en_US">
  <meta name="twitter:card" content="summary_large_image">
  <meta name="twitter:title" content="Terapis &amp; Keahlian | Ruang Hening">
  <meta name="twitter:description" content="GANTI_DENGAN_DESKRIPSI_SINGKAT_TERAPIS">
  <meta name="twitter:image" content="https://GANTI_DOMAIN_FINAL/assets/images/ruang-facial.jpg">
```
- **Pemeriksaan**: Periksa nama terapis pada `assets/js/translations.js` (`window.RH_THERAPISTS`) dan pastikan sesuai personel sebenarnya.

---

### 3.8 Alt Text Dinamis, `sitemap.xml`, `robots.txt` & `favicon.svg`

- Buka `assets/js/translations.js` dan cari `alt:` di dalam `window.RH_TREATMENTS` untuk memperbarui deskripsi gambar kartu treatment dalam bahasa `id` dan `en`.
- Buka `sitemap.xml` dan `robots.txt`, lalu ganti seluruh `https://www.ruanghening-demo.example` dengan domain produksi.
- Ganti `favicon.svg` dengan logo resmi rasio 1:1 (tetap gunakan nama file `favicon.svg`).
