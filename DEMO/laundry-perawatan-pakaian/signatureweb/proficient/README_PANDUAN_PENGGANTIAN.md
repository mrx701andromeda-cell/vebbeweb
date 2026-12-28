# Panduan Penggantian Konten, Foto & SEO — Bening Laundry (D095)

Panduan ini disusun mengikuti struktur folder **sebenarnya** dari paket statis `BENING_LAUNDRY_WEBSITE/`.

> **Penting:** Situs ini bersifat **bilingual (ID default / EN)** dan menghidrasi teks dari `assets/js/translations.js` saat browser memuat halaman. Karena itu, **setiap perubahan teks/SEO di HTML harus disinkronkan juga dengan kunci `data-i18n` di `assets/js/translations.js`** agar tidak tertimpa kembali oleh teks demo.

---

## 1. Struktur Folder Proyek
```text
BENING_LAUNDRY_WEBSITE/
├── index.html
├── favicon.svg
├── sitemap.xml
├── robots.txt
├── README.md
├── README_PANDUAN_PENGGANTIAN.md
├── README_TEKNIS.md
├── KONFIGURASI_DAN_INTEGRASI.md
├── CHECKLIST_SEBELUM_PUBLIKASI.md
├── assets/
│   ├── css/style.css
│   ├── icons/emblem.svg
│   ├── images/            (14 foto lokal .webp)
│   └── js/
│       ├── translations.js
│       └── main.js
└── pages/
    ├── tentang.html
    ├── layanan.html
    ├── detail-perawatan.html
    ├── harga.html
    ├── alur-pemesanan.html
    ├── pickup-delivery.html
    ├── standar-penanganan.html
    ├── paket-langganan.html
    └── galeri-fasilitas.html
```

## 2. Mengganti Identitas Bisnis & Kontak (`assets/js/translations.js`)
Cari blok `window.BENING_SITE_CONFIG` di bagian paling atas `assets/js/translations.js` lalu ganti nilai berikut:
- `brandName` — Nama usaha laundry Anda
- `domain` — URL domain resmi (tanpa garis miring di akhir)
- `whatsappNumber` — Nomor WhatsApp format internasional tanpa `+` (contoh: `6281234567890`)
- `phoneDisplay` — Format nomor yang tampil di layar
- `email` — Alamat email aktif usaha
- `addressId` / `addressEn` — Alamat fisik lengkap
- `hoursId` / `hoursEn` — Jam operasional
- `mapUrl` — Tautan Google Maps resmi

Kemudian perbarui pula teks statis nomor telepon, email, dan alamat di footer masing-masing HTML (atau gunakan fitur Find & Replace di editor kode pada `6281390002410`, `+62 813-9000-2410`, `halo@beninglaundry.example`, dan `Jl. Cipete Raya No. 18`).

## 3. Mengganti Warna & Tipografi (`assets/css/style.css`)
Buka bagian `:root` pada baris awal `assets/css/style.css`:
- `--forest-deep: #182921;` (warna gelap utama)
- `--limestone: #eceae2;` & `--limestone-light: #f5f3ec;` (latar terang editorial)
- `--copper: #9c6644;` & `--copper-deep: #7f4f31;` (aksen tembaga kalem)
- `--font-serif` (`Cormorant Garamond`) & `--font-sans` (`DM Sans`)

## 4. Mengganti 14 Foto Lokal (`assets/images/`)
Paket ini memuat **tepat 14 foto lokal WebP**:
1. `01-hero-ruang-cuci.webp` — Hero beranda & galeri
2. `02-mesin-cuci-komersial.webp` — Fasilitas mesin cuci
3. `03-tumpukan-rajut-lembut.webp` — Rajut & pakaian lembut
4. `04-keranjang-pilah-pakaian.webp` — Pemilahan pakaian harian
5. `05-gantungan-kaus-hijau.webp` — Katun & kaus gantungan
6. `06-rak-tembaga-knitwear.webp` — Rak gantung & knitwear
7. `07-kemeja-putih-setrika.webp` — Kemeja setrika uap
8. `08-kemeja-lipat-presisi.webp` — Lipatan kemeja kerja
9. `09-dry-clean-jas-formal.webp` — Dry clean jas formal
10. `10-perawatan-sepatu-kulit.webp` — Perawatan sepatu kulit
11. `11-sprei-bedcover-bersih.webp` — Sprei & bed cover
12. `12-pelipatan-dan-qc.webp` — Pelipatan & inspeksi akhir
13. `13-koleksi-pakaian-siap-antar.webp` — Pakaian siap antar
14. `14-tumpukan-linen-handuk.webp` — Handuk & selimut tenun

**Cara tercepat:** Simpan foto asli Anda dengan **nama file yang persis sama** (format `.webp`, disarankan lebar `1200–1600px`, ukuran `< 350 KB`), lalu perbarui deskripsi `img.alt01`–`img.alt14` di `assets/js/translations.js`.

## 5. Mengganti Daftar Harga & Paket Langganan
- **Tarif per kg/item:** Edit angka `Rp...` langsung di `pages/harga.html` dan `pages/layanan.html`, lalu sinkronkan deskripsinya pada kunci `prc.*` dan `srv.*` di `assets/js/translations.js`.
- **Paket langganan:** Edit nominal pada `pages/paket-langganan.html` (`tier-price`) dan teks fitur pada kunci `pkg.*` di `assets/js/translations.js`.

## 6. Mengganti Peta Google Maps (`pages/pickup-delivery.html`)
1. Buka Google Maps di browser → cari lokasi resmi gerai Anda.
2. Klik **Bagikan (Share)** → **Sematkan peta (Embed a map)** → **Salin HTML**.
3. Di `pages/pickup-delivery.html`, tekan `Ctrl+F` lalu cari `maps.google.com/maps?q=`.
4. Ganti nilai `src="..."` pada elemen `<iframe>` dengan URL embed dari Google Maps Anda.

---

## 7. Panduan Penggantian SEO Lengkap Per File HTML (Verbatim)

Seluruh potongan **Kode HTML asli yang harus ditemukan** di bawah ini diambil langsung dari file aktual proyek ini.

### 7A. Beranda Laundry (`index.html`)

#### 1. Tag `<title>`
- **Lokasi file:** `index.html` (di dalam `<head>`)
- **Kata kunci `Ctrl+F`:** `<title>`
- **Kode HTML asli yang harus ditemukan:**
```html
<title>Bening Laundry — Perawatan Pakaian &amp; Linen Harian Berstandar Tenang</title>
```
- **Posisi pemasangan:** Ganti langsung satu baris tag `<title>` tersebut di dalam `<head>` (jangan menduplikasi tag `<title>`).
- **Potongan kode HTML pengganti:**
```html
<title>Beranda Laundry — Nama Laundry Anda</title>
```
- **Yang boleh / tidak boleh diubah:** Boleh mengubah teks di antara `<title>` dan `</title>`. Jangan menghapus tag pembuka/penutup. **Wajib perbarui pula** kunci `'meta.home.title'` di `assets/js/translations.js` (ID dan EN) agar judul tidak tertimpa saat JavaScript aktif.
- **Langkah pemeriksaan:** Buka `index.html` di browser, periksa teks pada tab browser, lalu uji tombol `ID | EN`.

#### 2. Meta Description
- **Lokasi file:** `index.html` (di dalam `<head>`)
- **Kata kunci `Ctrl+F`:** `name="description"`
- **Kode HTML asli yang harus ditemukan:**
```html
<meta name="description" content="Layanan laundry kiloan, satuan, dry clean, sepatu, dan antar-jemput di Cipete, Jakarta Selatan. Pemisahan warna disiplin, deterjen lembut, dan jadwal transparan.">
```
- **Posisi pemasangan:** Ganti langsung baris `<meta name="description" ...>` di bawah `<title>`.
- **Potongan kode HTML pengganti:**
```html
<meta name="description" content="Ringkasan layanan asli untuk halaman Beranda Laundry di Nama Laundry Anda (maksimal sekitar 150–160 karakter).">
```
- **Yang boleh / tidak boleh diubah:** Boleh mengubah nilai di dalam `content="..."`. Jangan menghapus atribut `name="description"`. **Wajib selaraskan** kunci `'meta.home.desc'` pada `assets/js/translations.js`.
- **Langkah pemeriksaan:** Buka Inspect / View Page Source (`Ctrl+U`) dan pastikan teks `content="..."` sudah sesuai tanpa tanda kutip rusak.

#### 3. Canonical URL & Robots
- **Lokasi file:** `index.html` (di dalam `<head>`)
- **Kata kunci `Ctrl+F`:** `rel="canonical"`
- **Kode HTML asli yang harus ditemukan:**
```html
<meta name="robots" content="index, follow">
<link rel="canonical" href="https://beninglaundry.example/">
```
- **Posisi pemasangan:** Ganti langsung URL domain contoh di dalam `href="..."` menggunakan domain resmi Anda.
- **Potongan kode HTML pengganti:**
```html
<meta name="robots" content="index, follow">
<link rel="canonical" href="https://DOMAIN-ANDA.com/">
```
- **Yang boleh / tidak boleh diubah:** Boleh mengganti `https://beninglaundry.example` dengan domain resmi `https://`. Jangan ubah `content="index, follow"` menjadi `noindex` pada halaman produksi.
- **Langkah pemeriksaan:** Pastikan URL `canonical` dapat diakses (HTTP 200) setelah situs dipublikasikan.

#### 4. Open Graph (WhatsApp / Facebook Share Card)
- **Lokasi file:** `index.html` (di dalam `<head>`)
- **Kata kunci `Ctrl+F`:** `property="og:title"`
- **Kode HTML asli yang harus ditemukan:**
```html
<meta property="og:type" content="website">
  <meta property="og:site_name" content="Bening Laundry">
  <meta property="og:locale" content="id_ID">
  <meta property="og:title" content="Bening Laundry — Perawatan Pakaian &amp; Linen Harian Berstandar Tenang">
  <meta property="og:description" content="Layanan laundry kiloan, satuan, dry clean, sepatu, dan antar-jemput di Cipete, Jakarta Selatan. Pemisahan warna disiplin, deterjen lembut, dan jadwal transparan.">
  <meta property="og:url" content="https://beninglaundry.example/">
  <meta property="og:image" content="https://beninglaundry.example/assets/images/01-hero-ruang-cuci.webp">
```
- **Posisi pemasangan:** Ganti seluruh blok Open Graph di dalam `<head>` secara utuh.
- **Potongan kode HTML pengganti:**
```html
<meta property="og:type" content="website">
<meta property="og:site_name" content="Nama Laundry Anda">
<meta property="og:locale" content="id_ID">
<meta property="og:title" content="Beranda Laundry — Nama Laundry Anda">
<meta property="og:description" content="Ringkasan layanan asli untuk halaman Beranda Laundry di Nama Laundry Anda (maksimal sekitar 150–160 karakter).">
<meta property="og:url" content="https://DOMAIN-ANDA.com/">
<meta property="og:image" content="https://DOMAIN-ANDA.com/assets/images/01-hero-ruang-cuci.webp">
```
- **Yang boleh / tidak boleh diubah:** Boleh mengganti `site_name`, `title`, `description`, `url`, dan `image`. Jangan mengubah nama atribut `property="og:..."`.
- **Langkah pemeriksaan:** Setelah live, uji URL pada debugger media sosial atau kirim tautan di WhatsApp untuk memastikan pratinjau muncul.

#### 5. Twitter Card
- **Lokasi file:** `index.html` (di dalam `<head>`)
- **Kata kunci `Ctrl+F`:** `name="twitter:card"`
- **Kode HTML asli yang harus ditemukan:**
```html
<meta name="twitter:card" content="summary_large_image">
  <meta name="twitter:title" content="Bening Laundry — Perawatan Pakaian &amp; Linen Harian Berstandar Tenang">
  <meta name="twitter:description" content="Layanan laundry kiloan, satuan, dry clean, sepatu, dan antar-jemput di Cipete, Jakarta Selatan. Pemisahan warna disiplin, deterjen lembut, dan jadwal transparan.">
  <meta name="twitter:image" content="https://beninglaundry.example/assets/images/01-hero-ruang-cuci.webp">
```
- **Posisi pemasangan:** Ganti langsung 4 baris tag Twitter Card di bawah blok Open Graph.
- **Potongan kode HTML pengganti:**
```html
<meta name="twitter:card" content="summary_large_image">
<meta name="twitter:title" content="Beranda Laundry — Nama Laundry Anda">
<meta name="twitter:description" content="Ringkasan layanan asli untuk halaman Beranda Laundry di Nama Laundry Anda (maksimal sekitar 150–160 karakter).">
<meta name="twitter:image" content="https://DOMAIN-ANDA.com/assets/images/01-hero-ruang-cuci.webp">
```
- **Yang boleh / tidak boleh diubah:** Boleh mengganti `title`, `description`, dan URL `image`. Pertahankan `summary_large_image`.
- **Langkah pemeriksaan:** Cek di View Page Source bahwa URL gambar mengarah ke `https://` publik yang valid.

#### 6. Favicon
- **Lokasi file:** `index.html` (di dalam `<head>`)
- **Kata kunci `Ctrl+F`:** `rel="icon"`
- **Kode HTML asli yang harus ditemukan:**
```html
<link rel="icon" type="image/svg+xml" href="favicon.svg">
```
- **Posisi pemasangan:** Ganti file `favicon.svg` langsung di folder root, atau ubah `href` bila menggunakan `.png`/`.ico`.
- **Potongan kode HTML pengganti (jika memakai PNG 32×32):**
```html
<link rel="icon" type="image/png" href="favicon.png">
```
- **Yang boleh / tidak boleh diubah:** Jangan menghapus awalan `` pada halaman di dalam folder `pages/`.
- **Langkah pemeriksaan:** Refresh keras (`Ctrl+F5`) dan pastikan ikon baru tampil pada tab browser.

#### 7. Heading Utama `<h1>`
- **Lokasi file:** `index.html` (di dalam `<main>`)
- **Kata kunci `Ctrl+F`:** `<h1`
- **Kode HTML asli yang harus ditemukan:**
```html
<h1 class="hero-title" data-i18n-html="home.heroTitle">Merawat pakaian dengan <em>tenang</em> dan presisi.</h1>
```
- **Posisi pemasangan:** Ubah teks di dalam `<h1>...</h1>` tanpa menambah tag `<h1>` kedua pada halaman yang sama.
- **Potongan kode HTML pengganti (contoh):**
```html
<h1 class="hero-title">Judul Utama Asli Halaman Beranda Laundry</h1>
```
- **Yang boleh / tidak boleh diubah:** Boleh mengubah teks judul. Pertahankan class CSS dan atribut `data-i18n` (lalu perbarui teks pasangannya di `assets/js/translations.js`).
- **Langkah pemeriksaan:** Pastikan setiap halaman tetap memiliki tepat satu `<h1>` yang terbaca jelas di desktop maupun HP.

#### 8. Atribut `alt` Gambar (Contoh elemen gambar pertama pada halaman)
- **Lokasi file:** `index.html` (di dalam `<main>`)
- **Kata kunci `Ctrl+F`:** `<img`
- **Kode HTML asli yang harus ditemukan (sampel gambar pertama):**
```html
<img class="hero-bg" src="assets/images/01-hero-ruang-cuci.webp" alt="Ruang cuci terang dengan mesin bukaan depan, keranjang rotan, rak kayu, dan kantong kanvas laundry" data-i18n-alt="img.alt01" fetchpriority="high">
```
- **Posisi pemasangan:** Sesuaikan teks `alt="..."` agar mendeskripsikan isi foto baru secara akurat.
- **Potongan kode HTML pengganti (sesuaikan nama file & kunci `data-i18n-alt`):**
```html
<img src="assets/images/NAMA-FOTO-BARU.webp" alt="Deskripsi singkat dan faktual foto asli bisnis Anda" loading="lazy" decoding="async">
```
- **Yang boleh / tidak boleh diubah:** Jangan hapus atribut `alt`. Jika atribut `data-i18n-alt` tetap dipertahankan, **wajib perbarui** nilai kunci tersebut di `assets/js/translations.js` (ID & EN).
- **Langkah pemeriksaan:** Buka halaman, pastikan gambar tampil tajam, tidak terpotong aneh, dan atribut `alt` sesuai saat diperiksa di DevTools.

#### 10. Schema JSON-LD (`DryCleaningOrLaundry`)
- **Lokasi file:** `index.html` (di dalam `<head>`)
- **Kata kunci `Ctrl+F`:** `application/ld+json`
- **Kode HTML asli yang harus ditemukan:**
```html
<script type="application/ld+json">
{
  "@context": "https://schema.org",
  "@type": "DryCleaningOrLaundry",
  "name": "Bening Laundry",
  "description": "Layanan laundry kiloan, satuan, dry clean, sepatu, dan antar-jemput di Cipete, Jakarta Selatan. Pemisahan warna disiplin, deterjen lembut, dan jadwal transparan.",
  "url": "https://beninglaundry.example/",
  "image": "https://beninglaundry.example/assets/images/01-hero-ruang-cuci.webp",
  "telephone": "+62 813-9000-2410",
  "email": "halo@beninglaundry.example",
  "priceRange": "Rp12.000 - Rp75.000 (Demo)",
  "address": {
    "@type": "PostalAddress",
    "streetAddress": "Jl. Cipete Raya No. 18, Cilandak",
    "addressLocality": "Jakarta Selatan",
    "postalCode": "12410",
    "addressCountry": "ID"
  },
  "openingHoursSpecification": [
    {
      "@type": "OpeningHoursSpecification",
      "dayOfWeek": [
        "Monday",
        "Tuesday",
        "Wednesday",
        "Thursday",
        "Friday",
        "Saturday"
      ],
      "opens": "08:00",
      "closes": "20:00"
    },
    {
      "@type": "OpeningHoursSpecification",
      "dayOfWeek": "Sunday",
      "opens": "09:00",
      "closes": "17:00"
    }
  ]
}
  </script>
```
- **Posisi pemasangan:** Ganti nilai properti JSON di dalam tag `<script type="application/ld+json">` secara hati-hati (pastikan koma dan tanda kutip valid).
- **Potongan kode HTML pengganti (contoh):**
```html
<script type="application/ld+json">
{
  "@context": "https://schema.org",
  "@type": "DryCleaningOrLaundry",
  "name": "Nama Laundry Anda",
  "description": "Deskripsi singkat usaha laundry Anda.",
  "url": "https://DOMAIN-ANDA.com/",
  "image": "https://DOMAIN-ANDA.com/assets/images/01-hero-ruang-cuci.webp",
  "telephone": "+62 812-0000-0000",
  "email": "halo@domain-anda.com",
  "priceRange": "Rp10.000 - Rp80.000",
  "address": {
    "@type": "PostalAddress",
    "streetAddress": "Alamat Lengkap Jalan & Nomor",
    "addressLocality": "Kota Anda",
    "postalCode": "12345",
    "addressCountry": "ID"
  }
}
</script>
```
- **Yang boleh / tidak boleh diubah:** Jangan mencantumkan `aggregateRating` atau ulasan palsu. Jangan meninggalkan koma menggantung di akhir baris JSON.
- **Langkah pemeriksaan:** Validasi JSON menggunakan Rich Results Test Google setelah situs diunggah ke domain publik.
### 7A. Tentang Laundry (`pages/tentang.html`)

#### 1. Tag `<title>`
- **Lokasi file:** `pages/tentang.html` (di dalam `<head>`)
- **Kata kunci `Ctrl+F`:** `<title>`
- **Kode HTML asli yang harus ditemukan:**
```html
<title>Tentang Kami — Bening Laundry</title>
```
- **Posisi pemasangan:** Ganti langsung satu baris tag `<title>` tersebut di dalam `<head>` (jangan menduplikasi tag `<title>`).
- **Potongan kode HTML pengganti:**
```html
<title>Tentang Laundry — Nama Laundry Anda</title>
```
- **Yang boleh / tidak boleh diubah:** Boleh mengubah teks di antara `<title>` dan `</title>`. Jangan menghapus tag pembuka/penutup. **Wajib perbarui pula** kunci `'meta.tentang.title'` di `assets/js/translations.js` (ID dan EN) agar judul tidak tertimpa saat JavaScript aktif.
- **Langkah pemeriksaan:** Buka `pages/tentang.html` di browser, periksa teks pada tab browser, lalu uji tombol `ID | EN`.

#### 2. Meta Description
- **Lokasi file:** `pages/tentang.html` (di dalam `<head>`)
- **Kata kunci `Ctrl+F`:** `name="description"`
- **Kode HTML asli yang harus ditemukan:**
```html
<meta name="description" content="Kenali filosofi kerja, nilai ketelitian, dan latar ruang produksi Bening Laundry dalam merawat pakaian harian serta kain sensitif.">
```
- **Posisi pemasangan:** Ganti langsung baris `<meta name="description" ...>` di bawah `<title>`.
- **Potongan kode HTML pengganti:**
```html
<meta name="description" content="Ringkasan layanan asli untuk halaman Tentang Laundry di Nama Laundry Anda (maksimal sekitar 150–160 karakter).">
```
- **Yang boleh / tidak boleh diubah:** Boleh mengubah nilai di dalam `content="..."`. Jangan menghapus atribut `name="description"`. **Wajib selaraskan** kunci `'meta.tentang.desc'` pada `assets/js/translations.js`.
- **Langkah pemeriksaan:** Buka Inspect / View Page Source (`Ctrl+U`) dan pastikan teks `content="..."` sudah sesuai tanpa tanda kutip rusak.

#### 3. Canonical URL & Robots
- **Lokasi file:** `pages/tentang.html` (di dalam `<head>`)
- **Kata kunci `Ctrl+F`:** `rel="canonical"`
- **Kode HTML asli yang harus ditemukan:**
```html
<meta name="robots" content="index, follow">
<link rel="canonical" href="https://beninglaundry.example/pages/tentang.html">
```
- **Posisi pemasangan:** Ganti langsung URL domain contoh di dalam `href="..."` menggunakan domain resmi Anda.
- **Potongan kode HTML pengganti:**
```html
<meta name="robots" content="index, follow">
<link rel="canonical" href="https://DOMAIN-ANDA.com/pages/tentang.html">
```
- **Yang boleh / tidak boleh diubah:** Boleh mengganti `https://beninglaundry.example` dengan domain resmi `https://`. Jangan ubah `content="index, follow"` menjadi `noindex` pada halaman produksi.
- **Langkah pemeriksaan:** Pastikan URL `canonical` dapat diakses (HTTP 200) setelah situs dipublikasikan.

#### 4. Open Graph (WhatsApp / Facebook Share Card)
- **Lokasi file:** `pages/tentang.html` (di dalam `<head>`)
- **Kata kunci `Ctrl+F`:** `property="og:title"`
- **Kode HTML asli yang harus ditemukan:**
```html
<meta property="og:type" content="website">
  <meta property="og:site_name" content="Bening Laundry">
  <meta property="og:locale" content="id_ID">
  <meta property="og:title" content="Tentang Kami — Bening Laundry">
  <meta property="og:description" content="Kenali filosofi kerja, nilai ketelitian, dan latar ruang produksi Bening Laundry dalam merawat pakaian harian serta kain sensitif.">
  <meta property="og:url" content="https://beninglaundry.example/pages/tentang.html">
  <meta property="og:image" content="https://beninglaundry.example/assets/images/01-hero-ruang-cuci.webp">
```
- **Posisi pemasangan:** Ganti seluruh blok Open Graph di dalam `<head>` secara utuh.
- **Potongan kode HTML pengganti:**
```html
<meta property="og:type" content="website">
<meta property="og:site_name" content="Nama Laundry Anda">
<meta property="og:locale" content="id_ID">
<meta property="og:title" content="Tentang Laundry — Nama Laundry Anda">
<meta property="og:description" content="Ringkasan layanan asli untuk halaman Tentang Laundry di Nama Laundry Anda (maksimal sekitar 150–160 karakter).">
<meta property="og:url" content="https://DOMAIN-ANDA.com/pages/tentang.html">
<meta property="og:image" content="https://DOMAIN-ANDA.com/assets/images/01-hero-ruang-cuci.webp">
```
- **Yang boleh / tidak boleh diubah:** Boleh mengganti `site_name`, `title`, `description`, `url`, dan `image`. Jangan mengubah nama atribut `property="og:..."`.
- **Langkah pemeriksaan:** Setelah live, uji URL pada debugger media sosial atau kirim tautan di WhatsApp untuk memastikan pratinjau muncul.

#### 5. Twitter Card
- **Lokasi file:** `pages/tentang.html` (di dalam `<head>`)
- **Kata kunci `Ctrl+F`:** `name="twitter:card"`
- **Kode HTML asli yang harus ditemukan:**
```html
<meta name="twitter:card" content="summary_large_image">
  <meta name="twitter:title" content="Tentang Kami — Bening Laundry">
  <meta name="twitter:description" content="Kenali filosofi kerja, nilai ketelitian, dan latar ruang produksi Bening Laundry dalam merawat pakaian harian serta kain sensitif.">
  <meta name="twitter:image" content="https://beninglaundry.example/assets/images/01-hero-ruang-cuci.webp">
```
- **Posisi pemasangan:** Ganti langsung 4 baris tag Twitter Card di bawah blok Open Graph.
- **Potongan kode HTML pengganti:**
```html
<meta name="twitter:card" content="summary_large_image">
<meta name="twitter:title" content="Tentang Laundry — Nama Laundry Anda">
<meta name="twitter:description" content="Ringkasan layanan asli untuk halaman Tentang Laundry di Nama Laundry Anda (maksimal sekitar 150–160 karakter).">
<meta name="twitter:image" content="https://DOMAIN-ANDA.com/assets/images/01-hero-ruang-cuci.webp">
```
- **Yang boleh / tidak boleh diubah:** Boleh mengganti `title`, `description`, dan URL `image`. Pertahankan `summary_large_image`.
- **Langkah pemeriksaan:** Cek di View Page Source bahwa URL gambar mengarah ke `https://` publik yang valid.

#### 6. Favicon
- **Lokasi file:** `pages/tentang.html` (di dalam `<head>`)
- **Kata kunci `Ctrl+F`:** `rel="icon"`
- **Kode HTML asli yang harus ditemukan:**
```html
<link rel="icon" type="image/svg+xml" href="../favicon.svg">
```
- **Posisi pemasangan:** Ganti file `../favicon.svg` langsung di folder root, atau ubah `href` bila menggunakan `.png`/`.ico`.
- **Potongan kode HTML pengganti (jika memakai PNG 32×32):**
```html
<link rel="icon" type="image/png" href="../favicon.png">
```
- **Yang boleh / tidak boleh diubah:** Jangan menghapus awalan `../` pada halaman di dalam folder `pages/`.
- **Langkah pemeriksaan:** Refresh keras (`Ctrl+F5`) dan pastikan ikon baru tampil pada tab browser.

#### 7. Heading Utama `<h1>`
- **Lokasi file:** `pages/tentang.html` (di dalam `<main>`)
- **Kata kunci `Ctrl+F`:** `<h1`
- **Kode HTML asli yang harus ditemukan:**
```html
<h1 class="page-hero-title" data-i18n="about.title">Ruang perawatan pakaian yang mengutamakan keteraturan.</h1>
```
- **Posisi pemasangan:** Ubah teks di dalam `<h1>...</h1>` tanpa menambah tag `<h1>` kedua pada halaman yang sama.
- **Potongan kode HTML pengganti (contoh):**
```html
<h1 class="page-hero-title">Judul Utama Asli Halaman Tentang Laundry</h1>
```
- **Yang boleh / tidak boleh diubah:** Boleh mengubah teks judul. Pertahankan class CSS dan atribut `data-i18n` (lalu perbarui teks pasangannya di `assets/js/translations.js`).
- **Langkah pemeriksaan:** Pastikan setiap halaman tetap memiliki tepat satu `<h1>` yang terbaca jelas di desktop maupun HP.

#### 8. Atribut `alt` Gambar (Contoh elemen gambar pertama pada halaman)
- **Lokasi file:** `pages/tentang.html` (di dalam `<main>`)
- **Kata kunci `Ctrl+F`:** `<img`
- **Kode HTML asli yang harus ditemukan (sampel gambar pertama):**
```html
<img src="../assets/images/06-rak-tembaga-knitwear.webp" alt="Rak gantung tembaga minimalis dengan pakaian rajut bernuansa krem dan cokelat karat" data-i18n-alt="img.alt06" loading="eager" decoding="async">
```
- **Posisi pemasangan:** Sesuaikan teks `alt="..."` agar mendeskripsikan isi foto baru secara akurat.
- **Potongan kode HTML pengganti (sesuaikan nama file & kunci `data-i18n-alt`):**
```html
<img src="../assets/images/NAMA-FOTO-BARU.webp" alt="Deskripsi singkat dan faktual foto asli bisnis Anda" loading="lazy" decoding="async">
```
- **Yang boleh / tidak boleh diubah:** Jangan hapus atribut `alt`. Jika atribut `data-i18n-alt` tetap dipertahankan, **wajib perbarui** nilai kunci tersebut di `assets/js/translations.js` (ID & EN).
- **Langkah pemeriksaan:** Buka halaman, pastikan gambar tampil tajam, tidak terpotong aneh, dan atribut `alt` sesuai saat diperiksa di DevTools.

#### 9. Breadcrumb Navigasi
- **Lokasi file:** `pages/tentang.html` (bagian atas `<main>`)
- **Kata kunci `Ctrl+F`:** `class="breadcrumb"`
- **Kode HTML asli yang harus ditemukan:**
```html
<nav class="breadcrumb" aria-label="Breadcrumb">
        <a href="../index.html" data-i18n="crumb.home">Beranda</a>
        <span aria-hidden="true">/</span>
        <span aria-current="page" data-i18n="nav.about">Tentang</span>
      </nav>
```
- **Posisi pemasangan:** Ubah label breadcrumb bila nama halaman diubah.
- **Potongan kode HTML pengganti:**
```html
<nav class="breadcrumb" aria-label="Breadcrumb">
  <a href="../index.html">Beranda</a>
  <span aria-hidden="true">/</span>
  <span aria-current="page">Nama Halaman Baru</span>
</nav>
```
- **Yang boleh / tidak boleh diubah:** Pertahankan `href="../index.html"` agar navigasi kembali ke beranda tetap bekerja.
- **Langkah pemeriksaan:** Klik tautan `Beranda` pada breadcrumb di browser untuk memastikan menuju `index.html`.
### 7A. Daftar Layanan (`pages/layanan.html`)

#### 1. Tag `<title>`
- **Lokasi file:** `pages/layanan.html` (di dalam `<head>`)
- **Kata kunci `Ctrl+F`:** `<title>`
- **Kode HTML asli yang harus ditemukan:**
```html
<title>Daftar Layanan — Bening Laundry</title>
```
- **Posisi pemasangan:** Ganti langsung satu baris tag `<title>` tersebut di dalam `<head>` (jangan menduplikasi tag `<title>`).
- **Potongan kode HTML pengganti:**
```html
<title>Daftar Layanan — Nama Laundry Anda</title>
```
- **Yang boleh / tidak boleh diubah:** Boleh mengubah teks di antara `<title>` dan `</title>`. Jangan menghapus tag pembuka/penutup. **Wajib perbarui pula** kunci `'meta.layanan.title'` di `assets/js/translations.js` (ID dan EN) agar judul tidak tertimpa saat JavaScript aktif.
- **Langkah pemeriksaan:** Buka `pages/layanan.html` di browser, periksa teks pada tab browser, lalu uji tombol `ID | EN`.

#### 2. Meta Description
- **Lokasi file:** `pages/layanan.html` (di dalam `<head>`)
- **Kata kunci `Ctrl+F`:** `name="description"`
- **Kode HTML asli yang harus ditemukan:**
```html
<meta name="description" content="Pilihan lengkap laundry kiloan, cuci satuan, dry clean, perawatan sepatu kulit, tas, bed cover, dan linen rumah tangga dengan estimasi jelas.">
```
- **Posisi pemasangan:** Ganti langsung baris `<meta name="description" ...>` di bawah `<title>`.
- **Potongan kode HTML pengganti:**
```html
<meta name="description" content="Ringkasan layanan asli untuk halaman Daftar Layanan di Nama Laundry Anda (maksimal sekitar 150–160 karakter).">
```
- **Yang boleh / tidak boleh diubah:** Boleh mengubah nilai di dalam `content="..."`. Jangan menghapus atribut `name="description"`. **Wajib selaraskan** kunci `'meta.layanan.desc'` pada `assets/js/translations.js`.
- **Langkah pemeriksaan:** Buka Inspect / View Page Source (`Ctrl+U`) dan pastikan teks `content="..."` sudah sesuai tanpa tanda kutip rusak.

#### 3. Canonical URL & Robots
- **Lokasi file:** `pages/layanan.html` (di dalam `<head>`)
- **Kata kunci `Ctrl+F`:** `rel="canonical"`
- **Kode HTML asli yang harus ditemukan:**
```html
<meta name="robots" content="index, follow">
<link rel="canonical" href="https://beninglaundry.example/pages/layanan.html">
```
- **Posisi pemasangan:** Ganti langsung URL domain contoh di dalam `href="..."` menggunakan domain resmi Anda.
- **Potongan kode HTML pengganti:**
```html
<meta name="robots" content="index, follow">
<link rel="canonical" href="https://DOMAIN-ANDA.com/pages/layanan.html">
```
- **Yang boleh / tidak boleh diubah:** Boleh mengganti `https://beninglaundry.example` dengan domain resmi `https://`. Jangan ubah `content="index, follow"` menjadi `noindex` pada halaman produksi.
- **Langkah pemeriksaan:** Pastikan URL `canonical` dapat diakses (HTTP 200) setelah situs dipublikasikan.

#### 4. Open Graph (WhatsApp / Facebook Share Card)
- **Lokasi file:** `pages/layanan.html` (di dalam `<head>`)
- **Kata kunci `Ctrl+F`:** `property="og:title"`
- **Kode HTML asli yang harus ditemukan:**
```html
<meta property="og:type" content="website">
  <meta property="og:site_name" content="Bening Laundry">
  <meta property="og:locale" content="id_ID">
  <meta property="og:title" content="Daftar Layanan — Bening Laundry">
  <meta property="og:description" content="Pilihan lengkap laundry kiloan, cuci satuan, dry clean, perawatan sepatu kulit, tas, bed cover, dan linen rumah tangga dengan estimasi jelas.">
  <meta property="og:url" content="https://beninglaundry.example/pages/layanan.html">
  <meta property="og:image" content="https://beninglaundry.example/assets/images/01-hero-ruang-cuci.webp">
```
- **Posisi pemasangan:** Ganti seluruh blok Open Graph di dalam `<head>` secara utuh.
- **Potongan kode HTML pengganti:**
```html
<meta property="og:type" content="website">
<meta property="og:site_name" content="Nama Laundry Anda">
<meta property="og:locale" content="id_ID">
<meta property="og:title" content="Daftar Layanan — Nama Laundry Anda">
<meta property="og:description" content="Ringkasan layanan asli untuk halaman Daftar Layanan di Nama Laundry Anda (maksimal sekitar 150–160 karakter).">
<meta property="og:url" content="https://DOMAIN-ANDA.com/pages/layanan.html">
<meta property="og:image" content="https://DOMAIN-ANDA.com/assets/images/01-hero-ruang-cuci.webp">
```
- **Yang boleh / tidak boleh diubah:** Boleh mengganti `site_name`, `title`, `description`, `url`, dan `image`. Jangan mengubah nama atribut `property="og:..."`.
- **Langkah pemeriksaan:** Setelah live, uji URL pada debugger media sosial atau kirim tautan di WhatsApp untuk memastikan pratinjau muncul.

#### 5. Twitter Card
- **Lokasi file:** `pages/layanan.html` (di dalam `<head>`)
- **Kata kunci `Ctrl+F`:** `name="twitter:card"`
- **Kode HTML asli yang harus ditemukan:**
```html
<meta name="twitter:card" content="summary_large_image">
  <meta name="twitter:title" content="Daftar Layanan — Bening Laundry">
  <meta name="twitter:description" content="Pilihan lengkap laundry kiloan, cuci satuan, dry clean, perawatan sepatu kulit, tas, bed cover, dan linen rumah tangga dengan estimasi jelas.">
  <meta name="twitter:image" content="https://beninglaundry.example/assets/images/01-hero-ruang-cuci.webp">
```
- **Posisi pemasangan:** Ganti langsung 4 baris tag Twitter Card di bawah blok Open Graph.
- **Potongan kode HTML pengganti:**
```html
<meta name="twitter:card" content="summary_large_image">
<meta name="twitter:title" content="Daftar Layanan — Nama Laundry Anda">
<meta name="twitter:description" content="Ringkasan layanan asli untuk halaman Daftar Layanan di Nama Laundry Anda (maksimal sekitar 150–160 karakter).">
<meta name="twitter:image" content="https://DOMAIN-ANDA.com/assets/images/01-hero-ruang-cuci.webp">
```
- **Yang boleh / tidak boleh diubah:** Boleh mengganti `title`, `description`, dan URL `image`. Pertahankan `summary_large_image`.
- **Langkah pemeriksaan:** Cek di View Page Source bahwa URL gambar mengarah ke `https://` publik yang valid.

#### 6. Favicon
- **Lokasi file:** `pages/layanan.html` (di dalam `<head>`)
- **Kata kunci `Ctrl+F`:** `rel="icon"`
- **Kode HTML asli yang harus ditemukan:**
```html
<link rel="icon" type="image/svg+xml" href="../favicon.svg">
```
- **Posisi pemasangan:** Ganti file `../favicon.svg` langsung di folder root, atau ubah `href` bila menggunakan `.png`/`.ico`.
- **Potongan kode HTML pengganti (jika memakai PNG 32×32):**
```html
<link rel="icon" type="image/png" href="../favicon.png">
```
- **Yang boleh / tidak boleh diubah:** Jangan menghapus awalan `../` pada halaman di dalam folder `pages/`.
- **Langkah pemeriksaan:** Refresh keras (`Ctrl+F5`) dan pastikan ikon baru tampil pada tab browser.

#### 7. Heading Utama `<h1>`
- **Lokasi file:** `pages/layanan.html` (di dalam `<main>`)
- **Kata kunci `Ctrl+F`:** `<h1`
- **Kode HTML asli yang harus ditemukan:**
```html
<h1 class="page-hero-title" data-i18n="srv.title">Pilihan perawatan sesuai kebutuhan lemari Anda.</h1>
```
- **Posisi pemasangan:** Ubah teks di dalam `<h1>...</h1>` tanpa menambah tag `<h1>` kedua pada halaman yang sama.
- **Potongan kode HTML pengganti (contoh):**
```html
<h1 class="page-hero-title">Judul Utama Asli Halaman Daftar Layanan</h1>
```
- **Yang boleh / tidak boleh diubah:** Boleh mengubah teks judul. Pertahankan class CSS dan atribut `data-i18n` (lalu perbarui teks pasangannya di `assets/js/translations.js`).
- **Langkah pemeriksaan:** Pastikan setiap halaman tetap memiliki tepat satu `<h1>` yang terbaca jelas di desktop maupun HP.

#### 8. Atribut `alt` Gambar (Contoh elemen gambar pertama pada halaman)
- **Lokasi file:** `pages/layanan.html` (di dalam `<main>`)
- **Kata kunci `Ctrl+F`:** `<img`
- **Kode HTML asli yang harus ditemukan (sampel gambar pertama):**
```html
<img src="../assets/images/04-keranjang-pilah-pakaian.webp" alt="Keranjang laundry minimalis berisi pakaian katun siap disortir berdasarkan warna" data-i18n-alt="img.alt04" loading="lazy" decoding="async">
```
- **Posisi pemasangan:** Sesuaikan teks `alt="..."` agar mendeskripsikan isi foto baru secara akurat.
- **Potongan kode HTML pengganti (sesuaikan nama file & kunci `data-i18n-alt`):**
```html
<img src="../assets/images/NAMA-FOTO-BARU.webp" alt="Deskripsi singkat dan faktual foto asli bisnis Anda" loading="lazy" decoding="async">
```
- **Yang boleh / tidak boleh diubah:** Jangan hapus atribut `alt`. Jika atribut `data-i18n-alt` tetap dipertahankan, **wajib perbarui** nilai kunci tersebut di `assets/js/translations.js` (ID & EN).
- **Langkah pemeriksaan:** Buka halaman, pastikan gambar tampil tajam, tidak terpotong aneh, dan atribut `alt` sesuai saat diperiksa di DevTools.

#### 9. Breadcrumb Navigasi
- **Lokasi file:** `pages/layanan.html` (bagian atas `<main>`)
- **Kata kunci `Ctrl+F`:** `class="breadcrumb"`
- **Kode HTML asli yang harus ditemukan:**
```html
<nav class="breadcrumb" aria-label="Breadcrumb">
        <a href="../index.html" data-i18n="crumb.home">Beranda</a>
        <span aria-hidden="true">/</span>
        <span aria-current="page" data-i18n="nav.servicesList">Daftar Layanan</span>
      </nav>
```
- **Posisi pemasangan:** Ubah label breadcrumb bila nama halaman diubah.
- **Potongan kode HTML pengganti:**
```html
<nav class="breadcrumb" aria-label="Breadcrumb">
  <a href="../index.html">Beranda</a>
  <span aria-hidden="true">/</span>
  <span aria-current="page">Nama Halaman Baru</span>
</nav>
```
- **Yang boleh / tidak boleh diubah:** Pertahankan `href="../index.html"` agar navigasi kembali ke beranda tetap bekerja.
- **Langkah pemeriksaan:** Klik tautan `Beranda` pada breadcrumb di browser untuk memastikan menuju `index.html`.
### 7A. Detail Perawatan (`pages/detail-perawatan.html`)

#### 1. Tag `<title>`
- **Lokasi file:** `pages/detail-perawatan.html` (di dalam `<head>`)
- **Kata kunci `Ctrl+F`:** `<title>`
- **Kode HTML asli yang harus ditemukan:**
```html
<title>Detail Perawatan Kain — Bening Laundry</title>
```
- **Posisi pemasangan:** Ganti langsung satu baris tag `<title>` tersebut di dalam `<head>` (jangan menduplikasi tag `<title>`).
- **Potongan kode HTML pengganti:**
```html
<title>Detail Perawatan — Nama Laundry Anda</title>
```
- **Yang boleh / tidak boleh diubah:** Boleh mengubah teks di antara `<title>` dan `</title>`. Jangan menghapus tag pembuka/penutup. **Wajib perbarui pula** kunci `'meta.detail.title'` di `assets/js/translations.js` (ID dan EN) agar judul tidak tertimpa saat JavaScript aktif.
- **Langkah pemeriksaan:** Buka `pages/detail-perawatan.html` di browser, periksa teks pada tab browser, lalu uji tombol `ID | EN`.

#### 2. Meta Description
- **Lokasi file:** `pages/detail-perawatan.html` (di dalam `<head>`)
- **Kata kunci `Ctrl+F`:** `name="description"`
- **Kode HTML asli yang harus ditemukan:**
```html
<meta name="description" content="Panduan jenis bahan, metode pencucian, estimasi pengerjaan, dan ketentuan penanganan khusus sebelum Anda memesan layanan laundry.">
```
- **Posisi pemasangan:** Ganti langsung baris `<meta name="description" ...>` di bawah `<title>`.
- **Potongan kode HTML pengganti:**
```html
<meta name="description" content="Ringkasan layanan asli untuk halaman Detail Perawatan di Nama Laundry Anda (maksimal sekitar 150–160 karakter).">
```
- **Yang boleh / tidak boleh diubah:** Boleh mengubah nilai di dalam `content="..."`. Jangan menghapus atribut `name="description"`. **Wajib selaraskan** kunci `'meta.detail.desc'` pada `assets/js/translations.js`.
- **Langkah pemeriksaan:** Buka Inspect / View Page Source (`Ctrl+U`) dan pastikan teks `content="..."` sudah sesuai tanpa tanda kutip rusak.

#### 3. Canonical URL & Robots
- **Lokasi file:** `pages/detail-perawatan.html` (di dalam `<head>`)
- **Kata kunci `Ctrl+F`:** `rel="canonical"`
- **Kode HTML asli yang harus ditemukan:**
```html
<meta name="robots" content="index, follow">
<link rel="canonical" href="https://beninglaundry.example/pages/detail-perawatan.html">
```
- **Posisi pemasangan:** Ganti langsung URL domain contoh di dalam `href="..."` menggunakan domain resmi Anda.
- **Potongan kode HTML pengganti:**
```html
<meta name="robots" content="index, follow">
<link rel="canonical" href="https://DOMAIN-ANDA.com/pages/detail-perawatan.html">
```
- **Yang boleh / tidak boleh diubah:** Boleh mengganti `https://beninglaundry.example` dengan domain resmi `https://`. Jangan ubah `content="index, follow"` menjadi `noindex` pada halaman produksi.
- **Langkah pemeriksaan:** Pastikan URL `canonical` dapat diakses (HTTP 200) setelah situs dipublikasikan.

#### 4. Open Graph (WhatsApp / Facebook Share Card)
- **Lokasi file:** `pages/detail-perawatan.html` (di dalam `<head>`)
- **Kata kunci `Ctrl+F`:** `property="og:title"`
- **Kode HTML asli yang harus ditemukan:**
```html
<meta property="og:type" content="website">
  <meta property="og:site_name" content="Bening Laundry">
  <meta property="og:locale" content="id_ID">
  <meta property="og:title" content="Detail Perawatan Kain — Bening Laundry">
  <meta property="og:description" content="Panduan jenis bahan, metode pencucian, estimasi pengerjaan, dan ketentuan penanganan khusus sebelum Anda memesan layanan laundry.">
  <meta property="og:url" content="https://beninglaundry.example/pages/detail-perawatan.html">
  <meta property="og:image" content="https://beninglaundry.example/assets/images/01-hero-ruang-cuci.webp">
```
- **Posisi pemasangan:** Ganti seluruh blok Open Graph di dalam `<head>` secara utuh.
- **Potongan kode HTML pengganti:**
```html
<meta property="og:type" content="website">
<meta property="og:site_name" content="Nama Laundry Anda">
<meta property="og:locale" content="id_ID">
<meta property="og:title" content="Detail Perawatan — Nama Laundry Anda">
<meta property="og:description" content="Ringkasan layanan asli untuk halaman Detail Perawatan di Nama Laundry Anda (maksimal sekitar 150–160 karakter).">
<meta property="og:url" content="https://DOMAIN-ANDA.com/pages/detail-perawatan.html">
<meta property="og:image" content="https://DOMAIN-ANDA.com/assets/images/01-hero-ruang-cuci.webp">
```
- **Yang boleh / tidak boleh diubah:** Boleh mengganti `site_name`, `title`, `description`, `url`, dan `image`. Jangan mengubah nama atribut `property="og:..."`.
- **Langkah pemeriksaan:** Setelah live, uji URL pada debugger media sosial atau kirim tautan di WhatsApp untuk memastikan pratinjau muncul.

#### 5. Twitter Card
- **Lokasi file:** `pages/detail-perawatan.html` (di dalam `<head>`)
- **Kata kunci `Ctrl+F`:** `name="twitter:card"`
- **Kode HTML asli yang harus ditemukan:**
```html
<meta name="twitter:card" content="summary_large_image">
  <meta name="twitter:title" content="Detail Perawatan Kain — Bening Laundry">
  <meta name="twitter:description" content="Panduan jenis bahan, metode pencucian, estimasi pengerjaan, dan ketentuan penanganan khusus sebelum Anda memesan layanan laundry.">
  <meta name="twitter:image" content="https://beninglaundry.example/assets/images/01-hero-ruang-cuci.webp">
```
- **Posisi pemasangan:** Ganti langsung 4 baris tag Twitter Card di bawah blok Open Graph.
- **Potongan kode HTML pengganti:**
```html
<meta name="twitter:card" content="summary_large_image">
<meta name="twitter:title" content="Detail Perawatan — Nama Laundry Anda">
<meta name="twitter:description" content="Ringkasan layanan asli untuk halaman Detail Perawatan di Nama Laundry Anda (maksimal sekitar 150–160 karakter).">
<meta name="twitter:image" content="https://DOMAIN-ANDA.com/assets/images/01-hero-ruang-cuci.webp">
```
- **Yang boleh / tidak boleh diubah:** Boleh mengganti `title`, `description`, dan URL `image`. Pertahankan `summary_large_image`.
- **Langkah pemeriksaan:** Cek di View Page Source bahwa URL gambar mengarah ke `https://` publik yang valid.

#### 6. Favicon
- **Lokasi file:** `pages/detail-perawatan.html` (di dalam `<head>`)
- **Kata kunci `Ctrl+F`:** `rel="icon"`
- **Kode HTML asli yang harus ditemukan:**
```html
<link rel="icon" type="image/svg+xml" href="../favicon.svg">
```
- **Posisi pemasangan:** Ganti file `../favicon.svg` langsung di folder root, atau ubah `href` bila menggunakan `.png`/`.ico`.
- **Potongan kode HTML pengganti (jika memakai PNG 32×32):**
```html
<link rel="icon" type="image/png" href="../favicon.png">
```
- **Yang boleh / tidak boleh diubah:** Jangan menghapus awalan `../` pada halaman di dalam folder `pages/`.
- **Langkah pemeriksaan:** Refresh keras (`Ctrl+F5`) dan pastikan ikon baru tampil pada tab browser.

#### 7. Heading Utama `<h1>`
- **Lokasi file:** `pages/detail-perawatan.html` (di dalam `<main>`)
- **Kata kunci `Ctrl+F`:** `<h1`
- **Kode HTML asli yang harus ditemukan:**
```html
<h1 class="page-hero-title" data-i18n="det.title">Detail perawatan berdasarkan jenis bahan.</h1>
```
- **Posisi pemasangan:** Ubah teks di dalam `<h1>...</h1>` tanpa menambah tag `<h1>` kedua pada halaman yang sama.
- **Potongan kode HTML pengganti (contoh):**
```html
<h1 class="page-hero-title">Judul Utama Asli Halaman Detail Perawatan</h1>
```
- **Yang boleh / tidak boleh diubah:** Boleh mengubah teks judul. Pertahankan class CSS dan atribut `data-i18n` (lalu perbarui teks pasangannya di `assets/js/translations.js`).
- **Langkah pemeriksaan:** Pastikan setiap halaman tetap memiliki tepat satu `<h1>` yang terbaca jelas di desktop maupun HP.

#### 8. Atribut `alt` Gambar (Contoh elemen gambar pertama pada halaman)
- **Lokasi file:** `pages/detail-perawatan.html` (di dalam `<main>`)
- **Kata kunci `Ctrl+F`:** `<img`
- **Kode HTML asli yang harus ditemukan (sampel gambar pertama):**
```html
<img src="../assets/images/07-kemeja-putih-setrika.webp" alt="Kemeja putih hasil setrika uap rapi dipadukan dengan jas biru tua" data-i18n-alt="img.alt07" loading="eager" decoding="async">
```
- **Posisi pemasangan:** Sesuaikan teks `alt="..."` agar mendeskripsikan isi foto baru secara akurat.
- **Potongan kode HTML pengganti (sesuaikan nama file & kunci `data-i18n-alt`):**
```html
<img src="../assets/images/NAMA-FOTO-BARU.webp" alt="Deskripsi singkat dan faktual foto asli bisnis Anda" loading="lazy" decoding="async">
```
- **Yang boleh / tidak boleh diubah:** Jangan hapus atribut `alt`. Jika atribut `data-i18n-alt` tetap dipertahankan, **wajib perbarui** nilai kunci tersebut di `assets/js/translations.js` (ID & EN).
- **Langkah pemeriksaan:** Buka halaman, pastikan gambar tampil tajam, tidak terpotong aneh, dan atribut `alt` sesuai saat diperiksa di DevTools.

#### 9. Breadcrumb Navigasi
- **Lokasi file:** `pages/detail-perawatan.html` (bagian atas `<main>`)
- **Kata kunci `Ctrl+F`:** `class="breadcrumb"`
- **Kode HTML asli yang harus ditemukan:**
```html
<nav class="breadcrumb" aria-label="Breadcrumb">
        <a href="../index.html" data-i18n="crumb.home">Beranda</a>
        <span aria-hidden="true">/</span>
        <span aria-current="page" data-i18n="nav.careDetail">Detail Perawatan</span>
      </nav>
```
- **Posisi pemasangan:** Ubah label breadcrumb bila nama halaman diubah.
- **Potongan kode HTML pengganti:**
```html
<nav class="breadcrumb" aria-label="Breadcrumb">
  <a href="../index.html">Beranda</a>
  <span aria-hidden="true">/</span>
  <span aria-current="page">Nama Halaman Baru</span>
</nav>
```
- **Yang boleh / tidak boleh diubah:** Pertahankan `href="../index.html"` agar navigasi kembali ke beranda tetap bekerja.
- **Langkah pemeriksaan:** Klik tautan `Beranda` pada breadcrumb di browser untuk memastikan menuju `index.html`.
### 7A. Daftar Harga (`pages/harga.html`)

#### 1. Tag `<title>`
- **Lokasi file:** `pages/harga.html` (di dalam `<head>`)
- **Kata kunci `Ctrl+F`:** `<title>`
- **Kode HTML asli yang harus ditemukan:**
```html
<title>Daftar Harga — Bening Laundry</title>
```
- **Posisi pemasangan:** Ganti langsung satu baris tag `<title>` tersebut di dalam `<head>` (jangan menduplikasi tag `<title>`).
- **Potongan kode HTML pengganti:**
```html
<title>Daftar Harga — Nama Laundry Anda</title>
```
- **Yang boleh / tidak boleh diubah:** Boleh mengubah teks di antara `<title>` dan `</title>`. Jangan menghapus tag pembuka/penutup. **Wajib perbarui pula** kunci `'meta.harga.title'` di `assets/js/translations.js` (ID dan EN) agar judul tidak tertimpa saat JavaScript aktif.
- **Langkah pemeriksaan:** Buka `pages/harga.html` di browser, periksa teks pada tab browser, lalu uji tombol `ID | EN`.

#### 2. Meta Description
- **Lokasi file:** `pages/harga.html` (di dalam `<head>`)
- **Kata kunci `Ctrl+F`:** `name="description"`
- **Kode HTML asli yang harus ditemukan:**
```html
<meta name="description" content="Tarif demo transparan per kilogram dan per item untuk layanan reguler, kilat, dry clean, perawatan sepatu, dan linen rumah tangga.">
```
- **Posisi pemasangan:** Ganti langsung baris `<meta name="description" ...>` di bawah `<title>`.
- **Potongan kode HTML pengganti:**
```html
<meta name="description" content="Ringkasan layanan asli untuk halaman Daftar Harga di Nama Laundry Anda (maksimal sekitar 150–160 karakter).">
```
- **Yang boleh / tidak boleh diubah:** Boleh mengubah nilai di dalam `content="..."`. Jangan menghapus atribut `name="description"`. **Wajib selaraskan** kunci `'meta.harga.desc'` pada `assets/js/translations.js`.
- **Langkah pemeriksaan:** Buka Inspect / View Page Source (`Ctrl+U`) dan pastikan teks `content="..."` sudah sesuai tanpa tanda kutip rusak.

#### 3. Canonical URL & Robots
- **Lokasi file:** `pages/harga.html` (di dalam `<head>`)
- **Kata kunci `Ctrl+F`:** `rel="canonical"`
- **Kode HTML asli yang harus ditemukan:**
```html
<meta name="robots" content="index, follow">
<link rel="canonical" href="https://beninglaundry.example/pages/harga.html">
```
- **Posisi pemasangan:** Ganti langsung URL domain contoh di dalam `href="..."` menggunakan domain resmi Anda.
- **Potongan kode HTML pengganti:**
```html
<meta name="robots" content="index, follow">
<link rel="canonical" href="https://DOMAIN-ANDA.com/pages/harga.html">
```
- **Yang boleh / tidak boleh diubah:** Boleh mengganti `https://beninglaundry.example` dengan domain resmi `https://`. Jangan ubah `content="index, follow"` menjadi `noindex` pada halaman produksi.
- **Langkah pemeriksaan:** Pastikan URL `canonical` dapat diakses (HTTP 200) setelah situs dipublikasikan.

#### 4. Open Graph (WhatsApp / Facebook Share Card)
- **Lokasi file:** `pages/harga.html` (di dalam `<head>`)
- **Kata kunci `Ctrl+F`:** `property="og:title"`
- **Kode HTML asli yang harus ditemukan:**
```html
<meta property="og:type" content="website">
  <meta property="og:site_name" content="Bening Laundry">
  <meta property="og:locale" content="id_ID">
  <meta property="og:title" content="Daftar Harga — Bening Laundry">
  <meta property="og:description" content="Tarif demo transparan per kilogram dan per item untuk layanan reguler, kilat, dry clean, perawatan sepatu, dan linen rumah tangga.">
  <meta property="og:url" content="https://beninglaundry.example/pages/harga.html">
  <meta property="og:image" content="https://beninglaundry.example/assets/images/01-hero-ruang-cuci.webp">
```
- **Posisi pemasangan:** Ganti seluruh blok Open Graph di dalam `<head>` secara utuh.
- **Potongan kode HTML pengganti:**
```html
<meta property="og:type" content="website">
<meta property="og:site_name" content="Nama Laundry Anda">
<meta property="og:locale" content="id_ID">
<meta property="og:title" content="Daftar Harga — Nama Laundry Anda">
<meta property="og:description" content="Ringkasan layanan asli untuk halaman Daftar Harga di Nama Laundry Anda (maksimal sekitar 150–160 karakter).">
<meta property="og:url" content="https://DOMAIN-ANDA.com/pages/harga.html">
<meta property="og:image" content="https://DOMAIN-ANDA.com/assets/images/01-hero-ruang-cuci.webp">
```
- **Yang boleh / tidak boleh diubah:** Boleh mengganti `site_name`, `title`, `description`, `url`, dan `image`. Jangan mengubah nama atribut `property="og:..."`.
- **Langkah pemeriksaan:** Setelah live, uji URL pada debugger media sosial atau kirim tautan di WhatsApp untuk memastikan pratinjau muncul.

#### 5. Twitter Card
- **Lokasi file:** `pages/harga.html` (di dalam `<head>`)
- **Kata kunci `Ctrl+F`:** `name="twitter:card"`
- **Kode HTML asli yang harus ditemukan:**
```html
<meta name="twitter:card" content="summary_large_image">
  <meta name="twitter:title" content="Daftar Harga — Bening Laundry">
  <meta name="twitter:description" content="Tarif demo transparan per kilogram dan per item untuk layanan reguler, kilat, dry clean, perawatan sepatu, dan linen rumah tangga.">
  <meta name="twitter:image" content="https://beninglaundry.example/assets/images/01-hero-ruang-cuci.webp">
```
- **Posisi pemasangan:** Ganti langsung 4 baris tag Twitter Card di bawah blok Open Graph.
- **Potongan kode HTML pengganti:**
```html
<meta name="twitter:card" content="summary_large_image">
<meta name="twitter:title" content="Daftar Harga — Nama Laundry Anda">
<meta name="twitter:description" content="Ringkasan layanan asli untuk halaman Daftar Harga di Nama Laundry Anda (maksimal sekitar 150–160 karakter).">
<meta name="twitter:image" content="https://DOMAIN-ANDA.com/assets/images/01-hero-ruang-cuci.webp">
```
- **Yang boleh / tidak boleh diubah:** Boleh mengganti `title`, `description`, dan URL `image`. Pertahankan `summary_large_image`.
- **Langkah pemeriksaan:** Cek di View Page Source bahwa URL gambar mengarah ke `https://` publik yang valid.

#### 6. Favicon
- **Lokasi file:** `pages/harga.html` (di dalam `<head>`)
- **Kata kunci `Ctrl+F`:** `rel="icon"`
- **Kode HTML asli yang harus ditemukan:**
```html
<link rel="icon" type="image/svg+xml" href="../favicon.svg">
```
- **Posisi pemasangan:** Ganti file `../favicon.svg` langsung di folder root, atau ubah `href` bila menggunakan `.png`/`.ico`.
- **Potongan kode HTML pengganti (jika memakai PNG 32×32):**
```html
<link rel="icon" type="image/png" href="../favicon.png">
```
- **Yang boleh / tidak boleh diubah:** Jangan menghapus awalan `../` pada halaman di dalam folder `pages/`.
- **Langkah pemeriksaan:** Refresh keras (`Ctrl+F5`) dan pastikan ikon baru tampil pada tab browser.

#### 7. Heading Utama `<h1>`
- **Lokasi file:** `pages/harga.html` (di dalam `<main>`)
- **Kata kunci `Ctrl+F`:** `<h1`
- **Kode HTML asli yang harus ditemukan:**
```html
<h1 class="page-hero-title" data-i18n="prc.title">Daftar harga layanan per kilogram &amp; satuan.</h1>
```
- **Posisi pemasangan:** Ubah teks di dalam `<h1>...</h1>` tanpa menambah tag `<h1>` kedua pada halaman yang sama.
- **Potongan kode HTML pengganti (contoh):**
```html
<h1 class="page-hero-title">Judul Utama Asli Halaman Daftar Harga</h1>
```
- **Yang boleh / tidak boleh diubah:** Boleh mengubah teks judul. Pertahankan class CSS dan atribut `data-i18n` (lalu perbarui teks pasangannya di `assets/js/translations.js`).
- **Langkah pemeriksaan:** Pastikan setiap halaman tetap memiliki tepat satu `<h1>` yang terbaca jelas di desktop maupun HP.

#### 8. Atribut `alt` Gambar (Contoh elemen gambar pertama pada halaman)
- **Lokasi file:** `pages/harga.html` (di dalam `<main>`)
- **Kata kunci `Ctrl+F`:** `<img`
- **Kode HTML asli yang harus ditemukan (sampel gambar pertama):**
```html
(tidak ada)
```
- **Posisi pemasangan:** Sesuaikan teks `alt="..."` agar mendeskripsikan isi foto baru secara akurat.
- **Potongan kode HTML pengganti (sesuaikan nama file & kunci `data-i18n-alt`):**
```html
<img src="../assets/images/NAMA-FOTO-BARU.webp" alt="Deskripsi singkat dan faktual foto asli bisnis Anda" loading="lazy" decoding="async">
```
- **Yang boleh / tidak boleh diubah:** Jangan hapus atribut `alt`. Jika atribut `data-i18n-alt` tetap dipertahankan, **wajib perbarui** nilai kunci tersebut di `assets/js/translations.js` (ID & EN).
- **Langkah pemeriksaan:** Buka halaman, pastikan gambar tampil tajam, tidak terpotong aneh, dan atribut `alt` sesuai saat diperiksa di DevTools.

#### 9. Breadcrumb Navigasi
- **Lokasi file:** `pages/harga.html` (bagian atas `<main>`)
- **Kata kunci `Ctrl+F`:** `class="breadcrumb"`
- **Kode HTML asli yang harus ditemukan:**
```html
<nav class="breadcrumb" aria-label="Breadcrumb">
        <a href="../index.html" data-i18n="crumb.home">Beranda</a>
        <span aria-hidden="true">/</span>
        <span aria-current="page" data-i18n="nav.pricing">Harga</span>
      </nav>
```
- **Posisi pemasangan:** Ubah label breadcrumb bila nama halaman diubah.
- **Potongan kode HTML pengganti:**
```html
<nav class="breadcrumb" aria-label="Breadcrumb">
  <a href="../index.html">Beranda</a>
  <span aria-hidden="true">/</span>
  <span aria-current="page">Nama Halaman Baru</span>
</nav>
```
- **Yang boleh / tidak boleh diubah:** Pertahankan `href="../index.html"` agar navigasi kembali ke beranda tetap bekerja.
- **Langkah pemeriksaan:** Klik tautan `Beranda` pada breadcrumb di browser untuk memastikan menuju `index.html`.
### 7A. Alur Pemesanan (`pages/alur-pemesanan.html`)

#### 1. Tag `<title>`
- **Lokasi file:** `pages/alur-pemesanan.html` (di dalam `<head>`)
- **Kata kunci `Ctrl+F`:** `<title>`
- **Kode HTML asli yang harus ditemukan:**
```html
<title>Alur Pemesanan — Bening Laundry</title>
```
- **Posisi pemasangan:** Ganti langsung satu baris tag `<title>` tersebut di dalam `<head>` (jangan menduplikasi tag `<title>`).
- **Potongan kode HTML pengganti:**
```html
<title>Alur Pemesanan — Nama Laundry Anda</title>
```
- **Yang boleh / tidak boleh diubah:** Boleh mengubah teks di antara `<title>` dan `</title>`. Jangan menghapus tag pembuka/penutup. **Wajib perbarui pula** kunci `'meta.alur.title'` di `assets/js/translations.js` (ID dan EN) agar judul tidak tertimpa saat JavaScript aktif.
- **Langkah pemeriksaan:** Buka `pages/alur-pemesanan.html` di browser, periksa teks pada tab browser, lalu uji tombol `ID | EN`.

#### 2. Meta Description
- **Lokasi file:** `pages/alur-pemesanan.html` (di dalam `<head>`)
- **Kata kunci `Ctrl+F`:** `name="description"`
- **Kode HTML asli yang harus ditemukan:**
```html
<meta name="description" content="Enam langkah mudah pemesanan laundry dari permintaan jemput hingga pengantaran rapi, dilengkapi tanya jawab dan simulasi formulir pemesanan.">
```
- **Posisi pemasangan:** Ganti langsung baris `<meta name="description" ...>` di bawah `<title>`.
- **Potongan kode HTML pengganti:**
```html
<meta name="description" content="Ringkasan layanan asli untuk halaman Alur Pemesanan di Nama Laundry Anda (maksimal sekitar 150–160 karakter).">
```
- **Yang boleh / tidak boleh diubah:** Boleh mengubah nilai di dalam `content="..."`. Jangan menghapus atribut `name="description"`. **Wajib selaraskan** kunci `'meta.alur.desc'` pada `assets/js/translations.js`.
- **Langkah pemeriksaan:** Buka Inspect / View Page Source (`Ctrl+U`) dan pastikan teks `content="..."` sudah sesuai tanpa tanda kutip rusak.

#### 3. Canonical URL & Robots
- **Lokasi file:** `pages/alur-pemesanan.html` (di dalam `<head>`)
- **Kata kunci `Ctrl+F`:** `rel="canonical"`
- **Kode HTML asli yang harus ditemukan:**
```html
<meta name="robots" content="index, follow">
<link rel="canonical" href="https://beninglaundry.example/pages/alur-pemesanan.html">
```
- **Posisi pemasangan:** Ganti langsung URL domain contoh di dalam `href="..."` menggunakan domain resmi Anda.
- **Potongan kode HTML pengganti:**
```html
<meta name="robots" content="index, follow">
<link rel="canonical" href="https://DOMAIN-ANDA.com/pages/alur-pemesanan.html">
```
- **Yang boleh / tidak boleh diubah:** Boleh mengganti `https://beninglaundry.example` dengan domain resmi `https://`. Jangan ubah `content="index, follow"` menjadi `noindex` pada halaman produksi.
- **Langkah pemeriksaan:** Pastikan URL `canonical` dapat diakses (HTTP 200) setelah situs dipublikasikan.

#### 4. Open Graph (WhatsApp / Facebook Share Card)
- **Lokasi file:** `pages/alur-pemesanan.html` (di dalam `<head>`)
- **Kata kunci `Ctrl+F`:** `property="og:title"`
- **Kode HTML asli yang harus ditemukan:**
```html
<meta property="og:type" content="website">
  <meta property="og:site_name" content="Bening Laundry">
  <meta property="og:locale" content="id_ID">
  <meta property="og:title" content="Alur Pemesanan — Bening Laundry">
  <meta property="og:description" content="Enam langkah mudah pemesanan laundry dari permintaan jemput hingga pengantaran rapi, dilengkapi tanya jawab dan simulasi formulir pemesanan.">
  <meta property="og:url" content="https://beninglaundry.example/pages/alur-pemesanan.html">
  <meta property="og:image" content="https://beninglaundry.example/assets/images/01-hero-ruang-cuci.webp">
```
- **Posisi pemasangan:** Ganti seluruh blok Open Graph di dalam `<head>` secara utuh.
- **Potongan kode HTML pengganti:**
```html
<meta property="og:type" content="website">
<meta property="og:site_name" content="Nama Laundry Anda">
<meta property="og:locale" content="id_ID">
<meta property="og:title" content="Alur Pemesanan — Nama Laundry Anda">
<meta property="og:description" content="Ringkasan layanan asli untuk halaman Alur Pemesanan di Nama Laundry Anda (maksimal sekitar 150–160 karakter).">
<meta property="og:url" content="https://DOMAIN-ANDA.com/pages/alur-pemesanan.html">
<meta property="og:image" content="https://DOMAIN-ANDA.com/assets/images/01-hero-ruang-cuci.webp">
```
- **Yang boleh / tidak boleh diubah:** Boleh mengganti `site_name`, `title`, `description`, `url`, dan `image`. Jangan mengubah nama atribut `property="og:..."`.
- **Langkah pemeriksaan:** Setelah live, uji URL pada debugger media sosial atau kirim tautan di WhatsApp untuk memastikan pratinjau muncul.

#### 5. Twitter Card
- **Lokasi file:** `pages/alur-pemesanan.html` (di dalam `<head>`)
- **Kata kunci `Ctrl+F`:** `name="twitter:card"`
- **Kode HTML asli yang harus ditemukan:**
```html
<meta name="twitter:card" content="summary_large_image">
  <meta name="twitter:title" content="Alur Pemesanan — Bening Laundry">
  <meta name="twitter:description" content="Enam langkah mudah pemesanan laundry dari permintaan jemput hingga pengantaran rapi, dilengkapi tanya jawab dan simulasi formulir pemesanan.">
  <meta name="twitter:image" content="https://beninglaundry.example/assets/images/01-hero-ruang-cuci.webp">
```
- **Posisi pemasangan:** Ganti langsung 4 baris tag Twitter Card di bawah blok Open Graph.
- **Potongan kode HTML pengganti:**
```html
<meta name="twitter:card" content="summary_large_image">
<meta name="twitter:title" content="Alur Pemesanan — Nama Laundry Anda">
<meta name="twitter:description" content="Ringkasan layanan asli untuk halaman Alur Pemesanan di Nama Laundry Anda (maksimal sekitar 150–160 karakter).">
<meta name="twitter:image" content="https://DOMAIN-ANDA.com/assets/images/01-hero-ruang-cuci.webp">
```
- **Yang boleh / tidak boleh diubah:** Boleh mengganti `title`, `description`, dan URL `image`. Pertahankan `summary_large_image`.
- **Langkah pemeriksaan:** Cek di View Page Source bahwa URL gambar mengarah ke `https://` publik yang valid.

#### 6. Favicon
- **Lokasi file:** `pages/alur-pemesanan.html` (di dalam `<head>`)
- **Kata kunci `Ctrl+F`:** `rel="icon"`
- **Kode HTML asli yang harus ditemukan:**
```html
<link rel="icon" type="image/svg+xml" href="../favicon.svg">
```
- **Posisi pemasangan:** Ganti file `../favicon.svg` langsung di folder root, atau ubah `href` bila menggunakan `.png`/`.ico`.
- **Potongan kode HTML pengganti (jika memakai PNG 32×32):**
```html
<link rel="icon" type="image/png" href="../favicon.png">
```
- **Yang boleh / tidak boleh diubah:** Jangan menghapus awalan `../` pada halaman di dalam folder `pages/`.
- **Langkah pemeriksaan:** Refresh keras (`Ctrl+F5`) dan pastikan ikon baru tampil pada tab browser.

#### 7. Heading Utama `<h1>`
- **Lokasi file:** `pages/alur-pemesanan.html` (di dalam `<main>`)
- **Kata kunci `Ctrl+F`:** `<h1`
- **Kode HTML asli yang harus ditemukan:**
```html
<h1 class="page-hero-title" data-i18n="flow.title">Enam langkah dari keranjang hingga lemari Anda.</h1>
```
- **Posisi pemasangan:** Ubah teks di dalam `<h1>...</h1>` tanpa menambah tag `<h1>` kedua pada halaman yang sama.
- **Potongan kode HTML pengganti (contoh):**
```html
<h1 class="page-hero-title">Judul Utama Asli Halaman Alur Pemesanan</h1>
```
- **Yang boleh / tidak boleh diubah:** Boleh mengubah teks judul. Pertahankan class CSS dan atribut `data-i18n` (lalu perbarui teks pasangannya di `assets/js/translations.js`).
- **Langkah pemeriksaan:** Pastikan setiap halaman tetap memiliki tepat satu `<h1>` yang terbaca jelas di desktop maupun HP.

#### 8. Atribut `alt` Gambar (Contoh elemen gambar pertama pada halaman)
- **Lokasi file:** `pages/alur-pemesanan.html` (di dalam `<main>`)
- **Kata kunci `Ctrl+F`:** `<img`
- **Kode HTML asli yang harus ditemukan (sampel gambar pertama):**
```html
(tidak ada)
```
- **Posisi pemasangan:** Sesuaikan teks `alt="..."` agar mendeskripsikan isi foto baru secara akurat.
- **Potongan kode HTML pengganti (sesuaikan nama file & kunci `data-i18n-alt`):**
```html
<img src="../assets/images/NAMA-FOTO-BARU.webp" alt="Deskripsi singkat dan faktual foto asli bisnis Anda" loading="lazy" decoding="async">
```
- **Yang boleh / tidak boleh diubah:** Jangan hapus atribut `alt`. Jika atribut `data-i18n-alt` tetap dipertahankan, **wajib perbarui** nilai kunci tersebut di `assets/js/translations.js` (ID & EN).
- **Langkah pemeriksaan:** Buka halaman, pastikan gambar tampil tajam, tidak terpotong aneh, dan atribut `alt` sesuai saat diperiksa di DevTools.

#### 9. Breadcrumb Navigasi
- **Lokasi file:** `pages/alur-pemesanan.html` (bagian atas `<main>`)
- **Kata kunci `Ctrl+F`:** `class="breadcrumb"`
- **Kode HTML asli yang harus ditemukan:**
```html
<nav class="breadcrumb" aria-label="Breadcrumb">
        <a href="../index.html" data-i18n="crumb.home">Beranda</a>
        <span aria-hidden="true">/</span>
        <span aria-current="page" data-i18n="nav.orderFlow">Alur Pemesanan</span>
      </nav>
```
- **Posisi pemasangan:** Ubah label breadcrumb bila nama halaman diubah.
- **Potongan kode HTML pengganti:**
```html
<nav class="breadcrumb" aria-label="Breadcrumb">
  <a href="../index.html">Beranda</a>
  <span aria-hidden="true">/</span>
  <span aria-current="page">Nama Halaman Baru</span>
</nav>
```
- **Yang boleh / tidak boleh diubah:** Pertahankan `href="../index.html"` agar navigasi kembali ke beranda tetap bekerja.
- **Langkah pemeriksaan:** Klik tautan `Beranda` pada breadcrumb di browser untuk memastikan menuju `index.html`.
### 7A. Pickup & Delivery (`pages/pickup-delivery.html`)

#### 1. Tag `<title>`
- **Lokasi file:** `pages/pickup-delivery.html` (di dalam `<head>`)
- **Kata kunci `Ctrl+F`:** `<title>`
- **Kode HTML asli yang harus ditemukan:**
```html
<title>Pickup &amp; Delivery — Bening Laundry</title>
```
- **Posisi pemasangan:** Ganti langsung satu baris tag `<title>` tersebut di dalam `<head>` (jangan menduplikasi tag `<title>`).
- **Potongan kode HTML pengganti:**
```html
<title>Pickup & Delivery — Nama Laundry Anda</title>
```
- **Yang boleh / tidak boleh diubah:** Boleh mengubah teks di antara `<title>` dan `</title>`. Jangan menghapus tag pembuka/penutup. **Wajib perbarui pula** kunci `'meta.pickup.title'` di `assets/js/translations.js` (ID dan EN) agar judul tidak tertimpa saat JavaScript aktif.
- **Langkah pemeriksaan:** Buka `pages/pickup-delivery.html` di browser, periksa teks pada tab browser, lalu uji tombol `ID | EN`.

#### 2. Meta Description
- **Lokasi file:** `pages/pickup-delivery.html` (di dalam `<head>`)
- **Kata kunci `Ctrl+F`:** `name="description"`
- **Kode HTML asli yang harus ditemukan:**
```html
<meta name="description" content="Informasi jangkauan area antar-jemput, jadwal operasional kurir, biaya pengiriman, peta lokasi demo, dan formulir permintaan penjemputan.">
```
- **Posisi pemasangan:** Ganti langsung baris `<meta name="description" ...>` di bawah `<title>`.
- **Potongan kode HTML pengganti:**
```html
<meta name="description" content="Ringkasan layanan asli untuk halaman Pickup & Delivery di Nama Laundry Anda (maksimal sekitar 150–160 karakter).">
```
- **Yang boleh / tidak boleh diubah:** Boleh mengubah nilai di dalam `content="..."`. Jangan menghapus atribut `name="description"`. **Wajib selaraskan** kunci `'meta.pickup.desc'` pada `assets/js/translations.js`.
- **Langkah pemeriksaan:** Buka Inspect / View Page Source (`Ctrl+U`) dan pastikan teks `content="..."` sudah sesuai tanpa tanda kutip rusak.

#### 3. Canonical URL & Robots
- **Lokasi file:** `pages/pickup-delivery.html` (di dalam `<head>`)
- **Kata kunci `Ctrl+F`:** `rel="canonical"`
- **Kode HTML asli yang harus ditemukan:**
```html
<meta name="robots" content="index, follow">
<link rel="canonical" href="https://beninglaundry.example/pages/pickup-delivery.html">
```
- **Posisi pemasangan:** Ganti langsung URL domain contoh di dalam `href="..."` menggunakan domain resmi Anda.
- **Potongan kode HTML pengganti:**
```html
<meta name="robots" content="index, follow">
<link rel="canonical" href="https://DOMAIN-ANDA.com/pages/pickup-delivery.html">
```
- **Yang boleh / tidak boleh diubah:** Boleh mengganti `https://beninglaundry.example` dengan domain resmi `https://`. Jangan ubah `content="index, follow"` menjadi `noindex` pada halaman produksi.
- **Langkah pemeriksaan:** Pastikan URL `canonical` dapat diakses (HTTP 200) setelah situs dipublikasikan.

#### 4. Open Graph (WhatsApp / Facebook Share Card)
- **Lokasi file:** `pages/pickup-delivery.html` (di dalam `<head>`)
- **Kata kunci `Ctrl+F`:** `property="og:title"`
- **Kode HTML asli yang harus ditemukan:**
```html
<meta property="og:type" content="website">
  <meta property="og:site_name" content="Bening Laundry">
  <meta property="og:locale" content="id_ID">
  <meta property="og:title" content="Pickup &amp; Delivery — Bening Laundry">
  <meta property="og:description" content="Informasi jangkauan area antar-jemput, jadwal operasional kurir, biaya pengiriman, peta lokasi demo, dan formulir permintaan penjemputan.">
  <meta property="og:url" content="https://beninglaundry.example/pages/pickup-delivery.html">
  <meta property="og:image" content="https://beninglaundry.example/assets/images/01-hero-ruang-cuci.webp">
```
- **Posisi pemasangan:** Ganti seluruh blok Open Graph di dalam `<head>` secara utuh.
- **Potongan kode HTML pengganti:**
```html
<meta property="og:type" content="website">
<meta property="og:site_name" content="Nama Laundry Anda">
<meta property="og:locale" content="id_ID">
<meta property="og:title" content="Pickup & Delivery — Nama Laundry Anda">
<meta property="og:description" content="Ringkasan layanan asli untuk halaman Pickup & Delivery di Nama Laundry Anda (maksimal sekitar 150–160 karakter).">
<meta property="og:url" content="https://DOMAIN-ANDA.com/pages/pickup-delivery.html">
<meta property="og:image" content="https://DOMAIN-ANDA.com/assets/images/01-hero-ruang-cuci.webp">
```
- **Yang boleh / tidak boleh diubah:** Boleh mengganti `site_name`, `title`, `description`, `url`, dan `image`. Jangan mengubah nama atribut `property="og:..."`.
- **Langkah pemeriksaan:** Setelah live, uji URL pada debugger media sosial atau kirim tautan di WhatsApp untuk memastikan pratinjau muncul.

#### 5. Twitter Card
- **Lokasi file:** `pages/pickup-delivery.html` (di dalam `<head>`)
- **Kata kunci `Ctrl+F`:** `name="twitter:card"`
- **Kode HTML asli yang harus ditemukan:**
```html
<meta name="twitter:card" content="summary_large_image">
  <meta name="twitter:title" content="Pickup &amp; Delivery — Bening Laundry">
  <meta name="twitter:description" content="Informasi jangkauan area antar-jemput, jadwal operasional kurir, biaya pengiriman, peta lokasi demo, dan formulir permintaan penjemputan.">
  <meta name="twitter:image" content="https://beninglaundry.example/assets/images/01-hero-ruang-cuci.webp">
```
- **Posisi pemasangan:** Ganti langsung 4 baris tag Twitter Card di bawah blok Open Graph.
- **Potongan kode HTML pengganti:**
```html
<meta name="twitter:card" content="summary_large_image">
<meta name="twitter:title" content="Pickup & Delivery — Nama Laundry Anda">
<meta name="twitter:description" content="Ringkasan layanan asli untuk halaman Pickup & Delivery di Nama Laundry Anda (maksimal sekitar 150–160 karakter).">
<meta name="twitter:image" content="https://DOMAIN-ANDA.com/assets/images/01-hero-ruang-cuci.webp">
```
- **Yang boleh / tidak boleh diubah:** Boleh mengganti `title`, `description`, dan URL `image`. Pertahankan `summary_large_image`.
- **Langkah pemeriksaan:** Cek di View Page Source bahwa URL gambar mengarah ke `https://` publik yang valid.

#### 6. Favicon
- **Lokasi file:** `pages/pickup-delivery.html` (di dalam `<head>`)
- **Kata kunci `Ctrl+F`:** `rel="icon"`
- **Kode HTML asli yang harus ditemukan:**
```html
<link rel="icon" type="image/svg+xml" href="../favicon.svg">
```
- **Posisi pemasangan:** Ganti file `../favicon.svg` langsung di folder root, atau ubah `href` bila menggunakan `.png`/`.ico`.
- **Potongan kode HTML pengganti (jika memakai PNG 32×32):**
```html
<link rel="icon" type="image/png" href="../favicon.png">
```
- **Yang boleh / tidak boleh diubah:** Jangan menghapus awalan `../` pada halaman di dalam folder `pages/`.
- **Langkah pemeriksaan:** Refresh keras (`Ctrl+F5`) dan pastikan ikon baru tampil pada tab browser.

#### 7. Heading Utama `<h1>`
- **Lokasi file:** `pages/pickup-delivery.html` (di dalam `<main>`)
- **Kata kunci `Ctrl+F`:** `<h1`
- **Kode HTML asli yang harus ditemukan:**
```html
<h1 class="page-hero-title" data-i18n="pk.title">Penjemputan terjadwal untuk rutinitas yang lebih ringan.</h1>
```
- **Posisi pemasangan:** Ubah teks di dalam `<h1>...</h1>` tanpa menambah tag `<h1>` kedua pada halaman yang sama.
- **Potongan kode HTML pengganti (contoh):**
```html
<h1 class="page-hero-title">Judul Utama Asli Halaman Pickup & Delivery</h1>
```
- **Yang boleh / tidak boleh diubah:** Boleh mengubah teks judul. Pertahankan class CSS dan atribut `data-i18n` (lalu perbarui teks pasangannya di `assets/js/translations.js`).
- **Langkah pemeriksaan:** Pastikan setiap halaman tetap memiliki tepat satu `<h1>` yang terbaca jelas di desktop maupun HP.

#### 8. Atribut `alt` Gambar (Contoh elemen gambar pertama pada halaman)
- **Lokasi file:** `pages/pickup-delivery.html` (di dalam `<main>`)
- **Kata kunci `Ctrl+F`:** `<img`
- **Kode HTML asli yang harus ditemukan (sampel gambar pertama):**
```html
<img src="../assets/images/13-koleksi-pakaian-siap-antar.webp" alt="Deretan pakaian krem, arang, dan terakota di gantungan putih siap dikemas" data-i18n-alt="img.alt13" loading="eager" decoding="async">
```
- **Posisi pemasangan:** Sesuaikan teks `alt="..."` agar mendeskripsikan isi foto baru secara akurat.
- **Potongan kode HTML pengganti (sesuaikan nama file & kunci `data-i18n-alt`):**
```html
<img src="../assets/images/NAMA-FOTO-BARU.webp" alt="Deskripsi singkat dan faktual foto asli bisnis Anda" loading="lazy" decoding="async">
```
- **Yang boleh / tidak boleh diubah:** Jangan hapus atribut `alt`. Jika atribut `data-i18n-alt` tetap dipertahankan, **wajib perbarui** nilai kunci tersebut di `assets/js/translations.js` (ID & EN).
- **Langkah pemeriksaan:** Buka halaman, pastikan gambar tampil tajam, tidak terpotong aneh, dan atribut `alt` sesuai saat diperiksa di DevTools.

#### 9. Breadcrumb Navigasi
- **Lokasi file:** `pages/pickup-delivery.html` (bagian atas `<main>`)
- **Kata kunci `Ctrl+F`:** `class="breadcrumb"`
- **Kode HTML asli yang harus ditemukan:**
```html
<nav class="breadcrumb" aria-label="Breadcrumb">
        <a href="../index.html" data-i18n="crumb.home">Beranda</a>
        <span aria-hidden="true">/</span>
        <span aria-current="page" data-i18n="nav.pickup">Pickup &amp; Delivery</span>
      </nav>
```
- **Posisi pemasangan:** Ubah label breadcrumb bila nama halaman diubah.
- **Potongan kode HTML pengganti:**
```html
<nav class="breadcrumb" aria-label="Breadcrumb">
  <a href="../index.html">Beranda</a>
  <span aria-hidden="true">/</span>
  <span aria-current="page">Nama Halaman Baru</span>
</nav>
```
- **Yang boleh / tidak boleh diubah:** Pertahankan `href="../index.html"` agar navigasi kembali ke beranda tetap bekerja.
- **Langkah pemeriksaan:** Klik tautan `Beranda` pada breadcrumb di browser untuk memastikan menuju `index.html`.

#### 10. Schema JSON-LD (`DryCleaningOrLaundry`)
- **Lokasi file:** `pages/pickup-delivery.html` (di dalam `<head>`)
- **Kata kunci `Ctrl+F`:** `application/ld+json`
- **Kode HTML asli yang harus ditemukan:**
```html
<script type="application/ld+json">
{
  "@context": "https://schema.org",
  "@type": "DryCleaningOrLaundry",
  "name": "Bening Laundry",
  "description": "Layanan laundry kiloan, satuan, dry clean, sepatu, dan antar-jemput di Cipete, Jakarta Selatan. Pemisahan warna disiplin, deterjen lembut, dan jadwal transparan.",
  "url": "https://beninglaundry.example/pages/pickup-delivery.html",
  "image": "https://beninglaundry.example/assets/images/01-hero-ruang-cuci.webp",
  "telephone": "+62 813-9000-2410",
  "email": "halo@beninglaundry.example",
  "priceRange": "Rp12.000 - Rp75.000 (Demo)",
  "address": {
    "@type": "PostalAddress",
    "streetAddress": "Jl. Cipete Raya No. 18, Cilandak",
    "addressLocality": "Jakarta Selatan",
    "postalCode": "12410",
    "addressCountry": "ID"
  },
  "openingHoursSpecification": [
    {
      "@type": "OpeningHoursSpecification",
      "dayOfWeek": [
        "Monday",
        "Tuesday",
        "Wednesday",
        "Thursday",
        "Friday",
        "Saturday"
      ],
      "opens": "08:00",
      "closes": "20:00"
    },
    {
      "@type": "OpeningHoursSpecification",
      "dayOfWeek": "Sunday",
      "opens": "09:00",
      "closes": "17:00"
    }
  ]
}
  </script>
```
- **Posisi pemasangan:** Ganti nilai properti JSON di dalam tag `<script type="application/ld+json">` secara hati-hati (pastikan koma dan tanda kutip valid).
- **Potongan kode HTML pengganti (contoh):**
```html
<script type="application/ld+json">
{
  "@context": "https://schema.org",
  "@type": "DryCleaningOrLaundry",
  "name": "Nama Laundry Anda",
  "description": "Deskripsi singkat usaha laundry Anda.",
  "url": "https://DOMAIN-ANDA.com/pages/pickup-delivery.html",
  "image": "https://DOMAIN-ANDA.com/assets/images/01-hero-ruang-cuci.webp",
  "telephone": "+62 812-0000-0000",
  "email": "halo@domain-anda.com",
  "priceRange": "Rp10.000 - Rp80.000",
  "address": {
    "@type": "PostalAddress",
    "streetAddress": "Alamat Lengkap Jalan & Nomor",
    "addressLocality": "Kota Anda",
    "postalCode": "12345",
    "addressCountry": "ID"
  }
}
</script>
```
- **Yang boleh / tidak boleh diubah:** Jangan mencantumkan `aggregateRating` atau ulasan palsu. Jangan meninggalkan koma menggantung di akhir baris JSON.
- **Langkah pemeriksaan:** Validasi JSON menggunakan Rich Results Test Google setelah situs diunggah ke domain publik.
### 7A. Standar & Penanganan (`pages/standar-penanganan.html`)

#### 1. Tag `<title>`
- **Lokasi file:** `pages/standar-penanganan.html` (di dalam `<head>`)
- **Kata kunci `Ctrl+F`:** `<title>`
- **Kode HTML asli yang harus ditemukan:**
```html
<title>Standar &amp; Penanganan — Bening Laundry</title>
```
- **Posisi pemasangan:** Ganti langsung satu baris tag `<title>` tersebut di dalam `<head>` (jangan menduplikasi tag `<title>`).
- **Potongan kode HTML pengganti:**
```html
<title>Standar & Penanganan — Nama Laundry Anda</title>
```
- **Yang boleh / tidak boleh diubah:** Boleh mengubah teks di antara `<title>` dan `</title>`. Jangan menghapus tag pembuka/penutup. **Wajib perbarui pula** kunci `'meta.standar.title'` di `assets/js/translations.js` (ID dan EN) agar judul tidak tertimpa saat JavaScript aktif.
- **Langkah pemeriksaan:** Buka `pages/standar-penanganan.html` di browser, periksa teks pada tab browser, lalu uji tombol `ID | EN`.

#### 2. Meta Description
- **Lokasi file:** `pages/standar-penanganan.html` (di dalam `<head>`)
- **Kata kunci `Ctrl+F`:** `name="description"`
- **Kode HTML asli yang harus ditemukan:**
```html
<meta name="description" content="Proses pemisahan pakaian, pemilihan deterjen ramah serat, penanganan noda lokal, penyetrikaan uap, serta inspeksi kualitas akhir.">
```
- **Posisi pemasangan:** Ganti langsung baris `<meta name="description" ...>` di bawah `<title>`.
- **Potongan kode HTML pengganti:**
```html
<meta name="description" content="Ringkasan layanan asli untuk halaman Standar & Penanganan di Nama Laundry Anda (maksimal sekitar 150–160 karakter).">
```
- **Yang boleh / tidak boleh diubah:** Boleh mengubah nilai di dalam `content="..."`. Jangan menghapus atribut `name="description"`. **Wajib selaraskan** kunci `'meta.standar.desc'` pada `assets/js/translations.js`.
- **Langkah pemeriksaan:** Buka Inspect / View Page Source (`Ctrl+U`) dan pastikan teks `content="..."` sudah sesuai tanpa tanda kutip rusak.

#### 3. Canonical URL & Robots
- **Lokasi file:** `pages/standar-penanganan.html` (di dalam `<head>`)
- **Kata kunci `Ctrl+F`:** `rel="canonical"`
- **Kode HTML asli yang harus ditemukan:**
```html
<meta name="robots" content="index, follow">
<link rel="canonical" href="https://beninglaundry.example/pages/standar-penanganan.html">
```
- **Posisi pemasangan:** Ganti langsung URL domain contoh di dalam `href="..."` menggunakan domain resmi Anda.
- **Potongan kode HTML pengganti:**
```html
<meta name="robots" content="index, follow">
<link rel="canonical" href="https://DOMAIN-ANDA.com/pages/standar-penanganan.html">
```
- **Yang boleh / tidak boleh diubah:** Boleh mengganti `https://beninglaundry.example` dengan domain resmi `https://`. Jangan ubah `content="index, follow"` menjadi `noindex` pada halaman produksi.
- **Langkah pemeriksaan:** Pastikan URL `canonical` dapat diakses (HTTP 200) setelah situs dipublikasikan.

#### 4. Open Graph (WhatsApp / Facebook Share Card)
- **Lokasi file:** `pages/standar-penanganan.html` (di dalam `<head>`)
- **Kata kunci `Ctrl+F`:** `property="og:title"`
- **Kode HTML asli yang harus ditemukan:**
```html
<meta property="og:type" content="website">
  <meta property="og:site_name" content="Bening Laundry">
  <meta property="og:locale" content="id_ID">
  <meta property="og:title" content="Standar &amp; Penanganan — Bening Laundry">
  <meta property="og:description" content="Proses pemisahan pakaian, pemilihan deterjen ramah serat, penanganan noda lokal, penyetrikaan uap, serta inspeksi kualitas akhir.">
  <meta property="og:url" content="https://beninglaundry.example/pages/standar-penanganan.html">
  <meta property="og:image" content="https://beninglaundry.example/assets/images/01-hero-ruang-cuci.webp">
```
- **Posisi pemasangan:** Ganti seluruh blok Open Graph di dalam `<head>` secara utuh.
- **Potongan kode HTML pengganti:**
```html
<meta property="og:type" content="website">
<meta property="og:site_name" content="Nama Laundry Anda">
<meta property="og:locale" content="id_ID">
<meta property="og:title" content="Standar & Penanganan — Nama Laundry Anda">
<meta property="og:description" content="Ringkasan layanan asli untuk halaman Standar & Penanganan di Nama Laundry Anda (maksimal sekitar 150–160 karakter).">
<meta property="og:url" content="https://DOMAIN-ANDA.com/pages/standar-penanganan.html">
<meta property="og:image" content="https://DOMAIN-ANDA.com/assets/images/01-hero-ruang-cuci.webp">
```
- **Yang boleh / tidak boleh diubah:** Boleh mengganti `site_name`, `title`, `description`, `url`, dan `image`. Jangan mengubah nama atribut `property="og:..."`.
- **Langkah pemeriksaan:** Setelah live, uji URL pada debugger media sosial atau kirim tautan di WhatsApp untuk memastikan pratinjau muncul.

#### 5. Twitter Card
- **Lokasi file:** `pages/standar-penanganan.html` (di dalam `<head>`)
- **Kata kunci `Ctrl+F`:** `name="twitter:card"`
- **Kode HTML asli yang harus ditemukan:**
```html
<meta name="twitter:card" content="summary_large_image">
  <meta name="twitter:title" content="Standar &amp; Penanganan — Bening Laundry">
  <meta name="twitter:description" content="Proses pemisahan pakaian, pemilihan deterjen ramah serat, penanganan noda lokal, penyetrikaan uap, serta inspeksi kualitas akhir.">
  <meta name="twitter:image" content="https://beninglaundry.example/assets/images/01-hero-ruang-cuci.webp">
```
- **Posisi pemasangan:** Ganti langsung 4 baris tag Twitter Card di bawah blok Open Graph.
- **Potongan kode HTML pengganti:**
```html
<meta name="twitter:card" content="summary_large_image">
<meta name="twitter:title" content="Standar & Penanganan — Nama Laundry Anda">
<meta name="twitter:description" content="Ringkasan layanan asli untuk halaman Standar & Penanganan di Nama Laundry Anda (maksimal sekitar 150–160 karakter).">
<meta name="twitter:image" content="https://DOMAIN-ANDA.com/assets/images/01-hero-ruang-cuci.webp">
```
- **Yang boleh / tidak boleh diubah:** Boleh mengganti `title`, `description`, dan URL `image`. Pertahankan `summary_large_image`.
- **Langkah pemeriksaan:** Cek di View Page Source bahwa URL gambar mengarah ke `https://` publik yang valid.

#### 6. Favicon
- **Lokasi file:** `pages/standar-penanganan.html` (di dalam `<head>`)
- **Kata kunci `Ctrl+F`:** `rel="icon"`
- **Kode HTML asli yang harus ditemukan:**
```html
<link rel="icon" type="image/svg+xml" href="../favicon.svg">
```
- **Posisi pemasangan:** Ganti file `../favicon.svg` langsung di folder root, atau ubah `href` bila menggunakan `.png`/`.ico`.
- **Potongan kode HTML pengganti (jika memakai PNG 32×32):**
```html
<link rel="icon" type="image/png" href="../favicon.png">
```
- **Yang boleh / tidak boleh diubah:** Jangan menghapus awalan `../` pada halaman di dalam folder `pages/`.
- **Langkah pemeriksaan:** Refresh keras (`Ctrl+F5`) dan pastikan ikon baru tampil pada tab browser.

#### 7. Heading Utama `<h1>`
- **Lokasi file:** `pages/standar-penanganan.html` (di dalam `<main>`)
- **Kata kunci `Ctrl+F`:** `<h1`
- **Kode HTML asli yang harus ditemukan:**
```html
<h1 class="page-hero-title" data-i18n="std.title">Standar penanganan di balik setiap lipatan.</h1>
```
- **Posisi pemasangan:** Ubah teks di dalam `<h1>...</h1>` tanpa menambah tag `<h1>` kedua pada halaman yang sama.
- **Potongan kode HTML pengganti (contoh):**
```html
<h1 class="page-hero-title">Judul Utama Asli Halaman Standar & Penanganan</h1>
```
- **Yang boleh / tidak boleh diubah:** Boleh mengubah teks judul. Pertahankan class CSS dan atribut `data-i18n` (lalu perbarui teks pasangannya di `assets/js/translations.js`).
- **Langkah pemeriksaan:** Pastikan setiap halaman tetap memiliki tepat satu `<h1>` yang terbaca jelas di desktop maupun HP.

#### 8. Atribut `alt` Gambar (Contoh elemen gambar pertama pada halaman)
- **Lokasi file:** `pages/standar-penanganan.html` (di dalam `<main>`)
- **Kata kunci `Ctrl+F`:** `<img`
- **Kode HTML asli yang harus ditemukan (sampel gambar pertama):**
```html
<img src="../assets/images/04-keranjang-pilah-pakaian.webp" alt="Keranjang laundry minimalis berisi pakaian katun siap disortir berdasarkan warna" data-i18n-alt="img.alt04" loading="lazy" decoding="async">
```
- **Posisi pemasangan:** Sesuaikan teks `alt="..."` agar mendeskripsikan isi foto baru secara akurat.
- **Potongan kode HTML pengganti (sesuaikan nama file & kunci `data-i18n-alt`):**
```html
<img src="../assets/images/NAMA-FOTO-BARU.webp" alt="Deskripsi singkat dan faktual foto asli bisnis Anda" loading="lazy" decoding="async">
```
- **Yang boleh / tidak boleh diubah:** Jangan hapus atribut `alt`. Jika atribut `data-i18n-alt` tetap dipertahankan, **wajib perbarui** nilai kunci tersebut di `assets/js/translations.js` (ID & EN).
- **Langkah pemeriksaan:** Buka halaman, pastikan gambar tampil tajam, tidak terpotong aneh, dan atribut `alt` sesuai saat diperiksa di DevTools.

#### 9. Breadcrumb Navigasi
- **Lokasi file:** `pages/standar-penanganan.html` (bagian atas `<main>`)
- **Kata kunci `Ctrl+F`:** `class="breadcrumb"`
- **Kode HTML asli yang harus ditemukan:**
```html
<nav class="breadcrumb" aria-label="Breadcrumb">
        <a href="../index.html" data-i18n="crumb.home">Beranda</a>
        <span aria-hidden="true">/</span>
        <span aria-current="page" data-i18n="nav.standards">Standar &amp; Penanganan</span>
      </nav>
```
- **Posisi pemasangan:** Ubah label breadcrumb bila nama halaman diubah.
- **Potongan kode HTML pengganti:**
```html
<nav class="breadcrumb" aria-label="Breadcrumb">
  <a href="../index.html">Beranda</a>
  <span aria-hidden="true">/</span>
  <span aria-current="page">Nama Halaman Baru</span>
</nav>
```
- **Yang boleh / tidak boleh diubah:** Pertahankan `href="../index.html"` agar navigasi kembali ke beranda tetap bekerja.
- **Langkah pemeriksaan:** Klik tautan `Beranda` pada breadcrumb di browser untuk memastikan menuju `index.html`.
### 7A. Paket Langganan (`pages/paket-langganan.html`)

#### 1. Tag `<title>`
- **Lokasi file:** `pages/paket-langganan.html` (di dalam `<head>`)
- **Kata kunci `Ctrl+F`:** `<title>`
- **Kode HTML asli yang harus ditemukan:**
```html
<title>Paket Langganan — Bening Laundry</title>
```
- **Posisi pemasangan:** Ganti langsung satu baris tag `<title>` tersebut di dalam `<head>` (jangan menduplikasi tag `<title>`).
- **Potongan kode HTML pengganti:**
```html
<title>Paket Langganan — Nama Laundry Anda</title>
```
- **Yang boleh / tidak boleh diubah:** Boleh mengubah teks di antara `<title>` dan `</title>`. Jangan menghapus tag pembuka/penutup. **Wajib perbarui pula** kunci `'meta.paket.title'` di `assets/js/translations.js` (ID dan EN) agar judul tidak tertimpa saat JavaScript aktif.
- **Langkah pemeriksaan:** Buka `pages/paket-langganan.html` di browser, periksa teks pada tab browser, lalu uji tombol `ID | EN`.

#### 2. Meta Description
- **Lokasi file:** `pages/paket-langganan.html` (di dalam `<head>`)
- **Kata kunci `Ctrl+F`:** `name="description"`
- **Kode HTML asli yang harus ditemukan:**
```html
<meta name="description" content="Pilihan langganan laundry bulanan, keluarga, dan bisnis kecil dengan kuota fleksibel, jadwal penjemputan rutin, dan ketentuan jelas.">
```
- **Posisi pemasangan:** Ganti langsung baris `<meta name="description" ...>` di bawah `<title>`.
- **Potongan kode HTML pengganti:**
```html
<meta name="description" content="Ringkasan layanan asli untuk halaman Paket Langganan di Nama Laundry Anda (maksimal sekitar 150–160 karakter).">
```
- **Yang boleh / tidak boleh diubah:** Boleh mengubah nilai di dalam `content="..."`. Jangan menghapus atribut `name="description"`. **Wajib selaraskan** kunci `'meta.paket.desc'` pada `assets/js/translations.js`.
- **Langkah pemeriksaan:** Buka Inspect / View Page Source (`Ctrl+U`) dan pastikan teks `content="..."` sudah sesuai tanpa tanda kutip rusak.

#### 3. Canonical URL & Robots
- **Lokasi file:** `pages/paket-langganan.html` (di dalam `<head>`)
- **Kata kunci `Ctrl+F`:** `rel="canonical"`
- **Kode HTML asli yang harus ditemukan:**
```html
<meta name="robots" content="index, follow">
<link rel="canonical" href="https://beninglaundry.example/pages/paket-langganan.html">
```
- **Posisi pemasangan:** Ganti langsung URL domain contoh di dalam `href="..."` menggunakan domain resmi Anda.
- **Potongan kode HTML pengganti:**
```html
<meta name="robots" content="index, follow">
<link rel="canonical" href="https://DOMAIN-ANDA.com/pages/paket-langganan.html">
```
- **Yang boleh / tidak boleh diubah:** Boleh mengganti `https://beninglaundry.example` dengan domain resmi `https://`. Jangan ubah `content="index, follow"` menjadi `noindex` pada halaman produksi.
- **Langkah pemeriksaan:** Pastikan URL `canonical` dapat diakses (HTTP 200) setelah situs dipublikasikan.

#### 4. Open Graph (WhatsApp / Facebook Share Card)
- **Lokasi file:** `pages/paket-langganan.html` (di dalam `<head>`)
- **Kata kunci `Ctrl+F`:** `property="og:title"`
- **Kode HTML asli yang harus ditemukan:**
```html
<meta property="og:type" content="website">
  <meta property="og:site_name" content="Bening Laundry">
  <meta property="og:locale" content="id_ID">
  <meta property="og:title" content="Paket Langganan — Bening Laundry">
  <meta property="og:description" content="Pilihan langganan laundry bulanan, keluarga, dan bisnis kecil dengan kuota fleksibel, jadwal penjemputan rutin, dan ketentuan jelas.">
  <meta property="og:url" content="https://beninglaundry.example/pages/paket-langganan.html">
  <meta property="og:image" content="https://beninglaundry.example/assets/images/01-hero-ruang-cuci.webp">
```
- **Posisi pemasangan:** Ganti seluruh blok Open Graph di dalam `<head>` secara utuh.
- **Potongan kode HTML pengganti:**
```html
<meta property="og:type" content="website">
<meta property="og:site_name" content="Nama Laundry Anda">
<meta property="og:locale" content="id_ID">
<meta property="og:title" content="Paket Langganan — Nama Laundry Anda">
<meta property="og:description" content="Ringkasan layanan asli untuk halaman Paket Langganan di Nama Laundry Anda (maksimal sekitar 150–160 karakter).">
<meta property="og:url" content="https://DOMAIN-ANDA.com/pages/paket-langganan.html">
<meta property="og:image" content="https://DOMAIN-ANDA.com/assets/images/01-hero-ruang-cuci.webp">
```
- **Yang boleh / tidak boleh diubah:** Boleh mengganti `site_name`, `title`, `description`, `url`, dan `image`. Jangan mengubah nama atribut `property="og:..."`.
- **Langkah pemeriksaan:** Setelah live, uji URL pada debugger media sosial atau kirim tautan di WhatsApp untuk memastikan pratinjau muncul.

#### 5. Twitter Card
- **Lokasi file:** `pages/paket-langganan.html` (di dalam `<head>`)
- **Kata kunci `Ctrl+F`:** `name="twitter:card"`
- **Kode HTML asli yang harus ditemukan:**
```html
<meta name="twitter:card" content="summary_large_image">
  <meta name="twitter:title" content="Paket Langganan — Bening Laundry">
  <meta name="twitter:description" content="Pilihan langganan laundry bulanan, keluarga, dan bisnis kecil dengan kuota fleksibel, jadwal penjemputan rutin, dan ketentuan jelas.">
  <meta name="twitter:image" content="https://beninglaundry.example/assets/images/01-hero-ruang-cuci.webp">
```
- **Posisi pemasangan:** Ganti langsung 4 baris tag Twitter Card di bawah blok Open Graph.
- **Potongan kode HTML pengganti:**
```html
<meta name="twitter:card" content="summary_large_image">
<meta name="twitter:title" content="Paket Langganan — Nama Laundry Anda">
<meta name="twitter:description" content="Ringkasan layanan asli untuk halaman Paket Langganan di Nama Laundry Anda (maksimal sekitar 150–160 karakter).">
<meta name="twitter:image" content="https://DOMAIN-ANDA.com/assets/images/01-hero-ruang-cuci.webp">
```
- **Yang boleh / tidak boleh diubah:** Boleh mengganti `title`, `description`, dan URL `image`. Pertahankan `summary_large_image`.
- **Langkah pemeriksaan:** Cek di View Page Source bahwa URL gambar mengarah ke `https://` publik yang valid.

#### 6. Favicon
- **Lokasi file:** `pages/paket-langganan.html` (di dalam `<head>`)
- **Kata kunci `Ctrl+F`:** `rel="icon"`
- **Kode HTML asli yang harus ditemukan:**
```html
<link rel="icon" type="image/svg+xml" href="../favicon.svg">
```
- **Posisi pemasangan:** Ganti file `../favicon.svg` langsung di folder root, atau ubah `href` bila menggunakan `.png`/`.ico`.
- **Potongan kode HTML pengganti (jika memakai PNG 32×32):**
```html
<link rel="icon" type="image/png" href="../favicon.png">
```
- **Yang boleh / tidak boleh diubah:** Jangan menghapus awalan `../` pada halaman di dalam folder `pages/`.
- **Langkah pemeriksaan:** Refresh keras (`Ctrl+F5`) dan pastikan ikon baru tampil pada tab browser.

#### 7. Heading Utama `<h1>`
- **Lokasi file:** `pages/paket-langganan.html` (di dalam `<main>`)
- **Kata kunci `Ctrl+F`:** `<h1`
- **Kode HTML asli yang harus ditemukan:**
```html
<h1 class="page-hero-title" data-i18n="pkg.title">Paket langganan untuk rumah &amp; usaha kecil.</h1>
```
- **Posisi pemasangan:** Ubah teks di dalam `<h1>...</h1>` tanpa menambah tag `<h1>` kedua pada halaman yang sama.
- **Potongan kode HTML pengganti (contoh):**
```html
<h1 class="page-hero-title">Judul Utama Asli Halaman Paket Langganan</h1>
```
- **Yang boleh / tidak boleh diubah:** Boleh mengubah teks judul. Pertahankan class CSS dan atribut `data-i18n` (lalu perbarui teks pasangannya di `assets/js/translations.js`).
- **Langkah pemeriksaan:** Pastikan setiap halaman tetap memiliki tepat satu `<h1>` yang terbaca jelas di desktop maupun HP.

#### 8. Atribut `alt` Gambar (Contoh elemen gambar pertama pada halaman)
- **Lokasi file:** `pages/paket-langganan.html` (di dalam `<main>`)
- **Kata kunci `Ctrl+F`:** `<img`
- **Kode HTML asli yang harus ditemukan (sampel gambar pertama):**
```html
(tidak ada)
```
- **Posisi pemasangan:** Sesuaikan teks `alt="..."` agar mendeskripsikan isi foto baru secara akurat.
- **Potongan kode HTML pengganti (sesuaikan nama file & kunci `data-i18n-alt`):**
```html
<img src="../assets/images/NAMA-FOTO-BARU.webp" alt="Deskripsi singkat dan faktual foto asli bisnis Anda" loading="lazy" decoding="async">
```
- **Yang boleh / tidak boleh diubah:** Jangan hapus atribut `alt`. Jika atribut `data-i18n-alt` tetap dipertahankan, **wajib perbarui** nilai kunci tersebut di `assets/js/translations.js` (ID & EN).
- **Langkah pemeriksaan:** Buka halaman, pastikan gambar tampil tajam, tidak terpotong aneh, dan atribut `alt` sesuai saat diperiksa di DevTools.

#### 9. Breadcrumb Navigasi
- **Lokasi file:** `pages/paket-langganan.html` (bagian atas `<main>`)
- **Kata kunci `Ctrl+F`:** `class="breadcrumb"`
- **Kode HTML asli yang harus ditemukan:**
```html
<nav class="breadcrumb" aria-label="Breadcrumb">
        <a href="../index.html" data-i18n="crumb.home">Beranda</a>
        <span aria-hidden="true">/</span>
        <span aria-current="page" data-i18n="nav.packages">Langganan</span>
      </nav>
```
- **Posisi pemasangan:** Ubah label breadcrumb bila nama halaman diubah.
- **Potongan kode HTML pengganti:**
```html
<nav class="breadcrumb" aria-label="Breadcrumb">
  <a href="../index.html">Beranda</a>
  <span aria-hidden="true">/</span>
  <span aria-current="page">Nama Halaman Baru</span>
</nav>
```
- **Yang boleh / tidak boleh diubah:** Pertahankan `href="../index.html"` agar navigasi kembali ke beranda tetap bekerja.
- **Langkah pemeriksaan:** Klik tautan `Beranda` pada breadcrumb di browser untuk memastikan menuju `index.html`.
### 7A. Galeri & Fasilitas (`pages/galeri-fasilitas.html`)

#### 1. Tag `<title>`
- **Lokasi file:** `pages/galeri-fasilitas.html` (di dalam `<head>`)
- **Kata kunci `Ctrl+F`:** `<title>`
- **Kode HTML asli yang harus ditemukan:**
```html
<title>Galeri &amp; Fasilitas — Bening Laundry</title>
```
- **Posisi pemasangan:** Ganti langsung satu baris tag `<title>` tersebut di dalam `<head>` (jangan menduplikasi tag `<title>`).
- **Potongan kode HTML pengganti:**
```html
<title>Galeri & Fasilitas — Nama Laundry Anda</title>
```
- **Yang boleh / tidak boleh diubah:** Boleh mengubah teks di antara `<title>` dan `</title>`. Jangan menghapus tag pembuka/penutup. **Wajib perbarui pula** kunci `'meta.galeri.title'` di `assets/js/translations.js` (ID dan EN) agar judul tidak tertimpa saat JavaScript aktif.
- **Langkah pemeriksaan:** Buka `pages/galeri-fasilitas.html` di browser, periksa teks pada tab browser, lalu uji tombol `ID | EN`.

#### 2. Meta Description
- **Lokasi file:** `pages/galeri-fasilitas.html` (di dalam `<head>`)
- **Kata kunci `Ctrl+F`:** `name="description"`
- **Kode HTML asli yang harus ditemukan:**
```html
<meta name="description" content="Dokumentasi visual 14 foto lokal ruang cuci, peralatan, hasil lipatan, dry clean, perawatan sepatu kulit, dan linen bersih di Bening Laundry.">
```
- **Posisi pemasangan:** Ganti langsung baris `<meta name="description" ...>` di bawah `<title>`.
- **Potongan kode HTML pengganti:**
```html
<meta name="description" content="Ringkasan layanan asli untuk halaman Galeri & Fasilitas di Nama Laundry Anda (maksimal sekitar 150–160 karakter).">
```
- **Yang boleh / tidak boleh diubah:** Boleh mengubah nilai di dalam `content="..."`. Jangan menghapus atribut `name="description"`. **Wajib selaraskan** kunci `'meta.galeri.desc'` pada `assets/js/translations.js`.
- **Langkah pemeriksaan:** Buka Inspect / View Page Source (`Ctrl+U`) dan pastikan teks `content="..."` sudah sesuai tanpa tanda kutip rusak.

#### 3. Canonical URL & Robots
- **Lokasi file:** `pages/galeri-fasilitas.html` (di dalam `<head>`)
- **Kata kunci `Ctrl+F`:** `rel="canonical"`
- **Kode HTML asli yang harus ditemukan:**
```html
<meta name="robots" content="index, follow">
<link rel="canonical" href="https://beninglaundry.example/pages/galeri-fasilitas.html">
```
- **Posisi pemasangan:** Ganti langsung URL domain contoh di dalam `href="..."` menggunakan domain resmi Anda.
- **Potongan kode HTML pengganti:**
```html
<meta name="robots" content="index, follow">
<link rel="canonical" href="https://DOMAIN-ANDA.com/pages/galeri-fasilitas.html">
```
- **Yang boleh / tidak boleh diubah:** Boleh mengganti `https://beninglaundry.example` dengan domain resmi `https://`. Jangan ubah `content="index, follow"` menjadi `noindex` pada halaman produksi.
- **Langkah pemeriksaan:** Pastikan URL `canonical` dapat diakses (HTTP 200) setelah situs dipublikasikan.

#### 4. Open Graph (WhatsApp / Facebook Share Card)
- **Lokasi file:** `pages/galeri-fasilitas.html` (di dalam `<head>`)
- **Kata kunci `Ctrl+F`:** `property="og:title"`
- **Kode HTML asli yang harus ditemukan:**
```html
<meta property="og:type" content="website">
  <meta property="og:site_name" content="Bening Laundry">
  <meta property="og:locale" content="id_ID">
  <meta property="og:title" content="Galeri &amp; Fasilitas — Bening Laundry">
  <meta property="og:description" content="Dokumentasi visual 14 foto lokal ruang cuci, peralatan, hasil lipatan, dry clean, perawatan sepatu kulit, dan linen bersih di Bening Laundry.">
  <meta property="og:url" content="https://beninglaundry.example/pages/galeri-fasilitas.html">
  <meta property="og:image" content="https://beninglaundry.example/assets/images/01-hero-ruang-cuci.webp">
```
- **Posisi pemasangan:** Ganti seluruh blok Open Graph di dalam `<head>` secara utuh.
- **Potongan kode HTML pengganti:**
```html
<meta property="og:type" content="website">
<meta property="og:site_name" content="Nama Laundry Anda">
<meta property="og:locale" content="id_ID">
<meta property="og:title" content="Galeri & Fasilitas — Nama Laundry Anda">
<meta property="og:description" content="Ringkasan layanan asli untuk halaman Galeri & Fasilitas di Nama Laundry Anda (maksimal sekitar 150–160 karakter).">
<meta property="og:url" content="https://DOMAIN-ANDA.com/pages/galeri-fasilitas.html">
<meta property="og:image" content="https://DOMAIN-ANDA.com/assets/images/01-hero-ruang-cuci.webp">
```
- **Yang boleh / tidak boleh diubah:** Boleh mengganti `site_name`, `title`, `description`, `url`, dan `image`. Jangan mengubah nama atribut `property="og:..."`.
- **Langkah pemeriksaan:** Setelah live, uji URL pada debugger media sosial atau kirim tautan di WhatsApp untuk memastikan pratinjau muncul.

#### 5. Twitter Card
- **Lokasi file:** `pages/galeri-fasilitas.html` (di dalam `<head>`)
- **Kata kunci `Ctrl+F`:** `name="twitter:card"`
- **Kode HTML asli yang harus ditemukan:**
```html
<meta name="twitter:card" content="summary_large_image">
  <meta name="twitter:title" content="Galeri &amp; Fasilitas — Bening Laundry">
  <meta name="twitter:description" content="Dokumentasi visual 14 foto lokal ruang cuci, peralatan, hasil lipatan, dry clean, perawatan sepatu kulit, dan linen bersih di Bening Laundry.">
  <meta name="twitter:image" content="https://beninglaundry.example/assets/images/01-hero-ruang-cuci.webp">
```
- **Posisi pemasangan:** Ganti langsung 4 baris tag Twitter Card di bawah blok Open Graph.
- **Potongan kode HTML pengganti:**
```html
<meta name="twitter:card" content="summary_large_image">
<meta name="twitter:title" content="Galeri & Fasilitas — Nama Laundry Anda">
<meta name="twitter:description" content="Ringkasan layanan asli untuk halaman Galeri & Fasilitas di Nama Laundry Anda (maksimal sekitar 150–160 karakter).">
<meta name="twitter:image" content="https://DOMAIN-ANDA.com/assets/images/01-hero-ruang-cuci.webp">
```
- **Yang boleh / tidak boleh diubah:** Boleh mengganti `title`, `description`, dan URL `image`. Pertahankan `summary_large_image`.
- **Langkah pemeriksaan:** Cek di View Page Source bahwa URL gambar mengarah ke `https://` publik yang valid.

#### 6. Favicon
- **Lokasi file:** `pages/galeri-fasilitas.html` (di dalam `<head>`)
- **Kata kunci `Ctrl+F`:** `rel="icon"`
- **Kode HTML asli yang harus ditemukan:**
```html
<link rel="icon" type="image/svg+xml" href="../favicon.svg">
```
- **Posisi pemasangan:** Ganti file `../favicon.svg` langsung di folder root, atau ubah `href` bila menggunakan `.png`/`.ico`.
- **Potongan kode HTML pengganti (jika memakai PNG 32×32):**
```html
<link rel="icon" type="image/png" href="../favicon.png">
```
- **Yang boleh / tidak boleh diubah:** Jangan menghapus awalan `../` pada halaman di dalam folder `pages/`.
- **Langkah pemeriksaan:** Refresh keras (`Ctrl+F5`) dan pastikan ikon baru tampil pada tab browser.

#### 7. Heading Utama `<h1>`
- **Lokasi file:** `pages/galeri-fasilitas.html` (di dalam `<main>`)
- **Kata kunci `Ctrl+F`:** `<h1`
- **Kode HTML asli yang harus ditemukan:**
```html
<h1 class="page-hero-title" data-i18n="gal.title">Galeri ruang kerja, proses &amp; hasil perawatan.</h1>
```
- **Posisi pemasangan:** Ubah teks di dalam `<h1>...</h1>` tanpa menambah tag `<h1>` kedua pada halaman yang sama.
- **Potongan kode HTML pengganti (contoh):**
```html
<h1 class="page-hero-title">Judul Utama Asli Halaman Galeri & Fasilitas</h1>
```
- **Yang boleh / tidak boleh diubah:** Boleh mengubah teks judul. Pertahankan class CSS dan atribut `data-i18n` (lalu perbarui teks pasangannya di `assets/js/translations.js`).
- **Langkah pemeriksaan:** Pastikan setiap halaman tetap memiliki tepat satu `<h1>` yang terbaca jelas di desktop maupun HP.

#### 8. Atribut `alt` Gambar (Contoh elemen gambar pertama pada halaman)
- **Lokasi file:** `pages/galeri-fasilitas.html` (di dalam `<main>`)
- **Kata kunci `Ctrl+F`:** `<img`
- **Kode HTML asli yang harus ditemukan (sampel gambar pertama):**
```html
<img src="../assets/images/01-hero-ruang-cuci.webp" alt="Ruang cuci terang dengan mesin bukaan depan, keranjang rotan, rak kayu, dan kantong kanvas laundry" data-i18n-alt="img.alt01" loading="lazy" decoding="async">
```
- **Posisi pemasangan:** Sesuaikan teks `alt="..."` agar mendeskripsikan isi foto baru secara akurat.
- **Potongan kode HTML pengganti (sesuaikan nama file & kunci `data-i18n-alt`):**
```html
<img src="../assets/images/NAMA-FOTO-BARU.webp" alt="Deskripsi singkat dan faktual foto asli bisnis Anda" loading="lazy" decoding="async">
```
- **Yang boleh / tidak boleh diubah:** Jangan hapus atribut `alt`. Jika atribut `data-i18n-alt` tetap dipertahankan, **wajib perbarui** nilai kunci tersebut di `assets/js/translations.js` (ID & EN).
- **Langkah pemeriksaan:** Buka halaman, pastikan gambar tampil tajam, tidak terpotong aneh, dan atribut `alt` sesuai saat diperiksa di DevTools.

#### 9. Breadcrumb Navigasi
- **Lokasi file:** `pages/galeri-fasilitas.html` (bagian atas `<main>`)
- **Kata kunci `Ctrl+F`:** `class="breadcrumb"`
- **Kode HTML asli yang harus ditemukan:**
```html
<nav class="breadcrumb" aria-label="Breadcrumb">
        <a href="../index.html" data-i18n="crumb.home">Beranda</a>
        <span aria-hidden="true">/</span>
        <span aria-current="page" data-i18n="nav.gallery">Galeri</span>
      </nav>
```
- **Posisi pemasangan:** Ubah label breadcrumb bila nama halaman diubah.
- **Potongan kode HTML pengganti:**
```html
<nav class="breadcrumb" aria-label="Breadcrumb">
  <a href="../index.html">Beranda</a>
  <span aria-hidden="true">/</span>
  <span aria-current="page">Nama Halaman Baru</span>
</nav>
```
- **Yang boleh / tidak boleh diubah:** Pertahankan `href="../index.html"` agar navigasi kembali ke beranda tetap bekerja.
- **Langkah pemeriksaan:** Klik tautan `Beranda` pada breadcrumb di browser untuk memastikan menuju `index.html`.


---

## 8. Memperbarui `sitemap.xml` & `robots.txt`
1. Buka `sitemap.xml` di root folder.
2. Ganti seluruh kemunculan `https://beninglaundry.example` dengan domain resmi `https://` Anda.
3. Buka `robots.txt`, lalu ganti baris `Sitemap:` menjadi `Sitemap: https://DOMAIN-ANDA.com/sitemap.xml`.
