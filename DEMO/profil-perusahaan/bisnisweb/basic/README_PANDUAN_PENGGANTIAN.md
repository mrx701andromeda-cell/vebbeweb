# Panduan Lengkap Penggantian Website — Pradana Group (D037)

Panduan ini disusun khusus mengikuti struktur folder dan isi kode **aktual** di dalam `PRADANA_GROUP_WEBSITE/`.  
Seluruh nama file, atribut, dan potongan kode di bawah telah dicocokkan langsung dengan file HTML, CSS, dan JavaScript hasil akhir.

## Keterangan Status
- **WAJIB DIGANTI / WAJIB DIISI**: data demo/contoh yang wajib diganti sebelum publikasi.
- **OPSIONAL / JIKA DIMILIKI PELANGGAN**: sesuaikan bila klien memiliki data/akunnya.
- **SUDAH DIKONFIGURASI**: sudah bekerja langsung di website statis.
- **BUTUH PIHAK KETIGA**: memerlukan akun, layanan, atau server eksternal.
- **TIDAK DIGUNAKAN**: tidak tersedia / di luar paket Business Web Basic.

---

## 1. Identitas dan Branding

| Item / Bagian | Status | Data yang Harus Disiapkan | Lokasi File Aktual | Cara Mengganti / Mengonfigurasi | Cara Memeriksa Hasilnya |
|---|---|---|---|---|---|
| Nama Brand & Wordmark | WAJIB DIGANTI (bila dipakai klien lain) | Nama resmi perusahaan/grup | Seluruh 6 file HTML (`.brand-name`, footer, `<title>`, meta), `assets/js/translations.js` (`meta.*`, `footer.copyright`, `profil.factNameVal`), `index.html` (JSON-LD `name`) | Gunakan *Find & Replace* di editor kode untuk teks `Pradana Group` dengan tetap menjaga nama class CSS dan atribut `data-i18n` | Buka keenam halaman, cek header, footer, tab browser, serta switch ID ↔ EN |
| Monogram Header & Footer (`PG`) | WAJIB DIGANTI | 1–2 huruf inisial atau file logo SVG/PNG kecil | Seluruh 6 file HTML (elemen `<span class="brand-monogram" aria-hidden="true">PG</span>`) | Ganti teks `PG` atau ganti dengan tag `<img src="./assets/images/..." alt="...">` (atau `../assets/...` untuk `pages/`) | Periksa ketajaman & tinggi header di desktop dan HP |
| Favicon | OPSIONAL / WAJIB DIGANTI | File SVG/PNG persegi 64x64 atau 512x512 | `favicon.svg`, dipanggil di `<head>` seluruh 6 file HTML | Timpa isi `favicon.svg` dengan inisial/warna klien | Reload keras (Ctrl+Shift+R) dan lihat ikon di tab browser |
| Palet Warna Brand | OPSIONAL | Kode warna HEX utama, latar, dan aksen | `assets/css/style.css` blok `:root` (`--teal-900`, `--teal-950`, `--cream-100`, `--clay-500`, `--clay-300`) | Ubah nilai HEX pada variabel CSS tanpa mengubah nama variabel | Periksa kontras teks di semua section gelap & terang |
| Tipografi / Font | SUDAH DIKONFIGURASI | — (Opsional: ganti nama Google Fonts) | `<head>` seluruh 6 file HTML & `assets/css/style.css` (`--font-display`, `--font-sans`, `--font-mono`) | Ganti link Google Fonts di `<head>` dan nama font di `:root` | Periksa tab Network & tampilan heading/body |

---

## 2. Seluruh Konten Website & Data Khusus Kategori Profil Perusahaan

| Item / Bagian | Status | Data yang Harus Disiapkan | Lokasi File Aktual | Cara Mengganti / Mengonfigurasi | Cara Memeriksa Hasilnya |
|---|---|---|---|---|---|
| Konten Teks Beranda (Hero, Metrik, Posisi, Proyek, Testimoni) | WAJIB DIGANTI | Kopi final ID & EN, angka capaian asli, proyek nyata, testimoni terverifikasi | `index.html` (teks awal ID) & `assets/js/translations.js` (cabang `id.home` dan `en.home`) | Ubah teks di kedua tempat agar versi statis HTML dan kamus bilingual sama | Uji halaman dalam ID dan EN; pastikan tidak ada label `(contoh)` / `(demo)` tersisa |
| Profil, Visi, Misi, Lini Masa, Nilai | WAJIB DIGANTI | Tahun berdiri asli, sejarah, visi/misi resmi, nilai perusahaan | `pages/profil-sejarah.html` & `assets/js/translations.js` (`id.profil`, `en.profil`) | Perbarui isi HTML dan objek `profil` untuk ID dan EN | Buka `pages/profil-sejarah.html` dan cek semua baris timeline |
| Profil Tim & Manajemen | WAJIB DIGANTI | Nama asli, jabatan, bio singkat, area keahlian direksi/tim | `pages/tim-manajemen.html` & `assets/js/translations.js` (`id.tim`, `en.tim`) | Ganti 1 pimpinan utama + 4 kepala divisi, dan hapus teks `noteBanner` demo bila data sudah resmi | Pastikan nama demo (`Bambang Pradana (Contoh)`, dll.) sudah bersih |
| Layanan Utama (3 Lini) | WAJIB DIGANTI | Nama layanan, deskripsi, poin cakupan, segmen pelanggan | `pages/layanan-utama.html` & `assets/js/translations.js` (`id.layanan`, `en.layanan`) | Edit `#lini-01`, `#lini-02`, `#lini-03` dan teks ringkasan di Beranda (`home.s1*`–`home.s3*`) | Pastikan nama layanan konsisten di Beranda, Layanan, dan Footer |
| Detail Layanan, Proses & FAQ | WAJIB DIGANTI | Keluaran dokumen, tahapan kerja, persyaratan, 4 FAQ asli | `pages/detail-layanan.html` & `assets/js/translations.js` (`id.detail`, `en.detail`) | Edit kartu keluaran, 4 langkah kerja, daftar persyaratan, dan isi accordion FAQ | Klik setiap pertanyaan accordion untuk memastikan jawaban membuka rapi |
| Solusi Industri (4 Tab Sektor) | WAJIB DIGANTI | Nama sektor, deskripsi penerapan, 3 poin solusi per sektor | `pages/solusi-industri.html` & `assets/js/translations.js` (`id.industri`, `en.industri`) | Ubah teks pada `panel-manufaktur`, `panel-properti`, `panel-agro`, `panel-energi` | Klik semua 4 tab dalam mode ID dan EN |
| Label Navigasi & Footer | SUDAH DIKONFIGURASI (opsional ganti label) | Label menu maksimal 6 item | `<header>`, `#mobile-nav`, `<footer>` pada seluruh 6 HTML & `assets/js/translations.js` (`nav`, `footer`) | Jaga agar label tetap pendek (1–2 kata) supaya tidak patah 2 baris di desktop | Periksa header pada lebar layar 1024px–1440px |

---

## 3. Foto, Ikon, dan Aset (Tepat 8 Foto)

Seluruh halaman hanya menggunakan **8 file foto lokal** di `assets/images/` agar mematuhi batas konservatif paket Business Web Basic.

| File Aktual | Dimensi / Rasio | Fungsi & Lokasi Penggunaan | Status & Catatan Penggantian |
|---|---|---|---|
| `assets/images/photo-01-hero-hq.jpg` | 1376x768 (16:9 / 16:10) | Hero & Galeri Beranda (`index.html`), Lini 01 (`pages/layanan-utama.html`), Tab Properti (`pages/solusi-industri.html`), OG/Twitter `index.html` | WAJIB DIGANTI dengan foto gedung/kantor resmi (JPG/WebP, < 350 KB) |
| `assets/images/photo-02-boardroom.jpg` | 1200x896 (4:3) | Galeri Beranda, Nilai Kerja (`pages/profil-sejarah.html`), Persyaratan (`pages/detail-layanan.html`), OG/Twitter `detail-layanan.html` | WAJIB DIGANTI dengan foto ruang rapat asli |
| `assets/images/photo-03-leadership.jpg` | 896x1200 (3:4) | Galeri Beranda, Potret pimpinan (`pages/tim-manajemen.html`), OG/Twitter `tim-manajemen.html` | WAJIB DIGANTI dengan potret vertikal direktur/pimpinan (wajah di sepertiga atas) |
| `assets/images/photo-04-strategy.jpg` | 1200x896 (4:3) | Posisi & Galeri Beranda, Lini 02 (`pages/layanan-utama.html`), Tab Agrobisnis (`pages/solusi-industri.html`), OG/Twitter `layanan-utama.html` | WAJIB DIGANTI dengan dokumentasi perencanaan/studi asli |
| `assets/images/photo-05-project.jpg` | 1376x768 (16:9 / 16:10) | Proyek Unggulan & Galeri Beranda, Tab Energi (`pages/solusi-industri.html`) | WAJIB DIGANTI dengan foto proyek unggulan asli |
| `assets/images/photo-06-team.jpg` | 1200x896 (4:3) | Galeri Beranda, Budaya Kerja (`pages/tim-manajemen.html`) | WAJIB DIGANTI dengan foto kolaborasi tim asli |
| `assets/images/photo-07-heritage.jpg` | 1200x900 (4:3) | Galeri Beranda, Identitas (`pages/profil-sejarah.html`), OG/Twitter `profil-sejarah.html` | WAJIB DIGANTI dengan detail fasilitas/arsitektur kantor (catatan: versi demo adalah crop detail dari foto gedung utama) |
| `assets/images/photo-08-industry.jpg` | 1200x900 (4:3) | Galeri Beranda, Lini 03 (`pages/layanan-utama.html`), Tab Manufaktur (`pages/solusi-industri.html`), OG/Twitter `solusi-industri.html` | WAJIB DIGANTI dengan foto kawasan/aktivitas industri asli (catatan: versi demo adalah crop detail dari foto proyek) |

**Aturan penggantian foto:** Pertahankan nama file persis sama agar semua referensi HTML/OG/CSS tetap valid. Pastikan lisensi foto komersial dimiliki pelanggan (aset demo dibuat secara ilustratif untuk demo ini).

---

## 4. Informasi Bisnis, Kontak, WhatsApp, Maps & Media Sosial

| Item / Bagian | Status | Data Saat Ini (Demo) | Lokasi File Aktual | Cara Mengganti | Cara Memeriksa |
|---|---|---|---|---|---|
| Nomor WhatsApp | WAJIB DIGANTI | `6281200003700` | `assets/js/translations.js` (`id.common.waHref` & `en.common.waHref`) dan fallback `href` di seluruh 6 file HTML | Cari dengan Ctrl+F `6281200003700` lalu ganti ke nomor format internasional tanpa tanda `+` atau spasi | Klik semua tombol WhatsApp (drawer mobile, CTA, formulir, floating button) |
| Alamat, Jam Operasional, Telepon, Email | WAJIB DIGANTI | `Jl. Dharmawangsa Raya No. 48...`, `(021) 555-0137`, `halo@pradanagroup-demo.id` | Footer seluruh 6 HTML, `pages/detail-layanan.html` (panel samping), `index.html` (JSON-LD), `assets/js/translations.js` (`footer.*`) | Cari dengan Ctrl+F teks lama lalu ganti di seluruh lokasi termasuk cabang `en` | Periksa tampilan footer dan panel kontak pada ID & EN |
| Google Maps Embed & Link | WAJIB DIGANTI | `Kebayoran Baru Jakarta Selatan` | `index.html`, `pages/detail-layanan.html`, `pages/solusi-industri.html` | Cari Ctrl+F `maps.google.com`, ganti `src` iframe dengan embed asli dari Google Maps & ganti tautan `Open in Google Maps` | Pastikan peta tampil dan pin sesuai alamat kantor klien |
| Koordinat Lokasi | OPSIONAL / WAJIB DIGANTI | `6.2564° S · 106.8012° E` | `index.html`, `pages/solusi-industri.html`, `assets/js/translations.js` (`home.coordLabel`) | Sesuaikan dengan koordinat lintang/bujur kantor asli | Pastikan tampil akurat di hero & halaman industri |
| Tautan Media Sosial | OPSIONAL / WAJIB DIGANTI | `linkedin.com/company/pradana-group-demo`, `instagram.com/pradanagroup.demo`, `youtube.com/@pradanagroupdemo` | Footer seluruh 6 HTML & `sameAs` JSON-LD `index.html` | Ganti URL atau hapus `<a>` bila klien tidak memakai platform tersebut | Klik tautan di footer |

---

## 5. Bahasa Indonesia dan Inggris (Bilingual)

- **Lokasi kamus:** `assets/js/translations.js` (objek `window.PRADANA_TRANSLATIONS.id` dan `window.PRADANA_TRANSLATIONS.en`).
- **Mekanisme:** `assets/js/main.js` menyimpan pilihan ke `localStorage` dengan kunci `pradana_lang`.
- **Bahasa default:** Bahasa Indonesia (`id`), diatur di `var DEFAULT_LANG = 'id';` pada `assets/js/main.js` dan atribut `<html lang="id">` pada 6 file HTML.
- **Catatan:** Saat mengganti copy di file HTML, selalu perbarui **pasangan ID dan EN** di `assets/js/translations.js` agar saat tombol bahasa diklik teks tidak kembali ke teks demo lama.

---

## 6. Analytics, Tracking, Keamanan, Privasi & Legal

- **Google Analytics 4 / GTM / Meta Pixel:** **TIDAK DIGUNAKAN** pada website ini. Tidak ada ID palsu atau script tracking yang dipasang.
- **Formulir Konsultasi (`pages/detail-layanan.html`):** **FRONTEND-ONLY / BELUM AKTIF** untuk pengiriman email/database sungguhan. Untuk produksi, sambungkan ke layanan penerima formulir (mis. Formspree/Netlify Forms/backend API) dan hapus pesan disclaimer simulasi demo.
- **Kredensial & Rahasia:** Tidak ada API key, password, atau secret token di dalam seluruh file publik.
- **Kebijakan Privasi / Syarat & Ketentuan:** Tidak termasuk halaman terpisah dalam batas 6 halaman paket ini. Jika dibutuhkan di kemudian hari, siapkan dokumen legal yang disetujui pemilik bisnis.

---

## 7. Domain, Hosting, dan Technical SEO (`sitemap.xml` & `robots.txt`)

- **Domain demo saat ini:** `https://pradanagroup-demo.id/`
- **File yang wajib diperbarui saat domain final siap:**
  1. Seluruh 6 file HTML (`canonical`, `og:url`, `og:image`, `twitter:image`, dan JSON-LD di `index.html`).
  2. `sitemap.xml` — ganti keenam `<loc>https://pradanagroup-demo.id/...</loc>` ke domain final dan perbarui `<lastmod>`.
  3. `robots.txt` — ganti baris `Sitemap: https://pradanagroup-demo.id/sitemap.xml` ke domain final.
- **Google Search Console:** Belum terhubung (membutuhkan akun pemilik domain). Setelah website online di domain HTTPS, verifikasi domain lalu kirim `https://DOMAIN_FINAL/sitemap.xml`.

---

## 7A. Potongan Kode HTML Aktual untuk Penggantian SEO

Seluruh blok **KODE SAAT INI** disalin persis dari file website final di dalam `PRADANA_GROUP_WEBSITE/`.

> **Penting:** Untuk mengganti `<title>`, `<meta name="description">`, `og:title`, dan `og:description` secara permanen (baik sebelum maupun sesudah pengalih bahasa ID/EN berjalan), perbarui **juga** objek `meta` di `assets/js/translations.js` (lihat bagian 7A.12 di bawah).

### 7A.1 Halaman Beranda — `index.html`

Bagian: Title Tag — Beranda  
File: `index.html`  
Cari dengan Ctrl+F: `<title>`

KODE SAAT INI:
```html
  <title>Pradana Group — Pengembangan Bisnis, Infrastruktur &amp; Strategi Korporat</title>
```

KODE PENGGANTI:
```html
  <title>GANTI_NAMA_BRAND — GANTI_TAGLINE_UTAMA_SINGKAT</title>
```

Yang boleh diubah: teks di antara `<title>` dan `</title>` (unik, deskriptif, tanpa keyword stuffing). Jangan hapus tag `<title>`.  
Pemeriksaan: buka `index.html` di browser dan pastikan teks tab sesuai (dan sinkron di `translations.js`).

---

Bagian: Meta Description — Beranda  
File: `index.html`  
Cari dengan Ctrl+F: `name="description"`

KODE SAAT INI:
```html
  <meta name="description" content="Pradana Group adalah grup pengembangan usaha dan penasihat strategi korporat berbasis di Jakarta Selatan untuk proyek kawasan, rantai pasok, dan transformasi operasional." />
```

KODE PENGGANTI:
```html
  <meta name="description" content="GANTI_DENGAN_DESKRIPSI_UNIK_HALAMAN_BERANDA_140_160_KARAKTER" />
```

Yang boleh diubah: hanya nilai atribut `content`.  
Pemeriksaan: lihat *View Page Source*, pastikan muncul satu kali dan tidak terpotong.

---

Bagian: Meta Robots & Canonical URL — Beranda  
File: `index.html`  
Cari dengan Ctrl+F: `rel="canonical"`

KODE SAAT INI:
```html
  <meta name="robots" content="index, follow" />
  <link rel="canonical" href="https://pradanagroup-demo.id/" />
```

KODE PENGGANTI:
```html
  <meta name="robots" content="index, follow" />
  <link rel="canonical" href="https://GANTI_DENGAN_DOMAIN_FINAL/" />
```

Yang boleh diubah: nilai `href` pada canonical. Biarkan `index, follow` agar halaman publik boleh diindeks (jangan ubah ke `noindex` di produksi).  
Pemeriksaan: pastikan URL canonical memakai `https://` dan mengarah ke alamat final halaman utama.

---

Bagian: Open Graph & Twitter/X Card — Beranda  
File: `index.html`  
Cari dengan Ctrl+F: `property="og:type"`

KODE SAAT INI:
```html
  <meta property="og:type" content="website" />
  <meta property="og:locale" content="id_ID" />
  <meta property="og:locale:alternate" content="en_US" />
  <meta property="og:title" content="Pradana Group — Pengembangan Bisnis, Infrastruktur &amp; Strategi Korporat" />
  <meta property="og:description" content="Pradana Group adalah grup pengembangan usaha dan penasihat strategi korporat berbasis di Jakarta Selatan untuk proyek kawasan, rantai pasok, dan transformasi operasional." />
  <meta property="og:url" content="https://pradanagroup-demo.id/" />
  <meta property="og:image" content="https://pradanagroup-demo.id/assets/images/photo-01-hero-hq.jpg" />

  <meta name="twitter:card" content="summary_large_image" />
  <meta name="twitter:title" content="Pradana Group — Pengembangan Bisnis, Infrastruktur &amp; Strategi Korporat" />
  <meta name="twitter:description" content="Pradana Group adalah grup pengembangan usaha dan penasihat strategi korporat berbasis di Jakarta Selatan untuk proyek kawasan, rantai pasok, dan transformasi operasional." />
  <meta name="twitter:image" content="https://pradanagroup-demo.id/assets/images/photo-01-hero-hq.jpg" />
```

KODE PENGGANTI:
```html
  <meta property="og:type" content="website" />
  <meta property="og:locale" content="id_ID" />
  <meta property="og:locale:alternate" content="en_US" />
  <meta property="og:title" content="GANTI_JUDUL_PREVIEW_SOSIAL_BERANDA" />
  <meta property="og:description" content="GANTI_DESKRIPSI_PREVIEW_SOSIAL_BERANDA" />
  <meta property="og:url" content="https://GANTI_DENGAN_DOMAIN_FINAL/" />
  <meta property="og:image" content="https://GANTI_DENGAN_DOMAIN_FINAL/assets/images/photo-01-hero-hq.jpg" />

  <meta name="twitter:card" content="summary_large_image" />
  <meta name="twitter:title" content="GANTI_JUDUL_PREVIEW_SOSIAL_BERANDA" />
  <meta name="twitter:description" content="GANTI_DESKRIPSI_PREVIEW_SOSIAL_BERANDA" />
  <meta name="twitter:image" content="https://GANTI_DENGAN_DOMAIN_FINAL/assets/images/photo-01-hero-hq.jpg" />
```

Yang boleh diubah: `content` pada `og:title`, `og:description`, `og:url`, `og:image`, `twitter:title`, `twitter:description`, dan `twitter:image`. Jangan ubah `og:type` atau `twitter:card`.  
Pemeriksaan: uji URL gambar `og:image` di browser setelah online (harus bisa diakses publik tanpa login).

---

Bagian: Favicon — Beranda (pola serupa di `pages/*.html` memakai `../favicon.svg`)  
File: `index.html`  
Cari dengan Ctrl+F: `rel="icon"`

KODE SAAT INI:
```html
  <link rel="icon" type="image/svg+xml" href="./favicon.svg" />
```

KODE PENGGANTI:
```html
  <link rel="icon" type="image/svg+xml" href="./favicon.svg" />
```

Yang boleh diubah: cukup ganti isi file `favicon.svg` (atau ubah `href` dan `type` bila beralih ke PNG, misalnya `image/png` dan `./favicon.png`).  
Pemeriksaan: pastikan ikon tampil di tab browser tanpa error 404 pada tab Network.

---

Bagian: Structured Data / JSON-LD (`Organization`) — Beranda  
File: `index.html`  
Cari dengan Ctrl+F: `application/ld+json`

KODE SAAT INI:
```html
  <script type="application/ld+json">
  {
    "@context": "https://schema.org",
    "@type": "Organization",
    "name": "Pradana Group",
    "url": "https://pradanagroup-demo.id/",
    "logo": "https://pradanagroup-demo.id/favicon.svg",
    "image": "https://pradanagroup-demo.id/assets/images/photo-01-hero-hq.jpg",
    "description": "Grup pengembangan usaha dan penasihat strategi korporat berbasis di Jakarta Selatan (data demonstrasi).",
    "address": {
      "@type": "PostalAddress",
      "streetAddress": "Jl. Dharmawangsa Raya No. 48, Kebayoran Baru",
      "addressLocality": "Jakarta Selatan",
      "addressRegion": "DKI Jakarta",
      "postalCode": "12160",
      "addressCountry": "ID"
    },
    "telephone": "+62-21-555-0137",
    "email": "halo@pradanagroup-demo.id",
    "sameAs": [
      "https://www.linkedin.com/company/pradana-group-demo",
      "https://www.instagram.com/pradanagroup.demo"
    ]
  }
  </script>
```

KODE PENGGANTI:
```html
  <script type="application/ld+json">
  {
    "@context": "https://schema.org",
    "@type": "Organization",
    "name": "GANTI_NAMA_RESMI_PERUSAHAAN",
    "url": "https://GANTI_DENGAN_DOMAIN_FINAL/",
    "logo": "https://GANTI_DENGAN_DOMAIN_FINAL/favicon.svg",
    "image": "https://GANTI_DENGAN_DOMAIN_FINAL/assets/images/photo-01-hero-hq.jpg",
    "description": "GANTI_DESKRIPSI_SINGKAT_PERUSAHAAN",
    "address": {
      "@type": "PostalAddress",
      "streetAddress": "GANTI_ALAMAT_JALAN",
      "addressLocality": "GANTI_KOTA",
      "addressRegion": "GANTI_PROVINSI",
      "postalCode": "GANTI_KODE_POS",
      "addressCountry": "ID"
    },
    "telephone": "GANTI_NOMOR_TELEPON_INTERNASIONAL",
    "email": "GANTI_EMAIL_RESMI",
    "sameAs": [
      "https://GANTI_URL_LINKEDIN_RESMI",
      "https://GANTI_URL_INSTAGRAM_RESMI"
    ]
  }
  </script>
```

Yang boleh diubah: seluruh nilai string sesuai data perusahaan yang terverifikasi. Jangan tambahkan rating/review palsu dan pastikan tanda kutip & koma JSON tetap valid.  
Pemeriksaan: tempel blok JSON-LD ke *Schema Markup Validator* atau *Google Rich Results Test*.

---

Bagian: Heading Utama (`<h1>`) & Gambar Hero (`<img>`) — Beranda  
File: `index.html`  
Cari dengan Ctrl+F: `class="hero-title"`

KODE SAAT INI:
```html
          <h1 class="hero-title" data-i18n="home.heroTitle" data-i18n-html="true">Merancang fondasi usaha yang <em>tahan lama</em> di seluruh Nusantara.</h1>
```

KODE PENGGANTI:
```html
          <h1 class="hero-title" data-i18n="home.heroTitle" data-i18n-html="true">GANTI_JUDUL_UTAMA_BISNIS_ANDA</h1>
```

Jangan ubah atribut `class`, `data-i18n`, atau `data-i18n-html` — dan perbarui juga teks `home.heroTitle` di `assets/js/translations.js` (ID dan EN). Pastikan hanya ada satu `<h1>` per halaman.

Cari dengan Ctrl+F: `photo-01-hero-hq.jpg`

KODE SAAT INI:
```html
              <img src="./assets/images/photo-01-hero-hq.jpg" width="1376" height="768" loading="eager" data-i18n-alt="home.img01Alt" alt="Arsitektur gedung kantor pusat Pradana Group di Jakarta Selatan dengan fasad batu travertine dan aksen terakota" />
```

KODE PENGGANTI:
```html
              <img src="./assets/images/photo-01-hero-hq.jpg" width="1376" height="768" loading="eager" data-i18n-alt="home.img01Alt" alt="GANTI_DESKRIPSI_ALT_FOTO_GEDUNG_KANTOR_ASLI" />
```

Pertahankan `src`, `width`, `height`, `loading`, dan `data-i18n-alt`. Perbarui juga `home.img01Alt` di `assets/js/translations.js`.

---

### 7A.2 Halaman Profil & Sejarah — `pages/profil-sejarah.html`

Bagian: Title, Meta Description, Robots, Canonical, Open Graph & Twitter — Profil  
File: `pages/profil-sejarah.html`  
Cari dengan Ctrl+F: `<title>`

KODE SAAT INI:
```html
  <title>Profil &amp; Sejarah — Pradana Group</title>
  <meta name="description" content="Kenali perjalanan, identitas, visi, misi, nilai kerja, dan arah pengembangan jangka panjang Pradana Group sebagai mitra usaha lintas sektor di Indonesia." />
  <meta name="robots" content="index, follow" />
  <link rel="canonical" href="https://pradanagroup-demo.id/pages/profil-sejarah.html" />

  <meta property="og:type" content="website" />
  <meta property="og:locale" content="id_ID" />
  <meta property="og:locale:alternate" content="en_US" />
  <meta property="og:title" content="Profil &amp; Sejarah — Pradana Group" />
  <meta property="og:description" content="Kenali perjalanan, identitas, visi, misi, nilai kerja, dan arah pengembangan jangka panjang Pradana Group sebagai mitra usaha lintas sektor di Indonesia." />
  <meta property="og:url" content="https://pradanagroup-demo.id/pages/profil-sejarah.html" />
  <meta property="og:image" content="https://pradanagroup-demo.id/assets/images/photo-07-heritage.jpg" />

  <meta name="twitter:card" content="summary_large_image" />
  <meta name="twitter:title" content="Profil &amp; Sejarah — Pradana Group" />
  <meta name="twitter:description" content="Kenali perjalanan, identitas, visi, misi, nilai kerja, dan arah pengembangan jangka panjang Pradana Group sebagai mitra usaha lintas sektor di Indonesia." />
  <meta name="twitter:image" content="https://pradanagroup-demo.id/assets/images/photo-07-heritage.jpg" />
```

KODE PENGGANTI:
```html
  <title>Profil &amp; Sejarah — GANTI_NAMA_BRAND</title>
  <meta name="description" content="GANTI_DESKRIPSI_UNIK_HALAMAN_PROFIL_DAN_SEJARAH" />
  <meta name="robots" content="index, follow" />
  <link rel="canonical" href="https://GANTI_DENGAN_DOMAIN_FINAL/pages/profil-sejarah.html" />

  <meta property="og:type" content="website" />
  <meta property="og:locale" content="id_ID" />
  <meta property="og:locale:alternate" content="en_US" />
  <meta property="og:title" content="Profil &amp; Sejarah — GANTI_NAMA_BRAND" />
  <meta property="og:description" content="GANTI_DESKRIPSI_UNIK_HALAMAN_PROFIL_DAN_SEJARAH" />
  <meta property="og:url" content="https://GANTI_DENGAN_DOMAIN_FINAL/pages/profil-sejarah.html" />
  <meta property="og:image" content="https://GANTI_DENGAN_DOMAIN_FINAL/assets/images/photo-07-heritage.jpg" />

  <meta name="twitter:card" content="summary_large_image" />
  <meta name="twitter:title" content="Profil &amp; Sejarah — GANTI_NAMA_BRAND" />
  <meta name="twitter:description" content="GANTI_DESKRIPSI_UNIK_HALAMAN_PROFIL_DAN_SEJARAH" />
  <meta name="twitter:image" content="https://GANTI_DENGAN_DOMAIN_FINAL/assets/images/photo-07-heritage.jpg" />
```

Bagian: Heading Utama (`<h1>`) — Profil  
Cari dengan Ctrl+F: `data-i18n="profil.title"`

KODE SAAT INI:
```html
        <h1 data-i18n="profil.title">Tumbuh bersama dinamika industri Indonesia sejak 1998.</h1>
```

KODE PENGGANTI:
```html
        <h1 data-i18n="profil.title">GANTI_JUDUL_UTAMA_PROFIL_PERUSAHAAN</h1>
```

Bagian: Breadcrumb — Profil  
Cari dengan Ctrl+F: `class="breadcrumb"`

KODE SAAT INI:
```html
        <nav class="breadcrumb" aria-label="Breadcrumb">
          <a href="../index.html" data-i18n="nav.breadcrumbHome">Beranda</a>
          <span class="breadcrumb-sep" aria-hidden="true">/</span>
          <span data-i18n="profil.eyebrow">Profil &amp; Sejarah</span>
        </nav>
```

Catatan: Jangan ubah `href="../index.html"` selama nama file utama tetap `index.html`.  
Pemeriksaan: buka `pages/profil-sejarah.html`, cek title, meta description, canonical, dan klik tautan breadcrumb kembali ke Beranda.

---

### 7A.3 Halaman Tim & Manajemen — `pages/tim-manajemen.html`

Bagian: Title, Meta Description, Robots, Canonical, Open Graph & Twitter — Tim  
File: `pages/tim-manajemen.html`  
Cari dengan Ctrl+F: `<title>`

KODE SAAT INI:
```html
  <title>Tim &amp; Manajemen — Pradana Group</title>
  <meta name="description" content="Struktur kepemimpinan, dewan direksi, dan praktisi lintas disiplin yang mengawal tata kelola, analisis investasi, dan eksekusi proyek Pradana Group." />
  <meta name="robots" content="index, follow" />
  <link rel="canonical" href="https://pradanagroup-demo.id/pages/tim-manajemen.html" />

  <meta property="og:type" content="website" />
  <meta property="og:locale" content="id_ID" />
  <meta property="og:locale:alternate" content="en_US" />
  <meta property="og:title" content="Tim &amp; Manajemen — Pradana Group" />
  <meta property="og:description" content="Struktur kepemimpinan, dewan direksi, dan praktisi lintas disiplin yang mengawal tata kelola, analisis investasi, dan eksekusi proyek Pradana Group." />
  <meta property="og:url" content="https://pradanagroup-demo.id/pages/tim-manajemen.html" />
  <meta property="og:image" content="https://pradanagroup-demo.id/assets/images/photo-03-leadership.jpg" />

  <meta name="twitter:card" content="summary_large_image" />
  <meta name="twitter:title" content="Tim &amp; Manajemen — Pradana Group" />
  <meta name="twitter:description" content="Struktur kepemimpinan, dewan direksi, dan praktisi lintas disiplin yang mengawal tata kelola, analisis investasi, dan eksekusi proyek Pradana Group." />
  <meta name="twitter:image" content="https://pradanagroup-demo.id/assets/images/photo-03-leadership.jpg" />
```

KODE PENGGANTI:
```html
  <title>Tim &amp; Manajemen — GANTI_NAMA_BRAND</title>
  <meta name="description" content="GANTI_DESKRIPSI_UNIK_HALAMAN_TIM_DAN_MANAJEMEN" />
  <meta name="robots" content="index, follow" />
  <link rel="canonical" href="https://GANTI_DENGAN_DOMAIN_FINAL/pages/tim-manajemen.html" />

  <meta property="og:type" content="website" />
  <meta property="og:locale" content="id_ID" />
  <meta property="og:locale:alternate" content="en_US" />
  <meta property="og:title" content="Tim &amp; Manajemen — GANTI_NAMA_BRAND" />
  <meta property="og:description" content="GANTI_DESKRIPSI_UNIK_HALAMAN_TIM_DAN_MANAJEMEN" />
  <meta property="og:url" content="https://GANTI_DENGAN_DOMAIN_FINAL/pages/tim-manajemen.html" />
  <meta property="og:image" content="https://GANTI_DENGAN_DOMAIN_FINAL/assets/images/photo-03-leadership.jpg" />

  <meta name="twitter:card" content="summary_large_image" />
  <meta name="twitter:title" content="Tim &amp; Manajemen — GANTI_NAMA_BRAND" />
  <meta name="twitter:description" content="GANTI_DESKRIPSI_UNIK_HALAMAN_TIM_DAN_MANAJEMEN" />
  <meta name="twitter:image" content="https://GANTI_DENGAN_DOMAIN_FINAL/assets/images/photo-03-leadership.jpg" />
```

Bagian: Heading Utama (`<h1>`) & Potret Pimpinan — Tim  
Cari dengan Ctrl+F: `data-i18n="tim.title"`

KODE SAAT INI:
```html
        <h1 data-i18n="tim.title">Digerakkan oleh praktisi yang memahami ruang rapat dan lapangan.</h1>
```

KODE PENGGANTI:
```html
        <h1 data-i18n="tim.title">GANTI_JUDUL_UTAMA_HALAMAN_TIM</h1>
```

Cari dengan Ctrl+F: `photo-03-leadership.jpg`

KODE SAAT INI:
```html
              <img src="../assets/images/photo-03-leadership.jpg" width="896" height="1200" loading="eager" style="object-position:50% 15%;" data-i18n-alt="home.img03Alt" alt="Potret pimpinan Pradana Group mengenakan jas teal tua di koridor gedung batu travertine" />
```

KODE PENGGANTI:
```html
              <img src="../assets/images/photo-03-leadership.jpg" width="896" height="1200" loading="eager" style="object-position:50% 15%;" data-i18n-alt="home.img03Alt" alt="GANTI_NAMA_DAN_JABATAN_PIMPINAN_ASLI" />
```

Pemeriksaan: pastikan wajah pimpinan tidak terpotong di HP maupun desktop, serta teks `alt` & `home.img03Alt` di `translations.js` sudah cocok.

---

### 7A.4 Halaman Layanan Utama — `pages/layanan-utama.html`

Bagian: Title, Meta Description, Robots, Canonical, Open Graph & Twitter — Layanan Utama  
File: `pages/layanan-utama.html`  
Cari dengan Ctrl+F: `<title>`

KODE SAAT INI:
```html
  <title>Layanan Utama — Pradana Group</title>
  <meta name="description" content="Tiga lini layanan terintegrasi Pradana Group: Pengembangan Kawasan &amp; Properti Usaha, Penasihat Strategi Korporat, serta Integrasi Operasional &amp; Rantai Pasok." />
  <meta name="robots" content="index, follow" />
  <link rel="canonical" href="https://pradanagroup-demo.id/pages/layanan-utama.html" />

  <meta property="og:type" content="website" />
  <meta property="og:locale" content="id_ID" />
  <meta property="og:locale:alternate" content="en_US" />
  <meta property="og:title" content="Layanan Utama — Pradana Group" />
  <meta property="og:description" content="Tiga lini layanan terintegrasi Pradana Group: Pengembangan Kawasan &amp; Properti Usaha, Penasihat Strategi Korporat, serta Integrasi Operasional &amp; Rantai Pasok." />
  <meta property="og:url" content="https://pradanagroup-demo.id/pages/layanan-utama.html" />
  <meta property="og:image" content="https://pradanagroup-demo.id/assets/images/photo-04-strategy.jpg" />

  <meta name="twitter:card" content="summary_large_image" />
  <meta name="twitter:title" content="Layanan Utama — Pradana Group" />
  <meta name="twitter:description" content="Tiga lini layanan terintegrasi Pradana Group: Pengembangan Kawasan &amp; Properti Usaha, Penasihat Strategi Korporat, serta Integrasi Operasional &amp; Rantai Pasok." />
  <meta name="twitter:image" content="https://pradanagroup-demo.id/assets/images/photo-04-strategy.jpg" />
```

KODE PENGGANTI:
```html
  <title>Layanan Utama — GANTI_NAMA_BRAND</title>
  <meta name="description" content="GANTI_DESKRIPSI_UNIK_HALAMAN_LAYANAN_UTAMA" />
  <meta name="robots" content="index, follow" />
  <link rel="canonical" href="https://GANTI_DENGAN_DOMAIN_FINAL/pages/layanan-utama.html" />

  <meta property="og:type" content="website" />
  <meta property="og:locale" content="id_ID" />
  <meta property="og:locale:alternate" content="en_US" />
  <meta property="og:title" content="Layanan Utama — GANTI_NAMA_BRAND" />
  <meta property="og:description" content="GANTI_DESKRIPSI_UNIK_HALAMAN_LAYANAN_UTAMA" />
  <meta property="og:url" content="https://GANTI_DENGAN_DOMAIN_FINAL/pages/layanan-utama.html" />
  <meta property="og:image" content="https://GANTI_DENGAN_DOMAIN_FINAL/assets/images/photo-04-strategy.jpg" />

  <meta name="twitter:card" content="summary_large_image" />
  <meta name="twitter:title" content="Layanan Utama — GANTI_NAMA_BRAND" />
  <meta name="twitter:description" content="GANTI_DESKRIPSI_UNIK_HALAMAN_LAYANAN_UTAMA" />
  <meta name="twitter:image" content="https://GANTI_DENGAN_DOMAIN_FINAL/assets/images/photo-04-strategy.jpg" />
```

Bagian: Heading Utama (`<h1>`) — Layanan Utama  
Cari dengan Ctrl+F: `data-i18n="layanan.title"`

KODE SAAT INI:
```html
        <h1 data-i18n="layanan.title">Pendampingan terstruktur dari tahap pemetaan hingga operasional.</h1>
```

KODE PENGGANTI:
```html
        <h1 data-i18n="layanan.title">GANTI_JUDUL_UTAMA_LAYANAN_BISNIS</h1>
```

Pemeriksaan: pastikan link anchor `#lini-01`, `#lini-02`, `#lini-03` dari Beranda dan Footer masih melompat tepat ke section terkait.

---

### 7A.5 Halaman Detail Layanan — `pages/detail-layanan.html`

Bagian: Title, Meta Description, Robots, Canonical, Open Graph & Twitter — Detail Layanan  
File: `pages/detail-layanan.html`  
Cari dengan Ctrl+F: `<title>`

KODE SAAT INI:
```html
  <title>Detail Layanan &amp; Konsultasi — Pradana Group</title>
  <meta name="description" content="Pelajari ruang lingkup pekerjaan, tahapan proses, keluaran dokumen, persyaratan awal, tanya jawab umum, serta formulir konsultasi Pradana Group." />
  <meta name="robots" content="index, follow" />
  <link rel="canonical" href="https://pradanagroup-demo.id/pages/detail-layanan.html" />

  <meta property="og:type" content="website" />
  <meta property="og:locale" content="id_ID" />
  <meta property="og:locale:alternate" content="en_US" />
  <meta property="og:title" content="Detail Layanan &amp; Konsultasi — Pradana Group" />
  <meta property="og:description" content="Pelajari ruang lingkup pekerjaan, tahapan proses, keluaran dokumen, persyaratan awal, tanya jawab umum, serta formulir konsultasi Pradana Group." />
  <meta property="og:url" content="https://pradanagroup-demo.id/pages/detail-layanan.html" />
  <meta property="og:image" content="https://pradanagroup-demo.id/assets/images/photo-02-boardroom.jpg" />

  <meta name="twitter:card" content="summary_large_image" />
  <meta name="twitter:title" content="Detail Layanan &amp; Konsultasi — Pradana Group" />
  <meta name="twitter:description" content="Pelajari ruang lingkup pekerjaan, tahapan proses, keluaran dokumen, persyaratan awal, tanya jawab umum, serta formulir konsultasi Pradana Group." />
  <meta name="twitter:image" content="https://pradanagroup-demo.id/assets/images/photo-02-boardroom.jpg" />
```

KODE PENGGANTI:
```html
  <title>Detail Layanan &amp; Konsultasi — GANTI_NAMA_BRAND</title>
  <meta name="description" content="GANTI_DESKRIPSI_UNIK_HALAMAN_DETAIL_LAYANAN_DAN_KONSULTASI" />
  <meta name="robots" content="index, follow" />
  <link rel="canonical" href="https://GANTI_DENGAN_DOMAIN_FINAL/pages/detail-layanan.html" />

  <meta property="og:type" content="website" />
  <meta property="og:locale" content="id_ID" />
  <meta property="og:locale:alternate" content="en_US" />
  <meta property="og:title" content="Detail Layanan &amp; Konsultasi — GANTI_NAMA_BRAND" />
  <meta property="og:description" content="GANTI_DESKRIPSI_UNIK_HALAMAN_DETAIL_LAYANAN_DAN_KONSULTASI" />
  <meta property="og:url" content="https://GANTI_DENGAN_DOMAIN_FINAL/pages/detail-layanan.html" />
  <meta property="og:image" content="https://GANTI_DENGAN_DOMAIN_FINAL/assets/images/photo-02-boardroom.jpg" />

  <meta name="twitter:card" content="summary_large_image" />
  <meta name="twitter:title" content="Detail Layanan &amp; Konsultasi — GANTI_NAMA_BRAND" />
  <meta name="twitter:description" content="GANTI_DESKRIPSI_UNIK_HALAMAN_DETAIL_LAYANAN_DAN_KONSULTASI" />
  <meta name="twitter:image" content="https://GANTI_DENGAN_DOMAIN_FINAL/assets/images/photo-02-boardroom.jpg" />
```

Bagian: Heading Utama (`<h1>`) — Detail Layanan  
Cari dengan Ctrl+F: `data-i18n="detail.title"`

KODE SAAT INI:
```html
        <h1 data-i18n="detail.title">Ruang lingkup jelas, alur kerja transparan, keluaran terukur.</h1>
```

KODE PENGGANTI:
```html
        <h1 data-i18n="detail.title">GANTI_JUDUL_UTAMA_DETAIL_LAYANAN</h1>
```

Pemeriksaan: pastikan link `#formulir-konsultasi` dari halaman lain masih mendarat tepat di formulir, serta validasi form berjalan baik.

---

### 7A.6 Halaman Solusi Industri — `pages/solusi-industri.html`

Bagian: Title, Meta Description, Robots, Canonical, Open Graph & Twitter — Solusi Industri  
File: `pages/solusi-industri.html`  
Cari dengan Ctrl+F: `<title>`

KODE SAAT INI:
```html
  <title>Solusi Industri — Pradana Group</title>
  <meta name="description" content="Pendekatan penerapan layanan Pradana Group untuk sektor manufaktur &amp; logistik, properti komersial, agrobisnis terpadu, serta energi &amp; utilitas kawasan." />
  <meta name="robots" content="index, follow" />
  <link rel="canonical" href="https://pradanagroup-demo.id/pages/solusi-industri.html" />

  <meta property="og:type" content="website" />
  <meta property="og:locale" content="id_ID" />
  <meta property="og:locale:alternate" content="en_US" />
  <meta property="og:title" content="Solusi Industri — Pradana Group" />
  <meta property="og:description" content="Pendekatan penerapan layanan Pradana Group untuk sektor manufaktur &amp; logistik, properti komersial, agrobisnis terpadu, serta energi &amp; utilitas kawasan." />
  <meta property="og:url" content="https://pradanagroup-demo.id/pages/solusi-industri.html" />
  <meta property="og:image" content="https://pradanagroup-demo.id/assets/images/photo-08-industry.jpg" />

  <meta name="twitter:card" content="summary_large_image" />
  <meta name="twitter:title" content="Solusi Industri — Pradana Group" />
  <meta name="twitter:description" content="Pendekatan penerapan layanan Pradana Group untuk sektor manufaktur &amp; logistik, properti komersial, agrobisnis terpadu, serta energi &amp; utilitas kawasan." />
  <meta name="twitter:image" content="https://pradanagroup-demo.id/assets/images/photo-08-industry.jpg" />
```

KODE PENGGANTI:
```html
  <title>Solusi Industri — GANTI_NAMA_BRAND</title>
  <meta name="description" content="GANTI_DESKRIPSI_UNIK_HALAMAN_SOLUSI_INDUSTRI" />
  <meta name="robots" content="index, follow" />
  <link rel="canonical" href="https://GANTI_DENGAN_DOMAIN_FINAL/pages/solusi-industri.html" />

  <meta property="og:type" content="website" />
  <meta property="og:locale" content="id_ID" />
  <meta property="og:locale:alternate" content="en_US" />
  <meta property="og:title" content="Solusi Industri — GANTI_NAMA_BRAND" />
  <meta property="og:description" content="GANTI_DESKRIPSI_UNIK_HALAMAN_SOLUSI_INDUSTRI" />
  <meta property="og:url" content="https://GANTI_DENGAN_DOMAIN_FINAL/pages/solusi-industri.html" />
  <meta property="og:image" content="https://GANTI_DENGAN_DOMAIN_FINAL/assets/images/photo-08-industry.jpg" />

  <meta name="twitter:card" content="summary_large_image" />
  <meta name="twitter:title" content="Solusi Industri — GANTI_NAMA_BRAND" />
  <meta name="twitter:description" content="GANTI_DESKRIPSI_UNIK_HALAMAN_SOLUSI_INDUSTRI" />
  <meta name="twitter:image" content="https://GANTI_DENGAN_DOMAIN_FINAL/assets/images/photo-08-industry.jpg" />
```

Bagian: Heading Utama (`<h1>`) — Solusi Industri  
Cari dengan Ctrl+F: `data-i18n="industri.title"`

KODE SAAT INI:
```html
        <h1 data-i18n="industri.title">Pendekatan yang menyesuaikan karakter setiap sektor usaha.</h1>
```

KODE PENGGANTI:
```html
        <h1 data-i18n="industri.title">GANTI_JUDUL_UTAMA_SOLUSI_INDUSTRI</h1>
```

Pemeriksaan: pastikan keempat tab sektor (`Manufaktur`, `Properti`, `Agrobisnis`, `Energi`) menampilkan konten & foto tanpa error.

---

### 7A.7 Sinkronisasi Metadata Dinamis di JavaScript (`assets/js/translations.js`)

Karena pengalih bahasa memperbarui `<title>`, `meta description`, `og:title`, dan `og:description` saat halaman dimuat, Anda **WAJIB** memperbarui blok `meta` pada `id` dan `en` di `assets/js/translations.js` agar perubahan SEO di HTML tidak tertimpa nilai demo lama.

File: `assets/js/translations.js`  
Cari dengan Ctrl+F: `meta: {`

KODE SAAT INI (cabang `id`):
```html
    meta: {
      home: {
        title: "Pradana Group — Pengembangan Bisnis, Infrastruktur & Strategi Korporat",
        description: "Pradana Group adalah grup pengembangan usaha dan penasihat strategi korporat berbasis di Jakarta Selatan untuk proyek kawasan, rantai pasok, dan transformasi operasional."
      },
```

KODE PENGGANTI:
```html
    meta: {
      home: {
        title: "GANTI_NAMA_BRAND — GANTI_TAGLINE_UTAMA_SINGKAT",
        description: "GANTI_DENGAN_DESKRIPSI_UNIK_HALAMAN_BERANDA_140_160_KARAKTER"
      },
```

Lakukan penyesuaian yang sama untuk entri `profil`, `tim`, `layanan`, `detail`, dan `industri` di cabang `id` dan `en`.  
Pemeriksaan: buka browser DevTools, tekan toggle `ID` ↔ `EN`, dan pastikan judul tab browser ikut berubah sesuai nilai baru.

---

### 7A.8 Elemen SEO yang TIDAK DIGUNAKAN
- **`<link rel="alternate" hreflang="...">`**: **TIDAK DIGUNAKAN** karena sistem bilingual bekerja di sisi klien pada URL yang sama (bukan URL terpisah `/id/` dan `/en/`). Jangan menambahkan klaim pengindeksan URL terpisah sebelum membuat versi halaman multi-URL.
- **Google Analytics / Tag Manager / Meta Pixel**: **TIDAK DIGUNAKAN**.
- **JSON-LD di 5 subhalaman (`pages/*.html`)**: **TIDAK DIGUNAKAN**; schema `Organization` hanya dipasang terpusat di `index.html`.
