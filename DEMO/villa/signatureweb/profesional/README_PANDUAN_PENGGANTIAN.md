# README_PANDUAN_PENGGANTIAN — Purnama Villas (D102)

Panduan praktis berbahasa Indonesia untuk mengganti konten demo **Purnama Villas** menjadi website milik pelanggan sebenarnya. Seluruh nama folder, nama file, dan potongan kode HTML di bawah diambil **100% apa adanya (verbatim)** dari file final di dalam `Purnama_Villas_WEBSITE/`.

## Legenda Status
- **WAJIB DIGANTI** — harus diisi dengan data/aset resmi pelanggan sebelum publikasi.
- **OPSIONAL** — dapat diubah atau disesuaikan bila pelanggan membutuhkannya.
- **SUDAH DIKONFIGURASI** — fungsi sudah siap pakai pada sisi frontend.
- **BUTUH PIHAK KETIGA** — memerlukan akun/layanan eksternal di luar paket statis.
- **TIDAK DIGUNAKAN** — tidak dipasang di website ini.

---

## 1. Identitas & Branding

| Item | Status | Data yang Disiapkan | Lokasi File Aktual | Cara Mengganti | Cara Memeriksa |
|---|---|---|---|---|---|
| Nama Brand & Tagline | WAJIB DIGANTI | Nama bisnis resmi & tagline | `assets/js/translations.js` (`brand.name`, `brand.tagline`) + teks fallback di `index.html` & 11 file `pages/*.html` | Ubah nilai ID & EN di `translations.js`, lalu gunakan Find & Replace untuk teks `Purnama Villas` di 12 file HTML | Buka tiap halaman, cek header, hero, footer, dan switch `ID/EN` |
| Monogram SVG & Favicon | WAJIB DIGANTI | Logo/monogram SVG final | `favicon.svg` + `<svg class="brand-mark">` di header & footer 12 file HTML | Ganti file `favicon.svg` dan elemen SVG `.brand-mark` (atau ganti dengan `<img src="...">` berdimensi tetap) | Cek ikon tab browser & logo header/footer |
| Palet Warna & Font | OPSIONAL | Warna merek & font (bila ingin menyesuaikan) | `assets/css/style.css` (`:root` variabel `--navy-900`, `--blue-100`, `--silver-300`, `--font-display`, `--font-sans`) | Edit variabel warna di bagian paling atas `style.css` | Refresh browser di desktop & mobile, pastikan kontras teks tetap jelas |
| Kotak Catatan Demo (`.demo-note`) | WAJIB DIGANTI / HAPUS | Hapus bila seluruh data sudah asli | `index.html`, `pages/tentang.html`, `pages/tipe-villa.html`, `pages/detail-unit.html`, `pages/paket.html`, `pages/layanan-tambahan.html`, `pages/lokasi.html`, `pages/ulasan.html` | Hapus elemen `<div class="demo-note ...">...</div>` dan teks `footer.note` bila tidak lagi memakai data contoh | Pastikan tidak ada tulisan "data demo" / "contoh" yang tersisa |

---

## 2. Konten, Data Kategori Villa & Bilingual (ID / EN)

Seluruh teks antarmuka disimpan terpusat di **`assets/js/translations.js`** dengan dua objek utama: `id` (default) dan `en`.

| Item | Status | Data yang Disiapkan | Lokasi File Aktual | Cara Mengganti | Cara Memeriksa |
|---|---|---|---|---|---|
| Cerita Brand, Visi, Misi & Tim | WAJIB DIGANTI | Profil properti & biodata tim asli | `assets/js/translations.js` (`about.*`) + teks fallback `pages/tentang.html` | Edit nilai di `id` dan `en` | Buka `pages/tentang.html`, uji tombol `ID` dan `EN` |
| Spesifikasi 3 Tipe Unit & Tarif | WAJIB DIGANTI | Nama unit, luas, kolam, kapasitas, kasur, tarif/malam | `UNIT_DATA` di `assets/js/main.js`, `unit.*` di `assets/js/translations.js`, serta tabel di `pages/tipe-villa.html` | Ubah angka `rate`, `area`, `pool`, `maxGuests` di `UNIT_DATA` dan teks deskripsi di `translations.js` | Bandingkan `index.html`, `tipe-villa.html`, `detail-unit.html`, dan kalkulator di `panduan-kebijakan.html` |
| Paket & Penawaran | WAJIB DIGANTI | Nama paket, benefit, harga musim normal/ramai | `pages/paket.html` (`data-base-price="..."`) & `pkg.*` di `assets/js/translations.js` | Edit atribut `data-base-price` (angka rupiah tanpa titik) dan teks benefit | Uji toggle `Musim Normal` / `Musim Ramai (+20%)` |
| Layanan Tambahan & Fasilitas | WAJIB DIGANTI | Daftar layanan aktual & harga | `assets/js/translations.js` (`fac.*`, `add.*`, `exp.*`) | Edit nilai di `id` dan `en` | Uji filter pada `fasilitas.html` dan `layanan-tambahan.html` |
| Keterangan 18 Foto Galeri | WAJIB DIGANTI | Judul, kategori, dan deskripsi `alt` tiap foto | `assets/js/translations.js` (`gal.cap1` s.d. `gal.cap18`) & `pages/galeri.html` | Edit `gal.cap*.title` dan `gal.cap*.cat` di objek `id` & `en` | Buka `pages/galeri.html`, cek caption kartu & lightbox |
| Ulasan Tamu | WAJIB DIGANTI | Testimoni yang telah disetujui tamu asli | `assets/js/translations.js` (`rev.*`) + teks fallback `index.html` & `pages/ulasan.html` | Ganti kutipan, nama, dan kota tamu | Uji slider di Beranda & `ulasan.html` |
| Aturan Properti & FAQ | WAJIB DIGANTI | Jam check-in/out, kapasitas, deposit, pembatalan, FAQ | `assets/js/translations.js` (`pol.*`, `faq.*`) + `pages/panduan-kebijakan.html` (termasuk JSON-LD `FAQPage`) | Perbarui di `translations.js` dan samakan isi JSON-LD | Klik setiap accordion FAQ & cek kedua bahasa |
| Bahasa Default (`id`) | SUDAH DIKONFIGURASI | — | `getLang()` di `assets/js/main.js` | Jika ingin default Inggris, ubah return fallback `"id"` menjadi `"en"` | Hapus `localStorage` di browser lalu muat ulang halaman |

---

## 3. Foto & Aset Visual (Tepat 18 Foto — Kuota Penuh Paket)

Website ini memuat **tepat 18 file foto lokal** di `assets/images/` sesuai kuota **18 foto** paket Signature Web Professional: **12 foto utama** dan **6 crop detail editorial** (diambil dari area arsitektural berbeda pada 6 foto utama pertama). Semua 18 file aktif ditampilkan di `pages/galeri.html`, dan foto-foto utama juga digunakan pada halaman terkait.

| No | Nama File Aktual | Rasio | Jenis / Asal | Fungsi & Penempatan Utama | Status |
|---|---|---|---|---|---|
| 01 | `assets/images/hero-villa-twilight.jpg` | 16:9 | Foto utama (demo) | Hero Beranda, kartu Villa Samudra, Fasilitas, Galeri #1, OG image utama | WAJIB DIGANTI foto asli |
| 02 | `assets/images/villa-bedroom-suite.jpg` | 4:3 | Foto utama (demo) | Kamar tidur utama, kartu Villa Candra, Detail Unit, Fasilitas, Galeri #2 | WAJIB DIGANTI foto asli |
| 03 | `assets/images/villa-living-pavilion.jpg` | 4:3 | Foto utama (demo) | Paviliun ruang keluarga, Tentang, Fasilitas, Galeri #3 | WAJIB DIGANTI foto asli |
| 04 | `assets/images/villa-private-pool.jpg` | 4:3 | Foto utama (demo) | Kolam renang siang hari, kartu Villa Surya, Detail Unit, Fasilitas, Galeri #4 | WAJIB DIGANTI foto asli |
| 05 | `assets/images/villa-dining-kitchen.jpg` | 4:3 | Foto utama (demo) | Dapur & meja makan terbuka, Fasilitas, Galeri #5 | WAJIB DIGANTI foto asli |
| 06 | `assets/images/villa-garden-courtyard.jpg` | 4:3 | Foto utama (demo) | Jalur taman & kolam teratai malam, Tentang, Fasilitas, Galeri #6 | WAJIB DIGANTI foto asli |
| 07 | `assets/images/villa-outdoor-bathroom.jpg` | 4:3 | Foto utama (demo) | Kamar mandi batu alam & shower taman, Fasilitas #9, Galeri #7 | WAJIB DIGANTI foto asli |
| 08 | `assets/images/villa-guest-bedroom.jpg` | 4:3 | Foto utama (demo) | Kamar tamu twin jendela lengkung, Galeri #8 | WAJIB DIGANTI foto asli |
| 09 | `assets/images/villa-floating-breakfast.jpg` | 4:3 | Foto utama (demo) | Sarapan terapung tepi laut, Pengalaman, Layanan Tambahan #1, Galeri #9 | WAJIB DIGANTI foto asli |
| 10 | `assets/images/villa-spa-pavilion.jpg` | 4:3 | Foto utama (demo) | Paviliun spa lengkung & kolam pantul, Fasilitas #7, Layanan Tambahan #2, Galeri #10 | WAJIB DIGANTI foto asli |
| 11 | `assets/images/villa-sunset-lounge.jpg` | 4:3 | Foto utama (demo) | Teras senja panorama lantai atas, Fasilitas #8, Layanan Tambahan #3, Galeri #11 | WAJIB DIGANTI foto asli |
| 12 | `assets/images/villa-coast-sunrise.jpg` | 4:3 | Foto utama (demo) | Garis pantai pasir hitam pagi, Lokasi & Atraksi, Galeri #12 | WAJIB DIGANTI foto asli |
| 13 | `assets/images/detail-arched-facade.jpg` | 4:3 | Crop detail editorial dari #01 | Detail paviliun kaca & perapian tepi laut, Galeri #13 | WAJIB DIGANTI foto detail asli |
| 14 | `assets/images/detail-bedroom-alcove.jpg` | 4:3 | Crop detail editorial dari #02 | Detail relung kepala ranjang biru tua & lampu perak, Galeri #14 | WAJIB DIGANTI foto detail asli |
| 15 | `assets/images/detail-breeze-block.jpg` | 4:3 | Crop detail editorial dari #03 | Detail dinding roster lengkung & bayangan cahaya, Galeri #15 | WAJIB DIGANTI foto detail asli |
| 16 | `assets/images/detail-pool-loungers.jpg` | 4:3 | Crop detail editorial dari #04 | Detail lengkungan teras & tangga mosaik kolam, Galeri #16 | WAJIB DIGANTI foto detail asli |
| 17 | `assets/images/detail-dining-table.jpg` | 4:3 | Crop detail editorial dari #05 | Detail meja makan batu & pulau dapur baja, Galeri #17 | WAJIB DIGANTI foto detail asli |
| 18 | `assets/images/detail-pond-reflection.jpg` | 4:3 | Crop detail editorial dari #06 | Detail gerbang jati lengkung & refleksi kolam teratai, Galeri #18 | WAJIB DIGANTI foto detail asli |

**Tips penggantian:** Simpan foto baru berformat `.jpg` atau `.webp` (disarankan < 350 KB/foto) dengan **nama file yang persis sama** agar tidak perlu mengubah satu pun path di 12 file HTML maupun `UNIT_DATA`.

---

## 4. Informasi Bisnis, Kontak, Peta & Media Sosial

| Item | Status | Lokasi File Aktual | Cara Mengganti |
|---|---|---|---|
| Nomor WhatsApp (`6281234567890`) | WAJIB DIGANTI | `assets/js/main.js` (`const WA_NUMBER = "6281234567890";`) + tautan `wa.me/6281234567890` di 12 file HTML | Gunakan format internasional tanpa `+` atau spasi (contoh: `6281122334455`). |
| Telepon, Email, Alamat, Jam Operasional | WAJIB DIGANTI | `assets/js/translations.js` (`footer.address`, `footer.hours`, `footer.phone`, `footer.email`) + fallback footer di 12 file HTML + JSON-LD di `index.html` | Edit semua lokasi agar konsisten. |
| Peta Google Maps & Link Rute | WAJIB DIGANTI | `pages/lokasi.html` (`<iframe src="https://maps.google.com/maps?q=-8.6458,115.2914...">` & `<a href="https://maps.google.com/?q=-8.6458,115.2914">`) | Ganti `-8.6458,115.2914` dengan koordinat latitude,longitude asli dari Google Maps. |
| Media Sosial (Instagram & Facebook) | WAJIB DIGANTI | Footer di `index.html` (`purnamavillas.demo`) | Ganti `href` dengan URL akun resmi pelanggan; tambahkan ke subpage lain bila diperlukan. |

---

## 5. Fitur, Formulir & Analitik

- **Formulir Permintaan Reservasi (`pages/panduan-kebijakan.html#reservasi`)**: Status **FRONTEND-ONLY (BELUM AKTIF ke backend/database)**. Validasi, estimator tarif, modal ringkasan, dan tautan WhatsApp sudah berjalan di browser.
- **Google Analytics 4 / Tag Manager / Meta Pixel**: **TIDAK DIGUNAKAN** pada website ini. Tidak ada script tracking yang ditanamkan.
- **Meta `hreflang`**: **TIDAK DIGUNAKAN** karena versi ID/EN menggunakan URL yang sama (switch di sisi klien via `localStorage`).

---

## 6. Panduan Penggantian Kode HTML Asli untuk SEO (Lengkap 12 Halaman)

**Aturan umum:**
- Ganti hanya teks di dalam tanda kutip (`content="..."`, `href="..."`) atau teks di antara tag pembuka dan penutup.
- **JANGAN** menghapus tag `<head>`, `<meta charset>`, `<meta name="viewport">`, atribut `data-i18n*`, `<link rel="stylesheet">`, atau `<script src="...">`.
- **Wajib sinkron dengan `assets/js/translations.js`**: setelah mengubah `<title>` dan `<meta name="description">` di HTML, perbarui pula kunci `meta.*` di `assets/js/translations.js` agar bahasa ID dan EN menampilkan metadata terbaru saat pengguna beralih bahasa.

---

### 6.1. Meta Robots — Berlaku di Seluruh 12 File HTML
- **Lokasi file:** `index.html` dan seluruh 11 file di `pages/*.html`.
- **Penanda pencarian (Ctrl+F):** `<meta name="robots"`
- **Posisi pemasangan:** Di dalam blok `<head> ... </head>`, tepat di bawah tag `<meta name="description" ... />`.

**KODE SAAT INI:**
```html
    <meta name="robots" content="index, follow" />
```

**KODE PENGGANTI (pertahankan `index, follow` saat sudah live di domain final):**
```html
    <meta name="robots" content="index, follow" />
```
- **Boleh diubah:** Nilai `content` boleh diganti menjadi `noindex, nofollow` **hanya** sementara situs berada di staging privat.
- **Tidak boleh diubah:** Jangan hapus atribut `name="robots"`, jangan ubah menjadi `noindex` setelah live.
- **Langkah pemeriksaan:** Klik kanan halaman → *View Page Source* → tekan `Ctrl+F` cari `robots` → pastikan tertulis `index, follow`.

---

### 6.2. Favicon — `index.html` dan Folder `pages/`
- **Penanda pencarian (Ctrl+F):** `rel="icon"`
- **Posisi pemasangan:** Di dalam blok `<head> ... </head>`, tepat di bawah tag `<meta name="twitter:image" ... />`.

**KODE SAAT INI (`index.html`):**
```html
    <link rel="icon" type="image/svg+xml" href="./favicon.svg" />
```

**KODE PENGGANTI (`index.html` — contoh jika mengganti ke PNG):**
```html
    <link rel="icon" type="image/png" href="./GANTI_NAMA_FAVICON.png" />
```

**KODE SAAT INI (seluruh 11 file di `pages/*.html`):**
```html
    <link rel="icon" type="image/svg+xml" href="../favicon.svg" />
```

**KODE PENGGANTI (seluruh 11 file di `pages/*.html`):**
```html
    <link rel="icon" type="image/png" href="../GANTI_NAMA_FAVICON.png" />
```
- **Boleh diubah:** Tipe file (`image/svg+xml`, `image/png`, `image/x-icon`) dan nama file ikon.
- **Tidak boleh diubah:** Pertahankan awalan `./` pada `index.html` dan `../` pada seluruh file di `pages/`.
- **Langkah pemeriksaan:** Refresh halaman dan pastikan ikon tampil di tab browser tanpa status 404 pada DevTools → *Network*.

---

### 6.3. Kode SEO Lengkap Per Halaman (Semua 12 File HTML — Tanpa Singkatan)

#### Halaman 01 — `index.html` (Beranda Villa)
- **Lokasi folder & nama file:** `index.html`
- **Penanda pencarian (Ctrl+F):** `<title>Purnama Villas — Villa Privat`
- **Posisi pemasangan:** Di dalam blok `<head> ... </head>`, mulai dari baris `<title>` sampai `<meta name="twitter:image" ... />` (tepat di bawah `<meta name="viewport">` dan di atas `<link rel="icon">`).

**KODE SAAT INI (verbatim dari `index.html`):**
```html
    <title>Purnama Villas — Villa Privat Retro-Modern di Pesisir Bali</title>
    <meta name="description" content="Temukan Purnama Villas: koleksi 3 tipe villa privat dengan arsitektur lengkung, kolam renang pribadi, dan layanan personal di kawasan pantai Bali." />
    <meta name="robots" content="index, follow" />
    <link rel="canonical" href="https://GANTI_DENGAN_DOMAIN_FINAL/index.html" />
    <meta property="og:type" content="website" />
    <meta property="og:site_name" content="Purnama Villas" />
    <meta property="og:title" content="Purnama Villas — Villa Privat Retro-Modern di Pesisir Bali" />
    <meta property="og:description" content="Temukan Purnama Villas: koleksi 3 tipe villa privat dengan arsitektur lengkung, kolam renang pribadi, dan layanan personal di kawasan pantai Bali." />
    <meta property="og:url" content="https://GANTI_DENGAN_DOMAIN_FINAL/index.html" />
    <meta property="og:image" content="https://GANTI_DENGAN_DOMAIN_FINAL/assets/images/hero-villa-twilight.jpg" />
    <meta property="og:locale" content="id_ID" />
    <meta property="og:locale:alternate" content="en_US" />
    <meta name="twitter:card" content="summary_large_image" />
    <meta name="twitter:title" content="Purnama Villas — Villa Privat Retro-Modern di Pesisir Bali" />
    <meta name="twitter:description" content="Koleksi villa privat bergaya retro-modern pesisir dengan kolam renang pribadi di Sanur–Gianyar, Bali." />
    <meta name="twitter:image" content="https://GANTI_DENGAN_DOMAIN_FINAL/assets/images/hero-villa-twilight.jpg" />
```

**KODE PENGGANTI (lengkap siap pakai — ganti seluruh placeholder huruf kapital):**
```html
    <title>GANTI_DENGAN_NAMA_BRAND — GANTI_DENGAN_TAGLINE_BERANDA</title>
    <meta name="description" content="GANTI_DENGAN_DESKRIPSI_UNIK_BERANDA_120_160_KARAKTER" />
    <meta name="robots" content="index, follow" />
    <link rel="canonical" href="https://GANTI_DENGAN_DOMAIN_FINAL/index.html" />
    <meta property="og:type" content="website" />
    <meta property="og:site_name" content="GANTI_DENGAN_NAMA_BRAND" />
    <meta property="og:title" content="GANTI_DENGAN_NAMA_BRAND — GANTI_DENGAN_TAGLINE_BERANDA" />
    <meta property="og:description" content="GANTI_DENGAN_DESKRIPSI_UNIK_BERANDA_120_160_KARAKTER" />
    <meta property="og:url" content="https://GANTI_DENGAN_DOMAIN_FINAL/index.html" />
    <meta property="og:image" content="https://GANTI_DENGAN_DOMAIN_FINAL/assets/images/hero-villa-twilight.jpg" />
    <meta property="og:locale" content="id_ID" />
    <meta property="og:locale:alternate" content="en_US" />
    <meta name="twitter:card" content="summary_large_image" />
    <meta name="twitter:title" content="GANTI_DENGAN_NAMA_BRAND — GANTI_DENGAN_TAGLINE_BERANDA" />
    <meta name="twitter:description" content="GANTI_DENGAN_RINGKASAN_SOSIAL_BERANDA" />
    <meta name="twitter:image" content="https://GANTI_DENGAN_DOMAIN_FINAL/assets/images/hero-villa-twilight.jpg" />
```

- **Heading `<h1>` saat ini (Ctrl+F: `<h1 `):**
```html
<h1 class="display-title" data-i18n="home.hero.title" data-i18n-html>Ketenangan <em>pesisir</em> dalam garis arsitektur retro-modern.</h1>
```
  *Contoh penggantian:* ubah teks di dalam `<h1>...</h1>` menjadi `GANTI_DENGAN_JUDUL_UTAMA_BERANDA_KLIEN` (dan samakan kunci `data-i18n` terkait di `assets/js/translations.js`).
- **Contoh tag `<img>` & atribut `alt` (Ctrl+F: `<img `):**
```html
<img src="./assets/images/hero-villa-twilight.jpg" alt="Fasad lengkung dan kolam pantul senja di Villa Samudra, Purnama Villas" data-i18n-alt="gal.cap1.title" width="1280" height="880" loading="eager" />
```
  *Catatan:* Ganti atribut `alt` pada foto hero sesuai pemandangan asli properti pelanggan.
- **Yang boleh diubah:** Teks di dalam `<title>`, nilai `content="..."` pada `description`, `og:site_name`, `og:title`, `og:description`, `twitter:title`, `twitter:description`, serta URL domain/file pada `canonical`, `og:url`, `og:image`, dan `twitter:image`.
- **Yang tidak boleh diubah:** Nama atribut (`property="og:..."`, `name="twitter:..."`, `rel="canonical"`), struktur tag `<head>`, `<meta name="robots" content="index, follow" />`, tag `<link rel="stylesheet">`, serta atribut `data-i18n*`.
- **Langkah pemeriksaan:**
  1. Buka `index.html` di browser lalu tekan `Ctrl+U` (*View Page Source*) untuk memastikan `<title>`, `description`, `canonical`, `og:url`, dan `og:image` sudah berisi domain HTTPS final tanpa teks `GANTI_DENGAN_`.
  2. Uji link `og:image` dan `canonical` langsung di tab baru (harus status 200, bukan 404).
  3. Periksa juga `og:locale` (`id_ID`), `og:locale:alternate` (`en_US`), serta struktur JSON-LD `LodgingBusiness` di bawah.

---

#### Halaman 02 — `pages/tentang.html` (Tentang Villa)
- **Lokasi folder & nama file:** `pages/tentang.html`
- **Penanda pencarian (Ctrl+F):** `<title>Tentang Villa — Purnama Villas</title>`
- **Posisi pemasangan:** Di dalam blok `<head> ... </head>`, mulai dari baris `<title>` sampai `<meta name="twitter:image" ... />` (tepat di bawah `<meta name="viewport">` dan di atas `<link rel="icon">`).

**KODE SAAT INI (verbatim dari `pages/tentang.html`):**
```html
    <title>Tentang Villa — Purnama Villas</title>
    <meta name="description" content="Kenali konsep arsitektur retro-modern, cerita properti, filosofi privasi, dan tim pengelola Purnama Villas di pesisir Bali." />
    <meta name="robots" content="index, follow" />
    <link rel="canonical" href="https://GANTI_DENGAN_DOMAIN_FINAL/pages/tentang.html" />
    <meta property="og:type" content="website" />
    <meta property="og:site_name" content="Purnama Villas" />
    <meta property="og:title" content="Tentang Villa — Purnama Villas" />
    <meta property="og:description" content="Kenali konsep arsitektur retro-modern, cerita properti, filosofi privasi, dan tim pengelola Purnama Villas di pesisir Bali." />
    <meta property="og:url" content="https://GANTI_DENGAN_DOMAIN_FINAL/pages/tentang.html" />
    <meta property="og:image" content="https://GANTI_DENGAN_DOMAIN_FINAL/assets/images/villa-garden-courtyard.jpg" />
    <meta name="twitter:card" content="summary_large_image" />
    <meta name="twitter:title" content="Tentang Villa — Purnama Villas" />
    <meta name="twitter:description" content="Cerita, visi, misi, dan tim pengelola Purnama Villas di pesisir Bali." />
    <meta name="twitter:image" content="https://GANTI_DENGAN_DOMAIN_FINAL/assets/images/villa-garden-courtyard.jpg" />
```

**KODE PENGGANTI (lengkap siap pakai — ganti seluruh placeholder huruf kapital):**
```html
    <title>Tentang Kami — GANTI_DENGAN_NAMA_BRAND</title>
    <meta name="description" content="GANTI_DENGAN_DESKRIPSI_UNIK_HALAMAN_TENTANG_120_160_KARAKTER" />
    <meta name="robots" content="index, follow" />
    <link rel="canonical" href="https://GANTI_DENGAN_DOMAIN_FINAL/pages/tentang.html" />
    <meta property="og:type" content="website" />
    <meta property="og:site_name" content="GANTI_DENGAN_NAMA_BRAND" />
    <meta property="og:title" content="Tentang Kami — GANTI_DENGAN_NAMA_BRAND" />
    <meta property="og:description" content="GANTI_DENGAN_DESKRIPSI_UNIK_HALAMAN_TENTANG_120_160_KARAKTER" />
    <meta property="og:url" content="https://GANTI_DENGAN_DOMAIN_FINAL/pages/tentang.html" />
    <meta property="og:image" content="https://GANTI_DENGAN_DOMAIN_FINAL/assets/images/villa-garden-courtyard.jpg" />
    <meta name="twitter:card" content="summary_large_image" />
    <meta name="twitter:title" content="Tentang Kami — GANTI_DENGAN_NAMA_BRAND" />
    <meta name="twitter:description" content="GANTI_DENGAN_RINGKASAN_SOSIAL_TENTANG" />
    <meta name="twitter:image" content="https://GANTI_DENGAN_DOMAIN_FINAL/assets/images/villa-garden-courtyard.jpg" />
```

- **Heading `<h1>` saat ini (Ctrl+F: `<h1 `):**
```html
<h1 class="page-title" data-i18n="about.title" data-i18n-html>Dirancang untuk <em>melambat</em> di tepi garis pantai.</h1>
```
  *Contoh penggantian:* ubah teks di dalam `<h1>...</h1>` menjadi `GANTI_DENGAN_JUDUL_UTAMA_TENTANG_VILLA` (dan samakan kunci `data-i18n` terkait di `assets/js/translations.js`).
- **Contoh tag `<img>` & atribut `alt` (Ctrl+F: `<img `):**
```html
<img src="../assets/images/villa-garden-courtyard.jpg" alt="Jalur taman batu dan kolam teratai malam hari Purnama Villas" data-i18n-alt="gal.cap6.title" loading="lazy" />
```
  *Catatan:* Ganti atribut `alt` foto taman/ruang tamu sesuai foto resmi properti.
- **Yang boleh diubah:** Teks di dalam `<title>`, nilai `content="..."` pada `description`, `og:site_name`, `og:title`, `og:description`, `twitter:title`, `twitter:description`, serta URL domain/file pada `canonical`, `og:url`, `og:image`, dan `twitter:image`.
- **Yang tidak boleh diubah:** Nama atribut (`property="og:..."`, `name="twitter:..."`, `rel="canonical"`), struktur tag `<head>`, `<meta name="robots" content="index, follow" />`, tag `<link rel="stylesheet">`, serta atribut `data-i18n*`.
- **Langkah pemeriksaan:**
  1. Buka `pages/tentang.html` di browser lalu tekan `Ctrl+U` (*View Page Source*) untuk memastikan `<title>`, `description`, `canonical`, `og:url`, dan `og:image` sudah berisi domain HTTPS final tanpa teks `GANTI_DENGAN_`.
  2. Uji link `og:image` dan `canonical` langsung di tab baru (harus status 200, bukan 404).
  3. Pastikan cerita brand, visi/misi, dan nama tim pada `assets/js/translations.js` sudah memakai data asli.

---

#### Halaman 03 — `pages/tipe-villa.html` (Tipe Villa & Unit)
- **Lokasi folder & nama file:** `pages/tipe-villa.html`
- **Penanda pencarian (Ctrl+F):** `<title>Tipe Villa & Unit — Purnama Villas</title>`
- **Posisi pemasangan:** Di dalam blok `<head> ... </head>`, mulai dari baris `<title>` sampai `<meta name="twitter:image" ... />` (tepat di bawah `<meta name="viewport">` dan di atas `<link rel="icon">`).

**KODE SAAT INI (verbatim dari `pages/tipe-villa.html`):**
```html
    <title>Tipe Villa & Unit — Purnama Villas</title>
    <meta name="description" content="Bandingkan Villa Candra, Villa Surya, dan Villa Samudra berdasarkan jumlah kamar, kapasitas tamu, ukuran kolam, dan tarif contoh." />
    <meta name="robots" content="index, follow" />
    <link rel="canonical" href="https://GANTI_DENGAN_DOMAIN_FINAL/pages/tipe-villa.html" />
    <meta property="og:type" content="website" />
    <meta property="og:site_name" content="Purnama Villas" />
    <meta property="og:title" content="Tipe Villa & Unit — Purnama Villas" />
    <meta property="og:description" content="Bandingkan Villa Candra, Villa Surya, dan Villa Samudra berdasarkan jumlah kamar, kapasitas tamu, ukuran kolam, dan tarif contoh." />
    <meta property="og:url" content="https://GANTI_DENGAN_DOMAIN_FINAL/pages/tipe-villa.html" />
    <meta property="og:image" content="https://GANTI_DENGAN_DOMAIN_FINAL/assets/images/villa-private-pool.jpg" />
    <meta name="twitter:card" content="summary_large_image" />
    <meta name="twitter:title" content="Tipe Villa & Unit — Purnama Villas" />
    <meta name="twitter:description" content="Daftar kategori 1–3 kamar tidur di Purnama Villas lengkap dengan filter dan tabel perbandingan." />
    <meta name="twitter:image" content="https://GANTI_DENGAN_DOMAIN_FINAL/assets/images/villa-private-pool.jpg" />
```

**KODE PENGGANTI (lengkap siap pakai — ganti seluruh placeholder huruf kapital):**
```html
    <title>Tipe Villa & Unit — GANTI_DENGAN_NAMA_BRAND</title>
    <meta name="description" content="GANTI_DENGAN_DESKRIPSI_UNIK_TIPE_VILLA_120_160_KARAKTER" />
    <meta name="robots" content="index, follow" />
    <link rel="canonical" href="https://GANTI_DENGAN_DOMAIN_FINAL/pages/tipe-villa.html" />
    <meta property="og:type" content="website" />
    <meta property="og:site_name" content="GANTI_DENGAN_NAMA_BRAND" />
    <meta property="og:title" content="Tipe Villa & Unit — GANTI_DENGAN_NAMA_BRAND" />
    <meta property="og:description" content="GANTI_DENGAN_DESKRIPSI_UNIK_TIPE_VILLA_120_160_KARAKTER" />
    <meta property="og:url" content="https://GANTI_DENGAN_DOMAIN_FINAL/pages/tipe-villa.html" />
    <meta property="og:image" content="https://GANTI_DENGAN_DOMAIN_FINAL/assets/images/villa-private-pool.jpg" />
    <meta name="twitter:card" content="summary_large_image" />
    <meta name="twitter:title" content="Tipe Villa & Unit — GANTI_DENGAN_NAMA_BRAND" />
    <meta name="twitter:description" content="GANTI_DENGAN_RINGKASAN_SOSIAL_TIPE_VILLA" />
    <meta name="twitter:image" content="https://GANTI_DENGAN_DOMAIN_FINAL/assets/images/villa-private-pool.jpg" />
```

- **Heading `<h1>` saat ini (Ctrl+F: `<h1 `):**
```html
<h1 class="page-title" data-i18n="types.title" data-i18n-html>Tipe Villa & <em>Pilihan Unit</em>.</h1>
```
  *Contoh penggantian:* ubah teks di dalam `<h1>...</h1>` menjadi `GANTI_DENGAN_JUDUL_UTAMA_TIPE_VILLA` (dan samakan kunci `data-i18n` terkait di `assets/js/translations.js`).
- **Contoh tag `<img>` & atribut `alt` (Ctrl+F: `<img `):**
```html
<img src="../assets/images/villa-bedroom-suite.jpg" alt="Kamar tidur utama Villa Candra" data-i18n-alt="unit.candra.name" loading="lazy" />
```
  *Catatan:* Perbarui `alt` pada masing-masing kartu unit sesuai nama dan tampak asli tiap unit.
- **Yang boleh diubah:** Teks di dalam `<title>`, nilai `content="..."` pada `description`, `og:site_name`, `og:title`, `og:description`, `twitter:title`, `twitter:description`, serta URL domain/file pada `canonical`, `og:url`, `og:image`, dan `twitter:image`.
- **Yang tidak boleh diubah:** Nama atribut (`property="og:..."`, `name="twitter:..."`, `rel="canonical"`), struktur tag `<head>`, `<meta name="robots" content="index, follow" />`, tag `<link rel="stylesheet">`, serta atribut `data-i18n*`.
- **Langkah pemeriksaan:**
  1. Buka `pages/tipe-villa.html` di browser lalu tekan `Ctrl+U` (*View Page Source*) untuk memastikan `<title>`, `description`, `canonical`, `og:url`, dan `og:image` sudah berisi domain HTTPS final tanpa teks `GANTI_DENGAN_`.
  2. Uji link `og:image` dan `canonical` langsung di tab baru (harus status 200, bukan 404).
  3. Pastikan nama 3 unit di metadata cocok dengan `UNIT_DATA` di `assets/js/main.js`.

---

#### Halaman 04 — `pages/detail-unit.html` (Detail Unit Villa)
- **Lokasi folder & nama file:** `pages/detail-unit.html`
- **Penanda pencarian (Ctrl+F):** `<title>Detail Unit Villa — Purnama Villas</title>`
- **Posisi pemasangan:** Di dalam blok `<head> ... </head>`, mulai dari baris `<title>` sampai `<meta name="twitter:image" ... />` (tepat di bawah `<meta name="viewport">` dan di atas `<link rel="icon">`).

**KODE SAAT INI (verbatim dari `pages/detail-unit.html`):**
```html
    <title>Detail Unit Villa — Purnama Villas</title>
    <meta name="description" content="Eksplorasi denah, spesifikasi kamar tidur, kamar mandi, kolam privat, dan fasilitas lengkap setiap unit Purnama Villas." />
    <meta name="robots" content="index, follow" />
    <link rel="canonical" href="https://GANTI_DENGAN_DOMAIN_FINAL/pages/detail-unit.html" />
    <meta property="og:type" content="website" />
    <meta property="og:site_name" content="Purnama Villas" />
    <meta property="og:title" content="Detail Unit Villa — Purnama Villas" />
    <meta property="og:description" content="Eksplorasi denah, spesifikasi kamar tidur, kamar mandi, kolam privat, dan fasilitas lengkap setiap unit Purnama Villas." />
    <meta property="og:url" content="https://GANTI_DENGAN_DOMAIN_FINAL/pages/detail-unit.html" />
    <meta property="og:image" content="https://GANTI_DENGAN_DOMAIN_FINAL/assets/images/villa-bedroom-suite.jpg" />
    <meta name="twitter:card" content="summary_large_image" />
    <meta name="twitter:title" content="Detail Unit Villa — Purnama Villas" />
    <meta name="twitter:description" content="Denah skematik, foto ruang, dan rincian fasilitas privat per unit villa." />
    <meta name="twitter:image" content="https://GANTI_DENGAN_DOMAIN_FINAL/assets/images/villa-bedroom-suite.jpg" />
```

**KODE PENGGANTI (lengkap siap pakai — ganti seluruh placeholder huruf kapital):**
```html
    <title>Detail Unit Villa — GANTI_DENGAN_NAMA_BRAND</title>
    <meta name="description" content="GANTI_DENGAN_DESKRIPSI_UNIK_DETAIL_UNIT_120_160_KARAKTER" />
    <meta name="robots" content="index, follow" />
    <link rel="canonical" href="https://GANTI_DENGAN_DOMAIN_FINAL/pages/detail-unit.html" />
    <meta property="og:type" content="website" />
    <meta property="og:site_name" content="GANTI_DENGAN_NAMA_BRAND" />
    <meta property="og:title" content="Detail Unit Villa — GANTI_DENGAN_NAMA_BRAND" />
    <meta property="og:description" content="GANTI_DENGAN_DESKRIPSI_UNIK_DETAIL_UNIT_120_160_KARAKTER" />
    <meta property="og:url" content="https://GANTI_DENGAN_DOMAIN_FINAL/pages/detail-unit.html" />
    <meta property="og:image" content="https://GANTI_DENGAN_DOMAIN_FINAL/assets/images/villa-bedroom-suite.jpg" />
    <meta name="twitter:card" content="summary_large_image" />
    <meta name="twitter:title" content="Detail Unit Villa — GANTI_DENGAN_NAMA_BRAND" />
    <meta name="twitter:description" content="GANTI_DENGAN_RINGKASAN_SOSIAL_DETAIL_UNIT" />
    <meta name="twitter:image" content="https://GANTI_DENGAN_DOMAIN_FINAL/assets/images/villa-bedroom-suite.jpg" />
```

- **Heading `<h1>` saat ini (Ctrl+F: `<h1 `):**
```html
<h1 class="page-title" data-i18n="detail.title" data-i18n-html>Detail Unit & <em>Tata Ruang</em>.</h1>
```
  *Contoh penggantian:* ubah teks di dalam `<h1>...</h1>` menjadi `GANTI_DENGAN_NAMA_UNIT_DEFAULT` (dan samakan kunci `data-i18n` terkait di `assets/js/translations.js`).
- **Contoh tag `<img>` & atribut `alt` (Ctrl+F: `<img `):**
```html
<img id="unitMainImg" src="../assets/images/villa-bedroom-suite.jpg" alt="Villa Candra" />
```
  *Catatan:* Gambar utama (`#unitMainImg`) dan samping (`#unitSideImg`) juga berubah dinamis dari `UNIT_DATA` di `assets/js/main.js`.
- **Yang boleh diubah:** Teks di dalam `<title>`, nilai `content="..."` pada `description`, `og:site_name`, `og:title`, `og:description`, `twitter:title`, `twitter:description`, serta URL domain/file pada `canonical`, `og:url`, `og:image`, dan `twitter:image`.
- **Yang tidak boleh diubah:** Nama atribut (`property="og:..."`, `name="twitter:..."`, `rel="canonical"`), struktur tag `<head>`, `<meta name="robots" content="index, follow" />`, tag `<link rel="stylesheet">`, serta atribut `data-i18n*`.
- **Langkah pemeriksaan:**
  1. Buka `pages/detail-unit.html` di browser lalu tekan `Ctrl+U` (*View Page Source*) untuk memastikan `<title>`, `description`, `canonical`, `og:url`, dan `og:image` sudah berisi domain HTTPS final tanpa teks `GANTI_DENGAN_`.
  2. Uji link `og:image` dan `canonical` langsung di tab baru (harus status 200, bukan 404).
  3. Buka `?unit=candra`, `?unit=surya`, `?unit=samudra` untuk memastikan foto dan spesifikasi tampil konsisten.

---

#### Halaman 05 — `pages/fasilitas.html` (Fasilitas Villa)
- **Lokasi folder & nama file:** `pages/fasilitas.html`
- **Penanda pencarian (Ctrl+F):** `<title>Fasilitas Villa — Purnama Villas</title>`
- **Posisi pemasangan:** Di dalam blok `<head> ... </head>`, mulai dari baris `<title>` sampai `<meta name="twitter:image" ... />` (tepat di bawah `<meta name="viewport">` dan di atas `<link rel="icon">`).

**KODE SAAT INI (verbatim dari `pages/fasilitas.html`):**
```html
    <title>Fasilitas Villa — Purnama Villas</title>
    <meta name="description" content="Jelajahi kolam renang privat, taman tropis, ruang keluarga terbuka, dapur lengkap, dan fasilitas tamu Purnama Villas." />
    <meta name="robots" content="index, follow" />
    <link rel="canonical" href="https://GANTI_DENGAN_DOMAIN_FINAL/pages/fasilitas.html" />
    <meta property="og:type" content="website" />
    <meta property="og:site_name" content="Purnama Villas" />
    <meta property="og:title" content="Fasilitas Villa — Purnama Villas" />
    <meta property="og:description" content="Jelajahi kolam renang privat, taman tropis, ruang keluarga terbuka, dapur lengkap, dan fasilitas tamu Purnama Villas." />
    <meta property="og:url" content="https://GANTI_DENGAN_DOMAIN_FINAL/pages/fasilitas.html" />
    <meta property="og:image" content="https://GANTI_DENGAN_DOMAIN_FINAL/assets/images/villa-living-pavilion.jpg" />
    <meta name="twitter:card" content="summary_large_image" />
    <meta name="twitter:title" content="Fasilitas Villa — Purnama Villas" />
    <meta name="twitter:description" content="Kolam privat, taman tropis, ruang keluarga, dapur, dan layanan tamu Purnama Villas." />
    <meta name="twitter:image" content="https://GANTI_DENGAN_DOMAIN_FINAL/assets/images/villa-living-pavilion.jpg" />
```

**KODE PENGGANTI (lengkap siap pakai — ganti seluruh placeholder huruf kapital):**
```html
    <title>Fasilitas Villa — GANTI_DENGAN_NAMA_BRAND</title>
    <meta name="description" content="GANTI_DENGAN_DESKRIPSI_UNIK_FASILITAS_120_160_KARAKTER" />
    <meta name="robots" content="index, follow" />
    <link rel="canonical" href="https://GANTI_DENGAN_DOMAIN_FINAL/pages/fasilitas.html" />
    <meta property="og:type" content="website" />
    <meta property="og:site_name" content="GANTI_DENGAN_NAMA_BRAND" />
    <meta property="og:title" content="Fasilitas Villa — GANTI_DENGAN_NAMA_BRAND" />
    <meta property="og:description" content="GANTI_DENGAN_DESKRIPSI_UNIK_FASILITAS_120_160_KARAKTER" />
    <meta property="og:url" content="https://GANTI_DENGAN_DOMAIN_FINAL/pages/fasilitas.html" />
    <meta property="og:image" content="https://GANTI_DENGAN_DOMAIN_FINAL/assets/images/villa-living-pavilion.jpg" />
    <meta name="twitter:card" content="summary_large_image" />
    <meta name="twitter:title" content="Fasilitas Villa — GANTI_DENGAN_NAMA_BRAND" />
    <meta name="twitter:description" content="GANTI_DENGAN_RINGKASAN_SOSIAL_FASILITAS" />
    <meta name="twitter:image" content="https://GANTI_DENGAN_DOMAIN_FINAL/assets/images/villa-living-pavilion.jpg" />
```

- **Heading `<h1>` saat ini (Ctrl+F: `<h1 `):**
```html
<h1 class="page-title" data-i18n="fac.title" data-i18n-html>Ruang bersama yang terasa <em>pribadi</em>.</h1>
```
  *Contoh penggantian:* ubah teks di dalam `<h1>...</h1>` menjadi `GANTI_DENGAN_JUDUL_UTAMA_FASILITAS` (dan samakan kunci `data-i18n` terkait di `assets/js/translations.js`).
- **Contoh tag `<img>` & atribut `alt` (Ctrl+F: `<img `):**
```html
<img src="../assets/images/villa-private-pool.jpg" alt="Kolam renang privat Purnama Villas" loading="lazy" />
```
  *Catatan:* Perbarui `alt` pada seluruh 9 kartu fasilitas sesuai foto fasilitas asli properti.
- **Yang boleh diubah:** Teks di dalam `<title>`, nilai `content="..."` pada `description`, `og:site_name`, `og:title`, `og:description`, `twitter:title`, `twitter:description`, serta URL domain/file pada `canonical`, `og:url`, `og:image`, dan `twitter:image`.
- **Yang tidak boleh diubah:** Nama atribut (`property="og:..."`, `name="twitter:..."`, `rel="canonical"`), struktur tag `<head>`, `<meta name="robots" content="index, follow" />`, tag `<link rel="stylesheet">`, serta atribut `data-i18n*`.
- **Langkah pemeriksaan:**
  1. Buka `pages/fasilitas.html` di browser lalu tekan `Ctrl+U` (*View Page Source*) untuk memastikan `<title>`, `description`, `canonical`, `og:url`, dan `og:image` sudah berisi domain HTTPS final tanpa teks `GANTI_DENGAN_`.
  2. Uji link `og:image` dan `canonical` langsung di tab baru (harus status 200, bukan 404).
  3. Uji seluruh tombol filter zona fasilitas setelah mengganti foto/judul.

---

#### Halaman 06 — `pages/pengalaman.html` (Pengalaman Menginap)
- **Lokasi folder & nama file:** `pages/pengalaman.html`
- **Penanda pencarian (Ctrl+F):** `<title>Pengalaman Menginap — Purnama Villas</title>`
- **Posisi pemasangan:** Di dalam blok `<head> ... </head>`, mulai dari baris `<title>` sampai `<meta name="twitter:image" ... />` (tepat di bawah `<meta name="viewport">` dan di atas `<link rel="icon">`).

**KODE SAAT INI (verbatim dari `pages/pengalaman.html`):**
```html
    <title>Pengalaman Menginap — Purnama Villas</title>
    <meta name="description" content="Rangkaian ritme harian, aktivitas santai pesisir, dan pengalaman personal yang dapat dinikmati selama menginap di Purnama Villas." />
    <meta name="robots" content="index, follow" />
    <link rel="canonical" href="https://GANTI_DENGAN_DOMAIN_FINAL/pages/pengalaman.html" />
    <meta property="og:type" content="website" />
    <meta property="og:site_name" content="Purnama Villas" />
    <meta property="og:title" content="Pengalaman Menginap — Purnama Villas" />
    <meta property="og:description" content="Rangkaian ritme harian, aktivitas santai pesisir, dan pengalaman personal yang dapat dinikmati selama menginap di Purnama Villas." />
    <meta property="og:url" content="https://GANTI_DENGAN_DOMAIN_FINAL/pages/pengalaman.html" />
    <meta property="og:image" content="https://GANTI_DENGAN_DOMAIN_FINAL/assets/images/villa-dining-kitchen.jpg" />
    <meta name="twitter:card" content="summary_large_image" />
    <meta name="twitter:title" content="Pengalaman Menginap — Purnama Villas" />
    <meta name="twitter:description" content="Ritme harian dari pagi hingga senja di Purnama Villas." />
    <meta name="twitter:image" content="https://GANTI_DENGAN_DOMAIN_FINAL/assets/images/villa-dining-kitchen.jpg" />
```

**KODE PENGGANTI (lengkap siap pakai — ganti seluruh placeholder huruf kapital):**
```html
    <title>Pengalaman Menginap — GANTI_DENGAN_NAMA_BRAND</title>
    <meta name="description" content="GANTI_DENGAN_DESKRIPSI_UNIK_PENGALAMAN_120_160_KARAKTER" />
    <meta name="robots" content="index, follow" />
    <link rel="canonical" href="https://GANTI_DENGAN_DOMAIN_FINAL/pages/pengalaman.html" />
    <meta property="og:type" content="website" />
    <meta property="og:site_name" content="GANTI_DENGAN_NAMA_BRAND" />
    <meta property="og:title" content="Pengalaman Menginap — GANTI_DENGAN_NAMA_BRAND" />
    <meta property="og:description" content="GANTI_DENGAN_DESKRIPSI_UNIK_PENGALAMAN_120_160_KARAKTER" />
    <meta property="og:url" content="https://GANTI_DENGAN_DOMAIN_FINAL/pages/pengalaman.html" />
    <meta property="og:image" content="https://GANTI_DENGAN_DOMAIN_FINAL/assets/images/villa-dining-kitchen.jpg" />
    <meta name="twitter:card" content="summary_large_image" />
    <meta name="twitter:title" content="Pengalaman Menginap — GANTI_DENGAN_NAMA_BRAND" />
    <meta name="twitter:description" content="GANTI_DENGAN_RINGKASAN_SOSIAL_PENGALAMAN" />
    <meta name="twitter:image" content="https://GANTI_DENGAN_DOMAIN_FINAL/assets/images/villa-dining-kitchen.jpg" />
```

- **Heading `<h1>` saat ini (Ctrl+F: `<h1 `):**
```html
<h1 class="page-title" data-i18n="exp.title" data-i18n-html>Ritme <em>sehari</em> di Purnama Villas.</h1>
```
  *Contoh penggantian:* ubah teks di dalam `<h1>...</h1>` menjadi `GANTI_DENGAN_JUDUL_UTAMA_PENGALAMAN` (dan samakan kunci `data-i18n` terkait di `assets/js/translations.js`).
- **Contoh tag `<img>` & atribut `alt` (Ctrl+F: `<img `):**
```html
<img src="../assets/images/villa-floating-breakfast.jpg" alt="Sarapan terapung pagi di kolam renang menghadap laut" loading="lazy" />
```
  *Catatan:* Perbarui `alt` foto `villa-floating-breakfast.jpg` sesuai aktivitas asli yang ditawarkan.
- **Yang boleh diubah:** Teks di dalam `<title>`, nilai `content="..."` pada `description`, `og:site_name`, `og:title`, `og:description`, `twitter:title`, `twitter:description`, serta URL domain/file pada `canonical`, `og:url`, `og:image`, dan `twitter:image`.
- **Yang tidak boleh diubah:** Nama atribut (`property="og:..."`, `name="twitter:..."`, `rel="canonical"`), struktur tag `<head>`, `<meta name="robots" content="index, follow" />`, tag `<link rel="stylesheet">`, serta atribut `data-i18n*`.
- **Langkah pemeriksaan:**
  1. Buka `pages/pengalaman.html` di browser lalu tekan `Ctrl+U` (*View Page Source*) untuk memastikan `<title>`, `description`, `canonical`, `og:url`, dan `og:image` sudah berisi domain HTTPS final tanpa teks `GANTI_DENGAN_`.
  2. Uji link `og:image` dan `canonical` langsung di tab baru (harus status 200, bukan 404).
  3. Periksa ritme waktu harian agar sesuai jam layanan aktual properti.

---

#### Halaman 07 — `pages/paket.html` (Paket & Penawaran)
- **Lokasi folder & nama file:** `pages/paket.html`
- **Penanda pencarian (Ctrl+F):** `<title>Paket & Penawaran — Purnama Villas</title>`
- **Posisi pemasangan:** Di dalam blok `<head> ... </head>`, mulai dari baris `<title>` sampai `<meta name="twitter:image" ... />` (tepat di bawah `<meta name="viewport">` dan di atas `<link rel="icon">`).

**KODE SAAT INI (verbatim dari `pages/paket.html`):**
```html
    <title>Paket & Penawaran — Purnama Villas</title>
    <meta name="description" content="Pilihan paket menginap romantis, liburan keluarga, dan masa inap lebih lama beserta estimasi tarif contoh di Purnama Villas." />
    <meta name="robots" content="index, follow" />
    <link rel="canonical" href="https://GANTI_DENGAN_DOMAIN_FINAL/pages/paket.html" />
    <meta property="og:type" content="website" />
    <meta property="og:site_name" content="Purnama Villas" />
    <meta property="og:title" content="Paket & Penawaran — Purnama Villas" />
    <meta property="og:description" content="Pilihan paket menginap romantis, liburan keluarga, dan masa inap lebih lama beserta estimasi tarif contoh di Purnama Villas." />
    <meta property="og:url" content="https://GANTI_DENGAN_DOMAIN_FINAL/pages/paket.html" />
    <meta property="og:image" content="https://GANTI_DENGAN_DOMAIN_FINAL/assets/images/hero-villa-twilight.jpg" />
    <meta name="twitter:card" content="summary_large_image" />
    <meta name="twitter:title" content="Paket & Penawaran — Purnama Villas" />
    <meta name="twitter:description" content="Paket akhir pekan, bulan madu, dan liburan keluarga di Purnama Villas." />
    <meta name="twitter:image" content="https://GANTI_DENGAN_DOMAIN_FINAL/assets/images/hero-villa-twilight.jpg" />
```

**KODE PENGGANTI (lengkap siap pakai — ganti seluruh placeholder huruf kapital):**
```html
    <title>Paket & Penawaran — GANTI_DENGAN_NAMA_BRAND</title>
    <meta name="description" content="GANTI_DENGAN_DESKRIPSI_UNIK_PAKET_120_160_KARAKTER" />
    <meta name="robots" content="index, follow" />
    <link rel="canonical" href="https://GANTI_DENGAN_DOMAIN_FINAL/pages/paket.html" />
    <meta property="og:type" content="website" />
    <meta property="og:site_name" content="GANTI_DENGAN_NAMA_BRAND" />
    <meta property="og:title" content="Paket & Penawaran — GANTI_DENGAN_NAMA_BRAND" />
    <meta property="og:description" content="GANTI_DENGAN_DESKRIPSI_UNIK_PAKET_120_160_KARAKTER" />
    <meta property="og:url" content="https://GANTI_DENGAN_DOMAIN_FINAL/pages/paket.html" />
    <meta property="og:image" content="https://GANTI_DENGAN_DOMAIN_FINAL/assets/images/hero-villa-twilight.jpg" />
    <meta name="twitter:card" content="summary_large_image" />
    <meta name="twitter:title" content="Paket & Penawaran — GANTI_DENGAN_NAMA_BRAND" />
    <meta name="twitter:description" content="GANTI_DENGAN_RINGKASAN_SOSIAL_PAKET" />
    <meta name="twitter:image" content="https://GANTI_DENGAN_DOMAIN_FINAL/assets/images/hero-villa-twilight.jpg" />
```

- **Heading `<h1>` saat ini (Ctrl+F: `<h1 `):**
```html
<h1 class="page-title" data-i18n="pkg.title" data-i18n-html>Pilihan paket menginap & <em>benefit</em>.</h1>
```
  *Contoh penggantian:* ubah teks di dalam `<h1>...</h1>` menjadi `GANTI_DENGAN_JUDUL_UTAMA_PAKET` (dan samakan kunci `data-i18n` terkait di `assets/js/translations.js`).
- **Catatan gambar:** Halaman paket ini fokus pada kartu harga/benefit; `og:image` tetap merujuk ke foto utama di `assets/images/`.
- **Yang boleh diubah:** Teks di dalam `<title>`, nilai `content="..."` pada `description`, `og:site_name`, `og:title`, `og:description`, `twitter:title`, `twitter:description`, serta URL domain/file pada `canonical`, `og:url`, `og:image`, dan `twitter:image`.
- **Yang tidak boleh diubah:** Nama atribut (`property="og:..."`, `name="twitter:..."`, `rel="canonical"`), struktur tag `<head>`, `<meta name="robots" content="index, follow" />`, tag `<link rel="stylesheet">`, serta atribut `data-i18n*`.
- **Langkah pemeriksaan:**
  1. Buka `pages/paket.html` di browser lalu tekan `Ctrl+U` (*View Page Source*) untuk memastikan `<title>`, `description`, `canonical`, `og:url`, dan `og:image` sudah berisi domain HTTPS final tanpa teks `GANTI_DENGAN_`.
  2. Uji link `og:image` dan `canonical` langsung di tab baru (harus status 200, bukan 404).
  3. Pastikan tarif di atribut `data-base-price` sesuai paket asli dan uji toggle musim.

---

#### Halaman 08 — `pages/layanan-tambahan.html` (Layanan Tambahan)
- **Lokasi folder & nama file:** `pages/layanan-tambahan.html`
- **Penanda pencarian (Ctrl+F):** `<title>Layanan Tambahan — Purnama Villas</title>`
- **Posisi pemasangan:** Di dalam blok `<head> ... </head>`, mulai dari baris `<title>` sampai `<meta name="twitter:image" ... />` (tepat di bawah `<meta name="viewport">` dan di atas `<link rel="icon">`).

**KODE SAAT INI (verbatim dari `pages/layanan-tambahan.html`):**
```html
    <title>Layanan Tambahan — Purnama Villas</title>
    <meta name="description" content="Pesan sarapan apung, antar-jemput bandara, juru masak privat, housekeeping tambahan, dan perawatan relaksasi di villa." />
    <meta name="robots" content="index, follow" />
    <link rel="canonical" href="https://GANTI_DENGAN_DOMAIN_FINAL/pages/layanan-tambahan.html" />
    <meta property="og:type" content="website" />
    <meta property="og:site_name" content="Purnama Villas" />
    <meta property="og:title" content="Layanan Tambahan — Purnama Villas" />
    <meta property="og:description" content="Pesan sarapan apung, antar-jemput bandara, juru masak privat, housekeeping tambahan, dan perawatan relaksasi di villa." />
    <meta property="og:url" content="https://GANTI_DENGAN_DOMAIN_FINAL/pages/layanan-tambahan.html" />
    <meta property="og:image" content="https://GANTI_DENGAN_DOMAIN_FINAL/assets/images/villa-dining-kitchen.jpg" />
    <meta name="twitter:card" content="summary_large_image" />
    <meta name="twitter:title" content="Layanan Tambahan — Purnama Villas" />
    <meta name="twitter:description" content="Kuliner, transportasi, dan layanan perawatan opsional di Purnama Villas." />
    <meta name="twitter:image" content="https://GANTI_DENGAN_DOMAIN_FINAL/assets/images/villa-dining-kitchen.jpg" />
```

**KODE PENGGANTI (lengkap siap pakai — ganti seluruh placeholder huruf kapital):**
```html
    <title>Layanan Tambahan — GANTI_DENGAN_NAMA_BRAND</title>
    <meta name="description" content="GANTI_DENGAN_DESKRIPSI_UNIK_LAYANAN_120_160_KARAKTER" />
    <meta name="robots" content="index, follow" />
    <link rel="canonical" href="https://GANTI_DENGAN_DOMAIN_FINAL/pages/layanan-tambahan.html" />
    <meta property="og:type" content="website" />
    <meta property="og:site_name" content="GANTI_DENGAN_NAMA_BRAND" />
    <meta property="og:title" content="Layanan Tambahan — GANTI_DENGAN_NAMA_BRAND" />
    <meta property="og:description" content="GANTI_DENGAN_DESKRIPSI_UNIK_LAYANAN_120_160_KARAKTER" />
    <meta property="og:url" content="https://GANTI_DENGAN_DOMAIN_FINAL/pages/layanan-tambahan.html" />
    <meta property="og:image" content="https://GANTI_DENGAN_DOMAIN_FINAL/assets/images/villa-dining-kitchen.jpg" />
    <meta name="twitter:card" content="summary_large_image" />
    <meta name="twitter:title" content="Layanan Tambahan — GANTI_DENGAN_NAMA_BRAND" />
    <meta name="twitter:description" content="GANTI_DENGAN_RINGKASAN_SOSIAL_LAYANAN" />
    <meta name="twitter:image" content="https://GANTI_DENGAN_DOMAIN_FINAL/assets/images/villa-dining-kitchen.jpg" />
```

- **Heading `<h1>` saat ini (Ctrl+F: `<h1 `):**
```html
<h1 class="page-title" data-i18n="add.title" data-i18n-html>Sentuhan personal selama <em>masa inap</em>.</h1>
```
  *Contoh penggantian:* ubah teks di dalam `<h1>...</h1>` menjadi `GANTI_DENGAN_JUDUL_UTAMA_LAYANAN` (dan samakan kunci `data-i18n` terkait di `assets/js/translations.js`).
- **Contoh tag `<img>` & atribut `alt` (Ctrl+F: `<img `):**
```html
<img src="../assets/images/villa-floating-breakfast.jpg" alt="Nampan sarapan terapung dengan buah tropis, roti panggang, dan kopi di kolam tepi laut" data-i18n-alt="add.h1.alt" loading="lazy" />
```
  *Catatan:* Perbarui `alt` dan kunci `add.h1.alt`–`add.h3.alt` di `assets/js/translations.js` untuk 3 foto sorotan layanan.
- **Yang boleh diubah:** Teks di dalam `<title>`, nilai `content="..."` pada `description`, `og:site_name`, `og:title`, `og:description`, `twitter:title`, `twitter:description`, serta URL domain/file pada `canonical`, `og:url`, `og:image`, dan `twitter:image`.
- **Yang tidak boleh diubah:** Nama atribut (`property="og:..."`, `name="twitter:..."`, `rel="canonical"`), struktur tag `<head>`, `<meta name="robots" content="index, follow" />`, tag `<link rel="stylesheet">`, serta atribut `data-i18n*`.
- **Langkah pemeriksaan:**
  1. Buka `pages/layanan-tambahan.html` di browser lalu tekan `Ctrl+U` (*View Page Source*) untuk memastikan `<title>`, `description`, `canonical`, `og:url`, dan `og:image` sudah berisi domain HTTPS final tanpa teks `GANTI_DENGAN_`.
  2. Uji link `og:image` dan `canonical` langsung di tab baru (harus status 200, bukan 404).
  3. Pastikan seluruh harga layanan tambahan diberi keterangan final atau estimasi secara jelas.

---

#### Halaman 09 — `pages/galeri.html` (Galeri Villa (18 Foto))
- **Lokasi folder & nama file:** `pages/galeri.html`
- **Penanda pencarian (Ctrl+F):** `<title>Galeri Villa — Purnama Villas</title>`
- **Posisi pemasangan:** Di dalam blok `<head> ... </head>`, mulai dari baris `<title>` sampai `<meta name="twitter:image" ... />` (tepat di bawah `<meta name="viewport">` dan di atas `<link rel="icon">`).

**KODE SAAT INI (verbatim dari `pages/galeri.html`):**
```html
    <title>Galeri Villa — Purnama Villas</title>
    <meta name="description" content="Lihat dokumentasi visual eksterior, kamar tidur, kolam renang pribadi, ruang tamu, ruang makan, dan taman Purnama Villas dengan lightbox." />
    <meta name="robots" content="index, follow" />
    <link rel="canonical" href="https://GANTI_DENGAN_DOMAIN_FINAL/pages/galeri.html" />
    <meta property="og:type" content="website" />
    <meta property="og:site_name" content="Purnama Villas" />
    <meta property="og:title" content="Galeri Villa — Purnama Villas" />
    <meta property="og:description" content="Lihat dokumentasi visual eksterior, kamar tidur, kolam renang pribadi, ruang tamu, ruang makan, dan taman Purnama Villas dengan lightbox." />
    <meta property="og:url" content="https://GANTI_DENGAN_DOMAIN_FINAL/pages/galeri.html" />
    <meta property="og:image" content="https://GANTI_DENGAN_DOMAIN_FINAL/assets/images/hero-villa-twilight.jpg" />
    <meta name="twitter:card" content="summary_large_image" />
    <meta name="twitter:title" content="Galeri Villa — Purnama Villas" />
    <meta name="twitter:description" content="Galeri visual interaktif dengan filter kategori dan lightbox." />
    <meta name="twitter:image" content="https://GANTI_DENGAN_DOMAIN_FINAL/assets/images/hero-villa-twilight.jpg" />
```

**KODE PENGGANTI (lengkap siap pakai — ganti seluruh placeholder huruf kapital):**
```html
    <title>Galeri Villa — GANTI_DENGAN_NAMA_BRAND</title>
    <meta name="description" content="GANTI_DENGAN_DESKRIPSI_UNIK_GALERI_120_160_KARAKTER" />
    <meta name="robots" content="index, follow" />
    <link rel="canonical" href="https://GANTI_DENGAN_DOMAIN_FINAL/pages/galeri.html" />
    <meta property="og:type" content="website" />
    <meta property="og:site_name" content="GANTI_DENGAN_NAMA_BRAND" />
    <meta property="og:title" content="Galeri Villa — GANTI_DENGAN_NAMA_BRAND" />
    <meta property="og:description" content="GANTI_DENGAN_DESKRIPSI_UNIK_GALERI_120_160_KARAKTER" />
    <meta property="og:url" content="https://GANTI_DENGAN_DOMAIN_FINAL/pages/galeri.html" />
    <meta property="og:image" content="https://GANTI_DENGAN_DOMAIN_FINAL/assets/images/hero-villa-twilight.jpg" />
    <meta name="twitter:card" content="summary_large_image" />
    <meta name="twitter:title" content="Galeri Villa — GANTI_DENGAN_NAMA_BRAND" />
    <meta name="twitter:description" content="GANTI_DENGAN_RINGKASAN_SOSIAL_GALERI" />
    <meta name="twitter:image" content="https://GANTI_DENGAN_DOMAIN_FINAL/assets/images/hero-villa-twilight.jpg" />
```

- **Heading `<h1>` saat ini (Ctrl+F: `<h1 `):**
```html
<h1 class="page-title" data-i18n="gal.title" data-i18n-html>Galeri <em>Purnama Villas</em>.</h1>
```
  *Contoh penggantian:* ubah teks di dalam `<h1>...</h1>` menjadi `GANTI_DENGAN_JUDUL_UTAMA_GALERI` (dan samakan kunci `data-i18n` terkait di `assets/js/translations.js`).
- **Contoh tag `<img>` & atribut `alt` (Ctrl+F: `<img `):**
```html
<img src="../assets/images/hero-villa-twilight.jpg" alt="Fasad lengkung dan kolam senja Villa Samudra" data-i18n-alt="gal.cap1.title" loading="lazy" />
```
  *Catatan:* Terdapat 18 tombol galeri (`data-lightbox-src`) di halaman ini. Ganti teks `alt` dan caption melalui `gal.cap1` s.d. `gal.cap18` di `assets/js/translations.js`.
- **Yang boleh diubah:** Teks di dalam `<title>`, nilai `content="..."` pada `description`, `og:site_name`, `og:title`, `og:description`, `twitter:title`, `twitter:description`, serta URL domain/file pada `canonical`, `og:url`, `og:image`, dan `twitter:image`.
- **Yang tidak boleh diubah:** Nama atribut (`property="og:..."`, `name="twitter:..."`, `rel="canonical"`), struktur tag `<head>`, `<meta name="robots" content="index, follow" />`, tag `<link rel="stylesheet">`, serta atribut `data-i18n*`.
- **Langkah pemeriksaan:**
  1. Buka `pages/galeri.html` di browser lalu tekan `Ctrl+U` (*View Page Source*) untuk memastikan `<title>`, `description`, `canonical`, `og:url`, dan `og:image` sudah berisi domain HTTPS final tanpa teks `GANTI_DENGAN_`.
  2. Uji link `og:image` dan `canonical` langsung di tab baru (harus status 200, bukan 404).
  3. Klik minimal 3 foto dari tiap kategori filter dan uji tombol panah kiri/kanan + `Escape` di lightbox.

---

#### Halaman 10 — `pages/lokasi.html` (Lokasi & Atraksi Sekitar)
- **Lokasi folder & nama file:** `pages/lokasi.html`
- **Penanda pencarian (Ctrl+F):** `<title>Lokasi & Atraksi Sekitar — Purnama Villas</title>`
- **Posisi pemasangan:** Di dalam blok `<head> ... </head>`, mulai dari baris `<title>` sampai `<meta name="twitter:image" ... />` (tepat di bawah `<meta name="viewport">` dan di atas `<link rel="icon">`).

**KODE SAAT INI (verbatim dari `pages/lokasi.html`):**
```html
    <title>Lokasi & Atraksi Sekitar — Purnama Villas</title>
    <meta name="description" content="Panduan lokasi, peta Google Maps, estimasi waktu tempuh, dan daftar tempat menarik di sekitar Purnama Villas." />
    <meta name="robots" content="index, follow" />
    <link rel="canonical" href="https://GANTI_DENGAN_DOMAIN_FINAL/pages/lokasi.html" />
    <meta property="og:type" content="website" />
    <meta property="og:site_name" content="Purnama Villas" />
    <meta property="og:title" content="Lokasi & Atraksi Sekitar — Purnama Villas" />
    <meta property="og:description" content="Panduan lokasi, peta Google Maps, estimasi waktu tempuh, dan daftar tempat menarik di sekitar Purnama Villas." />
    <meta property="og:url" content="https://GANTI_DENGAN_DOMAIN_FINAL/pages/lokasi.html" />
    <meta property="og:image" content="https://GANTI_DENGAN_DOMAIN_FINAL/assets/images/villa-private-pool.jpg" />
    <meta name="twitter:card" content="summary_large_image" />
    <meta name="twitter:title" content="Lokasi & Atraksi Sekitar — Purnama Villas" />
    <meta name="twitter:description" content="Peta lokasi dan estimasi jarak ke pantai, budaya, dan bandara dari Purnama Villas." />
    <meta name="twitter:image" content="https://GANTI_DENGAN_DOMAIN_FINAL/assets/images/villa-private-pool.jpg" />
```

**KODE PENGGANTI (lengkap siap pakai — ganti seluruh placeholder huruf kapital):**
```html
    <title>Lokasi & Atraksi Sekitar — GANTI_DENGAN_NAMA_BRAND</title>
    <meta name="description" content="GANTI_DENGAN_DESKRIPSI_UNIK_LOKASI_120_160_KARAKTER" />
    <meta name="robots" content="index, follow" />
    <link rel="canonical" href="https://GANTI_DENGAN_DOMAIN_FINAL/pages/lokasi.html" />
    <meta property="og:type" content="website" />
    <meta property="og:site_name" content="GANTI_DENGAN_NAMA_BRAND" />
    <meta property="og:title" content="Lokasi & Atraksi Sekitar — GANTI_DENGAN_NAMA_BRAND" />
    <meta property="og:description" content="GANTI_DENGAN_DESKRIPSI_UNIK_LOKASI_120_160_KARAKTER" />
    <meta property="og:url" content="https://GANTI_DENGAN_DOMAIN_FINAL/pages/lokasi.html" />
    <meta property="og:image" content="https://GANTI_DENGAN_DOMAIN_FINAL/assets/images/villa-private-pool.jpg" />
    <meta name="twitter:card" content="summary_large_image" />
    <meta name="twitter:title" content="Lokasi & Atraksi Sekitar — GANTI_DENGAN_NAMA_BRAND" />
    <meta name="twitter:description" content="GANTI_DENGAN_RINGKASAN_SOSIAL_LOKASI" />
    <meta name="twitter:image" content="https://GANTI_DENGAN_DOMAIN_FINAL/assets/images/villa-private-pool.jpg" />
```

- **Heading `<h1>` saat ini (Ctrl+F: `<h1 `):**
```html
<h1 class="page-title" data-i18n="loc.title" data-i18n-html>Posisi tenang di <em>pesisir timur Bali</em>.</h1>
```
  *Contoh penggantian:* ubah teks di dalam `<h1>...</h1>` menjadi `GANTI_DENGAN_JUDUL_UTAMA_LOKASI` (dan samakan kunci `data-i18n` terkait di `assets/js/translations.js`).
- **Contoh tag `<img>` & atribut `alt` (Ctrl+F: `<img `):**
```html
<img src="../assets/images/villa-coast-sunrise.jpg" alt="Garis pantai pasir vulkanik hitam dengan siluet pohon kelapa saat matahari terbit" data-i18n-alt="loc.coast.alt" loading="lazy" />
```
  *Catatan:* Perbarui `alt` foto `villa-coast-sunrise.jpg` dan kunci `loc.coast.alt` sesuai kawasan sekitar asli.
- **Yang boleh diubah:** Teks di dalam `<title>`, nilai `content="..."` pada `description`, `og:site_name`, `og:title`, `og:description`, `twitter:title`, `twitter:description`, serta URL domain/file pada `canonical`, `og:url`, `og:image`, dan `twitter:image`.
- **Yang tidak boleh diubah:** Nama atribut (`property="og:..."`, `name="twitter:..."`, `rel="canonical"`), struktur tag `<head>`, `<meta name="robots" content="index, follow" />`, tag `<link rel="stylesheet">`, serta atribut `data-i18n*`.
- **Langkah pemeriksaan:**
  1. Buka `pages/lokasi.html` di browser lalu tekan `Ctrl+U` (*View Page Source*) untuk memastikan `<title>`, `description`, `canonical`, `og:url`, dan `og:image` sudah berisi domain HTTPS final tanpa teks `GANTI_DENGAN_`.
  2. Uji link `og:image` dan `canonical` langsung di tab baru (harus status 200, bukan 404).
  3. Ganti koordinat `-8.6458,115.2914` di `<iframe>` Google Maps dan link `Buka di Google Maps`.

---

#### Halaman 11 — `pages/ulasan.html` (Ulasan Tamu)
- **Lokasi folder & nama file:** `pages/ulasan.html`
- **Penanda pencarian (Ctrl+F):** `<title>Ulasan Tamu — Purnama Villas</title>`
- **Posisi pemasangan:** Di dalam blok `<head> ... </head>`, mulai dari baris `<title>` sampai `<meta name="twitter:image" ... />` (tepat di bawah `<meta name="viewport">` dan di atas `<link rel="icon">`).

**KODE SAAT INI (verbatim dari `pages/ulasan.html`):**
```html
    <title>Ulasan Tamu — Purnama Villas</title>
    <meta name="description" content="Kumpulan cerita dan ulasan tamu contoh yang menggambarkan suasana menginap di Purnama Villas." />
    <meta name="robots" content="index, follow" />
    <link rel="canonical" href="https://GANTI_DENGAN_DOMAIN_FINAL/pages/ulasan.html" />
    <meta property="og:type" content="website" />
    <meta property="og:site_name" content="Purnama Villas" />
    <meta property="og:title" content="Ulasan Tamu — Purnama Villas" />
    <meta property="og:description" content="Kumpulan cerita dan ulasan tamu contoh yang menggambarkan suasana menginap di Purnama Villas." />
    <meta property="og:url" content="https://GANTI_DENGAN_DOMAIN_FINAL/pages/ulasan.html" />
    <meta property="og:image" content="https://GANTI_DENGAN_DOMAIN_FINAL/assets/images/villa-garden-courtyard.jpg" />
    <meta name="twitter:card" content="summary_large_image" />
    <meta name="twitter:title" content="Ulasan Tamu — Purnama Villas" />
    <meta name="twitter:description" content="Testimoni dan cerita menginap contoh dari Purnama Villas." />
    <meta name="twitter:image" content="https://GANTI_DENGAN_DOMAIN_FINAL/assets/images/villa-garden-courtyard.jpg" />
```

**KODE PENGGANTI (lengkap siap pakai — ganti seluruh placeholder huruf kapital):**
```html
    <title>Ulasan Tamu — GANTI_DENGAN_NAMA_BRAND</title>
    <meta name="description" content="GANTI_DENGAN_DESKRIPSI_UNIK_ULASAN_120_160_KARAKTER" />
    <meta name="robots" content="index, follow" />
    <link rel="canonical" href="https://GANTI_DENGAN_DOMAIN_FINAL/pages/ulasan.html" />
    <meta property="og:type" content="website" />
    <meta property="og:site_name" content="GANTI_DENGAN_NAMA_BRAND" />
    <meta property="og:title" content="Ulasan Tamu — GANTI_DENGAN_NAMA_BRAND" />
    <meta property="og:description" content="GANTI_DENGAN_DESKRIPSI_UNIK_ULASAN_120_160_KARAKTER" />
    <meta property="og:url" content="https://GANTI_DENGAN_DOMAIN_FINAL/pages/ulasan.html" />
    <meta property="og:image" content="https://GANTI_DENGAN_DOMAIN_FINAL/assets/images/villa-garden-courtyard.jpg" />
    <meta name="twitter:card" content="summary_large_image" />
    <meta name="twitter:title" content="Ulasan Tamu — GANTI_DENGAN_NAMA_BRAND" />
    <meta name="twitter:description" content="GANTI_DENGAN_RINGKASAN_SOSIAL_ULASAN" />
    <meta name="twitter:image" content="https://GANTI_DENGAN_DOMAIN_FINAL/assets/images/villa-garden-courtyard.jpg" />
```

- **Heading `<h1>` saat ini (Ctrl+F: `<h1 `):**
```html
<h1 class="page-title" data-i18n="rev.title" data-i18n-html>Cerita menginap <em>pilihan</em>.</h1>
```
  *Contoh penggantian:* ubah teks di dalam `<h1>...</h1>` menjadi `GANTI_DENGAN_JUDUL_UTAMA_ULASAN` (dan samakan kunci `data-i18n` terkait di `assets/js/translations.js`).
- **Catatan gambar:** Halaman ulasan fokus pada kutipan tamu; pastikan `og:image` tetap mengarah ke file gambar valid.
- **Yang boleh diubah:** Teks di dalam `<title>`, nilai `content="..."` pada `description`, `og:site_name`, `og:title`, `og:description`, `twitter:title`, `twitter:description`, serta URL domain/file pada `canonical`, `og:url`, `og:image`, dan `twitter:image`.
- **Yang tidak boleh diubah:** Nama atribut (`property="og:..."`, `name="twitter:..."`, `rel="canonical"`), struktur tag `<head>`, `<meta name="robots" content="index, follow" />`, tag `<link rel="stylesheet">`, serta atribut `data-i18n*`.
- **Langkah pemeriksaan:**
  1. Buka `pages/ulasan.html` di browser lalu tekan `Ctrl+U` (*View Page Source*) untuk memastikan `<title>`, `description`, `canonical`, `og:url`, dan `og:image` sudah berisi domain HTTPS final tanpa teks `GANTI_DENGAN_`.
  2. Uji link `og:image` dan `canonical` langsung di tab baru (harus status 200, bukan 404).
  3. Pastikan seluruh kutipan tamu pada `rev.*` sudah memiliki izin publikasi dari tamu asli.

---

#### Halaman 12 — `pages/panduan-kebijakan.html` (Panduan, Kebijakan & Reservasi)
- **Lokasi folder & nama file:** `pages/panduan-kebijakan.html`
- **Penanda pencarian (Ctrl+F):** `<title>Panduan, Kebijakan & Reservasi — Purnama Villas</title>`
- **Posisi pemasangan:** Di dalam blok `<head> ... </head>`, mulai dari baris `<title>` sampai `<meta name="twitter:image" ... />` (tepat di bawah `<meta name="viewport">` dan di atas `<link rel="icon">`).

**KODE SAAT INI (verbatim dari `pages/panduan-kebijakan.html`):**
```html
    <title>Panduan, Kebijakan & Reservasi — Purnama Villas</title>
    <meta name="description" content="Informasi check-in/out, kapasitas, deposit, aturan properti, FAQ interaktif, serta formulir permintaan reservasi Purnama Villas." />
    <meta name="robots" content="index, follow" />
    <link rel="canonical" href="https://GANTI_DENGAN_DOMAIN_FINAL/pages/panduan-kebijakan.html" />
    <meta property="og:type" content="website" />
    <meta property="og:site_name" content="Purnama Villas" />
    <meta property="og:title" content="Panduan, Kebijakan & Reservasi — Purnama Villas" />
    <meta property="og:description" content="Informasi check-in/out, kapasitas, deposit, aturan properti, FAQ interaktif, serta formulir permintaan reservasi Purnama Villas." />
    <meta property="og:url" content="https://GANTI_DENGAN_DOMAIN_FINAL/pages/panduan-kebijakan.html" />
    <meta property="og:image" content="https://GANTI_DENGAN_DOMAIN_FINAL/assets/images/hero-villa-twilight.jpg" />
    <meta name="twitter:card" content="summary_large_image" />
    <meta name="twitter:title" content="Panduan, Kebijakan & Reservasi — Purnama Villas" />
    <meta name="twitter:description" content="Aturan properti, FAQ accordion, dan formulir permintaan reservasi demo Purnama Villas." />
    <meta name="twitter:image" content="https://GANTI_DENGAN_DOMAIN_FINAL/assets/images/hero-villa-twilight.jpg" />
```

**KODE PENGGANTI (lengkap siap pakai — ganti seluruh placeholder huruf kapital):**
```html
    <title>Panduan, Kebijakan & Reservasi — GANTI_DENGAN_NAMA_BRAND</title>
    <meta name="description" content="GANTI_DENGAN_DESKRIPSI_UNIK_KEBIJAKAN_120_160_KARAKTER" />
    <meta name="robots" content="index, follow" />
    <link rel="canonical" href="https://GANTI_DENGAN_DOMAIN_FINAL/pages/panduan-kebijakan.html" />
    <meta property="og:type" content="website" />
    <meta property="og:site_name" content="GANTI_DENGAN_NAMA_BRAND" />
    <meta property="og:title" content="Panduan, Kebijakan & Reservasi — GANTI_DENGAN_NAMA_BRAND" />
    <meta property="og:description" content="GANTI_DENGAN_DESKRIPSI_UNIK_KEBIJAKAN_120_160_KARAKTER" />
    <meta property="og:url" content="https://GANTI_DENGAN_DOMAIN_FINAL/pages/panduan-kebijakan.html" />
    <meta property="og:image" content="https://GANTI_DENGAN_DOMAIN_FINAL/assets/images/hero-villa-twilight.jpg" />
    <meta name="twitter:card" content="summary_large_image" />
    <meta name="twitter:title" content="Panduan, Kebijakan & Reservasi — GANTI_DENGAN_NAMA_BRAND" />
    <meta name="twitter:description" content="GANTI_DENGAN_RINGKASAN_SOSIAL_KEBIJAKAN" />
    <meta name="twitter:image" content="https://GANTI_DENGAN_DOMAIN_FINAL/assets/images/hero-villa-twilight.jpg" />
```

- **Heading `<h1>` saat ini (Ctrl+F: `<h1 `):**
```html
<h1 class="page-title" data-i18n="pol.title" data-i18n-html>Informasi menginap & <em>permintaan reservasi</em>.</h1>
```
  *Contoh penggantian:* ubah teks di dalam `<h1>...</h1>` menjadi `GANTI_DENGAN_JUDUL_UTAMA_KEBIJAKAN_RESERVASI` (dan samakan kunci `data-i18n` terkait di `assets/js/translations.js`).
- **Catatan gambar:** Halaman kebijakan fokus pada aturan properti, FAQ Accordion, dan form `#bookingForm`.
- **Yang boleh diubah:** Teks di dalam `<title>`, nilai `content="..."` pada `description`, `og:site_name`, `og:title`, `og:description`, `twitter:title`, `twitter:description`, serta URL domain/file pada `canonical`, `og:url`, `og:image`, dan `twitter:image`.
- **Yang tidak boleh diubah:** Nama atribut (`property="og:..."`, `name="twitter:..."`, `rel="canonical"`), struktur tag `<head>`, `<meta name="robots" content="index, follow" />`, tag `<link rel="stylesheet">`, serta atribut `data-i18n*`.
- **Langkah pemeriksaan:**
  1. Buka `pages/panduan-kebijakan.html` di browser lalu tekan `Ctrl+U` (*View Page Source*) untuk memastikan `<title>`, `description`, `canonical`, `og:url`, dan `og:image` sudah berisi domain HTTPS final tanpa teks `GANTI_DENGAN_`.
  2. Uji link `og:image` dan `canonical` langsung di tab baru (harus status 200, bukan 404).
  3. Samakan isi pertanyaan & jawaban pada JSON-LD `FAQPage` dengan teks FAQ aktual di halaman.

---

### 6.4. Data Terstruktur JSON-LD

#### A. Schema `LodgingBusiness` — `index.html`
- **Lokasi file:** `index.html`
- **Penanda pencarian (Ctrl+F):** `application/ld+json`
- **Posisi pemasangan:** Di bagian paling bawah blok `<head> ... </head>`, tepat di bawah `<link rel="stylesheet" href="./assets/css/style.css" />` dan sebelum `</head>`.

**KODE SAAT INI (verbatim dari `index.html`):**
```html
    <script type="application/ld+json">
      {
        "@context": "https://schema.org",
        "@type": "LodgingBusiness",
        "name": "Purnama Villas",
        "description": "Koleksi villa privat bergaya retro-modern pesisir di Sanur–Gianyar, Bali (data demo).",
        "url": "https://GANTI_DENGAN_DOMAIN_FINAL/",
        "image": "https://GANTI_DENGAN_DOMAIN_FINAL/assets/images/hero-villa-twilight.jpg",
        "telephone": "+62-812-3456-7890",
        "email": "reservasi@purnamavillas.example",
        "address": {
          "@type": "PostalAddress",
          "streetAddress": "Jl. Pantai Purnama No. 18, Sanur–Gianyar",
          "addressLocality": "Gianyar",
          "addressRegion": "Bali",
          "postalCode": "80582",
          "addressCountry": "ID"
        },
        "checkinTime": "15:00",
        "checkoutTime": "12:00"
      }
    </script>
```

**KODE PENGGANTI (sesuaikan seluruh data asli properti & domain HTTPS final):**
```html
    <script type="application/ld+json">
      {
        "@context": "https://schema.org",
        "@type": "LodgingBusiness",
        "name": "GANTI_DENGAN_NAMA_BRAND",
        "description": "GANTI_DENGAN_DESKRIPSI_SINGKAT_VILLA",
        "url": "https://GANTI_DENGAN_DOMAIN_FINAL/",
        "image": "https://GANTI_DENGAN_DOMAIN_FINAL/assets/images/hero-villa-twilight.jpg",
        "telephone": "+62-8XX-XXXX-XXXX",
        "email": "reservasi@GANTI_DOMAIN_KLIEN.com",
        "priceRange": "Rp X.XXX.XXX - Rp XX.XXX.XXX",
        "address": {
          "@type": "PostalAddress",
          "streetAddress": "GANTI_DENGAN_ALAMAT_JALAN_LENGKAP",
          "addressLocality": "GANTI_KOTA_ATAU_KECAMATAN",
          "addressRegion": "GANTI_PROVINSI",
          "postalCode": "GANTI_KODE_POS",
          "addressCountry": "ID"
        },
        "geo": {
          "@type": "GeoCoordinates",
          "latitude": -8.0000,
          "longitude": 115.0000
        },
        "checkinTime": "14:00",
        "checkoutTime": "12:00"
      }
    </script>
```
- **Boleh diubah:** Seluruh nilai teks properti (`name`, `description`, `url`, `image`, `telephone`, `email`, `priceRange`, `address`, `geo`, `checkinTime`, `checkoutTime`).
- **Tidak boleh diubah:** `@context`, `@type`, tanda koma/kurung kurawal JSON (pastikan tidak ada *trailing comma* di baris terakhir objek), dan tag `type="application/ld+json"`.
- **Langkah pemeriksaan:** Tempel URL final (setelah live) ke *Google Rich Results Test* atau validator JSON-LD untuk memastikan tidak ada error sintaks JSON.

#### B. Schema `FAQPage` — `pages/panduan-kebijakan.html`
- **Lokasi file:** `pages/panduan-kebijakan.html`
- **Penanda pencarian (Ctrl+F):** `FAQPage`
- **Posisi pemasangan:** Di bagian paling bawah blok `<head> ... </head>`, tepat di bawah `<link rel="stylesheet" href="../assets/css/style.css" />` dan sebelum `</head>`.

**KODE SAAT INI (verbatim dari `pages/panduan-kebijakan.html`):**
```html
    <script type="application/ld+json">
      {
        "@context": "https://schema.org",
        "@type": "FAQPage",
        "mainEntity": [
          {
            "@type": "Question",
            "name": "Apakah kolam renang di setiap unit benar-benar privat?",
            "acceptedAnswer": {
              "@type": "Answer",
              "text": "Ya. Setiap kategori unit (Villa Candra, Surya, dan Samudra) memiliki kolam renang tersendiri yang tidak berbagi dengan tamu unit lain."
            }
          },
          {
            "@type": "Question",
            "name": "Apakah tersedia layanan antar-jemput bandara?",
            "acceptedAnswer": {
              "@type": "Answer",
              "text": "Ya, layanan antar-jemput privat dari dan ke Bandara I Gusti Ngurah Rai tersedia sebagai layanan tambahan maupun termasuk dalam paket tertentu."
            }
          }
        ]
      }
    </script>
```

**KODE PENGGANTI (samakan dengan FAQ aktual di halaman):**
```html
    <script type="application/ld+json">
      {
        "@context": "https://schema.org",
        "@type": "FAQPage",
        "mainEntity": [
          {
            "@type": "Question",
            "name": "GANTI_DENGAN_PERTANYAAN_FAQ_1",
            "acceptedAnswer": {
              "@type": "Answer",
              "text": "GANTI_DENGAN_JAWABAN_FAQ_1_YANG_SAMA_DENGAN_TEKS_HALAMAN"
            }
          },
          {
            "@type": "Question",
            "name": "GANTI_DENGAN_PERTANYAAN_FAQ_2",
            "acceptedAnswer": {
              "@type": "Answer",
              "text": "GANTI_DENGAN_JAWABAN_FAQ_2_YANG_SAMA_DENGAN_TEKS_HALAMAN"
            }
          }
        ]
      }
    </script>
```
- **Boleh diubah:** Teks `name` dan `text`, serta menambah/mengurangi objek `Question` sesuai jumlah FAQ aktual.
- **Tidak boleh diubah:** Struktur `@context`, `@type`, `mainEntity`, dan validitas koma/tanda kutip JSON.
- **Langkah pemeriksaan:** Pastikan setiap pertanyaan dan jawaban sama persis dengan isi FAQ yang tampil di `pages/panduan-kebijakan.html`.

---

### 6.5. `sitemap.xml` & `robots.txt`

#### A. `sitemap.xml`
- **Lokasi file:** `sitemap.xml` (di akar folder `Purnama_Villas_WEBSITE/`).
- **Penanda pencarian (Ctrl+F):** `GANTI_DENGAN_DOMAIN_FINAL`
- **Posisi pemasangan:** Seluruh tag `<loc>...</loc>` untuk 12 halaman website.

**KODE SAAT INI (verbatim dari `sitemap.xml`):**
```xml
<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
  <url>
    <loc>https://GANTI_DENGAN_DOMAIN_FINAL/index.html</loc>
    <changefreq>weekly</changefreq>
    <priority>1.0</priority>
  </url>
  <url>
    <loc>https://GANTI_DENGAN_DOMAIN_FINAL/pages/tentang.html</loc>
    <changefreq>monthly</changefreq>
    <priority>0.8</priority>
  </url>
  <url>
    <loc>https://GANTI_DENGAN_DOMAIN_FINAL/pages/tipe-villa.html</loc>
    <changefreq>weekly</changefreq>
    <priority>0.9</priority>
  </url>
  <url>
    <loc>https://GANTI_DENGAN_DOMAIN_FINAL/pages/detail-unit.html</loc>
    <changefreq>weekly</changefreq>
    <priority>0.9</priority>
  </url>
  <url>
    <loc>https://GANTI_DENGAN_DOMAIN_FINAL/pages/fasilitas.html</loc>
    <changefreq>monthly</changefreq>
    <priority>0.8</priority>
  </url>
  <url>
    <loc>https://GANTI_DENGAN_DOMAIN_FINAL/pages/pengalaman.html</loc>
    <changefreq>monthly</changefreq>
    <priority>0.7</priority>
  </url>
  <url>
    <loc>https://GANTI_DENGAN_DOMAIN_FINAL/pages/paket.html</loc>
    <changefreq>weekly</changefreq>
    <priority>0.9</priority>
  </url>
  <url>
    <loc>https://GANTI_DENGAN_DOMAIN_FINAL/pages/layanan-tambahan.html</loc>
    <changefreq>monthly</changefreq>
    <priority>0.7</priority>
  </url>
  <url>
    <loc>https://GANTI_DENGAN_DOMAIN_FINAL/pages/galeri.html</loc>
    <changefreq>monthly</changefreq>
    <priority>0.8</priority>
  </url>
  <url>
    <loc>https://GANTI_DENGAN_DOMAIN_FINAL/pages/lokasi.html</loc>
    <changefreq>monthly</changefreq>
    <priority>0.8</priority>
  </url>
  <url>
    <loc>https://GANTI_DENGAN_DOMAIN_FINAL/pages/ulasan.html</loc>
    <changefreq>monthly</changefreq>
    <priority>0.7</priority>
  </url>
  <url>
    <loc>https://GANTI_DENGAN_DOMAIN_FINAL/pages/panduan-kebijakan.html</loc>
    <changefreq>monthly</changefreq>
    <priority>0.8</priority>
  </url>
</urlset>
```

**KODE PENGGANTI:** Gunakan *Find & Replace All* untuk mengganti `https://GANTI_DENGAN_DOMAIN_FINAL` menjadi domain HTTPS final (contoh: `https://villapurnama.com`).
- **Boleh diubah:** Domain pada `<loc>` dan tanggal `<lastmod>` (`YYYY-MM-DD`).
- **Tidak boleh diubah:** Struktur tag XML `<urlset>`, `<url>`, `<loc>`, dan path file (`/index.html`, `/pages/*.html`).
- **Langkah pemeriksaan:** Buka `https://domain-final/sitemap.xml` di browser; pastikan tampil sebagai XML valid tanpa error.

#### B. `robots.txt`
- **Lokasi file:** `robots.txt` (di akar folder `Purnama_Villas_WEBSITE/`).
- **Penanda pencarian (Ctrl+F):** `GANTI_DENGAN_DOMAIN_FINAL`

**KODE SAAT INI (verbatim dari `robots.txt`):**
```txt
User-agent: *
Allow: /

Sitemap: https://GANTI_DENGAN_DOMAIN_FINAL/sitemap.xml
```

**KODE PENGGANTI:**
```txt
User-agent: *
Allow: /

Sitemap: https://domain-final-pelanggan.com/sitemap.xml
```
- **Boleh diubah:** URL domain pada baris `Sitemap:`.
- **Tidak boleh diubah:** Jangan ubah `Allow: /` menjadi `Disallow: /` pada website publik.
- **Langkah pemeriksaan:** Buka `https://domain-final/robots.txt` di browser dan pastikan URL `Sitemap:` benar.

---

### 6.6. Metadata Dinamis Bilingual di `assets/js/translations.js`
- **Lokasi file:** `assets/js/translations.js`
- **Penanda pencarian (Ctrl+F):** `"meta.home.title"` (bahasa `id`) dan cari kembali kemunculan kedua `"meta.home.title"` (bahasa `en`).
- **Cara mengganti:** Samakan seluruh nilai `meta.<halaman>.title` dan `meta.<halaman>.desc` dengan metadata HTML yang telah diperbarui pada Bagian 6.3.
- **Langkah pemeriksaan:** Buka tiap halaman, tekan tombol `EN`, lalu periksa judul tab browser berubah sesuai terjemahan baru; tekan `ID` kembali dan periksa judul kembali ke Bahasa Indonesia.
