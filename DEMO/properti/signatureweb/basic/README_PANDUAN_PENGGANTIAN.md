# Panduan Penggantian Website — Akar Hunian (D079)

Panduan praktis berbahasa Indonesia untuk mengganti seluruh data demo **Akar Hunian** menjadi website milik pelanggan sebenarnya. Seluruh lokasi file dan potongan kode HTML di bawah diambil langsung (*verbatim*) dari file final di dalam ZIP ini.

## Status Label
- **WAJIB DIGANTI**: harus diisi data resmi pelanggan sebelum publikasi.
- **OPSIONAL**: ubah bila pelanggan memiliki kebutuhan/aset tambahan.
- **SUDAH DIKONFIGURASI**: fungsi frontend aktif tanpa setup akun.
- **BUTUH PIHAK KETIGA**: memerlukan akun/server/layanan eksternal.
- **TIDAK DIGUNAKAN**: sengaja tidak dipasang dalam paket Signature Web Basic.

## 1. Ringkasan Item Penggantian Utama

| Item / Bagian | Status | Data yang Harus Disiapkan | Lokasi File Aktual | Cara Mengganti | Cara Memeriksa |
|---|---|---|---|---|---|
| Nama brand, telepon, WA, email, alamat, sosmed, peta | WAJIB DIGANTI | Identitas bisnis & kontak aktif | `assets/js/translations.js` (`window.AKAR_CONFIG`) dan footer/header di semua 8 file HTML | Ganti `brandName`, `whatsappNumber`, `email`, `address`, `mapsUrl`, `mapsEmbed`, serta semua link `wa.me/6281200000790` di HTML | Buka tiap halaman, klik WA, peta, dan periksa footer |
| Logo SVG & Favicon | OPSIONAL | Logo resmi pelanggan (SVG) | `favicon.svg` & `<svg>` dalam `.brand-mark` / `.footer-brand` di 8 HTML | Ganti isi `<svg>` atau gunakan `<img src="favicon.svg">` | Cek tab browser & header di desktop/mobile |
| Warna brand & tipografi | OPSIONAL | Kode HEX & font pilihan | `assets/css/style.css` (`:root`) | Ubah variabel `--ivory`, `--ink`, `--brass`, `--font-display`, `--font-body` | Muat ulang halaman & uji kontras teks |
| Data 6 properti (unit, harga, luas, status, spesifikasi) | WAJIB DIGANTI | Brosur, harga resmi, luas LT/LB, dokumen terverifikasi | `assets/js/translations.js` (`window.AKAR_PROPERTIES`) & kartu statis di `pages/katalog-properti.html` & baris unggulan di `index.html` | Perbarui objek `AKAR_PROPERTIES` serta nilai harga/teks yang tampil di HTML | Uji filter katalog & klik tiap link ke `detail-properti.html?id=` |
| Legalitas & tonggak sejarah perusahaan | WAJIB DIGANTI | Nama PT/CV, NIB (bila ada), histori asli | `pages/profil-developer.html` & `assets/js/translations.js` | Hapus placeholder `[Isi nama PT / CV resmi pelanggan]` dan ganti tahun 2022–2026 | Baca seluruh teks ID & EN di halaman Profil |
| Data proyek & progres lapangan | WAJIB DIGANTI | Nama proyek, jumlah unit, % progres nyata | `pages/proyek-kawasan.html` & `assets/js/translations.js` | Ubah teks proyek serta lebar `.progress-fill` (`style="width:..%;"`) | Uji filter tahap proyek & periksa angka % |
| Data denah & perbandingan tipe unit | WAJIB DIGANTI | Ukuran tanah/bangunan, kamar, denah final | `assets/js/translations.js` (`window.AKAR_FLOORPLANS`) & `pages/tipe-unit-denah.html` | Sesuaikan label, luas, harga, dan koordinat ruang SVG | Pindah tab tipe & uji kotak centang perbandingan |
| Data fasilitas sekitar & estimasi jarak | WAJIB DIGANTI | Daftar lokasi & jarak terverifikasi | `pages/fasilitas-lingkungan.html` | Edit baris `<tbody>` pada tabel `.compare-table` | Uji tombol filter Transportasi/Pendidikan/Kesehatan/Harian |
| Skema pembayaran & parameter simulasi KPR | OPSIONAL | DP, bunga acuan, tenor | `pages/skema-pembelian.html` & `assets/js/main.js` | Ubah teks opsi bayar & atribut `value`/`min`/`max` pada `#sim-price`, `#sim-dp`, `#sim-rate`, `#sim-tenor` | Geser slider & periksa kalkulasi bulanan |
| Konten bilingual ID / EN | WAJIB DIGANTI | Terjemahan final ID & EN | `assets/js/translations.js` (`window.AKAR_I18N`) | Edit kedua objek `id` dan `en` dengan pasangan kunci yang sama | Ganti tombol ID/EN di header di seluruh 8 halaman |
| Formulir konsultasi otomatis ke server/email | BUTUH PIHAK KETIGA | Formspree / Web3Forms / endpoint API | `index.html` (`#consult-form`) & `assets/js/main.js` | Saat ini validasi browser saja (BELUM aktif ke server). Tambahkan endpoint `action` atau integrasi fetch | Kirim form & pastikan notifikasi masuk ke inbox |
| Analytics (GA4/GTM/Meta Pixel) | TIDAK DIGUNAKAN | — | Tidak ada di HTML/JS | Tambahkan hanya jika pelanggan memiliki ID resmi | Cek tidak ada script tracking aktif saat demo |
| Database, login, admin panel, payment gateway | TIDAK DIGUNAKAN | — | Tidak termasuk paket Signature Web Basic | Memerlukan pengembangan backend terpisah | — |

## 2. Daftar 10 Aset Foto Lokal (Wajib Dipertahankan Tepat 10 Foto)

| File (`assets/images/`) | Halaman Pemakai | Rasio | Status | Catatan Lisensi / Penggantian |
|---|---|---|---|---|
| `01-hero-residensi-modern.jpg` | `index.html` | 3:4 | WAJIB DIGANTI | Fasad hero — ganti dengan foto proyek utama klien |
| `02-profil-studio-arsitek.jpg` | `pages/profil-developer.html` | 4:3 | WAJIB DIGANTI | Ruang galeri/kantor — ganti dengan foto studio asli klien |
| `03-katalog-rumah-cempaka.jpg` | `pages/katalog-properti.html` | 4:3 | WAJIB DIGANTI | Listing Rumah Tapak — ganti foto unit rumah asli |
| `04-katalog-apartemen-senja.jpg` | `pages/katalog-properti.html` | 4:3 | WAJIB DIGANTI | Listing Apartemen — ganti foto unit apartemen asli |
| `05-katalog-kavling-bukit.jpg` | `pages/katalog-properti.html` | 4:3 | WAJIB DIGANTI | Listing Tanah Kavling — ganti foto lahan asli |
| `06-katalog-komersial-atelier.jpg` | `pages/katalog-properti.html` | 4:3 | WAJIB DIGANTI | Listing Komersial — ganti foto ruko/kantor asli |
| `07-proyek-kawasan-utara.jpg` | `pages/proyek-kawasan.html` | 16:9 | WAJIB DIGANTI | Kawasan 01 — ganti perspektif/foto kawasan asli |
| `08-proyek-kawasan-selatan.jpg` | `pages/proyek-kawasan.html` | 16:9 | WAJIB DIGANTI | Kawasan 02 — ganti foto interior/klaster asli |
| `09-fasilitas-clubhouse-taman.jpg` | `pages/fasilitas-lingkungan.html` | 4:3 | WAJIB DIGANTI | Fasilitas Clubhouse — ganti foto fasilitas kawasan asli |
| `10-fasilitas-interior-lounge.jpg` | `pages/fasilitas-lingkungan.html` | 4:3 | WAJIB DIGANTI | Fasilitas Lounge — ganti foto lounge bersama asli |

> **Catatan:** `01–04`, `07`, dan `09` dibuat untuk demo ini; `05`, `06`, `08`, dan `10` diambil dari aset stok Unsplash yang disimpan lokal untuk demo. Sebelum penggunaan komersial, ganti dengan foto milik pelanggan atau verifikasi ulang ketentuan lisensi sumber.

## 3. Panduan Penggantian SEO Per Halaman (Kode Aktual *Verbatim*)

Ganti placeholder domain `https://akarhunian.example` dengan domain final HTTPS pelanggan. Jangan menghapus tag stylesheet, font, atau script `translations.js` / `main.js`.

### File: `index.html`

**Title tag**  
File: `index.html`  
Cari dengan Ctrl+F: `<title>`

KODE SAAT INI:
```html
<title>Akar Hunian — Properti Kurasi, Rumah Tapak, Apartemen &amp; Kavling</title>
```

KODE PENGGANTI:
```html
<title>GANTI_DENGAN_JUDUL_UNIK_HALAMAN — GANTI_NAMA_BRAND</title>
```

Yang diganti: teks di dalam `<title>...</title>` (unik untuk tiap halaman, hindari menumpuk kata kunci).  
Pemeriksaan: buka tab browser & source halaman, pastikan judul baru muncul satu kali.

**Meta description**  
File: `index.html`  
Cari dengan Ctrl+F: `name="description"`

KODE SAAT INI:
```html
<meta name="description" content="Akar Hunian mengkurasi rumah tapak, apartemen sudut, tanah kavling, dan ruang komersial di Jakarta, Tangerang Selatan, dan Bogor dengan spesifikasi transparan.">
```

KODE PENGGANTI:
```html
<meta name="description" content="GANTI_DENGAN_DESKRIPSI_UNIK_HALAMAN_INI_120_160_KARAKTER">
```

Yang diganti: hanya nilai `content`. Pertahankan atribut `name="description"`.  
Pemeriksaan: cek `view-source:` pastikan muncul tepat satu kali.

**Meta robots**  
File: `index.html`  
Cari dengan Ctrl+F: `name="robots"`

KODE SAAT INI:
```html
<meta name="robots" content="index, follow">
```

KODE PENGGANTI:
```html
<meta name="robots" content="index, follow">
```

Yang diganti: biarkan `index, follow` agar halaman dapat diindeks saat rilis produksi. Gunakan `noindex, nofollow` hanya bila halaman tidak boleh muncul di Google.  
Pemeriksaan: pastikan tidak ada `noindex` yang tertinggal setelah rilis.

**Canonical URL**  
File: `index.html`  
Cari dengan Ctrl+F: `rel="canonical"`

KODE SAAT INI:
```html
<link rel="canonical" href="https://akarhunian.example/index.html">
```

KODE PENGGANTI:
```html
<link rel="canonical" href="https://GANTI_DENGAN_DOMAIN_FINAL/index.html">
```

Yang diganti: ganti `akarhunian.example` dengan domain HTTPS final pelanggan.  
Pemeriksaan: buka source halaman dan pastikan URL cocok persis dengan alamat halaman itu sendiri.

**Open Graph**  
File: `index.html`  
Cari dengan Ctrl+F: `property="og:title"`

KODE SAAT INI:
```html
<meta property="og:title" content="Akar Hunian — Properti Kurasi &amp; Residensi Modern">
<meta property="og:description" content="Kurasi hunian, ruang kerja, dan kavling dengan tata ruang presisi, cahaya alami, serta informasi spesifikasi terbuka.">
<meta property="og:type" content="website">
<meta property="og:url" content="https://akarhunian.example/index.html">
<meta property="og:image" content="https://akarhunian.example/assets/images/01-hero-residensi-modern.jpg">
<meta property="og:locale" content="id_ID">
```

KODE PENGGANTI:
```html
<meta property="og:title" content="GANTI_DENGAN_JUDUL_OG_HALAMAN">
<meta property="og:description" content="GANTI_DENGAN_DESKRIPSI_OG_HALAMAN">
<meta property="og:type" content="website">
<meta property="og:url" content="https://GANTI_DENGAN_DOMAIN_FINAL/index.html">
<meta property="og:image" content="https://GANTI_DENGAN_DOMAIN_FINAL/assets/images/01-hero-residensi-modern.jpg">
<meta property="og:locale" content="id_ID">
```

Yang diganti: `og:title`, `og:description`, `og:url`, dan domain pada `og:image`. Pastikan gambar preview dapat diakses publik via HTTPS.  
Pemeriksaan: uji tautan menggunakan debugger berbagi WhatsApp/Facebook/LinkedIn setelah live.

**Twitter/X Card**  
File: `index.html`  
Cari dengan Ctrl+F: `name="twitter:card"`

KODE SAAT INI:
```html
<meta name="twitter:card" content="summary_large_image">
<meta name="twitter:title" content="Akar Hunian — Properti Kurasi">
<meta name="twitter:description" content="Rumah tapak, apartemen, kavling, dan ruang komersial dengan desain terukur.">
<meta name="twitter:image" content="https://akarhunian.example/assets/images/01-hero-residensi-modern.jpg">
```

KODE PENGGANTI:
```html
<meta name="twitter:card" content="summary_large_image">
<meta name="twitter:title" content="GANTI_DENGAN_JUDUL_TWITTER">
<meta name="twitter:description" content="GANTI_DENGAN_DESKRIPSI_TWITTER">
<meta name="twitter:image" content="https://GANTI_DENGAN_DOMAIN_FINAL/assets/images/01-hero-residensi-modern.jpg">
```

Yang diganti: nilai `content` pada `twitter:title`, `twitter:description`, dan URL publik `twitter:image`.  
Pemeriksaan: pastikan URL gambar `twitter:image` mengembalikan status `200 OK`.

**Favicon**  
File: `index.html`  
Cari dengan Ctrl+F: `rel="icon"`

KODE SAAT INI:
```html
<link rel="icon" type="image/svg+xml" href="favicon.svg">
```

KODE PENGGANTI:
```html
<link rel="icon" type="image/svg+xml" href="favicon.svg">
```

Yang diganti: ganti isi file `favicon.svg` di root folder (atau ubah `href` bila memakai file `.png`/`.ico` baru).  
Pemeriksaan: hard-refresh browser dan cek ikon pada tab.

**Heading utama (H1)**  
File: `index.html`  
Cari dengan Ctrl+F: `<h1 `

KODE SAAT INI:
```html
<h1 class="display-xl" data-i18n="home_hero_title">Hunian terukur untuk hidup yang tenang.</h1>
```

KODE PENGGANTI:
```html
<h1 class="display-xl" data-i18n="home_hero_title">GANTI_DENGAN_JUDUL_H1_UTAMA_HALAMAN</h1>
```

Yang diganti: teks judul utama (dan pasangan kuncinya di `assets/js/translations.js` sesuai atribut `data-i18n`). Pertahankan **tepat satu `<h1>`** per halaman.  
Pemeriksaan: cek halaman ID & EN setelah penggantian.

**Gambar & Alt Text #1**  
File: `index.html`  
Cari dengan Ctrl+F: `assets/images/01-hero-residensi-modern.jpg`

KODE SAAT INI:
```html
<img src="assets/images/01-hero-residensi-modern.jpg" alt="Fasad rumah modern minimalis Akar Hunian dengan plester kapur ivory hangat dan kisi kayu jati" width="960" height="1280" loading="eager">
```

KODE PENGGANTI:
```html
<img src="assets/images/01-hero-residensi-modern.jpg" alt="GANTI_DENGAN_DESKRIPSI_FOTO_YANG_AKURAT" width="960" height="1280" loading="eager">
```

Yang diganti: hanya nilai atribut `alt` (pertahankan `src`, `width`, `height`, `loading`).  
Pemeriksaan: pastikan foto tampil utuh dan `alt` menjelaskan isi foto.

**Structured Data (JSON-LD)**  
File: `index.html`  
Cari dengan Ctrl+F: `application/ld+json`

KODE SAAT INI:
```html
<script type="application/ld+json">
  {
    "@context": "https://schema.org",
    "@type": "RealEstateAgent",
    "name": "Akar Hunian",
    "description": "Kurasi hunian tapak, apartemen, tanah kavling, dan ruang komersial (data demo).",
    "url": "https://akarhunian.example/",
    "telephone": "+62-812-0000-0790",
    "email": "halo@akarhunian.example",
    "address": {
      "@type": "PostalAddress",
      "streetAddress": "Jl. Wijaya Timur No. 24, Kebayoran Baru",
      "addressLocality": "Jakarta Selatan",
      "postalCode": "12170",
      "addressCountry": "ID"
    }
  }
  </script>
```

KODE PENGGANTI:
```html
<script type="application/ld+json">
  {
    "@context": "https://schema.org",
    "@type": "RealEstateAgent",
    "name": "GANTI_NAMA_BRAND_RESMI",
    "description": "Kurasi hunian tapak, apartemen, tanah kavling, dan ruang komersial (data demo).",
    "url": "https://GANTI_DENGAN_DOMAIN_FINAL/",
    "telephone": "GANTI_NOMOR_TELEPON_RESMI",
    "email": "GANTI_EMAIL_RESMI",
    "address": {
      "@type": "PostalAddress",
      "streetAddress": "GANTI_ALAMAT_JALAN_RESMI",
      "addressLocality": "GANTI_KOTA_RESMI",
      "postalCode": "GANTI_KODE_POS",
      "addressCountry": "ID"
    }
  }
  </script>
```

Yang diganti: nama brand, URL, telepon, email, dan alamat harus sama persis dengan data yang tampil di halaman. Jangan tambahkan rating/ulasan palsu.  
Pemeriksaan: validasi menggunakan Google Rich Results Test setelah website online.

### File: `pages/profil-developer.html`

**Title tag**  
File: `pages/profil-developer.html`  
Cari dengan Ctrl+F: `<title>`

KODE SAAT INI:
```html
<title>Profil Developer — Akar Hunian</title>
```

KODE PENGGANTI:
```html
<title>GANTI_DENGAN_JUDUL_UNIK_HALAMAN — GANTI_NAMA_BRAND</title>
```

Yang diganti: teks di dalam `<title>...</title>` (unik untuk tiap halaman, hindari menumpuk kata kunci).  
Pemeriksaan: buka tab browser & source halaman, pastikan judul baru muncul satu kali.

**Meta description**  
File: `pages/profil-developer.html`  
Cari dengan Ctrl+F: `name="description"`

KODE SAAT INI:
```html
<meta name="description" content="Kenali profil kurasi, ruang lingkup layanan, kredensial yang perlu diverifikasi, dan pendekatan arsitektural Akar Hunian.">
```

KODE PENGGANTI:
```html
<meta name="description" content="GANTI_DENGAN_DESKRIPSI_UNIK_HALAMAN_INI_120_160_KARAKTER">
```

Yang diganti: hanya nilai `content`. Pertahankan atribut `name="description"`.  
Pemeriksaan: cek `view-source:` pastikan muncul tepat satu kali.

**Meta robots**  
File: `pages/profil-developer.html`  
Cari dengan Ctrl+F: `name="robots"`

KODE SAAT INI:
```html
<meta name="robots" content="index, follow">
```

KODE PENGGANTI:
```html
<meta name="robots" content="index, follow">
```

Yang diganti: biarkan `index, follow` agar halaman dapat diindeks saat rilis produksi. Gunakan `noindex, nofollow` hanya bila halaman tidak boleh muncul di Google.  
Pemeriksaan: pastikan tidak ada `noindex` yang tertinggal setelah rilis.

**Canonical URL**  
File: `pages/profil-developer.html`  
Cari dengan Ctrl+F: `rel="canonical"`

KODE SAAT INI:
```html
<link rel="canonical" href="https://akarhunian.example/pages/profil-developer.html">
```

KODE PENGGANTI:
```html
<link rel="canonical" href="https://GANTI_DENGAN_DOMAIN_FINAL/pages/profil-developer.html">
```

Yang diganti: ganti `akarhunian.example` dengan domain HTTPS final pelanggan.  
Pemeriksaan: buka source halaman dan pastikan URL cocok persis dengan alamat halaman itu sendiri.

**Open Graph**  
File: `pages/profil-developer.html`  
Cari dengan Ctrl+F: `property="og:title"`

KODE SAAT INI:
```html
<meta property="og:title" content="Profil Developer — Akar Hunian">
<meta property="og:description" content="Membangun dan mengkurasi hunian dengan proporsi ruang, ventilasi alami, serta keterbukaan spesifikasi.">
<meta property="og:type" content="website">
<meta property="og:url" content="https://akarhunian.example/pages/profil-developer.html">
<meta property="og:image" content="https://akarhunian.example/assets/images/02-profil-studio-arsitek.jpg">
<meta property="og:locale" content="id_ID">
```

KODE PENGGANTI:
```html
<meta property="og:title" content="GANTI_DENGAN_JUDUL_OG_HALAMAN">
<meta property="og:description" content="GANTI_DENGAN_DESKRIPSI_OG_HALAMAN">
<meta property="og:type" content="website">
<meta property="og:url" content="https://GANTI_DENGAN_DOMAIN_FINAL/pages/profil-developer.html">
<meta property="og:image" content="https://GANTI_DENGAN_DOMAIN_FINAL/assets/images/02-profil-studio-arsitek.jpg">
<meta property="og:locale" content="id_ID">
```

Yang diganti: `og:title`, `og:description`, `og:url`, dan domain pada `og:image`. Pastikan gambar preview dapat diakses publik via HTTPS.  
Pemeriksaan: uji tautan menggunakan debugger berbagi WhatsApp/Facebook/LinkedIn setelah live.

**Twitter/X Card**  
File: `pages/profil-developer.html`  
Cari dengan Ctrl+F: `name="twitter:card"`

KODE SAAT INI:
```html
<meta name="twitter:card" content="summary_large_image">
<meta name="twitter:title" content="Profil Developer — Akar Hunian">
<meta name="twitter:description" content="Profil, tonggak ilustrasi, dan pilar layanan properti Akar Hunian.">
<meta name="twitter:image" content="https://akarhunian.example/assets/images/02-profil-studio-arsitek.jpg">
```

KODE PENGGANTI:
```html
<meta name="twitter:card" content="summary_large_image">
<meta name="twitter:title" content="GANTI_DENGAN_JUDUL_TWITTER">
<meta name="twitter:description" content="GANTI_DENGAN_DESKRIPSI_TWITTER">
<meta name="twitter:image" content="https://GANTI_DENGAN_DOMAIN_FINAL/assets/images/02-profil-studio-arsitek.jpg">
```

Yang diganti: nilai `content` pada `twitter:title`, `twitter:description`, dan URL publik `twitter:image`.  
Pemeriksaan: pastikan URL gambar `twitter:image` mengembalikan status `200 OK`.

**Favicon**  
File: `pages/profil-developer.html`  
Cari dengan Ctrl+F: `rel="icon"`

KODE SAAT INI:
```html
<link rel="icon" type="image/svg+xml" href="../favicon.svg">
```

KODE PENGGANTI:
```html
<link rel="icon" type="image/svg+xml" href="../favicon.svg">
```

Yang diganti: ganti isi file `favicon.svg` di root folder (atau ubah `href` bila memakai file `.png`/`.ico` baru).  
Pemeriksaan: hard-refresh browser dan cek ikon pada tab.

**Heading utama (H1)**  
File: `pages/profil-developer.html`  
Cari dengan Ctrl+F: `<h1 `

KODE SAAT INI:
```html
<h1 class="display-xl" data-i18n="profil_title">Membangun dengan proporsi, bukan sekadar volume.</h1>
```

KODE PENGGANTI:
```html
<h1 class="display-xl" data-i18n="profil_title">GANTI_DENGAN_JUDUL_H1_UTAMA_HALAMAN</h1>
```

Yang diganti: teks judul utama (dan pasangan kuncinya di `assets/js/translations.js` sesuai atribut `data-i18n`). Pertahankan **tepat satu `<h1>`** per halaman.  
Pemeriksaan: cek halaman ID & EN setelah penggantian.

**Gambar & Alt Text #1**  
File: `pages/profil-developer.html`  
Cari dengan Ctrl+F: `../assets/images/02-profil-studio-arsitek.jpg`

KODE SAAT INI:
```html
<img src="../assets/images/02-profil-studio-arsitek.jpg" alt="Interior ruang galeri konsultasi Akar Hunian dengan meja batu kapur, maket arsitektur kayu, dan lampu gantung kuningan" width="1280" height="960" loading="eager">
```

KODE PENGGANTI:
```html
<img src="../assets/images/02-profil-studio-arsitek.jpg" alt="GANTI_DENGAN_DESKRIPSI_FOTO_YANG_AKURAT" width="1280" height="960" loading="eager">
```

Yang diganti: hanya nilai atribut `alt` (pertahankan `src`, `width`, `height`, `loading`).  
Pemeriksaan: pastikan foto tampil utuh dan `alt` menjelaskan isi foto.

**Structured Data (JSON-LD)**  
File: `pages/profil-developer.html`  
Status: **TIDAK DIGUNAKAN** pada halaman ini (schema `RealEstateAgent` ditempatkan di `index.html`).

**Breadcrumb & Tautan Internal**  
File: `pages/profil-developer.html`  
Cari dengan Ctrl+F: `class="breadcrumb"`

KODE SAAT INI:
```html
<nav class="breadcrumb" aria-label="Breadcrumb">
          <a href="../index.html" data-i18n="nav_home_mobile">Beranda</a>
          <span>/</span>
          <span data-i18n="profil_bc">Profil Developer</span>
        </nav>
```

KODE PENGGANTI:
```html
<nav class="breadcrumb" aria-label="Breadcrumb">
          <a href="../index.html" data-i18n="nav_home_mobile">Beranda</a>
          <span>/</span>
          <span data-i18n="profil_bc">Profil Developer</span>
        </nav>
```

Yang diganti: bila nama file halaman diubah, perbarui nilai `href` pada breadcrumb, header, mobile drawer, dan footer di seluruh 8 file HTML secara konsisten.  
Pemeriksaan: klik setiap tautan breadcrumb dan pastikan tidak ada halaman 404.

### File: `pages/katalog-properti.html`

**Title tag**  
File: `pages/katalog-properti.html`  
Cari dengan Ctrl+F: `<title>`

KODE SAAT INI:
```html
<title>Katalog Properti — Akar Hunian</title>
```

KODE PENGGANTI:
```html
<title>GANTI_DENGAN_JUDUL_UNIK_HALAMAN — GANTI_NAMA_BRAND</title>
```

Yang diganti: teks di dalam `<title>...</title>` (unik untuk tiap halaman, hindari menumpuk kata kunci).  
Pemeriksaan: buka tab browser & source halaman, pastikan judul baru muncul satu kali.

**Meta description**  
File: `pages/katalog-properti.html`  
Cari dengan Ctrl+F: `name="description"`

KODE SAAT INI:
```html
<meta name="description" content="Telusuri katalog rumah tapak, apartemen, tanah kavling, dan ruang komersial Akar Hunian lengkap dengan filter tipe, lokasi, dan pengurutan harga.">
```

KODE PENGGANTI:
```html
<meta name="description" content="GANTI_DENGAN_DESKRIPSI_UNIK_HALAMAN_INI_120_160_KARAKTER">
```

Yang diganti: hanya nilai `content`. Pertahankan atribut `name="description"`.  
Pemeriksaan: cek `view-source:` pastikan muncul tepat satu kali.

**Meta robots**  
File: `pages/katalog-properti.html`  
Cari dengan Ctrl+F: `name="robots"`

KODE SAAT INI:
```html
<meta name="robots" content="index, follow">
```

KODE PENGGANTI:
```html
<meta name="robots" content="index, follow">
```

Yang diganti: biarkan `index, follow` agar halaman dapat diindeks saat rilis produksi. Gunakan `noindex, nofollow` hanya bila halaman tidak boleh muncul di Google.  
Pemeriksaan: pastikan tidak ada `noindex` yang tertinggal setelah rilis.

**Canonical URL**  
File: `pages/katalog-properti.html`  
Cari dengan Ctrl+F: `rel="canonical"`

KODE SAAT INI:
```html
<link rel="canonical" href="https://akarhunian.example/pages/katalog-properti.html">
```

KODE PENGGANTI:
```html
<link rel="canonical" href="https://GANTI_DENGAN_DOMAIN_FINAL/pages/katalog-properti.html">
```

Yang diganti: ganti `akarhunian.example` dengan domain HTTPS final pelanggan.  
Pemeriksaan: buka source halaman dan pastikan URL cocok persis dengan alamat halaman itu sendiri.

**Open Graph**  
File: `pages/katalog-properti.html`  
Cari dengan Ctrl+F: `property="og:title"`

KODE SAAT INI:
```html
<meta property="og:title" content="Katalog Properti — Akar Hunian">
<meta property="og:description" content="Filter properti berdasarkan kategori rumah, apartemen, tanah, atau komersial serta lokasi.">
<meta property="og:type" content="website">
<meta property="og:url" content="https://akarhunian.example/pages/katalog-properti.html">
<meta property="og:image" content="https://akarhunian.example/assets/images/03-katalog-rumah-cempaka.jpg">
<meta property="og:locale" content="id_ID">
```

KODE PENGGANTI:
```html
<meta property="og:title" content="GANTI_DENGAN_JUDUL_OG_HALAMAN">
<meta property="og:description" content="GANTI_DENGAN_DESKRIPSI_OG_HALAMAN">
<meta property="og:type" content="website">
<meta property="og:url" content="https://GANTI_DENGAN_DOMAIN_FINAL/pages/katalog-properti.html">
<meta property="og:image" content="https://GANTI_DENGAN_DOMAIN_FINAL/assets/images/03-katalog-rumah-cempaka.jpg">
<meta property="og:locale" content="id_ID">
```

Yang diganti: `og:title`, `og:description`, `og:url`, dan domain pada `og:image`. Pastikan gambar preview dapat diakses publik via HTTPS.  
Pemeriksaan: uji tautan menggunakan debugger berbagi WhatsApp/Facebook/LinkedIn setelah live.

**Twitter/X Card**  
File: `pages/katalog-properti.html`  
Cari dengan Ctrl+F: `name="twitter:card"`

KODE SAAT INI:
```html
<meta name="twitter:card" content="summary_large_image">
<meta name="twitter:title" content="Katalog Properti — Akar Hunian">
<meta name="twitter:description" content="Indeks listing properti dengan filter interaktif dan perbandingan harga.">
<meta name="twitter:image" content="https://akarhunian.example/assets/images/03-katalog-rumah-cempaka.jpg">
```

KODE PENGGANTI:
```html
<meta name="twitter:card" content="summary_large_image">
<meta name="twitter:title" content="GANTI_DENGAN_JUDUL_TWITTER">
<meta name="twitter:description" content="GANTI_DENGAN_DESKRIPSI_TWITTER">
<meta name="twitter:image" content="https://GANTI_DENGAN_DOMAIN_FINAL/assets/images/03-katalog-rumah-cempaka.jpg">
```

Yang diganti: nilai `content` pada `twitter:title`, `twitter:description`, dan URL publik `twitter:image`.  
Pemeriksaan: pastikan URL gambar `twitter:image` mengembalikan status `200 OK`.

**Favicon**  
File: `pages/katalog-properti.html`  
Cari dengan Ctrl+F: `rel="icon"`

KODE SAAT INI:
```html
<link rel="icon" type="image/svg+xml" href="../favicon.svg">
```

KODE PENGGANTI:
```html
<link rel="icon" type="image/svg+xml" href="../favicon.svg">
```

Yang diganti: ganti isi file `favicon.svg` di root folder (atau ubah `href` bila memakai file `.png`/`.ico` baru).  
Pemeriksaan: hard-refresh browser dan cek ikon pada tab.

**Heading utama (H1)**  
File: `pages/katalog-properti.html`  
Cari dengan Ctrl+F: `<h1 `

KODE SAAT INI:
```html
<h1 class="display-xl" data-i18n="katalog_title">Katalog rumah, apartemen, tanah, dan komersial.</h1>
```

KODE PENGGANTI:
```html
<h1 class="display-xl" data-i18n="katalog_title">GANTI_DENGAN_JUDUL_H1_UTAMA_HALAMAN</h1>
```

Yang diganti: teks judul utama (dan pasangan kuncinya di `assets/js/translations.js` sesuai atribut `data-i18n`). Pertahankan **tepat satu `<h1>`** per halaman.  
Pemeriksaan: cek halaman ID & EN setelah penggantian.

**Gambar & Alt Text #1**  
File: `pages/katalog-properti.html`  
Cari dengan Ctrl+F: `../assets/images/03-katalog-rumah-cempaka.jpg`

KODE SAAT INI:
```html
<img src="../assets/images/03-katalog-rumah-cempaka.jpg" alt="Fasad rumah modern dua lantai Rumah Cempaka 144 dengan material beton, travertine, dan balkon kayu jati" width="1280" height="960" loading="lazy">
```

KODE PENGGANTI:
```html
<img src="../assets/images/03-katalog-rumah-cempaka.jpg" alt="GANTI_DENGAN_DESKRIPSI_FOTO_YANG_AKURAT" width="1280" height="960" loading="lazy">
```

Yang diganti: hanya nilai atribut `alt` (pertahankan `src`, `width`, `height`, `loading`).  
Pemeriksaan: pastikan foto tampil utuh dan `alt` menjelaskan isi foto.

**Gambar & Alt Text #2**  
File: `pages/katalog-properti.html`  
Cari dengan Ctrl+F: `../assets/images/04-katalog-apartemen-senja.jpg`

KODE SAAT INI:
```html
<img src="../assets/images/04-katalog-apartemen-senja.jpg" alt="Interior ruang keluarga Apartemen Senja 112 dengan jendela hitam tinggi dan dinding ivory hangat" width="1280" height="960" loading="lazy">
```

KODE PENGGANTI:
```html
<img src="../assets/images/04-katalog-apartemen-senja.jpg" alt="GANTI_DENGAN_DESKRIPSI_FOTO_YANG_AKURAT" width="1280" height="960" loading="lazy">
```

Yang diganti: hanya nilai atribut `alt` (pertahankan `src`, `width`, `height`, `loading`).  
Pemeriksaan: pastikan foto tampil utuh dan `alt` menjelaskan isi foto.

**Gambar & Alt Text #3**  
File: `pages/katalog-properti.html`  
Cari dengan Ctrl+F: `../assets/images/05-katalog-kavling-bukit.jpg`

KODE SAAT INI:
```html
<img src="../assets/images/05-katalog-kavling-bukit.jpg" alt="Hamparan lahan Kavling Bukit Asri 420 saat matahari pagi di kawasan perbukitan hijau" width="1200" height="800" loading="lazy">
```

KODE PENGGANTI:
```html
<img src="../assets/images/05-katalog-kavling-bukit.jpg" alt="GANTI_DENGAN_DESKRIPSI_FOTO_YANG_AKURAT" width="1200" height="800" loading="lazy">
```

Yang diganti: hanya nilai atribut `alt` (pertahankan `src`, `width`, `height`, `loading`).  
Pemeriksaan: pastikan foto tampil utuh dan `alt` menjelaskan isi foto.

**Gambar & Alt Text #4**  
File: `pages/katalog-properti.html`  
Cari dengan Ctrl+F: `../assets/images/06-katalog-komersial-atelier.jpg`

KODE SAAT INI:
```html
<img src="../assets/images/06-katalog-komersial-atelier.jpg" alt="Fasad gedung komersial kaca dan baja hitam modern di kawasan bisnis tempat Ruang Komersial Atelier 240" width="1200" height="800" loading="lazy">
```

KODE PENGGANTI:
```html
<img src="../assets/images/06-katalog-komersial-atelier.jpg" alt="GANTI_DENGAN_DESKRIPSI_FOTO_YANG_AKURAT" width="1200" height="800" loading="lazy">
```

Yang diganti: hanya nilai atribut `alt` (pertahankan `src`, `width`, `height`, `loading`).  
Pemeriksaan: pastikan foto tampil utuh dan `alt` menjelaskan isi foto.

**Gambar & Alt Text #5**  
File: `pages/katalog-properti.html`  
Cari dengan Ctrl+F: `<img `

KODE SAAT INI:
```html
<img>
```

KODE PENGGANTI:
```html
<img>
```

Yang diganti: hanya nilai atribut `alt` (pertahankan `src`, `width`, `height`, `loading`).  
Pemeriksaan: pastikan foto tampil utuh dan `alt` menjelaskan isi foto.

**Structured Data (JSON-LD)**  
File: `pages/katalog-properti.html`  
Status: **TIDAK DIGUNAKAN** pada halaman ini (schema `RealEstateAgent` ditempatkan di `index.html`).

**Breadcrumb & Tautan Internal**  
File: `pages/katalog-properti.html`  
Cari dengan Ctrl+F: `class="breadcrumb"`

KODE SAAT INI:
```html
<nav class="breadcrumb" aria-label="Breadcrumb">
          <a href="../index.html" data-i18n="nav_home_mobile">Beranda</a>
          <span>/</span>
          <span data-i18n="katalog_bc">Katalog Properti</span>
        </nav>
```

KODE PENGGANTI:
```html
<nav class="breadcrumb" aria-label="Breadcrumb">
          <a href="../index.html" data-i18n="nav_home_mobile">Beranda</a>
          <span>/</span>
          <span data-i18n="katalog_bc">Katalog Properti</span>
        </nav>
```

Yang diganti: bila nama file halaman diubah, perbarui nilai `href` pada breadcrumb, header, mobile drawer, dan footer di seluruh 8 file HTML secara konsisten.  
Pemeriksaan: klik setiap tautan breadcrumb dan pastikan tidak ada halaman 404.

### File: `pages/detail-properti.html`

**Title tag**  
File: `pages/detail-properti.html`  
Cari dengan Ctrl+F: `<title>`

KODE SAAT INI:
```html
<title>Detail Properti — Akar Hunian</title>
```

KODE PENGGANTI:
```html
<title>GANTI_DENGAN_JUDUL_UNIK_HALAMAN — GANTI_NAMA_BRAND</title>
```

Yang diganti: teks di dalam `<title>...</title>` (unik untuk tiap halaman, hindari menumpuk kata kunci).  
Pemeriksaan: buka tab browser & source halaman, pastikan judul baru muncul satu kali.

**Meta description**  
File: `pages/detail-properti.html`  
Cari dengan Ctrl+F: `name="description"`

KODE SAAT INI:
```html
<meta name="description" content="Dossier teknis properti Akar Hunian mencakup Property Highlights, Property Specifications, luas lahan/bangunan, harga contoh, dan status unit.">
```

KODE PENGGANTI:
```html
<meta name="description" content="GANTI_DENGAN_DESKRIPSI_UNIK_HALAMAN_INI_120_160_KARAKTER">
```

Yang diganti: hanya nilai `content`. Pertahankan atribut `name="description"`.  
Pemeriksaan: cek `view-source:` pastikan muncul tepat satu kali.

**Meta robots**  
File: `pages/detail-properti.html`  
Cari dengan Ctrl+F: `name="robots"`

KODE SAAT INI:
```html
<meta name="robots" content="index, follow">
```

KODE PENGGANTI:
```html
<meta name="robots" content="index, follow">
```

Yang diganti: biarkan `index, follow` agar halaman dapat diindeks saat rilis produksi. Gunakan `noindex, nofollow` hanya bila halaman tidak boleh muncul di Google.  
Pemeriksaan: pastikan tidak ada `noindex` yang tertinggal setelah rilis.

**Canonical URL**  
File: `pages/detail-properti.html`  
Cari dengan Ctrl+F: `rel="canonical"`

KODE SAAT INI:
```html
<link rel="canonical" href="https://akarhunian.example/pages/detail-properti.html">
```

KODE PENGGANTI:
```html
<link rel="canonical" href="https://GANTI_DENGAN_DOMAIN_FINAL/pages/detail-properti.html">
```

Yang diganti: ganti `akarhunian.example` dengan domain HTTPS final pelanggan.  
Pemeriksaan: buka source halaman dan pastikan URL cocok persis dengan alamat halaman itu sendiri.

**Open Graph**  
File: `pages/detail-properti.html`  
Cari dengan Ctrl+F: `property="og:title"`

KODE SAAT INI:
```html
<meta property="og:title" content="Detail Properti — Akar Hunian">
<meta property="og:description" content="Spesifikasi terperinci, highlight arsitektural, dan tautan konsultasi langsung per unit.">
<meta property="og:type" content="website">
<meta property="og:url" content="https://akarhunian.example/pages/detail-properti.html">
<meta property="og:image" content="https://akarhunian.example/assets/images/03-katalog-rumah-cempaka.jpg">
<meta property="og:locale" content="id_ID">
```

KODE PENGGANTI:
```html
<meta property="og:title" content="GANTI_DENGAN_JUDUL_OG_HALAMAN">
<meta property="og:description" content="GANTI_DENGAN_DESKRIPSI_OG_HALAMAN">
<meta property="og:type" content="website">
<meta property="og:url" content="https://GANTI_DENGAN_DOMAIN_FINAL/pages/detail-properti.html">
<meta property="og:image" content="https://GANTI_DENGAN_DOMAIN_FINAL/assets/images/03-katalog-rumah-cempaka.jpg">
<meta property="og:locale" content="id_ID">
```

Yang diganti: `og:title`, `og:description`, `og:url`, dan domain pada `og:image`. Pastikan gambar preview dapat diakses publik via HTTPS.  
Pemeriksaan: uji tautan menggunakan debugger berbagi WhatsApp/Facebook/LinkedIn setelah live.

**Twitter/X Card**  
File: `pages/detail-properti.html`  
Cari dengan Ctrl+F: `name="twitter:card"`

KODE SAAT INI:
```html
<meta name="twitter:card" content="summary_large_image">
<meta name="twitter:title" content="Detail Properti — Akar Hunian">
<meta name="twitter:description" content="Lihat highlight, spesifikasi, harga contoh, dan jadwal survei per unit.">
<meta name="twitter:image" content="https://akarhunian.example/assets/images/03-katalog-rumah-cempaka.jpg">
```

KODE PENGGANTI:
```html
<meta name="twitter:card" content="summary_large_image">
<meta name="twitter:title" content="GANTI_DENGAN_JUDUL_TWITTER">
<meta name="twitter:description" content="GANTI_DENGAN_DESKRIPSI_TWITTER">
<meta name="twitter:image" content="https://GANTI_DENGAN_DOMAIN_FINAL/assets/images/03-katalog-rumah-cempaka.jpg">
```

Yang diganti: nilai `content` pada `twitter:title`, `twitter:description`, dan URL publik `twitter:image`.  
Pemeriksaan: pastikan URL gambar `twitter:image` mengembalikan status `200 OK`.

**Favicon**  
File: `pages/detail-properti.html`  
Cari dengan Ctrl+F: `rel="icon"`

KODE SAAT INI:
```html
<link rel="icon" type="image/svg+xml" href="../favicon.svg">
```

KODE PENGGANTI:
```html
<link rel="icon" type="image/svg+xml" href="../favicon.svg">
```

Yang diganti: ganti isi file `favicon.svg` di root folder (atau ubah `href` bila memakai file `.png`/`.ico` baru).  
Pemeriksaan: hard-refresh browser dan cek ikon pada tab.

**Heading utama (H1)**  
File: `pages/detail-properti.html`  
Cari dengan Ctrl+F: `<h1 `

KODE SAAT INI:
```html
<h1 class="display-xl" data-i18n="detail_bc">Detail Properti</h1>
```

KODE PENGGANTI:
```html
<h1 class="display-xl" data-i18n="detail_bc">GANTI_DENGAN_JUDUL_H1_UTAMA_HALAMAN</h1>
```

Yang diganti: teks judul utama (dan pasangan kuncinya di `assets/js/translations.js` sesuai atribut `data-i18n`). Pertahankan **tepat satu `<h1>`** per halaman.  
Pemeriksaan: cek halaman ID & EN setelah penggantian.

**Gambar & Alt Text**  
File: `pages/detail-properti.html`  
Catatan: tidak ada tag `<img>` statis. Foto dan `alt` dirender otomatis melalui JavaScript dari objek `window.AKAR_PROPERTIES` di `assets/js/translations.js` (field `image` dan `alt.id` / `alt.en`).

**Structured Data (JSON-LD)**  
File: `pages/detail-properti.html`  
Status: **TIDAK DIGUNAKAN** pada halaman ini (schema `RealEstateAgent` ditempatkan di `index.html`).

**Breadcrumb & Tautan Internal**  
File: `pages/detail-properti.html`  
Cari dengan Ctrl+F: `class="breadcrumb"`

KODE SAAT INI:
```html
<nav class="breadcrumb" aria-label="Breadcrumb">
          <a href="../index.html" data-i18n="nav_home_mobile">Beranda</a>
          <span>/</span>
          <a href="katalog-properti.html" data-i18n="katalog_bc">Katalog Properti</a>
          <span>/</span>
          <span data-i18n="detail_bc">Detail Properti</span>
        </nav>
```

KODE PENGGANTI:
```html
<nav class="breadcrumb" aria-label="Breadcrumb">
          <a href="../index.html" data-i18n="nav_home_mobile">Beranda</a>
          <span>/</span>
          <a href="katalog-properti.html" data-i18n="katalog_bc">Katalog Properti</a>
          <span>/</span>
          <span data-i18n="detail_bc">Detail Properti</span>
        </nav>
```

Yang diganti: bila nama file halaman diubah, perbarui nilai `href` pada breadcrumb, header, mobile drawer, dan footer di seluruh 8 file HTML secara konsisten.  
Pemeriksaan: klik setiap tautan breadcrumb dan pastikan tidak ada halaman 404.

### File: `pages/proyek-kawasan.html`

**Title tag**  
File: `pages/proyek-kawasan.html`  
Cari dengan Ctrl+F: `<title>`

KODE SAAT INI:
```html
<title>Proyek &amp; Kawasan — Akar Hunian</title>
```

KODE PENGGANTI:
```html
<title>GANTI_DENGAN_JUDUL_UNIK_HALAMAN — GANTI_NAMA_BRAND</title>
```

Yang diganti: teks di dalam `<title>...</title>` (unik untuk tiap halaman, hindari menumpuk kata kunci).  
Pemeriksaan: buka tab browser & source halaman, pastikan judul baru muncul satu kali.

**Meta description**  
File: `pages/proyek-kawasan.html`  
Cari dengan Ctrl+F: `name="description"`

KODE SAAT INI:
```html
<meta name="description" content="Daftar proyek dan konsep kawasan Akar Hunian lengkap dengan ilustrasi progres pembangunan, kepadatan rendah, dan fasilitas lingkungan.">
```

KODE PENGGANTI:
```html
<meta name="description" content="GANTI_DENGAN_DESKRIPSI_UNIK_HALAMAN_INI_120_160_KARAKTER">
```

Yang diganti: hanya nilai `content`. Pertahankan atribut `name="description"`.  
Pemeriksaan: cek `view-source:` pastikan muncul tepat satu kali.

**Meta robots**  
File: `pages/proyek-kawasan.html`  
Cari dengan Ctrl+F: `name="robots"`

KODE SAAT INI:
```html
<meta name="robots" content="index, follow">
```

KODE PENGGANTI:
```html
<meta name="robots" content="index, follow">
```

Yang diganti: biarkan `index, follow` agar halaman dapat diindeks saat rilis produksi. Gunakan `noindex, nofollow` hanya bila halaman tidak boleh muncul di Google.  
Pemeriksaan: pastikan tidak ada `noindex` yang tertinggal setelah rilis.

**Canonical URL**  
File: `pages/proyek-kawasan.html`  
Cari dengan Ctrl+F: `rel="canonical"`

KODE SAAT INI:
```html
<link rel="canonical" href="https://akarhunian.example/pages/proyek-kawasan.html">
```

KODE PENGGANTI:
```html
<link rel="canonical" href="https://GANTI_DENGAN_DOMAIN_FINAL/pages/proyek-kawasan.html">
```

Yang diganti: ganti `akarhunian.example` dengan domain HTTPS final pelanggan.  
Pemeriksaan: buka source halaman dan pastikan URL cocok persis dengan alamat halaman itu sendiri.

**Open Graph**  
File: `pages/proyek-kawasan.html`  
Cari dengan Ctrl+F: `property="og:title"`

KODE SAAT INI:
```html
<meta property="og:title" content="Proyek &amp; Kawasan — Akar Hunian">
<meta property="og:description" content="Dua pengembangan kawasan berkepadatan rendah dengan koridor pedestrian rindang dan halaman privat.">
<meta property="og:type" content="website">
<meta property="og:url" content="https://akarhunian.example/pages/proyek-kawasan.html">
<meta property="og:image" content="https://akarhunian.example/assets/images/07-proyek-kawasan-utara.jpg">
<meta property="og:locale" content="id_ID">
```

KODE PENGGANTI:
```html
<meta property="og:title" content="GANTI_DENGAN_JUDUL_OG_HALAMAN">
<meta property="og:description" content="GANTI_DENGAN_DESKRIPSI_OG_HALAMAN">
<meta property="og:type" content="website">
<meta property="og:url" content="https://GANTI_DENGAN_DOMAIN_FINAL/pages/proyek-kawasan.html">
<meta property="og:image" content="https://GANTI_DENGAN_DOMAIN_FINAL/assets/images/07-proyek-kawasan-utara.jpg">
<meta property="og:locale" content="id_ID">
```

Yang diganti: `og:title`, `og:description`, `og:url`, dan domain pada `og:image`. Pastikan gambar preview dapat diakses publik via HTTPS.  
Pemeriksaan: uji tautan menggunakan debugger berbagi WhatsApp/Facebook/LinkedIn setelah live.

**Twitter/X Card**  
File: `pages/proyek-kawasan.html`  
Cari dengan Ctrl+F: `name="twitter:card"`

KODE SAAT INI:
```html
<meta name="twitter:card" content="summary_large_image">
<meta name="twitter:title" content="Proyek &amp; Kawasan — Akar Hunian">
<meta name="twitter:description" content="Konsep kawasan, jumlah unit contoh, dan ilustrasi progres infrastruktur.">
<meta name="twitter:image" content="https://akarhunian.example/assets/images/07-proyek-kawasan-utara.jpg">
```

KODE PENGGANTI:
```html
<meta name="twitter:card" content="summary_large_image">
<meta name="twitter:title" content="GANTI_DENGAN_JUDUL_TWITTER">
<meta name="twitter:description" content="GANTI_DENGAN_DESKRIPSI_TWITTER">
<meta name="twitter:image" content="https://GANTI_DENGAN_DOMAIN_FINAL/assets/images/07-proyek-kawasan-utara.jpg">
```

Yang diganti: nilai `content` pada `twitter:title`, `twitter:description`, dan URL publik `twitter:image`.  
Pemeriksaan: pastikan URL gambar `twitter:image` mengembalikan status `200 OK`.

**Favicon**  
File: `pages/proyek-kawasan.html`  
Cari dengan Ctrl+F: `rel="icon"`

KODE SAAT INI:
```html
<link rel="icon" type="image/svg+xml" href="../favicon.svg">
```

KODE PENGGANTI:
```html
<link rel="icon" type="image/svg+xml" href="../favicon.svg">
```

Yang diganti: ganti isi file `favicon.svg` di root folder (atau ubah `href` bila memakai file `.png`/`.ico` baru).  
Pemeriksaan: hard-refresh browser dan cek ikon pada tab.

**Heading utama (H1)**  
File: `pages/proyek-kawasan.html`  
Cari dengan Ctrl+F: `<h1 `

KODE SAAT INI:
```html
<h1 class="display-xl" data-i18n="proyek_title">Dua kawasan, dirancang dengan napas ruang yang lapang.</h1>
```

KODE PENGGANTI:
```html
<h1 class="display-xl" data-i18n="proyek_title">GANTI_DENGAN_JUDUL_H1_UTAMA_HALAMAN</h1>
```

Yang diganti: teks judul utama (dan pasangan kuncinya di `assets/js/translations.js` sesuai atribut `data-i18n`). Pertahankan **tepat satu `<h1>`** per halaman.  
Pemeriksaan: cek halaman ID & EN setelah penggantian.

**Gambar & Alt Text #1**  
File: `pages/proyek-kawasan.html`  
Cari dengan Ctrl+F: `../assets/images/07-proyek-kawasan-utara.jpg`

KODE SAAT INI:
```html
<img src="../assets/images/07-proyek-kawasan-utara.jpg" alt="Perspektif udara cluster perumahan modern Cluster Teduh dengan jalur pejalan kaki hijau rindang di tengah kawasan" width="1280" height="720" loading="eager">
```

KODE PENGGANTI:
```html
<img src="../assets/images/07-proyek-kawasan-utara.jpg" alt="GANTI_DENGAN_DESKRIPSI_FOTO_YANG_AKURAT" width="1280" height="720" loading="eager">
```

Yang diganti: hanya nilai atribut `alt` (pertahankan `src`, `width`, `height`, `loading`).  
Pemeriksaan: pastikan foto tampil utuh dan `alt` menjelaskan isi foto.

**Gambar & Alt Text #2**  
File: `pages/proyek-kawasan.html`  
Cari dengan Ctrl+F: `../assets/images/08-proyek-kawasan-selatan.jpg`

KODE SAAT INI:
```html
<img src="../assets/images/08-proyek-kawasan-selatan.jpg" alt="Interior hunian terbuka Pavilion Court dengan dinding aksen kayu jati dan pintu kaca geser menuju teras samping" width="1280" height="720" loading="lazy">
```

KODE PENGGANTI:
```html
<img src="../assets/images/08-proyek-kawasan-selatan.jpg" alt="GANTI_DENGAN_DESKRIPSI_FOTO_YANG_AKURAT" width="1280" height="720" loading="lazy">
```

Yang diganti: hanya nilai atribut `alt` (pertahankan `src`, `width`, `height`, `loading`).  
Pemeriksaan: pastikan foto tampil utuh dan `alt` menjelaskan isi foto.

**Structured Data (JSON-LD)**  
File: `pages/proyek-kawasan.html`  
Status: **TIDAK DIGUNAKAN** pada halaman ini (schema `RealEstateAgent` ditempatkan di `index.html`).

**Breadcrumb & Tautan Internal**  
File: `pages/proyek-kawasan.html`  
Cari dengan Ctrl+F: `class="breadcrumb"`

KODE SAAT INI:
```html
<nav class="breadcrumb" aria-label="Breadcrumb">
          <a href="../index.html" data-i18n="nav_home_mobile">Beranda</a>
          <span>/</span>
          <span data-i18n="proyek_bc">Proyek &amp; Kawasan</span>
        </nav>
```

KODE PENGGANTI:
```html
<nav class="breadcrumb" aria-label="Breadcrumb">
          <a href="../index.html" data-i18n="nav_home_mobile">Beranda</a>
          <span>/</span>
          <span data-i18n="proyek_bc">Proyek &amp; Kawasan</span>
        </nav>
```

Yang diganti: bila nama file halaman diubah, perbarui nilai `href` pada breadcrumb, header, mobile drawer, dan footer di seluruh 8 file HTML secara konsisten.  
Pemeriksaan: klik setiap tautan breadcrumb dan pastikan tidak ada halaman 404.

### File: `pages/tipe-unit-denah.html`

**Title tag**  
File: `pages/tipe-unit-denah.html`  
Cari dengan Ctrl+F: `<title>`

KODE SAAT INI:
```html
<title>Tipe Unit &amp; Denah — Akar Hunian</title>
```

KODE PENGGANTI:
```html
<title>GANTI_DENGAN_JUDUL_UNIK_HALAMAN — GANTI_NAMA_BRAND</title>
```

Yang diganti: teks di dalam `<title>...</title>` (unik untuk tiap halaman, hindari menumpuk kata kunci).  
Pemeriksaan: buka tab browser & source halaman, pastikan judul baru muncul satu kali.

**Meta description**  
File: `pages/tipe-unit-denah.html`  
Cari dengan Ctrl+F: `name="description"`

KODE SAAT INI:
```html
<meta name="description" content="Pelajari denah skematik interaktif Tipe 96, Tipe 144, dan Tipe 210 beserta perbandingan spesifikasi berdampingan dan rincian material bangunan.">
```

KODE PENGGANTI:
```html
<meta name="description" content="GANTI_DENGAN_DESKRIPSI_UNIK_HALAMAN_INI_120_160_KARAKTER">
```

Yang diganti: hanya nilai `content`. Pertahankan atribut `name="description"`.  
Pemeriksaan: cek `view-source:` pastikan muncul tepat satu kali.

**Meta robots**  
File: `pages/tipe-unit-denah.html`  
Cari dengan Ctrl+F: `name="robots"`

KODE SAAT INI:
```html
<meta name="robots" content="index, follow">
```

KODE PENGGANTI:
```html
<meta name="robots" content="index, follow">
```

Yang diganti: biarkan `index, follow` agar halaman dapat diindeks saat rilis produksi. Gunakan `noindex, nofollow` hanya bila halaman tidak boleh muncul di Google.  
Pemeriksaan: pastikan tidak ada `noindex` yang tertinggal setelah rilis.

**Canonical URL**  
File: `pages/tipe-unit-denah.html`  
Cari dengan Ctrl+F: `rel="canonical"`

KODE SAAT INI:
```html
<link rel="canonical" href="https://akarhunian.example/pages/tipe-unit-denah.html">
```

KODE PENGGANTI:
```html
<link rel="canonical" href="https://GANTI_DENGAN_DOMAIN_FINAL/pages/tipe-unit-denah.html">
```

Yang diganti: ganti `akarhunian.example` dengan domain HTTPS final pelanggan.  
Pemeriksaan: buka source halaman dan pastikan URL cocok persis dengan alamat halaman itu sendiri.

**Open Graph**  
File: `pages/tipe-unit-denah.html`  
Cari dengan Ctrl+F: `property="og:title"`

KODE SAAT INI:
```html
<meta property="og:title" content="Tipe Unit &amp; Denah — Akar Hunian">
<meta property="og:description" content="Diagram denah skematik SVG, perbandingan hingga tiga tipe unit, dan spesifikasi standar bangunan.">
<meta property="og:type" content="website">
<meta property="og:url" content="https://akarhunian.example/pages/tipe-unit-denah.html">
<meta property="og:image" content="https://akarhunian.example/assets/images/01-hero-residensi-modern.jpg">
<meta property="og:locale" content="id_ID">
```

KODE PENGGANTI:
```html
<meta property="og:title" content="GANTI_DENGAN_JUDUL_OG_HALAMAN">
<meta property="og:description" content="GANTI_DENGAN_DESKRIPSI_OG_HALAMAN">
<meta property="og:type" content="website">
<meta property="og:url" content="https://GANTI_DENGAN_DOMAIN_FINAL/pages/tipe-unit-denah.html">
<meta property="og:image" content="https://GANTI_DENGAN_DOMAIN_FINAL/assets/images/01-hero-residensi-modern.jpg">
<meta property="og:locale" content="id_ID">
```

Yang diganti: `og:title`, `og:description`, `og:url`, dan domain pada `og:image`. Pastikan gambar preview dapat diakses publik via HTTPS.  
Pemeriksaan: uji tautan menggunakan debugger berbagi WhatsApp/Facebook/LinkedIn setelah live.

**Twitter/X Card**  
File: `pages/tipe-unit-denah.html`  
Cari dengan Ctrl+F: `name="twitter:card"`

KODE SAAT INI:
```html
<meta name="twitter:card" content="summary_large_image">
<meta name="twitter:title" content="Tipe Unit &amp; Denah — Akar Hunian">
<meta name="twitter:description" content="Tinjau pembagian ruang lantai dasar dan atas serta matriks spesifikasi.">
<meta name="twitter:image" content="https://akarhunian.example/assets/images/01-hero-residensi-modern.jpg">
```

KODE PENGGANTI:
```html
<meta name="twitter:card" content="summary_large_image">
<meta name="twitter:title" content="GANTI_DENGAN_JUDUL_TWITTER">
<meta name="twitter:description" content="GANTI_DENGAN_DESKRIPSI_TWITTER">
<meta name="twitter:image" content="https://GANTI_DENGAN_DOMAIN_FINAL/assets/images/01-hero-residensi-modern.jpg">
```

Yang diganti: nilai `content` pada `twitter:title`, `twitter:description`, dan URL publik `twitter:image`.  
Pemeriksaan: pastikan URL gambar `twitter:image` mengembalikan status `200 OK`.

**Favicon**  
File: `pages/tipe-unit-denah.html`  
Cari dengan Ctrl+F: `rel="icon"`

KODE SAAT INI:
```html
<link rel="icon" type="image/svg+xml" href="../favicon.svg">
```

KODE PENGGANTI:
```html
<link rel="icon" type="image/svg+xml" href="../favicon.svg">
```

Yang diganti: ganti isi file `favicon.svg` di root folder (atau ubah `href` bila memakai file `.png`/`.ico` baru).  
Pemeriksaan: hard-refresh browser dan cek ikon pada tab.

**Heading utama (H1)**  
File: `pages/tipe-unit-denah.html`  
Cari dengan Ctrl+F: `<h1 `

KODE SAAT INI:
```html
<h1 class="display-xl" data-i18n="denah_title">Pelajari tata ruang sebelum memilih unit.</h1>
```

KODE PENGGANTI:
```html
<h1 class="display-xl" data-i18n="denah_title">GANTI_DENGAN_JUDUL_H1_UTAMA_HALAMAN</h1>
```

Yang diganti: teks judul utama (dan pasangan kuncinya di `assets/js/translations.js` sesuai atribut `data-i18n`). Pertahankan **tepat satu `<h1>`** per halaman.  
Pemeriksaan: cek halaman ID & EN setelah penggantian.

**Gambar & Alt Text**  
File: `pages/tipe-unit-denah.html`  
Status: **TIDAK DIGUNAKAN** pada halaman ini (tidak ada tag `<img>` konten statis).

**Structured Data (JSON-LD)**  
File: `pages/tipe-unit-denah.html`  
Status: **TIDAK DIGUNAKAN** pada halaman ini (schema `RealEstateAgent` ditempatkan di `index.html`).

**Breadcrumb & Tautan Internal**  
File: `pages/tipe-unit-denah.html`  
Cari dengan Ctrl+F: `class="breadcrumb"`

KODE SAAT INI:
```html
<nav class="breadcrumb" aria-label="Breadcrumb">
          <a href="../index.html" data-i18n="nav_home_mobile">Beranda</a>
          <span>/</span>
          <span data-i18n="denah_bc">Tipe Unit &amp; Denah</span>
        </nav>
```

KODE PENGGANTI:
```html
<nav class="breadcrumb" aria-label="Breadcrumb">
          <a href="../index.html" data-i18n="nav_home_mobile">Beranda</a>
          <span>/</span>
          <span data-i18n="denah_bc">Tipe Unit &amp; Denah</span>
        </nav>
```

Yang diganti: bila nama file halaman diubah, perbarui nilai `href` pada breadcrumb, header, mobile drawer, dan footer di seluruh 8 file HTML secara konsisten.  
Pemeriksaan: klik setiap tautan breadcrumb dan pastikan tidak ada halaman 404.

### File: `pages/fasilitas-lingkungan.html`

**Title tag**  
File: `pages/fasilitas-lingkungan.html`  
Cari dengan Ctrl+F: `<title>`

KODE SAAT INI:
```html
<title>Fasilitas &amp; Lingkungan — Akar Hunian</title>
```

KODE PENGGANTI:
```html
<title>GANTI_DENGAN_JUDUL_UNIK_HALAMAN — GANTI_NAMA_BRAND</title>
```

Yang diganti: teks di dalam `<title>...</title>` (unik untuk tiap halaman, hindari menumpuk kata kunci).  
Pemeriksaan: buka tab browser & source halaman, pastikan judul baru muncul satu kali.

**Meta description**  
File: `pages/fasilitas-lingkungan.html`  
Cari dengan Ctrl+F: `name="description"`

KODE SAAT INI:
```html
<meta name="description" content="Fasilitas kawasan Akar Hunian mencakup paviliun clubhouse, ruang baca bersama, jalur pejalan kaki teduh, estimasi akses sekitar, dan peta lokasi.">
```

KODE PENGGANTI:
```html
<meta name="description" content="GANTI_DENGAN_DESKRIPSI_UNIK_HALAMAN_INI_120_160_KARAKTER">
```

Yang diganti: hanya nilai `content`. Pertahankan atribut `name="description"`.  
Pemeriksaan: cek `view-source:` pastikan muncul tepat satu kali.

**Meta robots**  
File: `pages/fasilitas-lingkungan.html`  
Cari dengan Ctrl+F: `name="robots"`

KODE SAAT INI:
```html
<meta name="robots" content="index, follow">
```

KODE PENGGANTI:
```html
<meta name="robots" content="index, follow">
```

Yang diganti: biarkan `index, follow` agar halaman dapat diindeks saat rilis produksi. Gunakan `noindex, nofollow` hanya bila halaman tidak boleh muncul di Google.  
Pemeriksaan: pastikan tidak ada `noindex` yang tertinggal setelah rilis.

**Canonical URL**  
File: `pages/fasilitas-lingkungan.html`  
Cari dengan Ctrl+F: `rel="canonical"`

KODE SAAT INI:
```html
<link rel="canonical" href="https://akarhunian.example/pages/fasilitas-lingkungan.html">
```

KODE PENGGANTI:
```html
<link rel="canonical" href="https://GANTI_DENGAN_DOMAIN_FINAL/pages/fasilitas-lingkungan.html">
```

Yang diganti: ganti `akarhunian.example` dengan domain HTTPS final pelanggan.  
Pemeriksaan: buka source halaman dan pastikan URL cocok persis dengan alamat halaman itu sendiri.

**Open Graph**  
File: `pages/fasilitas-lingkungan.html`  
Cari dengan Ctrl+F: `property="og:title"`

KODE SAAT INI:
```html
<meta property="og:title" content="Fasilitas &amp; Lingkungan — Akar Hunian">
<meta property="og:description" content="Paviliun clubhouse, lounge bersama, serta estimasi jarak menuju transportasi, pendidikan, dan kesehatan.">
<meta property="og:type" content="website">
<meta property="og:url" content="https://akarhunian.example/pages/fasilitas-lingkungan.html">
<meta property="og:image" content="https://akarhunian.example/assets/images/09-fasilitas-clubhouse-taman.jpg">
<meta property="og:locale" content="id_ID">
```

KODE PENGGANTI:
```html
<meta property="og:title" content="GANTI_DENGAN_JUDUL_OG_HALAMAN">
<meta property="og:description" content="GANTI_DENGAN_DESKRIPSI_OG_HALAMAN">
<meta property="og:type" content="website">
<meta property="og:url" content="https://GANTI_DENGAN_DOMAIN_FINAL/pages/fasilitas-lingkungan.html">
<meta property="og:image" content="https://GANTI_DENGAN_DOMAIN_FINAL/assets/images/09-fasilitas-clubhouse-taman.jpg">
<meta property="og:locale" content="id_ID">
```

Yang diganti: `og:title`, `og:description`, `og:url`, dan domain pada `og:image`. Pastikan gambar preview dapat diakses publik via HTTPS.  
Pemeriksaan: uji tautan menggunakan debugger berbagi WhatsApp/Facebook/LinkedIn setelah live.

**Twitter/X Card**  
File: `pages/fasilitas-lingkungan.html`  
Cari dengan Ctrl+F: `name="twitter:card"`

KODE SAAT INI:
```html
<meta name="twitter:card" content="summary_large_image">
<meta name="twitter:title" content="Fasilitas &amp; Lingkungan — Akar Hunian">
<meta name="twitter:description" content="Ekosistem kawasan yang tenang dan terhubung ke fasilitas harian.">
<meta name="twitter:image" content="https://akarhunian.example/assets/images/09-fasilitas-clubhouse-taman.jpg">
```

KODE PENGGANTI:
```html
<meta name="twitter:card" content="summary_large_image">
<meta name="twitter:title" content="GANTI_DENGAN_JUDUL_TWITTER">
<meta name="twitter:description" content="GANTI_DENGAN_DESKRIPSI_TWITTER">
<meta name="twitter:image" content="https://GANTI_DENGAN_DOMAIN_FINAL/assets/images/09-fasilitas-clubhouse-taman.jpg">
```

Yang diganti: nilai `content` pada `twitter:title`, `twitter:description`, dan URL publik `twitter:image`.  
Pemeriksaan: pastikan URL gambar `twitter:image` mengembalikan status `200 OK`.

**Favicon**  
File: `pages/fasilitas-lingkungan.html`  
Cari dengan Ctrl+F: `rel="icon"`

KODE SAAT INI:
```html
<link rel="icon" type="image/svg+xml" href="../favicon.svg">
```

KODE PENGGANTI:
```html
<link rel="icon" type="image/svg+xml" href="../favicon.svg">
```

Yang diganti: ganti isi file `favicon.svg` di root folder (atau ubah `href` bila memakai file `.png`/`.ico` baru).  
Pemeriksaan: hard-refresh browser dan cek ikon pada tab.

**Heading utama (H1)**  
File: `pages/fasilitas-lingkungan.html`  
Cari dengan Ctrl+F: `<h1 `

KODE SAAT INI:
```html
<h1 class="display-xl" data-i18n="fas_title">Lingkungan tenang yang terhubung ke fasilitas kota.</h1>
```

KODE PENGGANTI:
```html
<h1 class="display-xl" data-i18n="fas_title">GANTI_DENGAN_JUDUL_H1_UTAMA_HALAMAN</h1>
```

Yang diganti: teks judul utama (dan pasangan kuncinya di `assets/js/translations.js` sesuai atribut `data-i18n`). Pertahankan **tepat satu `<h1>`** per halaman.  
Pemeriksaan: cek halaman ID & EN setelah penggantian.

**Gambar & Alt Text #1**  
File: `pages/fasilitas-lingkungan.html`  
Cari dengan Ctrl+F: `../assets/images/09-fasilitas-clubhouse-taman.jpg`

KODE SAAT INI:
```html
<img src="../assets/images/09-fasilitas-clubhouse-taman.jpg" alt="Paviliun clubhouse modern beratap tipis dengan kolam pantul panjang dan halaman rumput hijau" width="1280" height="960" loading="eager">
```

KODE PENGGANTI:
```html
<img src="../assets/images/09-fasilitas-clubhouse-taman.jpg" alt="GANTI_DENGAN_DESKRIPSI_FOTO_YANG_AKURAT" width="1280" height="960" loading="eager">
```

Yang diganti: hanya nilai atribut `alt` (pertahankan `src`, `width`, `height`, `loading`).  
Pemeriksaan: pastikan foto tampil utuh dan `alt` menjelaskan isi foto.

**Gambar & Alt Text #2**  
File: `pages/fasilitas-lingkungan.html`  
Cari dengan Ctrl+F: `../assets/images/10-fasilitas-interior-lounge.jpg`

KODE SAAT INI:
```html
<img src="../assets/images/10-fasilitas-interior-lounge.jpg" alt="Interior ruang lounge bersama dengan sofa kulit hangat, kursi berlengan hitam putih, dan pencahayaan alami" width="1200" height="900" loading="lazy">
```

KODE PENGGANTI:
```html
<img src="../assets/images/10-fasilitas-interior-lounge.jpg" alt="GANTI_DENGAN_DESKRIPSI_FOTO_YANG_AKURAT" width="1200" height="900" loading="lazy">
```

Yang diganti: hanya nilai atribut `alt` (pertahankan `src`, `width`, `height`, `loading`).  
Pemeriksaan: pastikan foto tampil utuh dan `alt` menjelaskan isi foto.

**Structured Data (JSON-LD)**  
File: `pages/fasilitas-lingkungan.html`  
Status: **TIDAK DIGUNAKAN** pada halaman ini (schema `RealEstateAgent` ditempatkan di `index.html`).

**Breadcrumb & Tautan Internal**  
File: `pages/fasilitas-lingkungan.html`  
Cari dengan Ctrl+F: `class="breadcrumb"`

KODE SAAT INI:
```html
<nav class="breadcrumb" aria-label="Breadcrumb">
          <a href="../index.html" data-i18n="nav_home_mobile">Beranda</a>
          <span>/</span>
          <span data-i18n="fas_bc">Fasilitas &amp; Lingkungan</span>
        </nav>
```

KODE PENGGANTI:
```html
<nav class="breadcrumb" aria-label="Breadcrumb">
          <a href="../index.html" data-i18n="nav_home_mobile">Beranda</a>
          <span>/</span>
          <span data-i18n="fas_bc">Fasilitas &amp; Lingkungan</span>
        </nav>
```

Yang diganti: bila nama file halaman diubah, perbarui nilai `href` pada breadcrumb, header, mobile drawer, dan footer di seluruh 8 file HTML secara konsisten.  
Pemeriksaan: klik setiap tautan breadcrumb dan pastikan tidak ada halaman 404.

### File: `pages/skema-pembelian.html`

**Title tag**  
File: `pages/skema-pembelian.html`  
Cari dengan Ctrl+F: `<title>`

KODE SAAT INI:
```html
<title>Skema Pembelian &amp; Simulasi KPR — Akar Hunian</title>
```

KODE PENGGANTI:
```html
<title>GANTI_DENGAN_JUDUL_UNIK_HALAMAN — GANTI_NAMA_BRAND</title>
```

Yang diganti: teks di dalam `<title>...</title>` (unik untuk tiap halaman, hindari menumpuk kata kunci).  
Pemeriksaan: buka tab browser & source halaman, pastikan judul baru muncul satu kali.

**Meta description**  
File: `pages/skema-pembelian.html`  
Cari dengan Ctrl+F: `name="description"`

KODE SAAT INI:
```html
<meta name="description" content="Panduan tunai keras, tunai bertahap, simulasi cicilan KPR indikatif, daftar biaya tambahan umum, dan FAQ pembelian properti Akar Hunian.">
```

KODE PENGGANTI:
```html
<meta name="description" content="GANTI_DENGAN_DESKRIPSI_UNIK_HALAMAN_INI_120_160_KARAKTER">
```

Yang diganti: hanya nilai `content`. Pertahankan atribut `name="description"`.  
Pemeriksaan: cek `view-source:` pastikan muncul tepat satu kali.

**Meta robots**  
File: `pages/skema-pembelian.html`  
Cari dengan Ctrl+F: `name="robots"`

KODE SAAT INI:
```html
<meta name="robots" content="index, follow">
```

KODE PENGGANTI:
```html
<meta name="robots" content="index, follow">
```

Yang diganti: biarkan `index, follow` agar halaman dapat diindeks saat rilis produksi. Gunakan `noindex, nofollow` hanya bila halaman tidak boleh muncul di Google.  
Pemeriksaan: pastikan tidak ada `noindex` yang tertinggal setelah rilis.

**Canonical URL**  
File: `pages/skema-pembelian.html`  
Cari dengan Ctrl+F: `rel="canonical"`

KODE SAAT INI:
```html
<link rel="canonical" href="https://akarhunian.example/pages/skema-pembelian.html">
```

KODE PENGGANTI:
```html
<link rel="canonical" href="https://GANTI_DENGAN_DOMAIN_FINAL/pages/skema-pembelian.html">
```

Yang diganti: ganti `akarhunian.example` dengan domain HTTPS final pelanggan.  
Pemeriksaan: buka source halaman dan pastikan URL cocok persis dengan alamat halaman itu sendiri.

**Open Graph**  
File: `pages/skema-pembelian.html`  
Cari dengan Ctrl+F: `property="og:title"`

KODE SAAT INI:
```html
<meta property="og:title" content="Skema Pembelian &amp; Simulasi KPR — Akar Hunian">
<meta property="og:description" content="Bandingkan skema DP, cicilan bertahap, serta estimasi angsuran KPR indikatif secara langsung.">
<meta property="og:type" content="website">
<meta property="og:url" content="https://akarhunian.example/pages/skema-pembelian.html">
<meta property="og:image" content="https://akarhunian.example/assets/images/01-hero-residensi-modern.jpg">
<meta property="og:locale" content="id_ID">
```

KODE PENGGANTI:
```html
<meta property="og:title" content="GANTI_DENGAN_JUDUL_OG_HALAMAN">
<meta property="og:description" content="GANTI_DENGAN_DESKRIPSI_OG_HALAMAN">
<meta property="og:type" content="website">
<meta property="og:url" content="https://GANTI_DENGAN_DOMAIN_FINAL/pages/skema-pembelian.html">
<meta property="og:image" content="https://GANTI_DENGAN_DOMAIN_FINAL/assets/images/01-hero-residensi-modern.jpg">
<meta property="og:locale" content="id_ID">
```

Yang diganti: `og:title`, `og:description`, `og:url`, dan domain pada `og:image`. Pastikan gambar preview dapat diakses publik via HTTPS.  
Pemeriksaan: uji tautan menggunakan debugger berbagi WhatsApp/Facebook/LinkedIn setelah live.

**Twitter/X Card**  
File: `pages/skema-pembelian.html`  
Cari dengan Ctrl+F: `name="twitter:card"`

KODE SAAT INI:
```html
<meta name="twitter:card" content="summary_large_image">
<meta name="twitter:title" content="Skema Pembelian — Akar Hunian">
<meta name="twitter:description" content="Skema bayar, kalkulator simulasi KPR indikatif, dan FAQ pembelian.">
<meta name="twitter:image" content="https://akarhunian.example/assets/images/01-hero-residensi-modern.jpg">
```

KODE PENGGANTI:
```html
<meta name="twitter:card" content="summary_large_image">
<meta name="twitter:title" content="GANTI_DENGAN_JUDUL_TWITTER">
<meta name="twitter:description" content="GANTI_DENGAN_DESKRIPSI_TWITTER">
<meta name="twitter:image" content="https://GANTI_DENGAN_DOMAIN_FINAL/assets/images/01-hero-residensi-modern.jpg">
```

Yang diganti: nilai `content` pada `twitter:title`, `twitter:description`, dan URL publik `twitter:image`.  
Pemeriksaan: pastikan URL gambar `twitter:image` mengembalikan status `200 OK`.

**Favicon**  
File: `pages/skema-pembelian.html`  
Cari dengan Ctrl+F: `rel="icon"`

KODE SAAT INI:
```html
<link rel="icon" type="image/svg+xml" href="../favicon.svg">
```

KODE PENGGANTI:
```html
<link rel="icon" type="image/svg+xml" href="../favicon.svg">
```

Yang diganti: ganti isi file `favicon.svg` di root folder (atau ubah `href` bila memakai file `.png`/`.ico` baru).  
Pemeriksaan: hard-refresh browser dan cek ikon pada tab.

**Heading utama (H1)**  
File: `pages/skema-pembelian.html`  
Cari dengan Ctrl+F: `<h1 `

KODE SAAT INI:
```html
<h1 class="display-xl" data-i18n="beli_title">Tiga skema pembayaran yang mudah dibandingkan.</h1>
```

KODE PENGGANTI:
```html
<h1 class="display-xl" data-i18n="beli_title">GANTI_DENGAN_JUDUL_H1_UTAMA_HALAMAN</h1>
```

Yang diganti: teks judul utama (dan pasangan kuncinya di `assets/js/translations.js` sesuai atribut `data-i18n`). Pertahankan **tepat satu `<h1>`** per halaman.  
Pemeriksaan: cek halaman ID & EN setelah penggantian.

**Gambar & Alt Text**  
File: `pages/skema-pembelian.html`  
Status: **TIDAK DIGUNAKAN** pada halaman ini (tidak ada tag `<img>` konten statis).

**Structured Data (JSON-LD)**  
File: `pages/skema-pembelian.html`  
Status: **TIDAK DIGUNAKAN** pada halaman ini (schema `RealEstateAgent` ditempatkan di `index.html`).

**Breadcrumb & Tautan Internal**  
File: `pages/skema-pembelian.html`  
Cari dengan Ctrl+F: `class="breadcrumb"`

KODE SAAT INI:
```html
<nav class="breadcrumb" aria-label="Breadcrumb">
          <a href="../index.html" data-i18n="nav_home_mobile">Beranda</a>
          <span>/</span>
          <span data-i18n="beli_bc">Skema Pembelian</span>
        </nav>
```

KODE PENGGANTI:
```html
<nav class="breadcrumb" aria-label="Breadcrumb">
          <a href="../index.html" data-i18n="nav_home_mobile">Beranda</a>
          <span>/</span>
          <span data-i18n="beli_bc">Skema Pembelian</span>
        </nav>
```

Yang diganti: bila nama file halaman diubah, perbarui nilai `href` pada breadcrumb, header, mobile drawer, dan footer di seluruh 8 file HTML secara konsisten.  
Pemeriksaan: klik setiap tautan breadcrumb dan pastikan tidak ada halaman 404.

## 4. Pembaruan `sitemap.xml` & `robots.txt`

Ganti `https://akarhunian.example/` dengan domain final HTTPS pelanggan pada kedua file berikut:

File: `robots.txt` — cari dengan Ctrl+F: `Sitemap:`
```text
User-agent: *
Allow: /

Sitemap: https://akarhunian.example/sitemap.xml
```

File: `sitemap.xml` — cari dengan Ctrl+F: `<loc>`
```xml
<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
  <url>
    <loc>https://akarhunian.example/index.html</loc>
    <lastmod>2026-12-21</lastmod>
    <changefreq>weekly</changefreq>
    <priority>1.0</priority>
  </url>
  <url>
    <loc>https://akarhunian.example/pages/profil-developer.html</loc>
    <lastmod>2026-12-21</lastmod>
    <changefreq>monthly</changefreq>
    <priority>0.8</priority>
  </url>
  <url>
    <loc>https://akarhunian.example/pages/katalog-properti.html</loc>
    <lastmod>2026-12-21</lastmod>
    <changefreq>weekly</changefreq>
    <priority>0.9</priority>
  </url>
  <url>
    <loc>https://akarhunian.example/pages/detail-properti.html</loc>
    <lastmod>2026-12-21</lastmod>
    <changefreq>weekly</changefreq>
    <priority>0.8</priority>
  </url>
  <url>
    <loc>https://akarhunian.example/pages/proyek-kawasan.html</loc>
    <lastmod>2026-12-21</lastmod>
    <changefreq>monthly</changefreq>
    <priority>0.8</priority>
  </url>
  <url>
    <loc>https://akarhunian.example/pages/tipe-unit-denah.html</loc>
    <lastmod>2026-12-21</lastmod>
    <changefreq>monthly</changefreq>
    <priority>0.8</priority>
  </url>
  <url>
    <loc>https://akarhunian.example/pages/fasilitas-lingkungan.html</loc>
    <lastmod>2026-12-21</lastmod>
    <changefreq>monthly</changefreq>
    <priority>0.7</priority>
  </url>
  <url>
    <loc>https://akarhunian.example/pages/skema-pembelian.html</loc>
    <lastmod>2026-12-21</lastmod>
    <changefreq>monthly</changefreq>
    <priority>0.8</priority>
  </url>
</urlset>
```

## 5. Keamanan, Performa & Serah Terima
- Aktifkan SSL/HTTPS di hosting dan pastikan redirect HTTP ke HTTPS berjalan.
- Jangan menyimpan API key privat, password, atau kredensial rahasia pada file HTML/CSS/JS frontend.
- Seluruh gambar telah dikompres ke format JPEG di bawah ~240 KB; pertahankan dimensi dan `loading="lazy"` untuk gambar di luar area atas (*above the fold*).
- Setelah semua penggantian selesai, periksa kembali seluruh daftar pada `CHECKLIST_SEBELUM_PUBLIKASI.md`.
