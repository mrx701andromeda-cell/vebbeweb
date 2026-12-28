# README PANDUAN PENGGANTIAN WEBSITE — KIRANA LODGING (D063)

Panduan praktis berbahasa Indonesia untuk mengganti data demo **Kirana Lodging** menjadi website resmi milik pelanggan sebelum dipublikasikan.

> **Catatan Konsistensi Batas Foto:** Pada spesifikasi sumber tercantum 16 foto di metadata/ringkasan dan 14 foto di bagian layanan. Sesuai aturan konservatif, paket ini menggunakan **tepat 14 foto unik hotel** di `assets/images/` (`01-hero-facade.jpg` s/d `14-meeting-room.jpg`) sehingga aman memenuhi kedua batas.

---

## Status Legenda
- **WAJIB DIGANTI** — data demo/placeholder yang harus diganti data pelanggan asli.
- **OPSIONAL** — dapat diubah bila pelanggan memiliki materi tambahan.
- **SUDAH DIKONFIGURASI** — struktur teknis sudah bekerja langsung di sisi frontend.
- **BUTUH PIHAK KETIGA** — memerlukan akun/layanan eksternal bila ingin diaktifkan penuh.
- **TIDAK DIGUNAKAN** — tidak termasuk dalam spesifikasi paket statis ini.

---

## 1. Identitas & Branding

| Item | Status | Data Disiapkan | Lokasi File Aktual | Cara Mengganti | Pemeriksaan |
| :--- | :--- | :--- | :--- | :--- | :--- |
| Nama Brand | WAJIB DIGANTI | Nama hotel resmi | Seluruh 10 HTML, `assets/js/translations.js`, `favicon.svg` | Cari `Kirana Lodging` (`Ctrl+F`) dan ganti dengan nama bisnis pelanggan | Pastikan tidak ada nama `Kirana Lodging` tersisa di title, header, footer, atau metadata |
| Logo & Monogram SVG | WAJIB DIGANTI | Logo SVG / PNG transparan | `favicon.svg` dan blok `<svg class="brand-mark">` di semua 10 HTML | Ganti file `favicon.svg` dan markup `<svg class="brand-mark">` | Cek header desktop, mobile drawer, footer, dan tab browser |
| Palet Warna | OPSIONAL | Kode hex warna brand | `assets/css/style.css` (`:root`) | Ubah variabel `--bg`, `--bg-stone`, `--ink`, dan `--sienna` | Uji kontras teks di desktop dan HP |
| Tipografi | SUDAH DIKONFIGURASI | Font Google (`Italiana` + `Manrope`) | Tag `<link href="https://fonts.googleapis.com/...">` di semua 10 HTML & `assets/css/style.css` | Ganti URL font jika brand memakai font lain | Cek tampilan judul dan isi halaman |

---

## 2. Konfigurasi Global (WhatsApp, Kontak, Alamat, Domain)

**File aktual:** `assets/js/translations.js`  
**Cari dengan Ctrl+F:** `window.KIRANA_CONFIG`

**KODE SAAT INI:**
```javascript
window.KIRANA_CONFIG = {
  brandName: "Kirana Lodging",
  whatsappNumber: "6281234567890", // DATA DEMO — wajib diganti dengan nomor pelanggan
  phoneDisplay: "(022) 5550-0630", // DATA DEMO
  email: "reservasi@kiranalodging-demo.example", // DATA DEMO
  address: "Jl. Braga Selatan No. 63, Sumur Bandung, Kota Bandung, Jawa Barat 40111, Indonesia", // DATA DEMO
  domain: "https://kiranalodging-demo.example" // PLACEHOLDER DOMAIN
};
```

**KODE PENGGANTI:**
```javascript
window.KIRANA_CONFIG = {
  brandName: "GANTI_NAMA_HOTEL",
  whatsappNumber: "628XXXXXXXXXX",
  phoneDisplay: "(0XX) XXXX-XXXX",
  email: "reservasi@GANTI_DOMAIN.com",
  address: "GANTI_ALAMAT_LENGKAP_HOTEL",
  domain: "https://GANTI_DOMAIN.com"
};
```

> Selain `KIRANA_CONFIG`, ganti juga alamat, telepon, email, link sosial media, dan `iframe` Google Maps yang tertulis statis pada footer dan bagian Lokasi di `index.html` serta seluruh file `pages/*.html`.

---

## 3. Daftar 14 Aset Foto Aktual (`assets/images/`)

| File Aktual | Fungsi / Penempatan | Kategori Galeri | Rasio Disarankan | Status Lisensi |
| :--- | :--- | :--- | :--- | :--- |
| `01-hero-facade.jpg` | Hero `index.html`, OG Image, Galeri | Fasad & Lobi | 4:3 / 16:10 | Foto stok Unsplash (wajib tinjau lisensi / ganti foto asli hotel) |
| `02-lobby-reception.jpg` | `index.html`, `tentang.html`, `fasilitas.html`, Galeri | Fasad & Lobi | 4:3 | Foto stok Unsplash (wajib ganti foto asli) |
| `03-deluxe-king.jpg` | Kartu Deluxe King, `detail-kamar.html`, Galeri | Kamar & Suite | 16:11 | Foto stok Unsplash |
| `04-superior-twin.jpg` | Kartu Superior Twin, `detail-kamar.html`, Galeri | Kamar & Suite | 16:11 | Foto stok Unsplash |
| `05-executive-suite.jpg` | Kartu Executive Suite, `detail-kamar.html`, Galeri | Kamar & Suite | 16:11 | Foto stok Unsplash |
| `06-family-suite.jpg` | Kartu Retro Signature Suite, `tentang.html`, Galeri | Kamar & Suite | 16:11 | Foto stok Unsplash |
| `07-hotel-bathroom.jpg` | `index.html` (atelier offset), foto kamar mandi di `detail-kamar.html`, Galeri | Kamar & Suite | 4:3 | Foto stok Unsplash |
| `08-swimming-pool.jpg` | `index.html`, `fasilitas.html`, `pengalaman.html`, Galeri | Fasilitas | 4:3 | Foto stok Unsplash |
| `09-restaurant-dining.jpg` | `index.html`, `restoran.html`, Galeri | Restoran & Lounge | 4:3 | Foto stok Unsplash |
| `10-breakfast-spread.jpg` | `index.html`, `restoran.html`, Galeri | Restoran & Lounge | 4:3 | Foto stok Unsplash |
| `11-lounge-bar.jpg` | `index.html`, `restoran.html`, `pengalaman.html`, Galeri | Restoran & Lounge | 4:3 | Foto stok Unsplash |
| `12-spa-wellness.jpg` | `index.html`, `fasilitas.html`, `pengalaman.html`, Galeri | Fasilitas | 4:3 | Foto stok Unsplash |
| `13-fitness-gym.jpg` | `fasilitas.html`, Galeri | Fasilitas | 4:3 | Foto stok Unsplash |
| `14-meeting-room.jpg` | `fasilitas.html`, Galeri | Fasilitas | 4:3 | Foto stok Unsplash |

*Sumber stok foto demo:* Unsplash (`https://images.unsplash.com/photo-...`, diunduh lokal ke `assets/images/` agar tidak bergantung jaringan eksternal). ID foto sumber dicatat pada `README_TEKNIS.md`.

---

## 4. Data Khusus Kategori Hotel & Akomodasi

| Data Khusus | Status | Lokasi File Aktual | Cara Mengganti |
| :--- | :--- | :--- | :--- |
| Daftar Tipe Kamar, Luas, Kapasitas, Tempat Tidur, Tarif | WAJIB DIGANTI | `assets/js/translations.js` (`window.KIRANA_ROOMS`) + kartu di `index.html` & `pages/kamar.html` | Edit nilai `name`, `size`, `guests`, `bed`, `floor`, `view`, `rate`, `desc`, `amenities` (ID & EN) |
| Menu Restoran & Harga | WAJIB DIGANTI | `pages/restoran.html` | Edit teks di dalam `.menu-item` |
| Paket Menginap & Benefit | WAJIB DIGANTI | `assets/js/translations.js` (`pkg_*`) & `pages/paket.html` | Perbarui judul, tarif, dan daftar benefit ID/EN |
| Kode Promo & Ketentuan | WAJIB DIGANTI | `pages/penawaran.html` (`data-copy-code`) & `assets/js/translations.js` (`off_*`) | Ubah kode promo dan syarat berlaku |
| Testimoni Tamu | WAJIB DIGANTI | `index.html` & `assets/js/translations.js` (`testi_*`) | Ganti dengan ulasan nyata pelanggan (jangan gunakan testimoni fiktif saat rilis) |
| FAQ & Kebijakan Check-in/out | WAJIB DIGANTI | `pages/kamar.html`, `pages/penawaran.html`, `assets/js/translations.js` | Sesuaikan jam operasional dan aturan hotel |

---

## 5. Sistem Bilingual (Bahasa Indonesia & English)

- Bahasa default: **Bahasa Indonesia (`id`)**.
- Penyimpanan pilihan pengunjung: `localStorage` dengan kunci `kirana_lang`.
- File kamus terjemahan: `assets/js/translations.js` (`window.KIRANA_I18N.id` dan `window.KIRANA_I18N.en`).
- Mekanisme pergantian: sisi klien (`assets/js/main.js`) tanpa reload halaman.
- **Catatan SEO Bilingual:** Karena pergantian bahasa berlangsung di sisi klien pada URL yang sama, mesin pencari mengindeks versi default HTML (`id`). Jika pelanggan membutuhkan indeksasi terpisah ID dan EN oleh Google, diperlukan arsitektur folder URL terpisah (mis. `/en/`) di luar paket demo ini.

---

## 6. Analytics, Tracking & Fitur Belum Aktif

| Layanan | Status | Keterangan |
| :--- | :--- | :--- |
| Google Analytics 4 / Tag Manager / Meta Pixel | TIDAK DIGUNAKAN | Tidak dipasang agar tidak ada ID palsu. Jika diperlukan, tambahkan sebelum `</head>` di 10 halaman HTML dengan ID resmi pelanggan. |
| Pengiriman Formulir Otomatis (Backend/Email) | BUTUH PIHAK KETIGA | Formulir pada `index.html` (cek ketersediaan) & `pages/detail-kamar.html` hanya validasi front-end + ringkasan menuju WhatsApp. Untuk kirim email otomatis gunakan layanan seperti Formspree/server backend. |
| Sistem Booking Otomatis & Payment Gateway | TIDAK DIGUNAKAN | Tidak termasuk dalam spesifikasi paket Business Web Professional. |

---

## 7. Panduan Penggantian SEO On-Page (7A — Kode HTML Aktual per Halaman)

Seluruh **KODE SAAT INI** di bawah disalin langsung dari file HTML final hasil pembuatan. Gunakan `Ctrl+F` sesuai penanda pencarian untuk menggantinya dengan akurat.

### Halaman 01. Beranda (`index.html`)

#### A. Title Tag
- **File aktual:** `index.html`
- **Cari dengan Ctrl+F:** `<title>`
- **KODE SAAT INI:**
```html
<title>Kirana Lodging — Hotel Butik Arsitektural di Bandung (Demo)</title>
```
- **KODE PENGGANTI:**
```html
<title>GANTI_DENGAN_JUDUL_UNIK_HALAMAN — GANTI_NAMA_HOTEL</title>
```
- **Yang boleh/tidak boleh diubah:** Ubah teks di antara `<title>` dan `</title>`. Jangan menghapus tag pembuka/penutup. Sinkronkan juga kunci `meta_home_title` (ID & EN) di `assets/js/translations.js`.
- **Pemeriksaan:** Buka halaman di browser, cek judul pada tab browser dan View Page Source (`Ctrl+U`).

#### B. Meta Description
- **File aktual:** `index.html`
- **Cari dengan Ctrl+F:** `name="description"`
- **KODE SAAT INI:**
```html
<meta name="description" content="Demo website resmi Kirana Lodging: hotel butik bernuansa travertine hangat dan arsitektur tenang dengan 4 kategori kamar, kolam renang, Svara Dining, dan Kopi Kala Lounge.">
```
- **KODE PENGGANTI:**
```html
<meta name="description" content="GANTI_DENGAN_DESKRIPSI_UNIK_BISNIS_DAN_HALAMAN_140_160_KARAKTER">
```
- **Yang boleh/tidak boleh diubah:** Ubah hanya nilai atribut `content`. Pertahankan `name="description"`. Perbarui juga kunci `meta_home_desc` (ID & EN) di `assets/js/translations.js`.
- **Pemeriksaan:** Pastikan tag muncul satu kali dan tidak terpotong di source halaman.

#### C. Canonical URL
- **File aktual:** `index.html`
- **Cari dengan Ctrl+F:** `rel="canonical"`
- **KODE SAAT INI:**
```html
<link rel="canonical" href="https://kiranalodging-demo.example/">
```
- **KODE PENGGANTI:**
```html
<link rel="canonical" href="https://GANTI_DENGAN_DOMAIN_FINAL/">
```
- **Yang boleh/tidak boleh diubah:** Ganti domain `https://kiranalodging-demo.example` dengan domain produksi HTTPS final milik pelanggan. Jangan mengubah struktur URL relatif halaman tanpa memperbarui seluruh menu dan `sitemap.xml`.
- **Pemeriksaan:** Pastikan canonical menunjuk tepat ke URL halaman itu sendiri.

#### D. Meta Robots
- **File aktual:** `index.html`
- **Cari dengan Ctrl+F:** `name="robots"`
- **KODE SAAT INI:**
```html
<meta name="robots" content="index, follow">
```
- **KODE PENGGANTI:**
```html
<meta name="robots" content="index, follow">
```
- **Yang boleh/tidak boleh diubah:** Untuk halaman publik produksi biarkan `index, follow`. Jika situs masih dalam tahap uji privat, ubah sementara menjadi `noindex, nofollow` lalu kembalikan saat rilis.
- **Pemeriksaan:** Pastikan tidak ada `noindex` yang tertinggal setelah website diluncurkan.

#### E. Open Graph
- **File aktual:** `index.html`
- **Cari dengan Ctrl+F:** `property="og:`
- **KODE SAAT INI:**
```html
<meta property="og:type" content="website">
<meta property="og:site_name" content="Kirana Lodging">
<meta property="og:title" content="Kirana Lodging — Hotel Butik Arsitektural di Bandung (Demo)">
<meta property="og:description" content="Demo website resmi Kirana Lodging: hotel butik bernuansa travertine hangat dan arsitektur tenang dengan 4 kategori kamar, kolam renang, Svara Dining, dan Kopi Kala Lounge.">
<meta property="og:url" content="https://kiranalodging-demo.example/">
<meta property="og:image" content="https://kiranalodging-demo.example/assets/images/01-hero-facade.jpg">
<meta property="og:locale" content="id_ID">
<meta property="og:locale:alternate" content="en_US">
```
- **KODE PENGGANTI:**
```html
<meta property="og:type" content="website">
<meta property="og:site_name" content="GANTI_NAMA_HOTEL">
<meta property="og:title" content="GANTI_DENGAN_JUDUL_HALAMAN">
<meta property="og:description" content="GANTI_DENGAN_DESKRIPSI_HALAMAN">
<meta property="og:url" content="https://GANTI_DENGAN_DOMAIN_FINAL/">
<meta property="og:image" content="https://GANTI_DENGAN_DOMAIN_FINAL/assets/images/GANTI_GAMBAR_PREVIEW.jpg">
<meta property="og:locale" content="id_ID">
<meta property="og:locale:alternate" content="en_US">
```
- **Yang boleh/tidak boleh diubah:** Ganti `og:site_name`, `og:title`, `og:description`, `og:url`, dan `og:image`. Pastikan URL `og:image` dapat diakses publik (HTTPS) dan rasio mendekati 1200×630 px.
- **Pemeriksaan:** Uji tautan halaman di alat debugger Open Graph setelah website tayang online.

#### F. Twitter/X Card
- **File aktual:** `index.html`
- **Cari dengan Ctrl+F:** `name="twitter:`
- **KODE SAAT INI:**
```html
<meta name="twitter:card" content="summary_large_image">
<meta name="twitter:title" content="Kirana Lodging — Hotel Butik Arsitektural di Bandung (Demo)">
<meta name="twitter:description" content="Demo website resmi Kirana Lodging: hotel butik bernuansa travertine hangat dan arsitektur tenang dengan 4 kategori kamar, kolam renang, Svara Dining, dan Kopi Kala Lounge.">
<meta name="twitter:image" content="https://kiranalodging-demo.example/assets/images/01-hero-facade.jpg">
```
- **KODE PENGGANTI:**
```html
<meta name="twitter:card" content="summary_large_image">
<meta name="twitter:title" content="GANTI_DENGAN_JUDUL_HALAMAN">
<meta name="twitter:description" content="GANTI_DENGAN_DESKRIPSI_HALAMAN">
<meta name="twitter:image" content="https://GANTI_DENGAN_DOMAIN_FINAL/assets/images/GANTI_GAMBAR_PREVIEW.jpg">
```
- **Yang boleh/tidak boleh diubah:** Pertahankan `summary_large_image`; ubah judul, deskripsi, dan URL gambar absolut.
- **Pemeriksaan:** Pastikan URL gambar valid dan tidak memakai domain demo.

#### G. Heading Utama (H1)
- **File aktual:** `index.html`
- **Cari dengan Ctrl+F:** `<h1`
- **KODE SAAT INI:**
```html
<h1 data-i18n="home_h1">Ketenangan Arsitektur di Jantung Kota</h1>
```
- **KODE PENGGANTI:**
```html
<h1 data-i18n="home_h1">GANTI_DENGAN_JUDUL_UTAMA_HALAMAN</h1>
```
- **Yang boleh/tidak boleh diubah:** Pertahankan atribut `data-i18n="..."` agar fitur bilingual tetap sinkron, dan ubah pula nilai terjemahannya di `assets/js/translations.js` (bagian `id` dan `en`). Pastikan hanya ada satu `<h1>` per halaman.
- **Pemeriksaan:** Periksa di kedua bahasa (ID dan EN) bahwa judul tampil proporsional dan tidak memicu overflow horizontal.

#### H. Gambar Utama & Alt Text
- **File aktual:** `index.html`
- **Cari dengan Ctrl+F:** `<img `
- **KODE SAAT INI:**
```html
<img src="assets/images/01-hero-facade.jpg" data-i18n-alt="img_01_alt" alt="Fasad bangunan hotel butik Kirana Lodging dengan kolam halaman saat senja" width="1400" height="900">
```
- **KODE PENGGANTI:**
```html
<img src="assets/images/01-hero-facade.jpg" data-i18n-alt="GANTI_DENGAN_DESKRIPSI_FOTO_AKTUAL" alt="GANTI_DENGAN_DESKRIPSI_FOTO_AKTUAL" width="1200" height="900">
```
- **Yang boleh/tidak boleh diubah:** Pertahankan `src`, `data-i18n-alt`, `width`, `height`, dan `loading`. Ganti teks `alt` serta entri `img_XX_alt` (ID & EN) di `assets/js/translations.js` agar sesuai foto pengganti.
- **Pemeriksaan:** Matikan gambar atau periksa atribut `alt` di DevTools (`F12`).

#### I. Favicon
- **File aktual:** `index.html`
- **Cari dengan Ctrl+F:** `rel="icon"`
- **KODE SAAT INI:**
```html
<link rel="icon" type="image/svg+xml" href="favicon.svg">
```
- **KODE PENGGANTI:**
```html
<link rel="icon" type="image/svg+xml" href="favicon.svg">
```
- **Yang boleh/tidak boleh diubah:** Ganti file `favicon.svg` di folder root dengan logo ikon pelanggan; pertahankan path relatif.
- **Pemeriksaan:** Cek ikon pada tab browser setelah hard refresh (`Ctrl+Shift+R`).

#### K. Structured Data / JSON-LD (Schema.org Hotel)
- **File aktual:** `index.html`
- **Cari dengan Ctrl+F:** `application/ld+json`
- **KODE SAAT INI:**
```html
<script type="application/ld+json">
  {
    "@context": "https://schema.org",
    "@type": "Hotel",
    "name": "Kirana Lodging",
    "description": "Hotel butik arsitektural demo bernuansa travertine hangat dengan 4 kategori kamar, kolam renang, Svara Dining, Kopi Kala Lounge, dan ruang rapat.",
    "url": "https://kiranalodging-demo.example/",
    "image": "https://kiranalodging-demo.example/assets/images/01-hero-facade.jpg",
    "telephone": "+62-812-3456-7890",
    "checkinTime": "14:00",
    "checkoutTime": "12:00",
    "address": {
      "@type": "PostalAddress",
      "streetAddress": "Jl. Braga Selatan No. 63, Sumur Bandung",
      "addressLocality": "Bandung",
      "addressRegion": "Jawa Barat",
      "postalCode": "40111",
      "addressCountry": "ID"
    }
  }
  </script>
```
- **KODE PENGGANTI:**
```html
<script type="application/ld+json">
  {
    "@context": "https://schema.org",
    "@type": "Hotel",
    "name": "GANTI_NAMA_HOTEL",
    "description": "GANTI_DENGAN_DESKRIPSI_SINGKAT_HOTEL_AKTUAL",
    "url": "https://GANTI_DENGAN_DOMAIN_FINAL/",
    "image": "https://GANTI_DENGAN_DOMAIN_FINAL/assets/images/01-hero-facade.jpg",
    "telephone": "+62-GANTI_NOMOR_TELEPON",
    "checkinTime": "14:00",
    "checkoutTime": "12:00",
    "address": {
      "@type": "PostalAddress",
      "streetAddress": "GANTI_ALAMAT_JALAN_LENGKAP",
      "addressLocality": "GANTI_KOTA",
      "addressRegion": "GANTI_PROVINSI",
      "postalCode": "GANTI_KODE_POS",
      "addressCountry": "ID"
    }
  }
  </script>
```
- **Yang boleh/tidak boleh diubah:** Ganti seluruh field identitas, URL, nomor telepon, jam check-in/out, dan alamat. Jangan menambahkan `aggregateRating` atau `review` fiktif.
- **Pemeriksaan:** Validasi JSON-LD di Rich Results Test atau Schema.org Validator setelah online.
### Halaman 02. Tentang Hotel (`pages/tentang.html`)

#### A. Title Tag
- **File aktual:** `pages/tentang.html`
- **Cari dengan Ctrl+F:** `<title>`
- **KODE SAAT INI:**
```html
<title>Tentang Kami — Kirana Lodging | Hotel Butik Arsitektural</title>
```
- **KODE PENGGANTI:**
```html
<title>GANTI_DENGAN_JUDUL_UNIK_HALAMAN — GANTI_NAMA_HOTEL</title>
```
- **Yang boleh/tidak boleh diubah:** Ubah teks di antara `<title>` dan `</title>`. Jangan menghapus tag pembuka/penutup. Sinkronkan juga kunci `meta_about_title` (ID & EN) di `assets/js/translations.js`.
- **Pemeriksaan:** Buka halaman di browser, cek judul pada tab browser dan View Page Source (`Ctrl+U`).

#### B. Meta Description
- **File aktual:** `pages/tentang.html`
- **Cari dengan Ctrl+F:** `name="description"`
- **KODE SAAT INI:**
```html
<meta name="description" content="Profil, filosofi arsitektur galeri, cerita perjalanan, visi, misi, dan nilai pelayanan Kirana Lodging di jantung kota.">
```
- **KODE PENGGANTI:**
```html
<meta name="description" content="GANTI_DENGAN_DESKRIPSI_UNIK_BISNIS_DAN_HALAMAN_140_160_KARAKTER">
```
- **Yang boleh/tidak boleh diubah:** Ubah hanya nilai atribut `content`. Pertahankan `name="description"`. Perbarui juga kunci `meta_about_desc` (ID & EN) di `assets/js/translations.js`.
- **Pemeriksaan:** Pastikan tag muncul satu kali dan tidak terpotong di source halaman.

#### C. Canonical URL
- **File aktual:** `pages/tentang.html`
- **Cari dengan Ctrl+F:** `rel="canonical"`
- **KODE SAAT INI:**
```html
<link rel="canonical" href="https://kiranalodging-demo.example/pages/tentang.html">
```
- **KODE PENGGANTI:**
```html
<link rel="canonical" href="https://GANTI_DENGAN_DOMAIN_FINAL/pages/tentang.html">
```
- **Yang boleh/tidak boleh diubah:** Ganti domain `https://kiranalodging-demo.example` dengan domain produksi HTTPS final milik pelanggan. Jangan mengubah struktur URL relatif halaman tanpa memperbarui seluruh menu dan `sitemap.xml`.
- **Pemeriksaan:** Pastikan canonical menunjuk tepat ke URL halaman itu sendiri.

#### D. Meta Robots
- **File aktual:** `pages/tentang.html`
- **Cari dengan Ctrl+F:** `name="robots"`
- **KODE SAAT INI:**
```html
<meta name="robots" content="index, follow">
```
- **KODE PENGGANTI:**
```html
<meta name="robots" content="index, follow">
```
- **Yang boleh/tidak boleh diubah:** Untuk halaman publik produksi biarkan `index, follow`. Jika situs masih dalam tahap uji privat, ubah sementara menjadi `noindex, nofollow` lalu kembalikan saat rilis.
- **Pemeriksaan:** Pastikan tidak ada `noindex` yang tertinggal setelah website diluncurkan.

#### E. Open Graph
- **File aktual:** `pages/tentang.html`
- **Cari dengan Ctrl+F:** `property="og:`
- **KODE SAAT INI:**
```html
<meta property="og:type" content="website">
<meta property="og:site_name" content="Kirana Lodging">
<meta property="og:title" content="Tentang Kami — Kirana Lodging | Hotel Butik Arsitektural">
<meta property="og:description" content="Profil, filosofi arsitektur galeri, cerita perjalanan, visi, misi, dan nilai pelayanan Kirana Lodging di jantung kota.">
<meta property="og:url" content="https://kiranalodging-demo.example/pages/tentang.html">
<meta property="og:image" content="https://kiranalodging-demo.example/assets/images/02-lobby-reception.jpg">
<meta property="og:locale" content="id_ID">
<meta property="og:locale:alternate" content="en_US">
```
- **KODE PENGGANTI:**
```html
<meta property="og:type" content="website">
<meta property="og:site_name" content="GANTI_NAMA_HOTEL">
<meta property="og:title" content="GANTI_DENGAN_JUDUL_HALAMAN">
<meta property="og:description" content="GANTI_DENGAN_DESKRIPSI_HALAMAN">
<meta property="og:url" content="https://GANTI_DENGAN_DOMAIN_FINAL/pages/tentang.html">
<meta property="og:image" content="https://GANTI_DENGAN_DOMAIN_FINAL/assets/images/GANTI_GAMBAR_PREVIEW.jpg">
<meta property="og:locale" content="id_ID">
<meta property="og:locale:alternate" content="en_US">
```
- **Yang boleh/tidak boleh diubah:** Ganti `og:site_name`, `og:title`, `og:description`, `og:url`, dan `og:image`. Pastikan URL `og:image` dapat diakses publik (HTTPS) dan rasio mendekati 1200×630 px.
- **Pemeriksaan:** Uji tautan halaman di alat debugger Open Graph setelah website tayang online.

#### F. Twitter/X Card
- **File aktual:** `pages/tentang.html`
- **Cari dengan Ctrl+F:** `name="twitter:`
- **KODE SAAT INI:**
```html
<meta name="twitter:card" content="summary_large_image">
<meta name="twitter:title" content="Tentang Kami — Kirana Lodging | Hotel Butik Arsitektural">
<meta name="twitter:description" content="Profil, filosofi arsitektur galeri, cerita perjalanan, visi, misi, dan nilai pelayanan Kirana Lodging di jantung kota.">
<meta name="twitter:image" content="https://kiranalodging-demo.example/assets/images/02-lobby-reception.jpg">
```
- **KODE PENGGANTI:**
```html
<meta name="twitter:card" content="summary_large_image">
<meta name="twitter:title" content="GANTI_DENGAN_JUDUL_HALAMAN">
<meta name="twitter:description" content="GANTI_DENGAN_DESKRIPSI_HALAMAN">
<meta name="twitter:image" content="https://GANTI_DENGAN_DOMAIN_FINAL/assets/images/GANTI_GAMBAR_PREVIEW.jpg">
```
- **Yang boleh/tidak boleh diubah:** Pertahankan `summary_large_image`; ubah judul, deskripsi, dan URL gambar absolut.
- **Pemeriksaan:** Pastikan URL gambar valid dan tidak memakai domain demo.

#### G. Heading Utama (H1)
- **File aktual:** `pages/tentang.html`
- **Cari dengan Ctrl+F:** `<h1`
- **KODE SAAT INI:**
```html
<h1 data-i18n="about_h1">Cerita di Balik Kirana Lodging</h1>
```
- **KODE PENGGANTI:**
```html
<h1 data-i18n="about_h1">GANTI_DENGAN_JUDUL_UTAMA_HALAMAN</h1>
```
- **Yang boleh/tidak boleh diubah:** Pertahankan atribut `data-i18n="..."` agar fitur bilingual tetap sinkron, dan ubah pula nilai terjemahannya di `assets/js/translations.js` (bagian `id` dan `en`). Pastikan hanya ada satu `<h1>` per halaman.
- **Pemeriksaan:** Periksa di kedua bahasa (ID dan EN) bahwa judul tampil proporsional dan tidak memicu overflow horizontal.

#### H. Gambar Utama & Alt Text
- **File aktual:** `pages/tentang.html`
- **Cari dengan Ctrl+F:** `<img `
- **KODE SAAT INI:**
```html
<img src="../assets/images/02-lobby-reception.jpg" data-i18n-alt="img_02_alt" alt="Paviliun lobi terbuka Kirana Lodging" width="1200" height="850">
```
- **KODE PENGGANTI:**
```html
<img src="../assets/images/02-lobby-reception.jpg" data-i18n-alt="GANTI_DENGAN_DESKRIPSI_FOTO_AKTUAL" alt="GANTI_DENGAN_DESKRIPSI_FOTO_AKTUAL" width="1200" height="850">
```
- **Yang boleh/tidak boleh diubah:** Pertahankan `src`, `data-i18n-alt`, `width`, `height`, dan `loading`. Ganti teks `alt` serta entri `img_XX_alt` (ID & EN) di `assets/js/translations.js` agar sesuai foto pengganti.
- **Pemeriksaan:** Matikan gambar atau periksa atribut `alt` di DevTools (`F12`).

#### I. Favicon
- **File aktual:** `pages/tentang.html`
- **Cari dengan Ctrl+F:** `rel="icon"`
- **KODE SAAT INI:**
```html
<link rel="icon" type="image/svg+xml" href="../favicon.svg">
```
- **KODE PENGGANTI:**
```html
<link rel="icon" type="image/svg+xml" href="../favicon.svg">
```
- **Yang boleh/tidak boleh diubah:** Ganti file `favicon.svg` di folder root dengan logo ikon pelanggan; pertahankan path relatif.
- **Pemeriksaan:** Cek ikon pada tab browser setelah hard refresh (`Ctrl+Shift+R`).

#### J. Breadcrumb & Internal Link
- **File aktual:** `pages/tentang.html`
- **Cari dengan Ctrl+F:** `class="breadcrumb"`
- **KODE SAAT INI:**
```html
<nav class="breadcrumb" aria-label="Breadcrumb"><a href="../index.html" data-i18n="breadcrumb_home">Beranda</a><span>/</span><span data-i18n="nav_about">Tentang</span></nav>
```
- **KODE PENGGANTI:**
```html
<nav class="breadcrumb" aria-label="Breadcrumb"><a href="../index.html" data-i18n="breadcrumb_home">Beranda</a><span>/</span><span data-i18n="nav_about">Tentang</span></nav>
```
- **Yang boleh/tidak boleh diubah:** Pertahankan path relatif `../index.html` bila struktur folder tetap sama; jika nama file diubah, perbarui semua tautan di header, footer, breadcrumb, dan `sitemap.xml`.
- **Pemeriksaan:** Klik setiap tautan breadcrumb untuk memastikan kembali ke halaman tujuan tanpa error 404.

#### K. Structured Data / JSON-LD
- **Status:** **TIDAK DIGUNAKAN** pada halaman ini (JSON-LD `Hotel` utama dipasang di `index.html`).
### Halaman 03. Tipe Kamar (`pages/kamar.html`)

#### A. Title Tag
- **File aktual:** `pages/kamar.html`
- **Cari dengan Ctrl+F:** `<title>`
- **KODE SAAT INI:**
```html
<title>Tipe Kamar — Kirana Lodging | Deluxe, Superior Twin & Suite</title>
```
- **KODE PENGGANTI:**
```html
<title>GANTI_DENGAN_JUDUL_UNIK_HALAMAN — GANTI_NAMA_HOTEL</title>
```
- **Yang boleh/tidak boleh diubah:** Ubah teks di antara `<title>` dan `</title>`. Jangan menghapus tag pembuka/penutup. Sinkronkan juga kunci `meta_rooms_title` (ID & EN) di `assets/js/translations.js`.
- **Pemeriksaan:** Buka halaman di browser, cek judul pada tab browser dan View Page Source (`Ctrl+U`).

#### B. Meta Description
- **File aktual:** `pages/kamar.html`
- **Cari dengan Ctrl+F:** `name="description"`
- **KODE SAAT INI:**
```html
<meta name="description" content="Pilihan kategori kamar Kirana Lodging lengkap dengan kapasitas tamu, luas ruang, konfigurasi tempat tidur, dan tarif contoh per malam.">
```
- **KODE PENGGANTI:**
```html
<meta name="description" content="GANTI_DENGAN_DESKRIPSI_UNIK_BISNIS_DAN_HALAMAN_140_160_KARAKTER">
```
- **Yang boleh/tidak boleh diubah:** Ubah hanya nilai atribut `content`. Pertahankan `name="description"`. Perbarui juga kunci `meta_rooms_desc` (ID & EN) di `assets/js/translations.js`.
- **Pemeriksaan:** Pastikan tag muncul satu kali dan tidak terpotong di source halaman.

#### C. Canonical URL
- **File aktual:** `pages/kamar.html`
- **Cari dengan Ctrl+F:** `rel="canonical"`
- **KODE SAAT INI:**
```html
<link rel="canonical" href="https://kiranalodging-demo.example/pages/kamar.html">
```
- **KODE PENGGANTI:**
```html
<link rel="canonical" href="https://GANTI_DENGAN_DOMAIN_FINAL/pages/kamar.html">
```
- **Yang boleh/tidak boleh diubah:** Ganti domain `https://kiranalodging-demo.example` dengan domain produksi HTTPS final milik pelanggan. Jangan mengubah struktur URL relatif halaman tanpa memperbarui seluruh menu dan `sitemap.xml`.
- **Pemeriksaan:** Pastikan canonical menunjuk tepat ke URL halaman itu sendiri.

#### D. Meta Robots
- **File aktual:** `pages/kamar.html`
- **Cari dengan Ctrl+F:** `name="robots"`
- **KODE SAAT INI:**
```html
<meta name="robots" content="index, follow">
```
- **KODE PENGGANTI:**
```html
<meta name="robots" content="index, follow">
```
- **Yang boleh/tidak boleh diubah:** Untuk halaman publik produksi biarkan `index, follow`. Jika situs masih dalam tahap uji privat, ubah sementara menjadi `noindex, nofollow` lalu kembalikan saat rilis.
- **Pemeriksaan:** Pastikan tidak ada `noindex` yang tertinggal setelah website diluncurkan.

#### E. Open Graph
- **File aktual:** `pages/kamar.html`
- **Cari dengan Ctrl+F:** `property="og:`
- **KODE SAAT INI:**
```html
<meta property="og:type" content="website">
<meta property="og:site_name" content="Kirana Lodging">
<meta property="og:title" content="Tipe Kamar — Kirana Lodging | Deluxe, Superior Twin & Suite">
<meta property="og:description" content="Pilihan kategori kamar Kirana Lodging lengkap dengan kapasitas tamu, luas ruang, konfigurasi tempat tidur, dan tarif contoh per malam.">
<meta property="og:url" content="https://kiranalodging-demo.example/pages/kamar.html">
<meta property="og:image" content="https://kiranalodging-demo.example/assets/images/03-deluxe-king.jpg">
<meta property="og:locale" content="id_ID">
<meta property="og:locale:alternate" content="en_US">
```
- **KODE PENGGANTI:**
```html
<meta property="og:type" content="website">
<meta property="og:site_name" content="GANTI_NAMA_HOTEL">
<meta property="og:title" content="GANTI_DENGAN_JUDUL_HALAMAN">
<meta property="og:description" content="GANTI_DENGAN_DESKRIPSI_HALAMAN">
<meta property="og:url" content="https://GANTI_DENGAN_DOMAIN_FINAL/pages/kamar.html">
<meta property="og:image" content="https://GANTI_DENGAN_DOMAIN_FINAL/assets/images/GANTI_GAMBAR_PREVIEW.jpg">
<meta property="og:locale" content="id_ID">
<meta property="og:locale:alternate" content="en_US">
```
- **Yang boleh/tidak boleh diubah:** Ganti `og:site_name`, `og:title`, `og:description`, `og:url`, dan `og:image`. Pastikan URL `og:image` dapat diakses publik (HTTPS) dan rasio mendekati 1200×630 px.
- **Pemeriksaan:** Uji tautan halaman di alat debugger Open Graph setelah website tayang online.

#### F. Twitter/X Card
- **File aktual:** `pages/kamar.html`
- **Cari dengan Ctrl+F:** `name="twitter:`
- **KODE SAAT INI:**
```html
<meta name="twitter:card" content="summary_large_image">
<meta name="twitter:title" content="Tipe Kamar — Kirana Lodging | Deluxe, Superior Twin & Suite">
<meta name="twitter:description" content="Pilihan kategori kamar Kirana Lodging lengkap dengan kapasitas tamu, luas ruang, konfigurasi tempat tidur, dan tarif contoh per malam.">
<meta name="twitter:image" content="https://kiranalodging-demo.example/assets/images/03-deluxe-king.jpg">
```
- **KODE PENGGANTI:**
```html
<meta name="twitter:card" content="summary_large_image">
<meta name="twitter:title" content="GANTI_DENGAN_JUDUL_HALAMAN">
<meta name="twitter:description" content="GANTI_DENGAN_DESKRIPSI_HALAMAN">
<meta name="twitter:image" content="https://GANTI_DENGAN_DOMAIN_FINAL/assets/images/GANTI_GAMBAR_PREVIEW.jpg">
```
- **Yang boleh/tidak boleh diubah:** Pertahankan `summary_large_image`; ubah judul, deskripsi, dan URL gambar absolut.
- **Pemeriksaan:** Pastikan URL gambar valid dan tidak memakai domain demo.

#### G. Heading Utama (H1)
- **File aktual:** `pages/kamar.html`
- **Cari dengan Ctrl+F:** `<h1`
- **KODE SAAT INI:**
```html
<h1 data-i18n="rooms_h1">Pilih Ruang Menginap yang Tepat</h1>
```
- **KODE PENGGANTI:**
```html
<h1 data-i18n="rooms_h1">GANTI_DENGAN_JUDUL_UTAMA_HALAMAN</h1>
```
- **Yang boleh/tidak boleh diubah:** Pertahankan atribut `data-i18n="..."` agar fitur bilingual tetap sinkron, dan ubah pula nilai terjemahannya di `assets/js/translations.js` (bagian `id` dan `en`). Pastikan hanya ada satu `<h1>` per halaman.
- **Pemeriksaan:** Periksa di kedua bahasa (ID dan EN) bahwa judul tampil proporsional dan tidak memicu overflow horizontal.

#### H. Gambar Utama & Alt Text
- **File aktual:** `pages/kamar.html`
- **Cari dengan Ctrl+F:** `<img `
- **KODE SAAT INI:**
```html
<img src="../assets/images/03-deluxe-king.jpg" data-i18n-alt="img_03_alt" alt="Kamar Deluxe King" loading="lazy" width="600" height="412">
```
- **KODE PENGGANTI:**
```html
<img src="../assets/images/03-deluxe-king.jpg" data-i18n-alt="GANTI_DENGAN_DESKRIPSI_FOTO_AKTUAL" alt="GANTI_DENGAN_DESKRIPSI_FOTO_AKTUAL" loading="lazy" width="600" height="412">
```
- **Yang boleh/tidak boleh diubah:** Pertahankan `src`, `data-i18n-alt`, `width`, `height`, dan `loading`. Ganti teks `alt` serta entri `img_XX_alt` (ID & EN) di `assets/js/translations.js` agar sesuai foto pengganti.
- **Pemeriksaan:** Matikan gambar atau periksa atribut `alt` di DevTools (`F12`).

#### I. Favicon
- **File aktual:** `pages/kamar.html`
- **Cari dengan Ctrl+F:** `rel="icon"`
- **KODE SAAT INI:**
```html
<link rel="icon" type="image/svg+xml" href="../favicon.svg">
```
- **KODE PENGGANTI:**
```html
<link rel="icon" type="image/svg+xml" href="../favicon.svg">
```
- **Yang boleh/tidak boleh diubah:** Ganti file `favicon.svg` di folder root dengan logo ikon pelanggan; pertahankan path relatif.
- **Pemeriksaan:** Cek ikon pada tab browser setelah hard refresh (`Ctrl+Shift+R`).

#### J. Breadcrumb & Internal Link
- **File aktual:** `pages/kamar.html`
- **Cari dengan Ctrl+F:** `class="breadcrumb"`
- **KODE SAAT INI:**
```html
<nav class="breadcrumb" aria-label="Breadcrumb"><a href="../index.html" data-i18n="breadcrumb_home">Beranda</a><span>/</span><span data-i18n="nav_rooms">Kamar</span></nav>
```
- **KODE PENGGANTI:**
```html
<nav class="breadcrumb" aria-label="Breadcrumb"><a href="../index.html" data-i18n="breadcrumb_home">Beranda</a><span>/</span><span data-i18n="nav_rooms">Kamar</span></nav>
```
- **Yang boleh/tidak boleh diubah:** Pertahankan path relatif `../index.html` bila struktur folder tetap sama; jika nama file diubah, perbarui semua tautan di header, footer, breadcrumb, dan `sitemap.xml`.
- **Pemeriksaan:** Klik setiap tautan breadcrumb untuk memastikan kembali ke halaman tujuan tanpa error 404.

#### K. Structured Data / JSON-LD
- **Status:** **TIDAK DIGUNAKAN** pada halaman ini (JSON-LD `Hotel` utama dipasang di `index.html`).
### Halaman 04. Detail Kamar (`pages/detail-kamar.html`)

#### A. Title Tag
- **File aktual:** `pages/detail-kamar.html`
- **Cari dengan Ctrl+F:** `<title>`
- **KODE SAAT INI:**
```html
<title>Detail Kamar — Kirana Lodging | Fasilitas, Kebijakan & Simulasi Pesan</title>
```
- **KODE PENGGANTI:**
```html
<title>GANTI_DENGAN_JUDUL_UNIK_HALAMAN — GANTI_NAMA_HOTEL</title>
```
- **Yang boleh/tidak boleh diubah:** Ubah teks di antara `<title>` dan `</title>`. Jangan menghapus tag pembuka/penutup. Sinkronkan juga kunci `meta_detail_title` (ID & EN) di `assets/js/translations.js`.
- **Pemeriksaan:** Buka halaman di browser, cek judul pada tab browser dan View Page Source (`Ctrl+U`).

#### B. Meta Description
- **File aktual:** `pages/detail-kamar.html`
- **Cari dengan Ctrl+F:** `name="description"`
- **KODE SAAT INI:**
```html
<meta name="description" content="Informasi rinci kamar Kirana Lodging: galeri foto, spesifikasi ruang, fasilitas kamar, kebijakan check-in/out, serta formulir permintaan reservasi demo.">
```
- **KODE PENGGANTI:**
```html
<meta name="description" content="GANTI_DENGAN_DESKRIPSI_UNIK_BISNIS_DAN_HALAMAN_140_160_KARAKTER">
```
- **Yang boleh/tidak boleh diubah:** Ubah hanya nilai atribut `content`. Pertahankan `name="description"`. Perbarui juga kunci `meta_detail_desc` (ID & EN) di `assets/js/translations.js`.
- **Pemeriksaan:** Pastikan tag muncul satu kali dan tidak terpotong di source halaman.

#### C. Canonical URL
- **File aktual:** `pages/detail-kamar.html`
- **Cari dengan Ctrl+F:** `rel="canonical"`
- **KODE SAAT INI:**
```html
<link rel="canonical" href="https://kiranalodging-demo.example/pages/detail-kamar.html">
```
- **KODE PENGGANTI:**
```html
<link rel="canonical" href="https://GANTI_DENGAN_DOMAIN_FINAL/pages/detail-kamar.html">
```
- **Yang boleh/tidak boleh diubah:** Ganti domain `https://kiranalodging-demo.example` dengan domain produksi HTTPS final milik pelanggan. Jangan mengubah struktur URL relatif halaman tanpa memperbarui seluruh menu dan `sitemap.xml`.
- **Pemeriksaan:** Pastikan canonical menunjuk tepat ke URL halaman itu sendiri.

#### D. Meta Robots
- **File aktual:** `pages/detail-kamar.html`
- **Cari dengan Ctrl+F:** `name="robots"`
- **KODE SAAT INI:**
```html
<meta name="robots" content="index, follow">
```
- **KODE PENGGANTI:**
```html
<meta name="robots" content="index, follow">
```
- **Yang boleh/tidak boleh diubah:** Untuk halaman publik produksi biarkan `index, follow`. Jika situs masih dalam tahap uji privat, ubah sementara menjadi `noindex, nofollow` lalu kembalikan saat rilis.
- **Pemeriksaan:** Pastikan tidak ada `noindex` yang tertinggal setelah website diluncurkan.

#### E. Open Graph
- **File aktual:** `pages/detail-kamar.html`
- **Cari dengan Ctrl+F:** `property="og:`
- **KODE SAAT INI:**
```html
<meta property="og:type" content="website">
<meta property="og:site_name" content="Kirana Lodging">
<meta property="og:title" content="Detail Kamar — Kirana Lodging | Fasilitas, Kebijakan & Simulasi Pesan">
<meta property="og:description" content="Informasi rinci kamar Kirana Lodging: galeri foto, spesifikasi ruang, fasilitas kamar, kebijakan check-in/out, serta formulir permintaan reservasi demo.">
<meta property="og:url" content="https://kiranalodging-demo.example/pages/detail-kamar.html">
<meta property="og:image" content="https://kiranalodging-demo.example/assets/images/05-executive-suite.jpg">
<meta property="og:locale" content="id_ID">
<meta property="og:locale:alternate" content="en_US">
```
- **KODE PENGGANTI:**
```html
<meta property="og:type" content="website">
<meta property="og:site_name" content="GANTI_NAMA_HOTEL">
<meta property="og:title" content="GANTI_DENGAN_JUDUL_HALAMAN">
<meta property="og:description" content="GANTI_DENGAN_DESKRIPSI_HALAMAN">
<meta property="og:url" content="https://GANTI_DENGAN_DOMAIN_FINAL/pages/detail-kamar.html">
<meta property="og:image" content="https://GANTI_DENGAN_DOMAIN_FINAL/assets/images/GANTI_GAMBAR_PREVIEW.jpg">
<meta property="og:locale" content="id_ID">
<meta property="og:locale:alternate" content="en_US">
```
- **Yang boleh/tidak boleh diubah:** Ganti `og:site_name`, `og:title`, `og:description`, `og:url`, dan `og:image`. Pastikan URL `og:image` dapat diakses publik (HTTPS) dan rasio mendekati 1200×630 px.
- **Pemeriksaan:** Uji tautan halaman di alat debugger Open Graph setelah website tayang online.

#### F. Twitter/X Card
- **File aktual:** `pages/detail-kamar.html`
- **Cari dengan Ctrl+F:** `name="twitter:`
- **KODE SAAT INI:**
```html
<meta name="twitter:card" content="summary_large_image">
<meta name="twitter:title" content="Detail Kamar — Kirana Lodging | Fasilitas, Kebijakan & Simulasi Pesan">
<meta name="twitter:description" content="Informasi rinci kamar Kirana Lodging: galeri foto, spesifikasi ruang, fasilitas kamar, kebijakan check-in/out, serta formulir permintaan reservasi demo.">
<meta name="twitter:image" content="https://kiranalodging-demo.example/assets/images/05-executive-suite.jpg">
```
- **KODE PENGGANTI:**
```html
<meta name="twitter:card" content="summary_large_image">
<meta name="twitter:title" content="GANTI_DENGAN_JUDUL_HALAMAN">
<meta name="twitter:description" content="GANTI_DENGAN_DESKRIPSI_HALAMAN">
<meta name="twitter:image" content="https://GANTI_DENGAN_DOMAIN_FINAL/assets/images/GANTI_GAMBAR_PREVIEW.jpg">
```
- **Yang boleh/tidak boleh diubah:** Pertahankan `summary_large_image`; ubah judul, deskripsi, dan URL gambar absolut.
- **Pemeriksaan:** Pastikan URL gambar valid dan tidak memakai domain demo.

#### G. Heading Utama (H1)
- **File aktual:** `pages/detail-kamar.html`
- **Cari dengan Ctrl+F:** `<h1`
- **KODE SAAT INI:**
```html
<h1 data-i18n="detail_h1">Spesifikasi & Simulasi Reservasi</h1>
```
- **KODE PENGGANTI:**
```html
<h1 data-i18n="detail_h1">GANTI_DENGAN_JUDUL_UTAMA_HALAMAN</h1>
```
- **Yang boleh/tidak boleh diubah:** Pertahankan atribut `data-i18n="..."` agar fitur bilingual tetap sinkron, dan ubah pula nilai terjemahannya di `assets/js/translations.js` (bagian `id` dan `en`). Pastikan hanya ada satu `<h1>` per halaman.
- **Pemeriksaan:** Periksa di kedua bahasa (ID dan EN) bahwa judul tampil proporsional dan tidak memicu overflow horizontal.

#### H. Gambar Utama & Alt Text
- **File aktual:** `pages/detail-kamar.html`
- **Cari dengan Ctrl+F:** `<img `
- **KODE SAAT INI:**
```html
<img id="rd-img" src="../assets/images/03-deluxe-king.jpg" alt="Kirana Deluxe King" data-lightbox-src="../assets/images/03-deluxe-king.jpg" data-title="Kirana Deluxe King" style="cursor:zoom-in;aspect-ratio:16/10" width="960" height="600">
```
- **KODE PENGGANTI:**
```html
<img id="rd-img" src="../assets/images/03-deluxe-king.jpg" alt="GANTI_DENGAN_DESKRIPSI_FOTO_AKTUAL" data-lightbox-src="../assets/images/03-deluxe-king.jpg" data-title="Kirana Deluxe King" style="cursor:zoom-in;aspect-ratio:16/10" width="960" height="600">
```
- **Yang boleh/tidak boleh diubah:** Pertahankan `src`, `data-i18n-alt`, `width`, `height`, dan `loading`. Ganti teks `alt` serta entri `img_XX_alt` (ID & EN) di `assets/js/translations.js` agar sesuai foto pengganti.
- **Pemeriksaan:** Matikan gambar atau periksa atribut `alt` di DevTools (`F12`).

#### I. Favicon
- **File aktual:** `pages/detail-kamar.html`
- **Cari dengan Ctrl+F:** `rel="icon"`
- **KODE SAAT INI:**
```html
<link rel="icon" type="image/svg+xml" href="../favicon.svg">
```
- **KODE PENGGANTI:**
```html
<link rel="icon" type="image/svg+xml" href="../favicon.svg">
```
- **Yang boleh/tidak boleh diubah:** Ganti file `favicon.svg` di folder root dengan logo ikon pelanggan; pertahankan path relatif.
- **Pemeriksaan:** Cek ikon pada tab browser setelah hard refresh (`Ctrl+Shift+R`).

#### J. Breadcrumb & Internal Link
- **File aktual:** `pages/detail-kamar.html`
- **Cari dengan Ctrl+F:** `class="breadcrumb"`
- **KODE SAAT INI:**
```html
<nav class="breadcrumb" aria-label="Breadcrumb"><a href="../index.html" data-i18n="breadcrumb_home">Beranda</a><span>/</span><a href="kamar.html" data-i18n="nav_rooms">Kamar</a><span>/</span><span data-i18n="nav_detail">Detail Kamar</span></nav>
```
- **KODE PENGGANTI:**
```html
<nav class="breadcrumb" aria-label="Breadcrumb"><a href="../index.html" data-i18n="breadcrumb_home">Beranda</a><span>/</span><a href="kamar.html" data-i18n="nav_rooms">Kamar</a><span>/</span><span data-i18n="nav_detail">Detail Kamar</span></nav>
```
- **Yang boleh/tidak boleh diubah:** Pertahankan path relatif `../index.html` bila struktur folder tetap sama; jika nama file diubah, perbarui semua tautan di header, footer, breadcrumb, dan `sitemap.xml`.
- **Pemeriksaan:** Klik setiap tautan breadcrumb untuk memastikan kembali ke halaman tujuan tanpa error 404.

#### K. Structured Data / JSON-LD
- **Status:** **TIDAK DIGUNAKAN** pada halaman ini (JSON-LD `Hotel` utama dipasang di `index.html`).
### Halaman 05. Fasilitas Hotel (`pages/fasilitas.html`)

#### A. Title Tag
- **File aktual:** `pages/fasilitas.html`
- **Cari dengan Ctrl+F:** `<title>`
- **KODE SAAT INI:**
```html
<title>Fasilitas Hotel — Kirana Lodging | Kolam Renang, Spa, Gym & Rapat</title>
```
- **KODE PENGGANTI:**
```html
<title>GANTI_DENGAN_JUDUL_UNIK_HALAMAN — GANTI_NAMA_HOTEL</title>
```
- **Yang boleh/tidak boleh diubah:** Ubah teks di antara `<title>` dan `</title>`. Jangan menghapus tag pembuka/penutup. Sinkronkan juga kunci `meta_facilities_title` (ID & EN) di `assets/js/translations.js`.
- **Pemeriksaan:** Buka halaman di browser, cek judul pada tab browser dan View Page Source (`Ctrl+U`).

#### B. Meta Description
- **File aktual:** `pages/fasilitas.html`
- **Cari dengan Ctrl+F:** `name="description"`
- **KODE SAAT INI:**
```html
<meta name="description" content="Jelajahi fasilitas Kirana Lodging: kolam renang malam hari, spa tradisional, studio kebugaran, ruang rapat berjendela kaca, dan layanan lobi 24 jam.">
```
- **KODE PENGGANTI:**
```html
<meta name="description" content="GANTI_DENGAN_DESKRIPSI_UNIK_BISNIS_DAN_HALAMAN_140_160_KARAKTER">
```
- **Yang boleh/tidak boleh diubah:** Ubah hanya nilai atribut `content`. Pertahankan `name="description"`. Perbarui juga kunci `meta_facilities_desc` (ID & EN) di `assets/js/translations.js`.
- **Pemeriksaan:** Pastikan tag muncul satu kali dan tidak terpotong di source halaman.

#### C. Canonical URL
- **File aktual:** `pages/fasilitas.html`
- **Cari dengan Ctrl+F:** `rel="canonical"`
- **KODE SAAT INI:**
```html
<link rel="canonical" href="https://kiranalodging-demo.example/pages/fasilitas.html">
```
- **KODE PENGGANTI:**
```html
<link rel="canonical" href="https://GANTI_DENGAN_DOMAIN_FINAL/pages/fasilitas.html">
```
- **Yang boleh/tidak boleh diubah:** Ganti domain `https://kiranalodging-demo.example` dengan domain produksi HTTPS final milik pelanggan. Jangan mengubah struktur URL relatif halaman tanpa memperbarui seluruh menu dan `sitemap.xml`.
- **Pemeriksaan:** Pastikan canonical menunjuk tepat ke URL halaman itu sendiri.

#### D. Meta Robots
- **File aktual:** `pages/fasilitas.html`
- **Cari dengan Ctrl+F:** `name="robots"`
- **KODE SAAT INI:**
```html
<meta name="robots" content="index, follow">
```
- **KODE PENGGANTI:**
```html
<meta name="robots" content="index, follow">
```
- **Yang boleh/tidak boleh diubah:** Untuk halaman publik produksi biarkan `index, follow`. Jika situs masih dalam tahap uji privat, ubah sementara menjadi `noindex, nofollow` lalu kembalikan saat rilis.
- **Pemeriksaan:** Pastikan tidak ada `noindex` yang tertinggal setelah website diluncurkan.

#### E. Open Graph
- **File aktual:** `pages/fasilitas.html`
- **Cari dengan Ctrl+F:** `property="og:`
- **KODE SAAT INI:**
```html
<meta property="og:type" content="website">
<meta property="og:site_name" content="Kirana Lodging">
<meta property="og:title" content="Fasilitas Hotel — Kirana Lodging | Kolam Renang, Spa, Gym & Rapat">
<meta property="og:description" content="Jelajahi fasilitas Kirana Lodging: kolam renang malam hari, spa tradisional, studio kebugaran, ruang rapat berjendela kaca, dan layanan lobi 24 jam.">
<meta property="og:url" content="https://kiranalodging-demo.example/pages/fasilitas.html">
<meta property="og:image" content="https://kiranalodging-demo.example/assets/images/08-swimming-pool.jpg">
<meta property="og:locale" content="id_ID">
<meta property="og:locale:alternate" content="en_US">
```
- **KODE PENGGANTI:**
```html
<meta property="og:type" content="website">
<meta property="og:site_name" content="GANTI_NAMA_HOTEL">
<meta property="og:title" content="GANTI_DENGAN_JUDUL_HALAMAN">
<meta property="og:description" content="GANTI_DENGAN_DESKRIPSI_HALAMAN">
<meta property="og:url" content="https://GANTI_DENGAN_DOMAIN_FINAL/pages/fasilitas.html">
<meta property="og:image" content="https://GANTI_DENGAN_DOMAIN_FINAL/assets/images/GANTI_GAMBAR_PREVIEW.jpg">
<meta property="og:locale" content="id_ID">
<meta property="og:locale:alternate" content="en_US">
```
- **Yang boleh/tidak boleh diubah:** Ganti `og:site_name`, `og:title`, `og:description`, `og:url`, dan `og:image`. Pastikan URL `og:image` dapat diakses publik (HTTPS) dan rasio mendekati 1200×630 px.
- **Pemeriksaan:** Uji tautan halaman di alat debugger Open Graph setelah website tayang online.

#### F. Twitter/X Card
- **File aktual:** `pages/fasilitas.html`
- **Cari dengan Ctrl+F:** `name="twitter:`
- **KODE SAAT INI:**
```html
<meta name="twitter:card" content="summary_large_image">
<meta name="twitter:title" content="Fasilitas Hotel — Kirana Lodging | Kolam Renang, Spa, Gym & Rapat">
<meta name="twitter:description" content="Jelajahi fasilitas Kirana Lodging: kolam renang malam hari, spa tradisional, studio kebugaran, ruang rapat berjendela kaca, dan layanan lobi 24 jam.">
<meta name="twitter:image" content="https://kiranalodging-demo.example/assets/images/08-swimming-pool.jpg">
```
- **KODE PENGGANTI:**
```html
<meta name="twitter:card" content="summary_large_image">
<meta name="twitter:title" content="GANTI_DENGAN_JUDUL_HALAMAN">
<meta name="twitter:description" content="GANTI_DENGAN_DESKRIPSI_HALAMAN">
<meta name="twitter:image" content="https://GANTI_DENGAN_DOMAIN_FINAL/assets/images/GANTI_GAMBAR_PREVIEW.jpg">
```
- **Yang boleh/tidak boleh diubah:** Pertahankan `summary_large_image`; ubah judul, deskripsi, dan URL gambar absolut.
- **Pemeriksaan:** Pastikan URL gambar valid dan tidak memakai domain demo.

#### G. Heading Utama (H1)
- **File aktual:** `pages/fasilitas.html`
- **Cari dengan Ctrl+F:** `<h1`
- **KODE SAAT INI:**
```html
<h1 data-i18n="fac_h1">Kenyamanan Lengkap di Dalam Gedung</h1>
```
- **KODE PENGGANTI:**
```html
<h1 data-i18n="fac_h1">GANTI_DENGAN_JUDUL_UTAMA_HALAMAN</h1>
```
- **Yang boleh/tidak boleh diubah:** Pertahankan atribut `data-i18n="..."` agar fitur bilingual tetap sinkron, dan ubah pula nilai terjemahannya di `assets/js/translations.js` (bagian `id` dan `en`). Pastikan hanya ada satu `<h1>` per halaman.
- **Pemeriksaan:** Periksa di kedua bahasa (ID dan EN) bahwa judul tampil proporsional dan tidak memicu overflow horizontal.

#### H. Gambar Utama & Alt Text
- **File aktual:** `pages/fasilitas.html`
- **Cari dengan Ctrl+F:** `<img `
- **KODE SAAT INI:**
```html
<img src="../assets/images/08-swimming-pool.jpg" data-i18n-alt="img_08_alt" alt="Kolam renang hotel" width="600" height="450">
```
- **KODE PENGGANTI:**
```html
<img src="../assets/images/08-swimming-pool.jpg" data-i18n-alt="GANTI_DENGAN_DESKRIPSI_FOTO_AKTUAL" alt="GANTI_DENGAN_DESKRIPSI_FOTO_AKTUAL" width="600" height="450">
```
- **Yang boleh/tidak boleh diubah:** Pertahankan `src`, `data-i18n-alt`, `width`, `height`, dan `loading`. Ganti teks `alt` serta entri `img_XX_alt` (ID & EN) di `assets/js/translations.js` agar sesuai foto pengganti.
- **Pemeriksaan:** Matikan gambar atau periksa atribut `alt` di DevTools (`F12`).

#### I. Favicon
- **File aktual:** `pages/fasilitas.html`
- **Cari dengan Ctrl+F:** `rel="icon"`
- **KODE SAAT INI:**
```html
<link rel="icon" type="image/svg+xml" href="../favicon.svg">
```
- **KODE PENGGANTI:**
```html
<link rel="icon" type="image/svg+xml" href="../favicon.svg">
```
- **Yang boleh/tidak boleh diubah:** Ganti file `favicon.svg` di folder root dengan logo ikon pelanggan; pertahankan path relatif.
- **Pemeriksaan:** Cek ikon pada tab browser setelah hard refresh (`Ctrl+Shift+R`).

#### J. Breadcrumb & Internal Link
- **File aktual:** `pages/fasilitas.html`
- **Cari dengan Ctrl+F:** `class="breadcrumb"`
- **KODE SAAT INI:**
```html
<nav class="breadcrumb" aria-label="Breadcrumb"><a href="../index.html" data-i18n="breadcrumb_home">Beranda</a><span>/</span><span data-i18n="nav_facilities">Fasilitas</span></nav>
```
- **KODE PENGGANTI:**
```html
<nav class="breadcrumb" aria-label="Breadcrumb"><a href="../index.html" data-i18n="breadcrumb_home">Beranda</a><span>/</span><span data-i18n="nav_facilities">Fasilitas</span></nav>
```
- **Yang boleh/tidak boleh diubah:** Pertahankan path relatif `../index.html` bila struktur folder tetap sama; jika nama file diubah, perbarui semua tautan di header, footer, breadcrumb, dan `sitemap.xml`.
- **Pemeriksaan:** Klik setiap tautan breadcrumb untuk memastikan kembali ke halaman tujuan tanpa error 404.

#### K. Structured Data / JSON-LD
- **Status:** **TIDAK DIGUNAKAN** pada halaman ini (JSON-LD `Hotel` utama dipasang di `index.html`).
### Halaman 06. Restoran & Dining (`pages/restoran.html`)

#### A. Title Tag
- **File aktual:** `pages/restoran.html`
- **Cari dengan Ctrl+F:** `<title>`
- **KODE SAAT INI:**
```html
<title>Restoran & Dining — Kirana Lodging | Svara Dining & Kopi Kala</title>
```
- **KODE PENGGANTI:**
```html
<title>GANTI_DENGAN_JUDUL_UNIK_HALAMAN — GANTI_NAMA_HOTEL</title>
```
- **Yang boleh/tidak boleh diubah:** Ubah teks di antara `<title>` dan `</title>`. Jangan menghapus tag pembuka/penutup. Sinkronkan juga kunci `meta_dining_title` (ID & EN) di `assets/js/translations.js`.
- **Pemeriksaan:** Buka halaman di browser, cek judul pada tab browser dan View Page Source (`Ctrl+U`).

#### B. Meta Description
- **File aktual:** `pages/restoran.html`
- **Cari dengan Ctrl+F:** `name="description"`
- **KODE SAAT INI:**
```html
<meta name="description" content="Pengalaman bersantap di Svara Dining dan Kopi Kala Lounge: sarapan pagi harian, menu hidangan utama, kopi racikan, dan layanan kamar.">
```
- **KODE PENGGANTI:**
```html
<meta name="description" content="GANTI_DENGAN_DESKRIPSI_UNIK_BISNIS_DAN_HALAMAN_140_160_KARAKTER">
```
- **Yang boleh/tidak boleh diubah:** Ubah hanya nilai atribut `content`. Pertahankan `name="description"`. Perbarui juga kunci `meta_dining_desc` (ID & EN) di `assets/js/translations.js`.
- **Pemeriksaan:** Pastikan tag muncul satu kali dan tidak terpotong di source halaman.

#### C. Canonical URL
- **File aktual:** `pages/restoran.html`
- **Cari dengan Ctrl+F:** `rel="canonical"`
- **KODE SAAT INI:**
```html
<link rel="canonical" href="https://kiranalodging-demo.example/pages/restoran.html">
```
- **KODE PENGGANTI:**
```html
<link rel="canonical" href="https://GANTI_DENGAN_DOMAIN_FINAL/pages/restoran.html">
```
- **Yang boleh/tidak boleh diubah:** Ganti domain `https://kiranalodging-demo.example` dengan domain produksi HTTPS final milik pelanggan. Jangan mengubah struktur URL relatif halaman tanpa memperbarui seluruh menu dan `sitemap.xml`.
- **Pemeriksaan:** Pastikan canonical menunjuk tepat ke URL halaman itu sendiri.

#### D. Meta Robots
- **File aktual:** `pages/restoran.html`
- **Cari dengan Ctrl+F:** `name="robots"`
- **KODE SAAT INI:**
```html
<meta name="robots" content="index, follow">
```
- **KODE PENGGANTI:**
```html
<meta name="robots" content="index, follow">
```
- **Yang boleh/tidak boleh diubah:** Untuk halaman publik produksi biarkan `index, follow`. Jika situs masih dalam tahap uji privat, ubah sementara menjadi `noindex, nofollow` lalu kembalikan saat rilis.
- **Pemeriksaan:** Pastikan tidak ada `noindex` yang tertinggal setelah website diluncurkan.

#### E. Open Graph
- **File aktual:** `pages/restoran.html`
- **Cari dengan Ctrl+F:** `property="og:`
- **KODE SAAT INI:**
```html
<meta property="og:type" content="website">
<meta property="og:site_name" content="Kirana Lodging">
<meta property="og:title" content="Restoran & Dining — Kirana Lodging | Svara Dining & Kopi Kala">
<meta property="og:description" content="Pengalaman bersantap di Svara Dining dan Kopi Kala Lounge: sarapan pagi harian, menu hidangan utama, kopi racikan, dan layanan kamar.">
<meta property="og:url" content="https://kiranalodging-demo.example/pages/restoran.html">
<meta property="og:image" content="https://kiranalodging-demo.example/assets/images/09-restaurant-dining.jpg">
<meta property="og:locale" content="id_ID">
<meta property="og:locale:alternate" content="en_US">
```
- **KODE PENGGANTI:**
```html
<meta property="og:type" content="website">
<meta property="og:site_name" content="GANTI_NAMA_HOTEL">
<meta property="og:title" content="GANTI_DENGAN_JUDUL_HALAMAN">
<meta property="og:description" content="GANTI_DENGAN_DESKRIPSI_HALAMAN">
<meta property="og:url" content="https://GANTI_DENGAN_DOMAIN_FINAL/pages/restoran.html">
<meta property="og:image" content="https://GANTI_DENGAN_DOMAIN_FINAL/assets/images/GANTI_GAMBAR_PREVIEW.jpg">
<meta property="og:locale" content="id_ID">
<meta property="og:locale:alternate" content="en_US">
```
- **Yang boleh/tidak boleh diubah:** Ganti `og:site_name`, `og:title`, `og:description`, `og:url`, dan `og:image`. Pastikan URL `og:image` dapat diakses publik (HTTPS) dan rasio mendekati 1200×630 px.
- **Pemeriksaan:** Uji tautan halaman di alat debugger Open Graph setelah website tayang online.

#### F. Twitter/X Card
- **File aktual:** `pages/restoran.html`
- **Cari dengan Ctrl+F:** `name="twitter:`
- **KODE SAAT INI:**
```html
<meta name="twitter:card" content="summary_large_image">
<meta name="twitter:title" content="Restoran & Dining — Kirana Lodging | Svara Dining & Kopi Kala">
<meta name="twitter:description" content="Pengalaman bersantap di Svara Dining dan Kopi Kala Lounge: sarapan pagi harian, menu hidangan utama, kopi racikan, dan layanan kamar.">
<meta name="twitter:image" content="https://kiranalodging-demo.example/assets/images/09-restaurant-dining.jpg">
```
- **KODE PENGGANTI:**
```html
<meta name="twitter:card" content="summary_large_image">
<meta name="twitter:title" content="GANTI_DENGAN_JUDUL_HALAMAN">
<meta name="twitter:description" content="GANTI_DENGAN_DESKRIPSI_HALAMAN">
<meta name="twitter:image" content="https://GANTI_DENGAN_DOMAIN_FINAL/assets/images/GANTI_GAMBAR_PREVIEW.jpg">
```
- **Yang boleh/tidak boleh diubah:** Pertahankan `summary_large_image`; ubah judul, deskripsi, dan URL gambar absolut.
- **Pemeriksaan:** Pastikan URL gambar valid dan tidak memakai domain demo.

#### G. Heading Utama (H1)
- **File aktual:** `pages/restoran.html`
- **Cari dengan Ctrl+F:** `<h1`
- **KODE SAAT INI:**
```html
<h1 data-i18n="din_h1">Cita Rasa Lokal di Svara & Kopi Kala</h1>
```
- **KODE PENGGANTI:**
```html
<h1 data-i18n="din_h1">GANTI_DENGAN_JUDUL_UTAMA_HALAMAN</h1>
```
- **Yang boleh/tidak boleh diubah:** Pertahankan atribut `data-i18n="..."` agar fitur bilingual tetap sinkron, dan ubah pula nilai terjemahannya di `assets/js/translations.js` (bagian `id` dan `en`). Pastikan hanya ada satu `<h1>` per halaman.
- **Pemeriksaan:** Periksa di kedua bahasa (ID dan EN) bahwa judul tampil proporsional dan tidak memicu overflow horizontal.

#### H. Gambar Utama & Alt Text
- **File aktual:** `pages/restoran.html`
- **Cari dengan Ctrl+F:** `<img `
- **KODE SAAT INI:**
```html
<img src="../assets/images/09-restaurant-dining.jpg" data-i18n-alt="img_09_alt" alt="Restoran Svara Dining" width="1200" height="850">
```
- **KODE PENGGANTI:**
```html
<img src="../assets/images/09-restaurant-dining.jpg" data-i18n-alt="GANTI_DENGAN_DESKRIPSI_FOTO_AKTUAL" alt="GANTI_DENGAN_DESKRIPSI_FOTO_AKTUAL" width="1200" height="850">
```
- **Yang boleh/tidak boleh diubah:** Pertahankan `src`, `data-i18n-alt`, `width`, `height`, dan `loading`. Ganti teks `alt` serta entri `img_XX_alt` (ID & EN) di `assets/js/translations.js` agar sesuai foto pengganti.
- **Pemeriksaan:** Matikan gambar atau periksa atribut `alt` di DevTools (`F12`).

#### I. Favicon
- **File aktual:** `pages/restoran.html`
- **Cari dengan Ctrl+F:** `rel="icon"`
- **KODE SAAT INI:**
```html
<link rel="icon" type="image/svg+xml" href="../favicon.svg">
```
- **KODE PENGGANTI:**
```html
<link rel="icon" type="image/svg+xml" href="../favicon.svg">
```
- **Yang boleh/tidak boleh diubah:** Ganti file `favicon.svg` di folder root dengan logo ikon pelanggan; pertahankan path relatif.
- **Pemeriksaan:** Cek ikon pada tab browser setelah hard refresh (`Ctrl+Shift+R`).

#### J. Breadcrumb & Internal Link
- **File aktual:** `pages/restoran.html`
- **Cari dengan Ctrl+F:** `class="breadcrumb"`
- **KODE SAAT INI:**
```html
<nav class="breadcrumb" aria-label="Breadcrumb"><a href="../index.html" data-i18n="breadcrumb_home">Beranda</a><span>/</span><span data-i18n="nav_dining">Restoran</span></nav>
```
- **KODE PENGGANTI:**
```html
<nav class="breadcrumb" aria-label="Breadcrumb"><a href="../index.html" data-i18n="breadcrumb_home">Beranda</a><span>/</span><span data-i18n="nav_dining">Restoran</span></nav>
```
- **Yang boleh/tidak boleh diubah:** Pertahankan path relatif `../index.html` bila struktur folder tetap sama; jika nama file diubah, perbarui semua tautan di header, footer, breadcrumb, dan `sitemap.xml`.
- **Pemeriksaan:** Klik setiap tautan breadcrumb untuk memastikan kembali ke halaman tujuan tanpa error 404.

#### K. Structured Data / JSON-LD
- **Status:** **TIDAK DIGUNAKAN** pada halaman ini (JSON-LD `Hotel` utama dipasang di `index.html`).
### Halaman 07. Paket Menginap (`pages/paket.html`)

#### A. Title Tag
- **File aktual:** `pages/paket.html`
- **Cari dengan Ctrl+F:** `<title>`
- **KODE SAAT INI:**
```html
<title>Paket Menginap — Kirana Lodging | Akhir Pekan, Bisnis & Pasangan</title>
```
- **KODE PENGGANTI:**
```html
<title>GANTI_DENGAN_JUDUL_UNIK_HALAMAN — GANTI_NAMA_HOTEL</title>
```
- **Yang boleh/tidak boleh diubah:** Ubah teks di antara `<title>` dan `</title>`. Jangan menghapus tag pembuka/penutup. Sinkronkan juga kunci `meta_packages_title` (ID & EN) di `assets/js/translations.js`.
- **Pemeriksaan:** Buka halaman di browser, cek judul pada tab browser dan View Page Source (`Ctrl+U`).

#### B. Meta Description
- **File aktual:** `pages/paket.html`
- **Cari dengan Ctrl+F:** `name="description"`
- **KODE SAAT INI:**
```html
<meta name="description" content="Paket menginap terkurasi di Kirana Lodging dengan benefit sarapan, perawatan spa, kopi sore, dan ketentuan berlaku yang transparan.">
```
- **KODE PENGGANTI:**
```html
<meta name="description" content="GANTI_DENGAN_DESKRIPSI_UNIK_BISNIS_DAN_HALAMAN_140_160_KARAKTER">
```
- **Yang boleh/tidak boleh diubah:** Ubah hanya nilai atribut `content`. Pertahankan `name="description"`. Perbarui juga kunci `meta_packages_desc` (ID & EN) di `assets/js/translations.js`.
- **Pemeriksaan:** Pastikan tag muncul satu kali dan tidak terpotong di source halaman.

#### C. Canonical URL
- **File aktual:** `pages/paket.html`
- **Cari dengan Ctrl+F:** `rel="canonical"`
- **KODE SAAT INI:**
```html
<link rel="canonical" href="https://kiranalodging-demo.example/pages/paket.html">
```
- **KODE PENGGANTI:**
```html
<link rel="canonical" href="https://GANTI_DENGAN_DOMAIN_FINAL/pages/paket.html">
```
- **Yang boleh/tidak boleh diubah:** Ganti domain `https://kiranalodging-demo.example` dengan domain produksi HTTPS final milik pelanggan. Jangan mengubah struktur URL relatif halaman tanpa memperbarui seluruh menu dan `sitemap.xml`.
- **Pemeriksaan:** Pastikan canonical menunjuk tepat ke URL halaman itu sendiri.

#### D. Meta Robots
- **File aktual:** `pages/paket.html`
- **Cari dengan Ctrl+F:** `name="robots"`
- **KODE SAAT INI:**
```html
<meta name="robots" content="index, follow">
```
- **KODE PENGGANTI:**
```html
<meta name="robots" content="index, follow">
```
- **Yang boleh/tidak boleh diubah:** Untuk halaman publik produksi biarkan `index, follow`. Jika situs masih dalam tahap uji privat, ubah sementara menjadi `noindex, nofollow` lalu kembalikan saat rilis.
- **Pemeriksaan:** Pastikan tidak ada `noindex` yang tertinggal setelah website diluncurkan.

#### E. Open Graph
- **File aktual:** `pages/paket.html`
- **Cari dengan Ctrl+F:** `property="og:`
- **KODE SAAT INI:**
```html
<meta property="og:type" content="website">
<meta property="og:site_name" content="Kirana Lodging">
<meta property="og:title" content="Paket Menginap — Kirana Lodging | Akhir Pekan, Bisnis & Pasangan">
<meta property="og:description" content="Paket menginap terkurasi di Kirana Lodging dengan benefit sarapan, perawatan spa, kopi sore, dan ketentuan berlaku yang transparan.">
<meta property="og:url" content="https://kiranalodging-demo.example/pages/paket.html">
<meta property="og:image" content="https://kiranalodging-demo.example/assets/images/06-family-suite.jpg">
<meta property="og:locale" content="id_ID">
<meta property="og:locale:alternate" content="en_US">
```
- **KODE PENGGANTI:**
```html
<meta property="og:type" content="website">
<meta property="og:site_name" content="GANTI_NAMA_HOTEL">
<meta property="og:title" content="GANTI_DENGAN_JUDUL_HALAMAN">
<meta property="og:description" content="GANTI_DENGAN_DESKRIPSI_HALAMAN">
<meta property="og:url" content="https://GANTI_DENGAN_DOMAIN_FINAL/pages/paket.html">
<meta property="og:image" content="https://GANTI_DENGAN_DOMAIN_FINAL/assets/images/GANTI_GAMBAR_PREVIEW.jpg">
<meta property="og:locale" content="id_ID">
<meta property="og:locale:alternate" content="en_US">
```
- **Yang boleh/tidak boleh diubah:** Ganti `og:site_name`, `og:title`, `og:description`, `og:url`, dan `og:image`. Pastikan URL `og:image` dapat diakses publik (HTTPS) dan rasio mendekati 1200×630 px.
- **Pemeriksaan:** Uji tautan halaman di alat debugger Open Graph setelah website tayang online.

#### F. Twitter/X Card
- **File aktual:** `pages/paket.html`
- **Cari dengan Ctrl+F:** `name="twitter:`
- **KODE SAAT INI:**
```html
<meta name="twitter:card" content="summary_large_image">
<meta name="twitter:title" content="Paket Menginap — Kirana Lodging | Akhir Pekan, Bisnis & Pasangan">
<meta name="twitter:description" content="Paket menginap terkurasi di Kirana Lodging dengan benefit sarapan, perawatan spa, kopi sore, dan ketentuan berlaku yang transparan.">
<meta name="twitter:image" content="https://kiranalodging-demo.example/assets/images/06-family-suite.jpg">
```
- **KODE PENGGANTI:**
```html
<meta name="twitter:card" content="summary_large_image">
<meta name="twitter:title" content="GANTI_DENGAN_JUDUL_HALAMAN">
<meta name="twitter:description" content="GANTI_DENGAN_DESKRIPSI_HALAMAN">
<meta name="twitter:image" content="https://GANTI_DENGAN_DOMAIN_FINAL/assets/images/GANTI_GAMBAR_PREVIEW.jpg">
```
- **Yang boleh/tidak boleh diubah:** Pertahankan `summary_large_image`; ubah judul, deskripsi, dan URL gambar absolut.
- **Pemeriksaan:** Pastikan URL gambar valid dan tidak memakai domain demo.

#### G. Heading Utama (H1)
- **File aktual:** `pages/paket.html`
- **Cari dengan Ctrl+F:** `<h1`
- **KODE SAAT INI:**
```html
<h1 data-i18n="pkg_h1">Paket Terkurasi Sesuai Agenda Anda</h1>
```
- **KODE PENGGANTI:**
```html
<h1 data-i18n="pkg_h1">GANTI_DENGAN_JUDUL_UTAMA_HALAMAN</h1>
```
- **Yang boleh/tidak boleh diubah:** Pertahankan atribut `data-i18n="..."` agar fitur bilingual tetap sinkron, dan ubah pula nilai terjemahannya di `assets/js/translations.js` (bagian `id` dan `en`). Pastikan hanya ada satu `<h1>` per halaman.
- **Pemeriksaan:** Periksa di kedua bahasa (ID dan EN) bahwa judul tampil proporsional dan tidak memicu overflow horizontal.

#### H. Gambar Utama & Alt Text
- **File aktual:** `pages/paket.html`
- **Cari dengan Ctrl+F:** `<img `
- **KODE SAAT INI:**
```html

```
- **KODE PENGGANTI:**
```html

```
- **Yang boleh/tidak boleh diubah:** Pertahankan `src`, `data-i18n-alt`, `width`, `height`, dan `loading`. Ganti teks `alt` serta entri `img_XX_alt` (ID & EN) di `assets/js/translations.js` agar sesuai foto pengganti.
- **Pemeriksaan:** Matikan gambar atau periksa atribut `alt` di DevTools (`F12`).

#### I. Favicon
- **File aktual:** `pages/paket.html`
- **Cari dengan Ctrl+F:** `rel="icon"`
- **KODE SAAT INI:**
```html
<link rel="icon" type="image/svg+xml" href="../favicon.svg">
```
- **KODE PENGGANTI:**
```html
<link rel="icon" type="image/svg+xml" href="../favicon.svg">
```
- **Yang boleh/tidak boleh diubah:** Ganti file `favicon.svg` di folder root dengan logo ikon pelanggan; pertahankan path relatif.
- **Pemeriksaan:** Cek ikon pada tab browser setelah hard refresh (`Ctrl+Shift+R`).

#### J. Breadcrumb & Internal Link
- **File aktual:** `pages/paket.html`
- **Cari dengan Ctrl+F:** `class="breadcrumb"`
- **KODE SAAT INI:**
```html
<nav class="breadcrumb" aria-label="Breadcrumb"><a href="../index.html" data-i18n="breadcrumb_home">Beranda</a><span>/</span><span data-i18n="nav_packages">Paket</span></nav>
```
- **KODE PENGGANTI:**
```html
<nav class="breadcrumb" aria-label="Breadcrumb"><a href="../index.html" data-i18n="breadcrumb_home">Beranda</a><span>/</span><span data-i18n="nav_packages">Paket</span></nav>
```
- **Yang boleh/tidak boleh diubah:** Pertahankan path relatif `../index.html` bila struktur folder tetap sama; jika nama file diubah, perbarui semua tautan di header, footer, breadcrumb, dan `sitemap.xml`.
- **Pemeriksaan:** Klik setiap tautan breadcrumb untuk memastikan kembali ke halaman tujuan tanpa error 404.

#### K. Structured Data / JSON-LD
- **Status:** **TIDAK DIGUNAKAN** pada halaman ini (JSON-LD `Hotel` utama dipasang di `index.html`).
### Halaman 08. Pengalaman & Aktivitas (`pages/pengalaman.html`)

#### A. Title Tag
- **File aktual:** `pages/pengalaman.html`
- **Cari dengan Ctrl+F:** `<title>`
- **KODE SAAT INI:**
```html
<title>Pengalaman & Aktivitas — Kirana Lodging | Di Properti & Sekitar Kota</title>
```
- **KODE PENGGANTI:**
```html
<title>GANTI_DENGAN_JUDUL_UNIK_HALAMAN — GANTI_NAMA_HOTEL</title>
```
- **Yang boleh/tidak boleh diubah:** Ubah teks di antara `<title>` dan `</title>`. Jangan menghapus tag pembuka/penutup. Sinkronkan juga kunci `meta_experiences_title` (ID & EN) di `assets/js/translations.js`.
- **Pemeriksaan:** Buka halaman di browser, cek judul pada tab browser dan View Page Source (`Ctrl+U`).

#### B. Meta Description
- **File aktual:** `pages/pengalaman.html`
- **Cari dengan Ctrl+F:** `name="description"`
- **KODE SAAT INI:**
```html
<meta name="description" content="Aktivitas di dalam properti serta panduan kuliner lokal, budaya, sejarah, dan kawasan kreatif di sekitar Kirana Lodging.">
```
- **KODE PENGGANTI:**
```html
<meta name="description" content="GANTI_DENGAN_DESKRIPSI_UNIK_BISNIS_DAN_HALAMAN_140_160_KARAKTER">
```
- **Yang boleh/tidak boleh diubah:** Ubah hanya nilai atribut `content`. Pertahankan `name="description"`. Perbarui juga kunci `meta_experiences_desc` (ID & EN) di `assets/js/translations.js`.
- **Pemeriksaan:** Pastikan tag muncul satu kali dan tidak terpotong di source halaman.

#### C. Canonical URL
- **File aktual:** `pages/pengalaman.html`
- **Cari dengan Ctrl+F:** `rel="canonical"`
- **KODE SAAT INI:**
```html
<link rel="canonical" href="https://kiranalodging-demo.example/pages/pengalaman.html">
```
- **KODE PENGGANTI:**
```html
<link rel="canonical" href="https://GANTI_DENGAN_DOMAIN_FINAL/pages/pengalaman.html">
```
- **Yang boleh/tidak boleh diubah:** Ganti domain `https://kiranalodging-demo.example` dengan domain produksi HTTPS final milik pelanggan. Jangan mengubah struktur URL relatif halaman tanpa memperbarui seluruh menu dan `sitemap.xml`.
- **Pemeriksaan:** Pastikan canonical menunjuk tepat ke URL halaman itu sendiri.

#### D. Meta Robots
- **File aktual:** `pages/pengalaman.html`
- **Cari dengan Ctrl+F:** `name="robots"`
- **KODE SAAT INI:**
```html
<meta name="robots" content="index, follow">
```
- **KODE PENGGANTI:**
```html
<meta name="robots" content="index, follow">
```
- **Yang boleh/tidak boleh diubah:** Untuk halaman publik produksi biarkan `index, follow`. Jika situs masih dalam tahap uji privat, ubah sementara menjadi `noindex, nofollow` lalu kembalikan saat rilis.
- **Pemeriksaan:** Pastikan tidak ada `noindex` yang tertinggal setelah website diluncurkan.

#### E. Open Graph
- **File aktual:** `pages/pengalaman.html`
- **Cari dengan Ctrl+F:** `property="og:`
- **KODE SAAT INI:**
```html
<meta property="og:type" content="website">
<meta property="og:site_name" content="Kirana Lodging">
<meta property="og:title" content="Pengalaman & Aktivitas — Kirana Lodging | Di Properti & Sekitar Kota">
<meta property="og:description" content="Aktivitas di dalam properti serta panduan kuliner lokal, budaya, sejarah, dan kawasan kreatif di sekitar Kirana Lodging.">
<meta property="og:url" content="https://kiranalodging-demo.example/pages/pengalaman.html">
<meta property="og:image" content="https://kiranalodging-demo.example/assets/images/11-lounge-bar.jpg">
<meta property="og:locale" content="id_ID">
<meta property="og:locale:alternate" content="en_US">
```
- **KODE PENGGANTI:**
```html
<meta property="og:type" content="website">
<meta property="og:site_name" content="GANTI_NAMA_HOTEL">
<meta property="og:title" content="GANTI_DENGAN_JUDUL_HALAMAN">
<meta property="og:description" content="GANTI_DENGAN_DESKRIPSI_HALAMAN">
<meta property="og:url" content="https://GANTI_DENGAN_DOMAIN_FINAL/pages/pengalaman.html">
<meta property="og:image" content="https://GANTI_DENGAN_DOMAIN_FINAL/assets/images/GANTI_GAMBAR_PREVIEW.jpg">
<meta property="og:locale" content="id_ID">
<meta property="og:locale:alternate" content="en_US">
```
- **Yang boleh/tidak boleh diubah:** Ganti `og:site_name`, `og:title`, `og:description`, `og:url`, dan `og:image`. Pastikan URL `og:image` dapat diakses publik (HTTPS) dan rasio mendekati 1200×630 px.
- **Pemeriksaan:** Uji tautan halaman di alat debugger Open Graph setelah website tayang online.

#### F. Twitter/X Card
- **File aktual:** `pages/pengalaman.html`
- **Cari dengan Ctrl+F:** `name="twitter:`
- **KODE SAAT INI:**
```html
<meta name="twitter:card" content="summary_large_image">
<meta name="twitter:title" content="Pengalaman & Aktivitas — Kirana Lodging | Di Properti & Sekitar Kota">
<meta name="twitter:description" content="Aktivitas di dalam properti serta panduan kuliner lokal, budaya, sejarah, dan kawasan kreatif di sekitar Kirana Lodging.">
<meta name="twitter:image" content="https://kiranalodging-demo.example/assets/images/11-lounge-bar.jpg">
```
- **KODE PENGGANTI:**
```html
<meta name="twitter:card" content="summary_large_image">
<meta name="twitter:title" content="GANTI_DENGAN_JUDUL_HALAMAN">
<meta name="twitter:description" content="GANTI_DENGAN_DESKRIPSI_HALAMAN">
<meta name="twitter:image" content="https://GANTI_DENGAN_DOMAIN_FINAL/assets/images/GANTI_GAMBAR_PREVIEW.jpg">
```
- **Yang boleh/tidak boleh diubah:** Pertahankan `summary_large_image`; ubah judul, deskripsi, dan URL gambar absolut.
- **Pemeriksaan:** Pastikan URL gambar valid dan tidak memakai domain demo.

#### G. Heading Utama (H1)
- **File aktual:** `pages/pengalaman.html`
- **Cari dengan Ctrl+F:** `<h1`
- **KODE SAAT INI:**
```html
<h1 data-i18n="exp_h1">Lebih dari Sekadar Tempat Tidur</h1>
```
- **KODE PENGGANTI:**
```html
<h1 data-i18n="exp_h1">GANTI_DENGAN_JUDUL_UTAMA_HALAMAN</h1>
```
- **Yang boleh/tidak boleh diubah:** Pertahankan atribut `data-i18n="..."` agar fitur bilingual tetap sinkron, dan ubah pula nilai terjemahannya di `assets/js/translations.js` (bagian `id` dan `en`). Pastikan hanya ada satu `<h1>` per halaman.
- **Pemeriksaan:** Periksa di kedua bahasa (ID dan EN) bahwa judul tampil proporsional dan tidak memicu overflow horizontal.

#### H. Gambar Utama & Alt Text
- **File aktual:** `pages/pengalaman.html`
- **Cari dengan Ctrl+F:** `<img `
- **KODE SAAT INI:**
```html
<img src="../assets/images/08-swimming-pool.jpg" data-i18n-alt="img_08_alt" alt="Pagi di tepi kolam" loading="lazy" width="600" height="450">
```
- **KODE PENGGANTI:**
```html
<img src="../assets/images/08-swimming-pool.jpg" data-i18n-alt="GANTI_DENGAN_DESKRIPSI_FOTO_AKTUAL" alt="GANTI_DENGAN_DESKRIPSI_FOTO_AKTUAL" loading="lazy" width="600" height="450">
```
- **Yang boleh/tidak boleh diubah:** Pertahankan `src`, `data-i18n-alt`, `width`, `height`, dan `loading`. Ganti teks `alt` serta entri `img_XX_alt` (ID & EN) di `assets/js/translations.js` agar sesuai foto pengganti.
- **Pemeriksaan:** Matikan gambar atau periksa atribut `alt` di DevTools (`F12`).

#### I. Favicon
- **File aktual:** `pages/pengalaman.html`
- **Cari dengan Ctrl+F:** `rel="icon"`
- **KODE SAAT INI:**
```html
<link rel="icon" type="image/svg+xml" href="../favicon.svg">
```
- **KODE PENGGANTI:**
```html
<link rel="icon" type="image/svg+xml" href="../favicon.svg">
```
- **Yang boleh/tidak boleh diubah:** Ganti file `favicon.svg` di folder root dengan logo ikon pelanggan; pertahankan path relatif.
- **Pemeriksaan:** Cek ikon pada tab browser setelah hard refresh (`Ctrl+Shift+R`).

#### J. Breadcrumb & Internal Link
- **File aktual:** `pages/pengalaman.html`
- **Cari dengan Ctrl+F:** `class="breadcrumb"`
- **KODE SAAT INI:**
```html
<nav class="breadcrumb" aria-label="Breadcrumb"><a href="../index.html" data-i18n="breadcrumb_home">Beranda</a><span>/</span><span data-i18n="nav_experiences">Aktivitas</span></nav>
```
- **KODE PENGGANTI:**
```html
<nav class="breadcrumb" aria-label="Breadcrumb"><a href="../index.html" data-i18n="breadcrumb_home">Beranda</a><span>/</span><span data-i18n="nav_experiences">Aktivitas</span></nav>
```
- **Yang boleh/tidak boleh diubah:** Pertahankan path relatif `../index.html` bila struktur folder tetap sama; jika nama file diubah, perbarui semua tautan di header, footer, breadcrumb, dan `sitemap.xml`.
- **Pemeriksaan:** Klik setiap tautan breadcrumb untuk memastikan kembali ke halaman tujuan tanpa error 404.

#### K. Structured Data / JSON-LD
- **Status:** **TIDAK DIGUNAKAN** pada halaman ini (JSON-LD `Hotel` utama dipasang di `index.html`).
### Halaman 09. Galeri Properti (`pages/galeri.html`)

#### A. Title Tag
- **File aktual:** `pages/galeri.html`
- **Cari dengan Ctrl+F:** `<title>`
- **KODE SAAT INI:**
```html
<title>Galeri Properti — Kirana Lodging | 14 Foto Kamar & Fasilitas</title>
```
- **KODE PENGGANTI:**
```html
<title>GANTI_DENGAN_JUDUL_UNIK_HALAMAN — GANTI_NAMA_HOTEL</title>
```
- **Yang boleh/tidak boleh diubah:** Ubah teks di antara `<title>` dan `</title>`. Jangan menghapus tag pembuka/penutup. Sinkronkan juga kunci `meta_gallery_title` (ID & EN) di `assets/js/translations.js`.
- **Pemeriksaan:** Buka halaman di browser, cek judul pada tab browser dan View Page Source (`Ctrl+U`).

#### B. Meta Description
- **File aktual:** `pages/galeri.html`
- **Cari dengan Ctrl+F:** `name="description"`
- **KODE SAAT INI:**
```html
<meta name="description" content="Dokumentasi 14 foto asli hotel Kirana Lodging: fasad, lobi, kamar, suite, kamar mandi, kolam renang, restoran, lounge, spa, gym, dan ruang rapat.">
```
- **KODE PENGGANTI:**
```html
<meta name="description" content="GANTI_DENGAN_DESKRIPSI_UNIK_BISNIS_DAN_HALAMAN_140_160_KARAKTER">
```
- **Yang boleh/tidak boleh diubah:** Ubah hanya nilai atribut `content`. Pertahankan `name="description"`. Perbarui juga kunci `meta_gallery_desc` (ID & EN) di `assets/js/translations.js`.
- **Pemeriksaan:** Pastikan tag muncul satu kali dan tidak terpotong di source halaman.

#### C. Canonical URL
- **File aktual:** `pages/galeri.html`
- **Cari dengan Ctrl+F:** `rel="canonical"`
- **KODE SAAT INI:**
```html
<link rel="canonical" href="https://kiranalodging-demo.example/pages/galeri.html">
```
- **KODE PENGGANTI:**
```html
<link rel="canonical" href="https://GANTI_DENGAN_DOMAIN_FINAL/pages/galeri.html">
```
- **Yang boleh/tidak boleh diubah:** Ganti domain `https://kiranalodging-demo.example` dengan domain produksi HTTPS final milik pelanggan. Jangan mengubah struktur URL relatif halaman tanpa memperbarui seluruh menu dan `sitemap.xml`.
- **Pemeriksaan:** Pastikan canonical menunjuk tepat ke URL halaman itu sendiri.

#### D. Meta Robots
- **File aktual:** `pages/galeri.html`
- **Cari dengan Ctrl+F:** `name="robots"`
- **KODE SAAT INI:**
```html
<meta name="robots" content="index, follow">
```
- **KODE PENGGANTI:**
```html
<meta name="robots" content="index, follow">
```
- **Yang boleh/tidak boleh diubah:** Untuk halaman publik produksi biarkan `index, follow`. Jika situs masih dalam tahap uji privat, ubah sementara menjadi `noindex, nofollow` lalu kembalikan saat rilis.
- **Pemeriksaan:** Pastikan tidak ada `noindex` yang tertinggal setelah website diluncurkan.

#### E. Open Graph
- **File aktual:** `pages/galeri.html`
- **Cari dengan Ctrl+F:** `property="og:`
- **KODE SAAT INI:**
```html
<meta property="og:type" content="website">
<meta property="og:site_name" content="Kirana Lodging">
<meta property="og:title" content="Galeri Properti — Kirana Lodging | 14 Foto Kamar & Fasilitas">
<meta property="og:description" content="Dokumentasi 14 foto asli hotel Kirana Lodging: fasad, lobi, kamar, suite, kamar mandi, kolam renang, restoran, lounge, spa, gym, dan ruang rapat.">
<meta property="og:url" content="https://kiranalodging-demo.example/pages/galeri.html">
<meta property="og:image" content="https://kiranalodging-demo.example/assets/images/01-hero-facade.jpg">
<meta property="og:locale" content="id_ID">
<meta property="og:locale:alternate" content="en_US">
```
- **KODE PENGGANTI:**
```html
<meta property="og:type" content="website">
<meta property="og:site_name" content="GANTI_NAMA_HOTEL">
<meta property="og:title" content="GANTI_DENGAN_JUDUL_HALAMAN">
<meta property="og:description" content="GANTI_DENGAN_DESKRIPSI_HALAMAN">
<meta property="og:url" content="https://GANTI_DENGAN_DOMAIN_FINAL/pages/galeri.html">
<meta property="og:image" content="https://GANTI_DENGAN_DOMAIN_FINAL/assets/images/GANTI_GAMBAR_PREVIEW.jpg">
<meta property="og:locale" content="id_ID">
<meta property="og:locale:alternate" content="en_US">
```
- **Yang boleh/tidak boleh diubah:** Ganti `og:site_name`, `og:title`, `og:description`, `og:url`, dan `og:image`. Pastikan URL `og:image` dapat diakses publik (HTTPS) dan rasio mendekati 1200×630 px.
- **Pemeriksaan:** Uji tautan halaman di alat debugger Open Graph setelah website tayang online.

#### F. Twitter/X Card
- **File aktual:** `pages/galeri.html`
- **Cari dengan Ctrl+F:** `name="twitter:`
- **KODE SAAT INI:**
```html
<meta name="twitter:card" content="summary_large_image">
<meta name="twitter:title" content="Galeri Properti — Kirana Lodging | 14 Foto Kamar & Fasilitas">
<meta name="twitter:description" content="Dokumentasi 14 foto asli hotel Kirana Lodging: fasad, lobi, kamar, suite, kamar mandi, kolam renang, restoran, lounge, spa, gym, dan ruang rapat.">
<meta name="twitter:image" content="https://kiranalodging-demo.example/assets/images/01-hero-facade.jpg">
```
- **KODE PENGGANTI:**
```html
<meta name="twitter:card" content="summary_large_image">
<meta name="twitter:title" content="GANTI_DENGAN_JUDUL_HALAMAN">
<meta name="twitter:description" content="GANTI_DENGAN_DESKRIPSI_HALAMAN">
<meta name="twitter:image" content="https://GANTI_DENGAN_DOMAIN_FINAL/assets/images/GANTI_GAMBAR_PREVIEW.jpg">
```
- **Yang boleh/tidak boleh diubah:** Pertahankan `summary_large_image`; ubah judul, deskripsi, dan URL gambar absolut.
- **Pemeriksaan:** Pastikan URL gambar valid dan tidak memakai domain demo.

#### G. Heading Utama (H1)
- **File aktual:** `pages/galeri.html`
- **Cari dengan Ctrl+F:** `<h1`
- **KODE SAAT INI:**
```html
<h1 data-i18n="gal_h1">14 Potret Asli Kirana Lodging</h1>
```
- **KODE PENGGANTI:**
```html
<h1 data-i18n="gal_h1">GANTI_DENGAN_JUDUL_UTAMA_HALAMAN</h1>
```
- **Yang boleh/tidak boleh diubah:** Pertahankan atribut `data-i18n="..."` agar fitur bilingual tetap sinkron, dan ubah pula nilai terjemahannya di `assets/js/translations.js` (bagian `id` dan `en`). Pastikan hanya ada satu `<h1>` per halaman.
- **Pemeriksaan:** Periksa di kedua bahasa (ID dan EN) bahwa judul tampil proporsional dan tidak memicu overflow horizontal.

#### H. Gambar Utama & Alt Text
- **File aktual:** `pages/galeri.html`
- **Cari dengan Ctrl+F:** `<img `
- **KODE SAAT INI:**
```html
<img src="../assets/images/01-hero-facade.jpg" alt="" data-i18n-alt="img_01_alt" loading="lazy" width="600" height="450">
```
- **KODE PENGGANTI:**
```html
<img src="../assets/images/01-hero-facade.jpg" alt="GANTI_DENGAN_DESKRIPSI_FOTO_AKTUAL" data-i18n-alt="GANTI_DENGAN_DESKRIPSI_FOTO_AKTUAL" loading="lazy" width="600" height="450">
```
- **Yang boleh/tidak boleh diubah:** Pertahankan `src`, `data-i18n-alt`, `width`, `height`, dan `loading`. Ganti teks `alt` serta entri `img_XX_alt` (ID & EN) di `assets/js/translations.js` agar sesuai foto pengganti.
- **Pemeriksaan:** Matikan gambar atau periksa atribut `alt` di DevTools (`F12`).

#### I. Favicon
- **File aktual:** `pages/galeri.html`
- **Cari dengan Ctrl+F:** `rel="icon"`
- **KODE SAAT INI:**
```html
<link rel="icon" type="image/svg+xml" href="../favicon.svg">
```
- **KODE PENGGANTI:**
```html
<link rel="icon" type="image/svg+xml" href="../favicon.svg">
```
- **Yang boleh/tidak boleh diubah:** Ganti file `favicon.svg` di folder root dengan logo ikon pelanggan; pertahankan path relatif.
- **Pemeriksaan:** Cek ikon pada tab browser setelah hard refresh (`Ctrl+Shift+R`).

#### J. Breadcrumb & Internal Link
- **File aktual:** `pages/galeri.html`
- **Cari dengan Ctrl+F:** `class="breadcrumb"`
- **KODE SAAT INI:**
```html
<nav class="breadcrumb" aria-label="Breadcrumb"><a href="../index.html" data-i18n="breadcrumb_home">Beranda</a><span>/</span><span data-i18n="nav_gallery">Galeri</span></nav>
```
- **KODE PENGGANTI:**
```html
<nav class="breadcrumb" aria-label="Breadcrumb"><a href="../index.html" data-i18n="breadcrumb_home">Beranda</a><span>/</span><span data-i18n="nav_gallery">Galeri</span></nav>
```
- **Yang boleh/tidak boleh diubah:** Pertahankan path relatif `../index.html` bila struktur folder tetap sama; jika nama file diubah, perbarui semua tautan di header, footer, breadcrumb, dan `sitemap.xml`.
- **Pemeriksaan:** Klik setiap tautan breadcrumb untuk memastikan kembali ke halaman tujuan tanpa error 404.

#### K. Structured Data / JSON-LD
- **Status:** **TIDAK DIGUNAKAN** pada halaman ini (JSON-LD `Hotel` utama dipasang di `index.html`).
### Halaman 10. Penawaran Khusus & FAQ (`pages/penawaran.html`)

#### A. Title Tag
- **File aktual:** `pages/penawaran.html`
- **Cari dengan Ctrl+F:** `<title>`
- **KODE SAAT INI:**
```html
<title>Penawaran Khusus & FAQ — Kirana Lodging | Promo Menginap</title>
```
- **KODE PENGGANTI:**
```html
<title>GANTI_DENGAN_JUDUL_UNIK_HALAMAN — GANTI_NAMA_HOTEL</title>
```
- **Yang boleh/tidak boleh diubah:** Ubah teks di antara `<title>` dan `</title>`. Jangan menghapus tag pembuka/penutup. Sinkronkan juga kunci `meta_offers_title` (ID & EN) di `assets/js/translations.js`.
- **Pemeriksaan:** Buka halaman di browser, cek judul pada tab browser dan View Page Source (`Ctrl+U`).

#### B. Meta Description
- **File aktual:** `pages/penawaran.html`
- **Cari dengan Ctrl+F:** `name="description"`
- **KODE SAAT INI:**
```html
<meta name="description" content="Promo musiman Kirana Lodging dengan kode yang dapat disalin, ketentuan menginap, dan daftar pertanyaan umum (FAQ).">
```
- **KODE PENGGANTI:**
```html
<meta name="description" content="GANTI_DENGAN_DESKRIPSI_UNIK_BISNIS_DAN_HALAMAN_140_160_KARAKTER">
```
- **Yang boleh/tidak boleh diubah:** Ubah hanya nilai atribut `content`. Pertahankan `name="description"`. Perbarui juga kunci `meta_offers_desc` (ID & EN) di `assets/js/translations.js`.
- **Pemeriksaan:** Pastikan tag muncul satu kali dan tidak terpotong di source halaman.

#### C. Canonical URL
- **File aktual:** `pages/penawaran.html`
- **Cari dengan Ctrl+F:** `rel="canonical"`
- **KODE SAAT INI:**
```html
<link rel="canonical" href="https://kiranalodging-demo.example/pages/penawaran.html">
```
- **KODE PENGGANTI:**
```html
<link rel="canonical" href="https://GANTI_DENGAN_DOMAIN_FINAL/pages/penawaran.html">
```
- **Yang boleh/tidak boleh diubah:** Ganti domain `https://kiranalodging-demo.example` dengan domain produksi HTTPS final milik pelanggan. Jangan mengubah struktur URL relatif halaman tanpa memperbarui seluruh menu dan `sitemap.xml`.
- **Pemeriksaan:** Pastikan canonical menunjuk tepat ke URL halaman itu sendiri.

#### D. Meta Robots
- **File aktual:** `pages/penawaran.html`
- **Cari dengan Ctrl+F:** `name="robots"`
- **KODE SAAT INI:**
```html
<meta name="robots" content="index, follow">
```
- **KODE PENGGANTI:**
```html
<meta name="robots" content="index, follow">
```
- **Yang boleh/tidak boleh diubah:** Untuk halaman publik produksi biarkan `index, follow`. Jika situs masih dalam tahap uji privat, ubah sementara menjadi `noindex, nofollow` lalu kembalikan saat rilis.
- **Pemeriksaan:** Pastikan tidak ada `noindex` yang tertinggal setelah website diluncurkan.

#### E. Open Graph
- **File aktual:** `pages/penawaran.html`
- **Cari dengan Ctrl+F:** `property="og:`
- **KODE SAAT INI:**
```html
<meta property="og:type" content="website">
<meta property="og:site_name" content="Kirana Lodging">
<meta property="og:title" content="Penawaran Khusus & FAQ — Kirana Lodging | Promo Menginap">
<meta property="og:description" content="Promo musiman Kirana Lodging dengan kode yang dapat disalin, ketentuan menginap, dan daftar pertanyaan umum (FAQ).">
<meta property="og:url" content="https://kiranalodging-demo.example/pages/penawaran.html">
<meta property="og:image" content="https://kiranalodging-demo.example/assets/images/01-hero-facade.jpg">
<meta property="og:locale" content="id_ID">
<meta property="og:locale:alternate" content="en_US">
```
- **KODE PENGGANTI:**
```html
<meta property="og:type" content="website">
<meta property="og:site_name" content="GANTI_NAMA_HOTEL">
<meta property="og:title" content="GANTI_DENGAN_JUDUL_HALAMAN">
<meta property="og:description" content="GANTI_DENGAN_DESKRIPSI_HALAMAN">
<meta property="og:url" content="https://GANTI_DENGAN_DOMAIN_FINAL/pages/penawaran.html">
<meta property="og:image" content="https://GANTI_DENGAN_DOMAIN_FINAL/assets/images/GANTI_GAMBAR_PREVIEW.jpg">
<meta property="og:locale" content="id_ID">
<meta property="og:locale:alternate" content="en_US">
```
- **Yang boleh/tidak boleh diubah:** Ganti `og:site_name`, `og:title`, `og:description`, `og:url`, dan `og:image`. Pastikan URL `og:image` dapat diakses publik (HTTPS) dan rasio mendekati 1200×630 px.
- **Pemeriksaan:** Uji tautan halaman di alat debugger Open Graph setelah website tayang online.

#### F. Twitter/X Card
- **File aktual:** `pages/penawaran.html`
- **Cari dengan Ctrl+F:** `name="twitter:`
- **KODE SAAT INI:**
```html
<meta name="twitter:card" content="summary_large_image">
<meta name="twitter:title" content="Penawaran Khusus & FAQ — Kirana Lodging | Promo Menginap">
<meta name="twitter:description" content="Promo musiman Kirana Lodging dengan kode yang dapat disalin, ketentuan menginap, dan daftar pertanyaan umum (FAQ).">
<meta name="twitter:image" content="https://kiranalodging-demo.example/assets/images/01-hero-facade.jpg">
```
- **KODE PENGGANTI:**
```html
<meta name="twitter:card" content="summary_large_image">
<meta name="twitter:title" content="GANTI_DENGAN_JUDUL_HALAMAN">
<meta name="twitter:description" content="GANTI_DENGAN_DESKRIPSI_HALAMAN">
<meta name="twitter:image" content="https://GANTI_DENGAN_DOMAIN_FINAL/assets/images/GANTI_GAMBAR_PREVIEW.jpg">
```
- **Yang boleh/tidak boleh diubah:** Pertahankan `summary_large_image`; ubah judul, deskripsi, dan URL gambar absolut.
- **Pemeriksaan:** Pastikan URL gambar valid dan tidak memakai domain demo.

#### G. Heading Utama (H1)
- **File aktual:** `pages/penawaran.html`
- **Cari dengan Ctrl+F:** `<h1`
- **KODE SAAT INI:**
```html
<h1 data-i18n="off_h1">Promo Menginap & Pertanyaan Umum</h1>
```
- **KODE PENGGANTI:**
```html
<h1 data-i18n="off_h1">GANTI_DENGAN_JUDUL_UTAMA_HALAMAN</h1>
```
- **Yang boleh/tidak boleh diubah:** Pertahankan atribut `data-i18n="..."` agar fitur bilingual tetap sinkron, dan ubah pula nilai terjemahannya di `assets/js/translations.js` (bagian `id` dan `en`). Pastikan hanya ada satu `<h1>` per halaman.
- **Pemeriksaan:** Periksa di kedua bahasa (ID dan EN) bahwa judul tampil proporsional dan tidak memicu overflow horizontal.

#### H. Gambar Utama & Alt Text
- **File aktual:** `pages/penawaran.html`
- **Cari dengan Ctrl+F:** `<img `
- **KODE SAAT INI:**
```html

```
- **KODE PENGGANTI:**
```html

```
- **Yang boleh/tidak boleh diubah:** Pertahankan `src`, `data-i18n-alt`, `width`, `height`, dan `loading`. Ganti teks `alt` serta entri `img_XX_alt` (ID & EN) di `assets/js/translations.js` agar sesuai foto pengganti.
- **Pemeriksaan:** Matikan gambar atau periksa atribut `alt` di DevTools (`F12`).

#### I. Favicon
- **File aktual:** `pages/penawaran.html`
- **Cari dengan Ctrl+F:** `rel="icon"`
- **KODE SAAT INI:**
```html
<link rel="icon" type="image/svg+xml" href="../favicon.svg">
```
- **KODE PENGGANTI:**
```html
<link rel="icon" type="image/svg+xml" href="../favicon.svg">
```
- **Yang boleh/tidak boleh diubah:** Ganti file `favicon.svg` di folder root dengan logo ikon pelanggan; pertahankan path relatif.
- **Pemeriksaan:** Cek ikon pada tab browser setelah hard refresh (`Ctrl+Shift+R`).

#### J. Breadcrumb & Internal Link
- **File aktual:** `pages/penawaran.html`
- **Cari dengan Ctrl+F:** `class="breadcrumb"`
- **KODE SAAT INI:**
```html
<nav class="breadcrumb" aria-label="Breadcrumb"><a href="../index.html" data-i18n="breadcrumb_home">Beranda</a><span>/</span><span data-i18n="nav_offers">Promo</span></nav>
```
- **KODE PENGGANTI:**
```html
<nav class="breadcrumb" aria-label="Breadcrumb"><a href="../index.html" data-i18n="breadcrumb_home">Beranda</a><span>/</span><span data-i18n="nav_offers">Promo</span></nav>
```
- **Yang boleh/tidak boleh diubah:** Pertahankan path relatif `../index.html` bila struktur folder tetap sama; jika nama file diubah, perbarui semua tautan di header, footer, breadcrumb, dan `sitemap.xml`.
- **Pemeriksaan:** Klik setiap tautan breadcrumb untuk memastikan kembali ke halaman tujuan tanpa error 404.

#### K. Structured Data / JSON-LD
- **Status:** **TIDAK DIGUNAKAN** pada halaman ini (JSON-LD `Hotel` utama dipasang di `index.html`).


---

## 8. Technical SEO (`sitemap.xml` & `robots.txt`)

- **`sitemap.xml`:** Ganti seluruh URL `https://kiranalodging-demo.example/` dengan domain final HTTPS pelanggan.
- **`robots.txt`:** Ganti baris `Sitemap: https://kiranalodging-demo.example/sitemap.xml` dengan domain final.
- **Search Console:** Setelah domain aktif, verifikasi kepemilikan di Google Search Console dan kirim URL `sitemap.xml` secara manual.

---

## 9. Pengemasan & Publikasi

1. Pastikan folder `Kirana_Lodging_WEBSITE/` telah diperbarui seluruh data dan foto aslinya.
2. Unggah **isi folder** `Kirana_Lodging_WEBSITE/` ke direktori publik (`public_html` atau root hosting statis seperti Netlify/Vercel/Cloudflare Pages).
3. Aktifkan SSL/HTTPS pada hosting agar `canonical`, `og:image`, dan `sitemap.xml` sesuai.
4. Uji seluruh 10 halaman di desktop, tablet, dan HP setelah publikasi.
