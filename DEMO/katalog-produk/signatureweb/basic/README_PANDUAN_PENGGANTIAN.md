# PANDUAN PENGGANTIAN WEBSITE DEMO KE WEBSITE PELANGGAN — KATALOG KARSA

Dokumen ini menjelaskan secara spesifik seluruh elemen yang perlu diganti, diisi, atau diperiksa pada website statis **Katalog Karsa** (D081 · Signature Web Basic · 8 halaman · 10 foto). Seluruh path file dan potongan kode HTML di bawah diambil langsung dari file final proyek ini.

**Arti Label Status:**
- **WAJIB DIGANTI** — data contoh demo yang harus diganti dengan data pelanggan asli.
- **OPSIONAL** — dapat disesuaikan jika pelanggan menginginkan.
- **SUDAH DIKONFIGURASI** — sudah terpasang dan bekerja penuh secara statis.
- **BUTUH PIHAK KETIGA** — memerlukan akun, domain, atau layanan eksternal.
- **TIDAK DIGUNAKAN** — tidak ada pada implementasi paket ini.

---

## 1. Identitas & Branding

| Item / Bagian | Status | Data yang Harus Disiapkan | Lokasi File Aktual | Cara Mengganti / Mengonfigurasi | Cara Memeriksa Hasilnya |
|---------------|--------|---------------------------|--------------------|----------------------------------|-------------------------|
| Nama brand & wordmark | WAJIB DIGANTI | Nama brand resmi pelanggan | `assets/js/translations.js` (`KARSA_CONFIG.brandName`, `KARSA_I18N`), `index.html`, dan 7 file `pages/*.html` (header `<span class="brand-wordmark">`, footer, title, JSON-LD) | Gunakan *Find & Replace* lintas file untuk `Katalog Karsa` | Cek tab browser, header, footer, dan mobile drawer di semua 8 halaman. |
| Monogram logo & favicon | WAJIB DIGANTI | File SVG logo/ikon pelanggan (persegi 64×64) | `favicon.svg` + SVG inline di `.brand-mark` pada 8 file HTML | Ganti isi `favicon.svg` dan path `<svg>` di `<a class="brand-mark">` tiap HTML | Refresh browser dan cek ikon tab serta sudut kiri atas header. |
| Palet warna & tipografi | OPSIONAL | Kode warna HEX brand & font pilihan | `assets/css/style.css` blok `:root` | Ubah nilai `--navy-900`, `--accent-ice`, `--accent-deep`, `--font-display`, `--font-body` | Cek kontras teks terhadap latar minimal 4.5:1 di desktop & HP. |

---

## 2. Konten Website & Sistem Bilingual (ID / EN)

| Item / Bagian | Status | Data yang Harus Disiapkan | Lokasi File Aktual | Cara Mengganti / Mengonfigurasi | Cara Memeriksa Hasilnya |
|---------------|--------|---------------------------|--------------------|----------------------------------|-------------------------|
| Kamus teks UI & copy halaman (ID & EN) | WAJIB DIGANTI | Copy asli Bahasa Indonesia dan padanan Bahasa Inggris | `assets/js/translations.js` objek `KARSA_I18N.id` dan `KARSA_I18N.en` | Edit nilai di sebelah kanan setiap *key* tanpa menghapus nama *key* (contoh: `'home.heroTitle'`) | Buka halaman, klik `ID` lalu `EN`; pastikan tidak ada teks tertinggal dalam bahasa lain. |
| Bahasa default saat pertama dibuka | SUDAH DIKONFIGURASI | — | `assets/js/main.js` fungsi `getLang()` | Default mengembalikan `'id'`. Jika ingin EN sebagai default, ubah `return 'id';` menjadi `return 'en';` | Hapus `localStorage` (`karsa_lang`), muat ulang halaman; bahasa awal harus sesuai. |
| Teks statis fallback di HTML | WAJIB DIGANTI | Copy Bahasa Indonesia yang selaras dengan `KARSA_I18N.id` | `index.html` dan `pages/*.html` | Selaraskan teks di dalam elemen ber-atribut `data-i18n="..."` agar crawler non-JS membaca copy asli | Nonaktifkan JS sementara di DevTools atau *View Page Source* untuk memverifikasi teks default. |

> **Penting:** Perubahan `<title>` dan `<meta name="description">` secara dinamis oleh tombol `EN` hanya berjalan di browser (sisi klien). Crawler tanpa JS hanya membaca metadata Bahasa Indonesia di dalam file HTML.

---

## 3. Foto, Aset Visual & Alt Text (Batas Maksimal 10 Foto)

Website ini memuat **tepat 10 file foto lokal** di folder `assets/images/`. Pertahankan jumlah file tetap 10 agar sesuai kuota paket.

| No | File Aktual | Fungsi / Penempatan | Rekomendasi Ukuran & Rasio | Status | Catatan Lisensi |
|----|-------------|---------------------|----------------------------|--------|-----------------|
| 01 | `assets/images/01-hero-koleksi-karsa.jpg` | Hero Beranda, Kit P-05, OG Image Home/Katalog, Kategori 5 | `1376×768` (16:9) | WAJIB DIGANTI | Aset ilustrasi demo lokal. |
| 02 | `assets/images/02-lampu-meja-sendi.jpg` | Produk K-01, Kategori 1, Unggulan, Promo Bundel A, OG Detail/Unggulan | `1200×896` (4:3) | WAJIB DIGANTI | Aset ilustrasi demo lokal. |
| 03 | `assets/images/03-sistem-organizer-modul.jpg` | Produk M-03, Kategori 2, OG Kategori | `1200×896` (4:3) | WAJIB DIGANTI | Aset ilustrasi demo lokal. |
| 04 | `assets/images/04-karaf-kaca-studio.jpg` | Produk V-02, Kategori 4, Promo Bundel B, OG Promo | `1200×896` (4:3) | WAJIB DIGANTI | Aset ilustrasi demo lokal. |
| 05 | `assets/images/05-jam-meja-monolit.jpg` | Produk T-04, Kategori 3, Galeri Beranda | `1200×896` (4:3) | WAJIB DIGANTI | Aset ilustrasi demo lokal. |
| 06 | `assets/images/06-bengkel-kurasi-karsa.jpg` | Sorotan Promo Beranda, Halaman Tentang, OG Tentang | `1376×768` (16:9) | WAJIB DIGANTI | Aset ilustrasi demo lokal. |
| 07 | `assets/images/07-detail-sendi-lampu.jpg` | Panel *inset* Hero Beranda, Galeri K-01, Koleksi Seri Presisi | `864×556` (≈3:2) | WAJIB DIGANTI | Turunan crop foto studio `02`. |
| 08 | `assets/images/08-detail-modul-tray.jpg` | Galeri Beranda, Detail M-03/P-05/S-06, Koleksi Seri Hening | `696×520` (4:3) | WAJIB DIGANTI | Turunan crop foto studio `03`. |
| 09 | `assets/images/09-detail-dial-monolit.jpg` | Galeri Beranda, Detail T-04, Koleksi Seri Monolit | `648×573` (≈4:3) | WAJIB DIGANTI | Turunan crop foto studio `05`. |
| 10 | `assets/images/10-bundel-spesimen-material.jpg` | Produk S-06, Halaman Tentang, Galeri Beranda, OG Koleksi | `853×445` (≈16:9) | WAJIB DIGANTI | Turunan crop foto studio `06`. |

**Cara mengganti:** timpa file dengan nama yang sama di `assets/images/` (format JPG/WebP terkompresi), lalu perbarui keterangan `alt`, `idTitle`, `enTitle`, `idMeta`, `enMeta` pada `KARSA_GALLERY_FRAMES` dan `KARSA_PRODUCTS` di `assets/js/translations.js`.

---

## 4. Informasi Bisnis, Kontak & Data Khusus Kategori Katalog Produk

| Item / Bagian | Status | Data yang Harus Disiapkan | Lokasi File Aktual | Cara Mengganti | Cara Memeriksa |
|---------------|--------|---------------------------|--------------------|----------------|----------------|
| Nomor WhatsApp & tautan `wa.me` | WAJIB DIGANTI | Format internasional tanpa `+` atau spasi (contoh: `6281234567890`) | `assets/js/translations.js` (`KARSA_CONFIG.whatsappNumber`) + seluruh 8 file HTML (footer & `#fab-wa-link`) | Cari `6281200000081` dengan *Ctrl+Shift+F* lalu ganti di semua lokasi | Klik floating WA & tombol WA di halaman detail produk. |
| Email, alamat & jam operasional | WAJIB DIGANTI | Email resmi, alamat lengkap, jam buka | `assets/js/translations.js` (`KARSA_CONFIG.email`, `footer.address`, `footer.hours`, `promo.loc*`) + footer 8 HTML + JSON-LD `index.html` | Ganti `halo@katalogkarsa.example` dan `Jl. Progo No. 18` | Cek footer tiap halaman dan bagian lokasi `pages/promo.html`. |
| Google Maps embed & tautan | WAJIB DIGANTI | URL embed Google Maps & link arah lokasi | `pages/promo.html` (`<iframe class="map-frame">` & `<a href="https://maps.google.com/...">`) | Ambil kode *Embed a map* dari Google Maps, salin nilai `src` ke `<iframe class="map-frame">` | Buka `pages/promo.html` dan pastikan pin peta akurat. |
| Data Produk (SKU, Nama, Harga, Varian, Ukuran, Stok, Spesifikasi, Perawatan) | WAJIB DIGANTI | Katalog asli pelanggan | `assets/js/translations.js` array `KARSA_PRODUCTS` | Edit setiap objek produk (`sku`, `price`, `stockStatus`, `stockQty`, `variants`, `sizes`, `id.specs`, `en.specs`, `id.care`, `en.care`) | Cek `pages/katalog.html`, `pages/detail-produk.html`, `pages/koleksi.html`, `pages/unggulan.html`, dan tabel stok `pages/promo.html`. |
| Promo Bundel & Syarat | OPSIONAL | Harga promo, periode, syarat | `assets/js/translations.js` (`promo.bundle*`, `promo.t1*`–`t3*`) | Edit teks ID dan EN | Buka `pages/promo.html` dan cek kedua bahasa. |
| Formulir Permintaan Katalog | BUTUH PIHAK KETIGA (opsional) | Jika ingin pengiriman server otomatis: akun Formspree / EmailJS / API | `pages/promo.html` (`#promo-inquiry-form`) + `assets/js/main.js` | Saat ini hanya simulasi frontend yang membuat tombol kirim ke WhatsApp | Uji input kosong (harus muncul error) lalu input valid. |

---

## 5. Panduan Penggantian Kode SEO Aktual (Per Halaman HTML)

Bagian ini menampilkan **potongan kode asli** dari masing-masing file HTML sehingga Anda dapat mencarinya langsung dengan `Ctrl+F` dan menggantinya tanpa menebak.

> **Status elemen SEO yang tidak digunakan di proyek ini:**
> - **`hreflang` ID/EN:** **TIDAK DIGUNAKAN** karena perpindahan bahasa dilakukan di sisi klien pada URL yang sama (bukan URL terpisah `/id/` dan `/en/`).
> - **Google Analytics / GTM / Meta Pixel:** **TIDAK DIGUNAKAN** (tidak ada script tracking yang dipasang).

### 5.1 Halaman 01 — `index.html` (Beranda)

**Bagian:** Title Tag — halaman Beranda  
**File:** `index.html`  
**Cari dengan Ctrl+F:** `<title>`

KODE SAAT INI:
```html
  <title>Katalog Karsa — Katalog Objek Meja &amp; Instrumen Studio</title>
```

KODE PENGGANTI:
```html
  <title>GANTI_DENGAN_NAMA_BRAND — GANTI_DENGAN_JUDUL_UNIK_BERANDA</title>
```

Yang diganti: teks di dalam tag `<title>...</title>` (unik, maksimal ±60 karakter, selaraskan pula dengan `meta.home.title` di `assets/js/translations.js`).  
Tidak boleh diubah: tag pembuka/penutup `<title>`.  
Pemeriksaan: buka `index.html`, periksa judul tab browser dan *View Page Source*.

---

**Bagian:** Meta Description & Meta Robots — halaman Beranda  
**File:** `index.html`  
**Cari dengan Ctrl+F:** `name="description"`

KODE SAAT INI:
```html
  <meta name="description" content="Katalog produk arsitektural Katalog Karsa: lampu meja CNC, organizer modular, jam monolit, dan karaf studio dalam palet midnight navy serta perak sikat.">
  <meta name="robots" content="index, follow">
```

KODE PENGGANTI:
```html
  <meta name="description" content="GANTI_DENGAN_DESKRIPSI_UNIK_BERANDA_MAX_160_KARAKTER">
  <meta name="robots" content="index, follow">
```

Yang diganti: hanya nilai `content` pada `name="description"` (selaraskan dengan `meta.home.desc` di `assets/js/translations.js`).  
Tidak boleh diubah: biarkan `index, follow` agar halaman produksi dapat diindeks mesin pencari (jangan ubah ke `noindex`).  
Pemeriksaan: pastikan tag `meta name="description"` muncul tepat satu kali di *View Page Source*.

---

**Bagian:** Canonical URL — halaman Beranda  
**File:** `index.html`  
**Cari dengan Ctrl+F:** `rel="canonical"`

KODE SAAT INI:
```html
  <link rel="canonical" href="https://GANTI_DENGAN_DOMAIN_FINAL/index.html">
```

KODE PENGGANTI:
```html
  <link rel="canonical" href="https://DOMAIN_FINAL_PELANGGAN.com/index.html">
```

Yang diganti: hanya bagian `GANTI_DENGAN_DOMAIN_FINAL` menjadi domain HTTPS aktif tanpa garis miring ganda.  
Pemeriksaan: pastikan URL canonical bisa dibuka dengan status 200 OK setelah situs tayang.

---

**Bagian:** Open Graph & Twitter/X Card — halaman Beranda  
**File:** `index.html`  
**Cari dengan Ctrl+F:** `property="og:title"`

KODE SAAT INI:
```html
  <meta property="og:title" content="Katalog Karsa — Katalog Objek Meja &amp; Instrumen Studio">
  <meta property="og:description" content="Katalog produk arsitektural Katalog Karsa: lampu meja CNC, organizer modular, jam monolit, dan karaf studio dalam palet midnight navy serta perak sikat.">
  <meta property="og:type" content="website">
  <meta property="og:url" content="https://GANTI_DENGAN_DOMAIN_FINAL/index.html">
  <meta property="og:image" content="https://GANTI_DENGAN_DOMAIN_FINAL/assets/images/01-hero-koleksi-karsa.jpg">
  <meta property="og:locale" content="id_ID">
  <meta name="twitter:card" content="summary_large_image">
  <meta name="twitter:title" content="Katalog Karsa — Katalog Objek Meja &amp; Instrumen Studio">
  <meta name="twitter:description" content="Katalog produk arsitektural Katalog Karsa: lampu meja CNC, organizer modular, jam monolit, dan karaf studio.">
  <meta name="twitter:image" content="https://GANTI_DENGAN_DOMAIN_FINAL/assets/images/01-hero-koleksi-karsa.jpg">
```

KODE PENGGANTI:
```html
  <meta property="og:title" content="GANTI_DENGAN_JUDUL_BERANDA">
  <meta property="og:description" content="GANTI_DENGAN_DESKRIPSI_SINGKAT_BERANDA">
  <meta property="og:type" content="website">
  <meta property="og:url" content="https://DOMAIN_FINAL_PELANGGAN.com/index.html">
  <meta property="og:image" content="https://DOMAIN_FINAL_PELANGGAN.com/assets/images/01-hero-koleksi-karsa.jpg">
  <meta property="og:locale" content="id_ID">
  <meta name="twitter:card" content="summary_large_image">
  <meta name="twitter:title" content="GANTI_DENGAN_JUDUL_BERANDA">
  <meta name="twitter:description" content="GANTI_DENGAN_DESKRIPSI_SINGKAT_BERANDA">
  <meta name="twitter:image" content="https://DOMAIN_FINAL_PELANGGAN.com/assets/images/01-hero-koleksi-karsa.jpg">
```

Yang diganti: judul, deskripsi, domain absolut pada `og:url`, `og:image`, dan `twitter:image` (pastikan URL gambar dapat diakses publik).  
Pemeriksaan: uji tautan domain di debugger pratinjau sosial (WhatsApp / Facebook Sharing Debugger).

---

**Bagian:** Favicon — halaman Beranda (dan `pages/*.html` memakai `../favicon.svg`)  
**File:** `index.html`  
**Cari dengan Ctrl+F:** `rel="icon"`

KODE SAAT INI:
```html
  <link rel="icon" type="image/svg+xml" href="favicon.svg">
```

KODE PENGGANTI:
```html
  <link rel="icon" type="image/svg+xml" href="favicon.svg">
```

Yang diganti: ganti isi file `favicon.svg` (ukuran 64×64 SVG) dengan logo pelanggan; pertahankan `href="favicon.svg"` pada `index.html` dan `href="../favicon.svg"` pada folder `pages/`.  
Pemeriksaan: pastikan favicon tampil di tab browser pada seluruh 8 halaman.

---

**Bagian:** Structured Data JSON-LD — halaman Beranda  
**File:** `index.html`  
**Cari dengan Ctrl+F:** `application/ld+json`

KODE SAAT INI:
```html
  <script type="application/ld+json">
  {
    "@context": "https://schema.org",
    "@type": "Organization",
    "name": "Katalog Karsa",
    "url": "https://GANTI_DENGAN_DOMAIN_FINAL/",
    "logo": "https://GANTI_DENGAN_DOMAIN_FINAL/favicon.svg",
    "address": {
      "@type": "PostalAddress",
      "streetAddress": "Jl. Progo No. 18 (Contoh Demo)",
      "addressLocality": "Bandung",
      "addressRegion": "Jawa Barat",
      "postalCode": "40115",
      "addressCountry": "ID"
    },
    "contactPoint": {
      "@type": "ContactPoint",
      "telephone": "+62-812-0000-0081",
      "contactType": "customer service"
    }
  }
  </script>
```

KODE PENGGANTI:
```html
  <script type="application/ld+json">
  {
    "@context": "https://schema.org",
    "@type": "Organization",
    "name": "GANTI_DENGAN_NAMA_BRAND",
    "url": "https://DOMAIN_FINAL_PELANGGAN.com/",
    "logo": "https://DOMAIN_FINAL_PELANGGAN.com/favicon.svg",
    "address": {
      "@type": "PostalAddress",
      "streetAddress": "GANTI_DENGAN_ALAMAT_JALAN",
      "addressLocality": "GANTI_DENGAN_KOTA",
      "addressRegion": "GANTI_DENGAN_PROVINSI",
      "postalCode": "GANTI_KODE_POS",
      "addressCountry": "ID"
    },
    "contactPoint": {
      "@type": "ContactPoint",
      "telephone": "+62-GANTI_NOMOR_RESMI",
      "contactType": "customer service"
    }
  }
  </script>
```

Yang diganti: seluruh nilai string sesuai data legal bisnis asli (jangan masukkan rating/ulasan fiktif).  
Pemeriksaan: validasi dengan *Google Rich Results Test* atau *Schema.org Validator* tanpa error sintaks JSON.

---

**Bagian:** Heading Utama (H1) & Gambar Hero — halaman Beranda  
**File:** `index.html`  
**Cari dengan Ctrl+F:** `home.heroTitle`

KODE SAAT INI:
```html
            <h1 class="display-hero" data-i18n="home.heroTitle">Objek Meja &amp; Instrumen Kerja Presisi</h1>
```

KODE PENGGANTI:
```html
            <h1 class="display-hero" data-i18n="home.heroTitle">GANTI_DENGAN_HEADLINE_UTAMA_BISNIS</h1>
```

Yang diganti: teks fallback H1 (pertahankan atribut `data-i18n="home.heroTitle"` dan ubah nilai `'home.heroTitle'` di `assets/js/translations.js` agar tampilan JS ikut berubah).  
Pemeriksaan: pastikan hanya ada satu `<h1>` pada halaman dan tidak melompati hierarki ke `<h4>`.

---

**Bagian:** Gambar & Alt Text Hero — halaman Beranda  
**File:** `index.html`  
**Cari dengan Ctrl+F:** `01-hero-koleksi-karsa.jpg`

KODE SAAT INI:
```html
                <img src="assets/images/01-hero-koleksi-karsa.jpg" data-frame-img="0" alt="Komposisi Meja Karsa — Kit Presisi P-05 Aluminium &amp; Kaca" width="1376" height="768">
```

KODE PENGGANTI:
```html
                <img src="assets/images/01-hero-koleksi-karsa.jpg" data-frame-img="0" alt="GANTI_DENGAN_DESKRIPSI_GAMBAR_PRODUK_UTAMA" width="1376" height="768">
```

Yang diganti: nilai `alt` (dan ubah `idTitle`/`idMeta` indeks 0 pada `KARSA_GALLERY_FRAMES` di `assets/js/translations.js` karena `main.js` menyinkronkan `alt` lewat atribut `data-frame-img="0"`). Pertahankan `src`, `width`, dan `height`.  
Pemeriksaan: inspeksi elemen `<img>` di DevTools, pastikan `alt` sudah berubah dan tidak rusak.

---

### 5.2 Halaman 02 — `pages/tentang.html`

**File:** `pages/tentang.html`  
**Cari dengan Ctrl+F:** `<title>`

KODE SAAT INI:
```html
  <title>Tentang Brand — Katalog Karsa</title>
  <meta name="description" content="Kenali cerita, nilai presisi, tahapan kurasi, serta standar uji kualitas material di bengkel Katalog Karsa.">
  <meta name="robots" content="index, follow">
  <link rel="canonical" href="https://GANTI_DENGAN_DOMAIN_FINAL/pages/tentang.html">
  <meta property="og:title" content="Tentang Brand — Katalog Karsa">
  <meta property="og:description" content="Kenali cerita, nilai presisi, tahapan kurasi, serta standar uji kualitas material di bengkel Katalog Karsa.">
  <meta property="og:type" content="website">
  <meta property="og:url" content="https://GANTI_DENGAN_DOMAIN_FINAL/pages/tentang.html">
  <meta property="og:image" content="https://GANTI_DENGAN_DOMAIN_FINAL/assets/images/06-bengkel-kurasi-karsa.jpg">
  <meta property="og:locale" content="id_ID">
  <meta name="twitter:card" content="summary_large_image">
  <meta name="twitter:title" content="Tentang Brand — Katalog Karsa">
  <meta name="twitter:description" content="Cerita, nilai presisi, tahapan kurasi, dan standar material Katalog Karsa.">
  <meta name="twitter:image" content="https://GANTI_DENGAN_DOMAIN_FINAL/assets/images/06-bengkel-kurasi-karsa.jpg">
```

KODE PENGGANTI:
```html
  <title>Tentang Kami — GANTI_DENGAN_NAMA_BRAND</title>
  <meta name="description" content="GANTI_DENGAN_DESKRIPSI_PROFIL_BISNIS_DAN_PROSES_PRODUKSI">
  <meta name="robots" content="index, follow">
  <link rel="canonical" href="https://DOMAIN_FINAL_PELANGGAN.com/pages/tentang.html">
  <meta property="og:title" content="Tentang Kami — GANTI_DENGAN_NAMA_BRAND">
  <meta property="og:description" content="GANTI_DENGAN_DESKRIPSI_PROFIL_BISNIS_DAN_PROSES_PRODUKSI">
  <meta property="og:type" content="website">
  <meta property="og:url" content="https://DOMAIN_FINAL_PELANGGAN.com/pages/tentang.html">
  <meta property="og:image" content="https://DOMAIN_FINAL_PELANGGAN.com/assets/images/06-bengkel-kurasi-karsa.jpg">
  <meta property="og:locale" content="id_ID">
  <meta name="twitter:card" content="summary_large_image">
  <meta name="twitter:title" content="Tentang Kami — GANTI_DENGAN_NAMA_BRAND">
  <meta name="twitter:description" content="GANTI_DENGAN_DESKRIPSI_PROFIL_BISNIS">
  <meta name="twitter:image" content="https://DOMAIN_FINAL_PELANGGAN.com/assets/images/06-bengkel-kurasi-karsa.jpg">
```

**Cari dengan Ctrl+F (JSON-LD & H1):** `application/ld+json` / `about.title`

KODE SAAT INI:
```html
  <script type="application/ld+json">
  {
    "@context": "https://schema.org",
    "@type": "AboutPage",
    "name": "Tentang Brand — Katalog Karsa",
    "url": "https://GANTI_DENGAN_DOMAIN_FINAL/pages/tentang.html",
    "description": "Profil brand, cerita produksi, nilai utama, dan komitmen kualitas Katalog Karsa."
  }
  </script>
```
```html
            <h1 class="display-page" data-i18n="about.title">Presisi yang Tenang di Meja Kerja</h1>
```

KODE PENGGANTI:
```html
  <script type="application/ld+json">
  {
    "@context": "https://schema.org",
    "@type": "AboutPage",
    "name": "Tentang Kami — GANTI_DENGAN_NAMA_BRAND",
    "url": "https://DOMAIN_FINAL_PELANGGAN.com/pages/tentang.html",
    "description": "GANTI_DENGAN_DESKRIPSI_HALAMAN_TENTANG"
  }
  </script>
```
```html
            <h1 class="display-page" data-i18n="about.title">GANTI_DENGAN_JUDUL_PROFIL_BRAND</h1>
```

Selaraskan pula `meta.about.title`, `meta.about.desc`, dan `about.title` di `assets/js/translations.js`.  
Pemeriksaan: cek *View Page Source*, validasi JSON-LD, dan uji perpindahan ID/EN.

---

### 5.3 Halaman 03 — `pages/kategori.html`

**File:** `pages/kategori.html`  
**Cari dengan Ctrl+F:** `<title>`

KODE SAAT INI:
```html
  <title>Kategori Produk — Katalog Karsa</title>
  <meta name="description" content="Jelajahi kategori pencahayaan meja, sistem organizer, instrumen waktu, wadah kaca, dan perangkat studio Katalog Karsa.">
  <meta name="robots" content="index, follow">
  <link rel="canonical" href="https://GANTI_DENGAN_DOMAIN_FINAL/pages/kategori.html">
```

KODE PENGGANTI:
```html
  <title>Kategori Produk — GANTI_DENGAN_NAMA_BRAND</title>
  <meta name="description" content="GANTI_DENGAN_DESKRIPSI_KATEGORI_PRODUK">
  <meta name="robots" content="index, follow">
  <link rel="canonical" href="https://DOMAIN_FINAL_PELANGGAN.com/pages/kategori.html">
```

**Cari dengan Ctrl+F (H1 & JSON-LD):** `cat.title`

KODE SAAT INI:
```html
            <h1 class="display-page" data-i18n="cat.title">Kategori Berdasarkan Fungsi</h1>
```
```html
  <script type="application/ld+json">
  {
    "@context": "https://schema.org",
    "@type": "CollectionPage",
    "name": "Kategori Produk — Katalog Karsa",
    "url": "https://GANTI_DENGAN_DOMAIN_FINAL/pages/kategori.html",
    "description": "Indeks kategori produk Katalog Karsa berdasarkan fungsi di meja kerja."
  }
  </script>
```

KODE PENGGANTI:
```html
            <h1 class="display-page" data-i18n="cat.title">GANTI_DENGAN_JUDUL_HALAMAN_KATEGORI</h1>
```
```html
  <script type="application/ld+json">
  {
    "@context": "https://schema.org",
    "@type": "CollectionPage",
    "name": "Kategori Produk — GANTI_DENGAN_NAMA_BRAND",
    "url": "https://DOMAIN_FINAL_PELANGGAN.com/pages/kategori.html",
    "description": "GANTI_DENGAN_DESKRIPSI_KATEGORI"
  }
  </script>
```

Perbarui pula tag `og:*`, `twitter:*` pada file ini serta key `meta.categories.*` dan `cat.title` di `assets/js/translations.js`.  
Pemeriksaan: pastikan semua tautan `katalog.html?kategori=...` memfilter kategori dengan tepat.

---

### 5.4 Halaman 04 — `pages/katalog.html`

**File:** `pages/katalog.html`  
**Cari dengan Ctrl+F:** `<title>`

KODE SAAT INI:
```html
  <title>Katalog Produk Lengkap — Katalog Karsa</title>
  <meta name="description" content="Daftar lengkap produk Katalog Karsa dengan filter kategori, pencarian SKU atau nama, pengurutan harga demo, dan tautan spesifikasi.">
  <meta name="robots" content="index, follow">
  <link rel="canonical" href="https://GANTI_DENGAN_DOMAIN_FINAL/pages/katalog.html">
```

KODE PENGGANTI:
```html
  <title>Katalog Produk — GANTI_DENGAN_NAMA_BRAND</title>
  <meta name="description" content="GANTI_DENGAN_DESKRIPSI_KATALOG_PRODUK_LENGKAP">
  <meta name="robots" content="index, follow">
  <link rel="canonical" href="https://DOMAIN_FINAL_PELANGGAN.com/pages/katalog.html">
```

**Cari dengan Ctrl+F (H1):** `katalog.title`

KODE SAAT INI:
```html
            <h1 class="display-page" data-i18n="katalog.title">Katalog Produk Karsa</h1>
```

KODE PENGGANTI:
```html
            <h1 class="display-page" data-i18n="katalog.title">GANTI_DENGAN_JUDUL_KATALOG</h1>
```

Catatan penting: seluruh kartu produk dan `alt` gambar di halaman ini dirender dinamis dari `KARSA_PRODUCTS` di `assets/js/translations.js` (bukan di-hardcode di HTML).  
Pemeriksaan: uji filter kategori, pencarian SKU, dan cek *alt text* kartu produk di DevTools.

---

### 5.5 Halaman 05 — `pages/detail-produk.html`

**File:** `pages/detail-produk.html`  
**Cari dengan Ctrl+F:** `<title>`

KODE SAAT INI:
```html
  <title>Detail &amp; Spesifikasi Produk — Katalog Karsa</title>
  <meta name="description" content="Spesifikasi teknis terstruktur, pilihan varian finishing, ukuran, panduan perawatan, serta tautan konsultasi produk Katalog Karsa.">
  <meta name="robots" content="index, follow">
  <link rel="canonical" href="https://GANTI_DENGAN_DOMAIN_FINAL/pages/detail-produk.html">
```

KODE PENGGANTI:
```html
  <title>Detail &amp; Spesifikasi Produk — GANTI_DENGAN_NAMA_BRAND</title>
  <meta name="description" content="GANTI_DENGAN_DESKRIPSI_SPESIFIKASI_PRODUK">
  <meta name="robots" content="index, follow">
  <link rel="canonical" href="https://DOMAIN_FINAL_PELANGGAN.com/pages/detail-produk.html">
```

**Cari dengan Ctrl+F (JSON-LD Product):** `application/ld+json`

KODE SAAT INI:
```html
  <script type="application/ld+json">
  {
    "@context": "https://schema.org",
    "@type": "Product",
    "name": "Lampu Meja Sendi K-01 (Contoh Demo)",
    "sku": "KK-LMP-01",
    "image": "https://GANTI_DENGAN_DOMAIN_FINAL/assets/images/02-lampu-meja-sendi.jpg",
    "description": "Lampu kerja lengan bersendi aluminium CNC dengan kap silinder midnight navy.",
    "brand": {
      "@type": "Brand",
      "name": "Katalog Karsa"
    }
  }
  </script>
```

KODE PENGGANTI:
```html
  <script type="application/ld+json">
  {
    "@context": "https://schema.org",
    "@type": "Product",
    "name": "GANTI_DENGAN_NAMA_PRODUK_UTAMA",
    "sku": "GANTI_SKU",
    "image": "https://DOMAIN_FINAL_PELANGGAN.com/assets/images/02-lampu-meja-sendi.jpg",
    "description": "GANTI_DENGAN_DESKRIPSI_PRODUK_UTAMA",
    "brand": {
      "@type": "Brand",
      "name": "GANTI_DENGAN_NAMA_BRAND"
    }
  }
  </script>
```

Selaraskan `og:*`, `twitter:*`, dan data produk dinamis (`KARSA_PRODUCTS` di `assets/js/translations.js`).  
Pemeriksaan: buka `detail-produk.html?produk=lampu-sendi-k01`, cek tabel spesifikasi dan alt gambar.

---

### 5.6 Halaman 06 — `pages/koleksi.html`

**File:** `pages/koleksi.html`  
**Cari dengan Ctrl+F:** `<title>`

KODE SAAT INI:
```html
  <title>Koleksi &amp; Varian — Katalog Karsa</title>
  <meta name="description" content="Temukan tiga seri utama Katalog Karsa—Monolit, Presisi, dan Hening—lengkap dengan pilihan warna anodisasi dan matriks ukuran.">
  <meta name="robots" content="index, follow">
  <link rel="canonical" href="https://GANTI_DENGAN_DOMAIN_FINAL/pages/koleksi.html">
```

KODE PENGGANTI:
```html
  <title>Koleksi &amp; Varian — GANTI_DENGAN_NAMA_BRAND</title>
  <meta name="description" content="GANTI_DENGAN_DESKRIPSI_KOLEKSI_DAN_PILIHAN_VARIAN">
  <meta name="robots" content="index, follow">
  <link rel="canonical" href="https://DOMAIN_FINAL_PELANGGAN.com/pages/koleksi.html">
```

**Cari dengan Ctrl+F (H1):** `kol.title`

KODE SAAT INI:
```html
            <h1 class="display-page" data-i18n="kol.title">Koleksi &amp; Pilihan Varian</h1>
```

KODE PENGGANTI:
```html
            <h1 class="display-page" data-i18n="kol.title">GANTI_DENGAN_JUDUL_KOLEKSI</h1>
```

Perbarui juga `og:*`, `twitter:*`, JSON-LD `CollectionPage`, dan key `meta.collections.*` di `assets/js/translations.js`.  
Pemeriksaan: uji tombol 3 warna finishing di halaman dan matriks perbandingan ukuran.

---

### 5.7 Halaman 07 — `pages/unggulan.html`

**File:** `pages/unggulan.html`  
**Cari dengan Ctrl+F:** `<title>`

KODE SAAT INI:
```html
  <title>Produk Unggulan — Katalog Karsa</title>
  <meta name="description" content="Pilihan produk prioritas Katalog Karsa beserta manfaat penggunaan, pembeda konstruksi, dan rekomendasi penataan ruang.">
  <meta name="robots" content="index, follow">
  <link rel="canonical" href="https://GANTI_DENGAN_DOMAIN_FINAL/pages/unggulan.html">
```

KODE PENGGANTI:
```html
  <title>Produk Unggulan — GANTI_DENGAN_NAMA_BRAND</title>
  <meta name="description" content="GANTI_DENGAN_DESKRIPSI_PRODUK_UNGGULAN">
  <meta name="robots" content="index, follow">
  <link rel="canonical" href="https://DOMAIN_FINAL_PELANGGAN.com/pages/unggulan.html">
```

**Cari dengan Ctrl+F (H1):** `ung.title`

KODE SAAT INI:
```html
            <h1 class="display-page" data-i18n="ung.title">Tiga Pilihan Utama Karsa</h1>
```

KODE PENGGANTI:
```html
            <h1 class="display-page" data-i18n="ung.title">GANTI_DENGAN_JUDUL_UNGGULAN</h1>
```

Perbarui juga `og:*`, `twitter:*`, JSON-LD `CollectionPage`, dan key `meta.featured.*` di `assets/js/translations.js`.  
Pemeriksaan: pastikan produk yang memiliki `featured: true` di `KARSA_PRODUCTS` tampil rapi bergantian.

---

### 5.8 Halaman 08 — `pages/promo.html`

**File:** `pages/promo.html`  
**Cari dengan Ctrl+F:** `<title>`

KODE SAAT INI:
```html
  <title>Promo &amp; Penawaran — Katalog Karsa</title>
  <meta name="description" content="Informasi paket bundel demo, syarat penawaran, tabel ketersediaan stok contoh, lokasi studio, dan formulir permintaan katalog.">
  <meta name="robots" content="index, follow">
  <link rel="canonical" href="https://GANTI_DENGAN_DOMAIN_FINAL/pages/promo.html">
```

KODE PENGGANTI:
```html
  <title>Promo &amp; Penawaran — GANTI_DENGAN_NAMA_BRAND</title>
  <meta name="description" content="GANTI_DENGAN_DESKRIPSI_PROMO_STOK_DAN_KONTAK">
  <meta name="robots" content="index, follow">
  <link rel="canonical" href="https://DOMAIN_FINAL_PELANGGAN.com/pages/promo.html">
```

**Cari dengan Ctrl+F (H1 & Google Maps):** `promo.title` / `map-frame`

KODE SAAT INI:
```html
            <h1 class="display-page" data-i18n="promo.title">Promo Bundel, Stok &amp; Konsultasi</h1>
```
```html
            <iframe class="map-frame" title="Peta Lokasi Contoh Katalog Karsa Bandung" loading="lazy" referrerpolicy="no-referrer-when-downgrade" src="https://www.google.com/maps?q=Jalan+Progo+Bandung&amp;output=embed"></iframe>
```

KODE PENGGANTI:
```html
            <h1 class="display-page" data-i18n="promo.title">GANTI_DENGAN_JUDUL_PROMO_DAN_KONTAK</h1>
```
```html
            <iframe class="map-frame" title="Peta Lokasi GANTI_DENGAN_NAMA_BRAND" loading="lazy" referrerpolicy="no-referrer-when-downgrade" src="https://www.google.com/maps?q=GANTI_ALAMAT_PELANGGAN&amp;output=embed"></iframe>
```

Perbarui juga `og:*`, `twitter:*`, JSON-LD `ContactPage`, dan key `meta.promo.*` di `assets/js/translations.js`.  
Pemeriksaan: uji accordion syarat, tabel stok, validasi formulir, dan tampilan peta lokasi.

---

### 5.9 Technical SEO — `sitemap.xml` & `robots.txt`

**File:** `sitemap.xml`  
**Cari dengan Ctrl+F:** `GANTI_DENGAN_DOMAIN_FINAL`

KODE SAAT INI:
```xml
  <url>
    <loc>https://GANTI_DENGAN_DOMAIN_FINAL/index.html</loc>
    <changefreq>monthly</changefreq>
    <priority>1.0</priority>
  </url>
```

KODE PENGGANTI:
```xml
  <url>
    <loc>https://DOMAIN_FINAL_PELANGGAN.com/index.html</loc>
    <changefreq>monthly</changefreq>
    <priority>1.0</priority>
  </url>
```

Ganti seluruh 8 baris `<loc>` dengan domain HTTPS aktif.

**File:** `robots.txt`  
**Cari dengan Ctrl+F:** `Sitemap:`

KODE SAAT INI:
```text
User-agent: *
Allow: /

Sitemap: https://GANTI_DENGAN_DOMAIN_FINAL/sitemap.xml
```

KODE PENGGANTI:
```text
User-agent: *
Allow: /

Sitemap: https://DOMAIN_FINAL_PELANGGAN.com/sitemap.xml
```

Pemeriksaan: setelah website diunggah, buka `https://DOMAIN_FINAL_PELANGGAN.com/robots.txt` dan `/sitemap.xml` lalu kirim URL sitemap ke Google Search Console (jika pelanggan memakai akun tersebut).

---

## 6. Lokasi Sumber Metadata & Alt Text yang Dikendalikan JavaScript

Sebagian judul tab, deskripsi meta, dan `alt` foto diperbarui otomatis saat halaman dibuka atau bahasa diganti. Pastikan file berikut ikut diselaraskan:

**File:** `assets/js/translations.js`  
**Cari dengan Ctrl+F:** `KARSA_CONFIG`

KODE SAAT INI:
```javascript
window.KARSA_CONFIG = {
  brandName: 'Katalog Karsa',
  whatsappNumber: '6281200000081', // CONTOH DEMO — wajib diganti nomor pelanggan
  email: 'halo@katalogkarsa.example', // CONTOH DEMO — wajib diganti email pelanggan
  instagram: 'https://instagram.com/katalogkarsa.demo',
  domain: 'https://GANTI_DENGAN_DOMAIN_FINAL',
  mapsUrl: 'https://maps.google.com/?q=Jl.+Progo+No.+18,+Bandung',
  mapsEmbed:
    'https://www.google.com/maps?q=Jalan+Progo+Bandung&output=embed',
};
```

KODE PENGGANTI:
```javascript
window.KARSA_CONFIG = {
  brandName: 'GANTI_DENGAN_NAMA_BRAND',
  whatsappNumber: '62812XXXXXXXX',
  email: 'halo@domainpelanggan.com',
  instagram: 'https://instagram.com/akun_pelanggan',
  domain: 'https://DOMAIN_FINAL_PELANGGAN.com',
  mapsUrl: 'https://maps.google.com/?q=ALAMAT_PELANGGAN',
  mapsEmbed:
    'https://www.google.com/maps?q=ALAMAT_PELANGGAN&output=embed',
};
```

Pemeriksaan: simpan file, refresh halaman, ganti bahasa `ID` ↔ `EN`, dan pastikan Console browser bersih dari error.
