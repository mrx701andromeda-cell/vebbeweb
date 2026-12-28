# Panduan Penggantian Website — Bima Santosa (D070)

Panduan ini ditulis khusus berdasarkan **struktur file aktual** di dalam folder `BIMA_SANTOSA_WEBSITE/`. Setiap item dilengkapi status, lokasi file, cara mengganti, dan langkah pemeriksaan.

---

## 1. Tabel Ringkasan Penggantian Utama

| Item / Bagian | Status | Data yang Harus Disiapkan | Lokasi File Aktual | Cara Mengganti / Mengonfigurasi | Cara Memeriksa Hasil |
|---|---|---|---|---|---|
| **Nama Brand & Identitas** | WAJIB DIGANTI | Nama brand final, tagline, kota praktik | `index.html`, `pages/*.html`, `assets/js/translations.js` | Cari `BIMA SANTOSA` & `Bima Santosa` (Ctrl+Shift+F) lalu ganti | Buka seluruh 10 halaman dan cek sidebar, header mobile, title, serta footer |
| **Monogram / Logo SVG & Favicon** | OPSIONAL / WAJIB JIKA GANTI BRAND | File SVG/PNG logo pelanggan | `favicon.svg`, `assets/js/main.js` (simbol `pic-brand-mark`), `assets/icons/pictograms.svg` | Ganti kode path SVG di `favicon.svg` dan variabel `PICTOGRAM_SPRITE` di `main.js` | Cek ikon tab browser, header rail kiri, dan drawer mobile |
| **Palet Warna & Tipografi** | OPSIONAL | Kode warna HEX & nama Google Font pilihan | `assets/css/style.css` (`:root`), `<link href="https://fonts.googleapis.com/...">` di 10 HTML | Edit nilai `--bg-canvas`, `--bg-olive`, `--accent-terracotta` pada `:root` | Pastikan kontras teks minimal 4.5:1 di desktop & ponsel |
| **Konten Teks Dwibahasa (ID / EN)** | WAJIB DIGANTI | Biografi, layanan, proyek, studi kasus, FAQ, testimoni versi ID & EN | `assets/js/translations.js` dan blok `<span data-lang="id|en">` di `pages/*.html` | Edit nilai teks tanpa menghapus tanda kutip atau koma objek JS | Klik tombol `ID` dan `EN` di setiap halaman; pastikan tidak ada teks tertinggal |
| **Nomor WhatsApp & Pesan Awal** | WAJIB DIGANTI | Nomor aktif format internasional (tanpa `+`) | `assets/js/main.js` (`WA_PHONE`), seluruh `href="https://wa.me/6281234567890"` di 10 HTML, `ui.waMsg` di `translations.js` | Ganti angka `6281234567890` di seluruh file | Klik tombol WhatsApp dan pastikan nomor tujuan serta pesan awal benar |
| **Email, Alamat, Jam Kerja & Sosmed** | WAJIB DIGANTI | Email aktif, alamat fisik, jam buka, Instagram, LinkedIn | Footer di 10 HTML, `translations.js` (`footer.address`, `footer.hours`), kartu kontak di `pages/klien.html` | Ganti `halo@bimasantosa.example` dan alamat demo | Klik tautan email & media sosial |
| **Peta Lokasi (Google Maps)** | WAJIB DIGANTI | Tautan embed Google Maps lokasi asli | `pages/klien.html` (`<iframe>` dalam `.map-frame`) | Salin URL `src` dari Google Maps > Bagikan > Sematkan peta | Pastikan titik pin sesuai alamat sebenarnya |
| **Formulir Proyek (`#inquiry-form`)** | BUTUH PIHAK KETIGA | Endpoint backend / Formspree / Web3Forms | `pages/klien.html` & `initContactForm()` di `assets/js/main.js` | Saat ini **BELUM AKTIF** (validasi frontend saja). Hubungkan ke layanan form lalu perbarui notice demo | Uji kirim data dan pastikan pesan masuk ke email pemilik |
| **Data Khusus Portofolio (Klaim Demo)** | WAJIB DIGANTI | Metrik pengalaman, proyek nyata, peran, klien asli, riwayat karier & pendidikan | `assets/js/translations.js`, `pages/pengalaman.html`, `pages/pendidikan.html`, `pages/studi-kasus.html`, `pages/klien.html` | Hapus label `(Demo)` / `(Contoh)` setelah diisi fakta asli pelanggan | Pastikan tidak ada angka, klien, atau testimoni fiktif tersisa |
| **Domain Final, Sitemap & Robots** | WAJIB DIGANTI | URL domain produksi (HTTPS) | 10 file HTML, `sitemap.xml`, `robots.txt` | Ganti `https://bimasantosa.example` dengan domain final | Cek source HTML & buka `/sitemap.xml` serta `/robots.txt` |
| **Analytics / Tag Manager / Pixel** | TIDAK DIGUNAKAN | — | Tidak dipasang pada proyek ini | Tambahkan secara manual bila pemilik menyediakan ID resmi | — |

---

## 2. Daftar Lengkap 14 Aset Foto Aktual (`assets/images/`)

| No | Nama File Aktual | Fungsi / Penempatan Utama | Asal / Catatan Penggantian |
|---|---|---|---|
| 01 | `assets/images/01-bima-santosa-potret.webp` | Hero utama `index.html` (frame lengkung 3:4) | Foto utama studio — **wajib diganti** foto pemilik asli (rasio vertikal 3:4) |
| 02 | `assets/images/02-studio-ruang-kerja.webp` | `pages/tentang.html` & `pages/proses.html` | Foto utama studio — ganti foto ruang kerja asli (rasio 4:3) |
| 03 | `assets/images/03-karsa-identitas-kemasan.webp` | `index.html`, `pages/portofolio.html`, `pages/studi-kasus.html` | Foto utama proyek 1 — ganti karya kemasan/identitas asli |
| 04 | `assets/images/04-nusa-galeri-arsitektur.webp` | `index.html`, `pages/portofolio.html`, `pages/studi-kasus.html`, `og:image` Beranda | Foto utama proyek 2 (16:9) — cocok sebagai preview sosial |
| 05 | `assets/images/05-monograf-buku-editorial.webp` | `index.html`, `pages/portofolio.html`, `pages/pendidikan.html` | Foto utama proyek 3 (4:3) — ganti karya editorial/buku asli |
| 06 | `assets/images/06-digital-flagship-layar.webp` | `index.html`, `pages/portofolio.html`, `pages/studi-kasus.html` | Foto utama proyek 4 (4:3) — ganti mockup web asli |
| 07 | `assets/images/07-detail-stempel-lilin.webp` | `pages/portofolio.html` (PL-05) | Potongan detail dari foto `03` — ganti foto asli proyek 5 bila tersedia |
| 08 | `assets/images/08-detail-keramik-terakota.webp` | `pages/layanan.html` & `og:image` | Potongan detail dari foto `02` — ganti foto material/proyek asli |
| 09 | `assets/images/09-detail-fasa-breeze-block.webp` | `pages/studi-kasus.html` (Paviliun Nusa) | Potongan detail dari foto `04` — ganti foto detail arsitektur asli |
| 10 | `assets/images/10-detail-spesimen-cetak.webp` | `pages/keahlian.html` & `pages/portofolio.html` (PL-07) | Potongan detail dari foto `05` — ganti foto proses cetak asli |
| 11 | `assets/images/11-detail-espresso-batu-zaitun.webp` | `pages/portofolio.html` (PL-06) & `pages/klien.html` | Potongan detail dari foto `06` — ganti foto suasana asli |
| 12 | `assets/images/12-detail-lengkung-beton.webp` | `pages/portofolio.html` (PL-08) & `pages/studi-kasus.html` | Potongan detail dari foto `04` — ganti foto spasial asli |
| 13 | `assets/images/13-detail-pita-zaitun-kotak.webp` | `pages/studi-kasus.html` (Karsa) & `og:image` Pengalaman | Potongan detail dari foto `03` — ganti foto detail produk asli |
| 14 | `assets/images/14-detail-bima-monokrom.webp` | `pages/tentang.html` (potret arsip 3:4) | Versi monokrom dari foto `01` — ganti potret pemilik asli |

> **Catatan:** Jangan menambah jumlah foto melampaui batas paket (14 foto konservatif). Selalu gunakan format WebP atau JPG terkompresi dan pertahankan atribut `alt`, `width`, dan `height`.

---

## 3. Panduan Penggantian SEO On-Page (Potongan Kode HTML Asli)

Seluruh potongan **KODE SAAT INI** di bawah disalin **persis** dari file sumber final. Gunakan `Ctrl+F` sesuai kata kunci penanda untuk menemukannya.

> **Penting:** Untuk `<title>` dan `<meta name="description">`, nilai yang tampil di browser setelah halaman dimuat juga disinkronkan oleh `assets/js/translations.js` (kunci `*.metaTitle` dan `*.metaDesc`) saat user berpindah bahasa ID / EN. **Perbarui di keduanya** (file HTML dan `translations.js`) agar tetap konsisten!


---

### Halaman 01. Beranda (`index.html`)

**Bagian: Title Tag — 01. Beranda**  
File: `index.html`  
Cari dengan Ctrl+F: `<title>`

KODE SAAT INI:
```html
<title>Bima Santosa — Direktur Kreatif &amp; Arsitek Sistem Merek</title>
```

KODE PENGGANTI:
```html
<title>GANTI_DENGAN_JUDUL_HALAMAN_UNIK — GANTI_NAMA_BRAND</title>
```
Yang boleh diubah: teks di dalam `<title>...</title>` (sinkronkan juga kunci `home.metaTitle` di `assets/js/translations.js`).  
Pemeriksaan: buka halaman di browser dan cek judul pada tab.

**Bagian: Meta Description — 01. Beranda**  
File: `index.html`  
Cari dengan Ctrl+F: `name="description"`

KODE SAAT INI:
```html
<meta name="description" content="Portofolio pribadi Bima Santosa, direktur kreatif independen di Jakarta dan Yogyakarta. Spesialis identitas merek, arahan seni, editorial, dan flagship digital.">
```

KODE PENGGANTI:
```html
<meta name="description" content="GANTI_DENGAN_DESKRIPSI_UNIK_HALAMAN_INI">
```
Yang boleh diubah: hanya nilai atribut `content` (sinkronkan juga `home.metaDesc` di `assets/js/translations.js`).  
Pemeriksaan: lihat View Page Source dan pastikan hanya ada satu tag `name="description"`.

**Bagian: Meta Robots & Canonical URL — 01. Beranda**  
File: `index.html`  
Cari dengan Ctrl+F: `rel="canonical"`

KODE SAAT INI:
```html
<meta name="robots" content="index, follow">
<link rel="canonical" href="https://bimasantosa.example/index.html">
```

KODE PENGGANTI:
```html
<meta name="robots" content="index, follow">
<link rel="canonical" href="https://GANTI_DENGAN_DOMAIN_FINAL/index.html">
```
Yang boleh diubah: domain pada `href`. Jangan ganti `index, follow` menjadi `noindex` pada halaman produksi yang ingin diindeks.  
Pemeriksaan: pastikan `href` mengarah tepat ke URL HTTPS halaman ini sendiri.

**Bagian: Open Graph & Twitter Card — 01. Beranda**  
File: `index.html`  
Cari dengan Ctrl+F: `property="og:title"`

KODE SAAT INI:
```html
<meta property="og:type" content="website">
<meta property="og:title" content="Bima Santosa — Direktur Kreatif &amp; Arsitek Sistem Merek">
<meta property="og:description" content="Merancang identitas merek, buku monograf cetak, dan pengalaman digital bergaya galeri untuk institusi budaya, hospitality butik, dan merek artisan.">
<meta property="og:url" content="https://bimasantosa.example/index.html">
<meta property="og:image" content="https://bimasantosa.example/assets/images/04-nusa-galeri-arsitektur.webp">
<meta property="og:locale" content="id_ID">
<meta property="og:locale:alternate" content="en_US">
<meta name="twitter:card" content="summary_large_image">
<meta name="twitter:title" content="Bima Santosa — Direktur Kreatif &amp; Arsitek Sistem Merek">
<meta name="twitter:description" content="Portofolio pribadi Bima Santosa: identitas merek, arahan seni, editorial, dan flagship digital.">
<meta name="twitter:image" content="https://bimasantosa.example/assets/images/04-nusa-galeri-arsitektur.webp">
```

KODE PENGGANTI:
```html
<meta property="og:type" content="website">
<meta property="og:title" content="GANTI_NAMA_BRAND — Direktur Kreatif &amp; Arsitek Sistem Merek">
<meta property="og:description" content="Merancang identitas merek, buku monograf cetak, dan pengalaman digital bergaya galeri untuk institusi budaya, hospitality butik, dan merek artisan.">
<meta property="og:url" content="https://GANTI_DENGAN_DOMAIN_FINAL/index.html">
<meta property="og:image" content="https://GANTI_DENGAN_DOMAIN_FINAL/assets/images/04-nusa-galeri-arsitektur.webp">
<meta property="og:locale" content="id_ID">
<meta property="og:locale:alternate" content="en_US">
<meta name="twitter:card" content="summary_large_image">
<meta name="twitter:title" content="GANTI_NAMA_BRAND — Direktur Kreatif &amp; Arsitek Sistem Merek">
<meta name="twitter:description" content="Portofolio pribadi GANTI_NAMA_BRAND: identitas merek, arahan seni, editorial, dan flagship digital.">
<meta name="twitter:image" content="https://GANTI_DENGAN_DOMAIN_FINAL/assets/images/04-nusa-galeri-arsitektur.webp">
```
Yang boleh diubah: nilai `content` (judul, deskripsi, URL domain final, serta path `og:image`/`twitter:image`). Pertahankan tag `property` dan `name`.  
Pemeriksaan: uji URL publik menggunakan social link debugger setelah website live.

**Bagian: Favicon — 01. Beranda**  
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
Catatan: cukup ganti isi file `favicon.svg` di root proyek agar tidak perlu mengubah path `href`. Jika memakai `.png`, ubah `type="image/png"` dan `href` sesuai nama file aktual.

**Bagian: Heading Utama (H1) — 01. Beranda**  
File: `index.html`  
Cari dengan Ctrl+F: `<h1`

KODE SAAT INI:
```html
<h1 class="display-title" data-i18n="home.title">Merancang identitas yang tenang, tak lekang waktu, dan berkarakter.</h1>
```

KODE PENGGANTI:
```html
<h1 class="display-title" data-i18n="home.title">GANTI_DENGAN_HEADING_UTAMA_HALAMAN</h1>
```
Yang boleh diubah: teks di dalam tag (serta kunci `data-i18n` terkait di `assets/js/translations.js`). Jangan menghapus `class` atau atribut `data-i18n`. Pastikan hanya ada satu `<h1>` per halaman.  
Pemeriksaan: periksa ukuran dan wrapping judul di desktop & ponsel dalam mode ID dan EN.

**Bagian: Contoh Alt Text Gambar — 01. Beranda**  
File: `index.html`  
Cari dengan Ctrl+F: `<img src="`

KODE SAAT INI:
```html
<img src="assets/images/01-bima-santosa-potret.webp" alt="Potret editorial Bima Santosa mengenakan kemeja linen hijau zaitun di dekat dinding batu travertine galeri" width="896" height="1200">
```

KODE PENGGANTI:
```html
<img src="assets/images/01-bima-santosa-potret.webp" alt="GANTI_DENGAN_DESKRIPSI_FOTO_YANG_AKURAT" width="896" height="1200">
```
Yang boleh diubah: nilai `alt` (dan `src` jika mengganti nama file gambar). Pertahankan `loading`, `width`, dan `height`.  
Pemeriksaan: pastikan seluruh gambar tampil tajam dan tidak ada alt kosong pada gambar informatif.

**Bagian: Structured Data / JSON-LD — 01. Beranda**  
File: `index.html`  
Cari dengan Ctrl+F: `application/ld+json`

KODE SAAT INI:
```html
<script type="application/ld+json">
  {
    "@context": "https://schema.org",
    "@type": "Person",
    "name": "Bima Santosa",
    "jobTitle": "Independent Creative Director & Brand Systems Architect",
    "url": "https://bimasantosa.example/index.html",
    "image": "https://bimasantosa.example/assets/images/01-bima-santosa-potret.webp",
    "address": {
      "@type": "PostalAddress",
      "streetAddress": "Jl. Kemang Timur Raya No. 48",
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
    "name": "GANTI_NAMA_PEMILIK",
    "jobTitle": "Independent Creative Director & Brand Systems Architect",
    "url": "https://GANTI_DENGAN_DOMAIN_FINAL/index.html",
    "image": "https://GANTI_DENGAN_DOMAIN_FINAL/assets/images/01-bima-santosa-potret.webp",
    "address": {
      "@type": "PostalAddress",
      "streetAddress": "GANTI_ALAMAT_ASLI",
      "addressLocality": "Jakarta Selatan",
      "addressCountry": "ID"
    }
  }
  </script>
```
Yang boleh diubah: `name`, `jobTitle`, `url`, `image`, dan `address` sesuai data nyata pemilik. Jangan menambahkan rating/review palsu.  
Pemeriksaan: uji dengan Rich Results Test atau Schema.org Validator setelah publikasi.


---

### Halaman 02. Tentang Saya (`pages/tentang.html`)

**Bagian: Title Tag — 02. Tentang Saya**  
File: `pages/tentang.html`  
Cari dengan Ctrl+F: `<title>`

KODE SAAT INI:
```html
<title>Tentang Saya — Bima Santosa</title>
```

KODE PENGGANTI:
```html
<title>GANTI_DENGAN_JUDUL_HALAMAN_UNIK — GANTI_NAMA_BRAND</title>
```
Yang boleh diubah: teks di dalam `<title>...</title>` (sinkronkan juga kunci `about.metaTitle` di `assets/js/translations.js`).  
Pemeriksaan: buka halaman di browser dan cek judul pada tab.

**Bagian: Meta Description — 02. Tentang Saya**  
File: `pages/tentang.html`  
Cari dengan Ctrl+F: `name="description"`

KODE SAAT INI:
```html
<meta name="description" content="Biografi profesional, filosofi desain, nilai kerja, dan perjalanan kreatif Bima Santosa sebagai direktur kreatif independen.">
```

KODE PENGGANTI:
```html
<meta name="description" content="GANTI_DENGAN_DESKRIPSI_UNIK_HALAMAN_INI">
```
Yang boleh diubah: hanya nilai atribut `content` (sinkronkan juga `about.metaDesc` di `assets/js/translations.js`).  
Pemeriksaan: lihat View Page Source dan pastikan hanya ada satu tag `name="description"`.

**Bagian: Meta Robots & Canonical URL — 02. Tentang Saya**  
File: `pages/tentang.html`  
Cari dengan Ctrl+F: `rel="canonical"`

KODE SAAT INI:
```html
<meta name="robots" content="index, follow">
<link rel="canonical" href="https://bimasantosa.example/pages/tentang.html">
```

KODE PENGGANTI:
```html
<meta name="robots" content="index, follow">
<link rel="canonical" href="https://GANTI_DENGAN_DOMAIN_FINAL/pages/tentang.html">
```
Yang boleh diubah: domain pada `href`. Jangan ganti `index, follow` menjadi `noindex` pada halaman produksi yang ingin diindeks.  
Pemeriksaan: pastikan `href` mengarah tepat ke URL HTTPS halaman ini sendiri.

**Bagian: Open Graph & Twitter Card — 02. Tentang Saya**  
File: `pages/tentang.html`  
Cari dengan Ctrl+F: `property="og:title"`

KODE SAAT INI:
```html
<meta property="og:type" content="profile">
<meta property="og:title" content="Tentang Saya — Bima Santosa">
<meta property="og:description" content="Profil, perjalanan, filosofi desain, dan nilai kerja Bima Santosa di Jakarta dan Yogyakarta.">
<meta property="og:url" content="https://bimasantosa.example/pages/tentang.html">
<meta property="og:image" content="https://bimasantosa.example/assets/images/14-detail-bima-monokrom.webp">
<meta name="twitter:card" content="summary_large_image">
<meta name="twitter:title" content="Tentang Saya — Bima Santosa">
<meta name="twitter:description" content="Biografi profesional dan filosofi desain Bima Santosa.">
<meta name="twitter:image" content="https://bimasantosa.example/assets/images/14-detail-bima-monokrom.webp">
```

KODE PENGGANTI:
```html
<meta property="og:type" content="profile">
<meta property="og:title" content="Tentang Saya — GANTI_NAMA_BRAND">
<meta property="og:description" content="Profil, perjalanan, filosofi desain, dan nilai kerja GANTI_NAMA_BRAND di Jakarta dan Yogyakarta.">
<meta property="og:url" content="https://GANTI_DENGAN_DOMAIN_FINAL/pages/tentang.html">
<meta property="og:image" content="https://GANTI_DENGAN_DOMAIN_FINAL/assets/images/14-detail-bima-monokrom.webp">
<meta name="twitter:card" content="summary_large_image">
<meta name="twitter:title" content="Tentang Saya — GANTI_NAMA_BRAND">
<meta name="twitter:description" content="Biografi profesional dan filosofi desain GANTI_NAMA_BRAND.">
<meta name="twitter:image" content="https://GANTI_DENGAN_DOMAIN_FINAL/assets/images/14-detail-bima-monokrom.webp">
```
Yang boleh diubah: nilai `content` (judul, deskripsi, URL domain final, serta path `og:image`/`twitter:image`). Pertahankan tag `property` dan `name`.  
Pemeriksaan: uji URL publik menggunakan social link debugger setelah website live.

**Bagian: Favicon — 02. Tentang Saya**  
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
Catatan: cukup ganti isi file `favicon.svg` di root proyek agar tidak perlu mengubah path `href`. Jika memakai `.png`, ubah `type="image/png"` dan `href` sesuai nama file aktual.

**Bagian: Heading Utama (H1) — 02. Tentang Saya**  
File: `pages/tentang.html`  
Cari dengan Ctrl+F: `<h1`

KODE SAAT INI:
```html
<h1 class="page-title" style="max-width:20ch;margin-bottom:20px" data-i18n="about.title">Ketenangan visual lahir dari disiplin memilih apa yang perlu dipertahankan.</h1>
```

KODE PENGGANTI:
```html
<h1 class="page-title" style="max-width:20ch;margin-bottom:20px" data-i18n="about.title">GANTI_DENGAN_HEADING_UTAMA_HALAMAN</h1>
```
Yang boleh diubah: teks di dalam tag (serta kunci `data-i18n` terkait di `assets/js/translations.js`). Jangan menghapus `class` atau atribut `data-i18n`. Pastikan hanya ada satu `<h1>` per halaman.  
Pemeriksaan: periksa ukuran dan wrapping judul di desktop & ponsel dalam mode ID dan EN.

**Bagian: Contoh Alt Text Gambar — 02. Tentang Saya**  
File: `pages/tentang.html`  
Cari dengan Ctrl+F: `<img src="`

KODE SAAT INI:
```html
<img src="../assets/images/14-detail-bima-monokrom.webp" alt="Potret arsip monokrom bernuansa zaitun Bima Santosa" width="800" height="1000" loading="lazy">
```

KODE PENGGANTI:
```html
<img src="../assets/images/14-detail-bima-monokrom.webp" alt="GANTI_DENGAN_DESKRIPSI_FOTO_YANG_AKURAT" width="800" height="1000" loading="lazy">
```
Yang boleh diubah: nilai `alt` (dan `src` jika mengganti nama file gambar). Pertahankan `loading`, `width`, dan `height`.  
Pemeriksaan: pastikan seluruh gambar tampil tajam dan tidak ada alt kosong pada gambar informatif.

**Bagian: Structured Data / JSON-LD — 02. Tentang Saya**  
Status: **TIDAK DIGUNAKAN** pada `pages/tentang.html` (schema `Person` ditempatkan di halaman utama `index.html`).


---

### Halaman 03. Keahlian (`pages/keahlian.html`)

**Bagian: Title Tag — 03. Keahlian**  
File: `pages/keahlian.html`  
Cari dengan Ctrl+F: `<title>`

KODE SAAT INI:
```html
<title>Keahlian &amp; Kompetensi — Bima Santosa</title>
```

KODE PENGGANTI:
```html
<title>GANTI_DENGAN_JUDUL_HALAMAN_UNIK — GANTI_NAMA_BRAND</title>
```
Yang boleh diubah: teks di dalam `<title>...</title>` (sinkronkan juga kunci `skills.metaTitle` di `assets/js/translations.js`).  
Pemeriksaan: buka halaman di browser dan cek judul pada tab.

**Bagian: Meta Description — 03. Keahlian**  
File: `pages/keahlian.html`  
Cari dengan Ctrl+F: `name="description"`

KODE SAAT INI:
```html
<meta name="description" content="Daftar keahlian, perangkat desain, spesialisasi editorial, serta kompetensi teknis digital Bima Santosa.">
```

KODE PENGGANTI:
```html
<meta name="description" content="GANTI_DENGAN_DESKRIPSI_UNIK_HALAMAN_INI">
```
Yang boleh diubah: hanya nilai atribut `content` (sinkronkan juga `skills.metaDesc` di `assets/js/translations.js`).  
Pemeriksaan: lihat View Page Source dan pastikan hanya ada satu tag `name="description"`.

**Bagian: Meta Robots & Canonical URL — 03. Keahlian**  
File: `pages/keahlian.html`  
Cari dengan Ctrl+F: `rel="canonical"`

KODE SAAT INI:
```html
<meta name="robots" content="index, follow">
<link rel="canonical" href="https://bimasantosa.example/pages/keahlian.html">
```

KODE PENGGANTI:
```html
<meta name="robots" content="index, follow">
<link rel="canonical" href="https://GANTI_DENGAN_DOMAIN_FINAL/pages/keahlian.html">
```
Yang boleh diubah: domain pada `href`. Jangan ganti `index, follow` menjadi `noindex` pada halaman produksi yang ingin diindeks.  
Pemeriksaan: pastikan `href` mengarah tepat ke URL HTTPS halaman ini sendiri.

**Bagian: Open Graph & Twitter Card — 03. Keahlian**  
File: `pages/keahlian.html`  
Cari dengan Ctrl+F: `property="og:title"`

KODE SAAT INI:
```html
<meta property="og:type" content="website">
<meta property="og:title" content="Keahlian &amp; Kompetensi — Bima Santosa">
<meta property="og:description" content="Kompetensi sistem merek, desain produk digital, editorial cetak, dan arah kreatif Bima Santosa.">
<meta property="og:url" content="https://bimasantosa.example/pages/keahlian.html">
<meta property="og:image" content="https://bimasantosa.example/assets/images/10-detail-spesimen-cetak.webp">
<meta name="twitter:card" content="summary_large_image">
```

KODE PENGGANTI:
```html
<meta property="og:type" content="website">
<meta property="og:title" content="Keahlian &amp; Kompetensi — GANTI_NAMA_BRAND">
<meta property="og:description" content="Kompetensi sistem merek, desain produk digital, editorial cetak, dan arah kreatif GANTI_NAMA_BRAND.">
<meta property="og:url" content="https://GANTI_DENGAN_DOMAIN_FINAL/pages/keahlian.html">
<meta property="og:image" content="https://GANTI_DENGAN_DOMAIN_FINAL/assets/images/10-detail-spesimen-cetak.webp">
<meta name="twitter:card" content="summary_large_image">
```
Yang boleh diubah: nilai `content` (judul, deskripsi, URL domain final, serta path `og:image`/`twitter:image`). Pertahankan tag `property` dan `name`.  
Pemeriksaan: uji URL publik menggunakan social link debugger setelah website live.

**Bagian: Favicon — 03. Keahlian**  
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
Catatan: cukup ganti isi file `favicon.svg` di root proyek agar tidak perlu mengubah path `href`. Jika memakai `.png`, ubah `type="image/png"` dan `href` sesuai nama file aktual.

**Bagian: Heading Utama (H1) — 03. Keahlian**  
File: `pages/keahlian.html`  
Cari dengan Ctrl+F: `<h1`

KODE SAAT INI:
```html
<h1 class="page-title" style="max-width:22ch;margin-bottom:20px" data-i18n="skills.title">Keseimbangan antara kepekaan kuratorial dan ketelitian eksekusi.</h1>
```

KODE PENGGANTI:
```html
<h1 class="page-title" style="max-width:22ch;margin-bottom:20px" data-i18n="skills.title">GANTI_DENGAN_HEADING_UTAMA_HALAMAN</h1>
```
Yang boleh diubah: teks di dalam tag (serta kunci `data-i18n` terkait di `assets/js/translations.js`). Jangan menghapus `class` atau atribut `data-i18n`. Pastikan hanya ada satu `<h1>` per halaman.  
Pemeriksaan: periksa ukuran dan wrapping judul di desktop & ponsel dalam mode ID dan EN.

**Bagian: Contoh Alt Text Gambar — 03. Keahlian**  
File: `pages/keahlian.html`  
Cari dengan Ctrl+F: `<img src="`

KODE SAAT INI:
```html
<img src="../assets/images/10-detail-spesimen-cetak.webp" alt="Detail halaman monograf cetak berdampingan dengan penggaris kuningan dan pulpen hijau zaitun" width="1000" height="750" loading="lazy">
```

KODE PENGGANTI:
```html
<img src="../assets/images/10-detail-spesimen-cetak.webp" alt="GANTI_DENGAN_DESKRIPSI_FOTO_YANG_AKURAT" width="1000" height="750" loading="lazy">
```
Yang boleh diubah: nilai `alt` (dan `src` jika mengganti nama file gambar). Pertahankan `loading`, `width`, dan `height`.  
Pemeriksaan: pastikan seluruh gambar tampil tajam dan tidak ada alt kosong pada gambar informatif.

**Bagian: Structured Data / JSON-LD — 03. Keahlian**  
Status: **TIDAK DIGUNAKAN** pada `pages/keahlian.html` (schema `Person` ditempatkan di halaman utama `index.html`).


---

### Halaman 04. Layanan (`pages/layanan.html`)

**Bagian: Title Tag — 04. Layanan**  
File: `pages/layanan.html`  
Cari dengan Ctrl+F: `<title>`

KODE SAAT INI:
```html
<title>Layanan Profesional — Bima Santosa</title>
```

KODE PENGGANTI:
```html
<title>GANTI_DENGAN_JUDUL_HALAMAN_UNIK — GANTI_NAMA_BRAND</title>
```
Yang boleh diubah: teks di dalam `<title>...</title>` (sinkronkan juga kunci `services.metaTitle` di `assets/js/translations.js`).  
Pemeriksaan: buka halaman di browser dan cek judul pada tab.

**Bagian: Meta Description — 04. Layanan**  
File: `pages/layanan.html`  
Cari dengan Ctrl+F: `name="description"`

KODE SAAT INI:
```html
<meta name="description" content="Layanan arah kreatif, identitas merek, desain flagship web, monograf cetak, dan konsultasi sistem desain oleh Bima Santosa.">
```

KODE PENGGANTI:
```html
<meta name="description" content="GANTI_DENGAN_DESKRIPSI_UNIK_HALAMAN_INI">
```
Yang boleh diubah: hanya nilai atribut `content` (sinkronkan juga `services.metaDesc` di `assets/js/translations.js`).  
Pemeriksaan: lihat View Page Source dan pastikan hanya ada satu tag `name="description"`.

**Bagian: Meta Robots & Canonical URL — 04. Layanan**  
File: `pages/layanan.html`  
Cari dengan Ctrl+F: `rel="canonical"`

KODE SAAT INI:
```html
<meta name="robots" content="index, follow">
<link rel="canonical" href="https://bimasantosa.example/pages/layanan.html">
```

KODE PENGGANTI:
```html
<meta name="robots" content="index, follow">
<link rel="canonical" href="https://GANTI_DENGAN_DOMAIN_FINAL/pages/layanan.html">
```
Yang boleh diubah: domain pada `href`. Jangan ganti `index, follow` menjadi `noindex` pada halaman produksi yang ingin diindeks.  
Pemeriksaan: pastikan `href` mengarah tepat ke URL HTTPS halaman ini sendiri.

**Bagian: Open Graph & Twitter Card — 04. Layanan**  
File: `pages/layanan.html`  
Cari dengan Ctrl+F: `property="og:title"`

KODE SAAT INI:
```html
<meta property="og:type" content="website">
<meta property="og:title" content="Layanan Profesional — Bima Santosa">
<meta property="og:description" content="Empat cakupan layanan kreatif terstruktur dari strategi identitas hingga penyerahan aset digital.">
<meta property="og:url" content="https://bimasantosa.example/pages/layanan.html">
<meta property="og:image" content="https://bimasantosa.example/assets/images/08-detail-keramik-terakota.webp">
<meta name="twitter:card" content="summary_large_image">
```

KODE PENGGANTI:
```html
<meta property="og:type" content="website">
<meta property="og:title" content="Layanan Profesional — GANTI_NAMA_BRAND">
<meta property="og:description" content="Empat cakupan layanan kreatif terstruktur dari strategi identitas hingga penyerahan aset digital.">
<meta property="og:url" content="https://GANTI_DENGAN_DOMAIN_FINAL/pages/layanan.html">
<meta property="og:image" content="https://GANTI_DENGAN_DOMAIN_FINAL/assets/images/08-detail-keramik-terakota.webp">
<meta name="twitter:card" content="summary_large_image">
```
Yang boleh diubah: nilai `content` (judul, deskripsi, URL domain final, serta path `og:image`/`twitter:image`). Pertahankan tag `property` dan `name`.  
Pemeriksaan: uji URL publik menggunakan social link debugger setelah website live.

**Bagian: Favicon — 04. Layanan**  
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
Catatan: cukup ganti isi file `favicon.svg` di root proyek agar tidak perlu mengubah path `href`. Jika memakai `.png`, ubah `type="image/png"` dan `href` sesuai nama file aktual.

**Bagian: Heading Utama (H1) — 04. Layanan**  
File: `pages/layanan.html`  
Cari dengan Ctrl+F: `<h1`

KODE SAAT INI:
```html
<h1 class="page-title" style="margin-bottom:20px" data-i18n="services.title">Pendampingan kreatif terstruktur dari strategi hingga penyerahan akhir.</h1>
```

KODE PENGGANTI:
```html
<h1 class="page-title" style="margin-bottom:20px" data-i18n="services.title">GANTI_DENGAN_HEADING_UTAMA_HALAMAN</h1>
```
Yang boleh diubah: teks di dalam tag (serta kunci `data-i18n` terkait di `assets/js/translations.js`). Jangan menghapus `class` atau atribut `data-i18n`. Pastikan hanya ada satu `<h1>` per halaman.  
Pemeriksaan: periksa ukuran dan wrapping judul di desktop & ponsel dalam mode ID dan EN.

**Bagian: Contoh Alt Text Gambar — 04. Layanan**  
File: `pages/layanan.html`  
Cari dengan Ctrl+F: `<img src="`

KODE SAAT INI:
```html
<img src="../assets/images/08-detail-keramik-terakota.webp" alt="Detail tiga bejana keramik terakota di atas meja batu travertine di studio Bima Santosa" width="1000" height="750" loading="lazy">
```

KODE PENGGANTI:
```html
<img src="../assets/images/08-detail-keramik-terakota.webp" alt="GANTI_DENGAN_DESKRIPSI_FOTO_YANG_AKURAT" width="1000" height="750" loading="lazy">
```
Yang boleh diubah: nilai `alt` (dan `src` jika mengganti nama file gambar). Pertahankan `loading`, `width`, dan `height`.  
Pemeriksaan: pastikan seluruh gambar tampil tajam dan tidak ada alt kosong pada gambar informatif.

**Bagian: Structured Data / JSON-LD — 04. Layanan**  
Status: **TIDAK DIGUNAKAN** pada `pages/layanan.html` (schema `Person` ditempatkan di halaman utama `index.html`).


---

### Halaman 05. Portofolio (`pages/portofolio.html`)

**Bagian: Title Tag — 05. Portofolio**  
File: `pages/portofolio.html`  
Cari dengan Ctrl+F: `<title>`

KODE SAAT INI:
```html
<title>Portofolio Proyek — Bima Santosa</title>
```

KODE PENGGANTI:
```html
<title>GANTI_DENGAN_JUDUL_HALAMAN_UNIK — GANTI_NAMA_BRAND</title>
```
Yang boleh diubah: teks di dalam `<title>...</title>` (sinkronkan juga kunci `port.metaTitle` di `assets/js/translations.js`).  
Pemeriksaan: buka halaman di browser dan cek judul pada tab.

**Bagian: Meta Description — 05. Portofolio**  
File: `pages/portofolio.html`  
Cari dengan Ctrl+F: `name="description"`

KODE SAAT INI:
```html
<meta name="description" content="Arsip proyek terpilih Bima Santosa mencakup identitas merek, pengalaman digital, editorial cetak, dan desain spasial.">
```

KODE PENGGANTI:
```html
<meta name="description" content="GANTI_DENGAN_DESKRIPSI_UNIK_HALAMAN_INI">
```
Yang boleh diubah: hanya nilai atribut `content` (sinkronkan juga `port.metaDesc` di `assets/js/translations.js`).  
Pemeriksaan: lihat View Page Source dan pastikan hanya ada satu tag `name="description"`.

**Bagian: Meta Robots & Canonical URL — 05. Portofolio**  
File: `pages/portofolio.html`  
Cari dengan Ctrl+F: `rel="canonical"`

KODE SAAT INI:
```html
<meta name="robots" content="index, follow">
<link rel="canonical" href="https://bimasantosa.example/pages/portofolio.html">
```

KODE PENGGANTI:
```html
<meta name="robots" content="index, follow">
<link rel="canonical" href="https://GANTI_DENGAN_DOMAIN_FINAL/pages/portofolio.html">
```
Yang boleh diubah: domain pada `href`. Jangan ganti `index, follow` menjadi `noindex` pada halaman produksi yang ingin diindeks.  
Pemeriksaan: pastikan `href` mengarah tepat ke URL HTTPS halaman ini sendiri.

**Bagian: Open Graph & Twitter Card — 05. Portofolio**  
File: `pages/portofolio.html`  
Cari dengan Ctrl+F: `property="og:title"`

KODE SAAT INI:
```html
<meta property="og:type" content="website">
<meta property="og:title" content="Portofolio Proyek — Bima Santosa">
<meta property="og:description" content="Delapan arsip proyek kuratorial lintas identitas merek, editorial, digital, dan spasial dengan galeri Lightbox.">
<meta property="og:url" content="https://bimasantosa.example/pages/portofolio.html">
<meta property="og:image" content="https://bimasantosa.example/assets/images/03-karsa-identitas-kemasan.webp">
<meta name="twitter:card" content="summary_large_image">
```

KODE PENGGANTI:
```html
<meta property="og:type" content="website">
<meta property="og:title" content="Portofolio Proyek — GANTI_NAMA_BRAND">
<meta property="og:description" content="Delapan arsip proyek kuratorial lintas identitas merek, editorial, digital, dan spasial dengan galeri Lightbox.">
<meta property="og:url" content="https://GANTI_DENGAN_DOMAIN_FINAL/pages/portofolio.html">
<meta property="og:image" content="https://GANTI_DENGAN_DOMAIN_FINAL/assets/images/03-karsa-identitas-kemasan.webp">
<meta name="twitter:card" content="summary_large_image">
```
Yang boleh diubah: nilai `content` (judul, deskripsi, URL domain final, serta path `og:image`/`twitter:image`). Pertahankan tag `property` dan `name`.  
Pemeriksaan: uji URL publik menggunakan social link debugger setelah website live.

**Bagian: Favicon — 05. Portofolio**  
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
Catatan: cukup ganti isi file `favicon.svg` di root proyek agar tidak perlu mengubah path `href`. Jika memakai `.png`, ubah `type="image/png"` dan `href` sesuai nama file aktual.

**Bagian: Heading Utama (H1) — 05. Portofolio**  
File: `pages/portofolio.html`  
Cari dengan Ctrl+F: `<h1`

KODE SAAT INI:
```html
<h1 class="page-title" style="max-width:20ch;margin-bottom:20px" data-i18n="port.title">Arsip karya terpilih dalam empat disiplin utama.</h1>
```

KODE PENGGANTI:
```html
<h1 class="page-title" style="max-width:20ch;margin-bottom:20px" data-i18n="port.title">GANTI_DENGAN_HEADING_UTAMA_HALAMAN</h1>
```
Yang boleh diubah: teks di dalam tag (serta kunci `data-i18n` terkait di `assets/js/translations.js`). Jangan menghapus `class` atau atribut `data-i18n`. Pastikan hanya ada satu `<h1>` per halaman.  
Pemeriksaan: periksa ukuran dan wrapping judul di desktop & ponsel dalam mode ID dan EN.

**Bagian: Contoh Alt Text Gambar — 05. Portofolio**  
File: `pages/portofolio.html`  
Cari dengan Ctrl+F: `<img src="`

KODE SAAT INI:
```html
<img src="../assets/images/03-karsa-identitas-kemasan.webp" alt="Kemasan rigid box terakota dan kartu katun Karsa Botanical" loading="lazy" width="1200" height="896">
```

KODE PENGGANTI:
```html
<img src="../assets/images/03-karsa-identitas-kemasan.webp" alt="GANTI_DENGAN_DESKRIPSI_FOTO_YANG_AKURAT" loading="lazy" width="1200" height="896">
```
Yang boleh diubah: nilai `alt` (dan `src` jika mengganti nama file gambar). Pertahankan `loading`, `width`, dan `height`.  
Pemeriksaan: pastikan seluruh gambar tampil tajam dan tidak ada alt kosong pada gambar informatif.

**Bagian: Structured Data / JSON-LD — 05. Portofolio**  
Status: **TIDAK DIGUNAKAN** pada `pages/portofolio.html` (schema `Person` ditempatkan di halaman utama `index.html`).


---

### Halaman 06. Studi Kasus (`pages/studi-kasus.html`)

**Bagian: Title Tag — 06. Studi Kasus**  
File: `pages/studi-kasus.html`  
Cari dengan Ctrl+F: `<title>`

KODE SAAT INI:
```html
<title>Detail Studi Kasus — Bima Santosa</title>
```

KODE PENGGANTI:
```html
<title>GANTI_DENGAN_JUDUL_HALAMAN_UNIK — GANTI_NAMA_BRAND</title>
```
Yang boleh diubah: teks di dalam `<title>...</title>` (sinkronkan juga kunci `case.metaTitle` di `assets/js/translations.js`).  
Pemeriksaan: buka halaman di browser dan cek judul pada tab.

**Bagian: Meta Description — 06. Studi Kasus**  
File: `pages/studi-kasus.html`  
Cari dengan Ctrl+F: `name="description"`

KODE SAAT INI:
```html
<meta name="description" content="Bedah mendalam latar belakang, tantangan, pendekatan kreatif, kontribusi, serta hasil terukur proyek pilihan Bima Santosa.">
```

KODE PENGGANTI:
```html
<meta name="description" content="GANTI_DENGAN_DESKRIPSI_UNIK_HALAMAN_INI">
```
Yang boleh diubah: hanya nilai atribut `content` (sinkronkan juga `case.metaDesc` di `assets/js/translations.js`).  
Pemeriksaan: lihat View Page Source dan pastikan hanya ada satu tag `name="description"`.

**Bagian: Meta Robots & Canonical URL — 06. Studi Kasus**  
File: `pages/studi-kasus.html`  
Cari dengan Ctrl+F: `rel="canonical"`

KODE SAAT INI:
```html
<meta name="robots" content="index, follow">
<link rel="canonical" href="https://bimasantosa.example/pages/studi-kasus.html">
```

KODE PENGGANTI:
```html
<meta name="robots" content="index, follow">
<link rel="canonical" href="https://GANTI_DENGAN_DOMAIN_FINAL/pages/studi-kasus.html">
```
Yang boleh diubah: domain pada `href`. Jangan ganti `index, follow` menjadi `noindex` pada halaman produksi yang ingin diindeks.  
Pemeriksaan: pastikan `href` mengarah tepat ke URL HTTPS halaman ini sendiri.

**Bagian: Open Graph & Twitter Card — 06. Studi Kasus**  
File: `pages/studi-kasus.html`  
Cari dengan Ctrl+F: `property="og:title"`

KODE SAAT INI:
```html
<meta property="og:type" content="article">
<meta property="og:title" content="Detail Studi Kasus — Bima Santosa">
<meta property="og:description" content="Tiga monograf studi kasus mendalam: Karsa Botanical, Paviliun Nusa, dan Katalog Senja.">
<meta property="og:url" content="https://bimasantosa.example/pages/studi-kasus.html">
<meta property="og:image" content="https://bimasantosa.example/assets/images/09-detail-fasa-breeze-block.webp">
<meta name="twitter:card" content="summary_large_image">
```

KODE PENGGANTI:
```html
<meta property="og:type" content="article">
<meta property="og:title" content="Detail Studi Kasus — GANTI_NAMA_BRAND">
<meta property="og:description" content="Tiga monograf studi kasus mendalam: Karsa Botanical, Paviliun Nusa, dan Katalog Senja.">
<meta property="og:url" content="https://GANTI_DENGAN_DOMAIN_FINAL/pages/studi-kasus.html">
<meta property="og:image" content="https://GANTI_DENGAN_DOMAIN_FINAL/assets/images/09-detail-fasa-breeze-block.webp">
<meta name="twitter:card" content="summary_large_image">
```
Yang boleh diubah: nilai `content` (judul, deskripsi, URL domain final, serta path `og:image`/`twitter:image`). Pertahankan tag `property` dan `name`.  
Pemeriksaan: uji URL publik menggunakan social link debugger setelah website live.

**Bagian: Favicon — 06. Studi Kasus**  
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
Catatan: cukup ganti isi file `favicon.svg` di root proyek agar tidak perlu mengubah path `href`. Jika memakai `.png`, ubah `type="image/png"` dan `href` sesuai nama file aktual.

**Bagian: Heading Utama (H1) — 06. Studi Kasus**  
File: `pages/studi-kasus.html`  
Cari dengan Ctrl+F: `<h1`

KODE SAAT INI:
```html
<h1 class="page-title" style="max-width:22ch;margin-bottom:20px" data-i18n="case.title">Dokumentasi mendalam di balik setiap keputusan desain.</h1>
```

KODE PENGGANTI:
```html
<h1 class="page-title" style="max-width:22ch;margin-bottom:20px" data-i18n="case.title">GANTI_DENGAN_HEADING_UTAMA_HALAMAN</h1>
```
Yang boleh diubah: teks di dalam tag (serta kunci `data-i18n` terkait di `assets/js/translations.js`). Jangan menghapus `class` atau atribut `data-i18n`. Pastikan hanya ada satu `<h1>` per halaman.  
Pemeriksaan: periksa ukuran dan wrapping judul di desktop & ponsel dalam mode ID dan EN.

**Bagian: Contoh Alt Text Gambar — 06. Studi Kasus**  
File: `pages/studi-kasus.html`  
Cari dengan Ctrl+F: `<img src="`

KODE SAAT INI:
```html
<img src="../assets/images/03-karsa-identitas-kemasan.webp" alt="Sistem kemasan kotak kaku terakota dan kartu katun Karsa Botanical" width="1200" height="896">
```

KODE PENGGANTI:
```html
<img src="../assets/images/03-karsa-identitas-kemasan.webp" alt="GANTI_DENGAN_DESKRIPSI_FOTO_YANG_AKURAT" width="1200" height="896">
```
Yang boleh diubah: nilai `alt` (dan `src` jika mengganti nama file gambar). Pertahankan `loading`, `width`, dan `height`.  
Pemeriksaan: pastikan seluruh gambar tampil tajam dan tidak ada alt kosong pada gambar informatif.

**Bagian: Structured Data / JSON-LD — 06. Studi Kasus**  
Status: **TIDAK DIGUNAKAN** pada `pages/studi-kasus.html` (schema `Person` ditempatkan di halaman utama `index.html`).


---

### Halaman 07. Pengalaman (`pages/pengalaman.html`)

**Bagian: Title Tag — 07. Pengalaman**  
File: `pages/pengalaman.html`  
Cari dengan Ctrl+F: `<title>`

KODE SAAT INI:
```html
<title>Pengalaman Kerja — Bima Santosa</title>
```

KODE PENGGANTI:
```html
<title>GANTI_DENGAN_JUDUL_HALAMAN_UNIK — GANTI_NAMA_BRAND</title>
```
Yang boleh diubah: teks di dalam `<title>...</title>` (sinkronkan juga kunci `exp.metaTitle` di `assets/js/translations.js`).  
Pemeriksaan: buka halaman di browser dan cek judul pada tab.

**Bagian: Meta Description — 07. Pengalaman**  
File: `pages/pengalaman.html`  
Cari dengan Ctrl+F: `name="description"`

KODE SAAT INI:
```html
<meta name="description" content="Riwayat karier, posisi kepemimpinan kreatif, tanggung jawab, dan pencapaian profesional Bima Santosa sejak 2016.">
```

KODE PENGGANTI:
```html
<meta name="description" content="GANTI_DENGAN_DESKRIPSI_UNIK_HALAMAN_INI">
```
Yang boleh diubah: hanya nilai atribut `content` (sinkronkan juga `exp.metaDesc` di `assets/js/translations.js`).  
Pemeriksaan: lihat View Page Source dan pastikan hanya ada satu tag `name="description"`.

**Bagian: Meta Robots & Canonical URL — 07. Pengalaman**  
File: `pages/pengalaman.html`  
Cari dengan Ctrl+F: `rel="canonical"`

KODE SAAT INI:
```html
<meta name="robots" content="index, follow">
<link rel="canonical" href="https://bimasantosa.example/pages/pengalaman.html">
```

KODE PENGGANTI:
```html
<meta name="robots" content="index, follow">
<link rel="canonical" href="https://GANTI_DENGAN_DOMAIN_FINAL/pages/pengalaman.html">
```
Yang boleh diubah: domain pada `href`. Jangan ganti `index, follow` menjadi `noindex` pada halaman produksi yang ingin diindeks.  
Pemeriksaan: pastikan `href` mengarah tepat ke URL HTTPS halaman ini sendiri.

**Bagian: Open Graph & Twitter Card — 07. Pengalaman**  
File: `pages/pengalaman.html`  
Cari dengan Ctrl+F: `property="og:title"`

KODE SAAT INI:
```html
<meta property="og:type" content="profile">
<meta property="og:title" content="Pengalaman Kerja — Bima Santosa">
<meta property="og:description" content="Garis waktu perjalanan karier dan tanggung jawab kreatif Bima Santosa sejak 2016.">
<meta property="og:url" content="https://bimasantosa.example/pages/pengalaman.html">
<meta property="og:image" content="https://bimasantosa.example/assets/images/13-detail-pita-zaitun-kotak.webp">
<meta name="twitter:card" content="summary_large_image">
```

KODE PENGGANTI:
```html
<meta property="og:type" content="profile">
<meta property="og:title" content="Pengalaman Kerja — GANTI_NAMA_BRAND">
<meta property="og:description" content="Garis waktu perjalanan karier dan tanggung jawab kreatif GANTI_NAMA_BRAND sejak 2016.">
<meta property="og:url" content="https://GANTI_DENGAN_DOMAIN_FINAL/pages/pengalaman.html">
<meta property="og:image" content="https://GANTI_DENGAN_DOMAIN_FINAL/assets/images/13-detail-pita-zaitun-kotak.webp">
<meta name="twitter:card" content="summary_large_image">
```
Yang boleh diubah: nilai `content` (judul, deskripsi, URL domain final, serta path `og:image`/`twitter:image`). Pertahankan tag `property` dan `name`.  
Pemeriksaan: uji URL publik menggunakan social link debugger setelah website live.

**Bagian: Favicon — 07. Pengalaman**  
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
Catatan: cukup ganti isi file `favicon.svg` di root proyek agar tidak perlu mengubah path `href`. Jika memakai `.png`, ubah `type="image/png"` dan `href` sesuai nama file aktual.

**Bagian: Heading Utama (H1) — 07. Pengalaman**  
File: `pages/pengalaman.html`  
Cari dengan Ctrl+F: `<h1`

KODE SAAT INI:
```html
<h1 class="page-title" style="margin-bottom:20px" data-i18n="exp.title">Satu dekade membangun bahasa visual lintas studio dan industri.</h1>
```

KODE PENGGANTI:
```html
<h1 class="page-title" style="margin-bottom:20px" data-i18n="exp.title">GANTI_DENGAN_HEADING_UTAMA_HALAMAN</h1>
```
Yang boleh diubah: teks di dalam tag (serta kunci `data-i18n` terkait di `assets/js/translations.js`). Jangan menghapus `class` atau atribut `data-i18n`. Pastikan hanya ada satu `<h1>` per halaman.  
Pemeriksaan: periksa ukuran dan wrapping judul di desktop & ponsel dalam mode ID dan EN.

**Bagian: Structured Data / JSON-LD — 07. Pengalaman**  
Status: **TIDAK DIGUNAKAN** pada `pages/pengalaman.html` (schema `Person` ditempatkan di halaman utama `index.html`).


---

### Halaman 08. Pendidikan (`pages/pendidikan.html`)

**Bagian: Title Tag — 08. Pendidikan**  
File: `pages/pendidikan.html`  
Cari dengan Ctrl+F: `<title>`

KODE SAAT INI:
```html
<title>Pendidikan &amp; Sertifikasi — Bima Santosa</title>
```

KODE PENGGANTI:
```html
<title>GANTI_DENGAN_JUDUL_HALAMAN_UNIK — GANTI_NAMA_BRAND</title>
```
Yang boleh diubah: teks di dalam `<title>...</title>` (sinkronkan juga kunci `edu.metaTitle` di `assets/js/translations.js`).  
Pemeriksaan: buka halaman di browser dan cek judul pada tab.

**Bagian: Meta Description — 08. Pendidikan**  
File: `pages/pendidikan.html`  
Cari dengan Ctrl+F: `name="description"`

KODE SAAT INI:
```html
<meta name="description" content="Latar belakang akademik, pelatihan spesialis, sertifikasi profesional, pameran, dan penghargaan Bima Santosa.">
```

KODE PENGGANTI:
```html
<meta name="description" content="GANTI_DENGAN_DESKRIPSI_UNIK_HALAMAN_INI">
```
Yang boleh diubah: hanya nilai atribut `content` (sinkronkan juga `edu.metaDesc` di `assets/js/translations.js`).  
Pemeriksaan: lihat View Page Source dan pastikan hanya ada satu tag `name="description"`.

**Bagian: Meta Robots & Canonical URL — 08. Pendidikan**  
File: `pages/pendidikan.html`  
Cari dengan Ctrl+F: `rel="canonical"`

KODE SAAT INI:
```html
<meta name="robots" content="index, follow">
<link rel="canonical" href="https://bimasantosa.example/pages/pendidikan.html">
```

KODE PENGGANTI:
```html
<meta name="robots" content="index, follow">
<link rel="canonical" href="https://GANTI_DENGAN_DOMAIN_FINAL/pages/pendidikan.html">
```
Yang boleh diubah: domain pada `href`. Jangan ganti `index, follow` menjadi `noindex` pada halaman produksi yang ingin diindeks.  
Pemeriksaan: pastikan `href` mengarah tepat ke URL HTTPS halaman ini sendiri.

**Bagian: Open Graph & Twitter Card — 08. Pendidikan**  
File: `pages/pendidikan.html`  
Cari dengan Ctrl+F: `property="og:title"`

KODE SAAT INI:
```html
<meta property="og:type" content="website">
<meta property="og:title" content="Pendidikan &amp; Sertifikasi — Bima Santosa">
<meta property="og:description" content="Riwayat pendidikan formal, workshop kuratorial, dan rekognisi pameran Bima Santosa.">
<meta property="og:url" content="https://bimasantosa.example/pages/pendidikan.html">
<meta property="og:image" content="https://bimasantosa.example/assets/images/05-monograf-buku-editorial.webp">
<meta name="twitter:card" content="summary_large_image">
```

KODE PENGGANTI:
```html
<meta property="og:type" content="website">
<meta property="og:title" content="Pendidikan &amp; Sertifikasi — GANTI_NAMA_BRAND">
<meta property="og:description" content="Riwayat pendidikan formal, workshop kuratorial, dan rekognisi pameran GANTI_NAMA_BRAND.">
<meta property="og:url" content="https://GANTI_DENGAN_DOMAIN_FINAL/pages/pendidikan.html">
<meta property="og:image" content="https://GANTI_DENGAN_DOMAIN_FINAL/assets/images/05-monograf-buku-editorial.webp">
<meta name="twitter:card" content="summary_large_image">
```
Yang boleh diubah: nilai `content` (judul, deskripsi, URL domain final, serta path `og:image`/`twitter:image`). Pertahankan tag `property` dan `name`.  
Pemeriksaan: uji URL publik menggunakan social link debugger setelah website live.

**Bagian: Favicon — 08. Pendidikan**  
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
Catatan: cukup ganti isi file `favicon.svg` di root proyek agar tidak perlu mengubah path `href`. Jika memakai `.png`, ubah `type="image/png"` dan `href` sesuai nama file aktual.

**Bagian: Heading Utama (H1) — 08. Pendidikan**  
File: `pages/pendidikan.html`  
Cari dengan Ctrl+F: `<h1`

KODE SAAT INI:
```html
<h1 class="page-title" style="max-width:22ch;margin-bottom:20px" data-i18n="edu.title">Fondasi akademik, pelatihan berkelanjutan, dan apresiasi industri.</h1>
```

KODE PENGGANTI:
```html
<h1 class="page-title" style="max-width:22ch;margin-bottom:20px" data-i18n="edu.title">GANTI_DENGAN_HEADING_UTAMA_HALAMAN</h1>
```
Yang boleh diubah: teks di dalam tag (serta kunci `data-i18n` terkait di `assets/js/translations.js`). Jangan menghapus `class` atau atribut `data-i18n`. Pastikan hanya ada satu `<h1>` per halaman.  
Pemeriksaan: periksa ukuran dan wrapping judul di desktop & ponsel dalam mode ID dan EN.

**Bagian: Contoh Alt Text Gambar — 08. Pendidikan**  
File: `pages/pendidikan.html`  
Cari dengan Ctrl+F: `<img src="`

KODE SAAT INI:
```html
<img src="../assets/images/05-monograf-buku-editorial.webp" alt="Buku monograf arsitektur terbuka pada permukaan linen alami" width="1200" height="896" loading="lazy">
```

KODE PENGGANTI:
```html
<img src="../assets/images/05-monograf-buku-editorial.webp" alt="GANTI_DENGAN_DESKRIPSI_FOTO_YANG_AKURAT" width="1200" height="896" loading="lazy">
```
Yang boleh diubah: nilai `alt` (dan `src` jika mengganti nama file gambar). Pertahankan `loading`, `width`, dan `height`.  
Pemeriksaan: pastikan seluruh gambar tampil tajam dan tidak ada alt kosong pada gambar informatif.

**Bagian: Structured Data / JSON-LD — 08. Pendidikan**  
Status: **TIDAK DIGUNAKAN** pada `pages/pendidikan.html` (schema `Person` ditempatkan di halaman utama `index.html`).


---

### Halaman 09. Proses Kerja (`pages/proses.html`)

**Bagian: Title Tag — 09. Proses Kerja**  
File: `pages/proses.html`  
Cari dengan Ctrl+F: `<title>`

KODE SAAT INI:
```html
<title>Proses Kerja — Bima Santosa</title>
```

KODE PENGGANTI:
```html
<title>GANTI_DENGAN_JUDUL_HALAMAN_UNIK — GANTI_NAMA_BRAND</title>
```
Yang boleh diubah: teks di dalam `<title>...</title>` (sinkronkan juga kunci `proc.metaTitle` di `assets/js/translations.js`).  
Pemeriksaan: buka halaman di browser dan cek judul pada tab.

**Bagian: Meta Description — 09. Proses Kerja**  
File: `pages/proses.html`  
Cari dengan Ctrl+F: `name="description"`

KODE SAAT INI:
```html
<meta name="description" content="Tahapan kerja terstruktur mulai dari briefing, eksplorasi konsep, pengerjaan, review terarah, hingga penyerahan aset akhir.">
```

KODE PENGGANTI:
```html
<meta name="description" content="GANTI_DENGAN_DESKRIPSI_UNIK_HALAMAN_INI">
```
Yang boleh diubah: hanya nilai atribut `content` (sinkronkan juga `proc.metaDesc` di `assets/js/translations.js`).  
Pemeriksaan: lihat View Page Source dan pastikan hanya ada satu tag `name="description"`.

**Bagian: Meta Robots & Canonical URL — 09. Proses Kerja**  
File: `pages/proses.html`  
Cari dengan Ctrl+F: `rel="canonical"`

KODE SAAT INI:
```html
<meta name="robots" content="index, follow">
<link rel="canonical" href="https://bimasantosa.example/pages/proses.html">
```

KODE PENGGANTI:
```html
<meta name="robots" content="index, follow">
<link rel="canonical" href="https://GANTI_DENGAN_DOMAIN_FINAL/pages/proses.html">
```
Yang boleh diubah: domain pada `href`. Jangan ganti `index, follow` menjadi `noindex` pada halaman produksi yang ingin diindeks.  
Pemeriksaan: pastikan `href` mengarah tepat ke URL HTTPS halaman ini sendiri.

**Bagian: Open Graph & Twitter Card — 09. Proses Kerja**  
File: `pages/proses.html`  
Cari dengan Ctrl+F: `property="og:title"`

KODE SAAT INI:
```html
<meta property="og:type" content="website">
<meta property="og:title" content="Proses Kerja — Bima Santosa">
<meta property="og:description" content="Lima fase metodologi kreatif transparan: Briefing, Konsep, Pengerjaan, Review, dan Penyerahan.">
<meta property="og:url" content="https://bimasantosa.example/pages/proses.html">
<meta property="og:image" content="https://bimasantosa.example/assets/images/02-studio-ruang-kerja.webp">
<meta name="twitter:card" content="summary_large_image">
```

KODE PENGGANTI:
```html
<meta property="og:type" content="website">
<meta property="og:title" content="Proses Kerja — GANTI_NAMA_BRAND">
<meta property="og:description" content="Lima fase metodologi kreatif transparan: Briefing, Konsep, Pengerjaan, Review, dan Penyerahan.">
<meta property="og:url" content="https://GANTI_DENGAN_DOMAIN_FINAL/pages/proses.html">
<meta property="og:image" content="https://GANTI_DENGAN_DOMAIN_FINAL/assets/images/02-studio-ruang-kerja.webp">
<meta name="twitter:card" content="summary_large_image">
```
Yang boleh diubah: nilai `content` (judul, deskripsi, URL domain final, serta path `og:image`/`twitter:image`). Pertahankan tag `property` dan `name`.  
Pemeriksaan: uji URL publik menggunakan social link debugger setelah website live.

**Bagian: Favicon — 09. Proses Kerja**  
File: `pages/proses.html`  
Cari dengan Ctrl+F: `rel="icon"`

KODE SAAT INI:
```html
<link rel="icon" type="image/svg+xml" href="../favicon.svg">
```

KODE PENGGANTI:
```html
<link rel="icon" type="image/svg+xml" href="../favicon.svg">
```
Catatan: cukup ganti isi file `favicon.svg` di root proyek agar tidak perlu mengubah path `href`. Jika memakai `.png`, ubah `type="image/png"` dan `href` sesuai nama file aktual.

**Bagian: Heading Utama (H1) — 09. Proses Kerja**  
File: `pages/proses.html`  
Cari dengan Ctrl+F: `<h1`

KODE SAAT INI:
```html
<h1 class="page-title" style="max-width:22ch;margin-bottom:20px" data-i18n="proc.title">Lima tahapan kerja yang tenang, transparan, dan terukur.</h1>
```

KODE PENGGANTI:
```html
<h1 class="page-title" style="max-width:22ch;margin-bottom:20px" data-i18n="proc.title">GANTI_DENGAN_HEADING_UTAMA_HALAMAN</h1>
```
Yang boleh diubah: teks di dalam tag (serta kunci `data-i18n` terkait di `assets/js/translations.js`). Jangan menghapus `class` atau atribut `data-i18n`. Pastikan hanya ada satu `<h1>` per halaman.  
Pemeriksaan: periksa ukuran dan wrapping judul di desktop & ponsel dalam mode ID dan EN.

**Bagian: Contoh Alt Text Gambar — 09. Proses Kerja**  
File: `pages/proses.html`  
Cari dengan Ctrl+F: `<img src="`

KODE SAAT INI:
```html
<img src="../assets/images/02-studio-ruang-kerja.webp" alt="Suasana meja kerja travertine dan rak buku referensi di studio Bima Santosa" width="1200" height="896" loading="lazy">
```

KODE PENGGANTI:
```html
<img src="../assets/images/02-studio-ruang-kerja.webp" alt="GANTI_DENGAN_DESKRIPSI_FOTO_YANG_AKURAT" width="1200" height="896" loading="lazy">
```
Yang boleh diubah: nilai `alt` (dan `src` jika mengganti nama file gambar). Pertahankan `loading`, `width`, dan `height`.  
Pemeriksaan: pastikan seluruh gambar tampil tajam dan tidak ada alt kosong pada gambar informatif.

**Bagian: Structured Data / JSON-LD — 09. Proses Kerja**  
Status: **TIDAK DIGUNAKAN** pada `pages/proses.html` (schema `Person` ditempatkan di halaman utama `index.html`).


---

### Halaman 10. Klien & Kontak (`pages/klien.html`)

**Bagian: Title Tag — 10. Klien & Kontak**  
File: `pages/klien.html`  
Cari dengan Ctrl+F: `<title>`

KODE SAAT INI:
```html
<title>Klien, Kolaborasi &amp; Kontak — Bima Santosa</title>
```

KODE PENGGANTI:
```html
<title>GANTI_DENGAN_JUDUL_HALAMAN_UNIK — GANTI_NAMA_BRAND</title>
```
Yang boleh diubah: teks di dalam `<title>...</title>` (sinkronkan juga kunci `cli.metaTitle` di `assets/js/translations.js`).  
Pemeriksaan: buka halaman di browser dan cek judul pada tab.

**Bagian: Meta Description — 10. Klien & Kontak**  
File: `pages/klien.html`  
Cari dengan Ctrl+F: `name="description"`

KODE SAAT INI:
```html
<meta name="description" content="Daftar klien dan kolaborator, ulasan klien, formulir diskusi proyek, peta lokasi studio demo, dan tautan kontak Bima Santosa.">
```

KODE PENGGANTI:
```html
<meta name="description" content="GANTI_DENGAN_DESKRIPSI_UNIK_HALAMAN_INI">
```
Yang boleh diubah: hanya nilai atribut `content` (sinkronkan juga `cli.metaDesc` di `assets/js/translations.js`).  
Pemeriksaan: lihat View Page Source dan pastikan hanya ada satu tag `name="description"`.

**Bagian: Meta Robots & Canonical URL — 10. Klien & Kontak**  
File: `pages/klien.html`  
Cari dengan Ctrl+F: `rel="canonical"`

KODE SAAT INI:
```html
<meta name="robots" content="index, follow">
<link rel="canonical" href="https://bimasantosa.example/pages/klien.html">
```

KODE PENGGANTI:
```html
<meta name="robots" content="index, follow">
<link rel="canonical" href="https://GANTI_DENGAN_DOMAIN_FINAL/pages/klien.html">
```
Yang boleh diubah: domain pada `href`. Jangan ganti `index, follow` menjadi `noindex` pada halaman produksi yang ingin diindeks.  
Pemeriksaan: pastikan `href` mengarah tepat ke URL HTTPS halaman ini sendiri.

**Bagian: Open Graph & Twitter Card — 10. Klien & Kontak**  
File: `pages/klien.html`  
Cari dengan Ctrl+F: `property="og:title"`

KODE SAAT INI:
```html
<meta property="og:type" content="website">
<meta property="og:title" content="Klien, Kolaborasi &amp; Kontak — Bima Santosa">
<meta property="og:description" content="Hubungi Bima Santosa untuk diskusi proyek identitas merek, monograf editorial, dan website flagship.">
<meta property="og:url" content="https://bimasantosa.example/pages/klien.html">
<meta property="og:image" content="https://bimasantosa.example/assets/images/11-detail-espresso-batu-zaitun.webp">
<meta name="twitter:card" content="summary_large_image">
```

KODE PENGGANTI:
```html
<meta property="og:type" content="website">
<meta property="og:title" content="Klien, Kolaborasi &amp; Kontak — GANTI_NAMA_BRAND">
<meta property="og:description" content="Hubungi GANTI_NAMA_BRAND untuk diskusi proyek identitas merek, monograf editorial, dan website flagship.">
<meta property="og:url" content="https://GANTI_DENGAN_DOMAIN_FINAL/pages/klien.html">
<meta property="og:image" content="https://GANTI_DENGAN_DOMAIN_FINAL/assets/images/11-detail-espresso-batu-zaitun.webp">
<meta name="twitter:card" content="summary_large_image">
```
Yang boleh diubah: nilai `content` (judul, deskripsi, URL domain final, serta path `og:image`/`twitter:image`). Pertahankan tag `property` dan `name`.  
Pemeriksaan: uji URL publik menggunakan social link debugger setelah website live.

**Bagian: Favicon — 10. Klien & Kontak**  
File: `pages/klien.html`  
Cari dengan Ctrl+F: `rel="icon"`

KODE SAAT INI:
```html
<link rel="icon" type="image/svg+xml" href="../favicon.svg">
```

KODE PENGGANTI:
```html
<link rel="icon" type="image/svg+xml" href="../favicon.svg">
```
Catatan: cukup ganti isi file `favicon.svg` di root proyek agar tidak perlu mengubah path `href`. Jika memakai `.png`, ubah `type="image/png"` dan `href` sesuai nama file aktual.

**Bagian: Heading Utama (H1) — 10. Klien & Kontak**  
File: `pages/klien.html`  
Cari dengan Ctrl+F: `<h1`

KODE SAAT INI:
```html
<h1 class="page-title" style="max-width:22ch;margin-bottom:20px" data-i18n="cli.title">Mitra kolaborasi terpilih &amp; korespondensi studio.</h1>
```

KODE PENGGANTI:
```html
<h1 class="page-title" style="max-width:22ch;margin-bottom:20px" data-i18n="cli.title">GANTI_DENGAN_HEADING_UTAMA_HALAMAN</h1>
```
Yang boleh diubah: teks di dalam tag (serta kunci `data-i18n` terkait di `assets/js/translations.js`). Jangan menghapus `class` atau atribut `data-i18n`. Pastikan hanya ada satu `<h1>` per halaman.  
Pemeriksaan: periksa ukuran dan wrapping judul di desktop & ponsel dalam mode ID dan EN.

**Bagian: Contoh Alt Text Gambar — 10. Klien & Kontak**  
File: `pages/klien.html`  
Cari dengan Ctrl+F: `<img src="`

KODE SAAT INI:
```html
<img src="../assets/images/11-detail-espresso-batu-zaitun.webp" alt="Cangkir espresso terakota di atas tatakan travertine di sudut studio" width="1000" height="750" loading="lazy">
```

KODE PENGGANTI:
```html
<img src="../assets/images/11-detail-espresso-batu-zaitun.webp" alt="GANTI_DENGAN_DESKRIPSI_FOTO_YANG_AKURAT" width="1000" height="750" loading="lazy">
```
Yang boleh diubah: nilai `alt` (dan `src` jika mengganti nama file gambar). Pertahankan `loading`, `width`, dan `height`.  
Pemeriksaan: pastikan seluruh gambar tampil tajam dan tidak ada alt kosong pada gambar informatif.

**Bagian: Structured Data / JSON-LD — 10. Klien & Kontak**  
Status: **TIDAK DIGUNAKAN** pada `pages/klien.html` (schema `Person` ditempatkan di halaman utama `index.html`).


---

## 4. Penggantian File SEO Teknis (`sitemap.xml` & `robots.txt`)

**File:** `sitemap.xml`  
Cari dengan Ctrl+F: `bimasantosa.example`

Ganti seluruh `https://bimasantosa.example` dengan domain produksi HTTPS Anda, lalu perbarui tanggal `<lastmod>` jika isi halaman berubah.

**File:** `robots.txt`  
KODE SAAT INI:
```text
# GANTI https://bimasantosa.example dengan domain final Anda
User-agent: *
Allow: /

Sitemap: https://bimasantosa.example/sitemap.xml
```
Ganti `https://bimasantosa.example/sitemap.xml` dengan URL sitemap final Anda.

---

## 5. Penggantian Nomor WhatsApp di JavaScript

**File:** `assets/js/main.js`  
Cari dengan Ctrl+F: `WA_PHONE`

Ubah baris:
```javascript
var WA_PHONE = '6281234567890'; // GANTI dengan nomor WhatsApp asli (format internasional tanpa +)
```
Pastikan Anda juga mengganti atribut fallback `href="https://wa.me/6281234567890"` pada seluruh 10 file HTML agar tautan tetap berfungsi meskipun JavaScript dimatikan.
