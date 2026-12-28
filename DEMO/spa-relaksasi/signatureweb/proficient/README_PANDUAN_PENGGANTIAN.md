# README_PANDUAN_PENGGANTIAN — Ritme Spa (D096)

Panduan praktis berbahasa Indonesia untuk mengubah website demo **Ritme Spa** menjadi website produksi milik pelanggan. Seluruh nama file, path, dan potongan kode di bawah **cocok 100%** dengan isi aktual folder `RITME_SPA_WEBSITE/`.

> **Catatan Status:** Gunakan label berikut pada setiap bagian:
> - `WAJIB DIGANTI / WAJIB DIISI`
> - `OPSIONAL / JIKA DIMILIKI PELANGGAN`
> - `SUDAH DIKONFIGURASI`
> - `MEMBUTUHKAN AKUN, AKSES, DATA, ATAU LAYANAN PIHAK KETIGA`
> - `TIDAK DIGUNAKAN / TIDAK TERMASUK DALAM WEBSITE INI`

---

## 1. Identitas & Branding

| Item / Bagian | Status | Data yang Harus Disiapkan | Lokasi File Aktual | Cara Mengganti | Cara Memeriksa |
|---|---|---|---|---|---|
| Nama brand, tagline & deskripsi | `WAJIB DIGANTI / WAJIB DIISI` | Nama bisnis resmi, tagline, deskripsi singkat | `assets/js/translations.js` (`RITME_SITE_CONFIG.brandName` & teks ID/EN) + 10 file HTML (`index.html`, `pages/*.html`) | Cari `Ritme Spa` dengan `Ctrl+F` di seluruh folder lalu ganti teks brand secara konsisten | Pastikan nama demo tidak tertinggal di tab, header, footer, modal, atau metadata |
| Favicon & emblem line-art | `OPSIONAL / JIKA DIMILIKI PELANGGAN` | File logo SVG/PNG bisnis | `favicon.svg`, `assets/icons/emblem.svg`, dan SVG inline di `<header>` & `<footer>` pada 10 file HTML | Timpa `favicon.svg` & sesuaikan `<svg class="brand-mark">` di header/footer | Muat ulang browser dan cek ikon tab & logo header/footer |
| Warna & tipografi | `OPSIONAL / JIKA DIMILIKI PELANGGAN` | Kode hex warna & font brand | `assets/css/style.css` blok `:root` | Ubah variabel `--bg-sand`, `--olive-deep`, `--terracotta`, `--font-sans`, `--font-mono` | Cek kontras teks pada seluruh halaman desktop & mobile |

---

## 2. Seluruh Konten Website (Bilingual ID / EN)

| Item / Bagian | Status | Data yang Harus Disiapkan | Lokasi File Aktual | Cara Mengganti | Cara Memeriksa |
|---|---|---|---|---|---|
| Seluruh copy ID & EN (judul, deskripsi, menu, FAQ, testimoni, form, caption) | `WAJIB DIGANTI / WAJIB DIISI` | Teks final Bahasa Indonesia & Inggris | `assets/js/translations.js` (`window.RITME_TRANSLATIONS.id` dan `.en`) | Edit nilai setiap kunci di blok `id` dan padanannya di blok `en`. Untuk tampilan awal tanpa JS/SEO, samakan pula teks default di dalam file HTML terkait | Klik `ID` dan `EN` di header pada semua 10 halaman; pastikan tidak ada teks terpotong atau tertinggal dalam bahasa lain |
| Promo musiman & testimoni contoh | `WAJIB DIGANTI / WAJIB DIISI` | Promo aktif & ulasan pelanggan asli yang disetujui | `index.html` + kunci `home.promo_*` dan `home.testi_*` di `assets/js/translations.js` | Ganti isi kutipan dan nama pemberi ulasan dengan data nyata (jangan gunakan ulasan fiktif pada situs live) | Cek slider testimoni di `index.html` pada 3 slide |

---

## 3. Foto, Ikon, dan Aset Visual (Tepat 14 Foto)

**Status:** `WAJIB DIGANTI / WAJIB DIISI` (jika menggunakan foto bisnis asli) · Sebelum komersialisasi, tinjau lisensi Unsplash untuk tiap foto demo di bawah atau ganti file dengan foto milik pelanggan **menggunakan nama file yang sama** (agar tetap tepat **14 foto** dan seluruh path HTML tetap valid).

| Nama File (`assets/images/`) | Rekomendasi Ukuran / Rasio | Fungsi & Halaman Pemakaian | Sumber Demo |
|---|---|---|---|
| `01-hero-sanctuary.webp` | 1400×933 (4:3) | Hero Beranda, Fasilitas, Paket, Treatment TR-06, Galeri, & OG Image | Unsplash ID `1507652313519-d4e9174996dd` |
| `02-lounge-interior.webp` | 1400×933 (4:3) | Beranda Fasilitas, Tentang, Fasilitas Zone 04, Galeri | Unsplash ID `1618221195710-dd6b41faaea6` |
| `03-treatment-massage.webp` | 1200×800 (4:3) | Treatment TR-01, Detail TR-01, Paket, Fasilitas Zone 01, Galeri | Unsplash ID `1544161515-4ab6ce6db874` |
| `04-treatment-hotstone.webp` | 1200×800 (4:3) | Treatment TR-02, Detail TR-02, Galeri | Unsplash ID `1600334129128-685c5582fd35` |
| `05-treatment-facial.webp` | 1200×800 (4:3) | Treatment TR-03, Detail TR-03, Galeri | Unsplash ID `1570172619644-dfd03ed5d881` |
| `06-treatment-deeptissue.webp` | 1200×800 (4:3) | Treatment TR-04, Detail TR-04, Galeri | Unsplash ID `1591343395082-e120087004b4` |
| `07-facility-sauna.webp` | 1200×800 (4:3) | Beranda Fasilitas, Fasilitas Zone 03, Galeri | Unsplash ID `1583416750470-965b2707b355` |
| `08-therapist-hands.webp` | 1000×625 (16:10) | Treatment TR-07, Terapis & Keahlian, Galeri | Unsplash ID `1519823551278-64ac92734fb1` |
| `09-ritual-oils.webp` | 1000×1333 (3:4) | Tentang Spa, Galeri | Unsplash ID `1608571423902-eed4a5ad8108` |
| `10-ritual-drop.webp` | 1000×667 (4:3) | Treatment TR-08, Pengalaman & Ritual, Galeri | Unsplash ID `1515377905703-c4788e51af15` |
| `11-ritual-herbs.webp` | 1000×667 (4:3) | Pengalaman & Ritual, Galeri | Unsplash ID `1563822249366-3efb23b8e0c9` |
| `12-ritual-tea.webp` | 1000×1250 (3:4) | Pengalaman & Ritual, Galeri | Unsplash ID `1556679343-c7306c1976bc` |
| `13-amenities-soap.webp` | 1000×667 (4:3) | Treatment TR-05, Fasilitas Zone 05, Galeri | Unsplash ID `1600857544200-b2f666a9a2ec` |
| `14-amenities-ceramic.webp` | 1000×667 (4:3) | Fasilitas Zone 06, Galeri | Unsplash ID `1578749556568-bc2c40e68b61` |

- **Panduan penggantian:** kompres gambar ke format `.webp` (< 350 KB), pertahankan nama file & rasio aspek agar tidak terjadi layout shift, lalu sesuaikan `alt` text di HTML dan `img.XX.alt` di `assets/js/translations.js`.
- **Cara memeriksa:** buka `pages/galeri.html`, pastikan tepat 14 foto tampil tajam tanpa kotak kosong/rusak dan coba klik untuk Lightbox.

---

## 4. Informasi Bisnis & Kontak

| Item / Bagian | Status | Data yang Harus Disiapkan | Lokasi File Aktual | Cara Mengganti | Cara Memeriksa |
|---|---|---|---|---|---|
| Nomor WhatsApp (`6281234567890`) | `WAJIB DIGANTI / WAJIB DIISI` | Nomor WA bisnis format internasional tanpa `+` | `assets/js/translations.js` (`whatsappNumber`), serta semua tautan `wa.me/6281234567890` di 10 file HTML | Gunakan Find & Replace `6281234567890` → nomor asli dan `+62 812-3456-7890` → nomor tampilan | Klik floating WA, tombol WA footer, dan tombol WA di hasil submit form |
| Email (`reservasi@ritmespa.example`) | `WAJIB DIGANTI / WAJIB DIISI` | Email bisnis aktif | `assets/js/translations.js`, footer 10 file HTML, `pages/harga.html`, JSON-LD di `index.html` & `pages/harga.html` | Find & Replace `reservasi@ritmespa.example` | Cek tampilan di footer, halaman Harga, dan source JSON-LD |
| Alamat & jam operasional | `WAJIB DIGANTI / WAJIB DIISI` | Alamat lengkap & jam buka asli | `assets/js/translations.js` (`common.address_value`, `common.hours_value`, `home.fact_2_val`) + JSON-LD + `pages/harga.html` | Edit teks alamat & jam buka ID/EN secara berpasangan | Cek hero, rail, footer, dan halaman Harga |
| Google Maps embed & link arah | `WAJIB DIGANTI / WAJIB DIISI` | Link Embed resmi dari Google Maps | `pages/harga.html` (`<div class="map-frame"><iframe src="...">`) | Salin URL `src` dari Google Maps → Share → Embed a map, ganti atribut `src` iframe dan tautan `maps.google.com` | Pastikan pin peta menunjuk alamat pelanggan yang benar |
| Media sosial (Instagram & TikTok) | `OPSIONAL / JIKA DIMILIKI PELANGGAN` | Username profil resmi | Footer seluruh 10 file HTML (`ritmespa.jkt`) & `assets/js/translations.js` | Ganti URL & handle, atau hapus `<a>` bila akun tidak dimiliki | Klik setiap tautan di footer |

---

## 5. Data Khusus Kategori — Spa & Relaksasi

| Data Kategori | Status | Lokasi File Aktual | Catatan Penting |
|---|---|---|---|
| Daftar 8 Treatment (nama, kategori, durasi, harga, manfaat, fokus area, catatan) | `WAJIB DIGANTI / WAJIB DIISI` | `pages/treatment.html`, `pages/detail-treatment.html`, `pages/harga.html`, `assets/js/translations.js` (`tr.01.*` s.d. `tr.08.*`) | Seluruh harga `Rp ...` wajib disinkronkan di 4 tempat: kartu Beranda, Daftar Treatment, Detail Treatment, dan Tabel Harga |
| 4 Paket Perawatan (Quiet Afternoon, Ritme Full Reset, Duo Sanctuary, Stillness for Two) | `WAJIB DIGANTI / WAJIB DIISI` | `pages/paket.html`, `<select id="service">` di `pages/harga.html`, & `pkg.1.*` s.d. `pkg.4.*` di `assets/js/translations.js` | Pastikan syarat reservasi & kebijakan reschedule sesuai operasional nyata |
| 5 Layanan Add-on | `WAJIB DIGANTI / WAJIB DIISI` | `pages/harga.html` & `harga.ao1_*` s.d. `ao5_*` di `assets/js/translations.js` | Perbarui nama, deskripsi, dan tarif tambahan |
| Profil 4 Terapis & Standar Profesional | `WAJIB DIGANTI / WAJIB DIISI` | `pages/terapis.html` & `terapis.*` di `assets/js/translations.js` | Jangan mencantumkan sertifikasi/klaim medis yang belum terverifikasi |
| 6 Zona Fasilitas & Amenities | `WAJIB DIGANTI / WAJIB DIISI` | `pages/fasilitas.html` & `fas.*` / `fasilitas.*` di `assets/js/translations.js` | Sesuaikan fasilitas aktual (sauna/bak rendam/shower) |
| Alur Ritual 5 Langkah & 3 Profil Aroma | `WAJIB DIGANTI / WAJIB DIISI` | `pages/ritual.html` & `rit.*` / `ritual.scent_*` di `assets/js/translations.js` | Sesuaikan durasi dan nama aroma yang benar-benar disediakan |

---

## 6. Sistem Bahasa Indonesia (ID) & Inggris (EN)

- **Status:** `SUDAH DIKONFIGURASI` (konten contoh perlu diganti sesuai bisnis pelanggan).
- **Lokasi penyimpanan:** `assets/js/translations.js` (kamus utama) dan `assets/js/main.js` (logika `applyLanguage()` dan penyimpanan `localStorage` dengan kunci `ritme_spa_lang`).
- **Bahasa default:** **Bahasa Indonesia (`id`)** diatur pada `var DEFAULT_LANG = 'id';` di `assets/js/main.js`. Untuk mengganti default menjadi Inggris, ubah ke `'en'`.
- **Sinkronisasi SEO dinamis bilingual:** ketika tombol `ID` atau `EN` diklik, `main.js` juga memperbarui `<html lang>`, `<title>`, `<meta name="description">`, `og:title`, `og:description`, `og:locale`, `twitter:title`, dan `twitter:description` menggunakan kunci `meta.<halaman>.title` dan `meta.<halaman>.desc` di `translations.js`.

---

## 7A. Panduan Penggantian SEO On-Page Aktual (Per Halaman HTML)

Seluruh potongan **KODE SAAT INI** di bawah disalin **langsung** dari file HTML final di folder ini.

> **Pengingat SEO Bilingual (`assets/js/translations.js`):** selain mengedit `<title>` dan `<meta name="description">` langsung di file HTML di bawah, pastikan Anda juga memperbarui pasangan kunci `meta.<halaman>.title` dan `meta.<halaman>.desc` di dalam `assets/js/translations.js`:
> ```html
> <!-- Kunci yang dikendalikan JavaScript saat user mengganti bahasa ID/EN -->
> <!-- File: assets/js/translations.js | Cari: 'meta.home.title' -->
> ```
> ```javascript
> 'meta.home.title': 'Ritme Spa — Ruang Relaksasi & Perawatan Tubuh Minimalis di Jakarta Selatan',
> 'meta.home.desc': 'Ritme Spa menghadirkan perawatan tubuh, pijat aromaterapi, facial botani, paket pasangan, dan ritual ketenangan di ruang bergaya galeri yang tenang.',
> ```

### Halaman 01. Beranda Spa (`index.html`)

#### A. Title Tag — `index.html`
- **Lokasi / File aktual:** `index.html`
- **Kata kunci pencarian (`Ctrl+F`):** `<title>`
- **Instruksi posisi pemasangan:** ganti tepat baris `<title>...</title>` di dalam blok `<head>`. Jangan menghapus tag `<meta>` di sekitarnya.

KODE SAAT INI:
```html
<title>Ritme Spa — Ruang Relaksasi & Perawatan Tubuh Minimalis di Jakarta Selatan</title>
```

KODE PENGGANTI:
```html
<title>GANTI_DENGAN_JUDUL_UNIK_HOME | GANTI_DENGAN_NAMA_BRAND</title>
```

- **Boleh diubah:** teks di antara `<title>` dan `</title>` (juga perbarui kunci `meta.home.title` di `assets/js/translations.js` agar ikut berganti saat pindah bahasa ID/EN).
- **Tidak boleh diubah:** tag `<title>` dan `</title>`.
- **Langkah pemeriksaan:** buka `index.html` di browser, lihat teks pada tab browser, lalu klik `ID` dan `EN` untuk memastikan judul sesuai.

#### B. Meta Description — `index.html`
- **Lokasi / File aktual:** `index.html`
- **Kata kunci pencarian (`Ctrl+F`):** `name="description"`
- **Instruksi posisi pemasangan:** ganti tepat tag `<meta name="description" ...>` di dalam `<head>`.

KODE SAAT INI:
```html
<meta name="description" content="Ritme Spa menghadirkan perawatan tubuh, pijat aromaterapi, facial botani, paket pasangan, dan ritual ketenangan di ruang bergaya galeri yang tenang.">
```

KODE PENGGANTI:
```html
<meta name="description" content="GANTI_DENGAN_DESKRIPSI_UNIK_HALAMAN_HOME_MAKS_160_KARAKTER">
```

- **Boleh diubah:** nilai atribut `content` (dan kunci `meta.home.desc` di `assets/js/translations.js`).
- **Tidak boleh diubah:** atribut `name="description"`.
- **Langkah pemeriksaan:** buka View Source (`Ctrl+U`), pastikan hanya ada satu `name="description"`, deskripsi unik per halaman, dan tidak kosong.

#### C. Canonical URL & Meta Robots — `index.html`
- **Lokasi / File aktual:** `index.html`
- **Kata kunci pencarian (`Ctrl+F`):** `rel="canonical"` dan `name="robots"`
- **Instruksi posisi pemasangan:** ganti domain contoh `https://ritmespa.example` dengan domain produksi HTTPS final.

KODE SAAT INI:
```html
<meta name="robots" content="index, follow">
<link rel="canonical" href="https://ritmespa.example/">
```

KODE PENGGANTI:
```html
<meta name="robots" content="index, follow">
<link rel="canonical" href="https://GANTI_DENGAN_DOMAIN_FINAL/">
```

- **Boleh diubah:** domain pada `href` (pastikan mengarah ke URL halaman ini sendiri). Jangan mengganti `index, follow` menjadi `noindex` pada website produksi yang ingin diindeks.
- **Langkah pemeriksaan:** cek View Source dan pastikan tidak ada lagi teks `ritmespa.example`.

#### D. Open Graph & Twitter/X Card — `index.html`
- **Lokasi / File aktual:** `index.html`
- **Kata kunci pencarian (`Ctrl+F`):** `property="og:type"` dan `name="twitter:card"`
- **Instruksi posisi pemasangan:** ganti seluruh blok Open Graph & Twitter Card di dalam `<head>`.

KODE SAAT INI:
```html
<meta property="og:type" content="website">
<meta property="og:locale" content="id_ID">
<meta property="og:locale:alternate" content="en_US">
<meta property="og:site_name" content="Ritme Spa">
<meta property="og:title" content="Ritme Spa — Ruang Relaksasi & Perawatan Tubuh Minimalis di Jakarta Selatan">
<meta property="og:description" content="Ritme Spa menghadirkan perawatan tubuh, pijat aromaterapi, facial botani, paket pasangan, dan ritual ketenangan di ruang bergaya galeri yang tenang.">
<meta property="og:url" content="https://ritmespa.example/">
<meta property="og:image" content="https://ritmespa.example/assets/images/01-hero-sanctuary.webp">
<meta name="twitter:card" content="summary_large_image">
<meta name="twitter:title" content="Ritme Spa — Ruang Relaksasi & Perawatan Tubuh Minimalis di Jakarta Selatan">
<meta name="twitter:description" content="Ritme Spa menghadirkan perawatan tubuh, pijat aromaterapi, facial botani, paket pasangan, dan ritual ketenangan di ruang bergaya galeri yang tenang.">
<meta name="twitter:image" content="https://ritmespa.example/assets/images/01-hero-sanctuary.webp">
```

KODE PENGGANTI:
```html
<meta property="og:type" content="website">
<meta property="og:locale" content="id_ID">
<meta property="og:locale:alternate" content="en_US">
<meta property="og:site_name" content="GANTI_DENGAN_NAMA_BRAND">
<meta property="og:title" content="GANTI_DENGAN_JUDUL_UNIK_HOME | GANTI_DENGAN_NAMA_BRAND">
<meta property="og:description" content="GANTI_DENGAN_DESKRIPSI_UNIK_HALAMAN_HOME">
<meta property="og:url" content="https://GANTI_DENGAN_DOMAIN_FINAL/">
<meta property="og:image" content="https://GANTI_DENGAN_DOMAIN_FINAL/assets/images/01-hero-sanctuary.webp">
<meta name="twitter:card" content="summary_large_image">
<meta name="twitter:title" content="GANTI_DENGAN_JUDUL_UNIK_HOME | GANTI_DENGAN_NAMA_BRAND">
<meta name="twitter:description" content="GANTI_DENGAN_DESKRIPSI_UNIK_HALAMAN_HOME">
<meta name="twitter:image" content="https://GANTI_DENGAN_DOMAIN_FINAL/assets/images/01-hero-sanctuary.webp">
```

- **Boleh diubah:** seluruh nilai `content` (pastikan `og:image` dan `twitter:image` memakai URL absolut `https://` yang dapat diakses publik).
- **Tidak boleh diubah:** nama `property` (`og:*`) dan `name` (`twitter:*`).
- **Langkah pemeriksaan:** setelah online, uji URL di alat preview sosial (WhatsApp / Facebook Sharing Debugger / OpenGraph checker).

#### E. Favicon, Heading Utama (`H1`), & Contoh Tag Gambar (`alt`) — `index.html`
- **Lokasi / File aktual:** `index.html`
- **Kata kunci pencarian (`Ctrl+F`):** `rel="icon"`, `class="h1"`, dan `<img`
- **Instruksi posisi pemasangan:** ganti file `favicon.svg` jika brand berganti; sesuaikan teks di dalam `<h1>` (pertahankan `data-i18n` lalu perbarui pasangannya di `assets/js/translations.js`); ubah hanya nilai `alt` pada `<img>` bila foto diganti.

KODE SAAT INI:
```html
<link rel="icon" type="image/svg+xml" href="favicon.svg">
<h1 class="h1" data-i18n="home.hero_title">Jeda yang terukur untuk tubuh dan napas.</h1>
<img src="assets/images/01-hero-sanctuary.webp" alt="Bak rendam batu alam minimalis berwarna pasir dengan dinding plester bertekstur, tanaman palem, dan tangga handuk kayu" data-i18n-alt="img.01.alt" loading="eager" width="1400" height="933">
```

KODE PENGGANTI:
```html
<link rel="icon" type="image/svg+xml" href="favicon.svg">
<h1 class="h1" data-i18n="home.hero_title">GANTI_DENGAN_HEADING_UTAMA_HALAMAN</h1>
<img src="assets/images/GANTI_NAMA_FILE_JIKA_PERLU.webp" alt="GANTI_DENGAN_DESKRIPSI_VISUAL_FOTO_YANG_AKURAT" loading="lazy">
```

- **Tidak boleh diubah:** atribut `class`, `data-i18n`, `data-i18n-alt`, `width`, `height`, dan struktur tag. Pastikan tetap hanya ada **satu `<h1>`** per halaman.
- **Langkah pemeriksaan:** inspect elemen di DevTools, pastikan foto muncul, `alt` sesuai isi gambar, dan teks heading terbaca rapi dalam ID maupun EN.

#### G. Structured Data / JSON-LD (`DaySpa`) — `index.html`
- **Lokasi / File aktual:** `index.html`
- **Kata kunci pencarian (`Ctrl+F`):** `application/ld+json`
- **Instruksi posisi pemasangan:** berada di bagian akhir `<head>`. Ganti seluruh data bisnis demo (`url`, `image`, `telephone`, `email`, `priceRange`, `address`, `openingHoursSpecification`) dengan fakta asli pelanggan. **Jangan** menambahkan `aggregateRating` atau ulasan fiktif.

KODE SAAT INI:
```html
<script type="application/ld+json">
{
  "@context": "https://schema.org",
  "@type": "DaySpa",
  "name": "Ritme Spa",
  "description": "Ruang perawatan tubuh, pijat aromaterapi, facial botani, paket pasangan, dan ritual ketenangan di Jakarta Selatan (data demo).",
  "url": "https://ritmespa.example/",
  "image": "https://ritmespa.example/assets/images/01-hero-sanctuary.webp",
  "telephone": "+62-812-3456-7890",
  "email": "reservasi@ritmespa.example",
  "priceRange": "Rp 340.000 - Rp 2.280.000",
  "address": {
    "@type": "PostalAddress",
    "streetAddress": "Jl. Kemang Timur Raya No. 42, Bangka",
    "addressLocality": "Jakarta Selatan",
    "addressRegion": "DKI Jakarta",
    "postalCode": "12730",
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
        "Saturday",
        "Sunday"
      ],
      "opens": "09:00",
      "closes": "21:00"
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
  "@type": "DaySpa",
  "name": "GANTI_DENGAN_NAMA_BRAND",
  "description": "GANTI_DENGAN_DESKRIPSI_SINGKAT_BISNIS",
  "url": "https://GANTI_DENGAN_DOMAIN_FINAL/",
  "image": "https://GANTI_DENGAN_DOMAIN_FINAL/assets/images/01-hero-sanctuary.webp",
  "telephone": "GANTI_DENGAN_NOMOR_TELEPON_INTERNASIONAL",
  "email": "GANTI_DENGAN_EMAIL_BISNIS",
  "priceRange": "GANTI_DENGAN_RENTANG_HARGA_ASLI",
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
      "dayOfWeek": ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday", "Sunday"],
      "opens": "09:00",
      "closes": "21:00"
    }
  ]
}
</script>
```

- **Langkah pemeriksaan:** uji HTML/URL menggunakan **Google Rich Results Test** atau **Schema.org Validator** dan pastikan tidak ada error sintaks JSON.

### Halaman 02. Tentang Spa (`pages/tentang.html`)

#### A. Title Tag — `pages/tentang.html`
- **Lokasi / File aktual:** `pages/tentang.html`
- **Kata kunci pencarian (`Ctrl+F`):** `<title>`
- **Instruksi posisi pemasangan:** ganti tepat baris `<title>...</title>` di dalam blok `<head>`. Jangan menghapus tag `<meta>` di sekitarnya.

KODE SAAT INI:
```html
<title>Tentang Spa — Filosofi & Cerita Wellness | Ritme Spa</title>
```

KODE PENGGANTI:
```html
<title>GANTI_DENGAN_JUDUL_UNIK_ABOUT | GANTI_DENGAN_NAMA_BRAND</title>
```

- **Boleh diubah:** teks di antara `<title>` dan `</title>` (juga perbarui kunci `meta.about.title` di `assets/js/translations.js` agar ikut berganti saat pindah bahasa ID/EN).
- **Tidak boleh diubah:** tag `<title>` dan `</title>`.
- **Langkah pemeriksaan:** buka `pages/tentang.html` di browser, lihat teks pada tab browser, lalu klik `ID` dan `EN` untuk memastikan judul sesuai.

#### B. Meta Description — `pages/tentang.html`
- **Lokasi / File aktual:** `pages/tentang.html`
- **Kata kunci pencarian (`Ctrl+F`):** `name="description"`
- **Instruksi posisi pemasangan:** ganti tepat tag `<meta name="description" ...>` di dalam `<head>`.

KODE SAAT INI:
```html
<meta name="description" content="Kenali filosofi ritme napas, pendekatan perawatan holistik, estetika arsitektur hangat, serta standar higienitas di Ritme Spa.">
```

KODE PENGGANTI:
```html
<meta name="description" content="GANTI_DENGAN_DESKRIPSI_UNIK_HALAMAN_ABOUT_MAKS_160_KARAKTER">
```

- **Boleh diubah:** nilai atribut `content` (dan kunci `meta.about.desc` di `assets/js/translations.js`).
- **Tidak boleh diubah:** atribut `name="description"`.
- **Langkah pemeriksaan:** buka View Source (`Ctrl+U`), pastikan hanya ada satu `name="description"`, deskripsi unik per halaman, dan tidak kosong.

#### C. Canonical URL & Meta Robots — `pages/tentang.html`
- **Lokasi / File aktual:** `pages/tentang.html`
- **Kata kunci pencarian (`Ctrl+F`):** `rel="canonical"` dan `name="robots"`
- **Instruksi posisi pemasangan:** ganti domain contoh `https://ritmespa.example` dengan domain produksi HTTPS final.

KODE SAAT INI:
```html
<meta name="robots" content="index, follow">
<link rel="canonical" href="https://ritmespa.example/pages/tentang.html">
```

KODE PENGGANTI:
```html
<meta name="robots" content="index, follow">
<link rel="canonical" href="https://GANTI_DENGAN_DOMAIN_FINAL/pages/tentang.html">
```

- **Boleh diubah:** domain pada `href` (pastikan mengarah ke URL halaman ini sendiri). Jangan mengganti `index, follow` menjadi `noindex` pada website produksi yang ingin diindeks.
- **Langkah pemeriksaan:** cek View Source dan pastikan tidak ada lagi teks `ritmespa.example`.

#### D. Open Graph & Twitter/X Card — `pages/tentang.html`
- **Lokasi / File aktual:** `pages/tentang.html`
- **Kata kunci pencarian (`Ctrl+F`):** `property="og:type"` dan `name="twitter:card"`
- **Instruksi posisi pemasangan:** ganti seluruh blok Open Graph & Twitter Card di dalam `<head>`.

KODE SAAT INI:
```html
<meta property="og:type" content="website">
<meta property="og:locale" content="id_ID">
<meta property="og:locale:alternate" content="en_US">
<meta property="og:site_name" content="Ritme Spa">
<meta property="og:title" content="Tentang Spa — Filosofi & Cerita Wellness | Ritme Spa">
<meta property="og:description" content="Kenali filosofi ritme napas, pendekatan perawatan holistik, estetika arsitektur hangat, serta standar higienitas di Ritme Spa.">
<meta property="og:url" content="https://ritmespa.example/pages/tentang.html">
<meta property="og:image" content="https://ritmespa.example/assets/images/01-hero-sanctuary.webp">
<meta name="twitter:card" content="summary_large_image">
<meta name="twitter:title" content="Tentang Spa — Filosofi & Cerita Wellness | Ritme Spa">
<meta name="twitter:description" content="Kenali filosofi ritme napas, pendekatan perawatan holistik, estetika arsitektur hangat, serta standar higienitas di Ritme Spa.">
<meta name="twitter:image" content="https://ritmespa.example/assets/images/01-hero-sanctuary.webp">
```

KODE PENGGANTI:
```html
<meta property="og:type" content="website">
<meta property="og:locale" content="id_ID">
<meta property="og:locale:alternate" content="en_US">
<meta property="og:site_name" content="GANTI_DENGAN_NAMA_BRAND">
<meta property="og:title" content="GANTI_DENGAN_JUDUL_UNIK_ABOUT | GANTI_DENGAN_NAMA_BRAND">
<meta property="og:description" content="GANTI_DENGAN_DESKRIPSI_UNIK_HALAMAN_ABOUT">
<meta property="og:url" content="https://GANTI_DENGAN_DOMAIN_FINAL/pages/tentang.html">
<meta property="og:image" content="https://GANTI_DENGAN_DOMAIN_FINAL/assets/images/01-hero-sanctuary.webp">
<meta name="twitter:card" content="summary_large_image">
<meta name="twitter:title" content="GANTI_DENGAN_JUDUL_UNIK_ABOUT | GANTI_DENGAN_NAMA_BRAND">
<meta name="twitter:description" content="GANTI_DENGAN_DESKRIPSI_UNIK_HALAMAN_ABOUT">
<meta name="twitter:image" content="https://GANTI_DENGAN_DOMAIN_FINAL/assets/images/01-hero-sanctuary.webp">
```

- **Boleh diubah:** seluruh nilai `content` (pastikan `og:image` dan `twitter:image` memakai URL absolut `https://` yang dapat diakses publik).
- **Tidak boleh diubah:** nama `property` (`og:*`) dan `name` (`twitter:*`).
- **Langkah pemeriksaan:** setelah online, uji URL di alat preview sosial (WhatsApp / Facebook Sharing Debugger / OpenGraph checker).

#### E. Favicon, Heading Utama (`H1`), & Contoh Tag Gambar (`alt`) — `pages/tentang.html`
- **Lokasi / File aktual:** `pages/tentang.html`
- **Kata kunci pencarian (`Ctrl+F`):** `rel="icon"`, `class="h1"`, dan `<img`
- **Instruksi posisi pemasangan:** ganti file `favicon.svg` jika brand berganti; sesuaikan teks di dalam `<h1>` (pertahankan `data-i18n` lalu perbarui pasangannya di `assets/js/translations.js`); ubah hanya nilai `alt` pada `<img>` bila foto diganti.

KODE SAAT INI:
```html
<link rel="icon" type="image/svg+xml" href="../favicon.svg">
<h1 class="h1" data-i18n="about.title">Wellness tanpa hiruk-pikuk, disusun seperti ruang pamer tenang.</h1>
<img src="../assets/images/09-ritual-oils.webp" alt="Botol pipet kaca amber berisi minyak aromaterapi di atas alas kayu dengan bayangan daun di dinding pasir" data-i18n-alt="img.09.alt" loading="lazy" width="1000" height="1333">
```

KODE PENGGANTI:
```html
<link rel="icon" type="image/svg+xml" href="../favicon.svg">
<h1 class="h1" data-i18n="about.title">GANTI_DENGAN_HEADING_UTAMA_HALAMAN</h1>
<img src="../assets/images/GANTI_NAMA_FILE_JIKA_PERLU.webp" alt="GANTI_DENGAN_DESKRIPSI_VISUAL_FOTO_YANG_AKURAT" loading="lazy">
```

- **Tidak boleh diubah:** atribut `class`, `data-i18n`, `data-i18n-alt`, `width`, `height`, dan struktur tag. Pastikan tetap hanya ada **satu `<h1>`** per halaman.
- **Langkah pemeriksaan:** inspect elemen di DevTools, pastikan foto muncul, `alt` sesuai isi gambar, dan teks heading terbaca rapi dalam ID maupun EN.

#### F. Breadcrumb Internal — `pages/tentang.html`
- **Lokasi / File aktual:** `pages/tentang.html`
- **Kata kunci pencarian (`Ctrl+F`):** `class="breadcrumb-list"`

KODE SAAT INI:
```html
<ol class="breadcrumb-list">
          <li><a href="../index.html" data-i18n="nav.home">Beranda</a></li>
          <li aria-hidden="true">/</li>
          <li aria-current="page" data-i18n="nav.about_sub">Tentang Spa</li>
        </ol>
```

KODE PENGGANTI:
```html
<ol class="breadcrumb-list">
          <li><a href="../index.html" data-i18n="nav.home">Beranda</a></li>
          <li aria-hidden="true">/</li>
          <li aria-current="page" data-i18n="KUNCI_LABEL_HALAMAN">GANTI_LABEL_HALAMAN</li>
        </ol>
```

- **Pemeriksaan:** klik tautan Beranda pada breadcrumb dan pastikan kembali ke `index.html`.

#### G. Structured Data / JSON-LD — `pages/tentang.html`
- **Status:** **TIDAK DIGUNAKAN** pada halaman ini (JSON-LD `DaySpa` hanya dipasang di `index.html` dan `pages/harga.html` agar tidak menduplikasi blok bisnis lokal secara berlebihan).

### Halaman 03. Daftar Treatment (`pages/treatment.html`)

#### A. Title Tag — `pages/treatment.html`
- **Lokasi / File aktual:** `pages/treatment.html`
- **Kata kunci pencarian (`Ctrl+F`):** `<title>`
- **Instruksi posisi pemasangan:** ganti tepat baris `<title>...</title>` di dalam blok `<head>`. Jangan menghapus tag `<meta>` di sekitarnya.

KODE SAAT INI:
```html
<title>Daftar Treatment — Massage, Body Treatment, Facial & Ritual | Ritme Spa</title>
```

KODE PENGGANTI:
```html
<title>GANTI_DENGAN_JUDUL_UNIK_TREATMENT | GANTI_DENGAN_NAMA_BRAND</title>
```

- **Boleh diubah:** teks di antara `<title>` dan `</title>` (juga perbarui kunci `meta.treatment.title` di `assets/js/translations.js` agar ikut berganti saat pindah bahasa ID/EN).
- **Tidak boleh diubah:** tag `<title>` dan `</title>`.
- **Langkah pemeriksaan:** buka `pages/treatment.html` di browser, lihat teks pada tab browser, lalu klik `ID` dan `EN` untuk memastikan judul sesuai.

#### B. Meta Description — `pages/treatment.html`
- **Lokasi / File aktual:** `pages/treatment.html`
- **Kata kunci pencarian (`Ctrl+F`):** `name="description"`
- **Instruksi posisi pemasangan:** ganti tepat tag `<meta name="description" ...>` di dalam `<head>`.

KODE SAAT INI:
```html
<meta name="description" content="Jelajahi katalog lengkap perawatan Ritme Spa dengan filter kategori: pijat tubuh, perawatan kulit, facial botani, dan ritual pemulihan.">
```

KODE PENGGANTI:
```html
<meta name="description" content="GANTI_DENGAN_DESKRIPSI_UNIK_HALAMAN_TREATMENT_MAKS_160_KARAKTER">
```

- **Boleh diubah:** nilai atribut `content` (dan kunci `meta.treatment.desc` di `assets/js/translations.js`).
- **Tidak boleh diubah:** atribut `name="description"`.
- **Langkah pemeriksaan:** buka View Source (`Ctrl+U`), pastikan hanya ada satu `name="description"`, deskripsi unik per halaman, dan tidak kosong.

#### C. Canonical URL & Meta Robots — `pages/treatment.html`
- **Lokasi / File aktual:** `pages/treatment.html`
- **Kata kunci pencarian (`Ctrl+F`):** `rel="canonical"` dan `name="robots"`
- **Instruksi posisi pemasangan:** ganti domain contoh `https://ritmespa.example` dengan domain produksi HTTPS final.

KODE SAAT INI:
```html
<meta name="robots" content="index, follow">
<link rel="canonical" href="https://ritmespa.example/pages/treatment.html">
```

KODE PENGGANTI:
```html
<meta name="robots" content="index, follow">
<link rel="canonical" href="https://GANTI_DENGAN_DOMAIN_FINAL/pages/treatment.html">
```

- **Boleh diubah:** domain pada `href` (pastikan mengarah ke URL halaman ini sendiri). Jangan mengganti `index, follow` menjadi `noindex` pada website produksi yang ingin diindeks.
- **Langkah pemeriksaan:** cek View Source dan pastikan tidak ada lagi teks `ritmespa.example`.

#### D. Open Graph & Twitter/X Card — `pages/treatment.html`
- **Lokasi / File aktual:** `pages/treatment.html`
- **Kata kunci pencarian (`Ctrl+F`):** `property="og:type"` dan `name="twitter:card"`
- **Instruksi posisi pemasangan:** ganti seluruh blok Open Graph & Twitter Card di dalam `<head>`.

KODE SAAT INI:
```html
<meta property="og:type" content="website">
<meta property="og:locale" content="id_ID">
<meta property="og:locale:alternate" content="en_US">
<meta property="og:site_name" content="Ritme Spa">
<meta property="og:title" content="Daftar Treatment — Massage, Body Treatment, Facial & Ritual | Ritme Spa">
<meta property="og:description" content="Jelajahi katalog lengkap perawatan Ritme Spa dengan filter kategori: pijat tubuh, perawatan kulit, facial botani, dan ritual pemulihan.">
<meta property="og:url" content="https://ritmespa.example/pages/treatment.html">
<meta property="og:image" content="https://ritmespa.example/assets/images/01-hero-sanctuary.webp">
<meta name="twitter:card" content="summary_large_image">
<meta name="twitter:title" content="Daftar Treatment — Massage, Body Treatment, Facial & Ritual | Ritme Spa">
<meta name="twitter:description" content="Jelajahi katalog lengkap perawatan Ritme Spa dengan filter kategori: pijat tubuh, perawatan kulit, facial botani, dan ritual pemulihan.">
<meta name="twitter:image" content="https://ritmespa.example/assets/images/01-hero-sanctuary.webp">
```

KODE PENGGANTI:
```html
<meta property="og:type" content="website">
<meta property="og:locale" content="id_ID">
<meta property="og:locale:alternate" content="en_US">
<meta property="og:site_name" content="GANTI_DENGAN_NAMA_BRAND">
<meta property="og:title" content="GANTI_DENGAN_JUDUL_UNIK_TREATMENT | GANTI_DENGAN_NAMA_BRAND">
<meta property="og:description" content="GANTI_DENGAN_DESKRIPSI_UNIK_HALAMAN_TREATMENT">
<meta property="og:url" content="https://GANTI_DENGAN_DOMAIN_FINAL/pages/treatment.html">
<meta property="og:image" content="https://GANTI_DENGAN_DOMAIN_FINAL/assets/images/01-hero-sanctuary.webp">
<meta name="twitter:card" content="summary_large_image">
<meta name="twitter:title" content="GANTI_DENGAN_JUDUL_UNIK_TREATMENT | GANTI_DENGAN_NAMA_BRAND">
<meta name="twitter:description" content="GANTI_DENGAN_DESKRIPSI_UNIK_HALAMAN_TREATMENT">
<meta name="twitter:image" content="https://GANTI_DENGAN_DOMAIN_FINAL/assets/images/01-hero-sanctuary.webp">
```

- **Boleh diubah:** seluruh nilai `content` (pastikan `og:image` dan `twitter:image` memakai URL absolut `https://` yang dapat diakses publik).
- **Tidak boleh diubah:** nama `property` (`og:*`) dan `name` (`twitter:*`).
- **Langkah pemeriksaan:** setelah online, uji URL di alat preview sosial (WhatsApp / Facebook Sharing Debugger / OpenGraph checker).

#### E. Favicon, Heading Utama (`H1`), & Contoh Tag Gambar (`alt`) — `pages/treatment.html`
- **Lokasi / File aktual:** `pages/treatment.html`
- **Kata kunci pencarian (`Ctrl+F`):** `rel="icon"`, `class="h1"`, dan `<img`
- **Instruksi posisi pemasangan:** ganti file `favicon.svg` jika brand berganti; sesuaikan teks di dalam `<h1>` (pertahankan `data-i18n` lalu perbarui pasangannya di `assets/js/translations.js`); ubah hanya nilai `alt` pada `<img>` bila foto diganti.

KODE SAAT INI:
```html
<link rel="icon" type="image/svg+xml" href="../favicon.svg">
<h1 class="h1" data-i18n="treatment.title">Katalog perawatan berdasarkan kebutuhan tubuh.</h1>
<img src="../assets/images/03-treatment-massage.webp" alt="Terapis menuangkan minyak pijat hangat berwarna keemasan di atas punggung tamu di ruang perawatan pasangan" data-i18n-alt="img.03.alt" loading="lazy" width="600" height="450">
```

KODE PENGGANTI:
```html
<link rel="icon" type="image/svg+xml" href="../favicon.svg">
<h1 class="h1" data-i18n="treatment.title">GANTI_DENGAN_HEADING_UTAMA_HALAMAN</h1>
<img src="../assets/images/GANTI_NAMA_FILE_JIKA_PERLU.webp" alt="GANTI_DENGAN_DESKRIPSI_VISUAL_FOTO_YANG_AKURAT" loading="lazy">
```

- **Tidak boleh diubah:** atribut `class`, `data-i18n`, `data-i18n-alt`, `width`, `height`, dan struktur tag. Pastikan tetap hanya ada **satu `<h1>`** per halaman.
- **Langkah pemeriksaan:** inspect elemen di DevTools, pastikan foto muncul, `alt` sesuai isi gambar, dan teks heading terbaca rapi dalam ID maupun EN.

#### F. Breadcrumb Internal — `pages/treatment.html`
- **Lokasi / File aktual:** `pages/treatment.html`
- **Kata kunci pencarian (`Ctrl+F`):** `class="breadcrumb-list"`

KODE SAAT INI:
```html
<ol class="breadcrumb-list">
          <li><a href="../index.html" data-i18n="nav.home">Beranda</a></li>
          <li aria-hidden="true">/</li>
          <li aria-current="page" data-i18n="nav.treatments_list">Daftar Treatment</li>
        </ol>
```

KODE PENGGANTI:
```html
<ol class="breadcrumb-list">
          <li><a href="../index.html" data-i18n="nav.home">Beranda</a></li>
          <li aria-hidden="true">/</li>
          <li aria-current="page" data-i18n="KUNCI_LABEL_HALAMAN">GANTI_LABEL_HALAMAN</li>
        </ol>
```

- **Pemeriksaan:** klik tautan Beranda pada breadcrumb dan pastikan kembali ke `index.html`.

#### G. Structured Data / JSON-LD — `pages/treatment.html`
- **Status:** **TIDAK DIGUNAKAN** pada halaman ini (JSON-LD `DaySpa` hanya dipasang di `index.html` dan `pages/harga.html` agar tidak menduplikasi blok bisnis lokal secara berlebihan).

### Halaman 04. Detail Treatment (`pages/detail-treatment.html`)

#### A. Title Tag — `pages/detail-treatment.html`
- **Lokasi / File aktual:** `pages/detail-treatment.html`
- **Kata kunci pencarian (`Ctrl+F`):** `<title>`
- **Instruksi posisi pemasangan:** ganti tepat baris `<title>...</title>` di dalam blok `<head>`. Jangan menghapus tag `<meta>` di sekitarnya.

KODE SAAT INI:
```html
<title>Detail Treatment — Manfaat, Durasi, Tahapan & Harga | Ritme Spa</title>
```

KODE PENGGANTI:
```html
<title>GANTI_DENGAN_JUDUL_UNIK_DETAIL | GANTI_DENGAN_NAMA_BRAND</title>
```

- **Boleh diubah:** teks di antara `<title>` dan `</title>` (juga perbarui kunci `meta.detail.title` di `assets/js/translations.js` agar ikut berganti saat pindah bahasa ID/EN).
- **Tidak boleh diubah:** tag `<title>` dan `</title>`.
- **Langkah pemeriksaan:** buka `pages/detail-treatment.html` di browser, lihat teks pada tab browser, lalu klik `ID` dan `EN` untuk memastikan judul sesuai.

#### B. Meta Description — `pages/detail-treatment.html`
- **Lokasi / File aktual:** `pages/detail-treatment.html`
- **Kata kunci pencarian (`Ctrl+F`):** `name="description"`
- **Instruksi posisi pemasangan:** ganti tepat tag `<meta name="description" ...>` di dalam `<head>`.

KODE SAAT INI:
```html
<meta name="description" content="Informasi lengkap setiap perawatan unggulan Ritme Spa meliputi manfaat, durasi, area fokus tubuh, alur sesi, harga, dan catatan persiapan.">
```

KODE PENGGANTI:
```html
<meta name="description" content="GANTI_DENGAN_DESKRIPSI_UNIK_HALAMAN_DETAIL_MAKS_160_KARAKTER">
```

- **Boleh diubah:** nilai atribut `content` (dan kunci `meta.detail.desc` di `assets/js/translations.js`).
- **Tidak boleh diubah:** atribut `name="description"`.
- **Langkah pemeriksaan:** buka View Source (`Ctrl+U`), pastikan hanya ada satu `name="description"`, deskripsi unik per halaman, dan tidak kosong.

#### C. Canonical URL & Meta Robots — `pages/detail-treatment.html`
- **Lokasi / File aktual:** `pages/detail-treatment.html`
- **Kata kunci pencarian (`Ctrl+F`):** `rel="canonical"` dan `name="robots"`
- **Instruksi posisi pemasangan:** ganti domain contoh `https://ritmespa.example` dengan domain produksi HTTPS final.

KODE SAAT INI:
```html
<meta name="robots" content="index, follow">
<link rel="canonical" href="https://ritmespa.example/pages/detail-treatment.html">
```

KODE PENGGANTI:
```html
<meta name="robots" content="index, follow">
<link rel="canonical" href="https://GANTI_DENGAN_DOMAIN_FINAL/pages/detail-treatment.html">
```

- **Boleh diubah:** domain pada `href` (pastikan mengarah ke URL halaman ini sendiri). Jangan mengganti `index, follow` menjadi `noindex` pada website produksi yang ingin diindeks.
- **Langkah pemeriksaan:** cek View Source dan pastikan tidak ada lagi teks `ritmespa.example`.

#### D. Open Graph & Twitter/X Card — `pages/detail-treatment.html`
- **Lokasi / File aktual:** `pages/detail-treatment.html`
- **Kata kunci pencarian (`Ctrl+F`):** `property="og:type"` dan `name="twitter:card"`
- **Instruksi posisi pemasangan:** ganti seluruh blok Open Graph & Twitter Card di dalam `<head>`.

KODE SAAT INI:
```html
<meta property="og:type" content="website">
<meta property="og:locale" content="id_ID">
<meta property="og:locale:alternate" content="en_US">
<meta property="og:site_name" content="Ritme Spa">
<meta property="og:title" content="Detail Treatment — Manfaat, Durasi, Tahapan & Harga | Ritme Spa">
<meta property="og:description" content="Informasi lengkap setiap perawatan unggulan Ritme Spa meliputi manfaat, durasi, area fokus tubuh, alur sesi, harga, dan catatan persiapan.">
<meta property="og:url" content="https://ritmespa.example/pages/detail-treatment.html">
<meta property="og:image" content="https://ritmespa.example/assets/images/01-hero-sanctuary.webp">
<meta name="twitter:card" content="summary_large_image">
<meta name="twitter:title" content="Detail Treatment — Manfaat, Durasi, Tahapan & Harga | Ritme Spa">
<meta name="twitter:description" content="Informasi lengkap setiap perawatan unggulan Ritme Spa meliputi manfaat, durasi, area fokus tubuh, alur sesi, harga, dan catatan persiapan.">
<meta name="twitter:image" content="https://ritmespa.example/assets/images/01-hero-sanctuary.webp">
```

KODE PENGGANTI:
```html
<meta property="og:type" content="website">
<meta property="og:locale" content="id_ID">
<meta property="og:locale:alternate" content="en_US">
<meta property="og:site_name" content="GANTI_DENGAN_NAMA_BRAND">
<meta property="og:title" content="GANTI_DENGAN_JUDUL_UNIK_DETAIL | GANTI_DENGAN_NAMA_BRAND">
<meta property="og:description" content="GANTI_DENGAN_DESKRIPSI_UNIK_HALAMAN_DETAIL">
<meta property="og:url" content="https://GANTI_DENGAN_DOMAIN_FINAL/pages/detail-treatment.html">
<meta property="og:image" content="https://GANTI_DENGAN_DOMAIN_FINAL/assets/images/01-hero-sanctuary.webp">
<meta name="twitter:card" content="summary_large_image">
<meta name="twitter:title" content="GANTI_DENGAN_JUDUL_UNIK_DETAIL | GANTI_DENGAN_NAMA_BRAND">
<meta name="twitter:description" content="GANTI_DENGAN_DESKRIPSI_UNIK_HALAMAN_DETAIL">
<meta name="twitter:image" content="https://GANTI_DENGAN_DOMAIN_FINAL/assets/images/01-hero-sanctuary.webp">
```

- **Boleh diubah:** seluruh nilai `content` (pastikan `og:image` dan `twitter:image` memakai URL absolut `https://` yang dapat diakses publik).
- **Tidak boleh diubah:** nama `property` (`og:*`) dan `name` (`twitter:*`).
- **Langkah pemeriksaan:** setelah online, uji URL di alat preview sosial (WhatsApp / Facebook Sharing Debugger / OpenGraph checker).

#### E. Favicon, Heading Utama (`H1`), & Contoh Tag Gambar (`alt`) — `pages/detail-treatment.html`
- **Lokasi / File aktual:** `pages/detail-treatment.html`
- **Kata kunci pencarian (`Ctrl+F`):** `rel="icon"`, `class="h1"`, dan `<img`
- **Instruksi posisi pemasangan:** ganti file `favicon.svg` jika brand berganti; sesuaikan teks di dalam `<h1>` (pertahankan `data-i18n` lalu perbarui pasangannya di `assets/js/translations.js`); ubah hanya nilai `alt` pada `<img>` bila foto diganti.

KODE SAAT INI:
```html
<link rel="icon" type="image/svg+xml" href="../favicon.svg">
<h1 class="h1" data-i18n="detail.title">Rincian manfaat, tahapan, dan catatan layanan.</h1>
<img src="../assets/images/03-treatment-massage.webp" alt="Terapis menuangkan minyak pijat hangat berwarna keemasan di atas punggung tamu di ruang perawatan pasangan" data-i18n-alt="img.03.alt" loading="lazy" width="1200" height="800">
```

KODE PENGGANTI:
```html
<link rel="icon" type="image/svg+xml" href="../favicon.svg">
<h1 class="h1" data-i18n="detail.title">GANTI_DENGAN_HEADING_UTAMA_HALAMAN</h1>
<img src="../assets/images/GANTI_NAMA_FILE_JIKA_PERLU.webp" alt="GANTI_DENGAN_DESKRIPSI_VISUAL_FOTO_YANG_AKURAT" loading="lazy">
```

- **Tidak boleh diubah:** atribut `class`, `data-i18n`, `data-i18n-alt`, `width`, `height`, dan struktur tag. Pastikan tetap hanya ada **satu `<h1>`** per halaman.
- **Langkah pemeriksaan:** inspect elemen di DevTools, pastikan foto muncul, `alt` sesuai isi gambar, dan teks heading terbaca rapi dalam ID maupun EN.

#### F. Breadcrumb Internal — `pages/detail-treatment.html`
- **Lokasi / File aktual:** `pages/detail-treatment.html`
- **Kata kunci pencarian (`Ctrl+F`):** `class="breadcrumb-list"`

KODE SAAT INI:
```html
<ol class="breadcrumb-list">
          <li><a href="../index.html" data-i18n="nav.home">Beranda</a></li>
          <li aria-hidden="true">/</li>
          <li aria-current="page" data-i18n="nav.treatments_detail">Detail Treatment</li>
        </ol>
```

KODE PENGGANTI:
```html
<ol class="breadcrumb-list">
          <li><a href="../index.html" data-i18n="nav.home">Beranda</a></li>
          <li aria-hidden="true">/</li>
          <li aria-current="page" data-i18n="KUNCI_LABEL_HALAMAN">GANTI_LABEL_HALAMAN</li>
        </ol>
```

- **Pemeriksaan:** klik tautan Beranda pada breadcrumb dan pastikan kembali ke `index.html`.

#### G. Structured Data / JSON-LD — `pages/detail-treatment.html`
- **Status:** **TIDAK DIGUNAKAN** pada halaman ini (JSON-LD `DaySpa` hanya dipasang di `index.html` dan `pages/harga.html` agar tidak menduplikasi blok bisnis lokal secara berlebihan).

### Halaman 05. Paket Perawatan (`pages/paket.html`)

#### A. Title Tag — `pages/paket.html`
- **Lokasi / File aktual:** `pages/paket.html`
- **Kata kunci pencarian (`Ctrl+F`):** `<title>`
- **Instruksi posisi pemasangan:** ganti tepat baris `<title>...</title>` di dalam blok `<head>`. Jangan menghapus tag `<meta>` di sekitarnya.

KODE SAAT INI:
```html
<title>Paket Perawatan — Couple, Relaxation & Signature | Ritme Spa</title>
```

KODE PENGGANTI:
```html
<title>GANTI_DENGAN_JUDUL_UNIK_PAKET | GANTI_DENGAN_NAMA_BRAND</title>
```

- **Boleh diubah:** teks di antara `<title>` dan `</title>` (juga perbarui kunci `meta.paket.title` di `assets/js/translations.js` agar ikut berganti saat pindah bahasa ID/EN).
- **Tidak boleh diubah:** tag `<title>` dan `</title>`.
- **Langkah pemeriksaan:** buka `pages/paket.html` di browser, lihat teks pada tab browser, lalu klik `ID` dan `EN` untuk memastikan judul sesuai.

#### B. Meta Description — `pages/paket.html`
- **Lokasi / File aktual:** `pages/paket.html`
- **Kata kunci pencarian (`Ctrl+F`):** `name="description"`
- **Instruksi posisi pemasangan:** ganti tepat tag `<meta name="description" ...>` di dalam `<head>`.

KODE SAAT INI:
```html
<meta name="description" content="Pilihan paket perawatan terkurasi di Ritme Spa untuk solo relaksasi, sesi pasangan privat, dan ritual signature berdurasi penuh.">
```

KODE PENGGANTI:
```html
<meta name="description" content="GANTI_DENGAN_DESKRIPSI_UNIK_HALAMAN_PAKET_MAKS_160_KARAKTER">
```

- **Boleh diubah:** nilai atribut `content` (dan kunci `meta.paket.desc` di `assets/js/translations.js`).
- **Tidak boleh diubah:** atribut `name="description"`.
- **Langkah pemeriksaan:** buka View Source (`Ctrl+U`), pastikan hanya ada satu `name="description"`, deskripsi unik per halaman, dan tidak kosong.

#### C. Canonical URL & Meta Robots — `pages/paket.html`
- **Lokasi / File aktual:** `pages/paket.html`
- **Kata kunci pencarian (`Ctrl+F`):** `rel="canonical"` dan `name="robots"`
- **Instruksi posisi pemasangan:** ganti domain contoh `https://ritmespa.example` dengan domain produksi HTTPS final.

KODE SAAT INI:
```html
<meta name="robots" content="index, follow">
<link rel="canonical" href="https://ritmespa.example/pages/paket.html">
```

KODE PENGGANTI:
```html
<meta name="robots" content="index, follow">
<link rel="canonical" href="https://GANTI_DENGAN_DOMAIN_FINAL/pages/paket.html">
```

- **Boleh diubah:** domain pada `href` (pastikan mengarah ke URL halaman ini sendiri). Jangan mengganti `index, follow` menjadi `noindex` pada website produksi yang ingin diindeks.
- **Langkah pemeriksaan:** cek View Source dan pastikan tidak ada lagi teks `ritmespa.example`.

#### D. Open Graph & Twitter/X Card — `pages/paket.html`
- **Lokasi / File aktual:** `pages/paket.html`
- **Kata kunci pencarian (`Ctrl+F`):** `property="og:type"` dan `name="twitter:card"`
- **Instruksi posisi pemasangan:** ganti seluruh blok Open Graph & Twitter Card di dalam `<head>`.

KODE SAAT INI:
```html
<meta property="og:type" content="website">
<meta property="og:locale" content="id_ID">
<meta property="og:locale:alternate" content="en_US">
<meta property="og:site_name" content="Ritme Spa">
<meta property="og:title" content="Paket Perawatan — Couple, Relaxation & Signature | Ritme Spa">
<meta property="og:description" content="Pilihan paket perawatan terkurasi di Ritme Spa untuk solo relaksasi, sesi pasangan privat, dan ritual signature berdurasi penuh.">
<meta property="og:url" content="https://ritmespa.example/pages/paket.html">
<meta property="og:image" content="https://ritmespa.example/assets/images/01-hero-sanctuary.webp">
<meta name="twitter:card" content="summary_large_image">
<meta name="twitter:title" content="Paket Perawatan — Couple, Relaxation & Signature | Ritme Spa">
<meta name="twitter:description" content="Pilihan paket perawatan terkurasi di Ritme Spa untuk solo relaksasi, sesi pasangan privat, dan ritual signature berdurasi penuh.">
<meta name="twitter:image" content="https://ritmespa.example/assets/images/01-hero-sanctuary.webp">
```

KODE PENGGANTI:
```html
<meta property="og:type" content="website">
<meta property="og:locale" content="id_ID">
<meta property="og:locale:alternate" content="en_US">
<meta property="og:site_name" content="GANTI_DENGAN_NAMA_BRAND">
<meta property="og:title" content="GANTI_DENGAN_JUDUL_UNIK_PAKET | GANTI_DENGAN_NAMA_BRAND">
<meta property="og:description" content="GANTI_DENGAN_DESKRIPSI_UNIK_HALAMAN_PAKET">
<meta property="og:url" content="https://GANTI_DENGAN_DOMAIN_FINAL/pages/paket.html">
<meta property="og:image" content="https://GANTI_DENGAN_DOMAIN_FINAL/assets/images/01-hero-sanctuary.webp">
<meta name="twitter:card" content="summary_large_image">
<meta name="twitter:title" content="GANTI_DENGAN_JUDUL_UNIK_PAKET | GANTI_DENGAN_NAMA_BRAND">
<meta name="twitter:description" content="GANTI_DENGAN_DESKRIPSI_UNIK_HALAMAN_PAKET">
<meta name="twitter:image" content="https://GANTI_DENGAN_DOMAIN_FINAL/assets/images/01-hero-sanctuary.webp">
```

- **Boleh diubah:** seluruh nilai `content` (pastikan `og:image` dan `twitter:image` memakai URL absolut `https://` yang dapat diakses publik).
- **Tidak boleh diubah:** nama `property` (`og:*`) dan `name` (`twitter:*`).
- **Langkah pemeriksaan:** setelah online, uji URL di alat preview sosial (WhatsApp / Facebook Sharing Debugger / OpenGraph checker).

#### E. Favicon, Heading Utama (`H1`), & Contoh Tag Gambar (`alt`) — `pages/paket.html`
- **Lokasi / File aktual:** `pages/paket.html`
- **Kata kunci pencarian (`Ctrl+F`):** `rel="icon"`, `class="h1"`, dan `<img`
- **Instruksi posisi pemasangan:** ganti file `favicon.svg` jika brand berganti; sesuaikan teks di dalam `<h1>` (pertahankan `data-i18n` lalu perbarui pasangannya di `assets/js/translations.js`); ubah hanya nilai `alt` pada `<img>` bila foto diganti.

KODE SAAT INI:
```html
<link rel="icon" type="image/svg+xml" href="../favicon.svg">
<h1 class="h1" data-i18n="paket.title">Paket terkurasi untuk sendiri maupun berdua.</h1>
<img src="../assets/images/03-treatment-massage.webp" alt="Terapis menuangkan minyak pijat hangat berwarna keemasan di atas punggung tamu di ruang perawatan pasangan" data-i18n-alt="img.03.alt" loading="lazy" width="1200" height="800">
```

KODE PENGGANTI:
```html
<link rel="icon" type="image/svg+xml" href="../favicon.svg">
<h1 class="h1" data-i18n="paket.title">GANTI_DENGAN_HEADING_UTAMA_HALAMAN</h1>
<img src="../assets/images/GANTI_NAMA_FILE_JIKA_PERLU.webp" alt="GANTI_DENGAN_DESKRIPSI_VISUAL_FOTO_YANG_AKURAT" loading="lazy">
```

- **Tidak boleh diubah:** atribut `class`, `data-i18n`, `data-i18n-alt`, `width`, `height`, dan struktur tag. Pastikan tetap hanya ada **satu `<h1>`** per halaman.
- **Langkah pemeriksaan:** inspect elemen di DevTools, pastikan foto muncul, `alt` sesuai isi gambar, dan teks heading terbaca rapi dalam ID maupun EN.

#### F. Breadcrumb Internal — `pages/paket.html`
- **Lokasi / File aktual:** `pages/paket.html`
- **Kata kunci pencarian (`Ctrl+F`):** `class="breadcrumb-list"`

KODE SAAT INI:
```html
<ol class="breadcrumb-list">
          <li><a href="../index.html" data-i18n="nav.home">Beranda</a></li>
          <li aria-hidden="true">/</li>
          <li aria-current="page" data-i18n="nav.packages_full">Paket Perawatan</li>
        </ol>
```

KODE PENGGANTI:
```html
<ol class="breadcrumb-list">
          <li><a href="../index.html" data-i18n="nav.home">Beranda</a></li>
          <li aria-hidden="true">/</li>
          <li aria-current="page" data-i18n="KUNCI_LABEL_HALAMAN">GANTI_LABEL_HALAMAN</li>
        </ol>
```

- **Pemeriksaan:** klik tautan Beranda pada breadcrumb dan pastikan kembali ke `index.html`.

#### G. Structured Data / JSON-LD — `pages/paket.html`
- **Status:** **TIDAK DIGUNAKAN** pada halaman ini (JSON-LD `DaySpa` hanya dipasang di `index.html` dan `pages/harga.html` agar tidak menduplikasi blok bisnis lokal secara berlebihan).

### Halaman 06. Terapis & Keahlian (`pages/terapis.html`)

#### A. Title Tag — `pages/terapis.html`
- **Lokasi / File aktual:** `pages/terapis.html`
- **Kata kunci pencarian (`Ctrl+F`):** `<title>`
- **Instruksi posisi pemasangan:** ganti tepat baris `<title>...</title>` di dalam blok `<head>`. Jangan menghapus tag `<meta>` di sekitarnya.

KODE SAAT INI:
```html
<title>Terapis & Keahlian — Tim Praktisi & Standar Profesional | Ritme Spa</title>
```

KODE PENGGANTI:
```html
<title>GANTI_DENGAN_JUDUL_UNIK_TERAPIS | GANTI_DENGAN_NAMA_BRAND</title>
```

- **Boleh diubah:** teks di antara `<title>` dan `</title>` (juga perbarui kunci `meta.terapis.title` di `assets/js/translations.js` agar ikut berganti saat pindah bahasa ID/EN).
- **Tidak boleh diubah:** tag `<title>` dan `</title>`.
- **Langkah pemeriksaan:** buka `pages/terapis.html` di browser, lihat teks pada tab browser, lalu klik `ID` dan `EN` untuk memastikan judul sesuai.

#### B. Meta Description — `pages/terapis.html`
- **Lokasi / File aktual:** `pages/terapis.html`
- **Kata kunci pencarian (`Ctrl+F`):** `name="description"`
- **Instruksi posisi pemasangan:** ganti tepat tag `<meta name="description" ...>` di dalam `<head>`.

KODE SAAT INI:
```html
<meta name="description" content="Temui tim terapis terlatih Ritme Spa beserta spesialisasi teknik pijat, pelatihan internal, dan etika kenyamanan tamu.">
```

KODE PENGGANTI:
```html
<meta name="description" content="GANTI_DENGAN_DESKRIPSI_UNIK_HALAMAN_TERAPIS_MAKS_160_KARAKTER">
```

- **Boleh diubah:** nilai atribut `content` (dan kunci `meta.terapis.desc` di `assets/js/translations.js`).
- **Tidak boleh diubah:** atribut `name="description"`.
- **Langkah pemeriksaan:** buka View Source (`Ctrl+U`), pastikan hanya ada satu `name="description"`, deskripsi unik per halaman, dan tidak kosong.

#### C. Canonical URL & Meta Robots — `pages/terapis.html`
- **Lokasi / File aktual:** `pages/terapis.html`
- **Kata kunci pencarian (`Ctrl+F`):** `rel="canonical"` dan `name="robots"`
- **Instruksi posisi pemasangan:** ganti domain contoh `https://ritmespa.example` dengan domain produksi HTTPS final.

KODE SAAT INI:
```html
<meta name="robots" content="index, follow">
<link rel="canonical" href="https://ritmespa.example/pages/terapis.html">
```

KODE PENGGANTI:
```html
<meta name="robots" content="index, follow">
<link rel="canonical" href="https://GANTI_DENGAN_DOMAIN_FINAL/pages/terapis.html">
```

- **Boleh diubah:** domain pada `href` (pastikan mengarah ke URL halaman ini sendiri). Jangan mengganti `index, follow` menjadi `noindex` pada website produksi yang ingin diindeks.
- **Langkah pemeriksaan:** cek View Source dan pastikan tidak ada lagi teks `ritmespa.example`.

#### D. Open Graph & Twitter/X Card — `pages/terapis.html`
- **Lokasi / File aktual:** `pages/terapis.html`
- **Kata kunci pencarian (`Ctrl+F`):** `property="og:type"` dan `name="twitter:card"`
- **Instruksi posisi pemasangan:** ganti seluruh blok Open Graph & Twitter Card di dalam `<head>`.

KODE SAAT INI:
```html
<meta property="og:type" content="website">
<meta property="og:locale" content="id_ID">
<meta property="og:locale:alternate" content="en_US">
<meta property="og:site_name" content="Ritme Spa">
<meta property="og:title" content="Terapis & Keahlian — Tim Praktisi & Standar Profesional | Ritme Spa">
<meta property="og:description" content="Temui tim terapis terlatih Ritme Spa beserta spesialisasi teknik pijat, pelatihan internal, dan etika kenyamanan tamu.">
<meta property="og:url" content="https://ritmespa.example/pages/terapis.html">
<meta property="og:image" content="https://ritmespa.example/assets/images/01-hero-sanctuary.webp">
<meta name="twitter:card" content="summary_large_image">
<meta name="twitter:title" content="Terapis & Keahlian — Tim Praktisi & Standar Profesional | Ritme Spa">
<meta name="twitter:description" content="Temui tim terapis terlatih Ritme Spa beserta spesialisasi teknik pijat, pelatihan internal, dan etika kenyamanan tamu.">
<meta name="twitter:image" content="https://ritmespa.example/assets/images/01-hero-sanctuary.webp">
```

KODE PENGGANTI:
```html
<meta property="og:type" content="website">
<meta property="og:locale" content="id_ID">
<meta property="og:locale:alternate" content="en_US">
<meta property="og:site_name" content="GANTI_DENGAN_NAMA_BRAND">
<meta property="og:title" content="GANTI_DENGAN_JUDUL_UNIK_TERAPIS | GANTI_DENGAN_NAMA_BRAND">
<meta property="og:description" content="GANTI_DENGAN_DESKRIPSI_UNIK_HALAMAN_TERAPIS">
<meta property="og:url" content="https://GANTI_DENGAN_DOMAIN_FINAL/pages/terapis.html">
<meta property="og:image" content="https://GANTI_DENGAN_DOMAIN_FINAL/assets/images/01-hero-sanctuary.webp">
<meta name="twitter:card" content="summary_large_image">
<meta name="twitter:title" content="GANTI_DENGAN_JUDUL_UNIK_TERAPIS | GANTI_DENGAN_NAMA_BRAND">
<meta name="twitter:description" content="GANTI_DENGAN_DESKRIPSI_UNIK_HALAMAN_TERAPIS">
<meta name="twitter:image" content="https://GANTI_DENGAN_DOMAIN_FINAL/assets/images/01-hero-sanctuary.webp">
```

- **Boleh diubah:** seluruh nilai `content` (pastikan `og:image` dan `twitter:image` memakai URL absolut `https://` yang dapat diakses publik).
- **Tidak boleh diubah:** nama `property` (`og:*`) dan `name` (`twitter:*`).
- **Langkah pemeriksaan:** setelah online, uji URL di alat preview sosial (WhatsApp / Facebook Sharing Debugger / OpenGraph checker).

#### E. Favicon, Heading Utama (`H1`), & Contoh Tag Gambar (`alt`) — `pages/terapis.html`
- **Lokasi / File aktual:** `pages/terapis.html`
- **Kata kunci pencarian (`Ctrl+F`):** `rel="icon"`, `class="h1"`, dan `<img`
- **Instruksi posisi pemasangan:** ganti file `favicon.svg` jika brand berganti; sesuaikan teks di dalam `<h1>` (pertahankan `data-i18n` lalu perbarui pasangannya di `assets/js/translations.js`); ubah hanya nilai `alt` pada `<img>` bila foto diganti.

KODE SAAT INI:
```html
<link rel="icon" type="image/svg+xml" href="../favicon.svg">
<h1 class="h1" data-i18n="terapis.title">Praktisi terlatih dengan pendekatan yang menghargai batas nyaman.</h1>
<img src="../assets/images/08-therapist-hands.webp" alt="Close-up tangan terapis melakukan teknik pijat tenang pada punggung tamu dengan pencahayaan lembut" data-i18n-alt="img.08.alt" loading="lazy" width="1000" height="625">
```

KODE PENGGANTI:
```html
<link rel="icon" type="image/svg+xml" href="../favicon.svg">
<h1 class="h1" data-i18n="terapis.title">GANTI_DENGAN_HEADING_UTAMA_HALAMAN</h1>
<img src="../assets/images/GANTI_NAMA_FILE_JIKA_PERLU.webp" alt="GANTI_DENGAN_DESKRIPSI_VISUAL_FOTO_YANG_AKURAT" loading="lazy">
```

- **Tidak boleh diubah:** atribut `class`, `data-i18n`, `data-i18n-alt`, `width`, `height`, dan struktur tag. Pastikan tetap hanya ada **satu `<h1>`** per halaman.
- **Langkah pemeriksaan:** inspect elemen di DevTools, pastikan foto muncul, `alt` sesuai isi gambar, dan teks heading terbaca rapi dalam ID maupun EN.

#### F. Breadcrumb Internal — `pages/terapis.html`
- **Lokasi / File aktual:** `pages/terapis.html`
- **Kata kunci pencarian (`Ctrl+F`):** `class="breadcrumb-list"`

KODE SAAT INI:
```html
<ol class="breadcrumb-list">
          <li><a href="../index.html" data-i18n="nav.home">Beranda</a></li>
          <li aria-hidden="true">/</li>
          <li aria-current="page" data-i18n="nav.therapists">Terapis &amp; Keahlian</li>
        </ol>
```

KODE PENGGANTI:
```html
<ol class="breadcrumb-list">
          <li><a href="../index.html" data-i18n="nav.home">Beranda</a></li>
          <li aria-hidden="true">/</li>
          <li aria-current="page" data-i18n="KUNCI_LABEL_HALAMAN">GANTI_LABEL_HALAMAN</li>
        </ol>
```

- **Pemeriksaan:** klik tautan Beranda pada breadcrumb dan pastikan kembali ke `index.html`.

#### G. Structured Data / JSON-LD — `pages/terapis.html`
- **Status:** **TIDAK DIGUNAKAN** pada halaman ini (JSON-LD `DaySpa` hanya dipasang di `index.html` dan `pages/harga.html` agar tidak menduplikasi blok bisnis lokal secara berlebihan).

### Halaman 07. Fasilitas Spa (`pages/fasilitas.html`)

#### A. Title Tag — `pages/fasilitas.html`
- **Lokasi / File aktual:** `pages/fasilitas.html`
- **Kata kunci pencarian (`Ctrl+F`):** `<title>`
- **Instruksi posisi pemasangan:** ganti tepat baris `<title>...</title>` di dalam blok `<head>`. Jangan menghapus tag `<meta>` di sekitarnya.

KODE SAAT INI:
```html
<title>Fasilitas Spa — Ruang Treatment, Bath, Sauna & Lounge | Ritme Spa</title>
```

KODE PENGGANTI:
```html
<title>GANTI_DENGAN_JUDUL_UNIK_FASILITAS | GANTI_DENGAN_NAMA_BRAND</title>
```

- **Boleh diubah:** teks di antara `<title>` dan `</title>` (juga perbarui kunci `meta.fasilitas.title` di `assets/js/translations.js` agar ikut berganti saat pindah bahasa ID/EN).
- **Tidak boleh diubah:** tag `<title>` dan `</title>`.
- **Langkah pemeriksaan:** buka `pages/fasilitas.html` di browser, lihat teks pada tab browser, lalu klik `ID` dan `EN` untuk memastikan judul sesuai.

#### B. Meta Description — `pages/fasilitas.html`
- **Lokasi / File aktual:** `pages/fasilitas.html`
- **Kata kunci pencarian (`Ctrl+F`):** `name="description"`
- **Instruksi posisi pemasangan:** ganti tepat tag `<meta name="description" ...>` di dalam `<head>`.

KODE SAAT INI:
```html
<meta name="description" content="Lihat fasilitas ruang perawatan privat, bak rendam batu alam, sauna kayu kering, lounge tenang, serta amenities botani di Ritme Spa.">
```

KODE PENGGANTI:
```html
<meta name="description" content="GANTI_DENGAN_DESKRIPSI_UNIK_HALAMAN_FASILITAS_MAKS_160_KARAKTER">
```

- **Boleh diubah:** nilai atribut `content` (dan kunci `meta.fasilitas.desc` di `assets/js/translations.js`).
- **Tidak boleh diubah:** atribut `name="description"`.
- **Langkah pemeriksaan:** buka View Source (`Ctrl+U`), pastikan hanya ada satu `name="description"`, deskripsi unik per halaman, dan tidak kosong.

#### C. Canonical URL & Meta Robots — `pages/fasilitas.html`
- **Lokasi / File aktual:** `pages/fasilitas.html`
- **Kata kunci pencarian (`Ctrl+F`):** `rel="canonical"` dan `name="robots"`
- **Instruksi posisi pemasangan:** ganti domain contoh `https://ritmespa.example` dengan domain produksi HTTPS final.

KODE SAAT INI:
```html
<meta name="robots" content="index, follow">
<link rel="canonical" href="https://ritmespa.example/pages/fasilitas.html">
```

KODE PENGGANTI:
```html
<meta name="robots" content="index, follow">
<link rel="canonical" href="https://GANTI_DENGAN_DOMAIN_FINAL/pages/fasilitas.html">
```

- **Boleh diubah:** domain pada `href` (pastikan mengarah ke URL halaman ini sendiri). Jangan mengganti `index, follow` menjadi `noindex` pada website produksi yang ingin diindeks.
- **Langkah pemeriksaan:** cek View Source dan pastikan tidak ada lagi teks `ritmespa.example`.

#### D. Open Graph & Twitter/X Card — `pages/fasilitas.html`
- **Lokasi / File aktual:** `pages/fasilitas.html`
- **Kata kunci pencarian (`Ctrl+F`):** `property="og:type"` dan `name="twitter:card"`
- **Instruksi posisi pemasangan:** ganti seluruh blok Open Graph & Twitter Card di dalam `<head>`.

KODE SAAT INI:
```html
<meta property="og:type" content="website">
<meta property="og:locale" content="id_ID">
<meta property="og:locale:alternate" content="en_US">
<meta property="og:site_name" content="Ritme Spa">
<meta property="og:title" content="Fasilitas Spa — Ruang Treatment, Bath, Sauna & Lounge | Ritme Spa">
<meta property="og:description" content="Lihat fasilitas ruang perawatan privat, bak rendam batu alam, sauna kayu kering, lounge tenang, serta amenities botani di Ritme Spa.">
<meta property="og:url" content="https://ritmespa.example/pages/fasilitas.html">
<meta property="og:image" content="https://ritmespa.example/assets/images/01-hero-sanctuary.webp">
<meta name="twitter:card" content="summary_large_image">
<meta name="twitter:title" content="Fasilitas Spa — Ruang Treatment, Bath, Sauna & Lounge | Ritme Spa">
<meta name="twitter:description" content="Lihat fasilitas ruang perawatan privat, bak rendam batu alam, sauna kayu kering, lounge tenang, serta amenities botani di Ritme Spa.">
<meta name="twitter:image" content="https://ritmespa.example/assets/images/01-hero-sanctuary.webp">
```

KODE PENGGANTI:
```html
<meta property="og:type" content="website">
<meta property="og:locale" content="id_ID">
<meta property="og:locale:alternate" content="en_US">
<meta property="og:site_name" content="GANTI_DENGAN_NAMA_BRAND">
<meta property="og:title" content="GANTI_DENGAN_JUDUL_UNIK_FASILITAS | GANTI_DENGAN_NAMA_BRAND">
<meta property="og:description" content="GANTI_DENGAN_DESKRIPSI_UNIK_HALAMAN_FASILITAS">
<meta property="og:url" content="https://GANTI_DENGAN_DOMAIN_FINAL/pages/fasilitas.html">
<meta property="og:image" content="https://GANTI_DENGAN_DOMAIN_FINAL/assets/images/01-hero-sanctuary.webp">
<meta name="twitter:card" content="summary_large_image">
<meta name="twitter:title" content="GANTI_DENGAN_JUDUL_UNIK_FASILITAS | GANTI_DENGAN_NAMA_BRAND">
<meta name="twitter:description" content="GANTI_DENGAN_DESKRIPSI_UNIK_HALAMAN_FASILITAS">
<meta name="twitter:image" content="https://GANTI_DENGAN_DOMAIN_FINAL/assets/images/01-hero-sanctuary.webp">
```

- **Boleh diubah:** seluruh nilai `content` (pastikan `og:image` dan `twitter:image` memakai URL absolut `https://` yang dapat diakses publik).
- **Tidak boleh diubah:** nama `property` (`og:*`) dan `name` (`twitter:*`).
- **Langkah pemeriksaan:** setelah online, uji URL di alat preview sosial (WhatsApp / Facebook Sharing Debugger / OpenGraph checker).

#### E. Favicon, Heading Utama (`H1`), & Contoh Tag Gambar (`alt`) — `pages/fasilitas.html`
- **Lokasi / File aktual:** `pages/fasilitas.html`
- **Kata kunci pencarian (`Ctrl+F`):** `rel="icon"`, `class="h1"`, dan `<img`
- **Instruksi posisi pemasangan:** ganti file `favicon.svg` jika brand berganti; sesuaikan teks di dalam `<h1>` (pertahankan `data-i18n` lalu perbarui pasangannya di `assets/js/translations.js`); ubah hanya nilai `alt` pada `<img>` bila foto diganti.

KODE SAAT INI:
```html
<link rel="icon" type="image/svg+xml" href="../favicon.svg">
<h1 class="h1" data-i18n="fasilitas.title">Enam zona ruang yang dirancang untuk menurunkan kebisingan.</h1>
<img src="../assets/images/03-treatment-massage.webp" alt="Terapis menuangkan minyak pijat hangat berwarna keemasan di atas punggung tamu di ruang perawatan pasangan" data-i18n-alt="img.03.alt" loading="lazy" width="1200" height="800">
```

KODE PENGGANTI:
```html
<link rel="icon" type="image/svg+xml" href="../favicon.svg">
<h1 class="h1" data-i18n="fasilitas.title">GANTI_DENGAN_HEADING_UTAMA_HALAMAN</h1>
<img src="../assets/images/GANTI_NAMA_FILE_JIKA_PERLU.webp" alt="GANTI_DENGAN_DESKRIPSI_VISUAL_FOTO_YANG_AKURAT" loading="lazy">
```

- **Tidak boleh diubah:** atribut `class`, `data-i18n`, `data-i18n-alt`, `width`, `height`, dan struktur tag. Pastikan tetap hanya ada **satu `<h1>`** per halaman.
- **Langkah pemeriksaan:** inspect elemen di DevTools, pastikan foto muncul, `alt` sesuai isi gambar, dan teks heading terbaca rapi dalam ID maupun EN.

#### F. Breadcrumb Internal — `pages/fasilitas.html`
- **Lokasi / File aktual:** `pages/fasilitas.html`
- **Kata kunci pencarian (`Ctrl+F`):** `class="breadcrumb-list"`

KODE SAAT INI:
```html
<ol class="breadcrumb-list">
          <li><a href="../index.html" data-i18n="nav.home">Beranda</a></li>
          <li aria-hidden="true">/</li>
          <li aria-current="page" data-i18n="nav.facilities_full">Fasilitas Spa</li>
        </ol>
```

KODE PENGGANTI:
```html
<ol class="breadcrumb-list">
          <li><a href="../index.html" data-i18n="nav.home">Beranda</a></li>
          <li aria-hidden="true">/</li>
          <li aria-current="page" data-i18n="KUNCI_LABEL_HALAMAN">GANTI_LABEL_HALAMAN</li>
        </ol>
```

- **Pemeriksaan:** klik tautan Beranda pada breadcrumb dan pastikan kembali ke `index.html`.

#### G. Structured Data / JSON-LD — `pages/fasilitas.html`
- **Status:** **TIDAK DIGUNAKAN** pada halaman ini (JSON-LD `DaySpa` hanya dipasang di `index.html` dan `pages/harga.html` agar tidak menduplikasi blok bisnis lokal secara berlebihan).

### Halaman 08. Pengalaman & Ritual (`pages/ritual.html`)

#### A. Title Tag — `pages/ritual.html`
- **Lokasi / File aktual:** `pages/ritual.html`
- **Kata kunci pencarian (`Ctrl+F`):** `<title>`
- **Instruksi posisi pemasangan:** ganti tepat baris `<title>...</title>` di dalam blok `<head>`. Jangan menghapus tag `<meta>` di sekitarnya.

KODE SAAT INI:
```html
<title>Pengalaman & Ritual — Alur Kedatangan hingga Aftercare | Ritme Spa</title>
```

KODE PENGGANTI:
```html
<title>GANTI_DENGAN_JUDUL_UNIK_RITUAL | GANTI_DENGAN_NAMA_BRAND</title>
```

- **Boleh diubah:** teks di antara `<title>` dan `</title>` (juga perbarui kunci `meta.ritual.title` di `assets/js/translations.js` agar ikut berganti saat pindah bahasa ID/EN).
- **Tidak boleh diubah:** tag `<title>` dan `</title>`.
- **Langkah pemeriksaan:** buka `pages/ritual.html` di browser, lihat teks pada tab browser, lalu klik `ID` dan `EN` untuk memastikan judul sesuai.

#### B. Meta Description — `pages/ritual.html`
- **Lokasi / File aktual:** `pages/ritual.html`
- **Kata kunci pencarian (`Ctrl+F`):** `name="description"`
- **Instruksi posisi pemasangan:** ganti tepat tag `<meta name="description" ...>` di dalam `<head>`.

KODE SAAT INI:
```html
<meta name="description" content="Pelajari perjalanan tamu di Ritme Spa mulai dari kedatangan, konsultasi singkat, persiapan aromaterapi, inti perawatan, hingga teh aftercare.">
```

KODE PENGGANTI:
```html
<meta name="description" content="GANTI_DENGAN_DESKRIPSI_UNIK_HALAMAN_RITUAL_MAKS_160_KARAKTER">
```

- **Boleh diubah:** nilai atribut `content` (dan kunci `meta.ritual.desc` di `assets/js/translations.js`).
- **Tidak boleh diubah:** atribut `name="description"`.
- **Langkah pemeriksaan:** buka View Source (`Ctrl+U`), pastikan hanya ada satu `name="description"`, deskripsi unik per halaman, dan tidak kosong.

#### C. Canonical URL & Meta Robots — `pages/ritual.html`
- **Lokasi / File aktual:** `pages/ritual.html`
- **Kata kunci pencarian (`Ctrl+F`):** `rel="canonical"` dan `name="robots"`
- **Instruksi posisi pemasangan:** ganti domain contoh `https://ritmespa.example` dengan domain produksi HTTPS final.

KODE SAAT INI:
```html
<meta name="robots" content="index, follow">
<link rel="canonical" href="https://ritmespa.example/pages/ritual.html">
```

KODE PENGGANTI:
```html
<meta name="robots" content="index, follow">
<link rel="canonical" href="https://GANTI_DENGAN_DOMAIN_FINAL/pages/ritual.html">
```

- **Boleh diubah:** domain pada `href` (pastikan mengarah ke URL halaman ini sendiri). Jangan mengganti `index, follow` menjadi `noindex` pada website produksi yang ingin diindeks.
- **Langkah pemeriksaan:** cek View Source dan pastikan tidak ada lagi teks `ritmespa.example`.

#### D. Open Graph & Twitter/X Card — `pages/ritual.html`
- **Lokasi / File aktual:** `pages/ritual.html`
- **Kata kunci pencarian (`Ctrl+F`):** `property="og:type"` dan `name="twitter:card"`
- **Instruksi posisi pemasangan:** ganti seluruh blok Open Graph & Twitter Card di dalam `<head>`.

KODE SAAT INI:
```html
<meta property="og:type" content="website">
<meta property="og:locale" content="id_ID">
<meta property="og:locale:alternate" content="en_US">
<meta property="og:site_name" content="Ritme Spa">
<meta property="og:title" content="Pengalaman & Ritual — Alur Kedatangan hingga Aftercare | Ritme Spa">
<meta property="og:description" content="Pelajari perjalanan tamu di Ritme Spa mulai dari kedatangan, konsultasi singkat, persiapan aromaterapi, inti perawatan, hingga teh aftercare.">
<meta property="og:url" content="https://ritmespa.example/pages/ritual.html">
<meta property="og:image" content="https://ritmespa.example/assets/images/01-hero-sanctuary.webp">
<meta name="twitter:card" content="summary_large_image">
<meta name="twitter:title" content="Pengalaman & Ritual — Alur Kedatangan hingga Aftercare | Ritme Spa">
<meta name="twitter:description" content="Pelajari perjalanan tamu di Ritme Spa mulai dari kedatangan, konsultasi singkat, persiapan aromaterapi, inti perawatan, hingga teh aftercare.">
<meta name="twitter:image" content="https://ritmespa.example/assets/images/01-hero-sanctuary.webp">
```

KODE PENGGANTI:
```html
<meta property="og:type" content="website">
<meta property="og:locale" content="id_ID">
<meta property="og:locale:alternate" content="en_US">
<meta property="og:site_name" content="GANTI_DENGAN_NAMA_BRAND">
<meta property="og:title" content="GANTI_DENGAN_JUDUL_UNIK_RITUAL | GANTI_DENGAN_NAMA_BRAND">
<meta property="og:description" content="GANTI_DENGAN_DESKRIPSI_UNIK_HALAMAN_RITUAL">
<meta property="og:url" content="https://GANTI_DENGAN_DOMAIN_FINAL/pages/ritual.html">
<meta property="og:image" content="https://GANTI_DENGAN_DOMAIN_FINAL/assets/images/01-hero-sanctuary.webp">
<meta name="twitter:card" content="summary_large_image">
<meta name="twitter:title" content="GANTI_DENGAN_JUDUL_UNIK_RITUAL | GANTI_DENGAN_NAMA_BRAND">
<meta name="twitter:description" content="GANTI_DENGAN_DESKRIPSI_UNIK_HALAMAN_RITUAL">
<meta name="twitter:image" content="https://GANTI_DENGAN_DOMAIN_FINAL/assets/images/01-hero-sanctuary.webp">
```

- **Boleh diubah:** seluruh nilai `content` (pastikan `og:image` dan `twitter:image` memakai URL absolut `https://` yang dapat diakses publik).
- **Tidak boleh diubah:** nama `property` (`og:*`) dan `name` (`twitter:*`).
- **Langkah pemeriksaan:** setelah online, uji URL di alat preview sosial (WhatsApp / Facebook Sharing Debugger / OpenGraph checker).

#### E. Favicon, Heading Utama (`H1`), & Contoh Tag Gambar (`alt`) — `pages/ritual.html`
- **Lokasi / File aktual:** `pages/ritual.html`
- **Kata kunci pencarian (`Ctrl+F`):** `rel="icon"`, `class="h1"`, dan `<img`
- **Instruksi posisi pemasangan:** ganti file `favicon.svg` jika brand berganti; sesuaikan teks di dalam `<h1>` (pertahankan `data-i18n` lalu perbarui pasangannya di `assets/js/translations.js`); ubah hanya nilai `alt` pada `<img>` bila foto diganti.

KODE SAAT INI:
```html
<link rel="icon" type="image/svg+xml" href="../favicon.svg">
<h1 class="h1" data-i18n="ritual.title">Dari langkah pertama di pintu hingga cangkir teh terakhir.</h1>
<img src="../assets/images/10-ritual-drop.webp" alt="Tetesan minyak esensial dari botol amber jatuh ke telapak tangan terapis dalam cahaya redup" data-i18n-alt="img.10.alt" loading="lazy" width="1000" height="667">
```

KODE PENGGANTI:
```html
<link rel="icon" type="image/svg+xml" href="../favicon.svg">
<h1 class="h1" data-i18n="ritual.title">GANTI_DENGAN_HEADING_UTAMA_HALAMAN</h1>
<img src="../assets/images/GANTI_NAMA_FILE_JIKA_PERLU.webp" alt="GANTI_DENGAN_DESKRIPSI_VISUAL_FOTO_YANG_AKURAT" loading="lazy">
```

- **Tidak boleh diubah:** atribut `class`, `data-i18n`, `data-i18n-alt`, `width`, `height`, dan struktur tag. Pastikan tetap hanya ada **satu `<h1>`** per halaman.
- **Langkah pemeriksaan:** inspect elemen di DevTools, pastikan foto muncul, `alt` sesuai isi gambar, dan teks heading terbaca rapi dalam ID maupun EN.

#### F. Breadcrumb Internal — `pages/ritual.html`
- **Lokasi / File aktual:** `pages/ritual.html`
- **Kata kunci pencarian (`Ctrl+F`):** `class="breadcrumb-list"`

KODE SAAT INI:
```html
<ol class="breadcrumb-list">
          <li><a href="../index.html" data-i18n="nav.home">Beranda</a></li>
          <li aria-hidden="true">/</li>
          <li aria-current="page" data-i18n="nav.ritual_full">Pengalaman &amp; Ritual</li>
        </ol>
```

KODE PENGGANTI:
```html
<ol class="breadcrumb-list">
          <li><a href="../index.html" data-i18n="nav.home">Beranda</a></li>
          <li aria-hidden="true">/</li>
          <li aria-current="page" data-i18n="KUNCI_LABEL_HALAMAN">GANTI_LABEL_HALAMAN</li>
        </ol>
```

- **Pemeriksaan:** klik tautan Beranda pada breadcrumb dan pastikan kembali ke `index.html`.

#### G. Structured Data / JSON-LD — `pages/ritual.html`
- **Status:** **TIDAK DIGUNAKAN** pada halaman ini (JSON-LD `DaySpa` hanya dipasang di `index.html` dan `pages/harga.html` agar tidak menduplikasi blok bisnis lokal secara berlebihan).

### Halaman 09. Harga & Add-on (`pages/harga.html`)

#### A. Title Tag — `pages/harga.html`
- **Lokasi / File aktual:** `pages/harga.html`
- **Kata kunci pencarian (`Ctrl+F`):** `<title>`
- **Instruksi posisi pemasangan:** ganti tepat baris `<title>...</title>` di dalam blok `<head>`. Jangan menghapus tag `<meta>` di sekitarnya.

KODE SAAT INI:
```html
<title>Harga, Add-on & Reservasi — FAQ, Lokasi & Kontak | Ritme Spa</title>
```

KODE PENGGANTI:
```html
<title>GANTI_DENGAN_JUDUL_UNIK_HARGA | GANTI_DENGAN_NAMA_BRAND</title>
```

- **Boleh diubah:** teks di antara `<title>` dan `</title>` (juga perbarui kunci `meta.harga.title` di `assets/js/translations.js` agar ikut berganti saat pindah bahasa ID/EN).
- **Tidak boleh diubah:** tag `<title>` dan `</title>`.
- **Langkah pemeriksaan:** buka `pages/harga.html` di browser, lihat teks pada tab browser, lalu klik `ID` dan `EN` untuk memastikan judul sesuai.

#### B. Meta Description — `pages/harga.html`
- **Lokasi / File aktual:** `pages/harga.html`
- **Kata kunci pencarian (`Ctrl+F`):** `name="description"`
- **Instruksi posisi pemasangan:** ganti tepat tag `<meta name="description" ...>` di dalam `<head>`.

KODE SAAT INI:
```html
<meta name="description" content="Daftar harga transparan, tambahan durasi dan add-on, informasi reservasi, pertanyaan umum (FAQ), peta lokasi, dan formulir permintaan jadwal demo.">
```

KODE PENGGANTI:
```html
<meta name="description" content="GANTI_DENGAN_DESKRIPSI_UNIK_HALAMAN_HARGA_MAKS_160_KARAKTER">
```

- **Boleh diubah:** nilai atribut `content` (dan kunci `meta.harga.desc` di `assets/js/translations.js`).
- **Tidak boleh diubah:** atribut `name="description"`.
- **Langkah pemeriksaan:** buka View Source (`Ctrl+U`), pastikan hanya ada satu `name="description"`, deskripsi unik per halaman, dan tidak kosong.

#### C. Canonical URL & Meta Robots — `pages/harga.html`
- **Lokasi / File aktual:** `pages/harga.html`
- **Kata kunci pencarian (`Ctrl+F`):** `rel="canonical"` dan `name="robots"`
- **Instruksi posisi pemasangan:** ganti domain contoh `https://ritmespa.example` dengan domain produksi HTTPS final.

KODE SAAT INI:
```html
<meta name="robots" content="index, follow">
<link rel="canonical" href="https://ritmespa.example/pages/harga.html">
```

KODE PENGGANTI:
```html
<meta name="robots" content="index, follow">
<link rel="canonical" href="https://GANTI_DENGAN_DOMAIN_FINAL/pages/harga.html">
```

- **Boleh diubah:** domain pada `href` (pastikan mengarah ke URL halaman ini sendiri). Jangan mengganti `index, follow` menjadi `noindex` pada website produksi yang ingin diindeks.
- **Langkah pemeriksaan:** cek View Source dan pastikan tidak ada lagi teks `ritmespa.example`.

#### D. Open Graph & Twitter/X Card — `pages/harga.html`
- **Lokasi / File aktual:** `pages/harga.html`
- **Kata kunci pencarian (`Ctrl+F`):** `property="og:type"` dan `name="twitter:card"`
- **Instruksi posisi pemasangan:** ganti seluruh blok Open Graph & Twitter Card di dalam `<head>`.

KODE SAAT INI:
```html
<meta property="og:type" content="website">
<meta property="og:locale" content="id_ID">
<meta property="og:locale:alternate" content="en_US">
<meta property="og:site_name" content="Ritme Spa">
<meta property="og:title" content="Harga, Add-on & Reservasi — FAQ, Lokasi & Kontak | Ritme Spa">
<meta property="og:description" content="Daftar harga transparan, tambahan durasi dan add-on, informasi reservasi, pertanyaan umum (FAQ), peta lokasi, dan formulir permintaan jadwal demo.">
<meta property="og:url" content="https://ritmespa.example/pages/harga.html">
<meta property="og:image" content="https://ritmespa.example/assets/images/01-hero-sanctuary.webp">
<meta name="twitter:card" content="summary_large_image">
<meta name="twitter:title" content="Harga, Add-on & Reservasi — FAQ, Lokasi & Kontak | Ritme Spa">
<meta name="twitter:description" content="Daftar harga transparan, tambahan durasi dan add-on, informasi reservasi, pertanyaan umum (FAQ), peta lokasi, dan formulir permintaan jadwal demo.">
<meta name="twitter:image" content="https://ritmespa.example/assets/images/01-hero-sanctuary.webp">
```

KODE PENGGANTI:
```html
<meta property="og:type" content="website">
<meta property="og:locale" content="id_ID">
<meta property="og:locale:alternate" content="en_US">
<meta property="og:site_name" content="GANTI_DENGAN_NAMA_BRAND">
<meta property="og:title" content="GANTI_DENGAN_JUDUL_UNIK_HARGA | GANTI_DENGAN_NAMA_BRAND">
<meta property="og:description" content="GANTI_DENGAN_DESKRIPSI_UNIK_HALAMAN_HARGA">
<meta property="og:url" content="https://GANTI_DENGAN_DOMAIN_FINAL/pages/harga.html">
<meta property="og:image" content="https://GANTI_DENGAN_DOMAIN_FINAL/assets/images/01-hero-sanctuary.webp">
<meta name="twitter:card" content="summary_large_image">
<meta name="twitter:title" content="GANTI_DENGAN_JUDUL_UNIK_HARGA | GANTI_DENGAN_NAMA_BRAND">
<meta name="twitter:description" content="GANTI_DENGAN_DESKRIPSI_UNIK_HALAMAN_HARGA">
<meta name="twitter:image" content="https://GANTI_DENGAN_DOMAIN_FINAL/assets/images/01-hero-sanctuary.webp">
```

- **Boleh diubah:** seluruh nilai `content` (pastikan `og:image` dan `twitter:image` memakai URL absolut `https://` yang dapat diakses publik).
- **Tidak boleh diubah:** nama `property` (`og:*`) dan `name` (`twitter:*`).
- **Langkah pemeriksaan:** setelah online, uji URL di alat preview sosial (WhatsApp / Facebook Sharing Debugger / OpenGraph checker).

#### E. Favicon, Heading Utama (`H1`), & Contoh Tag Gambar (`alt`) — `pages/harga.html`
- **Lokasi / File aktual:** `pages/harga.html`
- **Kata kunci pencarian (`Ctrl+F`):** `rel="icon"`, `class="h1"`, dan `<img`
- **Instruksi posisi pemasangan:** ganti file `favicon.svg` jika brand berganti; sesuaikan teks di dalam `<h1>` (pertahankan `data-i18n` lalu perbarui pasangannya di `assets/js/translations.js`); ubah hanya nilai `alt` pada `<img>` bila foto diganti.

KODE SAAT INI:
```html
<link rel="icon" type="image/svg+xml" href="../favicon.svg">
<h1 class="h1" data-i18n="harga.title">Daftar tarif transparan, lokasi, dan informasi pemesanan.</h1>

```

KODE PENGGANTI:
```html
<link rel="icon" type="image/svg+xml" href="../favicon.svg">
<h1 class="h1" data-i18n="harga.title">GANTI_DENGAN_HEADING_UTAMA_HALAMAN</h1>
<img src="../assets/images/GANTI_NAMA_FILE_JIKA_PERLU.webp" alt="GANTI_DENGAN_DESKRIPSI_VISUAL_FOTO_YANG_AKURAT" loading="lazy">
```

- **Tidak boleh diubah:** atribut `class`, `data-i18n`, `data-i18n-alt`, `width`, `height`, dan struktur tag. Pastikan tetap hanya ada **satu `<h1>`** per halaman.
- **Langkah pemeriksaan:** inspect elemen di DevTools, pastikan foto muncul, `alt` sesuai isi gambar, dan teks heading terbaca rapi dalam ID maupun EN.

#### F. Breadcrumb Internal — `pages/harga.html`
- **Lokasi / File aktual:** `pages/harga.html`
- **Kata kunci pencarian (`Ctrl+F`):** `class="breadcrumb-list"`

KODE SAAT INI:
```html
<ol class="breadcrumb-list">
          <li><a href="../index.html" data-i18n="nav.home">Beranda</a></li>
          <li aria-hidden="true">/</li>
          <li aria-current="page" data-i18n="nav.pricing_full">Harga &amp; Add-on</li>
        </ol>
```

KODE PENGGANTI:
```html
<ol class="breadcrumb-list">
          <li><a href="../index.html" data-i18n="nav.home">Beranda</a></li>
          <li aria-hidden="true">/</li>
          <li aria-current="page" data-i18n="KUNCI_LABEL_HALAMAN">GANTI_LABEL_HALAMAN</li>
        </ol>
```

- **Pemeriksaan:** klik tautan Beranda pada breadcrumb dan pastikan kembali ke `index.html`.

#### G. Structured Data / JSON-LD (`DaySpa`) — `pages/harga.html`
- **Lokasi / File aktual:** `pages/harga.html`
- **Kata kunci pencarian (`Ctrl+F`):** `application/ld+json`
- **Instruksi posisi pemasangan:** berada di bagian akhir `<head>`. Ganti seluruh data bisnis demo (`url`, `image`, `telephone`, `email`, `priceRange`, `address`, `openingHoursSpecification`) dengan fakta asli pelanggan. **Jangan** menambahkan `aggregateRating` atau ulasan fiktif.

KODE SAAT INI:
```html
<script type="application/ld+json">
{
  "@context": "https://schema.org",
  "@type": "DaySpa",
  "name": "Ritme Spa",
  "description": "Ruang perawatan tubuh, pijat aromaterapi, facial botani, paket pasangan, dan ritual ketenangan di Jakarta Selatan (data demo).",
  "url": "https://ritmespa.example/",
  "image": "https://ritmespa.example/assets/images/01-hero-sanctuary.webp",
  "telephone": "+62-812-3456-7890",
  "email": "reservasi@ritmespa.example",
  "priceRange": "Rp 340.000 - Rp 2.280.000",
  "address": {
    "@type": "PostalAddress",
    "streetAddress": "Jl. Kemang Timur Raya No. 42, Bangka",
    "addressLocality": "Jakarta Selatan",
    "addressRegion": "DKI Jakarta",
    "postalCode": "12730",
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
        "Saturday",
        "Sunday"
      ],
      "opens": "09:00",
      "closes": "21:00"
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
  "@type": "DaySpa",
  "name": "GANTI_DENGAN_NAMA_BRAND",
  "description": "GANTI_DENGAN_DESKRIPSI_SINGKAT_BISNIS",
  "url": "https://GANTI_DENGAN_DOMAIN_FINAL/",
  "image": "https://GANTI_DENGAN_DOMAIN_FINAL/assets/images/01-hero-sanctuary.webp",
  "telephone": "GANTI_DENGAN_NOMOR_TELEPON_INTERNASIONAL",
  "email": "GANTI_DENGAN_EMAIL_BISNIS",
  "priceRange": "GANTI_DENGAN_RENTANG_HARGA_ASLI",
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
      "dayOfWeek": ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday", "Sunday"],
      "opens": "09:00",
      "closes": "21:00"
    }
  ]
}
</script>
```

- **Langkah pemeriksaan:** uji HTML/URL menggunakan **Google Rich Results Test** atau **Schema.org Validator** dan pastikan tidak ada error sintaks JSON.

### Halaman 10. Galeri Spa (`pages/galeri.html`)

#### A. Title Tag — `pages/galeri.html`
- **Lokasi / File aktual:** `pages/galeri.html`
- **Kata kunci pencarian (`Ctrl+F`):** `<title>`
- **Instruksi posisi pemasangan:** ganti tepat baris `<title>...</title>` di dalam blok `<head>`. Jangan menghapus tag `<meta>` di sekitarnya.

KODE SAAT INI:
```html
<title>Galeri Spa — Interior, Ruang Treatment & Detail Suasana | Ritme Spa</title>
```

KODE PENGGANTI:
```html
<title>GANTI_DENGAN_JUDUL_UNIK_GALERI | GANTI_DENGAN_NAMA_BRAND</title>
```

- **Boleh diubah:** teks di antara `<title>` dan `</title>` (juga perbarui kunci `meta.galeri.title` di `assets/js/translations.js` agar ikut berganti saat pindah bahasa ID/EN).
- **Tidak boleh diubah:** tag `<title>` dan `</title>`.
- **Langkah pemeriksaan:** buka `pages/galeri.html` di browser, lihat teks pada tab browser, lalu klik `ID` dan `EN` untuk memastikan judul sesuai.

#### B. Meta Description — `pages/galeri.html`
- **Lokasi / File aktual:** `pages/galeri.html`
- **Kata kunci pencarian (`Ctrl+F`):** `name="description"`
- **Instruksi posisi pemasangan:** ganti tepat tag `<meta name="description" ...>` di dalam `<head>`.

KODE SAAT INI:
```html
<meta name="description" content="Dokumentasi visual ruang perawatan, bak rendam, sauna, minyak aromaterapi, teh herbal, dan detail arsitektur Ritme Spa dengan tampilan lightbox.">
```

KODE PENGGANTI:
```html
<meta name="description" content="GANTI_DENGAN_DESKRIPSI_UNIK_HALAMAN_GALERI_MAKS_160_KARAKTER">
```

- **Boleh diubah:** nilai atribut `content` (dan kunci `meta.galeri.desc` di `assets/js/translations.js`).
- **Tidak boleh diubah:** atribut `name="description"`.
- **Langkah pemeriksaan:** buka View Source (`Ctrl+U`), pastikan hanya ada satu `name="description"`, deskripsi unik per halaman, dan tidak kosong.

#### C. Canonical URL & Meta Robots — `pages/galeri.html`
- **Lokasi / File aktual:** `pages/galeri.html`
- **Kata kunci pencarian (`Ctrl+F`):** `rel="canonical"` dan `name="robots"`
- **Instruksi posisi pemasangan:** ganti domain contoh `https://ritmespa.example` dengan domain produksi HTTPS final.

KODE SAAT INI:
```html
<meta name="robots" content="index, follow">
<link rel="canonical" href="https://ritmespa.example/pages/galeri.html">
```

KODE PENGGANTI:
```html
<meta name="robots" content="index, follow">
<link rel="canonical" href="https://GANTI_DENGAN_DOMAIN_FINAL/pages/galeri.html">
```

- **Boleh diubah:** domain pada `href` (pastikan mengarah ke URL halaman ini sendiri). Jangan mengganti `index, follow` menjadi `noindex` pada website produksi yang ingin diindeks.
- **Langkah pemeriksaan:** cek View Source dan pastikan tidak ada lagi teks `ritmespa.example`.

#### D. Open Graph & Twitter/X Card — `pages/galeri.html`
- **Lokasi / File aktual:** `pages/galeri.html`
- **Kata kunci pencarian (`Ctrl+F`):** `property="og:type"` dan `name="twitter:card"`
- **Instruksi posisi pemasangan:** ganti seluruh blok Open Graph & Twitter Card di dalam `<head>`.

KODE SAAT INI:
```html
<meta property="og:type" content="website">
<meta property="og:locale" content="id_ID">
<meta property="og:locale:alternate" content="en_US">
<meta property="og:site_name" content="Ritme Spa">
<meta property="og:title" content="Galeri Spa — Interior, Ruang Treatment & Detail Suasana | Ritme Spa">
<meta property="og:description" content="Dokumentasi visual ruang perawatan, bak rendam, sauna, minyak aromaterapi, teh herbal, dan detail arsitektur Ritme Spa dengan tampilan lightbox.">
<meta property="og:url" content="https://ritmespa.example/pages/galeri.html">
<meta property="og:image" content="https://ritmespa.example/assets/images/01-hero-sanctuary.webp">
<meta name="twitter:card" content="summary_large_image">
<meta name="twitter:title" content="Galeri Spa — Interior, Ruang Treatment & Detail Suasana | Ritme Spa">
<meta name="twitter:description" content="Dokumentasi visual ruang perawatan, bak rendam, sauna, minyak aromaterapi, teh herbal, dan detail arsitektur Ritme Spa dengan tampilan lightbox.">
<meta name="twitter:image" content="https://ritmespa.example/assets/images/01-hero-sanctuary.webp">
```

KODE PENGGANTI:
```html
<meta property="og:type" content="website">
<meta property="og:locale" content="id_ID">
<meta property="og:locale:alternate" content="en_US">
<meta property="og:site_name" content="GANTI_DENGAN_NAMA_BRAND">
<meta property="og:title" content="GANTI_DENGAN_JUDUL_UNIK_GALERI | GANTI_DENGAN_NAMA_BRAND">
<meta property="og:description" content="GANTI_DENGAN_DESKRIPSI_UNIK_HALAMAN_GALERI">
<meta property="og:url" content="https://GANTI_DENGAN_DOMAIN_FINAL/pages/galeri.html">
<meta property="og:image" content="https://GANTI_DENGAN_DOMAIN_FINAL/assets/images/01-hero-sanctuary.webp">
<meta name="twitter:card" content="summary_large_image">
<meta name="twitter:title" content="GANTI_DENGAN_JUDUL_UNIK_GALERI | GANTI_DENGAN_NAMA_BRAND">
<meta name="twitter:description" content="GANTI_DENGAN_DESKRIPSI_UNIK_HALAMAN_GALERI">
<meta name="twitter:image" content="https://GANTI_DENGAN_DOMAIN_FINAL/assets/images/01-hero-sanctuary.webp">
```

- **Boleh diubah:** seluruh nilai `content` (pastikan `og:image` dan `twitter:image` memakai URL absolut `https://` yang dapat diakses publik).
- **Tidak boleh diubah:** nama `property` (`og:*`) dan `name` (`twitter:*`).
- **Langkah pemeriksaan:** setelah online, uji URL di alat preview sosial (WhatsApp / Facebook Sharing Debugger / OpenGraph checker).

#### E. Favicon, Heading Utama (`H1`), & Contoh Tag Gambar (`alt`) — `pages/galeri.html`
- **Lokasi / File aktual:** `pages/galeri.html`
- **Kata kunci pencarian (`Ctrl+F`):** `rel="icon"`, `class="h1"`, dan `<img`
- **Instruksi posisi pemasangan:** ganti file `favicon.svg` jika brand berganti; sesuaikan teks di dalam `<h1>` (pertahankan `data-i18n` lalu perbarui pasangannya di `assets/js/translations.js`); ubah hanya nilai `alt` pada `<img>` bila foto diganti.

KODE SAAT INI:
```html
<link rel="icon" type="image/svg+xml" href="../favicon.svg">
<h1 class="h1" data-i18n="galeri.title">Kumpulan dokumentasi ruang, tekstur, dan detail perawatan.</h1>
<img src="../assets/images/01-hero-sanctuary.webp" alt="Bak rendam batu alam minimalis berwarna pasir dengan dinding plester bertekstur, tanaman palem, dan tangga handuk kayu" data-i18n-alt="img.01.alt" loading="lazy" width="800" height="600">
```

KODE PENGGANTI:
```html
<link rel="icon" type="image/svg+xml" href="../favicon.svg">
<h1 class="h1" data-i18n="galeri.title">GANTI_DENGAN_HEADING_UTAMA_HALAMAN</h1>
<img src="../assets/images/GANTI_NAMA_FILE_JIKA_PERLU.webp" alt="GANTI_DENGAN_DESKRIPSI_VISUAL_FOTO_YANG_AKURAT" loading="lazy">
```

- **Tidak boleh diubah:** atribut `class`, `data-i18n`, `data-i18n-alt`, `width`, `height`, dan struktur tag. Pastikan tetap hanya ada **satu `<h1>`** per halaman.
- **Langkah pemeriksaan:** inspect elemen di DevTools, pastikan foto muncul, `alt` sesuai isi gambar, dan teks heading terbaca rapi dalam ID maupun EN.

#### F. Breadcrumb Internal — `pages/galeri.html`
- **Lokasi / File aktual:** `pages/galeri.html`
- **Kata kunci pencarian (`Ctrl+F`):** `class="breadcrumb-list"`

KODE SAAT INI:
```html
<ol class="breadcrumb-list">
          <li><a href="../index.html" data-i18n="nav.home">Beranda</a></li>
          <li aria-hidden="true">/</li>
          <li aria-current="page" data-i18n="nav.gallery_full">Galeri Spa</li>
        </ol>
```

KODE PENGGANTI:
```html
<ol class="breadcrumb-list">
          <li><a href="../index.html" data-i18n="nav.home">Beranda</a></li>
          <li aria-hidden="true">/</li>
          <li aria-current="page" data-i18n="KUNCI_LABEL_HALAMAN">GANTI_LABEL_HALAMAN</li>
        </ol>
```

- **Pemeriksaan:** klik tautan Beranda pada breadcrumb dan pastikan kembali ke `index.html`.

#### G. Structured Data / JSON-LD — `pages/galeri.html`
- **Status:** **TIDAK DIGUNAKAN** pada halaman ini (JSON-LD `DaySpa` hanya dipasang di `index.html` dan `pages/harga.html` agar tidak menduplikasi blok bisnis lokal secara berlebihan).


---

## 8. Technical SEO (`sitemap.xml` & `robots.txt`)

- **Status:** `WAJIB DIGANTI / WAJIB DIISI` sebelum domain live.
- **File `sitemap.xml` (cari `ritmespa.example`):** ganti seluruh `https://ritmespa.example` dengan domain final HTTPS pelanggan. Jika menambah/menghapus halaman, sesuaikan blok `<url>`.
- **File `robots.txt` (cari `Sitemap:`):** ganti `Sitemap: https://ritmespa.example/sitemap.xml` menjadi domain final.
- **Google Search Console:** `MEMBUTUHKAN AKUN, AKSES, DATA, ATAU LAYANAN PIHAK KETIGA`. Belum terhubung pada demo ini. Setelah domain aktif, verifikasi properti domain lalu kirim URL `sitemap.xml`.
- **Google Business Profile:** `OPSIONAL / JIKA DIMILIKI PELANGGAN` — tautkan URL website final setelah online.

---

## 9. Analytics & Tracking

- **Status:** `TIDAK DIGUNAKAN / TIDAK TERMASUK DALAM WEBSITE INI`.
- Tidak ada kode Google Analytics 4, GTM, atau Meta Pixel yang dipasang di demo ini. Jika pemilik membutuhkan tracking di masa depan, tambahkan kode resmi langsung dari akun pemilik ke dalam `<head>` tiap halaman HTML dan cantumkan pemberitahuan privasi yang relevan.

---

## 10. Formulir, Fitur & Integrasi

- **Formulir Permintaan Jadwal (`pages/harga.html#reservasi`):** **BELUM AKTIF secara backend (Simulasi Frontend-Only)**. Validasi input dan pembuatan ringkasan berjalan di browser (`assets/js/main.js` fungsi `initReservationForm`), lalu pengguna diarahkan mengirim ringkasan ke WhatsApp. Untuk penyimpanan database atau email otomatis diperlukan layanan pihak ketiga (di luar ruang lingkup paket).
- **Fitur frontend yang aktif penuh:** navigasi multipage 10 halaman, dropdown, drawer mobile, persistent rail, switcher ID/EN, filter kategori, tabs, testimonial slider, FAQ accordion, lightbox 14 foto, Google Maps embed, floating WhatsApp, dan back-to-top.

---

## 11. Keamanan, Privasi & Legal

- Website ini tidak menyimpan password, API key, token privat, maupun database pelanggan.
- Pastikan hosting produksi mengaktifkan **HTTPS/SSL** dan mengarahkan HTTP → HTTPS.
- Apabila pelanggan menambahkan formulir yang mengumpulkan data pribadi ke server atau memasang tracking cookie/analytics, siapkan halaman Kebijakan Privasi & Syarat Ketentuan yang telah diperiksa pemilik bisnis (bukan nasihat hukum).

---

## 12. Performa & Aksesibilitas

- Seluruh 14 foto sudah menggunakan format **WebP** lokal dengan atribut `width`, `height`, dan `loading="lazy"` (kecuali foto hero `01-hero-sanctuary.webp` yang memakai `loading="eager"`).
- Seluruh kontrol mendukung navigasi keyboard, `focus-visible`, `aria-label`, dan `prefers-reduced-motion`.

---

## 13. Domain, Hosting & Publikasi

- Domain `.com` belum termasuk dalam paket; hosting gratis 3 bulan mengikuti ketentuan paket/penyedia.
- Saat domain final siap, lakukan Find & Replace `https://ritmespa.example` → `https://DOMAIN_FINAL` pada **12 file**: seluruh 10 file HTML, `sitemap.xml`, dan `robots.txt` (serta `domainDemo` di `assets/js/translations.js`).

---

## 14. Pemeriksaan & Serah Terima

Gunakan file `CHECKLIST_SEBELUM_PUBLIKASI.md` untuk memverifikasi setiap halaman, fitur interaktif, bahasa ID/EN, responsivitas, dan SEO sebelum website diserahkan atau dipublikasikan.
