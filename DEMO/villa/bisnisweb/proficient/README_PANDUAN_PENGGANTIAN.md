# Panduan Penggantian Konten & SEO — Savana Sembada (D054)

Dokumen ini menjadi panduan praktis untuk mengganti seluruh data demo **Savana Sembada** dengan data resmi pemilik villa sebelum website dipublikasikan. Seluruh lokasi file, kata kunci pencarian (`Ctrl+F`), dan potongan kode di bawah mengikuti struktur aktual folder `SAVANA_SEMBADA_WEBSITE/`.

> **Catatan:** Data tarif, nomor WhatsApp (`6281390004455`), email (`stay@savanasembada-demo.id`), alamat, koordinat, testimoni, akun media sosial, dan domain (`https://GANTI-DOMAIN-FINAL.com`) pada paket ini adalah **contoh demo**.

---

## 1. Ringkasan Status Data & Item yang Wajib Diganti

| Item | Lokasi File Utama | Nilai Demo Saat Ini | Status |
|---|---|---|---|
| Nama Brand & Tagline | Seluruh HTML + `assets/js/translations.js` | `Savana Sembada` | Opsional (jika nama bisnis berbeda) |
| Nomor WhatsApp Reservasi | `assets/js/translations.js` + seluruh HTML (`wa.me/6281390004455`) | `6281390004455` / `+62 813-9000-4455` | **Wajib Diganti** |
| Email Resmi | Seluruh HTML + `index.html` JSON-LD + `assets/js/translations.js` | `stay@savanasembada-demo.id` | **Wajib Diganti** |
| Alamat & Jam Check-in/out | Seluruh HTML + `index.html` JSON-LD + `assets/js/translations.js` | `Jl. Kaliurang Km 14.5, Hargobinangun, Pakem, Sleman, Yogyakarta 55582` | **Wajib Diganti** |
| Koordinat Lokasi | `index.html`, `pages/pengalaman.html`, `assets/js/translations.js` | `7.6482° LS, 110.4271° BT · +640 mdpl · Pakem, Sleman` | **Wajib Diganti** |
| Embed Google Maps & Link Peta | `pages/pengalaman.html` | `Pakem+Sleman+Yogyakarta` | **Wajib Diganti** |
| Akun Media Sosial | Footer seluruh 8 file HTML | `instagram.com/savanasembada.demo`, `facebook.com/savanasembada.demo` | **Wajib Diganti** |
| Domain Produksi (SEO) | 8 file HTML + `sitemap.xml` + `robots.txt` | `https://GANTI-DOMAIN-FINAL.com` | **Wajib Diganti** |
| Data 4 Unit Villa & Tarif | `assets/js/translations.js` (`window.SAVANA_UNITS`) | `lembah`, `savana`, `sembada`, `horizon` | **Wajib Diverifikasi** |
| 6 Layanan Tambahan | `assets/js/translations.js` (`window.SAVANA_SERVICES`) | Sarapan, Private Chef, BBQ, Transfer YIA, Sewa Mobil, Housekeeping | **Wajib Diverifikasi** |
| 3 Paket Menginap & Syarat | `pages/paket.html` + `assets/js/translations.js` (`pkg1`–`pkg3`) | Paket demo 2D1N / 3D2N | **Wajib Diverifikasi** |
| Ulasan Tamu (3 testimoni) | `index.html` + `assets/js/translations.js` (`home.rev1`–`rev3`) | Ulasan contoh demo | **Wajib Diganti** |
| 12 Foto Lokal WebP | `assets/images/01-...webp` s.d. `12-...webp` | Foto ilustrasi villa D054 | **Sesuaikan dengan foto asli properti** |

---

## 2. Inventaris Tepat 12 Aset Foto (`assets/images/`)

Website ini menggunakan **tepat 12 foto lokal WebP** (tidak kurang, tidak lebih). Saat mengganti dengan foto asli properti, gunakan **nama file yang sama persis** agar seluruh referensi di HTML dan JS tetap berjalan.

| No | Nama File | Rasio Ideal | Digunakan Pada |
|---|---|---|---|
| 1 | `01-hero-villa-savana.webp` | 16:9 | Hero Beranda, `og:image`/`twitter:image` & JSON-LD `index.html`, Galeri, Unit `horizon` |
| 2 | `02-villa-satu-kamar.webp` | 4:3 | Unit `lembah`, `og:image` `tipe-villa.html`, default foto `detail-unit.html`, Galeri |
| 3 | `03-pavilion-keluarga.webp` | 4:3 | Unit `sembada`, `og:image` `detail-unit.html`, Paket 3 (`paket.html`), Galeri |
| 4 | `04-kolam-taman-organik.webp` | 16:9 | Bento Beranda, Unit `savana`, Hero & `og:image` `fasilitas.html`, Galeri |
| 5 | `05-dapur-teras-makan.webp` | 4:3 / 16:9 | Bento Beranda, Unit `savana`, `og:image` `layanan.html`, Galeri |
| 6 | `06-kamar-mandi-terbuka.webp` | 4:3 | Band Penawaran Beranda, Unit `lembah`, Galeri Beranda & Fasilitas |
| 7 | `07-lengkungan-arsitektur.webp` | 4:3 | Hero & `og:image` `tentang.html`, Unit `horizon`, Galeri Beranda |
| 8 | `08-kolam-privat-kamar.webp` | 4:3 | Unit `lembah`, Paket 1 (`paket.html`), Galeri Beranda |
| 9 | `09-sudut-santai-lembah.webp` | 4:3 | Seksi Filosofi `tentang.html`, Hero & `og:image` `pengalaman.html`, Unit `sembada`, Galeri |
| 10 | `10-daybed-taman-villa.webp` | 4:3 | Unit `savana`, Galeri Beranda & Fasilitas |
| 11 | `11-sarapan-teras-privat.webp` | 4:3 | Paket 2 & `og:image` `paket.html`, Galeri Beranda & Fasilitas |
| 12 | `12-wastafel-batu-kobalt.webp` | 4:3 | Unit `horizon`, Galeri Beranda & Fasilitas |

---

## 3. Penggantian Kontak Cepat (`assets/js/translations.js`)

1. Buka file `assets/js/translations.js`.
2. Tekan `Ctrl+F`, cari `window.SAVANA_CONFIG`.
3. Perbarui blok berikut:
```javascript
window.SAVANA_CONFIG = {
  brandName: "Savana Sembada",
  whatsappNumber: "6281390004455", // GANTI dengan nomor WA internasional tanpa tanda + / spasi
  emailDemo: "stay@savanasembada-demo.id",
  phoneDisplay: "+62 813-9000-4455",
  defaultLang: "id",
  storageKey: "savana_lang"
};
```
4. Selain di `SAVANA_CONFIG`, lakukan pencarian massal (`Find in Files` di VS Code) untuk:
   - `6281390004455` → ganti ke nomor WA produksi tanpa `+` dan tanpa spasi (termasuk pada tautan `href="https://wa.me/..."` di semua 8 file HTML dan 3 tombol paket di `pages/paket.html`).
   - `+62 813-9000-4455` → ganti ke tampilan nomor yang rapi.
   - `stay@savanasembada-demo.id` → ganti ke email resmi villa.
   - `savanasembada.demo` → ganti ke username Instagram dan Facebook resmi.

---

## 4. Penggantian Data Bilingual ID/EN (`assets/js/translations.js`)

Website memiliki pengalih bahasa **Bahasa Indonesia (`id`, default)** dan **English (`en`)** yang tersimpan di `localStorage` (`savana_lang`). Setiap kali mengganti teks tampilan di HTML, perbarui pula key pasangannya di **`SAVANA_I18N.id`** dan **`SAVANA_I18N.en`**, karena `main.js` menimpa elemen ber-atribut `data-i18n` saat halaman dimuat.

- **Data Unit Villa:** Edit `window.SAVANA_UNITS` (`lembah`, `savana`, `sembada`, `horizon`). Setiap unit memiliki `image`, `gallery`, `price`, `area`, `bedrooms`, `guests`, `pool`, `kitchen`, `name`, `tagline`, `desc`, `features`, dan `policies` dalam `{ id, en }`.
- **Data Layanan Tambahan:** Edit `window.SAVANA_SERVICES` (6 objek dengan `cat`: `"dining"`, `"transport"`, atau `"care"`).
- **Judul & Deskripsi Meta Dinamis saat Ganti Bahasa:** Edit key `meta.home.title`, `meta.home.desc`, `meta.about.title`, dst. di kedua cabang `id` dan `en`.

---

## 5. Penggantian Embed Peta Google Maps (`pages/pengalaman.html`)

- **Lokasi file:** `pages/pengalaman.html`
- **Kata kunci `Ctrl+F`:** `iframe` atau `maps?q=Pakem`
- **Posisi pemasangan:** Di dalam `<div class="map-box">` pada section `#lokasi`.
- **KODE SAAT INI (asli):**
```html
              <iframe
                src="https://www.google.com/maps?q=Pakem+Sleman+Yogyakarta&output=embed"
                title="Peta Lokasi Savana Sembada Pakem Sleman"
                loading="lazy"
                referrerpolicy="no-referrer-when-downgrade"
              ></iframe>
```
- **KODE PENGGANTI (contoh menggunakan tautan semat resmi Google Maps):**
```html
              <iframe
                src="https://www.google.com/maps?q=-7.6482,110.4271&z=15&output=embed"
                title="Peta Lokasi Nama Villa Anda"
                loading="lazy"
                referrerpolicy="no-referrer-when-downgrade"
              ></iframe>
```
- **Juga perbarui tautan tombol peta di atasnya** (`Ctrl+F`: `maps.google.com/?q=Pakem`):
```html
<a href="https://maps.google.com/?q=Pakem+Sleman+Yogyakarta" target="_blank" rel="noopener noreferrer" class="btn-s btn-cobalt btn-s-sm" data-i18n="exp.loc.mapBtn">Buka Google Maps</a>
```
  Ganti `href` dengan tautan Google Maps Share URL properti Anda.
- **Yang boleh diubah:** Nilai `src` dan `title`. **Yang tidak boleh diubah:** Atribut `loading="lazy"`, `referrerpolicy="no-referrer-when-downgrade"`, serta pembungkus `<div class="map-box">`.
- **Pemeriksaan:** Buka `pages/pengalaman.html` di browser dan pastikan pin lokasi tampil tepat serta tombol **Buka Google Maps** mengarah ke lokasi benar.

---

## 6. Checklist Khusus Kategori Villa

- [ ] Pastikan kapasitas maksimal tamu & anak sesuai kebijakan aktual tiap unit.
- [ ] Pastikan dimensi kolam renang privat (`6 × 3 m`, `10 × 4 m`, `12 × 4.5 m`, `14 × 5 m`) sesuai kondisi asli.
- [ ] Sesuaikan jam `Check-in` (`14.00 WIB`) & `Check-out` (`12.00 WIB`) di `footer.hours`, `SAVANA_UNITS`, dan JSON-LD `index.html`.
- [ ] Perbarui syarat paket, periode *blackout* libur panjang, dan kebijakan reschedule di `pages/paket.html` dan `translations.js`.
- [ ] Hapus/ganti label `(Contoh Demo)` / `(Ulasan contoh)` hanya setelah seluruh data ulasan dan tarif benar-benar asli dari pemilik villa.

---

## 7A. Panduan Lengkap Penggantian SEO (Kode HTML Asli & Pengganti)

Seluruh penggantian domain di bawah menggunakan contoh domain produksi **`https://namavillabaru.com`**. Ganti nilai tersebut dengan domain final Anda (tanpa tanda garis miring ganda di akhir URL).

### Item SEO 1 — `<title>` dan `<meta name="description">` (`index.html`)
- **Lokasi:** `index.html` (bagian `<head>`)
- **Kata kunci `Ctrl+F`:** `<title>Savana Sembada`
- **Posisi pemasangan:** Ganti langsung 2 baris tepat di bawah `<meta name="viewport" ...>`.
- **KODE SAAT INI:**
```html
  <title>Savana Sembada — Villa Privat Biophilic di Perbukitan Sleman</title>
  <meta name="description" content="Savana Sembada adalah koleksi villa privat 1–4 kamar dengan kolam renang pribadi, dapur terbuka, taman hijau, dan suasana tenang di Pakem, Sleman." />
```
- **KODE PENGGANTI (contoh):**
```html
  <title>Savana Sembada — Villa Privat Kolam Pribadi di Pakem, Sleman</title>
  <meta name="description" content="Sewa villa privat 1–4 kamar di Pakem, Sleman dengan kolam renang pribadi, dapur terbuka, taman hijau, dan layanan reservasi langsung via WhatsApp." />
```
- **Yang boleh diubah:** Teks di dalam `<title>...</title>` (ideal 50–60 karakter) dan isi `content="..."` (ideal 120–155 karakter).
- **Yang tidak boleh diubah:** Nama tag `<title>`, `<meta name="description"`, dan tanda kutip.
- **Jangan lupa sinkronkan `assets/js/translations.js`** (`Ctrl+F`: `"meta.home.title"`):
```javascript
    "meta.home.title": "Savana Sembada — Villa Privat Biophilic di Perbukitan Sleman",
    "meta.home.desc": "Savana Sembada adalah koleksi villa privat 1–4 kamar dengan kolam renang pribadi, dapur terbuka, taman hijau, dan suasana tenang di Pakem, Sleman.",
```
- **Pemeriksaan:** Buka `index.html`, periksa judul tab browser, lalu klik tombol **EN** dan pastikan judul ikut berganti sesuai `SAVANA_I18N.en["meta.home.title"]`.

---

### Item SEO 2 — `<meta name="robots">` & `<link rel="canonical">` (`index.html`)
- **Lokasi:** `index.html` (bagian `<head>`)
- **Kata kunci `Ctrl+F`:** `GANTI-DOMAIN-FINAL.com`
- **Posisi pemasangan:** Tepat di bawah `<meta name="description" ...>`.
- **KODE SAAT INI:**
```html
  <meta name="robots" content="index, follow" />
  <link rel="canonical" href="https://GANTI-DOMAIN-FINAL.com/" />
```
- **KODE PENGGANTI (contoh):**
```html
  <meta name="robots" content="index, follow" />
  <link rel="canonical" href="https://namavillabaru.com/" />
```
- **Yang boleh diubah:** Hanya domain pada `href`. **Yang tidak boleh diubah:** `rel="canonical"` dan `content="index, follow"` (kecuali Anda memang ingin menyembunyikan halaman dari mesin pencari).
- **Pemeriksaan:** Klik kanan → *View Page Source* di browser dan pastikan tidak ada lagi teks `GANTI-DOMAIN-FINAL.com`.

---

### Item SEO 3 — Open Graph / Social Preview (`index.html`)
- **Lokasi:** `index.html` (bagian `<head>`)
- **Kata kunci `Ctrl+F`:** `Open Graph / Social Preview`
- **Posisi pemasangan:** Di bawah `<link rel="icon" ...>`.
- **KODE SAAT INI:**
```html
  <!-- Open Graph / Social Preview -->
  <meta property="og:type" content="website" />
  <meta property="og:locale" content="id_ID" />
  <meta property="og:locale:alternate" content="en_US" />
  <meta property="og:title" content="Savana Sembada — Villa Privat Biophilic di Perbukitan Sleman" />
  <meta property="og:description" content="Koleksi villa privat 1–4 kamar dengan kolam renang pribadi, dapur terbuka, taman hijau, dan suasana tenang di Pakem, Sleman." />
  <meta property="og:url" content="https://GANTI-DOMAIN-FINAL.com/" />
  <meta property="og:image" content="https://GANTI-DOMAIN-FINAL.com/assets/images/01-hero-villa-savana.webp" />
```
- **KODE PENGGANTI (contoh):**
```html
  <!-- Open Graph / Social Preview -->
  <meta property="og:type" content="website" />
  <meta property="og:locale" content="id_ID" />
  <meta property="og:locale:alternate" content="en_US" />
  <meta property="og:title" content="Savana Sembada — Villa Privat Kolam Pribadi di Pakem, Sleman" />
  <meta property="og:description" content="Sewa villa privat 1–4 kamar dengan kolam renang pribadi, dapur terbuka, taman hijau, dan reservasi langsung via WhatsApp." />
  <meta property="og:url" content="https://namavillabaru.com/" />
  <meta property="og:image" content="https://namavillabaru.com/assets/images/01-hero-villa-savana.webp" />
```
- **Yang boleh diubah:** Isi `content` pada `og:title`, `og:description`, `og:url`, dan `og:image` (wajib URL absolut HTTPS).
- **Yang tidak boleh diubah:** `property="og:type"`, `og:locale`, `og:locale:alternate`.
- **Pemeriksaan:** Setelah online, uji link di *Facebook Sharing Debugger* atau kirim ke chat WhatsApp pribadi untuk memastikan thumbnail muncul.

---

### Item SEO 4 — Twitter / X Card (`index.html`)
- **Lokasi:** `index.html` (bagian `<head>`)
- **Kata kunci `Ctrl+F`:** `Twitter / X Card`
- **Posisi pemasangan:** Tepat di bawah blok Open Graph.
- **KODE SAAT INI:**
```html
  <!-- Twitter / X Card -->
  <meta name="twitter:card" content="summary_large_image" />
  <meta name="twitter:title" content="Savana Sembada — Villa Privat Biophilic di Perbukitan Sleman" />
  <meta name="twitter:description" content="Koleksi villa privat 1–4 kamar dengan kolam renang pribadi, dapur terbuka, taman hijau, dan suasana tenang di Pakem, Sleman." />
  <meta name="twitter:image" content="https://GANTI-DOMAIN-FINAL.com/assets/images/01-hero-villa-savana.webp" />
```
- **KODE PENGGANTI (contoh):**
```html
  <!-- Twitter / X Card -->
  <meta name="twitter:card" content="summary_large_image" />
  <meta name="twitter:title" content="Savana Sembada — Villa Privat Kolam Pribadi di Pakem, Sleman" />
  <meta name="twitter:description" content="Sewa villa privat 1–4 kamar dengan kolam renang pribadi, dapur terbuka, taman hijau, dan reservasi langsung via WhatsApp." />
  <meta name="twitter:image" content="https://namavillabaru.com/assets/images/01-hero-villa-savana.webp" />
```
- **Yang boleh diubah:** Nilai `content` judul, deskripsi, dan URL gambar absolut.
- **Yang tidak boleh diubah:** `name="twitter:card"` dan `content="summary_large_image"`.
- **Pemeriksaan:** Pastikan URL pada `twitter:image` dapat dibuka langsung di tab browser setelah website di-deploy.

---

### Item SEO 5 — Structured Data JSON-LD `LodgingBusiness` (`index.html`)
- **Lokasi:** `index.html` (akhir bagian `<head>`)
- **Kata kunci `Ctrl+F`:** `application/ld+json`
- **Posisi pemasangan:** Tepat sebelum tag penutup `</head>`.
- **KODE SAAT INI:**
```html
  <!-- Structured Data (JSON-LD LodgingBusiness — data demo) -->
  <script type="application/ld+json">
  {
    "@context": "https://schema.org",
    "@type": "LodgingBusiness",
    "name": "Savana Sembada",
    "description": "Koleksi villa privat 1–4 kamar dengan kolam renang pribadi, dapur terbuka, taman hijau, dan suasana tenang di Pakem, Sleman.",
    "url": "https://GANTI-DOMAIN-FINAL.com/",
    "image": "https://GANTI-DOMAIN-FINAL.com/assets/images/01-hero-villa-savana.webp",
    "telephone": "+62-813-9000-4455",
    "email": "stay@savanasembada-demo.id",
    "checkinTime": "14:00",
    "checkoutTime": "12:00",
    "address": {
      "@type": "PostalAddress",
      "streetAddress": "Jl. Kaliurang Km 14.5, Hargobinangun, Pakem",
      "addressLocality": "Sleman",
      "addressRegion": "DI Yogyakarta",
      "postalCode": "55582",
      "addressCountry": "ID"
    }
  }
  </script>
```
- **KODE PENGGANTI (contoh):**
```html
  <!-- Structured Data (JSON-LD LodgingBusiness) -->
  <script type="application/ld+json">
  {
    "@context": "https://schema.org",
    "@type": "LodgingBusiness",
    "name": "Savana Sembada",
    "description": "Villa privat 1–4 kamar dengan kolam renang pribadi, dapur terbuka, dan taman hijau di Pakem, Sleman.",
    "url": "https://namavillabaru.com/",
    "image": "https://namavillabaru.com/assets/images/01-hero-villa-savana.webp",
    "telephone": "+62-812-0000-0000",
    "email": "reservasi@namavillabaru.com",
    "checkinTime": "14:00",
    "checkoutTime": "12:00",
    "address": {
      "@type": "PostalAddress",
      "streetAddress": "Alamat Resmi Villa Anda",
      "addressLocality": "Sleman",
      "addressRegion": "DI Yogyakarta",
      "postalCode": "55582",
      "addressCountry": "ID"
    }
  }
  </script>
```
- **Yang boleh diubah:** Nilai di sebelah kanan titik dua (nama, deskripsi, URL, foto, telepon, email, jam check-in/out, alamat).
- **Yang tidak boleh diubah:** Struktur kurung kurawal `{ }`, tanda koma antar baris, `@context`, `@type`, dan nama properti (`"streetAddress"`, dll.).
- **Pemeriksaan:** Validasi hasilnya di *Google Rich Results Test* (`https://search.google.com/test/rich-results`) — pastikan 0 error sintaks JSON.

---

### Item SEO 6 — Metadata 7 Halaman Internal (`pages/*.html`)

Ganti `https://GANTI-DOMAIN-FINAL.com` dengan domain final Anda pada **`canonical`**, **`og:url`**, **`og:image`**, dan **`twitter:image`** (serta sesuaikan `<title>` dan `<meta name="description">` bila perlu):

| File | Kata Kunci `Ctrl+F` | Tag `canonical` Asli Saat Ini | Gambar OG / Twitter Asli |
|---|---|---|---|
| `pages/tentang.html` | `Tentang Villa — Savana Sembada` | `<link rel="canonical" href="https://GANTI-DOMAIN-FINAL.com/pages/tentang.html" />` | `assets/images/07-lengkungan-arsitektur.webp` |
| `pages/tipe-villa.html` | `Tipe Villa &amp; Unit` | `<link rel="canonical" href="https://GANTI-DOMAIN-FINAL.com/pages/tipe-villa.html" />` | `assets/images/02-villa-satu-kamar.webp` |
| `pages/detail-unit.html` | `Detail Unit Villa — Savana Sembada` | `<link rel="canonical" href="https://GANTI-DOMAIN-FINAL.com/pages/detail-unit.html" />` | `assets/images/03-pavilion-keluarga.webp` |
| `pages/fasilitas.html` | `Fasilitas Villa — Savana Sembada` | `<link rel="canonical" href="https://GANTI-DOMAIN-FINAL.com/pages/fasilitas.html" />` | `assets/images/04-kolam-taman-organik.webp` |
| `pages/pengalaman.html` | `Pengalaman Menginap &amp; Lokasi` | `<link rel="canonical" href="https://GANTI-DOMAIN-FINAL.com/pages/pengalaman.html" />` | `assets/images/09-sudut-santai-lembah.webp` |
| `pages/paket.html` | `Paket &amp; Penawaran` | `<link rel="canonical" href="https://GANTI-DOMAIN-FINAL.com/pages/paket.html" />` | `assets/images/11-sarapan-teras-privat.webp` |
| `pages/layanan.html` | `Layanan Tambahan — Savana Sembada` | `<link rel="canonical" href="https://GANTI-DOMAIN-FINAL.com/pages/layanan.html" />` | `assets/images/05-dapur-teras-makan.webp` |

- **Contoh Penggantian di `pages/tipe-villa.html` (`KODE SAAT INI` → `KODE PENGGANTI`):**
```html
<!-- KODE SAAT INI -->
  <title>Tipe Villa &amp; Unit — Savana Sembada</title>
  <meta name="description" content="Pilihan 4 tipe unit villa privat dari 1 kamar pasangan hingga estate 4 kamar lengkap dengan kapasitas dan fasilitas." />
  <meta name="robots" content="index, follow" />
  <link rel="canonical" href="https://GANTI-DOMAIN-FINAL.com/pages/tipe-villa.html" />

<!-- KODE PENGGANTI -->
  <title>Tipe Villa &amp; Unit — Savana Sembada</title>
  <meta name="description" content="Pilihan 4 tipe unit villa privat dari 1 kamar pasangan hingga estate 4 kamar lengkap dengan kapasitas dan fasilitas." />
  <meta name="robots" content="index, follow" />
  <link rel="canonical" href="https://namavillabaru.com/pages/tipe-villa.html" />
```
- **Pemeriksaan:** Gunakan fitur *Find in Files* di editor untuk mencari `GANTI-DOMAIN-FINAL.com` — hasil pencarian harus **0** sebelum rilis.

---

### Item SEO 7 — Judul Utama `<h1>` di Semua 8 Halaman
Setiap halaman wajib memiliki **tepat 1 tag `<h1>`**. Jika mengubah teksnya, ubah juga key `data-i18n` pasangannya di `assets/js/translations.js` (`id` dan `en`):

| File | Key `data-i18n` | Kode `<h1>` Asli Saat Ini |
|---|---|---|
| `index.html` | `home.hero.title` | `<h1 class="monumental-title" style="margin-bottom:1.25rem;" data-i18n="home.hero.title">Ketenangan villa privat di pelukan lembah dan udara pagi.</h1>` |
| `pages/tentang.html` | `about.title` | `<h1 class="page-title" style="margin-bottom:1.1rem;" data-i18n="about.title">Dibangun mengikuti kontur tanah, bukan melawannya.</h1>` |
| `pages/tipe-villa.html` | `units.title` | `<h1 class="page-title" style="margin-bottom:0.9rem;" data-i18n="units.title">Pilih villa sesuai kapasitas dan suasana liburan.</h1>` |
| `pages/detail-unit.html` | `detail.title` | `<h1 class="page-title" style="margin-bottom:1.1rem;" data-i18n="detail.title">Kenali setiap ruang sebelum hari kedatangan.</h1>` |
| `pages/fasilitas.html` | `fac.title` | `<h1 class="page-title" style="margin-bottom:1.05rem;" data-i18n="fac.title">Ruang hidup terbuka yang dirancang tanpa keramaian.</h1>` |
| `pages/pengalaman.html` | `exp.title` | `<h1 class="page-title" style="margin-bottom:1.05rem;" data-i18n="exp.title">Ritme hari lambat di lereng Pakem, Sleman.</h1>` |
| `pages/paket.html` | `pkg.title` | `<h1 class="page-title" style="margin-bottom:0.95rem;" data-i18n="pkg.title">Paket menginap untuk jeda berdua maupun keluarga.</h1>` |
| `pages/layanan.html` | `srv.title` | `<h1 class="page-title" style="margin-bottom:0.95rem;" data-i18n="srv.title">Layanan pelengkap agar masa menginap lebih ringan.</h1>` |

---

### Item SEO 8 — Contoh Penggantian Atribut `alt` Gambar Hero (`index.html`)
- **Lokasi:** `index.html`
- **Kata kunci `Ctrl+F`:** `01-hero-villa-savana.webp`
- **KODE SAAT INI:**
```html
            <img src="assets/images/01-hero-villa-savana.webp" alt="Savana Horizon Estate dan infinity pool kobalt menghadap lembah hijau" data-i18n-alt="gal.01" width="1376" height="768" fetchpriority="high" />
```
- **KODE PENGGANTI (contoh):**
```html
            <img src="assets/images/01-hero-villa-savana.webp" alt="Tampak depan Savana Horizon Estate dengan kolam infinity pribadi di Sleman" data-i18n-alt="gal.01" width="1376" height="768" fetchpriority="high" />
```
- **Penting:** Ubah juga key `"gal.01"` di `assets/js/translations.js` (`id` dan `en`) agar saat halaman dimuat atau bahasa diganti, nilai `alt` tidak tertimpa teks lama.
- **Yang tidak boleh diubah:** `src`, `width`, `height`, `fetchpriority="high"`.

---

### Item SEO 9 — Favicon (`favicon.svg`)
- **Lokasi:** `favicon.svg` (direferensikan di semua 8 file HTML sebagai `href="favicon.svg"` atau `href="../favicon.svg"`).
- **Kata kunci `Ctrl+F`:** `aria-label="Savana Sembada"`
- **KODE SAAT INI:**
```xml
<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 64 64" width="64" height="64" role="img" aria-label="Savana Sembada">
  <rect width="64" height="64" rx="32" fill="#1D4ED8"/>
  <path d="M10 34C18 18 46 18 54 34" fill="none" stroke="#F6F8FB" stroke-width="2" stroke-opacity="0.45"/>
  <path d="M14 42C22 28 42 28 50 42" fill="none" stroke="#F6F8FB" stroke-width="2" stroke-opacity="0.3"/>
  <circle cx="32" cy="32" r="14" fill="#F6F8FB"/>
  <text x="32" y="38" text-anchor="middle" font-family="sans-serif" font-weight="700" font-size="18" fill="#1D4ED8">S</text>
</svg>
```
- **Yang boleh diubah:** `aria-label`, warna `#1D4ED8` / `#F6F8FB`, atau huruf inisial `S`. Jika mengganti dengan file PNG/ICO baru, sesuaikan tag `<link rel="icon" ...>` di semua 8 HTML.

---

### Item SEO 10 — `sitemap.xml`
- **Lokasi:** `sitemap.xml` (root folder)
- **Kata kunci `Ctrl+F`:** `GANTI-DOMAIN-FINAL.com`
- **KODE SAAT INI (cuplikan awal):**
```xml
<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
  <!-- GANTI https://GANTI-DOMAIN-FINAL.com dengan domain produksi pelanggan -->
  <url>
    <loc>https://GANTI-DOMAIN-FINAL.com/</loc>
    <changefreq>weekly</changefreq>
    <priority>1.0</priority>
  </url>
  <url>
    <loc>https://GANTI-DOMAIN-FINAL.com/pages/tentang.html</loc>
    <changefreq>monthly</changefreq>
    <priority>0.8</priority>
  </url>
```
- **KODE PENGGANTI:** Ganti semua 8 kemunculan `https://GANTI-DOMAIN-FINAL.com` menjadi `https://namavillabaru.com` (tanpa mengubah struktur `<urlset>`, `<url>`, `<loc>`, `<changefreq>`, `<priority>`).
- **Pemeriksaan:** Buka `https://namavillabaru.com/sitemap.xml` setelah deploy dan daftarkan di Google Search Console.

---

### Item SEO 11 — `robots.txt`
- **Lokasi:** `robots.txt` (root folder)
- **Kata kunci `Ctrl+F`:** `Sitemap:`
- **KODE SAAT INI:**
```txt
# GANTI https://GANTI-DOMAIN-FINAL.com dengan domain produksi pelanggan
User-agent: *
Allow: /

Sitemap: https://GANTI-DOMAIN-FINAL.com/sitemap.xml
```
- **KODE PENGGANTI:**
```txt
User-agent: *
Allow: /

Sitemap: https://namavillabaru.com/sitemap.xml
```
- **Yang tidak boleh diubah:** `User-agent: *` dan `Allow: /`.
- **Pemeriksaan:** Buka `https://namavillabaru.com/robots.txt` di browser dan pastikan URL sitemap dapat diakses.

---

## 8. Pemeriksaan Akhir Setelah Penggantian

1. Jalankan pencarian global (`Ctrl+Shift+F`) untuk `GANTI-DOMAIN-FINAL.com`, `6281390004455`, `savanasembada-demo.id`, dan `savanasembada.demo`. Pastikan tidak ada nilai demo yang tertinggal.
2. Uji semua 8 halaman di desktop, tablet, dan HP; klik tombol bahasa **ID / EN**, filter unit villa, switcher detail unit, filter layanan, Lightbox galeri, FAQ accordion, dan kedua form demo.
3. Periksa *DevTools Console* (F12) — pastikan tidak ada error JavaScript atau gambar `404`.
