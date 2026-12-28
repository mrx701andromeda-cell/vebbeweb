# README PANDUAN PENGGANTIAN WEBSITE — Lipat Rapi (D107)

Panduan ini menjelaskan seluruh bagian website **Lipat Rapi** yang wajib diganti, opsional, sudah dikonfigurasi, atau membutuhkan layanan pihak ketiga sebelum dipublikasikan untuk pelanggan sebenarnya. Seluruh path file dan potongan kode HTML di bawah disalin langsung dari file final di dalam ZIP ini.

## A. Ringkasan Status Penggantian

| Item / Bagian | Status | Data yang Harus Disiapkan | Lokasi File Aktual | Cara Mengganti | Cara Memeriksa |
| --- | --- | --- | --- | --- | --- |
| Nama brand, tagline & identitas demo | **WAJIB DIGANTI** | Nama bisnis resmi & deskripsi singkat | `index.html`, `pages/*.html`, `assets/js/translations.js` | Cari `Lipat Rapi` dengan `Ctrl+F`, ganti teks & kunci terjemahan ID/EN | Pastikan tidak ada nama demo tersisa di judul, header, konten, maupun footer |
| Favicon & monogram SVG | **OPSIONAL** | Logo SVG persegi bisnis asli | `favicon.svg` & `<svg viewBox="0 0 64 64">` di header tiap HTML | Timpa `favicon.svg` dan perbarui SVG di `.brand-mark` | Cek ikon tab browser & sudut kiri atas header |
| Warna & tipografi D107 | **OPSIONAL** | Kode warna hex brand pelanggan | `assets/css/style.css` (`:root`) | Ubah variabel `--navy`, `--accent-pale`, `--accent-action`, `--silver-canvas` | Cek kontras teks minimal AA pada desktop & HP |
| Seluruh konten teks ID & EN | **WAJIB DIGANTI** | Copy resmi Indonesia & Inggris | `assets/js/translations.js` & teks fallback di `index.html`, `pages/*.html` | Edit setiap nilai di cabang `id` dan `en` secara berpasangan | Uji tombol `ID` dan `EN` di seluruh 12 halaman |
| 18 foto WebP fasilitas & layanan | **WAJIB DIGANTI / OPSIONAL** | Maksimal 18 foto bisnis asli berlisensi | `assets/images/01-hero-atelier.webp` s.d. `18-tas-garment-tote.webp` | Timpa file dengan nama sama (disarankan format WebP) & sesuaikan `alt` | Buka `pages/galeri-fasilitas.html` dan cek semua 18 foto tampil tajam |
| Nomor WhatsApp & pesan awal | **WAJIB DIGANTI** | Nomor aktif format `628...` | Semua 12 HTML (`6281200001070`) & `assets/js/translations.js` (`wa.message`) | Ganti semua `6281200001070` dan `data-wa-phone` | Klik tombol WhatsApp floating, CTA, dan footer |
| Alamat, email, jam buka & media sosial | **WAJIB DIGANTI** | Alamat asli, email, jam buka, URL IG/FB/TT | Footer semua 12 HTML, `pages/pickup-delivery.html`, `assets/js/translations.js` | Ganti `(Contoh)`, `halo@lipatrapi-demo.example`, dan tautan sosmed | Periksa setiap link kontak dan footer |
| Embed Google Maps | **WAJIB DIGANTI** | URL embed Google Maps lokasi asli | `pages/pickup-delivery.html` (`<iframe class="map-frame">`) | Ganti atribut `src` dengan URL Embed Map milik klien | Buka halaman Pickup & Delivery dan pastikan pin lokasi tepat |
| Data layanan, harga, paket, promo & testimoni | **WAJIB DIGANTI** | Daftar tarif resmi, zona kurir, voucher, testimoni asli | `pages/layanan.html`, `pages/daftar-harga.html`, `pages/paket-langganan.html`, `pages/promo.html`, `pages/testimoni.html`, `assets/js/translations.js` | Perbarui nilai di HTML tabel/kalkulator (`value=...`) dan kamus ID/EN | Uji filter layanan, tab harga, kalkulator biaya, dan salin voucher |
| Domain final SEO (`canonical`, `OG`, `sitemap`, `robots`) | **WAJIB DIGANTI** | Domain final HTTPS (tanpa `/` akhir) | Semua 12 HTML, `sitemap.xml`, `robots.txt` | Ganti `https://lipatrapi-demo.example` dengan domain resmi | Periksa *View Source*, `sitemap.xml`, dan `robots.txt` |
| Formulir permintaan penjemputan | **MEMBUTUHKAN AKUN / BACKEND** | Endpoint form / email / WhatsApp API | `pages/pickup-delivery.html` & `assets/js/main.js` (`initPickupForm`) | Saat ini hanya frontend demo (BELUM AKTIF menyimpan data); hubungkan ke endpoint eksternal jika diperlukan | Uji validasi kosong dan submit lengkap |
| Google Analytics / GTM / Meta Pixel | **TIDAK DIGUNAKAN** | Measurement ID (bila ingin dipasang) | Tidak ada pada website ini | Tambahkan snippet resmi di `<head>` jika disepakati | Cek Realtime report setelah terpasang |
| Database, CMS, Login, Payment Gateway | **TIDAK DIGUNAKAN** | Sistem backend di luar paket | Tidak ada pada website ini | Membutuhkan pekerjaan tambahan terpisah | Tidak berlaku |

## B. Daftar 18 Foto Aktual & Rekomendasi Penggantian

| No | File di `assets/images/` | Ukuran Rekomendasi | Dipakai Pada |
| --- | --- | --- | --- |
| 01 | `assets/images/01-hero-atelier.webp` | 1376×768 (16:9) | Beranda (Hero & `og:image`), Galeri #1 |
| 02 | `assets/images/02-kemeja-gantung.webp` | 800×600 (4:3) | Beranda, Layanan, Galeri #2 |
| 03 | `assets/images/03-inspeksi-kualitas.webp` | 700×840 (5:6) | Tentang (Hero & Tim), Galeri #3 |
| 04 | `assets/images/04-rak-handuk-studio.webp` | 800×585 (4:3) | Tentang, Layanan, Paket Langganan, Galeri #4 |
| 05 | `assets/images/05-tumpukan-linen.webp` | 1200×896 (4:3) | Beranda, Layanan (Hero), Testimoni, Galeri #5 |
| 06 | `assets/images/06-lipatan-kemeja-biru.webp` | 800×730 (11:10) | Beranda (Overlap), Detail Perawatan, Promo, Galeri #6 |
| 07 | `assets/images/07-linen-navy-eucalyptus.webp` | 800×667 (6:5) | Beranda (Promo), Layanan, Promo (Hero), Galeri #7 |
| 08 | `assets/images/08-linen-putih-murni.webp` | 800×695 (4:3) | Layanan, Detail Perawatan, Galeri #8 |
| 09 | `assets/images/09-setrika-uap-atelier.webp` | 1200×896 (4:3) | Beranda, Layanan, Detail Perawatan, Testimoni, Galeri #9 |
| 10 | `assets/images/10-spesialis-finishing.webp` | 700×860 (4:5) | Tentang (Tim), Detail Perawatan, Galeri #10 |
| 11 | `assets/images/11-detail-kerah-uap.webp` | 700×800 (7:8) | Layanan, Standar & Penanganan, Galeri #11 |
| 12 | `assets/images/12-deretan-mesin-atelier.webp` | 1200×896 (4:3) | Layanan, `og:image` Daftar Harga, Galeri #12 |
| 13 | `assets/images/13-drum-stainless-panel.webp` | 800×594 (4:3) | Daftar Harga (Hero), Galeri #13 |
| 14 | `assets/images/14-perawatan-sepatu.webp` | 1200×896 (4:3) | Beranda, Galeri #14 |
| 15 | `assets/images/15-sepatu-kulit-putih.webp` | 800×607 (4:3) | Layanan, Testimoni, Promo, Galeri #15 |
| 16 | `assets/images/16-alat-sikat-deterjen.webp` | 800×650 (5:4) | Detail Perawatan, Standar (Hero), Galeri #16 |
| 17 | `assets/images/17-armada-jemput-antar.webp` | 1200×896 (4:3) | Beranda, Alur Pemesanan, Promo, Galeri #17 |
| 18 | `assets/images/18-tas-garment-tote.webp` | 800×784 (1:1) | Beranda (Overlap), Tentang, Pickup & Delivery, Galeri #18 |

> **Catatan Lisensi**: Ke-18 foto pada paket demo ini dibuat khusus untuk ilustrasi portofolio Lipat Rapi. Ganti dengan dokumentasi foto asli milik pelanggan sebelum peluncuran komersial jika diperlukan.

## C. Panduan Penggantian Kode SEO Aktual (Ctrl+F) — Per Halaman

Setiap potongan di bawah diambil persis dari file HTML aktual di dalam ZIP ini. **Jangan menghapus** tag CSS, JavaScript, atau atribut fungsi saat mengganti teks metadata.

> **Penting untuk Bilingual**: Selain mengedit `<title>` dan `<meta name="description">` di HTML, perbarui juga kunci `meta.<page>.title` dan `meta.<page>.desc` di `assets/js/translations.js` agar judul & deskripsi ikut berubah saat pengunjung beralih ke bahasa Inggris (`EN`).

### Halaman: Beranda (Home) (`index.html`)

**Bagian: Title Tag — Beranda (Home)**  
File: `index.html`  
Cari dengan Ctrl+F: `<title>`

KODE SAAT INI:
```html
<title>Lipat Rapi — Laundry &amp; Perawatan Pakaian Rapi, Terukur, Antar-Jemput</title>
```

KODE PENGGANTI:
```html
<title>GANTI_DENGAN_JUDUL_UNIK_BERANDA_HOME — GANTI_NAMA_BRAND</title>
```
Yang diubah: teks di antara `<title>` dan `</title>`. Pemeriksaan: lihat judul tab browser.

**Bagian: Meta Description — Beranda (Home)**  
File: `index.html`  
Cari dengan Ctrl+F: `name="description"`

KODE SAAT INI:
```html
<meta name="description" content="Lipat Rapi melayani cuci kiloan, satuan, dry clean, setrika uap, dan perawatan sepatu dengan penyortiran per bahan serta jadwal antar-jemput." />
```

KODE PENGGANTI:
```html
<meta name="description" content="GANTI_DENGAN_DESKRIPSI_UNIK_HALAMAN_140_160_KARAKTER" />
```
Yang diubah: hanya nilai `content`. Pemeriksaan: pastikan muncul satu kali di View Source.

**Bagian: Canonical URL & Meta Robots — Beranda (Home)**  
File: `index.html`  
Cari dengan Ctrl+F: `rel="canonical"`

KODE SAAT INI:
```html
<meta name="robots" content="index, follow" />
<link rel="canonical" href="https://lipatrapi-demo.example/index.html" />
```

KODE PENGGANTI:
```html
<meta name="robots" content="index, follow" />
<link rel="canonical" href="https://GANTI_DENGAN_DOMAIN_FINAL/index.html" />
```
Yang diubah: ganti `lipatrapi-demo.example` ke domain final HTTPS. Biarkan `index, follow` agar halaman dapat diindeks.

**Bagian: Open Graph & Twitter/X Card — Beranda (Home)**  
File: `index.html`  
Cari dengan Ctrl+F: `property="og:title"`

KODE SAAT INI:
```html
<meta property="og:title" content="Lipat Rapi — Laundry &amp; Perawatan Pakaian" />
<meta property="og:description" content="Layanan cuci kiloan, satuan, dry clean, setrika uap, dan perawatan sepatu dengan antar-jemput terjadwal." />
<meta property="og:type" content="website" />
<meta property="og:url" content="https://lipatrapi-demo.example/index.html" />
<meta property="og:image" content="https://lipatrapi-demo.example/assets/images/01-hero-atelier.webp" />
<meta property="og:locale" content="id_ID" />
<meta property="og:locale:alternate" content="en_US" />
<meta name="twitter:card" content="summary_large_image" />
<meta name="twitter:title" content="Lipat Rapi — Laundry &amp; Perawatan Pakaian" />
<meta name="twitter:description" content="Layanan cuci kiloan, satuan, dry clean, setrika uap, dan perawatan sepatu dengan antar-jemput terjadwal." />
<meta name="twitter:image" content="https://lipatrapi-demo.example/assets/images/01-hero-atelier.webp" />
```

KODE PENGGANTI:
```html
<meta property="og:title" content="GANTI_JUDUL_OG_INDEX" />
<meta property="og:description" content="GANTI_DESKRIPSI_OG_BISNIS_DAN_HALAMAN" />
<meta property="og:type" content="website" />
<meta property="og:url" content="https://GANTI_DENGAN_DOMAIN_FINAL/index.html" />
<meta property="og:image" content="https://GANTI_DENGAN_DOMAIN_FINAL/assets/images/01-hero-atelier.webp" />
<meta property="og:locale" content="id_ID" />
<meta property="og:locale:alternate" content="en_US" />
<meta name="twitter:card" content="summary_large_image" />
<meta name="twitter:title" content="GANTI_JUDUL_TWITTER_INDEX" />
<meta name="twitter:description" content="GANTI_DESKRIPSI_TWITTER_HALAMAN" />
<meta name="twitter:image" content="https://GANTI_DENGAN_DOMAIN_FINAL/assets/images/01-hero-atelier.webp" />
```
Yang diubah: judul, deskripsi, URL domain final, dan URL gambar preview yang dapat diakses publik.

**Bagian: Favicon — Beranda (Home)**  
File: `index.html`  
Cari dengan Ctrl+F: `rel="icon"`

KODE SAAT INI:
```html
<link rel="icon" type="image/svg+xml" href="favicon.svg" />
```

KODE PENGGANTI:
```html
<link rel="icon" type="image/svg+xml" href="GANTI_NAMA_FAVICON.svg" />
```
Yang diubah: cukup timpa file `favicon.svg` di root atau sesuaikan path jika nama file berbeda.

**Bagian: Heading Utama (H1) — Beranda (Home)**  
File: `index.html`  
Cari dengan Ctrl+F: `<h1`

KODE SAAT INI:
```html
<h1 data-i18n="home.hero.title">Pakaian Bersih, Terlipat Presisi, Siap Dikenakan</h1>
```

KODE PENGGANTI:
```html
<h1 data-i18n="home.hero.title">GANTI_DENGAN_HEADING_UTAMA_HALAMAN</h1>
```
Catatan: pertahankan atribut `data-i18n` dan perbarui teks yang sama di `assets/js/translations.js` (ID & EN).

**Bagian: Contoh Tag Gambar & Alt Text — Beranda (Home)**  
File: `index.html`  
Cari dengan Ctrl+F: `src="assets/images/01-hero-atelier.webp"`

KODE SAAT INI:
```html
<img src="assets/images/01-hero-atelier.webp" width="1376" height="768" alt="Ruang utama atelier Lipat Rapi dengan deretan kemeja putih dan navy serta mesin stainless" />
```

KODE PENGGANTI:
```html
<img src="assets/images/01-hero-atelier.webp" width="1376" height="768" alt="GANTI_DENGAN_DESKRIPSI_ALT_GAMBAR_YANG_AKURAT" />
```
Yang diubah: hanya nilai `alt` (dan `src` bila mengganti nama file). Pertahankan `width`, `height`, dan `loading`.

**Bagian: Structured Data (JSON-LD) — Beranda (Home)**  
File: `index.html`  
Cari dengan Ctrl+F: `application/ld+json`

KODE SAAT INI:
```html
<script type="application/ld+json">
  {
    "@context": "https://schema.org",
    "@type": "DryCleaningOrLaundry",
    "name": "Lipat Rapi",
    "description": "Layanan laundry dan perawatan pakaian (data demo).",
    "url": "https://lipatrapi-demo.example/index.html",
    "telephone": "+62-812-0000-1070",
    "image": "https://lipatrapi-demo.example/assets/images/01-hero-atelier.webp",
    "address": {
      "@type": "PostalAddress",
      "streetAddress": "Jl. Kemang Raya No. 48 (Contoh)",
      "addressLocality": "Jakarta Selatan",
      "postalCode": "12730",
      "addressCountry": "ID"
    },
    "openingHours": "Mo-Su 07:00-21:00"
  }
  </script>
```

KODE PENGGANTI:
```html
<script type="application/ld+json">
  {
    "@context": "https://schema.org",
    "@type": "DryCleaningOrLaundry",
    "name": "GANTI_NAMA_BRAND",
    "description": "Layanan laundry dan perawatan pakaian (data demo).",
    "url": "https://GANTI_DENGAN_DOMAIN_FINAL/index.html",
    "telephone": "GANTI_NOMOR_TELEPON_ASLI",
    "image": "https://GANTI_DENGAN_DOMAIN_FINAL/assets/images/01-hero-atelier.webp",
    "address": {
      "@type": "PostalAddress",
      "streetAddress": "GANTI_ALAMAT_LENGKAP_ASLI",
      "addressLocality": "Jakarta Selatan",
      "postalCode": "12730",
      "addressCountry": "ID"
    },
    "openingHours": "Mo-Su 07:00-21:00"
  }
  </script>
```
Yang diubah: sesuaikan nama, URL, telepon, gambar, alamat, dan jam buka dengan fakta bisnis resmi.

---

### Halaman: Tentang Laundry (`pages/tentang.html`)

**Bagian: Title Tag — Tentang Laundry**  
File: `pages/tentang.html`  
Cari dengan Ctrl+F: `<title>`

KODE SAAT INI:
```html
<title>Tentang Lipat Rapi — Profil Usaha &amp; Komitmen Perawatan Pakaian</title>
```

KODE PENGGANTI:
```html
<title>GANTI_DENGAN_JUDUL_UNIK_TENTANG_LAUNDRY — GANTI_NAMA_BRAND</title>
```
Yang diubah: teks di antara `<title>` dan `</title>`. Pemeriksaan: lihat judul tab browser.

**Bagian: Meta Description — Tentang Laundry**  
File: `pages/tentang.html`  
Cari dengan Ctrl+F: `name="description"`

KODE SAAT INI:
```html
<meta name="description" content="Kenali profil usaha, cerita brand, tim spesialis, visi, misi, dan standar kebersihan ruang kerja Lipat Rapi." />
```

KODE PENGGANTI:
```html
<meta name="description" content="GANTI_DENGAN_DESKRIPSI_UNIK_HALAMAN_140_160_KARAKTER" />
```
Yang diubah: hanya nilai `content`. Pemeriksaan: pastikan muncul satu kali di View Source.

**Bagian: Canonical URL & Meta Robots — Tentang Laundry**  
File: `pages/tentang.html`  
Cari dengan Ctrl+F: `rel="canonical"`

KODE SAAT INI:
```html
<meta name="robots" content="index, follow" />
<link rel="canonical" href="https://lipatrapi-demo.example/pages/tentang.html" />
```

KODE PENGGANTI:
```html
<meta name="robots" content="index, follow" />
<link rel="canonical" href="https://GANTI_DENGAN_DOMAIN_FINAL/pages/tentang.html" />
```
Yang diubah: ganti `lipatrapi-demo.example` ke domain final HTTPS. Biarkan `index, follow` agar halaman dapat diindeks.

**Bagian: Open Graph & Twitter/X Card — Tentang Laundry**  
File: `pages/tentang.html`  
Cari dengan Ctrl+F: `property="og:title"`

KODE SAAT INI:
```html
<meta property="og:title" content="Tentang Lipat Rapi — Profil Usaha" />
<meta property="og:description" content="Cerita brand, visi, misi, nilai kerja, dan tim spesialis Lipat Rapi." />
<meta property="og:type" content="website" />
<meta property="og:url" content="https://lipatrapi-demo.example/pages/tentang.html" />
<meta property="og:image" content="https://lipatrapi-demo.example/assets/images/03-inspeksi-kualitas.webp" />
<meta property="og:locale" content="id_ID" />
<meta property="og:locale:alternate" content="en_US" />
<meta name="twitter:card" content="summary_large_image" />
<meta name="twitter:title" content="Tentang Lipat Rapi — Profil Usaha" />
<meta name="twitter:description" content="Cerita brand, visi, misi, nilai kerja, dan tim spesialis Lipat Rapi." />
<meta name="twitter:image" content="https://lipatrapi-demo.example/assets/images/03-inspeksi-kualitas.webp" />
```

KODE PENGGANTI:
```html
<meta property="og:title" content="GANTI_JUDUL_OG_TENTANG" />
<meta property="og:description" content="GANTI_DESKRIPSI_OG_BISNIS_DAN_HALAMAN" />
<meta property="og:type" content="website" />
<meta property="og:url" content="https://GANTI_DENGAN_DOMAIN_FINAL/pages/tentang.html" />
<meta property="og:image" content="https://GANTI_DENGAN_DOMAIN_FINAL/assets/images/01-hero-atelier.webp" />
<meta property="og:locale" content="id_ID" />
<meta property="og:locale:alternate" content="en_US" />
<meta name="twitter:card" content="summary_large_image" />
<meta name="twitter:title" content="GANTI_JUDUL_TWITTER_TENTANG" />
<meta name="twitter:description" content="GANTI_DESKRIPSI_TWITTER_HALAMAN" />
<meta name="twitter:image" content="https://GANTI_DENGAN_DOMAIN_FINAL/assets/images/01-hero-atelier.webp" />
```
Yang diubah: judul, deskripsi, URL domain final, dan URL gambar preview yang dapat diakses publik.

**Bagian: Favicon — Tentang Laundry**  
File: `pages/tentang.html`  
Cari dengan Ctrl+F: `rel="icon"`

KODE SAAT INI:
```html
<link rel="icon" type="image/svg+xml" href="../favicon.svg" />
```

KODE PENGGANTI:
```html
<link rel="icon" type="image/svg+xml" href="../GANTI_NAMA_FAVICON.svg" />
```
Yang diubah: cukup timpa file `favicon.svg` di root atau sesuaikan path jika nama file berbeda.

**Bagian: Heading Utama (H1) — Tentang Laundry**  
File: `pages/tentang.html`  
Cari dengan Ctrl+F: `<h1`

KODE SAAT INI:
```html
<h1 data-i18n="about.title">Disiplin Kebersihan yang Terlihat di Setiap Lipatan</h1>
```

KODE PENGGANTI:
```html
<h1 data-i18n="about.title">GANTI_DENGAN_HEADING_UTAMA_HALAMAN</h1>
```
Catatan: pertahankan atribut `data-i18n` dan perbarui teks yang sama di `assets/js/translations.js` (ID & EN).

**Bagian: Contoh Tag Gambar & Alt Text — Tentang Laundry**  
File: `pages/tentang.html`  
Cari dengan Ctrl+F: `src="../assets/images/03-inspeksi-kualitas.webp"`

KODE SAAT INI:
```html
<img src="../assets/images/03-inspeksi-kualitas.webp" width="700" height="840" alt="Spesialis memeriksa kualitas kemeja di dekat jendela atelier Lipat Rapi" />
```

KODE PENGGANTI:
```html
<img src="../assets/images/03-inspeksi-kualitas.webp" width="700" height="840" alt="GANTI_DENGAN_DESKRIPSI_ALT_GAMBAR_YANG_AKURAT" />
```
Yang diubah: hanya nilai `alt` (dan `src` bila mengganti nama file). Pertahankan `width`, `height`, dan `loading`.

**Bagian: Structured Data (JSON-LD) — Tentang Laundry**: **TIDAK DIGUNAKAN** pada subhalaman ini (schema utama `DryCleaningOrLaundry` ditempatkan terpusat di `index.html`).

---

### Halaman: Daftar Layanan (`pages/layanan.html`)

**Bagian: Title Tag — Daftar Layanan**  
File: `pages/layanan.html`  
Cari dengan Ctrl+F: `<title>`

KODE SAAT INI:
```html
<title>Daftar Layanan Laundry — Lipat Rapi</title>
```

KODE PENGGANTI:
```html
<title>GANTI_DENGAN_JUDUL_UNIK_DAFTAR_LAYANAN — GANTI_NAMA_BRAND</title>
```
Yang diubah: teks di antara `<title>` dan `</title>`. Pemeriksaan: lihat judul tab browser.

**Bagian: Meta Description — Daftar Layanan**  
File: `pages/layanan.html`  
Cari dengan Ctrl+F: `name="description"`

KODE SAAT INI:
```html
<meta name="description" content="Pilihan layanan cuci kiloan, cuci satuan, dry clean, setrika uap, bedding, dan perawatan sepatu di Lipat Rapi." />
```

KODE PENGGANTI:
```html
<meta name="description" content="GANTI_DENGAN_DESKRIPSI_UNIK_HALAMAN_140_160_KARAKTER" />
```
Yang diubah: hanya nilai `content`. Pemeriksaan: pastikan muncul satu kali di View Source.

**Bagian: Canonical URL & Meta Robots — Daftar Layanan**  
File: `pages/layanan.html`  
Cari dengan Ctrl+F: `rel="canonical"`

KODE SAAT INI:
```html
<meta name="robots" content="index, follow" />
<link rel="canonical" href="https://lipatrapi-demo.example/pages/layanan.html" />
```

KODE PENGGANTI:
```html
<meta name="robots" content="index, follow" />
<link rel="canonical" href="https://GANTI_DENGAN_DOMAIN_FINAL/pages/layanan.html" />
```
Yang diubah: ganti `lipatrapi-demo.example` ke domain final HTTPS. Biarkan `index, follow` agar halaman dapat diindeks.

**Bagian: Open Graph & Twitter/X Card — Daftar Layanan**  
File: `pages/layanan.html`  
Cari dengan Ctrl+F: `property="og:title"`

KODE SAAT INI:
```html
<meta property="og:title" content="Daftar Layanan Laundry — Lipat Rapi" />
<meta property="og:description" content="Kategori layanan lengkap dari cuci kiloan, setrika uap, dry clean jas, hingga perawatan sepatu." />
<meta property="og:type" content="website" />
<meta property="og:url" content="https://lipatrapi-demo.example/pages/layanan.html" />
<meta property="og:image" content="https://lipatrapi-demo.example/assets/images/05-tumpukan-linen.webp" />
<meta property="og:locale" content="id_ID" />
<meta property="og:locale:alternate" content="en_US" />
<meta name="twitter:card" content="summary_large_image" />
<meta name="twitter:title" content="Daftar Layanan Laundry — Lipat Rapi" />
<meta name="twitter:description" content="Kategori layanan lengkap dari cuci kiloan, setrika uap, dry clean jas, hingga perawatan sepatu." />
<meta name="twitter:image" content="https://lipatrapi-demo.example/assets/images/05-tumpukan-linen.webp" />
```

KODE PENGGANTI:
```html
<meta property="og:title" content="GANTI_JUDUL_OG_LAYANAN" />
<meta property="og:description" content="GANTI_DESKRIPSI_OG_BISNIS_DAN_HALAMAN" />
<meta property="og:type" content="website" />
<meta property="og:url" content="https://GANTI_DENGAN_DOMAIN_FINAL/pages/layanan.html" />
<meta property="og:image" content="https://GANTI_DENGAN_DOMAIN_FINAL/assets/images/01-hero-atelier.webp" />
<meta property="og:locale" content="id_ID" />
<meta property="og:locale:alternate" content="en_US" />
<meta name="twitter:card" content="summary_large_image" />
<meta name="twitter:title" content="GANTI_JUDUL_TWITTER_LAYANAN" />
<meta name="twitter:description" content="GANTI_DESKRIPSI_TWITTER_HALAMAN" />
<meta name="twitter:image" content="https://GANTI_DENGAN_DOMAIN_FINAL/assets/images/01-hero-atelier.webp" />
```
Yang diubah: judul, deskripsi, URL domain final, dan URL gambar preview yang dapat diakses publik.

**Bagian: Favicon — Daftar Layanan**  
File: `pages/layanan.html`  
Cari dengan Ctrl+F: `rel="icon"`

KODE SAAT INI:
```html
<link rel="icon" type="image/svg+xml" href="../favicon.svg" />
```

KODE PENGGANTI:
```html
<link rel="icon" type="image/svg+xml" href="../GANTI_NAMA_FAVICON.svg" />
```
Yang diubah: cukup timpa file `favicon.svg` di root atau sesuaikan path jika nama file berbeda.

**Bagian: Heading Utama (H1) — Daftar Layanan**  
File: `pages/layanan.html`  
Cari dengan Ctrl+F: `<h1`

KODE SAAT INI:
```html
<h1 data-i18n="services.title">Kategori Layanan Lengkap untuk Setiap Jenis Pakaian</h1>
```

KODE PENGGANTI:
```html
<h1 data-i18n="services.title">GANTI_DENGAN_HEADING_UTAMA_HALAMAN</h1>
```
Catatan: pertahankan atribut `data-i18n` dan perbarui teks yang sama di `assets/js/translations.js` (ID & EN).

**Bagian: Contoh Tag Gambar & Alt Text — Daftar Layanan**  
File: `pages/layanan.html`  
Cari dengan Ctrl+F: `src="../assets/images/05-tumpukan-linen.webp"`

KODE SAAT INI:
```html
<img src="../assets/images/05-tumpukan-linen.webp" width="1200" height="896" alt="Tumpukan pakaian putih, biru pucat, dan navy hasil layanan Lipat Rapi" />
```

KODE PENGGANTI:
```html
<img src="../assets/images/05-tumpukan-linen.webp" width="1200" height="896" alt="GANTI_DENGAN_DESKRIPSI_ALT_GAMBAR_YANG_AKURAT" />
```
Yang diubah: hanya nilai `alt` (dan `src` bila mengganti nama file). Pertahankan `width`, `height`, dan `loading`.

**Bagian: Structured Data (JSON-LD) — Daftar Layanan**: **TIDAK DIGUNAKAN** pada subhalaman ini (schema utama `DryCleaningOrLaundry` ditempatkan terpusat di `index.html`).

---

### Halaman: Detail Perawatan (`pages/detail-perawatan.html`)

**Bagian: Title Tag — Detail Perawatan**  
File: `pages/detail-perawatan.html`  
Cari dengan Ctrl+F: `<title>`

KODE SAAT INI:
```html
<title>Detail Perawatan Bahan &amp; Estimasi Proses — Lipat Rapi</title>
```

KODE PENGGANTI:
```html
<title>GANTI_DENGAN_JUDUL_UNIK_DETAIL_PERAWATAN — GANTI_NAMA_BRAND</title>
```
Yang diubah: teks di antara `<title>` dan `</title>`. Pemeriksaan: lihat judul tab browser.

**Bagian: Meta Description — Detail Perawatan**  
File: `pages/detail-perawatan.html`  
Cari dengan Ctrl+F: `name="description"`

KODE SAAT INI:
```html
<meta name="description" content="Panduan perawatan katun, linen, sutra, wol, blazer, gaun, dan sepatu kulit lengkap dengan estimasi pengerjaan." />
```

KODE PENGGANTI:
```html
<meta name="description" content="GANTI_DENGAN_DESKRIPSI_UNIK_HALAMAN_140_160_KARAKTER" />
```
Yang diubah: hanya nilai `content`. Pemeriksaan: pastikan muncul satu kali di View Source.

**Bagian: Canonical URL & Meta Robots — Detail Perawatan**  
File: `pages/detail-perawatan.html`  
Cari dengan Ctrl+F: `rel="canonical"`

KODE SAAT INI:
```html
<meta name="robots" content="index, follow" />
<link rel="canonical" href="https://lipatrapi-demo.example/pages/detail-perawatan.html" />
```

KODE PENGGANTI:
```html
<meta name="robots" content="index, follow" />
<link rel="canonical" href="https://GANTI_DENGAN_DOMAIN_FINAL/pages/detail-perawatan.html" />
```
Yang diubah: ganti `lipatrapi-demo.example` ke domain final HTTPS. Biarkan `index, follow` agar halaman dapat diindeks.

**Bagian: Open Graph & Twitter/X Card — Detail Perawatan**  
File: `pages/detail-perawatan.html`  
Cari dengan Ctrl+F: `property="og:title"`

KODE SAAT INI:
```html
<meta property="og:title" content="Detail Perawatan Bahan — Lipat Rapi" />
<meta property="og:description" content="Metode pencucian, pengeringan, dan ketentuan khusus untuk tiap jenis bahan pakaian." />
<meta property="og:type" content="website" />
<meta property="og:url" content="https://lipatrapi-demo.example/pages/detail-perawatan.html" />
<meta property="og:image" content="https://lipatrapi-demo.example/assets/images/06-lipatan-kemeja-biru.webp" />
<meta property="og:locale" content="id_ID" />
<meta property="og:locale:alternate" content="en_US" />
<meta name="twitter:card" content="summary_large_image" />
<meta name="twitter:title" content="Detail Perawatan Bahan — Lipat Rapi" />
<meta name="twitter:description" content="Metode pencucian, pengeringan, dan ketentuan khusus untuk tiap jenis bahan pakaian." />
<meta name="twitter:image" content="https://lipatrapi-demo.example/assets/images/06-lipatan-kemeja-biru.webp" />
```

KODE PENGGANTI:
```html
<meta property="og:title" content="GANTI_JUDUL_OG_DETAIL_PERAWATAN" />
<meta property="og:description" content="GANTI_DESKRIPSI_OG_BISNIS_DAN_HALAMAN" />
<meta property="og:type" content="website" />
<meta property="og:url" content="https://GANTI_DENGAN_DOMAIN_FINAL/pages/detail-perawatan.html" />
<meta property="og:image" content="https://GANTI_DENGAN_DOMAIN_FINAL/assets/images/01-hero-atelier.webp" />
<meta property="og:locale" content="id_ID" />
<meta property="og:locale:alternate" content="en_US" />
<meta name="twitter:card" content="summary_large_image" />
<meta name="twitter:title" content="GANTI_JUDUL_TWITTER_DETAIL_PERAWATAN" />
<meta name="twitter:description" content="GANTI_DESKRIPSI_TWITTER_HALAMAN" />
<meta name="twitter:image" content="https://GANTI_DENGAN_DOMAIN_FINAL/assets/images/01-hero-atelier.webp" />
```
Yang diubah: judul, deskripsi, URL domain final, dan URL gambar preview yang dapat diakses publik.

**Bagian: Favicon — Detail Perawatan**  
File: `pages/detail-perawatan.html`  
Cari dengan Ctrl+F: `rel="icon"`

KODE SAAT INI:
```html
<link rel="icon" type="image/svg+xml" href="../favicon.svg" />
```

KODE PENGGANTI:
```html
<link rel="icon" type="image/svg+xml" href="../GANTI_NAMA_FAVICON.svg" />
```
Yang diubah: cukup timpa file `favicon.svg` di root atau sesuaikan path jika nama file berbeda.

**Bagian: Heading Utama (H1) — Detail Perawatan**  
File: `pages/detail-perawatan.html`  
Cari dengan Ctrl+F: `<h1`

KODE SAAT INI:
```html
<h1 data-i18n="care.title">Metode Perawatan Berdasarkan Karakter Bahan</h1>
```

KODE PENGGANTI:
```html
<h1 data-i18n="care.title">GANTI_DENGAN_HEADING_UTAMA_HALAMAN</h1>
```
Catatan: pertahankan atribut `data-i18n` dan perbarui teks yang sama di `assets/js/translations.js` (ID & EN).

**Bagian: Contoh Tag Gambar & Alt Text — Detail Perawatan**  
File: `pages/detail-perawatan.html`  
Cari dengan Ctrl+F: `src="../assets/images/06-lipatan-kemeja-biru.webp"`

KODE SAAT INI:
```html
<img src="../assets/images/06-lipatan-kemeja-biru.webp" width="800" height="730" alt="Detail lipatan kerah kemeja katun biru pucat" />
```

KODE PENGGANTI:
```html
<img src="../assets/images/06-lipatan-kemeja-biru.webp" width="800" height="730" alt="GANTI_DENGAN_DESKRIPSI_ALT_GAMBAR_YANG_AKURAT" />
```
Yang diubah: hanya nilai `alt` (dan `src` bila mengganti nama file). Pertahankan `width`, `height`, dan `loading`.

**Bagian: Structured Data (JSON-LD) — Detail Perawatan**: **TIDAK DIGUNAKAN** pada subhalaman ini (schema utama `DryCleaningOrLaundry` ditempatkan terpusat di `index.html`).

---

### Halaman: Daftar Harga (`pages/daftar-harga.html`)

**Bagian: Title Tag — Daftar Harga**  
File: `pages/daftar-harga.html`  
Cari dengan Ctrl+F: `<title>`

KODE SAAT INI:
```html
<title>Daftar Harga Laundry Transparan — Lipat Rapi</title>
```

KODE PENGGANTI:
```html
<title>GANTI_DENGAN_JUDUL_UNIK_DAFTAR_HARGA — GANTI_NAMA_BRAND</title>
```
Yang diubah: teks di antara `<title>` dan `</title>`. Pemeriksaan: lihat judul tab browser.

**Bagian: Meta Description — Daftar Harga**  
File: `pages/daftar-harga.html`  
Cari dengan Ctrl+F: `name="description"`

KODE SAAT INI:
```html
<meta name="description" content="Tarif demo cuci kiloan, satuan, dry clean, setrika, sepatu, minimum order, dan biaya tambahan yang transparan." />
```

KODE PENGGANTI:
```html
<meta name="description" content="GANTI_DENGAN_DESKRIPSI_UNIK_HALAMAN_140_160_KARAKTER" />
```
Yang diubah: hanya nilai `content`. Pemeriksaan: pastikan muncul satu kali di View Source.

**Bagian: Canonical URL & Meta Robots — Daftar Harga**  
File: `pages/daftar-harga.html`  
Cari dengan Ctrl+F: `rel="canonical"`

KODE SAAT INI:
```html
<meta name="robots" content="index, follow" />
<link rel="canonical" href="https://lipatrapi-demo.example/pages/daftar-harga.html" />
```

KODE PENGGANTI:
```html
<meta name="robots" content="index, follow" />
<link rel="canonical" href="https://GANTI_DENGAN_DOMAIN_FINAL/pages/daftar-harga.html" />
```
Yang diubah: ganti `lipatrapi-demo.example` ke domain final HTTPS. Biarkan `index, follow` agar halaman dapat diindeks.

**Bagian: Open Graph & Twitter/X Card — Daftar Harga**  
File: `pages/daftar-harga.html`  
Cari dengan Ctrl+F: `property="og:title"`

KODE SAAT INI:
```html
<meta property="og:title" content="Daftar Harga Laundry — Lipat Rapi" />
<meta property="og:description" content="Tarif per kg, per item, minimum order, biaya tambahan, dan simulasi estimasi cepat." />
<meta property="og:type" content="website" />
<meta property="og:url" content="https://lipatrapi-demo.example/pages/daftar-harga.html" />
<meta property="og:image" content="https://lipatrapi-demo.example/assets/images/12-deretan-mesin-atelier.webp" />
<meta property="og:locale" content="id_ID" />
<meta property="og:locale:alternate" content="en_US" />
<meta name="twitter:card" content="summary_large_image" />
<meta name="twitter:title" content="Daftar Harga Laundry — Lipat Rapi" />
<meta name="twitter:description" content="Tarif per kg, per item, minimum order, biaya tambahan, dan simulasi estimasi cepat." />
<meta name="twitter:image" content="https://lipatrapi-demo.example/assets/images/12-deretan-mesin-atelier.webp" />
```

KODE PENGGANTI:
```html
<meta property="og:title" content="GANTI_JUDUL_OG_DAFTAR_HARGA" />
<meta property="og:description" content="GANTI_DESKRIPSI_OG_BISNIS_DAN_HALAMAN" />
<meta property="og:type" content="website" />
<meta property="og:url" content="https://GANTI_DENGAN_DOMAIN_FINAL/pages/daftar-harga.html" />
<meta property="og:image" content="https://GANTI_DENGAN_DOMAIN_FINAL/assets/images/01-hero-atelier.webp" />
<meta property="og:locale" content="id_ID" />
<meta property="og:locale:alternate" content="en_US" />
<meta name="twitter:card" content="summary_large_image" />
<meta name="twitter:title" content="GANTI_JUDUL_TWITTER_DAFTAR_HARGA" />
<meta name="twitter:description" content="GANTI_DESKRIPSI_TWITTER_HALAMAN" />
<meta name="twitter:image" content="https://GANTI_DENGAN_DOMAIN_FINAL/assets/images/01-hero-atelier.webp" />
```
Yang diubah: judul, deskripsi, URL domain final, dan URL gambar preview yang dapat diakses publik.

**Bagian: Favicon — Daftar Harga**  
File: `pages/daftar-harga.html`  
Cari dengan Ctrl+F: `rel="icon"`

KODE SAAT INI:
```html
<link rel="icon" type="image/svg+xml" href="../favicon.svg" />
```

KODE PENGGANTI:
```html
<link rel="icon" type="image/svg+xml" href="../GANTI_NAMA_FAVICON.svg" />
```
Yang diubah: cukup timpa file `favicon.svg` di root atau sesuaikan path jika nama file berbeda.

**Bagian: Heading Utama (H1) — Daftar Harga**  
File: `pages/daftar-harga.html`  
Cari dengan Ctrl+F: `<h1`

KODE SAAT INI:
```html
<h1 data-i18n="pricing.title">Tarif Jelas Tanpa Biaya Tersembunyi</h1>
```

KODE PENGGANTI:
```html
<h1 data-i18n="pricing.title">GANTI_DENGAN_HEADING_UTAMA_HALAMAN</h1>
```
Catatan: pertahankan atribut `data-i18n` dan perbarui teks yang sama di `assets/js/translations.js` (ID & EN).

**Bagian: Contoh Tag Gambar & Alt Text — Daftar Harga**  
File: `pages/daftar-harga.html`  
Cari dengan Ctrl+F: `src="../assets/images/13-drum-stainless-panel.webp"`

KODE SAAT INI:
```html
<img src="../assets/images/13-drum-stainless-panel.webp" width="800" height="594" alt="Panel mesin cuci stainless steel komersial di Lipat Rapi" />
```

KODE PENGGANTI:
```html
<img src="../assets/images/13-drum-stainless-panel.webp" width="800" height="594" alt="GANTI_DENGAN_DESKRIPSI_ALT_GAMBAR_YANG_AKURAT" />
```
Yang diubah: hanya nilai `alt` (dan `src` bila mengganti nama file). Pertahankan `width`, `height`, dan `loading`.

**Bagian: Structured Data (JSON-LD) — Daftar Harga**: **TIDAK DIGUNAKAN** pada subhalaman ini (schema utama `DryCleaningOrLaundry` ditempatkan terpusat di `index.html`).

---

### Halaman: Alur Pemesanan (`pages/alur-pemesanan.html`)

**Bagian: Title Tag — Alur Pemesanan**  
File: `pages/alur-pemesanan.html`  
Cari dengan Ctrl+F: `<title>`

KODE SAAT INI:
```html
<title>Alur Pemesanan Laundry — Lipat Rapi</title>
```

KODE PENGGANTI:
```html
<title>GANTI_DENGAN_JUDUL_UNIK_ALUR_PEMESANAN — GANTI_NAMA_BRAND</title>
```
Yang diubah: teks di antara `<title>` dan `</title>`. Pemeriksaan: lihat judul tab browser.

**Bagian: Meta Description — Alur Pemesanan**  
File: `pages/alur-pemesanan.html`  
Cari dengan Ctrl+F: `name="description"`

KODE SAAT INI:
```html
<meta name="description" content="Enam tahapan terstruktur dari penjemputan atau drop-off, pencatatan nota, pencucian, quality check, hingga pengantaran." />
```

KODE PENGGANTI:
```html
<meta name="description" content="GANTI_DENGAN_DESKRIPSI_UNIK_HALAMAN_140_160_KARAKTER" />
```
Yang diubah: hanya nilai `content`. Pemeriksaan: pastikan muncul satu kali di View Source.

**Bagian: Canonical URL & Meta Robots — Alur Pemesanan**  
File: `pages/alur-pemesanan.html`  
Cari dengan Ctrl+F: `rel="canonical"`

KODE SAAT INI:
```html
<meta name="robots" content="index, follow" />
<link rel="canonical" href="https://lipatrapi-demo.example/pages/alur-pemesanan.html" />
```

KODE PENGGANTI:
```html
<meta name="robots" content="index, follow" />
<link rel="canonical" href="https://GANTI_DENGAN_DOMAIN_FINAL/pages/alur-pemesanan.html" />
```
Yang diubah: ganti `lipatrapi-demo.example` ke domain final HTTPS. Biarkan `index, follow` agar halaman dapat diindeks.

**Bagian: Open Graph & Twitter/X Card — Alur Pemesanan**  
File: `pages/alur-pemesanan.html`  
Cari dengan Ctrl+F: `property="og:title"`

KODE SAAT INI:
```html
<meta property="og:title" content="Alur Pemesanan Laundry — Lipat Rapi" />
<meta property="og:description" content="Six-step laundry workflow from pickup through quality check and doorstep return." />
<meta property="og:type" content="website" />
<meta property="og:url" content="https://lipatrapi-demo.example/pages/alur-pemesanan.html" />
<meta property="og:image" content="https://lipatrapi-demo.example/assets/images/17-armada-jemput-antar.webp" />
<meta property="og:locale" content="id_ID" />
<meta property="og:locale:alternate" content="en_US" />
<meta name="twitter:card" content="summary_large_image" />
<meta name="twitter:title" content="Alur Pemesanan Laundry — Lipat Rapi" />
<meta name="twitter:description" content="Tahapan pemesanan laundry terukur di Lipat Rapi." />
<meta name="twitter:image" content="https://lipatrapi-demo.example/assets/images/17-armada-jemput-antar.webp" />
```

KODE PENGGANTI:
```html
<meta property="og:title" content="GANTI_JUDUL_OG_ALUR_PEMESANAN" />
<meta property="og:description" content="GANTI_DESKRIPSI_OG_BISNIS_DAN_HALAMAN" />
<meta property="og:type" content="website" />
<meta property="og:url" content="https://GANTI_DENGAN_DOMAIN_FINAL/pages/alur-pemesanan.html" />
<meta property="og:image" content="https://GANTI_DENGAN_DOMAIN_FINAL/assets/images/01-hero-atelier.webp" />
<meta property="og:locale" content="id_ID" />
<meta property="og:locale:alternate" content="en_US" />
<meta name="twitter:card" content="summary_large_image" />
<meta name="twitter:title" content="GANTI_JUDUL_TWITTER_ALUR_PEMESANAN" />
<meta name="twitter:description" content="GANTI_DESKRIPSI_TWITTER_HALAMAN" />
<meta name="twitter:image" content="https://GANTI_DENGAN_DOMAIN_FINAL/assets/images/01-hero-atelier.webp" />
```
Yang diubah: judul, deskripsi, URL domain final, dan URL gambar preview yang dapat diakses publik.

**Bagian: Favicon — Alur Pemesanan**  
File: `pages/alur-pemesanan.html`  
Cari dengan Ctrl+F: `rel="icon"`

KODE SAAT INI:
```html
<link rel="icon" type="image/svg+xml" href="../favicon.svg" />
```

KODE PENGGANTI:
```html
<link rel="icon" type="image/svg+xml" href="../GANTI_NAMA_FAVICON.svg" />
```
Yang diubah: cukup timpa file `favicon.svg` di root atau sesuaikan path jika nama file berbeda.

**Bagian: Heading Utama (H1) — Alur Pemesanan**  
File: `pages/alur-pemesanan.html`  
Cari dengan Ctrl+F: `<h1`

KODE SAAT INI:
```html
<h1 data-i18n="order.title">Enam Langkah Terukur dari Penjemputan hingga Kembali</h1>
```

KODE PENGGANTI:
```html
<h1 data-i18n="order.title">GANTI_DENGAN_HEADING_UTAMA_HALAMAN</h1>
```
Catatan: pertahankan atribut `data-i18n` dan perbarui teks yang sama di `assets/js/translations.js` (ID & EN).

**Bagian: Contoh Tag Gambar & Alt Text — Alur Pemesanan**  
File: `pages/alur-pemesanan.html`  
Cari dengan Ctrl+F: `src="../assets/images/17-armada-jemput-antar.webp"`

KODE SAAT INI:
```html
<img src="../assets/images/17-armada-jemput-antar.webp" width="1200" height="896" alt="Kurir menjemput dan mengantar pakaian pelanggan Lipat Rapi" />
```

KODE PENGGANTI:
```html
<img src="../assets/images/17-armada-jemput-antar.webp" width="1200" height="896" alt="GANTI_DENGAN_DESKRIPSI_ALT_GAMBAR_YANG_AKURAT" />
```
Yang diubah: hanya nilai `alt` (dan `src` bila mengganti nama file). Pertahankan `width`, `height`, dan `loading`.

**Bagian: Structured Data (JSON-LD) — Alur Pemesanan**: **TIDAK DIGUNAKAN** pada subhalaman ini (schema utama `DryCleaningOrLaundry` ditempatkan terpusat di `index.html`).

---

### Halaman: Pickup & Delivery (`pages/pickup-delivery.html`)

**Bagian: Title Tag — Pickup & Delivery**  
File: `pages/pickup-delivery.html`  
Cari dengan Ctrl+F: `<title>`

KODE SAAT INI:
```html
<title>Pickup &amp; Delivery Laundry Terjadwal — Lipat Rapi</title>
```

KODE PENGGANTI:
```html
<title>GANTI_DENGAN_JUDUL_UNIK_PICKUP_DAN_DELIVERY — GANTI_NAMA_BRAND</title>
```
Yang diubah: teks di antara `<title>` dan `</title>`. Pemeriksaan: lihat judul tab browser.

**Bagian: Meta Description — Pickup & Delivery**  
File: `pages/pickup-delivery.html`  
Cari dengan Ctrl+F: `name="description"`

KODE SAAT INI:
```html
<meta name="description" content="Informasi area jangkauan antar-jemput, jadwal operasional kurir, biaya ongkir, peta lokasi, dan formulir permintaan demo." />
```

KODE PENGGANTI:
```html
<meta name="description" content="GANTI_DENGAN_DESKRIPSI_UNIK_HALAMAN_140_160_KARAKTER" />
```
Yang diubah: hanya nilai `content`. Pemeriksaan: pastikan muncul satu kali di View Source.

**Bagian: Canonical URL & Meta Robots — Pickup & Delivery**  
File: `pages/pickup-delivery.html`  
Cari dengan Ctrl+F: `rel="canonical"`

KODE SAAT INI:
```html
<meta name="robots" content="index, follow" />
<link rel="canonical" href="https://lipatrapi-demo.example/pages/pickup-delivery.html" />
```

KODE PENGGANTI:
```html
<meta name="robots" content="index, follow" />
<link rel="canonical" href="https://GANTI_DENGAN_DOMAIN_FINAL/pages/pickup-delivery.html" />
```
Yang diubah: ganti `lipatrapi-demo.example` ke domain final HTTPS. Biarkan `index, follow` agar halaman dapat diindeks.

**Bagian: Open Graph & Twitter/X Card — Pickup & Delivery**  
File: `pages/pickup-delivery.html`  
Cari dengan Ctrl+F: `property="og:title"`

KODE SAAT INI:
```html
<meta property="og:title" content="Pickup &amp; Delivery Laundry — Lipat Rapi" />
<meta property="og:description" content="Area jangkauan, jadwal tiga sesi harian, peta lokasi, dan formulir permintaan penjemputan." />
<meta property="og:type" content="website" />
<meta property="og:url" content="https://lipatrapi-demo.example/pages/pickup-delivery.html" />
<meta property="og:image" content="https://lipatrapi-demo.example/assets/images/18-tas-garment-tote.webp" />
<meta property="og:locale" content="id_ID" />
<meta property="og:locale:alternate" content="en_US" />
<meta name="twitter:card" content="summary_large_image" />
<meta name="twitter:title" content="Pickup &amp; Delivery Laundry — Lipat Rapi" />
<meta name="twitter:description" content="Area jangkauan, jadwal tiga sesi harian, peta lokasi, dan formulir permintaan penjemputan." />
<meta name="twitter:image" content="https://lipatrapi-demo.example/assets/images/18-tas-garment-tote.webp" />
```

KODE PENGGANTI:
```html
<meta property="og:title" content="GANTI_JUDUL_OG_PICKUP_DELIVERY" />
<meta property="og:description" content="GANTI_DESKRIPSI_OG_BISNIS_DAN_HALAMAN" />
<meta property="og:type" content="website" />
<meta property="og:url" content="https://GANTI_DENGAN_DOMAIN_FINAL/pages/pickup-delivery.html" />
<meta property="og:image" content="https://GANTI_DENGAN_DOMAIN_FINAL/assets/images/01-hero-atelier.webp" />
<meta property="og:locale" content="id_ID" />
<meta property="og:locale:alternate" content="en_US" />
<meta name="twitter:card" content="summary_large_image" />
<meta name="twitter:title" content="GANTI_JUDUL_TWITTER_PICKUP_DELIVERY" />
<meta name="twitter:description" content="GANTI_DESKRIPSI_TWITTER_HALAMAN" />
<meta name="twitter:image" content="https://GANTI_DENGAN_DOMAIN_FINAL/assets/images/01-hero-atelier.webp" />
```
Yang diubah: judul, deskripsi, URL domain final, dan URL gambar preview yang dapat diakses publik.

**Bagian: Favicon — Pickup & Delivery**  
File: `pages/pickup-delivery.html`  
Cari dengan Ctrl+F: `rel="icon"`

KODE SAAT INI:
```html
<link rel="icon" type="image/svg+xml" href="../favicon.svg" />
```

KODE PENGGANTI:
```html
<link rel="icon" type="image/svg+xml" href="../GANTI_NAMA_FAVICON.svg" />
```
Yang diubah: cukup timpa file `favicon.svg` di root atau sesuaikan path jika nama file berbeda.

**Bagian: Heading Utama (H1) — Pickup & Delivery**  
File: `pages/pickup-delivery.html`  
Cari dengan Ctrl+F: `<h1`

KODE SAAT INI:
```html
<h1 data-i18n="pickup.title">Jemput dan Antar Terjadwal Langsung ke Alamat Anda</h1>
```

KODE PENGGANTI:
```html
<h1 data-i18n="pickup.title">GANTI_DENGAN_HEADING_UTAMA_HALAMAN</h1>
```
Catatan: pertahankan atribut `data-i18n` dan perbarui teks yang sama di `assets/js/translations.js` (ID & EN).

**Bagian: Contoh Tag Gambar & Alt Text — Pickup & Delivery**  
File: `pages/pickup-delivery.html`  
Cari dengan Ctrl+F: `src="../assets/images/18-tas-garment-tote.webp"`

KODE SAAT INI:
```html
<img src="../assets/images/18-tas-garment-tote.webp" width="800" height="784" alt="Kurir membawa garment bag navy dan tote kanvas biru pucat" />
```

KODE PENGGANTI:
```html
<img src="../assets/images/18-tas-garment-tote.webp" width="800" height="784" alt="GANTI_DENGAN_DESKRIPSI_ALT_GAMBAR_YANG_AKURAT" />
```
Yang diubah: hanya nilai `alt` (dan `src` bila mengganti nama file). Pertahankan `width`, `height`, dan `loading`.

**Bagian: Structured Data (JSON-LD) — Pickup & Delivery**: **TIDAK DIGUNAKAN** pada subhalaman ini (schema utama `DryCleaningOrLaundry` ditempatkan terpusat di `index.html`).

---

### Halaman: Standar & Penanganan (`pages/standar-penanganan.html`)

**Bagian: Title Tag — Standar & Penanganan**  
File: `pages/standar-penanganan.html`  
Cari dengan Ctrl+F: `<title>`

KODE SAAT INI:
```html
<title>Standar Kebersihan &amp; Penanganan Khusus — Lipat Rapi</title>
```

KODE PENGGANTI:
```html
<title>GANTI_DENGAN_JUDUL_UNIK_STANDAR_DAN_PENANGANAN — GANTI_NAMA_BRAND</title>
```
Yang diubah: teks di antara `<title>` dan `</title>`. Pemeriksaan: lihat judul tab browser.

**Bagian: Meta Description — Standar & Penanganan**  
File: `pages/standar-penanganan.html`  
Cari dengan Ctrl+F: `name="description"`

KODE SAAT INI:
```html
<meta name="description" content="Prosedur pemisahan warna, deterjen lembut, penanganan noda pra-cuci, setrika uap, dan pertanyaan umum." />
```

KODE PENGGANTI:
```html
<meta name="description" content="GANTI_DENGAN_DESKRIPSI_UNIK_HALAMAN_140_160_KARAKTER" />
```
Yang diubah: hanya nilai `content`. Pemeriksaan: pastikan muncul satu kali di View Source.

**Bagian: Canonical URL & Meta Robots — Standar & Penanganan**  
File: `pages/standar-penanganan.html`  
Cari dengan Ctrl+F: `rel="canonical"`

KODE SAAT INI:
```html
<meta name="robots" content="index, follow" />
<link rel="canonical" href="https://lipatrapi-demo.example/pages/standar-penanganan.html" />
```

KODE PENGGANTI:
```html
<meta name="robots" content="index, follow" />
<link rel="canonical" href="https://GANTI_DENGAN_DOMAIN_FINAL/pages/standar-penanganan.html" />
```
Yang diubah: ganti `lipatrapi-demo.example` ke domain final HTTPS. Biarkan `index, follow` agar halaman dapat diindeks.

**Bagian: Open Graph & Twitter/X Card — Standar & Penanganan**  
File: `pages/standar-penanganan.html`  
Cari dengan Ctrl+F: `property="og:title"`

KODE SAAT INI:
```html
<meta property="og:title" content="Standar &amp; Penanganan — Lipat Rapi" />
<meta property="og:description" content="SOP pemisahan pakaian, takaran deterjen, perawatan noda, dan suhu setrika uap." />
<meta property="og:type" content="website" />
<meta property="og:url" content="https://lipatrapi-demo.example/pages/standar-penanganan.html" />
<meta property="og:image" content="https://lipatrapi-demo.example/assets/images/16-alat-sikat-deterjen.webp" />
<meta property="og:locale" content="id_ID" />
<meta property="og:locale:alternate" content="en_US" />
<meta name="twitter:card" content="summary_large_image" />
<meta name="twitter:title" content="Standar &amp; Penanganan — Lipat Rapi" />
<meta name="twitter:description" content="SOP pemisahan pakaian, takaran deterjen, perawatan noda, dan suhu setrika uap." />
<meta name="twitter:image" content="https://lipatrapi-demo.example/assets/images/16-alat-sikat-deterjen.webp" />
```

KODE PENGGANTI:
```html
<meta property="og:title" content="GANTI_JUDUL_OG_STANDAR_PENANGANAN" />
<meta property="og:description" content="GANTI_DESKRIPSI_OG_BISNIS_DAN_HALAMAN" />
<meta property="og:type" content="website" />
<meta property="og:url" content="https://GANTI_DENGAN_DOMAIN_FINAL/pages/standar-penanganan.html" />
<meta property="og:image" content="https://GANTI_DENGAN_DOMAIN_FINAL/assets/images/01-hero-atelier.webp" />
<meta property="og:locale" content="id_ID" />
<meta property="og:locale:alternate" content="en_US" />
<meta name="twitter:card" content="summary_large_image" />
<meta name="twitter:title" content="GANTI_JUDUL_TWITTER_STANDAR_PENANGANAN" />
<meta name="twitter:description" content="GANTI_DESKRIPSI_TWITTER_HALAMAN" />
<meta name="twitter:image" content="https://GANTI_DENGAN_DOMAIN_FINAL/assets/images/01-hero-atelier.webp" />
```
Yang diubah: judul, deskripsi, URL domain final, dan URL gambar preview yang dapat diakses publik.

**Bagian: Favicon — Standar & Penanganan**  
File: `pages/standar-penanganan.html`  
Cari dengan Ctrl+F: `rel="icon"`

KODE SAAT INI:
```html
<link rel="icon" type="image/svg+xml" href="../favicon.svg" />
```

KODE PENGGANTI:
```html
<link rel="icon" type="image/svg+xml" href="../GANTI_NAMA_FAVICON.svg" />
```
Yang diubah: cukup timpa file `favicon.svg` di root atau sesuaikan path jika nama file berbeda.

**Bagian: Heading Utama (H1) — Standar & Penanganan**  
File: `pages/standar-penanganan.html`  
Cari dengan Ctrl+F: `<h1`

KODE SAAT INI:
```html
<h1 data-i18n="std.title">Prosedur Teknis di Balik Setiap Pakaian yang Bersih</h1>
```

KODE PENGGANTI:
```html
<h1 data-i18n="std.title">GANTI_DENGAN_HEADING_UTAMA_HALAMAN</h1>
```
Catatan: pertahankan atribut `data-i18n` dan perbarui teks yang sama di `assets/js/translations.js` (ID & EN).

**Bagian: Contoh Tag Gambar & Alt Text — Standar & Penanganan**  
File: `pages/standar-penanganan.html`  
Cari dengan Ctrl+F: `src="../assets/images/16-alat-sikat-deterjen.webp"`

KODE SAAT INI:
```html
<img src="../assets/images/16-alat-sikat-deterjen.webp" width="800" height="650" alt="Botol cairan deterjen pH netral, sikat kayu, dan kain mikrofiber navy" />
```

KODE PENGGANTI:
```html
<img src="../assets/images/16-alat-sikat-deterjen.webp" width="800" height="650" alt="GANTI_DENGAN_DESKRIPSI_ALT_GAMBAR_YANG_AKURAT" />
```
Yang diubah: hanya nilai `alt` (dan `src` bila mengganti nama file). Pertahankan `width`, `height`, dan `loading`.

**Bagian: Structured Data (JSON-LD) — Standar & Penanganan**: **TIDAK DIGUNAKAN** pada subhalaman ini (schema utama `DryCleaningOrLaundry` ditempatkan terpusat di `index.html`).

---

### Halaman: Paket Langganan (`pages/paket-langganan.html`)

**Bagian: Title Tag — Paket Langganan**  
File: `pages/paket-langganan.html`  
Cari dengan Ctrl+F: `<title>`

KODE SAAT INI:
```html
<title>Paket Langganan Laundry Bulanan &amp; Bisnis — Lipat Rapi</title>
```

KODE PENGGANTI:
```html
<title>GANTI_DENGAN_JUDUL_UNIK_PAKET_LANGGANAN — GANTI_NAMA_BRAND</title>
```
Yang diubah: teks di antara `<title>` dan `</title>`. Pemeriksaan: lihat judul tab browser.

**Bagian: Meta Description — Paket Langganan**  
File: `pages/paket-langganan.html`  
Cari dengan Ctrl+F: `name="description"`

KODE SAAT INI:
```html
<meta name="description" content="Pilihan langganan laundry untuk individu, keluarga, dan operasional kantor atau penginapan dengan jadwal tetap." />
```

KODE PENGGANTI:
```html
<meta name="description" content="GANTI_DENGAN_DESKRIPSI_UNIK_HALAMAN_140_160_KARAKTER" />
```
Yang diubah: hanya nilai `content`. Pemeriksaan: pastikan muncul satu kali di View Source.

**Bagian: Canonical URL & Meta Robots — Paket Langganan**  
File: `pages/paket-langganan.html`  
Cari dengan Ctrl+F: `rel="canonical"`

KODE SAAT INI:
```html
<meta name="robots" content="index, follow" />
<link rel="canonical" href="https://lipatrapi-demo.example/pages/paket-langganan.html" />
```

KODE PENGGANTI:
```html
<meta name="robots" content="index, follow" />
<link rel="canonical" href="https://GANTI_DENGAN_DOMAIN_FINAL/pages/paket-langganan.html" />
```
Yang diubah: ganti `lipatrapi-demo.example` ke domain final HTTPS. Biarkan `index, follow` agar halaman dapat diindeks.

**Bagian: Open Graph & Twitter/X Card — Paket Langganan**  
File: `pages/paket-langganan.html`  
Cari dengan Ctrl+F: `property="og:title"`

KODE SAAT INI:
```html
<meta property="og:title" content="Paket Langganan Laundry — Lipat Rapi" />
<meta property="og:description" content="Paket bulanan personal, rumah tangga, dan bisnis dengan kuota terukur." />
<meta property="og:type" content="website" />
<meta property="og:url" content="https://lipatrapi-demo.example/pages/paket-langganan.html" />
<meta property="og:image" content="https://lipatrapi-demo.example/assets/images/04-rak-handuk-studio.webp" />
<meta property="og:locale" content="id_ID" />
<meta property="og:locale:alternate" content="en_US" />
<meta name="twitter:card" content="summary_large_image" />
<meta name="twitter:title" content="Paket Langganan Laundry — Lipat Rapi" />
<meta name="twitter:description" content="Paket bulanan personal, rumah tangga, dan bisnis dengan kuota terukur." />
<meta name="twitter:image" content="https://lipatrapi-demo.example/assets/images/04-rak-handuk-studio.webp" />
```

KODE PENGGANTI:
```html
<meta property="og:title" content="GANTI_JUDUL_OG_PAKET_LANGGANAN" />
<meta property="og:description" content="GANTI_DESKRIPSI_OG_BISNIS_DAN_HALAMAN" />
<meta property="og:type" content="website" />
<meta property="og:url" content="https://GANTI_DENGAN_DOMAIN_FINAL/pages/paket-langganan.html" />
<meta property="og:image" content="https://GANTI_DENGAN_DOMAIN_FINAL/assets/images/01-hero-atelier.webp" />
<meta property="og:locale" content="id_ID" />
<meta property="og:locale:alternate" content="en_US" />
<meta name="twitter:card" content="summary_large_image" />
<meta name="twitter:title" content="GANTI_JUDUL_TWITTER_PAKET_LANGGANAN" />
<meta name="twitter:description" content="GANTI_DESKRIPSI_TWITTER_HALAMAN" />
<meta name="twitter:image" content="https://GANTI_DENGAN_DOMAIN_FINAL/assets/images/01-hero-atelier.webp" />
```
Yang diubah: judul, deskripsi, URL domain final, dan URL gambar preview yang dapat diakses publik.

**Bagian: Favicon — Paket Langganan**  
File: `pages/paket-langganan.html`  
Cari dengan Ctrl+F: `rel="icon"`

KODE SAAT INI:
```html
<link rel="icon" type="image/svg+xml" href="../favicon.svg" />
```

KODE PENGGANTI:
```html
<link rel="icon" type="image/svg+xml" href="../GANTI_NAMA_FAVICON.svg" />
```
Yang diubah: cukup timpa file `favicon.svg` di root atau sesuaikan path jika nama file berbeda.

**Bagian: Heading Utama (H1) — Paket Langganan**  
File: `pages/paket-langganan.html`  
Cari dengan Ctrl+F: `<h1`

KODE SAAT INI:
```html
<h1 data-i18n="plans.title">Solusi Rutin untuk Individu, Keluarga &amp; Operasional Bisnis</h1>
```

KODE PENGGANTI:
```html
<h1 data-i18n="plans.title">GANTI_DENGAN_HEADING_UTAMA_HALAMAN</h1>
```
Catatan: pertahankan atribut `data-i18n` dan perbarui teks yang sama di `assets/js/translations.js` (ID & EN).

**Bagian: Contoh Tag Gambar & Alt Text — Paket Langganan**  
File: `pages/paket-langganan.html`  
Cari dengan Ctrl+F: `src="../assets/images/04-rak-handuk-studio.webp"`

KODE SAAT INI:
```html
<img src="../assets/images/04-rak-handuk-studio.webp" width="800" height="585" alt="Rak linen putih bersih untuk pelanggan paket langganan" />
```

KODE PENGGANTI:
```html
<img src="../assets/images/04-rak-handuk-studio.webp" width="800" height="585" alt="GANTI_DENGAN_DESKRIPSI_ALT_GAMBAR_YANG_AKURAT" />
```
Yang diubah: hanya nilai `alt` (dan `src` bila mengganti nama file). Pertahankan `width`, `height`, dan `loading`.

**Bagian: Structured Data (JSON-LD) — Paket Langganan**: **TIDAK DIGUNAKAN** pada subhalaman ini (schema utama `DryCleaningOrLaundry` ditempatkan terpusat di `index.html`).

---

### Halaman: Galeri & Fasilitas (`pages/galeri-fasilitas.html`)

**Bagian: Title Tag — Galeri & Fasilitas**  
File: `pages/galeri-fasilitas.html`  
Cari dengan Ctrl+F: `<title>`

KODE SAAT INI:
```html
<title>Galeri &amp; Fasilitas Atelier — Lipat Rapi</title>
```

KODE PENGGANTI:
```html
<title>GANTI_DENGAN_JUDUL_UNIK_GALERI_DAN_FASILITAS — GANTI_NAMA_BRAND</title>
```
Yang diubah: teks di antara `<title>` dan `</title>`. Pemeriksaan: lihat judul tab browser.

**Bagian: Meta Description — Galeri & Fasilitas**  
File: `pages/galeri-fasilitas.html`  
Cari dengan Ctrl+F: `name="description"`

KODE SAAT INI:
```html
<meta name="description" content="Dokumentasi 18 visual mesin stainless, area setrika uap, lipatan linen, perawatan sepatu, dan armada antar-jemput Lipat Rapi." />
```

KODE PENGGANTI:
```html
<meta name="description" content="GANTI_DENGAN_DESKRIPSI_UNIK_HALAMAN_140_160_KARAKTER" />
```
Yang diubah: hanya nilai `content`. Pemeriksaan: pastikan muncul satu kali di View Source.

**Bagian: Canonical URL & Meta Robots — Galeri & Fasilitas**  
File: `pages/galeri-fasilitas.html`  
Cari dengan Ctrl+F: `rel="canonical"`

KODE SAAT INI:
```html
<meta name="robots" content="index, follow" />
<link rel="canonical" href="https://lipatrapi-demo.example/pages/galeri-fasilitas.html" />
```

KODE PENGGANTI:
```html
<meta name="robots" content="index, follow" />
<link rel="canonical" href="https://GANTI_DENGAN_DOMAIN_FINAL/pages/galeri-fasilitas.html" />
```
Yang diubah: ganti `lipatrapi-demo.example` ke domain final HTTPS. Biarkan `index, follow` agar halaman dapat diindeks.

**Bagian: Open Graph & Twitter/X Card — Galeri & Fasilitas**  
File: `pages/galeri-fasilitas.html`  
Cari dengan Ctrl+F: `property="og:title"`

KODE SAAT INI:
```html
<meta property="og:title" content="Galeri &amp; Fasilitas — Lipat Rapi" />
<meta property="og:description" content="18 foto fasilitas atelier, mesin cuci stainless, setrika uap, dan kurir Lipat Rapi dengan Lightbox interaktif." />
<meta property="og:type" content="website" />
<meta property="og:url" content="https://lipatrapi-demo.example/pages/galeri-fasilitas.html" />
<meta property="og:image" content="https://lipatrapi-demo.example/assets/images/01-hero-atelier.webp" />
<meta property="og:locale" content="id_ID" />
<meta property="og:locale:alternate" content="en_US" />
<meta name="twitter:card" content="summary_large_image" />
<meta name="twitter:title" content="Galeri &amp; Fasilitas — Lipat Rapi" />
<meta name="twitter:description" content="18 foto fasilitas atelier Lipat Rapi dengan Lightbox interaktif." />
<meta name="twitter:image" content="https://lipatrapi-demo.example/assets/images/01-hero-atelier.webp" />
```

KODE PENGGANTI:
```html
<meta property="og:title" content="GANTI_JUDUL_OG_GALERI_FASILITAS" />
<meta property="og:description" content="GANTI_DESKRIPSI_OG_BISNIS_DAN_HALAMAN" />
<meta property="og:type" content="website" />
<meta property="og:url" content="https://GANTI_DENGAN_DOMAIN_FINAL/pages/galeri-fasilitas.html" />
<meta property="og:image" content="https://GANTI_DENGAN_DOMAIN_FINAL/assets/images/01-hero-atelier.webp" />
<meta property="og:locale" content="id_ID" />
<meta property="og:locale:alternate" content="en_US" />
<meta name="twitter:card" content="summary_large_image" />
<meta name="twitter:title" content="GANTI_JUDUL_TWITTER_GALERI_FASILITAS" />
<meta name="twitter:description" content="GANTI_DESKRIPSI_TWITTER_HALAMAN" />
<meta name="twitter:image" content="https://GANTI_DENGAN_DOMAIN_FINAL/assets/images/01-hero-atelier.webp" />
```
Yang diubah: judul, deskripsi, URL domain final, dan URL gambar preview yang dapat diakses publik.

**Bagian: Favicon — Galeri & Fasilitas**  
File: `pages/galeri-fasilitas.html`  
Cari dengan Ctrl+F: `rel="icon"`

KODE SAAT INI:
```html
<link rel="icon" type="image/svg+xml" href="../favicon.svg" />
```

KODE PENGGANTI:
```html
<link rel="icon" type="image/svg+xml" href="../GANTI_NAMA_FAVICON.svg" />
```
Yang diubah: cukup timpa file `favicon.svg` di root atau sesuaikan path jika nama file berbeda.

**Bagian: Heading Utama (H1) — Galeri & Fasilitas**  
File: `pages/galeri-fasilitas.html`  
Cari dengan Ctrl+F: `<h1`

KODE SAAT INI:
```html
<h1 data-i18n="gallery.title">Dokumentasi 18 Visual Atelier Lipat Rapi</h1>
```

KODE PENGGANTI:
```html
<h1 data-i18n="gallery.title">GANTI_DENGAN_HEADING_UTAMA_HALAMAN</h1>
```
Catatan: pertahankan atribut `data-i18n` dan perbarui teks yang sama di `assets/js/translations.js` (ID & EN).

**Bagian: Contoh Tag Gambar & Alt Text — Galeri & Fasilitas**  
File: `pages/galeri-fasilitas.html`  
Cari dengan Ctrl+F: `src="../assets/images/01-hero-atelier.webp"`

KODE SAAT INI:
```html
<img src="../assets/images/01-hero-atelier.webp" width="1376" height="768" loading="lazy" alt="Ruang utama atelier Lipat Rapi" />
```

KODE PENGGANTI:
```html
<img src="../assets/images/01-hero-atelier.webp" width="1376" height="768" loading="lazy" alt="GANTI_DENGAN_DESKRIPSI_ALT_GAMBAR_YANG_AKURAT" />
```
Yang diubah: hanya nilai `alt` (dan `src` bila mengganti nama file). Pertahankan `width`, `height`, dan `loading`.

**Bagian: Structured Data (JSON-LD) — Galeri & Fasilitas**: **TIDAK DIGUNAKAN** pada subhalaman ini (schema utama `DryCleaningOrLaundry` ditempatkan terpusat di `index.html`).

---

### Halaman: Testimoni (`pages/testimoni.html`)

**Bagian: Title Tag — Testimoni**  
File: `pages/testimoni.html`  
Cari dengan Ctrl+F: `<title>`

KODE SAAT INI:
```html
<title>Testimoni Pelanggan — Lipat Rapi</title>
```

KODE PENGGANTI:
```html
<title>GANTI_DENGAN_JUDUL_UNIK_TESTIMONI — GANTI_NAMA_BRAND</title>
```
Yang diubah: teks di antara `<title>` dan `</title>`. Pemeriksaan: lihat judul tab browser.

**Bagian: Meta Description — Testimoni**  
File: `pages/testimoni.html`  
Cari dengan Ctrl+F: `name="description"`

KODE SAAT INI:
```html
<meta name="description" content="Kumpulan ulasan contoh pelanggan mengenai kerapian lipatan, ketepatan waktu kurir, dan perawatan pakaian harian." />
```

KODE PENGGANTI:
```html
<meta name="description" content="GANTI_DENGAN_DESKRIPSI_UNIK_HALAMAN_140_160_KARAKTER" />
```
Yang diubah: hanya nilai `content`. Pemeriksaan: pastikan muncul satu kali di View Source.

**Bagian: Canonical URL & Meta Robots — Testimoni**  
File: `pages/testimoni.html`  
Cari dengan Ctrl+F: `rel="canonical"`

KODE SAAT INI:
```html
<meta name="robots" content="index, follow" />
<link rel="canonical" href="https://lipatrapi-demo.example/pages/testimoni.html" />
```

KODE PENGGANTI:
```html
<meta name="robots" content="index, follow" />
<link rel="canonical" href="https://GANTI_DENGAN_DOMAIN_FINAL/pages/testimoni.html" />
```
Yang diubah: ganti `lipatrapi-demo.example` ke domain final HTTPS. Biarkan `index, follow` agar halaman dapat diindeks.

**Bagian: Open Graph & Twitter/X Card — Testimoni**  
File: `pages/testimoni.html`  
Cari dengan Ctrl+F: `property="og:title"`

KODE SAAT INI:
```html
<meta property="og:title" content="Testimoni Pelanggan — Lipat Rapi" />
<meta property="og:description" content="Ulasan contoh pelanggan tentang kualitas lipatan dan ketepatan pengantaran Lipat Rapi." />
<meta property="og:type" content="website" />
<meta property="og:url" content="https://lipatrapi-demo.example/pages/testimoni.html" />
<meta property="og:image" content="https://lipatrapi-demo.example/assets/images/05-tumpukan-linen.webp" />
<meta property="og:locale" content="id_ID" />
<meta property="og:locale:alternate" content="en_US" />
<meta name="twitter:card" content="summary_large_image" />
<meta name="twitter:title" content="Testimoni Pelanggan — Lipat Rapi" />
<meta name="twitter:description" content="Ulasan contoh pelanggan Lipat Rapi." />
<meta name="twitter:image" content="https://lipatrapi-demo.example/assets/images/05-tumpukan-linen.webp" />
```

KODE PENGGANTI:
```html
<meta property="og:title" content="GANTI_JUDUL_OG_TESTIMONI" />
<meta property="og:description" content="GANTI_DESKRIPSI_OG_BISNIS_DAN_HALAMAN" />
<meta property="og:type" content="website" />
<meta property="og:url" content="https://GANTI_DENGAN_DOMAIN_FINAL/pages/testimoni.html" />
<meta property="og:image" content="https://GANTI_DENGAN_DOMAIN_FINAL/assets/images/01-hero-atelier.webp" />
<meta property="og:locale" content="id_ID" />
<meta property="og:locale:alternate" content="en_US" />
<meta name="twitter:card" content="summary_large_image" />
<meta name="twitter:title" content="GANTI_JUDUL_TWITTER_TESTIMONI" />
<meta name="twitter:description" content="GANTI_DESKRIPSI_TWITTER_HALAMAN" />
<meta name="twitter:image" content="https://GANTI_DENGAN_DOMAIN_FINAL/assets/images/01-hero-atelier.webp" />
```
Yang diubah: judul, deskripsi, URL domain final, dan URL gambar preview yang dapat diakses publik.

**Bagian: Favicon — Testimoni**  
File: `pages/testimoni.html`  
Cari dengan Ctrl+F: `rel="icon"`

KODE SAAT INI:
```html
<link rel="icon" type="image/svg+xml" href="../favicon.svg" />
```

KODE PENGGANTI:
```html
<link rel="icon" type="image/svg+xml" href="../GANTI_NAMA_FAVICON.svg" />
```
Yang diubah: cukup timpa file `favicon.svg` di root atau sesuaikan path jika nama file berbeda.

**Bagian: Heading Utama (H1) — Testimoni**  
File: `pages/testimoni.html`  
Cari dengan Ctrl+F: `<h1`

KODE SAAT INI:
```html
<h1 data-i18n="testi.title">Pengalaman Nyata dalam Merawat Pakaian Sehari-Hari</h1>
```

KODE PENGGANTI:
```html
<h1 data-i18n="testi.title">GANTI_DENGAN_HEADING_UTAMA_HALAMAN</h1>
```
Catatan: pertahankan atribut `data-i18n` dan perbarui teks yang sama di `assets/js/translations.js` (ID & EN).

**Bagian: Contoh Tag Gambar & Alt Text — Testimoni**  
File: `pages/testimoni.html`  
Cari dengan Ctrl+F: `src="../assets/images/05-tumpukan-linen.webp"`

KODE SAAT INI:
```html
<img src="../assets/images/05-tumpukan-linen.webp" width="1200" height="896" loading="lazy" alt="Tumpukan pakaian terlipat rapi tiga warna" />
```

KODE PENGGANTI:
```html
<img src="../assets/images/05-tumpukan-linen.webp" width="1200" height="896" loading="lazy" alt="GANTI_DENGAN_DESKRIPSI_ALT_GAMBAR_YANG_AKURAT" />
```
Yang diubah: hanya nilai `alt` (dan `src` bila mengganti nama file). Pertahankan `width`, `height`, dan `loading`.

**Bagian: Structured Data (JSON-LD) — Testimoni**: **TIDAK DIGUNAKAN** pada subhalaman ini (schema utama `DryCleaningOrLaundry` ditempatkan terpusat di `index.html`).

---

### Halaman: Promo (`pages/promo.html`)

**Bagian: Title Tag — Promo**  
File: `pages/promo.html`  
Cari dengan Ctrl+F: `<title>`

KODE SAAT INI:
```html
<title>Promo &amp; Voucher Laundry — Lipat Rapi</title>
```

KODE PENGGANTI:
```html
<title>GANTI_DENGAN_JUDUL_UNIK_PROMO — GANTI_NAMA_BRAND</title>
```
Yang diubah: teks di antara `<title>` dan `</title>`. Pemeriksaan: lihat judul tab browser.

**Bagian: Meta Description — Promo**  
File: `pages/promo.html`  
Cari dengan Ctrl+F: `name="description"`

KODE SAAT INI:
```html
<meta name="description" content="Daftar promo demo, kode voucher aktif, periode berlaku, dan ketentuan penggunaan layanan Lipat Rapi." />
```

KODE PENGGANTI:
```html
<meta name="description" content="GANTI_DENGAN_DESKRIPSI_UNIK_HALAMAN_140_160_KARAKTER" />
```
Yang diubah: hanya nilai `content`. Pemeriksaan: pastikan muncul satu kali di View Source.

**Bagian: Canonical URL & Meta Robots — Promo**  
File: `pages/promo.html`  
Cari dengan Ctrl+F: `rel="canonical"`

KODE SAAT INI:
```html
<meta name="robots" content="index, follow" />
<link rel="canonical" href="https://lipatrapi-demo.example/pages/promo.html" />
```

KODE PENGGANTI:
```html
<meta name="robots" content="index, follow" />
<link rel="canonical" href="https://GANTI_DENGAN_DOMAIN_FINAL/pages/promo.html" />
```
Yang diubah: ganti `lipatrapi-demo.example` ke domain final HTTPS. Biarkan `index, follow` agar halaman dapat diindeks.

**Bagian: Open Graph & Twitter/X Card — Promo**  
File: `pages/promo.html`  
Cari dengan Ctrl+F: `property="og:title"`

KODE SAAT INI:
```html
<meta property="og:title" content="Promo &amp; Voucher — Lipat Rapi" />
<meta property="og:description" content="Kode voucher demo, potongan pelanggan baru, dan bundling akhir pekan Lipat Rapi." />
<meta property="og:type" content="website" />
<meta property="og:url" content="https://lipatrapi-demo.example/pages/promo.html" />
<meta property="og:image" content="https://lipatrapi-demo.example/assets/images/07-linen-navy-eucalyptus.webp" />
<meta property="og:locale" content="id_ID" />
<meta property="og:locale:alternate" content="en_US" />
<meta name="twitter:card" content="summary_large_image" />
<meta name="twitter:title" content="Promo &amp; Voucher — Lipat Rapi" />
<meta name="twitter:description" content="Kode voucher demo dan penawaran bundling Lipat Rapi." />
<meta name="twitter:image" content="https://lipatrapi-demo.example/assets/images/07-linen-navy-eucalyptus.webp" />
```

KODE PENGGANTI:
```html
<meta property="og:title" content="GANTI_JUDUL_OG_PROMO" />
<meta property="og:description" content="GANTI_DESKRIPSI_OG_BISNIS_DAN_HALAMAN" />
<meta property="og:type" content="website" />
<meta property="og:url" content="https://GANTI_DENGAN_DOMAIN_FINAL/pages/promo.html" />
<meta property="og:image" content="https://GANTI_DENGAN_DOMAIN_FINAL/assets/images/01-hero-atelier.webp" />
<meta property="og:locale" content="id_ID" />
<meta property="og:locale:alternate" content="en_US" />
<meta name="twitter:card" content="summary_large_image" />
<meta name="twitter:title" content="GANTI_JUDUL_TWITTER_PROMO" />
<meta name="twitter:description" content="GANTI_DESKRIPSI_TWITTER_HALAMAN" />
<meta name="twitter:image" content="https://GANTI_DENGAN_DOMAIN_FINAL/assets/images/01-hero-atelier.webp" />
```
Yang diubah: judul, deskripsi, URL domain final, dan URL gambar preview yang dapat diakses publik.

**Bagian: Favicon — Promo**  
File: `pages/promo.html`  
Cari dengan Ctrl+F: `rel="icon"`

KODE SAAT INI:
```html
<link rel="icon" type="image/svg+xml" href="../favicon.svg" />
```

KODE PENGGANTI:
```html
<link rel="icon" type="image/svg+xml" href="../GANTI_NAMA_FAVICON.svg" />
```
Yang diubah: cukup timpa file `favicon.svg` di root atau sesuaikan path jika nama file berbeda.

**Bagian: Heading Utama (H1) — Promo**  
File: `pages/promo.html`  
Cari dengan Ctrl+F: `<h1`

KODE SAAT INI:
```html
<h1 data-i18n="promo.title">Penawaran Terjadwal &amp; Kode Voucher Demo</h1>
```

KODE PENGGANTI:
```html
<h1 data-i18n="promo.title">GANTI_DENGAN_HEADING_UTAMA_HALAMAN</h1>
```
Catatan: pertahankan atribut `data-i18n` dan perbarui teks yang sama di `assets/js/translations.js` (ID & EN).

**Bagian: Contoh Tag Gambar & Alt Text — Promo**  
File: `pages/promo.html`  
Cari dengan Ctrl+F: `src="../assets/images/07-linen-navy-eucalyptus.webp"`

KODE SAAT INI:
```html
<img src="../assets/images/07-linen-navy-eucalyptus.webp" width="800" height="667" alt="Handuk katun navy rapi dengan aksen daun eucalyptus" />
```

KODE PENGGANTI:
```html
<img src="../assets/images/07-linen-navy-eucalyptus.webp" width="800" height="667" alt="GANTI_DENGAN_DESKRIPSI_ALT_GAMBAR_YANG_AKURAT" />
```
Yang diubah: hanya nilai `alt` (dan `src` bila mengganti nama file). Pertahankan `width`, `height`, dan `loading`.

**Bagian: Structured Data (JSON-LD) — Promo**: **TIDAK DIGUNAKAN** pada subhalaman ini (schema utama `DryCleaningOrLaundry` ditempatkan terpusat di `index.html`).

---

## D. Panduan Penggantian `sitemap.xml` & `robots.txt`

File: `robots.txt`  
Cari dengan Ctrl+F: `Sitemap:`

KODE SAAT INI:
```html
User-agent: *
Allow: /

Sitemap: https://lipatrapi-demo.example/sitemap.xml
```
KODE PENGGANTI:
```html
User-agent: *
Allow: /

Sitemap: https://GANTI_DENGAN_DOMAIN_FINAL/sitemap.xml
```

Pada `sitemap.xml`, gunakan `Ctrl+F` untuk `lipatrapi-demo.example` dan ganti seluruh 12 kemunculan dengan domain final HTTPS pelanggan (tanpa `/` di akhir). Setelah tayang, ajukan `sitemap.xml` melalui Google Search Console milik pemilik domain.

## E. Lokasi Penggantian Metadata Bilingual di JavaScript

File: `assets/js/translations.js`  
Cari dengan Ctrl+F: `"meta.home.title"`

Setiap kunci `meta.<halaman>.title` dan `meta.<halaman>.desc` pada blok `id` dan `en` otomatis menimpa `<title>` dan `<meta name="description">` saat pengguna menekan tombol bahasa `ID` / `EN`. Pastikan Anda memperbarui nilai di kedua blok agar metadata tetap sinkron.
