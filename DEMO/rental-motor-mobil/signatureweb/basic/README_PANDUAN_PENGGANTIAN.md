# Panduan Penggantian Website — Kelana Wheels (D076 · Rental Mobil)

Panduan praktis ini cocok 100% dengan file aktual di dalam `KELANA_WHEELS_WEBSITE/` (fokus **Rental Mobil**). Setiap potongan `KODE SAAT INI` disalin langsung (*verbatim*) dari file sumber final agar Anda dapat mencarinya menggunakan **Ctrl+F** tanpa menebak-nebak.

## Ringkasan Status Penggantian
- **WAJIB DIGANTI / WAJIB DIISI:** Identitas bisnis, nomor WhatsApp, alamat, email, media sosial, domain `kelanawheels.example`, tarif sewa mobil, syarat SIM A/deposit final, foto armada mobil asli, dan metadata SEO.
- **OPSIONAL / JIKA DIMILIKI PELANGGAN:** Akun Google Analytics / Tag Manager, Google Search Console, Google Business Profile.
- **SUDAH DIKONFIGURASI:** Layout retro-modern responsif 8 halaman, sistem bilingual ID/EN (`localStorage`), Lightbox, filter katalog mobil, kalkulator estimasi frontend, FAQ accordion, dan embed Google Maps demo.
- **MEMBUTUHKAN AKUN, AKSES, DATA, ATAU LAYANAN PIHAK KETIGA:** Domain kustom, SSL/HTTPS hosting, pin resmi Google Maps jika ingin kustomisasi lanjut, serta layanan form-backend bila ingin pengiriman email otomatis.
- **TIDAK DIGUNAKAN / TIDAK TERMASUK DALAM WEBSITE INI:** Database, login/registrasi, dashboard admin, booking otomatis *real-time*, payment gateway, CMS, dan analytics/pixel.

---

## 1. Identitas & Konfigurasi Pusat (`KELANA_CONFIG`)
- **Status:** WAJIB DIGANTI
- **File aktual:** `assets/js/translations.js`
- **Cari dengan Ctrl+F:** `window.KELANA_CONFIG`

KODE SAAT INI:
```js
window.KELANA_CONFIG = {
  brandName: "Kelana Wheels",
  city: "Denpasar Selatan, Bali",
  address: "Jl. Bypass Ngurah Rai No. 112, Denpasar Selatan, Bali 80222 (Alamat Demo)",
  coordinates: "08.6705° S · 115.2126° E",
  whatsappNumber: "6281355667788",
  whatsappDisplay: "+62 813-5566-7788",
  phoneDisplay: "+62 361-555-0176",
  email: "halo@kelanawheels.example",
  domain: "https://kelanawheels.example",
  hoursId: "Setiap hari, 07.00 – 21.00 WITA",
  hoursEn: "Daily, 07:00 – 21:00 WITA",
  instagramUrl: "https://instagram.com/kelanawheels.demo",
  mapsUrl: "https://maps.google.com/?q=Jl.+Bypass+Ngurah+Rai+Denpasar+Selatan+Bali",
  storageKey: "kelana_wheels_lang",
  defaultLang: "id"
};
```

KODE PENGGANTI:
```js
window.KELANA_CONFIG = {
  brandName: "GANTI_NAMA_BRAND",
  city: "GANTI_KOTA_PROVINSI",
  address: "GANTI_ALAMAT_LENGKAP_BISNIS",
  coordinates: "GANTI_KOORDINAT_LOKASI",
  whatsappNumber: "628XXXXXXXXXX",
  whatsappDisplay: "+62 8XX-XXXX-XXXX",
  phoneDisplay: "+62 XXX-XXXX-XXXX",
  email: "halo@GANTI_DOMAIN_FINAL",
  domain: "https://GANTI_DOMAIN_FINAL",
  hoursId: "GANTI_JAM_OPERASIONAL_ID",
  hoursEn: "GANTI_JAM_OPERASIONAL_EN",
  instagramUrl: "https://instagram.com/GANTI_USERNAME",
  mapsUrl: "GANTI_TAUTAN_GOOGLE_MAPS",
  storageKey: "kelana_wheels_lang",
  defaultLang: "id"
};
```

## 2. Data Armada Mobil & Kamus Bilingual (ID / EN)
- **Status:** WAJIB DIGANTI
- **File aktual:** `assets/js/translations.js`
- **Cari dengan Ctrl+F:** `window.KELANA_FLEET` dan `window.KELANA_I18N`
- Bahasa default adalah **Bahasa Indonesia (`id`)** dan disimpan di `localStorage` kunci `kelana_wheels_lang`.
- Setiap perubahan nama mobil, harga, syarat, FAQ, atau pesan formulir wajib diperbarui pada kedua blok (`id` dan `en`) agar selaras.
- Sinkronkan tarif dasar di `window.KELANA_FLEET`, kartu katalog (`pages/katalog-kendaraan.html`), serta biaya tambahan (`data-addon-price`) di `pages/detail-kendaraan.html`.

## 3. Daftar 10 Foto Mobil Lokal & Alt Text (Batas Tepat 10 Foto)
- **Status:** WAJIB DIGANTI (ganti dengan foto armada mobil asli atau pastikan lisensi stok komersial)
- **Aturan keras paket:** Di `assets/images/` terdapat **tepat 10 file JPEG**, dan di seluruh 8 file HTML terdapat **tepat 10 tag `<img>` statis** (1:1 tanpa duplikasi). Halaman `pages/detail-kendaraan.html` memuat gambar mobil yang dipilih secara dinamis via JavaScript dari file yang sama.

| # | Nama File (`assets/images/`) | Dipakai Statis Di HTML | Keterangan Visual Demo |
|---|---|---|---|
| 1 | `01-hero-coastal-drive.jpg` | `index.html` | Campervan kuning retro di jalan terbuka berlatar tebing batu |
| 2 | `02-car-crossover-touring.jpg` | `pages/katalog-kendaraan.html` (KW-01) | Crossover putih AWD di jalur dataran tinggi berkabut |
| 3 | `03-car-grand-coupe.jpg` | `pages/katalog-kendaraan.html` (KW-02) | Grand coupe biru metalik tampak samping |
| 4 | `04-car-touring-wagon.jpg` | `pages/katalog-kendaraan.html` (KW-03) | Touring estate wagon gelap saat senja |
| 5 | `05-car-city-hatchback.jpg` | `pages/katalog-kendaraan.html` (KW-04) | Hatchback kompak retro biru pucat |
| 6 | `06-car-suv-adventure.jpg` | `pages/katalog-kendaraan.html` (KW-05) | SUV putih 7 penumpang di jalur perbukitan |
| 7 | `07-car-sedan-executive.jpg` | `pages/katalog-kendaraan.html` (KW-06) | Sedan eksekutif biru pucat di jalan pesisir |
| 8 | `08-interior-cockpit-detail.jpg` | `pages/tentang-rental.html` | Coupe fastback gelap tampak belakang di jalan tol |
| 9 | `09-delivery-airport-pickup.jpg` | `pages/layanan-antar-jemput.html` | Tangan pengemudi memegang kemudi mobil saat senja |
| 10 | `10-roadtrip-route-scenic.jpg` | `pages/paket-sewa.html` | Jalan raya ngarai berliku menuju pegunungan |

Catatan: Sumber foto demo berasal dari stok bebas akses Unsplash (diunduh lokal). Pemilik wajib memverifikasi kesesuaian merek/lisensi sebelum penggunaan komersial atau menggantinya dengan foto armada asli.

## 4. Embed Google Maps
File: `pages/layanan-antar-jemput.html` (serupa di `pages/panduan-penyewaan.html`)  
Cari dengan Ctrl+F: `class="map-frame`
```html
<iframe class="map-frame reveal" title="Peta Lokasi Kelana Wheels Denpasar Selatan" loading="lazy" referrerpolicy="no-referrer-when-downgrade" src="https://maps.google.com/maps?q=Jl.+Bypass+Ngurah+Rai+Denpasar+Selatan+Bali&amp;t=&amp;z=13&amp;ie=UTF8&amp;iwloc=&amp;output=embed"></iframe>
```
Ganti parameter `q=...` dengan alamat atau pin koordinat resmi bisnis Anda.

## 5. Data Khusus Kategori (Rental Mobil)
- Armada mobil: merek/model, tahun, tipe bodi (`suv` / `sedan`), transmisi (`automatic` / `manual`), kapasitas kursi, mesin, kapasitas koper, dan bahan bakar (`window.KELANA_FLEET`).
- Tarif: harian, mingguan, bulanan, tambahan GPS/Wi-Fi, kursi anak, sopir pribadi, serta tabel biaya antar-jemput.
- Persyaratan: KTP/paspor, SIM A aktif / SIM Internasional, usia minimal 21 tahun, nominal deposit jaminan mobil, batas area pulau, serta larangan merokok di kabin.

---

## 6. Panduan SEO On-Page & Potongan Kode Asli (Verbatim per Halaman)

### Halaman: `index.html` — Beranda Rental

Bagian: A. Title Tag — Beranda Rental  
File: `index.html`  
Cari dengan Ctrl+F: `<title>`
KODE SAAT INI:
```html
<title>Kelana Wheels — Rental Mobil Grand Touring di Bali</title>
```
KODE PENGGANTI:
```html
<title>GANTI_JUDUL_UNIK_BERANDA_RENTAL — GANTI_NAMA_BRAND</title>
```

Bagian: B. Meta Description — Beranda Rental  
File: `index.html`  
Cari dengan Ctrl+F: `name="description"`
KODE SAAT INI:
```html
<meta name="description" content="Kelana Wheels (demo) menyediakan layanan rental mobil hatchback retro, crossover AWD, touring wagon, SUV keluarga 7 kursi, dan sedan eksekutif di Denpasar Selatan, Bali.">
```
KODE PENGGANTI:
```html
<meta name="description" content="GANTI_DENGAN_DESKRIPSI_UNIK_HALAMAN_140_160_KARAKTER">
```

Bagian: C & D. Canonical URL & Meta Robots — Beranda Rental  
File: `index.html`  
Cari dengan Ctrl+F: `rel="canonical"`
KODE SAAT INI:
```html
<meta name="robots" content="index, follow">
<link rel="canonical" href="https://kelanawheels.example/">
```
KODE PENGGANTI:
```html
<meta name="robots" content="index, follow">
<link rel="canonical" href="https://GANTI_DOMAIN_FINAL/">
```

Bagian: E. Open Graph — Beranda Rental  
File: `index.html`  
Cari dengan Ctrl+F: `property="og:title"`
KODE SAAT INI:
```html
<meta property="og:title" content="Kelana Wheels — Rental Mobil Grand Touring di Bali">
<meta property="og:description" content="Armada mobil terawat dengan pilihan sewa harian, mingguan, dan bulanan serta layanan antar-jemput bandara dan hotel di Bali.">
<meta property="og:type" content="website">
<meta property="og:url" content="https://kelanawheels.example/">
<meta property="og:image" content="https://kelanawheels.example/assets/images/01-hero-coastal-drive.jpg">
<meta property="og:locale" content="id_ID">
<meta property="og:locale:alternate" content="en_US">
```
KODE PENGGANTI:
```html
<meta property="og:title" content="GANTI_JUDUL_UNIK_BERANDA_RENTAL">
<meta property="og:description" content="GANTI_DESKRIPSI_SINGKAT_SOSIAL">
<meta property="og:type" content="website">
<meta property="og:url" content="https://GANTI_DOMAIN_FINAL/">
<meta property="og:image" content="https://GANTI_DOMAIN_FINAL/assets/images/GANTI_GAMBAR_OG.jpg">
<meta property="og:locale" content="id_ID">
<meta property="og:locale:alternate" content="en_US">
```

Bagian: F. Twitter/X Card — Beranda Rental  
File: `index.html`  
Cari dengan Ctrl+F: `name="twitter:card"`
KODE SAAT INI:
```html
<meta name="twitter:card" content="summary_large_image">
<meta name="twitter:title" content="Kelana Wheels — Rental Mobil Grand Touring di Bali">
<meta name="twitter:description" content="Pilihan mobil terawat untuk perjalanan di Bali dengan tarif transparan dan konfirmasi cepat.">
<meta name="twitter:image" content="https://kelanawheels.example/assets/images/01-hero-coastal-drive.jpg">
```

Bagian: G. Heading Utama (`<h1>`) — Beranda Rental  
File: `index.html`  
Cari dengan Ctrl+F: `<h1 `
KODE SAAT INI:
```html
<h1 class="kw-display" data-i18n-html="home_title">Jalan terbuka dimulai dari <em>mobil yang terawat</em>.</h1>
```
Catatan: perbarui juga kunci `data-i18n-html` terkait di `assets/js/translations.js` (ID & EN).

Bagian: H. Gambar & Alt Text — Beranda Rental  
File: `index.html`  
Jumlah tag `<img>` statis: **1**
KODE SAAT INI:
```html
<img src="./assets/images/01-hero-coastal-drive.jpg" data-gallery-id="img-01" width="1400" height="990" alt="Campervan kuning bergaya retro melaju di jalan raya terbuka berlatar tebing batu merah dan langit biru pucat">
```
KODE PENGGANTI (sesuaikan `alt` & sinkronkan `window.KELANA_GALLERY`):
```html
<img src="./assets/images/01-hero-coastal-drive.jpg" data-gallery-id="img-01" width="1400" height="990" alt="GANTI_DESKRIPSI_ALT_GAMBAR_YANG_AKURAT">
```

Bagian: J. Favicon — Beranda Rental (`index.html`)  
```html
<link rel="icon" type="image/svg+xml" href="./favicon.svg">
```

Bagian: I. Structured Data / JSON-LD — Beranda (`index.html`)  
Cari dengan Ctrl+F: `application/ld+json`
KODE SAAT INI:
```html
<script type="application/ld+json">
  {
    "@context": "https://schema.org",
    "@type": "AutoRental",
    "name": "Kelana Wheels",
    "description": "Demo layanan rental mobil di Denpasar Selatan, Bali.",
    "url": "https://kelanawheels.example/",
    "image": "https://kelanawheels.example/assets/images/01-hero-coastal-drive.jpg",
    "telephone": "+62-813-5566-7788",
    "email": "halo@kelanawheels.example",
    "address": {
      "@type": "PostalAddress",
      "streetAddress": "Jl. Bypass Ngurah Rai No. 112",
      "addressLocality": "Denpasar Selatan",
      "addressRegion": "Bali",
      "postalCode": "80222",
      "addressCountry": "ID"
    },
    "openingHours": "Mo-Su 07:00-21:00"
  }
  </script>
```

---

### Halaman: `pages/tentang-rental.html` — Tentang Rental

Bagian: A. Title Tag — Tentang Rental  
File: `pages/tentang-rental.html`  
Cari dengan Ctrl+F: `<title>`
KODE SAAT INI:
```html
<title>Tentang Rental — Kelana Wheels Bali</title>
```
KODE PENGGANTI:
```html
<title>GANTI_JUDUL_UNIK_TENTANG_RENTAL — GANTI_NAMA_BRAND</title>
```

Bagian: B. Meta Description — Tentang Rental  
File: `pages/tentang-rental.html`  
Cari dengan Ctrl+F: `name="description"`
KODE SAAT INI:
```html
<meta name="description" content="Kenali profil, prinsip perawatan armada, jam operasional, dan jangkauan layanan rental mobil Kelana Wheels di Denpasar Selatan, Bali.">
```
KODE PENGGANTI:
```html
<meta name="description" content="GANTI_DENGAN_DESKRIPSI_UNIK_HALAMAN_140_160_KARAKTER">
```

Bagian: C & D. Canonical URL & Meta Robots — Tentang Rental  
File: `pages/tentang-rental.html`  
Cari dengan Ctrl+F: `rel="canonical"`
KODE SAAT INI:
```html
<meta name="robots" content="index, follow">
<link rel="canonical" href="https://kelanawheels.example/pages/tentang-rental.html">
```
KODE PENGGANTI:
```html
<meta name="robots" content="index, follow">
<link rel="canonical" href="https://GANTI_DOMAIN_FINAL/pages/tentang-rental.html">
```

Bagian: E. Open Graph — Tentang Rental  
File: `pages/tentang-rental.html`  
Cari dengan Ctrl+F: `property="og:title"`
KODE SAAT INI:
```html
<meta property="og:title" content="Tentang Rental — Kelana Wheels Bali">
<meta property="og:description" content="Profil penyedia, standar pemeriksaan teknis, dan area operasional Kelana Wheels.">
<meta property="og:type" content="website">
<meta property="og:url" content="https://kelanawheels.example/pages/tentang-rental.html">
<meta property="og:image" content="https://kelanawheels.example/assets/images/08-interior-cockpit-detail.jpg">
<meta property="og:locale" content="id_ID">
<meta property="og:locale:alternate" content="en_US">
```
KODE PENGGANTI:
```html
<meta property="og:title" content="GANTI_JUDUL_UNIK_TENTANG_RENTAL">
<meta property="og:description" content="GANTI_DESKRIPSI_SINGKAT_SOSIAL">
<meta property="og:type" content="website">
<meta property="og:url" content="https://GANTI_DOMAIN_FINAL/pages/tentang-rental.html">
<meta property="og:image" content="https://GANTI_DOMAIN_FINAL/assets/images/GANTI_GAMBAR_OG.jpg">
<meta property="og:locale" content="id_ID">
<meta property="og:locale:alternate" content="en_US">
```

Bagian: F. Twitter/X Card — Tentang Rental  
File: `pages/tentang-rental.html`  
Cari dengan Ctrl+F: `name="twitter:card"`
KODE SAAT INI:
```html
<meta name="twitter:card" content="summary_large_image">
<meta name="twitter:title" content="Tentang Rental — Kelana Wheels Bali">
<meta name="twitter:description" content="Profil penyedia, standar pemeriksaan teknis, dan area operasional Kelana Wheels.">
<meta name="twitter:image" content="https://kelanawheels.example/assets/images/08-interior-cockpit-detail.jpg">
```

Bagian: G. Heading Utama (`<h1>`) — Tentang Rental  
File: `pages/tentang-rental.html`  
Cari dengan Ctrl+F: `<h1 `
KODE SAAT INI:
```html
<h1 class="kw-display" data-i18n-html="about_title">Menjaga perjalanan terasa <em>tenang dan terukur</em>.</h1>
```
Catatan: perbarui juga kunci `data-i18n-html` terkait di `assets/js/translations.js` (ID & EN).

Bagian: H. Gambar & Alt Text — Tentang Rental  
File: `pages/tentang-rental.html`  
Jumlah tag `<img>` statis: **1**
KODE SAAT INI:
```html
<img src="../assets/images/08-interior-cockpit-detail.jpg" data-gallery-id="img-08" width="1200" height="800" loading="lazy" alt="Mobil coupe fastback gelap melaju di jalan tol dari sudut belakang tiga perempat">
```
KODE PENGGANTI (sesuaikan `alt` & sinkronkan `window.KELANA_GALLERY`):
```html
<img src="../assets/images/08-interior-cockpit-detail.jpg" data-gallery-id="img-08" width="1200" height="800" loading="lazy" alt="GANTI_DESKRIPSI_ALT_GAMBAR_YANG_AKURAT">
```

Bagian: J. Favicon — Tentang Rental (`pages/tentang-rental.html`)  
```html
<link rel="icon" type="image/svg+xml" href="../favicon.svg">
```

Bagian: I. Structured Data / JSON-LD — Tentang Rental: **TIDAK DIGUNAKAN**.

Bagian: K. Breadcrumb (`pages/tentang-rental.html`)  
```html
<nav class="breadcrumb" aria-label="Breadcrumb">
          <a href="../index.html" data-i18n="bc_home">Beranda</a>
          <span class="breadcrumb-sep">/</span>
          <span data-i18n="about_bc">Tentang Rental</span>
        </nav>
```

---

### Halaman: `pages/katalog-kendaraan.html` — Katalog Mobil

Bagian: A. Title Tag — Katalog Mobil  
File: `pages/katalog-kendaraan.html`  
Cari dengan Ctrl+F: `<title>`
KODE SAAT INI:
```html
<title>Katalog Mobil — Kelana Wheels Bali</title>
```
KODE PENGGANTI:
```html
<title>GANTI_JUDUL_UNIK_KATALOG_MOBIL — GANTI_NAMA_BRAND</title>
```

Bagian: B. Meta Description — Katalog Mobil  
File: `pages/katalog-kendaraan.html`  
Cari dengan Ctrl+F: `name="description"`
KODE SAAT INI:
```html
<meta name="description" content="Jelajahi 6 pilihan armada mobil demo Kelana Wheels: crossover AWD, grand coupe, touring wagon, hatchback retro, SUV 7 kursi, dan sedan eksekutif.">
```
KODE PENGGANTI:
```html
<meta name="description" content="GANTI_DENGAN_DESKRIPSI_UNIK_HALAMAN_140_160_KARAKTER">
```

Bagian: C & D. Canonical URL & Meta Robots — Katalog Mobil  
File: `pages/katalog-kendaraan.html`  
Cari dengan Ctrl+F: `rel="canonical"`
KODE SAAT INI:
```html
<meta name="robots" content="index, follow">
<link rel="canonical" href="https://kelanawheels.example/pages/katalog-kendaraan.html">
```
KODE PENGGANTI:
```html
<meta name="robots" content="index, follow">
<link rel="canonical" href="https://GANTI_DOMAIN_FINAL/pages/katalog-kendaraan.html">
```

Bagian: E. Open Graph — Katalog Mobil  
File: `pages/katalog-kendaraan.html`  
Cari dengan Ctrl+F: `property="og:title"`
KODE SAAT INI:
```html
<meta property="og:title" content="Katalog Mobil — Kelana Wheels Bali">
<meta property="og:description" content="Filter armada mobil berdasarkan tipe bodi dan transmisi lengkap dengan estimasi tarif harian.">
<meta property="og:type" content="website">
<meta property="og:url" content="https://kelanawheels.example/pages/katalog-kendaraan.html">
<meta property="og:image" content="https://kelanawheels.example/assets/images/05-car-city-hatchback.jpg">
<meta property="og:locale" content="id_ID">
<meta property="og:locale:alternate" content="en_US">
```
KODE PENGGANTI:
```html
<meta property="og:title" content="GANTI_JUDUL_UNIK_KATALOG_MOBIL">
<meta property="og:description" content="GANTI_DESKRIPSI_SINGKAT_SOSIAL">
<meta property="og:type" content="website">
<meta property="og:url" content="https://GANTI_DOMAIN_FINAL/pages/katalog-kendaraan.html">
<meta property="og:image" content="https://GANTI_DOMAIN_FINAL/assets/images/GANTI_GAMBAR_OG.jpg">
<meta property="og:locale" content="id_ID">
<meta property="og:locale:alternate" content="en_US">
```

Bagian: F. Twitter/X Card — Katalog Mobil  
File: `pages/katalog-kendaraan.html`  
Cari dengan Ctrl+F: `name="twitter:card"`
KODE SAAT INI:
```html
<meta name="twitter:card" content="summary_large_image">
<meta name="twitter:title" content="Katalog Mobil — Kelana Wheels Bali">
<meta name="twitter:description" content="Daftar 6 armada mobil demo Kelana Wheels di Bali.">
<meta name="twitter:image" content="https://kelanawheels.example/assets/images/05-car-city-hatchback.jpg">
```

Bagian: G. Heading Utama (`<h1>`) — Katalog Mobil  
File: `pages/katalog-kendaraan.html`  
Cari dengan Ctrl+F: `<h1 `
KODE SAAT INI:
```html
<h1 class="kw-display" data-i18n-html="cat_title">Pilih mobil sesuai <em>medan &amp; rombongan</em>.</h1>
```
Catatan: perbarui juga kunci `data-i18n-html` terkait di `assets/js/translations.js` (ID & EN).

Bagian: H. Gambar & Alt Text — Katalog Mobil  
File: `pages/katalog-kendaraan.html`  
Jumlah tag `<img>` statis: **6**
KODE SAAT INI:
```html
<img src="../assets/images/02-car-crossover-touring.jpg" data-gallery-id="img-02" width="1200" height="900" loading="lazy" alt="Mobil crossover putih penggerak semua roda berhenti di jalur dataran tinggi berkabut">
<img src="../assets/images/03-car-grand-coupe.jpg" data-gallery-id="img-03" width="1200" height="900" loading="lazy" alt="Mobil grand coupe biru metalik tampak samping di depan garasi dinding batu abu-abu">
<img src="../assets/images/04-car-touring-wagon.jpg" data-gallery-id="img-04" width="1200" height="900" loading="lazy" alt="Mobil touring wagon gelap dari sudut depan saat senja di jalanan pedesaan terbuka">
<img src="../assets/images/05-car-city-hatchback.jpg" data-gallery-id="img-05" width="1200" height="800" loading="lazy" alt="Mobil hatchback kompak biru pucat bergaya retro terparkir di samping dinding batu">
<img src="../assets/images/06-car-suv-adventure.jpg" data-gallery-id="img-06" width="1200" height="800" loading="lazy" alt="Mobil SUV putih kapasitas 7 penumpang di jalur kerikil perbukitan batu merah">
<img src="../assets/images/07-car-sedan-executive.jpg" data-gallery-id="img-07" width="1200" height="800" loading="lazy" alt="Sedan eksekutif biru pucat metalik melaju di jalan pesisir berbaris pohon palem">
```
KODE PENGGANTI (sesuaikan `alt` & sinkronkan `window.KELANA_GALLERY`):
```html
<img src="../assets/images/02-car-crossover-touring.jpg" data-gallery-id="img-02" width="1200" height="900" loading="lazy" alt="GANTI_DESKRIPSI_ALT_GAMBAR_YANG_AKURAT">
<img src="../assets/images/03-car-grand-coupe.jpg" data-gallery-id="img-03" width="1200" height="900" loading="lazy" alt="GANTI_DESKRIPSI_ALT_GAMBAR_YANG_AKURAT">
<img src="../assets/images/04-car-touring-wagon.jpg" data-gallery-id="img-04" width="1200" height="900" loading="lazy" alt="GANTI_DESKRIPSI_ALT_GAMBAR_YANG_AKURAT">
<img src="../assets/images/05-car-city-hatchback.jpg" data-gallery-id="img-05" width="1200" height="800" loading="lazy" alt="GANTI_DESKRIPSI_ALT_GAMBAR_YANG_AKURAT">
<img src="../assets/images/06-car-suv-adventure.jpg" data-gallery-id="img-06" width="1200" height="800" loading="lazy" alt="GANTI_DESKRIPSI_ALT_GAMBAR_YANG_AKURAT">
<img src="../assets/images/07-car-sedan-executive.jpg" data-gallery-id="img-07" width="1200" height="800" loading="lazy" alt="GANTI_DESKRIPSI_ALT_GAMBAR_YANG_AKURAT">
```

Bagian: J. Favicon — Katalog Mobil (`pages/katalog-kendaraan.html`)  
```html
<link rel="icon" type="image/svg+xml" href="../favicon.svg">
```

Bagian: I. Structured Data / JSON-LD — Katalog Mobil: **TIDAK DIGUNAKAN**.

Bagian: K. Breadcrumb (`pages/katalog-kendaraan.html`)  
```html
<nav class="breadcrumb" aria-label="Breadcrumb">
          <a href="../index.html" data-i18n="bc_home">Beranda</a>
          <span class="breadcrumb-sep">/</span>
          <span data-i18n="cat_bc">Katalog Mobil</span>
        </nav>
```

---

### Halaman: `pages/detail-kendaraan.html` — Detail Kendaraan

Bagian: A. Title Tag — Detail Kendaraan  
File: `pages/detail-kendaraan.html`  
Cari dengan Ctrl+F: `<title>`
KODE SAAT INI:
```html
<title>Detail Kendaraan — Kelana Wheels Bali</title>
```
KODE PENGGANTI:
```html
<title>GANTI_JUDUL_UNIK_DETAIL_KENDARAAN — GANTI_NAMA_BRAND</title>
```

Bagian: B. Meta Description — Detail Kendaraan  
File: `pages/detail-kendaraan.html`  
Cari dengan Ctrl+F: `name="description"`
KODE SAAT INI:
```html
<meta name="description" content="Lihat spesifikasi lengkap mobil, kelengkapan kabin, dan kalkulator simulasi durasi sewa harian, mingguan, atau bulanan di Kelana Wheels.">
```
KODE PENGGANTI:
```html
<meta name="description" content="GANTI_DENGAN_DESKRIPSI_UNIK_HALAMAN_140_160_KARAKTER">
```

Bagian: C & D. Canonical URL & Meta Robots — Detail Kendaraan  
File: `pages/detail-kendaraan.html`  
Cari dengan Ctrl+F: `rel="canonical"`
KODE SAAT INI:
```html
<meta name="robots" content="index, follow">
<link rel="canonical" href="https://kelanawheels.example/pages/detail-kendaraan.html">
```
KODE PENGGANTI:
```html
<meta name="robots" content="index, follow">
<link rel="canonical" href="https://GANTI_DOMAIN_FINAL/pages/detail-kendaraan.html">
```

Bagian: E. Open Graph — Detail Kendaraan  
File: `pages/detail-kendaraan.html`  
Cari dengan Ctrl+F: `property="og:title"`
KODE SAAT INI:
```html
<meta property="og:title" content="Detail Kendaraan — Kelana Wheels Bali">
<meta property="og:description" content="Lembar spesifikasi mobil dan kalkulator estimasi biaya sewa Kelana Wheels.">
<meta property="og:type" content="website">
<meta property="og:url" content="https://kelanawheels.example/pages/detail-kendaraan.html">
<meta property="og:image" content="https://kelanawheels.example/assets/images/07-car-sedan-executive.jpg">
<meta property="og:locale" content="id_ID">
<meta property="og:locale:alternate" content="en_US">
```
KODE PENGGANTI:
```html
<meta property="og:title" content="GANTI_JUDUL_UNIK_DETAIL_KENDARAAN">
<meta property="og:description" content="GANTI_DESKRIPSI_SINGKAT_SOSIAL">
<meta property="og:type" content="website">
<meta property="og:url" content="https://GANTI_DOMAIN_FINAL/pages/detail-kendaraan.html">
<meta property="og:image" content="https://GANTI_DOMAIN_FINAL/assets/images/GANTI_GAMBAR_OG.jpg">
<meta property="og:locale" content="id_ID">
<meta property="og:locale:alternate" content="en_US">
```

Bagian: F. Twitter/X Card — Detail Kendaraan  
File: `pages/detail-kendaraan.html`  
Cari dengan Ctrl+F: `name="twitter:card"`
KODE SAAT INI:
```html
<meta name="twitter:card" content="summary_large_image">
<meta name="twitter:title" content="Detail Kendaraan — Kelana Wheels Bali">
<meta name="twitter:description" content="Spesifikasi armada mobil dan simulasi biaya sewa harian, mingguan, serta bulanan.">
<meta name="twitter:image" content="https://kelanawheels.example/assets/images/07-car-sedan-executive.jpg">
```

Bagian: G. Heading Utama (`<h1>`) — Detail Kendaraan  
File: `pages/detail-kendaraan.html`  
Cari dengan Ctrl+F: `<h1 `
KODE SAAT INI:
```html
<h1 class="kw-display" data-i18n-html="det_title">Spesifikasi &amp; <em>simulasi biaya sewa</em>.</h1>
```
Catatan: perbarui juga kunci `data-i18n-html` terkait di `assets/js/translations.js` (ID & EN).

Bagian: H. Gambar & Alt Text — Detail Kendaraan  
File: `pages/detail-kendaraan.html`  
**0 tag `<img>` statis** — dirender dinamis via JS dari `window.KELANA_FLEET` di dalam `#vd-img-slot`.

Bagian: J. Favicon — Detail Kendaraan (`pages/detail-kendaraan.html`)  
```html
<link rel="icon" type="image/svg+xml" href="../favicon.svg">
```

Bagian: I. Structured Data / JSON-LD — Detail Kendaraan: **TIDAK DIGUNAKAN**.

Bagian: K. Breadcrumb (`pages/detail-kendaraan.html`)  
```html
<nav class="breadcrumb" aria-label="Breadcrumb">
          <a href="../index.html" data-i18n="bc_home">Beranda</a>
          <span class="breadcrumb-sep">/</span>
          <a href="./katalog-kendaraan.html" data-i18n="cat_bc">Katalog Mobil</a>
          <span class="breadcrumb-sep">/</span>
          <span data-i18n="det_bc">Detail Kendaraan</span>
        </nav>
```

---

### Halaman: `pages/paket-sewa.html` — Paket Sewa

Bagian: A. Title Tag — Paket Sewa  
File: `pages/paket-sewa.html`  
Cari dengan Ctrl+F: `<title>`
KODE SAAT INI:
```html
<title>Paket Sewa Mobil Harian, Mingguan &amp; Bulanan — Kelana Wheels Bali</title>
```
KODE PENGGANTI:
```html
<title>GANTI_JUDUL_UNIK_PAKET_SEWA — GANTI_NAMA_BRAND</title>
```

Bagian: B. Meta Description — Paket Sewa  
File: `pages/paket-sewa.html`  
Cari dengan Ctrl+F: `name="description"`
KODE SAAT INI:
```html
<meta name="description" content="Bandingkan pilihan paket sewa mobil harian, mingguan, dan bulanan Kelana Wheels lengkap dengan daftar layanan yang termasuk dan dikecualikan.">
```
KODE PENGGANTI:
```html
<meta name="description" content="GANTI_DENGAN_DESKRIPSI_UNIK_HALAMAN_140_160_KARAKTER">
```

Bagian: C & D. Canonical URL & Meta Robots — Paket Sewa  
File: `pages/paket-sewa.html`  
Cari dengan Ctrl+F: `rel="canonical"`
KODE SAAT INI:
```html
<meta name="robots" content="index, follow">
<link rel="canonical" href="https://kelanawheels.example/pages/paket-sewa.html">
```
KODE PENGGANTI:
```html
<meta name="robots" content="index, follow">
<link rel="canonical" href="https://GANTI_DOMAIN_FINAL/pages/paket-sewa.html">
```

Bagian: E. Open Graph — Paket Sewa  
File: `pages/paket-sewa.html`  
Cari dengan Ctrl+F: `property="og:title"`
KODE SAAT INI:
```html
<meta property="og:title" content="Paket Sewa Mobil Harian, Mingguan &amp; Bulanan — Kelana Wheels Bali">
<meta property="og:description" content="Skema durasi sewa mobil fleksibel untuk liburan singkat, perjalanan minggu penuh, atau tinggal sementara di Bali.">
<meta property="og:type" content="website">
<meta property="og:url" content="https://kelanawheels.example/pages/paket-sewa.html">
<meta property="og:image" content="https://kelanawheels.example/assets/images/10-roadtrip-route-scenic.jpg">
<meta property="og:locale" content="id_ID">
<meta property="og:locale:alternate" content="en_US">
```
KODE PENGGANTI:
```html
<meta property="og:title" content="GANTI_JUDUL_UNIK_PAKET_SEWA">
<meta property="og:description" content="GANTI_DESKRIPSI_SINGKAT_SOSIAL">
<meta property="og:type" content="website">
<meta property="og:url" content="https://GANTI_DOMAIN_FINAL/pages/paket-sewa.html">
<meta property="og:image" content="https://GANTI_DOMAIN_FINAL/assets/images/GANTI_GAMBAR_OG.jpg">
<meta property="og:locale" content="id_ID">
<meta property="og:locale:alternate" content="en_US">
```

Bagian: F. Twitter/X Card — Paket Sewa  
File: `pages/paket-sewa.html`  
Cari dengan Ctrl+F: `name="twitter:card"`
KODE SAAT INI:
```html
<meta name="twitter:card" content="summary_large_image">
<meta name="twitter:title" content="Paket Sewa Mobil — Kelana Wheels Bali">
<meta name="twitter:description" content="Bandingkan paket sewa mobil harian, mingguan, dan bulanan Kelana Wheels.">
<meta name="twitter:image" content="https://kelanawheels.example/assets/images/10-roadtrip-route-scenic.jpg">
```

Bagian: G. Heading Utama (`<h1>`) — Paket Sewa  
File: `pages/paket-sewa.html`  
Cari dengan Ctrl+F: `<h1 `
KODE SAAT INI:
```html
<h1 class="kw-display" data-i18n-html="pkg_title">Pilihan paket <em>harian, mingguan &amp; bulanan</em>.</h1>
```
Catatan: perbarui juga kunci `data-i18n-html` terkait di `assets/js/translations.js` (ID & EN).

Bagian: H. Gambar & Alt Text — Paket Sewa  
File: `pages/paket-sewa.html`  
Jumlah tag `<img>` statis: **1**
KODE SAAT INI:
```html
<img src="../assets/images/10-roadtrip-route-scenic.jpg" data-gallery-id="img-10" width="1400" height="900" loading="lazy" alt="Jalan raya berliku dengan garis kuning ganda membelah ngarai batu menuju puncak gunung gelap">
```
KODE PENGGANTI (sesuaikan `alt` & sinkronkan `window.KELANA_GALLERY`):
```html
<img src="../assets/images/10-roadtrip-route-scenic.jpg" data-gallery-id="img-10" width="1400" height="900" loading="lazy" alt="GANTI_DESKRIPSI_ALT_GAMBAR_YANG_AKURAT">
```

Bagian: J. Favicon — Paket Sewa (`pages/paket-sewa.html`)  
```html
<link rel="icon" type="image/svg+xml" href="../favicon.svg">
```

Bagian: I. Structured Data / JSON-LD — Paket Sewa: **TIDAK DIGUNAKAN**.

Bagian: K. Breadcrumb (`pages/paket-sewa.html`)  
```html
<nav class="breadcrumb" aria-label="Breadcrumb">
          <a href="../index.html" data-i18n="bc_home">Beranda</a>
          <span class="breadcrumb-sep">/</span>
          <span data-i18n="pkg_bc">Paket Sewa</span>
        </nav>
```

---

### Halaman: `pages/syarat-penyewaan.html` — Syarat Penyewaan

Bagian: A. Title Tag — Syarat Penyewaan  
File: `pages/syarat-penyewaan.html`  
Cari dengan Ctrl+F: `<title>`
KODE SAAT INI:
```html
<title>Syarat Penyewaan — Kelana Wheels Bali</title>
```
KODE PENGGANTI:
```html
<title>GANTI_JUDUL_UNIK_SYARAT_PENYEWAAN — GANTI_NAMA_BRAND</title>
```

Bagian: B. Meta Description — Syarat Penyewaan  
File: `pages/syarat-penyewaan.html`  
Cari dengan Ctrl+F: `name="description"`
KODE SAAT INI:
```html
<meta name="description" content="Daftar dokumen identitas, SIM, usia minimum, ketentuan deposit jaminan, dan aturan penggunaan mobil demo Kelana Wheels.">
```
KODE PENGGANTI:
```html
<meta name="description" content="GANTI_DENGAN_DESKRIPSI_UNIK_HALAMAN_140_160_KARAKTER">
```

Bagian: C & D. Canonical URL & Meta Robots — Syarat Penyewaan  
File: `pages/syarat-penyewaan.html`  
Cari dengan Ctrl+F: `rel="canonical"`
KODE SAAT INI:
```html
<meta name="robots" content="index, follow">
<link rel="canonical" href="https://kelanawheels.example/pages/syarat-penyewaan.html">
```
KODE PENGGANTI:
```html
<meta name="robots" content="index, follow">
<link rel="canonical" href="https://GANTI_DOMAIN_FINAL/pages/syarat-penyewaan.html">
```

Bagian: E. Open Graph — Syarat Penyewaan  
File: `pages/syarat-penyewaan.html`  
Cari dengan Ctrl+F: `property="og:title"`
KODE SAAT INI:
```html
<meta property="og:title" content="Syarat Penyewaan — Kelana Wheels Bali">
<meta property="og:description" content="Persyaratan dokumen, usia minimum, deposit jaminan, dan batas area berkendara Kelana Wheels.">
<meta property="og:type" content="website">
<meta property="og:url" content="https://kelanawheels.example/pages/syarat-penyewaan.html">
<meta property="og:image" content="https://kelanawheels.example/assets/images/01-hero-coastal-drive.jpg">
<meta property="og:locale" content="id_ID">
<meta property="og:locale:alternate" content="en_US">
```
KODE PENGGANTI:
```html
<meta property="og:title" content="GANTI_JUDUL_UNIK_SYARAT_PENYEWAAN">
<meta property="og:description" content="GANTI_DESKRIPSI_SINGKAT_SOSIAL">
<meta property="og:type" content="website">
<meta property="og:url" content="https://GANTI_DOMAIN_FINAL/pages/syarat-penyewaan.html">
<meta property="og:image" content="https://GANTI_DOMAIN_FINAL/assets/images/GANTI_GAMBAR_OG.jpg">
<meta property="og:locale" content="id_ID">
<meta property="og:locale:alternate" content="en_US">
```

Bagian: F. Twitter/X Card — Syarat Penyewaan  
File: `pages/syarat-penyewaan.html`  
Cari dengan Ctrl+F: `name="twitter:card"`
KODE SAAT INI:
```html
<meta name="twitter:card" content="summary_large_image">
<meta name="twitter:title" content="Syarat Penyewaan — Kelana Wheels Bali">
<meta name="twitter:description" content="Ketentuan dokumen SIM A, deposit, dan aturan penyewa mobil Kelana Wheels.">
<meta name="twitter:image" content="https://kelanawheels.example/assets/images/01-hero-coastal-drive.jpg">
```

Bagian: G. Heading Utama (`<h1>`) — Syarat Penyewaan  
File: `pages/syarat-penyewaan.html`  
Cari dengan Ctrl+F: `<h1 `
KODE SAAT INI:
```html
<h1 class="kw-display" data-i18n-html="trm_title">Syarat penyewaan yang <em>ringkas &amp; transparan</em>.</h1>
```
Catatan: perbarui juga kunci `data-i18n-html` terkait di `assets/js/translations.js` (ID & EN).

Bagian: H. Gambar & Alt Text — Syarat Penyewaan  
File: `pages/syarat-penyewaan.html`  
**TIDAK DIGUNAKAN (0 tag `<img>` statis)** untuk menjaga batas tepat 10 foto total.

Bagian: J. Favicon — Syarat Penyewaan (`pages/syarat-penyewaan.html`)  
```html
<link rel="icon" type="image/svg+xml" href="../favicon.svg">
```

Bagian: I. Structured Data / JSON-LD — Syarat Penyewaan: **TIDAK DIGUNAKAN**.

Bagian: K. Breadcrumb (`pages/syarat-penyewaan.html`)  
```html
<nav class="breadcrumb" aria-label="Breadcrumb">
          <a href="../index.html" data-i18n="bc_home">Beranda</a>
          <span class="breadcrumb-sep">/</span>
          <span data-i18n="trm_bc">Syarat Penyewaan</span>
        </nav>
```

---

### Halaman: `pages/layanan-antar-jemput.html` — Layanan Antar-Jemput

Bagian: A. Title Tag — Layanan Antar-Jemput  
File: `pages/layanan-antar-jemput.html`  
Cari dengan Ctrl+F: `<title>`
KODE SAAT INI:
```html
<title>Layanan Antar-Jemput Bandara &amp; Hotel — Kelana Wheels Bali</title>
```
KODE PENGGANTI:
```html
<title>GANTI_JUDUL_UNIK_LAYANAN_ANTAR-JEMPUT — GANTI_NAMA_BRAND</title>
```

Bagian: B. Meta Description — Layanan Antar-Jemput  
File: `pages/layanan-antar-jemput.html`  
Cari dengan Ctrl+F: `name="description"`
KODE SAAT INI:
```html
<meta name="description" content="Informasi zona pengantaran, estimasi waktu tempuh, biaya demo per arah, dan peta lokasi garasi Kelana Wheels di Bali Selatan.">
```
KODE PENGGANTI:
```html
<meta name="description" content="GANTI_DENGAN_DESKRIPSI_UNIK_HALAMAN_140_160_KARAKTER">
```

Bagian: C & D. Canonical URL & Meta Robots — Layanan Antar-Jemput  
File: `pages/layanan-antar-jemput.html`  
Cari dengan Ctrl+F: `rel="canonical"`
KODE SAAT INI:
```html
<meta name="robots" content="index, follow">
<link rel="canonical" href="https://kelanawheels.example/pages/layanan-antar-jemput.html">
```
KODE PENGGANTI:
```html
<meta name="robots" content="index, follow">
<link rel="canonical" href="https://GANTI_DOMAIN_FINAL/pages/layanan-antar-jemput.html">
```

Bagian: E. Open Graph — Layanan Antar-Jemput  
File: `pages/layanan-antar-jemput.html`  
Cari dengan Ctrl+F: `property="og:title"`
KODE SAAT INI:
```html
<meta property="og:title" content="Layanan Antar-Jemput — Kelana Wheels Bali">
<meta property="og:description" content="Cek zona dan biaya pengantaran mobil ke Bandara Ngurah Rai, Kuta, Seminyak, Canggu, dan Ubud.">
<meta property="og:type" content="website">
<meta property="og:url" content="https://kelanawheels.example/pages/layanan-antar-jemput.html">
<meta property="og:image" content="https://kelanawheels.example/assets/images/09-delivery-airport-pickup.jpg">
<meta property="og:locale" content="id_ID">
<meta property="og:locale:alternate" content="en_US">
```
KODE PENGGANTI:
```html
<meta property="og:title" content="GANTI_JUDUL_UNIK_LAYANAN_ANTAR-JEMPUT">
<meta property="og:description" content="GANTI_DESKRIPSI_SINGKAT_SOSIAL">
<meta property="og:type" content="website">
<meta property="og:url" content="https://GANTI_DOMAIN_FINAL/pages/layanan-antar-jemput.html">
<meta property="og:image" content="https://GANTI_DOMAIN_FINAL/assets/images/GANTI_GAMBAR_OG.jpg">
<meta property="og:locale" content="id_ID">
<meta property="og:locale:alternate" content="en_US">
```

Bagian: F. Twitter/X Card — Layanan Antar-Jemput  
File: `pages/layanan-antar-jemput.html`  
Cari dengan Ctrl+F: `name="twitter:card"`
KODE SAAT INI:
```html
<meta name="twitter:card" content="summary_large_image">
<meta name="twitter:title" content="Layanan Antar-Jemput — Kelana Wheels Bali">
<meta name="twitter:description" content="Jadwal, zona, dan biaya pengantaran mobil Kelana Wheels di Bali.">
<meta name="twitter:image" content="https://kelanawheels.example/assets/images/09-delivery-airport-pickup.jpg">
```

Bagian: G. Heading Utama (`<h1>`) — Layanan Antar-Jemput  
File: `pages/layanan-antar-jemput.html`  
Cari dengan Ctrl+F: `<h1 `
KODE SAAT INI:
```html
<h1 class="kw-display" data-i18n-html="del_title">Mobil diantar tepat ke <em>titik kedatangan Anda</em>.</h1>
```
Catatan: perbarui juga kunci `data-i18n-html` terkait di `assets/js/translations.js` (ID & EN).

Bagian: H. Gambar & Alt Text — Layanan Antar-Jemput  
File: `pages/layanan-antar-jemput.html`  
Jumlah tag `<img>` statis: **1**
KODE SAAT INI:
```html
<img src="../assets/images/09-delivery-airport-pickup.jpg" data-gallery-id="img-09" width="1200" height="800" loading="lazy" alt="Tangan pengemudi mengenakan jam tangan perak memegang kemudi mobil saat senja">
```
KODE PENGGANTI (sesuaikan `alt` & sinkronkan `window.KELANA_GALLERY`):
```html
<img src="../assets/images/09-delivery-airport-pickup.jpg" data-gallery-id="img-09" width="1200" height="800" loading="lazy" alt="GANTI_DESKRIPSI_ALT_GAMBAR_YANG_AKURAT">
```

Bagian: J. Favicon — Layanan Antar-Jemput (`pages/layanan-antar-jemput.html`)  
```html
<link rel="icon" type="image/svg+xml" href="../favicon.svg">
```

Bagian: I. Structured Data / JSON-LD — Layanan Antar-Jemput: **TIDAK DIGUNAKAN**.

Bagian: K. Breadcrumb (`pages/layanan-antar-jemput.html`)  
```html
<nav class="breadcrumb" aria-label="Breadcrumb">
          <a href="../index.html" data-i18n="bc_home">Beranda</a>
          <span class="breadcrumb-sep">/</span>
          <span data-i18n="del_bc">Layanan Antar-Jemput</span>
        </nav>
```

---

### Halaman: `pages/panduan-penyewaan.html` — Panduan Penyewaan

Bagian: A. Title Tag — Panduan Penyewaan  
File: `pages/panduan-penyewaan.html`  
Cari dengan Ctrl+F: `<title>`
KODE SAAT INI:
```html
<title>Panduan Penyewaan &amp; FAQ — Kelana Wheels Bali</title>
```
KODE PENGGANTI:
```html
<title>GANTI_JUDUL_UNIK_PANDUAN_PENYEWAAN — GANTI_NAMA_BRAND</title>
```

Bagian: B. Meta Description — Panduan Penyewaan  
File: `pages/panduan-penyewaan.html`  
Cari dengan Ctrl+F: `name="description"`
KODE SAAT INI:
```html
<meta name="description" content="Alur 5 langkah pemesanan rental mobil Kelana Wheels, FAQ, formulir ringkasan pemesanan WhatsApp, dan peta lokasi garasi.">
```
KODE PENGGANTI:
```html
<meta name="description" content="GANTI_DENGAN_DESKRIPSI_UNIK_HALAMAN_140_160_KARAKTER">
```

Bagian: C & D. Canonical URL & Meta Robots — Panduan Penyewaan  
File: `pages/panduan-penyewaan.html`  
Cari dengan Ctrl+F: `rel="canonical"`
KODE SAAT INI:
```html
<meta name="robots" content="index, follow">
<link rel="canonical" href="https://kelanawheels.example/pages/panduan-penyewaan.html">
```
KODE PENGGANTI:
```html
<meta name="robots" content="index, follow">
<link rel="canonical" href="https://GANTI_DOMAIN_FINAL/pages/panduan-penyewaan.html">
```

Bagian: E. Open Graph — Panduan Penyewaan  
File: `pages/panduan-penyewaan.html`  
Cari dengan Ctrl+F: `property="og:title"`
KODE SAAT INI:
```html
<meta property="og:title" content="Panduan Penyewaan &amp; FAQ — Kelana Wheels Bali">
<meta property="og:description" content="Ikuti alur pemesanan manual, cek pertanyaan umum, dan kirim ringkasan rencana sewa via WhatsApp.">
<meta property="og:type" content="website">
<meta property="og:url" content="https://kelanawheels.example/pages/panduan-penyewaan.html">
<meta property="og:image" content="https://kelanawheels.example/assets/images/10-roadtrip-route-scenic.jpg">
<meta property="og:locale" content="id_ID">
<meta property="og:locale:alternate" content="en_US">
```
KODE PENGGANTI:
```html
<meta property="og:title" content="GANTI_JUDUL_UNIK_PANDUAN_PENYEWAAN">
<meta property="og:description" content="GANTI_DESKRIPSI_SINGKAT_SOSIAL">
<meta property="og:type" content="website">
<meta property="og:url" content="https://GANTI_DOMAIN_FINAL/pages/panduan-penyewaan.html">
<meta property="og:image" content="https://GANTI_DOMAIN_FINAL/assets/images/GANTI_GAMBAR_OG.jpg">
<meta property="og:locale" content="id_ID">
<meta property="og:locale:alternate" content="en_US">
```

Bagian: F. Twitter/X Card — Panduan Penyewaan  
File: `pages/panduan-penyewaan.html`  
Cari dengan Ctrl+F: `name="twitter:card"`
KODE SAAT INI:
```html
<meta name="twitter:card" content="summary_large_image">
<meta name="twitter:title" content="Panduan Penyewaan — Kelana Wheels Bali">
<meta name="twitter:description" content="Langkah pemesanan, konfirmasi unit, serah terima, dan pengembalian armada Kelana Wheels.">
<meta name="twitter:image" content="https://kelanawheels.example/assets/images/10-roadtrip-route-scenic.jpg">
```

Bagian: G. Heading Utama (`<h1>`) — Panduan Penyewaan  
File: `pages/panduan-penyewaan.html`  
Cari dengan Ctrl+F: `<h1 `
KODE SAAT INI:
```html
<h1 class="kw-display" data-i18n-html="gd_title">Dari pilih mobil hingga <em>pengembalian kunci</em>.</h1>
```
Catatan: perbarui juga kunci `data-i18n-html` terkait di `assets/js/translations.js` (ID & EN).

Bagian: H. Gambar & Alt Text — Panduan Penyewaan  
File: `pages/panduan-penyewaan.html`  
**TIDAK DIGUNAKAN (0 tag `<img>` statis)** untuk menjaga batas tepat 10 foto total.

Bagian: J. Favicon — Panduan Penyewaan (`pages/panduan-penyewaan.html`)  
```html
<link rel="icon" type="image/svg+xml" href="../favicon.svg">
```

Bagian: I. Structured Data / JSON-LD — Panduan Penyewaan: **TIDAK DIGUNAKAN**.

Bagian: K. Breadcrumb (`pages/panduan-penyewaan.html`)  
```html
<nav class="breadcrumb" aria-label="Breadcrumb">
          <a href="../index.html" data-i18n="bc_home">Beranda</a>
          <span class="breadcrumb-sep">/</span>
          <span data-i18n="gd_bc">Panduan Penyewaan</span>
        </nav>
```

---

## 7. Technical SEO (`robots.txt` & `sitemap.xml`)
```text
User-agent: *
Allow: /

Sitemap: https://kelanawheels.example/sitemap.xml
```
```xml
<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
  <url>
    <loc>https://kelanawheels.example/</loc>
    <lastmod>2026-12-21</lastmod>
    <changefreq>weekly</changefreq>
    <priority>1.0</priority>
  </url>
  <url>
    <loc>https://kelanawheels.example/pages/tentang-rental.html</loc>
    <lastmod>2026-12-21</lastmod>
    <changefreq>monthly</changefreq>
    <priority>0.8</priority>
  </url>
  <url>
    <loc>https://kelanawheels.example/pages/katalog-kendaraan.html</loc>
    <lastmod>2026-12-21</lastmod>
    <changefreq>weekly</changefreq>
    <priority>0.9</priority>
  </url>
  <url>
    <loc>https://kelanawheels.example/pages/detail-kendaraan.html</loc>
    <lastmod>2026-12-21</lastmod>
    <changefreq>weekly</changefreq>
    <priority>0.8</priority>
  </url>
  <url>
    <loc>https://kelanawheels.example/pages/paket-sewa.html</loc>
    <lastmod>2026-12-21</lastmod>
    <changefreq>monthly</changefreq>
    <priority>0.8</priority>
  </url>
  <url>
    <loc>https://kelanawheels.example/pages/syarat-penyewaan.html</loc>
    <lastmod>2026-12-21</lastmod>
    <changefreq>monthly</changefreq>
    <priority>0.7</priority>
  </url>
  <url>
    <loc>https://kelanawheels.example/pages/layanan-antar-jemput.html</loc>
    <lastmod>2026-12-21</lastmod>
    <changefreq>monthly</changefreq>
    <priority>0.8</priority>
  </url>
  <url>
    <loc>https://kelanawheels.example/pages/panduan-penyewaan.html</loc>
    <lastmod>2026-12-21</lastmod>
    <changefreq>monthly</changefreq>
    <priority>0.7</priority>
  </url>
</urlset>
```

## 8. Analytics & Keamanan
- Analytics / GTM / Pixel: **TIDAK DIGUNAKAN**.
- Formulir di `pages/panduan-penyewaan.html`: **frontend-only** (draf WhatsApp, tanpa database).
