# README PANDUAN PENGGANTIAN WEBSITE — Rona Rimba Tour (D089)

Panduan praktis berbahasa Indonesia untuk mengganti data demo **Rona Rimba Tour** menjadi data resmi pemilik bisnis sebelum publikasi. Seluruh nama file, path, variabel, dan potongan kode HTML di dokumen ini diambil langsung dari hasil final website di dalam ZIP ini.

---

## Ringkasan Tabel Penggantian Utama

| No | Item / Bagian | Status | Data yang Harus Disiapkan | Lokasi File Aktual | Cara Mengganti / Mengonfigurasi | Cara Memeriksa Hasilnya |
|----|---------------|--------|---------------------------|--------------------|---------------------------------|-------------------------|
| 1 | Nama brand, tagline & identitas | WAJIB DIGANTI | Nama bisnis resmi, deskripsi singkat | 10 file HTML (`index.html`, `pages/*.html`) & `assets/js/translations.js` | Ganti teks `Rona Rimba Tour` di header, footer, `<title>`, meta, JSON-LD, dan seluruh nilai di `translations.js` | Cari teks lama dengan Ctrl+F di semua file; pastikan tidak tertinggal |
| 2 | Logo SVG & Favicon | OPSIONAL | File logo resmi (`.svg` / `.png` transparan) | `favicon.svg` + inline `<svg>` di `.brand-mark` pada 10 HTML | Ganti isi `favicon.svg` dan SVG di header/footer setiap HTML | Buka tab browser dan periksa ikon serta logo di desktop/HP |
| 3 | Warna brand & tipografi | SUDAH DIKONFIGURASI | Kode HEX warna & pilihan font bila ingin diubah | `assets/css/style.css` (`:root`), `<head>` 10 HTML (Google Fonts) | Ubah `--teal-deep`, `--clay`, `--cream` di bagian `:root` `style.css` | Refresh halaman dan pastikan kontras teks tetap jelas |
| 4 | Seluruh teks konten (ID & EN) | WAJIB DIGANTI | Profil, visi, misi, tim, destinasi, paket, itinerary, FAQ, testimoni asli | `assets/js/translations.js` (kunci `id` dan `en`) & teks fallback di 10 HTML | Edit nilai teks pada objek `id` dan `en` tanpa menghapus nama kuncinya | Klik tombol ID lalu EN pada setiap halaman dan periksa kesesuaian |
| 5 | 14 Foto Website | WAJIB DIGANTI | Tepat 14 foto asli/berlisensi (`.webp`, disarankan < 300 KB/foto) | `assets/images/foto-01.webp` s/d `foto-14.webp` | Timpa file dengan nama sama agar path di 10 HTML dan Lightbox tidak rusak | Buka `pages/destinasi.html` dan cek semua 14 foto di Lightbox |
| 6 | Nomor WhatsApp & tautan `wa.me` | WAJIB DIGANTI | Nomor WA aktif format internasional (`628...`) | `assets/js/main.js` (`WA_NUMBER`) & atribut `href` di 10 HTML | Ubah `6281234567890` di `main.js` dan semua HTML | Klik tombol WA mengambang & CTA di footer |
| 7 | Telepon, email, alamat & jam kerja | WAJIB DIGANTI | Alamat lengkap, jam operasional, email aktif | `assets/js/translations.js` (`footer.*`), footer 10 HTML, JSON-LD `index.html` | Perbarui nilai pada kedua bahasa ID/EN dan JSON-LD | Cek tampilan footer & `pages/panduan.html` |
| 8 | Google Maps Embed & tautan lokasi | WAJIB DIGANTI | Koordinat lintang/bujur atau URL embed resmi | `pages/detail-destinasi.html`, `pages/panduan.html` | Ganti `-7.747033,110.382290` pada `src` iframe & `href` tombol | Pastikan pin peta tepat di alamat usaha |
| 9 | Media sosial | WAJIB DIGANTI | URL Instagram, TikTok, YouTube resmi | Footer pada seluruh 10 HTML | Ganti URL `.demo` dengan akun asli | Klik setiap tautan di footer |
| 10 | Data khusus Travel (Destinasi, Paket, Harga, Itinerary, Armada) | WAJIB DIGANTI | Harga asli, durasi, kuota, fasilitas termasuk/tidak termasuk, syarat | `assets/js/translations.js`, `pages/paket.html`, `pages/detail-paket.html`, `pages/transportasi.html` | Perbarui data ID & EN dan tabel perbandingan HTML agar sinkron | Cocokkan angka harga di Beranda, Paket, dan Detail Itinerary |
| 11 | Formulir Konsultasi Privat & Grup | BUTUH PIHAK KETIGA (jika kirim otomatis) | Endpoint layanan form pihak ketiga (Formspree/Web3Forms) atau backend | `pages/privat-grup.html`, `assets/js/main.js` | Saat ini **BELUM AKTIF mengirim ke server** (frontend-only + WA draft) | Submit form dan pastikan ringkasan & validasi muncul benar |
| 12 | Analytics / Pixel (GA4, GTM, Meta) | TIDAK DIGUNAKAN | ID pengukuran (opsional) | Tidak terpasang di file HTML | Tambahkan snippet resmi sebelum `</head>` jika diperlukan | Periksa lewat Realtime Analytics |
| 13 | Domain final (`sitemap.xml` & `robots.txt`) | WAJIB DIGANTI | Domain resmi dengan HTTPS | `sitemap.xml`, `robots.txt`, canonical/OG/Twitter di 10 HTML | Ganti `https://GANTI-DOMAIN-FINAL.com` dengan domain final | Buka `https://domainanda.com/sitemap.xml` & `robots.txt` |

---

## 1. Identitas & Branding
- **Nama brand**: `Rona Rimba Tour` — WAJIB DIGANTI bila menggunakan nama bisnis berbeda. Cari dengan Ctrl+F di semua 10 HTML dan `assets/js/translations.js`.
- **Warna tema (D089)**: Diatur di `assets/css/style.css` pada blok `:root`: `--teal-deep: #0F3D3E;`, `--clay: #B5523B;`, `--cream: #F6EFE2;`.
- **Logo & Favicon**: File `favicon.svg` di root proyek, serta inline `<svg>` stempel di dalam `<a class="brand-mark">` di setiap file HTML.
- **Bersihkan penanda demo**: Cari kata `(Demo)`, `demo`, `example`, `D089`, dan `GANTI-DOMAIN-FINAL.com` sebelum publikasi.

## 2. Daftar Lengkap 14 Aset Foto (`assets/images/`)
> Jumlah foto tepat **14 file WebP** sesuai kuota paket Signature Web Proficient. Jangan menambah foto tanpa kesepakatan paket baru.
> Seluruh gambar saat ini merupakan aset visual demo hasil pembuatan grafis untuk pratinjau portofolio — **wajib diganti** atau diverifikasi lisensinya sebelum penggunaan komersial oleh pelanggan.

| File | Dimensi / Rasio | Fungsi & Halaman Utama |
|------|-----------------|------------------------|
| `foto-01.webp` | 1376×768 (16:9) | Hero Beranda, Destinasi, Banner Detail Paket, Akomodasi Kabin, OG Image `index.html` & `detail-paket.html` |
| `foto-02.webp` | 960×720 (4:3) | Kartu Paket Phinisi (`index.html`, `paket.html`), Aktivitas Pelayaran, Transportasi, OG `paket.html` |
| `foto-03.webp` | 960×720 (4:3) | Spesialisasi Tentang, Tab Karst (`detail-destinasi.html`), Galeri, OG `detail-destinasi.html` |
| `foto-04.webp` | 1376×768 (16:9) | Kartu Lembah Vulkanik (`index.html`, `paket.html`, `destinasi.html`), Galeri |
| `foto-05.webp` | 960×720 (4:3) | Tab Lembah (`detail-destinasi.html`), Aktivitas Trekking, Galeri, OG `panduan.html` |
| `foto-06.webp` | 960×720 (4:3) | Spesialisasi Tentang, Aktivitas Terasering, Galeri |
| `foto-07.webp` | 1200×896 (4:3) | Kartu Laguna (`index.html`, `paket.html`, `destinasi.html`), Galeri, OG `destinasi.html` |
| `foto-08.webp` | 960×720 (4:3) | Spotlight Beranda, Aktivitas Snorkeling, Transportasi Perahu, Galeri, OG `aktivitas.html` |
| `foto-09.webp` | 1200×896 (4:3) | Cerita Brand Tentang, Kartu Desa Tenun (`index.html`, `paket.html`, `destinasi.html`), Villa, OG `tentang.html` |
| `foto-10.webp` | 960×720 (4:3) | Spotlight Beranda, Tentang, Tab Desa (`detail-destinasi.html`), Aktivitas Tenun, Galeri |
| `foto-11.webp` | 1200×896 (4:3) | Kartu Kombo & Pesisir (`index.html`, `paket.html`, `destinasi.html`, `privat-grup.html`), Galeri |
| `foto-12.webp` | 960×720 (4:3) | Aktivitas Jamuan Kuliner Rempah, Galeri |
| `foto-13.webp` | 960×720 (4:3) | Kartu Overland Privat (`index.html`, `paket.html`), Armada Van, Galeri, OG `transportasi.html` |
| `foto-14.webp` | 960×720 (4:3) | Spotlight Beranda, Perbukitan Eco-Lodge, Privat & Grup, Galeri, OG `privat-grup.html` |

## 3. Pengaturan Bahasa Indonesia (Default) & Inggris
- Seluruh kamus disimpan di `assets/js/translations.js` di dalam objek `window.RONA_TRANSLATIONS.id` dan `window.RONA_TRANSLATIONS.en`.
- Untuk mengubah bahasa default menjadi Inggris, ubah baris `var DEFAULT_LANG = "id";` di `assets/js/main.js` menjadi `"en"`.
- **Penting**: Jangan hanya mengedit teks di HTML karena JavaScript akan menimpa teks elemen yang memakai atribut `data-i18n` dengan isi `translations.js`. Selalu perbarui `translations.js` terlebih dahulu!

## 4. Keamanan, Privasi & Legal
- Website ini tidak menaruh API key, password, atau kredensial rahasia apa pun di file frontend.
- Halaman Privacy Policy / Terms & Conditions terpisah tidak dibuat (ketentuan singkat demo berada di `pages/paket.html` dan `pages/privat-grup.html`). Jika pelanggan memerlukan kebijakan privasi resmi, pastikan draft diperiksa dan disetujui pemilik bisnis.
- Selalu aktifkan HTTPS/SSL pada layanan hosting sebelum publikasi.

---

## 7A. PANDUAN PENGGANTIAN KODE SEO HTML ASLI (PER HALAMAN)

Setiap blok **KODE SAAT INI** di bawah disalin **persis** dari file HTML final di dalam ZIP ini. Gunakan **Ctrl+F** pada editor teks untuk menemukan setiap penanda dengan akurat. Jangan menghapus tag CSS, JavaScript, maupun atribut `data-i18n`.


### 01. Beranda Travel — `index.html`

**A. Title Tag**  
File: `index.html`  
Cari dengan Ctrl+F: `<title>`

KODE SAAT INI:
```html
<title>Rona Rimba Tour — Perjalanan Alam, Bahari &amp; Budaya Nusantara</title>
```

KODE PENGGANTI:
```html
<title>GANTI_DENGAN_JUDUL_UNIK_HALAMAN — GANTI_NAMA_BRAND</title>
```
Yang diganti: isi teks di antara `<title>` dan `</title>` (juga sesuaikan kunci `meta.home.title` di `assets/js/translations.js` agar tidak tertimpa saat JavaScript berjalan).  
Pemeriksaan: lihat judul tab browser dan view-source halaman; pastikan hanya muncul satu `<title>`.

**B. Meta Description**  
File: `index.html`  
Cari dengan Ctrl+F: `name="description"`

KODE SAAT INI:
```html
<meta name="description" content="Operator perjalanan wisata terkurasi di Indonesia. Jelajahi paket bahari, trekking rimba, desa budaya, dan tur privat bersama Rona Rimba Tour.">
```

KODE PENGGANTI:
```html
<meta name="description" content="GANTI_DENGAN_DESKRIPSI_UNIK_HALAMAN_120_SD_160_KARAKTER">
```
Yang diganti: hanya nilai atribut `content` (dan perbarui kunci `meta.home.desc` di `assets/js/translations.js`).  
Pemeriksaan: pastikan muncul satu kali dan menggambarkan isi halaman secara spesifik.

**C. Canonical URL**  
File: `index.html`  
Cari dengan Ctrl+F: `rel="canonical"`

KODE SAAT INI:
```html
<link rel="canonical" href="https://GANTI-DOMAIN-FINAL.com/index.html">
```

KODE PENGGANTI:
```html
<link rel="canonical" href="https://GANTI_DENGAN_DOMAIN_FINAL/index.html">
```
Yang diganti: ganti `GANTI-DOMAIN-FINAL.com` dengan domain final ber-HTTPS Anda.  
Pemeriksaan: pastikan URL canonical mengarah ke alamat final halaman ini sendiri.

**D. Meta Robots**  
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
Yang diganti: biarkan `index, follow` agar halaman boleh diindeks mesin pencari; ubah ke `noindex, nofollow` hanya bila halaman bersifat privat/draft.  
Pemeriksaan: pastikan tidak ada halaman produksi yang tidak sengaja tertulis `noindex`.

**E. Open Graph (Preview Sosial)**  
File: `index.html`  
Cari dengan Ctrl+F: `property="og:title"`

KODE SAAT INI:
```html
<meta property="og:type" content="website">
<meta property="og:locale" content="id_ID">
<meta property="og:locale:alternate" content="en_US">
<meta property="og:title" content="Rona Rimba Tour — Perjalanan Alam, Bahari &amp; Budaya Nusantara">
<meta property="og:description" content="Operator perjalanan wisata terkurasi di Indonesia. Jelajahi paket bahari, trekking rimba, desa budaya, dan tur privat bersama Rona Rimba Tour.">
<meta property="og:url" content="https://GANTI-DOMAIN-FINAL.com/index.html">
<meta property="og:image" content="https://GANTI-DOMAIN-FINAL.com/assets/images/foto-01.webp">
```

KODE PENGGANTI:
```html
<meta property="og:type" content="website">
<meta property="og:locale" content="id_ID">
<meta property="og:locale:alternate" content="en_US">
<meta property="og:title" content="GANTI_DENGAN_JUDUL_UNIK_HALAMAN — GANTI_NAMA_BRAND">
<meta property="og:description" content="GANTI_DENGAN_DESKRIPSI_UNIK_HALAMAN">
<meta property="og:url" content="https://GANTI_DENGAN_DOMAIN_FINAL/index.html">
<meta property="og:image" content="https://GANTI_DENGAN_DOMAIN_FINAL/assets/images/foto-01.webp">
```
Yang diganti: judul, deskripsi, domain final pada `og:url` dan `og:image`. Pastikan gambar preview dapat diakses publik lewat HTTPS.  
Pemeriksaan: uji tautan menggunakan Open Graph / WhatsApp / Facebook preview debugger setelah online.

**F. Twitter/X Card**  
File: `index.html`  
Cari dengan Ctrl+F: `name="twitter:card"`

KODE SAAT INI:
```html
<meta name="twitter:card" content="summary_large_image">
<meta name="twitter:title" content="Rona Rimba Tour — Perjalanan Alam, Bahari &amp; Budaya Nusantara">
<meta name="twitter:description" content="Operator perjalanan wisata terkurasi di Indonesia. Jelajahi paket bahari, trekking rimba, desa budaya, dan tur privat bersama Rona Rimba Tour.">
<meta name="twitter:image" content="https://GANTI-DOMAIN-FINAL.com/assets/images/foto-01.webp">
```

KODE PENGGANTI:
```html
<meta name="twitter:card" content="summary_large_image">
<meta name="twitter:title" content="GANTI_DENGAN_JUDUL_UNIK_HALAMAN — GANTI_NAMA_BRAND">
<meta name="twitter:description" content="GANTI_DENGAN_DESKRIPSI_UNIK_HALAMAN">
<meta name="twitter:image" content="https://GANTI_DENGAN_DOMAIN_FINAL/assets/images/foto-01.webp">
```
Yang diganti: nilai `content` judul, deskripsi, dan URL absolut gambar.  
Pemeriksaan: pastikan URL gambar mengembalikan status HTTP 200 saat dibuka di browser.

**G. Heading Utama (H1)**  
File: `index.html`  
Cari dengan Ctrl+F: `<h1`

KODE SAAT INI:
```html
<h1 class="hero-title" data-i18n="home.hero_title" data-i18n-html="true">Jejak sunyi dari <span class="accent">teluk karst</span> hingga rimba berkabut.</h1>
```

KODE PENGGANTI:
```html
<h1 class="hero-title" data-i18n="home.hero_title" data-i18n-html="true">GANTI_DENGAN_JUDUL_UTAMA_H1_HALAMAN</h1>
```
Yang diganti: teks judul utama di dalam `<h1>...</h1>` (dan kunci `home.hero_title` pada `assets/js/translations.js`). Pertahankan hanya **satu H1** per halaman serta hierarki `H2` / `H3` di bawahnya.  
Pemeriksaan: pastikan judul baru tampil setelah reload dan teks tetap sesuai pada mode ID maupun EN.

**H. Gambar & Alt Text (contoh gambar pertama pada halaman)**  
File: `index.html`  
Cari dengan Ctrl+F: `<img src="`

KODE SAAT INI:
```html
<img src="assets/images/foto-01.webp" width="1376" height="768" alt="Panorama teluk karst kepulauan Indonesia dengan kapal phinisi kayu saat senja" data-i18n-alt="gal.f01">
```

KODE PENGGANTI:
```html
<img src="assets/images/foto-01.webp" width="1376" height="768" alt="GANTI_DENGAN_DESKRIPSI_AKURAT_FOTO" data-i18n-alt="GANTI_DENGAN_DESKRIPSI_AKURAT_FOTO">
```
Yang diganti: hanya nilai `alt` (pertahankan `src`, `width`, `height`, `loading`, dan atribut `data-i18n-alt`). Perbarui juga kunci `gal.f01` di `assets/js/translations.js` agar alt text ikut berubah saat bahasa diganti.  
Pemeriksaan: cek `<img>` lain di file yang sama menggunakan Ctrl+F `<img` dan pastikan tidak ada alt kosong untuk foto informatif.

**I. Structured Data / JSON-LD**  
File: `index.html`  
Cari dengan Ctrl+F: `application/ld+json`

KODE SAAT INI:
```html
<script type="application/ld+json">
  {
    "@context": "https://schema.org",
    "@type": "TravelAgency",
    "name": "Rona Rimba Tour",
    "description": "Operator perjalanan wisata terkurasi di Indonesia (data demo).",
    "url": "https://GANTI-DOMAIN-FINAL.com/index.html",
    "image": "https://GANTI-DOMAIN-FINAL.com/assets/images/foto-01.webp",
    "telephone": "+62-812-3456-7890",
    "email": "halo@ronarimbatour.example",
    "address": {
      "@type": "PostalAddress",
      "streetAddress": "Jl. Kaliurang KM 7 No. 18",
      "addressLocality": "Sleman",
      "addressRegion": "D.I. Yogyakarta",
      "addressCountry": "ID"
    }
  }
  </script>
```

KODE PENGGANTI:
Sesuaikan seluruh nilai `name`, `description`, `url`, `image`, `telephone`, `email`, dan `address` (atau `mainEntity` FAQ) dengan data resmi bisnis yang sama persis dengan isi halaman. Jangan menambah rating/review fiktif.  
Pemeriksaan: validasi kode di Google Rich Results Test atau Schema.org Validator setelah domain online.

**J. Favicon**  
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
Yang diganti: ganti isi file `favicon.svg` di root proyek (atau ubah `href` dan `type` bila memakai `.png`/`.ico`).  
Pemeriksaan: muat ulang paksa (Ctrl+Shift+R) dan lihat ikon di tab browser.

**K. Breadcrumb**: **TIDAK DIGUNAKAN** pada `index.html` karena merupakan halaman utama.


---

### 02. Tentang Operator — `pages/tentang.html`

**A. Title Tag**  
File: `pages/tentang.html`  
Cari dengan Ctrl+F: `<title>`

KODE SAAT INI:
```html
<title>Tentang Operator — Rona Rimba Tour</title>
```

KODE PENGGANTI:
```html
<title>GANTI_DENGAN_JUDUL_UNIK_HALAMAN — GANTI_NAMA_BRAND</title>
```
Yang diganti: isi teks di antara `<title>` dan `</title>` (juga sesuaikan kunci `meta.tentang.title` di `assets/js/translations.js` agar tidak tertimpa saat JavaScript berjalan).  
Pemeriksaan: lihat judul tab browser dan view-source halaman; pastikan hanya muncul satu `<title>`.

**B. Meta Description**  
File: `pages/tentang.html`  
Cari dengan Ctrl+F: `name="description"`

KODE SAAT INI:
```html
<meta name="description" content="Kenali profil, cerita brand, visi, misi, tim lokal, dan komitmen perjalanan bertanggung jawab Rona Rimba Tour.">
```

KODE PENGGANTI:
```html
<meta name="description" content="GANTI_DENGAN_DESKRIPSI_UNIK_HALAMAN_120_SD_160_KARAKTER">
```
Yang diganti: hanya nilai atribut `content` (dan perbarui kunci `meta.tentang.desc` di `assets/js/translations.js`).  
Pemeriksaan: pastikan muncul satu kali dan menggambarkan isi halaman secara spesifik.

**C. Canonical URL**  
File: `pages/tentang.html`  
Cari dengan Ctrl+F: `rel="canonical"`

KODE SAAT INI:
```html
<link rel="canonical" href="https://GANTI-DOMAIN-FINAL.com/pages/tentang.html">
```

KODE PENGGANTI:
```html
<link rel="canonical" href="https://GANTI_DENGAN_DOMAIN_FINAL/pages/tentang.html">
```
Yang diganti: ganti `GANTI-DOMAIN-FINAL.com` dengan domain final ber-HTTPS Anda.  
Pemeriksaan: pastikan URL canonical mengarah ke alamat final halaman ini sendiri.

**D. Meta Robots**  
File: `pages/tentang.html`  
Cari dengan Ctrl+F: `name="robots"`

KODE SAAT INI:
```html
<meta name="robots" content="index, follow">
```

KODE PENGGANTI:
```html
<meta name="robots" content="index, follow">
```
Yang diganti: biarkan `index, follow` agar halaman boleh diindeks mesin pencari; ubah ke `noindex, nofollow` hanya bila halaman bersifat privat/draft.  
Pemeriksaan: pastikan tidak ada halaman produksi yang tidak sengaja tertulis `noindex`.

**E. Open Graph (Preview Sosial)**  
File: `pages/tentang.html`  
Cari dengan Ctrl+F: `property="og:title"`

KODE SAAT INI:
```html
<meta property="og:type" content="website">
<meta property="og:locale" content="id_ID">
<meta property="og:locale:alternate" content="en_US">
<meta property="og:title" content="Tentang Operator — Rona Rimba Tour">
<meta property="og:description" content="Kenali profil, cerita brand, visi, misi, tim lokal, dan komitmen perjalanan bertanggung jawab Rona Rimba Tour.">
<meta property="og:url" content="https://GANTI-DOMAIN-FINAL.com/pages/tentang.html">
<meta property="og:image" content="https://GANTI-DOMAIN-FINAL.com/assets/images/foto-09.webp">
```

KODE PENGGANTI:
```html
<meta property="og:type" content="website">
<meta property="og:locale" content="id_ID">
<meta property="og:locale:alternate" content="en_US">
<meta property="og:title" content="GANTI_DENGAN_JUDUL_UNIK_HALAMAN — GANTI_NAMA_BRAND">
<meta property="og:description" content="GANTI_DENGAN_DESKRIPSI_UNIK_HALAMAN">
<meta property="og:url" content="https://GANTI_DENGAN_DOMAIN_FINAL/pages/tentang.html">
<meta property="og:image" content="https://GANTI_DENGAN_DOMAIN_FINAL/assets/images/foto-09.webp">
```
Yang diganti: judul, deskripsi, domain final pada `og:url` dan `og:image`. Pastikan gambar preview dapat diakses publik lewat HTTPS.  
Pemeriksaan: uji tautan menggunakan Open Graph / WhatsApp / Facebook preview debugger setelah online.

**F. Twitter/X Card**  
File: `pages/tentang.html`  
Cari dengan Ctrl+F: `name="twitter:card"`

KODE SAAT INI:
```html
<meta name="twitter:card" content="summary_large_image">
<meta name="twitter:title" content="Tentang Operator — Rona Rimba Tour">
<meta name="twitter:description" content="Kenali profil, cerita brand, visi, misi, tim lokal, dan komitmen perjalanan bertanggung jawab Rona Rimba Tour.">
<meta name="twitter:image" content="https://GANTI-DOMAIN-FINAL.com/assets/images/foto-09.webp">
```

KODE PENGGANTI:
```html
<meta name="twitter:card" content="summary_large_image">
<meta name="twitter:title" content="GANTI_DENGAN_JUDUL_UNIK_HALAMAN — GANTI_NAMA_BRAND">
<meta name="twitter:description" content="GANTI_DENGAN_DESKRIPSI_UNIK_HALAMAN">
<meta name="twitter:image" content="https://GANTI_DENGAN_DOMAIN_FINAL/assets/images/foto-09.webp">
```
Yang diganti: nilai `content` judul, deskripsi, dan URL absolut gambar.  
Pemeriksaan: pastikan URL gambar mengembalikan status HTTP 200 saat dibuka di browser.

**G. Heading Utama (H1)**  
File: `pages/tentang.html`  
Cari dengan Ctrl+F: `<h1`

KODE SAAT INI:
```html
<h1 data-i18n="about.title">Merancang perjalanan seperti mengirim kartu pos dari lapangan.</h1>
```

KODE PENGGANTI:
```html
<h1 data-i18n="about.title">GANTI_DENGAN_JUDUL_UTAMA_H1_HALAMAN</h1>
```
Yang diganti: teks judul utama di dalam `<h1>...</h1>` (dan kunci `about.title` pada `assets/js/translations.js`). Pertahankan hanya **satu H1** per halaman serta hierarki `H2` / `H3` di bawahnya.  
Pemeriksaan: pastikan judul baru tampil setelah reload dan teks tetap sesuai pada mode ID maupun EN.

**H. Gambar & Alt Text (contoh gambar pertama pada halaman)**  
File: `pages/tentang.html`  
Cari dengan Ctrl+F: `<img src="`

KODE SAAT INI:
```html
<img src="../assets/images/foto-09.webp" width="1200" height="896" alt="Halaman rumah joglo kayu tempat pengrajin tenun ikat bekerja" data-i18n-alt="gal.f09">
```

KODE PENGGANTI:
```html
<img src="../assets/images/foto-09.webp" width="1200" height="896" alt="GANTI_DENGAN_DESKRIPSI_AKURAT_FOTO" data-i18n-alt="GANTI_DENGAN_DESKRIPSI_AKURAT_FOTO">
```
Yang diganti: hanya nilai `alt` (pertahankan `src`, `width`, `height`, `loading`, dan atribut `data-i18n-alt`). Perbarui juga kunci `gal.f09` di `assets/js/translations.js` agar alt text ikut berubah saat bahasa diganti.  
Pemeriksaan: cek `<img>` lain di file yang sama menggunakan Ctrl+F `<img` dan pastikan tidak ada alt kosong untuk foto informatif.

**I. Structured Data / JSON-LD**: **TIDAK DIGUNAKAN** pada halaman ini (schema utama dipasang di `index.html`, `pages/detail-paket.html`, dan `pages/panduan.html`).

**J. Favicon**  
File: `pages/tentang.html`  
Cari dengan Ctrl+F: `rel="icon"`

KODE SAAT INI:
```html
<link rel="icon" type="image/svg+xml" href="../favicon.svg">
```

KODE PENGGANTI:
```html
<link rel="icon" type="image/svg+xml" href="../favicon.svg">
```
Yang diganti: ganti isi file `favicon.svg` di root proyek (atau ubah `href` dan `type` bila memakai `.png`/`.ico`).  
Pemeriksaan: muat ulang paksa (Ctrl+Shift+R) dan lihat ikon di tab browser.

**K. Breadcrumb & Tautan Internal**  
File: `pages/tentang.html`  
Cari dengan Ctrl+F: `class="breadcrumb"`

KODE SAAT INI:
```html
<nav class="breadcrumb" aria-label="Breadcrumb">
              <a href="../index.html" data-i18n="nav.breadcrumb_home">Beranda</a>
              <span aria-hidden="true">/</span>
              <span data-i18n="nav.about">Tentang</span>
            </nav>
```

Yang diganti: sesuaikan nilai `href` dan teks hanya jika Anda mengganti nama file HTML (misal di `pages/`). Jika nama file tetap, **tidak perlu diubah**.  
Pemeriksaan: klik setiap tautan breadcrumb untuk memastikan tidak menuju halaman 404.


---

### 03. Destinasi Wisata — `pages/destinasi.html`

**A. Title Tag**  
File: `pages/destinasi.html`  
Cari dengan Ctrl+F: `<title>`

KODE SAAT INI:
```html
<title>Destinasi Wisata — Rona Rimba Tour</title>
```

KODE PENGGANTI:
```html
<title>GANTI_DENGAN_JUDUL_UNIK_HALAMAN — GANTI_NAMA_BRAND</title>
```
Yang diganti: isi teks di antara `<title>` dan `</title>` (juga sesuaikan kunci `meta.destinasi.title` di `assets/js/translations.js` agar tidak tertimpa saat JavaScript berjalan).  
Pemeriksaan: lihat judul tab browser dan view-source halaman; pastikan hanya muncul satu `<title>`.

**B. Meta Description**  
File: `pages/destinasi.html`  
Cari dengan Ctrl+F: `name="description"`

KODE SAAT INI:
```html
<meta name="description" content="Daftar destinasi bahari, rimba, dataran tinggi, dan budaya Nusantara lengkap dengan musim terbaik, kategori, dan galeri foto.">
```

KODE PENGGANTI:
```html
<meta name="description" content="GANTI_DENGAN_DESKRIPSI_UNIK_HALAMAN_120_SD_160_KARAKTER">
```
Yang diganti: hanya nilai atribut `content` (dan perbarui kunci `meta.destinasi.desc` di `assets/js/translations.js`).  
Pemeriksaan: pastikan muncul satu kali dan menggambarkan isi halaman secara spesifik.

**C. Canonical URL**  
File: `pages/destinasi.html`  
Cari dengan Ctrl+F: `rel="canonical"`

KODE SAAT INI:
```html
<link rel="canonical" href="https://GANTI-DOMAIN-FINAL.com/pages/destinasi.html">
```

KODE PENGGANTI:
```html
<link rel="canonical" href="https://GANTI_DENGAN_DOMAIN_FINAL/pages/destinasi.html">
```
Yang diganti: ganti `GANTI-DOMAIN-FINAL.com` dengan domain final ber-HTTPS Anda.  
Pemeriksaan: pastikan URL canonical mengarah ke alamat final halaman ini sendiri.

**D. Meta Robots**  
File: `pages/destinasi.html`  
Cari dengan Ctrl+F: `name="robots"`

KODE SAAT INI:
```html
<meta name="robots" content="index, follow">
```

KODE PENGGANTI:
```html
<meta name="robots" content="index, follow">
```
Yang diganti: biarkan `index, follow` agar halaman boleh diindeks mesin pencari; ubah ke `noindex, nofollow` hanya bila halaman bersifat privat/draft.  
Pemeriksaan: pastikan tidak ada halaman produksi yang tidak sengaja tertulis `noindex`.

**E. Open Graph (Preview Sosial)**  
File: `pages/destinasi.html`  
Cari dengan Ctrl+F: `property="og:title"`

KODE SAAT INI:
```html
<meta property="og:type" content="website">
<meta property="og:locale" content="id_ID">
<meta property="og:locale:alternate" content="en_US">
<meta property="og:title" content="Destinasi Wisata — Rona Rimba Tour">
<meta property="og:description" content="Daftar destinasi bahari, rimba, dataran tinggi, dan budaya Nusantara lengkap dengan musim terbaik, kategori, dan galeri foto.">
<meta property="og:url" content="https://GANTI-DOMAIN-FINAL.com/pages/destinasi.html">
<meta property="og:image" content="https://GANTI-DOMAIN-FINAL.com/assets/images/foto-07.webp">
```

KODE PENGGANTI:
```html
<meta property="og:type" content="website">
<meta property="og:locale" content="id_ID">
<meta property="og:locale:alternate" content="en_US">
<meta property="og:title" content="GANTI_DENGAN_JUDUL_UNIK_HALAMAN — GANTI_NAMA_BRAND">
<meta property="og:description" content="GANTI_DENGAN_DESKRIPSI_UNIK_HALAMAN">
<meta property="og:url" content="https://GANTI_DENGAN_DOMAIN_FINAL/pages/destinasi.html">
<meta property="og:image" content="https://GANTI_DENGAN_DOMAIN_FINAL/assets/images/foto-07.webp">
```
Yang diganti: judul, deskripsi, domain final pada `og:url` dan `og:image`. Pastikan gambar preview dapat diakses publik lewat HTTPS.  
Pemeriksaan: uji tautan menggunakan Open Graph / WhatsApp / Facebook preview debugger setelah online.

**F. Twitter/X Card**  
File: `pages/destinasi.html`  
Cari dengan Ctrl+F: `name="twitter:card"`

KODE SAAT INI:
```html
<meta name="twitter:card" content="summary_large_image">
<meta name="twitter:title" content="Destinasi Wisata — Rona Rimba Tour">
<meta name="twitter:description" content="Daftar destinasi bahari, rimba, dataran tinggi, dan budaya Nusantara lengkap dengan musim terbaik, kategori, dan galeri foto.">
<meta name="twitter:image" content="https://GANTI-DOMAIN-FINAL.com/assets/images/foto-07.webp">
```

KODE PENGGANTI:
```html
<meta name="twitter:card" content="summary_large_image">
<meta name="twitter:title" content="GANTI_DENGAN_JUDUL_UNIK_HALAMAN — GANTI_NAMA_BRAND">
<meta name="twitter:description" content="GANTI_DENGAN_DESKRIPSI_UNIK_HALAMAN">
<meta name="twitter:image" content="https://GANTI_DENGAN_DOMAIN_FINAL/assets/images/foto-07.webp">
```
Yang diganti: nilai `content` judul, deskripsi, dan URL absolut gambar.  
Pemeriksaan: pastikan URL gambar mengembalikan status HTTP 200 saat dibuka di browser.

**G. Heading Utama (H1)**  
File: `pages/destinasi.html`  
Cari dengan Ctrl+F: `<h1`

KODE SAAT INI:
```html
<h1 data-i18n="dest.title">Destinasi pilihan lintas laut, rimba &amp; desa.</h1>
```

KODE PENGGANTI:
```html
<h1 data-i18n="dest.title">GANTI_DENGAN_JUDUL_UTAMA_H1_HALAMAN</h1>
```
Yang diganti: teks judul utama di dalam `<h1>...</h1>` (dan kunci `dest.title` pada `assets/js/translations.js`). Pertahankan hanya **satu H1** per halaman serta hierarki `H2` / `H3` di bawahnya.  
Pemeriksaan: pastikan judul baru tampil setelah reload dan teks tetap sesuai pada mode ID maupun EN.

**H. Gambar & Alt Text (contoh gambar pertama pada halaman)**  
File: `pages/destinasi.html`  
Cari dengan Ctrl+F: `<img src="`

KODE SAAT INI:
```html
<img src="../assets/images/foto-01.webp" width="1376" height="768" loading="lazy" alt="Panorama teluk karst kepulauan timur saat senja" data-i18n-alt="gal.f01">
```

KODE PENGGANTI:
```html
<img src="../assets/images/foto-01.webp" width="1376" height="768" loading="lazy" alt="GANTI_DENGAN_DESKRIPSI_AKURAT_FOTO" data-i18n-alt="GANTI_DENGAN_DESKRIPSI_AKURAT_FOTO">
```
Yang diganti: hanya nilai `alt` (pertahankan `src`, `width`, `height`, `loading`, dan atribut `data-i18n-alt`). Perbarui juga kunci `gal.f01` di `assets/js/translations.js` agar alt text ikut berubah saat bahasa diganti.  
Pemeriksaan: cek `<img>` lain di file yang sama menggunakan Ctrl+F `<img` dan pastikan tidak ada alt kosong untuk foto informatif.

**I. Structured Data / JSON-LD**: **TIDAK DIGUNAKAN** pada halaman ini (schema utama dipasang di `index.html`, `pages/detail-paket.html`, dan `pages/panduan.html`).

**J. Favicon**  
File: `pages/destinasi.html`  
Cari dengan Ctrl+F: `rel="icon"`

KODE SAAT INI:
```html
<link rel="icon" type="image/svg+xml" href="../favicon.svg">
```

KODE PENGGANTI:
```html
<link rel="icon" type="image/svg+xml" href="../favicon.svg">
```
Yang diganti: ganti isi file `favicon.svg` di root proyek (atau ubah `href` dan `type` bila memakai `.png`/`.ico`).  
Pemeriksaan: muat ulang paksa (Ctrl+Shift+R) dan lihat ikon di tab browser.

**K. Breadcrumb & Tautan Internal**  
File: `pages/destinasi.html`  
Cari dengan Ctrl+F: `class="breadcrumb"`

KODE SAAT INI:
```html
<nav class="breadcrumb" aria-label="Breadcrumb"><a href="../index.html" data-i18n="nav.breadcrumb_home">Beranda</a><span aria-hidden="true">/</span><span data-i18n="nav.dest_list">Daftar Destinasi</span></nav>
```

Yang diganti: sesuaikan nilai `href` dan teks hanya jika Anda mengganti nama file HTML (misal di `pages/`). Jika nama file tetap, **tidak perlu diubah**.  
Pemeriksaan: klik setiap tautan breadcrumb untuk memastikan tidak menuju halaman 404.


---

### 04. Detail Destinasi — `pages/detail-destinasi.html`

**A. Title Tag**  
File: `pages/detail-destinasi.html`  
Cari dengan Ctrl+F: `<title>`

KODE SAAT INI:
```html
<title>Detail Destinasi: Kepulauan Karst &amp; Lembah Kabut — Rona Rimba Tour</title>
```

KODE PENGGANTI:
```html
<title>GANTI_DENGAN_JUDUL_UNIK_HALAMAN — GANTI_NAMA_BRAND</title>
```
Yang diganti: isi teks di antara `<title>` dan `</title>` (juga sesuaikan kunci `meta.detail_destinasi.title` di `assets/js/translations.js` agar tidak tertimpa saat JavaScript berjalan).  
Pemeriksaan: lihat judul tab browser dan view-source halaman; pastikan hanya muncul satu `<title>`.

**B. Meta Description**  
File: `pages/detail-destinasi.html`  
Cari dengan Ctrl+F: `name="description"`

KODE SAAT INI:
```html
<meta name="description" content="Highlight lokasi, durasi kunjungan, akses perjalanan, aktivitas unggulan, dan tips wisata dari tim lapangan Rona Rimba Tour.">
```

KODE PENGGANTI:
```html
<meta name="description" content="GANTI_DENGAN_DESKRIPSI_UNIK_HALAMAN_120_SD_160_KARAKTER">
```
Yang diganti: hanya nilai atribut `content` (dan perbarui kunci `meta.detail_destinasi.desc` di `assets/js/translations.js`).  
Pemeriksaan: pastikan muncul satu kali dan menggambarkan isi halaman secara spesifik.

**C. Canonical URL**  
File: `pages/detail-destinasi.html`  
Cari dengan Ctrl+F: `rel="canonical"`

KODE SAAT INI:
```html
<link rel="canonical" href="https://GANTI-DOMAIN-FINAL.com/pages/detail-destinasi.html">
```

KODE PENGGANTI:
```html
<link rel="canonical" href="https://GANTI_DENGAN_DOMAIN_FINAL/pages/detail-destinasi.html">
```
Yang diganti: ganti `GANTI-DOMAIN-FINAL.com` dengan domain final ber-HTTPS Anda.  
Pemeriksaan: pastikan URL canonical mengarah ke alamat final halaman ini sendiri.

**D. Meta Robots**  
File: `pages/detail-destinasi.html`  
Cari dengan Ctrl+F: `name="robots"`

KODE SAAT INI:
```html
<meta name="robots" content="index, follow">
```

KODE PENGGANTI:
```html
<meta name="robots" content="index, follow">
```
Yang diganti: biarkan `index, follow` agar halaman boleh diindeks mesin pencari; ubah ke `noindex, nofollow` hanya bila halaman bersifat privat/draft.  
Pemeriksaan: pastikan tidak ada halaman produksi yang tidak sengaja tertulis `noindex`.

**E. Open Graph (Preview Sosial)**  
File: `pages/detail-destinasi.html`  
Cari dengan Ctrl+F: `property="og:title"`

KODE SAAT INI:
```html
<meta property="og:type" content="website">
<meta property="og:locale" content="id_ID">
<meta property="og:locale:alternate" content="en_US">
<meta property="og:title" content="Detail Destinasi: Kepulauan Karst &amp; Lembah Kabut — Rona Rimba Tour">
<meta property="og:description" content="Highlight lokasi, durasi kunjungan, akses perjalanan, aktivitas unggulan, dan tips wisata dari tim lapangan Rona Rimba Tour.">
<meta property="og:url" content="https://GANTI-DOMAIN-FINAL.com/pages/detail-destinasi.html">
<meta property="og:image" content="https://GANTI-DOMAIN-FINAL.com/assets/images/foto-03.webp">
```

KODE PENGGANTI:
```html
<meta property="og:type" content="website">
<meta property="og:locale" content="id_ID">
<meta property="og:locale:alternate" content="en_US">
<meta property="og:title" content="GANTI_DENGAN_JUDUL_UNIK_HALAMAN — GANTI_NAMA_BRAND">
<meta property="og:description" content="GANTI_DENGAN_DESKRIPSI_UNIK_HALAMAN">
<meta property="og:url" content="https://GANTI_DENGAN_DOMAIN_FINAL/pages/detail-destinasi.html">
<meta property="og:image" content="https://GANTI_DENGAN_DOMAIN_FINAL/assets/images/foto-03.webp">
```
Yang diganti: judul, deskripsi, domain final pada `og:url` dan `og:image`. Pastikan gambar preview dapat diakses publik lewat HTTPS.  
Pemeriksaan: uji tautan menggunakan Open Graph / WhatsApp / Facebook preview debugger setelah online.

**F. Twitter/X Card**  
File: `pages/detail-destinasi.html`  
Cari dengan Ctrl+F: `name="twitter:card"`

KODE SAAT INI:
```html
<meta name="twitter:card" content="summary_large_image">
<meta name="twitter:title" content="Detail Destinasi: Kepulauan Karst &amp; Lembah Kabut — Rona Rimba Tour">
<meta name="twitter:description" content="Highlight lokasi, durasi kunjungan, akses perjalanan, aktivitas unggulan, dan tips wisata dari tim lapangan Rona Rimba Tour.">
<meta name="twitter:image" content="https://GANTI-DOMAIN-FINAL.com/assets/images/foto-03.webp">
```

KODE PENGGANTI:
```html
<meta name="twitter:card" content="summary_large_image">
<meta name="twitter:title" content="GANTI_DENGAN_JUDUL_UNIK_HALAMAN — GANTI_NAMA_BRAND">
<meta name="twitter:description" content="GANTI_DENGAN_DESKRIPSI_UNIK_HALAMAN">
<meta name="twitter:image" content="https://GANTI_DENGAN_DOMAIN_FINAL/assets/images/foto-03.webp">
```
Yang diganti: nilai `content` judul, deskripsi, dan URL absolut gambar.  
Pemeriksaan: pastikan URL gambar mengembalikan status HTTP 200 saat dibuka di browser.

**G. Heading Utama (H1)**  
File: `pages/detail-destinasi.html`  
Cari dengan Ctrl+F: `<h1`

KODE SAAT INI:
```html
<h1 data-i18n="dd.title">Teluk Karst &amp; Lembah Kabut Nusantara</h1>
```

KODE PENGGANTI:
```html
<h1 data-i18n="dd.title">GANTI_DENGAN_JUDUL_UTAMA_H1_HALAMAN</h1>
```
Yang diganti: teks judul utama di dalam `<h1>...</h1>` (dan kunci `dd.title` pada `assets/js/translations.js`). Pertahankan hanya **satu H1** per halaman serta hierarki `H2` / `H3` di bawahnya.  
Pemeriksaan: pastikan judul baru tampil setelah reload dan teks tetap sesuai pada mode ID maupun EN.

**H. Gambar & Alt Text (contoh gambar pertama pada halaman)**  
File: `pages/detail-destinasi.html`  
Cari dengan Ctrl+F: `<img src="`

KODE SAAT INI:
```html
<img src="../assets/images/foto-03.webp" width="960" height="720" alt="Tebing batu kapur di teluk karst biru tua" data-i18n-alt="gal.f03">
```

KODE PENGGANTI:
```html
<img src="../assets/images/foto-03.webp" width="960" height="720" alt="GANTI_DENGAN_DESKRIPSI_AKURAT_FOTO" data-i18n-alt="GANTI_DENGAN_DESKRIPSI_AKURAT_FOTO">
```
Yang diganti: hanya nilai `alt` (pertahankan `src`, `width`, `height`, `loading`, dan atribut `data-i18n-alt`). Perbarui juga kunci `gal.f03` di `assets/js/translations.js` agar alt text ikut berubah saat bahasa diganti.  
Pemeriksaan: cek `<img>` lain di file yang sama menggunakan Ctrl+F `<img` dan pastikan tidak ada alt kosong untuk foto informatif.

**I. Structured Data / JSON-LD**: **TIDAK DIGUNAKAN** pada halaman ini (schema utama dipasang di `index.html`, `pages/detail-paket.html`, dan `pages/panduan.html`).

**J. Favicon**  
File: `pages/detail-destinasi.html`  
Cari dengan Ctrl+F: `rel="icon"`

KODE SAAT INI:
```html
<link rel="icon" type="image/svg+xml" href="../favicon.svg">
```

KODE PENGGANTI:
```html
<link rel="icon" type="image/svg+xml" href="../favicon.svg">
```
Yang diganti: ganti isi file `favicon.svg` di root proyek (atau ubah `href` dan `type` bila memakai `.png`/`.ico`).  
Pemeriksaan: muat ulang paksa (Ctrl+Shift+R) dan lihat ikon di tab browser.

**K. Breadcrumb & Tautan Internal**  
File: `pages/detail-destinasi.html`  
Cari dengan Ctrl+F: `class="breadcrumb"`

KODE SAAT INI:
```html
<nav class="breadcrumb" aria-label="Breadcrumb"><a href="../index.html" data-i18n="nav.breadcrumb_home">Beranda</a><span aria-hidden="true">/</span><a href="destinasi.html" data-i18n="nav.dest_list">Daftar Destinasi</a><span aria-hidden="true">/</span><span data-i18n="nav.dest_detail">Detail Destinasi</span></nav>
```

Yang diganti: sesuaikan nilai `href` dan teks hanya jika Anda mengganti nama file HTML (misal di `pages/`). Jika nama file tetap, **tidak perlu diubah**.  
Pemeriksaan: klik setiap tautan breadcrumb untuk memastikan tidak menuju halaman 404.


---

### 05. Paket Perjalanan — `pages/paket.html`

**A. Title Tag**  
File: `pages/paket.html`  
Cari dengan Ctrl+F: `<title>`

KODE SAAT INI:
```html
<title>Paket Perjalanan — Rona Rimba Tour</title>
```

KODE PENGGANTI:
```html
<title>GANTI_DENGAN_JUDUL_UNIK_HALAMAN — GANTI_NAMA_BRAND</title>
```
Yang diganti: isi teks di antara `<title>` dan `</title>` (juga sesuaikan kunci `meta.paket.title` di `assets/js/translations.js` agar tidak tertimpa saat JavaScript berjalan).  
Pemeriksaan: lihat judul tab browser dan view-source halaman; pastikan hanya muncul satu `<title>`.

**B. Meta Description**  
File: `pages/paket.html`  
Cari dengan Ctrl+F: `name="description"`

KODE SAAT INI:
```html
<meta name="description" content="Pilihan paket wisata Nusantara dengan durasi jelas, harga indikatif, fasilitas termasuk dan tidak termasuk, serta syarat perjalanan.">
```

KODE PENGGANTI:
```html
<meta name="description" content="GANTI_DENGAN_DESKRIPSI_UNIK_HALAMAN_120_SD_160_KARAKTER">
```
Yang diganti: hanya nilai atribut `content` (dan perbarui kunci `meta.paket.desc` di `assets/js/translations.js`).  
Pemeriksaan: pastikan muncul satu kali dan menggambarkan isi halaman secara spesifik.

**C. Canonical URL**  
File: `pages/paket.html`  
Cari dengan Ctrl+F: `rel="canonical"`

KODE SAAT INI:
```html
<link rel="canonical" href="https://GANTI-DOMAIN-FINAL.com/pages/paket.html">
```

KODE PENGGANTI:
```html
<link rel="canonical" href="https://GANTI_DENGAN_DOMAIN_FINAL/pages/paket.html">
```
Yang diganti: ganti `GANTI-DOMAIN-FINAL.com` dengan domain final ber-HTTPS Anda.  
Pemeriksaan: pastikan URL canonical mengarah ke alamat final halaman ini sendiri.

**D. Meta Robots**  
File: `pages/paket.html`  
Cari dengan Ctrl+F: `name="robots"`

KODE SAAT INI:
```html
<meta name="robots" content="index, follow">
```

KODE PENGGANTI:
```html
<meta name="robots" content="index, follow">
```
Yang diganti: biarkan `index, follow` agar halaman boleh diindeks mesin pencari; ubah ke `noindex, nofollow` hanya bila halaman bersifat privat/draft.  
Pemeriksaan: pastikan tidak ada halaman produksi yang tidak sengaja tertulis `noindex`.

**E. Open Graph (Preview Sosial)**  
File: `pages/paket.html`  
Cari dengan Ctrl+F: `property="og:title"`

KODE SAAT INI:
```html
<meta property="og:type" content="website">
<meta property="og:locale" content="id_ID">
<meta property="og:locale:alternate" content="en_US">
<meta property="og:title" content="Paket Perjalanan — Rona Rimba Tour">
<meta property="og:description" content="Pilihan paket wisata Nusantara dengan durasi jelas, harga indikatif, fasilitas termasuk dan tidak termasuk, serta syarat perjalanan.">
<meta property="og:url" content="https://GANTI-DOMAIN-FINAL.com/pages/paket.html">
<meta property="og:image" content="https://GANTI-DOMAIN-FINAL.com/assets/images/foto-02.webp">
```

KODE PENGGANTI:
```html
<meta property="og:type" content="website">
<meta property="og:locale" content="id_ID">
<meta property="og:locale:alternate" content="en_US">
<meta property="og:title" content="GANTI_DENGAN_JUDUL_UNIK_HALAMAN — GANTI_NAMA_BRAND">
<meta property="og:description" content="GANTI_DENGAN_DESKRIPSI_UNIK_HALAMAN">
<meta property="og:url" content="https://GANTI_DENGAN_DOMAIN_FINAL/pages/paket.html">
<meta property="og:image" content="https://GANTI_DENGAN_DOMAIN_FINAL/assets/images/foto-02.webp">
```
Yang diganti: judul, deskripsi, domain final pada `og:url` dan `og:image`. Pastikan gambar preview dapat diakses publik lewat HTTPS.  
Pemeriksaan: uji tautan menggunakan Open Graph / WhatsApp / Facebook preview debugger setelah online.

**F. Twitter/X Card**  
File: `pages/paket.html`  
Cari dengan Ctrl+F: `name="twitter:card"`

KODE SAAT INI:
```html
<meta name="twitter:card" content="summary_large_image">
<meta name="twitter:title" content="Paket Perjalanan — Rona Rimba Tour">
<meta name="twitter:description" content="Pilihan paket wisata Nusantara dengan durasi jelas, harga indikatif, fasilitas termasuk dan tidak termasuk, serta syarat perjalanan.">
<meta name="twitter:image" content="https://GANTI-DOMAIN-FINAL.com/assets/images/foto-02.webp">
```

KODE PENGGANTI:
```html
<meta name="twitter:card" content="summary_large_image">
<meta name="twitter:title" content="GANTI_DENGAN_JUDUL_UNIK_HALAMAN — GANTI_NAMA_BRAND">
<meta name="twitter:description" content="GANTI_DENGAN_DESKRIPSI_UNIK_HALAMAN">
<meta name="twitter:image" content="https://GANTI_DENGAN_DOMAIN_FINAL/assets/images/foto-02.webp">
```
Yang diganti: nilai `content` judul, deskripsi, dan URL absolut gambar.  
Pemeriksaan: pastikan URL gambar mengembalikan status HTTP 200 saat dibuka di browser.

**G. Heading Utama (H1)**  
File: `pages/paket.html`  
Cari dengan Ctrl+F: `<h1`

KODE SAAT INI:
```html
<h1 data-i18n="pkgp.title">Pilihan paket perjalanan &amp; estimasi biaya.</h1>
```

KODE PENGGANTI:
```html
<h1 data-i18n="pkgp.title">GANTI_DENGAN_JUDUL_UTAMA_H1_HALAMAN</h1>
```
Yang diganti: teks judul utama di dalam `<h1>...</h1>` (dan kunci `pkgp.title` pada `assets/js/translations.js`). Pertahankan hanya **satu H1** per halaman serta hierarki `H2` / `H3` di bawahnya.  
Pemeriksaan: pastikan judul baru tampil setelah reload dan teks tetap sesuai pada mode ID maupun EN.

**H. Gambar & Alt Text (contoh gambar pertama pada halaman)**  
File: `pages/paket.html`  
Cari dengan Ctrl+F: `<img src="`

KODE SAAT INI:
```html
<img src="../assets/images/foto-02.webp" width="960" height="720" loading="lazy" alt="Kapal phinisi kayu berlabuh di teluk tenang" data-i18n-alt="gal.f02">
```

KODE PENGGANTI:
```html
<img src="../assets/images/foto-02.webp" width="960" height="720" loading="lazy" alt="GANTI_DENGAN_DESKRIPSI_AKURAT_FOTO" data-i18n-alt="GANTI_DENGAN_DESKRIPSI_AKURAT_FOTO">
```
Yang diganti: hanya nilai `alt` (pertahankan `src`, `width`, `height`, `loading`, dan atribut `data-i18n-alt`). Perbarui juga kunci `gal.f02` di `assets/js/translations.js` agar alt text ikut berubah saat bahasa diganti.  
Pemeriksaan: cek `<img>` lain di file yang sama menggunakan Ctrl+F `<img` dan pastikan tidak ada alt kosong untuk foto informatif.

**I. Structured Data / JSON-LD**: **TIDAK DIGUNAKAN** pada halaman ini (schema utama dipasang di `index.html`, `pages/detail-paket.html`, dan `pages/panduan.html`).

**J. Favicon**  
File: `pages/paket.html`  
Cari dengan Ctrl+F: `rel="icon"`

KODE SAAT INI:
```html
<link rel="icon" type="image/svg+xml" href="../favicon.svg">
```

KODE PENGGANTI:
```html
<link rel="icon" type="image/svg+xml" href="../favicon.svg">
```
Yang diganti: ganti isi file `favicon.svg` di root proyek (atau ubah `href` dan `type` bila memakai `.png`/`.ico`).  
Pemeriksaan: muat ulang paksa (Ctrl+Shift+R) dan lihat ikon di tab browser.

**K. Breadcrumb & Tautan Internal**  
File: `pages/paket.html`  
Cari dengan Ctrl+F: `class="breadcrumb"`

KODE SAAT INI:
```html
<nav class="breadcrumb" aria-label="Breadcrumb"><a href="../index.html" data-i18n="nav.breadcrumb_home">Beranda</a><span aria-hidden="true">/</span><span data-i18n="nav.pkg_list">Semua Paket</span></nav>
```

Yang diganti: sesuaikan nilai `href` dan teks hanya jika Anda mengganti nama file HTML (misal di `pages/`). Jika nama file tetap, **tidak perlu diubah**.  
Pemeriksaan: klik setiap tautan breadcrumb untuk memastikan tidak menuju halaman 404.


---

### 06. Detail Paket & Itinerary — `pages/detail-paket.html`

**A. Title Tag**  
File: `pages/detail-paket.html`  
Cari dengan Ctrl+F: `<title>`

KODE SAAT INI:
```html
<title>Detail Paket &amp; Itinerary 5H4M — Rona Rimba Tour</title>
```

KODE PENGGANTI:
```html
<title>GANTI_DENGAN_JUDUL_UNIK_HALAMAN — GANTI_NAMA_BRAND</title>
```
Yang diganti: isi teks di antara `<title>` dan `</title>` (juga sesuaikan kunci `meta.detail_paket.title` di `assets/js/translations.js` agar tidak tertimpa saat JavaScript berjalan).  
Pemeriksaan: lihat judul tab browser dan view-source halaman; pastikan hanya muncul satu `<title>`.

**B. Meta Description**  
File: `pages/detail-paket.html`  
Cari dengan Ctrl+F: `name="description"`

KODE SAAT INI:
```html
<meta name="description" content="Rundown perjalanan harian lengkap, titik kunjungan, akomodasi, aktivitas, dan estimasi biaya paket Ekspedisi Teluk Karst &amp; Rimba.">
```

KODE PENGGANTI:
```html
<meta name="description" content="GANTI_DENGAN_DESKRIPSI_UNIK_HALAMAN_120_SD_160_KARAKTER">
```
Yang diganti: hanya nilai atribut `content` (dan perbarui kunci `meta.detail_paket.desc` di `assets/js/translations.js`).  
Pemeriksaan: pastikan muncul satu kali dan menggambarkan isi halaman secara spesifik.

**C. Canonical URL**  
File: `pages/detail-paket.html`  
Cari dengan Ctrl+F: `rel="canonical"`

KODE SAAT INI:
```html
<link rel="canonical" href="https://GANTI-DOMAIN-FINAL.com/pages/detail-paket.html">
```

KODE PENGGANTI:
```html
<link rel="canonical" href="https://GANTI_DENGAN_DOMAIN_FINAL/pages/detail-paket.html">
```
Yang diganti: ganti `GANTI-DOMAIN-FINAL.com` dengan domain final ber-HTTPS Anda.  
Pemeriksaan: pastikan URL canonical mengarah ke alamat final halaman ini sendiri.

**D. Meta Robots**  
File: `pages/detail-paket.html`  
Cari dengan Ctrl+F: `name="robots"`

KODE SAAT INI:
```html
<meta name="robots" content="index, follow">
```

KODE PENGGANTI:
```html
<meta name="robots" content="index, follow">
```
Yang diganti: biarkan `index, follow` agar halaman boleh diindeks mesin pencari; ubah ke `noindex, nofollow` hanya bila halaman bersifat privat/draft.  
Pemeriksaan: pastikan tidak ada halaman produksi yang tidak sengaja tertulis `noindex`.

**E. Open Graph (Preview Sosial)**  
File: `pages/detail-paket.html`  
Cari dengan Ctrl+F: `property="og:title"`

KODE SAAT INI:
```html
<meta property="og:type" content="website">
<meta property="og:locale" content="id_ID">
<meta property="og:locale:alternate" content="en_US">
<meta property="og:title" content="Detail Paket &amp; Itinerary 5H4M — Rona Rimba Tour">
<meta property="og:description" content="Rundown perjalanan harian lengkap, titik kunjungan, akomodasi, aktivitas, dan estimasi biaya paket Ekspedisi Teluk Karst &amp; Rimba.">
<meta property="og:url" content="https://GANTI-DOMAIN-FINAL.com/pages/detail-paket.html">
<meta property="og:image" content="https://GANTI-DOMAIN-FINAL.com/assets/images/foto-01.webp">
```

KODE PENGGANTI:
```html
<meta property="og:type" content="website">
<meta property="og:locale" content="id_ID">
<meta property="og:locale:alternate" content="en_US">
<meta property="og:title" content="GANTI_DENGAN_JUDUL_UNIK_HALAMAN — GANTI_NAMA_BRAND">
<meta property="og:description" content="GANTI_DENGAN_DESKRIPSI_UNIK_HALAMAN">
<meta property="og:url" content="https://GANTI_DENGAN_DOMAIN_FINAL/pages/detail-paket.html">
<meta property="og:image" content="https://GANTI_DENGAN_DOMAIN_FINAL/assets/images/foto-01.webp">
```
Yang diganti: judul, deskripsi, domain final pada `og:url` dan `og:image`. Pastikan gambar preview dapat diakses publik lewat HTTPS.  
Pemeriksaan: uji tautan menggunakan Open Graph / WhatsApp / Facebook preview debugger setelah online.

**F. Twitter/X Card**  
File: `pages/detail-paket.html`  
Cari dengan Ctrl+F: `name="twitter:card"`

KODE SAAT INI:
```html
<meta name="twitter:card" content="summary_large_image">
<meta name="twitter:title" content="Detail Paket &amp; Itinerary 5H4M — Rona Rimba Tour">
<meta name="twitter:description" content="Rundown perjalanan harian lengkap, titik kunjungan, akomodasi, aktivitas, dan estimasi biaya paket Ekspedisi Teluk Karst &amp; Rimba.">
<meta name="twitter:image" content="https://GANTI-DOMAIN-FINAL.com/assets/images/foto-01.webp">
```

KODE PENGGANTI:
```html
<meta name="twitter:card" content="summary_large_image">
<meta name="twitter:title" content="GANTI_DENGAN_JUDUL_UNIK_HALAMAN — GANTI_NAMA_BRAND">
<meta name="twitter:description" content="GANTI_DENGAN_DESKRIPSI_UNIK_HALAMAN">
<meta name="twitter:image" content="https://GANTI_DENGAN_DOMAIN_FINAL/assets/images/foto-01.webp">
```
Yang diganti: nilai `content` judul, deskripsi, dan URL absolut gambar.  
Pemeriksaan: pastikan URL gambar mengembalikan status HTTP 200 saat dibuka di browser.

**G. Heading Utama (H1)**  
File: `pages/detail-paket.html`  
Cari dengan Ctrl+F: `<h1`

KODE SAAT INI:
```html
<h1 data-i18n="itin.title">Ekspedisi Teluk Karst &amp; Rimba (5H4M)</h1>
```

KODE PENGGANTI:
```html
<h1 data-i18n="itin.title">GANTI_DENGAN_JUDUL_UTAMA_H1_HALAMAN</h1>
```
Yang diganti: teks judul utama di dalam `<h1>...</h1>` (dan kunci `itin.title` pada `assets/js/translations.js`). Pertahankan hanya **satu H1** per halaman serta hierarki `H2` / `H3` di bawahnya.  
Pemeriksaan: pastikan judul baru tampil setelah reload dan teks tetap sesuai pada mode ID maupun EN.

**H. Gambar & Alt Text (contoh gambar pertama pada halaman)**  
File: `pages/detail-paket.html`  
Cari dengan Ctrl+F: `<img src="`

KODE SAAT INI:
```html
<img src="../assets/images/foto-01.webp" width="1376" height="768" alt="Panorama teluk karst rute Ekspedisi 5 hari 4 malam" data-i18n-alt="gal.f01">
```

KODE PENGGANTI:
```html
<img src="../assets/images/foto-01.webp" width="1376" height="768" alt="GANTI_DENGAN_DESKRIPSI_AKURAT_FOTO" data-i18n-alt="GANTI_DENGAN_DESKRIPSI_AKURAT_FOTO">
```
Yang diganti: hanya nilai `alt` (pertahankan `src`, `width`, `height`, `loading`, dan atribut `data-i18n-alt`). Perbarui juga kunci `gal.f01` di `assets/js/translations.js` agar alt text ikut berubah saat bahasa diganti.  
Pemeriksaan: cek `<img>` lain di file yang sama menggunakan Ctrl+F `<img` dan pastikan tidak ada alt kosong untuk foto informatif.

**I. Structured Data / JSON-LD**  
File: `pages/detail-paket.html`  
Cari dengan Ctrl+F: `application/ld+json`

KODE SAAT INI:
```html
<script type="application/ld+json">
  {
    "@context": "https://schema.org",
    "@type": "TouristTrip",
    "name": "Ekspedisi Teluk Karst & Rimba 5H4M",
    "description": "Contoh paket perjalanan 5 hari 4 malam oleh Rona Rimba Tour (data demo).",
    "provider": {
      "@type": "TravelAgency",
      "name": "Rona Rimba Tour"
    }
  }
  </script>
```

KODE PENGGANTI:
Sesuaikan seluruh nilai `name`, `description`, `url`, `image`, `telephone`, `email`, dan `address` (atau `mainEntity` FAQ) dengan data resmi bisnis yang sama persis dengan isi halaman. Jangan menambah rating/review fiktif.  
Pemeriksaan: validasi kode di Google Rich Results Test atau Schema.org Validator setelah domain online.

**J. Favicon**  
File: `pages/detail-paket.html`  
Cari dengan Ctrl+F: `rel="icon"`

KODE SAAT INI:
```html
<link rel="icon" type="image/svg+xml" href="../favicon.svg">
```

KODE PENGGANTI:
```html
<link rel="icon" type="image/svg+xml" href="../favicon.svg">
```
Yang diganti: ganti isi file `favicon.svg` di root proyek (atau ubah `href` dan `type` bila memakai `.png`/`.ico`).  
Pemeriksaan: muat ulang paksa (Ctrl+Shift+R) dan lihat ikon di tab browser.

**K. Breadcrumb & Tautan Internal**  
File: `pages/detail-paket.html`  
Cari dengan Ctrl+F: `class="breadcrumb"`

KODE SAAT INI:
```html
<nav class="breadcrumb" aria-label="Breadcrumb"><a href="../index.html" data-i18n="nav.breadcrumb_home">Beranda</a><span aria-hidden="true">/</span><a href="paket.html" data-i18n="nav.pkg_list">Semua Paket</a><span aria-hidden="true">/</span><span data-i18n="nav.pkg_detail">Detail &amp; Itinerary</span></nav>
```

Yang diganti: sesuaikan nilai `href` dan teks hanya jika Anda mengganti nama file HTML (misal di `pages/`). Jika nama file tetap, **tidak perlu diubah**.  
Pemeriksaan: klik setiap tautan breadcrumb untuk memastikan tidak menuju halaman 404.


---

### 07. Aktivitas & Pengalaman — `pages/aktivitas.html`

**A. Title Tag**  
File: `pages/aktivitas.html`  
Cari dengan Ctrl+F: `<title>`

KODE SAAT INI:
```html
<title>Aktivitas &amp; Pengalaman — Rona Rimba Tour</title>
```

KODE PENGGANTI:
```html
<title>GANTI_DENGAN_JUDUL_UNIK_HALAMAN — GANTI_NAMA_BRAND</title>
```
Yang diganti: isi teks di antara `<title>` dan `</title>` (juga sesuaikan kunci `meta.aktivitas.title` di `assets/js/translations.js` agar tidak tertimpa saat JavaScript berjalan).  
Pemeriksaan: lihat judul tab browser dan view-source halaman; pastikan hanya muncul satu `<title>`.

**B. Meta Description**  
File: `pages/aktivitas.html`  
Cari dengan Ctrl+F: `name="description"`

KODE SAAT INI:
```html
<meta name="description" content="Snorkeling laguna, trekking jalur kabut, lokakarya tenun ikat, dan jamuan kuliner rempah bersama pemandu lokal Rona Rimba Tour.">
```

KODE PENGGANTI:
```html
<meta name="description" content="GANTI_DENGAN_DESKRIPSI_UNIK_HALAMAN_120_SD_160_KARAKTER">
```
Yang diganti: hanya nilai atribut `content` (dan perbarui kunci `meta.aktivitas.desc` di `assets/js/translations.js`).  
Pemeriksaan: pastikan muncul satu kali dan menggambarkan isi halaman secara spesifik.

**C. Canonical URL**  
File: `pages/aktivitas.html`  
Cari dengan Ctrl+F: `rel="canonical"`

KODE SAAT INI:
```html
<link rel="canonical" href="https://GANTI-DOMAIN-FINAL.com/pages/aktivitas.html">
```

KODE PENGGANTI:
```html
<link rel="canonical" href="https://GANTI_DENGAN_DOMAIN_FINAL/pages/aktivitas.html">
```
Yang diganti: ganti `GANTI-DOMAIN-FINAL.com` dengan domain final ber-HTTPS Anda.  
Pemeriksaan: pastikan URL canonical mengarah ke alamat final halaman ini sendiri.

**D. Meta Robots**  
File: `pages/aktivitas.html`  
Cari dengan Ctrl+F: `name="robots"`

KODE SAAT INI:
```html
<meta name="robots" content="index, follow">
```

KODE PENGGANTI:
```html
<meta name="robots" content="index, follow">
```
Yang diganti: biarkan `index, follow` agar halaman boleh diindeks mesin pencari; ubah ke `noindex, nofollow` hanya bila halaman bersifat privat/draft.  
Pemeriksaan: pastikan tidak ada halaman produksi yang tidak sengaja tertulis `noindex`.

**E. Open Graph (Preview Sosial)**  
File: `pages/aktivitas.html`  
Cari dengan Ctrl+F: `property="og:title"`

KODE SAAT INI:
```html
<meta property="og:type" content="website">
<meta property="og:locale" content="id_ID">
<meta property="og:locale:alternate" content="en_US">
<meta property="og:title" content="Aktivitas &amp; Pengalaman — Rona Rimba Tour">
<meta property="og:description" content="Snorkeling laguna, trekking jalur kabut, lokakarya tenun ikat, dan jamuan kuliner rempah bersama pemandu lokal Rona Rimba Tour.">
<meta property="og:url" content="https://GANTI-DOMAIN-FINAL.com/pages/aktivitas.html">
<meta property="og:image" content="https://GANTI-DOMAIN-FINAL.com/assets/images/foto-08.webp">
```

KODE PENGGANTI:
```html
<meta property="og:type" content="website">
<meta property="og:locale" content="id_ID">
<meta property="og:locale:alternate" content="en_US">
<meta property="og:title" content="GANTI_DENGAN_JUDUL_UNIK_HALAMAN — GANTI_NAMA_BRAND">
<meta property="og:description" content="GANTI_DENGAN_DESKRIPSI_UNIK_HALAMAN">
<meta property="og:url" content="https://GANTI_DENGAN_DOMAIN_FINAL/pages/aktivitas.html">
<meta property="og:image" content="https://GANTI_DENGAN_DOMAIN_FINAL/assets/images/foto-08.webp">
```
Yang diganti: judul, deskripsi, domain final pada `og:url` dan `og:image`. Pastikan gambar preview dapat diakses publik lewat HTTPS.  
Pemeriksaan: uji tautan menggunakan Open Graph / WhatsApp / Facebook preview debugger setelah online.

**F. Twitter/X Card**  
File: `pages/aktivitas.html`  
Cari dengan Ctrl+F: `name="twitter:card"`

KODE SAAT INI:
```html
<meta name="twitter:card" content="summary_large_image">
<meta name="twitter:title" content="Aktivitas &amp; Pengalaman — Rona Rimba Tour">
<meta name="twitter:description" content="Snorkeling laguna, trekking jalur kabut, lokakarya tenun ikat, dan jamuan kuliner rempah bersama pemandu lokal Rona Rimba Tour.">
<meta name="twitter:image" content="https://GANTI-DOMAIN-FINAL.com/assets/images/foto-08.webp">
```

KODE PENGGANTI:
```html
<meta name="twitter:card" content="summary_large_image">
<meta name="twitter:title" content="GANTI_DENGAN_JUDUL_UNIK_HALAMAN — GANTI_NAMA_BRAND">
<meta name="twitter:description" content="GANTI_DENGAN_DESKRIPSI_UNIK_HALAMAN">
<meta name="twitter:image" content="https://GANTI_DENGAN_DOMAIN_FINAL/assets/images/foto-08.webp">
```
Yang diganti: nilai `content` judul, deskripsi, dan URL absolut gambar.  
Pemeriksaan: pastikan URL gambar mengembalikan status HTTP 200 saat dibuka di browser.

**G. Heading Utama (H1)**  
File: `pages/aktivitas.html`  
Cari dengan Ctrl+F: `<h1`

KODE SAAT INI:
```html
<h1 data-i18n="act.title">Pengalaman nyata di air, hutan, desa, dan meja makan.</h1>
```

KODE PENGGANTI:
```html
<h1 data-i18n="act.title">GANTI_DENGAN_JUDUL_UTAMA_H1_HALAMAN</h1>
```
Yang diganti: teks judul utama di dalam `<h1>...</h1>` (dan kunci `act.title` pada `assets/js/translations.js`). Pertahankan hanya **satu H1** per halaman serta hierarki `H2` / `H3` di bawahnya.  
Pemeriksaan: pastikan judul baru tampil setelah reload dan teks tetap sesuai pada mode ID maupun EN.

**H. Gambar & Alt Text (contoh gambar pertama pada halaman)**  
File: `pages/aktivitas.html`  
Cari dengan Ctrl+F: `<img src="`

KODE SAAT INI:
```html
<img src="../assets/images/foto-08.webp" width="960" height="720" loading="lazy" alt="Perahu cadik dan perlengkapan snorkeling di atas air jernih" data-i18n-alt="gal.f08">
```

KODE PENGGANTI:
```html
<img src="../assets/images/foto-08.webp" width="960" height="720" loading="lazy" alt="GANTI_DENGAN_DESKRIPSI_AKURAT_FOTO" data-i18n-alt="GANTI_DENGAN_DESKRIPSI_AKURAT_FOTO">
```
Yang diganti: hanya nilai `alt` (pertahankan `src`, `width`, `height`, `loading`, dan atribut `data-i18n-alt`). Perbarui juga kunci `gal.f08` di `assets/js/translations.js` agar alt text ikut berubah saat bahasa diganti.  
Pemeriksaan: cek `<img>` lain di file yang sama menggunakan Ctrl+F `<img` dan pastikan tidak ada alt kosong untuk foto informatif.

**I. Structured Data / JSON-LD**: **TIDAK DIGUNAKAN** pada halaman ini (schema utama dipasang di `index.html`, `pages/detail-paket.html`, dan `pages/panduan.html`).

**J. Favicon**  
File: `pages/aktivitas.html`  
Cari dengan Ctrl+F: `rel="icon"`

KODE SAAT INI:
```html
<link rel="icon" type="image/svg+xml" href="../favicon.svg">
```

KODE PENGGANTI:
```html
<link rel="icon" type="image/svg+xml" href="../favicon.svg">
```
Yang diganti: ganti isi file `favicon.svg` di root proyek (atau ubah `href` dan `type` bila memakai `.png`/`.ico`).  
Pemeriksaan: muat ulang paksa (Ctrl+Shift+R) dan lihat ikon di tab browser.

**K. Breadcrumb & Tautan Internal**  
File: `pages/aktivitas.html`  
Cari dengan Ctrl+F: `class="breadcrumb"`

KODE SAAT INI:
```html
<nav class="breadcrumb" aria-label="Breadcrumb"><a href="../index.html" data-i18n="nav.breadcrumb_home">Beranda</a><span aria-hidden="true">/</span><span data-i18n="nav.exp_list">Aktivitas &amp; Pengalaman</span></nav>
```

Yang diganti: sesuaikan nilai `href` dan teks hanya jika Anda mengganti nama file HTML (misal di `pages/`). Jika nama file tetap, **tidak perlu diubah**.  
Pemeriksaan: klik setiap tautan breadcrumb untuk memastikan tidak menuju halaman 404.


---

### 08. Transportasi & Akomodasi — `pages/transportasi.html`

**A. Title Tag**  
File: `pages/transportasi.html`  
Cari dengan Ctrl+F: `<title>`

KODE SAAT INI:
```html
<title>Transportasi &amp; Akomodasi — Rona Rimba Tour</title>
```

KODE PENGGANTI:
```html
<title>GANTI_DENGAN_JUDUL_UNIK_HALAMAN — GANTI_NAMA_BRAND</title>
```
Yang diganti: isi teks di antara `<title>` dan `</title>` (juga sesuaikan kunci `meta.transportasi.title` di `assets/js/translations.js` agar tidak tertimpa saat JavaScript berjalan).  
Pemeriksaan: lihat judul tab browser dan view-source halaman; pastikan hanya muncul satu `<title>`.

**B. Meta Description**  
File: `pages/transportasi.html`  
Cari dengan Ctrl+F: `name="description"`

KODE SAAT INI:
```html
<meta name="description" content="Pilihan armada overland, kapal phinisi kayu, perahu tradisional, serta kelas akomodasi eco-lodge dan boutique villa sesuai paket.">
```

KODE PENGGANTI:
```html
<meta name="description" content="GANTI_DENGAN_DESKRIPSI_UNIK_HALAMAN_120_SD_160_KARAKTER">
```
Yang diganti: hanya nilai atribut `content` (dan perbarui kunci `meta.transportasi.desc` di `assets/js/translations.js`).  
Pemeriksaan: pastikan muncul satu kali dan menggambarkan isi halaman secara spesifik.

**C. Canonical URL**  
File: `pages/transportasi.html`  
Cari dengan Ctrl+F: `rel="canonical"`

KODE SAAT INI:
```html
<link rel="canonical" href="https://GANTI-DOMAIN-FINAL.com/pages/transportasi.html">
```

KODE PENGGANTI:
```html
<link rel="canonical" href="https://GANTI_DENGAN_DOMAIN_FINAL/pages/transportasi.html">
```
Yang diganti: ganti `GANTI-DOMAIN-FINAL.com` dengan domain final ber-HTTPS Anda.  
Pemeriksaan: pastikan URL canonical mengarah ke alamat final halaman ini sendiri.

**D. Meta Robots**  
File: `pages/transportasi.html`  
Cari dengan Ctrl+F: `name="robots"`

KODE SAAT INI:
```html
<meta name="robots" content="index, follow">
```

KODE PENGGANTI:
```html
<meta name="robots" content="index, follow">
```
Yang diganti: biarkan `index, follow` agar halaman boleh diindeks mesin pencari; ubah ke `noindex, nofollow` hanya bila halaman bersifat privat/draft.  
Pemeriksaan: pastikan tidak ada halaman produksi yang tidak sengaja tertulis `noindex`.

**E. Open Graph (Preview Sosial)**  
File: `pages/transportasi.html`  
Cari dengan Ctrl+F: `property="og:title"`

KODE SAAT INI:
```html
<meta property="og:type" content="website">
<meta property="og:locale" content="id_ID">
<meta property="og:locale:alternate" content="en_US">
<meta property="og:title" content="Transportasi &amp; Akomodasi — Rona Rimba Tour">
<meta property="og:description" content="Pilihan armada overland, kapal phinisi kayu, perahu tradisional, serta kelas akomodasi eco-lodge dan boutique villa sesuai paket.">
<meta property="og:url" content="https://GANTI-DOMAIN-FINAL.com/pages/transportasi.html">
<meta property="og:image" content="https://GANTI-DOMAIN-FINAL.com/assets/images/foto-13.webp">
```

KODE PENGGANTI:
```html
<meta property="og:type" content="website">
<meta property="og:locale" content="id_ID">
<meta property="og:locale:alternate" content="en_US">
<meta property="og:title" content="GANTI_DENGAN_JUDUL_UNIK_HALAMAN — GANTI_NAMA_BRAND">
<meta property="og:description" content="GANTI_DENGAN_DESKRIPSI_UNIK_HALAMAN">
<meta property="og:url" content="https://GANTI_DENGAN_DOMAIN_FINAL/pages/transportasi.html">
<meta property="og:image" content="https://GANTI_DENGAN_DOMAIN_FINAL/assets/images/foto-13.webp">
```
Yang diganti: judul, deskripsi, domain final pada `og:url` dan `og:image`. Pastikan gambar preview dapat diakses publik lewat HTTPS.  
Pemeriksaan: uji tautan menggunakan Open Graph / WhatsApp / Facebook preview debugger setelah online.

**F. Twitter/X Card**  
File: `pages/transportasi.html`  
Cari dengan Ctrl+F: `name="twitter:card"`

KODE SAAT INI:
```html
<meta name="twitter:card" content="summary_large_image">
<meta name="twitter:title" content="Transportasi &amp; Akomodasi — Rona Rimba Tour">
<meta name="twitter:description" content="Pilihan armada overland, kapal phinisi kayu, perahu tradisional, serta kelas akomodasi eco-lodge dan boutique villa sesuai paket.">
<meta name="twitter:image" content="https://GANTI-DOMAIN-FINAL.com/assets/images/foto-13.webp">
```

KODE PENGGANTI:
```html
<meta name="twitter:card" content="summary_large_image">
<meta name="twitter:title" content="GANTI_DENGAN_JUDUL_UNIK_HALAMAN — GANTI_NAMA_BRAND">
<meta name="twitter:description" content="GANTI_DENGAN_DESKRIPSI_UNIK_HALAMAN">
<meta name="twitter:image" content="https://GANTI_DENGAN_DOMAIN_FINAL/assets/images/foto-13.webp">
```
Yang diganti: nilai `content` judul, deskripsi, dan URL absolut gambar.  
Pemeriksaan: pastikan URL gambar mengembalikan status HTTP 200 saat dibuka di browser.

**G. Heading Utama (H1)**  
File: `pages/transportasi.html`  
Cari dengan Ctrl+F: `<h1`

KODE SAAT INI:
```html
<h1 data-i18n="tr.title">Transportasi nyaman dan akomodasi berkarakter lokal.</h1>
```

KODE PENGGANTI:
```html
<h1 data-i18n="tr.title">GANTI_DENGAN_JUDUL_UTAMA_H1_HALAMAN</h1>
```
Yang diganti: teks judul utama di dalam `<h1>...</h1>` (dan kunci `tr.title` pada `assets/js/translations.js`). Pertahankan hanya **satu H1** per halaman serta hierarki `H2` / `H3` di bawahnya.  
Pemeriksaan: pastikan judul baru tampil setelah reload dan teks tetap sesuai pada mode ID maupun EN.

**H. Gambar & Alt Text (contoh gambar pertama pada halaman)**  
File: `pages/transportasi.html`  
Cari dengan Ctrl+F: `<img src="`

KODE SAAT INI:
```html
<img src="../assets/images/foto-13.webp" width="960" height="720" loading="lazy" alt="Armada van ekspedisi overland krem dan hijau teal" data-i18n-alt="gal.f13">
```

KODE PENGGANTI:
```html
<img src="../assets/images/foto-13.webp" width="960" height="720" loading="lazy" alt="GANTI_DENGAN_DESKRIPSI_AKURAT_FOTO" data-i18n-alt="GANTI_DENGAN_DESKRIPSI_AKURAT_FOTO">
```
Yang diganti: hanya nilai `alt` (pertahankan `src`, `width`, `height`, `loading`, dan atribut `data-i18n-alt`). Perbarui juga kunci `gal.f13` di `assets/js/translations.js` agar alt text ikut berubah saat bahasa diganti.  
Pemeriksaan: cek `<img>` lain di file yang sama menggunakan Ctrl+F `<img` dan pastikan tidak ada alt kosong untuk foto informatif.

**I. Structured Data / JSON-LD**: **TIDAK DIGUNAKAN** pada halaman ini (schema utama dipasang di `index.html`, `pages/detail-paket.html`, dan `pages/panduan.html`).

**J. Favicon**  
File: `pages/transportasi.html`  
Cari dengan Ctrl+F: `rel="icon"`

KODE SAAT INI:
```html
<link rel="icon" type="image/svg+xml" href="../favicon.svg">
```

KODE PENGGANTI:
```html
<link rel="icon" type="image/svg+xml" href="../favicon.svg">
```
Yang diganti: ganti isi file `favicon.svg` di root proyek (atau ubah `href` dan `type` bila memakai `.png`/`.ico`).  
Pemeriksaan: muat ulang paksa (Ctrl+Shift+R) dan lihat ikon di tab browser.

**K. Breadcrumb & Tautan Internal**  
File: `pages/transportasi.html`  
Cari dengan Ctrl+F: `class="breadcrumb"`

KODE SAAT INI:
```html
<nav class="breadcrumb" aria-label="Breadcrumb"><a href="../index.html" data-i18n="nav.breadcrumb_home">Beranda</a><span aria-hidden="true">/</span><span data-i18n="nav.transport">Transportasi &amp; Menginap</span></nav>
```

Yang diganti: sesuaikan nilai `href` dan teks hanya jika Anda mengganti nama file HTML (misal di `pages/`). Jika nama file tetap, **tidak perlu diubah**.  
Pemeriksaan: klik setiap tautan breadcrumb untuk memastikan tidak menuju halaman 404.


---

### 09. Paket Privat & Grup — `pages/privat-grup.html`

**A. Title Tag**  
File: `pages/privat-grup.html`  
Cari dengan Ctrl+F: `<title>`

KODE SAAT INI:
```html
<title>Paket Privat &amp; Grup — Rona Rimba Tour</title>
```

KODE PENGGANTI:
```html
<title>GANTI_DENGAN_JUDUL_UNIK_HALAMAN — GANTI_NAMA_BRAND</title>
```
Yang diganti: isi teks di antara `<title>` dan `</title>` (juga sesuaikan kunci `meta.privat_grup.title` di `assets/js/translations.js` agar tidak tertimpa saat JavaScript berjalan).  
Pemeriksaan: lihat judul tab browser dan view-source halaman; pastikan hanya muncul satu `<title>`.

**B. Meta Description**  
File: `pages/privat-grup.html`  
Cari dengan Ctrl+F: `name="description"`

KODE SAAT INI:
```html
<meta name="description" content="Rancang perjalanan privat keluarga, gathering tim, atau rombongan kecil dengan rute fleksibel dan konsultasi langsung.">
```

KODE PENGGANTI:
```html
<meta name="description" content="GANTI_DENGAN_DESKRIPSI_UNIK_HALAMAN_120_SD_160_KARAKTER">
```
Yang diganti: hanya nilai atribut `content` (dan perbarui kunci `meta.privat_grup.desc` di `assets/js/translations.js`).  
Pemeriksaan: pastikan muncul satu kali dan menggambarkan isi halaman secara spesifik.

**C. Canonical URL**  
File: `pages/privat-grup.html`  
Cari dengan Ctrl+F: `rel="canonical"`

KODE SAAT INI:
```html
<link rel="canonical" href="https://GANTI-DOMAIN-FINAL.com/pages/privat-grup.html">
```

KODE PENGGANTI:
```html
<link rel="canonical" href="https://GANTI_DENGAN_DOMAIN_FINAL/pages/privat-grup.html">
```
Yang diganti: ganti `GANTI-DOMAIN-FINAL.com` dengan domain final ber-HTTPS Anda.  
Pemeriksaan: pastikan URL canonical mengarah ke alamat final halaman ini sendiri.

**D. Meta Robots**  
File: `pages/privat-grup.html`  
Cari dengan Ctrl+F: `name="robots"`

KODE SAAT INI:
```html
<meta name="robots" content="index, follow">
```

KODE PENGGANTI:
```html
<meta name="robots" content="index, follow">
```
Yang diganti: biarkan `index, follow` agar halaman boleh diindeks mesin pencari; ubah ke `noindex, nofollow` hanya bila halaman bersifat privat/draft.  
Pemeriksaan: pastikan tidak ada halaman produksi yang tidak sengaja tertulis `noindex`.

**E. Open Graph (Preview Sosial)**  
File: `pages/privat-grup.html`  
Cari dengan Ctrl+F: `property="og:title"`

KODE SAAT INI:
```html
<meta property="og:type" content="website">
<meta property="og:locale" content="id_ID">
<meta property="og:locale:alternate" content="en_US">
<meta property="og:title" content="Paket Privat &amp; Grup — Rona Rimba Tour">
<meta property="og:description" content="Rancang perjalanan privat keluarga, gathering tim, atau rombongan kecil dengan rute fleksibel dan konsultasi langsung.">
<meta property="og:url" content="https://GANTI-DOMAIN-FINAL.com/pages/privat-grup.html">
<meta property="og:image" content="https://GANTI-DOMAIN-FINAL.com/assets/images/foto-14.webp">
```

KODE PENGGANTI:
```html
<meta property="og:type" content="website">
<meta property="og:locale" content="id_ID">
<meta property="og:locale:alternate" content="en_US">
<meta property="og:title" content="GANTI_DENGAN_JUDUL_UNIK_HALAMAN — GANTI_NAMA_BRAND">
<meta property="og:description" content="GANTI_DENGAN_DESKRIPSI_UNIK_HALAMAN">
<meta property="og:url" content="https://GANTI_DENGAN_DOMAIN_FINAL/pages/privat-grup.html">
<meta property="og:image" content="https://GANTI_DENGAN_DOMAIN_FINAL/assets/images/foto-14.webp">
```
Yang diganti: judul, deskripsi, domain final pada `og:url` dan `og:image`. Pastikan gambar preview dapat diakses publik lewat HTTPS.  
Pemeriksaan: uji tautan menggunakan Open Graph / WhatsApp / Facebook preview debugger setelah online.

**F. Twitter/X Card**  
File: `pages/privat-grup.html`  
Cari dengan Ctrl+F: `name="twitter:card"`

KODE SAAT INI:
```html
<meta name="twitter:card" content="summary_large_image">
<meta name="twitter:title" content="Paket Privat &amp; Grup — Rona Rimba Tour">
<meta name="twitter:description" content="Rancang perjalanan privat keluarga, gathering tim, atau rombongan kecil dengan rute fleksibel dan konsultasi langsung.">
<meta name="twitter:image" content="https://GANTI-DOMAIN-FINAL.com/assets/images/foto-14.webp">
```

KODE PENGGANTI:
```html
<meta name="twitter:card" content="summary_large_image">
<meta name="twitter:title" content="GANTI_DENGAN_JUDUL_UNIK_HALAMAN — GANTI_NAMA_BRAND">
<meta name="twitter:description" content="GANTI_DENGAN_DESKRIPSI_UNIK_HALAMAN">
<meta name="twitter:image" content="https://GANTI_DENGAN_DOMAIN_FINAL/assets/images/foto-14.webp">
```
Yang diganti: nilai `content` judul, deskripsi, dan URL absolut gambar.  
Pemeriksaan: pastikan URL gambar mengembalikan status HTTP 200 saat dibuka di browser.

**G. Heading Utama (H1)**  
File: `pages/privat-grup.html`  
Cari dengan Ctrl+F: `<h1`

KODE SAAT INI:
```html
<h1 data-i18n="pg.title">Rancang perjalanan privat atau rombongan sesuai tempo Anda.</h1>
```

KODE PENGGANTI:
```html
<h1 data-i18n="pg.title">GANTI_DENGAN_JUDUL_UTAMA_H1_HALAMAN</h1>
```
Yang diganti: teks judul utama di dalam `<h1>...</h1>` (dan kunci `pg.title` pada `assets/js/translations.js`). Pertahankan hanya **satu H1** per halaman serta hierarki `H2` / `H3` di bawahnya.  
Pemeriksaan: pastikan judul baru tampil setelah reload dan teks tetap sesuai pada mode ID maupun EN.

**H. Gambar & Alt Text (contoh gambar pertama pada halaman)**  
File: `pages/privat-grup.html`  
Cari dengan Ctrl+F: `<img src="`

KODE SAAT INI:
```html
<img src="../assets/images/foto-14.webp" width="960" height="720" loading="lazy" alt="Beranda eco-lodge kayu untuk menginap rombongan privat" data-i18n-alt="gal.f14">
```

KODE PENGGANTI:
```html
<img src="../assets/images/foto-14.webp" width="960" height="720" loading="lazy" alt="GANTI_DENGAN_DESKRIPSI_AKURAT_FOTO" data-i18n-alt="GANTI_DENGAN_DESKRIPSI_AKURAT_FOTO">
```
Yang diganti: hanya nilai `alt` (pertahankan `src`, `width`, `height`, `loading`, dan atribut `data-i18n-alt`). Perbarui juga kunci `gal.f14` di `assets/js/translations.js` agar alt text ikut berubah saat bahasa diganti.  
Pemeriksaan: cek `<img>` lain di file yang sama menggunakan Ctrl+F `<img` dan pastikan tidak ada alt kosong untuk foto informatif.

**I. Structured Data / JSON-LD**: **TIDAK DIGUNAKAN** pada halaman ini (schema utama dipasang di `index.html`, `pages/detail-paket.html`, dan `pages/panduan.html`).

**J. Favicon**  
File: `pages/privat-grup.html`  
Cari dengan Ctrl+F: `rel="icon"`

KODE SAAT INI:
```html
<link rel="icon" type="image/svg+xml" href="../favicon.svg">
```

KODE PENGGANTI:
```html
<link rel="icon" type="image/svg+xml" href="../favicon.svg">
```
Yang diganti: ganti isi file `favicon.svg` di root proyek (atau ubah `href` dan `type` bila memakai `.png`/`.ico`).  
Pemeriksaan: muat ulang paksa (Ctrl+Shift+R) dan lihat ikon di tab browser.

**K. Breadcrumb & Tautan Internal**  
File: `pages/privat-grup.html`  
Cari dengan Ctrl+F: `class="breadcrumb"`

KODE SAAT INI:
```html
<nav class="breadcrumb" aria-label="Breadcrumb"><a href="../index.html" data-i18n="nav.breadcrumb_home">Beranda</a><span aria-hidden="true">/</span><span data-i18n="nav.private">Privat &amp; Grup</span></nav>
```

Yang diganti: sesuaikan nilai `href` dan teks hanya jika Anda mengganti nama file HTML (misal di `pages/`). Jika nama file tetap, **tidak perlu diubah**.  
Pemeriksaan: klik setiap tautan breadcrumb untuk memastikan tidak menuju halaman 404.


---

### 10. Panduan Perjalanan & Kontak — `pages/panduan.html`

**A. Title Tag**  
File: `pages/panduan.html`  
Cari dengan Ctrl+F: `<title>`

KODE SAAT INI:
```html
<title>Panduan Perjalanan &amp; Kontak — Rona Rimba Tour</title>
```

KODE PENGGANTI:
```html
<title>GANTI_DENGAN_JUDUL_UNIK_HALAMAN — GANTI_NAMA_BRAND</title>
```
Yang diganti: isi teks di antara `<title>` dan `</title>` (juga sesuaikan kunci `meta.panduan.title` di `assets/js/translations.js` agar tidak tertimpa saat JavaScript berjalan).  
Pemeriksaan: lihat judul tab browser dan view-source halaman; pastikan hanya muncul satu `<title>`.

**B. Meta Description**  
File: `pages/panduan.html`  
Cari dengan Ctrl+F: `name="description"`

KODE SAAT INI:
```html
<meta name="description" content="Persiapan perjalanan, daftar barang bawaan, cuaca, etika destinasi, keselamatan, FAQ lengkap, lokasi basecamp, dan kontak demo.">
```

KODE PENGGANTI:
```html
<meta name="description" content="GANTI_DENGAN_DESKRIPSI_UNIK_HALAMAN_120_SD_160_KARAKTER">
```
Yang diganti: hanya nilai atribut `content` (dan perbarui kunci `meta.panduan.desc` di `assets/js/translations.js`).  
Pemeriksaan: pastikan muncul satu kali dan menggambarkan isi halaman secara spesifik.

**C. Canonical URL**  
File: `pages/panduan.html`  
Cari dengan Ctrl+F: `rel="canonical"`

KODE SAAT INI:
```html
<link rel="canonical" href="https://GANTI-DOMAIN-FINAL.com/pages/panduan.html">
```

KODE PENGGANTI:
```html
<link rel="canonical" href="https://GANTI_DENGAN_DOMAIN_FINAL/pages/panduan.html">
```
Yang diganti: ganti `GANTI-DOMAIN-FINAL.com` dengan domain final ber-HTTPS Anda.  
Pemeriksaan: pastikan URL canonical mengarah ke alamat final halaman ini sendiri.

**D. Meta Robots**  
File: `pages/panduan.html`  
Cari dengan Ctrl+F: `name="robots"`

KODE SAAT INI:
```html
<meta name="robots" content="index, follow">
```

KODE PENGGANTI:
```html
<meta name="robots" content="index, follow">
```
Yang diganti: biarkan `index, follow` agar halaman boleh diindeks mesin pencari; ubah ke `noindex, nofollow` hanya bila halaman bersifat privat/draft.  
Pemeriksaan: pastikan tidak ada halaman produksi yang tidak sengaja tertulis `noindex`.

**E. Open Graph (Preview Sosial)**  
File: `pages/panduan.html`  
Cari dengan Ctrl+F: `property="og:title"`

KODE SAAT INI:
```html
<meta property="og:type" content="website">
<meta property="og:locale" content="id_ID">
<meta property="og:locale:alternate" content="en_US">
<meta property="og:title" content="Panduan Perjalanan &amp; Kontak — Rona Rimba Tour">
<meta property="og:description" content="Persiapan perjalanan, daftar barang bawaan, cuaca, etika destinasi, keselamatan, FAQ lengkap, lokasi basecamp, dan kontak demo.">
<meta property="og:url" content="https://GANTI-DOMAIN-FINAL.com/pages/panduan.html">
<meta property="og:image" content="https://GANTI-DOMAIN-FINAL.com/assets/images/foto-05.webp">
```

KODE PENGGANTI:
```html
<meta property="og:type" content="website">
<meta property="og:locale" content="id_ID">
<meta property="og:locale:alternate" content="en_US">
<meta property="og:title" content="GANTI_DENGAN_JUDUL_UNIK_HALAMAN — GANTI_NAMA_BRAND">
<meta property="og:description" content="GANTI_DENGAN_DESKRIPSI_UNIK_HALAMAN">
<meta property="og:url" content="https://GANTI_DENGAN_DOMAIN_FINAL/pages/panduan.html">
<meta property="og:image" content="https://GANTI_DENGAN_DOMAIN_FINAL/assets/images/foto-05.webp">
```
Yang diganti: judul, deskripsi, domain final pada `og:url` dan `og:image`. Pastikan gambar preview dapat diakses publik lewat HTTPS.  
Pemeriksaan: uji tautan menggunakan Open Graph / WhatsApp / Facebook preview debugger setelah online.

**F. Twitter/X Card**  
File: `pages/panduan.html`  
Cari dengan Ctrl+F: `name="twitter:card"`

KODE SAAT INI:
```html
<meta name="twitter:card" content="summary_large_image">
<meta name="twitter:title" content="Panduan Perjalanan &amp; Kontak — Rona Rimba Tour">
<meta name="twitter:description" content="Persiapan perjalanan, daftar barang bawaan, cuaca, etika destinasi, keselamatan, FAQ lengkap, lokasi basecamp, dan kontak demo.">
<meta name="twitter:image" content="https://GANTI-DOMAIN-FINAL.com/assets/images/foto-05.webp">
```

KODE PENGGANTI:
```html
<meta name="twitter:card" content="summary_large_image">
<meta name="twitter:title" content="GANTI_DENGAN_JUDUL_UNIK_HALAMAN — GANTI_NAMA_BRAND">
<meta name="twitter:description" content="GANTI_DENGAN_DESKRIPSI_UNIK_HALAMAN">
<meta name="twitter:image" content="https://GANTI_DENGAN_DOMAIN_FINAL/assets/images/foto-05.webp">
```
Yang diganti: nilai `content` judul, deskripsi, dan URL absolut gambar.  
Pemeriksaan: pastikan URL gambar mengembalikan status HTTP 200 saat dibuka di browser.

**G. Heading Utama (H1)**  
File: `pages/panduan.html`  
Cari dengan Ctrl+F: `<h1`

KODE SAAT INI:
```html
<h1 data-i18n="gd.title">Bekal informasi sebelum melangkah ke lapangan.</h1>
```

KODE PENGGANTI:
```html
<h1 data-i18n="gd.title">GANTI_DENGAN_JUDUL_UTAMA_H1_HALAMAN</h1>
```
Yang diganti: teks judul utama di dalam `<h1>...</h1>` (dan kunci `gd.title` pada `assets/js/translations.js`). Pertahankan hanya **satu H1** per halaman serta hierarki `H2` / `H3` di bawahnya.  
Pemeriksaan: pastikan judul baru tampil setelah reload dan teks tetap sesuai pada mode ID maupun EN.

**I. Structured Data / JSON-LD**  
File: `pages/panduan.html`  
Cari dengan Ctrl+F: `application/ld+json`

KODE SAAT INI:
```html
<script type="application/ld+json">
  {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    "mainEntity": [
      {
        "@type": "Question",
        "name": "Apakah pemula bisa ikut paket snorkeling dan trekking?",
        "acceptedAnswer": {
          "@type": "Answer",
          "text": "Bisa. Seluruh rute reguler dirancang santai hingga ringan dengan pendamping lokal dan pelampung tersedia."
        }
      },
      {
        "@type": "Question",
        "name": "Apakah harga paket sudah termasuk tiket pesawat?",
        "acceptedAnswer": {
          "@type": "Answer",
          "text": "Belum. Harga indikatif paket berlaku mulai titik kumpul di destinasi (bandara atau dermaga)."
        }
      }
    ]
  }
  </script>
```

KODE PENGGANTI:
Sesuaikan seluruh nilai `name`, `description`, `url`, `image`, `telephone`, `email`, dan `address` (atau `mainEntity` FAQ) dengan data resmi bisnis yang sama persis dengan isi halaman. Jangan menambah rating/review fiktif.  
Pemeriksaan: validasi kode di Google Rich Results Test atau Schema.org Validator setelah domain online.

**J. Favicon**  
File: `pages/panduan.html`  
Cari dengan Ctrl+F: `rel="icon"`

KODE SAAT INI:
```html
<link rel="icon" type="image/svg+xml" href="../favicon.svg">
```

KODE PENGGANTI:
```html
<link rel="icon" type="image/svg+xml" href="../favicon.svg">
```
Yang diganti: ganti isi file `favicon.svg` di root proyek (atau ubah `href` dan `type` bila memakai `.png`/`.ico`).  
Pemeriksaan: muat ulang paksa (Ctrl+Shift+R) dan lihat ikon di tab browser.

**K. Breadcrumb & Tautan Internal**  
File: `pages/panduan.html`  
Cari dengan Ctrl+F: `class="breadcrumb"`

KODE SAAT INI:
```html
<nav class="breadcrumb" aria-label="Breadcrumb"><a href="../index.html" data-i18n="nav.breadcrumb_home">Beranda</a><span aria-hidden="true">/</span><span data-i18n="nav.guide">Panduan</span></nav>
```

Yang diganti: sesuaikan nilai `href` dan teks hanya jika Anda mengganti nama file HTML (misal di `pages/`). Jika nama file tetap, **tidak perlu diubah**.  
Pemeriksaan: klik setiap tautan breadcrumb untuk memastikan tidak menuju halaman 404.


---

## Technical SEO — `robots.txt` & `sitemap.xml`

**File**: `robots.txt` (root proyek)  
Cari dengan Ctrl+F: `Sitemap:`

KODE SAAT INI:
```text
# robots.txt — Rona Rimba Tour (Demo)
# Ganti domain di baris Sitemap dengan domain final setelah website dipublikasikan.

User-agent: *
Allow: /

Sitemap: https://GANTI-DOMAIN-FINAL.com/sitemap.xml
```

KODE PENGGANTI:
Ganti `https://GANTI-DOMAIN-FINAL.com/sitemap.xml` dengan URL domain final Anda.

**File**: `sitemap.xml` (root proyek)  
Cari dengan Ctrl+F: `GANTI-DOMAIN-FINAL.com`  
Ganti seluruh kemunculan `https://GANTI-DOMAIN-FINAL.com/` dengan domain final ber-HTTPS Anda, lalu perbarui tanggal `<lastmod>` saat konten diubah.
