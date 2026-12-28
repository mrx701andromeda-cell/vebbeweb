# Panduan Penggantian Website — Awan Teduh Villa (D066)

Panduan ini ditulis khusus untuk struktur aktual `Awan_Teduh_Villa_WEBSITE/` (10 halaman HTML, 14 aset visual, bilingual ID/EN).

## 1. Ringkasan Item yang Wajib Diganti
| Item | Status | Data yang Disiapkan | Lokasi File Aktual | Cara Mengganti | Cara Memeriksa |
|---|---|---|---|---|---|
| Nama Brand & Tagline | WAJIB DIGANTI | Nama resmi & tagline | `index.html`, `pages/*.html`, `assets/js/translations.js` | Cari `Awan Teduh` dan ganti teks ID & EN. | Cek header, judul tab, dan footer di 10 halaman. |
| Nomor WhatsApp (`6281234567890`) | WAJIB DIGANTI | Nomor WA format internasional | `assets/js/main.js` (`WA_NUMBER`) & 10 HTML (`wa.me/6281234567890`) | Ganti semua angka demo dengan nomor aktif. | Klik tombol WhatsApp dan pastikan nomor tujuan benar. |
| Email, Telepon & Alamat Demo | WAJIB DIGANTI | Kontak resmi | 10 HTML (footer & JSON-LD), `assets/js/translations.js` | Perbarui string kontak & teks `footer.address`. | Cek footer serta hasil JSON-LD. |
| Peta Lokasi (`<iframe>`) | WAJIB DIGANTI | Embed Google Maps asli | `pages/lokasi-atraksi.html` | Ganti `src` iframe di dalam `.map-frame`. | Buka halaman Lokasi & Atraksi, pastikan pin tepat. |
| Domain Placeholder | WAJIB DIGANTI | Domain HTTPS final | 10 HTML, `sitemap.xml`, `robots.txt` | Ganti `GANTI_DENGAN_DOMAIN_FINAL`. | Cari teks placeholder; pastikan hasilnya 0. |
| 6 Foto JPG Villa | WAJIB DIGANTI | Foto properti asli (resolusi baik) | `assets/images/at-01` s.d. `at-06.jpg` | Timpa file dengan nama sama atau perbarui path HTML. | Buka Galeri & semua halaman. |
| 8 Denah/Diagram SVG | OPSIONAL / DISESUAIKAN | Denah & jadwal asli | `assets/images/at-07` s.d. `at-14.svg` | Edit/timpa SVG atau ganti file gambar sesuai dimensi. | Periksa `detail-unit.html`, `tentang-villa.html`, `paket-penawaran.html`. |
| Tarif Unit, Paket & Layanan | WAJIB DIGANTI | Tarif resmi & syarat terbaru | `assets/js/translations.js`, `pages/tipe-villa.html`, `pages/detail-unit.html`, `pages/paket-penawaran.html` | Ganti angka demo bertanda `*`. | Cek tabel perbandingan & kartu paket ID/EN. |
| Testimoni Demo | WAJIB DIGANTI | Ulasan asli tamu | `assets/js/translations.js` (`test.*`), `pages/lokasi-atraksi.html` | Ganti kutipan & nama reviewer asli. | Uji slider di halaman Lokasi & Atraksi. |
| Warna & Font Brand | OPSIONAL | Kode HEX & font pilihan | `assets/css/style.css` (`:root`), `<head>` 10 HTML | Ubah variabel `--plum`, `--rose`, `--ink`, `--bg`. | Cek kontras teks tetap terbaca jelas. |
| Kamus Bahasa ID / EN | SUDAH DIKONFIGURASI | Padanan ID & EN terbaru | `assets/js/translations.js` | Edit pasangan nilai di objek `id` dan `en`. | Uji tombol `ID` / `EN` di setiap halaman. |
| Form Pertanyaan Frontend | BUTUH PIHAK KETIGA (jika kirim otomatis) | Endpoint server / Formspree | `pages/lokasi-atraksi.html`, `assets/js/main.js` | Saat ini mengarah ke WhatsApp; hubungkan endpoint bila perlu. | Kirim formulir demo dan lihat ringkasan WA. |
| Analytics / Tracking / Payment / DB | TIDAK DIGUNAKAN | Tidak ada | Tidak ada | Tidak dipasang pada paket ini. | Tidak ada script pelacakan aktif. |

## 2. Daftar 14 Aset Visual Aktual (`assets/images/`)
1. `at-01-hero-pavilion.jpg` (16:9) — Hero Beranda, Tipe Villa, Pengalaman, Galeri, OG image.
2. `at-02-master-suite.jpg` (4:3) — Kamar tidur utama (Beranda, Tipe, Detail, Pengalaman, Galeri).
3. `at-03-infinity-pool.jpg` (4:3) — Kolam infinity senja (Beranda, Tipe, Pengalaman, Galeri).
4. `at-04-living-dining.jpg` (16:9) — Ruang keluarga & makan (Beranda, Tipe, Detail, Galeri).
5. `at-05-spa-bathroom.jpg` (3:4) — Kamar mandi batu (Detail, Fasilitas, Galeri).
6. `at-06-garden-breakfast.jpg` (4:3) — Sarapan teras pagi (Beranda, Pengalaman, Galeri).
7. `at-07-unit-floorplan-1br.svg` — Denah Paviliun Kabut 1BR.
8. `at-08-unit-floorplan-2br.svg` — Denah Paviliun Lembah 2BR.
9. `at-09-unit-floorplan-estate.svg` — Denah Estate Awan 4BR.
10. `at-10-masterplan-site.svg` — Masterplan kontur lahan.
11. `at-11-package-comparison.svg` — Matriks perbandingan paket.
12. `at-12-experience-rhythm.svg` — Diagram ritme harian.
13. `at-13-addon-services.svg` — Jadwal layanan tambahan.
14. `at-14-location-access.svg` — Diagram estimasi jarak akses.

## 3. Pengaturan Bilingual (ID Default / EN)
- Bahasa awal diatur pada `<html lang="id">` dan `DEFAULT_LANG = 'id'` di `assets/js/main.js`.
- Pilihan pengunjung disimpan pada `localStorage` dengan kunci `awan_teduh_lang`.
- Saat mengubah teks di HTML, perbarui pula nilai kunci `data-i18n` yang sama di `assets/js/translations.js` (bagian `id` dan `en`) supaya perubahan tidak tertimpa saat JavaScript dijalankan.

## 4. Technical SEO (`sitemap.xml` & `robots.txt`)
- `sitemap.xml`: ganti semua `https://GANTI_DENGAN_DOMAIN_FINAL` dengan domain final HTTPS.
- `robots.txt`: pastikan baris `Sitemap:` menunjuk ke URL `sitemap.xml` domain final Anda.

## 7A. Panduan Penggantian Kode SEO Aktual (Per Halaman)

Seluruh blok **KODE SAAT INI** di bawah disalin **verbatim** dari 10 file HTML final di dalam ZIP (`110` potongan kode terverifikasi).


---
### Halaman: Beranda Villa (`index.html`)

#### A. Title Tag — Beranda Villa
- **File aktual:** `index.html`
- **Cari dengan Ctrl+F:** `<title>`

KODE SAAT INI:
```html
<title>Awan Teduh Villa — Hunian Privat Tenang di Perbukitan Ubud</title>
```

KODE PENGGANTI:
```html
<title>GANTI_DENGAN_JUDUL_HALAMAN_BERANDA_VILLA_FINAL | GANTI_NAMA_BRAND</title>
```

- **Yang harus diubah:** Ganti teks di antara `<title>` dan `</title>` agar unik dan sesuai isi halaman.
- **Cara memeriksa:** Cek tab browser dan View Source; pastikan hanya ada satu tag `<title>`.

#### B. Meta Description — Beranda Villa
- **File aktual:** `index.html`
- **Cari dengan Ctrl+F:** `name="description"`

KODE SAAT INI:
```html
<meta name="description" content="Villa privat berarsitektur minimalis dengan kolam infinity, taman terasering, dan suasana kabut pagi di perbukitan Ubud. Data demo VEBBEWEB." />
```

KODE PENGGANTI:
```html
<meta name="description" content="GANTI_DENGAN_DESKRIPSI_UNIK_HALAMAN_MAKS_155_KARAKTER" />
```

- **Yang harus diubah:** Ganti nilai atribut `content` saja; pertahankan atribut lain.
- **Cara memeriksa:** Buka View Source dan pastikan deskripsi baru unik, ringkas, dan tidak kosong.

#### C. Canonical URL — Beranda Villa
- **File aktual:** `index.html`
- **Cari dengan Ctrl+F:** `rel="canonical"`

KODE SAAT INI:
```html
<link rel="canonical" href="https://GANTI_DENGAN_DOMAIN_FINAL/" />
```

KODE PENGGANTI:
```html
<link rel="canonical" href="https://DOMAIN_FINAL_ANDA.com/" />
```

- **Yang harus diubah:** Ganti `GANTI_DENGAN_DOMAIN_FINAL` dengan domain HTTPS final Anda.
- **Cara memeriksa:** Pastikan URL canonical menunjuk ke halaman itu sendiri tanpa error.

#### D. Meta Robots — Beranda Villa
- **File aktual:** `index.html`
- **Cari dengan Ctrl+F:** `name="robots"`

KODE SAAT INI:
```html
<meta name="robots" content="index, follow" />
```

KODE PENGGANTI:
```html
<meta name="robots" content="index, follow" />
```

- **Yang harus diubah:** Pertahankan `index, follow` agar halaman dapat diindeks; ubah hanya bila memang tidak ingin diindeks.
- **Cara memeriksa:** Pastikan tidak berubah menjadi `noindex` pada halaman utama.

#### E. Open Graph — Beranda Villa
- **File aktual:** `index.html`
- **Cari dengan Ctrl+F:** `property="og:type"`

KODE SAAT INI:
```html
<meta property="og:type" content="website" />
  <meta property="og:locale" content="id_ID" />
  <meta property="og:title" content="Awan Teduh Villa — Hunian Privat Tenang di Perbukitan Ubud" />
  <meta property="og:description" content="Villa privat berarsitektur minimalis dengan kolam infinity, taman terasering, dan suasana kabut pagi di perbukitan Ubud. Data demo VEBBEWEB." />
  <meta property="og:url" content="https://GANTI_DENGAN_DOMAIN_FINAL/" />
  <meta property="og:image" content="https://GANTI_DENGAN_DOMAIN_FINAL/assets/images/at-01-hero-pavilion.jpg" />
```

KODE PENGGANTI:
```html
<meta property="og:type" content="website" />
<meta property="og:locale" content="id_ID" />
<meta property="og:title" content="GANTI_DENGAN_OG_TITLE_BERANDA_VILLA" />
<meta property="og:description" content="GANTI_DENGAN_OG_DESCRIPTION_UNIK" />
<meta property="og:url" content="https://DOMAIN_FINAL_ANDA.com/" />
<meta property="og:image" content="https://DOMAIN_FINAL_ANDA.com/assets/images/at-01-hero-pavilion.jpg" />
```

- **Yang harus diubah:** Ganti `og:title`, `og:description`, `og:url`, dan `og:image` dengan URL publik HTTPS.
- **Cara memeriksa:** Uji pratinjau tautan di WhatsApp/Facebook debugger setelah website online.

#### F. Twitter/X Card — Beranda Villa
- **File aktual:** `index.html`
- **Cari dengan Ctrl+F:** `name="twitter:card"`

KODE SAAT INI:
```html
<meta name="twitter:card" content="summary_large_image" />
  <meta name="twitter:title" content="Awan Teduh Villa — Hunian Privat Tenang di Perbukitan Ubud" />
  <meta name="twitter:description" content="Villa privat berarsitektur minimalis dengan kolam infinity, taman terasering, dan suasana kabut pagi di perbukitan Ubud. Data demo VEBBEWEB." />
  <meta name="twitter:image" content="https://GANTI_DENGAN_DOMAIN_FINAL/assets/images/at-01-hero-pavilion.jpg" />
```

KODE PENGGANTI:
```html
<meta name="twitter:card" content="summary_large_image" />
<meta name="twitter:title" content="GANTI_DENGAN_TWITTER_TITLE_BERANDA_VILLA" />
<meta name="twitter:description" content="GANTI_DENGAN_TWITTER_DESCRIPTION_UNIK" />
<meta name="twitter:image" content="https://DOMAIN_FINAL_ANDA.com/assets/images/at-01-hero-pavilion.jpg" />
```

- **Yang harus diubah:** Ganti title, description, dan gambar pratinjau menggunakan domain final.
- **Cara memeriksa:** Periksa seluruh tag `twitter:*` di View Source.

#### G. Heading Utama (H1) — Beranda Villa
- **File aktual:** `index.html`
- **Cari dengan Ctrl+F:** `<h1`

KODE SAAT INI:
```html
<h1 class="hero-title" data-i18n="home.h1">Ruang tenang di atas kabut pagi.</h1>
```

KODE PENGGANTI:
```html
<h1 class="hero-title" data-i18n="home.h1">GANTI_DENGAN_JUDUL_H1_FINAL</h1>
```

- **Yang harus diubah:** Ganti teks H1 (dan perbarui juga kunci `data-i18n` terkait di `assets/js/translations.js` agar versi ID/EN selaras).
- **Cara memeriksa:** Pastikan hanya ada satu `<h1>` per halaman dan tampil benar pada mode ID maupun EN.

#### H. Gambar & Alt Text Utama — Beranda Villa
- **File aktual:** `index.html`
- **Cari dengan Ctrl+F:** `assets/images/`

KODE SAAT INI:
```html
<img src="assets/images/at-01-hero-pavilion.jpg" alt="Eksterior Paviliun Kabut saat fajar dengan kolam tanpa batas menghadap lembah berkabut" data-i18n-alt="gal.i01.alt" loading="eager" fetchpriority="high" />
```

KODE PENGGANTI:
```html
<img src="assets/images/at-01-hero-pavilion.jpg" alt="GANTI_DENGAN_DESKRIPSI_ALT_GAMBAR_ASLI" data-i18n-alt="gal.i01.alt" loading="eager" fetchpriority="high" />
```

- **Yang harus diubah:** Ubah nilai `alt` sesuai foto asli; pertahankan atribut `src`, `loading`, dan `data-i18n-alt` (serta perbarui teksnya di `translations.js`).
- **Cara memeriksa:** Periksa gambar tampil utuh dan tidak rusak setelah diedit.

#### I. Structured Data / JSON-LD — Beranda Villa
- **File aktual:** `index.html`
- **Cari dengan Ctrl+F:** `application/ld+json`

KODE SAAT INI:
```html
<script type="application/ld+json">{"@context": "https://schema.org", "@type": "LodgingBusiness", "name": "Awan Teduh Villa", "url": "https://GANTI_DENGAN_DOMAIN_FINAL/", "description": "Villa privat berarsitektur minimalis dengan kolam infinity, taman terasering, dan suasana kabut pagi di perbukitan Ubud. Data demo VEBBEWEB.", "telephone": "+62 812-3456-7890", "email": "reservasi@awanteduhvilla.example", "image": "https://GANTI_DENGAN_DOMAIN_FINAL/assets/images/at-01-hero-pavilion.jpg", "address": {"@type": "PostalAddress", "streetAddress": "Jl. Bukit Tegallalang No. 18", "addressLocality": "Ubud, Gianyar", "addressRegion": "Bali", "postalCode": "80561", "addressCountry": "ID"}}</script>
```

KODE PENGGANTI:
```html
<script type="application/ld+json">{"@context": "https://schema.org", "@type": "LodgingBusiness", "name": "GANTI_NAMA_BRAND", "url": "https://DOMAIN_FINAL_ANDA.com/", "description": "GANTI_DESKRIPSI_BISNIS", "telephone": "+628XXXXXXXXXX", "email": "reservasi@DOMAIN_FINAL_ANDA.com", "image": "https://DOMAIN_FINAL_ANDA.com/assets/images/at-01-hero-pavilion.jpg", "address": {"@type": "PostalAddress", "streetAddress": "GANTI_ALAMAT_JALAN", "addressLocality": "GANTI_KOTA", "addressRegion": "GANTI_PROVINSI", "postalCode": "GANTI_KODE_POS", "addressCountry": "ID"}}</script>
```

- **Yang harus diubah:** Sesuaikan nama bisnis, URL, deskripsi, telepon, email, gambar, dan alamat dengan fakta resmi.
- **Cara memeriksa:** Uji hasil di Google Rich Results Test setelah domain aktif.

#### J. Favicon — Beranda Villa
- **File aktual:** `index.html`
- **Cari dengan Ctrl+F:** `rel="icon"`

KODE SAAT INI:
```html
<link rel="icon" type="image/svg+xml" href="favicon.svg" />
```

KODE PENGGANTI:
```html
<link rel="icon" type="image/svg+xml" href="favicon.svg" />
```

- **Yang harus diubah:** Jika mengganti ikon, timpa file `favicon.svg` di root folder agar semua halaman langsung ikut berubah.
- **Cara memeriksa:** Refresh browser (Ctrl+F5) dan cek ikon pada tab.

#### K. Tautan Brand / Internal Link — Beranda Villa
- **File aktual:** `index.html`
- **Cari dengan Ctrl+F:** `class="brand"`

KODE SAAT INI:
```html
<a class="brand" href="index.html">
```

KODE PENGGANTI:
```html
<a class="brand" href="index.html">
```

- **Yang harus diubah:** Pertahankan tautan relatif (`index.html` atau `../index.html`) agar website tetap berjalan meski dipindahkan ke folder/komputer lain.
- **Cara memeriksa:** Klik logo header dan pastikan kembali ke halaman Beranda.


---
### Halaman: Tentang Villa (`pages/tentang-villa.html`)

#### A. Title Tag — Tentang Villa
- **File aktual:** `pages/tentang-villa.html`
- **Cari dengan Ctrl+F:** `<title>`

KODE SAAT INI:
```html
<title>Tentang Villa — Filosofi &amp; Cerita | Awan Teduh Villa</title>
```

KODE PENGGANTI:
```html
<title>GANTI_DENGAN_JUDUL_HALAMAN_TENTANG_VILLA_FINAL | GANTI_NAMA_BRAND</title>
```

- **Yang harus diubah:** Ganti teks di antara `<title>` dan `</title>` agar unik dan sesuai isi halaman.
- **Cara memeriksa:** Cek tab browser dan View Source; pastikan hanya ada satu tag `<title>`.

#### B. Meta Description — Tentang Villa
- **File aktual:** `pages/tentang-villa.html`
- **Cari dengan Ctrl+F:** `name="description"`

KODE SAAT INI:
```html
<meta name="description" content="Kenali konsep ruang, material lokal, prinsip privasi, serta kisah berdirinya Awan Teduh Villa di dataran tinggi Ubud." />
```

KODE PENGGANTI:
```html
<meta name="description" content="GANTI_DENGAN_DESKRIPSI_UNIK_HALAMAN_MAKS_155_KARAKTER" />
```

- **Yang harus diubah:** Ganti nilai atribut `content` saja; pertahankan atribut lain.
- **Cara memeriksa:** Buka View Source dan pastikan deskripsi baru unik, ringkas, dan tidak kosong.

#### C. Canonical URL — Tentang Villa
- **File aktual:** `pages/tentang-villa.html`
- **Cari dengan Ctrl+F:** `rel="canonical"`

KODE SAAT INI:
```html
<link rel="canonical" href="https://GANTI_DENGAN_DOMAIN_FINAL/pages/tentang-villa.html" />
```

KODE PENGGANTI:
```html
<link rel="canonical" href="https://DOMAIN_FINAL_ANDA.com/pages/tentang-villa.html" />
```

- **Yang harus diubah:** Ganti `GANTI_DENGAN_DOMAIN_FINAL` dengan domain HTTPS final Anda.
- **Cara memeriksa:** Pastikan URL canonical menunjuk ke halaman itu sendiri tanpa error.

#### D. Meta Robots — Tentang Villa
- **File aktual:** `pages/tentang-villa.html`
- **Cari dengan Ctrl+F:** `name="robots"`

KODE SAAT INI:
```html
<meta name="robots" content="index, follow" />
```

KODE PENGGANTI:
```html
<meta name="robots" content="index, follow" />
```

- **Yang harus diubah:** Pertahankan `index, follow` agar halaman dapat diindeks; ubah hanya bila memang tidak ingin diindeks.
- **Cara memeriksa:** Pastikan tidak berubah menjadi `noindex` pada halaman utama.

#### E. Open Graph — Tentang Villa
- **File aktual:** `pages/tentang-villa.html`
- **Cari dengan Ctrl+F:** `property="og:type"`

KODE SAAT INI:
```html
<meta property="og:type" content="website" />
  <meta property="og:locale" content="id_ID" />
  <meta property="og:title" content="Tentang Villa — Filosofi &amp; Cerita | Awan Teduh Villa" />
  <meta property="og:description" content="Kenali konsep ruang, material lokal, prinsip privasi, serta kisah berdirinya Awan Teduh Villa di dataran tinggi Ubud." />
  <meta property="og:url" content="https://GANTI_DENGAN_DOMAIN_FINAL/pages/tentang-villa.html" />
  <meta property="og:image" content="https://GANTI_DENGAN_DOMAIN_FINAL/assets/images/at-01-hero-pavilion.jpg" />
```

KODE PENGGANTI:
```html
<meta property="og:type" content="website" />
<meta property="og:locale" content="id_ID" />
<meta property="og:title" content="GANTI_DENGAN_OG_TITLE_TENTANG_VILLA" />
<meta property="og:description" content="GANTI_DENGAN_OG_DESCRIPTION_UNIK" />
<meta property="og:url" content="https://DOMAIN_FINAL_ANDA.com/pages/tentang-villa.html" />
<meta property="og:image" content="https://DOMAIN_FINAL_ANDA.com/assets/images/at-01-hero-pavilion.jpg" />
```

- **Yang harus diubah:** Ganti `og:title`, `og:description`, `og:url`, dan `og:image` dengan URL publik HTTPS.
- **Cara memeriksa:** Uji pratinjau tautan di WhatsApp/Facebook debugger setelah website online.

#### F. Twitter/X Card — Tentang Villa
- **File aktual:** `pages/tentang-villa.html`
- **Cari dengan Ctrl+F:** `name="twitter:card"`

KODE SAAT INI:
```html
<meta name="twitter:card" content="summary_large_image" />
  <meta name="twitter:title" content="Tentang Villa — Filosofi &amp; Cerita | Awan Teduh Villa" />
  <meta name="twitter:description" content="Kenali konsep ruang, material lokal, prinsip privasi, serta kisah berdirinya Awan Teduh Villa di dataran tinggi Ubud." />
  <meta name="twitter:image" content="https://GANTI_DENGAN_DOMAIN_FINAL/assets/images/at-01-hero-pavilion.jpg" />
```

KODE PENGGANTI:
```html
<meta name="twitter:card" content="summary_large_image" />
<meta name="twitter:title" content="GANTI_DENGAN_TWITTER_TITLE_TENTANG_VILLA" />
<meta name="twitter:description" content="GANTI_DENGAN_TWITTER_DESCRIPTION_UNIK" />
<meta name="twitter:image" content="https://DOMAIN_FINAL_ANDA.com/assets/images/at-01-hero-pavilion.jpg" />
```

- **Yang harus diubah:** Ganti title, description, dan gambar pratinjau menggunakan domain final.
- **Cara memeriksa:** Periksa seluruh tag `twitter:*` di View Source.

#### G. Heading Utama (H1) — Tentang Villa
- **File aktual:** `pages/tentang-villa.html`
- **Cari dengan Ctrl+F:** `<h1`

KODE SAAT INI:
```html
<h1 class="page-title" data-i18n="about.title">Sunyi yang dirancang dengan presisi.</h1>
```

KODE PENGGANTI:
```html
<h1 class="page-title" data-i18n="about.title">GANTI_DENGAN_JUDUL_H1_FINAL</h1>
```

- **Yang harus diubah:** Ganti teks H1 (dan perbarui juga kunci `data-i18n` terkait di `assets/js/translations.js` agar versi ID/EN selaras).
- **Cara memeriksa:** Pastikan hanya ada satu `<h1>` per halaman dan tampil benar pada mode ID maupun EN.

#### H. Gambar & Alt Text Utama — Tentang Villa
- **File aktual:** `pages/tentang-villa.html`
- **Cari dengan Ctrl+F:** `assets/images/`

KODE SAAT INI:
```html
<img src="../assets/images/at-10-masterplan-site.svg" alt="Diagram tata letak empat paviliun villa mengikuti kontur bukit" data-i18n-alt="gal.i10.alt" loading="lazy" />
```

KODE PENGGANTI:
```html
<img src="../assets/images/at-10-masterplan-site.svg" alt="GANTI_DENGAN_DESKRIPSI_ALT_GAMBAR_ASLI" data-i18n-alt="gal.i10.alt" loading="lazy" />
```

- **Yang harus diubah:** Ubah nilai `alt` sesuai foto asli; pertahankan atribut `src`, `loading`, dan `data-i18n-alt` (serta perbarui teksnya di `translations.js`).
- **Cara memeriksa:** Periksa gambar tampil utuh dan tidak rusak setelah diedit.

#### I. Structured Data / JSON-LD — Tentang Villa
- **File aktual:** `pages/tentang-villa.html`
- **Cari dengan Ctrl+F:** `application/ld+json`

KODE SAAT INI:
```html
<script type="application/ld+json">{"@context": "https://schema.org", "@type": "LodgingBusiness", "name": "Awan Teduh Villa", "url": "https://GANTI_DENGAN_DOMAIN_FINAL/pages/tentang-villa.html", "description": "Kenali konsep ruang, material lokal, prinsip privasi, serta kisah berdirinya Awan Teduh Villa di dataran tinggi Ubud.", "telephone": "+62 812-3456-7890", "email": "reservasi@awanteduhvilla.example", "image": "https://GANTI_DENGAN_DOMAIN_FINAL/assets/images/at-01-hero-pavilion.jpg", "address": {"@type": "PostalAddress", "streetAddress": "Jl. Bukit Tegallalang No. 18", "addressLocality": "Ubud, Gianyar", "addressRegion": "Bali", "postalCode": "80561", "addressCountry": "ID"}}</script>
```

KODE PENGGANTI:
```html
<script type="application/ld+json">{"@context": "https://schema.org", "@type": "LodgingBusiness", "name": "GANTI_NAMA_BRAND", "url": "https://DOMAIN_FINAL_ANDA.com/", "description": "GANTI_DESKRIPSI_BISNIS", "telephone": "+628XXXXXXXXXX", "email": "reservasi@DOMAIN_FINAL_ANDA.com", "image": "https://DOMAIN_FINAL_ANDA.com/assets/images/at-01-hero-pavilion.jpg", "address": {"@type": "PostalAddress", "streetAddress": "GANTI_ALAMAT_JALAN", "addressLocality": "GANTI_KOTA", "addressRegion": "GANTI_PROVINSI", "postalCode": "GANTI_KODE_POS", "addressCountry": "ID"}}</script>
```

- **Yang harus diubah:** Sesuaikan nama bisnis, URL, deskripsi, telepon, email, gambar, dan alamat dengan fakta resmi.
- **Cara memeriksa:** Uji hasil di Google Rich Results Test setelah domain aktif.

#### J. Favicon — Tentang Villa
- **File aktual:** `pages/tentang-villa.html`
- **Cari dengan Ctrl+F:** `rel="icon"`

KODE SAAT INI:
```html
<link rel="icon" type="image/svg+xml" href="../favicon.svg" />
```

KODE PENGGANTI:
```html
<link rel="icon" type="image/svg+xml" href="../favicon.svg" />
```

- **Yang harus diubah:** Jika mengganti ikon, timpa file `favicon.svg` di root folder agar semua halaman langsung ikut berubah.
- **Cara memeriksa:** Refresh browser (Ctrl+F5) dan cek ikon pada tab.

#### K. Tautan Brand / Internal Link — Tentang Villa
- **File aktual:** `pages/tentang-villa.html`
- **Cari dengan Ctrl+F:** `class="brand"`

KODE SAAT INI:
```html
<a class="brand" href="../index.html">
```

KODE PENGGANTI:
```html
<a class="brand" href="../index.html">
```

- **Yang harus diubah:** Pertahankan tautan relatif (`index.html` atau `../index.html`) agar website tetap berjalan meski dipindahkan ke folder/komputer lain.
- **Cara memeriksa:** Klik logo header dan pastikan kembali ke halaman Beranda.


---
### Halaman: Tipe Villa & Unit (`pages/tipe-villa.html`)

#### A. Title Tag — Tipe Villa & Unit
- **File aktual:** `pages/tipe-villa.html`
- **Cari dengan Ctrl+F:** `<title>`

KODE SAAT INI:
```html
<title>Tipe Villa &amp; Unit — Pilihan Paviliun Privat | Awan Teduh Villa</title>
```

KODE PENGGANTI:
```html
<title>GANTI_DENGAN_JUDUL_HALAMAN_TIPE_VILLA_&_UNIT_FINAL | GANTI_NAMA_BRAND</title>
```

- **Yang harus diubah:** Ganti teks di antara `<title>` dan `</title>` agar unik dan sesuai isi halaman.
- **Cara memeriksa:** Cek tab browser dan View Source; pastikan hanya ada satu tag `<title>`.

#### B. Meta Description — Tipe Villa & Unit
- **File aktual:** `pages/tipe-villa.html`
- **Cari dengan Ctrl+F:** `name="description"`

KODE SAAT INI:
```html
<meta name="description" content="Pilihan 4 tipe villa privat mulai dari 1 hingga 4 kamar tidur lengkap dengan kolam pribadi, kapasitas tamu, dan ringkasan fasilitas." />
```

KODE PENGGANTI:
```html
<meta name="description" content="GANTI_DENGAN_DESKRIPSI_UNIK_HALAMAN_MAKS_155_KARAKTER" />
```

- **Yang harus diubah:** Ganti nilai atribut `content` saja; pertahankan atribut lain.
- **Cara memeriksa:** Buka View Source dan pastikan deskripsi baru unik, ringkas, dan tidak kosong.

#### C. Canonical URL — Tipe Villa & Unit
- **File aktual:** `pages/tipe-villa.html`
- **Cari dengan Ctrl+F:** `rel="canonical"`

KODE SAAT INI:
```html
<link rel="canonical" href="https://GANTI_DENGAN_DOMAIN_FINAL/pages/tipe-villa.html" />
```

KODE PENGGANTI:
```html
<link rel="canonical" href="https://DOMAIN_FINAL_ANDA.com/pages/tipe-villa.html" />
```

- **Yang harus diubah:** Ganti `GANTI_DENGAN_DOMAIN_FINAL` dengan domain HTTPS final Anda.
- **Cara memeriksa:** Pastikan URL canonical menunjuk ke halaman itu sendiri tanpa error.

#### D. Meta Robots — Tipe Villa & Unit
- **File aktual:** `pages/tipe-villa.html`
- **Cari dengan Ctrl+F:** `name="robots"`

KODE SAAT INI:
```html
<meta name="robots" content="index, follow" />
```

KODE PENGGANTI:
```html
<meta name="robots" content="index, follow" />
```

- **Yang harus diubah:** Pertahankan `index, follow` agar halaman dapat diindeks; ubah hanya bila memang tidak ingin diindeks.
- **Cara memeriksa:** Pastikan tidak berubah menjadi `noindex` pada halaman utama.

#### E. Open Graph — Tipe Villa & Unit
- **File aktual:** `pages/tipe-villa.html`
- **Cari dengan Ctrl+F:** `property="og:type"`

KODE SAAT INI:
```html
<meta property="og:type" content="website" />
  <meta property="og:locale" content="id_ID" />
  <meta property="og:title" content="Tipe Villa &amp; Unit — Pilihan Paviliun Privat | Awan Teduh Villa" />
  <meta property="og:description" content="Pilihan 4 tipe villa privat mulai dari 1 hingga 4 kamar tidur lengkap dengan kolam pribadi, kapasitas tamu, dan ringkasan fasilitas." />
  <meta property="og:url" content="https://GANTI_DENGAN_DOMAIN_FINAL/pages/tipe-villa.html" />
  <meta property="og:image" content="https://GANTI_DENGAN_DOMAIN_FINAL/assets/images/at-01-hero-pavilion.jpg" />
```

KODE PENGGANTI:
```html
<meta property="og:type" content="website" />
<meta property="og:locale" content="id_ID" />
<meta property="og:title" content="GANTI_DENGAN_OG_TITLE_TIPE_VILLA_&_UNIT" />
<meta property="og:description" content="GANTI_DENGAN_OG_DESCRIPTION_UNIK" />
<meta property="og:url" content="https://DOMAIN_FINAL_ANDA.com/pages/tipe-villa.html" />
<meta property="og:image" content="https://DOMAIN_FINAL_ANDA.com/assets/images/at-01-hero-pavilion.jpg" />
```

- **Yang harus diubah:** Ganti `og:title`, `og:description`, `og:url`, dan `og:image` dengan URL publik HTTPS.
- **Cara memeriksa:** Uji pratinjau tautan di WhatsApp/Facebook debugger setelah website online.

#### F. Twitter/X Card — Tipe Villa & Unit
- **File aktual:** `pages/tipe-villa.html`
- **Cari dengan Ctrl+F:** `name="twitter:card"`

KODE SAAT INI:
```html
<meta name="twitter:card" content="summary_large_image" />
  <meta name="twitter:title" content="Tipe Villa &amp; Unit — Pilihan Paviliun Privat | Awan Teduh Villa" />
  <meta name="twitter:description" content="Pilihan 4 tipe villa privat mulai dari 1 hingga 4 kamar tidur lengkap dengan kolam pribadi, kapasitas tamu, dan ringkasan fasilitas." />
  <meta name="twitter:image" content="https://GANTI_DENGAN_DOMAIN_FINAL/assets/images/at-01-hero-pavilion.jpg" />
```

KODE PENGGANTI:
```html
<meta name="twitter:card" content="summary_large_image" />
<meta name="twitter:title" content="GANTI_DENGAN_TWITTER_TITLE_TIPE_VILLA_&_UNIT" />
<meta name="twitter:description" content="GANTI_DENGAN_TWITTER_DESCRIPTION_UNIK" />
<meta name="twitter:image" content="https://DOMAIN_FINAL_ANDA.com/assets/images/at-01-hero-pavilion.jpg" />
```

- **Yang harus diubah:** Ganti title, description, dan gambar pratinjau menggunakan domain final.
- **Cara memeriksa:** Periksa seluruh tag `twitter:*` di View Source.

#### G. Heading Utama (H1) — Tipe Villa & Unit
- **File aktual:** `pages/tipe-villa.html`
- **Cari dengan Ctrl+F:** `<h1`

KODE SAAT INI:
```html
<h1 class="page-title" data-i18n="units.title">Empat skala ruang untuk setiap jeda.</h1>
```

KODE PENGGANTI:
```html
<h1 class="page-title" data-i18n="units.title">GANTI_DENGAN_JUDUL_H1_FINAL</h1>
```

- **Yang harus diubah:** Ganti teks H1 (dan perbarui juga kunci `data-i18n` terkait di `assets/js/translations.js` agar versi ID/EN selaras).
- **Cara memeriksa:** Pastikan hanya ada satu `<h1>` per halaman dan tampil benar pada mode ID maupun EN.

#### H. Gambar & Alt Text Utama — Tipe Villa & Unit
- **File aktual:** `pages/tipe-villa.html`
- **Cari dengan Ctrl+F:** `assets/images/`

KODE SAAT INI:
```html
<img src="../assets/images/at-02-master-suite.jpg" alt="Kamar tidur utama Awan Teduh Villa dengan tempat tidur kayu walnut dan tirai linen" data-i18n-alt="gal.i02.alt" loading="lazy" />
```

KODE PENGGANTI:
```html
<img src="../assets/images/at-02-master-suite.jpg" alt="GANTI_DENGAN_DESKRIPSI_ALT_GAMBAR_ASLI" data-i18n-alt="gal.i02.alt" loading="lazy" />
```

- **Yang harus diubah:** Ubah nilai `alt` sesuai foto asli; pertahankan atribut `src`, `loading`, dan `data-i18n-alt` (serta perbarui teksnya di `translations.js`).
- **Cara memeriksa:** Periksa gambar tampil utuh dan tidak rusak setelah diedit.

#### I. Structured Data / JSON-LD — Tipe Villa & Unit
- **File aktual:** `pages/tipe-villa.html`
- **Cari dengan Ctrl+F:** `application/ld+json`

KODE SAAT INI:
```html
<script type="application/ld+json">{"@context": "https://schema.org", "@type": "LodgingBusiness", "name": "Awan Teduh Villa", "url": "https://GANTI_DENGAN_DOMAIN_FINAL/pages/tipe-villa.html", "description": "Pilihan 4 tipe villa privat mulai dari 1 hingga 4 kamar tidur lengkap dengan kolam pribadi, kapasitas tamu, dan ringkasan fasilitas.", "telephone": "+62 812-3456-7890", "email": "reservasi@awanteduhvilla.example", "image": "https://GANTI_DENGAN_DOMAIN_FINAL/assets/images/at-01-hero-pavilion.jpg", "address": {"@type": "PostalAddress", "streetAddress": "Jl. Bukit Tegallalang No. 18", "addressLocality": "Ubud, Gianyar", "addressRegion": "Bali", "postalCode": "80561", "addressCountry": "ID"}}</script>
```

KODE PENGGANTI:
```html
<script type="application/ld+json">{"@context": "https://schema.org", "@type": "LodgingBusiness", "name": "GANTI_NAMA_BRAND", "url": "https://DOMAIN_FINAL_ANDA.com/", "description": "GANTI_DESKRIPSI_BISNIS", "telephone": "+628XXXXXXXXXX", "email": "reservasi@DOMAIN_FINAL_ANDA.com", "image": "https://DOMAIN_FINAL_ANDA.com/assets/images/at-01-hero-pavilion.jpg", "address": {"@type": "PostalAddress", "streetAddress": "GANTI_ALAMAT_JALAN", "addressLocality": "GANTI_KOTA", "addressRegion": "GANTI_PROVINSI", "postalCode": "GANTI_KODE_POS", "addressCountry": "ID"}}</script>
```

- **Yang harus diubah:** Sesuaikan nama bisnis, URL, deskripsi, telepon, email, gambar, dan alamat dengan fakta resmi.
- **Cara memeriksa:** Uji hasil di Google Rich Results Test setelah domain aktif.

#### J. Favicon — Tipe Villa & Unit
- **File aktual:** `pages/tipe-villa.html`
- **Cari dengan Ctrl+F:** `rel="icon"`

KODE SAAT INI:
```html
<link rel="icon" type="image/svg+xml" href="../favicon.svg" />
```

KODE PENGGANTI:
```html
<link rel="icon" type="image/svg+xml" href="../favicon.svg" />
```

- **Yang harus diubah:** Jika mengganti ikon, timpa file `favicon.svg` di root folder agar semua halaman langsung ikut berubah.
- **Cara memeriksa:** Refresh browser (Ctrl+F5) dan cek ikon pada tab.

#### K. Tautan Brand / Internal Link — Tipe Villa & Unit
- **File aktual:** `pages/tipe-villa.html`
- **Cari dengan Ctrl+F:** `class="brand"`

KODE SAAT INI:
```html
<a class="brand" href="../index.html">
```

KODE PENGGANTI:
```html
<a class="brand" href="../index.html">
```

- **Yang harus diubah:** Pertahankan tautan relatif (`index.html` atau `../index.html`) agar website tetap berjalan meski dipindahkan ke folder/komputer lain.
- **Cara memeriksa:** Klik logo header dan pastikan kembali ke halaman Beranda.


---
### Halaman: Detail Unit Villa (`pages/detail-unit.html`)

#### A. Title Tag — Detail Unit Villa
- **File aktual:** `pages/detail-unit.html`
- **Cari dengan Ctrl+F:** `<title>`

KODE SAAT INI:
```html
<title>Detail Unit Villa — Denah &amp; Fasilitas Privat | Awan Teduh Villa</title>
```

KODE PENGGANTI:
```html
<title>GANTI_DENGAN_JUDUL_HALAMAN_DETAIL_UNIT_VILLA_FINAL | GANTI_NAMA_BRAND</title>
```

- **Yang harus diubah:** Ganti teks di antara `<title>` dan `</title>` agar unik dan sesuai isi halaman.
- **Cara memeriksa:** Cek tab browser dan View Source; pastikan hanya ada satu tag `<title>`.

#### B. Meta Description — Detail Unit Villa
- **File aktual:** `pages/detail-unit.html`
- **Cari dengan Ctrl+F:** `name="description"`

KODE SAAT INI:
```html
<meta name="description" content="Rincian tata ruang, kamar tidur, kamar mandi batu alam, kolam renang pribadi, dapur, dan tarif demo indikatif per tipe unit." />
```

KODE PENGGANTI:
```html
<meta name="description" content="GANTI_DENGAN_DESKRIPSI_UNIK_HALAMAN_MAKS_155_KARAKTER" />
```

- **Yang harus diubah:** Ganti nilai atribut `content` saja; pertahankan atribut lain.
- **Cara memeriksa:** Buka View Source dan pastikan deskripsi baru unik, ringkas, dan tidak kosong.

#### C. Canonical URL — Detail Unit Villa
- **File aktual:** `pages/detail-unit.html`
- **Cari dengan Ctrl+F:** `rel="canonical"`

KODE SAAT INI:
```html
<link rel="canonical" href="https://GANTI_DENGAN_DOMAIN_FINAL/pages/detail-unit.html" />
```

KODE PENGGANTI:
```html
<link rel="canonical" href="https://DOMAIN_FINAL_ANDA.com/pages/detail-unit.html" />
```

- **Yang harus diubah:** Ganti `GANTI_DENGAN_DOMAIN_FINAL` dengan domain HTTPS final Anda.
- **Cara memeriksa:** Pastikan URL canonical menunjuk ke halaman itu sendiri tanpa error.

#### D. Meta Robots — Detail Unit Villa
- **File aktual:** `pages/detail-unit.html`
- **Cari dengan Ctrl+F:** `name="robots"`

KODE SAAT INI:
```html
<meta name="robots" content="index, follow" />
```

KODE PENGGANTI:
```html
<meta name="robots" content="index, follow" />
```

- **Yang harus diubah:** Pertahankan `index, follow` agar halaman dapat diindeks; ubah hanya bila memang tidak ingin diindeks.
- **Cara memeriksa:** Pastikan tidak berubah menjadi `noindex` pada halaman utama.

#### E. Open Graph — Detail Unit Villa
- **File aktual:** `pages/detail-unit.html`
- **Cari dengan Ctrl+F:** `property="og:type"`

KODE SAAT INI:
```html
<meta property="og:type" content="website" />
  <meta property="og:locale" content="id_ID" />
  <meta property="og:title" content="Detail Unit Villa — Denah &amp; Fasilitas Privat | Awan Teduh Villa" />
  <meta property="og:description" content="Rincian tata ruang, kamar tidur, kamar mandi batu alam, kolam renang pribadi, dapur, dan tarif demo indikatif per tipe unit." />
  <meta property="og:url" content="https://GANTI_DENGAN_DOMAIN_FINAL/pages/detail-unit.html" />
  <meta property="og:image" content="https://GANTI_DENGAN_DOMAIN_FINAL/assets/images/at-01-hero-pavilion.jpg" />
```

KODE PENGGANTI:
```html
<meta property="og:type" content="website" />
<meta property="og:locale" content="id_ID" />
<meta property="og:title" content="GANTI_DENGAN_OG_TITLE_DETAIL_UNIT_VILLA" />
<meta property="og:description" content="GANTI_DENGAN_OG_DESCRIPTION_UNIK" />
<meta property="og:url" content="https://DOMAIN_FINAL_ANDA.com/pages/detail-unit.html" />
<meta property="og:image" content="https://DOMAIN_FINAL_ANDA.com/assets/images/at-01-hero-pavilion.jpg" />
```

- **Yang harus diubah:** Ganti `og:title`, `og:description`, `og:url`, dan `og:image` dengan URL publik HTTPS.
- **Cara memeriksa:** Uji pratinjau tautan di WhatsApp/Facebook debugger setelah website online.

#### F. Twitter/X Card — Detail Unit Villa
- **File aktual:** `pages/detail-unit.html`
- **Cari dengan Ctrl+F:** `name="twitter:card"`

KODE SAAT INI:
```html
<meta name="twitter:card" content="summary_large_image" />
  <meta name="twitter:title" content="Detail Unit Villa — Denah &amp; Fasilitas Privat | Awan Teduh Villa" />
  <meta name="twitter:description" content="Rincian tata ruang, kamar tidur, kamar mandi batu alam, kolam renang pribadi, dapur, dan tarif demo indikatif per tipe unit." />
  <meta name="twitter:image" content="https://GANTI_DENGAN_DOMAIN_FINAL/assets/images/at-01-hero-pavilion.jpg" />
```

KODE PENGGANTI:
```html
<meta name="twitter:card" content="summary_large_image" />
<meta name="twitter:title" content="GANTI_DENGAN_TWITTER_TITLE_DETAIL_UNIT_VILLA" />
<meta name="twitter:description" content="GANTI_DENGAN_TWITTER_DESCRIPTION_UNIK" />
<meta name="twitter:image" content="https://DOMAIN_FINAL_ANDA.com/assets/images/at-01-hero-pavilion.jpg" />
```

- **Yang harus diubah:** Ganti title, description, dan gambar pratinjau menggunakan domain final.
- **Cara memeriksa:** Periksa seluruh tag `twitter:*` di View Source.

#### G. Heading Utama (H1) — Detail Unit Villa
- **File aktual:** `pages/detail-unit.html`
- **Cari dengan Ctrl+F:** `<h1`

KODE SAAT INI:
```html
<h1 class="page-title" data-i18n="detail.title">Denah, material, dan fasilitas privat.</h1>
```

KODE PENGGANTI:
```html
<h1 class="page-title" data-i18n="detail.title">GANTI_DENGAN_JUDUL_H1_FINAL</h1>
```

- **Yang harus diubah:** Ganti teks H1 (dan perbarui juga kunci `data-i18n` terkait di `assets/js/translations.js` agar versi ID/EN selaras).
- **Cara memeriksa:** Pastikan hanya ada satu `<h1>` per halaman dan tampil benar pada mode ID maupun EN.

#### H. Gambar & Alt Text Utama — Detail Unit Villa
- **File aktual:** `pages/detail-unit.html`
- **Cari dengan Ctrl+F:** `assets/images/`

KODE SAAT INI:
```html
<img src="../assets/images/at-07-unit-floorplan-1br.svg" alt="Ilustrasi denah arsitektural unit 1 kamar tidur Paviliun Kabut" data-i18n-alt="gal.i07.alt" />
```

KODE PENGGANTI:
```html
<img src="../assets/images/at-07-unit-floorplan-1br.svg" alt="GANTI_DENGAN_DESKRIPSI_ALT_GAMBAR_ASLI" data-i18n-alt="gal.i07.alt" />
```

- **Yang harus diubah:** Ubah nilai `alt` sesuai foto asli; pertahankan atribut `src`, `loading`, dan `data-i18n-alt` (serta perbarui teksnya di `translations.js`).
- **Cara memeriksa:** Periksa gambar tampil utuh dan tidak rusak setelah diedit.

#### I. Structured Data / JSON-LD — Detail Unit Villa
- **File aktual:** `pages/detail-unit.html`
- **Cari dengan Ctrl+F:** `application/ld+json`

KODE SAAT INI:
```html
<script type="application/ld+json">{"@context": "https://schema.org", "@type": "LodgingBusiness", "name": "Awan Teduh Villa", "url": "https://GANTI_DENGAN_DOMAIN_FINAL/pages/detail-unit.html", "description": "Rincian tata ruang, kamar tidur, kamar mandi batu alam, kolam renang pribadi, dapur, dan tarif demo indikatif per tipe unit.", "telephone": "+62 812-3456-7890", "email": "reservasi@awanteduhvilla.example", "image": "https://GANTI_DENGAN_DOMAIN_FINAL/assets/images/at-01-hero-pavilion.jpg", "address": {"@type": "PostalAddress", "streetAddress": "Jl. Bukit Tegallalang No. 18", "addressLocality": "Ubud, Gianyar", "addressRegion": "Bali", "postalCode": "80561", "addressCountry": "ID"}}</script>
```

KODE PENGGANTI:
```html
<script type="application/ld+json">{"@context": "https://schema.org", "@type": "LodgingBusiness", "name": "GANTI_NAMA_BRAND", "url": "https://DOMAIN_FINAL_ANDA.com/", "description": "GANTI_DESKRIPSI_BISNIS", "telephone": "+628XXXXXXXXXX", "email": "reservasi@DOMAIN_FINAL_ANDA.com", "image": "https://DOMAIN_FINAL_ANDA.com/assets/images/at-01-hero-pavilion.jpg", "address": {"@type": "PostalAddress", "streetAddress": "GANTI_ALAMAT_JALAN", "addressLocality": "GANTI_KOTA", "addressRegion": "GANTI_PROVINSI", "postalCode": "GANTI_KODE_POS", "addressCountry": "ID"}}</script>
```

- **Yang harus diubah:** Sesuaikan nama bisnis, URL, deskripsi, telepon, email, gambar, dan alamat dengan fakta resmi.
- **Cara memeriksa:** Uji hasil di Google Rich Results Test setelah domain aktif.

#### J. Favicon — Detail Unit Villa
- **File aktual:** `pages/detail-unit.html`
- **Cari dengan Ctrl+F:** `rel="icon"`

KODE SAAT INI:
```html
<link rel="icon" type="image/svg+xml" href="../favicon.svg" />
```

KODE PENGGANTI:
```html
<link rel="icon" type="image/svg+xml" href="../favicon.svg" />
```

- **Yang harus diubah:** Jika mengganti ikon, timpa file `favicon.svg` di root folder agar semua halaman langsung ikut berubah.
- **Cara memeriksa:** Refresh browser (Ctrl+F5) dan cek ikon pada tab.

#### K. Tautan Brand / Internal Link — Detail Unit Villa
- **File aktual:** `pages/detail-unit.html`
- **Cari dengan Ctrl+F:** `class="brand"`

KODE SAAT INI:
```html
<a class="brand" href="../index.html">
```

KODE PENGGANTI:
```html
<a class="brand" href="../index.html">
```

- **Yang harus diubah:** Pertahankan tautan relatif (`index.html` atau `../index.html`) agar website tetap berjalan meski dipindahkan ke folder/komputer lain.
- **Cara memeriksa:** Klik logo header dan pastikan kembali ke halaman Beranda.


---
### Halaman: Fasilitas Villa (`pages/fasilitas-villa.html`)

#### A. Title Tag — Fasilitas Villa
- **File aktual:** `pages/fasilitas-villa.html`
- **Cari dengan Ctrl+F:** `<title>`

KODE SAAT INI:
```html
<title>Fasilitas Villa — Kolam, Taman &amp; Ruang Keluarga | Awan Teduh Villa</title>
```

KODE PENGGANTI:
```html
<title>GANTI_DENGAN_JUDUL_HALAMAN_FASILITAS_VILLA_FINAL | GANTI_NAMA_BRAND</title>
```

- **Yang harus diubah:** Ganti teks di antara `<title>` dan `</title>` agar unik dan sesuai isi halaman.
- **Cara memeriksa:** Cek tab browser dan View Source; pastikan hanya ada satu tag `<title>`.

#### B. Meta Description — Fasilitas Villa
- **File aktual:** `pages/fasilitas-villa.html`
- **Cari dengan Ctrl+F:** `name="description"`

KODE SAAT INI:
```html
<meta name="description" content="Daftar fasilitas aktual Awan Teduh Villa: kolam infinity berpemanas, taman botani terasering, dapur terbuka, dan standar kenyamanan tamu." />
```

KODE PENGGANTI:
```html
<meta name="description" content="GANTI_DENGAN_DESKRIPSI_UNIK_HALAMAN_MAKS_155_KARAKTER" />
```

- **Yang harus diubah:** Ganti nilai atribut `content` saja; pertahankan atribut lain.
- **Cara memeriksa:** Buka View Source dan pastikan deskripsi baru unik, ringkas, dan tidak kosong.

#### C. Canonical URL — Fasilitas Villa
- **File aktual:** `pages/fasilitas-villa.html`
- **Cari dengan Ctrl+F:** `rel="canonical"`

KODE SAAT INI:
```html
<link rel="canonical" href="https://GANTI_DENGAN_DOMAIN_FINAL/pages/fasilitas-villa.html" />
```

KODE PENGGANTI:
```html
<link rel="canonical" href="https://DOMAIN_FINAL_ANDA.com/pages/fasilitas-villa.html" />
```

- **Yang harus diubah:** Ganti `GANTI_DENGAN_DOMAIN_FINAL` dengan domain HTTPS final Anda.
- **Cara memeriksa:** Pastikan URL canonical menunjuk ke halaman itu sendiri tanpa error.

#### D. Meta Robots — Fasilitas Villa
- **File aktual:** `pages/fasilitas-villa.html`
- **Cari dengan Ctrl+F:** `name="robots"`

KODE SAAT INI:
```html
<meta name="robots" content="index, follow" />
```

KODE PENGGANTI:
```html
<meta name="robots" content="index, follow" />
```

- **Yang harus diubah:** Pertahankan `index, follow` agar halaman dapat diindeks; ubah hanya bila memang tidak ingin diindeks.
- **Cara memeriksa:** Pastikan tidak berubah menjadi `noindex` pada halaman utama.

#### E. Open Graph — Fasilitas Villa
- **File aktual:** `pages/fasilitas-villa.html`
- **Cari dengan Ctrl+F:** `property="og:type"`

KODE SAAT INI:
```html
<meta property="og:type" content="website" />
  <meta property="og:locale" content="id_ID" />
  <meta property="og:title" content="Fasilitas Villa — Kolam, Taman &amp; Ruang Keluarga | Awan Teduh Villa" />
  <meta property="og:description" content="Daftar fasilitas aktual Awan Teduh Villa: kolam infinity berpemanas, taman botani terasering, dapur terbuka, dan standar kenyamanan tamu." />
  <meta property="og:url" content="https://GANTI_DENGAN_DOMAIN_FINAL/pages/fasilitas-villa.html" />
  <meta property="og:image" content="https://GANTI_DENGAN_DOMAIN_FINAL/assets/images/at-01-hero-pavilion.jpg" />
```

KODE PENGGANTI:
```html
<meta property="og:type" content="website" />
<meta property="og:locale" content="id_ID" />
<meta property="og:title" content="GANTI_DENGAN_OG_TITLE_FASILITAS_VILLA" />
<meta property="og:description" content="GANTI_DENGAN_OG_DESCRIPTION_UNIK" />
<meta property="og:url" content="https://DOMAIN_FINAL_ANDA.com/pages/fasilitas-villa.html" />
<meta property="og:image" content="https://DOMAIN_FINAL_ANDA.com/assets/images/at-01-hero-pavilion.jpg" />
```

- **Yang harus diubah:** Ganti `og:title`, `og:description`, `og:url`, dan `og:image` dengan URL publik HTTPS.
- **Cara memeriksa:** Uji pratinjau tautan di WhatsApp/Facebook debugger setelah website online.

#### F. Twitter/X Card — Fasilitas Villa
- **File aktual:** `pages/fasilitas-villa.html`
- **Cari dengan Ctrl+F:** `name="twitter:card"`

KODE SAAT INI:
```html
<meta name="twitter:card" content="summary_large_image" />
  <meta name="twitter:title" content="Fasilitas Villa — Kolam, Taman &amp; Ruang Keluarga | Awan Teduh Villa" />
  <meta name="twitter:description" content="Daftar fasilitas aktual Awan Teduh Villa: kolam infinity berpemanas, taman botani terasering, dapur terbuka, dan standar kenyamanan tamu." />
  <meta name="twitter:image" content="https://GANTI_DENGAN_DOMAIN_FINAL/assets/images/at-01-hero-pavilion.jpg" />
```

KODE PENGGANTI:
```html
<meta name="twitter:card" content="summary_large_image" />
<meta name="twitter:title" content="GANTI_DENGAN_TWITTER_TITLE_FASILITAS_VILLA" />
<meta name="twitter:description" content="GANTI_DENGAN_TWITTER_DESCRIPTION_UNIK" />
<meta name="twitter:image" content="https://DOMAIN_FINAL_ANDA.com/assets/images/at-01-hero-pavilion.jpg" />
```

- **Yang harus diubah:** Ganti title, description, dan gambar pratinjau menggunakan domain final.
- **Cara memeriksa:** Periksa seluruh tag `twitter:*` di View Source.

#### G. Heading Utama (H1) — Fasilitas Villa
- **File aktual:** `pages/fasilitas-villa.html`
- **Cari dengan Ctrl+F:** `<h1`

KODE SAAT INI:
```html
<h1 class="page-title" data-i18n="fac.title">Esensial yang terawat tanpa berlebihan.</h1>
```

KODE PENGGANTI:
```html
<h1 class="page-title" data-i18n="fac.title">GANTI_DENGAN_JUDUL_H1_FINAL</h1>
```

- **Yang harus diubah:** Ganti teks H1 (dan perbarui juga kunci `data-i18n` terkait di `assets/js/translations.js` agar versi ID/EN selaras).
- **Cara memeriksa:** Pastikan hanya ada satu `<h1>` per halaman dan tampil benar pada mode ID maupun EN.

#### H. Gambar & Alt Text Utama — Fasilitas Villa
- **File aktual:** `pages/fasilitas-villa.html`
- **Cari dengan Ctrl+F:** `assets/images/`

KODE SAAT INI:
```html
<img src="../assets/images/at-05-spa-bathroom.jpg" alt="Kamar mandi semi-terbuka dengan bathtub batu freestanding menghadap taman pakis" data-i18n-alt="gal.i05.alt" loading="lazy" />
```

KODE PENGGANTI:
```html
<img src="../assets/images/at-05-spa-bathroom.jpg" alt="GANTI_DENGAN_DESKRIPSI_ALT_GAMBAR_ASLI" data-i18n-alt="gal.i05.alt" loading="lazy" />
```

- **Yang harus diubah:** Ubah nilai `alt` sesuai foto asli; pertahankan atribut `src`, `loading`, dan `data-i18n-alt` (serta perbarui teksnya di `translations.js`).
- **Cara memeriksa:** Periksa gambar tampil utuh dan tidak rusak setelah diedit.

#### I. Structured Data / JSON-LD — Fasilitas Villa
- **File aktual:** `pages/fasilitas-villa.html`
- **Cari dengan Ctrl+F:** `application/ld+json`

KODE SAAT INI:
```html
<script type="application/ld+json">{"@context": "https://schema.org", "@type": "LodgingBusiness", "name": "Awan Teduh Villa", "url": "https://GANTI_DENGAN_DOMAIN_FINAL/pages/fasilitas-villa.html", "description": "Daftar fasilitas aktual Awan Teduh Villa: kolam infinity berpemanas, taman botani terasering, dapur terbuka, dan standar kenyamanan tamu.", "telephone": "+62 812-3456-7890", "email": "reservasi@awanteduhvilla.example", "image": "https://GANTI_DENGAN_DOMAIN_FINAL/assets/images/at-01-hero-pavilion.jpg", "address": {"@type": "PostalAddress", "streetAddress": "Jl. Bukit Tegallalang No. 18", "addressLocality": "Ubud, Gianyar", "addressRegion": "Bali", "postalCode": "80561", "addressCountry": "ID"}}</script>
```

KODE PENGGANTI:
```html
<script type="application/ld+json">{"@context": "https://schema.org", "@type": "LodgingBusiness", "name": "GANTI_NAMA_BRAND", "url": "https://DOMAIN_FINAL_ANDA.com/", "description": "GANTI_DESKRIPSI_BISNIS", "telephone": "+628XXXXXXXXXX", "email": "reservasi@DOMAIN_FINAL_ANDA.com", "image": "https://DOMAIN_FINAL_ANDA.com/assets/images/at-01-hero-pavilion.jpg", "address": {"@type": "PostalAddress", "streetAddress": "GANTI_ALAMAT_JALAN", "addressLocality": "GANTI_KOTA", "addressRegion": "GANTI_PROVINSI", "postalCode": "GANTI_KODE_POS", "addressCountry": "ID"}}</script>
```

- **Yang harus diubah:** Sesuaikan nama bisnis, URL, deskripsi, telepon, email, gambar, dan alamat dengan fakta resmi.
- **Cara memeriksa:** Uji hasil di Google Rich Results Test setelah domain aktif.

#### J. Favicon — Fasilitas Villa
- **File aktual:** `pages/fasilitas-villa.html`
- **Cari dengan Ctrl+F:** `rel="icon"`

KODE SAAT INI:
```html
<link rel="icon" type="image/svg+xml" href="../favicon.svg" />
```

KODE PENGGANTI:
```html
<link rel="icon" type="image/svg+xml" href="../favicon.svg" />
```

- **Yang harus diubah:** Jika mengganti ikon, timpa file `favicon.svg` di root folder agar semua halaman langsung ikut berubah.
- **Cara memeriksa:** Refresh browser (Ctrl+F5) dan cek ikon pada tab.

#### K. Tautan Brand / Internal Link — Fasilitas Villa
- **File aktual:** `pages/fasilitas-villa.html`
- **Cari dengan Ctrl+F:** `class="brand"`

KODE SAAT INI:
```html
<a class="brand" href="../index.html">
```

KODE PENGGANTI:
```html
<a class="brand" href="../index.html">
```

- **Yang harus diubah:** Pertahankan tautan relatif (`index.html` atau `../index.html`) agar website tetap berjalan meski dipindahkan ke folder/komputer lain.
- **Cara memeriksa:** Klik logo header dan pastikan kembali ke halaman Beranda.


---
### Halaman: Pengalaman Menginap (`pages/pengalaman-menginap.html`)

#### A. Title Tag — Pengalaman Menginap
- **File aktual:** `pages/pengalaman-menginap.html`
- **Cari dengan Ctrl+F:** `<title>`

KODE SAAT INI:
```html
<title>Pengalaman Menginap — Ritme Harian &amp; Aktivitas | Awan Teduh Villa</title>
```

KODE PENGGANTI:
```html
<title>GANTI_DENGAN_JUDUL_HALAMAN_PENGALAMAN_MENGINAP_FINAL | GANTI_NAMA_BRAND</title>
```

- **Yang harus diubah:** Ganti teks di antara `<title>` dan `</title>` agar unik dan sesuai isi halaman.
- **Cara memeriksa:** Cek tab browser dan View Source; pastikan hanya ada satu tag `<title>`.

#### B. Meta Description — Pengalaman Menginap
- **File aktual:** `pages/pengalaman-menginap.html`
- **Cari dengan Ctrl+F:** `name="description"`

KODE SAAT INI:
```html
<meta name="description" content="Rangkaian aktivitas santai di dalam properti mulai dari sarapan kabut pagi, sesi teh herbal, hingga makan malam privat." />
```

KODE PENGGANTI:
```html
<meta name="description" content="GANTI_DENGAN_DESKRIPSI_UNIK_HALAMAN_MAKS_155_KARAKTER" />
```

- **Yang harus diubah:** Ganti nilai atribut `content` saja; pertahankan atribut lain.
- **Cara memeriksa:** Buka View Source dan pastikan deskripsi baru unik, ringkas, dan tidak kosong.

#### C. Canonical URL — Pengalaman Menginap
- **File aktual:** `pages/pengalaman-menginap.html`
- **Cari dengan Ctrl+F:** `rel="canonical"`

KODE SAAT INI:
```html
<link rel="canonical" href="https://GANTI_DENGAN_DOMAIN_FINAL/pages/pengalaman-menginap.html" />
```

KODE PENGGANTI:
```html
<link rel="canonical" href="https://DOMAIN_FINAL_ANDA.com/pages/pengalaman-menginap.html" />
```

- **Yang harus diubah:** Ganti `GANTI_DENGAN_DOMAIN_FINAL` dengan domain HTTPS final Anda.
- **Cara memeriksa:** Pastikan URL canonical menunjuk ke halaman itu sendiri tanpa error.

#### D. Meta Robots — Pengalaman Menginap
- **File aktual:** `pages/pengalaman-menginap.html`
- **Cari dengan Ctrl+F:** `name="robots"`

KODE SAAT INI:
```html
<meta name="robots" content="index, follow" />
```

KODE PENGGANTI:
```html
<meta name="robots" content="index, follow" />
```

- **Yang harus diubah:** Pertahankan `index, follow` agar halaman dapat diindeks; ubah hanya bila memang tidak ingin diindeks.
- **Cara memeriksa:** Pastikan tidak berubah menjadi `noindex` pada halaman utama.

#### E. Open Graph — Pengalaman Menginap
- **File aktual:** `pages/pengalaman-menginap.html`
- **Cari dengan Ctrl+F:** `property="og:type"`

KODE SAAT INI:
```html
<meta property="og:type" content="website" />
  <meta property="og:locale" content="id_ID" />
  <meta property="og:title" content="Pengalaman Menginap — Ritme Harian &amp; Aktivitas | Awan Teduh Villa" />
  <meta property="og:description" content="Rangkaian aktivitas santai di dalam properti mulai dari sarapan kabut pagi, sesi teh herbal, hingga makan malam privat." />
  <meta property="og:url" content="https://GANTI_DENGAN_DOMAIN_FINAL/pages/pengalaman-menginap.html" />
  <meta property="og:image" content="https://GANTI_DENGAN_DOMAIN_FINAL/assets/images/at-01-hero-pavilion.jpg" />
```

KODE PENGGANTI:
```html
<meta property="og:type" content="website" />
<meta property="og:locale" content="id_ID" />
<meta property="og:title" content="GANTI_DENGAN_OG_TITLE_PENGALAMAN_MENGINAP" />
<meta property="og:description" content="GANTI_DENGAN_OG_DESCRIPTION_UNIK" />
<meta property="og:url" content="https://DOMAIN_FINAL_ANDA.com/pages/pengalaman-menginap.html" />
<meta property="og:image" content="https://DOMAIN_FINAL_ANDA.com/assets/images/at-01-hero-pavilion.jpg" />
```

- **Yang harus diubah:** Ganti `og:title`, `og:description`, `og:url`, dan `og:image` dengan URL publik HTTPS.
- **Cara memeriksa:** Uji pratinjau tautan di WhatsApp/Facebook debugger setelah website online.

#### F. Twitter/X Card — Pengalaman Menginap
- **File aktual:** `pages/pengalaman-menginap.html`
- **Cari dengan Ctrl+F:** `name="twitter:card"`

KODE SAAT INI:
```html
<meta name="twitter:card" content="summary_large_image" />
  <meta name="twitter:title" content="Pengalaman Menginap — Ritme Harian &amp; Aktivitas | Awan Teduh Villa" />
  <meta name="twitter:description" content="Rangkaian aktivitas santai di dalam properti mulai dari sarapan kabut pagi, sesi teh herbal, hingga makan malam privat." />
  <meta name="twitter:image" content="https://GANTI_DENGAN_DOMAIN_FINAL/assets/images/at-01-hero-pavilion.jpg" />
```

KODE PENGGANTI:
```html
<meta name="twitter:card" content="summary_large_image" />
<meta name="twitter:title" content="GANTI_DENGAN_TWITTER_TITLE_PENGALAMAN_MENGINAP" />
<meta name="twitter:description" content="GANTI_DENGAN_TWITTER_DESCRIPTION_UNIK" />
<meta name="twitter:image" content="https://DOMAIN_FINAL_ANDA.com/assets/images/at-01-hero-pavilion.jpg" />
```

- **Yang harus diubah:** Ganti title, description, dan gambar pratinjau menggunakan domain final.
- **Cara memeriksa:** Periksa seluruh tag `twitter:*` di View Source.

#### G. Heading Utama (H1) — Pengalaman Menginap
- **File aktual:** `pages/pengalaman-menginap.html`
- **Cari dengan Ctrl+F:** `<h1`

KODE SAAT INI:
```html
<h1 class="page-title" data-i18n="exp.title">Satu hari yang mengalir pelan.</h1>
```

KODE PENGGANTI:
```html
<h1 class="page-title" data-i18n="exp.title">GANTI_DENGAN_JUDUL_H1_FINAL</h1>
```

- **Yang harus diubah:** Ganti teks H1 (dan perbarui juga kunci `data-i18n` terkait di `assets/js/translations.js` agar versi ID/EN selaras).
- **Cara memeriksa:** Pastikan hanya ada satu `<h1>` per halaman dan tampil benar pada mode ID maupun EN.

#### H. Gambar & Alt Text Utama — Pengalaman Menginap
- **File aktual:** `pages/pengalaman-menginap.html`
- **Cari dengan Ctrl+F:** `assets/images/`

KODE SAAT INI:
```html
<img src="../assets/images/at-12-experience-rhythm.svg" alt="Diagram linimasa aktivitas santai harian di Awan Teduh Villa" data-i18n-alt="gal.i12.alt" />
```

KODE PENGGANTI:
```html
<img src="../assets/images/at-12-experience-rhythm.svg" alt="GANTI_DENGAN_DESKRIPSI_ALT_GAMBAR_ASLI" data-i18n-alt="gal.i12.alt" />
```

- **Yang harus diubah:** Ubah nilai `alt` sesuai foto asli; pertahankan atribut `src`, `loading`, dan `data-i18n-alt` (serta perbarui teksnya di `translations.js`).
- **Cara memeriksa:** Periksa gambar tampil utuh dan tidak rusak setelah diedit.

#### I. Structured Data / JSON-LD — Pengalaman Menginap
- **File aktual:** `pages/pengalaman-menginap.html`
- **Cari dengan Ctrl+F:** `application/ld+json`

KODE SAAT INI:
```html
<script type="application/ld+json">{"@context": "https://schema.org", "@type": "LodgingBusiness", "name": "Awan Teduh Villa", "url": "https://GANTI_DENGAN_DOMAIN_FINAL/pages/pengalaman-menginap.html", "description": "Rangkaian aktivitas santai di dalam properti mulai dari sarapan kabut pagi, sesi teh herbal, hingga makan malam privat.", "telephone": "+62 812-3456-7890", "email": "reservasi@awanteduhvilla.example", "image": "https://GANTI_DENGAN_DOMAIN_FINAL/assets/images/at-01-hero-pavilion.jpg", "address": {"@type": "PostalAddress", "streetAddress": "Jl. Bukit Tegallalang No. 18", "addressLocality": "Ubud, Gianyar", "addressRegion": "Bali", "postalCode": "80561", "addressCountry": "ID"}}</script>
```

KODE PENGGANTI:
```html
<script type="application/ld+json">{"@context": "https://schema.org", "@type": "LodgingBusiness", "name": "GANTI_NAMA_BRAND", "url": "https://DOMAIN_FINAL_ANDA.com/", "description": "GANTI_DESKRIPSI_BISNIS", "telephone": "+628XXXXXXXXXX", "email": "reservasi@DOMAIN_FINAL_ANDA.com", "image": "https://DOMAIN_FINAL_ANDA.com/assets/images/at-01-hero-pavilion.jpg", "address": {"@type": "PostalAddress", "streetAddress": "GANTI_ALAMAT_JALAN", "addressLocality": "GANTI_KOTA", "addressRegion": "GANTI_PROVINSI", "postalCode": "GANTI_KODE_POS", "addressCountry": "ID"}}</script>
```

- **Yang harus diubah:** Sesuaikan nama bisnis, URL, deskripsi, telepon, email, gambar, dan alamat dengan fakta resmi.
- **Cara memeriksa:** Uji hasil di Google Rich Results Test setelah domain aktif.

#### J. Favicon — Pengalaman Menginap
- **File aktual:** `pages/pengalaman-menginap.html`
- **Cari dengan Ctrl+F:** `rel="icon"`

KODE SAAT INI:
```html
<link rel="icon" type="image/svg+xml" href="../favicon.svg" />
```

KODE PENGGANTI:
```html
<link rel="icon" type="image/svg+xml" href="../favicon.svg" />
```

- **Yang harus diubah:** Jika mengganti ikon, timpa file `favicon.svg` di root folder agar semua halaman langsung ikut berubah.
- **Cara memeriksa:** Refresh browser (Ctrl+F5) dan cek ikon pada tab.

#### K. Tautan Brand / Internal Link — Pengalaman Menginap
- **File aktual:** `pages/pengalaman-menginap.html`
- **Cari dengan Ctrl+F:** `class="brand"`

KODE SAAT INI:
```html
<a class="brand" href="../index.html">
```

KODE PENGGANTI:
```html
<a class="brand" href="../index.html">
```

- **Yang harus diubah:** Pertahankan tautan relatif (`index.html` atau `../index.html`) agar website tetap berjalan meski dipindahkan ke folder/komputer lain.
- **Cara memeriksa:** Klik logo header dan pastikan kembali ke halaman Beranda.


---
### Halaman: Paket & Penawaran (`pages/paket-penawaran.html`)

#### A. Title Tag — Paket & Penawaran
- **File aktual:** `pages/paket-penawaran.html`
- **Cari dengan Ctrl+F:** `<title>`

KODE SAAT INI:
```html
<title>Paket &amp; Penawaran — Tarif &amp; Benefit Menginap | Awan Teduh Villa</title>
```

KODE PENGGANTI:
```html
<title>GANTI_DENGAN_JUDUL_HALAMAN_PAKET_&_PENAWARAN_FINAL | GANTI_NAMA_BRAND</title>
```

- **Yang harus diubah:** Ganti teks di antara `<title>` dan `</title>` agar unik dan sesuai isi halaman.
- **Cara memeriksa:** Cek tab browser dan View Source; pastikan hanya ada satu tag `<title>`.

#### B. Meta Description — Paket & Penawaran
- **File aktual:** `pages/paket-penawaran.html`
- **Cari dengan Ctrl+F:** `name="description"`

KODE SAAT INI:
```html
<meta name="description" content="Pilihan paket menginap akhir pekan, menginap tenang 3 malam, hingga masa tinggal panjang beserta ketentuan dan tarif demo." />
```

KODE PENGGANTI:
```html
<meta name="description" content="GANTI_DENGAN_DESKRIPSI_UNIK_HALAMAN_MAKS_155_KARAKTER" />
```

- **Yang harus diubah:** Ganti nilai atribut `content` saja; pertahankan atribut lain.
- **Cara memeriksa:** Buka View Source dan pastikan deskripsi baru unik, ringkas, dan tidak kosong.

#### C. Canonical URL — Paket & Penawaran
- **File aktual:** `pages/paket-penawaran.html`
- **Cari dengan Ctrl+F:** `rel="canonical"`

KODE SAAT INI:
```html
<link rel="canonical" href="https://GANTI_DENGAN_DOMAIN_FINAL/pages/paket-penawaran.html" />
```

KODE PENGGANTI:
```html
<link rel="canonical" href="https://DOMAIN_FINAL_ANDA.com/pages/paket-penawaran.html" />
```

- **Yang harus diubah:** Ganti `GANTI_DENGAN_DOMAIN_FINAL` dengan domain HTTPS final Anda.
- **Cara memeriksa:** Pastikan URL canonical menunjuk ke halaman itu sendiri tanpa error.

#### D. Meta Robots — Paket & Penawaran
- **File aktual:** `pages/paket-penawaran.html`
- **Cari dengan Ctrl+F:** `name="robots"`

KODE SAAT INI:
```html
<meta name="robots" content="index, follow" />
```

KODE PENGGANTI:
```html
<meta name="robots" content="index, follow" />
```

- **Yang harus diubah:** Pertahankan `index, follow` agar halaman dapat diindeks; ubah hanya bila memang tidak ingin diindeks.
- **Cara memeriksa:** Pastikan tidak berubah menjadi `noindex` pada halaman utama.

#### E. Open Graph — Paket & Penawaran
- **File aktual:** `pages/paket-penawaran.html`
- **Cari dengan Ctrl+F:** `property="og:type"`

KODE SAAT INI:
```html
<meta property="og:type" content="website" />
  <meta property="og:locale" content="id_ID" />
  <meta property="og:title" content="Paket &amp; Penawaran — Tarif &amp; Benefit Menginap | Awan Teduh Villa" />
  <meta property="og:description" content="Pilihan paket menginap akhir pekan, menginap tenang 3 malam, hingga masa tinggal panjang beserta ketentuan dan tarif demo." />
  <meta property="og:url" content="https://GANTI_DENGAN_DOMAIN_FINAL/pages/paket-penawaran.html" />
  <meta property="og:image" content="https://GANTI_DENGAN_DOMAIN_FINAL/assets/images/at-01-hero-pavilion.jpg" />
```

KODE PENGGANTI:
```html
<meta property="og:type" content="website" />
<meta property="og:locale" content="id_ID" />
<meta property="og:title" content="GANTI_DENGAN_OG_TITLE_PAKET_&_PENAWARAN" />
<meta property="og:description" content="GANTI_DENGAN_OG_DESCRIPTION_UNIK" />
<meta property="og:url" content="https://DOMAIN_FINAL_ANDA.com/pages/paket-penawaran.html" />
<meta property="og:image" content="https://DOMAIN_FINAL_ANDA.com/assets/images/at-01-hero-pavilion.jpg" />
```

- **Yang harus diubah:** Ganti `og:title`, `og:description`, `og:url`, dan `og:image` dengan URL publik HTTPS.
- **Cara memeriksa:** Uji pratinjau tautan di WhatsApp/Facebook debugger setelah website online.

#### F. Twitter/X Card — Paket & Penawaran
- **File aktual:** `pages/paket-penawaran.html`
- **Cari dengan Ctrl+F:** `name="twitter:card"`

KODE SAAT INI:
```html
<meta name="twitter:card" content="summary_large_image" />
  <meta name="twitter:title" content="Paket &amp; Penawaran — Tarif &amp; Benefit Menginap | Awan Teduh Villa" />
  <meta name="twitter:description" content="Pilihan paket menginap akhir pekan, menginap tenang 3 malam, hingga masa tinggal panjang beserta ketentuan dan tarif demo." />
  <meta name="twitter:image" content="https://GANTI_DENGAN_DOMAIN_FINAL/assets/images/at-01-hero-pavilion.jpg" />
```

KODE PENGGANTI:
```html
<meta name="twitter:card" content="summary_large_image" />
<meta name="twitter:title" content="GANTI_DENGAN_TWITTER_TITLE_PAKET_&_PENAWARAN" />
<meta name="twitter:description" content="GANTI_DENGAN_TWITTER_DESCRIPTION_UNIK" />
<meta name="twitter:image" content="https://DOMAIN_FINAL_ANDA.com/assets/images/at-01-hero-pavilion.jpg" />
```

- **Yang harus diubah:** Ganti title, description, dan gambar pratinjau menggunakan domain final.
- **Cara memeriksa:** Periksa seluruh tag `twitter:*` di View Source.

#### G. Heading Utama (H1) — Paket & Penawaran
- **File aktual:** `pages/paket-penawaran.html`
- **Cari dengan Ctrl+F:** `<h1`

KODE SAAT INI:
```html
<h1 class="page-title" data-i18n="pkg.title">Pilihan durasi untuk istirahat yang bermakna.</h1>
```

KODE PENGGANTI:
```html
<h1 class="page-title" data-i18n="pkg.title">GANTI_DENGAN_JUDUL_H1_FINAL</h1>
```

- **Yang harus diubah:** Ganti teks H1 (dan perbarui juga kunci `data-i18n` terkait di `assets/js/translations.js` agar versi ID/EN selaras).
- **Cara memeriksa:** Pastikan hanya ada satu `<h1>` per halaman dan tampil benar pada mode ID maupun EN.

#### H. Gambar & Alt Text Utama — Paket & Penawaran
- **File aktual:** `pages/paket-penawaran.html`
- **Cari dengan Ctrl+F:** `assets/images/`

KODE SAAT INI:
```html
<img src="../assets/images/at-11-package-comparison.svg" alt="Diagram perbandingan paket Calm Weekend, Slow Living, dan Ridge Residency" data-i18n-alt="gal.i11.alt" loading="lazy" />
```

KODE PENGGANTI:
```html
<img src="../assets/images/at-11-package-comparison.svg" alt="GANTI_DENGAN_DESKRIPSI_ALT_GAMBAR_ASLI" data-i18n-alt="gal.i11.alt" loading="lazy" />
```

- **Yang harus diubah:** Ubah nilai `alt` sesuai foto asli; pertahankan atribut `src`, `loading`, dan `data-i18n-alt` (serta perbarui teksnya di `translations.js`).
- **Cara memeriksa:** Periksa gambar tampil utuh dan tidak rusak setelah diedit.

#### I. Structured Data / JSON-LD — Paket & Penawaran
- **File aktual:** `pages/paket-penawaran.html`
- **Cari dengan Ctrl+F:** `application/ld+json`

KODE SAAT INI:
```html
<script type="application/ld+json">{"@context": "https://schema.org", "@type": "LodgingBusiness", "name": "Awan Teduh Villa", "url": "https://GANTI_DENGAN_DOMAIN_FINAL/pages/paket-penawaran.html", "description": "Pilihan paket menginap akhir pekan, menginap tenang 3 malam, hingga masa tinggal panjang beserta ketentuan dan tarif demo.", "telephone": "+62 812-3456-7890", "email": "reservasi@awanteduhvilla.example", "image": "https://GANTI_DENGAN_DOMAIN_FINAL/assets/images/at-01-hero-pavilion.jpg", "address": {"@type": "PostalAddress", "streetAddress": "Jl. Bukit Tegallalang No. 18", "addressLocality": "Ubud, Gianyar", "addressRegion": "Bali", "postalCode": "80561", "addressCountry": "ID"}}</script>
```

KODE PENGGANTI:
```html
<script type="application/ld+json">{"@context": "https://schema.org", "@type": "LodgingBusiness", "name": "GANTI_NAMA_BRAND", "url": "https://DOMAIN_FINAL_ANDA.com/", "description": "GANTI_DESKRIPSI_BISNIS", "telephone": "+628XXXXXXXXXX", "email": "reservasi@DOMAIN_FINAL_ANDA.com", "image": "https://DOMAIN_FINAL_ANDA.com/assets/images/at-01-hero-pavilion.jpg", "address": {"@type": "PostalAddress", "streetAddress": "GANTI_ALAMAT_JALAN", "addressLocality": "GANTI_KOTA", "addressRegion": "GANTI_PROVINSI", "postalCode": "GANTI_KODE_POS", "addressCountry": "ID"}}</script>
```

- **Yang harus diubah:** Sesuaikan nama bisnis, URL, deskripsi, telepon, email, gambar, dan alamat dengan fakta resmi.
- **Cara memeriksa:** Uji hasil di Google Rich Results Test setelah domain aktif.

#### J. Favicon — Paket & Penawaran
- **File aktual:** `pages/paket-penawaran.html`
- **Cari dengan Ctrl+F:** `rel="icon"`

KODE SAAT INI:
```html
<link rel="icon" type="image/svg+xml" href="../favicon.svg" />
```

KODE PENGGANTI:
```html
<link rel="icon" type="image/svg+xml" href="../favicon.svg" />
```

- **Yang harus diubah:** Jika mengganti ikon, timpa file `favicon.svg` di root folder agar semua halaman langsung ikut berubah.
- **Cara memeriksa:** Refresh browser (Ctrl+F5) dan cek ikon pada tab.

#### K. Tautan Brand / Internal Link — Paket & Penawaran
- **File aktual:** `pages/paket-penawaran.html`
- **Cari dengan Ctrl+F:** `class="brand"`

KODE SAAT INI:
```html
<a class="brand" href="../index.html">
```

KODE PENGGANTI:
```html
<a class="brand" href="../index.html">
```

- **Yang harus diubah:** Pertahankan tautan relatif (`index.html` atau `../index.html`) agar website tetap berjalan meski dipindahkan ke folder/komputer lain.
- **Cara memeriksa:** Klik logo header dan pastikan kembali ke halaman Beranda.


---
### Halaman: Layanan Tambahan (`pages/layanan-tambahan.html`)

#### A. Title Tag — Layanan Tambahan
- **File aktual:** `pages/layanan-tambahan.html`
- **Cari dengan Ctrl+F:** `<title>`

KODE SAAT INI:
```html
<title>Layanan Tambahan — Sarapan, Antar Jemput &amp; Chef | Awan Teduh Villa</title>
```

KODE PENGGANTI:
```html
<title>GANTI_DENGAN_JUDUL_HALAMAN_LAYANAN_TAMBAHAN_FINAL | GANTI_NAMA_BRAND</title>
```

- **Yang harus diubah:** Ganti teks di antara `<title>` dan `</title>` agar unik dan sesuai isi halaman.
- **Cara memeriksa:** Cek tab browser dan View Source; pastikan hanya ada satu tag `<title>`.

#### B. Meta Description — Layanan Tambahan
- **File aktual:** `pages/layanan-tambahan.html`
- **Cari dengan Ctrl+F:** `name="description"`

KODE SAAT INI:
```html
<meta name="description" content="Layanan tambahan sesuai permintaan: sarapan artisan, antar jemput bandara, housekeeping harian, chef privat, dan binatu." />
```

KODE PENGGANTI:
```html
<meta name="description" content="GANTI_DENGAN_DESKRIPSI_UNIK_HALAMAN_MAKS_155_KARAKTER" />
```

- **Yang harus diubah:** Ganti nilai atribut `content` saja; pertahankan atribut lain.
- **Cara memeriksa:** Buka View Source dan pastikan deskripsi baru unik, ringkas, dan tidak kosong.

#### C. Canonical URL — Layanan Tambahan
- **File aktual:** `pages/layanan-tambahan.html`
- **Cari dengan Ctrl+F:** `rel="canonical"`

KODE SAAT INI:
```html
<link rel="canonical" href="https://GANTI_DENGAN_DOMAIN_FINAL/pages/layanan-tambahan.html" />
```

KODE PENGGANTI:
```html
<link rel="canonical" href="https://DOMAIN_FINAL_ANDA.com/pages/layanan-tambahan.html" />
```

- **Yang harus diubah:** Ganti `GANTI_DENGAN_DOMAIN_FINAL` dengan domain HTTPS final Anda.
- **Cara memeriksa:** Pastikan URL canonical menunjuk ke halaman itu sendiri tanpa error.

#### D. Meta Robots — Layanan Tambahan
- **File aktual:** `pages/layanan-tambahan.html`
- **Cari dengan Ctrl+F:** `name="robots"`

KODE SAAT INI:
```html
<meta name="robots" content="index, follow" />
```

KODE PENGGANTI:
```html
<meta name="robots" content="index, follow" />
```

- **Yang harus diubah:** Pertahankan `index, follow` agar halaman dapat diindeks; ubah hanya bila memang tidak ingin diindeks.
- **Cara memeriksa:** Pastikan tidak berubah menjadi `noindex` pada halaman utama.

#### E. Open Graph — Layanan Tambahan
- **File aktual:** `pages/layanan-tambahan.html`
- **Cari dengan Ctrl+F:** `property="og:type"`

KODE SAAT INI:
```html
<meta property="og:type" content="website" />
  <meta property="og:locale" content="id_ID" />
  <meta property="og:title" content="Layanan Tambahan — Sarapan, Antar Jemput &amp; Chef | Awan Teduh Villa" />
  <meta property="og:description" content="Layanan tambahan sesuai permintaan: sarapan artisan, antar jemput bandara, housekeeping harian, chef privat, dan binatu." />
  <meta property="og:url" content="https://GANTI_DENGAN_DOMAIN_FINAL/pages/layanan-tambahan.html" />
  <meta property="og:image" content="https://GANTI_DENGAN_DOMAIN_FINAL/assets/images/at-01-hero-pavilion.jpg" />
```

KODE PENGGANTI:
```html
<meta property="og:type" content="website" />
<meta property="og:locale" content="id_ID" />
<meta property="og:title" content="GANTI_DENGAN_OG_TITLE_LAYANAN_TAMBAHAN" />
<meta property="og:description" content="GANTI_DENGAN_OG_DESCRIPTION_UNIK" />
<meta property="og:url" content="https://DOMAIN_FINAL_ANDA.com/pages/layanan-tambahan.html" />
<meta property="og:image" content="https://DOMAIN_FINAL_ANDA.com/assets/images/at-01-hero-pavilion.jpg" />
```

- **Yang harus diubah:** Ganti `og:title`, `og:description`, `og:url`, dan `og:image` dengan URL publik HTTPS.
- **Cara memeriksa:** Uji pratinjau tautan di WhatsApp/Facebook debugger setelah website online.

#### F. Twitter/X Card — Layanan Tambahan
- **File aktual:** `pages/layanan-tambahan.html`
- **Cari dengan Ctrl+F:** `name="twitter:card"`

KODE SAAT INI:
```html
<meta name="twitter:card" content="summary_large_image" />
  <meta name="twitter:title" content="Layanan Tambahan — Sarapan, Antar Jemput &amp; Chef | Awan Teduh Villa" />
  <meta name="twitter:description" content="Layanan tambahan sesuai permintaan: sarapan artisan, antar jemput bandara, housekeeping harian, chef privat, dan binatu." />
  <meta name="twitter:image" content="https://GANTI_DENGAN_DOMAIN_FINAL/assets/images/at-01-hero-pavilion.jpg" />
```

KODE PENGGANTI:
```html
<meta name="twitter:card" content="summary_large_image" />
<meta name="twitter:title" content="GANTI_DENGAN_TWITTER_TITLE_LAYANAN_TAMBAHAN" />
<meta name="twitter:description" content="GANTI_DENGAN_TWITTER_DESCRIPTION_UNIK" />
<meta name="twitter:image" content="https://DOMAIN_FINAL_ANDA.com/assets/images/at-01-hero-pavilion.jpg" />
```

- **Yang harus diubah:** Ganti title, description, dan gambar pratinjau menggunakan domain final.
- **Cara memeriksa:** Periksa seluruh tag `twitter:*` di View Source.

#### G. Heading Utama (H1) — Layanan Tambahan
- **File aktual:** `pages/layanan-tambahan.html`
- **Cari dengan Ctrl+F:** `<h1`

KODE SAAT INI:
```html
<h1 class="page-title" data-i18n="srv.title">Bantuan hangat tepat saat dibutuhkan.</h1>
```

KODE PENGGANTI:
```html
<h1 class="page-title" data-i18n="srv.title">GANTI_DENGAN_JUDUL_H1_FINAL</h1>
```

- **Yang harus diubah:** Ganti teks H1 (dan perbarui juga kunci `data-i18n` terkait di `assets/js/translations.js` agar versi ID/EN selaras).
- **Cara memeriksa:** Pastikan hanya ada satu `<h1>` per halaman dan tampil benar pada mode ID maupun EN.

#### H. Gambar & Alt Text Utama — Layanan Tambahan
- **File aktual:** `pages/layanan-tambahan.html`
- **Cari dengan Ctrl+F:** `assets/images/`

KODE SAAT INI:
```html
<img src="../assets/images/at-13-addon-services.svg" alt="Tabel visual jadwal dan pemberitahuan awal layanan tambahan villa" data-i18n-alt="gal.i13.alt" />
```

KODE PENGGANTI:
```html
<img src="../assets/images/at-13-addon-services.svg" alt="GANTI_DENGAN_DESKRIPSI_ALT_GAMBAR_ASLI" data-i18n-alt="gal.i13.alt" />
```

- **Yang harus diubah:** Ubah nilai `alt` sesuai foto asli; pertahankan atribut `src`, `loading`, dan `data-i18n-alt` (serta perbarui teksnya di `translations.js`).
- **Cara memeriksa:** Periksa gambar tampil utuh dan tidak rusak setelah diedit.

#### I. Structured Data / JSON-LD — Layanan Tambahan
- **File aktual:** `pages/layanan-tambahan.html`
- **Cari dengan Ctrl+F:** `application/ld+json`

KODE SAAT INI:
```html
<script type="application/ld+json">{"@context": "https://schema.org", "@type": "LodgingBusiness", "name": "Awan Teduh Villa", "url": "https://GANTI_DENGAN_DOMAIN_FINAL/pages/layanan-tambahan.html", "description": "Layanan tambahan sesuai permintaan: sarapan artisan, antar jemput bandara, housekeeping harian, chef privat, dan binatu.", "telephone": "+62 812-3456-7890", "email": "reservasi@awanteduhvilla.example", "image": "https://GANTI_DENGAN_DOMAIN_FINAL/assets/images/at-01-hero-pavilion.jpg", "address": {"@type": "PostalAddress", "streetAddress": "Jl. Bukit Tegallalang No. 18", "addressLocality": "Ubud, Gianyar", "addressRegion": "Bali", "postalCode": "80561", "addressCountry": "ID"}}</script>
```

KODE PENGGANTI:
```html
<script type="application/ld+json">{"@context": "https://schema.org", "@type": "LodgingBusiness", "name": "GANTI_NAMA_BRAND", "url": "https://DOMAIN_FINAL_ANDA.com/", "description": "GANTI_DESKRIPSI_BISNIS", "telephone": "+628XXXXXXXXXX", "email": "reservasi@DOMAIN_FINAL_ANDA.com", "image": "https://DOMAIN_FINAL_ANDA.com/assets/images/at-01-hero-pavilion.jpg", "address": {"@type": "PostalAddress", "streetAddress": "GANTI_ALAMAT_JALAN", "addressLocality": "GANTI_KOTA", "addressRegion": "GANTI_PROVINSI", "postalCode": "GANTI_KODE_POS", "addressCountry": "ID"}}</script>
```

- **Yang harus diubah:** Sesuaikan nama bisnis, URL, deskripsi, telepon, email, gambar, dan alamat dengan fakta resmi.
- **Cara memeriksa:** Uji hasil di Google Rich Results Test setelah domain aktif.

#### J. Favicon — Layanan Tambahan
- **File aktual:** `pages/layanan-tambahan.html`
- **Cari dengan Ctrl+F:** `rel="icon"`

KODE SAAT INI:
```html
<link rel="icon" type="image/svg+xml" href="../favicon.svg" />
```

KODE PENGGANTI:
```html
<link rel="icon" type="image/svg+xml" href="../favicon.svg" />
```

- **Yang harus diubah:** Jika mengganti ikon, timpa file `favicon.svg` di root folder agar semua halaman langsung ikut berubah.
- **Cara memeriksa:** Refresh browser (Ctrl+F5) dan cek ikon pada tab.

#### K. Tautan Brand / Internal Link — Layanan Tambahan
- **File aktual:** `pages/layanan-tambahan.html`
- **Cari dengan Ctrl+F:** `class="brand"`

KODE SAAT INI:
```html
<a class="brand" href="../index.html">
```

KODE PENGGANTI:
```html
<a class="brand" href="../index.html">
```

- **Yang harus diubah:** Pertahankan tautan relatif (`index.html` atau `../index.html`) agar website tetap berjalan meski dipindahkan ke folder/komputer lain.
- **Cara memeriksa:** Klik logo header dan pastikan kembali ke halaman Beranda.


---
### Halaman: Galeri Villa (`pages/galeri-villa.html`)

#### A. Title Tag — Galeri Villa
- **File aktual:** `pages/galeri-villa.html`
- **Cari dengan Ctrl+F:** `<title>`

KODE SAAT INI:
```html
<title>Galeri Villa — Dokumentasi Arsitektur &amp; Ruang | Awan Teduh Villa</title>
```

KODE PENGGANTI:
```html
<title>GANTI_DENGAN_JUDUL_HALAMAN_GALERI_VILLA_FINAL | GANTI_NAMA_BRAND</title>
```

- **Yang harus diubah:** Ganti teks di antara `<title>` dan `</title>` agar unik dan sesuai isi halaman.
- **Cara memeriksa:** Cek tab browser dan View Source; pastikan hanya ada satu tag `<title>`.

#### B. Meta Description — Galeri Villa
- **File aktual:** `pages/galeri-villa.html`
- **Cari dengan Ctrl+F:** `name="description"`

KODE SAAT INI:
```html
<meta name="description" content="Kumpulan 14 dokumentasi foto arsitektur, kamar, kolam infinity, ruang keluarga, kamar mandi, serta denah Awan Teduh Villa." />
```

KODE PENGGANTI:
```html
<meta name="description" content="GANTI_DENGAN_DESKRIPSI_UNIK_HALAMAN_MAKS_155_KARAKTER" />
```

- **Yang harus diubah:** Ganti nilai atribut `content` saja; pertahankan atribut lain.
- **Cara memeriksa:** Buka View Source dan pastikan deskripsi baru unik, ringkas, dan tidak kosong.

#### C. Canonical URL — Galeri Villa
- **File aktual:** `pages/galeri-villa.html`
- **Cari dengan Ctrl+F:** `rel="canonical"`

KODE SAAT INI:
```html
<link rel="canonical" href="https://GANTI_DENGAN_DOMAIN_FINAL/pages/galeri-villa.html" />
```

KODE PENGGANTI:
```html
<link rel="canonical" href="https://DOMAIN_FINAL_ANDA.com/pages/galeri-villa.html" />
```

- **Yang harus diubah:** Ganti `GANTI_DENGAN_DOMAIN_FINAL` dengan domain HTTPS final Anda.
- **Cara memeriksa:** Pastikan URL canonical menunjuk ke halaman itu sendiri tanpa error.

#### D. Meta Robots — Galeri Villa
- **File aktual:** `pages/galeri-villa.html`
- **Cari dengan Ctrl+F:** `name="robots"`

KODE SAAT INI:
```html
<meta name="robots" content="index, follow" />
```

KODE PENGGANTI:
```html
<meta name="robots" content="index, follow" />
```

- **Yang harus diubah:** Pertahankan `index, follow` agar halaman dapat diindeks; ubah hanya bila memang tidak ingin diindeks.
- **Cara memeriksa:** Pastikan tidak berubah menjadi `noindex` pada halaman utama.

#### E. Open Graph — Galeri Villa
- **File aktual:** `pages/galeri-villa.html`
- **Cari dengan Ctrl+F:** `property="og:type"`

KODE SAAT INI:
```html
<meta property="og:type" content="website" />
  <meta property="og:locale" content="id_ID" />
  <meta property="og:title" content="Galeri Villa — Dokumentasi Arsitektur &amp; Ruang | Awan Teduh Villa" />
  <meta property="og:description" content="Kumpulan 14 dokumentasi foto arsitektur, kamar, kolam infinity, ruang keluarga, kamar mandi, serta denah Awan Teduh Villa." />
  <meta property="og:url" content="https://GANTI_DENGAN_DOMAIN_FINAL/pages/galeri-villa.html" />
  <meta property="og:image" content="https://GANTI_DENGAN_DOMAIN_FINAL/assets/images/at-01-hero-pavilion.jpg" />
```

KODE PENGGANTI:
```html
<meta property="og:type" content="website" />
<meta property="og:locale" content="id_ID" />
<meta property="og:title" content="GANTI_DENGAN_OG_TITLE_GALERI_VILLA" />
<meta property="og:description" content="GANTI_DENGAN_OG_DESCRIPTION_UNIK" />
<meta property="og:url" content="https://DOMAIN_FINAL_ANDA.com/pages/galeri-villa.html" />
<meta property="og:image" content="https://DOMAIN_FINAL_ANDA.com/assets/images/at-01-hero-pavilion.jpg" />
```

- **Yang harus diubah:** Ganti `og:title`, `og:description`, `og:url`, dan `og:image` dengan URL publik HTTPS.
- **Cara memeriksa:** Uji pratinjau tautan di WhatsApp/Facebook debugger setelah website online.

#### F. Twitter/X Card — Galeri Villa
- **File aktual:** `pages/galeri-villa.html`
- **Cari dengan Ctrl+F:** `name="twitter:card"`

KODE SAAT INI:
```html
<meta name="twitter:card" content="summary_large_image" />
  <meta name="twitter:title" content="Galeri Villa — Dokumentasi Arsitektur &amp; Ruang | Awan Teduh Villa" />
  <meta name="twitter:description" content="Kumpulan 14 dokumentasi foto arsitektur, kamar, kolam infinity, ruang keluarga, kamar mandi, serta denah Awan Teduh Villa." />
  <meta name="twitter:image" content="https://GANTI_DENGAN_DOMAIN_FINAL/assets/images/at-01-hero-pavilion.jpg" />
```

KODE PENGGANTI:
```html
<meta name="twitter:card" content="summary_large_image" />
<meta name="twitter:title" content="GANTI_DENGAN_TWITTER_TITLE_GALERI_VILLA" />
<meta name="twitter:description" content="GANTI_DENGAN_TWITTER_DESCRIPTION_UNIK" />
<meta name="twitter:image" content="https://DOMAIN_FINAL_ANDA.com/assets/images/at-01-hero-pavilion.jpg" />
```

- **Yang harus diubah:** Ganti title, description, dan gambar pratinjau menggunakan domain final.
- **Cara memeriksa:** Periksa seluruh tag `twitter:*` di View Source.

#### G. Heading Utama (H1) — Galeri Villa
- **File aktual:** `pages/galeri-villa.html`
- **Cari dengan Ctrl+F:** `<h1`

KODE SAAT INI:
```html
<h1 class="page-title" data-i18n="gal.title">Arsip visual ruang dan denah.</h1>
```

KODE PENGGANTI:
```html
<h1 class="page-title" data-i18n="gal.title">GANTI_DENGAN_JUDUL_H1_FINAL</h1>
```

- **Yang harus diubah:** Ganti teks H1 (dan perbarui juga kunci `data-i18n` terkait di `assets/js/translations.js` agar versi ID/EN selaras).
- **Cara memeriksa:** Pastikan hanya ada satu `<h1>` per halaman dan tampil benar pada mode ID maupun EN.

#### H. Gambar & Alt Text Utama — Galeri Villa
- **File aktual:** `pages/galeri-villa.html`
- **Cari dengan Ctrl+F:** `assets/images/`

KODE SAAT INI:
```html
<img src="../assets/images/at-01-hero-pavilion.jpg" alt="Eksterior Paviliun Kabut saat fajar dengan kolam tanpa batas menghadap lembah berkabut" data-i18n-alt="gal.i01.alt" loading="lazy" />
```

KODE PENGGANTI:
```html
<img src="../assets/images/at-01-hero-pavilion.jpg" alt="GANTI_DENGAN_DESKRIPSI_ALT_GAMBAR_ASLI" data-i18n-alt="gal.i01.alt" loading="lazy" />
```

- **Yang harus diubah:** Ubah nilai `alt` sesuai foto asli; pertahankan atribut `src`, `loading`, dan `data-i18n-alt` (serta perbarui teksnya di `translations.js`).
- **Cara memeriksa:** Periksa gambar tampil utuh dan tidak rusak setelah diedit.

#### I. Structured Data / JSON-LD — Galeri Villa
- **File aktual:** `pages/galeri-villa.html`
- **Cari dengan Ctrl+F:** `application/ld+json`

KODE SAAT INI:
```html
<script type="application/ld+json">{"@context": "https://schema.org", "@type": "LodgingBusiness", "name": "Awan Teduh Villa", "url": "https://GANTI_DENGAN_DOMAIN_FINAL/pages/galeri-villa.html", "description": "Kumpulan 14 dokumentasi foto arsitektur, kamar, kolam infinity, ruang keluarga, kamar mandi, serta denah Awan Teduh Villa.", "telephone": "+62 812-3456-7890", "email": "reservasi@awanteduhvilla.example", "image": "https://GANTI_DENGAN_DOMAIN_FINAL/assets/images/at-01-hero-pavilion.jpg", "address": {"@type": "PostalAddress", "streetAddress": "Jl. Bukit Tegallalang No. 18", "addressLocality": "Ubud, Gianyar", "addressRegion": "Bali", "postalCode": "80561", "addressCountry": "ID"}}</script>
```

KODE PENGGANTI:
```html
<script type="application/ld+json">{"@context": "https://schema.org", "@type": "LodgingBusiness", "name": "GANTI_NAMA_BRAND", "url": "https://DOMAIN_FINAL_ANDA.com/", "description": "GANTI_DESKRIPSI_BISNIS", "telephone": "+628XXXXXXXXXX", "email": "reservasi@DOMAIN_FINAL_ANDA.com", "image": "https://DOMAIN_FINAL_ANDA.com/assets/images/at-01-hero-pavilion.jpg", "address": {"@type": "PostalAddress", "streetAddress": "GANTI_ALAMAT_JALAN", "addressLocality": "GANTI_KOTA", "addressRegion": "GANTI_PROVINSI", "postalCode": "GANTI_KODE_POS", "addressCountry": "ID"}}</script>
```

- **Yang harus diubah:** Sesuaikan nama bisnis, URL, deskripsi, telepon, email, gambar, dan alamat dengan fakta resmi.
- **Cara memeriksa:** Uji hasil di Google Rich Results Test setelah domain aktif.

#### J. Favicon — Galeri Villa
- **File aktual:** `pages/galeri-villa.html`
- **Cari dengan Ctrl+F:** `rel="icon"`

KODE SAAT INI:
```html
<link rel="icon" type="image/svg+xml" href="../favicon.svg" />
```

KODE PENGGANTI:
```html
<link rel="icon" type="image/svg+xml" href="../favicon.svg" />
```

- **Yang harus diubah:** Jika mengganti ikon, timpa file `favicon.svg` di root folder agar semua halaman langsung ikut berubah.
- **Cara memeriksa:** Refresh browser (Ctrl+F5) dan cek ikon pada tab.

#### K. Tautan Brand / Internal Link — Galeri Villa
- **File aktual:** `pages/galeri-villa.html`
- **Cari dengan Ctrl+F:** `class="brand"`

KODE SAAT INI:
```html
<a class="brand" href="../index.html">
```

KODE PENGGANTI:
```html
<a class="brand" href="../index.html">
```

- **Yang harus diubah:** Pertahankan tautan relatif (`index.html` atau `../index.html`) agar website tetap berjalan meski dipindahkan ke folder/komputer lain.
- **Cara memeriksa:** Klik logo header dan pastikan kembali ke halaman Beranda.


---
### Halaman: Lokasi & Atraksi Sekitar (`pages/lokasi-atraksi.html`)

#### A. Title Tag — Lokasi & Atraksi Sekitar
- **File aktual:** `pages/lokasi-atraksi.html`
- **Cari dengan Ctrl+F:** `<title>`

KODE SAAT INI:
```html
<title>Lokasi &amp; Atraksi Sekitar — Peta &amp; Kontak | Awan Teduh Villa</title>
```

KODE PENGGANTI:
```html
<title>GANTI_DENGAN_JUDUL_HALAMAN_LOKASI_&_ATRAKSI_SEKITAR_FINAL | GANTI_NAMA_BRAND</title>
```

- **Yang harus diubah:** Ganti teks di antara `<title>` dan `</title>` agar unik dan sesuai isi halaman.
- **Cara memeriksa:** Cek tab browser dan View Source; pastikan hanya ada satu tag `<title>`.

#### B. Meta Description — Lokasi & Atraksi Sekitar
- **File aktual:** `pages/lokasi-atraksi.html`
- **Cari dengan Ctrl+F:** `name="description"`

KODE SAAT INI:
```html
<meta name="description" content="Informasi lokasi demo di Ubud, perkiraan waktu tempuh ke titik wisata sekitar, ulasan contoh, FAQ, dan formulir pertanyaan." />
```

KODE PENGGANTI:
```html
<meta name="description" content="GANTI_DENGAN_DESKRIPSI_UNIK_HALAMAN_MAKS_155_KARAKTER" />
```

- **Yang harus diubah:** Ganti nilai atribut `content` saja; pertahankan atribut lain.
- **Cara memeriksa:** Buka View Source dan pastikan deskripsi baru unik, ringkas, dan tidak kosong.

#### C. Canonical URL — Lokasi & Atraksi Sekitar
- **File aktual:** `pages/lokasi-atraksi.html`
- **Cari dengan Ctrl+F:** `rel="canonical"`

KODE SAAT INI:
```html
<link rel="canonical" href="https://GANTI_DENGAN_DOMAIN_FINAL/pages/lokasi-atraksi.html" />
```

KODE PENGGANTI:
```html
<link rel="canonical" href="https://DOMAIN_FINAL_ANDA.com/pages/lokasi-atraksi.html" />
```

- **Yang harus diubah:** Ganti `GANTI_DENGAN_DOMAIN_FINAL` dengan domain HTTPS final Anda.
- **Cara memeriksa:** Pastikan URL canonical menunjuk ke halaman itu sendiri tanpa error.

#### D. Meta Robots — Lokasi & Atraksi Sekitar
- **File aktual:** `pages/lokasi-atraksi.html`
- **Cari dengan Ctrl+F:** `name="robots"`

KODE SAAT INI:
```html
<meta name="robots" content="index, follow" />
```

KODE PENGGANTI:
```html
<meta name="robots" content="index, follow" />
```

- **Yang harus diubah:** Pertahankan `index, follow` agar halaman dapat diindeks; ubah hanya bila memang tidak ingin diindeks.
- **Cara memeriksa:** Pastikan tidak berubah menjadi `noindex` pada halaman utama.

#### E. Open Graph — Lokasi & Atraksi Sekitar
- **File aktual:** `pages/lokasi-atraksi.html`
- **Cari dengan Ctrl+F:** `property="og:type"`

KODE SAAT INI:
```html
<meta property="og:type" content="website" />
  <meta property="og:locale" content="id_ID" />
  <meta property="og:title" content="Lokasi &amp; Atraksi Sekitar — Peta &amp; Kontak | Awan Teduh Villa" />
  <meta property="og:description" content="Informasi lokasi demo di Ubud, perkiraan waktu tempuh ke titik wisata sekitar, ulasan contoh, FAQ, dan formulir pertanyaan." />
  <meta property="og:url" content="https://GANTI_DENGAN_DOMAIN_FINAL/pages/lokasi-atraksi.html" />
  <meta property="og:image" content="https://GANTI_DENGAN_DOMAIN_FINAL/assets/images/at-01-hero-pavilion.jpg" />
```

KODE PENGGANTI:
```html
<meta property="og:type" content="website" />
<meta property="og:locale" content="id_ID" />
<meta property="og:title" content="GANTI_DENGAN_OG_TITLE_LOKASI_&_ATRAKSI_SEKITAR" />
<meta property="og:description" content="GANTI_DENGAN_OG_DESCRIPTION_UNIK" />
<meta property="og:url" content="https://DOMAIN_FINAL_ANDA.com/pages/lokasi-atraksi.html" />
<meta property="og:image" content="https://DOMAIN_FINAL_ANDA.com/assets/images/at-01-hero-pavilion.jpg" />
```

- **Yang harus diubah:** Ganti `og:title`, `og:description`, `og:url`, dan `og:image` dengan URL publik HTTPS.
- **Cara memeriksa:** Uji pratinjau tautan di WhatsApp/Facebook debugger setelah website online.

#### F. Twitter/X Card — Lokasi & Atraksi Sekitar
- **File aktual:** `pages/lokasi-atraksi.html`
- **Cari dengan Ctrl+F:** `name="twitter:card"`

KODE SAAT INI:
```html
<meta name="twitter:card" content="summary_large_image" />
  <meta name="twitter:title" content="Lokasi &amp; Atraksi Sekitar — Peta &amp; Kontak | Awan Teduh Villa" />
  <meta name="twitter:description" content="Informasi lokasi demo di Ubud, perkiraan waktu tempuh ke titik wisata sekitar, ulasan contoh, FAQ, dan formulir pertanyaan." />
  <meta name="twitter:image" content="https://GANTI_DENGAN_DOMAIN_FINAL/assets/images/at-01-hero-pavilion.jpg" />
```

KODE PENGGANTI:
```html
<meta name="twitter:card" content="summary_large_image" />
<meta name="twitter:title" content="GANTI_DENGAN_TWITTER_TITLE_LOKASI_&_ATRAKSI_SEKITAR" />
<meta name="twitter:description" content="GANTI_DENGAN_TWITTER_DESCRIPTION_UNIK" />
<meta name="twitter:image" content="https://DOMAIN_FINAL_ANDA.com/assets/images/at-01-hero-pavilion.jpg" />
```

- **Yang harus diubah:** Ganti title, description, dan gambar pratinjau menggunakan domain final.
- **Cara memeriksa:** Periksa seluruh tag `twitter:*` di View Source.

#### G. Heading Utama (H1) — Lokasi & Atraksi Sekitar
- **File aktual:** `pages/lokasi-atraksi.html`
- **Cari dengan Ctrl+F:** `<h1`

KODE SAAT INI:
```html
<h1 class="page-title" data-i18n="loc.title">Tersembunyi di bukit, mudah dijangkau.</h1>
```

KODE PENGGANTI:
```html
<h1 class="page-title" data-i18n="loc.title">GANTI_DENGAN_JUDUL_H1_FINAL</h1>
```

- **Yang harus diubah:** Ganti teks H1 (dan perbarui juga kunci `data-i18n` terkait di `assets/js/translations.js` agar versi ID/EN selaras).
- **Cara memeriksa:** Pastikan hanya ada satu `<h1>` per halaman dan tampil benar pada mode ID maupun EN.

#### H. Gambar & Alt Text Utama — Lokasi & Atraksi Sekitar
- **File aktual:** `pages/lokasi-atraksi.html`
- **Cari dengan Ctrl+F:** `assets/images/`

KODE SAAT INI:
```html
<img src="../assets/images/at-14-location-access.svg" alt="Diagram skematik jarak dari Awan Teduh Villa ke titik sekitar Ubud" data-i18n-alt="gal.i14.alt" loading="lazy" />
```

KODE PENGGANTI:
```html
<img src="../assets/images/at-14-location-access.svg" alt="GANTI_DENGAN_DESKRIPSI_ALT_GAMBAR_ASLI" data-i18n-alt="gal.i14.alt" loading="lazy" />
```

- **Yang harus diubah:** Ubah nilai `alt` sesuai foto asli; pertahankan atribut `src`, `loading`, dan `data-i18n-alt` (serta perbarui teksnya di `translations.js`).
- **Cara memeriksa:** Periksa gambar tampil utuh dan tidak rusak setelah diedit.

#### I. Structured Data / JSON-LD — Lokasi & Atraksi Sekitar
- **File aktual:** `pages/lokasi-atraksi.html`
- **Cari dengan Ctrl+F:** `application/ld+json`

KODE SAAT INI:
```html
<script type="application/ld+json">{"@context": "https://schema.org", "@type": "LodgingBusiness", "name": "Awan Teduh Villa", "url": "https://GANTI_DENGAN_DOMAIN_FINAL/pages/lokasi-atraksi.html", "description": "Informasi lokasi demo di Ubud, perkiraan waktu tempuh ke titik wisata sekitar, ulasan contoh, FAQ, dan formulir pertanyaan.", "telephone": "+62 812-3456-7890", "email": "reservasi@awanteduhvilla.example", "image": "https://GANTI_DENGAN_DOMAIN_FINAL/assets/images/at-01-hero-pavilion.jpg", "address": {"@type": "PostalAddress", "streetAddress": "Jl. Bukit Tegallalang No. 18", "addressLocality": "Ubud, Gianyar", "addressRegion": "Bali", "postalCode": "80561", "addressCountry": "ID"}}</script>
```

KODE PENGGANTI:
```html
<script type="application/ld+json">{"@context": "https://schema.org", "@type": "LodgingBusiness", "name": "GANTI_NAMA_BRAND", "url": "https://DOMAIN_FINAL_ANDA.com/", "description": "GANTI_DESKRIPSI_BISNIS", "telephone": "+628XXXXXXXXXX", "email": "reservasi@DOMAIN_FINAL_ANDA.com", "image": "https://DOMAIN_FINAL_ANDA.com/assets/images/at-01-hero-pavilion.jpg", "address": {"@type": "PostalAddress", "streetAddress": "GANTI_ALAMAT_JALAN", "addressLocality": "GANTI_KOTA", "addressRegion": "GANTI_PROVINSI", "postalCode": "GANTI_KODE_POS", "addressCountry": "ID"}}</script>
```

- **Yang harus diubah:** Sesuaikan nama bisnis, URL, deskripsi, telepon, email, gambar, dan alamat dengan fakta resmi.
- **Cara memeriksa:** Uji hasil di Google Rich Results Test setelah domain aktif.

#### J. Favicon — Lokasi & Atraksi Sekitar
- **File aktual:** `pages/lokasi-atraksi.html`
- **Cari dengan Ctrl+F:** `rel="icon"`

KODE SAAT INI:
```html
<link rel="icon" type="image/svg+xml" href="../favicon.svg" />
```

KODE PENGGANTI:
```html
<link rel="icon" type="image/svg+xml" href="../favicon.svg" />
```

- **Yang harus diubah:** Jika mengganti ikon, timpa file `favicon.svg` di root folder agar semua halaman langsung ikut berubah.
- **Cara memeriksa:** Refresh browser (Ctrl+F5) dan cek ikon pada tab.

#### K. Tautan Brand / Internal Link — Lokasi & Atraksi Sekitar
- **File aktual:** `pages/lokasi-atraksi.html`
- **Cari dengan Ctrl+F:** `class="brand"`

KODE SAAT INI:
```html
<a class="brand" href="../index.html">
```

KODE PENGGANTI:
```html
<a class="brand" href="../index.html">
```

- **Yang harus diubah:** Pertahankan tautan relatif (`index.html` atau `../index.html`) agar website tetap berjalan meski dipindahkan ke folder/komputer lain.
- **Cara memeriksa:** Klik logo header dan pastikan kembali ke halaman Beranda.
