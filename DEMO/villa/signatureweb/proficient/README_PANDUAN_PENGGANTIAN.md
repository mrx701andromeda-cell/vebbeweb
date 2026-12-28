# README_PANDUAN_PENGGANTIAN — Telaga House (D090)

Panduan praktis berbahasa Indonesia untuk mengubah website demo **Telaga House** menjadi website final milik pelanggan. Seluruh nama file, lokasi, dan potongan kode HTML di bawah diambil **langsung dari file final di dalam ZIP ini**.

## Legenda Status
- **WAJIB DIGANTI** — harus diganti dengan data resmi pelanggan sebelum tayang
- **OPSIONAL** — sesuaikan bila pelanggan memiliki aset/data terkait
- **SUDAH DIKONFIGURASI** — siap pakai pada struktur website statis
- **BUTUH PIHAK KETIGA** — memerlukan akun, domain, hosting, atau layanan backend eksternal
- **TIDAK DIGUNAKAN** — tidak ada pada implementasi paket ini

---

## 1. Identitas & Branding

| Item | Status | Data yang Harus Disiapkan | Lokasi File Aktual | Cara Mengganti | Cara Memeriksa |
|---|---|---|---|---|---|
| Nama Brand & Wordmark | WAJIB DIGANTI | Nama brand final pelanggan | Semua 10 file HTML (`data-i18n="nav.brand"`) & `assets/js/translations.js` | Ubah teks `Telaga House` pada HTML dan properti `nav.brand` + `footer.copyright` di ID & EN | Pastikan tidak ada kata `Telaga House` tersisa di header, footer, judul tab, atau metadata |
| Logo Monogram SVG | WAJIB DIGANTI | File logo SVG/PNG resmi (rasio 1:1) | `assets/icons/brand-mark.svg` | Timpa file SVG dengan logo pelanggan ukuran 48×48 atau ubah `src` di header/footer 10 HTML | Cek logo di desktop & mobile pada header terang dan footer gelap |
| Favicon | WAJIB DIGANTI | Ikon merek 1:1 SVG/PNG | `favicon.svg` | Ganti isi file `favicon.svg` di root folder | Hard refresh browser dan periksa ikon tab |
| Palet Warna & Font | OPSIONAL | Kode warna HEX brand (bila ingin disesuaikan) | `assets/css/style.css` (`:root`) | Ubah variabel `--forest`, `--limestone`, `--copper` | Cek kontras teks & keterbacaan di seluruh halaman |

---

## 2. Daftar Seluruh 14 Foto & Panduan Penggantian

Semua file foto berada di `assets/images/` (**tepat 14 file WebP**). Jangan menambah atau menghapus jumlah file jika ingin mempertahankan struktur paket maksimal 14 foto. Ganti tiap file dengan **nama file yang sama persis** agar seluruh halaman, galeri, dan Lightbox otomatis menampilkan foto baru.

| File Aktual di `assets/images/` | Ukuran & Rasio | Dipakai di Halaman | Catatan Asal Aset Demo |
|---|---|---|---|
| `01-hero-telaga-estate.webp` | 1376×768 (16:9) | Hero Beranda, Paket, Galeri, OG Preview | Foto asli utama (hasil generate master #1) |
| `02-kolam-infinity-tepi-hutan.webp` | 920×690 (4:3) | Tile Hero 2, Tipe Unit, Fasilitas, Galeri | Turunan crop editorial dari master #1 (siap diganti foto asli kolam) |
| `03-fasad-tembaga-limestone.webp` | 780×585 (4:3) | Tile Hero 3, Hero Tentang, Layanan, Galeri | Turunan crop editorial dari master #1 (siap diganti foto asli fasad) |
| `04-paviliun-ruang-keluarga.webp` | 1200×896 (4:3) | Beranda, Tipe Unit Hero, Detail Tab Living, Fasilitas, Galeri | Foto asli utama (hasil generate master #2) |
| `05-sudut-santai-lembah.webp` | 800×600 (4:3) | Beranda Layered Panel, Tentang, Galeri | Turunan crop editorial dari master #2 (siap diganti foto asli ruang duduk) |
| `06-kamar-utama-canopy.webp` | 1200×896 (4:3) | Beranda, Tipe Unit, Detail Hero, Layanan, Galeri | Foto asli utama (hasil generate master #3) |
| `07-bukaan-taman-kamar.webp` | 680×850 (4:5) | Detail Tab Bed, Pengalaman, Lokasi Hero, Galeri | Turunan crop vertikal dari master #3 (siap diganti foto asli pintu taman) |
| `08-kamar-mandi-batu-alam.webp` | 1200×896 (4:3) | Beranda, Detail Tab Bath, Fasilitas Hero, Galeri | Foto asli utama (hasil generate master #4) |
| `09-pancuran-tembaga-hutan.webp` | 640×800 (4:5) | Tentang, Layanan, Galeri | Turunan crop vertikal dari master #4 (siap diganti foto asli pancuran) |
| `10-dapur-chef-ruang-makan.webp` | 1200×896 (4:3) | Beranda, Tipe Unit, Fasilitas, Layanan Hero, Galeri | Foto asli utama (hasil generate master #5) |
| `11-meja-makan-teras-hutan.webp` | 720×540 (4:3) | Beranda, Layanan Sarapan, Galeri | Turunan crop editorial dari master #5 (siap diganti foto asli teras makan) |
| `12-jalur-taman-kolam-teratai.webp` | 896×1200 (3:4) | Beranda, Fasilitas, Pengalaman, Galeri | Foto asli utama (hasil generate master #6) |
| `13-paviliun-meditasi-senja.webp` | 820×615 (4:3) | Pengalaman Hero, Fasilitas, Layanan Yoga, Galeri | Turunan crop editorial dari master #6 (siap diganti foto asli paviliun) |
| `14-detail-dapur-tembaga.webp` | 640×480 (4:3) | Detail Tab Kitchen, Pengalaman, Layanan Chef, Galeri | Turunan crop detail dari master #5 (siap diganti foto asli detail dapur) |

---

## 3. Informasi Bisnis & Kontak Demo

| Item | Status | Data Pelanggan | Lokasi File Aktual | Cara Mengganti | Cara Memeriksa |
|---|---|---|---|---|---|
| Nomor WhatsApp (`6281200000090`) | WAJIB DIGANTI | Nomor WA aktif format `628...` | Semua 10 HTML (tombol `.fab-wa` & footer), `pages/detail-unit.html`, `assets/js/main.js` (`WA_DEMO_NUMBER`), `assets/js/translations.js` | Gunakan Find & Replace `6281200000090` → nomor final (tanpa `+`, spasi, atau `-`) | Klik tombol WA mengambang, footer, dan kirim form Inquiry |
| Alamat Properti | WAJIB DIGANTI | Alamat lengkap resmi | `assets/js/translations.js` (`footer.address`), `index.html` (JSON-LD), dan footer 10 HTML | Ganti alamat contoh Sayan, Ubud dengan alamat aktual | Periksa footer, halaman Lokasi, dan JSON-LD |
| Email | WAJIB DIGANTI | Email bisnis aktif | Footer 10 HTML & `assets/js/translations.js` (`footer.email`) | Ganti `halo@telagahouse-demo.id` | Klik tautan email `mailto:` di footer |
| Instagram / Sosial Media | OPSIONAL | URL profil resmi | Footer 10 HTML & `assets/js/translations.js` (`footer.socialIg`) | Ganti `https://instagram.com` dan teks handle | Klik tautan di footer dan pastikan membuka profil benar |
| Peta Lokasi Embed | WAJIB DIGANTI | Koordinat / embed Google Maps resmi | `pages/lokasi-atraksi.html` (`<iframe>` & tautan Google Maps) | Ganti atribut `src` pada `<iframe>` dan `href` tombol peta | Pastikan pin peta menunjuk lokasi properti final |

---

## 4. Data Khusus Kategori Villa (WAJIB DIVERIFIKASI)

| Item | Status | Lokasi File Aktual |
|---|---|---|
| Nama & jumlah kamar 3 tipe unit (`Canopy Plunge Suite`, `Limestone Pool Villa`, `Telaga Estate Residence`) | WAJIB DIGANTI | `index.html`, `pages/tipe-unit.html`, `pages/detail-unit.html`, `assets/js/translations.js` |
| Tarif contoh per malam & paket 2–3 malam | WAJIB DIGANTI | `pages/tipe-unit.html`, `pages/detail-unit.html`, `pages/paket-penawaran.html`, `assets/js/translations.js` |
| Biaya & daftar layanan tambahan (sarapan, chef, transfer, yoga) | WAJIB DIGANTI | `pages/layanan-tambahan.html`, `assets/js/translations.js` |
| Jam check-in / check-out & kebijakan pembatalan | WAJIB DIGANTI | `pages/tentang.html`, `pages/paket-penawaran.html`, `pages/lokasi-atraksi.html`, `index.html` (JSON-LD), `assets/js/translations.js` |
| Testimoni contoh tamu | WAJIB DIGANTI | `index.html`, `assets/js/translations.js` (`home.t1Quote`–`t3Author`) — ganti dengan ulasan asli yang disetujui tamu |
| Jarak atraksi sekitar | WAJIB DIGANTI | `pages/lokasi-atraksi.html`, `assets/js/translations.js` (`location.d1Place`–`d5Dist`) |

---

## 5. Sistem Bilingual (Bahasa Indonesia & Inggris)

- **Status**: SUDAH DIKONFIGURASI
- **Bahasa default**: Bahasa Indonesia (`id`), tersimpan di `localStorage` dengan kunci `telaga_house_lang`.
- **File kamus tunggal**: `assets/js/translations.js` (objek `window.TELAGA_TRANSLATIONS.id` dan `window.TELAGA_TRANSLATIONS.en`).
- **Penting**: Setiap kali Anda mengganti teks di HTML, perbarui pula pasangan ID & EN pada kunci `data-i18n` yang sesuai di `assets/js/translations.js` agar teks tidak kembali ke teks demo saat halaman dimuat ulang.
- **Catatan SEO bilingual**: Versi demo ini mengganti bahasa di sisi klien pada URL yang sama (bukan dua folder URL terpisah). Jangan mengklaim dua URL terpisah terindeks independen tanpa membuat sub-folder bahasa (misalnya `/en/`).

---

## 6. Analytics & Tracking

- **Status**: **TIDAK DIGUNAKAN** pada paket demo ini (tidak ada kode Google Analytics 4, Google Tag Manager, atau Meta Pixel yang terpasang agar tidak menyimpan ID fiktif). Jika pelanggan ingin memasangnya, sisipkan snippet resmi dari akun pelanggan tepat sebelum `</head>` pada 10 file HTML.

---

## 7. Panduan Penggantian Kode SEO Aktual (Per Halaman)

Seluruh kode di bagian **KODE SAAT INI** berikut disalin langsung dari file HTML aktual di dalam ZIP ini. Gunakan **Ctrl+F** di editor teks Anda (VS Code / Notepad++) untuk menemukan baris persisnya.


### Halaman: 01. Beranda Villa (`index.html`)

**A. Title Tag**  
Lokasi file: `index.html`  
Cari dengan Ctrl+F: `<title>`  
Posisi: di dalam `<head>`  
KODE SAAT INI:
```html
<title>Telaga House — Villa Privat Hutan & Kolam Infinity di Ubud</title>
```
KODE PENGGANTI:
```html
<title>GANTI_DENGAN_JUDUL_UNIK_HALAMAN | GANTI_NAMA_BRAND</title>
```
Yang boleh diubah: teks di antara `<title>` dan `</title>` (panjang ideal 30–60 karakter). Jangan menghapus tag `<title>` atau mengubah `<meta charset="UTF-8">`. Perhatikan juga nilai `meta.home.title` di `assets/js/translations.js` agar saat pengguna mengganti bahasa ID/EN judul tetap sinkron.  
Pemeriksaan: buka halaman di browser, cek judul tab browser, dan pastikan hanya ada satu tag `<title>` di View Page Source.

**B. Meta Description**  
Lokasi file: `index.html`  
Cari dengan Ctrl+F: `name="description"`  
Posisi: tepat di bawah tag `<title>` di dalam `<head>`  
KODE SAAT INI:
```html
<meta name="description" content="Villa privat beratap tembaga dan batu kapur di tepi lembah Ubud dengan kolam infinity, taman teratai, dan layanan menginap tenang.">
```
KODE PENGGANTI:
```html
<meta name="description" content="GANTI_DENGAN_DESKRIPSI_UNIK_120_SAMPAI_160_KARAKTER_UNTUK_HOME">
```
Yang boleh diubah: hanya nilai atribut `content="..."`. Jangan menghapus atribut `name="description"`. Perbarui pula `meta.home.desc` di `assets/js/translations.js`.  
Pemeriksaan: buka View Page Source, pastikan `name="description"` muncul satu kali dan tidak duplikat dengan halaman lain.

**C. Meta Robots**  
Lokasi file: `index.html`  
Cari dengan Ctrl+F: `name="robots"`  
Posisi: di dalam `<head>`, di bawah meta description  
KODE SAAT INI:
```html
<meta name="robots" content="index, follow">
```
KODE PENGGANTI:
```html
<meta name="robots" content="index, follow">
```
Yang boleh diubah: pertahankan `index, follow` untuk halaman publik yang siap diindeks mesin pencari. Ubah menjadi `noindex, nofollow` hanya jika halaman sengaja bersifat staging/privat.  
Pemeriksaan: pastikan tidak ada nilai `noindex` yang tertinggal saat website sudah siap tayang publik.

**D. Canonical URL**  
Lokasi file: `index.html`  
Cari dengan Ctrl+F: `rel="canonical"`  
Posisi: di dalam `<head>`  
KODE SAAT INI:
```html
<link rel="canonical" href="https://GANTI-DOMAIN-FINAL.com/">
```
KODE PENGGANTI:
```html
<link rel="canonical" href="https://GANTI-DOMAIN-FINAL.com/">
```
Yang boleh diubah: ganti `https://GANTI-DOMAIN-FINAL.com/` dengan domain HTTPS final Anda. Jangan mengarahkan canonical halaman ini ke halaman lain kecuali sengaja membuat duplikat.  
Pemeriksaan: buka View Page Source dan pastikan URL canonical mengarah persis ke alamat aktif halaman ini dengan protokol `https://`.

**E. Open Graph (Pratinjau Sosial WhatsApp / Facebook / LinkedIn)**  
Lokasi file: `index.html`  
Cari dengan Ctrl+F: `property="og:type"`  
Posisi: di dalam `<head>`, di bawah tag canonical  
KODE SAAT INI:
```html
<meta property="og:type" content="website">
  <meta property="og:site_name" content="Telaga House">
  <meta property="og:title" content="Telaga House — Villa Privat Hutan & Kolam Infinity di Ubud">
  <meta property="og:description" content="Villa privat beratap tembaga dan batu kapur di tepi lembah Ubud dengan kolam infinity, taman teratai, dan layanan menginap tenang.">
  <meta property="og:url" content="https://GANTI-DOMAIN-FINAL.com/">
  <meta property="og:image" content="https://GANTI-DOMAIN-FINAL.com/assets/images/01-hero-telaga-estate.webp">
  <meta property="og:locale" content="id_ID">
  <meta property="og:locale:alternate" content="en_US">
```
KODE PENGGANTI:
```html
<meta property="og:type" content="website">
  <meta property="og:site_name" content="GANTI_NAMA_BRAND">
  <meta property="og:title" content="GANTI_DENGAN_JUDUL_UNIK_HALAMAN">
  <meta property="og:description" content="GANTI_DENGAN_DESKRIPSI_SINGKAT_HALAMAN">
  <meta property="og:url" content="https://GANTI-DOMAIN-FINAL.com/">
  <meta property="og:image" content="https://GANTI-DOMAIN-FINAL.com/assets/images/01-hero-telaga-estate.webp">
  <meta property="og:locale" content="id_ID">
  <meta property="og:locale:alternate" content="en_US">
```
Yang boleh diubah: nilai `content` pada `og:site_name`, `og:title`, `og:description`, `og:url`, dan `og:image`. Jangan mengubah nama properti `og:*`. Pastikan URL `og:image` dapat diakses publik (HTTPS).  
Pemeriksaan: uji tautan menggunakan debug preview WhatsApp / Facebook Sharing Debugger setelah domain online.

**F. Twitter / X Card**  
Lokasi file: `index.html`  
Cari dengan Ctrl+F: `name="twitter:card"`  
Posisi: di dalam `<head>`, tepat di bawah blok Open Graph  
KODE SAAT INI:
```html
<meta name="twitter:card" content="summary_large_image">
  <meta name="twitter:title" content="Telaga House — Villa Privat Hutan & Kolam Infinity di Ubud">
  <meta name="twitter:description" content="Villa privat beratap tembaga dan batu kapur di tepi lembah Ubud dengan kolam infinity, taman teratai, dan layanan menginap tenang.">
  <meta name="twitter:image" content="https://GANTI-DOMAIN-FINAL.com/assets/images/01-hero-telaga-estate.webp">
```
KODE PENGGANTI:
```html
<meta name="twitter:card" content="summary_large_image">
  <meta name="twitter:title" content="GANTI_DENGAN_JUDUL_UNIK_HALAMAN">
  <meta name="twitter:description" content="GANTI_DENGAN_DESKRIPSI_SINGKAT_HALAMAN">
  <meta name="twitter:image" content="https://GANTI-DOMAIN-FINAL.com/assets/images/01-hero-telaga-estate.webp">
```
Yang boleh diubah: `twitter:title`, `twitter:description`, dan `twitter:image`. Pertahankan `summary_large_image` untuk kartu gambar lebar.  
Pemeriksaan: pastikan URL gambar sama dengan gambar publik final dan tidak mengandung `GANTI-DOMAIN-FINAL.com`.

**G. Favicon**  
Lokasi file: `index.html`  
Cari dengan Ctrl+F: `rel="icon"`  
Posisi: di dalam `<head>`  
KODE SAAT INI:
```html
<link rel="icon" type="image/svg+xml" href="favicon.svg">
```
KODE PENGGANTI:
```html
<link rel="icon" type="image/svg+xml" href="favicon.svg">
```
Yang boleh diubah: ganti isi file `favicon.svg` di root folder atau sesuaikan `href` dan `type` bila beralih ke `favicon.png` / `favicon.ico`. Jangan menghapus awalan `../` untuk file di dalam `pages/`.  
Pemeriksaan: muat ulang halaman (hard refresh) dan periksa ikon kecil di sebelah judul tab browser.

**H. Heading Utama (`<h1>`)**  
Lokasi file: `index.html`  
Cari dengan Ctrl+F: `<h1 class="display-xl"`  
Posisi: di dalam bagian hero utama `<main>`  
KODE SAAT INI:
```html
<h1 class="display-xl" data-i18n="home.title">Sunyi di Atas Lembah, Hangat dalam Batu dan Tembaga.</h1>
```
KODE PENGGANTI:
```html
<h1 class="display-xl" data-i18n="home.title">GANTI_DENGAN_HEADLINE_UTAMA_HALAMAN</h1>
```
Yang boleh diubah: teks headline di dalam tag `<h1>`. Jangan menghapus atribut `data-i18n="home.title"` atau `class="display-xl"`; sesuaikan pula pasangan teks ID & EN untuk kunci `home.title` di `assets/js/translations.js`. Pastikan hanya ada satu `<h1>` per halaman.  
Pemeriksaan: uji ganti bahasa ID → EN → ID di browser dan pastikan headline ikut berubah tanpa merusak tata letak.

**I. Contoh Gambar & Alt Text (`<img>`)**  
Lokasi file: `index.html`  
Cari dengan Ctrl+F: `src="assets/images/01-hero-telaga-estate.webp"`  
Posisi: di dalam hero/kartu utama halaman  
KODE SAAT INI:
```html
<img src="assets/images/01-hero-telaga-estate.webp" alt="Panorama Telaga House dengan kolam infinity menghadap hutan Ubud" data-i18n-alt="gallery.g1" loading="eager">
```
KODE PENGGANTI:
```html
<img src="assets/images/01-hero-telaga-estate.webp" alt="GANTI_DENGAN_DESKRIPSI_FOTO_AKURAT" data-i18n-alt="gallery.g1" loading="eager">
```
Yang boleh diubah: nilai atribut `alt="..."` (dan `src` bila nama file berubah). Pertahankan `class`, `loading`, dan `data-i18n-alt`. Perbarui juga teks kunci `gallery.g1` di `assets/js/translations.js`.  
Pemeriksaan: pastikan gambar tampil tajam, tidak broken, dan atribut `alt` mendeskripsikan isi foto secara natural.

**J. Structured Data (JSON-LD Schema.org)**  
Lokasi file: `index.html`  
Cari dengan Ctrl+F: `application/ld+json`  
Posisi: bagian bawah di dalam `<head>`  
KODE SAAT INI:
```html
<script type="application/ld+json">
  {
    "@context": "https://schema.org",
    "@type": "LodgingBusiness",
    "name": "Telaga House",
    "description": "Villa privat beratap tembaga dan batu kapur di tepi lembah Ubud dengan kolam infinity dan taman teratai (data demo).",
    "url": "https://GANTI-DOMAIN-FINAL.com/",
    "image": "https://GANTI-DOMAIN-FINAL.com/assets/images/01-hero-telaga-estate.webp",
    "telephone": "+62-812-0000-0090",
    "address": {
      "@type": "PostalAddress",
      "streetAddress": "Jl. Lembah Sayan No. 90 (Alamat Contoh)",
      "addressLocality": "Ubud, Gianyar",
      "addressRegion": "Bali",
      "addressCountry": "ID"
    },
    "checkinTime": "15:00",
    "checkoutTime": "12:00"
  }
  </script>
```
KODE PENGGANTI:
```html
<script type="application/ld+json">
  {
    "@context": "https://schema.org",
    "@type": "LodgingBusiness",
    "name": "GANTI_NAMA_BRAND",
    "description": "GANTI_DENGAN_DESKRIPSI_RESMI_VILLA",
    "url": "https://GANTI-DOMAIN-FINAL.com/",
    "image": "https://GANTI-DOMAIN-FINAL.com/assets/images/01-hero-telaga-estate.webp",
    "telephone": "+62-8XX-XXXX-XXXX",
    "address": {
      "@type": "PostalAddress",
      "streetAddress": "GANTI_ALAMAT_JALAN",
      "addressLocality": "GANTI_KOTA_KABUPATEN",
      "addressRegion": "GANTI_PROVINSI",
      "addressCountry": "ID"
    },
    "checkinTime": "15:00",
    "checkoutTime": "12:00"
  }
  </script>
```
Yang boleh diubah: hanya isi nilai string di dalam tanda kutip agar sesuai fakta bisnis nyata. Jangan menghapus tanda koma, kurung kurawal, atau menambahkan rating/ulasan palsu.  
Pemeriksaan: validasi potongan JSON-LD dengan Google Rich Results Test atau Schema Markup Validator setelah online.


---

### Halaman: 02. Tentang Villa (`pages/tentang.html`)

**A. Title Tag**  
Lokasi file: `pages/tentang.html`  
Cari dengan Ctrl+F: `<title>`  
Posisi: di dalam `<head>`  
KODE SAAT INI:
```html
<title>Tentang Telaga House — Filosofi Arsitektur & Cerita Properti</title>
```
KODE PENGGANTI:
```html
<title>GANTI_DENGAN_JUDUL_UNIK_HALAMAN | GANTI_NAMA_BRAND</title>
```
Yang boleh diubah: teks di antara `<title>` dan `</title>` (panjang ideal 30–60 karakter). Jangan menghapus tag `<title>` atau mengubah `<meta charset="UTF-8">`. Perhatikan juga nilai `meta.tentang.title` di `assets/js/translations.js` agar saat pengguna mengganti bahasa ID/EN judul tetap sinkron.  
Pemeriksaan: buka halaman di browser, cek judul tab browser, dan pastikan hanya ada satu tag `<title>` di View Page Source.

**B. Meta Description**  
Lokasi file: `pages/tentang.html`  
Cari dengan Ctrl+F: `name="description"`  
Posisi: tepat di bawah tag `<title>` di dalam `<head>`  
KODE SAAT INI:
```html
<meta name="description" content="Mengenal konsep Telaga House: arsitektur tropis batu kapur, privasi penuh di tepi hutan, serta prinsip desain yang menyatu dengan alam.">
```
KODE PENGGANTI:
```html
<meta name="description" content="GANTI_DENGAN_DESKRIPSI_UNIK_120_SAMPAI_160_KARAKTER_UNTUK_TENTANG">
```
Yang boleh diubah: hanya nilai atribut `content="..."`. Jangan menghapus atribut `name="description"`. Perbarui pula `meta.tentang.desc` di `assets/js/translations.js`.  
Pemeriksaan: buka View Page Source, pastikan `name="description"` muncul satu kali dan tidak duplikat dengan halaman lain.

**C. Meta Robots**  
Lokasi file: `pages/tentang.html`  
Cari dengan Ctrl+F: `name="robots"`  
Posisi: di dalam `<head>`, di bawah meta description  
KODE SAAT INI:
```html
<meta name="robots" content="index, follow">
```
KODE PENGGANTI:
```html
<meta name="robots" content="index, follow">
```
Yang boleh diubah: pertahankan `index, follow` untuk halaman publik yang siap diindeks mesin pencari. Ubah menjadi `noindex, nofollow` hanya jika halaman sengaja bersifat staging/privat.  
Pemeriksaan: pastikan tidak ada nilai `noindex` yang tertinggal saat website sudah siap tayang publik.

**D. Canonical URL**  
Lokasi file: `pages/tentang.html`  
Cari dengan Ctrl+F: `rel="canonical"`  
Posisi: di dalam `<head>`  
KODE SAAT INI:
```html
<link rel="canonical" href="https://GANTI-DOMAIN-FINAL.com/pages/tentang.html">
```
KODE PENGGANTI:
```html
<link rel="canonical" href="https://GANTI-DOMAIN-FINAL.com/pages/tentang.html">
```
Yang boleh diubah: ganti `https://GANTI-DOMAIN-FINAL.com/` dengan domain HTTPS final Anda. Jangan mengarahkan canonical halaman ini ke halaman lain kecuali sengaja membuat duplikat.  
Pemeriksaan: buka View Page Source dan pastikan URL canonical mengarah persis ke alamat aktif halaman ini dengan protokol `https://`.

**E. Open Graph (Pratinjau Sosial WhatsApp / Facebook / LinkedIn)**  
Lokasi file: `pages/tentang.html`  
Cari dengan Ctrl+F: `property="og:type"`  
Posisi: di dalam `<head>`, di bawah tag canonical  
KODE SAAT INI:
```html
<meta property="og:type" content="website">
  <meta property="og:site_name" content="Telaga House">
  <meta property="og:title" content="Tentang Telaga House — Filosofi Arsitektur & Cerita Properti">
  <meta property="og:description" content="Mengenal konsep Telaga House: arsitektur tropis batu kapur, privasi penuh di tepi hutan, serta prinsip desain yang menyatu dengan alam.">
  <meta property="og:url" content="https://GANTI-DOMAIN-FINAL.com/pages/tentang.html">
  <meta property="og:image" content="https://GANTI-DOMAIN-FINAL.com/assets/images/01-hero-telaga-estate.webp">
  <meta property="og:locale" content="id_ID">
  <meta property="og:locale:alternate" content="en_US">
```
KODE PENGGANTI:
```html
<meta property="og:type" content="website">
  <meta property="og:site_name" content="GANTI_NAMA_BRAND">
  <meta property="og:title" content="GANTI_DENGAN_JUDUL_UNIK_HALAMAN">
  <meta property="og:description" content="GANTI_DENGAN_DESKRIPSI_SINGKAT_HALAMAN">
  <meta property="og:url" content="https://GANTI-DOMAIN-FINAL.com/pages/tentang.html">
  <meta property="og:image" content="https://GANTI-DOMAIN-FINAL.com/assets/images/01-hero-telaga-estate.webp">
  <meta property="og:locale" content="id_ID">
  <meta property="og:locale:alternate" content="en_US">
```
Yang boleh diubah: nilai `content` pada `og:site_name`, `og:title`, `og:description`, `og:url`, dan `og:image`. Jangan mengubah nama properti `og:*`. Pastikan URL `og:image` dapat diakses publik (HTTPS).  
Pemeriksaan: uji tautan menggunakan debug preview WhatsApp / Facebook Sharing Debugger setelah domain online.

**F. Twitter / X Card**  
Lokasi file: `pages/tentang.html`  
Cari dengan Ctrl+F: `name="twitter:card"`  
Posisi: di dalam `<head>`, tepat di bawah blok Open Graph  
KODE SAAT INI:
```html
<meta name="twitter:card" content="summary_large_image">
  <meta name="twitter:title" content="Tentang Telaga House — Filosofi Arsitektur & Cerita Properti">
  <meta name="twitter:description" content="Mengenal konsep Telaga House: arsitektur tropis batu kapur, privasi penuh di tepi hutan, serta prinsip desain yang menyatu dengan alam.">
  <meta name="twitter:image" content="https://GANTI-DOMAIN-FINAL.com/assets/images/01-hero-telaga-estate.webp">
```
KODE PENGGANTI:
```html
<meta name="twitter:card" content="summary_large_image">
  <meta name="twitter:title" content="GANTI_DENGAN_JUDUL_UNIK_HALAMAN">
  <meta name="twitter:description" content="GANTI_DENGAN_DESKRIPSI_SINGKAT_HALAMAN">
  <meta name="twitter:image" content="https://GANTI-DOMAIN-FINAL.com/assets/images/01-hero-telaga-estate.webp">
```
Yang boleh diubah: `twitter:title`, `twitter:description`, dan `twitter:image`. Pertahankan `summary_large_image` untuk kartu gambar lebar.  
Pemeriksaan: pastikan URL gambar sama dengan gambar publik final dan tidak mengandung `GANTI-DOMAIN-FINAL.com`.

**G. Favicon**  
Lokasi file: `pages/tentang.html`  
Cari dengan Ctrl+F: `rel="icon"`  
Posisi: di dalam `<head>`  
KODE SAAT INI:
```html
<link rel="icon" type="image/svg+xml" href="../favicon.svg">
```
KODE PENGGANTI:
```html
<link rel="icon" type="image/svg+xml" href="../favicon.svg">
```
Yang boleh diubah: ganti isi file `favicon.svg` di root folder atau sesuaikan `href` dan `type` bila beralih ke `favicon.png` / `favicon.ico`. Jangan menghapus awalan `../` untuk file di dalam `pages/`.  
Pemeriksaan: muat ulang halaman (hard refresh) dan periksa ikon kecil di sebelah judul tab browser.

**H. Heading Utama (`<h1>`)**  
Lokasi file: `pages/tentang.html`  
Cari dengan Ctrl+F: `<h1 class="display-xl"`  
Posisi: di dalam bagian hero utama `<main>`  
KODE SAAT INI:
```html
<h1 class="display-xl" data-i18n="about.title">Dibangun Mengikuti Kontur Lembah dan Ketenteraman Air</h1>
```
KODE PENGGANTI:
```html
<h1 class="display-xl" data-i18n="about.title">GANTI_DENGAN_HEADLINE_UTAMA_HALAMAN</h1>
```
Yang boleh diubah: teks headline di dalam tag `<h1>`. Jangan menghapus atribut `data-i18n="about.title"` atau `class="display-xl"`; sesuaikan pula pasangan teks ID & EN untuk kunci `about.title` di `assets/js/translations.js`. Pastikan hanya ada satu `<h1>` per halaman.  
Pemeriksaan: uji ganti bahasa ID → EN → ID di browser dan pastikan headline ikut berubah tanpa merusak tata letak.

**I. Contoh Gambar & Alt Text (`<img>`)**  
Lokasi file: `pages/tentang.html`  
Cari dengan Ctrl+F: `src="../assets/images/03-fasad-tembaga-limestone.webp"`  
Posisi: di dalam hero/kartu utama halaman  
KODE SAAT INI:
```html
<img src="../assets/images/03-fasad-tembaga-limestone.webp" alt="Fasad batu kapur dan atap tembaga Telaga House" data-i18n-alt="gallery.g3" loading="eager">
```
KODE PENGGANTI:
```html
<img src="../assets/images/03-fasad-tembaga-limestone.webp" alt="GANTI_DENGAN_DESKRIPSI_FOTO_AKURAT" data-i18n-alt="gallery.g3" loading="eager">
```
Yang boleh diubah: nilai atribut `alt="..."` (dan `src` bila nama file berubah). Pertahankan `class`, `loading`, dan `data-i18n-alt`. Perbarui juga teks kunci `gallery.g3` di `assets/js/translations.js`.  
Pemeriksaan: pastikan gambar tampil tajam, tidak broken, dan atribut `alt` mendeskripsikan isi foto secara natural.

**J. Structured Data (JSON-LD Schema.org)**  
Status: **TIDAK DIGUNAKAN** pada halaman `pages/tentang.html` (schema `LodgingBusiness` terpasang di `index.html` dan schema `FAQPage` terpasang di `pages/lokasi-atraksi.html`).


---

### Halaman: 03. Tipe Villa & Unit (`pages/tipe-unit.html`)

**A. Title Tag**  
Lokasi file: `pages/tipe-unit.html`  
Cari dengan Ctrl+F: `<title>`  
Posisi: di dalam `<head>`  
KODE SAAT INI:
```html
<title>Tipe Villa & Unit — Pilihan Suite Privat | Telaga House</title>
```
KODE PENGGANTI:
```html
<title>GANTI_DENGAN_JUDUL_UNIK_HALAMAN | GANTI_NAMA_BRAND</title>
```
Yang boleh diubah: teks di antara `<title>` dan `</title>` (panjang ideal 30–60 karakter). Jangan menghapus tag `<title>` atau mengubah `<meta charset="UTF-8">`. Perhatikan juga nilai `meta.tipeUnit.title` di `assets/js/translations.js` agar saat pengguna mengganti bahasa ID/EN judul tetap sinkron.  
Pemeriksaan: buka halaman di browser, cek judul tab browser, dan pastikan hanya ada satu tag `<title>` di View Page Source.

**B. Meta Description**  
Lokasi file: `pages/tipe-unit.html`  
Cari dengan Ctrl+F: `name="description"`  
Posisi: tepat di bawah tag `<title>` di dalam `<head>`  
KODE SAAT INI:
```html
<meta name="description" content="Bandingkan tiga tipe unit villa privat Telaga House berdasarkan jumlah kamar, kapasitas tamu, kolam pribadi, dan fasilitas utama.">
```
KODE PENGGANTI:
```html
<meta name="description" content="GANTI_DENGAN_DESKRIPSI_UNIK_120_SAMPAI_160_KARAKTER_UNTUK_TIPEUNIT">
```
Yang boleh diubah: hanya nilai atribut `content="..."`. Jangan menghapus atribut `name="description"`. Perbarui pula `meta.tipeUnit.desc` di `assets/js/translations.js`.  
Pemeriksaan: buka View Page Source, pastikan `name="description"` muncul satu kali dan tidak duplikat dengan halaman lain.

**C. Meta Robots**  
Lokasi file: `pages/tipe-unit.html`  
Cari dengan Ctrl+F: `name="robots"`  
Posisi: di dalam `<head>`, di bawah meta description  
KODE SAAT INI:
```html
<meta name="robots" content="index, follow">
```
KODE PENGGANTI:
```html
<meta name="robots" content="index, follow">
```
Yang boleh diubah: pertahankan `index, follow` untuk halaman publik yang siap diindeks mesin pencari. Ubah menjadi `noindex, nofollow` hanya jika halaman sengaja bersifat staging/privat.  
Pemeriksaan: pastikan tidak ada nilai `noindex` yang tertinggal saat website sudah siap tayang publik.

**D. Canonical URL**  
Lokasi file: `pages/tipe-unit.html`  
Cari dengan Ctrl+F: `rel="canonical"`  
Posisi: di dalam `<head>`  
KODE SAAT INI:
```html
<link rel="canonical" href="https://GANTI-DOMAIN-FINAL.com/pages/tipe-unit.html">
```
KODE PENGGANTI:
```html
<link rel="canonical" href="https://GANTI-DOMAIN-FINAL.com/pages/tipe-unit.html">
```
Yang boleh diubah: ganti `https://GANTI-DOMAIN-FINAL.com/` dengan domain HTTPS final Anda. Jangan mengarahkan canonical halaman ini ke halaman lain kecuali sengaja membuat duplikat.  
Pemeriksaan: buka View Page Source dan pastikan URL canonical mengarah persis ke alamat aktif halaman ini dengan protokol `https://`.

**E. Open Graph (Pratinjau Sosial WhatsApp / Facebook / LinkedIn)**  
Lokasi file: `pages/tipe-unit.html`  
Cari dengan Ctrl+F: `property="og:type"`  
Posisi: di dalam `<head>`, di bawah tag canonical  
KODE SAAT INI:
```html
<meta property="og:type" content="website">
  <meta property="og:site_name" content="Telaga House">
  <meta property="og:title" content="Tipe Villa & Unit — Pilihan Suite Privat | Telaga House">
  <meta property="og:description" content="Bandingkan tiga tipe unit villa privat Telaga House berdasarkan jumlah kamar, kapasitas tamu, kolam pribadi, dan fasilitas utama.">
  <meta property="og:url" content="https://GANTI-DOMAIN-FINAL.com/pages/tipe-unit.html">
  <meta property="og:image" content="https://GANTI-DOMAIN-FINAL.com/assets/images/01-hero-telaga-estate.webp">
  <meta property="og:locale" content="id_ID">
  <meta property="og:locale:alternate" content="en_US">
```
KODE PENGGANTI:
```html
<meta property="og:type" content="website">
  <meta property="og:site_name" content="GANTI_NAMA_BRAND">
  <meta property="og:title" content="GANTI_DENGAN_JUDUL_UNIK_HALAMAN">
  <meta property="og:description" content="GANTI_DENGAN_DESKRIPSI_SINGKAT_HALAMAN">
  <meta property="og:url" content="https://GANTI-DOMAIN-FINAL.com/pages/tipe-unit.html">
  <meta property="og:image" content="https://GANTI-DOMAIN-FINAL.com/assets/images/01-hero-telaga-estate.webp">
  <meta property="og:locale" content="id_ID">
  <meta property="og:locale:alternate" content="en_US">
```
Yang boleh diubah: nilai `content` pada `og:site_name`, `og:title`, `og:description`, `og:url`, dan `og:image`. Jangan mengubah nama properti `og:*`. Pastikan URL `og:image` dapat diakses publik (HTTPS).  
Pemeriksaan: uji tautan menggunakan debug preview WhatsApp / Facebook Sharing Debugger setelah domain online.

**F. Twitter / X Card**  
Lokasi file: `pages/tipe-unit.html`  
Cari dengan Ctrl+F: `name="twitter:card"`  
Posisi: di dalam `<head>`, tepat di bawah blok Open Graph  
KODE SAAT INI:
```html
<meta name="twitter:card" content="summary_large_image">
  <meta name="twitter:title" content="Tipe Villa & Unit — Pilihan Suite Privat | Telaga House">
  <meta name="twitter:description" content="Bandingkan tiga tipe unit villa privat Telaga House berdasarkan jumlah kamar, kapasitas tamu, kolam pribadi, dan fasilitas utama.">
  <meta name="twitter:image" content="https://GANTI-DOMAIN-FINAL.com/assets/images/01-hero-telaga-estate.webp">
```
KODE PENGGANTI:
```html
<meta name="twitter:card" content="summary_large_image">
  <meta name="twitter:title" content="GANTI_DENGAN_JUDUL_UNIK_HALAMAN">
  <meta name="twitter:description" content="GANTI_DENGAN_DESKRIPSI_SINGKAT_HALAMAN">
  <meta name="twitter:image" content="https://GANTI-DOMAIN-FINAL.com/assets/images/01-hero-telaga-estate.webp">
```
Yang boleh diubah: `twitter:title`, `twitter:description`, dan `twitter:image`. Pertahankan `summary_large_image` untuk kartu gambar lebar.  
Pemeriksaan: pastikan URL gambar sama dengan gambar publik final dan tidak mengandung `GANTI-DOMAIN-FINAL.com`.

**G. Favicon**  
Lokasi file: `pages/tipe-unit.html`  
Cari dengan Ctrl+F: `rel="icon"`  
Posisi: di dalam `<head>`  
KODE SAAT INI:
```html
<link rel="icon" type="image/svg+xml" href="../favicon.svg">
```
KODE PENGGANTI:
```html
<link rel="icon" type="image/svg+xml" href="../favicon.svg">
```
Yang boleh diubah: ganti isi file `favicon.svg` di root folder atau sesuaikan `href` dan `type` bila beralih ke `favicon.png` / `favicon.ico`. Jangan menghapus awalan `../` untuk file di dalam `pages/`.  
Pemeriksaan: muat ulang halaman (hard refresh) dan periksa ikon kecil di sebelah judul tab browser.

**H. Heading Utama (`<h1>`)**  
Lokasi file: `pages/tipe-unit.html`  
Cari dengan Ctrl+F: `<h1 class="display-xl"`  
Posisi: di dalam bagian hero utama `<main>`  
KODE SAAT INI:
```html
<h1 class="display-xl" data-i18n="units.title">Pilih Ruang yang Sesuai Jumlah Tamu dan Gaya Liburan</h1>
```
KODE PENGGANTI:
```html
<h1 class="display-xl" data-i18n="units.title">GANTI_DENGAN_HEADLINE_UTAMA_HALAMAN</h1>
```
Yang boleh diubah: teks headline di dalam tag `<h1>`. Jangan menghapus atribut `data-i18n="units.title"` atau `class="display-xl"`; sesuaikan pula pasangan teks ID & EN untuk kunci `units.title` di `assets/js/translations.js`. Pastikan hanya ada satu `<h1>` per halaman.  
Pemeriksaan: uji ganti bahasa ID → EN → ID di browser dan pastikan headline ikut berubah tanpa merusak tata letak.

**I. Contoh Gambar & Alt Text (`<img>`)**  
Lokasi file: `pages/tipe-unit.html`  
Cari dengan Ctrl+F: `src="../assets/images/04-paviliun-ruang-keluarga.webp"`  
Posisi: di dalam hero/kartu utama halaman  
KODE SAAT INI:
```html
<img src="../assets/images/04-paviliun-ruang-keluarga.webp" alt="Paviliun ruang keluarga terbuka Telaga House" data-i18n-alt="gallery.g4" loading="eager">
```
KODE PENGGANTI:
```html
<img src="../assets/images/04-paviliun-ruang-keluarga.webp" alt="GANTI_DENGAN_DESKRIPSI_FOTO_AKURAT" data-i18n-alt="gallery.g4" loading="eager">
```
Yang boleh diubah: nilai atribut `alt="..."` (dan `src` bila nama file berubah). Pertahankan `class`, `loading`, dan `data-i18n-alt`. Perbarui juga teks kunci `gallery.g4` di `assets/js/translations.js`.  
Pemeriksaan: pastikan gambar tampil tajam, tidak broken, dan atribut `alt` mendeskripsikan isi foto secara natural.

**J. Structured Data (JSON-LD Schema.org)**  
Status: **TIDAK DIGUNAKAN** pada halaman `pages/tipe-unit.html` (schema `LodgingBusiness` terpasang di `index.html` dan schema `FAQPage` terpasang di `pages/lokasi-atraksi.html`).


---

### Halaman: 04. Detail Unit Villa (`pages/detail-unit.html`)

**A. Title Tag**  
Lokasi file: `pages/detail-unit.html`  
Cari dengan Ctrl+F: `<title>`  
Posisi: di dalam `<head>`  
KODE SAAT INI:
```html
<title>Detail Unit Villa — Denah, Kamar & Fasilitas Privat | Telaga House</title>
```
KODE PENGGANTI:
```html
<title>GANTI_DENGAN_JUDUL_UNIK_HALAMAN | GANTI_NAMA_BRAND</title>
```
Yang boleh diubah: teks di antara `<title>` dan `</title>` (panjang ideal 30–60 karakter). Jangan menghapus tag `<title>` atau mengubah `<meta charset="UTF-8">`. Perhatikan juga nilai `meta.detailUnit.title` di `assets/js/translations.js` agar saat pengguna mengganti bahasa ID/EN judul tetap sinkron.  
Pemeriksaan: buka halaman di browser, cek judul tab browser, dan pastikan hanya ada satu tag `<title>` di View Page Source.

**B. Meta Description**  
Lokasi file: `pages/detail-unit.html`  
Cari dengan Ctrl+F: `name="description"`  
Posisi: tepat di bawah tag `<title>` di dalam `<head>`  
KODE SAAT INI:
```html
<meta name="description" content="Spesifikasi lengkap unit unggulan Telaga House: kamar tidur canopy, kamar mandi batu alam terbuka, kolam infinity, dan dapur chef.">
```
KODE PENGGANTI:
```html
<meta name="description" content="GANTI_DENGAN_DESKRIPSI_UNIK_120_SAMPAI_160_KARAKTER_UNTUK_DETAILUNIT">
```
Yang boleh diubah: hanya nilai atribut `content="..."`. Jangan menghapus atribut `name="description"`. Perbarui pula `meta.detailUnit.desc` di `assets/js/translations.js`.  
Pemeriksaan: buka View Page Source, pastikan `name="description"` muncul satu kali dan tidak duplikat dengan halaman lain.

**C. Meta Robots**  
Lokasi file: `pages/detail-unit.html`  
Cari dengan Ctrl+F: `name="robots"`  
Posisi: di dalam `<head>`, di bawah meta description  
KODE SAAT INI:
```html
<meta name="robots" content="index, follow">
```
KODE PENGGANTI:
```html
<meta name="robots" content="index, follow">
```
Yang boleh diubah: pertahankan `index, follow` untuk halaman publik yang siap diindeks mesin pencari. Ubah menjadi `noindex, nofollow` hanya jika halaman sengaja bersifat staging/privat.  
Pemeriksaan: pastikan tidak ada nilai `noindex` yang tertinggal saat website sudah siap tayang publik.

**D. Canonical URL**  
Lokasi file: `pages/detail-unit.html`  
Cari dengan Ctrl+F: `rel="canonical"`  
Posisi: di dalam `<head>`  
KODE SAAT INI:
```html
<link rel="canonical" href="https://GANTI-DOMAIN-FINAL.com/pages/detail-unit.html">
```
KODE PENGGANTI:
```html
<link rel="canonical" href="https://GANTI-DOMAIN-FINAL.com/pages/detail-unit.html">
```
Yang boleh diubah: ganti `https://GANTI-DOMAIN-FINAL.com/` dengan domain HTTPS final Anda. Jangan mengarahkan canonical halaman ini ke halaman lain kecuali sengaja membuat duplikat.  
Pemeriksaan: buka View Page Source dan pastikan URL canonical mengarah persis ke alamat aktif halaman ini dengan protokol `https://`.

**E. Open Graph (Pratinjau Sosial WhatsApp / Facebook / LinkedIn)**  
Lokasi file: `pages/detail-unit.html`  
Cari dengan Ctrl+F: `property="og:type"`  
Posisi: di dalam `<head>`, di bawah tag canonical  
KODE SAAT INI:
```html
<meta property="og:type" content="website">
  <meta property="og:site_name" content="Telaga House">
  <meta property="og:title" content="Detail Unit Villa — Denah, Kamar & Fasilitas Privat | Telaga House">
  <meta property="og:description" content="Spesifikasi lengkap unit unggulan Telaga House: kamar tidur canopy, kamar mandi batu alam terbuka, kolam infinity, dan dapur chef.">
  <meta property="og:url" content="https://GANTI-DOMAIN-FINAL.com/pages/detail-unit.html">
  <meta property="og:image" content="https://GANTI-DOMAIN-FINAL.com/assets/images/01-hero-telaga-estate.webp">
  <meta property="og:locale" content="id_ID">
  <meta property="og:locale:alternate" content="en_US">
```
KODE PENGGANTI:
```html
<meta property="og:type" content="website">
  <meta property="og:site_name" content="GANTI_NAMA_BRAND">
  <meta property="og:title" content="GANTI_DENGAN_JUDUL_UNIK_HALAMAN">
  <meta property="og:description" content="GANTI_DENGAN_DESKRIPSI_SINGKAT_HALAMAN">
  <meta property="og:url" content="https://GANTI-DOMAIN-FINAL.com/pages/detail-unit.html">
  <meta property="og:image" content="https://GANTI-DOMAIN-FINAL.com/assets/images/01-hero-telaga-estate.webp">
  <meta property="og:locale" content="id_ID">
  <meta property="og:locale:alternate" content="en_US">
```
Yang boleh diubah: nilai `content` pada `og:site_name`, `og:title`, `og:description`, `og:url`, dan `og:image`. Jangan mengubah nama properti `og:*`. Pastikan URL `og:image` dapat diakses publik (HTTPS).  
Pemeriksaan: uji tautan menggunakan debug preview WhatsApp / Facebook Sharing Debugger setelah domain online.

**F. Twitter / X Card**  
Lokasi file: `pages/detail-unit.html`  
Cari dengan Ctrl+F: `name="twitter:card"`  
Posisi: di dalam `<head>`, tepat di bawah blok Open Graph  
KODE SAAT INI:
```html
<meta name="twitter:card" content="summary_large_image">
  <meta name="twitter:title" content="Detail Unit Villa — Denah, Kamar & Fasilitas Privat | Telaga House">
  <meta name="twitter:description" content="Spesifikasi lengkap unit unggulan Telaga House: kamar tidur canopy, kamar mandi batu alam terbuka, kolam infinity, dan dapur chef.">
  <meta name="twitter:image" content="https://GANTI-DOMAIN-FINAL.com/assets/images/01-hero-telaga-estate.webp">
```
KODE PENGGANTI:
```html
<meta name="twitter:card" content="summary_large_image">
  <meta name="twitter:title" content="GANTI_DENGAN_JUDUL_UNIK_HALAMAN">
  <meta name="twitter:description" content="GANTI_DENGAN_DESKRIPSI_SINGKAT_HALAMAN">
  <meta name="twitter:image" content="https://GANTI-DOMAIN-FINAL.com/assets/images/01-hero-telaga-estate.webp">
```
Yang boleh diubah: `twitter:title`, `twitter:description`, dan `twitter:image`. Pertahankan `summary_large_image` untuk kartu gambar lebar.  
Pemeriksaan: pastikan URL gambar sama dengan gambar publik final dan tidak mengandung `GANTI-DOMAIN-FINAL.com`.

**G. Favicon**  
Lokasi file: `pages/detail-unit.html`  
Cari dengan Ctrl+F: `rel="icon"`  
Posisi: di dalam `<head>`  
KODE SAAT INI:
```html
<link rel="icon" type="image/svg+xml" href="../favicon.svg">
```
KODE PENGGANTI:
```html
<link rel="icon" type="image/svg+xml" href="../favicon.svg">
```
Yang boleh diubah: ganti isi file `favicon.svg` di root folder atau sesuaikan `href` dan `type` bila beralih ke `favicon.png` / `favicon.ico`. Jangan menghapus awalan `../` untuk file di dalam `pages/`.  
Pemeriksaan: muat ulang halaman (hard refresh) dan periksa ikon kecil di sebelah judul tab browser.

**H. Heading Utama (`<h1>`)**  
Lokasi file: `pages/detail-unit.html`  
Cari dengan Ctrl+F: `<h1 class="display-xl"`  
Posisi: di dalam bagian hero utama `<main>`  
KODE SAAT INI:
```html
<h1 class="display-xl" data-i18n="detail.title">Limestone Pool Villa — Denah, Ruang & Fasilitas Privat</h1>
```
KODE PENGGANTI:
```html
<h1 class="display-xl" data-i18n="detail.title">GANTI_DENGAN_HEADLINE_UTAMA_HALAMAN</h1>
```
Yang boleh diubah: teks headline di dalam tag `<h1>`. Jangan menghapus atribut `data-i18n="detail.title"` atau `class="display-xl"`; sesuaikan pula pasangan teks ID & EN untuk kunci `detail.title` di `assets/js/translations.js`. Pastikan hanya ada satu `<h1>` per halaman.  
Pemeriksaan: uji ganti bahasa ID → EN → ID di browser dan pastikan headline ikut berubah tanpa merusak tata letak.

**I. Contoh Gambar & Alt Text (`<img>`)**  
Lokasi file: `pages/detail-unit.html`  
Cari dengan Ctrl+F: `src="../assets/images/06-kamar-utama-canopy.webp"`  
Posisi: di dalam hero/kartu utama halaman  
KODE SAAT INI:
```html
<img src="../assets/images/06-kamar-utama-canopy.webp" alt="Kamar tidur utama Limestone Pool Villa" data-i18n-alt="gallery.g6" loading="eager">
```
KODE PENGGANTI:
```html
<img src="../assets/images/06-kamar-utama-canopy.webp" alt="GANTI_DENGAN_DESKRIPSI_FOTO_AKURAT" data-i18n-alt="gallery.g6" loading="eager">
```
Yang boleh diubah: nilai atribut `alt="..."` (dan `src` bila nama file berubah). Pertahankan `class`, `loading`, dan `data-i18n-alt`. Perbarui juga teks kunci `gallery.g6` di `assets/js/translations.js`.  
Pemeriksaan: pastikan gambar tampil tajam, tidak broken, dan atribut `alt` mendeskripsikan isi foto secara natural.

**J. Structured Data (JSON-LD Schema.org)**  
Status: **TIDAK DIGUNAKAN** pada halaman `pages/detail-unit.html` (schema `LodgingBusiness` terpasang di `index.html` dan schema `FAQPage` terpasang di `pages/lokasi-atraksi.html`).


---

### Halaman: 05. Fasilitas Villa (`pages/fasilitas.html`)

**A. Title Tag**  
Lokasi file: `pages/fasilitas.html`  
Cari dengan Ctrl+F: `<title>`  
Posisi: di dalam `<head>`  
KODE SAAT INI:
```html
<title>Fasilitas Villa — Kolam, Taman Teratai & Dapur | Telaga House</title>
```
KODE PENGGANTI:
```html
<title>GANTI_DENGAN_JUDUL_UNIK_HALAMAN | GANTI_NAMA_BRAND</title>
```
Yang boleh diubah: teks di antara `<title>` dan `</title>` (panjang ideal 30–60 karakter). Jangan menghapus tag `<title>` atau mengubah `<meta charset="UTF-8">`. Perhatikan juga nilai `meta.fasilitas.title` di `assets/js/translations.js` agar saat pengguna mengganti bahasa ID/EN judul tetap sinkron.  
Pemeriksaan: buka halaman di browser, cek judul tab browser, dan pastikan hanya ada satu tag `<title>` di View Page Source.

**B. Meta Description**  
Lokasi file: `pages/fasilitas.html`  
Cari dengan Ctrl+F: `name="description"`  
Posisi: tepat di bawah tag `<title>` di dalam `<head>`  
KODE SAAT INI:
```html
<meta name="description" content="Jelajahi fasilitas aktual Telaga House: kolam renang infinity batu vulkanik, paviliun ruang keluarga terbuka, dapur chef, dan taman tenang.">
```
KODE PENGGANTI:
```html
<meta name="description" content="GANTI_DENGAN_DESKRIPSI_UNIK_120_SAMPAI_160_KARAKTER_UNTUK_FASILITAS">
```
Yang boleh diubah: hanya nilai atribut `content="..."`. Jangan menghapus atribut `name="description"`. Perbarui pula `meta.fasilitas.desc` di `assets/js/translations.js`.  
Pemeriksaan: buka View Page Source, pastikan `name="description"` muncul satu kali dan tidak duplikat dengan halaman lain.

**C. Meta Robots**  
Lokasi file: `pages/fasilitas.html`  
Cari dengan Ctrl+F: `name="robots"`  
Posisi: di dalam `<head>`, di bawah meta description  
KODE SAAT INI:
```html
<meta name="robots" content="index, follow">
```
KODE PENGGANTI:
```html
<meta name="robots" content="index, follow">
```
Yang boleh diubah: pertahankan `index, follow` untuk halaman publik yang siap diindeks mesin pencari. Ubah menjadi `noindex, nofollow` hanya jika halaman sengaja bersifat staging/privat.  
Pemeriksaan: pastikan tidak ada nilai `noindex` yang tertinggal saat website sudah siap tayang publik.

**D. Canonical URL**  
Lokasi file: `pages/fasilitas.html`  
Cari dengan Ctrl+F: `rel="canonical"`  
Posisi: di dalam `<head>`  
KODE SAAT INI:
```html
<link rel="canonical" href="https://GANTI-DOMAIN-FINAL.com/pages/fasilitas.html">
```
KODE PENGGANTI:
```html
<link rel="canonical" href="https://GANTI-DOMAIN-FINAL.com/pages/fasilitas.html">
```
Yang boleh diubah: ganti `https://GANTI-DOMAIN-FINAL.com/` dengan domain HTTPS final Anda. Jangan mengarahkan canonical halaman ini ke halaman lain kecuali sengaja membuat duplikat.  
Pemeriksaan: buka View Page Source dan pastikan URL canonical mengarah persis ke alamat aktif halaman ini dengan protokol `https://`.

**E. Open Graph (Pratinjau Sosial WhatsApp / Facebook / LinkedIn)**  
Lokasi file: `pages/fasilitas.html`  
Cari dengan Ctrl+F: `property="og:type"`  
Posisi: di dalam `<head>`, di bawah tag canonical  
KODE SAAT INI:
```html
<meta property="og:type" content="website">
  <meta property="og:site_name" content="Telaga House">
  <meta property="og:title" content="Fasilitas Villa — Kolam, Taman Teratai & Dapur | Telaga House">
  <meta property="og:description" content="Jelajahi fasilitas aktual Telaga House: kolam renang infinity batu vulkanik, paviliun ruang keluarga terbuka, dapur chef, dan taman tenang.">
  <meta property="og:url" content="https://GANTI-DOMAIN-FINAL.com/pages/fasilitas.html">
  <meta property="og:image" content="https://GANTI-DOMAIN-FINAL.com/assets/images/01-hero-telaga-estate.webp">
  <meta property="og:locale" content="id_ID">
  <meta property="og:locale:alternate" content="en_US">
```
KODE PENGGANTI:
```html
<meta property="og:type" content="website">
  <meta property="og:site_name" content="GANTI_NAMA_BRAND">
  <meta property="og:title" content="GANTI_DENGAN_JUDUL_UNIK_HALAMAN">
  <meta property="og:description" content="GANTI_DENGAN_DESKRIPSI_SINGKAT_HALAMAN">
  <meta property="og:url" content="https://GANTI-DOMAIN-FINAL.com/pages/fasilitas.html">
  <meta property="og:image" content="https://GANTI-DOMAIN-FINAL.com/assets/images/01-hero-telaga-estate.webp">
  <meta property="og:locale" content="id_ID">
  <meta property="og:locale:alternate" content="en_US">
```
Yang boleh diubah: nilai `content` pada `og:site_name`, `og:title`, `og:description`, `og:url`, dan `og:image`. Jangan mengubah nama properti `og:*`. Pastikan URL `og:image` dapat diakses publik (HTTPS).  
Pemeriksaan: uji tautan menggunakan debug preview WhatsApp / Facebook Sharing Debugger setelah domain online.

**F. Twitter / X Card**  
Lokasi file: `pages/fasilitas.html`  
Cari dengan Ctrl+F: `name="twitter:card"`  
Posisi: di dalam `<head>`, tepat di bawah blok Open Graph  
KODE SAAT INI:
```html
<meta name="twitter:card" content="summary_large_image">
  <meta name="twitter:title" content="Fasilitas Villa — Kolam, Taman Teratai & Dapur | Telaga House">
  <meta name="twitter:description" content="Jelajahi fasilitas aktual Telaga House: kolam renang infinity batu vulkanik, paviliun ruang keluarga terbuka, dapur chef, dan taman tenang.">
  <meta name="twitter:image" content="https://GANTI-DOMAIN-FINAL.com/assets/images/01-hero-telaga-estate.webp">
```
KODE PENGGANTI:
```html
<meta name="twitter:card" content="summary_large_image">
  <meta name="twitter:title" content="GANTI_DENGAN_JUDUL_UNIK_HALAMAN">
  <meta name="twitter:description" content="GANTI_DENGAN_DESKRIPSI_SINGKAT_HALAMAN">
  <meta name="twitter:image" content="https://GANTI-DOMAIN-FINAL.com/assets/images/01-hero-telaga-estate.webp">
```
Yang boleh diubah: `twitter:title`, `twitter:description`, dan `twitter:image`. Pertahankan `summary_large_image` untuk kartu gambar lebar.  
Pemeriksaan: pastikan URL gambar sama dengan gambar publik final dan tidak mengandung `GANTI-DOMAIN-FINAL.com`.

**G. Favicon**  
Lokasi file: `pages/fasilitas.html`  
Cari dengan Ctrl+F: `rel="icon"`  
Posisi: di dalam `<head>`  
KODE SAAT INI:
```html
<link rel="icon" type="image/svg+xml" href="../favicon.svg">
```
KODE PENGGANTI:
```html
<link rel="icon" type="image/svg+xml" href="../favicon.svg">
```
Yang boleh diubah: ganti isi file `favicon.svg` di root folder atau sesuaikan `href` dan `type` bila beralih ke `favicon.png` / `favicon.ico`. Jangan menghapus awalan `../` untuk file di dalam `pages/`.  
Pemeriksaan: muat ulang halaman (hard refresh) dan periksa ikon kecil di sebelah judul tab browser.

**H. Heading Utama (`<h1>`)**  
Lokasi file: `pages/fasilitas.html`  
Cari dengan Ctrl+F: `<h1 class="display-xl"`  
Posisi: di dalam bagian hero utama `<main>`  
KODE SAAT INI:
```html
<h1 class="display-xl" data-i18n="facilities.title">Setiap Sudut Dirancang untuk Kenyamanan Sehari Penuh</h1>
```
KODE PENGGANTI:
```html
<h1 class="display-xl" data-i18n="facilities.title">GANTI_DENGAN_HEADLINE_UTAMA_HALAMAN</h1>
```
Yang boleh diubah: teks headline di dalam tag `<h1>`. Jangan menghapus atribut `data-i18n="facilities.title"` atau `class="display-xl"`; sesuaikan pula pasangan teks ID & EN untuk kunci `facilities.title` di `assets/js/translations.js`. Pastikan hanya ada satu `<h1>` per halaman.  
Pemeriksaan: uji ganti bahasa ID → EN → ID di browser dan pastikan headline ikut berubah tanpa merusak tata letak.

**I. Contoh Gambar & Alt Text (`<img>`)**  
Lokasi file: `pages/fasilitas.html`  
Cari dengan Ctrl+F: `src="../assets/images/08-kamar-mandi-batu-alam.webp"`  
Posisi: di dalam hero/kartu utama halaman  
KODE SAAT INI:
```html
<img src="../assets/images/08-kamar-mandi-batu-alam.webp" alt="Sanctuary mandi batu alam terbuka Telaga House" data-i18n-alt="gallery.g8" loading="eager">
```
KODE PENGGANTI:
```html
<img src="../assets/images/08-kamar-mandi-batu-alam.webp" alt="GANTI_DENGAN_DESKRIPSI_FOTO_AKURAT" data-i18n-alt="gallery.g8" loading="eager">
```
Yang boleh diubah: nilai atribut `alt="..."` (dan `src` bila nama file berubah). Pertahankan `class`, `loading`, dan `data-i18n-alt`. Perbarui juga teks kunci `gallery.g8` di `assets/js/translations.js`.  
Pemeriksaan: pastikan gambar tampil tajam, tidak broken, dan atribut `alt` mendeskripsikan isi foto secara natural.

**J. Structured Data (JSON-LD Schema.org)**  
Status: **TIDAK DIGUNAKAN** pada halaman `pages/fasilitas.html` (schema `LodgingBusiness` terpasang di `index.html` dan schema `FAQPage` terpasang di `pages/lokasi-atraksi.html`).


---

### Halaman: 06. Pengalaman Menginap (`pages/pengalaman.html`)

**A. Title Tag**  
Lokasi file: `pages/pengalaman.html`  
Cari dengan Ctrl+F: `<title>`  
Posisi: di dalam `<head>`  
KODE SAAT INI:
```html
<title>Pengalaman Menginap — Suasana & Aktivitas | Telaga House</title>
```
KODE PENGGANTI:
```html
<title>GANTI_DENGAN_JUDUL_UNIK_HALAMAN | GANTI_NAMA_BRAND</title>
```
Yang boleh diubah: teks di antara `<title>` dan `</title>` (panjang ideal 30–60 karakter). Jangan menghapus tag `<title>` atau mengubah `<meta charset="UTF-8">`. Perhatikan juga nilai `meta.pengalaman.title` di `assets/js/translations.js` agar saat pengguna mengganti bahasa ID/EN judul tetap sinkron.  
Pemeriksaan: buka halaman di browser, cek judul tab browser, dan pastikan hanya ada satu tag `<title>` di View Page Source.

**B. Meta Description**  
Lokasi file: `pages/pengalaman.html`  
Cari dengan Ctrl+F: `name="description"`  
Posisi: tepat di bawah tag `<title>` di dalam `<head>`  
KODE SAAT INI:
```html
<meta name="description" content="Rancang ritme istirahat di Telaga House melalui sesi meditasi senja, santapan pribadi, jelajah kebun tropis, dan ketenangan lembah.">
```
KODE PENGGANTI:
```html
<meta name="description" content="GANTI_DENGAN_DESKRIPSI_UNIK_120_SAMPAI_160_KARAKTER_UNTUK_PENGALAMAN">
```
Yang boleh diubah: hanya nilai atribut `content="..."`. Jangan menghapus atribut `name="description"`. Perbarui pula `meta.pengalaman.desc` di `assets/js/translations.js`.  
Pemeriksaan: buka View Page Source, pastikan `name="description"` muncul satu kali dan tidak duplikat dengan halaman lain.

**C. Meta Robots**  
Lokasi file: `pages/pengalaman.html`  
Cari dengan Ctrl+F: `name="robots"`  
Posisi: di dalam `<head>`, di bawah meta description  
KODE SAAT INI:
```html
<meta name="robots" content="index, follow">
```
KODE PENGGANTI:
```html
<meta name="robots" content="index, follow">
```
Yang boleh diubah: pertahankan `index, follow` untuk halaman publik yang siap diindeks mesin pencari. Ubah menjadi `noindex, nofollow` hanya jika halaman sengaja bersifat staging/privat.  
Pemeriksaan: pastikan tidak ada nilai `noindex` yang tertinggal saat website sudah siap tayang publik.

**D. Canonical URL**  
Lokasi file: `pages/pengalaman.html`  
Cari dengan Ctrl+F: `rel="canonical"`  
Posisi: di dalam `<head>`  
KODE SAAT INI:
```html
<link rel="canonical" href="https://GANTI-DOMAIN-FINAL.com/pages/pengalaman.html">
```
KODE PENGGANTI:
```html
<link rel="canonical" href="https://GANTI-DOMAIN-FINAL.com/pages/pengalaman.html">
```
Yang boleh diubah: ganti `https://GANTI-DOMAIN-FINAL.com/` dengan domain HTTPS final Anda. Jangan mengarahkan canonical halaman ini ke halaman lain kecuali sengaja membuat duplikat.  
Pemeriksaan: buka View Page Source dan pastikan URL canonical mengarah persis ke alamat aktif halaman ini dengan protokol `https://`.

**E. Open Graph (Pratinjau Sosial WhatsApp / Facebook / LinkedIn)**  
Lokasi file: `pages/pengalaman.html`  
Cari dengan Ctrl+F: `property="og:type"`  
Posisi: di dalam `<head>`, di bawah tag canonical  
KODE SAAT INI:
```html
<meta property="og:type" content="website">
  <meta property="og:site_name" content="Telaga House">
  <meta property="og:title" content="Pengalaman Menginap — Suasana & Aktivitas | Telaga House">
  <meta property="og:description" content="Rancang ritme istirahat di Telaga House melalui sesi meditasi senja, santapan pribadi, jelajah kebun tropis, dan ketenangan lembah.">
  <meta property="og:url" content="https://GANTI-DOMAIN-FINAL.com/pages/pengalaman.html">
  <meta property="og:image" content="https://GANTI-DOMAIN-FINAL.com/assets/images/01-hero-telaga-estate.webp">
  <meta property="og:locale" content="id_ID">
  <meta property="og:locale:alternate" content="en_US">
```
KODE PENGGANTI:
```html
<meta property="og:type" content="website">
  <meta property="og:site_name" content="GANTI_NAMA_BRAND">
  <meta property="og:title" content="GANTI_DENGAN_JUDUL_UNIK_HALAMAN">
  <meta property="og:description" content="GANTI_DENGAN_DESKRIPSI_SINGKAT_HALAMAN">
  <meta property="og:url" content="https://GANTI-DOMAIN-FINAL.com/pages/pengalaman.html">
  <meta property="og:image" content="https://GANTI-DOMAIN-FINAL.com/assets/images/01-hero-telaga-estate.webp">
  <meta property="og:locale" content="id_ID">
  <meta property="og:locale:alternate" content="en_US">
```
Yang boleh diubah: nilai `content` pada `og:site_name`, `og:title`, `og:description`, `og:url`, dan `og:image`. Jangan mengubah nama properti `og:*`. Pastikan URL `og:image` dapat diakses publik (HTTPS).  
Pemeriksaan: uji tautan menggunakan debug preview WhatsApp / Facebook Sharing Debugger setelah domain online.

**F. Twitter / X Card**  
Lokasi file: `pages/pengalaman.html`  
Cari dengan Ctrl+F: `name="twitter:card"`  
Posisi: di dalam `<head>`, tepat di bawah blok Open Graph  
KODE SAAT INI:
```html
<meta name="twitter:card" content="summary_large_image">
  <meta name="twitter:title" content="Pengalaman Menginap — Suasana & Aktivitas | Telaga House">
  <meta name="twitter:description" content="Rancang ritme istirahat di Telaga House melalui sesi meditasi senja, santapan pribadi, jelajah kebun tropis, dan ketenangan lembah.">
  <meta name="twitter:image" content="https://GANTI-DOMAIN-FINAL.com/assets/images/01-hero-telaga-estate.webp">
```
KODE PENGGANTI:
```html
<meta name="twitter:card" content="summary_large_image">
  <meta name="twitter:title" content="GANTI_DENGAN_JUDUL_UNIK_HALAMAN">
  <meta name="twitter:description" content="GANTI_DENGAN_DESKRIPSI_SINGKAT_HALAMAN">
  <meta name="twitter:image" content="https://GANTI-DOMAIN-FINAL.com/assets/images/01-hero-telaga-estate.webp">
```
Yang boleh diubah: `twitter:title`, `twitter:description`, dan `twitter:image`. Pertahankan `summary_large_image` untuk kartu gambar lebar.  
Pemeriksaan: pastikan URL gambar sama dengan gambar publik final dan tidak mengandung `GANTI-DOMAIN-FINAL.com`.

**G. Favicon**  
Lokasi file: `pages/pengalaman.html`  
Cari dengan Ctrl+F: `rel="icon"`  
Posisi: di dalam `<head>`  
KODE SAAT INI:
```html
<link rel="icon" type="image/svg+xml" href="../favicon.svg">
```
KODE PENGGANTI:
```html
<link rel="icon" type="image/svg+xml" href="../favicon.svg">
```
Yang boleh diubah: ganti isi file `favicon.svg` di root folder atau sesuaikan `href` dan `type` bila beralih ke `favicon.png` / `favicon.ico`. Jangan menghapus awalan `../` untuk file di dalam `pages/`.  
Pemeriksaan: muat ulang halaman (hard refresh) dan periksa ikon kecil di sebelah judul tab browser.

**H. Heading Utama (`<h1>`)**  
Lokasi file: `pages/pengalaman.html`  
Cari dengan Ctrl+F: `<h1 class="display-xl"`  
Posisi: di dalam bagian hero utama `<main>`  
KODE SAAT INI:
```html
<h1 class="display-xl" data-i18n="experience.title">Ritme Hari yang Mengalir dari Kabut Pagi ke Cahaya Senja</h1>
```
KODE PENGGANTI:
```html
<h1 class="display-xl" data-i18n="experience.title">GANTI_DENGAN_HEADLINE_UTAMA_HALAMAN</h1>
```
Yang boleh diubah: teks headline di dalam tag `<h1>`. Jangan menghapus atribut `data-i18n="experience.title"` atau `class="display-xl"`; sesuaikan pula pasangan teks ID & EN untuk kunci `experience.title` di `assets/js/translations.js`. Pastikan hanya ada satu `<h1>` per halaman.  
Pemeriksaan: uji ganti bahasa ID → EN → ID di browser dan pastikan headline ikut berubah tanpa merusak tata letak.

**I. Contoh Gambar & Alt Text (`<img>`)**  
Lokasi file: `pages/pengalaman.html`  
Cari dengan Ctrl+F: `src="../assets/images/13-paviliun-meditasi-senja.webp"`  
Posisi: di dalam hero/kartu utama halaman  
KODE SAAT INI:
```html
<img src="../assets/images/13-paviliun-meditasi-senja.webp" alt="Paviliun meditasi kayu saat senja" data-i18n-alt="gallery.g13" loading="eager">
```
KODE PENGGANTI:
```html
<img src="../assets/images/13-paviliun-meditasi-senja.webp" alt="GANTI_DENGAN_DESKRIPSI_FOTO_AKURAT" data-i18n-alt="gallery.g13" loading="eager">
```
Yang boleh diubah: nilai atribut `alt="..."` (dan `src` bila nama file berubah). Pertahankan `class`, `loading`, dan `data-i18n-alt`. Perbarui juga teks kunci `gallery.g13` di `assets/js/translations.js`.  
Pemeriksaan: pastikan gambar tampil tajam, tidak broken, dan atribut `alt` mendeskripsikan isi foto secara natural.

**J. Structured Data (JSON-LD Schema.org)**  
Status: **TIDAK DIGUNAKAN** pada halaman `pages/pengalaman.html` (schema `LodgingBusiness` terpasang di `index.html` dan schema `FAQPage` terpasang di `pages/lokasi-atraksi.html`).


---

### Halaman: 07. Paket & Penawaran (`pages/paket-penawaran.html`)

**A. Title Tag**  
Lokasi file: `pages/paket-penawaran.html`  
Cari dengan Ctrl+F: `<title>`  
Posisi: di dalam `<head>`  
KODE SAAT INI:
```html
<title>Paket & Penawaran Menginap — Tarif Demo | Telaga House</title>
```
KODE PENGGANTI:
```html
<title>GANTI_DENGAN_JUDUL_UNIK_HALAMAN | GANTI_NAMA_BRAND</title>
```
Yang boleh diubah: teks di antara `<title>` dan `</title>` (panjang ideal 30–60 karakter). Jangan menghapus tag `<title>` atau mengubah `<meta charset="UTF-8">`. Perhatikan juga nilai `meta.paket.title` di `assets/js/translations.js` agar saat pengguna mengganti bahasa ID/EN judul tetap sinkron.  
Pemeriksaan: buka halaman di browser, cek judul tab browser, dan pastikan hanya ada satu tag `<title>` di View Page Source.

**B. Meta Description**  
Lokasi file: `pages/paket-penawaran.html`  
Cari dengan Ctrl+F: `name="description"`  
Posisi: tepat di bawah tag `<title>` di dalam `<head>`  
KODE SAAT INI:
```html
<meta name="description" content="Lihat contoh paket menginap Telaga House lengkap dengan benefit, durasi malam, ketentuan reservasi, dan kebijakan pembatalan demo.">
```
KODE PENGGANTI:
```html
<meta name="description" content="GANTI_DENGAN_DESKRIPSI_UNIK_120_SAMPAI_160_KARAKTER_UNTUK_PAKET">
```
Yang boleh diubah: hanya nilai atribut `content="..."`. Jangan menghapus atribut `name="description"`. Perbarui pula `meta.paket.desc` di `assets/js/translations.js`.  
Pemeriksaan: buka View Page Source, pastikan `name="description"` muncul satu kali dan tidak duplikat dengan halaman lain.

**C. Meta Robots**  
Lokasi file: `pages/paket-penawaran.html`  
Cari dengan Ctrl+F: `name="robots"`  
Posisi: di dalam `<head>`, di bawah meta description  
KODE SAAT INI:
```html
<meta name="robots" content="index, follow">
```
KODE PENGGANTI:
```html
<meta name="robots" content="index, follow">
```
Yang boleh diubah: pertahankan `index, follow` untuk halaman publik yang siap diindeks mesin pencari. Ubah menjadi `noindex, nofollow` hanya jika halaman sengaja bersifat staging/privat.  
Pemeriksaan: pastikan tidak ada nilai `noindex` yang tertinggal saat website sudah siap tayang publik.

**D. Canonical URL**  
Lokasi file: `pages/paket-penawaran.html`  
Cari dengan Ctrl+F: `rel="canonical"`  
Posisi: di dalam `<head>`  
KODE SAAT INI:
```html
<link rel="canonical" href="https://GANTI-DOMAIN-FINAL.com/pages/paket-penawaran.html">
```
KODE PENGGANTI:
```html
<link rel="canonical" href="https://GANTI-DOMAIN-FINAL.com/pages/paket-penawaran.html">
```
Yang boleh diubah: ganti `https://GANTI-DOMAIN-FINAL.com/` dengan domain HTTPS final Anda. Jangan mengarahkan canonical halaman ini ke halaman lain kecuali sengaja membuat duplikat.  
Pemeriksaan: buka View Page Source dan pastikan URL canonical mengarah persis ke alamat aktif halaman ini dengan protokol `https://`.

**E. Open Graph (Pratinjau Sosial WhatsApp / Facebook / LinkedIn)**  
Lokasi file: `pages/paket-penawaran.html`  
Cari dengan Ctrl+F: `property="og:type"`  
Posisi: di dalam `<head>`, di bawah tag canonical  
KODE SAAT INI:
```html
<meta property="og:type" content="website">
  <meta property="og:site_name" content="Telaga House">
  <meta property="og:title" content="Paket & Penawaran Menginap — Tarif Demo | Telaga House">
  <meta property="og:description" content="Lihat contoh paket menginap Telaga House lengkap dengan benefit, durasi malam, ketentuan reservasi, dan kebijakan pembatalan demo.">
  <meta property="og:url" content="https://GANTI-DOMAIN-FINAL.com/pages/paket-penawaran.html">
  <meta property="og:image" content="https://GANTI-DOMAIN-FINAL.com/assets/images/01-hero-telaga-estate.webp">
  <meta property="og:locale" content="id_ID">
  <meta property="og:locale:alternate" content="en_US">
```
KODE PENGGANTI:
```html
<meta property="og:type" content="website">
  <meta property="og:site_name" content="GANTI_NAMA_BRAND">
  <meta property="og:title" content="GANTI_DENGAN_JUDUL_UNIK_HALAMAN">
  <meta property="og:description" content="GANTI_DENGAN_DESKRIPSI_SINGKAT_HALAMAN">
  <meta property="og:url" content="https://GANTI-DOMAIN-FINAL.com/pages/paket-penawaran.html">
  <meta property="og:image" content="https://GANTI-DOMAIN-FINAL.com/assets/images/01-hero-telaga-estate.webp">
  <meta property="og:locale" content="id_ID">
  <meta property="og:locale:alternate" content="en_US">
```
Yang boleh diubah: nilai `content` pada `og:site_name`, `og:title`, `og:description`, `og:url`, dan `og:image`. Jangan mengubah nama properti `og:*`. Pastikan URL `og:image` dapat diakses publik (HTTPS).  
Pemeriksaan: uji tautan menggunakan debug preview WhatsApp / Facebook Sharing Debugger setelah domain online.

**F. Twitter / X Card**  
Lokasi file: `pages/paket-penawaran.html`  
Cari dengan Ctrl+F: `name="twitter:card"`  
Posisi: di dalam `<head>`, tepat di bawah blok Open Graph  
KODE SAAT INI:
```html
<meta name="twitter:card" content="summary_large_image">
  <meta name="twitter:title" content="Paket & Penawaran Menginap — Tarif Demo | Telaga House">
  <meta name="twitter:description" content="Lihat contoh paket menginap Telaga House lengkap dengan benefit, durasi malam, ketentuan reservasi, dan kebijakan pembatalan demo.">
  <meta name="twitter:image" content="https://GANTI-DOMAIN-FINAL.com/assets/images/01-hero-telaga-estate.webp">
```
KODE PENGGANTI:
```html
<meta name="twitter:card" content="summary_large_image">
  <meta name="twitter:title" content="GANTI_DENGAN_JUDUL_UNIK_HALAMAN">
  <meta name="twitter:description" content="GANTI_DENGAN_DESKRIPSI_SINGKAT_HALAMAN">
  <meta name="twitter:image" content="https://GANTI-DOMAIN-FINAL.com/assets/images/01-hero-telaga-estate.webp">
```
Yang boleh diubah: `twitter:title`, `twitter:description`, dan `twitter:image`. Pertahankan `summary_large_image` untuk kartu gambar lebar.  
Pemeriksaan: pastikan URL gambar sama dengan gambar publik final dan tidak mengandung `GANTI-DOMAIN-FINAL.com`.

**G. Favicon**  
Lokasi file: `pages/paket-penawaran.html`  
Cari dengan Ctrl+F: `rel="icon"`  
Posisi: di dalam `<head>`  
KODE SAAT INI:
```html
<link rel="icon" type="image/svg+xml" href="../favicon.svg">
```
KODE PENGGANTI:
```html
<link rel="icon" type="image/svg+xml" href="../favicon.svg">
```
Yang boleh diubah: ganti isi file `favicon.svg` di root folder atau sesuaikan `href` dan `type` bila beralih ke `favicon.png` / `favicon.ico`. Jangan menghapus awalan `../` untuk file di dalam `pages/`.  
Pemeriksaan: muat ulang halaman (hard refresh) dan periksa ikon kecil di sebelah judul tab browser.

**H. Heading Utama (`<h1>`)**  
Lokasi file: `pages/paket-penawaran.html`  
Cari dengan Ctrl+F: `<h1 class="display-xl"`  
Posisi: di dalam bagian hero utama `<main>`  
KODE SAAT INI:
```html
<h1 class="display-xl" data-i18n="packages.title">Pilihan Paket Menginap Telaga House (Contoh Tarif Demo)</h1>
```
KODE PENGGANTI:
```html
<h1 class="display-xl" data-i18n="packages.title">GANTI_DENGAN_HEADLINE_UTAMA_HALAMAN</h1>
```
Yang boleh diubah: teks headline di dalam tag `<h1>`. Jangan menghapus atribut `data-i18n="packages.title"` atau `class="display-xl"`; sesuaikan pula pasangan teks ID & EN untuk kunci `packages.title` di `assets/js/translations.js`. Pastikan hanya ada satu `<h1>` per halaman.  
Pemeriksaan: uji ganti bahasa ID → EN → ID di browser dan pastikan headline ikut berubah tanpa merusak tata letak.

**I. Contoh Gambar & Alt Text (`<img>`)**  
Lokasi file: `pages/paket-penawaran.html`  
Cari dengan Ctrl+F: `src="../assets/images/01-hero-telaga-estate.webp"`  
Posisi: di dalam hero/kartu utama halaman  
KODE SAAT INI:
```html
<img src="../assets/images/01-hero-telaga-estate.webp" alt="Panorama kolam infinity Telaga House" data-i18n-alt="gallery.g1" loading="eager">
```
KODE PENGGANTI:
```html
<img src="../assets/images/01-hero-telaga-estate.webp" alt="GANTI_DENGAN_DESKRIPSI_FOTO_AKURAT" data-i18n-alt="gallery.g1" loading="eager">
```
Yang boleh diubah: nilai atribut `alt="..."` (dan `src` bila nama file berubah). Pertahankan `class`, `loading`, dan `data-i18n-alt`. Perbarui juga teks kunci `gallery.g1` di `assets/js/translations.js`.  
Pemeriksaan: pastikan gambar tampil tajam, tidak broken, dan atribut `alt` mendeskripsikan isi foto secara natural.

**J. Structured Data (JSON-LD Schema.org)**  
Status: **TIDAK DIGUNAKAN** pada halaman `pages/paket-penawaran.html` (schema `LodgingBusiness` terpasang di `index.html` dan schema `FAQPage` terpasang di `pages/lokasi-atraksi.html`).


---

### Halaman: 08. Layanan Tambahan (`pages/layanan-tambahan.html`)

**A. Title Tag**  
Lokasi file: `pages/layanan-tambahan.html`  
Cari dengan Ctrl+F: `<title>`  
Posisi: di dalam `<head>`  
KODE SAAT INI:
```html
<title>Layanan Tambahan — Sarapan, Chef & Transfer | Telaga House</title>
```
KODE PENGGANTI:
```html
<title>GANTI_DENGAN_JUDUL_UNIK_HALAMAN | GANTI_NAMA_BRAND</title>
```
Yang boleh diubah: teks di antara `<title>` dan `</title>` (panjang ideal 30–60 karakter). Jangan menghapus tag `<title>` atau mengubah `<meta charset="UTF-8">`. Perhatikan juga nilai `meta.layanan.title` di `assets/js/translations.js` agar saat pengguna mengganti bahasa ID/EN judul tetap sinkron.  
Pemeriksaan: buka halaman di browser, cek judul tab browser, dan pastikan hanya ada satu tag `<title>` di View Page Source.

**B. Meta Description**  
Lokasi file: `pages/layanan-tambahan.html`  
Cari dengan Ctrl+F: `name="description"`  
Posisi: tepat di bawah tag `<title>` di dalam `<head>`  
KODE SAAT INI:
```html
<meta name="description" content="Daftar layanan pendamping menginap di Telaga House: sarapan pagi hangat, private chef, antar-jemput bandara, dan housekeeping harian.">
```
KODE PENGGANTI:
```html
<meta name="description" content="GANTI_DENGAN_DESKRIPSI_UNIK_120_SAMPAI_160_KARAKTER_UNTUK_LAYANAN">
```
Yang boleh diubah: hanya nilai atribut `content="..."`. Jangan menghapus atribut `name="description"`. Perbarui pula `meta.layanan.desc` di `assets/js/translations.js`.  
Pemeriksaan: buka View Page Source, pastikan `name="description"` muncul satu kali dan tidak duplikat dengan halaman lain.

**C. Meta Robots**  
Lokasi file: `pages/layanan-tambahan.html`  
Cari dengan Ctrl+F: `name="robots"`  
Posisi: di dalam `<head>`, di bawah meta description  
KODE SAAT INI:
```html
<meta name="robots" content="index, follow">
```
KODE PENGGANTI:
```html
<meta name="robots" content="index, follow">
```
Yang boleh diubah: pertahankan `index, follow` untuk halaman publik yang siap diindeks mesin pencari. Ubah menjadi `noindex, nofollow` hanya jika halaman sengaja bersifat staging/privat.  
Pemeriksaan: pastikan tidak ada nilai `noindex` yang tertinggal saat website sudah siap tayang publik.

**D. Canonical URL**  
Lokasi file: `pages/layanan-tambahan.html`  
Cari dengan Ctrl+F: `rel="canonical"`  
Posisi: di dalam `<head>`  
KODE SAAT INI:
```html
<link rel="canonical" href="https://GANTI-DOMAIN-FINAL.com/pages/layanan-tambahan.html">
```
KODE PENGGANTI:
```html
<link rel="canonical" href="https://GANTI-DOMAIN-FINAL.com/pages/layanan-tambahan.html">
```
Yang boleh diubah: ganti `https://GANTI-DOMAIN-FINAL.com/` dengan domain HTTPS final Anda. Jangan mengarahkan canonical halaman ini ke halaman lain kecuali sengaja membuat duplikat.  
Pemeriksaan: buka View Page Source dan pastikan URL canonical mengarah persis ke alamat aktif halaman ini dengan protokol `https://`.

**E. Open Graph (Pratinjau Sosial WhatsApp / Facebook / LinkedIn)**  
Lokasi file: `pages/layanan-tambahan.html`  
Cari dengan Ctrl+F: `property="og:type"`  
Posisi: di dalam `<head>`, di bawah tag canonical  
KODE SAAT INI:
```html
<meta property="og:type" content="website">
  <meta property="og:site_name" content="Telaga House">
  <meta property="og:title" content="Layanan Tambahan — Sarapan, Chef & Transfer | Telaga House">
  <meta property="og:description" content="Daftar layanan pendamping menginap di Telaga House: sarapan pagi hangat, private chef, antar-jemput bandara, dan housekeeping harian.">
  <meta property="og:url" content="https://GANTI-DOMAIN-FINAL.com/pages/layanan-tambahan.html">
  <meta property="og:image" content="https://GANTI-DOMAIN-FINAL.com/assets/images/01-hero-telaga-estate.webp">
  <meta property="og:locale" content="id_ID">
  <meta property="og:locale:alternate" content="en_US">
```
KODE PENGGANTI:
```html
<meta property="og:type" content="website">
  <meta property="og:site_name" content="GANTI_NAMA_BRAND">
  <meta property="og:title" content="GANTI_DENGAN_JUDUL_UNIK_HALAMAN">
  <meta property="og:description" content="GANTI_DENGAN_DESKRIPSI_SINGKAT_HALAMAN">
  <meta property="og:url" content="https://GANTI-DOMAIN-FINAL.com/pages/layanan-tambahan.html">
  <meta property="og:image" content="https://GANTI-DOMAIN-FINAL.com/assets/images/01-hero-telaga-estate.webp">
  <meta property="og:locale" content="id_ID">
  <meta property="og:locale:alternate" content="en_US">
```
Yang boleh diubah: nilai `content` pada `og:site_name`, `og:title`, `og:description`, `og:url`, dan `og:image`. Jangan mengubah nama properti `og:*`. Pastikan URL `og:image` dapat diakses publik (HTTPS).  
Pemeriksaan: uji tautan menggunakan debug preview WhatsApp / Facebook Sharing Debugger setelah domain online.

**F. Twitter / X Card**  
Lokasi file: `pages/layanan-tambahan.html`  
Cari dengan Ctrl+F: `name="twitter:card"`  
Posisi: di dalam `<head>`, tepat di bawah blok Open Graph  
KODE SAAT INI:
```html
<meta name="twitter:card" content="summary_large_image">
  <meta name="twitter:title" content="Layanan Tambahan — Sarapan, Chef & Transfer | Telaga House">
  <meta name="twitter:description" content="Daftar layanan pendamping menginap di Telaga House: sarapan pagi hangat, private chef, antar-jemput bandara, dan housekeeping harian.">
  <meta name="twitter:image" content="https://GANTI-DOMAIN-FINAL.com/assets/images/01-hero-telaga-estate.webp">
```
KODE PENGGANTI:
```html
<meta name="twitter:card" content="summary_large_image">
  <meta name="twitter:title" content="GANTI_DENGAN_JUDUL_UNIK_HALAMAN">
  <meta name="twitter:description" content="GANTI_DENGAN_DESKRIPSI_SINGKAT_HALAMAN">
  <meta name="twitter:image" content="https://GANTI-DOMAIN-FINAL.com/assets/images/01-hero-telaga-estate.webp">
```
Yang boleh diubah: `twitter:title`, `twitter:description`, dan `twitter:image`. Pertahankan `summary_large_image` untuk kartu gambar lebar.  
Pemeriksaan: pastikan URL gambar sama dengan gambar publik final dan tidak mengandung `GANTI-DOMAIN-FINAL.com`.

**G. Favicon**  
Lokasi file: `pages/layanan-tambahan.html`  
Cari dengan Ctrl+F: `rel="icon"`  
Posisi: di dalam `<head>`  
KODE SAAT INI:
```html
<link rel="icon" type="image/svg+xml" href="../favicon.svg">
```
KODE PENGGANTI:
```html
<link rel="icon" type="image/svg+xml" href="../favicon.svg">
```
Yang boleh diubah: ganti isi file `favicon.svg` di root folder atau sesuaikan `href` dan `type` bila beralih ke `favicon.png` / `favicon.ico`. Jangan menghapus awalan `../` untuk file di dalam `pages/`.  
Pemeriksaan: muat ulang halaman (hard refresh) dan periksa ikon kecil di sebelah judul tab browser.

**H. Heading Utama (`<h1>`)**  
Lokasi file: `pages/layanan-tambahan.html`  
Cari dengan Ctrl+F: `<h1 class="display-xl"`  
Posisi: di dalam bagian hero utama `<main>`  
KODE SAAT INI:
```html
<h1 class="display-xl" data-i18n="addons.title">Layanan Pendamping untuk Pengalaman Lebih Praktis</h1>
```
KODE PENGGANTI:
```html
<h1 class="display-xl" data-i18n="addons.title">GANTI_DENGAN_HEADLINE_UTAMA_HALAMAN</h1>
```
Yang boleh diubah: teks headline di dalam tag `<h1>`. Jangan menghapus atribut `data-i18n="addons.title"` atau `class="display-xl"`; sesuaikan pula pasangan teks ID & EN untuk kunci `addons.title` di `assets/js/translations.js`. Pastikan hanya ada satu `<h1>` per halaman.  
Pemeriksaan: uji ganti bahasa ID → EN → ID di browser dan pastikan headline ikut berubah tanpa merusak tata letak.

**I. Contoh Gambar & Alt Text (`<img>`)**  
Lokasi file: `pages/layanan-tambahan.html`  
Cari dengan Ctrl+F: `src="../assets/images/10-dapur-chef-ruang-makan.webp"`  
Posisi: di dalam hero/kartu utama halaman  
KODE SAAT INI:
```html
<img src="../assets/images/10-dapur-chef-ruang-makan.webp" alt="Dapur chef dan area makan Telaga House" data-i18n-alt="gallery.g10" loading="eager">
```
KODE PENGGANTI:
```html
<img src="../assets/images/10-dapur-chef-ruang-makan.webp" alt="GANTI_DENGAN_DESKRIPSI_FOTO_AKURAT" data-i18n-alt="gallery.g10" loading="eager">
```
Yang boleh diubah: nilai atribut `alt="..."` (dan `src` bila nama file berubah). Pertahankan `class`, `loading`, dan `data-i18n-alt`. Perbarui juga teks kunci `gallery.g10` di `assets/js/translations.js`.  
Pemeriksaan: pastikan gambar tampil tajam, tidak broken, dan atribut `alt` mendeskripsikan isi foto secara natural.

**J. Structured Data (JSON-LD Schema.org)**  
Status: **TIDAK DIGUNAKAN** pada halaman `pages/layanan-tambahan.html` (schema `LodgingBusiness` terpasang di `index.html` dan schema `FAQPage` terpasang di `pages/lokasi-atraksi.html`).


---

### Halaman: 09. Galeri Villa (`pages/galeri.html`)

**A. Title Tag**  
Lokasi file: `pages/galeri.html`  
Cari dengan Ctrl+F: `<title>`  
Posisi: di dalam `<head>`  
KODE SAAT INI:
```html
<title>Galeri Villa — 14 Foto Interior, Kolam & Taman | Telaga House</title>
```
KODE PENGGANTI:
```html
<title>GANTI_DENGAN_JUDUL_UNIK_HALAMAN | GANTI_NAMA_BRAND</title>
```
Yang boleh diubah: teks di antara `<title>` dan `</title>` (panjang ideal 30–60 karakter). Jangan menghapus tag `<title>` atau mengubah `<meta charset="UTF-8">`. Perhatikan juga nilai `meta.galeri.title` di `assets/js/translations.js` agar saat pengguna mengganti bahasa ID/EN judul tetap sinkron.  
Pemeriksaan: buka halaman di browser, cek judul tab browser, dan pastikan hanya ada satu tag `<title>` di View Page Source.

**B. Meta Description**  
Lokasi file: `pages/galeri.html`  
Cari dengan Ctrl+F: `name="description"`  
Posisi: tepat di bawah tag `<title>` di dalam `<head>`  
KODE SAAT INI:
```html
<meta name="description" content="Galeri visual interaktif 14 foto Telaga House menampilkan eksterior, kamar tidur, kamar mandi batu alam, kolam infinity, dan dapur.">
```
KODE PENGGANTI:
```html
<meta name="description" content="GANTI_DENGAN_DESKRIPSI_UNIK_120_SAMPAI_160_KARAKTER_UNTUK_GALERI">
```
Yang boleh diubah: hanya nilai atribut `content="..."`. Jangan menghapus atribut `name="description"`. Perbarui pula `meta.galeri.desc` di `assets/js/translations.js`.  
Pemeriksaan: buka View Page Source, pastikan `name="description"` muncul satu kali dan tidak duplikat dengan halaman lain.

**C. Meta Robots**  
Lokasi file: `pages/galeri.html`  
Cari dengan Ctrl+F: `name="robots"`  
Posisi: di dalam `<head>`, di bawah meta description  
KODE SAAT INI:
```html
<meta name="robots" content="index, follow">
```
KODE PENGGANTI:
```html
<meta name="robots" content="index, follow">
```
Yang boleh diubah: pertahankan `index, follow` untuk halaman publik yang siap diindeks mesin pencari. Ubah menjadi `noindex, nofollow` hanya jika halaman sengaja bersifat staging/privat.  
Pemeriksaan: pastikan tidak ada nilai `noindex` yang tertinggal saat website sudah siap tayang publik.

**D. Canonical URL**  
Lokasi file: `pages/galeri.html`  
Cari dengan Ctrl+F: `rel="canonical"`  
Posisi: di dalam `<head>`  
KODE SAAT INI:
```html
<link rel="canonical" href="https://GANTI-DOMAIN-FINAL.com/pages/galeri.html">
```
KODE PENGGANTI:
```html
<link rel="canonical" href="https://GANTI-DOMAIN-FINAL.com/pages/galeri.html">
```
Yang boleh diubah: ganti `https://GANTI-DOMAIN-FINAL.com/` dengan domain HTTPS final Anda. Jangan mengarahkan canonical halaman ini ke halaman lain kecuali sengaja membuat duplikat.  
Pemeriksaan: buka View Page Source dan pastikan URL canonical mengarah persis ke alamat aktif halaman ini dengan protokol `https://`.

**E. Open Graph (Pratinjau Sosial WhatsApp / Facebook / LinkedIn)**  
Lokasi file: `pages/galeri.html`  
Cari dengan Ctrl+F: `property="og:type"`  
Posisi: di dalam `<head>`, di bawah tag canonical  
KODE SAAT INI:
```html
<meta property="og:type" content="website">
  <meta property="og:site_name" content="Telaga House">
  <meta property="og:title" content="Galeri Villa — 14 Foto Interior, Kolam & Taman | Telaga House">
  <meta property="og:description" content="Galeri visual interaktif 14 foto Telaga House menampilkan eksterior, kamar tidur, kamar mandi batu alam, kolam infinity, dan dapur.">
  <meta property="og:url" content="https://GANTI-DOMAIN-FINAL.com/pages/galeri.html">
  <meta property="og:image" content="https://GANTI-DOMAIN-FINAL.com/assets/images/01-hero-telaga-estate.webp">
  <meta property="og:locale" content="id_ID">
  <meta property="og:locale:alternate" content="en_US">
```
KODE PENGGANTI:
```html
<meta property="og:type" content="website">
  <meta property="og:site_name" content="GANTI_NAMA_BRAND">
  <meta property="og:title" content="GANTI_DENGAN_JUDUL_UNIK_HALAMAN">
  <meta property="og:description" content="GANTI_DENGAN_DESKRIPSI_SINGKAT_HALAMAN">
  <meta property="og:url" content="https://GANTI-DOMAIN-FINAL.com/pages/galeri.html">
  <meta property="og:image" content="https://GANTI-DOMAIN-FINAL.com/assets/images/01-hero-telaga-estate.webp">
  <meta property="og:locale" content="id_ID">
  <meta property="og:locale:alternate" content="en_US">
```
Yang boleh diubah: nilai `content` pada `og:site_name`, `og:title`, `og:description`, `og:url`, dan `og:image`. Jangan mengubah nama properti `og:*`. Pastikan URL `og:image` dapat diakses publik (HTTPS).  
Pemeriksaan: uji tautan menggunakan debug preview WhatsApp / Facebook Sharing Debugger setelah domain online.

**F. Twitter / X Card**  
Lokasi file: `pages/galeri.html`  
Cari dengan Ctrl+F: `name="twitter:card"`  
Posisi: di dalam `<head>`, tepat di bawah blok Open Graph  
KODE SAAT INI:
```html
<meta name="twitter:card" content="summary_large_image">
  <meta name="twitter:title" content="Galeri Villa — 14 Foto Interior, Kolam & Taman | Telaga House">
  <meta name="twitter:description" content="Galeri visual interaktif 14 foto Telaga House menampilkan eksterior, kamar tidur, kamar mandi batu alam, kolam infinity, dan dapur.">
  <meta name="twitter:image" content="https://GANTI-DOMAIN-FINAL.com/assets/images/01-hero-telaga-estate.webp">
```
KODE PENGGANTI:
```html
<meta name="twitter:card" content="summary_large_image">
  <meta name="twitter:title" content="GANTI_DENGAN_JUDUL_UNIK_HALAMAN">
  <meta name="twitter:description" content="GANTI_DENGAN_DESKRIPSI_SINGKAT_HALAMAN">
  <meta name="twitter:image" content="https://GANTI-DOMAIN-FINAL.com/assets/images/01-hero-telaga-estate.webp">
```
Yang boleh diubah: `twitter:title`, `twitter:description`, dan `twitter:image`. Pertahankan `summary_large_image` untuk kartu gambar lebar.  
Pemeriksaan: pastikan URL gambar sama dengan gambar publik final dan tidak mengandung `GANTI-DOMAIN-FINAL.com`.

**G. Favicon**  
Lokasi file: `pages/galeri.html`  
Cari dengan Ctrl+F: `rel="icon"`  
Posisi: di dalam `<head>`  
KODE SAAT INI:
```html
<link rel="icon" type="image/svg+xml" href="../favicon.svg">
```
KODE PENGGANTI:
```html
<link rel="icon" type="image/svg+xml" href="../favicon.svg">
```
Yang boleh diubah: ganti isi file `favicon.svg` di root folder atau sesuaikan `href` dan `type` bila beralih ke `favicon.png` / `favicon.ico`. Jangan menghapus awalan `../` untuk file di dalam `pages/`.  
Pemeriksaan: muat ulang halaman (hard refresh) dan periksa ikon kecil di sebelah judul tab browser.

**H. Heading Utama (`<h1>`)**  
Lokasi file: `pages/galeri.html`  
Cari dengan Ctrl+F: `<h1 class="display-xl"`  
Posisi: di dalam bagian hero utama `<main>`  
KODE SAAT INI:
```html
<h1 class="display-xl" data-i18n="gallery.title">14 Dokumentasi Visual Ruang, Kolam & Lanskap</h1>
```
KODE PENGGANTI:
```html
<h1 class="display-xl" data-i18n="gallery.title">GANTI_DENGAN_HEADLINE_UTAMA_HALAMAN</h1>
```
Yang boleh diubah: teks headline di dalam tag `<h1>`. Jangan menghapus atribut `data-i18n="gallery.title"` atau `class="display-xl"`; sesuaikan pula pasangan teks ID & EN untuk kunci `gallery.title` di `assets/js/translations.js`. Pastikan hanya ada satu `<h1>` per halaman.  
Pemeriksaan: uji ganti bahasa ID → EN → ID di browser dan pastikan headline ikut berubah tanpa merusak tata letak.

**I. Contoh Gambar & Alt Text (`<img>`)**  
Lokasi file: `pages/galeri.html`  
Cari dengan Ctrl+F: `src="../assets/images/02-kolam-infinity-tepi-hutan.webp"`  
Posisi: di dalam hero/kartu utama halaman  
KODE SAAT INI:
```html
<img src="../assets/images/02-kolam-infinity-tepi-hutan.webp" alt="Kolam infinity Telaga House menghadap hutan" data-i18n-alt="gallery.g2" loading="eager">
```
KODE PENGGANTI:
```html
<img src="../assets/images/02-kolam-infinity-tepi-hutan.webp" alt="GANTI_DENGAN_DESKRIPSI_FOTO_AKURAT" data-i18n-alt="gallery.g2" loading="eager">
```
Yang boleh diubah: nilai atribut `alt="..."` (dan `src` bila nama file berubah). Pertahankan `class`, `loading`, dan `data-i18n-alt`. Perbarui juga teks kunci `gallery.g2` di `assets/js/translations.js`.  
Pemeriksaan: pastikan gambar tampil tajam, tidak broken, dan atribut `alt` mendeskripsikan isi foto secara natural.

**J. Structured Data (JSON-LD Schema.org)**  
Status: **TIDAK DIGUNAKAN** pada halaman `pages/galeri.html` (schema `LodgingBusiness` terpasang di `index.html` dan schema `FAQPage` terpasang di `pages/lokasi-atraksi.html`).


---

### Halaman: 10. Lokasi & Atraksi Sekitar (`pages/lokasi-atraksi.html`)

**A. Title Tag**  
Lokasi file: `pages/lokasi-atraksi.html`  
Cari dengan Ctrl+F: `<title>`  
Posisi: di dalam `<head>`  
KODE SAAT INI:
```html
<title>Lokasi & Atraksi Sekitar — Peta & Kontak | Telaga House</title>
```
KODE PENGGANTI:
```html
<title>GANTI_DENGAN_JUDUL_UNIK_HALAMAN | GANTI_NAMA_BRAND</title>
```
Yang boleh diubah: teks di antara `<title>` dan `</title>` (panjang ideal 30–60 karakter). Jangan menghapus tag `<title>` atau mengubah `<meta charset="UTF-8">`. Perhatikan juga nilai `meta.lokasi.title` di `assets/js/translations.js` agar saat pengguna mengganti bahasa ID/EN judul tetap sinkron.  
Pemeriksaan: buka halaman di browser, cek judul tab browser, dan pastikan hanya ada satu tag `<title>` di View Page Source.

**B. Meta Description**  
Lokasi file: `pages/lokasi-atraksi.html`  
Cari dengan Ctrl+F: `name="description"`  
Posisi: tepat di bawah tag `<title>` di dalam `<head>`  
KODE SAAT INI:
```html
<meta name="description" content="Akses lokasi demo Telaga House di kawasan perbukitan Ubud, peta Google Maps, jarak atraksi sekitar, FAQ, dan formulir pertanyaan.">
```
KODE PENGGANTI:
```html
<meta name="description" content="GANTI_DENGAN_DESKRIPSI_UNIK_120_SAMPAI_160_KARAKTER_UNTUK_LOKASI">
```
Yang boleh diubah: hanya nilai atribut `content="..."`. Jangan menghapus atribut `name="description"`. Perbarui pula `meta.lokasi.desc` di `assets/js/translations.js`.  
Pemeriksaan: buka View Page Source, pastikan `name="description"` muncul satu kali dan tidak duplikat dengan halaman lain.

**C. Meta Robots**  
Lokasi file: `pages/lokasi-atraksi.html`  
Cari dengan Ctrl+F: `name="robots"`  
Posisi: di dalam `<head>`, di bawah meta description  
KODE SAAT INI:
```html
<meta name="robots" content="index, follow">
```
KODE PENGGANTI:
```html
<meta name="robots" content="index, follow">
```
Yang boleh diubah: pertahankan `index, follow` untuk halaman publik yang siap diindeks mesin pencari. Ubah menjadi `noindex, nofollow` hanya jika halaman sengaja bersifat staging/privat.  
Pemeriksaan: pastikan tidak ada nilai `noindex` yang tertinggal saat website sudah siap tayang publik.

**D. Canonical URL**  
Lokasi file: `pages/lokasi-atraksi.html`  
Cari dengan Ctrl+F: `rel="canonical"`  
Posisi: di dalam `<head>`  
KODE SAAT INI:
```html
<link rel="canonical" href="https://GANTI-DOMAIN-FINAL.com/pages/lokasi-atraksi.html">
```
KODE PENGGANTI:
```html
<link rel="canonical" href="https://GANTI-DOMAIN-FINAL.com/pages/lokasi-atraksi.html">
```
Yang boleh diubah: ganti `https://GANTI-DOMAIN-FINAL.com/` dengan domain HTTPS final Anda. Jangan mengarahkan canonical halaman ini ke halaman lain kecuali sengaja membuat duplikat.  
Pemeriksaan: buka View Page Source dan pastikan URL canonical mengarah persis ke alamat aktif halaman ini dengan protokol `https://`.

**E. Open Graph (Pratinjau Sosial WhatsApp / Facebook / LinkedIn)**  
Lokasi file: `pages/lokasi-atraksi.html`  
Cari dengan Ctrl+F: `property="og:type"`  
Posisi: di dalam `<head>`, di bawah tag canonical  
KODE SAAT INI:
```html
<meta property="og:type" content="website">
  <meta property="og:site_name" content="Telaga House">
  <meta property="og:title" content="Lokasi & Atraksi Sekitar — Peta & Kontak | Telaga House">
  <meta property="og:description" content="Akses lokasi demo Telaga House di kawasan perbukitan Ubud, peta Google Maps, jarak atraksi sekitar, FAQ, dan formulir pertanyaan.">
  <meta property="og:url" content="https://GANTI-DOMAIN-FINAL.com/pages/lokasi-atraksi.html">
  <meta property="og:image" content="https://GANTI-DOMAIN-FINAL.com/assets/images/01-hero-telaga-estate.webp">
  <meta property="og:locale" content="id_ID">
  <meta property="og:locale:alternate" content="en_US">
```
KODE PENGGANTI:
```html
<meta property="og:type" content="website">
  <meta property="og:site_name" content="GANTI_NAMA_BRAND">
  <meta property="og:title" content="GANTI_DENGAN_JUDUL_UNIK_HALAMAN">
  <meta property="og:description" content="GANTI_DENGAN_DESKRIPSI_SINGKAT_HALAMAN">
  <meta property="og:url" content="https://GANTI-DOMAIN-FINAL.com/pages/lokasi-atraksi.html">
  <meta property="og:image" content="https://GANTI-DOMAIN-FINAL.com/assets/images/01-hero-telaga-estate.webp">
  <meta property="og:locale" content="id_ID">
  <meta property="og:locale:alternate" content="en_US">
```
Yang boleh diubah: nilai `content` pada `og:site_name`, `og:title`, `og:description`, `og:url`, dan `og:image`. Jangan mengubah nama properti `og:*`. Pastikan URL `og:image` dapat diakses publik (HTTPS).  
Pemeriksaan: uji tautan menggunakan debug preview WhatsApp / Facebook Sharing Debugger setelah domain online.

**F. Twitter / X Card**  
Lokasi file: `pages/lokasi-atraksi.html`  
Cari dengan Ctrl+F: `name="twitter:card"`  
Posisi: di dalam `<head>`, tepat di bawah blok Open Graph  
KODE SAAT INI:
```html
<meta name="twitter:card" content="summary_large_image">
  <meta name="twitter:title" content="Lokasi & Atraksi Sekitar — Peta & Kontak | Telaga House">
  <meta name="twitter:description" content="Akses lokasi demo Telaga House di kawasan perbukitan Ubud, peta Google Maps, jarak atraksi sekitar, FAQ, dan formulir pertanyaan.">
  <meta name="twitter:image" content="https://GANTI-DOMAIN-FINAL.com/assets/images/01-hero-telaga-estate.webp">
```
KODE PENGGANTI:
```html
<meta name="twitter:card" content="summary_large_image">
  <meta name="twitter:title" content="GANTI_DENGAN_JUDUL_UNIK_HALAMAN">
  <meta name="twitter:description" content="GANTI_DENGAN_DESKRIPSI_SINGKAT_HALAMAN">
  <meta name="twitter:image" content="https://GANTI-DOMAIN-FINAL.com/assets/images/01-hero-telaga-estate.webp">
```
Yang boleh diubah: `twitter:title`, `twitter:description`, dan `twitter:image`. Pertahankan `summary_large_image` untuk kartu gambar lebar.  
Pemeriksaan: pastikan URL gambar sama dengan gambar publik final dan tidak mengandung `GANTI-DOMAIN-FINAL.com`.

**G. Favicon**  
Lokasi file: `pages/lokasi-atraksi.html`  
Cari dengan Ctrl+F: `rel="icon"`  
Posisi: di dalam `<head>`  
KODE SAAT INI:
```html
<link rel="icon" type="image/svg+xml" href="../favicon.svg">
```
KODE PENGGANTI:
```html
<link rel="icon" type="image/svg+xml" href="../favicon.svg">
```
Yang boleh diubah: ganti isi file `favicon.svg` di root folder atau sesuaikan `href` dan `type` bila beralih ke `favicon.png` / `favicon.ico`. Jangan menghapus awalan `../` untuk file di dalam `pages/`.  
Pemeriksaan: muat ulang halaman (hard refresh) dan periksa ikon kecil di sebelah judul tab browser.

**H. Heading Utama (`<h1>`)**  
Lokasi file: `pages/lokasi-atraksi.html`  
Cari dengan Ctrl+F: `<h1 class="display-xl"`  
Posisi: di dalam bagian hero utama `<main>`  
KODE SAAT INI:
```html
<h1 class="display-xl" data-i18n="location.title">Tenang di Perbukitan, Tetap Dekat ke Pusat Seni Ubud</h1>
```
KODE PENGGANTI:
```html
<h1 class="display-xl" data-i18n="location.title">GANTI_DENGAN_HEADLINE_UTAMA_HALAMAN</h1>
```
Yang boleh diubah: teks headline di dalam tag `<h1>`. Jangan menghapus atribut `data-i18n="location.title"` atau `class="display-xl"`; sesuaikan pula pasangan teks ID & EN untuk kunci `location.title` di `assets/js/translations.js`. Pastikan hanya ada satu `<h1>` per halaman.  
Pemeriksaan: uji ganti bahasa ID → EN → ID di browser dan pastikan headline ikut berubah tanpa merusak tata letak.

**I. Contoh Gambar & Alt Text (`<img>`)**  
Lokasi file: `pages/lokasi-atraksi.html`  
Cari dengan Ctrl+F: `src="../assets/images/07-bukaan-taman-kamar.webp"`  
Posisi: di dalam hero/kartu utama halaman  
KODE SAAT INI:
```html
<img src="../assets/images/07-bukaan-taman-kamar.webp" alt="Pintu baja terbuka menghadap taman hijau Telaga House" data-i18n-alt="gallery.g7" loading="eager">
```
KODE PENGGANTI:
```html
<img src="../assets/images/07-bukaan-taman-kamar.webp" alt="GANTI_DENGAN_DESKRIPSI_FOTO_AKURAT" data-i18n-alt="gallery.g7" loading="eager">
```
Yang boleh diubah: nilai atribut `alt="..."` (dan `src` bila nama file berubah). Pertahankan `class`, `loading`, dan `data-i18n-alt`. Perbarui juga teks kunci `gallery.g7` di `assets/js/translations.js`.  
Pemeriksaan: pastikan gambar tampil tajam, tidak broken, dan atribut `alt` mendeskripsikan isi foto secara natural.

**J. Structured Data (JSON-LD Schema.org)**  
Lokasi file: `pages/lokasi-atraksi.html`  
Cari dengan Ctrl+F: `application/ld+json`  
Posisi: bagian bawah di dalam `<head>`  
KODE SAAT INI:
```html
<script type="application/ld+json">
  {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    "mainEntity": [
      {
        "@type": "Question",
        "name": "Jam berapa waktu check-in dan check-out?",
        "acceptedAnswer": {
          "@type": "Answer",
          "text": "Standar check-in adalah pukul 15.00 WITA dan check-out pukul 12.00 WITA. Permintaan lebih awal menyesuaikan kesiapan kamar."
        }
      },
      {
        "@type": "Question",
        "name": "Apakah seluruh kolam renang bersifat privat?",
        "acceptedAnswer": {
          "@type": "Answer",
          "text": "Ya, setiap unit memiliki akses kolam atau bak rendam privat tanpa digunakan bersama tamu luar."
        }
      },
      {
        "@type": "Question",
        "name": "Apakah tersedia parkir mobil di lokasi?",
        "acceptedAnswer": {
          "@type": "Answer",
          "text": "Tersedia area parkir privat tertutup untuk hingga dua kendaraan roda empat."
        }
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
    "@type": "FAQPage",
    "mainEntity": [
      {
        "@type": "Question",
        "name": "GANTI_PERTANYAAN_FAQ_1",
        "acceptedAnswer": { "@type": "Answer", "text": "GANTI_JAWABAN_FAQ_1_YANG_SAMA_DENGAN_HALAMAN" }
      }
    ]
  }
  </script>
```
Yang boleh diubah: hanya isi nilai string di dalam tanda kutip agar sesuai fakta bisnis nyata. Jangan menghapus tanda koma, kurung kurawal, atau menambahkan rating/ulasan palsu.  
Pemeriksaan: validasi potongan JSON-LD dengan Google Rich Results Test atau Schema Markup Validator setelah online.



---

## 8. File Technical SEO (`sitemap.xml` & `robots.txt`)

**A. `sitemap.xml`**  
Status: WAJIB DIGANTI  
Cari dengan Ctrl+F: `GANTI-DOMAIN-FINAL.com`  
Ganti seluruh kemunculan `https://GANTI-DOMAIN-FINAL.com` dengan domain HTTPS final Anda, lalu sesuaikan tanggal `<lastmod>`.

**B. `robots.txt`**  
Status: WAJIB DIGANTI  
KODE SAAT INI:
```text
User-agent: *
Allow: /

Sitemap: https://GANTI-DOMAIN-FINAL.com/sitemap.xml
```
Ganti `GANTI-DOMAIN-FINAL.com` dengan domain final Anda.

---

## 9. Ringkasan Batas & Hal yang Memerlukan Pihak Ketiga

- **Formulir Pertanyaan (`pages/lokasi-atraksi.html`)**: Saat ini **frontend-only** (validasi + ringkasan instan + tombol lanjut ke WhatsApp). Tidak mengirim email otomatis atau menyimpan ke database. Untuk penyimpanan database/email otomatis diperlukan layanan pihak ketiga (Formspree, backend server, atau API).
- **Booking Engine & Payment Gateway**: TIDAK TERMASUK pada paket Signature Web Proficient.
- **Domain & Hosting**: Wajib mengganti seluruh URL `GANTI-DOMAIN-FINAL.com` setelah domain final aktif dan mengaktifkan HTTPS/SSL.
- **Google Search Console**: Setelah website online, pemilik wajib memverifikasi properti domain secara manual dan mengirim `sitemap.xml`.
