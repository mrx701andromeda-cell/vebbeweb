# Panduan Penggantian Konten, Aset & SEO — Teras Kreasi

Dokumen ini disusun khusus berdasarkan file aktual di dalam folder `TerasKreasi_WEBSITE/` agar pemilik website atau tim VEBBEWEB dapat mengubah demo **Teras Kreasi** menjadi website milik pelanggan secara akurat tanpa menebak-nebak lokasi kode.

## Daftar Item Utama yang Perlu Diperbarui

| No | Item / Bagian | Status | Data yang Harus Disiapkan | Lokasi File Aktual | Cara Mengganti | Cara Memeriksa |
|---|---|---|---|---|---|---|
| 1 | Nama brand, tagline & profil | WAJIB DIGANTI | Nama resmi perusahaan, tahun berdiri, kota, deskripsi | `assets/js/translations.js` + 10 file `.html` | Ganti nilai teks ID & EN di `translations.js` dan fallback teks di HTML | Cari `Teras Kreasi` di semua file dengan *Find in Files* |
| 2 | Logo SVG & favicon | WAJIB DIGANTI | File logo/monogram merek pelanggan | `favicon.svg` + SVG `.brand-mark` di header & footer 10 file `.html` | Ganti isi `favicon.svg` dan path/markup `<svg class="brand-mark">` | Buka tab browser & periksa header/footer di desktop & HP |
| 3 | Palet warna & font | OPSIONAL | Kode warna HEX brand & font Google bila berbeda | `assets/css/style.css` (blok `:root`) | Ubah variabel `--forest-800`, `--bg-limestone`, `--copper-500` | Uji kontras teks di desktop & HP |
| 4 | Seluruh teks bilingual (ID / EN) | WAJIB DIGANTI | Salinan teks resmi dalam Bahasa Indonesia & Inggris | `assets/js/translations.js` (411 pasangan kunci) | Perbarui kedua blok `id:` dan `en:` secara berpasangan | Klik tombol `ID / EN` di setiap halaman |
| 5 | 14 foto lokal website | WAJIB DIGANTI | 14 foto asli beresolusi baik (tim, kantor, proyek) | `assets/images/01-hero-studio.jpg` s/d `14-kantor-teras.jpg` | Timpa file dengan nama yang sama atau ubah `src` di HTML | Periksa ke-10 halaman & Lightbox di `portofolio-proyek.html` |
| 6 | Nomor WhatsApp & pesan awal | WAJIB DIGANTI | Nomor WA aktif format internasional tanpa tanda `+` | `assets/js/main.js` (`WA_NUMBER`) + atribut `href` di 10 `.html` | Ubah `var WA_NUMBER = '6281234567890';` & pesan `nav.whatsapp_msg` | Klik tombol WhatsApp mengambang & cek tautan `wa.me` |
| 7 | Email, telepon, alamat & jam kerja | WAJIB DIGANTI | Kontak resmi & alamat studio sebenarnya | `assets/js/translations.js` (`footer.*`) + footer 10 `.html` + `pages/klien-mitra.html` | Perbarui teks serta `mailto:` / `tel:` | Klik tautan email & telepon di HP |
| 8 | Peta lokasi | WAJIB DIGANTI | Koordinat lintang/bujur atau embed Google Maps | `pages/klien-mitra.html` (tag `<iframe title="Peta Lokasi...">`) | Ganti atribut `src` iframe dengan kode embed lokasi pelanggan | Pastikan pin peta menunjuk alamat yang benar |
| 9 | Tautan media sosial | OPSIONAL | URL Instagram, LinkedIn, Behance resmi | Footer di 10 file `.html` | Ganti URL `teraskreasi.demo` dengan akun resmi | Klik setiap tautan di footer |
| 10 | Data khusus kategori (layanan, harga demo, tim, proyek, klien, testimoni, FAQ) | WAJIB DIGANTI | Daftar resmi pimpinan, proyek, klien, testimoni disetujui, harga | `assets/js/translations.js` + `pages/layanan-utama.html`, `tim-manajemen.html`, `portofolio-proyek.html`, `studi-kasus.html`, `klien-mitra.html` | Ganti seluruh teks bertanda `(contoh)`/`(demo)` | Verifikasi tidak ada angka/testimoni fiktif tersisa |
| 11 | Form konsultasi (pengiriman email) | BUTUH PIHAK KETIGA | Akun Formspree / EmailJS / endpoint server | `pages/klien-mitra.html` + `assets/js/main.js` (`initForms`) | Hubungkan `action` form atau `fetch()` ke layanan pengiriman | Uji kirim formulir & pastikan email diterima |
| 12 | `sitemap.xml` & `robots.txt` | WAJIB DIGANTI | Domain HTTPS final pelanggan | `sitemap.xml`, `robots.txt` | Ganti seluruh `https://teraskreasi.id` menjadi domain final | Buka `/sitemap.xml` & `/robots.txt` di browser |
| 13 | Google Analytics / GTM / Meta Pixel | TIDAK DIGUNAKAN | Tidak dipasang di demo agar ringan & bebas ID palsu | — | Tambahkan skrip resmi di `<head>` bila pelanggan meminta | Cek tag aktif melalui *Tag Assistant* |
| 14 | CMS, database, login admin, payment gateway | TIDAK DIGUNAKAN | Tidak termasuk paket Signature Web Proficient statis | — | Memerlukan pengembangan backend terpisah | — |

## Panduan Penggantian Nomor WhatsApp (`assets/js/main.js`)
Cari dengan Ctrl+F: `var WA_NUMBER`

KODE SAAT INI (`assets/js/main.js`):
```javascript
  var WA_NUMBER = '6281234567890'; // GANTI dengan nomor WhatsApp resmi format internasional tanpa +
```

KODE PENGGANTI:
```javascript
  var WA_NUMBER = '628XXXXXXXXXX'; // Contoh format Indonesia: 6281234567890 (tanpa spasi, +, atau tanda hubung)
```

## Panduan Penggantian `robots.txt` & `sitemap.xml`
Cari dengan Ctrl+F: `https://teraskreasi.id` di `robots.txt` dan `sitemap.xml`, lalu ganti seluruhnya dengan domain HTTPS final pelanggan (misalnya `https://namabisnisanda.com`).

## Daftar 14 Aset Foto Aktual (`assets/images/`)
| File | Fungsi & Halaman Pemakaian | Rasio / Rekomendasi |
|---|---|---|
| `01-hero-studio.jpg` | Hero penuh `index.html` & `og:image` seluruh halaman | 16:9 (min. 1600×900 px) |
| `02-profil-craft.jpg` | Gambaran perusahaan `index.html`, `profil-sejarah.html`, tab `layanan-utama.html` | 4:3 (1200×900 px) |
| `03-proyek-hotel.jpg` | Proyek Pendopo Dago (`index.html`, `solusi-industri.html`, `portofolio-proyek.html`, `studi-kasus.html`) | 16:9 (1200×675 px) |
| `04-proyek-kafe.jpg` | Proyek Kopi Hutan (`index.html`, `solusi-industri.html`, `portofolio-proyek.html`, `studi-kasus.html`) | 4:3 (1200×900 px) |
| `05-layanan-board.jpg` | Papan material (`layanan-utama.html`, `detail-layanan.html`) | 4:3 (1200×900 px) |
| `06-proyek-galeri.jpg` | Proyek Galeri Batu Putih (`index.html`, `layanan-utama.html`, `solusi-industri.html`, `portofolio-proyek.html`, `studi-kasus.html`) | 4:3 (1200×900 px) |
| `07-tim-direktur.jpg` | Potret Rakha Mahendra (`tim-manajemen.html`) | 3:4 (900×1200 px) |
| `08-tim-desainer.jpg` | Potret Nindya Larasati (`tim-manajemen.html`) | 3:4 (900×1200 px) |
| `09-tim-manajemen.jpg` | Potret Dimas Pratama (`tim-manajemen.html`) | 3:4 (900×1200 px) |
| `10-tim-kolaborasi.jpg` | Budaya kerja tim (`tim-manajemen.html`, `detail-layanan.html`) | 16:9 (1200×675 px) |
| `11-proyek-paviliun.jpg` | Proyek Paviliun Ciumbuleuit (`solusi-industri.html`, `portofolio-proyek.html`) | 16:9 (1200×675 px) |
| `12-proyek-residensial.jpg` | Proyek Rumah Kayu Lembang (`portofolio-proyek.html`) | 4:5 (1200×1500 px) |
| `13-proyek-perpustakaan.jpg` | Proyek Ruang Baca Braga (`keunggulan-standar.html`, `portofolio-proyek.html`) | 3:2 (1400×933 px) |
| `14-kantor-teras.jpg` | Halaman dalam studio (`index.html`, `profil-sejarah.html`) | 4:3 / 3:4 (1200×900 px) |

---

## Panduan Penggantian Kode SEO Aktual per Halaman (10 Halaman)

Setiap potongan **KODE SAAT INI** di bawah ini diambil langsung dari file HTML aktual hasil build final. Gunakan `Ctrl+F` sesuai penanda yang tercantum.

### Halaman: Beranda Perusahaan (`index.html`)

#### 1. Title Tag — `index.html`
- **Cari dengan Ctrl+F**: `<title>`
- **Yang boleh diubah**: teks di antara `<title>` dan `</title>` (panjang ideal 30–60 karakter). **Jangan** menghapus tag pembuka/penutup. Juga perbarui kunci `"meta.home.title"` di `assets/js/translations.js` karena JavaScript menyinkronkan `<title>` saat bahasa diganti.

KODE SAAT INI:
```html
<title>Teras Kreasi — Studio Arsitektur Interior & Identitas Merek</title>
```

KODE PENGGANTI:
```html
<title>GANTI_DENGAN_JUDUL_HALAMAN_DAN_NAMA_BRAND</title>
```
- **Pemeriksaan**: buka halaman di browser, cek teks tab browser serta *View Source* (`Ctrl+U`).

#### 2. Meta Description — `index.html`
- **Cari dengan Ctrl+F**: `name="description"`
- **Yang boleh diubah**: nilai atribut `content="..."` (panjang ideal 120–160 karakter, unik untuk tiap halaman). Perbarui juga kunci `"meta.home.desc"` di `assets/js/translations.js`.

KODE SAAT INI:
```html
<meta name="description" content="Teras Kreasi adalah studio desain ruang, interior kontemporer, dan identitas merek berbasis di Bandung yang memadukan kriya lokal dengan tata ruang manusiawi." />
```

KODE PENGGANTI:
```html
<meta name="description" content="GANTI_DENGAN_DESKRIPSI_UNIK_HALAMAN_BISNIS_ANDA" />
```
- **Pemeriksaan**: pastikan hanya ada satu tag `meta name="description"` dan isinya relevan dengan konten halaman.

#### 3. Meta Robots — `index.html`
- **Cari dengan Ctrl+F**: `name="robots"`
- **Yang boleh diubah**: biarkan `index, follow` untuk produksi publik; ganti ke `noindex, nofollow` hanya jika halaman tidak ingin diindeks Google.

KODE SAAT INI:
```html
<meta name="robots" content="index, follow" />
```

KODE PENGGANTI:
```html
<meta name="robots" content="index, follow" />
```
- **Pemeriksaan**: pastikan website produksi tidak tidak sengaja memakai `noindex`.

#### 4. Canonical URL — `index.html`
- **Cari dengan Ctrl+F**: `rel="canonical"`
- **Yang boleh diubah**: ganti domain demo `https://teraskreasi.id` dengan domain final HTTPS pelanggan. Pertahankan nama path file halaman.

KODE SAAT INI:
```html
<link rel="canonical" href="https://teraskreasi.id/" />
```

KODE PENGGANTI:
```html
<link rel="canonical" href="https://GANTI_DENGAN_DOMAIN_FINAL/" />
```
- **Pemeriksaan**: URL canonical wajib mengarah ke alamat HTTPS final halaman itu sendiri.

#### 5. Open Graph (Pratinjau WhatsApp, Facebook, LinkedIn) — `index.html`
- **Cari dengan Ctrl+F**: `property="og:type"`
- **Yang boleh diubah**: nilai `content` pada `og:site_name`, `og:title`, `og:description`, `og:url`, dan `og:image`. Pastikan gambar `og:image` dapat diakses publik via HTTPS.

KODE SAAT INI:
```html
<meta property="og:type" content="website" />
  <meta property="og:site_name" content="Teras Kreasi" />
  <meta property="og:title" content="Teras Kreasi — Studio Arsitektur Interior & Identitas Merek" />
  <meta property="og:description" content="Teras Kreasi adalah studio desain ruang, interior kontemporer, dan identitas merek berbasis di Bandung yang memadukan kriya lokal dengan tata ruang manusiawi." />
  <meta property="og:url" content="https://teraskreasi.id/" />
  <meta property="og:image" content="https://teraskreasi.id/assets/images/01-hero-studio.jpg" />
  <meta property="og:locale" content="id_ID" />
  <meta property="og:locale:alternate" content="en_US" />
```

KODE PENGGANTI:
```html
  <meta property="og:type" content="website" />
  <meta property="og:site_name" content="GANTI_DENGAN_NAMA_BRAND" />
  <meta property="og:title" content="GANTI_DENGAN_JUDUL_HALAMAN_DAN_NAMA_BRAND" />
  <meta property="og:description" content="GANTI_DENGAN_DESKRIPSI_UNIK_HALAMAN_BISNIS_ANDA" />
  <meta property="og:url" content="https://GANTI_DENGAN_DOMAIN_FINAL/" />
  <meta property="og:image" content="https://GANTI_DENGAN_DOMAIN_FINAL/assets/images/01-hero-studio.jpg" />
  <meta property="og:locale" content="id_ID" />
  <meta property="og:locale:alternate" content="en_US" />
```
- **Pemeriksaan**: setelah tayang di domain final, uji tautan menggunakan *Facebook Sharing Debugger* atau kirim ke WhatsApp pribadi untuk memastikan pratinjau muncul.

#### 6. Twitter / X Card — `index.html`
- **Cari dengan Ctrl+F**: `name="twitter:card"`
- **Yang boleh diubah**: nilai `content` pada `twitter:title`, `twitter:description`, dan `twitter:image`. Pertahankan `summary_large_image`.

KODE SAAT INI:
```html
<meta name="twitter:card" content="summary_large_image" />
  <meta name="twitter:title" content="Teras Kreasi — Studio Arsitektur Interior & Identitas Merek" />
  <meta name="twitter:description" content="Teras Kreasi adalah studio desain ruang, interior kontemporer, dan identitas merek berbasis di Bandung yang memadukan kriya lokal dengan tata ruang manusiawi." />
  <meta name="twitter:image" content="https://teraskreasi.id/assets/images/01-hero-studio.jpg" />
```

KODE PENGGANTI:
```html
  <meta name="twitter:card" content="summary_large_image" />
  <meta name="twitter:title" content="GANTI_DENGAN_JUDUL_HALAMAN_DAN_NAMA_BRAND" />
  <meta name="twitter:description" content="GANTI_DENGAN_DESKRIPSI_UNIK_HALAMAN_BISNIS_ANDA" />
  <meta name="twitter:image" content="https://GANTI_DENGAN_DOMAIN_FINAL/assets/images/01-hero-studio.jpg" />
```
- **Pemeriksaan**: cek konsistensi judul, deskripsi, dan URL gambar dengan blok Open Graph di atas.

#### 7. Structured Data (JSON-LD) — `index.html`
- **Cari dengan Ctrl+F**: `application/ld+json`
- **Yang boleh diubah**: isi string JSON sesuai fakta nyata bisnis (nama, alamat, telepon, email, domain). **Jangan** membuat rating/review palsu dan **jangan** menghapus tanda kutip atau koma JSON yang valid.

KODE SAAT INI:
```html
<script type="application/ld+json">
{
  "@context": "https://schema.org",
  "@type": "Organization",
  "name": "Teras Kreasi",
  "url": "https://teraskreasi.id/",
  "logo": "https://teraskreasi.id/favicon.svg",
  "description": "Studio desain ruang, arsitektur interior kontemporer, dan identitas merek berbasis di Bandung.",
  "address": {
    "@type": "PostalAddress",
    "streetAddress": "Jl. Ciumbuleuit No. 48, Kec. Cidadap",
    "addressLocality": "Bandung",
    "addressRegion": "Jawa Barat",
    "postalCode": "40142",
    "addressCountry": "ID"
  },
  "contactPoint": {
    "@type": "ContactPoint",
    "telephone": "+62-812-3456-7890",
    "contactType": "customer service",
    "email": "halo@teraskreasi.id"
  }
}
  </script>
```

KODE PENGGANTI (sesuaikan field di dalam tanda kutip):
```html
  <script type="application/ld+json">
  {
    "@context": "https://schema.org",
    "@type": "Organization",
    "name": "GANTI_DENGAN_NAMA_BRAND",
    "url": "https://GANTI_DENGAN_DOMAIN_FINAL/"
  }
  </script>
```
- **Pemeriksaan**: tempel URL final atau kode ke *Google Rich Results Test* / *Schema.org Validator* untuk memastikan tidak ada error sintaks JSON.

#### 8. Heading Utama (H1) — `index.html`
- **Cari dengan Ctrl+F**: `<h1`
- **Yang boleh diubah**: teks di dalam tag `<h1>...</h1>` **dan** kunci `data-i18n` terkait di `assets/js/translations.js`. Jangan menghapus atribut `data-i18n` bila fitur bilingual tetap digunakan.

KODE SAAT INI:
```html
<h1 data-i18n="home.hero_title">Merancang ruang yang hangat, fungsional, dan berakar pada kriya lokal.</h1>
```

KODE PENGGANTI (contoh mempertahankan atribut bilingual):
```html
<h1 data-i18n="home.hero_title">GANTI_DENGAN_HEADING_UTAMA_HALAMAN</h1>
```
- **Pemeriksaan**: pastikan hanya ada **1 tag `<h1>`** per halaman.

#### 9. Favicon & Alt Text Gambar Utama — `index.html`
- **Cari dengan Ctrl+F**: `rel="icon"` untuk favicon, dan `<img ` untuk gambar pertama.
- **Yang boleh diubah**: ganti file `favicon.svg` atau ubah atribut `href` jika memakai PNG. Pada tag `<img>`, ganti nilai `alt="..."` dengan deskripsi foto asli sambil mempertahankan `src`, `width`, `height`, `class`, dan `loading`.

KODE SAAT INI (Favicon):
```html
<link rel="icon" type="image/svg+xml" href="favicon.svg" />
```

KODE PENGGANTI (Favicon):
```html
<link rel="icon" type="image/svg+xml" href="favicon.svg" />
```

KODE SAAT INI (Contoh `<img>` pertama pada halaman):
```html
<img class="hero-media" src="assets/images/01-hero-studio.jpg" alt="Interior studio desain Teras Kreasi dengan dinding batu kapur, rak hijau hutan, dan lampu tembaga hangat" width="1600" height="900" fetchpriority="high" />
```

KODE PENGGANTI (Contoh `<img>` dengan alt baru):
```html
<img class="hero-media" src="assets/images/01-hero-studio.jpg" alt="GANTI_DENGAN_DESKRIPSI_FOTO_ASLI_BISNIS" width="1600" height="900" fetchpriority="high" />
```
- **Pemeriksaan**: pastikan gambar tampil tajam, tidak gepeng, dan tidak muncul pesan `404` di Console browser.

---
### Halaman: Profil & Sejarah (`pages/profil-sejarah.html`)

#### 1. Title Tag — `pages/profil-sejarah.html`
- **Cari dengan Ctrl+F**: `<title>`
- **Yang boleh diubah**: teks di antara `<title>` dan `</title>` (panjang ideal 30–60 karakter). **Jangan** menghapus tag pembuka/penutup. Juga perbarui kunci `"meta.profil.title"` di `assets/js/translations.js` karena JavaScript menyinkronkan `<title>` saat bahasa diganti.

KODE SAAT INI:
```html
<title>Profil & Sejarah — Teras Kreasi</title>
```

KODE PENGGANTI:
```html
<title>GANTI_DENGAN_JUDUL_HALAMAN_DAN_NAMA_BRAND</title>
```
- **Pemeriksaan**: buka halaman di browser, cek teks tab browser serta *View Source* (`Ctrl+U`).

#### 2. Meta Description — `pages/profil-sejarah.html`
- **Cari dengan Ctrl+F**: `name="description"`
- **Yang boleh diubah**: nilai atribut `content="..."` (panjang ideal 120–160 karakter, unik untuk tiap halaman). Perbarui juga kunci `"meta.profil.desc"` di `assets/js/translations.js`.

KODE SAAT INI:
```html
<meta name="description" content="Kenali perjalanan, visi, misi, nilai merek, serta filosofi kriya kontemporer Teras Kreasi sejak berdiri pada 2016 di Bandung." />
```

KODE PENGGANTI:
```html
<meta name="description" content="GANTI_DENGAN_DESKRIPSI_UNIK_HALAMAN_BISNIS_ANDA" />
```
- **Pemeriksaan**: pastikan hanya ada satu tag `meta name="description"` dan isinya relevan dengan konten halaman.

#### 3. Meta Robots — `pages/profil-sejarah.html`
- **Cari dengan Ctrl+F**: `name="robots"`
- **Yang boleh diubah**: biarkan `index, follow` untuk produksi publik; ganti ke `noindex, nofollow` hanya jika halaman tidak ingin diindeks Google.

KODE SAAT INI:
```html
<meta name="robots" content="index, follow" />
```

KODE PENGGANTI:
```html
<meta name="robots" content="index, follow" />
```
- **Pemeriksaan**: pastikan website produksi tidak tidak sengaja memakai `noindex`.

#### 4. Canonical URL — `pages/profil-sejarah.html`
- **Cari dengan Ctrl+F**: `rel="canonical"`
- **Yang boleh diubah**: ganti domain demo `https://teraskreasi.id` dengan domain final HTTPS pelanggan. Pertahankan nama path file halaman.

KODE SAAT INI:
```html
<link rel="canonical" href="https://teraskreasi.id/pages/profil-sejarah.html" />
```

KODE PENGGANTI:
```html
<link rel="canonical" href="https://GANTI_DENGAN_DOMAIN_FINAL/pages/profil-sejarah.html" />
```
- **Pemeriksaan**: URL canonical wajib mengarah ke alamat HTTPS final halaman itu sendiri.

#### 5. Open Graph (Pratinjau WhatsApp, Facebook, LinkedIn) — `pages/profil-sejarah.html`
- **Cari dengan Ctrl+F**: `property="og:type"`
- **Yang boleh diubah**: nilai `content` pada `og:site_name`, `og:title`, `og:description`, `og:url`, dan `og:image`. Pastikan gambar `og:image` dapat diakses publik via HTTPS.

KODE SAAT INI:
```html
<meta property="og:type" content="website" />
  <meta property="og:site_name" content="Teras Kreasi" />
  <meta property="og:title" content="Profil & Sejarah — Teras Kreasi" />
  <meta property="og:description" content="Kenali perjalanan, visi, misi, nilai merek, serta filosofi kriya kontemporer Teras Kreasi sejak berdiri pada 2016 di Bandung." />
  <meta property="og:url" content="https://teraskreasi.id/pages/profil-sejarah.html" />
  <meta property="og:image" content="https://teraskreasi.id/assets/images/01-hero-studio.jpg" />
  <meta property="og:locale" content="id_ID" />
  <meta property="og:locale:alternate" content="en_US" />
```

KODE PENGGANTI:
```html
  <meta property="og:type" content="website" />
  <meta property="og:site_name" content="GANTI_DENGAN_NAMA_BRAND" />
  <meta property="og:title" content="GANTI_DENGAN_JUDUL_HALAMAN_DAN_NAMA_BRAND" />
  <meta property="og:description" content="GANTI_DENGAN_DESKRIPSI_UNIK_HALAMAN_BISNIS_ANDA" />
  <meta property="og:url" content="https://GANTI_DENGAN_DOMAIN_FINAL/pages/profil-sejarah.html" />
  <meta property="og:image" content="https://GANTI_DENGAN_DOMAIN_FINAL/assets/images/01-hero-studio.jpg" />
  <meta property="og:locale" content="id_ID" />
  <meta property="og:locale:alternate" content="en_US" />
```
- **Pemeriksaan**: setelah tayang di domain final, uji tautan menggunakan *Facebook Sharing Debugger* atau kirim ke WhatsApp pribadi untuk memastikan pratinjau muncul.

#### 6. Twitter / X Card — `pages/profil-sejarah.html`
- **Cari dengan Ctrl+F**: `name="twitter:card"`
- **Yang boleh diubah**: nilai `content` pada `twitter:title`, `twitter:description`, dan `twitter:image`. Pertahankan `summary_large_image`.

KODE SAAT INI:
```html
<meta name="twitter:card" content="summary_large_image" />
  <meta name="twitter:title" content="Profil & Sejarah — Teras Kreasi" />
  <meta name="twitter:description" content="Kenali perjalanan, visi, misi, nilai merek, serta filosofi kriya kontemporer Teras Kreasi sejak berdiri pada 2016 di Bandung." />
  <meta name="twitter:image" content="https://teraskreasi.id/assets/images/01-hero-studio.jpg" />
```

KODE PENGGANTI:
```html
  <meta name="twitter:card" content="summary_large_image" />
  <meta name="twitter:title" content="GANTI_DENGAN_JUDUL_HALAMAN_DAN_NAMA_BRAND" />
  <meta name="twitter:description" content="GANTI_DENGAN_DESKRIPSI_UNIK_HALAMAN_BISNIS_ANDA" />
  <meta name="twitter:image" content="https://GANTI_DENGAN_DOMAIN_FINAL/assets/images/01-hero-studio.jpg" />
```
- **Pemeriksaan**: cek konsistensi judul, deskripsi, dan URL gambar dengan blok Open Graph di atas.

#### 7. Structured Data (JSON-LD) — `pages/profil-sejarah.html`
- **Cari dengan Ctrl+F**: `application/ld+json`
- **Yang boleh diubah**: isi string JSON sesuai fakta nyata bisnis (nama, alamat, telepon, email, domain). **Jangan** membuat rating/review palsu dan **jangan** menghapus tanda kutip atau koma JSON yang valid.

KODE SAAT INI:
```html
<script type="application/ld+json">
{
  "@context": "https://schema.org",
  "@type": "AboutPage",
  "name": "Profil & Sejarah — Teras Kreasi",
  "url": "https://teraskreasi.id/pages/profil-sejarah.html"
}
  </script>
```

KODE PENGGANTI (sesuaikan field di dalam tanda kutip):
```html
  <script type="application/ld+json">
  {
    "@context": "https://schema.org",
    "@type": "Organization",
    "name": "GANTI_DENGAN_NAMA_BRAND",
    "url": "https://GANTI_DENGAN_DOMAIN_FINAL/pages/profil-sejarah.html"
  }
  </script>
```
- **Pemeriksaan**: tempel URL final atau kode ke *Google Rich Results Test* / *Schema.org Validator* untuk memastikan tidak ada error sintaks JSON.

#### 8. Heading Utama (H1) — `pages/profil-sejarah.html`
- **Cari dengan Ctrl+F**: `<h1`
- **Yang boleh diubah**: teks di dalam tag `<h1>...</h1>` **dan** kunci `data-i18n` terkait di `assets/js/translations.js`. Jangan menghapus atribut `data-i18n` bila fitur bilingual tetap digunakan.

KODE SAAT INI:
```html
<h1 style="max-width:20ch;" data-i18n="profil.title">Berawal dari meja kerja kecil di Ciumbuleuit menuju studio lintas disiplin.</h1>
```

KODE PENGGANTI (contoh mempertahankan atribut bilingual):
```html
<h1 data-i18n="profil.title">GANTI_DENGAN_HEADING_UTAMA_HALAMAN</h1>
```
- **Pemeriksaan**: pastikan hanya ada **1 tag `<h1>`** per halaman.

#### 9. Favicon & Alt Text Gambar Utama — `pages/profil-sejarah.html`
- **Cari dengan Ctrl+F**: `rel="icon"` untuk favicon, dan `<img ` untuk gambar pertama.
- **Yang boleh diubah**: ganti file `favicon.svg` atau ubah atribut `href` jika memakai PNG. Pada tag `<img>`, ganti nilai `alt="..."` dengan deskripsi foto asli sambil mempertahankan `src`, `width`, `height`, `class`, dan `loading`.

KODE SAAT INI (Favicon):
```html
<link rel="icon" type="image/svg+xml" href="../favicon.svg" />
```

KODE PENGGANTI (Favicon):
```html
<link rel="icon" type="image/svg+xml" href="../favicon.svg" />
```

KODE SAAT INI (Contoh `<img>` pertama pada halaman):
```html
<img src="../assets/images/02-profil-craft.jpg" alt="Arsitek Teras Kreasi meninjau sampel material batu alam, keramik hijau hutan, dan tembaga" width="1200" height="900" loading="lazy" />
```

KODE PENGGANTI (Contoh `<img>` dengan alt baru):
```html
<img src="../assets/images/02-profil-craft.jpg" alt="GANTI_DENGAN_DESKRIPSI_FOTO_ASLI_BISNIS" width="1200" height="900" loading="lazy" />
```
- **Pemeriksaan**: pastikan gambar tampil tajam, tidak gepeng, dan tidak muncul pesan `404` di Console browser.

---
### Halaman: Tim & Manajemen (`pages/tim-manajemen.html`)

#### 1. Title Tag — `pages/tim-manajemen.html`
- **Cari dengan Ctrl+F**: `<title>`
- **Yang boleh diubah**: teks di antara `<title>` dan `</title>` (panjang ideal 30–60 karakter). **Jangan** menghapus tag pembuka/penutup. Juga perbarui kunci `"meta.tim.title"` di `assets/js/translations.js` karena JavaScript menyinkronkan `<title>` saat bahasa diganti.

KODE SAAT INI:
```html
<title>Tim & Manajemen — Teras Kreasi</title>
```

KODE PENGGANTI:
```html
<title>GANTI_DENGAN_JUDUL_HALAMAN_DAN_NAMA_BRAND</title>
```
- **Pemeriksaan**: buka halaman di browser, cek teks tab browser serta *View Source* (`Ctrl+U`).

#### 2. Meta Description — `pages/tim-manajemen.html`
- **Cari dengan Ctrl+F**: `name="description"`
- **Yang boleh diubah**: nilai atribut `content="..."` (panjang ideal 120–160 karakter, unik untuk tiap halaman). Perbarui juga kunci `"meta.tim.desc"` di `assets/js/translations.js`.

KODE SAAT INI:
```html
<meta name="description" content="Temui jajaran pimpinan, arsitek interior, desainer merek, dan manajer proyek yang mengawal kualitas setiap karya Teras Kreasi." />
```

KODE PENGGANTI:
```html
<meta name="description" content="GANTI_DENGAN_DESKRIPSI_UNIK_HALAMAN_BISNIS_ANDA" />
```
- **Pemeriksaan**: pastikan hanya ada satu tag `meta name="description"` dan isinya relevan dengan konten halaman.

#### 3. Meta Robots — `pages/tim-manajemen.html`
- **Cari dengan Ctrl+F**: `name="robots"`
- **Yang boleh diubah**: biarkan `index, follow` untuk produksi publik; ganti ke `noindex, nofollow` hanya jika halaman tidak ingin diindeks Google.

KODE SAAT INI:
```html
<meta name="robots" content="index, follow" />
```

KODE PENGGANTI:
```html
<meta name="robots" content="index, follow" />
```
- **Pemeriksaan**: pastikan website produksi tidak tidak sengaja memakai `noindex`.

#### 4. Canonical URL — `pages/tim-manajemen.html`
- **Cari dengan Ctrl+F**: `rel="canonical"`
- **Yang boleh diubah**: ganti domain demo `https://teraskreasi.id` dengan domain final HTTPS pelanggan. Pertahankan nama path file halaman.

KODE SAAT INI:
```html
<link rel="canonical" href="https://teraskreasi.id/pages/tim-manajemen.html" />
```

KODE PENGGANTI:
```html
<link rel="canonical" href="https://GANTI_DENGAN_DOMAIN_FINAL/pages/tim-manajemen.html" />
```
- **Pemeriksaan**: URL canonical wajib mengarah ke alamat HTTPS final halaman itu sendiri.

#### 5. Open Graph (Pratinjau WhatsApp, Facebook, LinkedIn) — `pages/tim-manajemen.html`
- **Cari dengan Ctrl+F**: `property="og:type"`
- **Yang boleh diubah**: nilai `content` pada `og:site_name`, `og:title`, `og:description`, `og:url`, dan `og:image`. Pastikan gambar `og:image` dapat diakses publik via HTTPS.

KODE SAAT INI:
```html
<meta property="og:type" content="website" />
  <meta property="og:site_name" content="Teras Kreasi" />
  <meta property="og:title" content="Tim & Manajemen — Teras Kreasi" />
  <meta property="og:description" content="Temui jajaran pimpinan, arsitek interior, desainer merek, dan manajer proyek yang mengawal kualitas setiap karya Teras Kreasi." />
  <meta property="og:url" content="https://teraskreasi.id/pages/tim-manajemen.html" />
  <meta property="og:image" content="https://teraskreasi.id/assets/images/01-hero-studio.jpg" />
  <meta property="og:locale" content="id_ID" />
  <meta property="og:locale:alternate" content="en_US" />
```

KODE PENGGANTI:
```html
  <meta property="og:type" content="website" />
  <meta property="og:site_name" content="GANTI_DENGAN_NAMA_BRAND" />
  <meta property="og:title" content="GANTI_DENGAN_JUDUL_HALAMAN_DAN_NAMA_BRAND" />
  <meta property="og:description" content="GANTI_DENGAN_DESKRIPSI_UNIK_HALAMAN_BISNIS_ANDA" />
  <meta property="og:url" content="https://GANTI_DENGAN_DOMAIN_FINAL/pages/tim-manajemen.html" />
  <meta property="og:image" content="https://GANTI_DENGAN_DOMAIN_FINAL/assets/images/01-hero-studio.jpg" />
  <meta property="og:locale" content="id_ID" />
  <meta property="og:locale:alternate" content="en_US" />
```
- **Pemeriksaan**: setelah tayang di domain final, uji tautan menggunakan *Facebook Sharing Debugger* atau kirim ke WhatsApp pribadi untuk memastikan pratinjau muncul.

#### 6. Twitter / X Card — `pages/tim-manajemen.html`
- **Cari dengan Ctrl+F**: `name="twitter:card"`
- **Yang boleh diubah**: nilai `content` pada `twitter:title`, `twitter:description`, dan `twitter:image`. Pertahankan `summary_large_image`.

KODE SAAT INI:
```html
<meta name="twitter:card" content="summary_large_image" />
  <meta name="twitter:title" content="Tim & Manajemen — Teras Kreasi" />
  <meta name="twitter:description" content="Temui jajaran pimpinan, arsitek interior, desainer merek, dan manajer proyek yang mengawal kualitas setiap karya Teras Kreasi." />
  <meta name="twitter:image" content="https://teraskreasi.id/assets/images/01-hero-studio.jpg" />
```

KODE PENGGANTI:
```html
  <meta name="twitter:card" content="summary_large_image" />
  <meta name="twitter:title" content="GANTI_DENGAN_JUDUL_HALAMAN_DAN_NAMA_BRAND" />
  <meta name="twitter:description" content="GANTI_DENGAN_DESKRIPSI_UNIK_HALAMAN_BISNIS_ANDA" />
  <meta name="twitter:image" content="https://GANTI_DENGAN_DOMAIN_FINAL/assets/images/01-hero-studio.jpg" />
```
- **Pemeriksaan**: cek konsistensi judul, deskripsi, dan URL gambar dengan blok Open Graph di atas.

#### 7. Structured Data (JSON-LD) — `pages/tim-manajemen.html`
- **Cari dengan Ctrl+F**: `application/ld+json`
- **Yang boleh diubah**: isi string JSON sesuai fakta nyata bisnis (nama, alamat, telepon, email, domain). **Jangan** membuat rating/review palsu dan **jangan** menghapus tanda kutip atau koma JSON yang valid.

KODE SAAT INI:
```html
<script type="application/ld+json">
{
  "@context": "https://schema.org",
  "@type": "AboutPage",
  "name": "Tim & Manajemen — Teras Kreasi",
  "url": "https://teraskreasi.id/pages/tim-manajemen.html"
}
  </script>
```

KODE PENGGANTI (sesuaikan field di dalam tanda kutip):
```html
  <script type="application/ld+json">
  {
    "@context": "https://schema.org",
    "@type": "Organization",
    "name": "GANTI_DENGAN_NAMA_BRAND",
    "url": "https://GANTI_DENGAN_DOMAIN_FINAL/pages/tim-manajemen.html"
  }
  </script>
```
- **Pemeriksaan**: tempel URL final atau kode ke *Google Rich Results Test* / *Schema.org Validator* untuk memastikan tidak ada error sintaks JSON.

#### 8. Heading Utama (H1) — `pages/tim-manajemen.html`
- **Cari dengan Ctrl+F**: `<h1`
- **Yang boleh diubah**: teks di dalam tag `<h1>...</h1>` **dan** kunci `data-i18n` terkait di `assets/js/translations.js`. Jangan menghapus atribut `data-i18n` bila fitur bilingual tetap digunakan.

KODE SAAT INI:
```html
<h1 style="max-width:20ch;" data-i18n="tim.title">Orang-orang di balik detail cahaya, sambungan kayu, dan ketepatan jadwal.</h1>
```

KODE PENGGANTI (contoh mempertahankan atribut bilingual):
```html
<h1 data-i18n="tim.title">GANTI_DENGAN_HEADING_UTAMA_HALAMAN</h1>
```
- **Pemeriksaan**: pastikan hanya ada **1 tag `<h1>`** per halaman.

#### 9. Favicon & Alt Text Gambar Utama — `pages/tim-manajemen.html`
- **Cari dengan Ctrl+F**: `rel="icon"` untuk favicon, dan `<img ` untuk gambar pertama.
- **Yang boleh diubah**: ganti file `favicon.svg` atau ubah atribut `href` jika memakai PNG. Pada tag `<img>`, ganti nilai `alt="..."` dengan deskripsi foto asli sambil mempertahankan `src`, `width`, `height`, `class`, dan `loading`.

KODE SAAT INI (Favicon):
```html
<link rel="icon" type="image/svg+xml" href="../favicon.svg" />
```

KODE PENGGANTI (Favicon):
```html
<link rel="icon" type="image/svg+xml" href="../favicon.svg" />
```

KODE SAAT INI (Contoh `<img>` pertama pada halaman):
```html
<img src="../assets/images/07-tim-direktur.jpg" alt="Potret Rakha Mahendra, Pendiri dan Direktur Kreatif Teras Kreasi" width="900" height="1200" loading="lazy" />
```

KODE PENGGANTI (Contoh `<img>` dengan alt baru):
```html
<img src="../assets/images/07-tim-direktur.jpg" alt="GANTI_DENGAN_DESKRIPSI_FOTO_ASLI_BISNIS" width="900" height="1200" loading="lazy" />
```
- **Pemeriksaan**: pastikan gambar tampil tajam, tidak gepeng, dan tidak muncul pesan `404` di Console browser.

---
### Halaman: Layanan Utama (`pages/layanan-utama.html`)

#### 1. Title Tag — `pages/layanan-utama.html`
- **Cari dengan Ctrl+F**: `<title>`
- **Yang boleh diubah**: teks di antara `<title>` dan `</title>` (panjang ideal 30–60 karakter). **Jangan** menghapus tag pembuka/penutup. Juga perbarui kunci `"meta.layanan.title"` di `assets/js/translations.js` karena JavaScript menyinkronkan `<title>` saat bahasa diganti.

KODE SAAT INI:
```html
<title>Layanan Utama & Skema Kerja — Teras Kreasi</title>
```

KODE PENGGANTI:
```html
<title>GANTI_DENGAN_JUDUL_HALAMAN_DAN_NAMA_BRAND</title>
```
- **Pemeriksaan**: buka halaman di browser, cek teks tab browser serta *View Source* (`Ctrl+U`).

#### 2. Meta Description — `pages/layanan-utama.html`
- **Cari dengan Ctrl+F**: `name="description"`
- **Yang boleh diubah**: nilai atribut `content="..."` (panjang ideal 120–160 karakter, unik untuk tiap halaman). Perbarui juga kunci `"meta.layanan.desc"` di `assets/js/translations.js`.

KODE SAAT INI:
```html
<meta name="description" content="Jelajahi kelompok layanan Teras Kreasi: Arsitektur Interior, Identitas Ruang & Merek, Kurasi Kriya Material, dan estimasi paket kerja sama." />
```

KODE PENGGANTI:
```html
<meta name="description" content="GANTI_DENGAN_DESKRIPSI_UNIK_HALAMAN_BISNIS_ANDA" />
```
- **Pemeriksaan**: pastikan hanya ada satu tag `meta name="description"` dan isinya relevan dengan konten halaman.

#### 3. Meta Robots — `pages/layanan-utama.html`
- **Cari dengan Ctrl+F**: `name="robots"`
- **Yang boleh diubah**: biarkan `index, follow` untuk produksi publik; ganti ke `noindex, nofollow` hanya jika halaman tidak ingin diindeks Google.

KODE SAAT INI:
```html
<meta name="robots" content="index, follow" />
```

KODE PENGGANTI:
```html
<meta name="robots" content="index, follow" />
```
- **Pemeriksaan**: pastikan website produksi tidak tidak sengaja memakai `noindex`.

#### 4. Canonical URL — `pages/layanan-utama.html`
- **Cari dengan Ctrl+F**: `rel="canonical"`
- **Yang boleh diubah**: ganti domain demo `https://teraskreasi.id` dengan domain final HTTPS pelanggan. Pertahankan nama path file halaman.

KODE SAAT INI:
```html
<link rel="canonical" href="https://teraskreasi.id/pages/layanan-utama.html" />
```

KODE PENGGANTI:
```html
<link rel="canonical" href="https://GANTI_DENGAN_DOMAIN_FINAL/pages/layanan-utama.html" />
```
- **Pemeriksaan**: URL canonical wajib mengarah ke alamat HTTPS final halaman itu sendiri.

#### 5. Open Graph (Pratinjau WhatsApp, Facebook, LinkedIn) — `pages/layanan-utama.html`
- **Cari dengan Ctrl+F**: `property="og:type"`
- **Yang boleh diubah**: nilai `content` pada `og:site_name`, `og:title`, `og:description`, `og:url`, dan `og:image`. Pastikan gambar `og:image` dapat diakses publik via HTTPS.

KODE SAAT INI:
```html
<meta property="og:type" content="website" />
  <meta property="og:site_name" content="Teras Kreasi" />
  <meta property="og:title" content="Layanan Utama & Skema Kerja — Teras Kreasi" />
  <meta property="og:description" content="Jelajahi kelompok layanan Teras Kreasi: Arsitektur Interior, Identitas Ruang & Merek, Kurasi Kriya Material, dan estimasi paket kerja sama." />
  <meta property="og:url" content="https://teraskreasi.id/pages/layanan-utama.html" />
  <meta property="og:image" content="https://teraskreasi.id/assets/images/01-hero-studio.jpg" />
  <meta property="og:locale" content="id_ID" />
  <meta property="og:locale:alternate" content="en_US" />
```

KODE PENGGANTI:
```html
  <meta property="og:type" content="website" />
  <meta property="og:site_name" content="GANTI_DENGAN_NAMA_BRAND" />
  <meta property="og:title" content="GANTI_DENGAN_JUDUL_HALAMAN_DAN_NAMA_BRAND" />
  <meta property="og:description" content="GANTI_DENGAN_DESKRIPSI_UNIK_HALAMAN_BISNIS_ANDA" />
  <meta property="og:url" content="https://GANTI_DENGAN_DOMAIN_FINAL/pages/layanan-utama.html" />
  <meta property="og:image" content="https://GANTI_DENGAN_DOMAIN_FINAL/assets/images/01-hero-studio.jpg" />
  <meta property="og:locale" content="id_ID" />
  <meta property="og:locale:alternate" content="en_US" />
```
- **Pemeriksaan**: setelah tayang di domain final, uji tautan menggunakan *Facebook Sharing Debugger* atau kirim ke WhatsApp pribadi untuk memastikan pratinjau muncul.

#### 6. Twitter / X Card — `pages/layanan-utama.html`
- **Cari dengan Ctrl+F**: `name="twitter:card"`
- **Yang boleh diubah**: nilai `content` pada `twitter:title`, `twitter:description`, dan `twitter:image`. Pertahankan `summary_large_image`.

KODE SAAT INI:
```html
<meta name="twitter:card" content="summary_large_image" />
  <meta name="twitter:title" content="Layanan Utama & Skema Kerja — Teras Kreasi" />
  <meta name="twitter:description" content="Jelajahi kelompok layanan Teras Kreasi: Arsitektur Interior, Identitas Ruang & Merek, Kurasi Kriya Material, dan estimasi paket kerja sama." />
  <meta name="twitter:image" content="https://teraskreasi.id/assets/images/01-hero-studio.jpg" />
```

KODE PENGGANTI:
```html
  <meta name="twitter:card" content="summary_large_image" />
  <meta name="twitter:title" content="GANTI_DENGAN_JUDUL_HALAMAN_DAN_NAMA_BRAND" />
  <meta name="twitter:description" content="GANTI_DENGAN_DESKRIPSI_UNIK_HALAMAN_BISNIS_ANDA" />
  <meta name="twitter:image" content="https://GANTI_DENGAN_DOMAIN_FINAL/assets/images/01-hero-studio.jpg" />
```
- **Pemeriksaan**: cek konsistensi judul, deskripsi, dan URL gambar dengan blok Open Graph di atas.

#### 7. Structured Data (JSON-LD) — `pages/layanan-utama.html`
- **Cari dengan Ctrl+F**: `application/ld+json`
- **Yang boleh diubah**: isi string JSON sesuai fakta nyata bisnis (nama, alamat, telepon, email, domain). **Jangan** membuat rating/review palsu dan **jangan** menghapus tanda kutip atau koma JSON yang valid.

KODE SAAT INI:
```html
<script type="application/ld+json">
{
  "@context": "https://schema.org",
  "@type": "Service",
  "name": "Layanan Desain Ruang & Merek Teras Kreasi",
  "provider": {
    "@type": "Organization",
    "name": "Teras Kreasi"
  }
}
  </script>
```

KODE PENGGANTI (sesuaikan field di dalam tanda kutip):
```html
  <script type="application/ld+json">
  {
    "@context": "https://schema.org",
    "@type": "Organization",
    "name": "GANTI_DENGAN_NAMA_BRAND",
    "url": "https://GANTI_DENGAN_DOMAIN_FINAL/pages/layanan-utama.html"
  }
  </script>
```
- **Pemeriksaan**: tempel URL final atau kode ke *Google Rich Results Test* / *Schema.org Validator* untuk memastikan tidak ada error sintaks JSON.

#### 8. Heading Utama (H1) — `pages/layanan-utama.html`
- **Cari dengan Ctrl+F**: `<h1`
- **Yang boleh diubah**: teks di dalam tag `<h1>...</h1>` **dan** kunci `data-i18n` terkait di `assets/js/translations.js`. Jangan menghapus atribut `data-i18n` bila fitur bilingual tetap digunakan.

KODE SAAT INI:
```html
<h1 style="max-width:20ch;" data-i18n="layanan.title">Solusi terstruktur bagi brand yang mengutamakan karakter dan umur panjang ruang.</h1>
```

KODE PENGGANTI (contoh mempertahankan atribut bilingual):
```html
<h1 data-i18n="layanan.title">GANTI_DENGAN_HEADING_UTAMA_HALAMAN</h1>
```
- **Pemeriksaan**: pastikan hanya ada **1 tag `<h1>`** per halaman.

#### 9. Favicon & Alt Text Gambar Utama — `pages/layanan-utama.html`
- **Cari dengan Ctrl+F**: `rel="icon"` untuk favicon, dan `<img ` untuk gambar pertama.
- **Yang boleh diubah**: ganti file `favicon.svg` atau ubah atribut `href` jika memakai PNG. Pada tag `<img>`, ganti nilai `alt="..."` dengan deskripsi foto asli sambil mempertahankan `src`, `width`, `height`, `class`, dan `loading`.

KODE SAAT INI (Favicon):
```html
<link rel="icon" type="image/svg+xml" href="../favicon.svg" />
```

KODE PENGGANTI (Favicon):
```html
<link rel="icon" type="image/svg+xml" href="../favicon.svg" />
```

KODE SAAT INI (Contoh `<img>` pertama pada halaman):
```html
<img src="../assets/images/05-layanan-board.jpg" alt="Papan material arsitektur interior di atas kertas katun berisi denah, batu kapur, linen hijau hutan, dan kayu walnut" width="1200" height="900" loading="lazy" />
```

KODE PENGGANTI (Contoh `<img>` dengan alt baru):
```html
<img src="../assets/images/05-layanan-board.jpg" alt="GANTI_DENGAN_DESKRIPSI_FOTO_ASLI_BISNIS" width="1200" height="900" loading="lazy" />
```
- **Pemeriksaan**: pastikan gambar tampil tajam, tidak gepeng, dan tidak muncul pesan `404` di Console browser.

---
### Halaman: Detail Layanan (`pages/detail-layanan.html`)

#### 1. Title Tag — `pages/detail-layanan.html`
- **Cari dengan Ctrl+F**: `<title>`
- **Yang boleh diubah**: teks di antara `<title>` dan `</title>` (panjang ideal 30–60 karakter). **Jangan** menghapus tag pembuka/penutup. Juga perbarui kunci `"meta.detail.title"` di `assets/js/translations.js` karena JavaScript menyinkronkan `<title>` saat bahasa diganti.

KODE SAAT INI:
```html
<title>Detail Layanan & Proses Kerja — Teras Kreasi</title>
```

KODE PENGGANTI:
```html
<title>GANTI_DENGAN_JUDUL_HALAMAN_DAN_NAMA_BRAND</title>
```
- **Pemeriksaan**: buka halaman di browser, cek teks tab browser serta *View Source* (`Ctrl+U`).

#### 2. Meta Description — `pages/detail-layanan.html`
- **Cari dengan Ctrl+F**: `name="description"`
- **Yang boleh diubah**: nilai atribut `content="..."` (panjang ideal 120–160 karakter, unik untuk tiap halaman). Perbarui juga kunci `"meta.detail.desc"` di `assets/js/translations.js`.

KODE SAAT INI:
```html
<meta name="description" content="Pelajari ruang lingkup, tahapan kerja, keluaran dokumen, serta persyaratan awal sebelum memulai kolaborasi desain bersama Teras Kreasi." />
```

KODE PENGGANTI:
```html
<meta name="description" content="GANTI_DENGAN_DESKRIPSI_UNIK_HALAMAN_BISNIS_ANDA" />
```
- **Pemeriksaan**: pastikan hanya ada satu tag `meta name="description"` dan isinya relevan dengan konten halaman.

#### 3. Meta Robots — `pages/detail-layanan.html`
- **Cari dengan Ctrl+F**: `name="robots"`
- **Yang boleh diubah**: biarkan `index, follow` untuk produksi publik; ganti ke `noindex, nofollow` hanya jika halaman tidak ingin diindeks Google.

KODE SAAT INI:
```html
<meta name="robots" content="index, follow" />
```

KODE PENGGANTI:
```html
<meta name="robots" content="index, follow" />
```
- **Pemeriksaan**: pastikan website produksi tidak tidak sengaja memakai `noindex`.

#### 4. Canonical URL — `pages/detail-layanan.html`
- **Cari dengan Ctrl+F**: `rel="canonical"`
- **Yang boleh diubah**: ganti domain demo `https://teraskreasi.id` dengan domain final HTTPS pelanggan. Pertahankan nama path file halaman.

KODE SAAT INI:
```html
<link rel="canonical" href="https://teraskreasi.id/pages/detail-layanan.html" />
```

KODE PENGGANTI:
```html
<link rel="canonical" href="https://GANTI_DENGAN_DOMAIN_FINAL/pages/detail-layanan.html" />
```
- **Pemeriksaan**: URL canonical wajib mengarah ke alamat HTTPS final halaman itu sendiri.

#### 5. Open Graph (Pratinjau WhatsApp, Facebook, LinkedIn) — `pages/detail-layanan.html`
- **Cari dengan Ctrl+F**: `property="og:type"`
- **Yang boleh diubah**: nilai `content` pada `og:site_name`, `og:title`, `og:description`, `og:url`, dan `og:image`. Pastikan gambar `og:image` dapat diakses publik via HTTPS.

KODE SAAT INI:
```html
<meta property="og:type" content="website" />
  <meta property="og:site_name" content="Teras Kreasi" />
  <meta property="og:title" content="Detail Layanan & Proses Kerja — Teras Kreasi" />
  <meta property="og:description" content="Pelajari ruang lingkup, tahapan kerja, keluaran dokumen, serta persyaratan awal sebelum memulai kolaborasi desain bersama Teras Kreasi." />
  <meta property="og:url" content="https://teraskreasi.id/pages/detail-layanan.html" />
  <meta property="og:image" content="https://teraskreasi.id/assets/images/01-hero-studio.jpg" />
  <meta property="og:locale" content="id_ID" />
  <meta property="og:locale:alternate" content="en_US" />
```

KODE PENGGANTI:
```html
  <meta property="og:type" content="website" />
  <meta property="og:site_name" content="GANTI_DENGAN_NAMA_BRAND" />
  <meta property="og:title" content="GANTI_DENGAN_JUDUL_HALAMAN_DAN_NAMA_BRAND" />
  <meta property="og:description" content="GANTI_DENGAN_DESKRIPSI_UNIK_HALAMAN_BISNIS_ANDA" />
  <meta property="og:url" content="https://GANTI_DENGAN_DOMAIN_FINAL/pages/detail-layanan.html" />
  <meta property="og:image" content="https://GANTI_DENGAN_DOMAIN_FINAL/assets/images/01-hero-studio.jpg" />
  <meta property="og:locale" content="id_ID" />
  <meta property="og:locale:alternate" content="en_US" />
```
- **Pemeriksaan**: setelah tayang di domain final, uji tautan menggunakan *Facebook Sharing Debugger* atau kirim ke WhatsApp pribadi untuk memastikan pratinjau muncul.

#### 6. Twitter / X Card — `pages/detail-layanan.html`
- **Cari dengan Ctrl+F**: `name="twitter:card"`
- **Yang boleh diubah**: nilai `content` pada `twitter:title`, `twitter:description`, dan `twitter:image`. Pertahankan `summary_large_image`.

KODE SAAT INI:
```html
<meta name="twitter:card" content="summary_large_image" />
  <meta name="twitter:title" content="Detail Layanan & Proses Kerja — Teras Kreasi" />
  <meta name="twitter:description" content="Pelajari ruang lingkup, tahapan kerja, keluaran dokumen, serta persyaratan awal sebelum memulai kolaborasi desain bersama Teras Kreasi." />
  <meta name="twitter:image" content="https://teraskreasi.id/assets/images/01-hero-studio.jpg" />
```

KODE PENGGANTI:
```html
  <meta name="twitter:card" content="summary_large_image" />
  <meta name="twitter:title" content="GANTI_DENGAN_JUDUL_HALAMAN_DAN_NAMA_BRAND" />
  <meta name="twitter:description" content="GANTI_DENGAN_DESKRIPSI_UNIK_HALAMAN_BISNIS_ANDA" />
  <meta name="twitter:image" content="https://GANTI_DENGAN_DOMAIN_FINAL/assets/images/01-hero-studio.jpg" />
```
- **Pemeriksaan**: cek konsistensi judul, deskripsi, dan URL gambar dengan blok Open Graph di atas.

#### 7. Structured Data (JSON-LD) — `pages/detail-layanan.html`
- **Cari dengan Ctrl+F**: `application/ld+json`
- **Yang boleh diubah**: isi string JSON sesuai fakta nyata bisnis (nama, alamat, telepon, email, domain). **Jangan** membuat rating/review palsu dan **jangan** menghapus tanda kutip atau koma JSON yang valid.

KODE SAAT INI:
```html
<script type="application/ld+json">
{
  "@context": "https://schema.org",
  "@type": "WebPage",
  "name": "Detail Layanan — Teras Kreasi",
  "url": "https://teraskreasi.id/pages/detail-layanan.html"
}
  </script>
```

KODE PENGGANTI (sesuaikan field di dalam tanda kutip):
```html
  <script type="application/ld+json">
  {
    "@context": "https://schema.org",
    "@type": "Organization",
    "name": "GANTI_DENGAN_NAMA_BRAND",
    "url": "https://GANTI_DENGAN_DOMAIN_FINAL/pages/detail-layanan.html"
  }
  </script>
```
- **Pemeriksaan**: tempel URL final atau kode ke *Google Rich Results Test* / *Schema.org Validator* untuk memastikan tidak ada error sintaks JSON.

#### 8. Heading Utama (H1) — `pages/detail-layanan.html`
- **Cari dengan Ctrl+F**: `<h1`
- **Yang boleh diubah**: teks di dalam tag `<h1>...</h1>` **dan** kunci `data-i18n` terkait di `assets/js/translations.js`. Jangan menghapus atribut `data-i18n` bila fitur bilingual tetap digunakan.

KODE SAAT INI:
```html
<h1 style="max-width:20ch;" data-i18n="detail.title">Ruang lingkup jelas, proses terukur, dan dokumen yang siap dieksekusi.</h1>
```

KODE PENGGANTI (contoh mempertahankan atribut bilingual):
```html
<h1 data-i18n="detail.title">GANTI_DENGAN_HEADING_UTAMA_HALAMAN</h1>
```
- **Pemeriksaan**: pastikan hanya ada **1 tag `<h1>`** per halaman.

#### 9. Favicon & Alt Text Gambar Utama — `pages/detail-layanan.html`
- **Cari dengan Ctrl+F**: `rel="icon"` untuk favicon, dan `<img ` untuk gambar pertama.
- **Yang boleh diubah**: ganti file `favicon.svg` atau ubah atribut `href` jika memakai PNG. Pada tag `<img>`, ganti nilai `alt="..."` dengan deskripsi foto asli sambil mempertahankan `src`, `width`, `height`, `class`, dan `loading`.

KODE SAAT INI (Favicon):
```html
<link rel="icon" type="image/svg+xml" href="../favicon.svg" />
```

KODE PENGGANTI (Favicon):
```html
<link rel="icon" type="image/svg+xml" href="../favicon.svg" />
```

KODE SAAT INI (Contoh `<img>` pertama pada halaman):
```html
<img src="../assets/images/10-tim-kolaborasi.jpg" alt="Diskusi gambar teknis dan koordinasi antar disiplin studio" width="1200" height="675" loading="lazy" />
```

KODE PENGGANTI (Contoh `<img>` dengan alt baru):
```html
<img src="../assets/images/10-tim-kolaborasi.jpg" alt="GANTI_DENGAN_DESKRIPSI_FOTO_ASLI_BISNIS" width="1200" height="675" loading="lazy" />
```
- **Pemeriksaan**: pastikan gambar tampil tajam, tidak gepeng, dan tidak muncul pesan `404` di Console browser.

---
### Halaman: Solusi Industri (`pages/solusi-industri.html`)

#### 1. Title Tag — `pages/solusi-industri.html`
- **Cari dengan Ctrl+F**: `<title>`
- **Yang boleh diubah**: teks di antara `<title>` dan `</title>` (panjang ideal 30–60 karakter). **Jangan** menghapus tag pembuka/penutup. Juga perbarui kunci `"meta.industri.title"` di `assets/js/translations.js` karena JavaScript menyinkronkan `<title>` saat bahasa diganti.

KODE SAAT INI:
```html
<title>Solusi Industri — Teras Kreasi</title>
```

KODE PENGGANTI:
```html
<title>GANTI_DENGAN_JUDUL_HALAMAN_DAN_NAMA_BRAND</title>
```
- **Pemeriksaan**: buka halaman di browser, cek teks tab browser serta *View Source* (`Ctrl+U`).

#### 2. Meta Description — `pages/solusi-industri.html`
- **Cari dengan Ctrl+F**: `name="description"`
- **Yang boleh diubah**: nilai atribut `content="..."` (panjang ideal 120–160 karakter, unik untuk tiap halaman). Perbarui juga kunci `"meta.industri.desc"` di `assets/js/translations.js`.

KODE SAAT INI:
```html
<meta name="description" content="Penerapan solusi ruang dan identitas merek untuk sektor perhotelan butik, kedai kopi & kuliner, galeri budaya, serta ruang kerja eksekutif." />
```

KODE PENGGANTI:
```html
<meta name="description" content="GANTI_DENGAN_DESKRIPSI_UNIK_HALAMAN_BISNIS_ANDA" />
```
- **Pemeriksaan**: pastikan hanya ada satu tag `meta name="description"` dan isinya relevan dengan konten halaman.

#### 3. Meta Robots — `pages/solusi-industri.html`
- **Cari dengan Ctrl+F**: `name="robots"`
- **Yang boleh diubah**: biarkan `index, follow` untuk produksi publik; ganti ke `noindex, nofollow` hanya jika halaman tidak ingin diindeks Google.

KODE SAAT INI:
```html
<meta name="robots" content="index, follow" />
```

KODE PENGGANTI:
```html
<meta name="robots" content="index, follow" />
```
- **Pemeriksaan**: pastikan website produksi tidak tidak sengaja memakai `noindex`.

#### 4. Canonical URL — `pages/solusi-industri.html`
- **Cari dengan Ctrl+F**: `rel="canonical"`
- **Yang boleh diubah**: ganti domain demo `https://teraskreasi.id` dengan domain final HTTPS pelanggan. Pertahankan nama path file halaman.

KODE SAAT INI:
```html
<link rel="canonical" href="https://teraskreasi.id/pages/solusi-industri.html" />
```

KODE PENGGANTI:
```html
<link rel="canonical" href="https://GANTI_DENGAN_DOMAIN_FINAL/pages/solusi-industri.html" />
```
- **Pemeriksaan**: URL canonical wajib mengarah ke alamat HTTPS final halaman itu sendiri.

#### 5. Open Graph (Pratinjau WhatsApp, Facebook, LinkedIn) — `pages/solusi-industri.html`
- **Cari dengan Ctrl+F**: `property="og:type"`
- **Yang boleh diubah**: nilai `content` pada `og:site_name`, `og:title`, `og:description`, `og:url`, dan `og:image`. Pastikan gambar `og:image` dapat diakses publik via HTTPS.

KODE SAAT INI:
```html
<meta property="og:type" content="website" />
  <meta property="og:site_name" content="Teras Kreasi" />
  <meta property="og:title" content="Solusi Industri — Teras Kreasi" />
  <meta property="og:description" content="Penerapan solusi ruang dan identitas merek untuk sektor perhotelan butik, kedai kopi & kuliner, galeri budaya, serta ruang kerja eksekutif." />
  <meta property="og:url" content="https://teraskreasi.id/pages/solusi-industri.html" />
  <meta property="og:image" content="https://teraskreasi.id/assets/images/01-hero-studio.jpg" />
  <meta property="og:locale" content="id_ID" />
  <meta property="og:locale:alternate" content="en_US" />
```

KODE PENGGANTI:
```html
  <meta property="og:type" content="website" />
  <meta property="og:site_name" content="GANTI_DENGAN_NAMA_BRAND" />
  <meta property="og:title" content="GANTI_DENGAN_JUDUL_HALAMAN_DAN_NAMA_BRAND" />
  <meta property="og:description" content="GANTI_DENGAN_DESKRIPSI_UNIK_HALAMAN_BISNIS_ANDA" />
  <meta property="og:url" content="https://GANTI_DENGAN_DOMAIN_FINAL/pages/solusi-industri.html" />
  <meta property="og:image" content="https://GANTI_DENGAN_DOMAIN_FINAL/assets/images/01-hero-studio.jpg" />
  <meta property="og:locale" content="id_ID" />
  <meta property="og:locale:alternate" content="en_US" />
```
- **Pemeriksaan**: setelah tayang di domain final, uji tautan menggunakan *Facebook Sharing Debugger* atau kirim ke WhatsApp pribadi untuk memastikan pratinjau muncul.

#### 6. Twitter / X Card — `pages/solusi-industri.html`
- **Cari dengan Ctrl+F**: `name="twitter:card"`
- **Yang boleh diubah**: nilai `content` pada `twitter:title`, `twitter:description`, dan `twitter:image`. Pertahankan `summary_large_image`.

KODE SAAT INI:
```html
<meta name="twitter:card" content="summary_large_image" />
  <meta name="twitter:title" content="Solusi Industri — Teras Kreasi" />
  <meta name="twitter:description" content="Penerapan solusi ruang dan identitas merek untuk sektor perhotelan butik, kedai kopi & kuliner, galeri budaya, serta ruang kerja eksekutif." />
  <meta name="twitter:image" content="https://teraskreasi.id/assets/images/01-hero-studio.jpg" />
```

KODE PENGGANTI:
```html
  <meta name="twitter:card" content="summary_large_image" />
  <meta name="twitter:title" content="GANTI_DENGAN_JUDUL_HALAMAN_DAN_NAMA_BRAND" />
  <meta name="twitter:description" content="GANTI_DENGAN_DESKRIPSI_UNIK_HALAMAN_BISNIS_ANDA" />
  <meta name="twitter:image" content="https://GANTI_DENGAN_DOMAIN_FINAL/assets/images/01-hero-studio.jpg" />
```
- **Pemeriksaan**: cek konsistensi judul, deskripsi, dan URL gambar dengan blok Open Graph di atas.

#### 7. Structured Data (JSON-LD) — `pages/solusi-industri.html`
- **Cari dengan Ctrl+F**: `application/ld+json`
- **Yang boleh diubah**: isi string JSON sesuai fakta nyata bisnis (nama, alamat, telepon, email, domain). **Jangan** membuat rating/review palsu dan **jangan** menghapus tanda kutip atau koma JSON yang valid.

KODE SAAT INI:
```html
<script type="application/ld+json">
{
  "@context": "https://schema.org",
  "@type": "WebPage",
  "name": "Solusi Industri — Teras Kreasi",
  "url": "https://teraskreasi.id/pages/solusi-industri.html"
}
  </script>
```

KODE PENGGANTI (sesuaikan field di dalam tanda kutip):
```html
  <script type="application/ld+json">
  {
    "@context": "https://schema.org",
    "@type": "Organization",
    "name": "GANTI_DENGAN_NAMA_BRAND",
    "url": "https://GANTI_DENGAN_DOMAIN_FINAL/pages/solusi-industri.html"
  }
  </script>
```
- **Pemeriksaan**: tempel URL final atau kode ke *Google Rich Results Test* / *Schema.org Validator* untuk memastikan tidak ada error sintaks JSON.

#### 8. Heading Utama (H1) — `pages/solusi-industri.html`
- **Cari dengan Ctrl+F**: `<h1`
- **Yang boleh diubah**: teks di dalam tag `<h1>...</h1>` **dan** kunci `data-i18n` terkait di `assets/js/translations.js`. Jangan menghapus atribut `data-i18n` bila fitur bilingual tetap digunakan.

KODE SAAT INI:
```html
<h1 style="max-width:20ch;" data-i18n="industri.title">Pendekatan yang disesuaikan dengan ritme operasional tiap sektor.</h1>
```

KODE PENGGANTI (contoh mempertahankan atribut bilingual):
```html
<h1 data-i18n="industri.title">GANTI_DENGAN_HEADING_UTAMA_HALAMAN</h1>
```
- **Pemeriksaan**: pastikan hanya ada **1 tag `<h1>`** per halaman.

#### 9. Favicon & Alt Text Gambar Utama — `pages/solusi-industri.html`
- **Cari dengan Ctrl+F**: `rel="icon"` untuk favicon, dan `<img ` untuk gambar pertama.
- **Yang boleh diubah**: ganti file `favicon.svg` atau ubah atribut `href` jika memakai PNG. Pada tag `<img>`, ganti nilai `alt="..."` dengan deskripsi foto asli sambil mempertahankan `src`, `width`, `height`, `class`, dan `loading`.

KODE SAAT INI (Favicon):
```html
<link rel="icon" type="image/svg+xml" href="../favicon.svg" />
```

KODE PENGGANTI (Favicon):
```html
<link rel="icon" type="image/svg+xml" href="../favicon.svg" />
```

KODE SAAT INI (Contoh `<img>` pertama pada halaman):
```html
<img src="../assets/images/03-proyek-hotel.jpg" alt="Solusi desain lobi perhotelan butik Pendopo Dago" width="1200" height="675" loading="lazy" />
```

KODE PENGGANTI (Contoh `<img>` dengan alt baru):
```html
<img src="../assets/images/03-proyek-hotel.jpg" alt="GANTI_DENGAN_DESKRIPSI_FOTO_ASLI_BISNIS" width="1200" height="675" loading="lazy" />
```
- **Pemeriksaan**: pastikan gambar tampil tajam, tidak gepeng, dan tidak muncul pesan `404` di Console browser.

---
### Halaman: Keunggulan & Standar (`pages/keunggulan-standar.html`)

#### 1. Title Tag — `pages/keunggulan-standar.html`
- **Cari dengan Ctrl+F**: `<title>`
- **Yang boleh diubah**: teks di antara `<title>` dan `</title>` (panjang ideal 30–60 karakter). **Jangan** menghapus tag pembuka/penutup. Juga perbarui kunci `"meta.keunggulan.title"` di `assets/js/translations.js` karena JavaScript menyinkronkan `<title>` saat bahasa diganti.

KODE SAAT INI:
```html
<title>Keunggulan & Standar Mutu — Teras Kreasi</title>
```

KODE PENGGANTI:
```html
<title>GANTI_DENGAN_JUDUL_HALAMAN_DAN_NAMA_BRAND</title>
```
- **Pemeriksaan**: buka halaman di browser, cek teks tab browser serta *View Source* (`Ctrl+U`).

#### 2. Meta Description — `pages/keunggulan-standar.html`
- **Cari dengan Ctrl+F**: `name="description"`
- **Yang boleh diubah**: nilai atribut `content="..."` (panjang ideal 120–160 karakter, unik untuk tiap halaman). Perbarui juga kunci `"meta.keunggulan.desc"` di `assets/js/translations.js`.

KODE SAAT INI:
```html
<meta name="description" content="Keunggulan kompetitif, protokol pemilihan material lokal, standar pengawasan lapangan, dan komitmen purnajual Teras Kreasi." />
```

KODE PENGGANTI:
```html
<meta name="description" content="GANTI_DENGAN_DESKRIPSI_UNIK_HALAMAN_BISNIS_ANDA" />
```
- **Pemeriksaan**: pastikan hanya ada satu tag `meta name="description"` dan isinya relevan dengan konten halaman.

#### 3. Meta Robots — `pages/keunggulan-standar.html`
- **Cari dengan Ctrl+F**: `name="robots"`
- **Yang boleh diubah**: biarkan `index, follow` untuk produksi publik; ganti ke `noindex, nofollow` hanya jika halaman tidak ingin diindeks Google.

KODE SAAT INI:
```html
<meta name="robots" content="index, follow" />
```

KODE PENGGANTI:
```html
<meta name="robots" content="index, follow" />
```
- **Pemeriksaan**: pastikan website produksi tidak tidak sengaja memakai `noindex`.

#### 4. Canonical URL — `pages/keunggulan-standar.html`
- **Cari dengan Ctrl+F**: `rel="canonical"`
- **Yang boleh diubah**: ganti domain demo `https://teraskreasi.id` dengan domain final HTTPS pelanggan. Pertahankan nama path file halaman.

KODE SAAT INI:
```html
<link rel="canonical" href="https://teraskreasi.id/pages/keunggulan-standar.html" />
```

KODE PENGGANTI:
```html
<link rel="canonical" href="https://GANTI_DENGAN_DOMAIN_FINAL/pages/keunggulan-standar.html" />
```
- **Pemeriksaan**: URL canonical wajib mengarah ke alamat HTTPS final halaman itu sendiri.

#### 5. Open Graph (Pratinjau WhatsApp, Facebook, LinkedIn) — `pages/keunggulan-standar.html`
- **Cari dengan Ctrl+F**: `property="og:type"`
- **Yang boleh diubah**: nilai `content` pada `og:site_name`, `og:title`, `og:description`, `og:url`, dan `og:image`. Pastikan gambar `og:image` dapat diakses publik via HTTPS.

KODE SAAT INI:
```html
<meta property="og:type" content="website" />
  <meta property="og:site_name" content="Teras Kreasi" />
  <meta property="og:title" content="Keunggulan & Standar Mutu — Teras Kreasi" />
  <meta property="og:description" content="Keunggulan kompetitif, protokol pemilihan material lokal, standar pengawasan lapangan, dan komitmen purnajual Teras Kreasi." />
  <meta property="og:url" content="https://teraskreasi.id/pages/keunggulan-standar.html" />
  <meta property="og:image" content="https://teraskreasi.id/assets/images/01-hero-studio.jpg" />
  <meta property="og:locale" content="id_ID" />
  <meta property="og:locale:alternate" content="en_US" />
```

KODE PENGGANTI:
```html
  <meta property="og:type" content="website" />
  <meta property="og:site_name" content="GANTI_DENGAN_NAMA_BRAND" />
  <meta property="og:title" content="GANTI_DENGAN_JUDUL_HALAMAN_DAN_NAMA_BRAND" />
  <meta property="og:description" content="GANTI_DENGAN_DESKRIPSI_UNIK_HALAMAN_BISNIS_ANDA" />
  <meta property="og:url" content="https://GANTI_DENGAN_DOMAIN_FINAL/pages/keunggulan-standar.html" />
  <meta property="og:image" content="https://GANTI_DENGAN_DOMAIN_FINAL/assets/images/01-hero-studio.jpg" />
  <meta property="og:locale" content="id_ID" />
  <meta property="og:locale:alternate" content="en_US" />
```
- **Pemeriksaan**: setelah tayang di domain final, uji tautan menggunakan *Facebook Sharing Debugger* atau kirim ke WhatsApp pribadi untuk memastikan pratinjau muncul.

#### 6. Twitter / X Card — `pages/keunggulan-standar.html`
- **Cari dengan Ctrl+F**: `name="twitter:card"`
- **Yang boleh diubah**: nilai `content` pada `twitter:title`, `twitter:description`, dan `twitter:image`. Pertahankan `summary_large_image`.

KODE SAAT INI:
```html
<meta name="twitter:card" content="summary_large_image" />
  <meta name="twitter:title" content="Keunggulan & Standar Mutu — Teras Kreasi" />
  <meta name="twitter:description" content="Keunggulan kompetitif, protokol pemilihan material lokal, standar pengawasan lapangan, dan komitmen purnajual Teras Kreasi." />
  <meta name="twitter:image" content="https://teraskreasi.id/assets/images/01-hero-studio.jpg" />
```

KODE PENGGANTI:
```html
  <meta name="twitter:card" content="summary_large_image" />
  <meta name="twitter:title" content="GANTI_DENGAN_JUDUL_HALAMAN_DAN_NAMA_BRAND" />
  <meta name="twitter:description" content="GANTI_DENGAN_DESKRIPSI_UNIK_HALAMAN_BISNIS_ANDA" />
  <meta name="twitter:image" content="https://GANTI_DENGAN_DOMAIN_FINAL/assets/images/01-hero-studio.jpg" />
```
- **Pemeriksaan**: cek konsistensi judul, deskripsi, dan URL gambar dengan blok Open Graph di atas.

#### 7. Structured Data (JSON-LD) — `pages/keunggulan-standar.html`
- **Cari dengan Ctrl+F**: `application/ld+json`
- **Yang boleh diubah**: isi string JSON sesuai fakta nyata bisnis (nama, alamat, telepon, email, domain). **Jangan** membuat rating/review palsu dan **jangan** menghapus tanda kutip atau koma JSON yang valid.

KODE SAAT INI:
```html
<script type="application/ld+json">
{
  "@context": "https://schema.org",
  "@type": "WebPage",
  "name": "Keunggulan & Standar — Teras Kreasi",
  "url": "https://teraskreasi.id/pages/keunggulan-standar.html"
}
  </script>
```

KODE PENGGANTI (sesuaikan field di dalam tanda kutip):
```html
  <script type="application/ld+json">
  {
    "@context": "https://schema.org",
    "@type": "Organization",
    "name": "GANTI_DENGAN_NAMA_BRAND",
    "url": "https://GANTI_DENGAN_DOMAIN_FINAL/pages/keunggulan-standar.html"
  }
  </script>
```
- **Pemeriksaan**: tempel URL final atau kode ke *Google Rich Results Test* / *Schema.org Validator* untuk memastikan tidak ada error sintaks JSON.

#### 8. Heading Utama (H1) — `pages/keunggulan-standar.html`
- **Cari dengan Ctrl+F**: `<h1`
- **Yang boleh diubah**: teks di dalam tag `<h1>...</h1>` **dan** kunci `data-i18n` terkait di `assets/js/translations.js`. Jangan menghapus atribut `data-i18n` bila fitur bilingual tetap digunakan.

KODE SAAT INI:
```html
<h1 style="max-width:20ch;" data-i18n="keunggulan.title">Prosedur mutu yang menjaga keaslian desain hingga bertahun-tahun ke depan.</h1>
```

KODE PENGGANTI (contoh mempertahankan atribut bilingual):
```html
<h1 data-i18n="keunggulan.title">GANTI_DENGAN_HEADING_UTAMA_HALAMAN</h1>
```
- **Pemeriksaan**: pastikan hanya ada **1 tag `<h1>`** per halaman.

#### 9. Favicon & Alt Text Gambar Utama — `pages/keunggulan-standar.html`
- **Cari dengan Ctrl+F**: `rel="icon"` untuk favicon, dan `<img ` untuk gambar pertama.
- **Yang boleh diubah**: ganti file `favicon.svg` atau ubah atribut `href` jika memakai PNG. Pada tag `<img>`, ganti nilai `alt="..."` dengan deskripsi foto asli sambil mempertahankan `src`, `width`, `height`, `class`, dan `loading`.

KODE SAAT INI (Favicon):
```html
<link rel="icon" type="image/svg+xml" href="../favicon.svg" />
```

KODE PENGGANTI (Favicon):
```html
<link rel="icon" type="image/svg+xml" href="../favicon.svg" />
```

KODE SAAT INI (Contoh `<img>` pertama pada halaman):
```html
<img src="../assets/images/13-proyek-perpustakaan.jpg" alt="Renovasi ruang baca dengan rak kayu jati kustom dan kusen lengkung hijau hutan" width="1400" height="933" loading="lazy" />
```

KODE PENGGANTI (Contoh `<img>` dengan alt baru):
```html
<img src="../assets/images/13-proyek-perpustakaan.jpg" alt="GANTI_DENGAN_DESKRIPSI_FOTO_ASLI_BISNIS" width="1400" height="933" loading="lazy" />
```
- **Pemeriksaan**: pastikan gambar tampil tajam, tidak gepeng, dan tidak muncul pesan `404` di Console browser.

---
### Halaman: Portofolio & Proyek (`pages/portofolio-proyek.html`)

#### 1. Title Tag — `pages/portofolio-proyek.html`
- **Cari dengan Ctrl+F**: `<title>`
- **Yang boleh diubah**: teks di antara `<title>` dan `</title>` (panjang ideal 30–60 karakter). **Jangan** menghapus tag pembuka/penutup. Juga perbarui kunci `"meta.portofolio.title"` di `assets/js/translations.js` karena JavaScript menyinkronkan `<title>` saat bahasa diganti.

KODE SAAT INI:
```html
<title>Portofolio & Proyek — Teras Kreasi</title>
```

KODE PENGGANTI:
```html
<title>GANTI_DENGAN_JUDUL_HALAMAN_DAN_NAMA_BRAND</title>
```
- **Pemeriksaan**: buka halaman di browser, cek teks tab browser serta *View Source* (`Ctrl+U`).

#### 2. Meta Description — `pages/portofolio-proyek.html`
- **Cari dengan Ctrl+F**: `name="description"`
- **Yang boleh diubah**: nilai atribut `content="..."` (panjang ideal 120–160 karakter, unik untuk tiap halaman). Perbarui juga kunci `"meta.portofolio.desc"` di `assets/js/translations.js`.

KODE SAAT INI:
```html
<meta name="description" content="Dokumentasi proyek pilihan Teras Kreasi lengkap dengan kategori filter dan galeri interaktif Lightbox resolusi tinggi." />
```

KODE PENGGANTI:
```html
<meta name="description" content="GANTI_DENGAN_DESKRIPSI_UNIK_HALAMAN_BISNIS_ANDA" />
```
- **Pemeriksaan**: pastikan hanya ada satu tag `meta name="description"` dan isinya relevan dengan konten halaman.

#### 3. Meta Robots — `pages/portofolio-proyek.html`
- **Cari dengan Ctrl+F**: `name="robots"`
- **Yang boleh diubah**: biarkan `index, follow` untuk produksi publik; ganti ke `noindex, nofollow` hanya jika halaman tidak ingin diindeks Google.

KODE SAAT INI:
```html
<meta name="robots" content="index, follow" />
```

KODE PENGGANTI:
```html
<meta name="robots" content="index, follow" />
```
- **Pemeriksaan**: pastikan website produksi tidak tidak sengaja memakai `noindex`.

#### 4. Canonical URL — `pages/portofolio-proyek.html`
- **Cari dengan Ctrl+F**: `rel="canonical"`
- **Yang boleh diubah**: ganti domain demo `https://teraskreasi.id` dengan domain final HTTPS pelanggan. Pertahankan nama path file halaman.

KODE SAAT INI:
```html
<link rel="canonical" href="https://teraskreasi.id/pages/portofolio-proyek.html" />
```

KODE PENGGANTI:
```html
<link rel="canonical" href="https://GANTI_DENGAN_DOMAIN_FINAL/pages/portofolio-proyek.html" />
```
- **Pemeriksaan**: URL canonical wajib mengarah ke alamat HTTPS final halaman itu sendiri.

#### 5. Open Graph (Pratinjau WhatsApp, Facebook, LinkedIn) — `pages/portofolio-proyek.html`
- **Cari dengan Ctrl+F**: `property="og:type"`
- **Yang boleh diubah**: nilai `content` pada `og:site_name`, `og:title`, `og:description`, `og:url`, dan `og:image`. Pastikan gambar `og:image` dapat diakses publik via HTTPS.

KODE SAAT INI:
```html
<meta property="og:type" content="website" />
  <meta property="og:site_name" content="Teras Kreasi" />
  <meta property="og:title" content="Portofolio & Proyek — Teras Kreasi" />
  <meta property="og:description" content="Dokumentasi proyek pilihan Teras Kreasi lengkap dengan kategori filter dan galeri interaktif Lightbox resolusi tinggi." />
  <meta property="og:url" content="https://teraskreasi.id/pages/portofolio-proyek.html" />
  <meta property="og:image" content="https://teraskreasi.id/assets/images/01-hero-studio.jpg" />
  <meta property="og:locale" content="id_ID" />
  <meta property="og:locale:alternate" content="en_US" />
```

KODE PENGGANTI:
```html
  <meta property="og:type" content="website" />
  <meta property="og:site_name" content="GANTI_DENGAN_NAMA_BRAND" />
  <meta property="og:title" content="GANTI_DENGAN_JUDUL_HALAMAN_DAN_NAMA_BRAND" />
  <meta property="og:description" content="GANTI_DENGAN_DESKRIPSI_UNIK_HALAMAN_BISNIS_ANDA" />
  <meta property="og:url" content="https://GANTI_DENGAN_DOMAIN_FINAL/pages/portofolio-proyek.html" />
  <meta property="og:image" content="https://GANTI_DENGAN_DOMAIN_FINAL/assets/images/01-hero-studio.jpg" />
  <meta property="og:locale" content="id_ID" />
  <meta property="og:locale:alternate" content="en_US" />
```
- **Pemeriksaan**: setelah tayang di domain final, uji tautan menggunakan *Facebook Sharing Debugger* atau kirim ke WhatsApp pribadi untuk memastikan pratinjau muncul.

#### 6. Twitter / X Card — `pages/portofolio-proyek.html`
- **Cari dengan Ctrl+F**: `name="twitter:card"`
- **Yang boleh diubah**: nilai `content` pada `twitter:title`, `twitter:description`, dan `twitter:image`. Pertahankan `summary_large_image`.

KODE SAAT INI:
```html
<meta name="twitter:card" content="summary_large_image" />
  <meta name="twitter:title" content="Portofolio & Proyek — Teras Kreasi" />
  <meta name="twitter:description" content="Dokumentasi proyek pilihan Teras Kreasi lengkap dengan kategori filter dan galeri interaktif Lightbox resolusi tinggi." />
  <meta name="twitter:image" content="https://teraskreasi.id/assets/images/01-hero-studio.jpg" />
```

KODE PENGGANTI:
```html
  <meta name="twitter:card" content="summary_large_image" />
  <meta name="twitter:title" content="GANTI_DENGAN_JUDUL_HALAMAN_DAN_NAMA_BRAND" />
  <meta name="twitter:description" content="GANTI_DENGAN_DESKRIPSI_UNIK_HALAMAN_BISNIS_ANDA" />
  <meta name="twitter:image" content="https://GANTI_DENGAN_DOMAIN_FINAL/assets/images/01-hero-studio.jpg" />
```
- **Pemeriksaan**: cek konsistensi judul, deskripsi, dan URL gambar dengan blok Open Graph di atas.

#### 7. Structured Data (JSON-LD) — `pages/portofolio-proyek.html`
- **Cari dengan Ctrl+F**: `application/ld+json`
- **Yang boleh diubah**: isi string JSON sesuai fakta nyata bisnis (nama, alamat, telepon, email, domain). **Jangan** membuat rating/review palsu dan **jangan** menghapus tanda kutip atau koma JSON yang valid.

KODE SAAT INI:
```html
<script type="application/ld+json">
{
  "@context": "https://schema.org",
  "@type": "CollectionPage",
  "name": "Portofolio & Proyek — Teras Kreasi",
  "url": "https://teraskreasi.id/pages/portofolio-proyek.html"
}
  </script>
```

KODE PENGGANTI (sesuaikan field di dalam tanda kutip):
```html
  <script type="application/ld+json">
  {
    "@context": "https://schema.org",
    "@type": "Organization",
    "name": "GANTI_DENGAN_NAMA_BRAND",
    "url": "https://GANTI_DENGAN_DOMAIN_FINAL/pages/portofolio-proyek.html"
  }
  </script>
```
- **Pemeriksaan**: tempel URL final atau kode ke *Google Rich Results Test* / *Schema.org Validator* untuk memastikan tidak ada error sintaks JSON.

#### 8. Heading Utama (H1) — `pages/portofolio-proyek.html`
- **Cari dengan Ctrl+F**: `<h1`
- **Yang boleh diubah**: teks di dalam tag `<h1>...</h1>` **dan** kunci `data-i18n` terkait di `assets/js/translations.js`. Jangan menghapus atribut `data-i18n` bila fitur bilingual tetap digunakan.

KODE SAAT INI:
```html
<h1 style="max-width:20ch;" data-i18n="portofolio.title">Dokumentasi karya ruang, identitas, dan kolaborasi kriya.</h1>
```

KODE PENGGANTI (contoh mempertahankan atribut bilingual):
```html
<h1 data-i18n="portofolio.title">GANTI_DENGAN_HEADING_UTAMA_HALAMAN</h1>
```
- **Pemeriksaan**: pastikan hanya ada **1 tag `<h1>`** per halaman.

#### 9. Favicon & Alt Text Gambar Utama — `pages/portofolio-proyek.html`
- **Cari dengan Ctrl+F**: `rel="icon"` untuk favicon, dan `<img ` untuk gambar pertama.
- **Yang boleh diubah**: ganti file `favicon.svg` atau ubah atribut `href` jika memakai PNG. Pada tag `<img>`, ganti nilai `alt="..."` dengan deskripsi foto asli sambil mempertahankan `src`, `width`, `height`, `class`, dan `loading`.

KODE SAAT INI (Favicon):
```html
<link rel="icon" type="image/svg+xml" href="../favicon.svg" />
```

KODE PENGGANTI (Favicon):
```html
<link rel="icon" type="image/svg+xml" href="../favicon.svg" />
```

KODE SAAT INI (Contoh `<img>` pertama pada halaman):
```html
<img src="../assets/images/03-proyek-hotel.jpg" alt="Lobi Butik Pendopo Dago di Bandung" width="1200" height="675" loading="lazy" />
```

KODE PENGGANTI (Contoh `<img>` dengan alt baru):
```html
<img src="../assets/images/03-proyek-hotel.jpg" alt="GANTI_DENGAN_DESKRIPSI_FOTO_ASLI_BISNIS" width="1200" height="675" loading="lazy" />
```
- **Pemeriksaan**: pastikan gambar tampil tajam, tidak gepeng, dan tidak muncul pesan `404` di Console browser.

---
### Halaman: Studi Kasus (`pages/studi-kasus.html`)

#### 1. Title Tag — `pages/studi-kasus.html`
- **Cari dengan Ctrl+F**: `<title>`
- **Yang boleh diubah**: teks di antara `<title>` dan `</title>` (panjang ideal 30–60 karakter). **Jangan** menghapus tag pembuka/penutup. Juga perbarui kunci `"meta.studi.title"` di `assets/js/translations.js` karena JavaScript menyinkronkan `<title>` saat bahasa diganti.

KODE SAAT INI:
```html
<title>Studi Kasus — Teras Kreasi</title>
```

KODE PENGGANTI:
```html
<title>GANTI_DENGAN_JUDUL_HALAMAN_DAN_NAMA_BRAND</title>
```
- **Pemeriksaan**: buka halaman di browser, cek teks tab browser serta *View Source* (`Ctrl+U`).

#### 2. Meta Description — `pages/studi-kasus.html`
- **Cari dengan Ctrl+F**: `name="description"`
- **Yang boleh diubah**: nilai atribut `content="..."` (panjang ideal 120–160 karakter, unik untuk tiap halaman). Perbarui juga kunci `"meta.studi.desc"` di `assets/js/translations.js`.

KODE SAAT INI:
```html
<meta name="description" content="Uraian mendalam mengenai latar masalah, pendekatan desain, solusi teknis, dan hasil nyata dari tiga proyek unggulan Teras Kreasi." />
```

KODE PENGGANTI:
```html
<meta name="description" content="GANTI_DENGAN_DESKRIPSI_UNIK_HALAMAN_BISNIS_ANDA" />
```
- **Pemeriksaan**: pastikan hanya ada satu tag `meta name="description"` dan isinya relevan dengan konten halaman.

#### 3. Meta Robots — `pages/studi-kasus.html`
- **Cari dengan Ctrl+F**: `name="robots"`
- **Yang boleh diubah**: biarkan `index, follow` untuk produksi publik; ganti ke `noindex, nofollow` hanya jika halaman tidak ingin diindeks Google.

KODE SAAT INI:
```html
<meta name="robots" content="index, follow" />
```

KODE PENGGANTI:
```html
<meta name="robots" content="index, follow" />
```
- **Pemeriksaan**: pastikan website produksi tidak tidak sengaja memakai `noindex`.

#### 4. Canonical URL — `pages/studi-kasus.html`
- **Cari dengan Ctrl+F**: `rel="canonical"`
- **Yang boleh diubah**: ganti domain demo `https://teraskreasi.id` dengan domain final HTTPS pelanggan. Pertahankan nama path file halaman.

KODE SAAT INI:
```html
<link rel="canonical" href="https://teraskreasi.id/pages/studi-kasus.html" />
```

KODE PENGGANTI:
```html
<link rel="canonical" href="https://GANTI_DENGAN_DOMAIN_FINAL/pages/studi-kasus.html" />
```
- **Pemeriksaan**: URL canonical wajib mengarah ke alamat HTTPS final halaman itu sendiri.

#### 5. Open Graph (Pratinjau WhatsApp, Facebook, LinkedIn) — `pages/studi-kasus.html`
- **Cari dengan Ctrl+F**: `property="og:type"`
- **Yang boleh diubah**: nilai `content` pada `og:site_name`, `og:title`, `og:description`, `og:url`, dan `og:image`. Pastikan gambar `og:image` dapat diakses publik via HTTPS.

KODE SAAT INI:
```html
<meta property="og:type" content="website" />
  <meta property="og:site_name" content="Teras Kreasi" />
  <meta property="og:title" content="Studi Kasus — Teras Kreasi" />
  <meta property="og:description" content="Uraian mendalam mengenai latar masalah, pendekatan desain, solusi teknis, dan hasil nyata dari tiga proyek unggulan Teras Kreasi." />
  <meta property="og:url" content="https://teraskreasi.id/pages/studi-kasus.html" />
  <meta property="og:image" content="https://teraskreasi.id/assets/images/01-hero-studio.jpg" />
  <meta property="og:locale" content="id_ID" />
  <meta property="og:locale:alternate" content="en_US" />
```

KODE PENGGANTI:
```html
  <meta property="og:type" content="website" />
  <meta property="og:site_name" content="GANTI_DENGAN_NAMA_BRAND" />
  <meta property="og:title" content="GANTI_DENGAN_JUDUL_HALAMAN_DAN_NAMA_BRAND" />
  <meta property="og:description" content="GANTI_DENGAN_DESKRIPSI_UNIK_HALAMAN_BISNIS_ANDA" />
  <meta property="og:url" content="https://GANTI_DENGAN_DOMAIN_FINAL/pages/studi-kasus.html" />
  <meta property="og:image" content="https://GANTI_DENGAN_DOMAIN_FINAL/assets/images/01-hero-studio.jpg" />
  <meta property="og:locale" content="id_ID" />
  <meta property="og:locale:alternate" content="en_US" />
```
- **Pemeriksaan**: setelah tayang di domain final, uji tautan menggunakan *Facebook Sharing Debugger* atau kirim ke WhatsApp pribadi untuk memastikan pratinjau muncul.

#### 6. Twitter / X Card — `pages/studi-kasus.html`
- **Cari dengan Ctrl+F**: `name="twitter:card"`
- **Yang boleh diubah**: nilai `content` pada `twitter:title`, `twitter:description`, dan `twitter:image`. Pertahankan `summary_large_image`.

KODE SAAT INI:
```html
<meta name="twitter:card" content="summary_large_image" />
  <meta name="twitter:title" content="Studi Kasus — Teras Kreasi" />
  <meta name="twitter:description" content="Uraian mendalam mengenai latar masalah, pendekatan desain, solusi teknis, dan hasil nyata dari tiga proyek unggulan Teras Kreasi." />
  <meta name="twitter:image" content="https://teraskreasi.id/assets/images/01-hero-studio.jpg" />
```

KODE PENGGANTI:
```html
  <meta name="twitter:card" content="summary_large_image" />
  <meta name="twitter:title" content="GANTI_DENGAN_JUDUL_HALAMAN_DAN_NAMA_BRAND" />
  <meta name="twitter:description" content="GANTI_DENGAN_DESKRIPSI_UNIK_HALAMAN_BISNIS_ANDA" />
  <meta name="twitter:image" content="https://GANTI_DENGAN_DOMAIN_FINAL/assets/images/01-hero-studio.jpg" />
```
- **Pemeriksaan**: cek konsistensi judul, deskripsi, dan URL gambar dengan blok Open Graph di atas.

#### 7. Structured Data (JSON-LD) — `pages/studi-kasus.html`
- **Cari dengan Ctrl+F**: `application/ld+json`
- **Yang boleh diubah**: isi string JSON sesuai fakta nyata bisnis (nama, alamat, telepon, email, domain). **Jangan** membuat rating/review palsu dan **jangan** menghapus tanda kutip atau koma JSON yang valid.

KODE SAAT INI:
```html
<script type="application/ld+json">
{
  "@context": "https://schema.org",
  "@type": "WebPage",
  "name": "Studi Kasus — Teras Kreasi",
  "url": "https://teraskreasi.id/pages/studi-kasus.html"
}
  </script>
```

KODE PENGGANTI (sesuaikan field di dalam tanda kutip):
```html
  <script type="application/ld+json">
  {
    "@context": "https://schema.org",
    "@type": "Organization",
    "name": "GANTI_DENGAN_NAMA_BRAND",
    "url": "https://GANTI_DENGAN_DOMAIN_FINAL/pages/studi-kasus.html"
  }
  </script>
```
- **Pemeriksaan**: tempel URL final atau kode ke *Google Rich Results Test* / *Schema.org Validator* untuk memastikan tidak ada error sintaks JSON.

#### 8. Heading Utama (H1) — `pages/studi-kasus.html`
- **Cari dengan Ctrl+F**: `<h1`
- **Yang boleh diubah**: teks di dalam tag `<h1>...</h1>` **dan** kunci `data-i18n` terkait di `assets/js/translations.js`. Jangan menghapus atribut `data-i18n` bila fitur bilingual tetap digunakan.

KODE SAAT INI:
```html
<h1 style="max-width:20ch;" data-i18n="studi.title">Membedah masalah tapak hingga lahirnya solusi ruang yang terukur.</h1>
```

KODE PENGGANTI (contoh mempertahankan atribut bilingual):
```html
<h1 data-i18n="studi.title">GANTI_DENGAN_HEADING_UTAMA_HALAMAN</h1>
```
- **Pemeriksaan**: pastikan hanya ada **1 tag `<h1>`** per halaman.

#### 9. Favicon & Alt Text Gambar Utama — `pages/studi-kasus.html`
- **Cari dengan Ctrl+F**: `rel="icon"` untuk favicon, dan `<img ` untuk gambar pertama.
- **Yang boleh diubah**: ganti file `favicon.svg` atau ubah atribut `href` jika memakai PNG. Pada tag `<img>`, ganti nilai `alt="..."` dengan deskripsi foto asli sambil mempertahankan `src`, `width`, `height`, `class`, dan `loading`.

KODE SAAT INI (Favicon):
```html
<link rel="icon" type="image/svg+xml" href="../favicon.svg" />
```

KODE PENGGANTI (Favicon):
```html
<link rel="icon" type="image/svg+xml" href="../favicon.svg" />
```

KODE SAAT INI (Contoh `<img>` pertama pada halaman):
```html
<img src="../assets/images/03-proyek-hotel.jpg" alt="Studi kasus Lobi Butik Pendopo Dago Bandung" width="1200" height="675" loading="lazy" />
```

KODE PENGGANTI (Contoh `<img>` dengan alt baru):
```html
<img src="../assets/images/03-proyek-hotel.jpg" alt="GANTI_DENGAN_DESKRIPSI_FOTO_ASLI_BISNIS" width="1200" height="675" loading="lazy" />
```
- **Pemeriksaan**: pastikan gambar tampil tajam, tidak gepeng, dan tidak muncul pesan `404` di Console browser.

---
### Halaman: Klien & Mitra (`pages/klien-mitra.html`)

#### 1. Title Tag — `pages/klien-mitra.html`
- **Cari dengan Ctrl+F**: `<title>`
- **Yang boleh diubah**: teks di antara `<title>` dan `</title>` (panjang ideal 30–60 karakter). **Jangan** menghapus tag pembuka/penutup. Juga perbarui kunci `"meta.klien.title"` di `assets/js/translations.js` karena JavaScript menyinkronkan `<title>` saat bahasa diganti.

KODE SAAT INI:
```html
<title>Klien, Mitra & Kontak — Teras Kreasi</title>
```

KODE PENGGANTI:
```html
<title>GANTI_DENGAN_JUDUL_HALAMAN_DAN_NAMA_BRAND</title>
```
- **Pemeriksaan**: buka halaman di browser, cek teks tab browser serta *View Source* (`Ctrl+U`).

#### 2. Meta Description — `pages/klien-mitra.html`
- **Cari dengan Ctrl+F**: `name="description"`
- **Yang boleh diubah**: nilai atribut `content="..."` (panjang ideal 120–160 karakter, unik untuk tiap halaman). Perbarui juga kunci `"meta.klien.desc"` di `assets/js/translations.js`.

KODE SAAT INI:
```html
<meta name="description" content="Daftar klien dan mitra kriya, ulasan kerja sama, pertanyaan umum (FAQ), alamat studio di Bandung, peta lokasi, dan formulir konsultasi." />
```

KODE PENGGANTI:
```html
<meta name="description" content="GANTI_DENGAN_DESKRIPSI_UNIK_HALAMAN_BISNIS_ANDA" />
```
- **Pemeriksaan**: pastikan hanya ada satu tag `meta name="description"` dan isinya relevan dengan konten halaman.

#### 3. Meta Robots — `pages/klien-mitra.html`
- **Cari dengan Ctrl+F**: `name="robots"`
- **Yang boleh diubah**: biarkan `index, follow` untuk produksi publik; ganti ke `noindex, nofollow` hanya jika halaman tidak ingin diindeks Google.

KODE SAAT INI:
```html
<meta name="robots" content="index, follow" />
```

KODE PENGGANTI:
```html
<meta name="robots" content="index, follow" />
```
- **Pemeriksaan**: pastikan website produksi tidak tidak sengaja memakai `noindex`.

#### 4. Canonical URL — `pages/klien-mitra.html`
- **Cari dengan Ctrl+F**: `rel="canonical"`
- **Yang boleh diubah**: ganti domain demo `https://teraskreasi.id` dengan domain final HTTPS pelanggan. Pertahankan nama path file halaman.

KODE SAAT INI:
```html
<link rel="canonical" href="https://teraskreasi.id/pages/klien-mitra.html" />
```

KODE PENGGANTI:
```html
<link rel="canonical" href="https://GANTI_DENGAN_DOMAIN_FINAL/pages/klien-mitra.html" />
```
- **Pemeriksaan**: URL canonical wajib mengarah ke alamat HTTPS final halaman itu sendiri.

#### 5. Open Graph (Pratinjau WhatsApp, Facebook, LinkedIn) — `pages/klien-mitra.html`
- **Cari dengan Ctrl+F**: `property="og:type"`
- **Yang boleh diubah**: nilai `content` pada `og:site_name`, `og:title`, `og:description`, `og:url`, dan `og:image`. Pastikan gambar `og:image` dapat diakses publik via HTTPS.

KODE SAAT INI:
```html
<meta property="og:type" content="website" />
  <meta property="og:site_name" content="Teras Kreasi" />
  <meta property="og:title" content="Klien, Mitra & Kontak — Teras Kreasi" />
  <meta property="og:description" content="Daftar klien dan mitra kriya, ulasan kerja sama, pertanyaan umum (FAQ), alamat studio di Bandung, peta lokasi, dan formulir konsultasi." />
  <meta property="og:url" content="https://teraskreasi.id/pages/klien-mitra.html" />
  <meta property="og:image" content="https://teraskreasi.id/assets/images/01-hero-studio.jpg" />
  <meta property="og:locale" content="id_ID" />
  <meta property="og:locale:alternate" content="en_US" />
```

KODE PENGGANTI:
```html
  <meta property="og:type" content="website" />
  <meta property="og:site_name" content="GANTI_DENGAN_NAMA_BRAND" />
  <meta property="og:title" content="GANTI_DENGAN_JUDUL_HALAMAN_DAN_NAMA_BRAND" />
  <meta property="og:description" content="GANTI_DENGAN_DESKRIPSI_UNIK_HALAMAN_BISNIS_ANDA" />
  <meta property="og:url" content="https://GANTI_DENGAN_DOMAIN_FINAL/pages/klien-mitra.html" />
  <meta property="og:image" content="https://GANTI_DENGAN_DOMAIN_FINAL/assets/images/01-hero-studio.jpg" />
  <meta property="og:locale" content="id_ID" />
  <meta property="og:locale:alternate" content="en_US" />
```
- **Pemeriksaan**: setelah tayang di domain final, uji tautan menggunakan *Facebook Sharing Debugger* atau kirim ke WhatsApp pribadi untuk memastikan pratinjau muncul.

#### 6. Twitter / X Card — `pages/klien-mitra.html`
- **Cari dengan Ctrl+F**: `name="twitter:card"`
- **Yang boleh diubah**: nilai `content` pada `twitter:title`, `twitter:description`, dan `twitter:image`. Pertahankan `summary_large_image`.

KODE SAAT INI:
```html
<meta name="twitter:card" content="summary_large_image" />
  <meta name="twitter:title" content="Klien, Mitra & Kontak — Teras Kreasi" />
  <meta name="twitter:description" content="Daftar klien dan mitra kriya, ulasan kerja sama, pertanyaan umum (FAQ), alamat studio di Bandung, peta lokasi, dan formulir konsultasi." />
  <meta name="twitter:image" content="https://teraskreasi.id/assets/images/01-hero-studio.jpg" />
```

KODE PENGGANTI:
```html
  <meta name="twitter:card" content="summary_large_image" />
  <meta name="twitter:title" content="GANTI_DENGAN_JUDUL_HALAMAN_DAN_NAMA_BRAND" />
  <meta name="twitter:description" content="GANTI_DENGAN_DESKRIPSI_UNIK_HALAMAN_BISNIS_ANDA" />
  <meta name="twitter:image" content="https://GANTI_DENGAN_DOMAIN_FINAL/assets/images/01-hero-studio.jpg" />
```
- **Pemeriksaan**: cek konsistensi judul, deskripsi, dan URL gambar dengan blok Open Graph di atas.

#### 7. Structured Data (JSON-LD) — `pages/klien-mitra.html`
- **Cari dengan Ctrl+F**: `application/ld+json`
- **Yang boleh diubah**: isi string JSON sesuai fakta nyata bisnis (nama, alamat, telepon, email, domain). **Jangan** membuat rating/review palsu dan **jangan** menghapus tanda kutip atau koma JSON yang valid.

KODE SAAT INI:
```html
<script type="application/ld+json">
{
  "@context": "https://schema.org",
  "@type": "ContactPage",
  "name": "Klien, Mitra & Kontak — Teras Kreasi",
  "url": "https://teraskreasi.id/pages/klien-mitra.html",
  "mainEntity": {
    "@type": "FAQPage",
    "mainEntity": [
      {
        "@type": "Question",
        "name": "Berapa lama estimasi proses desain hingga siap konstruksi?",
        "acceptedAnswer": {
          "@type": "Answer",
          "text": "Untuk proyek skala 80–250 m², proses konsep hingga dokumen gambar kerja teknis umumnya memakan waktu 6 hingga 10 minggu kerja."
        }
      },
      {
        "@type": "Question",
        "name": "Apakah Teras Kreasi menerima proyek di luar kota Bandung?",
        "acceptedAnswer": {
          "@type": "Answer",
          "text": "Ya, kami melayani Jakarta, Yogyakarta, Bali, dan kota besar lainnya di Indonesia dengan jadwal survei yang disepakati."
        }
      }
    ]
  }
}
  </script>
```

KODE PENGGANTI (sesuaikan field di dalam tanda kutip):
```html
  <script type="application/ld+json">
  {
    "@context": "https://schema.org",
    "@type": "Organization",
    "name": "GANTI_DENGAN_NAMA_BRAND",
    "url": "https://GANTI_DENGAN_DOMAIN_FINAL/pages/klien-mitra.html"
  }
  </script>
```
- **Pemeriksaan**: tempel URL final atau kode ke *Google Rich Results Test* / *Schema.org Validator* untuk memastikan tidak ada error sintaks JSON.

#### 8. Heading Utama (H1) — `pages/klien-mitra.html`
- **Cari dengan Ctrl+F**: `<h1`
- **Yang boleh diubah**: teks di dalam tag `<h1>...</h1>` **dan** kunci `data-i18n` terkait di `assets/js/translations.js`. Jangan menghapus atribut `data-i18n` bila fitur bilingual tetap digunakan.

KODE SAAT INI:
```html
<h1 style="max-width:20ch;" data-i18n="klien.title">Bekerja sama dengan pemilik usaha dan bengkel kriya terpilih.</h1>
```

KODE PENGGANTI (contoh mempertahankan atribut bilingual):
```html
<h1 data-i18n="klien.title">GANTI_DENGAN_HEADING_UTAMA_HALAMAN</h1>
```
- **Pemeriksaan**: pastikan hanya ada **1 tag `<h1>`** per halaman.

#### 9. Favicon & Alt Text Gambar Utama — `pages/klien-mitra.html`
- **Cari dengan Ctrl+F**: `rel="icon"` untuk favicon, dan `<img ` untuk gambar pertama.
- **Yang boleh diubah**: ganti file `favicon.svg` atau ubah atribut `href` jika memakai PNG. Pada tag `<img>`, ganti nilai `alt="..."` dengan deskripsi foto asli sambil mempertahankan `src`, `width`, `height`, `class`, dan `loading`.

KODE SAAT INI (Favicon):
```html
<link rel="icon" type="image/svg+xml" href="../favicon.svg" />
```

KODE PENGGANTI (Favicon):
```html
<link rel="icon" type="image/svg+xml" href="../favicon.svg" />
```

KODE SAAT INI (Contoh `<img>` pertama pada halaman):
```html

```

KODE PENGGANTI (Contoh `<img>` dengan alt baru):
```html

```
- **Pemeriksaan**: pastikan gambar tampil tajam, tidak gepeng, dan tidak muncul pesan `404` di Console browser.

---


## Catatan Penggantian `assets/js/translations.js`
Karena website memiliki pengalih bahasa `ID / EN`, setiap perubahan judul halaman (`<title>`), deskripsi (`<meta name="description">`), atau teks `<h1>` juga wajib diperbarui di dalam `assets/js/translations.js` agar saat pengunjung menekan tombol `ID` atau `EN`, teks tidak kembali ke teks demo lama.
