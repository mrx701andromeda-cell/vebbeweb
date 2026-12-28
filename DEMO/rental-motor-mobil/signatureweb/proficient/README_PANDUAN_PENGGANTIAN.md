# README PANDUAN PENGGANTIAN — JalanJauh Rent

Panduan praktis berbahasa Indonesia untuk mengganti seluruh data demo **JalanJauh Rent (D088 Signature Web Proficient)** menjadi website milik pelanggan sebenarnya. Seluruh lokasi file dan potongan kode HTML di bawah disalin **persis dari file final** di dalam paket ZIP ini.

## 1. Identitas, Branding & Informasi Bisnis

| Item / Bagian | Status | Data yang Harus Disiapkan | Lokasi File Aktual | Cara Mengganti | Cara Memeriksa |
|---|---|---|---|---|---|
| Nama Brand & Wordmark | WAJIB DIGANTI | Nama bisnis resmi pelanggan | `assets/js/translations.js` (`JJ_CONFIG.brandName`), seluruh 10 file HTML (`<title>`, OG, footer) | Ubah `brandName` lalu perbarui judul & meta di tiap HTML | Buka semua halaman, cek header, tab browser, dan footer |
| Logo Monogram & Favicon | WAJIB DIGANTI | File logo SVG/PNG bisnis (rasio 1:1) | `favicon.svg` & `assets/js/main.js` (`getLogoSvg()`) | Timpa `favicon.svg` dan sesuaikan `<svg>` di fungsi `getLogoSvg()` | Refresh browser, cek ikon tab & logo di header/footer |
| Palet Warna & Tipografi | OPSIONAL | Kode warna HEX & nama font Google | `assets/css/style.css` (`:root`) & `<link href="https://fonts.googleapis.com/...">` di 10 HTML | Ubah variabel `--oxblood`, `--parchment`, `--gold`, `--font-display`, `--font-body` | Periksa kontras teks di desktop dan HP |
| Nomor WhatsApp & Telepon | WAJIB DIGANTI | Nomor aktif format `628...` | `assets/js/translations.js` (`JJ_CONFIG.whatsappNumber`, `phoneDisplay`, `emergencyPhone`) & `href` fallback di HTML | Ganti seluruh `6281200008800` dan `+62 812-0000-8800` | Klik tombol WA melayang & CTA di setiap halaman |
| Email, Alamat & Jam Buka | WAJIB DIGANTI | Email aktif, alamat lengkap, jam layanan | `assets/js/translations.js` (`JJ_CONFIG.email`, `addressId/En`, `hoursId/En`) & `pages/area-layanan.html` | Edit nilai di `JJ_CONFIG` serta blok alamat di `area-layanan.html` | Periksa footer dan halaman Area Layanan dalam mode ID & EN |
| Google Maps Embed & Link | WAJIB DIGANTI | Koordinat/embed lokasi asli | `assets/js/translations.js` (`mapEmbedUrl`, `mapDirectUrl`) & `pages/area-layanan.html` | Tempel URL embed dari Google Maps ke atribut `src` iframe & `href` tombol | Buka `pages/area-layanan.html`, pastikan pin tepat |
| Media Sosial | OPSIONAL | URL Instagram, TikTok, Facebook, YouTube | `assets/js/translations.js` (`JJ_CONFIG.socials`) | Ganti URL `.demo` dengan akun resmi (atau hapus yang tidak dipakai) | Klik setiap tautan sosial di footer |
| Domain Final | WAJIB DIGANTI | Domain aktif ber-HTTPS | 10 file HTML, `sitemap.xml`, `robots.txt` | Gunakan Find & Replace `https://CONTOH-DOMAIN-PELANGGAN.com` | Cek `view-source:` canonical, OG URL, dan `/sitemap.xml` |

## 2. Data Khusus Kategori Rental Mobil

| Item / Bagian | Status | Data yang Harus Disiapkan | Lokasi File Aktual | Cara Mengganti | Cara Memeriksa |
|---|---|---|---|---|---|
| Daftar 5 Unit Armada & Tarif | WAJIB DIGANTI | Nama unit, kategori, transmisi, kapasitas, mesin, deposit, tarif harian/mingguan/bulanan | `assets/js/translations.js` (`window.JJ_FLEET`) | Edit setiap objek unit (pertahankan struktur `id`/`en` dan nama file `image`) | Buka `katalog-kendaraan.html`, `detail-kendaraan.html`, & kalkulator di `paket-sewa.html` |
| Daftar Paket & Layanan Termasuk | WAJIB DIGANTI | Rincian paket harian/mingguan/bulanan | `pages/paket-sewa.html` & `assets/js/translations.js` (`pkg_*`) | Edit `data-lang-block="id"` dan `"en"` serta nilai `JJ_I18N` | Klik seluruh tab paket dalam mode ID & EN |
| Syarat Dokumen, Usia & Deposit | WAJIB DIGANTI | Aturan resmi rental mobil/korporat | `pages/syarat-penyewaan.html` | Edit poin di tab `#t-car`, `#t-corp`, dan checklist | Uji perpindahan tab & centang checklist |
| Zona Tarif Antar-Jemput | WAJIB DIGANTI | Nama zona, cakupan wilayah, biaya mobil | `pages/antar-jemput.html` | Edit baris `<tr>` pada kedua `<tbody>` (`id` & `en`) | Cek tabel responsif di HP dan desktop |
| Asuransi, Inspeksi & Hotline Darurat | WAJIB DIGANTI | Polis asuransi aktual & nomor darurat 24 jam | `pages/asuransi-keamanan.html` & `JJ_CONFIG.emergencyPhone` | Ganti kalimat contoh dan `+62 812-0000-8899` | Pastikan tidak ada klaim asuransi yang tidak dimiliki |
| Testimoni Pelanggan (3 Item) | WAJIB DIGANTI | Ulasan nyata atas izin pelanggan | `index.html` & `assets/js/translations.js` (`home_testi_*`) | Ganti kutipan, nama, kota di `JJ_I18N.id` dan `JJ_I18N.en` | Uji slider testimoni di Beranda pada ID & EN |

## 3. Daftar Lengkap 14 Aset Foto (`assets/images/`)

Status seluruh foto: **WAJIB DIGANTI** dengan foto asli armada/operasional milik pelanggan sebelum publikasi komersial (jumlah batas paket: **10 foto**, format disarankan `.webp`, rasio 16:9).

| No | Nama File Aktual | Fungsi Visual | Lokasi Pemanggilan | Rekomendasi Ukuran |
|---|---|---|---|---|
| 01 | `01-hero-armada.webp` | Hero utama Beranda, OG Image Home, Galeri #01 | `index.html`, `JJ_GALLERY` | 1440×804 px (WebP) |
| 02 | `02-mobil-mpv-keluarga.webp` | Kategori Mobil, Unit MPV, OG Detail, Galeri #02 | `index.html`, `detail-kendaraan.html`, `JJ_FLEET` | 1280×714 px (WebP) |
| 03 | `03-mobil-city-hatchback.webp` | Kartu unit Hatchback & Galeri #03 | `JJ_FLEET`, `JJ_GALLERY` | 680×376 px atau lebih (16:9) |
| 04 | `04-mobil-compact-suv.webp` | Kartu unit Compact SUV, OG Katalog, Galeri #04 | `katalog-kendaraan.html`, `JJ_FLEET` | 680×376 px atau lebih (16:9) |
| 05 | `05-mobil-sedan-eksekutif.webp` | Kartu unit Sedan, OG Paket Sewa, Galeri #05 | `paket-sewa.html`, `JJ_FLEET` | 680×376 px atau lebih (16:9) |
| 06 | `06-mobil-van-wisata.webp` | Kartu unit Van Wisata, OG Area Layanan, Galeri #06 | `area-layanan.html`, `JJ_FLEET` | 680×376 px atau lebih (16:9) |
| 11 | `11-layanan-serah-terima.webp` | Hero Tentang, OG Tentang/Syarat, Galeri #11 | `tentang.html`, `syarat-penyewaan.html`, `JJ_GALLERY` | 680×376 px atau lebih (16:9) |
| 12 | `12-layanan-antar-bandara.webp` | Hero Antar-Jemput, OG Antar-Jemput, Galeri #12 | `antar-jemput.html`, `tentang.html`, `JJ_GALLERY` | 680×376 px atau lebih (16:9) |
| 13 | `13-layanan-inspeksi-unit.webp` | Hero Keamanan, OG Keamanan, Galeri #13 | `asuransi-keamanan.html`, `tentang.html`, `JJ_GALLERY` | 680×376 px atau lebih (16:9) |
| 14 | `14-layanan-interior-kabin.webp` | Galeri Tentang, OG Panduan, Galeri #14 | `panduan-penyewaan.html`, `tentang.html`, `JJ_GALLERY` | 680×376 px atau lebih (16:9) |

## 4. Panduan Bilingual (ID / EN)
- **Status:** SUDAH DIKONFIGURASI (Bahasa default: `id`).
- **Lokasi teks terpusat:** `assets/js/translations.js` (`window.JJ_I18N.id` dan `window.JJ_I18N.en`).
- **Lokasi blok HTML ganda:** elemen dengan atribut `data-lang-block="id"` dan `data-lang-block="en"` pada `paket-sewa.html`, `syarat-penyewaan.html`, `antar-jemput.html`, `panduan-penyewaan.html`, `asuransi-keamanan.html`, dan `area-layanan.html`.
- **Mengubah bahasa default:** ubah `defaultLang: "id"` menjadi `"en"` pada `window.JJ_CONFIG` di `assets/js/translations.js`.
- **Catatan SEO bilingual:** Website ini memakai satu URL per halaman dengan penggantian bahasa di sisi klien, sehingga tag `hreflang` URL terpisah **TIDAK DIGUNAKAN**.

## 5. Status Fitur, Formulir, Analytics, Keamanan & Legal
- **Formulir `pages/panduan-penyewaan.html`:** Status **FRONTEND-ONLY (BELUM AKTIF mengirim ke database)**. Hanya menampilkan ringkasan dan tautan WhatsApp. Jika membutuhkan pengiriman email/database otomatis, integrasikan backend/layanan pihak ketiga.
- **Google Analytics 4 / GTM / Meta Pixel:** **TIDAK DIGUNAKAN** pada paket demo ini.
- **Keamanan & Privasi:** Tidak ada API key atau password di kode frontend. Gunakan hosting dengan SSL/HTTPS. Seluruh kebijakan syarat sewa & asuransi adalah draft demo yang wajib ditinjau pemilik bisnis.
- **Performa & Aksesibilitas:** Gambar lokal WebP memakai `loading="lazy"` (kecuali hero LCP `fetchpriority="high"`), ukuran eksplisit `width`/`height`, fokus keyboard `:focus-visible`, dan `prefers-reduced-motion`.

## 6. Panduan Penggantian Kode SEO Spesifik per Halaman (Kode Aktual)

Setiap blok **KODE SAAT INI** di bawah diambil langsung dari file aktual website final. Gunakan **Ctrl+F** pada editor kode (mis. VS Code / Notepad++) untuk menemukan penanda persisnya.

### Halaman: Beranda Rental (`index.html`)

**Bagian:** Title Tag — Beranda Rental  
**File:** `index.html`  
**Cari dengan Ctrl+F:** `<title>`

KODE SAAT INI:
```html
<title>JalanJauh Rent — Rental Mobil Terawat</title>
```
KODE PENGGANTI:
```html
<title>GANTI_DENGAN_JUDUL_HALAMAN_INDEX — GANTI_NAMA_BISNIS</title>
```
Yang diganti: hanya teks di antara `<title>` dan `</title>`. Pastikan unik dan selaras dengan isi halaman.  
Pemeriksaan: buka halaman di browser dan pastikan teks judul tab berubah sesuai yang baru.

**Bagian:** Meta Description — Beranda Rental  
**File:** `index.html`  
**Cari dengan Ctrl+F:** `name="description"`

KODE SAAT INI:
```html
<meta name="description" content="Sewa mobil harian, mingguan, hingga bulanan dengan antar-jemput bandara dan syarat transparan. Demo website resmi JalanJauh Rent." />
```
KODE PENGGANTI:
```html
<meta name="description" content="GANTI_DENGAN_DESKRIPSI_UNIK_HALAMAN_120_155_KARAKTER" />
```
Yang diganti: hanya nilai `content`; pertahankan tag dan atribut lain.  
Pemeriksaan: cek *View Page Source* dan pastikan `meta name="description"` muncul tepat satu kali.

**Bagian:** Meta Robots — Beranda Rental  
**File:** `index.html`  
**Cari dengan Ctrl+F:** `name="robots"`

KODE SAAT INI:
```html
<meta name="robots" content="index, follow" />
```
KODE PENGGANTI:
```html
<meta name="robots" content="index, follow" />
```
Yang diganti: biarkan `index, follow` agar halaman dapat diindeks mesin pencari. Gunakan `noindex, follow` hanya bila halaman memang ingin disembunyikan.  
Pemeriksaan: pastikan tidak ada `noindex` yang tidak disengaja sebelum publikasi.

**Bagian:** Canonical URL — Beranda Rental  
**File:** `index.html`  
**Cari dengan Ctrl+F:** `rel="canonical"`

KODE SAAT INI:
```html
<link rel="canonical" href="https://CONTOH-DOMAIN-PELANGGAN.com/index.html" />
```
KODE PENGGANTI:
```html
<link rel="canonical" href="https://GANTI_DENGAN_DOMAIN_FINAL/index.html" />
```
Yang diganti: ganti `CONTOH-DOMAIN-PELANGGAN.com` dengan domain final ber-HTTPS Anda.  
Pemeriksaan: salin URL canonical ke browser setelah publish dan pastikan membuka halaman ini sendiri tanpa error 404.

**Bagian:** Open Graph & Twitter/X Card — Beranda Rental  
**File:** `index.html`  
**Cari dengan Ctrl+F:** `property="og:title"`

KODE SAAT INI:
```html
<meta property="og:title" content="JalanJauh Rent — Rental Mobil Terawat" />
<meta property="og:description" content="Sewa mobil harian, mingguan, hingga bulanan dengan inspeksi 24 titik dan antar-jemput terjadwal." />
<meta property="og:type" content="website" />
<meta property="og:url" content="https://CONTOH-DOMAIN-PELANGGAN.com/index.html" />
<meta property="og:image" content="https://CONTOH-DOMAIN-PELANGGAN.com/assets/images/01-hero-armada.webp" />
<meta property="og:locale" content="id_ID" />
<meta property="og:locale:alternate" content="en_US" />
<meta name="twitter:card" content="summary_large_image" />
<meta name="twitter:title" content="JalanJauh Rent — Rental Mobil Terawat" />
<meta name="twitter:description" content="Pilihan armada mobil bersih dengan tarif transparan serta layanan antar-jemput." />
<meta name="twitter:image" content="https://CONTOH-DOMAIN-PELANGGAN.com/assets/images/01-hero-armada.webp" />
```
KODE PENGGANTI:
```html
<meta property="og:title" content="GANTI_DENGAN_JUDUL_PREVIEW_SOSIAL" />
<meta property="og:description" content="GANTI_DENGAN_DESKRIPSI_PREVIEW_SOSIAL" />
<meta property="og:type" content="website" />
<meta property="og:url" content="https://GANTI_DENGAN_DOMAIN_FINAL/index.html" />
<meta property="og:image" content="https://GANTI_DENGAN_DOMAIN_FINAL/assets/images/01-hero-armada.webp" />
<meta property="og:locale" content="id_ID" />
<meta property="og:locale:alternate" content="en_US" />
<meta name="twitter:card" content="summary_large_image" />
<meta name="twitter:title" content="GANTI_DENGAN_JUDUL_PREVIEW_SOSIAL" />
<meta name="twitter:description" content="GANTI_DENGAN_DESKRIPSI_PREVIEW_SOSIAL" />
<meta name="twitter:image" content="https://GANTI_DENGAN_DOMAIN_FINAL/assets/images/01-hero-armada.webp" />
```
Yang diganti: `content` judul, deskripsi, serta domain pada `og:url`, `og:image`, dan `twitter:image`. Pastikan gambar preview dapat diakses publik lewat HTTPS.  
Pemeriksaan: uji tautan halaman menggunakan alat *Open Graph Debugger* setelah online.

**Bagian:** Favicon — Beranda Rental  
**File:** `index.html`  
**Cari dengan Ctrl+F:** `rel="icon"`

KODE SAAT INI:
```html
<link rel="icon" type="image/svg+xml" href="./favicon.svg" />
```
KODE PENGGANTI:
```html
<link rel="icon" type="image/svg+xml" href="./favicon.svg" />
```
Yang diganti: ganti isi file `favicon.svg` di root folder dengan logo pelanggan (atau sesuaikan nama file jika memakai `.png`/`.ico`).  
Pemeriksaan: hapus cache browser lalu cek ikon kecil di tab.

**Bagian:** Structured Data / JSON-LD (`AutoRental`) — Beranda Rental  
**File:** `index.html`  
**Cari dengan Ctrl+F:** `application/ld+json`

KODE SAAT INI:
```html
<script type="application/ld+json">
  {
    "@context": "https://schema.org",
    "@type": "AutoRental",
    "name": "JalanJauh Rent",
    "description": "Demo website layanan rental mobil harian, mingguan, dan bulanan.",
    "url": "https://CONTOH-DOMAIN-PELANGGAN.com/index.html",
    "telephone": "+62-812-0000-8800",
    "email": "halo@jalanjauhrent-demo.id",
    "image": "https://CONTOH-DOMAIN-PELANGGAN.com/assets/images/01-hero-armada.webp",
    "address": {
      "@type": "PostalAddress",
      "streetAddress": "Jl. Ring Road Utara No. 88 (Contoh Data Demo)",
      "addressLocality": "Sleman",
      "addressRegion": "DI Yogyakarta",
      "postalCode": "55283",
      "addressCountry": "ID"
    },
    "openingHours": "Mo-Su 07:00-22:00",
    "areaServed": "DI Yogyakarta"
  }
  </script>
```
KODE PENGGANTI:
```html
<script type="application/ld+json">
  {
    "@context": "https://schema.org",
    "@type": "AutoRental",
    "name": "GANTI_NAMA_BISNIS",
    "description": "Demo website layanan rental mobil harian, mingguan, dan bulanan.",
    "url": "https://GANTI_DENGAN_DOMAIN_FINAL/index.html",
    "telephone": "GANTI_NOMOR_TELEPON_BISNIS",
    "email": "GANTI_EMAIL_BISNIS",
    "image": "https://GANTI_DENGAN_DOMAIN_FINAL/assets/images/01-hero-armada.webp",
    "address": {
      "@type": "PostalAddress",
      "streetAddress": "GANTI_ALAMAT_LENGKAP",
      "addressLocality": "GANTI_KOTA",
      "addressRegion": "GANTI_PROVINSI",
      "postalCode": "GANTI_KODE_POS",
      "addressCountry": "ID"
    },
    "openingHours": "Mo-Su 07:00-22:00",
    "areaServed": "GANTI_PROVINSI"
  }
  </script>
```
Yang diganti: seluruh nilai identitas bisnis agar sama persis dengan data nyata di halaman. Jangan mengisi rating/ulasan fiktif.  
Pemeriksaan: validasi dengan *Google Rich Results Test* setelah website online.

**Bagian:** Heading Utama (`<h1>`) — Beranda Rental  
**File:** `index.html`  
**Cari dengan Ctrl+F:** `<h1`

KODE SAAT INI:
```html
<h1 class="hero-title" style="color:var(--oxblood)" data-i18n="home_h1">Pilih unit bersih, berangkat tanpa drama.</h1>
```
KODE PENGGANTI (sesuaikan juga kunci `data-i18n` terkait di `assets/js/translations.js`):
```html
<h1 class="hero-title" style="color:var(--oxblood)" data-i18n="home_h1">GANTI_DENGAN_HEADING_UTAMA_HALAMAN</h1>
```
Yang diganti: teks headline di HTML **dan** padanan kuncinya di `assets/js/translations.js` (agar tidak tertimpa saat JavaScript aktif).  
Pemeriksaan: pastikan hanya ada tepat satu `<h1>` utama di halaman ini.

**Bagian:** Gambar & Alt Text Statis — Beranda Rental  
**File:** `index.html`  
**Cari dengan Ctrl+F:** `<img `

KODE SAAT INI (contoh gambar statis pada halaman):
```html
<img src="./assets/images/01-hero-armada.webp" data-gallery-alt="01" alt="SUV crossover putih JalanJauh Rent terparkir di halaman modern" fetchpriority="high" width="1440" height="804" />
<img src="./assets/images/02-mobil-mpv-keluarga.webp" data-gallery-alt="02" alt="Mobil MPV 7 penumpang melaju di jalan beraspal perbukitan hijau" loading="lazy" width="1280" height="714" />
```
KODE PENGGANTI (pertahankan `src`, `width`, `height`, `loading`, dan `data-gallery-alt`; ubah teks `alt` serta entri `alt` di `JJ_GALLERY` pada `assets/js/translations.js`):
```html
<img src="./assets/images/01-hero-armada.webp" data-gallery-alt="GANTI_DENGAN_DESKRIPSI_FOTO_YANG_AKURAT" alt="GANTI_DENGAN_DESKRIPSI_FOTO_YANG_AKURAT" fetchpriority="high" width="1440" height="804" />
<img src="./assets/images/02-mobil-mpv-keluarga.webp" data-gallery-alt="GANTI_DENGAN_DESKRIPSI_FOTO_YANG_AKURAT" alt="GANTI_DENGAN_DESKRIPSI_FOTO_YANG_AKURAT" loading="lazy" width="1280" height="714" />
```
Pemeriksaan: pastikan foto tampil tajam dan teks alternatif sesuai foto asli baik dalam mode ID maupun EN.

---

### Halaman: Tentang Rental (`pages/tentang.html`)

**Bagian:** Title Tag — Tentang Rental  
**File:** `pages/tentang.html`  
**Cari dengan Ctrl+F:** `<title>`

KODE SAAT INI:
```html
<title>Tentang Rental — JalanJauh Rent</title>
```
KODE PENGGANTI:
```html
<title>GANTI_DENGAN_JUDUL_HALAMAN_TENTANG — GANTI_NAMA_BISNIS</title>
```
Yang diganti: hanya teks di antara `<title>` dan `</title>`. Pastikan unik dan selaras dengan isi halaman.  
Pemeriksaan: buka halaman di browser dan pastikan teks judul tab berubah sesuai yang baru.

**Bagian:** Meta Description — Tentang Rental  
**File:** `pages/tentang.html`  
**Cari dengan Ctrl+F:** `name="description"`

KODE SAAT INI:
```html
<meta name="description" content="Profil, pengalaman operasional, visi misi, dan komitmen perawatan armada JalanJauh Rent." />
```
KODE PENGGANTI:
```html
<meta name="description" content="GANTI_DENGAN_DESKRIPSI_UNIK_HALAMAN_120_155_KARAKTER" />
```
Yang diganti: hanya nilai `content`; pertahankan tag dan atribut lain.  
Pemeriksaan: cek *View Page Source* dan pastikan `meta name="description"` muncul tepat satu kali.

**Bagian:** Meta Robots — Tentang Rental  
**File:** `pages/tentang.html`  
**Cari dengan Ctrl+F:** `name="robots"`

KODE SAAT INI:
```html
<meta name="robots" content="index, follow" />
```
KODE PENGGANTI:
```html
<meta name="robots" content="index, follow" />
```
Yang diganti: biarkan `index, follow` agar halaman dapat diindeks mesin pencari. Gunakan `noindex, follow` hanya bila halaman memang ingin disembunyikan.  
Pemeriksaan: pastikan tidak ada `noindex` yang tidak disengaja sebelum publikasi.

**Bagian:** Canonical URL — Tentang Rental  
**File:** `pages/tentang.html`  
**Cari dengan Ctrl+F:** `rel="canonical"`

KODE SAAT INI:
```html
<link rel="canonical" href="https://CONTOH-DOMAIN-PELANGGAN.com/pages/tentang.html" />
```
KODE PENGGANTI:
```html
<link rel="canonical" href="https://GANTI_DENGAN_DOMAIN_FINAL/pages/tentang.html" />
```
Yang diganti: ganti `CONTOH-DOMAIN-PELANGGAN.com` dengan domain final ber-HTTPS Anda.  
Pemeriksaan: salin URL canonical ke browser setelah publish dan pastikan membuka halaman ini sendiri tanpa error 404.

**Bagian:** Open Graph & Twitter/X Card — Tentang Rental  
**File:** `pages/tentang.html`  
**Cari dengan Ctrl+F:** `property="og:title"`

KODE SAAT INI:
```html
<meta property="og:title" content="Tentang Rental — JalanJauh Rent" />
<meta property="og:description" content="Profil, pengalaman operasional, visi misi, dan komitmen perawatan armada JalanJauh Rent." />
<meta property="og:type" content="website" />
<meta property="og:url" content="https://CONTOH-DOMAIN-PELANGGAN.com/pages/tentang.html" />
<meta property="og:image" content="https://CONTOH-DOMAIN-PELANGGAN.com/assets/images/11-layanan-serah-terima.webp" />
<meta property="og:locale" content="id_ID" />
<meta name="twitter:card" content="summary_large_image" />
<meta name="twitter:title" content="Tentang Rental — JalanJauh Rent" />
<meta name="twitter:description" content="Profil penyedia, standar kerja lapangan, dan komitmen kebersihan armada JalanJauh Rent." />
<meta name="twitter:image" content="https://CONTOH-DOMAIN-PELANGGAN.com/assets/images/11-layanan-serah-terima.webp" />
```
KODE PENGGANTI:
```html
<meta property="og:title" content="GANTI_DENGAN_JUDUL_PREVIEW_SOSIAL" />
<meta property="og:description" content="GANTI_DENGAN_DESKRIPSI_PREVIEW_SOSIAL" />
<meta property="og:type" content="website" />
<meta property="og:url" content="https://GANTI_DENGAN_DOMAIN_FINAL/pages/tentang.html" />
<meta property="og:image" content="https://GANTI_DENGAN_DOMAIN_FINAL/assets/images/11-layanan-serah-terima.webp" />
<meta property="og:locale" content="id_ID" />
<meta name="twitter:card" content="summary_large_image" />
<meta name="twitter:title" content="GANTI_DENGAN_JUDUL_PREVIEW_SOSIAL" />
<meta name="twitter:description" content="GANTI_DENGAN_DESKRIPSI_PREVIEW_SOSIAL" />
<meta name="twitter:image" content="https://GANTI_DENGAN_DOMAIN_FINAL/assets/images/11-layanan-serah-terima.webp" />
```
Yang diganti: `content` judul, deskripsi, serta domain pada `og:url`, `og:image`, dan `twitter:image`. Pastikan gambar preview dapat diakses publik lewat HTTPS.  
Pemeriksaan: uji tautan halaman menggunakan alat *Open Graph Debugger* setelah online.

**Bagian:** Favicon — Tentang Rental  
**File:** `pages/tentang.html`  
**Cari dengan Ctrl+F:** `rel="icon"`

KODE SAAT INI:
```html
<link rel="icon" type="image/svg+xml" href="../favicon.svg" />
```
KODE PENGGANTI:
```html
<link rel="icon" type="image/svg+xml" href="../favicon.svg" />
```
Yang diganti: ganti isi file `favicon.svg` di root folder dengan logo pelanggan (atau sesuaikan nama file jika memakai `.png`/`.ico`).  
Pemeriksaan: hapus cache browser lalu cek ikon kecil di tab.

**Bagian:** Structured Data / JSON-LD — Tentang Rental: **TIDAK DIGUNAKAN** pada halaman ini (schema `AutoRental` utama ditempatkan terpusat di `index.html`).

**Bagian:** Heading Utama (`<h1>`) — Tentang Rental  
**File:** `pages/tentang.html`  
**Cari dengan Ctrl+F:** `<h1`

KODE SAAT INI:
```html
<h1 class="page-title" style="color:var(--oxblood)" data-i18n="about_h1">Mobilitas yang terasa seperti memakai kendaraan sendiri.</h1>
```
KODE PENGGANTI (sesuaikan juga kunci `data-i18n` terkait di `assets/js/translations.js`):
```html
<h1 class="page-title" style="color:var(--oxblood)" data-i18n="about_h1">GANTI_DENGAN_HEADING_UTAMA_HALAMAN</h1>
```
Yang diganti: teks headline di HTML **dan** padanan kuncinya di `assets/js/translations.js` (agar tidak tertimpa saat JavaScript aktif).  
Pemeriksaan: pastikan hanya ada tepat satu `<h1>` utama di halaman ini.

**Bagian:** Gambar & Alt Text Statis — Tentang Rental  
**File:** `pages/tentang.html`  
**Cari dengan Ctrl+F:** `<img `

KODE SAAT INI (contoh gambar statis pada halaman):
```html
<img src="../assets/images/11-layanan-serah-terima.webp" data-gallery-alt="11" alt="Petugas rental menyerahkan kunci mobil kepada pelanggan sambil tersenyum" width="680" height="376" />
<img src="../assets/images/13-layanan-inspeksi-unit.webp" data-gallery-alt="13" alt="Teknisi memeriksa tekanan ban mobil" loading="lazy" width="680" height="376" />
<img src="../assets/images/14-layanan-interior-kabin.webp" data-gallery-alt="14" alt="Interior kabin mobil modern yang bersih" loading="lazy" width="680" height="376" />
<img src="../assets/images/12-layanan-antar-bandara.webp" data-gallery-alt="12" alt="Penjemputan penumpang di area kedatangan bandara" loading="lazy" width="680" height="376" />
```
KODE PENGGANTI (pertahankan `src`, `width`, `height`, `loading`, dan `data-gallery-alt`; ubah teks `alt` serta entri `alt` di `JJ_GALLERY` pada `assets/js/translations.js`):
```html
<img src="../assets/images/11-layanan-serah-terima.webp" data-gallery-alt="GANTI_DENGAN_DESKRIPSI_FOTO_YANG_AKURAT" alt="GANTI_DENGAN_DESKRIPSI_FOTO_YANG_AKURAT" width="680" height="376" />
<img src="../assets/images/13-layanan-inspeksi-unit.webp" data-gallery-alt="GANTI_DENGAN_DESKRIPSI_FOTO_YANG_AKURAT" alt="GANTI_DENGAN_DESKRIPSI_FOTO_YANG_AKURAT" loading="lazy" width="680" height="376" />
<img src="../assets/images/14-layanan-interior-kabin.webp" data-gallery-alt="GANTI_DENGAN_DESKRIPSI_FOTO_YANG_AKURAT" alt="GANTI_DENGAN_DESKRIPSI_FOTO_YANG_AKURAT" loading="lazy" width="680" height="376" />
<img src="../assets/images/12-layanan-antar-bandara.webp" data-gallery-alt="GANTI_DENGAN_DESKRIPSI_FOTO_YANG_AKURAT" alt="GANTI_DENGAN_DESKRIPSI_FOTO_YANG_AKURAT" loading="lazy" width="680" height="376" />
```
Pemeriksaan: pastikan foto tampil tajam dan teks alternatif sesuai foto asli baik dalam mode ID maupun EN.

---

### Halaman: Katalog Kendaraan (`pages/katalog-kendaraan.html`)

**Bagian:** Title Tag — Katalog Kendaraan  
**File:** `pages/katalog-kendaraan.html`  
**Cari dengan Ctrl+F:** `<title>`

KODE SAAT INI:
```html
<title>Katalog Kendaraan — JalanJauh Rent</title>
```
KODE PENGGANTI:
```html
<title>GANTI_DENGAN_JUDUL_HALAMAN_KATALOG_KENDARAAN — GANTI_NAMA_BISNIS</title>
```
Yang diganti: hanya teks di antara `<title>` dan `</title>`. Pastikan unik dan selaras dengan isi halaman.  
Pemeriksaan: buka halaman di browser dan pastikan teks judul tab berubah sesuai yang baru.

**Bagian:** Meta Description — Katalog Kendaraan  
**File:** `pages/katalog-kendaraan.html`  
**Cari dengan Ctrl+F:** `name="description"`

KODE SAAT INI:
```html
<meta name="description" content="Pilih city hatchback, MPV keluarga, compact SUV, sedan eksekutif, hingga van wisata lengkap dengan filter transmisi dan tarif sewa." />
```
KODE PENGGANTI:
```html
<meta name="description" content="GANTI_DENGAN_DESKRIPSI_UNIK_HALAMAN_120_155_KARAKTER" />
```
Yang diganti: hanya nilai `content`; pertahankan tag dan atribut lain.  
Pemeriksaan: cek *View Page Source* dan pastikan `meta name="description"` muncul tepat satu kali.

**Bagian:** Meta Robots — Katalog Kendaraan  
**File:** `pages/katalog-kendaraan.html`  
**Cari dengan Ctrl+F:** `name="robots"`

KODE SAAT INI:
```html
<meta name="robots" content="index, follow" />
```
KODE PENGGANTI:
```html
<meta name="robots" content="index, follow" />
```
Yang diganti: biarkan `index, follow` agar halaman dapat diindeks mesin pencari. Gunakan `noindex, follow` hanya bila halaman memang ingin disembunyikan.  
Pemeriksaan: pastikan tidak ada `noindex` yang tidak disengaja sebelum publikasi.

**Bagian:** Canonical URL — Katalog Kendaraan  
**File:** `pages/katalog-kendaraan.html`  
**Cari dengan Ctrl+F:** `rel="canonical"`

KODE SAAT INI:
```html
<link rel="canonical" href="https://CONTOH-DOMAIN-PELANGGAN.com/pages/katalog-kendaraan.html" />
```
KODE PENGGANTI:
```html
<link rel="canonical" href="https://GANTI_DENGAN_DOMAIN_FINAL/pages/katalog-kendaraan.html" />
```
Yang diganti: ganti `CONTOH-DOMAIN-PELANGGAN.com` dengan domain final ber-HTTPS Anda.  
Pemeriksaan: salin URL canonical ke browser setelah publish dan pastikan membuka halaman ini sendiri tanpa error 404.

**Bagian:** Open Graph & Twitter/X Card — Katalog Kendaraan  
**File:** `pages/katalog-kendaraan.html`  
**Cari dengan Ctrl+F:** `property="og:title"`

KODE SAAT INI:
```html
<meta property="og:title" content="Katalog Kendaraan — JalanJauh Rent" />
<meta property="og:description" content="Daftar lengkap armada mobil dengan filter transmisi, kapasitas, serta harga sewa." />
<meta property="og:type" content="website" />
<meta property="og:url" content="https://CONTOH-DOMAIN-PELANGGAN.com/pages/katalog-kendaraan.html" />
<meta property="og:image" content="https://CONTOH-DOMAIN-PELANGGAN.com/assets/images/04-mobil-compact-suv.webp" />
<meta property="og:locale" content="id_ID" />
<meta name="twitter:card" content="summary_large_image" />
<meta name="twitter:title" content="Katalog Kendaraan — JalanJauh Rent" />
<meta name="twitter:description" content="Filter cepat armada mobil sesuai kebutuhan rute Anda." />
<meta name="twitter:image" content="https://CONTOH-DOMAIN-PELANGGAN.com/assets/images/04-mobil-compact-suv.webp" />
```
KODE PENGGANTI:
```html
<meta property="og:title" content="GANTI_DENGAN_JUDUL_PREVIEW_SOSIAL" />
<meta property="og:description" content="GANTI_DENGAN_DESKRIPSI_PREVIEW_SOSIAL" />
<meta property="og:type" content="website" />
<meta property="og:url" content="https://GANTI_DENGAN_DOMAIN_FINAL/pages/katalog-kendaraan.html" />
<meta property="og:image" content="https://GANTI_DENGAN_DOMAIN_FINAL/assets/images/04-mobil-compact-suv.webp" />
<meta property="og:locale" content="id_ID" />
<meta name="twitter:card" content="summary_large_image" />
<meta name="twitter:title" content="GANTI_DENGAN_JUDUL_PREVIEW_SOSIAL" />
<meta name="twitter:description" content="GANTI_DENGAN_DESKRIPSI_PREVIEW_SOSIAL" />
<meta name="twitter:image" content="https://GANTI_DENGAN_DOMAIN_FINAL/assets/images/04-mobil-compact-suv.webp" />
```
Yang diganti: `content` judul, deskripsi, serta domain pada `og:url`, `og:image`, dan `twitter:image`. Pastikan gambar preview dapat diakses publik lewat HTTPS.  
Pemeriksaan: uji tautan halaman menggunakan alat *Open Graph Debugger* setelah online.

**Bagian:** Favicon — Katalog Kendaraan  
**File:** `pages/katalog-kendaraan.html`  
**Cari dengan Ctrl+F:** `rel="icon"`

KODE SAAT INI:
```html
<link rel="icon" type="image/svg+xml" href="../favicon.svg" />
```
KODE PENGGANTI:
```html
<link rel="icon" type="image/svg+xml" href="../favicon.svg" />
```
Yang diganti: ganti isi file `favicon.svg` di root folder dengan logo pelanggan (atau sesuaikan nama file jika memakai `.png`/`.ico`).  
Pemeriksaan: hapus cache browser lalu cek ikon kecil di tab.

**Bagian:** Structured Data / JSON-LD — Katalog Kendaraan: **TIDAK DIGUNAKAN** pada halaman ini (schema `AutoRental` utama ditempatkan terpusat di `index.html`).

**Bagian:** Heading Utama (`<h1>`) — Katalog Kendaraan  
**File:** `pages/katalog-kendaraan.html`  
**Cari dengan Ctrl+F:** `<h1`

KODE SAAT INI:
```html
<h1 class="page-title" style="color:var(--oxblood)" data-i18n="cat_h1">Temukan mobil sesuai kebutuhan rute.</h1>
```
KODE PENGGANTI (sesuaikan juga kunci `data-i18n` terkait di `assets/js/translations.js`):
```html
<h1 class="page-title" style="color:var(--oxblood)" data-i18n="cat_h1">GANTI_DENGAN_HEADING_UTAMA_HALAMAN</h1>
```
Yang diganti: teks headline di HTML **dan** padanan kuncinya di `assets/js/translations.js` (agar tidak tertimpa saat JavaScript aktif).  
Pemeriksaan: pastikan hanya ada tepat satu `<h1>` utama di halaman ini.

**Bagian:** Gambar & Alt Text — Katalog Kendaraan: dirender dinamis lewat `assets/js/main.js` dari `window.JJ_GALLERY` (`assets/js/translations.js`).

---

### Halaman: Detail Kendaraan (`pages/detail-kendaraan.html`)

**Bagian:** Title Tag — Detail Kendaraan  
**File:** `pages/detail-kendaraan.html`  
**Cari dengan Ctrl+F:** `<title>`

KODE SAAT INI:
```html
<title>Detail Kendaraan — JalanJauh Rent</title>
```
KODE PENGGANTI:
```html
<title>GANTI_DENGAN_JUDUL_HALAMAN_DETAIL_KENDARAAN — GANTI_NAMA_BISNIS</title>
```
Yang diganti: hanya teks di antara `<title>` dan `</title>`. Pastikan unik dan selaras dengan isi halaman.  
Pemeriksaan: buka halaman di browser dan pastikan teks judul tab berubah sesuai yang baru.

**Bagian:** Meta Description — Detail Kendaraan  
**File:** `pages/detail-kendaraan.html`  
**Cari dengan Ctrl+F:** `name="description"`

KODE SAAT INI:
```html
<meta name="description" content="Spesifikasi lengkap, fitur kabin, tarif harian hingga bulanan, dan syarat konfirmasi unit armada JalanJauh Rent." />
```
KODE PENGGANTI:
```html
<meta name="description" content="GANTI_DENGAN_DESKRIPSI_UNIK_HALAMAN_120_155_KARAKTER" />
```
Yang diganti: hanya nilai `content`; pertahankan tag dan atribut lain.  
Pemeriksaan: cek *View Page Source* dan pastikan `meta name="description"` muncul tepat satu kali.

**Bagian:** Meta Robots — Detail Kendaraan  
**File:** `pages/detail-kendaraan.html`  
**Cari dengan Ctrl+F:** `name="robots"`

KODE SAAT INI:
```html
<meta name="robots" content="index, follow" />
```
KODE PENGGANTI:
```html
<meta name="robots" content="index, follow" />
```
Yang diganti: biarkan `index, follow` agar halaman dapat diindeks mesin pencari. Gunakan `noindex, follow` hanya bila halaman memang ingin disembunyikan.  
Pemeriksaan: pastikan tidak ada `noindex` yang tidak disengaja sebelum publikasi.

**Bagian:** Canonical URL — Detail Kendaraan  
**File:** `pages/detail-kendaraan.html`  
**Cari dengan Ctrl+F:** `rel="canonical"`

KODE SAAT INI:
```html
<link rel="canonical" href="https://CONTOH-DOMAIN-PELANGGAN.com/pages/detail-kendaraan.html" />
```
KODE PENGGANTI:
```html
<link rel="canonical" href="https://GANTI_DENGAN_DOMAIN_FINAL/pages/detail-kendaraan.html" />
```
Yang diganti: ganti `CONTOH-DOMAIN-PELANGGAN.com` dengan domain final ber-HTTPS Anda.  
Pemeriksaan: salin URL canonical ke browser setelah publish dan pastikan membuka halaman ini sendiri tanpa error 404.

**Bagian:** Open Graph & Twitter/X Card — Detail Kendaraan  
**File:** `pages/detail-kendaraan.html`  
**Cari dengan Ctrl+F:** `property="og:title"`

KODE SAAT INI:
```html
<meta property="og:title" content="Detail Kendaraan — JalanJauh Rent" />
<meta property="og:description" content="Lihat foto unit, kapasitas, transmisi, fitur, deposit, dan tarif sewa berdasarkan konfirmasi." />
<meta property="og:type" content="website" />
<meta property="og:url" content="https://CONTOH-DOMAIN-PELANGGAN.com/pages/detail-kendaraan.html" />
<meta property="og:image" content="https://CONTOH-DOMAIN-PELANGGAN.com/assets/images/02-mobil-mpv-keluarga.webp" />
<meta property="og:locale" content="id_ID" />
<meta name="twitter:card" content="summary_large_image" />
<meta name="twitter:title" content="Detail Kendaraan — JalanJauh Rent" />
<meta name="twitter:description" content="Spesifikasi mendalam dan tarif lengkap unit armada JalanJauh Rent." />
<meta name="twitter:image" content="https://CONTOH-DOMAIN-PELANGGAN.com/assets/images/02-mobil-mpv-keluarga.webp" />
```
KODE PENGGANTI:
```html
<meta property="og:title" content="GANTI_DENGAN_JUDUL_PREVIEW_SOSIAL" />
<meta property="og:description" content="GANTI_DENGAN_DESKRIPSI_PREVIEW_SOSIAL" />
<meta property="og:type" content="website" />
<meta property="og:url" content="https://GANTI_DENGAN_DOMAIN_FINAL/pages/detail-kendaraan.html" />
<meta property="og:image" content="https://GANTI_DENGAN_DOMAIN_FINAL/assets/images/02-mobil-mpv-keluarga.webp" />
<meta property="og:locale" content="id_ID" />
<meta name="twitter:card" content="summary_large_image" />
<meta name="twitter:title" content="GANTI_DENGAN_JUDUL_PREVIEW_SOSIAL" />
<meta name="twitter:description" content="GANTI_DENGAN_DESKRIPSI_PREVIEW_SOSIAL" />
<meta name="twitter:image" content="https://GANTI_DENGAN_DOMAIN_FINAL/assets/images/02-mobil-mpv-keluarga.webp" />
```
Yang diganti: `content` judul, deskripsi, serta domain pada `og:url`, `og:image`, dan `twitter:image`. Pastikan gambar preview dapat diakses publik lewat HTTPS.  
Pemeriksaan: uji tautan halaman menggunakan alat *Open Graph Debugger* setelah online.

**Bagian:** Favicon — Detail Kendaraan  
**File:** `pages/detail-kendaraan.html`  
**Cari dengan Ctrl+F:** `rel="icon"`

KODE SAAT INI:
```html
<link rel="icon" type="image/svg+xml" href="../favicon.svg" />
```
KODE PENGGANTI:
```html
<link rel="icon" type="image/svg+xml" href="../favicon.svg" />
```
Yang diganti: ganti isi file `favicon.svg` di root folder dengan logo pelanggan (atau sesuaikan nama file jika memakai `.png`/`.ico`).  
Pemeriksaan: hapus cache browser lalu cek ikon kecil di tab.

**Bagian:** Structured Data / JSON-LD — Detail Kendaraan: **TIDAK DIGUNAKAN** pada halaman ini (schema `AutoRental` utama ditempatkan terpusat di `index.html`).

**Bagian:** Heading Utama (`<h1>`) — Detail Kendaraan: **Dibangun dinamis melalui JavaScript** di `assets/js/main.js` (`renderVehicleDetail()`) dari `window.JJ_FLEET` pada `assets/js/translations.js`. Ubah properti `name.id` dan `name.en` pada unit yang diinginkan.

**Bagian:** Gambar & Alt Text — Detail Kendaraan: dirender dinamis lewat `assets/js/main.js` dari `window.JJ_GALLERY` (`assets/js/translations.js`).

---

### Halaman: Paket Sewa (`pages/paket-sewa.html`)

**Bagian:** Title Tag — Paket Sewa  
**File:** `pages/paket-sewa.html`  
**Cari dengan Ctrl+F:** `<title>`

KODE SAAT INI:
```html
<title>Paket Sewa — JalanJauh Rent</title>
```
KODE PENGGANTI:
```html
<title>GANTI_DENGAN_JUDUL_HALAMAN_PAKET_SEWA — GANTI_NAMA_BISNIS</title>
```
Yang diganti: hanya teks di antara `<title>` dan `</title>`. Pastikan unik dan selaras dengan isi halaman.  
Pemeriksaan: buka halaman di browser dan pastikan teks judul tab berubah sesuai yang baru.

**Bagian:** Meta Description — Paket Sewa  
**File:** `pages/paket-sewa.html`  
**Cari dengan Ctrl+F:** `name="description"`

KODE SAAT INI:
```html
<meta name="description" content="Bandingkan paket sewa harian, mingguan, dan bulanan beserta layanan termasuk dan kalkulator estimasi biaya." />
```
KODE PENGGANTI:
```html
<meta name="description" content="GANTI_DENGAN_DESKRIPSI_UNIK_HALAMAN_120_155_KARAKTER" />
```
Yang diganti: hanya nilai `content`; pertahankan tag dan atribut lain.  
Pemeriksaan: cek *View Page Source* dan pastikan `meta name="description"` muncul tepat satu kali.

**Bagian:** Meta Robots — Paket Sewa  
**File:** `pages/paket-sewa.html`  
**Cari dengan Ctrl+F:** `name="robots"`

KODE SAAT INI:
```html
<meta name="robots" content="index, follow" />
```
KODE PENGGANTI:
```html
<meta name="robots" content="index, follow" />
```
Yang diganti: biarkan `index, follow` agar halaman dapat diindeks mesin pencari. Gunakan `noindex, follow` hanya bila halaman memang ingin disembunyikan.  
Pemeriksaan: pastikan tidak ada `noindex` yang tidak disengaja sebelum publikasi.

**Bagian:** Canonical URL — Paket Sewa  
**File:** `pages/paket-sewa.html`  
**Cari dengan Ctrl+F:** `rel="canonical"`

KODE SAAT INI:
```html
<link rel="canonical" href="https://CONTOH-DOMAIN-PELANGGAN.com/pages/paket-sewa.html" />
```
KODE PENGGANTI:
```html
<link rel="canonical" href="https://GANTI_DENGAN_DOMAIN_FINAL/pages/paket-sewa.html" />
```
Yang diganti: ganti `CONTOH-DOMAIN-PELANGGAN.com` dengan domain final ber-HTTPS Anda.  
Pemeriksaan: salin URL canonical ke browser setelah publish dan pastikan membuka halaman ini sendiri tanpa error 404.

**Bagian:** Open Graph & Twitter/X Card — Paket Sewa  
**File:** `pages/paket-sewa.html`  
**Cari dengan Ctrl+F:** `property="og:title"`

KODE SAAT INI:
```html
<meta property="og:title" content="Paket Sewa — JalanJauh Rent" />
<meta property="og:description" content="Pilihan durasi harian, mingguan, dan bulanan untuk mobil beserta simulasi estimasi biaya." />
<meta property="og:type" content="website" />
<meta property="og:url" content="https://CONTOH-DOMAIN-PELANGGAN.com/pages/paket-sewa.html" />
<meta property="og:image" content="https://CONTOH-DOMAIN-PELANGGAN.com/assets/images/05-mobil-sedan-eksekutif.webp" />
<meta property="og:locale" content="id_ID" />
<meta name="twitter:card" content="summary_large_image" />
<meta name="twitter:title" content="Paket Sewa — JalanJauh Rent" />
<meta name="twitter:description" content="Skema sewa fleksibel dan kalkulator estimasi anggaran perjalanan." />
<meta name="twitter:image" content="https://CONTOH-DOMAIN-PELANGGAN.com/assets/images/05-mobil-sedan-eksekutif.webp" />
```
KODE PENGGANTI:
```html
<meta property="og:title" content="GANTI_DENGAN_JUDUL_PREVIEW_SOSIAL" />
<meta property="og:description" content="GANTI_DENGAN_DESKRIPSI_PREVIEW_SOSIAL" />
<meta property="og:type" content="website" />
<meta property="og:url" content="https://GANTI_DENGAN_DOMAIN_FINAL/pages/paket-sewa.html" />
<meta property="og:image" content="https://GANTI_DENGAN_DOMAIN_FINAL/assets/images/05-mobil-sedan-eksekutif.webp" />
<meta property="og:locale" content="id_ID" />
<meta name="twitter:card" content="summary_large_image" />
<meta name="twitter:title" content="GANTI_DENGAN_JUDUL_PREVIEW_SOSIAL" />
<meta name="twitter:description" content="GANTI_DENGAN_DESKRIPSI_PREVIEW_SOSIAL" />
<meta name="twitter:image" content="https://GANTI_DENGAN_DOMAIN_FINAL/assets/images/05-mobil-sedan-eksekutif.webp" />
```
Yang diganti: `content` judul, deskripsi, serta domain pada `og:url`, `og:image`, dan `twitter:image`. Pastikan gambar preview dapat diakses publik lewat HTTPS.  
Pemeriksaan: uji tautan halaman menggunakan alat *Open Graph Debugger* setelah online.

**Bagian:** Favicon — Paket Sewa  
**File:** `pages/paket-sewa.html`  
**Cari dengan Ctrl+F:** `rel="icon"`

KODE SAAT INI:
```html
<link rel="icon" type="image/svg+xml" href="../favicon.svg" />
```
KODE PENGGANTI:
```html
<link rel="icon" type="image/svg+xml" href="../favicon.svg" />
```
Yang diganti: ganti isi file `favicon.svg` di root folder dengan logo pelanggan (atau sesuaikan nama file jika memakai `.png`/`.ico`).  
Pemeriksaan: hapus cache browser lalu cek ikon kecil di tab.

**Bagian:** Structured Data / JSON-LD — Paket Sewa: **TIDAK DIGUNAKAN** pada halaman ini (schema `AutoRental` utama ditempatkan terpusat di `index.html`).

**Bagian:** Heading Utama (`<h1>`) — Paket Sewa  
**File:** `pages/paket-sewa.html`  
**Cari dengan Ctrl+F:** `<h1`

KODE SAAT INI:
```html
<h1 class="page-title" style="color:var(--oxblood)" data-i18n="pkg_h1">Durasi fleksibel dengan komponen biaya yang jelas.</h1>
```
KODE PENGGANTI (sesuaikan juga kunci `data-i18n` terkait di `assets/js/translations.js`):
```html
<h1 class="page-title" style="color:var(--oxblood)" data-i18n="pkg_h1">GANTI_DENGAN_HEADING_UTAMA_HALAMAN</h1>
```
Yang diganti: teks headline di HTML **dan** padanan kuncinya di `assets/js/translations.js` (agar tidak tertimpa saat JavaScript aktif).  
Pemeriksaan: pastikan hanya ada tepat satu `<h1>` utama di halaman ini.

**Bagian:** Gambar & Alt Text — Paket Sewa: dirender dinamis lewat `assets/js/main.js` dari `window.JJ_GALLERY` (`assets/js/translations.js`).

---

### Halaman: Syarat Penyewaan (`pages/syarat-penyewaan.html`)

**Bagian:** Title Tag — Syarat Penyewaan  
**File:** `pages/syarat-penyewaan.html`  
**Cari dengan Ctrl+F:** `<title>`

KODE SAAT INI:
```html
<title>Syarat Penyewaan — JalanJauh Rent</title>
```
KODE PENGGANTI:
```html
<title>GANTI_DENGAN_JUDUL_HALAMAN_SYARAT_PENYEWAAN — GANTI_NAMA_BISNIS</title>
```
Yang diganti: hanya teks di antara `<title>` dan `</title>`. Pastikan unik dan selaras dengan isi halaman.  
Pemeriksaan: buka halaman di browser dan pastikan teks judul tab berubah sesuai yang baru.

**Bagian:** Meta Description — Syarat Penyewaan  
**File:** `pages/syarat-penyewaan.html`  
**Cari dengan Ctrl+F:** `name="description"`

KODE SAAT INI:
```html
<meta name="description" content="Dokumen identitas, usia minimum, SIM, deposit keamanan, dan ketentuan penggunaan unit mobil." />
```
KODE PENGGANTI:
```html
<meta name="description" content="GANTI_DENGAN_DESKRIPSI_UNIK_HALAMAN_120_155_KARAKTER" />
```
Yang diganti: hanya nilai `content`; pertahankan tag dan atribut lain.  
Pemeriksaan: cek *View Page Source* dan pastikan `meta name="description"` muncul tepat satu kali.

**Bagian:** Meta Robots — Syarat Penyewaan  
**File:** `pages/syarat-penyewaan.html`  
**Cari dengan Ctrl+F:** `name="robots"`

KODE SAAT INI:
```html
<meta name="robots" content="index, follow" />
```
KODE PENGGANTI:
```html
<meta name="robots" content="index, follow" />
```
Yang diganti: biarkan `index, follow` agar halaman dapat diindeks mesin pencari. Gunakan `noindex, follow` hanya bila halaman memang ingin disembunyikan.  
Pemeriksaan: pastikan tidak ada `noindex` yang tidak disengaja sebelum publikasi.

**Bagian:** Canonical URL — Syarat Penyewaan  
**File:** `pages/syarat-penyewaan.html`  
**Cari dengan Ctrl+F:** `rel="canonical"`

KODE SAAT INI:
```html
<link rel="canonical" href="https://CONTOH-DOMAIN-PELANGGAN.com/pages/syarat-penyewaan.html" />
```
KODE PENGGANTI:
```html
<link rel="canonical" href="https://GANTI_DENGAN_DOMAIN_FINAL/pages/syarat-penyewaan.html" />
```
Yang diganti: ganti `CONTOH-DOMAIN-PELANGGAN.com` dengan domain final ber-HTTPS Anda.  
Pemeriksaan: salin URL canonical ke browser setelah publish dan pastikan membuka halaman ini sendiri tanpa error 404.

**Bagian:** Open Graph & Twitter/X Card — Syarat Penyewaan  
**File:** `pages/syarat-penyewaan.html`  
**Cari dengan Ctrl+F:** `property="og:title"`

KODE SAAT INI:
```html
<meta property="og:title" content="Syarat Penyewaan — JalanJauh Rent" />
<meta property="og:description" content="Persyaratan dokumen, batas usia, aturan SIM, dan kebijakan deposit penyewaan JalanJauh Rent." />
<meta property="og:type" content="website" />
<meta property="og:url" content="https://CONTOH-DOMAIN-PELANGGAN.com/pages/syarat-penyewaan.html" />
<meta property="og:image" content="https://CONTOH-DOMAIN-PELANGGAN.com/assets/images/11-layanan-serah-terima.webp" />
<meta property="og:locale" content="id_ID" />
<meta name="twitter:card" content="summary_large_image" />
<meta name="twitter:title" content="Syarat Penyewaan — JalanJauh Rent" />
<meta name="twitter:description" content="Cek dokumen yang dibutuhkan sebelum memesan mobil." />
<meta name="twitter:image" content="https://CONTOH-DOMAIN-PELANGGAN.com/assets/images/11-layanan-serah-terima.webp" />
```
KODE PENGGANTI:
```html
<meta property="og:title" content="GANTI_DENGAN_JUDUL_PREVIEW_SOSIAL" />
<meta property="og:description" content="GANTI_DENGAN_DESKRIPSI_PREVIEW_SOSIAL" />
<meta property="og:type" content="website" />
<meta property="og:url" content="https://GANTI_DENGAN_DOMAIN_FINAL/pages/syarat-penyewaan.html" />
<meta property="og:image" content="https://GANTI_DENGAN_DOMAIN_FINAL/assets/images/11-layanan-serah-terima.webp" />
<meta property="og:locale" content="id_ID" />
<meta name="twitter:card" content="summary_large_image" />
<meta name="twitter:title" content="GANTI_DENGAN_JUDUL_PREVIEW_SOSIAL" />
<meta name="twitter:description" content="GANTI_DENGAN_DESKRIPSI_PREVIEW_SOSIAL" />
<meta name="twitter:image" content="https://GANTI_DENGAN_DOMAIN_FINAL/assets/images/11-layanan-serah-terima.webp" />
```
Yang diganti: `content` judul, deskripsi, serta domain pada `og:url`, `og:image`, dan `twitter:image`. Pastikan gambar preview dapat diakses publik lewat HTTPS.  
Pemeriksaan: uji tautan halaman menggunakan alat *Open Graph Debugger* setelah online.

**Bagian:** Favicon — Syarat Penyewaan  
**File:** `pages/syarat-penyewaan.html`  
**Cari dengan Ctrl+F:** `rel="icon"`

KODE SAAT INI:
```html
<link rel="icon" type="image/svg+xml" href="../favicon.svg" />
```
KODE PENGGANTI:
```html
<link rel="icon" type="image/svg+xml" href="../favicon.svg" />
```
Yang diganti: ganti isi file `favicon.svg` di root folder dengan logo pelanggan (atau sesuaikan nama file jika memakai `.png`/`.ico`).  
Pemeriksaan: hapus cache browser lalu cek ikon kecil di tab.

**Bagian:** Structured Data / JSON-LD — Syarat Penyewaan: **TIDAK DIGUNAKAN** pada halaman ini (schema `AutoRental` utama ditempatkan terpusat di `index.html`).

**Bagian:** Heading Utama (`<h1>`) — Syarat Penyewaan  
**File:** `pages/syarat-penyewaan.html`  
**Cari dengan Ctrl+F:** `<h1`

KODE SAAT INI:
```html
<h1 class="page-title" style="color:var(--oxblood)" data-i18n="terms_h1">Ketentuan sederhana agar hak penyewa dan penyedia sama-sama aman.</h1>
```
KODE PENGGANTI (sesuaikan juga kunci `data-i18n` terkait di `assets/js/translations.js`):
```html
<h1 class="page-title" style="color:var(--oxblood)" data-i18n="terms_h1">GANTI_DENGAN_HEADING_UTAMA_HALAMAN</h1>
```
Yang diganti: teks headline di HTML **dan** padanan kuncinya di `assets/js/translations.js` (agar tidak tertimpa saat JavaScript aktif).  
Pemeriksaan: pastikan hanya ada tepat satu `<h1>` utama di halaman ini.

**Bagian:** Gambar & Alt Text — Syarat Penyewaan: dirender dinamis lewat `assets/js/main.js` dari `window.JJ_GALLERY` (`assets/js/translations.js`).

---

### Halaman: Layanan Antar-Jemput (`pages/antar-jemput.html`)

**Bagian:** Title Tag — Layanan Antar-Jemput  
**File:** `pages/antar-jemput.html`  
**Cari dengan Ctrl+F:** `<title>`

KODE SAAT INI:
```html
<title>Layanan Antar-Jemput — JalanJauh Rent</title>
```
KODE PENGGANTI:
```html
<title>GANTI_DENGAN_JUDUL_HALAMAN_ANTAR_JEMPUT — GANTI_NAMA_BISNIS</title>
```
Yang diganti: hanya teks di antara `<title>` dan `</title>`. Pastikan unik dan selaras dengan isi halaman.  
Pemeriksaan: buka halaman di browser dan pastikan teks judul tab berubah sesuai yang baru.

**Bagian:** Meta Description — Layanan Antar-Jemput  
**File:** `pages/antar-jemput.html`  
**Cari dengan Ctrl+F:** `name="description"`

KODE SAAT INI:
```html
<meta name="description" content="Jadwal, zona tarif, dan mekanisme konfirmasi antar-jemput kendaraan ke bandara, stasiun, maupun hotel." />
```
KODE PENGGANTI:
```html
<meta name="description" content="GANTI_DENGAN_DESKRIPSI_UNIK_HALAMAN_120_155_KARAKTER" />
```
Yang diganti: hanya nilai `content`; pertahankan tag dan atribut lain.  
Pemeriksaan: cek *View Page Source* dan pastikan `meta name="description"` muncul tepat satu kali.

**Bagian:** Meta Robots — Layanan Antar-Jemput  
**File:** `pages/antar-jemput.html`  
**Cari dengan Ctrl+F:** `name="robots"`

KODE SAAT INI:
```html
<meta name="robots" content="index, follow" />
```
KODE PENGGANTI:
```html
<meta name="robots" content="index, follow" />
```
Yang diganti: biarkan `index, follow` agar halaman dapat diindeks mesin pencari. Gunakan `noindex, follow` hanya bila halaman memang ingin disembunyikan.  
Pemeriksaan: pastikan tidak ada `noindex` yang tidak disengaja sebelum publikasi.

**Bagian:** Canonical URL — Layanan Antar-Jemput  
**File:** `pages/antar-jemput.html`  
**Cari dengan Ctrl+F:** `rel="canonical"`

KODE SAAT INI:
```html
<link rel="canonical" href="https://CONTOH-DOMAIN-PELANGGAN.com/pages/antar-jemput.html" />
```
KODE PENGGANTI:
```html
<link rel="canonical" href="https://GANTI_DENGAN_DOMAIN_FINAL/pages/antar-jemput.html" />
```
Yang diganti: ganti `CONTOH-DOMAIN-PELANGGAN.com` dengan domain final ber-HTTPS Anda.  
Pemeriksaan: salin URL canonical ke browser setelah publish dan pastikan membuka halaman ini sendiri tanpa error 404.

**Bagian:** Open Graph & Twitter/X Card — Layanan Antar-Jemput  
**File:** `pages/antar-jemput.html`  
**Cari dengan Ctrl+F:** `property="og:title"`

KODE SAAT INI:
```html
<meta property="og:title" content="Layanan Antar-Jemput — JalanJauh Rent" />
<meta property="og:description" content="Layanan pengantaran dan penjemputan unit mobil ke bandara, stasiun kereta, dan penginapan." />
<meta property="og:type" content="website" />
<meta property="og:url" content="https://CONTOH-DOMAIN-PELANGGAN.com/pages/antar-jemput.html" />
<meta property="og:image" content="https://CONTOH-DOMAIN-PELANGGAN.com/assets/images/12-layanan-antar-bandara.webp" />
<meta property="og:locale" content="id_ID" />
<meta name="twitter:card" content="summary_large_image" />
<meta name="twitter:title" content="Layanan Antar-Jemput — JalanJauh Rent" />
<meta name="twitter:description" content="Biaya zona antar-jemput transparan dan jadwal pengantaran terjadwal." />
<meta name="twitter:image" content="https://CONTOH-DOMAIN-PELANGGAN.com/assets/images/12-layanan-antar-bandara.webp" />
```
KODE PENGGANTI:
```html
<meta property="og:title" content="GANTI_DENGAN_JUDUL_PREVIEW_SOSIAL" />
<meta property="og:description" content="GANTI_DENGAN_DESKRIPSI_PREVIEW_SOSIAL" />
<meta property="og:type" content="website" />
<meta property="og:url" content="https://GANTI_DENGAN_DOMAIN_FINAL/pages/antar-jemput.html" />
<meta property="og:image" content="https://GANTI_DENGAN_DOMAIN_FINAL/assets/images/12-layanan-antar-bandara.webp" />
<meta property="og:locale" content="id_ID" />
<meta name="twitter:card" content="summary_large_image" />
<meta name="twitter:title" content="GANTI_DENGAN_JUDUL_PREVIEW_SOSIAL" />
<meta name="twitter:description" content="GANTI_DENGAN_DESKRIPSI_PREVIEW_SOSIAL" />
<meta name="twitter:image" content="https://GANTI_DENGAN_DOMAIN_FINAL/assets/images/12-layanan-antar-bandara.webp" />
```
Yang diganti: `content` judul, deskripsi, serta domain pada `og:url`, `og:image`, dan `twitter:image`. Pastikan gambar preview dapat diakses publik lewat HTTPS.  
Pemeriksaan: uji tautan halaman menggunakan alat *Open Graph Debugger* setelah online.

**Bagian:** Favicon — Layanan Antar-Jemput  
**File:** `pages/antar-jemput.html`  
**Cari dengan Ctrl+F:** `rel="icon"`

KODE SAAT INI:
```html
<link rel="icon" type="image/svg+xml" href="../favicon.svg" />
```
KODE PENGGANTI:
```html
<link rel="icon" type="image/svg+xml" href="../favicon.svg" />
```
Yang diganti: ganti isi file `favicon.svg` di root folder dengan logo pelanggan (atau sesuaikan nama file jika memakai `.png`/`.ico`).  
Pemeriksaan: hapus cache browser lalu cek ikon kecil di tab.

**Bagian:** Structured Data / JSON-LD — Layanan Antar-Jemput: **TIDAK DIGUNAKAN** pada halaman ini (schema `AutoRental` utama ditempatkan terpusat di `index.html`).

**Bagian:** Heading Utama (`<h1>`) — Layanan Antar-Jemput  
**File:** `pages/antar-jemput.html`  
**Cari dengan Ctrl+F:** `<h1`

KODE SAAT INI:
```html
<h1 class="page-title" style="color:var(--oxblood)" data-i18n="sh_h1">Unit siap menunggu di titik kedatangan Anda.</h1>
```
KODE PENGGANTI (sesuaikan juga kunci `data-i18n` terkait di `assets/js/translations.js`):
```html
<h1 class="page-title" style="color:var(--oxblood)" data-i18n="sh_h1">GANTI_DENGAN_HEADING_UTAMA_HALAMAN</h1>
```
Yang diganti: teks headline di HTML **dan** padanan kuncinya di `assets/js/translations.js` (agar tidak tertimpa saat JavaScript aktif).  
Pemeriksaan: pastikan hanya ada tepat satu `<h1>` utama di halaman ini.

**Bagian:** Gambar & Alt Text Statis — Layanan Antar-Jemput  
**File:** `pages/antar-jemput.html`  
**Cari dengan Ctrl+F:** `<img `

KODE SAAT INI (contoh gambar statis pada halaman):
```html
<img src="../assets/images/12-layanan-antar-bandara.webp" data-gallery-alt="12" alt="Wisatawan membawa koper menuju mobil MPV putih di area kedatangan bandara" width="680" height="376" />
```
KODE PENGGANTI (pertahankan `src`, `width`, `height`, `loading`, dan `data-gallery-alt`; ubah teks `alt` serta entri `alt` di `JJ_GALLERY` pada `assets/js/translations.js`):
```html
<img src="../assets/images/12-layanan-antar-bandara.webp" data-gallery-alt="GANTI_DENGAN_DESKRIPSI_FOTO_YANG_AKURAT" alt="GANTI_DENGAN_DESKRIPSI_FOTO_YANG_AKURAT" width="680" height="376" />
```
Pemeriksaan: pastikan foto tampil tajam dan teks alternatif sesuai foto asli baik dalam mode ID maupun EN.

---

### Halaman: Panduan Penyewaan & FAQ (`pages/panduan-penyewaan.html`)

**Bagian:** Title Tag — Panduan Penyewaan & FAQ  
**File:** `pages/panduan-penyewaan.html`  
**Cari dengan Ctrl+F:** `<title>`

KODE SAAT INI:
```html
<title>Panduan Penyewaan &amp; FAQ — JalanJauh Rent</title>
```
KODE PENGGANTI:
```html
<title>GANTI_DENGAN_JUDUL_HALAMAN_PANDUAN_PENYEWAAN — GANTI_NAMA_BISNIS</title>
```
Yang diganti: hanya teks di antara `<title>` dan `</title>`. Pastikan unik dan selaras dengan isi halaman.  
Pemeriksaan: buka halaman di browser dan pastikan teks judul tab berubah sesuai yang baru.

**Bagian:** Meta Description — Panduan Penyewaan & FAQ  
**File:** `pages/panduan-penyewaan.html`  
**Cari dengan Ctrl+F:** `name="description"`

KODE SAAT INI:
```html
<meta name="description" content="Langkah pemesanan mudah, pembayaran, serah terima, pertanyaan umum, dan formulir permintaan unit demo." />
```
KODE PENGGANTI:
```html
<meta name="description" content="GANTI_DENGAN_DESKRIPSI_UNIK_HALAMAN_120_155_KARAKTER" />
```
Yang diganti: hanya nilai `content`; pertahankan tag dan atribut lain.  
Pemeriksaan: cek *View Page Source* dan pastikan `meta name="description"` muncul tepat satu kali.

**Bagian:** Meta Robots — Panduan Penyewaan & FAQ  
**File:** `pages/panduan-penyewaan.html`  
**Cari dengan Ctrl+F:** `name="robots"`

KODE SAAT INI:
```html
<meta name="robots" content="index, follow" />
```
KODE PENGGANTI:
```html
<meta name="robots" content="index, follow" />
```
Yang diganti: biarkan `index, follow` agar halaman dapat diindeks mesin pencari. Gunakan `noindex, follow` hanya bila halaman memang ingin disembunyikan.  
Pemeriksaan: pastikan tidak ada `noindex` yang tidak disengaja sebelum publikasi.

**Bagian:** Canonical URL — Panduan Penyewaan & FAQ  
**File:** `pages/panduan-penyewaan.html`  
**Cari dengan Ctrl+F:** `rel="canonical"`

KODE SAAT INI:
```html
<link rel="canonical" href="https://CONTOH-DOMAIN-PELANGGAN.com/pages/panduan-penyewaan.html" />
```
KODE PENGGANTI:
```html
<link rel="canonical" href="https://GANTI_DENGAN_DOMAIN_FINAL/pages/panduan-penyewaan.html" />
```
Yang diganti: ganti `CONTOH-DOMAIN-PELANGGAN.com` dengan domain final ber-HTTPS Anda.  
Pemeriksaan: salin URL canonical ke browser setelah publish dan pastikan membuka halaman ini sendiri tanpa error 404.

**Bagian:** Open Graph & Twitter/X Card — Panduan Penyewaan & FAQ  
**File:** `pages/panduan-penyewaan.html`  
**Cari dengan Ctrl+F:** `property="og:title"`

KODE SAAT INI:
```html
<meta property="og:title" content="Panduan Penyewaan &amp; FAQ — JalanJauh Rent" />
<meta property="og:description" content="Tahapan reservasi mobil, jawaban pertanyaan umum, serta simulasi permintaan unit." />
<meta property="og:type" content="website" />
<meta property="og:url" content="https://CONTOH-DOMAIN-PELANGGAN.com/pages/panduan-penyewaan.html" />
<meta property="og:image" content="https://CONTOH-DOMAIN-PELANGGAN.com/assets/images/14-layanan-interior-kabin.webp" />
<meta property="og:locale" content="id_ID" />
<meta name="twitter:card" content="summary_large_image" />
<meta name="twitter:title" content="Panduan Penyewaan &amp; FAQ — JalanJauh Rent" />
<meta name="twitter:description" content="Panduan lengkap sewa kendaraan dari awal pemesanan sampai pengembalian." />
<meta name="twitter:image" content="https://CONTOH-DOMAIN-PELANGGAN.com/assets/images/14-layanan-interior-kabin.webp" />
```
KODE PENGGANTI:
```html
<meta property="og:title" content="GANTI_DENGAN_JUDUL_PREVIEW_SOSIAL" />
<meta property="og:description" content="GANTI_DENGAN_DESKRIPSI_PREVIEW_SOSIAL" />
<meta property="og:type" content="website" />
<meta property="og:url" content="https://GANTI_DENGAN_DOMAIN_FINAL/pages/panduan-penyewaan.html" />
<meta property="og:image" content="https://GANTI_DENGAN_DOMAIN_FINAL/assets/images/14-layanan-interior-kabin.webp" />
<meta property="og:locale" content="id_ID" />
<meta name="twitter:card" content="summary_large_image" />
<meta name="twitter:title" content="GANTI_DENGAN_JUDUL_PREVIEW_SOSIAL" />
<meta name="twitter:description" content="GANTI_DENGAN_DESKRIPSI_PREVIEW_SOSIAL" />
<meta name="twitter:image" content="https://GANTI_DENGAN_DOMAIN_FINAL/assets/images/14-layanan-interior-kabin.webp" />
```
Yang diganti: `content` judul, deskripsi, serta domain pada `og:url`, `og:image`, dan `twitter:image`. Pastikan gambar preview dapat diakses publik lewat HTTPS.  
Pemeriksaan: uji tautan halaman menggunakan alat *Open Graph Debugger* setelah online.

**Bagian:** Favicon — Panduan Penyewaan & FAQ  
**File:** `pages/panduan-penyewaan.html`  
**Cari dengan Ctrl+F:** `rel="icon"`

KODE SAAT INI:
```html
<link rel="icon" type="image/svg+xml" href="../favicon.svg" />
```
KODE PENGGANTI:
```html
<link rel="icon" type="image/svg+xml" href="../favicon.svg" />
```
Yang diganti: ganti isi file `favicon.svg` di root folder dengan logo pelanggan (atau sesuaikan nama file jika memakai `.png`/`.ico`).  
Pemeriksaan: hapus cache browser lalu cek ikon kecil di tab.

**Bagian:** Structured Data / JSON-LD — Panduan Penyewaan & FAQ: **TIDAK DIGUNAKAN** pada halaman ini (schema `AutoRental` utama ditempatkan terpusat di `index.html`).

**Bagian:** Heading Utama (`<h1>`) — Panduan Penyewaan & FAQ  
**File:** `pages/panduan-penyewaan.html`  
**Cari dengan Ctrl+F:** `<h1`

KODE SAAT INI:
```html
<h1 class="page-title" style="color:var(--oxblood)" data-i18n="guide_h1">Lima langkah dari pilih unit sampai pengembalian.</h1>
```
KODE PENGGANTI (sesuaikan juga kunci `data-i18n` terkait di `assets/js/translations.js`):
```html
<h1 class="page-title" style="color:var(--oxblood)" data-i18n="guide_h1">GANTI_DENGAN_HEADING_UTAMA_HALAMAN</h1>
```
Yang diganti: teks headline di HTML **dan** padanan kuncinya di `assets/js/translations.js` (agar tidak tertimpa saat JavaScript aktif).  
Pemeriksaan: pastikan hanya ada tepat satu `<h1>` utama di halaman ini.

**Bagian:** Gambar & Alt Text — Panduan Penyewaan & FAQ: dirender dinamis lewat `assets/js/main.js` dari `window.JJ_GALLERY` (`assets/js/translations.js`).

---

### Halaman: Asuransi & Keamanan (`pages/asuransi-keamanan.html`)

**Bagian:** Title Tag — Asuransi & Keamanan  
**File:** `pages/asuransi-keamanan.html`  
**Cari dengan Ctrl+F:** `<title>`

KODE SAAT INI:
```html
<title>Asuransi &amp; Keamanan — JalanJauh Rent</title>
```
KODE PENGGANTI:
```html
<title>GANTI_DENGAN_JUDUL_HALAMAN_ASURANSI_KEAMANAN — GANTI_NAMA_BISNIS</title>
```
Yang diganti: hanya teks di antara `<title>` dan `</title>`. Pastikan unik dan selaras dengan isi halaman.  
Pemeriksaan: buka halaman di browser dan pastikan teks judul tab berubah sesuai yang baru.

**Bagian:** Meta Description — Asuransi & Keamanan  
**File:** `pages/asuransi-keamanan.html`  
**Cari dengan Ctrl+F:** `name="description"`

KODE SAAT INI:
```html
<meta name="description" content="Perlindungan dasar unit, tanggung jawab penyewa, daftar inspeksi 24 titik, dan nomor bantuan darurat jalan." />
```
KODE PENGGANTI:
```html
<meta name="description" content="GANTI_DENGAN_DESKRIPSI_UNIK_HALAMAN_120_155_KARAKTER" />
```
Yang diganti: hanya nilai `content`; pertahankan tag dan atribut lain.  
Pemeriksaan: cek *View Page Source* dan pastikan `meta name="description"` muncul tepat satu kali.

**Bagian:** Meta Robots — Asuransi & Keamanan  
**File:** `pages/asuransi-keamanan.html`  
**Cari dengan Ctrl+F:** `name="robots"`

KODE SAAT INI:
```html
<meta name="robots" content="index, follow" />
```
KODE PENGGANTI:
```html
<meta name="robots" content="index, follow" />
```
Yang diganti: biarkan `index, follow` agar halaman dapat diindeks mesin pencari. Gunakan `noindex, follow` hanya bila halaman memang ingin disembunyikan.  
Pemeriksaan: pastikan tidak ada `noindex` yang tidak disengaja sebelum publikasi.

**Bagian:** Canonical URL — Asuransi & Keamanan  
**File:** `pages/asuransi-keamanan.html`  
**Cari dengan Ctrl+F:** `rel="canonical"`

KODE SAAT INI:
```html
<link rel="canonical" href="https://CONTOH-DOMAIN-PELANGGAN.com/pages/asuransi-keamanan.html" />
```
KODE PENGGANTI:
```html
<link rel="canonical" href="https://GANTI_DENGAN_DOMAIN_FINAL/pages/asuransi-keamanan.html" />
```
Yang diganti: ganti `CONTOH-DOMAIN-PELANGGAN.com` dengan domain final ber-HTTPS Anda.  
Pemeriksaan: salin URL canonical ke browser setelah publish dan pastikan membuka halaman ini sendiri tanpa error 404.

**Bagian:** Open Graph & Twitter/X Card — Asuransi & Keamanan  
**File:** `pages/asuransi-keamanan.html`  
**Cari dengan Ctrl+F:** `property="og:title"`

KODE SAAT INI:
```html
<meta property="og:title" content="Asuransi &amp; Keamanan — JalanJauh Rent" />
<meta property="og:description" content="Ketentuan perlindungan, tanggung jawab pemakaian, pemeriksaan unit 24 titik, dan panduan darurat." />
<meta property="og:type" content="website" />
<meta property="og:url" content="https://CONTOH-DOMAIN-PELANGGAN.com/pages/asuransi-keamanan.html" />
<meta property="og:image" content="https://CONTOH-DOMAIN-PELANGGAN.com/assets/images/13-layanan-inspeksi-unit.webp" />
<meta property="og:locale" content="id_ID" />
<meta name="twitter:card" content="summary_large_image" />
<meta name="twitter:title" content="Asuransi &amp; Keamanan — JalanJauh Rent" />
<meta name="twitter:description" content="Standar pemeriksaan keamanan dan panduan bantuan darurat JalanJauh Rent." />
<meta name="twitter:image" content="https://CONTOH-DOMAIN-PELANGGAN.com/assets/images/13-layanan-inspeksi-unit.webp" />
```
KODE PENGGANTI:
```html
<meta property="og:title" content="GANTI_DENGAN_JUDUL_PREVIEW_SOSIAL" />
<meta property="og:description" content="GANTI_DENGAN_DESKRIPSI_PREVIEW_SOSIAL" />
<meta property="og:type" content="website" />
<meta property="og:url" content="https://GANTI_DENGAN_DOMAIN_FINAL/pages/asuransi-keamanan.html" />
<meta property="og:image" content="https://GANTI_DENGAN_DOMAIN_FINAL/assets/images/13-layanan-inspeksi-unit.webp" />
<meta property="og:locale" content="id_ID" />
<meta name="twitter:card" content="summary_large_image" />
<meta name="twitter:title" content="GANTI_DENGAN_JUDUL_PREVIEW_SOSIAL" />
<meta name="twitter:description" content="GANTI_DENGAN_DESKRIPSI_PREVIEW_SOSIAL" />
<meta name="twitter:image" content="https://GANTI_DENGAN_DOMAIN_FINAL/assets/images/13-layanan-inspeksi-unit.webp" />
```
Yang diganti: `content` judul, deskripsi, serta domain pada `og:url`, `og:image`, dan `twitter:image`. Pastikan gambar preview dapat diakses publik lewat HTTPS.  
Pemeriksaan: uji tautan halaman menggunakan alat *Open Graph Debugger* setelah online.

**Bagian:** Favicon — Asuransi & Keamanan  
**File:** `pages/asuransi-keamanan.html`  
**Cari dengan Ctrl+F:** `rel="icon"`

KODE SAAT INI:
```html
<link rel="icon" type="image/svg+xml" href="../favicon.svg" />
```
KODE PENGGANTI:
```html
<link rel="icon" type="image/svg+xml" href="../favicon.svg" />
```
Yang diganti: ganti isi file `favicon.svg` di root folder dengan logo pelanggan (atau sesuaikan nama file jika memakai `.png`/`.ico`).  
Pemeriksaan: hapus cache browser lalu cek ikon kecil di tab.

**Bagian:** Structured Data / JSON-LD — Asuransi & Keamanan: **TIDAK DIGUNAKAN** pada halaman ini (schema `AutoRental` utama ditempatkan terpusat di `index.html`).

**Bagian:** Heading Utama (`<h1>`) — Asuransi & Keamanan  
**File:** `pages/asuransi-keamanan.html`  
**Cari dengan Ctrl+F:** `<h1`

KODE SAAT INI:
```html
<h1 class="page-title" style="color:var(--oxblood)" data-i18n="safe_h1">Perjalanan tenang dimulai dari pemeriksaan menyeluruh.</h1>
```
KODE PENGGANTI (sesuaikan juga kunci `data-i18n` terkait di `assets/js/translations.js`):
```html
<h1 class="page-title" style="color:var(--oxblood)" data-i18n="safe_h1">GANTI_DENGAN_HEADING_UTAMA_HALAMAN</h1>
```
Yang diganti: teks headline di HTML **dan** padanan kuncinya di `assets/js/translations.js` (agar tidak tertimpa saat JavaScript aktif).  
Pemeriksaan: pastikan hanya ada tepat satu `<h1>` utama di halaman ini.

**Bagian:** Gambar & Alt Text Statis — Asuransi & Keamanan  
**File:** `pages/asuransi-keamanan.html`  
**Cari dengan Ctrl+F:** `<img `

KODE SAAT INI (contoh gambar statis pada halaman):
```html
<img src="../assets/images/13-layanan-inspeksi-unit.webp" data-gallery-alt="13" alt="Teknisi memeriksa tekanan ban mobil di bengkel bersih" width="680" height="376" />
```
KODE PENGGANTI (pertahankan `src`, `width`, `height`, `loading`, dan `data-gallery-alt`; ubah teks `alt` serta entri `alt` di `JJ_GALLERY` pada `assets/js/translations.js`):
```html
<img src="../assets/images/13-layanan-inspeksi-unit.webp" data-gallery-alt="GANTI_DENGAN_DESKRIPSI_FOTO_YANG_AKURAT" alt="GANTI_DENGAN_DESKRIPSI_FOTO_YANG_AKURAT" width="680" height="376" />
```
Pemeriksaan: pastikan foto tampil tajam dan teks alternatif sesuai foto asli baik dalam mode ID maupun EN.

---

### Halaman: Area Layanan (`pages/area-layanan.html`)

**Bagian:** Title Tag — Area Layanan  
**File:** `pages/area-layanan.html`  
**Cari dengan Ctrl+F:** `<title>`

KODE SAAT INI:
```html
<title>Area Layanan — JalanJauh Rent</title>
```
KODE PENGGANTI:
```html
<title>GANTI_DENGAN_JUDUL_HALAMAN_AREA_LAYANAN — GANTI_NAMA_BISNIS</title>
```
Yang diganti: hanya teks di antara `<title>` dan `</title>`. Pastikan unik dan selaras dengan isi halaman.  
Pemeriksaan: buka halaman di browser dan pastikan teks judul tab berubah sesuai yang baru.

**Bagian:** Meta Description — Area Layanan  
**File:** `pages/area-layanan.html`  
**Cari dengan Ctrl+F:** `name="description"`

KODE SAAT INI:
```html
<meta name="description" content="Jangkauan wilayah operasional, titik penjemputan utama, peta lokasi, dan batas zona layanan JalanJauh Rent." />
```
KODE PENGGANTI:
```html
<meta name="description" content="GANTI_DENGAN_DESKRIPSI_UNIK_HALAMAN_120_155_KARAKTER" />
```
Yang diganti: hanya nilai `content`; pertahankan tag dan atribut lain.  
Pemeriksaan: cek *View Page Source* dan pastikan `meta name="description"` muncul tepat satu kali.

**Bagian:** Meta Robots — Area Layanan  
**File:** `pages/area-layanan.html`  
**Cari dengan Ctrl+F:** `name="robots"`

KODE SAAT INI:
```html
<meta name="robots" content="index, follow" />
```
KODE PENGGANTI:
```html
<meta name="robots" content="index, follow" />
```
Yang diganti: biarkan `index, follow` agar halaman dapat diindeks mesin pencari. Gunakan `noindex, follow` hanya bila halaman memang ingin disembunyikan.  
Pemeriksaan: pastikan tidak ada `noindex` yang tidak disengaja sebelum publikasi.

**Bagian:** Canonical URL — Area Layanan  
**File:** `pages/area-layanan.html`  
**Cari dengan Ctrl+F:** `rel="canonical"`

KODE SAAT INI:
```html
<link rel="canonical" href="https://CONTOH-DOMAIN-PELANGGAN.com/pages/area-layanan.html" />
```
KODE PENGGANTI:
```html
<link rel="canonical" href="https://GANTI_DENGAN_DOMAIN_FINAL/pages/area-layanan.html" />
```
Yang diganti: ganti `CONTOH-DOMAIN-PELANGGAN.com` dengan domain final ber-HTTPS Anda.  
Pemeriksaan: salin URL canonical ke browser setelah publish dan pastikan membuka halaman ini sendiri tanpa error 404.

**Bagian:** Open Graph & Twitter/X Card — Area Layanan  
**File:** `pages/area-layanan.html`  
**Cari dengan Ctrl+F:** `property="og:title"`

KODE SAAT INI:
```html
<meta property="og:title" content="Area Layanan — JalanJauh Rent" />
<meta property="og:description" content="Peta lokasi garasi, titik penjemputan favorit, serta batas jangkauan luar kota JalanJauh Rent." />
<meta property="og:type" content="website" />
<meta property="og:url" content="https://CONTOH-DOMAIN-PELANGGAN.com/pages/area-layanan.html" />
<meta property="og:image" content="https://CONTOH-DOMAIN-PELANGGAN.com/assets/images/06-mobil-van-wisata.webp" />
<meta property="og:locale" content="id_ID" />
<meta name="twitter:card" content="summary_large_image" />
<meta name="twitter:title" content="Area Layanan — JalanJauh Rent" />
<meta name="twitter:description" content="Cakupan wilayah operasional dan peta lokasi JalanJauh Rent." />
<meta name="twitter:image" content="https://CONTOH-DOMAIN-PELANGGAN.com/assets/images/06-mobil-van-wisata.webp" />
```
KODE PENGGANTI:
```html
<meta property="og:title" content="GANTI_DENGAN_JUDUL_PREVIEW_SOSIAL" />
<meta property="og:description" content="GANTI_DENGAN_DESKRIPSI_PREVIEW_SOSIAL" />
<meta property="og:type" content="website" />
<meta property="og:url" content="https://GANTI_DENGAN_DOMAIN_FINAL/pages/area-layanan.html" />
<meta property="og:image" content="https://GANTI_DENGAN_DOMAIN_FINAL/assets/images/06-mobil-van-wisata.webp" />
<meta property="og:locale" content="id_ID" />
<meta name="twitter:card" content="summary_large_image" />
<meta name="twitter:title" content="GANTI_DENGAN_JUDUL_PREVIEW_SOSIAL" />
<meta name="twitter:description" content="GANTI_DENGAN_DESKRIPSI_PREVIEW_SOSIAL" />
<meta name="twitter:image" content="https://GANTI_DENGAN_DOMAIN_FINAL/assets/images/06-mobil-van-wisata.webp" />
```
Yang diganti: `content` judul, deskripsi, serta domain pada `og:url`, `og:image`, dan `twitter:image`. Pastikan gambar preview dapat diakses publik lewat HTTPS.  
Pemeriksaan: uji tautan halaman menggunakan alat *Open Graph Debugger* setelah online.

**Bagian:** Favicon — Area Layanan  
**File:** `pages/area-layanan.html`  
**Cari dengan Ctrl+F:** `rel="icon"`

KODE SAAT INI:
```html
<link rel="icon" type="image/svg+xml" href="../favicon.svg" />
```
KODE PENGGANTI:
```html
<link rel="icon" type="image/svg+xml" href="../favicon.svg" />
```
Yang diganti: ganti isi file `favicon.svg` di root folder dengan logo pelanggan (atau sesuaikan nama file jika memakai `.png`/`.ico`).  
Pemeriksaan: hapus cache browser lalu cek ikon kecil di tab.

**Bagian:** Structured Data / JSON-LD — Area Layanan: **TIDAK DIGUNAKAN** pada halaman ini (schema `AutoRental` utama ditempatkan terpusat di `index.html`).

**Bagian:** Heading Utama (`<h1>`) — Area Layanan  
**File:** `pages/area-layanan.html`  
**Cari dengan Ctrl+F:** `<h1`

KODE SAAT INI:
```html
<h1 class="page-title" style="color:var(--oxblood)" data-i18n="area_h1">Wilayah operasional, titik temu, dan batas jangkauan.</h1>
```
KODE PENGGANTI (sesuaikan juga kunci `data-i18n` terkait di `assets/js/translations.js`):
```html
<h1 class="page-title" style="color:var(--oxblood)" data-i18n="area_h1">GANTI_DENGAN_HEADING_UTAMA_HALAMAN</h1>
```
Yang diganti: teks headline di HTML **dan** padanan kuncinya di `assets/js/translations.js` (agar tidak tertimpa saat JavaScript aktif).  
Pemeriksaan: pastikan hanya ada tepat satu `<h1>` utama di halaman ini.

**Bagian:** Gambar & Alt Text — Area Layanan: dirender dinamis lewat `assets/js/main.js` dari `window.JJ_GALLERY` (`assets/js/translations.js`).

---

## 7. File Pendukung SEO (`translations.js`, `sitemap.xml`, `robots.txt`)

**Bagian:** Sinkronisasi Meta Title & Description oleh JavaScript (ID/EN)  
**File:** `assets/js/translations.js`  
**Cari dengan Ctrl+F:** `meta_home_title`

Saat halaman dimuat, `assets/js/main.js` menyamakan `<title>` dan `<meta name="description">` dengan nilai pada `JJ_I18N.id` atau `JJ_I18N.en`. Pastikan perubahan judul/deskripsi di HTML juga diperbarui pada kunci `meta_*_title` dan `meta_*_desc` di `assets/js/translations.js`.

**Bagian:** Peta Situs & Aturan Crawling  
**File:** `sitemap.xml` dan `robots.txt`  
**Cari dengan Ctrl+F:** `CONTOH-DOMAIN-PELANGGAN.com`

Ganti seluruh `https://CONTOH-DOMAIN-PELANGGAN.com` dengan domain final HTTPS pelanggan, lalu kirim URL `https://DOMAIN-FINAL/sitemap.xml` ke Google Search Console.
