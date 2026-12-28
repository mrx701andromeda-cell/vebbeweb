# Panduan Penggantian Website — Mira Anindya (D082)

Panduan praktis berbahasa Indonesia untuk mengganti seluruh konten demo website **Mira Anindya** (`Signature Web Basic`, 8 halaman HTML terpisah, tepat 10 foto lokal) menjadi website milik pelanggan sebenarnya. Seluruh potongan `KODE SAAT INI` pada bagian **7A** disalin **persis** dari file HTML final di dalam folder `Mira_Anindya_WEBSITE/`.

> **Label Status**
> - `WAJIB DIGANTI / WAJIB DIISI` — data demo yang harus diganti sebelum publikasi.
> - `OPSIONAL / JIKA DIMILIKI PELANGGAN` — boleh disesuaikan bila relevan.
> - `SUDAH DIKONFIGURASI` — sudah berfungsi pada struktur paket.
> - `MEMBUTUHKAN AKUN, AKSES, DATA, ATAU LAYANAN PIHAK KETIGA` — perlu akun eksternal.
> - `TIDAK DIGUNAKAN / TIDAK TERMASUK DALAM WEBSITE INI` — di luar cakupan paket.

---

## 1. Identitas dan Branding

| Item | Status | Lokasi File | Catatan |
|---|---|---|---|
| Nama brand, peran, tagline | `WAJIB DIGANTI / WAJIB DIISI` | 8 file HTML (`.brand-name`, `.brand-role`), `assets/js/data.js`, `assets/js/translations.js` | Cari `Mira Anindya` dengan `Ctrl+F` di seluruh folder. |
| Monogram logo (`MA`) | `WAJIB DIGANTI / WAJIB DIISI` | `assets/icons/logo-mark.svg` | Ganti vektor SVG sesuai inisial/logo pemilik. |
| Favicon | `WAJIB DIGANTI / WAJIB DIISI` | `favicon.svg` | Pastikan path relatif benar (`favicon.svg` di root, `../favicon.svg` di `pages/`). |
| Palet warna & tipografi | `OPSIONAL / JIKA DIMILIKI PELANGGAN` | `assets/css/style.css` (`:root`) | Variabel: `--oat`, `--espresso`, `--moss`, `--font-sans`, `--font-condensed`, `--font-serif`. |

## 2. Seluruh Konten Website

- **Status:** `WAJIB DIGANTI / WAJIB DIISI`
- **Lokasi utama teks bilingual:** `assets/js/translations.js` (seluruh key `id` dan `en`) serta `assets/js/data.js` (`PROJECTS`, `PHOTOS`).
- Pastikan seluruh cerita demo (*Rumah Tumbuhan*, *Monograf Svara*, *Arsip Ruang Digital*, *Atelier Nawa*, perusahaan *Studio Loka Rupa*, *Rancang Aksara Collective*, dan kampus *Institut Teknologi & Seni Demo*) diganti dengan portofolio dan riwayat nyata.
- Selalu perbarui **kedua objek** (`id` dan `en`) agar tidak ada teks tertinggal saat pengunjung mengganti bahasa.

## 3. Foto, Ikon, dan Aset (`assets/images/` — Tepat 10 Foto)

- **Status:** `WAJIB DIGANTI / WAJIB DIISI`
- **Catatan transparansi:** Foto `07`–`10` adalah **crop detail terarah** dari foto utama (`03`, `04`, `06`, `01`) agar total aset tetap tepat 10 file JPG lokal yang ringan (~1,3 MB). Disarankan mengganti semuanya dengan foto proyek/karya asli pemilik berlisensi komersial sebelum publikasi.

| File | Dimensi | Fungsi | Sumber / Catatan Penggantian |
|---|---|---|---|
| `assets/images/01-hero-studio.jpg` | 1376 × 768 | Hero full-bleed `index.html` & OG image | Foto lanskap 16:9 dengan ruang kosong di kiri untuk teks. |
| `assets/images/02-potret-mira.jpg` | 840 × 1120 | Potret di `index.html` & `pages/tentang.html` | Foto potret vertikal 3:4 pemilik. |
| `assets/images/03-proyek-identitas-botani.jpg` | 1200 × 896 | Cover studi kasus 1 | Rasio 4:3, tanpa watermark. |
| `assets/images/04-proyek-monograf-editorial.jpg` | 1200 × 896 | Cover studi kasus 2 | Rasio 4:3, tanpa watermark. |
| `assets/images/05-proyek-sistem-digital.jpg` | 1200 × 896 | Cover studi kasus 3 | Rasio 4:3, tanpa watermark. |
| `assets/images/06-ruang-studio.jpg` | 1200 × 896 | Cover studi kasus 4 & band proses | Rasio 4:3, tanpa watermark. |
| `assets/images/07-detail-material-kemasan.jpg` | 960 × 720 | Detail galeri (crop dari foto `03`) | Ganti dengan foto detail kemasan/karya nyata. |
| `assets/images/08-detail-editorial-kertas.jpg` | 960 × 720 | Detail galeri (crop dari foto `04`) | Ganti dengan foto detail cetak/proyek nyata. |
| `assets/images/09-detail-palet-studio.jpg` | 960 × 720 | Detail galeri (crop dari foto `06`) | Ganti dengan foto proses/referensi nyata. |
| `assets/images/10-detail-meja-riset.jpg` | 960 × 720 | Detail galeri (crop dari foto `01`) | Ganti dengan foto ruang kerja/aktivitas nyata. |

## 4. Informasi Bisnis dan Kontak

- **Status:** `WAJIB DIGANTI / WAJIB DIISI`
- `assets/js/data.js` (`CONFIG.whatsappNumber`, `CONFIG.whatsappDisplay`, `CONFIG.email`, `CONFIG.instagram`, `CONFIG.linkedin`, `CONFIG.addressDemoId`, `CONFIG.addressDemoEn`, `CONFIG.mapsUrl`).
- Seluruh 8 file HTML: cari `6281200000820`, `halo@miraanindya.demo`, dan `Kemang Timur` dengan `Ctrl+F` untuk mengganti nilai fallback di footer, tombol WA mengambang, dan halaman `pages/layanan.html`.
- `pages/layanan.html`: ganti atribut `src` pada `<iframe>` Google Maps agar mengarah ke lokasi asli pemilik.

## 5. Data Khusus Kategori (Portofolio Pribadi)

- **Biodata & positioning:** `assets/js/translations.js` (`home.intro*`, `about.*`) dan `pages/tentang.html`.
- **Daftar keahlian & tools:** `assets/js/translations.js` (`skills.*`) dan `pages/keahlian.html` (ubah lebar `style="width:XX%;"` & `aria-valuenow="XX"`).
- **Layanan, ruang lingkup, estimasi durasi:** `assets/js/translations.js` (`services.*`) dan `pages/layanan.html`.
- **4 Proyek & detail studi kasus:** `assets/js/data.js` (`PROJECTS`).
- **Riwayat pengalaman kerja:** `assets/js/translations.js` (`exp.*`) dan `pages/pengalaman.html`.
- **Pendidikan, sertifikasi & pencapaian:** `assets/js/translations.js` (`edu.*`) dan `pages/pendidikan.html` (ganti seluruh klaim demo dengan data terverifikasi).

## 6. Bahasa Indonesia dan Inggris

- **Status:** `SUDAH DIKONFIGURASI` (pengalih ID/EN sisi klien pada URL yang sama).
- Bahasa default: **Bahasa Indonesia (`id`)**, disimpan di `localStorage` dengan key `mira_anindya_lang`.
- Kamus terjemahan: `assets/js/translations.js` (`var id` dan `var en`).
- Untuk mengubah bahasa default menjadi Inggris, ubah return fallback `'id'` menjadi `'en'` pada `normalizeLang()` di `assets/js/data.js` dan `getInitialLang()` di `assets/js/main.js`.
- Catatan penting: karena terjemahan diganti oleh JavaScript di URL yang sama, **jangan mengklaim** kedua versi bahasa memiliki URL terindeks terpisah di Google.

## 7. SEO On-Page & 7A. Potongan Kode HTML Asli (Semua 8 Halaman)

> **Catatan JavaScript:** Saat pengunjung mengganti bahasa di browser, `main.js` ikut memperbarui `<title>` dan `<meta name="description">` berdasarkan key `meta.<page>.title` dan `meta.<page>.desc` di `assets/js/translations.js`. Jadi **perbarui keduanya**: file HTML (untuk crawler & tampilan awal) **dan** `assets/js/translations.js` (untuk state interaktif ID/EN).


### Halaman: Home / Beranda Personal (`index.html`)

**Bagian: Title Tag — Home / Beranda Personal**  
File: `index.html`  
Cari dengan Ctrl+F: `<title>`

KODE SAAT INI:
```html
<title>Mira Anindya — Desainer Identitas Brand &amp; Produk Editorial</title>
```

KODE PENGGANTI:
```html
<title>GANTI_DENGAN_JUDUL_UNIK_HALAMAN — GANTI_NAMA_PEMILIK</title>
```

Yang diganti: hanya teks di dalam `<title>...</title>`; sinkronkan juga key `meta.*.title` di `assets/js/translations.js`.  
Pemeriksaan: buka tab browser dan *View Page Source*, pastikan judul unik tampil utuh.

**Bagian: Meta Description — Home / Beranda Personal**  
File: `index.html`  
Cari dengan Ctrl+F: `name="description"`

KODE SAAT INI:
```html
<meta name="description" content="Portofolio pribadi Mira Anindya: identitas brand, desain editorial, kemasan, dan sistem antarmuka digital berpendekatan quiet luxury di Jakarta.">
```

KODE PENGGANTI:
```html
<meta name="description" content="GANTI_DENGAN_DESKRIPSI_UNIK_HALAMAN_140_160_KARAKTER">
```

Yang diganti: hanya nilai `content`; sinkronkan juga key `meta.*.desc` di `assets/js/translations.js`.  
Pemeriksaan: cek *View Page Source* bahwa tag muncul tepat satu kali.

**Bagian: Meta Robots — Home / Beranda Personal**  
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

Yang diganti: biarkan `index, follow` agar halaman dapat diindeks; ganti ke `noindex, nofollow` hanya bila halaman bersifat privat/staging.  
Pemeriksaan: pastikan tidak ada `noindex` tertinggal saat rilis publik.

**Bagian: Canonical URL — Home / Beranda Personal**  
File: `index.html`  
Cari dengan Ctrl+F: `rel="canonical"`

KODE SAAT INI:
```html
<link rel="canonical" href="https://miraanindya.demo/">
```

KODE PENGGANTI:
```html
<link rel="canonical" href="https://GANTI_DENGAN_DOMAIN_FINAL/">
```

Yang diganti: hanya domain `miraanindya.demo` menjadi domain HTTPS final pemilik.  
Pemeriksaan: buka URL canonical dan pastikan mengembalikan status 200 tanpa redirect berulang.

**Bagian: Open Graph — Home / Beranda Personal**  
File: `index.html`  
Cari dengan Ctrl+F: `property="og:title"`

KODE SAAT INI:
```html
<meta property="og:title" content="Mira Anindya — Desainer Identitas Brand &amp; Produk Editorial">
<meta property="og:description" content="Portofolio pribadi Mira Anindya: identitas brand, desain editorial, kemasan, dan sistem antarmuka digital berpendekatan quiet luxury di Jakarta.">
<meta property="og:type" content="website">
<meta property="og:url" content="https://miraanindya.demo/">
<meta property="og:image" content="https://miraanindya.demo/assets/images/01-hero-studio.jpg">
<meta property="og:locale" content="id_ID">
<meta property="og:locale:alternate" content="en_US">
```

KODE PENGGANTI:
```html
<meta property="og:title" content="GANTI_DENGAN_JUDUL_HALAMAN">
<meta property="og:description" content="GANTI_DENGAN_DESKRIPSI_HALAMAN">
<meta property="og:type" content="website">
<meta property="og:url" content="https://GANTI_DENGAN_DOMAIN_FINAL/">
<meta property="og:image" content="https://GANTI_DENGAN_DOMAIN_FINAL/assets/images/GANTI_FOTO_PREVIEW.jpg">
<meta property="og:locale" content="id_ID">
<meta property="og:locale:alternate" content="en_US">
```

Yang diganti: `content` pada `og:title`, `og:description`, `og:url`, dan `og:image` (wajib URL absolut HTTPS).  
Pemeriksaan: uji URL di preview WhatsApp / Open Graph debugger setelah domain live.

**Bagian: Twitter/X Card — Home / Beranda Personal**  
File: `index.html`  
Cari dengan Ctrl+F: `name="twitter:card"`

KODE SAAT INI:
```html
<meta name="twitter:card" content="summary_large_image">
<meta name="twitter:title" content="Mira Anindya — Desainer Identitas Brand &amp; Produk Editorial">
<meta name="twitter:description" content="Identitas brand, publikasi editorial, kemasan, dan sistem antarmuka digital berkarakter tenang.">
<meta name="twitter:image" content="https://miraanindya.demo/assets/images/01-hero-studio.jpg">
```

KODE PENGGANTI:
```html
<meta name="twitter:card" content="summary_large_image">
<meta name="twitter:title" content="GANTI_DENGAN_JUDUL_HALAMAN">
<meta name="twitter:description" content="GANTI_DENGAN_DESKRIPSI_SINGKAT">
<meta name="twitter:image" content="https://GANTI_DENGAN_DOMAIN_FINAL/assets/images/GANTI_FOTO_PREVIEW.jpg">
```

Yang diganti: nilai `content` judul, deskripsi, dan URL absolut gambar.  
Pemeriksaan: pastikan file gambar dapat diakses publik tanpa login.

**Bagian: Favicon — Home / Beranda Personal**  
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

Yang diganti: ganti isi file `favicon.svg` sesuai logo pemilik (pertahankan path relatif).  
Pemeriksaan: cek ikon tab browser setelah hard refresh.

**Bagian: Heading H1 — Home / Beranda Personal**  
File: `index.html`  
Cari dengan Ctrl+F: `<h1`

KODE SAAT INI:
```html
<h1 class="hero-title" data-i18n-html="home.heroTitle">Mira Anindya</h1>
```

KODE PENGGANTI:
```html
<h1 class="page-title" data-i18n="KEY_TERKAIT">GANTI_DENGAN_JUDUL_UTAMA_HALAMAN</h1>
```

Yang diganti: isi teks dan padanan key di `assets/js/translations.js` (jaga tetap 1 `<h1>` per halaman dan pertahankan `class`/`data-i18n`).  
Pemeriksaan: pastikan `document.querySelectorAll('h1').length === 1` di Console.

**Bagian: Gambar & Alt Text Utama — Home / Beranda Personal**  
File: `index.html`  
Cari dengan Ctrl+F: `<img`

KODE SAAT INI:
```html
<img class="hero-media" src="assets/images/01-hero-studio.jpg" alt="Mira Anindya bekerja di meja kayu walnut studio dengan cahaya alami dan dinding plester oat" width="1376" height="768">
```

KODE PENGGANTI:
```html
<img class="hero-media" src="assets/images/01-hero-studio.jpg" alt="GANTI_DENGAN_DESKRIPSI_AKURAT_FOTO" width="1376" height="768">
```

Yang diganti: hanya nilai `alt` (pertahankan `src`, `class`, `width`, `height`, `loading`). Untuk foto yang dirender oleh JS (portofolio & galeri), ganti alt ID/EN pada `assets/js/data.js`.  
Pemeriksaan: cek tab Elements bahwa foto tampil utuh dan `alt` relevan.

**Bagian: Structured Data / JSON-LD (`Person`) — Home / Beranda Personal**  
File: `index.html`  
Cari dengan Ctrl+F: `application/ld+json`

KODE SAAT INI:
```html
<script type="application/ld+json">
  {
    "@context": "https://schema.org",
    "@type": "Person",
    "name": "Mira Anindya",
    "jobTitle": "Brand Identity & Editorial Product Designer",
    "url": "https://miraanindya.demo/",
    "image": "https://miraanindya.demo/assets/images/02-potret-mira.jpg",
    "email": "mailto:halo@miraanindya.demo",
    "address": {
      "@type": "PostalAddress",
      "addressLocality": "Jakarta Selatan",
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
    "@type": "Person",
    "name": "GANTI_NAMA_LENGKAP_PEMILIK",
    "jobTitle": "GANTI_PROFESI_UTAMA",
    "url": "https://GANTI_DENGAN_DOMAIN_FINAL/",
    "image": "https://GANTI_DENGAN_DOMAIN_FINAL/assets/images/02-potret-mira.jpg",
    "email": "mailto:GANTI_EMAIL_AKTIF",
    "address": {
      "@type": "PostalAddress",
      "addressLocality": "GANTI_KOTA",
      "addressCountry": "ID"
    }
  }
  </script>
```

Yang diganti: nama, profesi, domain final, URL foto, email, dan kota asli. Jangan menambahkan rating/penghargaan fiktif.  
Pemeriksaan: validasi dengan Google Rich Results Test atau Schema Markup Validator.

---

### Halaman: Tentang Saya (`pages/tentang.html`)

**Bagian: Title Tag — Tentang Saya**  
File: `pages/tentang.html`  
Cari dengan Ctrl+F: `<title>`

KODE SAAT INI:
```html
<title>Tentang Saya — Mira Anindya</title>
```

KODE PENGGANTI:
```html
<title>GANTI_DENGAN_JUDUL_UNIK_HALAMAN — GANTI_NAMA_PEMILIK</title>
```

Yang diganti: hanya teks di dalam `<title>...</title>`; sinkronkan juga key `meta.*.title` di `assets/js/translations.js`.  
Pemeriksaan: buka tab browser dan *View Page Source*, pastikan judul unik tampil utuh.

**Bagian: Meta Description — Tentang Saya**  
File: `pages/tentang.html`  
Cari dengan Ctrl+F: `name="description"`

KODE SAAT INI:
```html
<meta name="description" content="Biografi profesional, perjalanan karier, nilai kerja, dan fokus keahlian Mira Anindya dalam merancang merek yang tenang dan bertahan lama.">
```

KODE PENGGANTI:
```html
<meta name="description" content="GANTI_DENGAN_DESKRIPSI_UNIK_HALAMAN_140_160_KARAKTER">
```

Yang diganti: hanya nilai `content`; sinkronkan juga key `meta.*.desc` di `assets/js/translations.js`.  
Pemeriksaan: cek *View Page Source* bahwa tag muncul tepat satu kali.

**Bagian: Meta Robots — Tentang Saya**  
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

Yang diganti: biarkan `index, follow` agar halaman dapat diindeks; ganti ke `noindex, nofollow` hanya bila halaman bersifat privat/staging.  
Pemeriksaan: pastikan tidak ada `noindex` tertinggal saat rilis publik.

**Bagian: Canonical URL — Tentang Saya**  
File: `pages/tentang.html`  
Cari dengan Ctrl+F: `rel="canonical"`

KODE SAAT INI:
```html
<link rel="canonical" href="https://miraanindya.demo/pages/tentang.html">
```

KODE PENGGANTI:
```html
<link rel="canonical" href="https://GANTI_DENGAN_DOMAIN_FINAL/pages/tentang.html">
```

Yang diganti: hanya domain `miraanindya.demo` menjadi domain HTTPS final pemilik.  
Pemeriksaan: buka URL canonical dan pastikan mengembalikan status 200 tanpa redirect berulang.

**Bagian: Open Graph — Tentang Saya**  
File: `pages/tentang.html`  
Cari dengan Ctrl+F: `property="og:title"`

KODE SAAT INI:
```html
<meta property="og:title" content="Tentang Saya — Mira Anindya">
<meta property="og:description" content="Biografi profesional, perjalanan karier, nilai kerja, dan fokus keahlian Mira Anindya.">
<meta property="og:type" content="profile">
<meta property="og:url" content="https://miraanindya.demo/pages/tentang.html">
<meta property="og:image" content="https://miraanindya.demo/assets/images/02-potret-mira.jpg">
<meta property="og:locale" content="id_ID">
<meta property="og:locale:alternate" content="en_US">
```

KODE PENGGANTI:
```html
<meta property="og:title" content="GANTI_DENGAN_JUDUL_HALAMAN">
<meta property="og:description" content="GANTI_DENGAN_DESKRIPSI_HALAMAN">
<meta property="og:type" content="website">
<meta property="og:url" content="https://GANTI_DENGAN_DOMAIN_FINAL/pages/tentang.html">
<meta property="og:image" content="https://GANTI_DENGAN_DOMAIN_FINAL/assets/images/GANTI_FOTO_PREVIEW.jpg">
<meta property="og:locale" content="id_ID">
<meta property="og:locale:alternate" content="en_US">
```

Yang diganti: `content` pada `og:title`, `og:description`, `og:url`, dan `og:image` (wajib URL absolut HTTPS).  
Pemeriksaan: uji URL di preview WhatsApp / Open Graph debugger setelah domain live.

**Bagian: Twitter/X Card — Tentang Saya**  
File: `pages/tentang.html`  
Cari dengan Ctrl+F: `name="twitter:card"`

KODE SAAT INI:
```html
<meta name="twitter:card" content="summary_large_image">
<meta name="twitter:title" content="Tentang Saya — Mira Anindya">
<meta name="twitter:description" content="Biografi profesional, nilai kerja, dan fokus keahlian Mira Anindya.">
<meta name="twitter:image" content="https://miraanindya.demo/assets/images/02-potret-mira.jpg">
```

KODE PENGGANTI:
```html
<meta name="twitter:card" content="summary_large_image">
<meta name="twitter:title" content="GANTI_DENGAN_JUDUL_HALAMAN">
<meta name="twitter:description" content="GANTI_DENGAN_DESKRIPSI_SINGKAT">
<meta name="twitter:image" content="https://GANTI_DENGAN_DOMAIN_FINAL/assets/images/GANTI_FOTO_PREVIEW.jpg">
```

Yang diganti: nilai `content` judul, deskripsi, dan URL absolut gambar.  
Pemeriksaan: pastikan file gambar dapat diakses publik tanpa login.

**Bagian: Favicon — Tentang Saya**  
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

Yang diganti: ganti isi file `favicon.svg` sesuai logo pemilik (pertahankan path relatif).  
Pemeriksaan: cek ikon tab browser setelah hard refresh.

**Bagian: Heading H1 — Tentang Saya**  
File: `pages/tentang.html`  
Cari dengan Ctrl+F: `<h1`

KODE SAAT INI:
```html
<h1 class="page-title" data-i18n="about.title">Tentang Saya</h1>
```

KODE PENGGANTI:
```html
<h1 class="page-title" data-i18n="KEY_TERKAIT">GANTI_DENGAN_JUDUL_UTAMA_HALAMAN</h1>
```

Yang diganti: isi teks dan padanan key di `assets/js/translations.js` (jaga tetap 1 `<h1>` per halaman dan pertahankan `class`/`data-i18n`).  
Pemeriksaan: pastikan `document.querySelectorAll('h1').length === 1` di Console.

**Bagian: Gambar & Alt Text Utama — Tentang Saya**  
File: `pages/tentang.html`  
Cari dengan Ctrl+F: `<img`

KODE SAAT INI:
```html
<img src="../assets/images/02-potret-mira.jpg" alt="Potret editorial Mira Anindya mengenakan blazer linen hijau lumut di depan dinding oat bertekstur" width="840" height="1120">
```

KODE PENGGANTI:
```html
<img src="../assets/images/02-potret-mira.jpg" alt="GANTI_DENGAN_DESKRIPSI_AKURAT_FOTO" width="840" height="1120">
```

Yang diganti: hanya nilai `alt` (pertahankan `src`, `class`, `width`, `height`, `loading`). Untuk foto yang dirender oleh JS (portofolio & galeri), ganti alt ID/EN pada `assets/js/data.js`.  
Pemeriksaan: cek tab Elements bahwa foto tampil utuh dan `alt` relevan.

**Bagian: Breadcrumb Navigasi — Tentang Saya**  
File: `pages/tentang.html`  
Cari dengan Ctrl+F: `class="breadcrumb"`

KODE SAAT INI:
```html
<nav class="breadcrumb" aria-label="Breadcrumb">
          <a href="../index.html" data-i18n="nav.home">Beranda</a>
          <span class="breadcrumb-sep">/</span>
          <span data-i18n="nav.about">Tentang</span>
        </nav>
```

KODE PENGGANTI:
```html
<nav class="breadcrumb" aria-label="Breadcrumb">
          <a href="../index.html" data-i18n="nav.home">Beranda</a>
          <span class="breadcrumb-sep">/</span>
          <span data-i18n="nav.about">Tentang</span>
        </nav>
```

Yang diganti: ubah `href` dan label jika nama file halaman di folder `pages/` diubah.  
Pemeriksaan: klik setiap tautan breadcrumb dan pastikan tidak 404.

**Bagian: Structured Data / JSON-LD — Tentang Saya**  
**TIDAK DIGUNAKAN** pada halaman ini (schema `Person` cukup dipasang terpusat di `index.html`).

---

### Halaman: Keahlian & Kompetensi (`pages/keahlian.html`)

**Bagian: Title Tag — Keahlian & Kompetensi**  
File: `pages/keahlian.html`  
Cari dengan Ctrl+F: `<title>`

KODE SAAT INI:
```html
<title>Keahlian &amp; Kompetensi — Mira Anindya</title>
```

KODE PENGGANTI:
```html
<title>GANTI_DENGAN_JUDUL_UNIK_HALAMAN — GANTI_NAMA_PEMILIK</title>
```

Yang diganti: hanya teks di dalam `<title>...</title>`; sinkronkan juga key `meta.*.title` di `assets/js/translations.js`.  
Pemeriksaan: buka tab browser dan *View Page Source*, pastikan judul unik tampil utuh.

**Bagian: Meta Description — Keahlian & Kompetensi**  
File: `pages/keahlian.html`  
Cari dengan Ctrl+F: `name="description"`

KODE SAAT INI:
```html
<meta name="description" content="Daftar keahlian desain identitas, editorial, produk digital, perangkat kerja, dan tingkat penguasaan Mira Anindya.">
```

KODE PENGGANTI:
```html
<meta name="description" content="GANTI_DENGAN_DESKRIPSI_UNIK_HALAMAN_140_160_KARAKTER">
```

Yang diganti: hanya nilai `content`; sinkronkan juga key `meta.*.desc` di `assets/js/translations.js`.  
Pemeriksaan: cek *View Page Source* bahwa tag muncul tepat satu kali.

**Bagian: Meta Robots — Keahlian & Kompetensi**  
File: `pages/keahlian.html`  
Cari dengan Ctrl+F: `name="robots"`

KODE SAAT INI:
```html
<meta name="robots" content="index, follow">
```

KODE PENGGANTI:
```html
<meta name="robots" content="index, follow">
```

Yang diganti: biarkan `index, follow` agar halaman dapat diindeks; ganti ke `noindex, nofollow` hanya bila halaman bersifat privat/staging.  
Pemeriksaan: pastikan tidak ada `noindex` tertinggal saat rilis publik.

**Bagian: Canonical URL — Keahlian & Kompetensi**  
File: `pages/keahlian.html`  
Cari dengan Ctrl+F: `rel="canonical"`

KODE SAAT INI:
```html
<link rel="canonical" href="https://miraanindya.demo/pages/keahlian.html">
```

KODE PENGGANTI:
```html
<link rel="canonical" href="https://GANTI_DENGAN_DOMAIN_FINAL/pages/keahlian.html">
```

Yang diganti: hanya domain `miraanindya.demo` menjadi domain HTTPS final pemilik.  
Pemeriksaan: buka URL canonical dan pastikan mengembalikan status 200 tanpa redirect berulang.

**Bagian: Open Graph — Keahlian & Kompetensi**  
File: `pages/keahlian.html`  
Cari dengan Ctrl+F: `property="og:title"`

KODE SAAT INI:
```html
<meta property="og:title" content="Keahlian &amp; Kompetensi — Mira Anindya">
<meta property="og:description" content="Daftar keahlian desain identitas, editorial, produk digital, dan perangkat kerja Mira Anindya.">
<meta property="og:type" content="website">
<meta property="og:url" content="https://miraanindya.demo/pages/keahlian.html">
<meta property="og:image" content="https://miraanindya.demo/assets/images/09-detail-palet-studio.jpg">
<meta property="og:locale" content="id_ID">
<meta property="og:locale:alternate" content="en_US">
```

KODE PENGGANTI:
```html
<meta property="og:title" content="GANTI_DENGAN_JUDUL_HALAMAN">
<meta property="og:description" content="GANTI_DENGAN_DESKRIPSI_HALAMAN">
<meta property="og:type" content="website">
<meta property="og:url" content="https://GANTI_DENGAN_DOMAIN_FINAL/pages/keahlian.html">
<meta property="og:image" content="https://GANTI_DENGAN_DOMAIN_FINAL/assets/images/GANTI_FOTO_PREVIEW.jpg">
<meta property="og:locale" content="id_ID">
<meta property="og:locale:alternate" content="en_US">
```

Yang diganti: `content` pada `og:title`, `og:description`, `og:url`, dan `og:image` (wajib URL absolut HTTPS).  
Pemeriksaan: uji URL di preview WhatsApp / Open Graph debugger setelah domain live.

**Bagian: Twitter/X Card — Keahlian & Kompetensi**  
File: `pages/keahlian.html`  
Cari dengan Ctrl+F: `name="twitter:card"`

KODE SAAT INI:
```html
<meta name="twitter:card" content="summary_large_image">
<meta name="twitter:title" content="Keahlian &amp; Kompetensi — Mira Anindya">
<meta name="twitter:description" content="Kompetensi desain identitas, editorial, produk digital, dan perangkat kerja.">
<meta name="twitter:image" content="https://miraanindya.demo/assets/images/09-detail-palet-studio.jpg">
```

KODE PENGGANTI:
```html
<meta name="twitter:card" content="summary_large_image">
<meta name="twitter:title" content="GANTI_DENGAN_JUDUL_HALAMAN">
<meta name="twitter:description" content="GANTI_DENGAN_DESKRIPSI_SINGKAT">
<meta name="twitter:image" content="https://GANTI_DENGAN_DOMAIN_FINAL/assets/images/GANTI_FOTO_PREVIEW.jpg">
```

Yang diganti: nilai `content` judul, deskripsi, dan URL absolut gambar.  
Pemeriksaan: pastikan file gambar dapat diakses publik tanpa login.

**Bagian: Favicon — Keahlian & Kompetensi**  
File: `pages/keahlian.html`  
Cari dengan Ctrl+F: `rel="icon"`

KODE SAAT INI:
```html
<link rel="icon" type="image/svg+xml" href="../favicon.svg">
```

KODE PENGGANTI:
```html
<link rel="icon" type="image/svg+xml" href="../favicon.svg">
```

Yang diganti: ganti isi file `favicon.svg` sesuai logo pemilik (pertahankan path relatif).  
Pemeriksaan: cek ikon tab browser setelah hard refresh.

**Bagian: Heading H1 — Keahlian & Kompetensi**  
File: `pages/keahlian.html`  
Cari dengan Ctrl+F: `<h1`

KODE SAAT INI:
```html
<h1 class="page-title" data-i18n-html="skills.title">Keahlian &amp; Kompetensi</h1>
```

KODE PENGGANTI:
```html
<h1 class="page-title" data-i18n="KEY_TERKAIT">GANTI_DENGAN_JUDUL_UTAMA_HALAMAN</h1>
```

Yang diganti: isi teks dan padanan key di `assets/js/translations.js` (jaga tetap 1 `<h1>` per halaman dan pertahankan `class`/`data-i18n`).  
Pemeriksaan: pastikan `document.querySelectorAll('h1').length === 1` di Console.

**Bagian: Gambar & Alt Text Utama — Keahlian & Kompetensi**  
File: `pages/keahlian.html`  
Cari dengan Ctrl+F: `<img`

KODE SAAT INI:
```html
<img src="../assets/images/09-detail-palet-studio.jpg" alt="Detail dua papan moodboard material, sampel travertine, kain linen, dan vas keramik zaitun" loading="lazy" width="960" height="720">
```

KODE PENGGANTI:
```html
<img src="../assets/images/09-detail-palet-studio.jpg" alt="GANTI_DENGAN_DESKRIPSI_AKURAT_FOTO" loading="lazy" width="960" height="720">
```

Yang diganti: hanya nilai `alt` (pertahankan `src`, `class`, `width`, `height`, `loading`). Untuk foto yang dirender oleh JS (portofolio & galeri), ganti alt ID/EN pada `assets/js/data.js`.  
Pemeriksaan: cek tab Elements bahwa foto tampil utuh dan `alt` relevan.

**Bagian: Breadcrumb Navigasi — Keahlian & Kompetensi**  
File: `pages/keahlian.html`  
Cari dengan Ctrl+F: `class="breadcrumb"`

KODE SAAT INI:
```html
<nav class="breadcrumb" aria-label="Breadcrumb">
          <a href="../index.html" data-i18n="nav.home">Beranda</a>
          <span class="breadcrumb-sep">/</span>
          <span data-i18n="nav.skills">Keahlian</span>
        </nav>
```

KODE PENGGANTI:
```html
<nav class="breadcrumb" aria-label="Breadcrumb">
          <a href="../index.html" data-i18n="nav.home">Beranda</a>
          <span class="breadcrumb-sep">/</span>
          <span data-i18n="nav.skills">Keahlian</span>
        </nav>
```

Yang diganti: ubah `href` dan label jika nama file halaman di folder `pages/` diubah.  
Pemeriksaan: klik setiap tautan breadcrumb dan pastikan tidak 404.

**Bagian: Structured Data / JSON-LD — Keahlian & Kompetensi**  
**TIDAK DIGUNAKAN** pada halaman ini (schema `Person` cukup dipasang terpusat di `index.html`).

---

### Halaman: Layanan Profesional (`pages/layanan.html`)

**Bagian: Title Tag — Layanan Profesional**  
File: `pages/layanan.html`  
Cari dengan Ctrl+F: `<title>`

KODE SAAT INI:
```html
<title>Layanan Profesional — Mira Anindya</title>
```

KODE PENGGANTI:
```html
<title>GANTI_DENGAN_JUDUL_UNIK_HALAMAN — GANTI_NAMA_PEMILIK</title>
```

Yang diganti: hanya teks di dalam `<title>...</title>`; sinkronkan juga key `meta.*.title` di `assets/js/translations.js`.  
Pemeriksaan: buka tab browser dan *View Page Source*, pastikan judul unik tampil utuh.

**Bagian: Meta Description — Layanan Profesional**  
File: `pages/layanan.html`  
Cari dengan Ctrl+F: `name="description"`

KODE SAAT INI:
```html
<meta name="description" content="Layanan identitas brand, arahan seni, desain editorial, dan sistem digital untuk merek ritel, penerbit, dan studio kreatif.">
```

KODE PENGGANTI:
```html
<meta name="description" content="GANTI_DENGAN_DESKRIPSI_UNIK_HALAMAN_140_160_KARAKTER">
```

Yang diganti: hanya nilai `content`; sinkronkan juga key `meta.*.desc` di `assets/js/translations.js`.  
Pemeriksaan: cek *View Page Source* bahwa tag muncul tepat satu kali.

**Bagian: Meta Robots — Layanan Profesional**  
File: `pages/layanan.html`  
Cari dengan Ctrl+F: `name="robots"`

KODE SAAT INI:
```html
<meta name="robots" content="index, follow">
```

KODE PENGGANTI:
```html
<meta name="robots" content="index, follow">
```

Yang diganti: biarkan `index, follow` agar halaman dapat diindeks; ganti ke `noindex, nofollow` hanya bila halaman bersifat privat/staging.  
Pemeriksaan: pastikan tidak ada `noindex` tertinggal saat rilis publik.

**Bagian: Canonical URL — Layanan Profesional**  
File: `pages/layanan.html`  
Cari dengan Ctrl+F: `rel="canonical"`

KODE SAAT INI:
```html
<link rel="canonical" href="https://miraanindya.demo/pages/layanan.html">
```

KODE PENGGANTI:
```html
<link rel="canonical" href="https://GANTI_DENGAN_DOMAIN_FINAL/pages/layanan.html">
```

Yang diganti: hanya domain `miraanindya.demo` menjadi domain HTTPS final pemilik.  
Pemeriksaan: buka URL canonical dan pastikan mengembalikan status 200 tanpa redirect berulang.

**Bagian: Open Graph — Layanan Profesional**  
File: `pages/layanan.html`  
Cari dengan Ctrl+F: `property="og:title"`

KODE SAAT INI:
```html
<meta property="og:title" content="Layanan Profesional — Mira Anindya">
<meta property="og:description" content="Layanan identitas brand, kemasan, desain editorial, dan sistem digital Mira Anindya.">
<meta property="og:type" content="website">
<meta property="og:url" content="https://miraanindya.demo/pages/layanan.html">
<meta property="og:image" content="https://miraanindya.demo/assets/images/07-detail-material-kemasan.jpg">
<meta property="og:locale" content="id_ID">
<meta property="og:locale:alternate" content="en_US">
```

KODE PENGGANTI:
```html
<meta property="og:title" content="GANTI_DENGAN_JUDUL_HALAMAN">
<meta property="og:description" content="GANTI_DENGAN_DESKRIPSI_HALAMAN">
<meta property="og:type" content="website">
<meta property="og:url" content="https://GANTI_DENGAN_DOMAIN_FINAL/pages/layanan.html">
<meta property="og:image" content="https://GANTI_DENGAN_DOMAIN_FINAL/assets/images/GANTI_FOTO_PREVIEW.jpg">
<meta property="og:locale" content="id_ID">
<meta property="og:locale:alternate" content="en_US">
```

Yang diganti: `content` pada `og:title`, `og:description`, `og:url`, dan `og:image` (wajib URL absolut HTTPS).  
Pemeriksaan: uji URL di preview WhatsApp / Open Graph debugger setelah domain live.

**Bagian: Twitter/X Card — Layanan Profesional**  
File: `pages/layanan.html`  
Cari dengan Ctrl+F: `name="twitter:card"`

KODE SAAT INI:
```html
<meta name="twitter:card" content="summary_large_image">
<meta name="twitter:title" content="Layanan Profesional — Mira Anindya">
<meta name="twitter:description" content="Identitas brand, kemasan cetak, editorial, dan antarmuka web.">
<meta name="twitter:image" content="https://miraanindya.demo/assets/images/07-detail-material-kemasan.jpg">
```

KODE PENGGANTI:
```html
<meta name="twitter:card" content="summary_large_image">
<meta name="twitter:title" content="GANTI_DENGAN_JUDUL_HALAMAN">
<meta name="twitter:description" content="GANTI_DENGAN_DESKRIPSI_SINGKAT">
<meta name="twitter:image" content="https://GANTI_DENGAN_DOMAIN_FINAL/assets/images/GANTI_FOTO_PREVIEW.jpg">
```

Yang diganti: nilai `content` judul, deskripsi, dan URL absolut gambar.  
Pemeriksaan: pastikan file gambar dapat diakses publik tanpa login.

**Bagian: Favicon — Layanan Profesional**  
File: `pages/layanan.html`  
Cari dengan Ctrl+F: `rel="icon"`

KODE SAAT INI:
```html
<link rel="icon" type="image/svg+xml" href="../favicon.svg">
```

KODE PENGGANTI:
```html
<link rel="icon" type="image/svg+xml" href="../favicon.svg">
```

Yang diganti: ganti isi file `favicon.svg` sesuai logo pemilik (pertahankan path relatif).  
Pemeriksaan: cek ikon tab browser setelah hard refresh.

**Bagian: Heading H1 — Layanan Profesional**  
File: `pages/layanan.html`  
Cari dengan Ctrl+F: `<h1`

KODE SAAT INI:
```html
<h1 class="page-title" data-i18n="services.title">Layanan Profesional</h1>
```

KODE PENGGANTI:
```html
<h1 class="page-title" data-i18n="KEY_TERKAIT">GANTI_DENGAN_JUDUL_UTAMA_HALAMAN</h1>
```

Yang diganti: isi teks dan padanan key di `assets/js/translations.js` (jaga tetap 1 `<h1>` per halaman dan pertahankan `class`/`data-i18n`).  
Pemeriksaan: pastikan `document.querySelectorAll('h1').length === 1` di Console.

**Bagian: Breadcrumb Navigasi — Layanan Profesional**  
File: `pages/layanan.html`  
Cari dengan Ctrl+F: `class="breadcrumb"`

KODE SAAT INI:
```html
<nav class="breadcrumb" aria-label="Breadcrumb">
          <a href="../index.html" data-i18n="nav.home">Beranda</a>
          <span class="breadcrumb-sep">/</span>
          <span data-i18n="nav.services">Layanan</span>
        </nav>
```

KODE PENGGANTI:
```html
<nav class="breadcrumb" aria-label="Breadcrumb">
          <a href="../index.html" data-i18n="nav.home">Beranda</a>
          <span class="breadcrumb-sep">/</span>
          <span data-i18n="nav.services">Layanan</span>
        </nav>
```

Yang diganti: ubah `href` dan label jika nama file halaman di folder `pages/` diubah.  
Pemeriksaan: klik setiap tautan breadcrumb dan pastikan tidak 404.

**Bagian: Structured Data / JSON-LD — Layanan Profesional**  
**TIDAK DIGUNAKAN** pada halaman ini (schema `Person` cukup dipasang terpusat di `index.html`).

---

### Halaman: Portofolio Proyek (`pages/portofolio.html`)

**Bagian: Title Tag — Portofolio Proyek**  
File: `pages/portofolio.html`  
Cari dengan Ctrl+F: `<title>`

KODE SAAT INI:
```html
<title>Portofolio Proyek — Mira Anindya</title>
```

KODE PENGGANTI:
```html
<title>GANTI_DENGAN_JUDUL_UNIK_HALAMAN — GANTI_NAMA_PEMILIK</title>
```

Yang diganti: hanya teks di dalam `<title>...</title>`; sinkronkan juga key `meta.*.title` di `assets/js/translations.js`.  
Pemeriksaan: buka tab browser dan *View Page Source*, pastikan judul unik tampil utuh.

**Bagian: Meta Description — Portofolio Proyek**  
File: `pages/portofolio.html`  
Cari dengan Ctrl+F: `name="description"`

KODE SAAT INI:
```html
<meta name="description" content="Koleksi proyek terpilih dan arsip visual Mira Anindya meliputi identitas merek, buku monograf, kemasan, dan antarmuka web.">
```

KODE PENGGANTI:
```html
<meta name="description" content="GANTI_DENGAN_DESKRIPSI_UNIK_HALAMAN_140_160_KARAKTER">
```

Yang diganti: hanya nilai `content`; sinkronkan juga key `meta.*.desc` di `assets/js/translations.js`.  
Pemeriksaan: cek *View Page Source* bahwa tag muncul tepat satu kali.

**Bagian: Meta Robots — Portofolio Proyek**  
File: `pages/portofolio.html`  
Cari dengan Ctrl+F: `name="robots"`

KODE SAAT INI:
```html
<meta name="robots" content="index, follow">
```

KODE PENGGANTI:
```html
<meta name="robots" content="index, follow">
```

Yang diganti: biarkan `index, follow` agar halaman dapat diindeks; ganti ke `noindex, nofollow` hanya bila halaman bersifat privat/staging.  
Pemeriksaan: pastikan tidak ada `noindex` tertinggal saat rilis publik.

**Bagian: Canonical URL — Portofolio Proyek**  
File: `pages/portofolio.html`  
Cari dengan Ctrl+F: `rel="canonical"`

KODE SAAT INI:
```html
<link rel="canonical" href="https://miraanindya.demo/pages/portofolio.html">
```

KODE PENGGANTI:
```html
<link rel="canonical" href="https://GANTI_DENGAN_DOMAIN_FINAL/pages/portofolio.html">
```

Yang diganti: hanya domain `miraanindya.demo` menjadi domain HTTPS final pemilik.  
Pemeriksaan: buka URL canonical dan pastikan mengembalikan status 200 tanpa redirect berulang.

**Bagian: Open Graph — Portofolio Proyek**  
File: `pages/portofolio.html`  
Cari dengan Ctrl+F: `property="og:title"`

KODE SAAT INI:
```html
<meta property="og:title" content="Portofolio Proyek — Mira Anindya">
<meta property="og:description" content="Arsip proyek identitas merek, buku monograf, kemasan, dan antarmuka web Mira Anindya.">
<meta property="og:type" content="website">
<meta property="og:url" content="https://miraanindya.demo/pages/portofolio.html">
<meta property="og:image" content="https://miraanindya.demo/assets/images/03-proyek-identitas-botani.jpg">
<meta property="og:locale" content="id_ID">
<meta property="og:locale:alternate" content="en_US">
```

KODE PENGGANTI:
```html
<meta property="og:title" content="GANTI_DENGAN_JUDUL_HALAMAN">
<meta property="og:description" content="GANTI_DENGAN_DESKRIPSI_HALAMAN">
<meta property="og:type" content="website">
<meta property="og:url" content="https://GANTI_DENGAN_DOMAIN_FINAL/pages/portofolio.html">
<meta property="og:image" content="https://GANTI_DENGAN_DOMAIN_FINAL/assets/images/GANTI_FOTO_PREVIEW.jpg">
<meta property="og:locale" content="id_ID">
<meta property="og:locale:alternate" content="en_US">
```

Yang diganti: `content` pada `og:title`, `og:description`, `og:url`, dan `og:image` (wajib URL absolut HTTPS).  
Pemeriksaan: uji URL di preview WhatsApp / Open Graph debugger setelah domain live.

**Bagian: Twitter/X Card — Portofolio Proyek**  
File: `pages/portofolio.html`  
Cari dengan Ctrl+F: `name="twitter:card"`

KODE SAAT INI:
```html
<meta name="twitter:card" content="summary_large_image">
<meta name="twitter:title" content="Portofolio Proyek — Mira Anindya">
<meta name="twitter:description" content="Arsip karya terpilih dan galeri 10 foto dengan tampilan Lightbox.">
<meta name="twitter:image" content="https://miraanindya.demo/assets/images/03-proyek-identitas-botani.jpg">
```

KODE PENGGANTI:
```html
<meta name="twitter:card" content="summary_large_image">
<meta name="twitter:title" content="GANTI_DENGAN_JUDUL_HALAMAN">
<meta name="twitter:description" content="GANTI_DENGAN_DESKRIPSI_SINGKAT">
<meta name="twitter:image" content="https://GANTI_DENGAN_DOMAIN_FINAL/assets/images/GANTI_FOTO_PREVIEW.jpg">
```

Yang diganti: nilai `content` judul, deskripsi, dan URL absolut gambar.  
Pemeriksaan: pastikan file gambar dapat diakses publik tanpa login.

**Bagian: Favicon — Portofolio Proyek**  
File: `pages/portofolio.html`  
Cari dengan Ctrl+F: `rel="icon"`

KODE SAAT INI:
```html
<link rel="icon" type="image/svg+xml" href="../favicon.svg">
```

KODE PENGGANTI:
```html
<link rel="icon" type="image/svg+xml" href="../favicon.svg">
```

Yang diganti: ganti isi file `favicon.svg` sesuai logo pemilik (pertahankan path relatif).  
Pemeriksaan: cek ikon tab browser setelah hard refresh.

**Bagian: Heading H1 — Portofolio Proyek**  
File: `pages/portofolio.html`  
Cari dengan Ctrl+F: `<h1`

KODE SAAT INI:
```html
<h1 class="page-title" data-i18n="portfolio.title">Portofolio Proyek</h1>
```

KODE PENGGANTI:
```html
<h1 class="page-title" data-i18n="KEY_TERKAIT">GANTI_DENGAN_JUDUL_UTAMA_HALAMAN</h1>
```

Yang diganti: isi teks dan padanan key di `assets/js/translations.js` (jaga tetap 1 `<h1>` per halaman dan pertahankan `class`/`data-i18n`).  
Pemeriksaan: pastikan `document.querySelectorAll('h1').length === 1` di Console.

**Bagian: Gambar & Alt Text Utama — Portofolio Proyek**  
File: `pages/portofolio.html`  
Cari dengan Ctrl+F: `<img`

KODE SAAT INI:
```html
<img data-lightbox-img src="../assets/images/01-hero-studio.jpg" alt="Pratinjau foto arsip Mira Anindya">
```

KODE PENGGANTI:
```html
<img data-lightbox-img src="../assets/images/01-hero-studio.jpg" alt="GANTI_DENGAN_DESKRIPSI_AKURAT_FOTO">
```

Yang diganti: hanya nilai `alt` (pertahankan `src`, `class`, `width`, `height`, `loading`). Untuk foto yang dirender oleh JS (portofolio & galeri), ganti alt ID/EN pada `assets/js/data.js`.  
Pemeriksaan: cek tab Elements bahwa foto tampil utuh dan `alt` relevan.

**Bagian: Breadcrumb Navigasi — Portofolio Proyek**  
File: `pages/portofolio.html`  
Cari dengan Ctrl+F: `class="breadcrumb"`

KODE SAAT INI:
```html
<nav class="breadcrumb" aria-label="Breadcrumb">
          <a href="../index.html" data-i18n="nav.home">Beranda</a>
          <span class="breadcrumb-sep">/</span>
          <span data-i18n="nav.portfolio">Portofolio</span>
        </nav>
```

KODE PENGGANTI:
```html
<nav class="breadcrumb" aria-label="Breadcrumb">
          <a href="../index.html" data-i18n="nav.home">Beranda</a>
          <span class="breadcrumb-sep">/</span>
          <span data-i18n="nav.portfolio">Portofolio</span>
        </nav>
```

Yang diganti: ubah `href` dan label jika nama file halaman di folder `pages/` diubah.  
Pemeriksaan: klik setiap tautan breadcrumb dan pastikan tidak 404.

**Bagian: Structured Data / JSON-LD — Portofolio Proyek**  
**TIDAK DIGUNAKAN** pada halaman ini (schema `Person` cukup dipasang terpusat di `index.html`).

---

### Halaman: Detail Studi Kasus (`pages/studi-kasus.html`)

**Bagian: Title Tag — Detail Studi Kasus**  
File: `pages/studi-kasus.html`  
Cari dengan Ctrl+F: `<title>`

KODE SAAT INI:
```html
<title>Detail Studi Kasus — Mira Anindya</title>
```

KODE PENGGANTI:
```html
<title>GANTI_DENGAN_JUDUL_UNIK_HALAMAN — GANTI_NAMA_PEMILIK</title>
```

Yang diganti: hanya teks di dalam `<title>...</title>`; sinkronkan juga key `meta.*.title` di `assets/js/translations.js`.  
Pemeriksaan: buka tab browser dan *View Page Source*, pastikan judul unik tampil utuh.

**Bagian: Meta Description — Detail Studi Kasus**  
File: `pages/studi-kasus.html`  
Cari dengan Ctrl+F: `name="description"`

KODE SAAT INI:
```html
<meta name="description" content="Uraian lengkap latar belakang, tantangan, pendekatan, proses kerja, kontribusi, dan hasil proyek terpilih Mira Anindya.">
```

KODE PENGGANTI:
```html
<meta name="description" content="GANTI_DENGAN_DESKRIPSI_UNIK_HALAMAN_140_160_KARAKTER">
```

Yang diganti: hanya nilai `content`; sinkronkan juga key `meta.*.desc` di `assets/js/translations.js`.  
Pemeriksaan: cek *View Page Source* bahwa tag muncul tepat satu kali.

**Bagian: Meta Robots — Detail Studi Kasus**  
File: `pages/studi-kasus.html`  
Cari dengan Ctrl+F: `name="robots"`

KODE SAAT INI:
```html
<meta name="robots" content="index, follow">
```

KODE PENGGANTI:
```html
<meta name="robots" content="index, follow">
```

Yang diganti: biarkan `index, follow` agar halaman dapat diindeks; ganti ke `noindex, nofollow` hanya bila halaman bersifat privat/staging.  
Pemeriksaan: pastikan tidak ada `noindex` tertinggal saat rilis publik.

**Bagian: Canonical URL — Detail Studi Kasus**  
File: `pages/studi-kasus.html`  
Cari dengan Ctrl+F: `rel="canonical"`

KODE SAAT INI:
```html
<link rel="canonical" href="https://miraanindya.demo/pages/studi-kasus.html">
```

KODE PENGGANTI:
```html
<link rel="canonical" href="https://GANTI_DENGAN_DOMAIN_FINAL/pages/studi-kasus.html">
```

Yang diganti: hanya domain `miraanindya.demo` menjadi domain HTTPS final pemilik.  
Pemeriksaan: buka URL canonical dan pastikan mengembalikan status 200 tanpa redirect berulang.

**Bagian: Open Graph — Detail Studi Kasus**  
File: `pages/studi-kasus.html`  
Cari dengan Ctrl+F: `property="og:title"`

KODE SAAT INI:
```html
<meta property="og:title" content="Detail Studi Kasus — Mira Anindya">
<meta property="og:description" content="Latar belakang, tantangan, pendekatan, proses kerja, dan hasil proyek terpilih Mira Anindya.">
<meta property="og:type" content="article">
<meta property="og:url" content="https://miraanindya.demo/pages/studi-kasus.html">
<meta property="og:image" content="https://miraanindya.demo/assets/images/04-proyek-monograf-editorial.jpg">
<meta property="og:locale" content="id_ID">
<meta property="og:locale:alternate" content="en_US">
```

KODE PENGGANTI:
```html
<meta property="og:title" content="GANTI_DENGAN_JUDUL_HALAMAN">
<meta property="og:description" content="GANTI_DENGAN_DESKRIPSI_HALAMAN">
<meta property="og:type" content="website">
<meta property="og:url" content="https://GANTI_DENGAN_DOMAIN_FINAL/pages/studi-kasus.html">
<meta property="og:image" content="https://GANTI_DENGAN_DOMAIN_FINAL/assets/images/GANTI_FOTO_PREVIEW.jpg">
<meta property="og:locale" content="id_ID">
<meta property="og:locale:alternate" content="en_US">
```

Yang diganti: `content` pada `og:title`, `og:description`, `og:url`, dan `og:image` (wajib URL absolut HTTPS).  
Pemeriksaan: uji URL di preview WhatsApp / Open Graph debugger setelah domain live.

**Bagian: Twitter/X Card — Detail Studi Kasus**  
File: `pages/studi-kasus.html`  
Cari dengan Ctrl+F: `name="twitter:card"`

KODE SAAT INI:
```html
<meta name="twitter:card" content="summary_large_image">
<meta name="twitter:title" content="Detail Studi Kasus — Mira Anindya">
<meta name="twitter:description" content="Bedah proses desain identitas, editorial, dan sistem digital Mira Anindya.">
<meta name="twitter:image" content="https://miraanindya.demo/assets/images/04-proyek-monograf-editorial.jpg">
```

KODE PENGGANTI:
```html
<meta name="twitter:card" content="summary_large_image">
<meta name="twitter:title" content="GANTI_DENGAN_JUDUL_HALAMAN">
<meta name="twitter:description" content="GANTI_DENGAN_DESKRIPSI_SINGKAT">
<meta name="twitter:image" content="https://GANTI_DENGAN_DOMAIN_FINAL/assets/images/GANTI_FOTO_PREVIEW.jpg">
```

Yang diganti: nilai `content` judul, deskripsi, dan URL absolut gambar.  
Pemeriksaan: pastikan file gambar dapat diakses publik tanpa login.

**Bagian: Favicon — Detail Studi Kasus**  
File: `pages/studi-kasus.html`  
Cari dengan Ctrl+F: `rel="icon"`

KODE SAAT INI:
```html
<link rel="icon" type="image/svg+xml" href="../favicon.svg">
```

KODE PENGGANTI:
```html
<link rel="icon" type="image/svg+xml" href="../favicon.svg">
```

Yang diganti: ganti isi file `favicon.svg` sesuai logo pemilik (pertahankan path relatif).  
Pemeriksaan: cek ikon tab browser setelah hard refresh.

**Bagian: Heading H1 — Detail Studi Kasus**  
File: `pages/studi-kasus.html`  
Cari dengan Ctrl+F: `<h1`

KODE SAAT INI:
```html
<h1 class="page-title" data-case-title data-i18n="case.titleFallback">Detail Studi Kasus</h1>
```

KODE PENGGANTI:
```html
<h1 class="page-title" data-i18n="KEY_TERKAIT">GANTI_DENGAN_JUDUL_UTAMA_HALAMAN</h1>
```

Yang diganti: isi teks dan padanan key di `assets/js/translations.js` (jaga tetap 1 `<h1>` per halaman dan pertahankan `class`/`data-i18n`).  
Pemeriksaan: pastikan `document.querySelectorAll('h1').length === 1` di Console.

**Bagian: Breadcrumb Navigasi — Detail Studi Kasus**  
File: `pages/studi-kasus.html`  
Cari dengan Ctrl+F: `class="breadcrumb"`

KODE SAAT INI:
```html
<nav class="breadcrumb" aria-label="Breadcrumb">
          <a href="../index.html" data-i18n="nav.home">Beranda</a>
          <span class="breadcrumb-sep">/</span>
          <a href="portofolio.html" data-i18n="nav.portfolio">Portofolio</a>
          <span class="breadcrumb-sep">/</span>
          <span data-case-crumb>Rumah Tumbuhan</span>
        </nav>
```

KODE PENGGANTI:
```html
<nav class="breadcrumb" aria-label="Breadcrumb">
          <a href="../index.html" data-i18n="nav.home">Beranda</a>
          <span class="breadcrumb-sep">/</span>
          <a href="portofolio.html" data-i18n="nav.portfolio">Portofolio</a>
          <span class="breadcrumb-sep">/</span>
          <span data-case-crumb>Rumah Tumbuhan</span>
        </nav>
```

Yang diganti: ubah `href` dan label jika nama file halaman di folder `pages/` diubah.  
Pemeriksaan: klik setiap tautan breadcrumb dan pastikan tidak 404.

**Bagian: Structured Data / JSON-LD — Detail Studi Kasus**  
**TIDAK DIGUNAKAN** pada halaman ini (schema `Person` cukup dipasang terpusat di `index.html`).

---

### Halaman: Pengalaman Kerja (`pages/pengalaman.html`)

**Bagian: Title Tag — Pengalaman Kerja**  
File: `pages/pengalaman.html`  
Cari dengan Ctrl+F: `<title>`

KODE SAAT INI:
```html
<title>Pengalaman Kerja — Mira Anindya</title>
```

KODE PENGGANTI:
```html
<title>GANTI_DENGAN_JUDUL_UNIK_HALAMAN — GANTI_NAMA_PEMILIK</title>
```

Yang diganti: hanya teks di dalam `<title>...</title>`; sinkronkan juga key `meta.*.title` di `assets/js/translations.js`.  
Pemeriksaan: buka tab browser dan *View Page Source*, pastikan judul unik tampil utuh.

**Bagian: Meta Description — Pengalaman Kerja**  
File: `pages/pengalaman.html`  
Cari dengan Ctrl+F: `name="description"`

KODE SAAT INI:
```html
<meta name="description" content="Riwayat pengalaman profesional, jabatan, tanggung jawab utama, dan periode berkarya Mira Anindya di studio dan praktik independen.">
```

KODE PENGGANTI:
```html
<meta name="description" content="GANTI_DENGAN_DESKRIPSI_UNIK_HALAMAN_140_160_KARAKTER">
```

Yang diganti: hanya nilai `content`; sinkronkan juga key `meta.*.desc` di `assets/js/translations.js`.  
Pemeriksaan: cek *View Page Source* bahwa tag muncul tepat satu kali.

**Bagian: Meta Robots — Pengalaman Kerja**  
File: `pages/pengalaman.html`  
Cari dengan Ctrl+F: `name="robots"`

KODE SAAT INI:
```html
<meta name="robots" content="index, follow">
```

KODE PENGGANTI:
```html
<meta name="robots" content="index, follow">
```

Yang diganti: biarkan `index, follow` agar halaman dapat diindeks; ganti ke `noindex, nofollow` hanya bila halaman bersifat privat/staging.  
Pemeriksaan: pastikan tidak ada `noindex` tertinggal saat rilis publik.

**Bagian: Canonical URL — Pengalaman Kerja**  
File: `pages/pengalaman.html`  
Cari dengan Ctrl+F: `rel="canonical"`

KODE SAAT INI:
```html
<link rel="canonical" href="https://miraanindya.demo/pages/pengalaman.html">
```

KODE PENGGANTI:
```html
<link rel="canonical" href="https://GANTI_DENGAN_DOMAIN_FINAL/pages/pengalaman.html">
```

Yang diganti: hanya domain `miraanindya.demo` menjadi domain HTTPS final pemilik.  
Pemeriksaan: buka URL canonical dan pastikan mengembalikan status 200 tanpa redirect berulang.

**Bagian: Open Graph — Pengalaman Kerja**  
File: `pages/pengalaman.html`  
Cari dengan Ctrl+F: `property="og:title"`

KODE SAAT INI:
```html
<meta property="og:title" content="Pengalaman Kerja — Mira Anindya">
<meta property="og:description" content="Riwayat pengalaman profesional, jabatan, tanggung jawab, dan periode berkarya Mira Anindya.">
<meta property="og:type" content="profile">
<meta property="og:url" content="https://miraanindya.demo/pages/pengalaman.html">
<meta property="og:image" content="https://miraanindya.demo/assets/images/06-ruang-studio.jpg">
<meta property="og:locale" content="id_ID">
<meta property="og:locale:alternate" content="en_US">
```

KODE PENGGANTI:
```html
<meta property="og:title" content="GANTI_DENGAN_JUDUL_HALAMAN">
<meta property="og:description" content="GANTI_DENGAN_DESKRIPSI_HALAMAN">
<meta property="og:type" content="website">
<meta property="og:url" content="https://GANTI_DENGAN_DOMAIN_FINAL/pages/pengalaman.html">
<meta property="og:image" content="https://GANTI_DENGAN_DOMAIN_FINAL/assets/images/GANTI_FOTO_PREVIEW.jpg">
<meta property="og:locale" content="id_ID">
<meta property="og:locale:alternate" content="en_US">
```

Yang diganti: `content` pada `og:title`, `og:description`, `og:url`, dan `og:image` (wajib URL absolut HTTPS).  
Pemeriksaan: uji URL di preview WhatsApp / Open Graph debugger setelah domain live.

**Bagian: Twitter/X Card — Pengalaman Kerja**  
File: `pages/pengalaman.html`  
Cari dengan Ctrl+F: `name="twitter:card"`

KODE SAAT INI:
```html
<meta name="twitter:card" content="summary_large_image">
<meta name="twitter:title" content="Pengalaman Kerja — Mira Anindya">
<meta name="twitter:description" content="Rekam jejak karier dan peran kreatif Mira Anindya.">
<meta name="twitter:image" content="https://miraanindya.demo/assets/images/06-ruang-studio.jpg">
```

KODE PENGGANTI:
```html
<meta name="twitter:card" content="summary_large_image">
<meta name="twitter:title" content="GANTI_DENGAN_JUDUL_HALAMAN">
<meta name="twitter:description" content="GANTI_DENGAN_DESKRIPSI_SINGKAT">
<meta name="twitter:image" content="https://GANTI_DENGAN_DOMAIN_FINAL/assets/images/GANTI_FOTO_PREVIEW.jpg">
```

Yang diganti: nilai `content` judul, deskripsi, dan URL absolut gambar.  
Pemeriksaan: pastikan file gambar dapat diakses publik tanpa login.

**Bagian: Favicon — Pengalaman Kerja**  
File: `pages/pengalaman.html`  
Cari dengan Ctrl+F: `rel="icon"`

KODE SAAT INI:
```html
<link rel="icon" type="image/svg+xml" href="../favicon.svg">
```

KODE PENGGANTI:
```html
<link rel="icon" type="image/svg+xml" href="../favicon.svg">
```

Yang diganti: ganti isi file `favicon.svg` sesuai logo pemilik (pertahankan path relatif).  
Pemeriksaan: cek ikon tab browser setelah hard refresh.

**Bagian: Heading H1 — Pengalaman Kerja**  
File: `pages/pengalaman.html`  
Cari dengan Ctrl+F: `<h1`

KODE SAAT INI:
```html
<h1 class="page-title" data-i18n="exp.title">Pengalaman Kerja</h1>
```

KODE PENGGANTI:
```html
<h1 class="page-title" data-i18n="KEY_TERKAIT">GANTI_DENGAN_JUDUL_UTAMA_HALAMAN</h1>
```

Yang diganti: isi teks dan padanan key di `assets/js/translations.js` (jaga tetap 1 `<h1>` per halaman dan pertahankan `class`/`data-i18n`).  
Pemeriksaan: pastikan `document.querySelectorAll('h1').length === 1` di Console.

**Bagian: Breadcrumb Navigasi — Pengalaman Kerja**  
File: `pages/pengalaman.html`  
Cari dengan Ctrl+F: `class="breadcrumb"`

KODE SAAT INI:
```html
<nav class="breadcrumb" aria-label="Breadcrumb">
          <a href="../index.html" data-i18n="nav.home">Beranda</a>
          <span class="breadcrumb-sep">/</span>
          <span data-i18n="nav.experience">Pengalaman</span>
        </nav>
```

KODE PENGGANTI:
```html
<nav class="breadcrumb" aria-label="Breadcrumb">
          <a href="../index.html" data-i18n="nav.home">Beranda</a>
          <span class="breadcrumb-sep">/</span>
          <span data-i18n="nav.experience">Pengalaman</span>
        </nav>
```

Yang diganti: ubah `href` dan label jika nama file halaman di folder `pages/` diubah.  
Pemeriksaan: klik setiap tautan breadcrumb dan pastikan tidak 404.

**Bagian: Structured Data / JSON-LD — Pengalaman Kerja**  
**TIDAK DIGUNAKAN** pada halaman ini (schema `Person` cukup dipasang terpusat di `index.html`).

---

### Halaman: Pendidikan & Sertifikasi (`pages/pendidikan.html`)

**Bagian: Title Tag — Pendidikan & Sertifikasi**  
File: `pages/pendidikan.html`  
Cari dengan Ctrl+F: `<title>`

KODE SAAT INI:
```html
<title>Pendidikan &amp; Sertifikasi — Mira Anindya</title>
```

KODE PENGGANTI:
```html
<title>GANTI_DENGAN_JUDUL_UNIK_HALAMAN — GANTI_NAMA_PEMILIK</title>
```

Yang diganti: hanya teks di dalam `<title>...</title>`; sinkronkan juga key `meta.*.title` di `assets/js/translations.js`.  
Pemeriksaan: buka tab browser dan *View Page Source*, pastikan judul unik tampil utuh.

**Bagian: Meta Description — Pendidikan & Sertifikasi**  
File: `pages/pendidikan.html`  
Cari dengan Ctrl+F: `name="description"`

KODE SAAT INI:
```html
<meta name="description" content="Latar pendidikan desain, pelatihan profesional, sertifikasi demo, dan pencapaian pilihan Mira Anindya.">
```

KODE PENGGANTI:
```html
<meta name="description" content="GANTI_DENGAN_DESKRIPSI_UNIK_HALAMAN_140_160_KARAKTER">
```

Yang diganti: hanya nilai `content`; sinkronkan juga key `meta.*.desc` di `assets/js/translations.js`.  
Pemeriksaan: cek *View Page Source* bahwa tag muncul tepat satu kali.

**Bagian: Meta Robots — Pendidikan & Sertifikasi**  
File: `pages/pendidikan.html`  
Cari dengan Ctrl+F: `name="robots"`

KODE SAAT INI:
```html
<meta name="robots" content="index, follow">
```

KODE PENGGANTI:
```html
<meta name="robots" content="index, follow">
```

Yang diganti: biarkan `index, follow` agar halaman dapat diindeks; ganti ke `noindex, nofollow` hanya bila halaman bersifat privat/staging.  
Pemeriksaan: pastikan tidak ada `noindex` tertinggal saat rilis publik.

**Bagian: Canonical URL — Pendidikan & Sertifikasi**  
File: `pages/pendidikan.html`  
Cari dengan Ctrl+F: `rel="canonical"`

KODE SAAT INI:
```html
<link rel="canonical" href="https://miraanindya.demo/pages/pendidikan.html">
```

KODE PENGGANTI:
```html
<link rel="canonical" href="https://GANTI_DENGAN_DOMAIN_FINAL/pages/pendidikan.html">
```

Yang diganti: hanya domain `miraanindya.demo` menjadi domain HTTPS final pemilik.  
Pemeriksaan: buka URL canonical dan pastikan mengembalikan status 200 tanpa redirect berulang.

**Bagian: Open Graph — Pendidikan & Sertifikasi**  
File: `pages/pendidikan.html`  
Cari dengan Ctrl+F: `property="og:title"`

KODE SAAT INI:
```html
<meta property="og:title" content="Pendidikan &amp; Sertifikasi — Mira Anindya">
<meta property="og:description" content="Latar pendidikan desain, pelatihan, sertifikasi, dan pencapaian pilihan Mira Anindya (data demo).">
<meta property="og:type" content="profile">
<meta property="og:url" content="https://miraanindya.demo/pages/pendidikan.html">
<meta property="og:image" content="https://miraanindya.demo/assets/images/08-detail-editorial-kertas.jpg">
<meta property="og:locale" content="id_ID">
<meta property="og:locale:alternate" content="en_US">
```

KODE PENGGANTI:
```html
<meta property="og:title" content="GANTI_DENGAN_JUDUL_HALAMAN">
<meta property="og:description" content="GANTI_DENGAN_DESKRIPSI_HALAMAN">
<meta property="og:type" content="website">
<meta property="og:url" content="https://GANTI_DENGAN_DOMAIN_FINAL/pages/pendidikan.html">
<meta property="og:image" content="https://GANTI_DENGAN_DOMAIN_FINAL/assets/images/GANTI_FOTO_PREVIEW.jpg">
<meta property="og:locale" content="id_ID">
<meta property="og:locale:alternate" content="en_US">
```

Yang diganti: `content` pada `og:title`, `og:description`, `og:url`, dan `og:image` (wajib URL absolut HTTPS).  
Pemeriksaan: uji URL di preview WhatsApp / Open Graph debugger setelah domain live.

**Bagian: Twitter/X Card — Pendidikan & Sertifikasi**  
File: `pages/pendidikan.html`  
Cari dengan Ctrl+F: `name="twitter:card"`

KODE SAAT INI:
```html
<meta name="twitter:card" content="summary_large_image">
<meta name="twitter:title" content="Pendidikan &amp; Sertifikasi — Mira Anindya">
<meta name="twitter:description" content="Latar akademik, pelatihan intensif, dan catatan karya pilihan.">
<meta name="twitter:image" content="https://miraanindya.demo/assets/images/08-detail-editorial-kertas.jpg">
```

KODE PENGGANTI:
```html
<meta name="twitter:card" content="summary_large_image">
<meta name="twitter:title" content="GANTI_DENGAN_JUDUL_HALAMAN">
<meta name="twitter:description" content="GANTI_DENGAN_DESKRIPSI_SINGKAT">
<meta name="twitter:image" content="https://GANTI_DENGAN_DOMAIN_FINAL/assets/images/GANTI_FOTO_PREVIEW.jpg">
```

Yang diganti: nilai `content` judul, deskripsi, dan URL absolut gambar.  
Pemeriksaan: pastikan file gambar dapat diakses publik tanpa login.

**Bagian: Favicon — Pendidikan & Sertifikasi**  
File: `pages/pendidikan.html`  
Cari dengan Ctrl+F: `rel="icon"`

KODE SAAT INI:
```html
<link rel="icon" type="image/svg+xml" href="../favicon.svg">
```

KODE PENGGANTI:
```html
<link rel="icon" type="image/svg+xml" href="../favicon.svg">
```

Yang diganti: ganti isi file `favicon.svg` sesuai logo pemilik (pertahankan path relatif).  
Pemeriksaan: cek ikon tab browser setelah hard refresh.

**Bagian: Heading H1 — Pendidikan & Sertifikasi**  
File: `pages/pendidikan.html`  
Cari dengan Ctrl+F: `<h1`

KODE SAAT INI:
```html
<h1 class="page-title" data-i18n-html="edu.title">Pendidikan &amp; Sertifikasi</h1>
```

KODE PENGGANTI:
```html
<h1 class="page-title" data-i18n="KEY_TERKAIT">GANTI_DENGAN_JUDUL_UTAMA_HALAMAN</h1>
```

Yang diganti: isi teks dan padanan key di `assets/js/translations.js` (jaga tetap 1 `<h1>` per halaman dan pertahankan `class`/`data-i18n`).  
Pemeriksaan: pastikan `document.querySelectorAll('h1').length === 1` di Console.

**Bagian: Gambar & Alt Text Utama — Pendidikan & Sertifikasi**  
File: `pages/pendidikan.html`  
Cari dengan Ctrl+F: `<img`

KODE SAAT INI:
```html
<img src="../assets/images/08-detail-editorial-kertas.jpg" alt="Detail halaman cetak editorial dengan kertas krem tebal, penggaris perunggu, dan cangkir keramik" width="960" height="720">
```

KODE PENGGANTI:
```html
<img src="../assets/images/08-detail-editorial-kertas.jpg" alt="GANTI_DENGAN_DESKRIPSI_AKURAT_FOTO" width="960" height="720">
```

Yang diganti: hanya nilai `alt` (pertahankan `src`, `class`, `width`, `height`, `loading`). Untuk foto yang dirender oleh JS (portofolio & galeri), ganti alt ID/EN pada `assets/js/data.js`.  
Pemeriksaan: cek tab Elements bahwa foto tampil utuh dan `alt` relevan.

**Bagian: Breadcrumb Navigasi — Pendidikan & Sertifikasi**  
File: `pages/pendidikan.html`  
Cari dengan Ctrl+F: `class="breadcrumb"`

KODE SAAT INI:
```html
<nav class="breadcrumb" aria-label="Breadcrumb">
          <a href="../index.html" data-i18n="nav.home">Beranda</a>
          <span class="breadcrumb-sep">/</span>
          <a href="pengalaman.html" data-i18n="nav.experience">Pengalaman</a>
          <span class="breadcrumb-sep">/</span>
          <span data-i18n="nav.education">Pendidikan</span>
        </nav>
```

KODE PENGGANTI:
```html
<nav class="breadcrumb" aria-label="Breadcrumb">
          <a href="../index.html" data-i18n="nav.home">Beranda</a>
          <span class="breadcrumb-sep">/</span>
          <a href="pengalaman.html" data-i18n="nav.experience">Pengalaman</a>
          <span class="breadcrumb-sep">/</span>
          <span data-i18n="nav.education">Pendidikan</span>
        </nav>
```

Yang diganti: ubah `href` dan label jika nama file halaman di folder `pages/` diubah.  
Pemeriksaan: klik setiap tautan breadcrumb dan pastikan tidak 404.

**Bagian: Structured Data / JSON-LD — Pendidikan & Sertifikasi**  
**TIDAK DIGUNAKAN** pada halaman ini (schema `Person` cukup dipasang terpusat di `index.html`).

---

## 8. Technical SEO (`sitemap.xml` & `robots.txt`)

- **File `sitemap.xml`:** ganti seluruh `https://miraanindya.demo` dengan domain HTTPS final Anda.
- **File `robots.txt`:** ganti URL `Sitemap:` menjadi `https://GANTI_DENGAN_DOMAIN_FINAL/sitemap.xml`.
- **Google Search Console:** `MEMBUTUHKAN AKUN, AKSES, DATA, ATAU LAYANAN PIHAK KETIGA` — verifikasi domain setelah publikasi, kirim `sitemap.xml`, dan pantau error pengindeksan. Tidak ada janji peringkat pencarian.

## 9. Analytics dan Tracking

- **Status:** `TIDAK DIGUNAKAN / TIDAK TERMASUK DALAM WEBSITE INI` (belum ada ID GA4, GTM, atau Meta Pixel yang dipasang).

## 10. Fitur, Formulir, dan Integrasi

- Formulir di `pages/layanan.html#kontak` berstatus **BELUM AKTIF (simulasi front-end)**: memvalidasi input dan membuat draf pesan WhatsApp, tidak menyimpan data ke server.
- Lihat `KONFIGURASI_DAN_INTEGRASI.md` untuk panduan menghubungkan Formspree/Web3Forms bila diperlukan.

## 11. Keamanan, Privasi, dan Legal

- Jangan menaruh password, secret key, atau token API privat di file HTML/JS statis.
- Aktifkan HTTPS/SSL di penyedia hosting sebelum menerima pesan klien.
- Jika menambahkan kebijakan privasi/ketentuan, perlakukan sebagai draf yang wajib diperiksa pemilik bisnis.

## 12. Performa dan Aksesibilitas

- Seluruh 10 gambar lokal sudah teroptimasi progressive JPEG (`width`/`height` terpasang, `loading="lazy"` di bawah lipatan).
- Kontras warna oat/espresso/moss sudah dirancang tinggi, navigasi keyboard didukung penuh (termasuk `Esc` & panah pada Lightbox), serta menghormati `prefers-reduced-motion`.

## 13. Domain, Hosting, dan Publikasi

- Unggah isi folder `Mira_Anindya_WEBSITE/` ke root direktori hosting publik (`public_html/`, Netlify, Vercel, atau Cloudflare Pages).
- Perbarui seluruh `miraanindya.demo` dengan domain final setelah DNS aktif.

## 14. Pemeriksaan dan Serah Terima

- Uji 8 halaman pada desktop (`1440px`), tablet (`1024px`), dan HP (`390px`).
- Pastikan tidak ada teks demo tertinggal, console error, gambar pecah, atau link 404.
- Lakukan checklist lengkap pada `CHECKLIST_SEBELUM_PUBLIKASI.md`.
