# Panduan Penggantian Konten & SEO — Morae Residence

Dokumen ini adalah panduan praktis berbahasa Indonesia untuk mengganti data demo **Morae Residence** (Paket *Business Web Proficient*, 8 halaman HTML, 12 foto WebP, bilingual ID/EN) menjadi website resmi milik pelanggan. Seluruh lokasi file, nama variabel, dan potongan kode HTML diambil langsung dari file aktual website ini.

---

## Ringkasan Status Item Penggantian

| No | Item / Bagian | Status | Data yang Harus Disiapkan | Lokasi File Aktual | Cara Mengganti | Cara Memeriksa |
|---|---|---|---|---|---|---|
| 1 | Nama brand & wordmark | WAJIB DIGANTI | Nama resmi hotel/akomodasi | Semua 8 file HTML (`index.html`, `pages/*.html`) & `assets/js/translations.js` | Cari `Morae Residence` lalu ganti dengan nama brand resmi | Periksa header, footer, judul tab browser, dan seluruh halaman ID/EN |
| 2 | Nomor WhatsApp & tautan `wa.me` | WAJIB DIGANTI | Nomor WA format internasional (contoh `62812...` tanpa `+` atau spasi) | `assets/js/translations.js` (`MORAE_CONFIG.whatsappNumber`) & semua 8 file HTML | Ganti `6281234567890` di semua lokasi | Klik tombol WhatsApp header, hero, detail kamar, dan tombol mengambang |
| 3 | Alamat, email, jam operasional & media sosial | WAJIB DIGANTI | Alamat lengkap, email aktif, jam check-in/out, akun Instagram/Facebook | `assets/js/translations.js`, `index.html`, `pages/*.html` | Perbarui nilai di kamus ID/EN dan tautan `mailto:` / medsos di footer & halaman pengalaman | Cek kesesuaian informasi di kedua bahasa (ID & EN) |
| 4 | Embed & tautan Google Maps | WAJIB DIGANTI | URL embed Google Maps lokasi properti sebenarnya | `pages/pengalaman.html` (bagian `iframe` peta) | Ganti atribut `src` iframe dan tautan `maps.google.com` | Muat `pages/pengalaman.html`, pastikan pin peta tepat |
| 5 | 12 Foto WebP properti | WAJIB DIGANTI | 12 foto asli hotel (lobby, kamar, suite, kolam, restoran, spa) | `assets/images/01-lobby-utama.webp` s.d. `12-ruang-relaksasi.webp` | Timpa file dengan nama yang sama agar seluruh HTML/JS otomatis memperbarui | Buka seluruh halaman & Lightbox di Beranda serta Fasilitas |
| 6 | Data kamar, tarif, kapasitas & kebijakan | WAJIB DIGANTI | Nama kategori, luas m², kapasitas, tipe ranjang, tarif malam, fasilitas & kebijakan | `assets/js/translations.js` (`window.MORAE_ROOMS`) | Edit objek `studio`, `garden`, `corner`, `residence` (versi `id` & `en`) | Buka `pages/tipe-kamar.html` dan uji 4 tombol switcher di `pages/detail-kamar.html` |
| 7 | Menu restoran & harga | WAJIB DIGANTI | Daftar sarapan, hidangan utama, kopi/teh & harga aktual | `assets/js/translations.js` (`window.MORAE_MENU`) | Edit array `breakfast`, `allday`, `drinks` | Buka `pages/restoran.html` dan klik setiap tab kategori menu |
| 8 | Paket menginap & syarat ketentuan | WAJIB DIGANTI | Nama paket, periode, benefit, harga & S&K | `assets/js/translations.js` (`pkg.*`) & `pages/paket.html` | Ganti teks pada kamus ID/EN dan fallback teks di HTML | Buka `pages/paket.html` dan beralih bahasa ID ↔ EN |
| 9 | Ulasan tamu & FAQ | WAJIB DIGANTI | Testimoni asli (dengan izin tamu) & pertanyaan umum aktual | `assets/js/translations.js` (`home.testi*`, `faq*`) & `index.html` | Ganti seluruh kutipan contoh dan jawaban FAQ | Buka `index.html`, uji buka-tutup setiap item FAQ |
| 10 | Warna brand & tipografi | OPSIONAL | Kode warna HEX & nama font bila brand punya panduan sendiri | `assets/css/style.css` (`:root`) & `<link>` Google Fonts | Ubah variabel `--oat`, `--moss`, `--espresso`, `--font-display`, `--font-body` | Cek kontras teks di desktop dan HP |
| 11 | Favicon & ikon botani | OPSIONAL | Logo monogram SVG milik pelanggan | `favicon.svg` & `assets/icons/botanical-mark.svg` | Ganti file SVG dengan nama tetap sama | Cek ikon tab browser setelah refresh keras |
| 12 | Domain final pada Canonical, OG, Twitter, JSON-LD, sitemap & robots | WAJIB DIGANTI | Domain produksi HTTPS final | Semua 8 file HTML, `sitemap.xml`, `robots.txt` | Ganti `https://GANTI-DOMAIN-FINAL.com` dengan domain asli | Validasi di View Page Source & alat pengujian Rich Results |
| 13 | Formulir booking / penyimpanan database | BUTUH PIHAK KETIGA | Layanan backend / Formspree / email API bila ingin kirim otomatis | `pages/detail-kamar.html` & `pages/pengalaman.html` (`assets/js/main.js`) | Saat ini frontend-only (menyiapkan pesan WhatsApp) | Uji validasi input & tautan WhatsApp yang muncul |
| 14 | Analytics / Tag Manager / Meta Pixel | TIDAK DIGUNAKAN | Tidak dipasang pada demo ini | Tidak digunakan | Tambahkan script hanya setelah akun & ID resmi tersedia | — |

---

## 1. Daftar 12 Aset Foto WebP Aktual (`assets/images/`)

Total foto di dalam website ini tepat **12 file WebP** (memenuhi batas maksimal paket 12 foto). Catatan penting: pada versi demo ini, foto `01`–`06` adalah komposisi utama arsitektur hotel, sedangkan `07`–`12` adalah potongan detail (*detail crop*) dari adegan berbeda untuk menjaga konsistensi warna. **Wajib ganti ke-12 file ini dengan foto resmi properti pelanggan sebelum publikasi komersial.**

| No | Nama File | Dimensi Saat Ini | Fungsi / Penempatan Utama | Rekomendasi Rasio |
|---|---|---|---|---|
| 1 | `01-lobby-utama.webp` | 1376 × 768 | Hero Beranda, Galeri, `og:image` utama | `16:9` (landscape) |
| 2 | `02-kamar-signature.webp` | 1200 × 896 | Kartu & Detail Morae Studio King, Paket 1, Galeri | `4:3` |
| 3 | `03-suite-eksekutif.webp` | 1200 × 896 | Kartu & Detail Morae Corner Suite, Galeri | `4:3` |
| 4 | `04-kolam-courtyard.webp` | 1376 × 768 | Bento Keunggulan Beranda, Fasilitas, Galeri | `16:9` |
| 5 | `05-restoran-utama.webp` | 1200 × 896 | Bento Beranda, Hero Restoran, Galeri | `4:3` |
| 6 | `06-spa-sanctuary.webp` | 1200 × 896 | Banner Penawaran Beranda, Fasilitas, Paket 3, Galeri | `4:3` |
| 7 | `07-lounge-resepsionis.webp` | Detail crop | Hero Tentang Hotel, Detail Studio, Fasilitas, Galeri | `4:3` |
| 8 | `08-detail-tempat-tidur.webp` | Detail crop | Kartu & Detail Courtyard Deluxe, Galeri | `4:3` |
| 9 | `09-sudut-baca-suite.webp` | Detail crop | Kartu & Detail Family Residence Suite, Paket 2, Galeri | `4:3` |
| 10 | `10-fasad-balkon-hotel.webp` | Detail crop | Cerita Arsitektur Tentang Hotel, Detail Deluxe, Galeri | `4:3` |
| 11 | `11-bar-kopi-artisan.webp` | Detail crop | Halaman Restoran & Bar Kopi, Galeri | `4:3` |
| 12 | `12-ruang-relaksasi.webp` | Detail crop | Galeri Fasilitas, Detail Residence, Galeri Beranda | `4:3` |

---

## 2. Penggantian Sistem Bilingual (ID / EN)

Seluruh teks antarmuka, metadata dinamis (`document.title` dan `<meta name="description">`), tombol WhatsApp, nama kamar, deskripsi, menu restoran, testimoni, FAQ, dan caption galeri dikendalikan dari file:
- `assets/js/translations.js`
  - `window.MORAE_CONFIG.defaultLang`: saat ini `"id"` (Bahasa Indonesia sebagai default). Ubah ke `"en"` bila ingin default Bahasa Inggris.
  - `window.MORAE_CONFIG.whatsappNumber`: nomor WhatsApp global untuk seluruh tautan `data-wa-key` dan ringkasan formulir.
  - `window.MORAE_ROOMS`: objek 4 tipe kamar dalam pasangan `{ id, en }`.
  - `window.MORAE_MENU`: array 3 kategori menu restoran dalam pasangan `{ id, en }`.
  - `window.MORAE_I18N.id` dan `window.MORAE_I18N.en`: kamus pasangan teks lengkap.

**Aturan penting:** setiap kali mengubah teks di `index.html` atau `pages/*.html`, **wajib** perbarui juga kunci `data-i18n` yang sama di `assets/js/translations.js` (keduanya `id` dan `en`). Jika tidak, JavaScript akan menimpa teks HTML kembali ke nilai lama dari kamus saat halaman dimuat!

---

## 3. Data Khusus Kategori Hotel & Akomodasi

Sebelum publikasi, siapkan dan periksa data aktual berikut dari pemilik hotel:
1. Daftar tipe kamar resmi, luas (`m²`), kapasitas maksimum dewasa/anak, dan tipe ranjang.
2. Tarif kamar aktual per malam (serta catatan sudah/belum termasuk pajak & sarapan).
3. Kebijakan check-in/check-out, pembatalan, deposit, extra bed, merokok, dan hewan peliharaan.
4. Jam operasional aktual resepsionis, kolam renang, restoran, layanan kamar, gym, dan spa.
5. Menu restoran terbaru dan ketersediaan aktual (tandai bila perlu reservasi terlebih dahulu).
6. Periode promo/paket menginap yang aktif dan syarat berlakunya.
7. Legalitas/izin menampilkan foto tamu, ulasan tamu, dan foto properti.

---

## 7A. Panduan Penggantian Kode SEO (Kode Asli dari File Aktual)

Berikut adalah potongan kode HTML dan JavaScript aktual dari website final untuk penggantian SEO menggunakan pencarian **Ctrl+F**. Pertahankan atribut dan tag lain yang tidak diminta untuk diubah.

### A. Meta Title & Meta Description (Per Halaman)

Catatan penting: selain tag `<title>` dan `<meta name="description">` statis di HTML (yang terbaca oleh mesin pencari dan pratinjau tautan), `assets/js/main.js` juga menyinkronkan `<title>` dan deskripsi saat pengguna mengganti bahasa ID/EN menggunakan kunci `meta.<halaman>.title` dan `meta.<halaman>.desc` di `assets/js/translations.js`. Ganti **keduanya** agar selalu konsisten.

#### 1) Halaman Beranda — `index.html`
Cari dengan Ctrl+F: `<title>Morae Residence — Hotel Butik Urban`

KODE SAAT INI:
```html
  <title>Morae Residence — Hotel Butik Urban Modern di Bandung Utara</title>
  <meta name="description" content="Morae Residence adalah hotel butik urban bergaya arsitektur tenang dengan 4 kategori kamar, kolam courtyard, restoran Ruang Rimbun, dan spa sanctuary." />
```

KODE PENGGANTI:
```html
  <title>GANTI_NAMA_HOTEL — Hotel Butik di GANTI_KOTA</title>
  <meta name="description" content="GANTI_DENGAN_DESKRIPSI_UNIK_BERANDA_HOTEL_MAKS_155_KARAKTER" />
```

Yang boleh diubah: teks di dalam `<title>` dan nilai atribut `content` pada `meta description`. Jangan menghapus tag penutup `</title>` atau `/>`.  
Pemeriksaan: buka source halaman (`Ctrl+U`) dan pastikan judul & deskripsi baru tampil satu kali dan sesuai isi Beranda.

#### 2) Halaman Tentang — `pages/tentang.html`
Cari dengan Ctrl+F: `<title>Tentang Kami — Morae Residence</title>`

KODE SAAT INI:
```html
  <title>Tentang Kami — Morae Residence</title>
  <meta name="description" content="Kenali profil, filosofi hospitality, cerita arsitektur, visi misi, serta keunggulan layanan Morae Residence." />
```

KODE PENGGANTI:
```html
  <title>Tentang Kami — GANTI_NAMA_HOTEL</title>
  <meta name="description" content="GANTI_DENGAN_DESKRIPSI_UNIK_PROFIL_DAN_CERITA_HOTEL" />
```

Pemeriksaan: pastikan judul dan deskripsi spesifik untuk halaman profil hotel.

#### 3) Halaman Tipe Kamar — `pages/tipe-kamar.html`
Cari dengan Ctrl+F: `<title>Tipe Kamar`

KODE SAAT INI:
```html
  <title>Tipe Kamar &amp; Suite — Morae Residence</title>
  <meta name="description" content="Jelajahi 4 kategori kamar dan suite Morae Residence lengkap dengan kapasitas, luas ruang, konfigurasi tempat tidur, dan harga indikatif." />
```

KODE PENGGANTI:
```html
  <title>Tipe Kamar &amp; Suite — GANTI_NAMA_HOTEL</title>
  <meta name="description" content="GANTI_DENGAN_DESKRIPSI_UNIK_DAFTAR_TIPE_KAMAR_HOTEL" />
```

Pemeriksaan: buka halaman di browser dan pastikan tab menampilkan nama hotel baru.

#### 4) Halaman Detail Kamar — `pages/detail-kamar.html`
Cari dengan Ctrl+F: `<title>Detail Kamar — Morae Residence</title>`

KODE SAAT INI:
```html
  <title>Detail Kamar — Morae Residence</title>
  <meta name="description" content="Informasi lengkap foto, fasilitas, spesifikasi tempat tidur, kebijakan menginap, dan reservasi WhatsApp untuk kamar Morae Residence." />
```

KODE PENGGANTI:
```html
  <title>Detail Kamar — GANTI_NAMA_HOTEL</title>
  <meta name="description" content="GANTI_DENGAN_DESKRIPSI_UNIK_FASILITAS_DAN_KEBIJAKAN_KAMAR" />
```

#### 5) Halaman Fasilitas — `pages/fasilitas.html`
Cari dengan Ctrl+F: `<title>Fasilitas Hotel — Morae Residence</title>`

KODE SAAT INI:
```html
  <title>Fasilitas Hotel — Morae Residence</title>
  <meta name="description" content="Kolam courtyard, spa sanctuary, studio kebugaran, ruang rapat intim, dan area parkir aman di Morae Residence." />
```

KODE PENGGANTI:
```html
  <title>Fasilitas Hotel — GANTI_NAMA_HOTEL</title>
  <meta name="description" content="GANTI_DENGAN_DESKRIPSI_UNIK_FASILITAS_AKTUAL_HOTEL" />
```

#### 6) Halaman Restoran & Dining — `pages/restoran.html`
Cari dengan Ctrl+F: `<title>Restoran`

KODE SAAT INI:
```html
  <title>Restoran &amp; Dining — Morae Residence</title>
  <meta name="description" content="Menu sarapan, hidangan sepanjang hari, bar kopi artisan, serta layanan kamar di restoran Ruang Rimbun Morae Residence." />
```

KODE PENGGANTI:
```html
  <title>Restoran &amp; Dining — GANTI_NAMA_HOTEL</title>
  <meta name="description" content="GANTI_DENGAN_DESKRIPSI_UNIK_RESTORAN_DAN_JAM_LAYANAN" />
```

#### 7) Halaman Paket Menginap — `pages/paket.html`
Cari dengan Ctrl+F: `<title>Paket Menginap — Morae Residence</title>`

KODE SAAT INI:
```html
  <title>Paket Menginap — Morae Residence</title>
  <meta name="description" content="Pilihan paket menginap akhir pekan, perjalanan bisnis, dan retreat tenang beserta benefit, periode, dan ketentuan demo." />
```

KODE PENGGANTI:
```html
  <title>Paket Menginap — GANTI_NAMA_HOTEL</title>
  <meta name="description" content="GANTI_DENGAN_DESKRIPSI_UNIK_PAKET_DAN_PENAWARAN_MENGINAP" />
```

#### 8) Halaman Pengalaman & Kontak — `pages/pengalaman.html`
Cari dengan Ctrl+F: `<title>Pengalaman, Aktivitas`

KODE SAAT INI:
```html
  <title>Pengalaman, Aktivitas &amp; Kontak — Morae Residence</title>
  <meta name="description" content="Rekomendasi aktivitas properti, destinasi sekitar, informasi kontak, WhatsApp reservasi, dan peta lokasi Morae Residence." />
```

KODE PENGGANTI:
```html
  <title>Pengalaman, Aktivitas &amp; Kontak — GANTI_NAMA_HOTEL</title>
  <meta name="description" content="GANTI_DENGAN_DESKRIPSI_UNIK_AKTIVITAS_DAN_LOKASI_HOTEL" />
```

#### Sinkronisasi Title/Description Dinamis — `assets/js/translations.js`
Cari dengan Ctrl+F: `"meta.home.title"` (dan ulangi pada blok `en:` di bawahnya).

KODE SAAT INI:
```html
    "meta.home.title": "Morae Residence — Hotel Butik Urban Modern di Bandung Utara",
    "meta.home.desc": "Morae Residence adalah hotel butik urban bergaya arsitektur tenang dengan 4 kategori kamar, kolam courtyard, restoran Ruang Rimbun, dan spa sanctuary.",
```

KODE PENGGANTI:
```html
    "meta.home.title": "GANTI_NAMA_HOTEL — Hotel Butik di GANTI_KOTA",
    "meta.home.desc": "GANTI_DENGAN_DESKRIPSI_UNIK_BERANDA_HOTEL",
```

Yang tidak boleh diubah: nama kunci di sisi kiri tanda titik dua (`"meta.home.title"`, dst.).

---

### B. Canonical URL & Meta Robots

Berlaku pada semua 8 file HTML. Contoh di bawah diambil dari `index.html` — ulangi pada 7 file di folder `pages/` dengan mempertahankan nama file masing-masing di akhir URL.

Bagian: Canonical & Robots — `index.html`  
Cari dengan Ctrl+F: `rel="canonical"`

KODE SAAT INI:
```html
  <meta name="robots" content="index, follow" />
  <link rel="canonical" href="https://GANTI-DOMAIN-FINAL.com/" />
```

KODE PENGGANTI:
```html
  <meta name="robots" content="index, follow" />
  <link rel="canonical" href="https://domainresmiklien.com/" />
```

Contoh untuk `pages/tentang.html`: ganti `https://GANTI-DOMAIN-FINAL.com/pages/tentang.html` menjadi `https://domainresmiklien.com/pages/tentang.html`.  
Yang tidak boleh diubah: nilai `content="index, follow"` (jangan diubah ke `noindex` untuk website produksi yang ingin diindeks Google).  
Pemeriksaan: pastikan tidak ada lagi teks `GANTI-DOMAIN-FINAL.com` di seluruh proyek.

---

### C. Open Graph & Twitter/X Card

Bagian: Open Graph & Twitter Card — `index.html` (pola serupa ada di `pages/*.html` dengan URL dan gambar sesuai halaman)  
Cari dengan Ctrl+F: `property="og:type"`

KODE SAAT INI:
```html
  <!-- Open Graph / Social Preview -->
  <meta property="og:type" content="website" />
  <meta property="og:locale" content="id_ID" />
  <meta property="og:locale:alternate" content="en_US" />
  <meta property="og:title" content="Morae Residence — Hotel Butik Urban Modern di Bandung Utara" />
  <meta property="og:description" content="Hotel butik urban bergaya arsitektur tenang dengan 4 kategori kamar, kolam courtyard, restoran Ruang Rimbun, dan spa sanctuary." />
  <meta property="og:url" content="https://GANTI-DOMAIN-FINAL.com/" />
  <meta property="og:image" content="https://GANTI-DOMAIN-FINAL.com/assets/images/01-lobby-utama.webp" />

  <!-- Twitter / X Card -->
  <meta name="twitter:card" content="summary_large_image" />
  <meta name="twitter:title" content="Morae Residence — Hotel Butik Urban Modern di Bandung Utara" />
  <meta name="twitter:description" content="Hotel butik urban bergaya arsitektur tenang dengan 4 kategori kamar, kolam courtyard, restoran Ruang Rimbun, dan spa sanctuary." />
  <meta name="twitter:image" content="https://GANTI-DOMAIN-FINAL.com/assets/images/01-lobby-utama.webp" />
```

KODE PENGGANTI:
```html
  <!-- Open Graph / Social Preview -->
  <meta property="og:type" content="website" />
  <meta property="og:locale" content="id_ID" />
  <meta property="og:locale:alternate" content="en_US" />
  <meta property="og:title" content="GANTI_NAMA_HOTEL — Hotel Butik di GANTI_KOTA" />
  <meta property="og:description" content="GANTI_DENGAN_DESKRIPSI_SINGKAT_UNTUK_SHARE_SOSMED" />
  <meta property="og:url" content="https://GANTI_DENGAN_DOMAIN_FINAL/" />
  <meta property="og:image" content="https://GANTI_DENGAN_DOMAIN_FINAL/assets/images/01-lobby-utama.webp" />

  <!-- Twitter / X Card -->
  <meta name="twitter:card" content="summary_large_image" />
  <meta name="twitter:title" content="GANTI_NAMA_HOTEL — Hotel Butik di GANTI_KOTA" />
  <meta name="twitter:description" content="GANTI_DENGAN_DESKRIPSI_SINGKAT_UNTUK_SHARE_SOSMED" />
  <meta name="twitter:image" content="https://GANTI_DENGAN_DOMAIN_FINAL/assets/images/01-lobby-utama.webp" />
```

Pemeriksaan: pastikan URL gambar `og:image` dapat diakses langsung secara publik lewat HTTPS setelah domain aktif.

---

### D. Structured Data / JSON-LD (`Hotel`)

Bagian: Schema Hotel — `index.html`  
Cari dengan Ctrl+F: `application/ld+json`

KODE SAAT INI:
```html
  <script type="application/ld+json">
  {
    "@context": "https://schema.org",
    "@type": "Hotel",
    "name": "Morae Residence",
    "description": "Hotel butik urban bergaya arsitektur tenang dengan 4 kategori kamar, kolam courtyard, restoran Ruang Rimbun, dan spa sanctuary.",
    "url": "https://GANTI-DOMAIN-FINAL.com/",
    "image": "https://GANTI-DOMAIN-FINAL.com/assets/images/01-lobby-utama.webp",
    "telephone": "+62-812-3456-7890",
    "email": "reservasi@moraeresidence-demo.id",
    "checkinTime": "14:00",
    "checkoutTime": "12:00",
    "address": {
      "@type": "PostalAddress",
      "streetAddress": "Jl. Ciumbuleuit Tengah No. 48",
      "addressLocality": "Bandung",
      "addressRegion": "Jawa Barat",
      "postalCode": "40142",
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
    "@type": "Hotel",
    "name": "GANTI_NAMA_RESMI_HOTEL",
    "description": "GANTI_DENGAN_DESKRIPSI_RESMI_HOTEL",
    "url": "https://GANTI_DENGAN_DOMAIN_FINAL/",
    "image": "https://GANTI_DENGAN_DOMAIN_FINAL/assets/images/01-lobby-utama.webp",
    "telephone": "GANTI_DENGAN_TELEPON_RESMI",
    "email": "GANTI_DENGAN_EMAIL_RESMI",
    "checkinTime": "14:00",
    "checkoutTime": "12:00",
    "address": {
      "@type": "PostalAddress",
      "streetAddress": "GANTI_ALAMAT_JALAN",
      "addressLocality": "GANTI_KOTA",
      "addressRegion": "GANTI_PROVINSI",
      "postalCode": "GANTI_KODE_POS",
      "addressCountry": "ID"
    }
  }
  </script>
```

Catatan: JSON-LD **tidak** dipasang di halaman `pages/*.html` (hanya di `index.html` sebagai identitas utama entitas Hotel). Jangan menambahkan rating atau ulasan palsu ke dalam schema.  
Pemeriksaan: uji URL final atau potongan kode JSON-LD melalui Rich Results Test / Schema Markup Validator.

---

### E. Heading Utama (`<h1>`) Per Halaman

Setiap halaman memiliki **tepat satu `<h1>`**. Ingat untuk ikut memperbarui pasangan kuncinya di `assets/js/translations.js` (`id` dan `en`).

1. **`index.html`** — Cari: `class="hero-title"`
KODE SAAT INI:
```html
            <h1 class="hero-title" data-i18n="home.hero.title" style="margin-bottom:1.25rem;">
              Ruang menginap tenang di antara beton hangat dan taman lumut.
            </h1>
```
KODE PENGGANTI:
```html
            <h1 class="hero-title" data-i18n="home.hero.title" style="margin-bottom:1.25rem;">
              GANTI_HEADLINE_UTAMA_HOTEL_ANDA
            </h1>
```

2. **`pages/tentang.html`** — Cari: `data-i18n="about.title"`
KODE SAAT INI:
```html
            <h1 class="page-title" style="color:var(--oat-light);margin-bottom:1.15rem;" data-i18n="about.title">Ketenangan arsitektural yang dibangun dengan ritme kota.</h1>
```
KODE PENGGANTI:
```html
            <h1 class="page-title" style="color:var(--oat-light);margin-bottom:1.15rem;" data-i18n="about.title">GANTI_JUDUL_HALAMAN_TENTANG_HOTEL</h1>
```

3. **`pages/tipe-kamar.html`** — Cari: `data-i18n="rooms.title"`
KODE SAAT INI:
```html
        <h1 class="page-title" style="max-width:740px;margin-bottom:1rem;" data-i18n="rooms.title">Pilih ruang istirahat sesuai ritme perjalanan Anda.</h1>
```
KODE PENGGANTI:
```html
        <h1 class="page-title" style="max-width:740px;margin-bottom:1rem;" data-i18n="rooms.title">GANTI_JUDUL_HALAMAN_TIPE_KAMAR</h1>
```

4. **`pages/detail-kamar.html`** — Cari: `data-i18n="detail.title"`
KODE SAAT INI:
```html
        <h1 class="page-title" style="margin-bottom:1.1rem;" data-i18n="detail.title">Jelajahi detail ruang, fasilitas, dan kebijakan menginap.</h1>
```
KODE PENGGANTI:
```html
        <h1 class="page-title" style="margin-bottom:1.1rem;" data-i18n="detail.title">GANTI_JUDUL_HALAMAN_DETAIL_KAMAR</h1>
```

5. **`pages/fasilitas.html`** — Cari: `data-i18n="fac.title"`
KODE SAAT INI:
```html
        <h1 class="page-title" style="max-width:760px;margin-bottom:1rem;" data-i18n="fac.title">Fasilitas yang mendukung ritme istirahat dan produktivitas.</h1>
```
KODE PENGGANTI:
```html
        <h1 class="page-title" style="max-width:760px;margin-bottom:1rem;" data-i18n="fac.title">GANTI_JUDUL_HALAMAN_FASILITAS_HOTEL</h1>
```

6. **`pages/restoran.html`** — Cari: `data-i18n="dining.title"`
KODE SAAT INI:
```html
            <h1 class="page-title" style="color:var(--oat-light);margin-bottom:1rem;" data-i18n="dining.title">Ruang Rimbun: dapur musiman, kopi lokal, dan suasana taman.</h1>
```
KODE PENGGANTI:
```html
            <h1 class="page-title" style="color:var(--oat-light);margin-bottom:1rem;" data-i18n="dining.title">GANTI_NAMA_RESTORAN_DAN_DESKRIPSI_SINGKAT</h1>
```

7. **`pages/paket.html`** — Cari: `data-i18n="pkg.title"`
KODE SAAT INI:
```html
        <h1 class="page-title" style="max-width:780px;margin-bottom:1rem;" data-i18n="pkg.title">Paket menginap untuk akhir pekan, bekerja tenang, atau momen spesial.</h1>
```
KODE PENGGANTI:
```html
        <h1 class="page-title" style="max-width:780px;margin-bottom:1rem;" data-i18n="pkg.title">GANTI_JUDUL_HALAMAN_PAKET_MENGINAP</h1>
```

8. **`pages/pengalaman.html`** — Cari: `data-i18n="exp.title"`
KODE SAAT INI:
```html
        <h1 class="page-title" style="max-width:740px;margin-bottom:1rem;" data-i18n="exp.title">Jelajahi suasana sekitar properti dan hubungi tim kami.</h1>
```
KODE PENGGANTI:
```html
        <h1 class="page-title" style="max-width:740px;margin-bottom:1rem;" data-i18n="exp.title">GANTI_JUDUL_HALAMAN_PENGALAMAN_DAN_KONTAK</h1>
```

---

### F. Alt Text Gambar Utama (Contoh Aktual)

Bagian: Gambar Hero — `index.html`  
Cari dengan Ctrl+F: `assets/images/01-lobby-utama.webp`

KODE SAAT INI:
```html
              <img src="assets/images/01-lobby-utama.webp" alt="Lobby utama Morae Residence dengan meja resepsionis walnut dan dinding plester moss green" data-i18n-alt="gal.01" width="1376" height="768" fetchpriority="high" />
```

KODE PENGGANTI:
```html
              <img src="assets/images/01-lobby-utama.webp" alt="GANTI_DESKRIPSI_FOTO_LOBBY_HOTEL_ANDA" data-i18n-alt="gal.01" width="1376" height="768" fetchpriority="high" />
```

Catatan: pertahankan atribut `src`, `width`, `height`, `fetchpriority`, dan `data-i18n-alt`. Perbarui juga nilai `"gal.01"` s.d. `"gal.12"` di `assets/js/translations.js` (ID & EN) agar caption Lightbox dan alt text bilingual ikut berubah.

---

### G. Favicon

Bagian: Favicon — `index.html` (`pages/*.html` memakai `href="../favicon.svg"`)  
Cari dengan Ctrl+F: `rel="icon"`

KODE SAAT INI:
```html
  <link rel="icon" type="image/svg+xml" href="favicon.svg" />
```

KODE PENGGANTI:
```html
  <link rel="icon" type="image/svg+xml" href="favicon.svg" />
```

Cara mengganti: cukup timpa file `favicon.svg` di folder root dengan logo SVG milik klien (rasio persegi `64×64`), sehingga path tidak perlu diubah.

---

### H. Sitemap & Robots.txt

Bagian: `sitemap.xml` (di root folder)  
Ganti seluruh `https://GANTI-DOMAIN-FINAL.com` dengan domain HTTPS produksi pelanggan.

Bagian: `robots.txt` (di root folder)  
Cari dengan Ctrl+F: `Sitemap:`

KODE SAAT INI:
```html
# GANTI https://GANTI-DOMAIN-FINAL.com dengan domain produksi pelanggan
User-agent: *
Allow: /

Sitemap: https://GANTI-DOMAIN-FINAL.com/sitemap.xml
```

KODE PENGGANTI:
```html
User-agent: *
Allow: /

Sitemap: https://GANTI_DENGAN_DOMAIN_FINAL/sitemap.xml
```

---

### I. Embed Google Maps & Tautan Lokasi

Bagian: Peta lokasi — `pages/pengalaman.html`  
Cari dengan Ctrl+F: `output=embed`

KODE SAAT INI:
```html
              <iframe
                title="Peta lokasi demo Morae Residence di Ciumbuleuit, Bandung"
                loading="lazy"
                referrerpolicy="no-referrer-when-downgrade"
                src="https://www.google.com/maps?q=Ciumbuleuit+Bandung&output=embed">
              </iframe>
```

KODE PENGGANTI:
```html
              <iframe
                title="Peta lokasi GANTI_NAMA_HOTEL"
                loading="lazy"
                referrerpolicy="no-referrer-when-downgrade"
                src="GANTI_DENGAN_URL_EMBED_GOOGLE_MAPS_RESMI">
              </iframe>
```

Cara mendapatkan URL embed: buka Google Maps → cari alamat hotel → klik **Bagikan** → **Sematkan peta** → salin URL di dalam atribut `src="..."`.

---

### J. Elemen SEO yang TIDAK DIGUNAKAN
- **Google Analytics 4 / GTM / Meta Pixel**: TIDAK DIGUNAKAN pada website demo ini.
- **Hreflang URL terpisah (`/id/`, `/en/`)**: TIDAK DIGUNAKAN karena arsitektur website statis ini menggunakan pengalihan bahasa sisi klien (*client-side dictionary*) pada URL yang sama. Jangan mengklaim dua versi bahasa diindeks di URL terpisah.
- **CMS / Blog Dinamis / Database**: TIDAK DIGUNAKAN (tidak termasuk dalam ruang lingkup paket Business Web Proficient).
