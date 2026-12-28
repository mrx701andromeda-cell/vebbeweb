# Panduan Penggantian Konten, Aset & SEO — Racik Pagi (D050)

Panduan ini disusun khusus untuk struktur proyek statis murni **Racik Pagi** (kode demo **D050**, kategori **Restoran & Kafe**, paket **Business Web Proficient**). Semua jalur file, nama folder, dimensi gambar, dan potongan kode HTML di bawah ini mengacu langsung pada file final di dalam folder `Racik_Pagi_WEBSITE/`.

> **Penting:** Sebelum mengganti teks atau gambar, selalu simpan cadangan (backup) folder asli `Racik_Pagi_WEBSITE/`. Gunakan editor teks yang mendukung UTF-8 (misalnya VS Code, Notepad++, atau Sublime Text).

### Arti Label Status

- **WAJIB DIGANTI** — Data demo/placeholder yang harus diganti data asli klien sebelum website tayang.
- **OPSIONAL** — Dapat disesuaikan bila kebutuhan bisnis berubah.
- **SUDAH DIKONFIGURASI** — Struktur teknis sudah siap pakai; ubah hanya jika domain atau kebutuhan berubah.
- **BUTUH PIHAK KETIGA** — Membutuhkan akun/layanan eksternal (misalnya backend formulir, Google Search Console, analitik).
- **TIDAK DIGUNAKAN** — Fitur atau tag tidak dipasang dalam paket statis demo ini.

---

## 1. Identitas & Branding

| Item | Lokasi File | Nilai Demo Saat Ini | Status | Catatan Penggantian |
| --- | --- | --- | --- | --- |
| Nama brand (`Racik Pagi`) | Seluruh 8 file HTML & `assets/js/translations.js` | `Racik Pagi` | **WAJIB DIGANTI** (bila dipakai klien lain) | Gunakan fitur *Find & Replace* hati-hati; jangan mengubah nama file/folder atau ID CSS/JS (`rp-seal-arc`, `racik_pagi_lang` opsional). |
| Monogram header & footer (`RP`) | Seluruh 8 file HTML (elemen `.brand-monogram`) | `RP` | **OPSIONAL** | Ganti huruf `RP` di dalam `<text>` SVG atau ganti SVG dengan tag `<img>` logo resmi berlatar transparan. |
| Stempel segel hero (`RP` / `07:00`) | `index.html` (baris 163–172) & `pages/tentang.html` (baris 109–114) | `RACIK PAGI · MORNING KITCHEN · `, `RP`, `07:00` | **OPSIONAL** | Sesuaikan teks melingkar, monogram, dan jam buka. Pertahankan nilai radius SVG (`r="56"`, `r="44"`, `r="32"`) agar tidak tumpang tindih. |
| Favicon | `favicon.svg` | Monogram `RP` navy & perak | **WAJIB DIGANTI** (bila logo berubah) | Pertahankan nama `favicon.svg` di root, atau sesuaikan semua tag `<link rel="icon">` di 8 HTML. |
| Palet warna & tipografi | `assets/css/style.css` | Midnight Navy, Pale Blue, Brushed Silver; `Plus Jakarta Sans`, `DM Sans`, `IBM Plex Mono` | **OPSIONAL** | Ubah variabel CSS di `:root` bagian atas file `assets/css/style.css` agar perubahan merata. |

---

## 2. Seluruh Konten Website (Data Demo vs Data Asli)

| Bagian / Halaman | Lokasi File | Jenis Data Demo Saat Ini | Status |
| --- | --- | --- | --- |
| Tagline, judul hero, statistik cepat (`07.00 WIB`, `12 Sajian`, `3 Zona`, `100% Lokal`) | `index.html` & `assets/js/translations.js` | Konten editorial contoh | **WAJIB DIGANTI** |
| **Testimoni pelanggan** (`Bima Pratama`, `Nadia Kusuma`, `Raka Santoso`) | `index.html` (baris 360–384) & `assets/js/translations.js` (`testi_1..3_*`) | **Fiktif / Contoh Demo** | **WAJIB DIGANTI** dengan ulasan asli pelanggan yang memiliki izin tampil |
| Cerita brand, visi, misi, 4 pilar dapur, lini masa operasional harian | `pages/tentang.html` & `assets/js/translations.js` (`about_*`) | Narasi contoh D050 | **WAJIB DIGANTI** |
| Daftar menu makanan & pendamping dapur | `pages/menu-makanan.html` & `assets/js/translations.js` (`SITE_DATA.dishes`, `food_l*`) | 6 menu inti + 4 lauk pendamping contoh | **WAJIB DIGANTI** |
| Komposisi, alergen, tingkat pedas, pairing & pilihan tambahan | `pages/detail-menu.html` & `assets/js/translations.js` (`SITE_DATA.dishes`) | Data resep contoh | **WAJIB DIGANTI** sesuai resep & standar alergen dapur asli |
| Daftar minuman & 3 biji kopi musiman | `pages/menu-minuman.html` & `assets/js/translations.js` (`SITE_DATA.drinks`, `bean_*`) | 6 minuman contoh + 3 origin demo | **WAJIB DIGANTI** |
| Paket, promo, harga bundling & syarat ketentuan | `pages/paket-promo.html` & `assets/js/translations.js` (`promo_*`) | 3 paket contoh & 4 poin S&K | **WAJIB DIGANTI** |
| Deskripsi area & tabel kapasitas meja | `pages/suasana-area.html` & `assets/js/translations.js` (`space_*`, `cap_*`) | 3 zona (total 68 kursi demo) | **WAJIB DIGANTI** |
| Fasilitas restoran & 5 FAQ | `pages/fasilitas.html` & `assets/js/translations.js` (`fac_*`, `faq_*`) | Data fasilitas & kebijakan demo | **WAJIB DIGANTI** |
| Footer hak cipta & label demo (`D050 · Business Web Proficient`) | Seluruh 8 file HTML & `assets/js/translations.js` (`footer_copy`, `footer_note`, `footer_tagline`) | Catatan demo portofolio | **WAJIB DIGANTI** |

---

## 3. Daftar Lengkap 12 File Foto (`assets/images/`)

Total foto pada paket ini adalah **tepat 12 file `.webp`** di folder `assets/images/`. Saat mengganti foto, **pertahankan nama file dan format `.webp`** (atau ubah seluruh referensi di HTML & `assets/js/translations.js`), serta pastikan ukuran file tetap ringan (disarankan < 200 KB per foto).

| No | Nama File | Dimensi Saat Ini | Ukuran | Fungsi / Pemakaian | Status | Catatan Lisensi / Alt Text |
| --- | --- | --- | --- | --- | --- | --- |
| 1 | `01-hero-ruang-utama.webp` | `1376x768` | ~188 KB | Hero `index.html`, `og:image` beranda, JSON-LD `Restaurant`, galeri #1 | **WAJIB DIGANTI** | Foto asli interior utama. Perbarui `alt` di `index.html` & caption di `translations.js`. |
| 2 | `02-area-banquette-navy.webp` | `680x560` | ~58 KB | Split konsep `index.html`, `og:image` Tentang, kartu Area 01 `suasana-area.html`, galeri #2 | **WAJIB DIGANTI** | Foto area indoor. |
| 3 | `03-menu-nasi-racik.webp` | `670x610` | ~83 KB | Kartu unggulan `index.html`, `og:image` Makanan, `detail-menu.html`, galeri #3 | **WAJIB DIGANTI** | Foto hidangan sarapan utama. |
| 4 | `04-menu-kaya-toast.webp` | `670x610` | ~71 KB | Split promo `index.html`, `og:image` Promo, kartu promo #1, menu roti, galeri #4 | **WAJIB DIGANTI** | Foto roti panggang / set sarapan. |
| 5 | `05-bar-espresso-latte.webp` | `720x580` | ~44 KB | Halaman `tentang.html`, kartu Cappuccino, galeri #5 | **WAJIB DIGANTI** | Foto bar kopi / mesin espresso. |
| 6 | `06-minuman-manual-brew.webp` | `640x640` | ~44 KB | Kartu unggulan V60 `index.html`, menu minuman, galeri #6 | **WAJIB DIGANTI** | Foto barista / seduh manual. Jaga ruang kepala (*headroom*) subjek. |
| 7 | `07-menu-ayam-serai.webp` | `670x536` | ~56 KB | `og:image` Detail Menu, menu makanan, galeri #7 | **WAJIB DIGANTI** | Foto hidangan utama. |
| 8 | `08-menu-rendang-tartine.webp` | `680x544` | ~60 KB | Kartu unggulan #2 `index.html`, menu makanan, galeri #8 | **WAJIB DIGANTI** | Foto hidangan utama / brunch. |
| 9 | `09-minuman-es-kopi-aren.webp` | `670x600` | ~35 KB | `og:image` Minuman, menu kopi dingin, galeri #9 | **WAJIB DIGANTI** | Foto minuman dingin / es kopi. |
| 10 | `10-menu-matcha-pandan.webp` | `670x600` | ~36 KB | Kartu promo #2 `paket-promo.html`, kue pandan, matcha, galeri #10 | **WAJIB DIGANTI** | Foto kue / teh matcha. |
| 11 | `11-suasana-halaman-luar.webp` | `680x620` | ~110 KB | `og:image` Suasana, kartu Area 02 `suasana-area.html`, galeri #11 | **WAJIB DIGANTI** | Foto area outdoor / halaman. |
| 12 | `12-ruang-privat-keluarga.webp` | `630x630` | ~59 KB | `og:image` Fasilitas, kartu promo #3, kartu Area 03 `suasana-area.html`, galeri #12 | **WAJIB DIGANTI** | Foto ruang semi-privat / keluarga. |

> **Catatan lisensi:** Ke-12 foto `.webp` saat ini adalah aset visual demonstrasi yang dibuat khusus untuk prototipe D050. Untuk publikasi komersial klien, sangat disarankan menggantinya dengan foto asli restoran atau foto stok berlisensi komersial yang sah. **Jangan menambah atau mengurangi jumlah file foto** bila paket tetap dibatasi 12 foto.

---

## 4. Informasi Bisnis, Kontak, WhatsApp, Peta & Media Sosial

| Data | Nilai Demo Saat Ini | Lokasi File yang Harus Diedit | Status |
| --- | --- | --- | --- |
| Nomor WhatsApp (format internasional tanpa `+`) | `6281200000500` | `assets/js/translations.js` (`whatsapp: '6281200000500'`), seluruh 8 HTML (`https://wa.me/6281200000500`) | **WAJIB DIGANTI** |
| Nomor telepon tampilan | `+62 812-0000-0500` | `assets/js/translations.js` (`phoneDisplay`), seluruh 8 HTML (footer & kontak), JSON-LD `index.html` | **WAJIB DIGANTI** |
| Email | `halo@racikpagi.example` | `assets/js/translations.js` (`email`), seluruh 8 HTML (`mailto:halo@racikpagi.example`) | **WAJIB DIGANTI** |
| Alamat fisik | `Jl. Kemang Timur Raya No. 50 (Alamat Demo), Jakarta Selatan 12730` | `assets/js/translations.js` (`footer_address` di ID & EN), seluruh 8 HTML, JSON-LD `index.html` | **WAJIB DIGANTI** |
| Jam operasional | `Senin – Jumat: 07.00 – 21.00 WIB` / `Sabtu – Minggu: 07.00 – 22.00 WIB` | `assets/js/translations.js` (`footer_hours_*`), seluruh 8 HTML, JSON-LD `index.html` | **WAJIB DIGANTI** |
| Tautan Google Maps eksternal | `https://maps.google.com/?q=-6.2383,106.8099` | `assets/js/translations.js` (`mapsLink`), `index.html` (baris 412), `pages/fasilitas.html` (baris 348) | **WAJIB DIGANTI** |
| Embed Peta (OpenStreetMap `<iframe>`) | `https://www.openstreetmap.org/export/embed.html?bbox=106.803%2C-6.244%2C106.817%2C-6.232&amp;layer=mapnik&amp;marker=-6.2383%2C106.8099` | `index.html` (baris 421–426), `pages/fasilitas.html` (baris 353–358), `assets/js/translations.js` (`mapsEmbed`) | **WAJIB DIGANTI** (atau ganti dengan `<iframe>` Google Maps Embed asli dari Google Maps > Bagikan > Sematkan Peta) |
| Akun Media Sosial | `https://instagram.com/racikpagi.demo`, `https://facebook.com/racikpagi.demo`, `https://tiktok.com/@racikpagi.demo` | `assets/js/translations.js`, `index.html` (baris 491), `pages/fasilitas.html` (baris 340–342) | **WAJIB DIGANTI** |
| Domain demo | `https://racikpagi.example/` | Seluruh 8 HTML (`canonical`, `og:url`, `og:image`, `twitter:image`, JSON-LD), `sitemap.xml`, `robots.txt` | **WAJIB DIGANTI** |

---

## 5. Data Khusus Kategori Restoran & Kafe

Semua data dinamis restoran dikelola dari satu file: **`assets/js/translations.js`** di dalam objek `SITE_DATA`.

| Kategori Data | Properti di `SITE_DATA` | Keterangan | Status |
| --- | --- | --- | --- |
| Daftar Makanan (6 item) | `SITE_DATA.dishes[]` | Berisi `id`, `category` (`breakfast` / `main` / `pastry`), `popular` (`true`/`false`), `price` (angka rupiah tanpa titik), `spice` (0–3), `image`, `name`, `shortDesc`, `fullDesc`, `composition`, `portion`, `allergen`, `pairing`, dan `addons[]`. | **WAJIB DIGANTI** |
| Pilihan Tambahan / Add-Ons | `SITE_DATA.dishes[].addons[]` | Berisi `id`, `price` (angka bulat), dan `label: { id, en }`. Dihitung otomatis oleh `assets/js/logic.js`. | **WAJIB DIGANTI** |
| Daftar Minuman (6 item) | `SITE_DATA.drinks[]` | Berisi `id`, `category` (`coffee` / `tea` / `cold`), `image`, `name`, `desc`, `size`, `notes`, `hasHot`, `hasIced`, `priceHot`, `priceIced`. | **WAJIB DIGANTI** |
| Galeri Interaktif (12 foto) | `SITE_DATA.gallery[]` | Memetakan tepat 12 file `.webp` ke kategori filter (`space` / `food` / `drink`), judul ID/EN, dan deskripsi Lightbox. | **WAJIB DIGANTI** |
| Paket, Promo & S&K | `I18N.id` / `I18N.en` kunci `promo_*` + teks default di `pages/paket-promo.html` | Pastikan nominal harga dan periode promo seragam di HTML & JS. | **WAJIB DIGANTI** |
| Kapasitas Area & Fasilitas | `I18N.id` / `I18N.en` kunci `space_*`, `cap_*`, `fac_*` + teks default di `pages/suasana-area.html` dan `pages/fasilitas.html` | Ubah jumlah kursi & aturan reservasi agar sesuai lokasi asli. | **WAJIB DIGANTI** |

---

## 6. Pengaturan Bahasa (Bahasa Indonesia Default / English)

- **Mekanisme:** Bahasa default adalah **Bahasa Indonesia (`id`)**. Pilihan bahasa pengunjung disimpan di browser dengan kunci `localStorage`: **`racik_pagi_lang`**.
- **Aturan sinkronisasi:** Setiap teks ber-atribut `data-i18n="..."` di HTML akan ditimpa otomatis oleh `assets/js/main.js` berdasarkan nilai di `assets/js/translations.js` (`I18N.id` dan `I18N.en`). Karena itu, **ubah teks di kedua tempat** (teks bawaan HTML untuk crawler SEO/noscript **dan** kamus `I18N.id` / `I18N.en` agar tampilan ID/EN konsisten).
- **Meta SEO dinamis:** `assets/js/main.js` juga memperbarui `<title>`, `<meta name="description">`, `og:title`, `og:description`, `twitter:title`, dan `twitter:description` saat pengunjung beralih bahasa (lihat Bagian **7A.10**).

---

## 7. Penggantian SEO Lengkap

### 7A. Potongan Kode HTML Asli (`KODE SAAT INI` vs `KODE PENGGANTI`)

> **Instruksi Umum:** Ganti seluruh contoh domain `https://racikpagi.example/`, judul, deskripsi, gambar pratinjau, kontak, dan teks JSON-LD dengan data resmi klien. **Jangan menghapus** tanda kutip (`"`), kurung sudut (`< >`), atau koma JSON (`,`) di dalam `<script type="application/ld+json">`.

#### 7A.1 — `index.html` (01. Beranda Restoran)

**A. Meta Dasar, Canonical, Favicon, Open Graph & Twitter Card**
- **Lokasi file:** `index.html` (baris 6–26)
- **Kata kunci pencarian (`Ctrl+F`):** `<title>Racik Pagi`
- **Posisi pemasangan:** Di dalam tag `<head>...</head>`, tepat sebelum komentar `<!-- Google Fonts`
- **Status:** **WAJIB DIGANTI**

**KODE SAAT INI:**
```html
  <title>Racik Pagi — Restoran &amp; Kafe Retro-Modern Sepanjang Hari</title>
  <meta name="description" content="Nikmati sarapan Nusantara modern, sajian utama hangat, kopi spesialti V60, dan ruang makan tenang di Racik Pagi. Buka setiap hari sejak pukul 07.00.">
  <meta name="robots" content="index, follow">
  <link rel="canonical" href="https://racikpagi.example/">
  <link rel="icon" type="image/svg+xml" href="./favicon.svg">

  <!-- Open Graph -->
  <meta property="og:type" content="website">
  <meta property="og:locale" content="id_ID">
  <meta property="og:locale:alternate" content="en_US">
  <meta property="og:site_name" content="Racik Pagi">
  <meta property="og:title" content="Racik Pagi — Restoran &amp; Kafe Retro-Modern Sepanjang Hari">
  <meta property="og:description" content="Nikmati sarapan Nusantara modern, sajian utama hangat, kopi spesialti V60, dan ruang makan tenang di Racik Pagi. Buka setiap hari sejak pukul 07.00.">
  <meta property="og:url" content="https://racikpagi.example/">
  <meta property="og:image" content="https://racikpagi.example/assets/images/01-hero-ruang-utama.webp">

  <!-- Twitter / X Card -->
  <meta name="twitter:card" content="summary_large_image">
  <meta name="twitter:title" content="Racik Pagi — Restoran &amp; Kafe Retro-Modern Sepanjang Hari">
  <meta name="twitter:description" content="Nikmati sarapan Nusantara modern, sajian utama hangat, kopi spesialti V60, dan ruang makan tenang di Racik Pagi. Buka setiap hari sejak pukul 07.00.">
  <meta name="twitter:image" content="https://racikpagi.example/assets/images/01-hero-ruang-utama.webp">
```

**KODE PENGGANTI (contoh — sesuaikan dengan domain & profil asli klien):**
```html
  <title>Nama Restoran Asli — Kafe &amp; Sarapan Kota Anda</title>
  <meta name="description" content="Deskripsi singkat 120–155 karakter tentang menu unggulan, suasana ruang, lokasi kota, dan jam buka asli restoran Anda.">
  <meta name="robots" content="index, follow">
  <link rel="canonical" href="https://domainklien.com/">
  <link rel="icon" type="image/svg+xml" href="./favicon.svg">

  <!-- Open Graph -->
  <meta property="og:type" content="website">
  <meta property="og:locale" content="id_ID">
  <meta property="og:locale:alternate" content="en_US">
  <meta property="og:site_name" content="Nama Restoran Asli">
  <meta property="og:title" content="Nama Restoran Asli — Kafe &amp; Sarapan Kota Anda">
  <meta property="og:description" content="Deskripsi singkat 120–155 karakter tentang menu unggulan, suasana ruang, lokasi kota, dan jam buka asli restoran Anda.">
  <meta property="og:url" content="https://domainklien.com/">
  <meta property="og:image" content="https://domainklien.com/assets/images/01-hero-ruang-utama.webp">

  <!-- Twitter / X Card -->
  <meta name="twitter:card" content="summary_large_image">
  <meta name="twitter:title" content="Nama Restoran Asli — Kafe &amp; Sarapan Kota Anda">
  <meta name="twitter:description" content="Deskripsi singkat 120–155 karakter tentang menu unggulan, suasana ruang, lokasi kota, dan jam buka asli restoran Anda.">
  <meta name="twitter:image" content="https://domainklien.com/assets/images/01-hero-ruang-utama.webp">
```

- **Boleh diubah:** Teks isi di dalam `<title>`, nilai `content="..."` pada `description`, `og:site_name`, `og:title`, `og:description`, `twitter:title`, `twitter:description`, serta domain `https://domainklien.com/`.
- **Jangan diubah:** Nama atribut (`property="og:..."`, `name="twitter:..."`, `rel="canonical"`), nilai `og:type="website"`, `twitter:card="summary_large_image"`, dan jalur `./favicon.svg` (kecuali file favicon ikut diganti).
- **Langkah pemeriksaan:** Buka `index.html` di browser → klik kanan → *View Page Source* → pastikan domain asli tampil pada `canonical`, `og:url`, `og:image`, dan `twitter:image`. Jangan lupa samakan juga `meta_home_title` & `meta_home_desc` di `assets/js/translations.js` (lihat **7A.10**).

**B. Structured Data JSON-LD (`Restaurant`)**
- **Lokasi file:** `index.html` (baris 35–68)
- **Kata kunci pencarian (`Ctrl+F`):** `"@type": "Restaurant"`
- **Posisi pemasangan:** Di dalam tag `<head>...</head>`, setelah `<link rel="stylesheet" href="./assets/css/style.css">`
- **Status:** **WAJIB DIGANTI**

**KODE SAAT INI:**
```html
  <script type="application/ld+json">
  {
    "@context": "https://schema.org",
    "@type": "Restaurant",
    "name": "Racik Pagi",
    "url": "https://racikpagi.example/",
    "image": "https://racikpagi.example/assets/images/01-hero-ruang-utama.webp",
    "description": "Restoran dan kafe retro-modern yang menyajikan sarapan Nusantara, sajian sepanjang hari, dan kopi spesialti single origin.",
    "servesCuisine": ["Indonesian", "Breakfast", "Specialty Coffee"],
    "telephone": "+62-812-0000-0500",
    "address": {
      "@type": "PostalAddress",
      "streetAddress": "Jl. Kemang Timur Raya No. 50 (Alamat Demo)",
      "addressLocality": "Jakarta Selatan",
      "addressRegion": "DKI Jakarta",
      "postalCode": "12730",
      "addressCountry": "ID"
    },
    "openingHoursSpecification": [
      {
        "@type": "OpeningHoursSpecification",
        "dayOfWeek": ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday"],
        "opens": "07:00",
        "closes": "21:00"
      },
      {
        "@type": "OpeningHoursSpecification",
        "dayOfWeek": ["Saturday", "Sunday"],
        "opens": "07:00",
        "closes": "22:00"
      }
    ]
  }
  </script>
```

**KODE PENGGANTI:**
```html
  <script type="application/ld+json">
  {
    "@context": "https://schema.org",
    "@type": "Restaurant",
    "name": "Nama Restoran Asli",
    "url": "https://domainklien.com/",
    "image": "https://domainklien.com/assets/images/01-hero-ruang-utama.webp",
    "description": "Deskripsi asli restoran, jenis hidangan, dan suasana ruang makan.",
    "servesCuisine": ["Indonesian", "Breakfast", "Specialty Coffee"],
    "telephone": "+62-811-XXXX-XXXX",
    "address": {
      "@type": "PostalAddress",
      "streetAddress": "Jalan dan Nomor Gedung Asli",
      "addressLocality": "Kota/Kabupaten Asli",
      "addressRegion": "Provinsi Asli",
      "postalCode": "Kode Pos",
      "addressCountry": "ID"
    },
    "openingHoursSpecification": [
      {
        "@type": "OpeningHoursSpecification",
        "dayOfWeek": ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday"],
        "opens": "07:00",
        "closes": "21:00"
      },
      {
        "@type": "OpeningHoursSpecification",
        "dayOfWeek": ["Saturday", "Sunday"],
        "opens": "07:00",
        "closes": "22:00"
      }
    ]
  }
  </script>
```

- **Boleh diubah:** Nilai `name`, `url`, `image`, `description`, array `servesCuisine`, `telephone`, detail `address`, serta jam `opens`/`closes` dan `dayOfWeek`.
- **Jangan diubah:** `"@context"`, `"@type"`, nama-nama kunci JSON, tanda kutip ganda, serta koma antar properti.
- **Langkah pemeriksaan:** Setelah domain online, uji URL beranda menggunakan *Google Rich Results Test* untuk memastikan JSON terbaca tanpa syntax error.

**C. Heading Utama (`<h1>`) & Alt Text Gambar Hero/Unggulan**
- **Lokasi file:** `index.html` (baris 147, 200, 236, 267, 289, 311, 344)
- **Kata kunci pencarian (`Ctrl+F`):** `data-i18n="home_h1"` dan `01-hero-ruang-utama.webp`
- **Status:** **WAJIB DIGANTI**

**KODE SAAT INI (`<h1>`):**
```html
            <h1 class="hero-title" data-i18n="home_h1">Ritual pagi yang tenang, rasa yang terjaga.</h1>
```

**KODE PENGGANTI (`<h1>`):**
```html
            <h1 class="hero-title" data-i18n="home_h1">Headline Utama Asli Restoran Anda.</h1>
```
*(Ubah juga nilai `home_h1` di `assets/js/translations.js` bagian `I18N.id` & `I18N.en` agar tidak tertimpa JS.)*

**KODE SAAT INI (`<img>` utama beranda):**
```html
        <img src="./assets/images/01-hero-ruang-utama.webp" width="1376" height="768" alt="Ruang makan utama Racik Pagi dengan kursi banquette midnight navy, lampu gantung perak sikat, dan jendela lengkung menghadap taman tropis">
```
```html
          <img src="./assets/images/02-area-banquette-navy.webp" width="680" height="560" loading="lazy" alt="Sudut banquette kulit midnight navy di bawah lampu gantung perak sikat Racik Pagi">
```
```html
              <img src="./assets/images/03-menu-nasi-racik.webp" width="670" height="610" loading="lazy" alt="Nasi Goreng Racik Kampung dengan telur mata sapi, sate ayam, dan kerupuk udang">
```
```html
              <img src="./assets/images/08-menu-rendang-tartine.webp" width="680" height="544" loading="lazy" alt="Tartine Rendang Sapi Perlahan di atas roti country panggang dan piring perak">
```
```html
              <img src="./assets/images/06-minuman-manual-brew.webp" width="640" height="640" loading="lazy" alt="Barista menyeduh kopi manual brew V60 menggunakan teko leher angsa perak">
```
```html
          <img src="./assets/images/04-menu-kaya-toast.webp" width="670" height="610" loading="lazy" alt="Set sarapan roti sourdough kaya pandan, croissant mentega, dan telur setengah matang">
```

**KODE PENGGANTI (contoh pola untuk masing-masing `<img>`):**
```html
        <img src="./assets/images/01-hero-ruang-utama.webp" width="1376" height="768" alt="Deskripsi faktual foto ruang makan utama restoran Anda">
```
- **Boleh diubah:** Teks atribut `alt="..."` serta `width`/`height` bila resolusi foto pengganti berubah.
- **Jangan diubah:** Jalur relatif `./assets/images/...` (kecuali nama file diubah) dan `loading="lazy"` pada gambar di bawah layar pertama.

---

#### 7A.2 — `pages/tentang.html` (02. Tentang Restoran)

- **Lokasi file:** `pages/tentang.html` (baris 6–23, 99–105, 122)
- **Kata kunci pencarian (`Ctrl+F`):** `<title>Tentang Restoran`
- **Posisi pemasangan:** Di dalam `<head>...</head>` (meta) dan `<main>` (`<h1>`, breadcrumb, `<img>`)
- **Status:** **WAJIB DIGANTI**

**KODE SAAT INI (SEO `<head>`):**
```html
  <title>Tentang Restoran — Racik Pagi</title>
  <meta name="description" content="Kenali cerita brand, filosofi kuliner, visi, misi, serta standar bahan pilihan di balik setiap hidangan dan seduhan kopi Racik Pagi.">
  <meta name="robots" content="index, follow">
  <link rel="canonical" href="https://racikpagi.example/pages/tentang.html">
  <link rel="icon" type="image/svg+xml" href="../favicon.svg">

  <meta property="og:type" content="website">
  <meta property="og:locale" content="id_ID">
  <meta property="og:site_name" content="Racik Pagi">
  <meta property="og:title" content="Tentang Restoran — Racik Pagi">
  <meta property="og:description" content="Kenali cerita brand, filosofi kuliner, visi, misi, serta standar bahan pilihan di balik setiap hidangan dan seduhan kopi Racik Pagi.">
  <meta property="og:url" content="https://racikpagi.example/pages/tentang.html">
  <meta property="og:image" content="https://racikpagi.example/assets/images/02-area-banquette-navy.webp">

  <meta name="twitter:card" content="summary_large_image">
  <meta name="twitter:title" content="Tentang Restoran — Racik Pagi">
  <meta name="twitter:description" content="Kenali cerita brand, filosofi kuliner, visi, misi, serta standar bahan pilihan di balik setiap hidangan dan seduhan kopi Racik Pagi.">
  <meta name="twitter:image" content="https://racikpagi.example/assets/images/02-area-banquette-navy.webp">
```

**KODE PENGGANTI:**
```html
  <title>Tentang Kami — Nama Restoran Asli</title>
  <meta name="description" content="Cerita pendirian, filosofi dapur, visi, misi, dan standar kualitas bahan baku asli Nama Restoran Asli.">
  <meta name="robots" content="index, follow">
  <link rel="canonical" href="https://domainklien.com/pages/tentang.html">
  <link rel="icon" type="image/svg+xml" href="../favicon.svg">

  <meta property="og:type" content="website">
  <meta property="og:locale" content="id_ID">
  <meta property="og:site_name" content="Nama Restoran Asli">
  <meta property="og:title" content="Tentang Kami — Nama Restoran Asli">
  <meta property="og:description" content="Cerita pendirian, filosofi dapur, visi, misi, dan standar kualitas bahan baku asli Nama Restoran Asli.">
  <meta property="og:url" content="https://domainklien.com/pages/tentang.html">
  <meta property="og:image" content="https://domainklien.com/assets/images/02-area-banquette-navy.webp">

  <meta name="twitter:card" content="summary_large_image">
  <meta name="twitter:title" content="Tentang Kami — Nama Restoran Asli">
  <meta name="twitter:description" content="Cerita pendirian, filosofi dapur, visi, misi, dan standar kualitas bahan baku asli Nama Restoran Asli.">
  <meta name="twitter:image" content="https://domainklien.com/assets/images/02-area-banquette-navy.webp">
```

**KODE SAAT INI (`<h1>`, Breadcrumb & `<img>`):**
```html
          <nav class="breadcrumb" aria-label="Breadcrumb">
            <a href="../index.html" data-i18n="breadcrumb_home">Beranda</a>
            <span aria-hidden="true">/</span>
            <span data-i18n="nav_about">Tentang</span>
          </nav>
          <span class="micro-label" data-i18n="about_kicker">Halaman 02 · Profil Brand</span>
          <h1 class="mt-2" data-i18n="about_h1">Tentang Racik Pagi.</h1>
```
```html
          <img src="../assets/images/05-bar-espresso-latte.webp" width="720" height="580" alt="Mesin espresso perak sikat dan cangkir cappuccino di bar kopi Racik Pagi">
```
- **Boleh diubah:** Teks judul, deskripsi, domain, `about_h1` (sinkronkan dengan `translations.js`), serta `alt` foto.
- **Jangan diubah:** Jalur relatif `../index.html` dan `../favicon.svg`.
- **Langkah pemeriksaan:** Pastikan tab browser menampilkan judul baru dan tidak ada error 404 pada console saat membuka `pages/tentang.html`.

---

#### 7A.3 — `pages/menu-makanan.html` (03. Menu Makanan)

- **Lokasi file:** `pages/menu-makanan.html` (baris 6–23, 98–104)
- **Kata kunci pencarian (`Ctrl+F`):** `<title>Menu Makanan`
- **Status:** **WAJIB DIGANTI**

**KODE SAAT INI (SEO `<head>`):**
```html
  <title>Menu Makanan — Racik Pagi</title>
  <meta name="description" content="Daftar lengkap menu makanan Racik Pagi: sarapan Nusantara, hidangan utama, roti panggang, pastry, harga demo, label favorit, dan informasi alergen.">
  <meta name="robots" content="index, follow">
  <link rel="canonical" href="https://racikpagi.example/pages/menu-makanan.html">
  <link rel="icon" type="image/svg+xml" href="../favicon.svg">

  <meta property="og:type" content="website">
  <meta property="og:locale" content="id_ID">
  <meta property="og:site_name" content="Racik Pagi">
  <meta property="og:title" content="Menu Makanan — Racik Pagi">
  <meta property="og:description" content="Daftar lengkap menu makanan Racik Pagi: sarapan Nusantara, hidangan utama, roti panggang, pastry, harga demo, label favorit, dan informasi alergen.">
  <meta property="og:url" content="https://racikpagi.example/pages/menu-makanan.html">
  <meta property="og:image" content="https://racikpagi.example/assets/images/03-menu-nasi-racik.webp">

  <meta name="twitter:card" content="summary_large_image">
  <meta name="twitter:title" content="Menu Makanan — Racik Pagi">
  <meta name="twitter:description" content="Daftar lengkap menu makanan Racik Pagi: sarapan Nusantara, hidangan utama, roti panggang, pastry, harga demo, label favorit, dan informasi alergen.">
  <meta name="twitter:image" content="https://racikpagi.example/assets/images/03-menu-nasi-racik.webp">
```

**KODE PENGGANTI:**
```html
  <title>Menu Makanan — Nama Restoran Asli</title>
  <meta name="description" content="Jelajahi daftar menu makanan asli Nama Restoran Asli lengkap dengan harga resmi, kategori hidangan, dan catatan alergen.">
  <meta name="robots" content="index, follow">
  <link rel="canonical" href="https://domainklien.com/pages/menu-makanan.html">
  <link rel="icon" type="image/svg+xml" href="../favicon.svg">

  <meta property="og:type" content="website">
  <meta property="og:locale" content="id_ID">
  <meta property="og:site_name" content="Nama Restoran Asli">
  <meta property="og:title" content="Menu Makanan — Nama Restoran Asli">
  <meta property="og:description" content="Jelajahi daftar menu makanan asli Nama Restoran Asli lengkap dengan harga resmi, kategori hidangan, dan catatan alergen.">
  <meta property="og:url" content="https://domainklien.com/pages/menu-makanan.html">
  <meta property="og:image" content="https://domainklien.com/assets/images/03-menu-nasi-racik.webp">

  <meta name="twitter:card" content="summary_large_image">
  <meta name="twitter:title" content="Menu Makanan — Nama Restoran Asli">
  <meta name="twitter:description" content="Jelajahi daftar menu makanan asli Nama Restoran Asli lengkap dengan harga resmi, kategori hidangan, dan catatan alergen.">
  <meta name="twitter:image" content="https://domainklien.com/assets/images/03-menu-nasi-racik.webp">
```

**KODE SAAT INI (`<h1>` & Breadcrumb):**
```html
        <nav class="breadcrumb" aria-label="Breadcrumb">
          <a href="../index.html" data-i18n="breadcrumb_home">Beranda</a>
          <span aria-hidden="true">/</span>
          <span data-i18n="nav_food">Makanan</span>
        </nav>
        <span class="micro-label" data-i18n="food_kicker">Halaman 03 · Dapur</span>
        <h1 class="mt-2" data-i18n="food_h1">Menu Makanan.</h1>
```
- **Catatan:** Kartu menu makanan dan `alt` fotonya di halaman ini di-render otomatis oleh JS dari `SITE_DATA.dishes` di `assets/js/translations.js`. Samakan juga `meta_food_title` & `meta_food_desc` di `translations.js`.
- **Langkah pemeriksaan:** Cek filter tab *Semua / Sarapan / Hidangan Utama / Camilan & Roti* tetap bekerja dan pratinjau `og:image` mengarah ke URL valid.

---

#### 7A.4 — `pages/detail-menu.html` (04. Detail Menu)

- **Lokasi file:** `pages/detail-menu.html` (baris 6–23, 98–106, 120)
- **Kata kunci pencarian (`Ctrl+F`):** `<title>Detail Menu`
- **Status:** **WAJIB DIGANTI**

**KODE SAAT INI (SEO `<head>`):**
```html
  <title>Detail Menu &amp; Pilihan Tambahan — Racik Pagi</title>
  <meta name="description" content="Pelajari komposisi lengkap, ukuran porsi, tingkat kepedasan, informasi alergen, pilihan tambahan, dan rekomendasi minuman untuk menu unggulan Racik Pagi.">
  <meta name="robots" content="index, follow">
  <link rel="canonical" href="https://racikpagi.example/pages/detail-menu.html">
  <link rel="icon" type="image/svg+xml" href="../favicon.svg">

  <meta property="og:type" content="website">
  <meta property="og:locale" content="id_ID">
  <meta property="og:site_name" content="Racik Pagi">
  <meta property="og:title" content="Detail Menu &amp; Pilihan Tambahan — Racik Pagi">
  <meta property="og:description" content="Pelajari komposisi lengkap, ukuran porsi, tingkat kepedasan, informasi alergen, pilihan tambahan, dan rekomendasi minuman untuk menu unggulan Racik Pagi.">
  <meta property="og:url" content="https://racikpagi.example/pages/detail-menu.html">
  <meta property="og:image" content="https://racikpagi.example/assets/images/07-menu-ayam-serai.webp">

  <meta name="twitter:card" content="summary_large_image">
  <meta name="twitter:title" content="Detail Menu &amp; Pilihan Tambahan — Racik Pagi">
  <meta name="twitter:description" content="Pelajari komposisi lengkap, ukuran porsi, tingkat kepedasan, informasi alergen, pilihan tambahan, dan rekomendasi minuman untuk menu unggulan Racik Pagi.">
  <meta name="twitter:image" content="https://racikpagi.example/assets/images/07-menu-ayam-serai.webp">
```

**KODE PENGGANTI:**
```html
  <title>Detail Menu &amp; Pilihan Tambahan — Nama Restoran Asli</title>
  <meta name="description" content="Informasi lengkap komposisi, porsi, tingkat kepedasan, alergen, dan add-on menu unggulan Nama Restoran Asli.">
  <meta name="robots" content="index, follow">
  <link rel="canonical" href="https://domainklien.com/pages/detail-menu.html">
  <link rel="icon" type="image/svg+xml" href="../favicon.svg">

  <meta property="og:type" content="website">
  <meta property="og:locale" content="id_ID">
  <meta property="og:site_name" content="Nama Restoran Asli">
  <meta property="og:title" content="Detail Menu &amp; Pilihan Tambahan — Nama Restoran Asli">
  <meta property="og:description" content="Informasi lengkap komposisi, porsi, tingkat kepedasan, alergen, dan add-on menu unggulan Nama Restoran Asli.">
  <meta property="og:url" content="https://domainklien.com/pages/detail-menu.html">
  <meta property="og:image" content="https://domainklien.com/assets/images/07-menu-ayam-serai.webp">

  <meta name="twitter:card" content="summary_large_image">
  <meta name="twitter:title" content="Detail Menu &amp; Pilihan Tambahan — Nama Restoran Asli">
  <meta name="twitter:description" content="Informasi lengkap komposisi, porsi, tingkat kepedasan, alergen, dan add-on menu unggulan Nama Restoran Asli.">
  <meta name="twitter:image" content="https://domainklien.com/assets/images/07-menu-ayam-serai.webp">
```

**KODE SAAT INI (`<h1>`, Breadcrumb & `<img>` default):**
```html
        <nav class="breadcrumb" aria-label="Breadcrumb">
          <a href="../index.html" data-i18n="breadcrumb_home">Beranda</a>
          <span aria-hidden="true">/</span>
          <a href="./menu-makanan.html" data-i18n="nav_food">Makanan</a>
          <span aria-hidden="true">/</span>
          <span data-i18n="nav_detail">Detail</span>
        </nav>
        <span class="micro-label" data-i18n="detail_kicker">Halaman 04 · Lembar Hidangan</span>
        <h1 class="mt-2" data-i18n="detail_h1">Detail Menu.</h1>
```
```html
            <img src="../assets/images/03-menu-nasi-racik.webp" data-detail-img width="670" height="610" alt="Nasi Goreng Racik Kampung">
```
- **Jangan diubah:** Atribut `data-detail-img`, `data-detail-title`, `data-dish-selector`, dan seluruh `data-detail-*` karena dibutuhkan JavaScript untuk mengganti hidangan melalui parameter `?item=...`.
- **Langkah pemeriksaan:** Buka `pages/detail-menu.html?item=nasi-racik-kampung` dan centang salah satu add-on untuk memastikan kalkulator subtotal tetap berjalan.

---

#### 7A.5 — `pages/menu-minuman.html` (05. Menu Minuman)

- **Lokasi file:** `pages/menu-minuman.html` (baris 6–23, 98–104)
- **Kata kunci pencarian (`Ctrl+F`):** `<title>Menu Minuman`
- **Status:** **WAJIB DIGANTI**

**KODE SAAT INI (SEO `<head>`):**
```html
  <title>Menu Minuman &amp; Bar Kopi — Racik Pagi</title>
  <meta name="description" content="Jelajahi kopi spesialti espresso, manual brew V60 Nusantara, teh infusi pandan serai, dan minuman dingin Racik Pagi lengkap dengan ukuran serta pilihan panas/dingin.">
  <meta name="robots" content="index, follow">
  <link rel="canonical" href="https://racikpagi.example/pages/menu-minuman.html">
  <link rel="icon" type="image/svg+xml" href="../favicon.svg">

  <meta property="og:type" content="website">
  <meta property="og:locale" content="id_ID">
  <meta property="og:site_name" content="Racik Pagi">
  <meta property="og:title" content="Menu Minuman &amp; Bar Kopi — Racik Pagi">
  <meta property="og:description" content="Jelajahi kopi spesialti espresso, manual brew V60 Nusantara, teh infusi pandan serai, dan minuman dingin Racik Pagi lengkap dengan ukuran serta pilihan panas/dingin.">
  <meta property="og:url" content="https://racikpagi.example/pages/menu-minuman.html">
  <meta property="og:image" content="https://racikpagi.example/assets/images/09-minuman-es-kopi-aren.webp">

  <meta name="twitter:card" content="summary_large_image">
  <meta name="twitter:title" content="Menu Minuman &amp; Bar Kopi — Racik Pagi">
  <meta name="twitter:description" content="Jelajahi kopi spesialti espresso, manual brew V60 Nusantara, teh infusi pandan serai, dan minuman dingin Racik Pagi lengkap dengan ukuran serta pilihan panas/dingin.">
  <meta name="twitter:image" content="https://racikpagi.example/assets/images/09-minuman-es-kopi-aren.webp">
```

**KODE PENGGANTI:**
```html
  <title>Menu Minuman &amp; Bar Kopi — Nama Restoran Asli</title>
  <meta name="description" content="Daftar lengkap kopi espresso, manual brew, teh infusi, dan minuman dingin asli Nama Restoran Asli beserta pilihan panas/dingin.">
  <meta name="robots" content="index, follow">
  <link rel="canonical" href="https://domainklien.com/pages/menu-minuman.html">
  <link rel="icon" type="image/svg+xml" href="../favicon.svg">

  <meta property="og:type" content="website">
  <meta property="og:locale" content="id_ID">
  <meta property="og:site_name" content="Nama Restoran Asli">
  <meta property="og:title" content="Menu Minuman &amp; Bar Kopi — Nama Restoran Asli">
  <meta property="og:description" content="Daftar lengkap kopi espresso, manual brew, teh infusi, dan minuman dingin asli Nama Restoran Asli beserta pilihan panas/dingin.">
  <meta property="og:url" content="https://domainklien.com/pages/menu-minuman.html">
  <meta property="og:image" content="https://domainklien.com/assets/images/09-minuman-es-kopi-aren.webp">

  <meta name="twitter:card" content="summary_large_image">
  <meta name="twitter:title" content="Menu Minuman &amp; Bar Kopi — Nama Restoran Asli">
  <meta name="twitter:description" content="Daftar lengkap kopi espresso, manual brew, teh infusi, dan minuman dingin asli Nama Restoran Asli beserta pilihan panas/dingin.">
  <meta name="twitter:image" content="https://domainklien.com/assets/images/09-minuman-es-kopi-aren.webp">
```

**KODE SAAT INI (`<h1>` & Breadcrumb):**
```html
        <nav class="breadcrumb" aria-label="Breadcrumb">
          <a href="../index.html" data-i18n="breadcrumb_home">Beranda</a>
          <span aria-hidden="true">/</span>
          <span data-i18n="nav_drinks">Minuman</span>
        </nav>
        <span class="micro-label" data-i18n="drinks_kicker">Halaman 05 · Bar Kopi &amp; Teh</span>
        <h1 class="mt-2" data-i18n="drinks_h1">Menu Minuman.</h1>
```
- **Langkah pemeriksaan:** Samakan `meta_drinks_title` & `meta_drinks_desc` di `translations.js`, lalu cek toggle harga *Panas / Dingin* tetap berfungsi.

---

#### 7A.6 — `pages/paket-promo.html` (06. Paket & Promo)

- **Lokasi file:** `pages/paket-promo.html` (baris 6–23, 98–104, 113, 131, 149)
- **Kata kunci pencarian (`Ctrl+F`):** `<title>Paket &amp; Promo`
- **Status:** **WAJIB DIGANTI**

**KODE SAAT INI (SEO `<head>`):**
```html
  <title>Paket &amp; Promo — Racik Pagi</title>
  <meta name="description" content="Temukan paket sarapan berdua, bundling kopi dan roti pagi, serta penawaran ruang semi-privat Racik Pagi beserta syarat dan periode berlaku.">
  <meta name="robots" content="index, follow">
  <link rel="canonical" href="https://racikpagi.example/pages/paket-promo.html">
  <link rel="icon" type="image/svg+xml" href="../favicon.svg">

  <meta property="og:type" content="website">
  <meta property="og:locale" content="id_ID">
  <meta property="og:site_name" content="Racik Pagi">
  <meta property="og:title" content="Paket &amp; Promo — Racik Pagi">
  <meta property="og:description" content="Temukan paket sarapan berdua, bundling kopi dan roti pagi, serta penawaran ruang semi-privat Racik Pagi beserta syarat dan periode berlaku.">
  <meta property="og:url" content="https://racikpagi.example/pages/paket-promo.html">
  <meta property="og:image" content="https://racikpagi.example/assets/images/04-menu-kaya-toast.webp">

  <meta name="twitter:card" content="summary_large_image">
  <meta name="twitter:title" content="Paket &amp; Promo — Racik Pagi">
  <meta name="twitter:description" content="Temukan paket sarapan berdua, bundling kopi dan roti pagi, serta penawaran ruang semi-privat Racik Pagi beserta syarat dan periode berlaku.">
  <meta name="twitter:image" content="https://racikpagi.example/assets/images/04-menu-kaya-toast.webp">
```

**KODE PENGGANTI:**
```html
  <title>Paket &amp; Promo — Nama Restoran Asli</title>
  <meta name="description" content="Promo terbaru, paket bundling sarapan, dan penawaran grup semi-privat resmi di Nama Restoran Asli.">
  <meta name="robots" content="index, follow">
  <link rel="canonical" href="https://domainklien.com/pages/paket-promo.html">
  <link rel="icon" type="image/svg+xml" href="../favicon.svg">

  <meta property="og:type" content="website">
  <meta property="og:locale" content="id_ID">
  <meta property="og:site_name" content="Nama Restoran Asli">
  <meta property="og:title" content="Paket &amp; Promo — Nama Restoran Asli">
  <meta property="og:description" content="Promo terbaru, paket bundling sarapan, dan penawaran grup semi-privat resmi di Nama Restoran Asli.">
  <meta property="og:url" content="https://domainklien.com/pages/paket-promo.html">
  <meta property="og:image" content="https://domainklien.com/assets/images/04-menu-kaya-toast.webp">

  <meta name="twitter:card" content="summary_large_image">
  <meta name="twitter:title" content="Paket &amp; Promo — Nama Restoran Asli">
  <meta name="twitter:description" content="Promo terbaru, paket bundling sarapan, dan penawaran grup semi-privat resmi di Nama Restoran Asli.">
  <meta name="twitter:image" content="https://domainklien.com/assets/images/04-menu-kaya-toast.webp">
```

**KODE SAAT INI (`<h1>`, Breadcrumb & `<img>`):**
```html
        <nav class="breadcrumb" aria-label="Breadcrumb">
          <a href="../index.html" data-i18n="breadcrumb_home">Beranda</a>
          <span aria-hidden="true">/</span>
          <span data-i18n="nav_promo">Promo</span>
        </nav>
        <span class="micro-label" data-i18n="promo_kicker">Halaman 06 · Penawaran</span>
        <h1 class="mt-2" data-i18n="promo_h1">Paket &amp; Promo.</h1>
```
```html
            <img src="../assets/images/04-menu-kaya-toast.webp" width="670" height="610" alt="Paket Set Pagi Berdua dengan sourdough kaya pandan dan croissant">
```
```html
            <img src="../assets/images/10-menu-matcha-pandan.webp" width="670" height="600" alt="Bundling Jeda Kopi Pagi dengan kue lapis pandan kelapa dan minuman">
```
```html
            <img src="../assets/images/12-ruang-privat-keluarga.webp" width="630" height="630" alt="Ruang semi-privat dengan meja walnut panjang untuk paket keluarga dan grup">
```
- **Langkah pemeriksaan:** Samakan `meta_promo_title` & `meta_promo_desc` di `translations.js`, lalu pastikan akordion S&K dapat dibuka/tutup dengan mulus.

---

#### 7A.7 — `pages/suasana-area.html` (07. Suasana, Area & Galeri 12 Foto)

- **Lokasi file:** `pages/suasana-area.html` (baris 6–23, 98–104, 113, 124, 135, 223)
- **Kata kunci pencarian (`Ctrl+F`):** `<title>Suasana, Area`
- **Status:** **WAJIB DIGANTI**

**KODE SAAT INI (SEO `<head>`):**
```html
  <title>Suasana, Area &amp; Galeri — Racik Pagi</title>
  <meta name="description" content="Lihat area indoor banquette midnight navy, halaman luar tropis, ruang makan semi-privat, kapasitas meja, dan galeri interaktif 12 foto Racik Pagi.">
  <meta name="robots" content="index, follow">
  <link rel="canonical" href="https://racikpagi.example/pages/suasana-area.html">
  <link rel="icon" type="image/svg+xml" href="../favicon.svg">

  <meta property="og:type" content="website">
  <meta property="og:locale" content="id_ID">
  <meta property="og:site_name" content="Racik Pagi">
  <meta property="og:title" content="Suasana, Area &amp; Galeri — Racik Pagi">
  <meta property="og:description" content="Lihat area indoor banquette midnight navy, halaman luar tropis, ruang makan semi-privat, kapasitas meja, dan galeri interaktif 12 foto Racik Pagi.">
  <meta property="og:url" content="https://racikpagi.example/pages/suasana-area.html">
  <meta property="og:image" content="https://racikpagi.example/assets/images/11-suasana-halaman-luar.webp">

  <meta name="twitter:card" content="summary_large_image">
  <meta name="twitter:title" content="Suasana, Area &amp; Galeri — Racik Pagi">
  <meta name="twitter:description" content="Lihat area indoor banquette midnight navy, halaman luar tropis, ruang makan semi-privat, kapasitas meja, dan galeri interaktif 12 foto Racik Pagi.">
  <meta name="twitter:image" content="https://racikpagi.example/assets/images/11-suasana-halaman-luar.webp">
```

**KODE PENGGANTI:**
```html
  <title>Suasana, Area &amp; Galeri — Nama Restoran Asli</title>
  <meta name="description" content="Foto suasana area indoor, outdoor, ruang semi-privat, tabel kapasitas meja, dan galeri interaktif Nama Restoran Asli.">
  <meta name="robots" content="index, follow">
  <link rel="canonical" href="https://domainklien.com/pages/suasana-area.html">
  <link rel="icon" type="image/svg+xml" href="../favicon.svg">

  <meta property="og:type" content="website">
  <meta property="og:locale" content="id_ID">
  <meta property="og:site_name" content="Nama Restoran Asli">
  <meta property="og:title" content="Suasana, Area &amp; Galeri — Nama Restoran Asli">
  <meta property="og:description" content="Foto suasana area indoor, outdoor, ruang semi-privat, tabel kapasitas meja, dan galeri interaktif Nama Restoran Asli.">
  <meta property="og:url" content="https://domainklien.com/pages/suasana-area.html">
  <meta property="og:image" content="https://domainklien.com/assets/images/11-suasana-halaman-luar.webp">

  <meta name="twitter:card" content="summary_large_image">
  <meta name="twitter:title" content="Suasana, Area &amp; Galeri — Nama Restoran Asli">
  <meta name="twitter:description" content="Foto suasana area indoor, outdoor, ruang semi-privat, tabel kapasitas meja, dan galeri interaktif Nama Restoran Asli.">
  <meta name="twitter:image" content="https://domainklien.com/assets/images/11-suasana-halaman-luar.webp">
```

**KODE SAAT INI (`<h1>`, Breadcrumb & `<img>`):**
```html
        <nav class="breadcrumb" aria-label="Breadcrumb">
          <a href="../index.html" data-i18n="breadcrumb_home">Beranda</a>
          <span aria-hidden="true">/</span>
          <span data-i18n="nav_spaces">Suasana</span>
        </nav>
        <span class="micro-label" data-i18n="spaces_kicker">Halaman 07 · Ruang &amp; Galeri</span>
        <h1 class="mt-2" data-i18n="spaces_h1">Suasana &amp; Area.</h1>
```
```html
            <img src="../assets/images/02-area-banquette-navy.webp" width="680" height="560" alt="Aula Banquette Navy indoor dengan kursi kulit biru tua dan lampu perak">
```
```html
            <img src="../assets/images/11-suasana-halaman-luar.webp" width="680" height="620" alt="Teras halaman terbuka dengan payung peneduh, kursi baja pucat, dan tanaman tropis">
```
```html
            <img src="../assets/images/12-ruang-privat-keluarga.webp" width="630" height="630" alt="Ruang makan semi-privat berpartisi kaca dengan meja panjang kayu walnut">
```
```html
        <img src="../assets/images/01-hero-ruang-utama.webp" data-lb-img alt="Dokumentasi Racik Pagi">
```
- **Jangan diubah:** Atribut `data-lb-img`, `data-lb-counter`, `data-lb-title`, `data-lb-prev`, `data-lb-next`, dan `data-lb-close` agar Lightbox 12 foto tetap berfungsi penuh.
- **Langkah pemeriksaan:** Klik salah satu foto di `#galeri`, pastikan counter menunjukkan `1 / 12` (atau sesuai urutan), tombol panah kanan/kiri dan `Esc` berfungsi.

---

#### 7A.8 — `pages/fasilitas.html` (08. Fasilitas, FAQ & Kontak)

**A. Meta Dasar, Canonical, Open Graph & Twitter Card**
- **Lokasi file:** `pages/fasilitas.html` (baris 6–23, 131–137)
- **Kata kunci pencarian (`Ctrl+F`):** `<title>Fasilitas, FAQ`
- **Status:** **WAJIB DIGANTI**

**KODE SAAT INI (SEO `<head>`):**
```html
  <title>Fasilitas, FAQ &amp; Kontak — Racik Pagi</title>
  <meta name="description" content="Informasi Wi-Fi, parkir, ruang keluarga, aksesibilitas, metode pembayaran, tanya jawab (FAQ), lokasi Google Maps, serta formulir reservasi demo Racik Pagi.">
  <meta name="robots" content="index, follow">
  <link rel="canonical" href="https://racikpagi.example/pages/fasilitas.html">
  <link rel="icon" type="image/svg+xml" href="../favicon.svg">

  <meta property="og:type" content="website">
  <meta property="og:locale" content="id_ID">
  <meta property="og:site_name" content="Racik Pagi">
  <meta property="og:title" content="Fasilitas, FAQ &amp; Kontak — Racik Pagi">
  <meta property="og:description" content="Informasi Wi-Fi, parkir, ruang keluarga, aksesibilitas, metode pembayaran, tanya jawab (FAQ), lokasi Google Maps, serta formulir reservasi demo Racik Pagi.">
  <meta property="og:url" content="https://racikpagi.example/pages/fasilitas.html">
  <meta property="og:image" content="https://racikpagi.example/assets/images/12-ruang-privat-keluarga.webp">

  <meta name="twitter:card" content="summary_large_image">
  <meta name="twitter:title" content="Fasilitas, FAQ &amp; Kontak — Racik Pagi">
  <meta name="twitter:description" content="Informasi Wi-Fi, parkir, ruang keluarga, aksesibilitas, metode pembayaran, tanya jawab (FAQ), lokasi Google Maps, serta formulir reservasi demo Racik Pagi.">
  <meta name="twitter:image" content="https://racikpagi.example/assets/images/12-ruang-privat-keluarga.webp">
```

**KODE PENGGANTI:**
```html
  <title>Fasilitas, FAQ &amp; Kontak — Nama Restoran Asli</title>
  <meta name="description" content="Fasilitas restoran, parkir, metode pembayaran, FAQ, peta lokasi resmi, dan informasi kontak reservasi Nama Restoran Asli.">
  <meta name="robots" content="index, follow">
  <link rel="canonical" href="https://domainklien.com/pages/fasilitas.html">
  <link rel="icon" type="image/svg+xml" href="../favicon.svg">

  <meta property="og:type" content="website">
  <meta property="og:locale" content="id_ID">
  <meta property="og:site_name" content="Nama Restoran Asli">
  <meta property="og:title" content="Fasilitas, FAQ &amp; Kontak — Nama Restoran Asli">
  <meta property="og:description" content="Fasilitas restoran, parkir, metode pembayaran, FAQ, peta lokasi resmi, dan informasi kontak reservasi Nama Restoran Asli.">
  <meta property="og:url" content="https://domainklien.com/pages/fasilitas.html">
  <meta property="og:image" content="https://domainklien.com/assets/images/12-ruang-privat-keluarga.webp">

  <meta name="twitter:card" content="summary_large_image">
  <meta name="twitter:title" content="Fasilitas, FAQ &amp; Kontak — Nama Restoran Asli">
  <meta name="twitter:description" content="Fasilitas restoran, parkir, metode pembayaran, FAQ, peta lokasi resmi, dan informasi kontak reservasi Nama Restoran Asli.">
  <meta name="twitter:image" content="https://domainklien.com/assets/images/12-ruang-privat-keluarga.webp">
```

**B. Structured Data JSON-LD (`FAQPage`)**
- **Lokasi file:** `pages/fasilitas.html` (baris 30–61)
- **Kata kunci pencarian (`Ctrl+F`):** `"@type": "FAQPage"`
- **Posisi pemasangan:** Di dalam `<head>...</head>`, setelah `<link rel="stylesheet" href="../assets/css/style.css">`
- **Status:** **WAJIB DIGANTI** (isi wajib sama dengan teks FAQ yang terlihat di halaman!)

**KODE SAAT INI:**
```html
  <script type="application/ld+json">
  {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    "mainEntity": [
      {
        "@type": "Question",
        "name": "Apakah perlu melakukan reservasi sebelum datang?",
        "acceptedAnswer": {
          "@type": "Answer",
          "text": "Untuk kunjungan 1–4 orang pada hari kerja umumnya dapat langsung datang (walk-in). Untuk akhir pekan pagi atau grup 6–12 orang di ruang semi-privat, sangat disarankan menghubungi kami lebih dulu."
        }
      },
      {
        "@type": "Question",
        "name": "Apakah tersedia stopkontak dan Wi-Fi untuk bekerja?",
        "acceptedAnswer": {
          "@type": "Answer",
          "text": "Ya, area banquette indoor dilengkapi stopkontak di sepanjang sisi dinding dan koneksi Wi-Fi tamu yang nyaman pada jam tenang pagi hingga sore."
        }
      },
      {
        "@type": "Question",
        "name": "Kapan waktu terakhir pemesanan makanan dan minuman?",
        "acceptedAnswer": {
          "@type": "Answer",
          "text": "Pesanan terakhir dapur dan bar kopi ditutup 30 menit sebelum jam tutup harian (20.30 WIB pada Senin–Jumat dan 21.30 WIB pada akhir pekan)."
        }
      }
    ]
  }
  </script>
```

**KODE PENGGANTI (sesuaikan pertanyaan & jawaban dengan kebijakan asli restoran):**
```html
  <script type="application/ld+json">
  {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    "mainEntity": [
      {
        "@type": "Question",
        "name": "Pertanyaan 1 sesuai FAQ asli di halaman?",
        "acceptedAnswer": {
          "@type": "Answer",
          "text": "Jawaban 1 resmi sesuai teks yang tampil di halaman Fasilitas."
        }
      },
      {
        "@type": "Question",
        "name": "Pertanyaan 2 sesuai FAQ asli di halaman?",
        "acceptedAnswer": {
          "@type": "Answer",
          "text": "Jawaban 2 resmi sesuai teks yang tampil di halaman Fasilitas."
        }
      },
      {
        "@type": "Question",
        "name": "Pertanyaan 3 sesuai FAQ asli di halaman?",
        "acceptedAnswer": {
          "@type": "Answer",
          "text": "Jawaban 3 resmi sesuai teks yang tampil di halaman Fasilitas."
        }
      }
    ]
  }
  </script>
```

**C. `<h1>` & Breadcrumb**
```html
        <nav class="breadcrumb" aria-label="Breadcrumb">
          <a href="../index.html" data-i18n="breadcrumb_home">Beranda</a>
          <span aria-hidden="true">/</span>
          <span data-i18n="nav_facilities">Fasilitas</span>
        </nav>
        <span class="micro-label" data-i18n="fac_kicker">Halaman 08 · Layanan &amp; Kontak</span>
        <h1 class="mt-2" data-i18n="fac_h1">Fasilitas &amp; Kontak.</h1>
```
- **Langkah pemeriksaan:** Pastikan setiap pertanyaan di `FAQPage` sama persis dengan pertanyaan yang tampak di akordion `#faq`, lalu uji dengan *Google Rich Results Test* setelah online.

---

#### 7A.9 — Embed Peta & Tautan Lokasi (Beranda & Fasilitas)

- **Lokasi file:** `index.html` (baris 412–426) dan `pages/fasilitas.html` (baris 348, 353–358)
- **Kata kunci pencarian (`Ctrl+F`):** `openstreetmap.org/export/embed.html`
- **Status:** **WAJIB DIGANTI**

**KODE SAAT INI:**
```html
        <div class="map-frame">
          <iframe
            title="Peta lokasi contoh Racik Pagi di Kemang Timur, Jakarta Selatan"
            src="https://www.openstreetmap.org/export/embed.html?bbox=106.803%2C-6.244%2C106.817%2C-6.232&amp;layer=mapnik&amp;marker=-6.2383%2C106.8099"
            loading="lazy"
            referrerpolicy="no-referrer-when-downgrade">
          </iframe>
        </div>
```

**KODE PENGGANTI (pilihan 1 — ganti koordinat OpenStreetMap, atau pilihan 2 — tempel `<iframe>` dari Google Maps Embed):**
```html
        <div class="map-frame">
          <iframe
            title="Peta lokasi resmi Nama Restoran Asli"
            src="https://www.google.com/maps/embed?pb=GANTI_DENGAN_KODE_EMBED_RESMI_GOOGLE_MAPS"
            loading="lazy"
            referrerpolicy="no-referrer-when-downgrade">
          </iframe>
        </div>
```
- **Jangan diubah:** Kelas pembungkus `<div class="map-frame">`, atribut `loading="lazy"`, dan `referrerpolicy="no-referrer-when-downgrade"`.
- **Langkah pemeriksaan:** Buka kedua halaman dan pastikan pin peta menunjuk tepat ke lokasi asli restoran tanpa bingkai terpotong di desktop maupun HP.

---

#### 7A.10 — Sinkronisasi Meta SEO Dinamis (Bilingual ID/EN) di `assets/js/translations.js`

- **Lokasi file:** `assets/js/translations.js` (baris 414–692 untuk `id`, baris 790–1068 untuk `en`)
- **Kata kunci pencarian (`Ctrl+F`):** `meta_home_title`
- **Alasan:** `assets/js/main.js` (baris 50–67) membaca kunci `meta_<page>_title` dan `meta_<page>_desc` lalu menimpa `<title>`, `description`, `og:title`, `og:description`, `twitter:title`, dan `twitter:description` setiap kali halaman dimuat atau bahasa diubah. **Jika Anda hanya mengubah HTML tanpa mengubah `translations.js`, teks SEO lama akan muncul kembali saat JS berjalan.**
- **Status:** **WAJIB DIGANTI**

**KODE SAAT INI (Bahasa Indonesia di `I18N.id`):**
```javascript
      meta_home_title: 'Racik Pagi — Restoran & Kafe Retro-Modern Sepanjang Hari',
      meta_home_desc: 'Nikmati sarapan Nusantara modern, sajian utama hangat, kopi spesialti V60, dan ruang makan tenang di Racik Pagi. Buka setiap hari sejak pukul 07.00.',
      meta_about_title: 'Tentang Restoran — Racik Pagi',
      meta_about_desc: 'Kenali cerita brand, filosofi kuliner, visi, misi, serta standar bahan pilihan di balik setiap hidangan dan seduhan kopi Racik Pagi.',
      meta_food_title: 'Menu Makanan — Racik Pagi',
      meta_food_desc: 'Daftar lengkap menu makanan Racik Pagi: sarapan Nusantara, hidangan utama, roti panggang, pastry, harga demo, label favorit, dan informasi alergen.',
      meta_detail_title: 'Detail Menu & Pilihan Tambahan — Racik Pagi',
      meta_detail_desc: 'Pelajari komposisi lengkap, ukuran porsi, tingkat kepedasan, informasi alergen, pilihan tambahan, dan rekomendasi minuman untuk menu unggulan Racik Pagi.',
      meta_drinks_title: 'Menu Minuman & Bar Kopi — Racik Pagi',
      meta_drinks_desc: 'Jelajahi kopi spesialti espresso, manual brew V60 Nusantara, teh infusi pandan serai, dan minuman dingin Racik Pagi lengkap dengan ukuran serta pilihan panas/dingin.',
      meta_promo_title: 'Paket & Promo — Racik Pagi',
      meta_promo_desc: 'Temukan paket sarapan berdua, bundling kopi dan roti pagi, serta penawaran ruang semi-privat Racik Pagi beserta syarat dan periode berlaku.',
      meta_spaces_title: 'Suasana, Area & Galeri — Racik Pagi',
      meta_spaces_desc: 'Lihat area indoor banquette midnight navy, halaman luar tropis, ruang makan semi-privat, kapasitas meja, dan galeri interaktif 12 foto Racik Pagi.',
      meta_fac_title: 'Fasilitas, FAQ & Kontak — Racik Pagi',
      meta_fac_desc: 'Informasi Wi-Fi, parkir, ruang keluarga, aksesibilitas, metode pembayaran, tanya jawab (FAQ), lokasi Google Maps, serta formulir reservasi demo Racik Pagi.',
```

*(Catatan: di file asli kunci-kunci di atas tersebar per blok halaman pada baris 414–415, 498–499, 536–537, 563–564, 587–588, 610–611, 643–644, dan 691–692; versi `en` ada pada baris 790–791, 874–875, 912–913, 939–940, 963–964, 986–987, 1019–1020, dan 1067–1068.)*

- **Langkah pemeriksaan:** Muat ulang setiap halaman, ubah bahasa **ID ↔ EN**, lalu periksa `document.title` pada tab browser untuk memastikan kedua bahasa sudah menampilkan nama brand & deskripsi baru.

---

#### 7A.11 — Verifikasi Search Console, Analytics, GTM & Meta Pixel

- **Status saat ini:** **TIDAK DIGUNAKAN** (belum ada tag verifikasi Google Search Console, Google Analytics / GA4, Google Tag Manager, maupun Meta Pixel pada ke-8 file HTML).
- **Cara memasang bila dibutuhkan nanti:** Tempelkan tag `<meta name="google-site-verification" ...>` atau snippet GA4/GTM resmi dari penyedia tepat sebelum `</head>` pada `index.html` (dan halaman lain bila diminta oleh penyedia). Pastikan meminta persetujuan cookie/privasi bila berlaku di wilayah hukum target.

---

## 8. Technical SEO (`sitemap.xml`, `robots.txt` & Batasan Situs Statis)

### `sitemap.xml` (Status: **WAJIB DIGANTI** domain & tanggal `lastmod`)
- **Kata kunci pencarian (`Ctrl+F`):** `https://racikpagi.example/`

**KODE SAAT INI:**
```xml
<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
  <url>
    <loc>https://racikpagi.example/</loc>
    <lastmod>2026-12-22</lastmod>
    <changefreq>monthly</changefreq>
    <priority>1.0</priority>
  </url>
  <url>
    <loc>https://racikpagi.example/pages/tentang.html</loc>
    <lastmod>2026-12-22</lastmod>
    <changefreq>monthly</changefreq>
    <priority>0.8</priority>
  </url>
  <url>
    <loc>https://racikpagi.example/pages/menu-makanan.html</loc>
    <lastmod>2026-12-22</lastmod>
    <changefreq>weekly</changefreq>
    <priority>0.9</priority>
  </url>
  <url>
    <loc>https://racikpagi.example/pages/detail-menu.html</loc>
    <lastmod>2026-12-22</lastmod>
    <changefreq>weekly</changefreq>
    <priority>0.8</priority>
  </url>
  <url>
    <loc>https://racikpagi.example/pages/menu-minuman.html</loc>
    <lastmod>2026-12-22</lastmod>
    <changefreq>weekly</changefreq>
    <priority>0.9</priority>
  </url>
  <url>
    <loc>https://racikpagi.example/pages/paket-promo.html</loc>
    <lastmod>2026-12-22</lastmod>
    <changefreq>weekly</changefreq>
    <priority>0.8</priority>
  </url>
  <url>
    <loc>https://racikpagi.example/pages/suasana-area.html</loc>
    <lastmod>2026-12-22</lastmod>
    <changefreq>monthly</changefreq>
    <priority>0.8</priority>
  </url>
  <url>
    <loc>https://racikpagi.example/pages/fasilitas.html</loc>
    <lastmod>2026-12-22</lastmod>
    <changefreq>monthly</changefreq>
    <priority>0.9</priority>
  </url>
</urlset>
```

Ganti seluruh `https://racikpagi.example/` menjadi domain asli klien (misalnya `https://domainklien.com/`) dan perbarui tanggal `<lastmod>`.

### `robots.txt` (Status: **WAJIB DIGANTI** domain sitemap)
**KODE SAAT INI:**
```text
User-agent: *
Allow: /
Sitemap: https://racikpagi.example/sitemap.xml
```

**KODE PENGGANTI:**
```text
User-agent: *
Allow: /
Sitemap: https://domainklien.com/sitemap.xml
```

### Langkah Pihak Ketiga (Status: **BUTUH PIHAK KETIGA**)
1. **Google Search Console:** Daftarkan properti domain asli klien → verifikasi kepemilikan (DNS atau file/meta HTML) → kirimkan URL `https://domainklien.com/sitemap.xml`.
2. **Google Business Profile:** Pastikan nama restoran, alamat, jam buka, dan nomor telepon konsisten (*NAP consistency*) antara website dan profil Google Business agar pencarian lokal lebih akurat.
3. **Batasan situs statis:** File HTML murni tidak menjamin peringkat #1 di Google dan tidak otomatis mengirim sitemap atau memperbarui konten terindeks tanpa proses *crawling* mesin pencari.

---

## 9. Analytics & Tracking

| Layanan | Status | Keterangan |
| --- | --- | --- |
| Google Analytics 4 (GA4) | **TIDAK DIGUNAKAN** | Tidak dipasang secara bawaan agar situs ringan dan bebas skrip pelacak demo. |
| Google Tag Manager (GTM) | **TIDAK DIGUNAKAN** | Dapat ditambahkan manual di `<head>` bila dibutuhkan tim marketing. |
| Meta Pixel / TikTok Pixel | **TIDAK DIGUNAKAN** | Dapat ditambahkan bila menjalankan iklan berbayar. |

---

## 10. Fitur, Formulir & Integrasi

| Fitur | Lokasi | Status | Keterangan |
| --- | --- | --- | --- |
| Switch Bahasa ID/EN + `localStorage` | Header semua halaman (`assets/js/main.js`) | **SUDAH DIKONFIGURASI** | Menyimpan pilihan bahasa (`racik_pagi_lang`). |
| Filter kategori Makanan, Minuman & Galeri | `menu-makanan.html`, `menu-minuman.html`, `suasana-area.html` | **SUDAH DIKONFIGURASI** | Data bersumber dari `assets/js/translations.js`. |
| Kalkulator add-on Detail Menu & `?item=` | `detail-menu.html` (`assets/js/logic.js`) | **SUDAH DIKONFIGURASI** | Menjumlahkan harga dasar + add-on secara lokal. |
| Toggle harga Panas / Dingin minuman | `menu-minuman.html` | **SUDAH DIKONFIGURASI** | Memilih `priceHot` atau `priceIced` per kartu. |
| Lightbox interaktif 12 foto + keyboard | `suasana-area.html` | **SUDAH DIKONFIGURASI** | Mendukung panah kiri/kanan & tombol `Esc`. |
| Akordion S&K Promo & FAQ | `paket-promo.html`, `fasilitas.html` | **SUDAH DIKONFIGURASI** | Ramah keyboard (`aria-expanded`). |
| Tautan WhatsApp dinamis | Semua halaman (`data-wa-link`) | **WAJIB DIGANTI** nomor | Mengarah ke `https://wa.me/6281200000500` (nomor demo). |
| **Formulir Reservasi** | `pages/fasilitas.html#reservasi` | **BELUM AKTIF (Demo Frontend)** | Hanya memvalidasi input di browser dan menampilkan ringkasan lokal + tombol meneruskan ke WhatsApp. **Tidak mengirim data ke server/email/database.** Untuk pengiriman otomatis, hubungkan ke layanan **BUTUH PIHAK KETIGA** (Formspree, Web3Forms, Basin, atau API backend sendiri). |

---

## 11. Keamanan, Privasi & Legal

- **Status formulir:** Beri informasi jelas kepada pengunjung jika nanti formulir dihubungkan ke layanan eksternal agar sesuai prinsip perlindungan data pribadi.
- **Tautan eksternal:** Semua tautan `target="_blank"` sudah menggunakan `rel="noopener noreferrer"`.
- **Kebijakan privasi / alergen / pajak:** Paket demo ini belum menyertakan halaman hukum khusus (Kebijakan Privasi, Syarat & Ketentuan, sertifikasi halal). Bila diwajibkan oleh usaha klien, tambahkan catatan singkat di footer atau tautan ke dokumen resmi klien.
- **HTTPS:** Pastikan domain produksi mengaktifkan SSL/HTTPS agar Canonical, Open Graph, dan embed peta tampil aman tanpa peringatan *mixed content*.

---

## 12. Performa & Aksesibilitas

- Seluruh 12 foto sudah dikompresi dalam format `.webp` (total ~850 KB) dan dilengkapi `width`/`height` eksplisit untuk mencegah pergeseran tata letak (*CLS*).
- Gambar di bawah lipatan layar (*below the fold*) menggunakan `loading="lazy"`.
- Tipografi Google Fonts dimuat dengan `preconnect` agar render awal cepat.
- Tersedia *skip link* (`#main-content`), label `aria-*`, `aria-current="page"`, navigasi keyboard pada Lightbox & akordion, serta dukungan `prefers-reduced-motion`.
- **Periksa ulang setelah mengganti aset:** Jangan unggah foto mentah berukuran > 1 MB; kompres terlebih dahulu ke `.webp`.

---

## 13. Domain, Hosting & Publikasi

1. Siapkan hosting statis (misalnya Netlify, Cloudflare Pages, Vercel, GitHub Pages, atau cPanel `public_html`).
2. Unggah **isi** folder `Racik_Pagi_WEBSITE/` (sehingga `index.html` berada tepat di root web, bukan di dalam subfolder ganda).
3. Aktifkan SSL/HTTPS dan arahkan DNS domain resmi (`domainklien.com`).
4. Pastikan file `.md` dokumentasi boleh dihapus dari server produksi bila tidak ingin dapat diakses publik (simpan di folder arsip internal).

---

## 14. Pemeriksaan & Serah Terima

Sebelum menyerahkan atau memublikasikan website, pastikan Anda sudah memverifikasi daftar singkat di `CHECKLIST_SEBELUM_PUBLIKASI.md`, khususnya:
- [ ] Seluruh `https://racikpagi.example/` sudah diganti domain asli (cek lewat pencarian global `racikpagi.example`).
- [ ] Seluruh kontak demo (`6281200000500`, `halo@racikpagi.example`, alamat Kemang Timur demo, akun sosmed `.demo`) sudah diganti.
- [ ] Ketiga testimoni contoh sudah diganti ulasan asli atau dihapus bila belum ada.
- [ ] Ke-12 foto `.webp` sudah sesuai bisnis klien dan memiliki hak pakai resmi.
- [ ] Form reservasi sudah dihubungkan ke backend/pihak ketiga **atau** tetap berlabel jelas sebagai pratinjau menuju WhatsApp.
- [ ] Semua 8 halaman diuji di desktop, tablet, dan HP pada bahasa **ID** dan **EN**.
