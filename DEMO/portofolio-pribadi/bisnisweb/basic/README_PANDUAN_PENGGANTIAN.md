# Panduan Penggantian Konten & SEO — Alif Mahendra (D046)

Panduan ini mengikuti struktur aktual folder `ALIF_MAHENDRA_WEBSITE/`. Setiap item penggantian SEO memuat lokasi file, kata kunci `Ctrl+F`, potongan kode asli (**verbatim**), posisi pemasangan, kode pengganti lengkap, aturan edit, dan langkah pemeriksaan.

---

## Ringkasan Status Penggantian
| Bagian | Status | File Aktual |
| --- | --- | --- |
| Identitas, kontak, dan tautan sosial demo | **WAJIB DIGANTI** | `assets/js/translations.js` + footer 6 halaman HTML |
| 4 studi kasus & biografi demo | **WAJIB DIGANTI** | `assets/js/translations.js` (`window.ALIF_PROJECTS`, `ALIF_I18N`) |
| 8 foto JPG portofolio | **WAJIB DIGANTI** | `assets/images/01-*.jpg` s/d `08-*.jpg` (tetap tepat 8 foto) |
| Metadata SEO & domain `GANTI_DENGAN_DOMAIN_FINAL.com` | **WAJIB DIGANTI** | 6 file HTML, `sitemap.xml`, `robots.txt`, `translations.js` |
| Peta lokasi studio demo | **WAJIB DIGANTI** | `index.html` (`<iframe class="map-frame">`) |
| Sistem bahasa ID/EN (client-side) | **SUDAH DIKONFIGURASI** | `assets/js/main.js`, `assets/js/translations.js` |
| Formulir pengiriman ke server/email otomatis | **BUTUH PIHAK KETIGA** | Saat ini frontend-only (membuat ringkasan + tautan WhatsApp) |
| Database / CMS / Login / Analytics | **TIDAK DIGUNAKAN** | Tidak termasuk dalam paket *Business Web Basic* |

---

## 1. Penggantian 8 Foto (Batas Konservatif Resmi Paket)
Folder: `assets/images/` — ganti isi file dengan mempertahankan nama file yang sama persis:

| Nama File | Fungsi Utama | Dimensi Demo |
| --- | --- | --- |
| `01-potret-alif-mahendra.jpg` | Potret arch di hero Beranda & `og:image` Beranda | `900×1200` (3:4) |
| `02-meja-blueprint-kerja.jpg` | Foto proses Beranda, `og:image` Keahlian, gambar detail studi kasus | `1280×720` (16:9) |
| `03-proyek-sistem-digital.jpg` | Proyek PRJ—01 & `og:image` Portofolio | `1120×840` (4:3) |
| `04-proyek-identitas-cetak.jpg` | Proyek PRJ—02 & `og:image` Studi Kasus | `1120×840` (4:3) |
| `05-ruang-studio-jakarta.jpg` | Foto studio halaman Tentang, proyek PRJ—03, `og:image` Tentang | `1280×720` (16:9) |
| `06-kolaborasi-kurasi-material.jpg` | Foto proses Tentang, detail PRJ—03, `og:image` Layanan | `1120×840` (4:3) |
| `07-detail-sketsa-eucalyptus.jpg` | Kartu detail Keahlian & proyek PRJ—04 | `720×620` |
| `08-detail-kartu-emboss-emas.jpg` | Kartu detail Keahlian & detail PRJ—02 | `720×560` |

---

## 2. Penggantian Identitas, Kontak, dan Data Portofolio
Buka `assets/js/translations.js`:
1. Cari `window.ALIF_CONFIG` → ganti `brand`, `whatsappNumber` (tanpa `+`), `phoneDisplay`, `email`, `linkedinUrl`, `instagramUrl`, `dribbbleUrl`, `mapsUrl`.
2. Cari `window.ALIF_PROJECTS` → ganti nama proyek, klien, peran, ringkasan, latar belakang, tantangan, pendekatan, langkah proses, dan hasil (keduanya versi `id` dan `en`).
3. Cari `window.ALIF_I18N` → ganti teks biografi, riwayat kerja, keterampilan, layanan, dan FAQ pada blok `id` serta `en`.
4. Lakukan *Find & Replace* di seluruh 6 file HTML untuk teks *fallback* statis:
   - `Jl. Kemang Selatan VIII No. 14, Jakarta Selatan 12730`
   - `+62 812-3456-7890` / `6281234567890`
   - `halo@alifmahendra.id`
   - `alifmahendra-demo` / `@alifmahendra.demo`

---

## 3. Panduan SEO HTML Verbatim per Halaman

### 3.1. `index.html` — Title, Meta Description, Robots, Canonical, Open Graph & Twitter
File aktual: `index.html` (root folder `ALIF_MAHENDRA_WEBSITE/`)  
Cari dengan `Ctrl+F`: `<title>Alif Mahendra`  
Posisi: di dalam `<head>...</head>`, baris 6–21.

**KODE SAAT INI:**
```html
  <title>Alif Mahendra — Product Designer &amp; Creative Technologist</title>
  <meta name="description" content="Portofolio pribadi Alif Mahendra (demo D046): desain produk digital, identitas visual, dan website statis berpresisi tinggi di Jakarta.">
  <meta name="robots" content="index, follow">
  <link rel="canonical" href="https://GANTI_DENGAN_DOMAIN_FINAL.com/index.html">
  <link rel="icon" type="image/svg+xml" href="favicon.svg">
  <meta property="og:type" content="website">
  <meta property="og:title" content="Alif Mahendra — Product Designer &amp; Creative Technologist">
  <meta property="og:description" content="Desain produk digital, identitas visual, dan website statis berpresisi tinggi di Jakarta.">
  <meta property="og:url" content="https://GANTI_DENGAN_DOMAIN_FINAL.com/index.html">
  <meta property="og:image" content="https://GANTI_DENGAN_DOMAIN_FINAL.com/assets/images/01-potret-alif-mahendra.jpg">
  <meta property="og:locale" content="id_ID">
  <meta property="og:locale:alternate" content="en_US">
  <meta name="twitter:card" content="summary_large_image">
  <meta name="twitter:title" content="Alif Mahendra — Product Designer &amp; Creative Technologist">
  <meta name="twitter:description" content="Portofolio produk digital, identitas visual, dan website statis Alif Mahendra.">
  <meta name="twitter:image" content="https://GANTI_DENGAN_DOMAIN_FINAL.com/assets/images/01-potret-alif-mahendra.jpg">
```

**KODE PENGGANTI:**
```html
  <title>GANTI_DENGAN_NAMA_ANDA — GANTI_DENGAN_PROFESI_UTAMA</title>
  <meta name="description" content="GANTI_DENGAN_DESKRIPSI_SINGKAT_PORTOFOLIO_UNIK_DI_HALAMAN_BERANDA">
  <meta name="robots" content="index, follow">
  <link rel="canonical" href="https://GANTI_DENGAN_DOMAIN_FINAL/index.html">
  <link rel="icon" type="image/svg+xml" href="favicon.svg">
  <meta property="og:type" content="website">
  <meta property="og:title" content="GANTI_DENGAN_NAMA_ANDA — GANTI_DENGAN_PROFESI_UTAMA">
  <meta property="og:description" content="GANTI_DENGAN_DESKRIPSI_PREVIEW_SOSIAL_BERANDA">
  <meta property="og:url" content="https://GANTI_DENGAN_DOMAIN_FINAL/index.html">
  <meta property="og:image" content="https://GANTI_DENGAN_DOMAIN_FINAL/assets/images/01-potret-alif-mahendra.jpg">
  <meta property="og:locale" content="id_ID">
  <meta property="og:locale:alternate" content="en_US">
  <meta name="twitter:card" content="summary_large_image">
  <meta name="twitter:title" content="GANTI_DENGAN_NAMA_ANDA — GANTI_DENGAN_PROFESI_UTAMA">
  <meta name="twitter:description" content="GANTI_DENGAN_DESKRIPSI_SINGKAT_KARTU_TWITTER">
  <meta name="twitter:image" content="https://GANTI_DENGAN_DOMAIN_FINAL/assets/images/01-potret-alif-mahendra.jpg">
```
- **Yang boleh diubah:** isi `<title>`, nilai `content="..."`, dan domain pada `canonical`, `og:url`, `og:image`, `twitter:image`. Gunakan `&amp;` untuk simbol `&`.
- **Jangan diubah:** atribut `name`, `property`, `rel`, `robots` (`index, follow`), `og:type`, `twitter:card`, dan `href="favicon.svg"`.
- **Pemeriksaan:** buka *View Page Source*, pastikan teks `GANTI_DENGAN_DOMAIN_FINAL` dan `demo D046` sudah hilang.

---

### 3.2. `index.html` — Structured Data JSON-LD `Person`
File aktual: `index.html`  
Cari dengan `Ctrl+F`: `"@type": "Person"`  
Posisi: di dalam `<script type="application/ld+json">...</script>` sebelum `</head>`.

**KODE SAAT INI:**
```html
  <script type="application/ld+json">
  {
    "@context": "https://schema.org",
    "@type": "Person",
    "name": "Alif Mahendra",
    "jobTitle": "Product Designer & Creative Technologist",
    "description": "Portofolio pribadi desain produk digital, identitas visual, dan website statis (data contoh demo).",
    "url": "https://GANTI_DENGAN_DOMAIN_FINAL.com/index.html",
    "image": "https://GANTI_DENGAN_DOMAIN_FINAL.com/assets/images/01-potret-alif-mahendra.jpg",
    "email": "mailto:halo@alifmahendra.id",
    "telephone": "+62-812-3456-7890",
    "address": {
      "@type": "PostalAddress",
      "streetAddress": "Jl. Kemang Selatan VIII No. 14",
      "addressLocality": "Jakarta Selatan",
      "addressRegion": "DKI Jakarta",
      "postalCode": "12730",
      "addressCountry": "ID"
    }
  }
  </script>
```

**KODE PENGGANTI:**
```html
  <script type="application/ld+json">
  {
    "@context": "https://schema.org",
    "@type": "Person",
    "name": "GANTI_DENGAN_NAMA_LENGKAP",
    "jobTitle": "GANTI_DENGAN_PROFESI_ASLI",
    "description": "GANTI_DENGAN_DESKRIPSI_SINGKAT_ASLI",
    "url": "https://GANTI_DENGAN_DOMAIN_FINAL/index.html",
    "image": "https://GANTI_DENGAN_DOMAIN_FINAL/assets/images/01-potret-alif-mahendra.jpg",
    "email": "mailto:GANTI_DENGAN_EMAIL_ASLI",
    "telephone": "+62-800-0000-0000",
    "address": {
      "@type": "PostalAddress",
      "streetAddress": "GANTI_DENGAN_ALAMAT_ASLI",
      "addressLocality": "GANTI_DENGAN_KOTA",
      "addressRegion": "GANTI_DENGAN_PROVINSI",
      "postalCode": "GANTI_KODE_POS",
      "addressCountry": "ID"
    }
  }
  </script>
```
- **Yang boleh diubah:** seluruh nilai string di sebelah kanan tanda `:`.
- **Jangan diubah:** tanda kutip ganda, koma, `@context`, `@type`, dan nama kunci JSON.
- **Pemeriksaan:** validasi isi JSON melalui validator JSON atau *Rich Results Test* setelah situs tayang.

---

### 3.3. `pages/tentang.html` — Metadata SEO
File aktual: `pages/tentang.html`  
Cari dengan `Ctrl+F`: `<title>Tentang Saya`

**KODE SAAT INI:**
```html
  <title>Tentang Saya — Alif Mahendra</title>
  <meta name="description" content="Biografi profesional, perjalanan kerja, nilai desain, dan fokus keahlian Alif Mahendra dalam membangun antarmuka dan identitas brand.">
  <meta name="robots" content="index, follow">
  <link rel="canonical" href="https://GANTI_DENGAN_DOMAIN_FINAL.com/pages/tentang.html">
  <link rel="icon" type="image/svg+xml" href="../favicon.svg">
  <meta property="og:type" content="website">
  <meta property="og:title" content="Tentang Saya — Alif Mahendra">
  <meta property="og:description" content="Biografi profesional, perjalanan kerja, nilai desain, dan fokus keahlian Alif Mahendra.">
  <meta property="og:url" content="https://GANTI_DENGAN_DOMAIN_FINAL.com/pages/tentang.html">
  <meta property="og:image" content="https://GANTI_DENGAN_DOMAIN_FINAL.com/assets/images/05-ruang-studio-jakarta.jpg">
  <meta property="og:locale" content="id_ID">
  <meta property="og:locale:alternate" content="en_US">
  <meta name="twitter:card" content="summary_large_image">
  <meta name="twitter:title" content="Tentang Saya — Alif Mahendra">
  <meta name="twitter:description" content="Biografi, perjalanan, dan prinsip kerja Alif Mahendra.">
  <meta name="twitter:image" content="https://GANTI_DENGAN_DOMAIN_FINAL.com/assets/images/05-ruang-studio-jakarta.jpg">
```

**KODE PENGGANTI:**
```html
  <title>Tentang Saya — GANTI_DENGAN_NAMA_ANDA</title>
  <meta name="description" content="GANTI_DENGAN_DESKRIPSI_BIOGRAFI_DAN_NILAI_KERJA_ANDA">
  <meta name="robots" content="index, follow">
  <link rel="canonical" href="https://GANTI_DENGAN_DOMAIN_FINAL/pages/tentang.html">
  <link rel="icon" type="image/svg+xml" href="../favicon.svg">
  <meta property="og:type" content="website">
  <meta property="og:title" content="Tentang Saya — GANTI_DENGAN_NAMA_ANDA">
  <meta property="og:description" content="GANTI_DENGAN_DESKRIPSI_BIOGRAFI_RINGKAS">
  <meta property="og:url" content="https://GANTI_DENGAN_DOMAIN_FINAL/pages/tentang.html">
  <meta property="og:image" content="https://GANTI_DENGAN_DOMAIN_FINAL/assets/images/05-ruang-studio-jakarta.jpg">
  <meta property="og:locale" content="id_ID">
  <meta property="og:locale:alternate" content="en_US">
  <meta name="twitter:card" content="summary_large_image">
  <meta name="twitter:title" content="Tentang Saya — GANTI_DENGAN_NAMA_ANDA">
  <meta name="twitter:description" content="GANTI_DENGAN_DESKRIPSI_BIOGRAFI_RINGKAS">
  <meta name="twitter:image" content="https://GANTI_DENGAN_DOMAIN_FINAL/assets/images/05-ruang-studio-jakarta.jpg">
```
- **Jangan diubah:** `href="../favicon.svg"` dan akhiran path `/pages/tentang.html`.
- **Pemeriksaan:** muat ulang `pages/tentang.html` dan pastikan judul tab baru tampil.

---

### 3.4. `pages/keahlian.html` — Metadata SEO
File aktual: `pages/keahlian.html`  
Cari dengan `Ctrl+F`: `<title>Keahlian`

**KODE SAAT INI:**
```html
  <title>Keahlian &amp; Kompetensi — Alif Mahendra</title>
  <meta name="description" content="Daftar keterampilan utama, perangkat kerja, spesialisasi desain produk, pengembangan frontend statis, serta alur kerja Alif Mahendra.">
  <meta name="robots" content="index, follow">
  <link rel="canonical" href="https://GANTI_DENGAN_DOMAIN_FINAL.com/pages/keahlian.html">
  <link rel="icon" type="image/svg+xml" href="../favicon.svg">
  <meta property="og:type" content="website">
  <meta property="og:title" content="Keahlian &amp; Kompetensi — Alif Mahendra">
  <meta property="og:description" content="Keterampilan desain produk, frontend statis, tipografi, dan alur kerja Alif Mahendra.">
  <meta property="og:url" content="https://GANTI_DENGAN_DOMAIN_FINAL.com/pages/keahlian.html">
  <meta property="og:image" content="https://GANTI_DENGAN_DOMAIN_FINAL.com/assets/images/02-meja-blueprint-kerja.jpg">
  <meta property="og:locale" content="id_ID">
  <meta property="og:locale:alternate" content="en_US">
  <meta name="twitter:card" content="summary_large_image">
  <meta name="twitter:title" content="Keahlian &amp; Kompetensi — Alif Mahendra">
  <meta name="twitter:description" content="Matriks kompetensi dan ekosistem kerja Alif Mahendra.">
  <meta name="twitter:image" content="https://GANTI_DENGAN_DOMAIN_FINAL.com/assets/images/02-meja-blueprint-kerja.jpg">
```

**KODE PENGGANTI:**
```html
  <title>Keahlian &amp; Kompetensi — GANTI_DENGAN_NAMA_ANDA</title>
  <meta name="description" content="GANTI_DENGAN_DESKRIPSI_KEAHLIAN_DAN_TOOLS_ANDA">
  <meta name="robots" content="index, follow">
  <link rel="canonical" href="https://GANTI_DENGAN_DOMAIN_FINAL/pages/keahlian.html">
  <link rel="icon" type="image/svg+xml" href="../favicon.svg">
  <meta property="og:type" content="website">
  <meta property="og:title" content="Keahlian &amp; Kompetensi — GANTI_DENGAN_NAMA_ANDA">
  <meta property="og:description" content="GANTI_DENGAN_DESKRIPSI_KEAHLIAN_RINGKAS">
  <meta property="og:url" content="https://GANTI_DENGAN_DOMAIN_FINAL/pages/keahlian.html">
  <meta property="og:image" content="https://GANTI_DENGAN_DOMAIN_FINAL/assets/images/02-meja-blueprint-kerja.jpg">
  <meta property="og:locale" content="id_ID">
  <meta property="og:locale:alternate" content="en_US">
  <meta name="twitter:card" content="summary_large_image">
  <meta name="twitter:title" content="Keahlian &amp; Kompetensi — GANTI_DENGAN_NAMA_ANDA">
  <meta name="twitter:description" content="GANTI_DENGAN_DESKRIPSI_KEAHLIAN_RINGKAS">
  <meta name="twitter:image" content="https://GANTI_DENGAN_DOMAIN_FINAL/assets/images/02-meja-blueprint-kerja.jpg">
```
- **Pemeriksaan:** cek *View Page Source*, pastikan URL canonical mengarah ke `/pages/keahlian.html`.

---

### 3.5. `pages/layanan.html` — Metadata SEO
File aktual: `pages/layanan.html`  
Cari dengan `Ctrl+F`: `<title>Layanan Profesional`

**KODE SAAT INI:**
```html
  <title>Layanan Profesional — Alif Mahendra</title>
  <meta name="description" content="Layanan desain UI/UX, sistem identitas visual, dan pembuatan website statis rapi untuk bisnis, studio kreatif, dan profesional independen.">
  <meta name="robots" content="index, follow">
  <link rel="canonical" href="https://GANTI_DENGAN_DOMAIN_FINAL.com/pages/layanan.html">
  <link rel="icon" type="image/svg+xml" href="../favicon.svg">
  <meta property="og:type" content="website">
  <meta property="og:title" content="Layanan Profesional — Alif Mahendra">
  <meta property="og:description" content="Jasa desain produk digital, identitas visual, dan website statis rapi oleh Alif Mahendra.">
  <meta property="og:url" content="https://GANTI_DENGAN_DOMAIN_FINAL.com/pages/layanan.html">
  <meta property="og:image" content="https://GANTI_DENGAN_DOMAIN_FINAL.com/assets/images/06-kolaborasi-kurasi-material.jpg">
  <meta property="og:locale" content="id_ID">
  <meta property="og:locale:alternate" content="en_US">
  <meta name="twitter:card" content="summary_large_image">
  <meta name="twitter:title" content="Layanan Profesional — Alif Mahendra">
  <meta name="twitter:description" content="Cakupan jasa desain produk, identitas visual, dan website statis Alif Mahendra.">
  <meta name="twitter:image" content="https://GANTI_DENGAN_DOMAIN_FINAL.com/assets/images/06-kolaborasi-kurasi-material.jpg">
```

**KODE PENGGANTI:**
```html
  <title>Layanan Profesional — GANTI_DENGAN_NAMA_ANDA</title>
  <meta name="description" content="GANTI_DENGAN_DESKRIPSI_JASA_DAN_KLIEN_SASARAN_ANDA">
  <meta name="robots" content="index, follow">
  <link rel="canonical" href="https://GANTI_DENGAN_DOMAIN_FINAL/pages/layanan.html">
  <link rel="icon" type="image/svg+xml" href="../favicon.svg">
  <meta property="og:type" content="website">
  <meta property="og:title" content="Layanan Profesional — GANTI_DENGAN_NAMA_ANDA">
  <meta property="og:description" content="GANTI_DENGAN_DESKRIPSI_JASA_RINGKAS">
  <meta property="og:url" content="https://GANTI_DENGAN_DOMAIN_FINAL/pages/layanan.html">
  <meta property="og:image" content="https://GANTI_DENGAN_DOMAIN_FINAL/assets/images/06-kolaborasi-kurasi-material.jpg">
  <meta property="og:locale" content="id_ID">
  <meta property="og:locale:alternate" content="en_US">
  <meta name="twitter:card" content="summary_large_image">
  <meta name="twitter:title" content="Layanan Profesional — GANTI_DENGAN_NAMA_ANDA">
  <meta name="twitter:description" content="GANTI_DENGAN_DESKRIPSI_JASA_RINGKAS">
  <meta name="twitter:image" content="https://GANTI_DENGAN_DOMAIN_FINAL/assets/images/06-kolaborasi-kurasi-material.jpg">
```
- **Pemeriksaan:** pastikan deskripsi layanan selaras dengan daftar jasa yang tampil pada halaman.

---

### 3.6. `pages/portofolio.html` — Metadata SEO
File aktual: `pages/portofolio.html`  
Cari dengan `Ctrl+F`: `<title>Portofolio Proyek`

**KODE SAAT INI:**
```html
  <title>Portofolio Proyek — Alif Mahendra</title>
  <meta name="description" content="Kurasi proyek pilihan lintas produk digital, identitas cetak, dan website statis lengkap dengan filter kategori, peran, dan ringkasan hasil.">
  <meta name="robots" content="index, follow">
  <link rel="canonical" href="https://GANTI_DENGAN_DOMAIN_FINAL.com/pages/portofolio.html">
  <link rel="icon" type="image/svg+xml" href="../favicon.svg">
  <meta property="og:type" content="website">
  <meta property="og:title" content="Portofolio Proyek — Alif Mahendra">
  <meta property="og:description" content="Daftar proyek produk digital, identitas brand, dan website statis oleh Alif Mahendra.">
  <meta property="og:url" content="https://GANTI_DENGAN_DOMAIN_FINAL.com/pages/portofolio.html">
  <meta property="og:image" content="https://GANTI_DENGAN_DOMAIN_FINAL.com/assets/images/03-proyek-sistem-digital.jpg">
  <meta property="og:locale" content="id_ID">
  <meta property="og:locale:alternate" content="en_US">
  <meta name="twitter:card" content="summary_large_image">
  <meta name="twitter:title" content="Portofolio Proyek — Alif Mahendra">
  <meta name="twitter:description" content="Arsip karya pilihan Alif Mahendra lintas produk digital, identitas cetak, dan web statis.">
  <meta name="twitter:image" content="https://GANTI_DENGAN_DOMAIN_FINAL.com/assets/images/03-proyek-sistem-digital.jpg">
```

**KODE PENGGANTI:**
```html
  <title>Portofolio Proyek — GANTI_DENGAN_NAMA_ANDA</title>
  <meta name="description" content="GANTI_DENGAN_DESKRIPSI_ARSIP_KARYA_DAN_KATEGORI_PROYEK_ANDA">
  <meta name="robots" content="index, follow">
  <link rel="canonical" href="https://GANTI_DENGAN_DOMAIN_FINAL/pages/portofolio.html">
  <link rel="icon" type="image/svg+xml" href="../favicon.svg">
  <meta property="og:type" content="website">
  <meta property="og:title" content="Portofolio Proyek — GANTI_DENGAN_NAMA_ANDA">
  <meta property="og:description" content="GANTI_DENGAN_DESKRIPSI_ARSIP_KARYA_RINGKAS">
  <meta property="og:url" content="https://GANTI_DENGAN_DOMAIN_FINAL/pages/portofolio.html">
  <meta property="og:image" content="https://GANTI_DENGAN_DOMAIN_FINAL/assets/images/03-proyek-sistem-digital.jpg">
  <meta property="og:locale" content="id_ID">
  <meta property="og:locale:alternate" content="en_US">
  <meta name="twitter:card" content="summary_large_image">
  <meta name="twitter:title" content="Portofolio Proyek — GANTI_DENGAN_NAMA_ANDA">
  <meta name="twitter:description" content="GANTI_DENGAN_DESKRIPSI_ARSIP_KARYA_RINGKAS">
  <meta name="twitter:image" content="https://GANTI_DENGAN_DOMAIN_FINAL/assets/images/03-proyek-sistem-digital.jpg">
```
- **Pemeriksaan:** uji filter kategori setelah halaman dimuat ulang.

---

### 3.7. `pages/studi-kasus.html` — Metadata SEO
File aktual: `pages/studi-kasus.html`  
Cari dengan `Ctrl+F`: `<title>Detail Studi Kasus`

**KODE SAAT INI:**
```html
  <title>Detail Studi Kasus — Alif Mahendra</title>
  <meta name="description" content="Uraian mendalam latar belakang, tantangan, pendekatan blueprint, proses pengerjaan, dan hasil proyek pilihan Alif Mahendra.">
  <meta name="robots" content="index, follow">
  <link rel="canonical" href="https://GANTI_DENGAN_DOMAIN_FINAL.com/pages/studi-kasus.html">
  <link rel="icon" type="image/svg+xml" href="../favicon.svg">
  <meta property="og:type" content="website">
  <meta property="og:title" content="Detail Studi Kasus — Alif Mahendra">
  <meta property="og:description" content="Latar belakang, tantangan, pendekatan, proses, dan hasil proyek pilihan Alif Mahendra.">
  <meta property="og:url" content="https://GANTI_DENGAN_DOMAIN_FINAL.com/pages/studi-kasus.html">
  <meta property="og:image" content="https://GANTI_DENGAN_DOMAIN_FINAL.com/assets/images/04-proyek-identitas-cetak.jpg">
  <meta property="og:locale" content="id_ID">
  <meta property="og:locale:alternate" content="en_US">
  <meta name="twitter:card" content="summary_large_image">
  <meta name="twitter:title" content="Detail Studi Kasus — Alif Mahendra">
  <meta name="twitter:description" content="Studi kasus lengkap proyek pilihan Alif Mahendra.">
  <meta name="twitter:image" content="https://GANTI_DENGAN_DOMAIN_FINAL.com/assets/images/04-proyek-identitas-cetak.jpg">
```

**KODE PENGGANTI:**
```html
  <title>Detail Studi Kasus — GANTI_DENGAN_NAMA_ANDA</title>
  <meta name="description" content="GANTI_DENGAN_DESKRIPSI_STUDI_KASUS_DAN_PROSES_KERJA_ANDA">
  <meta name="robots" content="index, follow">
  <link rel="canonical" href="https://GANTI_DENGAN_DOMAIN_FINAL/pages/studi-kasus.html">
  <link rel="icon" type="image/svg+xml" href="../favicon.svg">
  <meta property="og:type" content="website">
  <meta property="og:title" content="Detail Studi Kasus — GANTI_DENGAN_NAMA_ANDA">
  <meta property="og:description" content="GANTI_DENGAN_DESKRIPSI_STUDI_KASUS_RINGKAS">
  <meta property="og:url" content="https://GANTI_DENGAN_DOMAIN_FINAL/pages/studi-kasus.html">
  <meta property="og:image" content="https://GANTI_DENGAN_DOMAIN_FINAL/assets/images/04-proyek-identitas-cetak.jpg">
  <meta property="og:locale" content="id_ID">
  <meta property="og:locale:alternate" content="en_US">
  <meta name="twitter:card" content="summary_large_image">
  <meta name="twitter:title" content="Detail Studi Kasus — GANTI_DENGAN_NAMA_ANDA">
  <meta name="twitter:description" content="GANTI_DENGAN_DESKRIPSI_STUDI_KASUS_RINGKAS">
  <meta name="twitter:image" content="https://GANTI_DENGAN_DOMAIN_FINAL/assets/images/04-proyek-identitas-cetak.jpg">
```
- **Pemeriksaan:** uji tautan `pages/studi-kasus.html?case=nara-treasury` dan pastikan pergantian tab berjalan normal.

---

### 3.8. Sinkronisasi Metadata Dwibahasa (`assets/js/translations.js`)
JavaScript menimpa `<title>`, `description`, `og:title`, dan `og:description` saat halaman dimuat dan ketika pengunjung menekan `ID / EN`. Samakan kedua blok `meta: {` (`id` dan `en`) agar judul tab browser tidak kembali ke teks demo.
- **File aktual:** `assets/js/translations.js`
- **Cari dengan `Ctrl+F`:** `meta: {`

**KODE SAAT INI (blok `id`):**
```javascript
    meta: {
      home: {
        title: 'Alif Mahendra — Product Designer & Creative Technologist',
        desc: 'Portofolio pribadi Alif Mahendra (demo D046): desain produk digital, identitas visual, dan website statis berpresisi tinggi di Jakarta.'
      },
      about: {
        title: 'Tentang Saya — Alif Mahendra',
        desc: 'Biografi profesional, perjalanan kerja, nilai desain, dan fokus keahlian Alif Mahendra dalam membangun antarmuka dan identitas brand.'
      },
      skills: {
        title: 'Keahlian & Kompetensi — Alif Mahendra',
        desc: 'Daftar keterampilan utama, perangkat kerja, spesialisasi desain produk, pengembangan frontend statis, serta alur kerja Alif Mahendra.'
      },
      services: {
        title: 'Layanan Profesional — Alif Mahendra',
        desc: 'Layanan desain UI/UX, sistem identitas visual, dan pembuatan website statis rapi untuk bisnis, studio kreatif, dan profesional independen.'
      },
      portfolio: {
        title: 'Portofolio Proyek — Alif Mahendra',
        desc: 'Kurasi proyek pilihan lintas produk digital, identitas cetak, dan website statis lengkap dengan filter kategori, peran, dan ringkasan hasil.'
      },
      caseStudy: {
        title: 'Detail Studi Kasus — Alif Mahendra',
        desc: 'Uraian mendalam latar belakang, tantangan, pendekatan blueprint, proses pengerjaan, dan hasil proyek pilihan Alif Mahendra.'
      }
    },
```
- **Instruksi:** ganti nilai `title` dan `desc` pada blok `id` dan blok `en`. Jangan mengubah nama kunci (`home`, `about`, `skills`, `services`, `portfolio`, `caseStudy`).

---

### 3.9. `sitemap.xml` & `robots.txt`
Cari `GANTI_DENGAN_DOMAIN_FINAL` pada kedua file root berikut lalu ganti dengan domain HTTPS final Anda.

**`sitemap.xml` — KODE SAAT INI:**
```xml
<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
  <url>
    <loc>https://GANTI_DENGAN_DOMAIN_FINAL.com/index.html</loc>
    <lastmod>2026-12-23</lastmod>
    <changefreq>weekly</changefreq>
    <priority>1.0</priority>
  </url>
  <url>
    <loc>https://GANTI_DENGAN_DOMAIN_FINAL.com/pages/tentang.html</loc>
    <lastmod>2026-12-23</lastmod>
    <changefreq>monthly</changefreq>
    <priority>0.8</priority>
  </url>
  <url>
    <loc>https://GANTI_DENGAN_DOMAIN_FINAL.com/pages/keahlian.html</loc>
    <lastmod>2026-12-23</lastmod>
    <changefreq>monthly</changefreq>
    <priority>0.8</priority>
  </url>
  <url>
    <loc>https://GANTI_DENGAN_DOMAIN_FINAL.com/pages/layanan.html</loc>
    <lastmod>2026-12-23</lastmod>
    <changefreq>monthly</changefreq>
    <priority>0.9</priority>
  </url>
  <url>
    <loc>https://GANTI_DENGAN_DOMAIN_FINAL.com/pages/portofolio.html</loc>
    <lastmod>2026-12-23</lastmod>
    <changefreq>weekly</changefreq>
    <priority>0.9</priority>
  </url>
  <url>
    <loc>https://GANTI_DENGAN_DOMAIN_FINAL.com/pages/studi-kasus.html</loc>
    <lastmod>2026-12-23</lastmod>
    <changefreq>weekly</changefreq>
    <priority>0.8</priority>
  </url>
</urlset>
```

**`robots.txt` — KODE SAAT INI:**
```text
User-agent: *
Allow: /

Sitemap: https://GANTI_DENGAN_DOMAIN_FINAL.com/sitemap.xml
```

**`robots.txt` — KODE PENGGANTI:**
```text
User-agent: *
Allow: /

Sitemap: https://GANTI_DENGAN_DOMAIN_FINAL/sitemap.xml
```
- **Pemeriksaan:** jalankan pencarian global `GANTI_DENGAN_DOMAIN_FINAL` di seluruh folder `ALIF_MAHENDRA_WEBSITE/` dan pastikan hasilnya **0**.

---

### 3.10. Contoh Penggantian `<h1>` & Atribut `alt` Gambar (`index.html`)
- **Cari `<h1>` dengan `Ctrl+F`:** `data-i18n="home.title"`
```html
<h1 class="display-xl" data-i18n="home.title">Presisi Teknis. Rasa Editorial.</h1>
```
- **Pengganti:** ganti teks di antara `<h1>...</h1>` **dan** ubah `home.title` di `assets/js/translations.js` (blok `id` & `en`). Jangan hapus atribut `data-i18n`.

- **Cari `<img>` potret dengan `Ctrl+F`:** `01-potret-alif-mahendra.jpg`
```html
<img src="assets/images/01-potret-alif-mahendra.jpg" alt="Potret Alif Mahendra di studio Kemang Jakarta" width="900" height="1200">
```
- **Pengganti:** hanya ubah isi `alt="..."` agar sesuai foto baru; pertahankan `src`, `width`, dan `height`.
