# Panduan Penggantian Konten, Aset & SEO — Ruang Utama (D073)

Panduan ini mengikuti struktur folder asli `RUANG_UTAMA_WEBSITE/`. Seluruh potongan kode asli di bawah disalin **persis** dari file sumber agar bisa dicari langsung dengan `Ctrl+F` dan diganti tanpa merusak tata letak, navigasi, atau script interaktif.

---

## A. Penggantian Identitas, Kontak & Bahasa (`assets/js/translations.js`)

### 1. Identitas Merek, WhatsApp, Email & Media Sosial
- **Lokasi file:** `RUANG_UTAMA_WEBSITE/assets/js/translations.js`
- **Penanda pencarian (`Ctrl+F`):** `window.RUANG_CONFIG = {`
- **Kode asli yang harus ditemukan:**
```js
window.RUANG_CONFIG = {
  brandName: 'Ruang Utama',
  whatsappNumber: '628119876543',
  email: 'halo@ruangutama.example',
  instagramUrl: 'https://instagram.com/ruangutama.studio',
  linkedinUrl: 'https://linkedin.com/company/ruang-utama-demo',
  mapsUrl: 'https://maps.google.com/?q=SCBD+Jakarta+Selatan',
```
- **Posisi pemasangan:** Ganti nilai di dalam tanda kutip tunggal tepat pada blok `window.RUANG_CONFIG` (baris awal file).
- **Contoh kode pengganti lengkap:**
```js
window.RUANG_CONFIG = {
  brandName: 'Nama Perusahaan Anda',
  whatsappNumber: '6281234567890',
  email: 'halo@domainanda.co.id',
  instagramUrl: 'https://instagram.com/akunresmi',
  linkedinUrl: 'https://linkedin.com/company/perusahaan-anda',
  mapsUrl: 'https://maps.google.com/?q=Alamat+Kantor+Anda',
```
- **Yang boleh / tidak boleh diubah:**
  - **Boleh:** isi string di dalam tanda kutip (`brandName`, nomor WA format `628...` tanpa `+` atau spasi, `email`, URL sosial dan Maps).
  - **Jangan ubah:** nama variabel `window.RUANG_CONFIG` maupun nama properti (`whatsappNumber`, `email`, `instagramUrl`, `linkedinUrl`, `mapsUrl`).
- **Langkah pemeriksaan:** Buka `index.html`, klik tombol WhatsApp mengambang di kanan bawah, dan pastikan tautan mengarah ke nomor baru.

### 2. Data 4 Lingkup Layanan & Durasi (`window.RUANG_SERVICES`)
- **Lokasi file:** `RUANG_UTAMA_WEBSITE/assets/js/translations.js`
- **Penanda pencarian (`Ctrl+F`):** `window.RUANG_SERVICES = {`
- **Yang boleh / tidak boleh diubah:** Ubah teks di `id_data` (Indonesia) dan `en_data` (Inggris) serta angka `durationWeeks` / `weeks`. **Jangan** ubah kunci utama (`audit`, `design`, `build`, `biophilic`) karena digunakan oleh parameter URL `?service=` di `pages/detail-layanan.html`.
- **Langkah pemeriksaan:** Buka `pages/detail-layanan.html`, klik keempat tab layanan, centang modul tambahan, lalu pastikan angka estimasi minggu berubah.

### 3. Seluruh Teks Halaman ID & EN (`window.RUANG_I18N`)
- **Lokasi file:** `RUANG_UTAMA_WEBSITE/assets/js/translations.js`
- **Penanda pencarian (`Ctrl+F`):** `window.RUANG_I18N = {`
- **Instruksi:** Karena halaman HTML menggunakan atribut `data-i18n`, penggantian teks yang hanya dilakukan di HTML akan tertimpa oleh JavaScript saat halaman dimuat. Selalu perbarui nilai di dalam objek `id: { ... }` dan `en: { ... }` agar kedua bahasa tetap sinkron.
- **Jangan ubah:** nama kunci seperti `'home.heroTitle'`, `'footer.address'`, dan tag `<span class="accent">...</span>` di dalam `'home.heroTitle'`.
- **Langkah pemeriksaan:** Klik tombol `ID` dan `EN` di header kanan atas dan periksa perubahan teks di halaman.

---

## B. Penggantian 10 Aset Foto Lokal (`assets/images/`)

Jumlah total foto di seluruh website **tepat 10 file JPEG**. Pertahankan nama file dan format `.jpg` agar seluruh halaman dan Lightbox di `pages/portofolio-proyek.html` tetap sinkron tanpa mengubah kode HTML.

| No | Nama File | Dimensi Saat Ini | Lokasi Utama Pemakaian |
|---|---|---|---|
| 1 | `01-hero-ruang-utama.jpg` | 1376 × 768 | Hero `index.html`, Lightbox #1, OG Image |
| 2 | `02-studio-meeting-hub.jpg` | 674 × 768 | `tim-manajemen.html` (Principal), Lightbox #2 |
| 3 | `03-focus-acoustic-booths.jpg` | 674 × 768 | `portofolio-proyek.html` Lightbox #3 |
| 4 | `04-team-collaboration.jpg` | 1200 × 670 | Sorotan `index.html`, `tim-manajemen.html`, `layanan-utama.html`, `detail-layanan.html`, Lightbox #4 |
| 5 | `05-engineering-detail.jpg` | 1200 × 896 | `tim-manajemen.html`, `layanan-utama.html`, `detail-layanan.html`, Lightbox #5 |
| 6 | `06-project-tech-campus.jpg` | 770 × 721 | `tim-manajemen.html`, `layanan-utama.html`, `detail-layanan.html`, `solusi-industri.html`, Lightbox #6 |
| 7 | `07-project-financial-suite.jpg` | 660 × 768 | `profil-sejarah.html`, `solusi-industri.html`, Lightbox #7 |
| 8 | `08-project-creative-atelier.jpg` | 660 × 737 | Proyek unggulan `index.html`, `solusi-industri.html`, Lightbox #8 |
| 9 | `09-project-research-library.jpg` | 701 × 768 | `solusi-industri.html`, Lightbox #9 |
| 10 | `10-project-biophilic-atrium.jpg` | 632 × 721 | `layanan-utama.html`, `detail-layanan.html`, Lightbox #10 |

- **Langkah pemeriksaan:** Setelah menimpa file gambar, muat ulang `pages/portofolio-proyek.html` dengan `Ctrl+Shift+R`, pastikan seluruh 10 gambar tampil tajam dan klik satu per satu untuk memverifikasi Lightbox.

---

## C. Penggantian Peta Google Maps & Favicon

### 1. Google Maps Embed (`<iframe>`)
- **Lokasi file:** `RUANG_UTAMA_WEBSITE/index.html` dan `RUANG_UTAMA_WEBSITE/pages/keunggulan-standar.html`
- **Penanda pencarian (`Ctrl+F`):** `maps.google.com/maps?q=SCBD`
- **Kode asli yang harus ditemukan:**
```html
              <iframe
                src="https://maps.google.com/maps?q=SCBD%20Jakarta%20Selatan&amp;t=&amp;z=15&amp;ie=UTF8&amp;iwloc=&amp;output=embed"
                loading="lazy"
                referrerpolicy="no-referrer-when-downgrade"
                data-i18n-title="home.mapTitle"
                title="Peta lokasi demo Ruang Utama di kawasan SCBD, Jakarta Selatan">
              </iframe>
```
- **Posisi pemasangan:** Ganti langsung di dalam `<div class="map-frame">` pada kedua file tersebut.
- **Contoh kode pengganti lengkap:**
```html
              <iframe
                src="https://maps.google.com/maps?q=Alamat%20Resmi%20Perusahaan%20Anda&amp;t=&amp;z=16&amp;ie=UTF8&amp;iwloc=&amp;output=embed"
                loading="lazy"
                referrerpolicy="no-referrer-when-downgrade"
                data-i18n-title="home.mapTitle"
                title="Peta lokasi kantor Nama Perusahaan Anda">
              </iframe>
```
- **Yang boleh / tidak boleh diubah:** Ganti URL pada atribut `src` dan teks `title`. Jangan hapus atribut `loading="lazy"` maupun `referrerpolicy="no-referrer-when-downgrade"`.
- **Langkah pemeriksaan:** Gulir ke bagian `#kontak` di `index.html` dan `pages/keunggulan-standar.html`, lalu pastikan peta menampilkan titik lokasi yang benar.

### 2. Favicon
- **Lokasi file HTML:**
  - `RUANG_UTAMA_WEBSITE/index.html` (`href="./favicon.svg"`)
  - Seluruh 7 file di `RUANG_UTAMA_WEBSITE/pages/*.html` (`href="../favicon.svg"`)
- **Penanda pencarian (`Ctrl+F`):** `rel="icon"`
- **Kode asli di `index.html`:**
```html
  <link rel="icon" type="image/svg+xml" href="./favicon.svg" />
```
- **Kode asli di `pages/*.html`:**
```html
  <link rel="icon" type="image/svg+xml" href="../favicon.svg" />
```
- **Posisi pemasangan:** Di dalam tag `<head>` di atas `<link rel="preconnect" ...>`.
- **Langkah paling aman:** Timpa langsung file `RUANG_UTAMA_WEBSITE/favicon.svg` dengan logo SVG persegi baru (rasio 1:1) tanpa mengubah baris HTML.
- **Langkah pemeriksaan:** Muat ulang halaman dengan `Ctrl+Shift+R` dan periksa ikon pada tab browser.

---

## D. Panduan Penggantian SEO Lengkap per Halaman (Verbatim)

> Ganti contoh domain `https://ruangutama.example/` dengan domain produksi HTTPS resmi milik klien Anda.

---

### Halaman 1 — `RUANG_UTAMA_WEBSITE/index.html` (Beranda)

#### 1.1 Meta Dasar, Canonical, Open Graph & Twitter Card
- **Lokasi folder & file:** `RUANG_UTAMA_WEBSITE/index.html`
- **Penanda pencarian (`Ctrl+F`):** `<title>Ruang Utama — Konsultan Strategi`
- **Potongan kode HTML asli yang harus ditemukan:**
```html
  <title>Ruang Utama — Konsultan Strategi &amp; Desain Interior Ruang Kerja</title>
  <meta name="description" content="Ruang Utama adalah studio perencanaan ruang kerja, arsitektur interior korporat, akustik, dan desain biofilik berbasis di Jakarta (template demo D073)." />
  <meta name="robots" content="index, follow" />
  <link rel="canonical" href="https://ruangutama.example/" />

  <meta property="og:type" content="website" />
  <meta property="og:site_name" content="Ruang Utama" />
  <meta property="og:title" content="Ruang Utama — Konsultan Strategi &amp; Desain Interior Ruang Kerja" />
  <meta property="og:description" content="Merancang ruang kerja presisi yang memperkuat fokus tim: strategi, gambar kerja DED, konstruksi interior, akustik, dan biofilik." />
  <meta property="og:url" content="https://ruangutama.example/" />
  <meta property="og:image" content="https://ruangutama.example/assets/images/01-hero-ruang-utama.jpg" />
  <meta property="og:locale" content="id_ID" />

  <meta name="twitter:card" content="summary_large_image" />
  <meta name="twitter:title" content="Ruang Utama — Konsultan Strategi &amp; Desain Interior Ruang Kerja" />
  <meta name="twitter:description" content="Studio arsitektur interior korporat dengan pendekatan teknis presisi dan elemen biofilik alami." />
  <meta name="twitter:image" content="https://ruangutama.example/assets/images/01-hero-ruang-utama.jpg" />
```
- **Instruksi posisi pemasangan:** Blok ini berada di dalam `<head>` tepat di bawah tag `<meta name="viewport">`. Ganti seluruh blok secara utuh.
- **Potongan kode HTML pengganti lengkap (contoh):**
```html
  <title>Nama Perusahaan Anda — Konsultan Desain Interior Ruang Kerja</title>
  <meta name="description" content="Deskripsi bisnis resmi perusahaan Anda (maksimal 150–160 karakter) beserta kota layanan utama." />
  <meta name="robots" content="index, follow" />
  <link rel="canonical" href="https://domainanda.co.id/" />

  <meta property="og:type" content="website" />
  <meta property="og:site_name" content="Nama Perusahaan Anda" />
  <meta property="og:title" content="Nama Perusahaan Anda — Konsultan Desain Interior Ruang Kerja" />
  <meta property="og:description" content="Ringkasan layanan utama yang akan tampil saat tautan dibagikan ke WhatsApp atau LinkedIn." />
  <meta property="og:url" content="https://domainanda.co.id/" />
  <meta property="og:image" content="https://domainanda.co.id/assets/images/01-hero-ruang-utama.jpg" />
  <meta property="og:locale" content="id_ID" />

  <meta name="twitter:card" content="summary_large_image" />
  <meta name="twitter:title" content="Nama Perusahaan Anda — Konsultan Desain Interior Ruang Kerja" />
  <meta name="twitter:description" content="Ringkasan singkat perusahaan untuk pratinjau kartu tautan." />
  <meta name="twitter:image" content="https://domainanda.co.id/assets/images/01-hero-ruang-utama.jpg" />
```
- **Yang boleh / tidak boleh diubah:**
  - **Boleh:** teks di dalam `<title>` dan nilai `content="..."` serta URL domain pada `href="..."` / `og:url` / `og:image` / `twitter:image`.
  - **Jangan ubah:** nama atribut `property="og:..."`, `name="twitter:..."`, `rel="canonical"`, dan `content="summary_large_image"`.
- **Langkah pemeriksaan:** Buka `View Page Source` (`Ctrl+U`) pada beranda, pastikan domain lama `ruangutama.example` sudah tidak ada, lalu cek pratinjau URL di alat Open Graph debugger setelah situs online.

#### 1.2 Heading Utama (`<h1>`) Beranda
- **Lokasi folder & file:** `RUANG_UTAMA_WEBSITE/index.html`
- **Penanda pencarian (`Ctrl+F`):** `data-i18n-html="home.heroTitle"`
- **Potongan kode HTML asli yang harus ditemukan:**
```html
              <h1 class="hero-title" data-i18n-html="home.heroTitle">Merancang ruang kerja <span class="accent">presisi</span> yang memperkuat fokus tim.</h1>
```
- **Instruksi posisi pemasangan:** Ganti teks di dalam tag `<h1>` **dan** ubah pula nilai `'home.heroTitle'` di `assets/js/translations.js` (karena JavaScript menyinkronkan atribut `data-i18n-html`).
- **Potongan kode HTML pengganti lengkap (contoh):**
```html
              <h1 class="hero-title" data-i18n-html="home.heroTitle">Membangun kantor <span class="accent">modern</span> untuk kinerja tim terbaik.</h1>
```
- **Yang boleh / tidak boleh diubah:** **Boleh** mengganti kalimat dan kata yang disorot di dalam `<span class="accent">`. **Jangan** hapus `class="hero-title"` atau `data-i18n-html="home.heroTitle"`, dan pastikan tetap hanya ada **satu** `<h1>` per halaman.
- **Langkah pemeriksaan:** Muat ulang halaman, tekan `ID` lalu `EN`, dan pastikan judul besar tampil rapi di desktop dan ponsel.

#### 1.3 Contoh Atribut `alt` Gambar Utama
- **Lokasi folder & file:** `RUANG_UTAMA_WEBSITE/index.html`
- **Penanda pencarian (`Ctrl+F`):** `data-i18n-alt="home.heroImgAlt"`
- **Potongan kode HTML asli yang harus ditemukan:**
```html
              <img src="./assets/images/01-hero-ruang-utama.jpg" width="1376" height="768" loading="eager" data-i18n-alt="home.heroImgAlt" alt="Atrium utama kantor pusat berkonsep beton slate, dinding putih melengkung, dan tanaman dalam ruang." />
```
- **Instruksi posisi pemasangan:** Perbarui nilai `alt="..."` di HTML serta kunci `'home.heroImgAlt'` di `assets/js/translations.js`.
- **Potongan kode HTML pengganti lengkap (contoh):**
```html
              <img src="./assets/images/01-hero-ruang-utama.jpg" width="1376" height="768" loading="eager" data-i18n-alt="home.heroImgAlt" alt="Ruang resepsionis kantor pusat Nama Perusahaan Anda di Jakarta." />
```
- **Yang boleh / tidak boleh diubah:** Jangan ubah `src` jika nama file tetap, dan pertahankan `loading="eager"`, `width`, dan `height` untuk mencegah pergeseran layout.
- **Langkah pemeriksaan:** Inspect element (`F12`) pada gambar hero dan pastikan atribut `alt` menampilkan teks baru.

#### 1.4 Structured Data JSON-LD (`Organization`)
- **Lokasi folder & file:** `RUANG_UTAMA_WEBSITE/index.html`
- **Penanda pencarian (`Ctrl+F`):** `application/ld+json`
- **Potongan kode HTML asli yang harus ditemukan:**
```html
  <script type="application/ld+json">
  {
    "@context": "https://schema.org",
    "@type": "Organization",
    "name": "Ruang Utama",
    "url": "https://ruangutama.example/",
    "logo": "https://ruangutama.example/favicon.svg",
    "image": "https://ruangutama.example/assets/images/01-hero-ruang-utama.jpg",
    "description": "Studio perencanaan ruang kerja, arsitektur interior korporat, akustik, dan desain biofilik berbasis di Jakarta (data demo).",
    "email": "halo@ruangutama.example",
    "telephone": "+62-811-9876-543",
    "address": {
      "@type": "PostalAddress",
      "streetAddress": "Gedung Menara Karsa Lt. 9, Kawasan SCBD",
      "addressLocality": "Jakarta Selatan",
      "postalCode": "12190",
      "addressCountry": "ID"
    },
    "sameAs": [
      "https://instagram.com/ruangutama.studio",
      "https://linkedin.com/company/ruang-utama-demo"
    ]
  }
  </script>
```
- **Instruksi posisi pemasangan:** Berada di bagian paling bawah sebelum `</head>`. Ganti seluruh blok JSON dengan tetap menjaga tanda koma dan tanda kutip ganda JSON yang valid.
- **Potongan kode HTML pengganti lengkap (contoh):**
```html
  <script type="application/ld+json">
  {
    "@context": "https://schema.org",
    "@type": "Organization",
    "name": "Nama Perusahaan Anda",
    "url": "https://domainanda.co.id/",
    "logo": "https://domainanda.co.id/favicon.svg",
    "image": "https://domainanda.co.id/assets/images/01-hero-ruang-utama.jpg",
    "description": "Deskripsi resmi bisnis dan layanan utama Anda.",
    "email": "halo@domainanda.co.id",
    "telephone": "+62-812-3456-7890",
    "address": {
      "@type": "PostalAddress",
      "streetAddress": "Alamat Jalan dan Gedung Resmi",
      "addressLocality": "Kota Anda",
      "postalCode": "12345",
      "addressCountry": "ID"
    },
    "sameAs": [
      "https://instagram.com/akunresmi",
      "https://linkedin.com/company/perusahaan-anda"
    ]
  }
  </script>
```
- **Yang boleh / tidak boleh diubah:** Ubah hanya nilai di sebelah kanan titik dua (`:`). Jangan ubah `@context`, `@type`, atau nama kunci properti (`streetAddress`, `addressLocality`, dll.), dan pastikan tidak ada koma berlebih di baris terakhir sebelum `}` atau `]`.
- **Langkah pemeriksaan:** Tempelkan URL/kode halaman ke Google Rich Results Test atau Schema Markup Validator dan pastikan 0 error sintaks JSON.

---

### Halaman 2 — `RUANG_UTAMA_WEBSITE/pages/profil-sejarah.html`
- **Lokasi folder & file:** `RUANG_UTAMA_WEBSITE/pages/profil-sejarah.html`
- **Penanda pencarian (`Ctrl+F`):** `<title>Profil &amp; Sejarah — Ruang Utama</title>`
- **Potongan kode HTML asli yang harus ditemukan:**
```html
  <title>Profil &amp; Sejarah — Ruang Utama</title>
  <meta name="description" content="Latar belakang, perjalanan sejak 2016, visi, misi, dan nilai kerja Ruang Utama dalam perencanaan arsitektur interior ruang kerja korporat." />
  <meta name="robots" content="index, follow" />
  <link rel="canonical" href="https://ruangutama.example/pages/profil-sejarah.html" />

  <meta property="og:type" content="website" />
  <meta property="og:site_name" content="Ruang Utama" />
  <meta property="og:title" content="Profil &amp; Sejarah — Ruang Utama" />
  <meta property="og:description" content="Perjalanan, visi, misi, dan prinsip arsitektur teknis Ruang Utama." />
  <meta property="og:url" content="https://ruangutama.example/pages/profil-sejarah.html" />
  <meta property="og:image" content="https://ruangutama.example/assets/images/07-project-financial-suite.jpg" />

  <meta name="twitter:card" content="summary_large_image" />
  <meta name="twitter:title" content="Profil &amp; Sejarah — Ruang Utama" />
  <meta name="twitter:description" content="Latar belakang dan tonggak perkembangan studio perencanaan ruang kerja Ruang Utama." />
  <meta name="twitter:image" content="https://ruangutama.example/assets/images/07-project-financial-suite.jpg" />
```
- **Instruksi posisi pemasangan:** Di dalam `<head>`, tepat di bawah `<meta name="viewport">`.
- **Potongan kode HTML pengganti lengkap (contoh):**
```html
  <title>Profil &amp; Sejarah — Nama Perusahaan Anda</title>
  <meta name="description" content="Latar belakang, tonggak perjalanan, visi, misi, dan nilai kerja Nama Perusahaan Anda." />
  <meta name="robots" content="index, follow" />
  <link rel="canonical" href="https://domainanda.co.id/pages/profil-sejarah.html" />

  <meta property="og:type" content="website" />
  <meta property="og:site_name" content="Nama Perusahaan Anda" />
  <meta property="og:title" content="Profil &amp; Sejarah — Nama Perusahaan Anda" />
  <meta property="og:description" content="Perjalanan, visi, misi, dan prinsip kerja Nama Perusahaan Anda." />
  <meta property="og:url" content="https://domainanda.co.id/pages/profil-sejarah.html" />
  <meta property="og:image" content="https://domainanda.co.id/assets/images/07-project-financial-suite.jpg" />

  <meta name="twitter:card" content="summary_large_image" />
  <meta name="twitter:title" content="Profil &amp; Sejarah — Nama Perusahaan Anda" />
  <meta name="twitter:description" content="Latar belakang dan tonggak perkembangan Nama Perusahaan Anda." />
  <meta name="twitter:image" content="https://domainanda.co.id/assets/images/07-project-financial-suite.jpg" />
```
- **Yang boleh / tidak boleh diubah:** Ganti teks dan domain; jangan ubah path `/pages/profil-sejarah.html` kecuali nama file diubah.
- **Langkah pemeriksaan:** Periksa tab browser halaman ini dan pastikan `canonical` di `Ctrl+U` mengarah ke domain produksi.

---

### Halaman 3 — `RUANG_UTAMA_WEBSITE/pages/tim-manajemen.html`
- **Lokasi folder & file:** `RUANG_UTAMA_WEBSITE/pages/tim-manajemen.html`
- **Penanda pencarian (`Ctrl+F`):** `<title>Tim &amp; Manajemen — Ruang Utama</title>`
- **Potongan kode HTML asli yang harus ditemukan:**
```html
  <title>Tim &amp; Manajemen — Ruang Utama</title>
  <meta name="description" content="Struktur kepemimpinan lintas disiplin arsitektur, desain interior, teknis MEP, dan manajemen proyek di Ruang Utama (data demo)." />
  <meta name="robots" content="index, follow" />
  <link rel="canonical" href="https://ruangutama.example/pages/tim-manajemen.html" />

  <meta property="og:type" content="website" />
  <meta property="og:site_name" content="Ruang Utama" />
  <meta property="og:title" content="Tim &amp; Manajemen — Ruang Utama" />
  <meta property="og:description" content="Filter praktisi Ruang Utama berdasarkan disiplin arsitektur, MEP, dan manajemen konstruksi." />
  <meta property="og:url" content="https://ruangutama.example/pages/tim-manajemen.html" />
  <meta property="og:image" content="https://ruangutama.example/assets/images/04-team-collaboration.jpg" />

  <meta name="twitter:card" content="summary_large_image" />
  <meta name="twitter:title" content="Tim &amp; Manajemen — Ruang Utama" />
  <meta name="twitter:description" content="Profil kepemimpinan lintas disiplin di studio perencanaan ruang kerja Ruang Utama." />
  <meta name="twitter:image" content="https://ruangutama.example/assets/images/04-team-collaboration.jpg" />
```
- **Instruksi posisi pemasangan:** Di dalam `<head>`, tepat di bawah `<meta name="viewport">`.
- **Potongan kode HTML pengganti lengkap (contoh):**
```html
  <title>Tim &amp; Manajemen — Nama Perusahaan Anda</title>
  <meta name="description" content="Struktur kepemimpinan dan praktisi lintas disiplin di Nama Perusahaan Anda." />
  <meta name="robots" content="index, follow" />
  <link rel="canonical" href="https://domainanda.co.id/pages/tim-manajemen.html" />

  <meta property="og:type" content="website" />
  <meta property="og:site_name" content="Nama Perusahaan Anda" />
  <meta property="og:title" content="Tim &amp; Manajemen — Nama Perusahaan Anda" />
  <meta property="og:description" content="Kenali jajaran kepemimpinan dan tim inti Nama Perusahaan Anda." />
  <meta property="og:url" content="https://domainanda.co.id/pages/tim-manajemen.html" />
  <meta property="og:image" content="https://domainanda.co.id/assets/images/04-team-collaboration.jpg" />

  <meta name="twitter:card" content="summary_large_image" />
  <meta name="twitter:title" content="Tim &amp; Manajemen — Nama Perusahaan Anda" />
  <meta name="twitter:description" content="Profil kepemimpinan Nama Perusahaan Anda." />
  <meta name="twitter:image" content="https://domainanda.co.id/assets/images/04-team-collaboration.jpg" />
```
- **Yang boleh / tidak boleh diubah:** Ganti teks dan domain saja; jangan hapus tag `og:*` atau `twitter:*`.
- **Langkah pemeriksaan:** Cek `Ctrl+U` pada halaman Tim & Manajemen untuk memastikan teks demo `(data demo)` telah hilang.

---

### Halaman 4 — `RUANG_UTAMA_WEBSITE/pages/layanan-utama.html`
- **Lokasi folder & file:** `RUANG_UTAMA_WEBSITE/pages/layanan-utama.html`
- **Penanda pencarian (`Ctrl+F`):** `<title>Layanan Utama — Ruang Utama</title>`
- **Potongan kode HTML asli yang harus ditemukan:**
```html
  <title>Layanan Utama — Ruang Utama</title>
  <meta name="description" content="Katalog layanan Ruang Utama: audit &amp; strategi ruang kerja, desain interior &amp; DED, build konstruksi, serta akustik &amp; integrasi biofilik." />
  <meta name="robots" content="index, follow" />
  <link rel="canonical" href="https://ruangutama.example/pages/layanan-utama.html" />

  <meta property="og:type" content="website" />
  <meta property="og:site_name" content="Ruang Utama" />
  <meta property="og:title" content="Layanan Utama — Ruang Utama" />
  <meta property="og:description" content="Empat paket layanan ruang kerja korporat dengan filter kategori dan tautan detail interaktif." />
  <meta property="og:url" content="https://ruangutama.example/pages/layanan-utama.html" />
  <meta property="og:image" content="https://ruangutama.example/assets/images/05-engineering-detail.jpg" />

  <meta name="twitter:card" content="summary_large_image" />
  <meta name="twitter:title" content="Layanan Utama — Ruang Utama" />
  <meta name="twitter:description" content="Jelajahi layanan audit, desain interior DED, konstruksi, dan peningkatan akustik biofilik." />
  <meta name="twitter:image" content="https://ruangutama.example/assets/images/05-engineering-detail.jpg" />
```
- **Instruksi posisi pemasangan:** Di dalam `<head>`, tepat di bawah `<meta name="viewport">`.
- **Potongan kode HTML pengganti lengkap (contoh):**
```html
  <title>Layanan Utama — Nama Perusahaan Anda</title>
  <meta name="description" content="Katalog lengkap layanan resmi Nama Perusahaan Anda sesuai kebutuhan bisnis." />
  <meta name="robots" content="index, follow" />
  <link rel="canonical" href="https://domainanda.co.id/pages/layanan-utama.html" />

  <meta property="og:type" content="website" />
  <meta property="og:site_name" content="Nama Perusahaan Anda" />
  <meta property="og:title" content="Layanan Utama — Nama Perusahaan Anda" />
  <meta property="og:description" content="Paket layanan ruang kerja korporat dari perencanaan hingga konstruksi." />
  <meta property="og:url" content="https://domainanda.co.id/pages/layanan-utama.html" />
  <meta property="og:image" content="https://domainanda.co.id/assets/images/05-engineering-detail.jpg" />

  <meta name="twitter:card" content="summary_large_image" />
  <meta name="twitter:title" content="Layanan Utama — Nama Perusahaan Anda" />
  <meta name="twitter:description" content="Jelajahi katalog layanan Nama Perusahaan Anda." />
  <meta name="twitter:image" content="https://domainanda.co.id/assets/images/05-engineering-detail.jpg" />
```
- **Yang boleh / tidak boleh diubah:** Ganti teks dan URL domain; jangan ubah atribut `meta` standar.
- **Langkah pemeriksaan:** Cek hasil judul tab browser dan pastikan `og:url` sama persis dengan URL publik halaman.

---

### Halaman 5 — `RUANG_UTAMA_WEBSITE/pages/detail-layanan.html`
- **Lokasi folder & file:** `RUANG_UTAMA_WEBSITE/pages/detail-layanan.html`
- **Penanda pencarian (`Ctrl+F`):** `<title>Detail Layanan — Ruang Utama</title>`
- **Potongan kode HTML asli yang harus ditemukan:**
```html
  <title>Detail Layanan — Ruang Utama</title>
  <meta name="description" content="Tinjau rincian ruang lingkup, keluaran dokumen, estimasi durasi minggu, dan modul tambahan opsional untuk keempat layanan Ruang Utama." />
  <meta name="robots" content="index, follow" />
  <link rel="canonical" href="https://ruangutama.example/pages/detail-layanan.html" />

  <meta property="og:type" content="website" />
  <meta property="og:site_name" content="Ruang Utama" />
  <meta property="og:title" content="Detail Layanan — Ruang Utama" />
  <meta property="og:description" content="Simulator lingkup kerja interaktif untuk Audit, Desain Interior DED, Build Konstruksi, dan Akustik Biofilik." />
  <meta property="og:url" content="https://ruangutama.example/pages/detail-layanan.html" />
  <meta property="og:image" content="https://ruangutama.example/assets/images/05-engineering-detail.jpg" />

  <meta name="twitter:card" content="summary_large_image" />
  <meta name="twitter:title" content="Detail Layanan — Ruang Utama" />
  <meta name="twitter:description" content="Pilih layanan Ruang Utama untuk melihat spesifikasi dokumen, cakupan kerja, dan estimasi jadwal." />
  <meta name="twitter:image" content="https://ruangutama.example/assets/images/05-engineering-detail.jpg" />
```
- **Instruksi posisi pemasangan:** Di dalam `<head>`, tepat di bawah `<meta name="viewport">`.
- **Potongan kode HTML pengganti lengkap (contoh):**
```html
  <title>Detail Layanan — Nama Perusahaan Anda</title>
  <meta name="description" content="Rincian ruang lingkup pekerjaan, keluaran dokumen, dan estimasi jadwal layanan Nama Perusahaan Anda." />
  <meta name="robots" content="index, follow" />
  <link rel="canonical" href="https://domainanda.co.id/pages/detail-layanan.html" />

  <meta property="og:type" content="website" />
  <meta property="og:site_name" content="Nama Perusahaan Anda" />
  <meta property="og:title" content="Detail Layanan — Nama Perusahaan Anda" />
  <meta property="og:description" content="Tinjau ruang lingkup kerja dan modul tambahan opsional dari Nama Perusahaan Anda." />
  <meta property="og:url" content="https://domainanda.co.id/pages/detail-layanan.html" />
  <meta property="og:image" content="https://domainanda.co.id/assets/images/05-engineering-detail.jpg" />

  <meta name="twitter:card" content="summary_large_image" />
  <meta name="twitter:title" content="Detail Layanan — Nama Perusahaan Anda" />
  <meta name="twitter:description" content="Spesifikasi dokumen dan cakupan kerja layanan Nama Perusahaan Anda." />
  <meta name="twitter:image" content="https://domainanda.co.id/assets/images/05-engineering-detail.jpg" />
```
- **Yang boleh / tidak boleh diubah:** Ganti teks dan domain saja; jangan hapus parameter `?service=` pada tautan masuk dari halaman lain.
- **Langkah pemeriksaan:** Buka `pages/detail-layanan.html?service=design` dan pastikan tab kedua aktif serta `<title>` di tab browser sudah diperbarui.

---

### Halaman 6 — `RUANG_UTAMA_WEBSITE/pages/solusi-industri.html`
- **Lokasi folder & file:** `RUANG_UTAMA_WEBSITE/pages/solusi-industri.html`
- **Penanda pencarian (`Ctrl+F`):** `<title>Solusi Industri — Ruang Utama</title>`
- **Potongan kode HTML asli yang harus ditemukan:**
```html
  <title>Solusi Industri — Ruang Utama</title>
  <meta name="description" content="Pendekatan perencanaan ruang kerja khusus untuk sektor teknologi, finansial &amp; hukum, studio kreatif, serta lembaga riset dan edukasi." />
  <meta name="robots" content="index, follow" />
  <link rel="canonical" href="https://ruangutama.example/pages/solusi-industri.html" />

  <meta property="og:type" content="website" />
  <meta property="og:site_name" content="Ruang Utama" />
  <meta property="og:title" content="Solusi Industri — Ruang Utama" />
  <meta property="og:description" content="Empat pola blueprint interior kantor yang dirancang mengikuti karakter unik tiap sektor industri." />
  <meta property="og:url" content="https://ruangutama.example/pages/solusi-industri.html" />
  <meta property="og:image" content="https://ruangutama.example/assets/images/06-project-tech-campus.jpg" />

  <meta name="twitter:card" content="summary_large_image" />
  <meta name="twitter:title" content="Solusi Industri — Ruang Utama" />
  <meta name="twitter:description" content="Solusi ruang kerja untuk perusahaan teknologi, finansial, kreatif, dan institusi riset." />
  <meta name="twitter:image" content="https://ruangutama.example/assets/images/06-project-tech-campus.jpg" />
```
- **Instruksi posisi pemasangan:** Di dalam `<head>`, tepat di bawah `<meta name="viewport">`.
- **Potongan kode HTML pengganti lengkap (contoh):**
```html
  <title>Solusi Industri — Nama Perusahaan Anda</title>
  <meta name="description" content="Solusi perencanaan ruang kerja khusus untuk sektor industri yang dilayani Nama Perusahaan Anda." />
  <meta name="robots" content="index, follow" />
  <link rel="canonical" href="https://domainanda.co.id/pages/solusi-industri.html" />

  <meta property="og:type" content="website" />
  <meta property="og:site_name" content="Nama Perusahaan Anda" />
  <meta property="og:title" content="Solusi Industri — Nama Perusahaan Anda" />
  <meta property="og:description" content="Pendekatan arsitektur interior berbeda sesuai kebutuhan tiap sektor bisnis." />
  <meta property="og:url" content="https://domainanda.co.id/pages/solusi-industri.html" />
  <meta property="og:image" content="https://domainanda.co.id/assets/images/06-project-tech-campus.jpg" />

  <meta name="twitter:card" content="summary_large_image" />
  <meta name="twitter:title" content="Solusi Industri — Nama Perusahaan Anda" />
  <meta name="twitter:description" content="Solusi ruang kerja lintas sektor dari Nama Perusahaan Anda." />
  <meta name="twitter:image" content="https://domainanda.co.id/assets/images/06-project-tech-campus.jpg" />
```
- **Yang boleh / tidak boleh diubah:** Ganti teks dan domain saja.
- **Langkah pemeriksaan:** Cek `Ctrl+U` dan pastikan seluruh tautan `og:image` mengarah ke file gambar HTTPS yang dapat dibuka publik.

---

### Halaman 7 — `RUANG_UTAMA_WEBSITE/pages/keunggulan-standar.html`
- **Lokasi folder & file:** `RUANG_UTAMA_WEBSITE/pages/keunggulan-standar.html`
- **Penanda pencarian (`Ctrl+F`):** `<title>Keunggulan &amp; Standar — Ruang Utama</title>`
- **Potongan kode HTML asli yang harus ditemukan:**
```html
  <title>Keunggulan &amp; Standar — Ruang Utama</title>
  <meta name="description" content="Standar pengendalian mutu, pelaporan mingguan, prosedur kerja FAQ, serta formulir konsultasi ruang kerja Ruang Utama." />
  <meta name="robots" content="index, follow" />
  <link rel="canonical" href="https://ruangutama.example/pages/keunggulan-standar.html" />

  <meta property="og:type" content="website" />
  <meta property="og:site_name" content="Ruang Utama" />
  <meta property="og:title" content="Keunggulan &amp; Standar — Ruang Utama" />
  <meta property="og:description" content="Empat gerbang inspeksi mutu, prosedur FAQ pelaksanaan lapangan, dan saluran konsultasi Ruang Utama." />
  <meta property="og:url" content="https://ruangutama.example/pages/keunggulan-standar.html" />
  <meta property="og:image" content="https://ruangutama.example/assets/images/01-hero-ruang-utama.jpg" />

  <meta name="twitter:card" content="summary_large_image" />
  <meta name="twitter:title" content="Keunggulan &amp; Standar — Ruang Utama" />
  <meta name="twitter:description" content="Prosedur kerja dan standar kendali mutu Ruang Utama untuk proyek interior korporat." />
  <meta name="twitter:image" content="https://ruangutama.example/assets/images/01-hero-ruang-utama.jpg" />
```
- **Instruksi posisi pemasangan:** Di dalam `<head>`, tepat di bawah `<meta name="viewport">`.
- **Potongan kode HTML pengganti lengkap (contoh):**
```html
  <title>Keunggulan &amp; Standar — Nama Perusahaan Anda</title>
  <meta name="description" content="Standar kendali mutu, prosedur kerja, FAQ, dan formulir konsultasi Nama Perusahaan Anda." />
  <meta name="robots" content="index, follow" />
  <link rel="canonical" href="https://domainanda.co.id/pages/keunggulan-standar.html" />

  <meta property="og:type" content="website" />
  <meta property="og:site_name" content="Nama Perusahaan Anda" />
  <meta property="og:title" content="Keunggulan &amp; Standar — Nama Perusahaan Anda" />
  <meta property="og:description" content="Prosedur pelaksanaan proyek dan standar mutu Nama Perusahaan Anda." />
  <meta property="og:url" content="https://domainanda.co.id/pages/keunggulan-standar.html" />
  <meta property="og:image" content="https://domainanda.co.id/assets/images/01-hero-ruang-utama.jpg" />

  <meta name="twitter:card" content="summary_large_image" />
  <meta name="twitter:title" content="Keunggulan &amp; Standar — Nama Perusahaan Anda" />
  <meta name="twitter:description" content="Standar kendali mutu dan konsultasi proyek Nama Perusahaan Anda." />
  <meta name="twitter:image" content="https://domainanda.co.id/assets/images/01-hero-ruang-utama.jpg" />
```
- **Yang boleh / tidak boleh diubah:** Ganti teks dan domain saja; jangan hapus karakter `&amp;` atau biarkan `&` mentah tanpa escape jika diperlukan.
- **Langkah pemeriksaan:** Uji buka halaman dan klik 4 pertanyaan accordion serta cek `Ctrl+U`.

---

### Halaman 8 — `RUANG_UTAMA_WEBSITE/pages/portofolio-proyek.html`
- **Lokasi folder & file:** `RUANG_UTAMA_WEBSITE/pages/portofolio-proyek.html`
- **Penanda pencarian (`Ctrl+F`):** `<title>Portofolio &amp; Proyek — Ruang Utama</title>`
- **Potongan kode HTML asli yang harus ditemukan:**
```html
  <title>Portofolio &amp; Proyek — Ruang Utama</title>
  <meta name="description" content="Galeri 10 dokumentasi ruang kerja, ruang rapat direksi, atrium biofilik, dan detail konstruksi Ruang Utama dengan filter kategori dan Lightbox." />
  <meta name="robots" content="index, follow" />
  <link rel="canonical" href="https://ruangutama.example/pages/portofolio-proyek.html" />

  <meta property="og:type" content="website" />
  <meta property="og:site_name" content="Ruang Utama" />
  <meta property="og:title" content="Portofolio &amp; Proyek — Ruang Utama" />
  <meta property="og:description" content="Telusuri 10 dokumentasi interior ruang kerja dan detail material dalam tampilan Lightbox layar penuh." />
  <meta property="og:url" content="https://ruangutama.example/pages/portofolio-proyek.html" />
  <meta property="og:image" content="https://ruangutama.example/assets/images/08-project-creative-atelier.jpg" />

  <meta name="twitter:card" content="summary_large_image" />
  <meta name="twitter:title" content="Portofolio &amp; Proyek — Ruang Utama" />
  <meta name="twitter:description" content="Katalog proyek contoh arsitektur interior korporat Ruang Utama." />
  <meta name="twitter:image" content="https://ruangutama.example/assets/images/08-project-creative-atelier.jpg" />
```
- **Instruksi posisi pemasangan:** Di dalam `<head>`, tepat di bawah `<meta name="viewport">`.
- **Potongan kode HTML pengganti lengkap (contoh):**
```html
  <title>Portofolio &amp; Proyek — Nama Perusahaan Anda</title>
  <meta name="description" content="Galeri dokumentasi proyek ruang kerja dan arsitektur interior pilihan Nama Perusahaan Anda." />
  <meta name="robots" content="index, follow" />
  <link rel="canonical" href="https://domainanda.co.id/pages/portofolio-proyek.html" />

  <meta property="og:type" content="website" />
  <meta property="og:site_name" content="Nama Perusahaan Anda" />
  <meta property="og:title" content="Portofolio &amp; Proyek — Nama Perusahaan Anda" />
  <meta property="og:description" content="Dokumentasi proyek pilihan Nama Perusahaan Anda dengan filter kategori dan tampilan layar penuh." />
  <meta property="og:url" content="https://domainanda.co.id/pages/portofolio-proyek.html" />
  <meta property="og:image" content="https://domainanda.co.id/assets/images/08-project-creative-atelier.jpg" />

  <meta name="twitter:card" content="summary_large_image" />
  <meta name="twitter:title" content="Portofolio &amp; Proyek — Nama Perusahaan Anda" />
  <meta name="twitter:description" content="Katalog proyek arsitektur interior Nama Perusahaan Anda." />
  <meta name="twitter:image" content="https://domainanda.co.id/assets/images/08-project-creative-atelier.jpg" />
```
- **Yang boleh / tidak boleh diubah:** Ganti teks dan domain saja; jangan hapus tombol `data-lightbox-index="0"` sampai `"9"` di badan halaman.
- **Langkah pemeriksaan:** Cek `Ctrl+U`, uji filter kategori (`Semua`, `Kantor & Direksi`, `Biofilik & Riset`, `Teknis & Studio`), lalu buka foto ke-1 hingga ke-10 di Lightbox.

---

## E. Penggantian Domain di `sitemap.xml` dan `robots.txt`

### 1. `RUANG_UTAMA_WEBSITE/sitemap.xml`
- **Penanda pencarian (`Ctrl+F`):** `https://ruangutama.example/`
- **Instruksi:** Gunakan fitur *Find & Replace All* untuk mengganti `https://ruangutama.example/` menjadi `https://domainanda.co.id/`, dan perbarui tanggal `<lastmod>`.
- **Langkah pemeriksaan:** Setelah situs online, buka `https://domainanda.co.id/sitemap.xml` di browser dan pastikan muncul struktur XML valid berisi tepat 8 `<url>`.

### 2. `RUANG_UTAMA_WEBSITE/robots.txt`
- **Penanda pencarian (`Ctrl+F`):** `Sitemap: https://ruangutama.example/sitemap.xml`
- **Kode asli yang harus ditemukan:**
```text
User-agent: *
Allow: /

Sitemap: https://ruangutama.example/sitemap.xml
```
- **Kode pengganti lengkap (contoh):**
```text
User-agent: *
Allow: /

Sitemap: https://domainanda.co.id/sitemap.xml
```
- **Langkah pemeriksaan:** Pastikan dapat diakses di `https://domainanda.co.id/robots.txt`, lalu kirimkan `sitemap.xml` ke Google Search Console.
