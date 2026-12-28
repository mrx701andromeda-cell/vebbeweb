# PANDUAN PENGGANTIAN WEBSITE — Rumah Sela (D080)

Panduan ini ditulis khusus untuk struktur aktual `Rumah_Sela_WEBSITE/` agar pemilik bisnis atau tim VEBBEWEB dapat mengubah website demo ini menjadi website bisnis sungguhan tanpa menebak-nebak lokasi file.

**Legenda Status:**
- `WAJIB DIGANTI / WAJIB DIISI` — data contoh demo yang harus diganti sebelum publikasi.
- `OPSIONAL` — boleh disesuaikan bila pelanggan memiliki materi tambahan.
- `SUDAH DIKONFIGURASI` — sudah berfungsi di website statis ini.
- `BUTUH PIHAK KETIGA` — memerlukan akun/layanan eksternal bila ingin diaktifkan penuh.
- `TIDAK DIGUNAKAN` — tidak termasuk dalam paket Signature Web Basic ini.

---

## 1. Identitas & Branding

| Item / Bagian | Status | Data yang Harus Disiapkan | Lokasi File Aktual | Cara Mengganti | Cara Memeriksa |
|---|---|---|---|---|---|
| Nama brand (`Rumah Sela`) | WAJIB DIGANTI / WAJIB DIISI | Nama bisnis final | `assets/js/data.js`, `assets/js/translations.js`, semua 8 file `*.html` (`header`, `footer`, `<title>`, OG, JSON-LD) | Cari & ganti dengan hati-hati kata `Rumah Sela` di semua file | Pastikan tidak ada nama demo tersisa lewat pencarian teks proyek |
| Logo Monogram | WAJIB DIGANTI / WAJIB DIISI | File SVG/PNG logo final | `assets/icons/logo-mark.svg` | Timpa file dengan nama sama (disarankan rasio 1:1) | Buka `index.html` dan cek logo di header, menu mobile, dan footer |
| Favicon | WAJIB DIGANTI / WAJIB DIISI | Ikon persegi SVG/PNG | `favicon.svg` | Timpa `favicon.svg` di root folder | Refresh paksa (`Ctrl+F5`) dan cek tab browser |
| Palet warna & Tipografi | OPSIONAL | Kode warna HEX & nama font | `assets/css/style.css` (`:root`) + `<link>` Google Fonts di `<head>` 8 file HTML | Ubah variabel `--cobalt`, `--ink`, `--bg-cloud`, `--font-display`, `--font-body` | Cek kontras teks & tampilan tombol di desktop dan HP |

---

## 2. Konten Website & Bahasa (ID / EN)

| Item / Bagian | Status | Data yang Harus Disiapkan | Lokasi File Aktual | Cara Mengganti | Cara Memeriksa |
|---|---|---|---|---|---|
| Seluruh copy antarmuka, hero, profil, fasilitas, aturan, pesan form | WAJIB DIGANTI / WAJIB DIISI | Teks final Bahasa Indonesia & Bahasa Inggris | `assets/js/translations.js` (`id` & `en`) + teks default di 8 file HTML | Edit teks di objek `id` dan padanannya di objek `en`; sinkronkan juga teks default di HTML | Uji tombol `ID` dan `EN` di setiap halaman, pastikan tidak ada teks tertinggal |
| Bahasa default | SUDAH DIKONFIGURASI | — | `assets/js/main.js` (`getStoredLang()`) | Default adalah `'id'`. Jika ingin default Inggris, ubah `return 'id';` menjadi `return 'en';` | Buka tab Incognito baru dan cek bahasa awal |
| Klaim / keterangan `(data demo)` | WAJIB DIGANTI / WAJIB DIISI | Data bisnis terverifikasi | `assets/js/translations.js`, `assets/js/data.js`, footer 8 file HTML | Hapus kalimat contoh demo setelah semua data diganti dengan data asli | Cari kata `demo` atau `contoh` di seluruh folder proyek |

---

## 3. Foto & Aset Visual (Batas Tepat 10 Foto)

Website ini dirancang tepat sesuai kuota paket: **10 foto lokal** di `assets/images/`. Seluruh 10 foto ditampilkan pada halaman galeri `pages/fasilitas.html#galeri` dan sebagian dipakai ulang di hero, tipe kamar, dan detail kamar.

> **Catatan transparan:** Pada paket demo ini, file `07`–`10` adalah potongan detail arsitektur dari foto utama demo agar seluruh 10 slot gambar terisi tajam secara lokal tanpa tautan eksternal rapuh. **Ganti seluruh 10 file dengan foto asli properti klien sebelum dipublikasikan.**

| Nama File Aktual | Status | Fungsi & Lokasi Tampil | Ukuran / Rasio Disarankan | Alt & Caption ID/EN |
|---|---|---|---|---|
| `assets/images/01-hero-eksterior.jpg` | WAJIB DIGANTI | Hero utama `index.html`, OG image `index.html`, galeri Lightbox | 16:9 (min. 1376×768 JPG/WebP) | `assets/js/data.js` (`photo-01`) |
| `assets/images/02-kamar-deluxe.jpg` | WAJIB DIGANTI | Kartu & detail `Sela Teduh`/`Sela Pohon`, hero `pages/tipe-kamar.html` | 4:3 (min. 1200×896) | `assets/js/data.js` (`photo-02`) |
| `assets/images/03-kamar-standar.jpg` | WAJIB DIGANTI | Kartu & detail `Sela Esensial`, hero `pages/harga.html` | 4:3 (min. 1200×896) | `assets/js/data.js` (`photo-03`) |
| `assets/images/04-kamar-mandi.jpg` | WAJIB DIGANTI | Galeri kamar, hero `pages/aturan.html`, Lightbox | 4:3 (min. 1200×896) | `assets/js/data.js` (`photo-04`) |
| `assets/images/05-dapur-bersama.jpg` | WAJIB DIGANTI | Bento fasilitas `index.html`, hero & kartu `pages/fasilitas.html` | 4:3 (min. 1200×896) | `assets/js/data.js` (`photo-05`) |
| `assets/images/06-ruang-bersama-parkir.jpg` | WAJIB DIGANTI | Bento fasilitas `index.html`, `pages/tentang.html`, Lightbox | 4:3 (min. 1200×896) | `assets/js/data.js` (`photo-06`) |
| `assets/images/07-fasad-roster-cobalt.jpg` | WAJIB DIGANTI | Detail fasad `index.html`, kartu `Sela Pohon` | 4:3 (min. 960×720) | `assets/js/data.js` (`photo-07`) |
| `assets/images/08-sudut-kerja-deluxe.jpg` | WAJIB DIGANTI | Thumbnail detail kamar `Sela Teduh`/`Sela Pohon` | 4:3 (min. 960×720) | `assets/js/data.js` (`photo-08`) |
| `assets/images/09-area-taman-dapur.jpg` | WAJIB DIGANTI | Hero `pages/tentang.html`, thumbnail `Sela Esensial` | 4:3 (min. 960×720) | `assets/js/data.js` (`photo-09`) |
| `assets/images/10-area-parkir-kanopi.jpg` | WAJIB DIGANTI | Kartu parkir `pages/fasilitas.html`, Lightbox | 4:3 (min. 960×720) | `assets/js/data.js` (`photo-10`) |

**Cara memeriksa:** buka `pages/fasilitas.html#galeri` dan klik setiap foto satu per satu di Lightbox untuk memastikan tidak ada foto pecah, buram, atau terpotong.

---

## 4. Informasi Bisnis, Kontak & Peta

| Item / Bagian | Status | Data yang Harus Disiapkan | Lokasi File Aktual | Cara Mengganti | Cara Memeriksa |
|---|---|---|---|---|---|
| Nomor WhatsApp | WAJIB DIGANTI | Format internasional tanpa `+` atau spasi (cth: `6281234567890`) | `assets/js/data.js` (`whatsappNumber`, `whatsappDisplay`) + fallback `wa.me` di 8 file HTML | Ganti `6281200000800` dan `+62 812-0000-0800` | Klik floating WA & tombol WA di footer/detail/harga |
| Alamat lengkap & email | WAJIB DIGANTI | Alamat jalan & email bisnis | `assets/js/data.js`, footer 8 file HTML, `index.html` (JSON-LD), `pages/lokasi.html` | Edit teks alamat & `mailto:` | Periksa footer di seluruh halaman & halaman Lokasi |
| Peta Embed & Tautan Maps | WAJIB DIGANTI | Koordinat / URL Embed Google Maps resmi | `pages/lokasi.html` (`<iframe src="...">` & `maps.google.com`) + `assets/js/data.js` (`mapsUrl`) | Ganti `src` iframe dengan embed Google Maps pemilik dan perbarui `href` tombol petunjuk arah | Buka `pages/lokasi.html`, pastikan pin berada di lokasi benar |
| Media sosial | OPSIONAL | URL Instagram/TikTok asli (jika ditampilkan) | `assets/js/data.js` (`instagramUrl`, `tiktokUrl`) | Sesuaikan atau tambahkan tautan di footer jika diminta | Pastikan tautan tidak mengarah ke akun fiktif |

---

## 5. Data Khusus Kategori Rumah Kos

| Item / Bagian | Status | Lokasi File Aktual | Cara Mengganti | Cara Memeriksa |
|---|---|---|---|---|
| 3 Tipe Kamar, ukuran, kapasitas, fasilitas & tarif | WAJIB DIGANTI | `assets/js/data.js` (`ROOM_TYPES`) | Edit `name`, `sizeSqm`, `monthlyRate`, `sixMonthRate`, `annualRate`, `deposit`, `bathroomLabel`, `amenities` untuk ID dan EN | Cek `pages/tipe-kamar.html`, `pages/detail-kamar.html`, dan `pages/harga.html` |
| Biaya penghuni ke-2 & parkir mobil | WAJIB DIGANTI | `assets/js/data.js` (`extraOccupantMonthlyFee`, `carParkingMonthlyFee`) + teks `translations.js` | Ubah nominal angka dan teks label `est_occ_2`, `est_parking_label`, `fee_exc_2`, `fee_exc_3` | Uji kalkulator di `pages/harga.html` |
| Status ketersediaan kamar | WAJIB DIGANTI | `assets/js/data.js` (`statusNote`) | Saat ini berbasis konfirmasi WhatsApp (tanpa database real-time) | Cek baris `Status Unit` di `pages/detail-kamar.html` |
| Aturan penghuni | WAJIB DIGANTI | `pages/aturan.html` + `assets/js/translations.js` (`rule_1_*` s.d. `rule_6_*`) | Perbarui poin tata tertib sesuai kebijakan pengelola | Buka semua accordion di `pages/aturan.html` dalam mode ID dan EN |

---

## 6. Technical SEO & Integrasi Eksternal

| Item / Bagian | Status | Lokasi File Aktual | Cara Mengganti / Konfigurasi |
|---|---|---|---|
| `sitemap.xml` | WAJIB DIGANTI | `sitemap.xml` | Ganti seluruh `https://DOMAIN-FINAL-RUMAHSELA.example` dengan domain final HTTPS |
| `robots.txt` | WAJIB DIGANTI | `robots.txt` | Ganti domain pada baris `Sitemap:` |
| Google Search Console | BUTUH PIHAK KETIGA | Panel hosting/DNS | Verifikasi domain setelah live lalu submit `sitemap.xml` |
| Google Business Profile | OPSIONAL | Akun Google pemilik | Tautkan URL website final setelah aktif |
| Google Analytics 4 / Meta Pixel / GTM | TIDAK DIGUNAKAN | — | Tidak dipasang pada demo ini; tambahkan manual di `<head>` hanya bila diminta |
| Form survei ke email/database | BUTUH PIHAK KETIGA | `pages/lokasi.html`, `assets/js/main.js` | Saat ini **frontend-only** (draft ke WhatsApp). Gunakan Formspree/backend jika ingin pengiriman otomatis |

---

## 7A. Panduan Penggantian SEO Lengkap dengan Kode HTML Asli (Semua 8 Halaman)

> **Catatan Penting Bilingual SEO:** Karena tombol `ID`/`EN` mengubah teks di sisi klien pada URL yang sama menggunakan `localStorage`, versi default yang diindeks mesin pencari adalah **Bahasa Indonesia**. Setiap kali Anda mengganti teks `<title>`, `<meta name="description">`, atau `<h1>` di file HTML, **wajib sinkronkan juga** nilai key yang sesuai di `assets/js/translations.js` (`id` dan `en`).

### Halaman: Beranda Kos (Home) (`index.html`)

#### A. Title Tag — Beranda Kos (Home)
File: `index.html`  
Cari dengan Ctrl+F: `<title>`

KODE SAAT INI:
```html
<title>Rumah Sela — Hunian Kos Tenang &amp; Bernuansa Biofilik</title>
```

KODE PENGGANTI:
```html
<title>GANTI_DENGAN_JUDUL_UNIK_HALAMAN — GANTI_NAMA_BRAND</title>
```
Yang diubah: teks di antara `<title>` dan `</title>`. Jangan menghapus tag. **Penting:** sinkronkan juga nilai `meta_*_title` di `assets/js/translations.js` (ID dan EN) karena JavaScript memperbarui `document.title` saat bahasa diganti.  
Pemeriksaan: buka halaman di browser, cek judul tab, dan pastikan judul ID/EN muncul satu kali tanpa terpotong.

#### B. Meta Description — Beranda Kos (Home)
File: `index.html`  
Cari dengan Ctrl+F: `name="description"`

KODE SAAT INI:
```html
<meta name="description" content="Rumah Sela adalah rumah kos modern bernuansa biofilik di kawasan Pogung Lor, Sleman. Kamar terang, fasilitas lengkap, harga mulai Rp 1.350.000/bulan (data demo).">
```

KODE PENGGANTI:
```html
<meta name="description" content="GANTI_DENGAN_DESKRIPSI_UNIK_HALAMAN_INI">
```
Yang diubah: hanya nilai atribut `content`. Sinkronkan juga `meta_*_desc` di `assets/js/translations.js`.  
Pemeriksaan: cek source halaman (`Ctrl+U`) dan pastikan hanya ada satu tag `meta name="description"`.

#### C. Canonical URL — Beranda Kos (Home)
File: `index.html`  
Cari dengan Ctrl+F: `rel="canonical"`

KODE SAAT INI:
```html
<link rel="canonical" href="https://DOMAIN-FINAL-RUMAHSELA.example/">
```

KODE PENGGANTI:
```html
<link rel="canonical" href="https://GANTI_DENGAN_DOMAIN_FINAL/">
```
Yang diubah: ganti domain contoh `DOMAIN-FINAL-RUMAHSELA.example` dengan domain final HTTPS milik pelanggan.  
Pemeriksaan: pastikan URL canonical bisa dibuka dengan status `200 OK` setelah deploy.

#### D. Meta Robots — Beranda Kos (Home)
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
Yang diubah: biarkan `index, follow` agar halaman dapat diindeks mesin pencari. Gunakan `noindex, follow` hanya jika halaman tertentu memang ingin disembunyikan.  
Pemeriksaan: pastikan tidak ada `noindex` tidak sengaja pada halaman produksi.

#### E. Open Graph — Beranda Kos (Home)
File: `index.html`  
Cari dengan Ctrl+F: `property="og:title"`

KODE SAAT INI:
```html
<meta property="og:title" content="Rumah Sela — Hunian Kos Tenang &amp; Bernuansa Biofilik">
<meta property="og:description" content="Rumah kos modern bernuansa biofilik dengan pencahayaan alami, taman dalam, dan fasilitas lengkap di Pogung Lor, Sleman (data demo).">
<meta property="og:type" content="website">
<meta property="og:url" content="https://DOMAIN-FINAL-RUMAHSELA.example/">
<meta property="og:image" content="https://DOMAIN-FINAL-RUMAHSELA.example/assets/images/01-hero-eksterior.jpg">
<meta property="og:locale" content="id_ID">
<meta property="og:locale:alternate" content="en_US">
```

KODE PENGGANTI:
```html
<meta property="og:title" content="GANTI_DENGAN_JUDUL_HALAMAN_FINAL">
<meta property="og:description" content="GANTI_DENGAN_DESKRIPSI_HALAMAN_FINAL">
<meta property="og:type" content="website">
<meta property="og:url" content="https://GANTI_DENGAN_DOMAIN_FINAL/">
<meta property="og:image" content="https://GANTI_DENGAN_DOMAIN_FINAL/assets/images/01-hero-eksterior.jpg">
<meta property="og:locale" content="id_ID">
<meta property="og:locale:alternate" content="en_US">
```
Yang diubah: nilai `content` pada `og:title`, `og:description`, `og:url`, dan domain/path pada `og:image`. Pastikan gambar preview berukuran lanskap jelas (misal 1200×630 atau gambar utama yang valid) dan dapat diakses publik lewat HTTPS.  
Pemeriksaan: uji URL setelah live dengan preview tautan WhatsApp / Open Graph Debugger.

#### F. Twitter / X Card — Beranda Kos (Home)
File: `index.html`  
Cari dengan Ctrl+F: `name="twitter:card"`

KODE SAAT INI:
```html
<meta name="twitter:card" content="summary_large_image">
<meta name="twitter:title" content="Rumah Sela — Hunian Kos Tenang &amp; Bernuansa Biofilik">
<meta name="twitter:description" content="Rumah kos modern bernuansa biofilik dengan kamar terang dan fasilitas lengkap di Pogung Lor, Sleman (data demo).">
<meta name="twitter:image" content="https://DOMAIN-FINAL-RUMAHSELA.example/assets/images/01-hero-eksterior.jpg">
```

KODE PENGGANTI:
```html
<meta name="twitter:card" content="summary_large_image">
<meta name="twitter:title" content="GANTI_DENGAN_JUDUL_HALAMAN_FINAL">
<meta name="twitter:description" content="GANTI_DENGAN_DESKRIPSI_HALAMAN_FINAL">
<meta name="twitter:image" content="https://GANTI_DENGAN_DOMAIN_FINAL/assets/images/01-hero-eksterior.jpg">
```
Yang diubah: sesuaikan `twitter:title`, `twitter:description`, dan URL HTTPS pada `twitter:image`. Pertahankan `summary_large_image`.  
Pemeriksaan: pastikan path gambar tidak 404 setelah dipublikasikan.

#### G. Heading Utama (H1 & H2) — Beranda Kos (Home)
File: `index.html`  
Cari dengan Ctrl+F: `<h1`

KODE SAAT INI:
```html
<h1 class="display-hero" data-i18n="home_h1">Ruang tinggal tenang di sela ritme kota.</h1>
<h2 class="heading-lg" data-i18n="home_intro_h2">Cahaya pagi, udara silang, dan jeda hijau di setiap lantai.</h2>
```

KODE PENGGANTI:
```html
<h1 class="display-hero" data-i18n="home_h1">GANTI_DENGAN_H1_UTAMA_HALAMAN</h1>
```
Yang diubah: teks di dalam `<h1>` dan `<h2>`, serta **wajib** perbarui key `data-i18n` yang sama di `assets/js/translations.js` (versi ID dan EN) agar teks tidak kembali ke teks demo saat halaman dimuat ulang. Pertahankan tepat satu `<h1>` per halaman.  
Pemeriksaan: periksa di DevTools / outline dokumen bahwa hanya ada satu `<h1>` utama dan hierarki `H1 -> H2 -> H3` rapi.

#### H. Gambar & Alt Text Contoh Utama — Beranda Kos (Home)
File: `index.html`  
Cari dengan Ctrl+F: `data-photo-id=`

KODE SAAT INI:
```html
<img src="assets/images/01-hero-eksterior.jpg" data-photo-id="photo-01" alt="Eksterior bangunan Rumah Sela bernuansa putih awan dengan lengkungan dan roster biru kobalt" width="1376" height="768">
```

KODE PENGGANTI:
```html
<img src="assets/images/01-hero-eksterior.jpg" data-photo-id="photo-01" alt="GANTI_DENGAN_DESKRIPSI_FOTO_AKTUAL" width="1376" height="768">
```
Yang diubah: hanya nilai `alt` (dan `src` hanya jika nama file foto diganti). Pertahankan `loading`, `width`, `height`, dan `data-photo-id`. Jika memakai `data-photo-id`, perbarui juga properti `alt.id` dan `alt.en` pada `assets/js/data.js`.  
Pemeriksaan: buka halaman dan pastikan gambar tampil tajam, tidak pecah, dan alt text menggambarkan isi foto.

#### I. Structured Data / JSON-LD — Beranda Kos (Home)
File: `index.html`  
Cari dengan Ctrl+F: `application/ld+json`

KODE SAAT INI:
```html
<script type="application/ld+json">
  {
    "@context": "https://schema.org",
    "@type": "LodgingBusiness",
    "name": "Rumah Sela",
    "description": "Rumah kos modern bernuansa biofilik di Pogung Lor, Sleman (data demo).",
    "url": "https://DOMAIN-FINAL-RUMAHSELA.example/",
    "image": "https://DOMAIN-FINAL-RUMAHSELA.example/assets/images/01-hero-eksterior.jpg",
    "telephone": "+6281200000800",
    "address": {
      "@type": "PostalAddress",
      "streetAddress": "Jl. Sela Rimbun No. 18, Pogung Lor, Sinduadi, Mlati",
      "addressLocality": "Sleman",
      "addressRegion": "DI Yogyakarta",
      "postalCode": "55284",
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
    "@type": "LodgingBusiness",
    "name": "Rumah Sela",
    "description": "Rumah kos modern bernuansa biofilik di Pogung Lor, Sleman (data demo).",
    "url": "https://GANTI_DENGAN_DOMAIN_FINAL/",
    "image": "https://GANTI_DENGAN_DOMAIN_FINAL/assets/images/01-hero-eksterior.jpg",
    "telephone": "+62GANTI_NOMOR_ASLI",
    "address": {
      "@type": "PostalAddress",
      "streetAddress": "GANTI_ALAMAT_JALAN_ASLI",
      "addressLocality": "Sleman",
      "addressRegion": "DI Yogyakarta",
      "postalCode": "55284",
      "addressCountry": "ID"
    }
  }
  </script>
```
Yang diubah: `name`, `description`, `url`, `image`, `telephone`, dan seluruh field `address`. Jangan menambahkan rating atau ulasan fiktif.  
Pemeriksaan: tempelkan kode/URL final ke Google Rich Results Test dan pastikan valid tanpa error.

#### J. Favicon — Beranda Kos (Home)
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
Yang diubah: ganti isi file `favicon.svg` di root folder (atau ubah `href` bila menggunakan nama file lain).  
Pemeriksaan: refresh browser dengan `Ctrl+F5` dan pastikan ikon tab browser sesuai brand final.

---

### Halaman: Tentang Hunian (`pages/tentang.html`)

#### A. Title Tag — Tentang Hunian
File: `pages/tentang.html`  
Cari dengan Ctrl+F: `<title>`

KODE SAAT INI:
```html
<title>Tentang Hunian — Rumah Sela</title>
```

KODE PENGGANTI:
```html
<title>GANTI_DENGAN_JUDUL_UNIK_HALAMAN — GANTI_NAMA_BRAND</title>
```
Yang diubah: teks di antara `<title>` dan `</title>`. Jangan menghapus tag. **Penting:** sinkronkan juga nilai `meta_*_title` di `assets/js/translations.js` (ID dan EN) karena JavaScript memperbarui `document.title` saat bahasa diganti.  
Pemeriksaan: buka halaman di browser, cek judul tab, dan pastikan judul ID/EN muncul satu kali tanpa terpotong.

#### B. Meta Description — Tentang Hunian
File: `pages/tentang.html`  
Cari dengan Ctrl+F: `name="description"`

KODE SAAT INI:
```html
<meta name="description" content="Kenali konsep hunian biofilik Rumah Sela, profil pengelola, prinsip kenyamanan penghuni, dan keunggulan lingkungan sekitar.">
```

KODE PENGGANTI:
```html
<meta name="description" content="GANTI_DENGAN_DESKRIPSI_UNIK_HALAMAN_INI">
```
Yang diubah: hanya nilai atribut `content`. Sinkronkan juga `meta_*_desc` di `assets/js/translations.js`.  
Pemeriksaan: cek source halaman (`Ctrl+U`) dan pastikan hanya ada satu tag `meta name="description"`.

#### C. Canonical URL — Tentang Hunian
File: `pages/tentang.html`  
Cari dengan Ctrl+F: `rel="canonical"`

KODE SAAT INI:
```html
<link rel="canonical" href="https://DOMAIN-FINAL-RUMAHSELA.example/pages/tentang.html">
```

KODE PENGGANTI:
```html
<link rel="canonical" href="https://GANTI_DENGAN_DOMAIN_FINAL/pages/tentang.html">
```
Yang diubah: ganti domain contoh `DOMAIN-FINAL-RUMAHSELA.example` dengan domain final HTTPS milik pelanggan.  
Pemeriksaan: pastikan URL canonical bisa dibuka dengan status `200 OK` setelah deploy.

#### D. Meta Robots — Tentang Hunian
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
Yang diubah: biarkan `index, follow` agar halaman dapat diindeks mesin pencari. Gunakan `noindex, follow` hanya jika halaman tertentu memang ingin disembunyikan.  
Pemeriksaan: pastikan tidak ada `noindex` tidak sengaja pada halaman produksi.

#### E. Open Graph — Tentang Hunian
File: `pages/tentang.html`  
Cari dengan Ctrl+F: `property="og:title"`

KODE SAAT INI:
```html
<meta property="og:title" content="Tentang Hunian — Rumah Sela">
<meta property="og:description" content="Profil pengelola, konsep biofilik, dan prinsip hunian tenang di Rumah Sela, Pogung Lor, Sleman.">
<meta property="og:type" content="website">
<meta property="og:url" content="https://DOMAIN-FINAL-RUMAHSELA.example/pages/tentang.html">
<meta property="og:image" content="https://DOMAIN-FINAL-RUMAHSELA.example/assets/images/07-fasad-roster-cobalt.jpg">
<meta property="og:locale" content="id_ID">
<meta property="og:locale:alternate" content="en_US">
```

KODE PENGGANTI:
```html
<meta property="og:title" content="GANTI_DENGAN_JUDUL_HALAMAN_FINAL">
<meta property="og:description" content="GANTI_DENGAN_DESKRIPSI_HALAMAN_FINAL">
<meta property="og:type" content="website">
<meta property="og:url" content="https://GANTI_DENGAN_DOMAIN_FINAL/pages/tentang.html">
<meta property="og:image" content="https://GANTI_DENGAN_DOMAIN_FINAL/assets/images/07-fasad-roster-cobalt.jpg">
<meta property="og:locale" content="id_ID">
<meta property="og:locale:alternate" content="en_US">
```
Yang diubah: nilai `content` pada `og:title`, `og:description`, `og:url`, dan domain/path pada `og:image`. Pastikan gambar preview berukuran lanskap jelas (misal 1200×630 atau gambar utama yang valid) dan dapat diakses publik lewat HTTPS.  
Pemeriksaan: uji URL setelah live dengan preview tautan WhatsApp / Open Graph Debugger.

#### F. Twitter / X Card — Tentang Hunian
File: `pages/tentang.html`  
Cari dengan Ctrl+F: `name="twitter:card"`

KODE SAAT INI:
```html
<meta name="twitter:card" content="summary_large_image">
<meta name="twitter:title" content="Tentang Hunian — Rumah Sela">
<meta name="twitter:description" content="Profil pengelola, konsep biofilik, dan prinsip hunian tenang di Rumah Sela.">
<meta name="twitter:image" content="https://DOMAIN-FINAL-RUMAHSELA.example/assets/images/07-fasad-roster-cobalt.jpg">
```

KODE PENGGANTI:
```html
<meta name="twitter:card" content="summary_large_image">
<meta name="twitter:title" content="GANTI_DENGAN_JUDUL_HALAMAN_FINAL">
<meta name="twitter:description" content="GANTI_DENGAN_DESKRIPSI_HALAMAN_FINAL">
<meta name="twitter:image" content="https://GANTI_DENGAN_DOMAIN_FINAL/assets/images/07-fasad-roster-cobalt.jpg">
```
Yang diubah: sesuaikan `twitter:title`, `twitter:description`, dan URL HTTPS pada `twitter:image`. Pertahankan `summary_large_image`.  
Pemeriksaan: pastikan path gambar tidak 404 setelah dipublikasikan.

#### G. Heading Utama (H1 & H2) — Tentang Hunian
File: `pages/tentang.html`  
Cari dengan Ctrl+F: `<h1`

KODE SAAT INI:
```html
<h1 class="display-page" data-i18n="about_h1">Dibangun sebagai rumah kedua yang jernih dan tertib.</h1>
<h2 class="heading-lg" data-i18n="about_story_h2">Dikelola langsung dengan pendekatan ramah dan responsif.</h2>
```

KODE PENGGANTI:
```html
<h1 class="display-page" data-i18n="about_h1">GANTI_DENGAN_H1_UTAMA_HALAMAN</h1>
```
Yang diubah: teks di dalam `<h1>` dan `<h2>`, serta **wajib** perbarui key `data-i18n` yang sama di `assets/js/translations.js` (versi ID dan EN) agar teks tidak kembali ke teks demo saat halaman dimuat ulang. Pertahankan tepat satu `<h1>` per halaman.  
Pemeriksaan: periksa di DevTools / outline dokumen bahwa hanya ada satu `<h1>` utama dan hierarki `H1 -> H2 -> H3` rapi.

#### H. Gambar & Alt Text Contoh Utama — Tentang Hunian
File: `pages/tentang.html`  
Cari dengan Ctrl+F: `data-photo-id=`

KODE SAAT INI:
```html
<img src="../assets/images/09-area-taman-dapur.jpg" data-photo-id="photo-09" alt="Area makan pagi dekat pintu kaca menghadap taman hijau Rumah Sela" width="960" height="720">
```

KODE PENGGANTI:
```html
<img src="../assets/images/09-area-taman-dapur.jpg" data-photo-id="photo-09" alt="GANTI_DENGAN_DESKRIPSI_FOTO_AKTUAL" width="960" height="720">
```
Yang diubah: hanya nilai `alt` (dan `src` hanya jika nama file foto diganti). Pertahankan `loading`, `width`, `height`, dan `data-photo-id`. Jika memakai `data-photo-id`, perbarui juga properti `alt.id` dan `alt.en` pada `assets/js/data.js`.  
Pemeriksaan: buka halaman dan pastikan gambar tampil tajam, tidak pecah, dan alt text menggambarkan isi foto.

#### I. Structured Data / JSON-LD — Tentang Hunian
**TIDAK DIGUNAKAN** pada `pages/tentang.html` (schema `LodgingBusiness` utama ditempatkan terpusat di `index.html` agar tidak duplikatif).

#### J. Favicon — Tentang Hunian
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
Yang diubah: ganti isi file `favicon.svg` di root folder (atau ubah `href` bila menggunakan nama file lain).  
Pemeriksaan: refresh browser dengan `Ctrl+F5` dan pastikan ikon tab browser sesuai brand final.

#### K. Breadcrumb & Tautan Internal — Tentang Hunian
File: `pages/tentang.html`  
Cari dengan Ctrl+F: `class="breadcrumb"`

KODE SAAT INI:
```html
<nav class="breadcrumb" aria-label="Breadcrumb">
          <a href="../index.html" data-i18n="breadcrumb_home">Beranda</a>
          <span aria-hidden="true">/</span>
          <span class="breadcrumb-current" data-i18n="nav_about">Tentang</span>
        </nav>
```

KODE PENGGANTI:
```html
<nav class="breadcrumb" aria-label="Breadcrumb">
          <a href="../index.html" data-i18n="breadcrumb_home">Beranda</a>
          <span aria-hidden="true">/</span>
          <span class="breadcrumb-current" data-i18n="nav_about">Tentang</span>
        </nav>
```
Yang diubah: bila Anda mengganti nama file halaman di folder `pages/`, perbarui seluruh atribut `href` di breadcrumb, header, footer, mobile menu, dan `sitemap.xml`.  
Pemeriksaan: klik setiap tautan breadcrumb dan pastikan mengarah ke halaman yang benar tanpa 404.

---

### Halaman: Tipe Kamar (`pages/tipe-kamar.html`)

#### A. Title Tag — Tipe Kamar
File: `pages/tipe-kamar.html`  
Cari dengan Ctrl+F: `<title>`

KODE SAAT INI:
```html
<title>Tipe Kamar — Rumah Sela</title>
```

KODE PENGGANTI:
```html
<title>GANTI_DENGAN_JUDUL_UNIK_HALAMAN — GANTI_NAMA_BRAND</title>
```
Yang diubah: teks di antara `<title>` dan `</title>`. Jangan menghapus tag. **Penting:** sinkronkan juga nilai `meta_*_title` di `assets/js/translations.js` (ID dan EN) karena JavaScript memperbarui `document.title` saat bahasa diganti.  
Pemeriksaan: buka halaman di browser, cek judul tab, dan pastikan judul ID/EN muncul satu kali tanpa terpotong.

#### B. Meta Description — Tipe Kamar
File: `pages/tipe-kamar.html`  
Cari dengan Ctrl+F: `name="description"`

KODE SAAT INI:
```html
<meta name="description" content="Jelajahi pilihan kamar di Rumah Sela: Sela Esensial, Sela Teduh, dan Sela Pohon lengkap dengan ukuran, fasilitas, kamar mandi, dan kapasitas.">
```

KODE PENGGANTI:
```html
<meta name="description" content="GANTI_DENGAN_DESKRIPSI_UNIK_HALAMAN_INI">
```
Yang diubah: hanya nilai atribut `content`. Sinkronkan juga `meta_*_desc` di `assets/js/translations.js`.  
Pemeriksaan: cek source halaman (`Ctrl+U`) dan pastikan hanya ada satu tag `meta name="description"`.

#### C. Canonical URL — Tipe Kamar
File: `pages/tipe-kamar.html`  
Cari dengan Ctrl+F: `rel="canonical"`

KODE SAAT INI:
```html
<link rel="canonical" href="https://DOMAIN-FINAL-RUMAHSELA.example/pages/tipe-kamar.html">
```

KODE PENGGANTI:
```html
<link rel="canonical" href="https://GANTI_DENGAN_DOMAIN_FINAL/pages/tipe-kamar.html">
```
Yang diubah: ganti domain contoh `DOMAIN-FINAL-RUMAHSELA.example` dengan domain final HTTPS milik pelanggan.  
Pemeriksaan: pastikan URL canonical bisa dibuka dengan status `200 OK` setelah deploy.

#### D. Meta Robots — Tipe Kamar
File: `pages/tipe-kamar.html`  
Cari dengan Ctrl+F: `name="robots"`

KODE SAAT INI:
```html
<meta name="robots" content="index, follow">
```

KODE PENGGANTI:
```html
<meta name="robots" content="index, follow">
```
Yang diubah: biarkan `index, follow` agar halaman dapat diindeks mesin pencari. Gunakan `noindex, follow` hanya jika halaman tertentu memang ingin disembunyikan.  
Pemeriksaan: pastikan tidak ada `noindex` tidak sengaja pada halaman produksi.

#### E. Open Graph — Tipe Kamar
File: `pages/tipe-kamar.html`  
Cari dengan Ctrl+F: `property="og:title"`

KODE SAAT INI:
```html
<meta property="og:title" content="Tipe Kamar — Rumah Sela">
<meta property="og:description" content="Perbandingan tiga tipe kamar Rumah Sela: luas 14–22 m², opsi kamar mandi dalam dan luar, serta balkon hijau.">
<meta property="og:type" content="website">
<meta property="og:url" content="https://DOMAIN-FINAL-RUMAHSELA.example/pages/tipe-kamar.html">
<meta property="og:image" content="https://DOMAIN-FINAL-RUMAHSELA.example/assets/images/02-kamar-deluxe.jpg">
<meta property="og:locale" content="id_ID">
<meta property="og:locale:alternate" content="en_US">
```

KODE PENGGANTI:
```html
<meta property="og:title" content="GANTI_DENGAN_JUDUL_HALAMAN_FINAL">
<meta property="og:description" content="GANTI_DENGAN_DESKRIPSI_HALAMAN_FINAL">
<meta property="og:type" content="website">
<meta property="og:url" content="https://GANTI_DENGAN_DOMAIN_FINAL/pages/tipe-kamar.html">
<meta property="og:image" content="https://GANTI_DENGAN_DOMAIN_FINAL/assets/images/02-kamar-deluxe.jpg">
<meta property="og:locale" content="id_ID">
<meta property="og:locale:alternate" content="en_US">
```
Yang diubah: nilai `content` pada `og:title`, `og:description`, `og:url`, dan domain/path pada `og:image`. Pastikan gambar preview berukuran lanskap jelas (misal 1200×630 atau gambar utama yang valid) dan dapat diakses publik lewat HTTPS.  
Pemeriksaan: uji URL setelah live dengan preview tautan WhatsApp / Open Graph Debugger.

#### F. Twitter / X Card — Tipe Kamar
File: `pages/tipe-kamar.html`  
Cari dengan Ctrl+F: `name="twitter:card"`

KODE SAAT INI:
```html
<meta name="twitter:card" content="summary_large_image">
<meta name="twitter:title" content="Tipe Kamar — Rumah Sela">
<meta name="twitter:description" content="Perbandingan tiga tipe kamar Rumah Sela lengkap dengan fasilitas dan kapasitas.">
<meta name="twitter:image" content="https://DOMAIN-FINAL-RUMAHSELA.example/assets/images/02-kamar-deluxe.jpg">
```

KODE PENGGANTI:
```html
<meta name="twitter:card" content="summary_large_image">
<meta name="twitter:title" content="GANTI_DENGAN_JUDUL_HALAMAN_FINAL">
<meta name="twitter:description" content="GANTI_DENGAN_DESKRIPSI_HALAMAN_FINAL">
<meta name="twitter:image" content="https://GANTI_DENGAN_DOMAIN_FINAL/assets/images/02-kamar-deluxe.jpg">
```
Yang diubah: sesuaikan `twitter:title`, `twitter:description`, dan URL HTTPS pada `twitter:image`. Pertahankan `summary_large_image`.  
Pemeriksaan: pastikan path gambar tidak 404 setelah dipublikasikan.

#### G. Heading Utama (H1 & H2) — Tipe Kamar
File: `pages/tipe-kamar.html`  
Cari dengan Ctrl+F: `<h1`

KODE SAAT INI:
```html
<h1 class="display-page" data-i18n="rooms_h1">Tiga tata ruang untuk ritme tinggal berbeda.</h1>
<h2 class="heading-lg" data-i18n="rooms_compare_h2">Ringkasan ukuran, kamar mandi, dan tarif.</h2>
```

KODE PENGGANTI:
```html
<h1 class="display-page" data-i18n="rooms_h1">GANTI_DENGAN_H1_UTAMA_HALAMAN</h1>
```
Yang diubah: teks di dalam `<h1>` dan `<h2>`, serta **wajib** perbarui key `data-i18n` yang sama di `assets/js/translations.js` (versi ID dan EN) agar teks tidak kembali ke teks demo saat halaman dimuat ulang. Pertahankan tepat satu `<h1>` per halaman.  
Pemeriksaan: periksa di DevTools / outline dokumen bahwa hanya ada satu `<h1>` utama dan hierarki `H1 -> H2 -> H3` rapi.

#### H. Gambar & Alt Text Contoh Utama — Tipe Kamar
File: `pages/tipe-kamar.html`  
Cari dengan Ctrl+F: `data-photo-id=`

KODE SAAT INI:
```html
<img src="../assets/images/02-kamar-deluxe.jpg" data-photo-id="photo-02" alt="Interior kamar kos deluxe Rumah Sela dengan tempat tidur putih aksen biru kobalt dan jendela taman" width="1200" height="896">
```

KODE PENGGANTI:
```html
<img src="../assets/images/02-kamar-deluxe.jpg" data-photo-id="photo-02" alt="GANTI_DENGAN_DESKRIPSI_FOTO_AKTUAL" width="1200" height="896">
```
Yang diubah: hanya nilai `alt` (dan `src` hanya jika nama file foto diganti). Pertahankan `loading`, `width`, `height`, dan `data-photo-id`. Jika memakai `data-photo-id`, perbarui juga properti `alt.id` dan `alt.en` pada `assets/js/data.js`.  
Pemeriksaan: buka halaman dan pastikan gambar tampil tajam, tidak pecah, dan alt text menggambarkan isi foto.

#### I. Structured Data / JSON-LD — Tipe Kamar
**TIDAK DIGUNAKAN** pada `pages/tipe-kamar.html` (schema `LodgingBusiness` utama ditempatkan terpusat di `index.html` agar tidak duplikatif).

#### J. Favicon — Tipe Kamar
File: `pages/tipe-kamar.html`  
Cari dengan Ctrl+F: `rel="icon"`

KODE SAAT INI:
```html
<link rel="icon" type="image/svg+xml" href="../favicon.svg">
```

KODE PENGGANTI:
```html
<link rel="icon" type="image/svg+xml" href="../favicon.svg">
```
Yang diubah: ganti isi file `favicon.svg` di root folder (atau ubah `href` bila menggunakan nama file lain).  
Pemeriksaan: refresh browser dengan `Ctrl+F5` dan pastikan ikon tab browser sesuai brand final.

#### K. Breadcrumb & Tautan Internal — Tipe Kamar
File: `pages/tipe-kamar.html`  
Cari dengan Ctrl+F: `class="breadcrumb"`

KODE SAAT INI:
```html
<nav class="breadcrumb" aria-label="Breadcrumb">
          <a href="../index.html" data-i18n="breadcrumb_home">Beranda</a>
          <span aria-hidden="true">/</span>
          <span class="breadcrumb-current" data-i18n="nav_rooms">Tipe Kamar</span>
        </nav>
```

KODE PENGGANTI:
```html
<nav class="breadcrumb" aria-label="Breadcrumb">
          <a href="../index.html" data-i18n="breadcrumb_home">Beranda</a>
          <span aria-hidden="true">/</span>
          <span class="breadcrumb-current" data-i18n="nav_rooms">Tipe Kamar</span>
        </nav>
```
Yang diubah: bila Anda mengganti nama file halaman di folder `pages/`, perbarui seluruh atribut `href` di breadcrumb, header, footer, mobile menu, dan `sitemap.xml`.  
Pemeriksaan: klik setiap tautan breadcrumb dan pastikan mengarah ke halaman yang benar tanpa 404.

---

### Halaman: Detail Kamar (`pages/detail-kamar.html`)

#### A. Title Tag — Detail Kamar
File: `pages/detail-kamar.html`  
Cari dengan Ctrl+F: `<title>`

KODE SAAT INI:
```html
<title>Detail Kamar — Rumah Sela</title>
```

KODE PENGGANTI:
```html
<title>GANTI_DENGAN_JUDUL_UNIK_HALAMAN — GANTI_NAMA_BRAND</title>
```
Yang diubah: teks di antara `<title>` dan `</title>`. Jangan menghapus tag. **Penting:** sinkronkan juga nilai `meta_*_title` di `assets/js/translations.js` (ID dan EN) karena JavaScript memperbarui `document.title` saat bahasa diganti.  
Pemeriksaan: buka halaman di browser, cek judul tab, dan pastikan judul ID/EN muncul satu kali tanpa terpotong.

#### B. Meta Description — Detail Kamar
File: `pages/detail-kamar.html`  
Cari dengan Ctrl+F: `name="description"`

KODE SAAT INI:
```html
<meta name="description" content="Informasi lengkap tiap kamar di Rumah Sela: foto, fasilitas dalam kamar, ukuran, tarif bulanan/tahunan, deposit, dan konfirmasi ketersediaan.">
```

KODE PENGGANTI:
```html
<meta name="description" content="GANTI_DENGAN_DESKRIPSI_UNIK_HALAMAN_INI">
```
Yang diubah: hanya nilai atribut `content`. Sinkronkan juga `meta_*_desc` di `assets/js/translations.js`.  
Pemeriksaan: cek source halaman (`Ctrl+U`) dan pastikan hanya ada satu tag `meta name="description"`.

#### C. Canonical URL — Detail Kamar
File: `pages/detail-kamar.html`  
Cari dengan Ctrl+F: `rel="canonical"`

KODE SAAT INI:
```html
<link rel="canonical" href="https://DOMAIN-FINAL-RUMAHSELA.example/pages/detail-kamar.html">
```

KODE PENGGANTI:
```html
<link rel="canonical" href="https://GANTI_DENGAN_DOMAIN_FINAL/pages/detail-kamar.html">
```
Yang diubah: ganti domain contoh `DOMAIN-FINAL-RUMAHSELA.example` dengan domain final HTTPS milik pelanggan.  
Pemeriksaan: pastikan URL canonical bisa dibuka dengan status `200 OK` setelah deploy.

#### D. Meta Robots — Detail Kamar
File: `pages/detail-kamar.html`  
Cari dengan Ctrl+F: `name="robots"`

KODE SAAT INI:
```html
<meta name="robots" content="index, follow">
```

KODE PENGGANTI:
```html
<meta name="robots" content="index, follow">
```
Yang diubah: biarkan `index, follow` agar halaman dapat diindeks mesin pencari. Gunakan `noindex, follow` hanya jika halaman tertentu memang ingin disembunyikan.  
Pemeriksaan: pastikan tidak ada `noindex` tidak sengaja pada halaman produksi.

#### E. Open Graph — Detail Kamar
File: `pages/detail-kamar.html`  
Cari dengan Ctrl+F: `property="og:title"`

KODE SAAT INI:
```html
<meta property="og:title" content="Detail Kamar — Rumah Sela">
<meta property="og:description" content="Lihat detail ukuran, fasilitas dalam kamar, harga, deposit, dan foto tiap unit Rumah Sela.">
<meta property="og:type" content="website">
<meta property="og:url" content="https://DOMAIN-FINAL-RUMAHSELA.example/pages/detail-kamar.html">
<meta property="og:image" content="https://DOMAIN-FINAL-RUMAHSELA.example/assets/images/08-sudut-kerja-deluxe.jpg">
<meta property="og:locale" content="id_ID">
<meta property="og:locale:alternate" content="en_US">
```

KODE PENGGANTI:
```html
<meta property="og:title" content="GANTI_DENGAN_JUDUL_HALAMAN_FINAL">
<meta property="og:description" content="GANTI_DENGAN_DESKRIPSI_HALAMAN_FINAL">
<meta property="og:type" content="website">
<meta property="og:url" content="https://GANTI_DENGAN_DOMAIN_FINAL/pages/detail-kamar.html">
<meta property="og:image" content="https://GANTI_DENGAN_DOMAIN_FINAL/assets/images/08-sudut-kerja-deluxe.jpg">
<meta property="og:locale" content="id_ID">
<meta property="og:locale:alternate" content="en_US">
```
Yang diubah: nilai `content` pada `og:title`, `og:description`, `og:url`, dan domain/path pada `og:image`. Pastikan gambar preview berukuran lanskap jelas (misal 1200×630 atau gambar utama yang valid) dan dapat diakses publik lewat HTTPS.  
Pemeriksaan: uji URL setelah live dengan preview tautan WhatsApp / Open Graph Debugger.

#### F. Twitter / X Card — Detail Kamar
File: `pages/detail-kamar.html`  
Cari dengan Ctrl+F: `name="twitter:card"`

KODE SAAT INI:
```html
<meta name="twitter:card" content="summary_large_image">
<meta name="twitter:title" content="Detail Kamar — Rumah Sela">
<meta name="twitter:description" content="Detail fasilitas, ukuran, harga, dan deposit kamar Rumah Sela.">
<meta name="twitter:image" content="https://DOMAIN-FINAL-RUMAHSELA.example/assets/images/08-sudut-kerja-deluxe.jpg">
```

KODE PENGGANTI:
```html
<meta name="twitter:card" content="summary_large_image">
<meta name="twitter:title" content="GANTI_DENGAN_JUDUL_HALAMAN_FINAL">
<meta name="twitter:description" content="GANTI_DENGAN_DESKRIPSI_HALAMAN_FINAL">
<meta name="twitter:image" content="https://GANTI_DENGAN_DOMAIN_FINAL/assets/images/08-sudut-kerja-deluxe.jpg">
```
Yang diubah: sesuaikan `twitter:title`, `twitter:description`, dan URL HTTPS pada `twitter:image`. Pertahankan `summary_large_image`.  
Pemeriksaan: pastikan path gambar tidak 404 setelah dipublikasikan.

#### G. Heading Utama (H1 & H2) — Detail Kamar
File: `pages/detail-kamar.html`  
Cari dengan Ctrl+F: `<h1`

KODE SAAT INI:
```html
<h1 class="display-page" id="detail-room-title" style="margin-top:16px;">Kamar Sela Teduh</h1>
<h2 class="heading-md" style="margin-bottom:16px;" data-i18n="detail_amenities_h3">Fasilitas di Dalam &amp; Akses Kamar</h2>
```

KODE PENGGANTI:
```html
<h1 class="display-page" data-i18n="KEY_I18N">GANTI_DENGAN_H1_UTAMA_HALAMAN</h1>
```
Yang diubah: teks di dalam `<h1>` dan `<h2>`, serta **wajib** perbarui key `data-i18n` yang sama di `assets/js/translations.js` (versi ID dan EN) agar teks tidak kembali ke teks demo saat halaman dimuat ulang. Pertahankan tepat satu `<h1>` per halaman.  
Pemeriksaan: periksa di DevTools / outline dokumen bahwa hanya ada satu `<h1>` utama dan hierarki `H1 -> H2 -> H3` rapi.

#### H. Gambar & Alt Text Contoh Utama — Detail Kamar
File: `pages/detail-kamar.html`  
Cari dengan Ctrl+F: `data-photo-id=`

KODE SAAT INI:
```html
<img id="detail-main-photo" src="../assets/images/02-kamar-deluxe.jpg" alt="Kamar Sela Teduh" width="1200" height="896">
```

KODE PENGGANTI:
```html
<img id="detail-main-photo" src="../assets/images/02-kamar-deluxe.jpg" alt="GANTI_DENGAN_DESKRIPSI_FOTO_AKTUAL" width="1200" height="896">
```
Yang diubah: hanya nilai `alt` (dan `src` hanya jika nama file foto diganti). Pertahankan `loading`, `width`, `height`, dan `data-photo-id`. Jika memakai `data-photo-id`, perbarui juga properti `alt.id` dan `alt.en` pada `assets/js/data.js`.  
Pemeriksaan: buka halaman dan pastikan gambar tampil tajam, tidak pecah, dan alt text menggambarkan isi foto.

#### I. Structured Data / JSON-LD — Detail Kamar
**TIDAK DIGUNAKAN** pada `pages/detail-kamar.html` (schema `LodgingBusiness` utama ditempatkan terpusat di `index.html` agar tidak duplikatif).

#### J. Favicon — Detail Kamar
File: `pages/detail-kamar.html`  
Cari dengan Ctrl+F: `rel="icon"`

KODE SAAT INI:
```html
<link rel="icon" type="image/svg+xml" href="../favicon.svg">
```

KODE PENGGANTI:
```html
<link rel="icon" type="image/svg+xml" href="../favicon.svg">
```
Yang diubah: ganti isi file `favicon.svg` di root folder (atau ubah `href` bila menggunakan nama file lain).  
Pemeriksaan: refresh browser dengan `Ctrl+F5` dan pastikan ikon tab browser sesuai brand final.

#### K. Breadcrumb & Tautan Internal — Detail Kamar
File: `pages/detail-kamar.html`  
Cari dengan Ctrl+F: `class="breadcrumb"`

KODE SAAT INI:
```html
<nav class="breadcrumb" aria-label="Breadcrumb">
          <a href="../index.html" data-i18n="breadcrumb_home">Beranda</a>
          <span aria-hidden="true">/</span>
          <a href="tipe-kamar.html" data-i18n="nav_rooms">Tipe Kamar</a>
          <span aria-hidden="true">/</span>
          <span class="breadcrumb-current" id="detail-breadcrumb-room">Kamar Sela Teduh</span>
        </nav>
```

KODE PENGGANTI:
```html
<nav class="breadcrumb" aria-label="Breadcrumb">
          <a href="../index.html" data-i18n="breadcrumb_home">Beranda</a>
          <span aria-hidden="true">/</span>
          <a href="tipe-kamar.html" data-i18n="nav_rooms">Tipe Kamar</a>
          <span aria-hidden="true">/</span>
          <span class="breadcrumb-current" id="detail-breadcrumb-room">Kamar Sela Teduh</span>
        </nav>
```
Yang diubah: bila Anda mengganti nama file halaman di folder `pages/`, perbarui seluruh atribut `href` di breadcrumb, header, footer, mobile menu, dan `sitemap.xml`.  
Pemeriksaan: klik setiap tautan breadcrumb dan pastikan mengarah ke halaman yang benar tanpa 404.

---

### Halaman: Fasilitas Bersama (`pages/fasilitas.html`)

#### A. Title Tag — Fasilitas Bersama
File: `pages/fasilitas.html`  
Cari dengan Ctrl+F: `<title>`

KODE SAAT INI:
```html
<title>Fasilitas Bersama — Rumah Sela</title>
```

KODE PENGGANTI:
```html
<title>GANTI_DENGAN_JUDUL_UNIK_HALAMAN — GANTI_NAMA_BRAND</title>
```
Yang diubah: teks di antara `<title>` dan `</title>`. Jangan menghapus tag. **Penting:** sinkronkan juga nilai `meta_*_title` di `assets/js/translations.js` (ID dan EN) karena JavaScript memperbarui `document.title` saat bahasa diganti.  
Pemeriksaan: buka halaman di browser, cek judul tab, dan pastikan judul ID/EN muncul satu kali tanpa terpotong.

#### B. Meta Description — Fasilitas Bersama
File: `pages/fasilitas.html`  
Cari dengan Ctrl+F: `name="description"`

KODE SAAT INI:
```html
<meta name="description" content="Dapur bersama, laundry, parkir berkanopi, Wi-Fi fiber, teras komunal, dan keamanan 24 jam di Rumah Sela lengkap dengan galeri foto Lightbox.">
```

KODE PENGGANTI:
```html
<meta name="description" content="GANTI_DENGAN_DESKRIPSI_UNIK_HALAMAN_INI">
```
Yang diubah: hanya nilai atribut `content`. Sinkronkan juga `meta_*_desc` di `assets/js/translations.js`.  
Pemeriksaan: cek source halaman (`Ctrl+U`) dan pastikan hanya ada satu tag `meta name="description"`.

#### C. Canonical URL — Fasilitas Bersama
File: `pages/fasilitas.html`  
Cari dengan Ctrl+F: `rel="canonical"`

KODE SAAT INI:
```html
<link rel="canonical" href="https://DOMAIN-FINAL-RUMAHSELA.example/pages/fasilitas.html">
```

KODE PENGGANTI:
```html
<link rel="canonical" href="https://GANTI_DENGAN_DOMAIN_FINAL/pages/fasilitas.html">
```
Yang diubah: ganti domain contoh `DOMAIN-FINAL-RUMAHSELA.example` dengan domain final HTTPS milik pelanggan.  
Pemeriksaan: pastikan URL canonical bisa dibuka dengan status `200 OK` setelah deploy.

#### D. Meta Robots — Fasilitas Bersama
File: `pages/fasilitas.html`  
Cari dengan Ctrl+F: `name="robots"`

KODE SAAT INI:
```html
<meta name="robots" content="index, follow">
```

KODE PENGGANTI:
```html
<meta name="robots" content="index, follow">
```
Yang diubah: biarkan `index, follow` agar halaman dapat diindeks mesin pencari. Gunakan `noindex, follow` hanya jika halaman tertentu memang ingin disembunyikan.  
Pemeriksaan: pastikan tidak ada `noindex` tidak sengaja pada halaman produksi.

#### E. Open Graph — Fasilitas Bersama
File: `pages/fasilitas.html`  
Cari dengan Ctrl+F: `property="og:title"`

KODE SAAT INI:
```html
<meta property="og:title" content="Fasilitas Bersama — Rumah Sela">
<meta property="og:description" content="Fasilitas dapur, laundry, parkir berkanopi, Wi-Fi fiber, ruang santai, dan keamanan di Rumah Sela.">
<meta property="og:type" content="website">
<meta property="og:url" content="https://DOMAIN-FINAL-RUMAHSELA.example/pages/fasilitas.html">
<meta property="og:image" content="https://DOMAIN-FINAL-RUMAHSELA.example/assets/images/05-dapur-bersama.jpg">
<meta property="og:locale" content="id_ID">
<meta property="og:locale:alternate" content="en_US">
```

KODE PENGGANTI:
```html
<meta property="og:title" content="GANTI_DENGAN_JUDUL_HALAMAN_FINAL">
<meta property="og:description" content="GANTI_DENGAN_DESKRIPSI_HALAMAN_FINAL">
<meta property="og:type" content="website">
<meta property="og:url" content="https://GANTI_DENGAN_DOMAIN_FINAL/pages/fasilitas.html">
<meta property="og:image" content="https://GANTI_DENGAN_DOMAIN_FINAL/assets/images/05-dapur-bersama.jpg">
<meta property="og:locale" content="id_ID">
<meta property="og:locale:alternate" content="en_US">
```
Yang diubah: nilai `content` pada `og:title`, `og:description`, `og:url`, dan domain/path pada `og:image`. Pastikan gambar preview berukuran lanskap jelas (misal 1200×630 atau gambar utama yang valid) dan dapat diakses publik lewat HTTPS.  
Pemeriksaan: uji URL setelah live dengan preview tautan WhatsApp / Open Graph Debugger.

#### F. Twitter / X Card — Fasilitas Bersama
File: `pages/fasilitas.html`  
Cari dengan Ctrl+F: `name="twitter:card"`

KODE SAAT INI:
```html
<meta name="twitter:card" content="summary_large_image">
<meta name="twitter:title" content="Fasilitas Bersama — Rumah Sela">
<meta name="twitter:description" content="Lihat fasilitas bersama dan galeri 10 foto Lightbox Rumah Sela.">
<meta name="twitter:image" content="https://DOMAIN-FINAL-RUMAHSELA.example/assets/images/05-dapur-bersama.jpg">
```

KODE PENGGANTI:
```html
<meta name="twitter:card" content="summary_large_image">
<meta name="twitter:title" content="GANTI_DENGAN_JUDUL_HALAMAN_FINAL">
<meta name="twitter:description" content="GANTI_DENGAN_DESKRIPSI_HALAMAN_FINAL">
<meta name="twitter:image" content="https://GANTI_DENGAN_DOMAIN_FINAL/assets/images/05-dapur-bersama.jpg">
```
Yang diubah: sesuaikan `twitter:title`, `twitter:description`, dan URL HTTPS pada `twitter:image`. Pertahankan `summary_large_image`.  
Pemeriksaan: pastikan path gambar tidak 404 setelah dipublikasikan.

#### G. Heading Utama (H1 & H2) — Fasilitas Bersama
File: `pages/fasilitas.html`  
Cari dengan Ctrl+F: `<h1`

KODE SAAT INI:
```html
<h1 class="display-page" data-i18n="fac_h1">Ruang penunjang yang benar-benar dipakai setiap hari.</h1>
<h2 class="heading-md" data-i18n="fac_dapur_t">Dapur Bersama &amp; Kulkas</h2>
```

KODE PENGGANTI:
```html
<h1 class="display-page" data-i18n="fac_h1">GANTI_DENGAN_H1_UTAMA_HALAMAN</h1>
```
Yang diubah: teks di dalam `<h1>` dan `<h2>`, serta **wajib** perbarui key `data-i18n` yang sama di `assets/js/translations.js` (versi ID dan EN) agar teks tidak kembali ke teks demo saat halaman dimuat ulang. Pertahankan tepat satu `<h1>` per halaman.  
Pemeriksaan: periksa di DevTools / outline dokumen bahwa hanya ada satu `<h1>` utama dan hierarki `H1 -> H2 -> H3` rapi.

#### H. Gambar & Alt Text Contoh Utama — Fasilitas Bersama
File: `pages/fasilitas.html`  
Cari dengan Ctrl+F: `data-photo-id=`

KODE SAAT INI:
```html
<img src="../assets/images/05-dapur-bersama.jpg" data-photo-id="photo-05" alt="Dapur bersama Rumah Sela menghadap taman dalam dengan backsplash biru kobalt" width="1200" height="896">
```

KODE PENGGANTI:
```html
<img src="../assets/images/05-dapur-bersama.jpg" data-photo-id="photo-05" alt="GANTI_DENGAN_DESKRIPSI_FOTO_AKTUAL" width="1200" height="896">
```
Yang diubah: hanya nilai `alt` (dan `src` hanya jika nama file foto diganti). Pertahankan `loading`, `width`, `height`, dan `data-photo-id`. Jika memakai `data-photo-id`, perbarui juga properti `alt.id` dan `alt.en` pada `assets/js/data.js`.  
Pemeriksaan: buka halaman dan pastikan gambar tampil tajam, tidak pecah, dan alt text menggambarkan isi foto.

#### I. Structured Data / JSON-LD — Fasilitas Bersama
**TIDAK DIGUNAKAN** pada `pages/fasilitas.html` (schema `LodgingBusiness` utama ditempatkan terpusat di `index.html` agar tidak duplikatif).

#### J. Favicon — Fasilitas Bersama
File: `pages/fasilitas.html`  
Cari dengan Ctrl+F: `rel="icon"`

KODE SAAT INI:
```html
<link rel="icon" type="image/svg+xml" href="../favicon.svg">
```

KODE PENGGANTI:
```html
<link rel="icon" type="image/svg+xml" href="../favicon.svg">
```
Yang diubah: ganti isi file `favicon.svg` di root folder (atau ubah `href` bila menggunakan nama file lain).  
Pemeriksaan: refresh browser dengan `Ctrl+F5` dan pastikan ikon tab browser sesuai brand final.

#### K. Breadcrumb & Tautan Internal — Fasilitas Bersama
File: `pages/fasilitas.html`  
Cari dengan Ctrl+F: `class="breadcrumb"`

KODE SAAT INI:
```html
<nav class="breadcrumb" aria-label="Breadcrumb">
          <a href="../index.html" data-i18n="breadcrumb_home">Beranda</a>
          <span aria-hidden="true">/</span>
          <span class="breadcrumb-current" data-i18n="nav_facilities">Fasilitas</span>
        </nav>
```

KODE PENGGANTI:
```html
<nav class="breadcrumb" aria-label="Breadcrumb">
          <a href="../index.html" data-i18n="breadcrumb_home">Beranda</a>
          <span aria-hidden="true">/</span>
          <span class="breadcrumb-current" data-i18n="nav_facilities">Fasilitas</span>
        </nav>
```
Yang diubah: bila Anda mengganti nama file halaman di folder `pages/`, perbarui seluruh atribut `href` di breadcrumb, header, footer, mobile menu, dan `sitemap.xml`.  
Pemeriksaan: klik setiap tautan breadcrumb dan pastikan mengarah ke halaman yang benar tanpa 404.

---

### Halaman: Harga & Periode Sewa (`pages/harga.html`)

#### A. Title Tag — Harga & Periode Sewa
File: `pages/harga.html`  
Cari dengan Ctrl+F: `<title>`

KODE SAAT INI:
```html
<title>Harga &amp; Periode Sewa — Rumah Sela</title>
```

KODE PENGGANTI:
```html
<title>GANTI_DENGAN_JUDUL_UNIK_HALAMAN — GANTI_NAMA_BRAND</title>
```
Yang diubah: teks di antara `<title>` dan `</title>`. Jangan menghapus tag. **Penting:** sinkronkan juga nilai `meta_*_title` di `assets/js/translations.js` (ID dan EN) karena JavaScript memperbarui `document.title` saat bahasa diganti.  
Pemeriksaan: buka halaman di browser, cek judul tab, dan pastikan judul ID/EN muncul satu kali tanpa terpotong.

#### B. Meta Description — Harga & Periode Sewa
File: `pages/harga.html`  
Cari dengan Ctrl+F: `name="description"`

KODE SAAT INI:
```html
<meta name="description" content="Daftar tarif bulanan, 6 bulan, dan tahunan Rumah Sela, biaya tambahan, deposit, serta simulasi estimasi sewa transparan.">
```

KODE PENGGANTI:
```html
<meta name="description" content="GANTI_DENGAN_DESKRIPSI_UNIK_HALAMAN_INI">
```
Yang diubah: hanya nilai atribut `content`. Sinkronkan juga `meta_*_desc` di `assets/js/translations.js`.  
Pemeriksaan: cek source halaman (`Ctrl+U`) dan pastikan hanya ada satu tag `meta name="description"`.

#### C. Canonical URL — Harga & Periode Sewa
File: `pages/harga.html`  
Cari dengan Ctrl+F: `rel="canonical"`

KODE SAAT INI:
```html
<link rel="canonical" href="https://DOMAIN-FINAL-RUMAHSELA.example/pages/harga.html">
```

KODE PENGGANTI:
```html
<link rel="canonical" href="https://GANTI_DENGAN_DOMAIN_FINAL/pages/harga.html">
```
Yang diubah: ganti domain contoh `DOMAIN-FINAL-RUMAHSELA.example` dengan domain final HTTPS milik pelanggan.  
Pemeriksaan: pastikan URL canonical bisa dibuka dengan status `200 OK` setelah deploy.

#### D. Meta Robots — Harga & Periode Sewa
File: `pages/harga.html`  
Cari dengan Ctrl+F: `name="robots"`

KODE SAAT INI:
```html
<meta name="robots" content="index, follow">
```

KODE PENGGANTI:
```html
<meta name="robots" content="index, follow">
```
Yang diubah: biarkan `index, follow` agar halaman dapat diindeks mesin pencari. Gunakan `noindex, follow` hanya jika halaman tertentu memang ingin disembunyikan.  
Pemeriksaan: pastikan tidak ada `noindex` tidak sengaja pada halaman produksi.

#### E. Open Graph — Harga & Periode Sewa
File: `pages/harga.html`  
Cari dengan Ctrl+F: `property="og:title"`

KODE SAAT INI:
```html
<meta property="og:title" content="Harga &amp; Periode Sewa — Rumah Sela">
<meta property="og:description" content="Simulasi biaya sewa bulanan, 6 bulan, dan tahunan beserta rincian deposit dan biaya tambahan Rumah Sela.">
<meta property="og:type" content="website">
<meta property="og:url" content="https://DOMAIN-FINAL-RUMAHSELA.example/pages/harga.html">
<meta property="og:image" content="https://DOMAIN-FINAL-RUMAHSELA.example/assets/images/03-kamar-standar.jpg">
<meta property="og:locale" content="id_ID">
<meta property="og:locale:alternate" content="en_US">
```

KODE PENGGANTI:
```html
<meta property="og:title" content="GANTI_DENGAN_JUDUL_HALAMAN_FINAL">
<meta property="og:description" content="GANTI_DENGAN_DESKRIPSI_HALAMAN_FINAL">
<meta property="og:type" content="website">
<meta property="og:url" content="https://GANTI_DENGAN_DOMAIN_FINAL/pages/harga.html">
<meta property="og:image" content="https://GANTI_DENGAN_DOMAIN_FINAL/assets/images/03-kamar-standar.jpg">
<meta property="og:locale" content="id_ID">
<meta property="og:locale:alternate" content="en_US">
```
Yang diubah: nilai `content` pada `og:title`, `og:description`, `og:url`, dan domain/path pada `og:image`. Pastikan gambar preview berukuran lanskap jelas (misal 1200×630 atau gambar utama yang valid) dan dapat diakses publik lewat HTTPS.  
Pemeriksaan: uji URL setelah live dengan preview tautan WhatsApp / Open Graph Debugger.

#### F. Twitter / X Card — Harga & Periode Sewa
File: `pages/harga.html`  
Cari dengan Ctrl+F: `name="twitter:card"`

KODE SAAT INI:
```html
<meta name="twitter:card" content="summary_large_image">
<meta name="twitter:title" content="Harga &amp; Periode Sewa — Rumah Sela">
<meta name="twitter:description" content="Hitung estimasi biaya sewa bulanan hingga tahunan di Rumah Sela.">
<meta name="twitter:image" content="https://DOMAIN-FINAL-RUMAHSELA.example/assets/images/03-kamar-standar.jpg">
```

KODE PENGGANTI:
```html
<meta name="twitter:card" content="summary_large_image">
<meta name="twitter:title" content="GANTI_DENGAN_JUDUL_HALAMAN_FINAL">
<meta name="twitter:description" content="GANTI_DENGAN_DESKRIPSI_HALAMAN_FINAL">
<meta name="twitter:image" content="https://GANTI_DENGAN_DOMAIN_FINAL/assets/images/03-kamar-standar.jpg">
```
Yang diubah: sesuaikan `twitter:title`, `twitter:description`, dan URL HTTPS pada `twitter:image`. Pertahankan `summary_large_image`.  
Pemeriksaan: pastikan path gambar tidak 404 setelah dipublikasikan.

#### G. Heading Utama (H1 & H2) — Harga & Periode Sewa
File: `pages/harga.html`  
Cari dengan Ctrl+F: `<h1`

KODE SAAT INI:
```html
<h1 class="display-page" data-i18n="price_h1">Skema sewa lentur dengan rincian transparan.</h1>
<h2 class="heading-lg" data-i18n="est_h2">Hitung perkiraan biaya masuk awal.</h2>
```

KODE PENGGANTI:
```html
<h1 class="display-page" data-i18n="price_h1">GANTI_DENGAN_H1_UTAMA_HALAMAN</h1>
```
Yang diubah: teks di dalam `<h1>` dan `<h2>`, serta **wajib** perbarui key `data-i18n` yang sama di `assets/js/translations.js` (versi ID dan EN) agar teks tidak kembali ke teks demo saat halaman dimuat ulang. Pertahankan tepat satu `<h1>` per halaman.  
Pemeriksaan: periksa di DevTools / outline dokumen bahwa hanya ada satu `<h1>` utama dan hierarki `H1 -> H2 -> H3` rapi.

#### H. Gambar & Alt Text Contoh Utama — Harga & Periode Sewa
File: `pages/harga.html`  
Cari dengan Ctrl+F: `data-photo-id=`

KODE SAAT INI:
```html
<img src="../assets/images/03-kamar-standar.jpg" data-photo-id="photo-03" alt="Interior kamar kos standar Rumah Sela dengan ranjang single plus, meja belajar kayu, dan bantal biru kobalt" width="1200" height="896">
```

KODE PENGGANTI:
```html
<img src="../assets/images/03-kamar-standar.jpg" data-photo-id="photo-03" alt="GANTI_DENGAN_DESKRIPSI_FOTO_AKTUAL" width="1200" height="896">
```
Yang diubah: hanya nilai `alt` (dan `src` hanya jika nama file foto diganti). Pertahankan `loading`, `width`, `height`, dan `data-photo-id`. Jika memakai `data-photo-id`, perbarui juga properti `alt.id` dan `alt.en` pada `assets/js/data.js`.  
Pemeriksaan: buka halaman dan pastikan gambar tampil tajam, tidak pecah, dan alt text menggambarkan isi foto.

#### I. Structured Data / JSON-LD — Harga & Periode Sewa
**TIDAK DIGUNAKAN** pada `pages/harga.html` (schema `LodgingBusiness` utama ditempatkan terpusat di `index.html` agar tidak duplikatif).

#### J. Favicon — Harga & Periode Sewa
File: `pages/harga.html`  
Cari dengan Ctrl+F: `rel="icon"`

KODE SAAT INI:
```html
<link rel="icon" type="image/svg+xml" href="../favicon.svg">
```

KODE PENGGANTI:
```html
<link rel="icon" type="image/svg+xml" href="../favicon.svg">
```
Yang diubah: ganti isi file `favicon.svg` di root folder (atau ubah `href` bila menggunakan nama file lain).  
Pemeriksaan: refresh browser dengan `Ctrl+F5` dan pastikan ikon tab browser sesuai brand final.

#### K. Breadcrumb & Tautan Internal — Harga & Periode Sewa
File: `pages/harga.html`  
Cari dengan Ctrl+F: `class="breadcrumb"`

KODE SAAT INI:
```html
<nav class="breadcrumb" aria-label="Breadcrumb">
          <a href="../index.html" data-i18n="breadcrumb_home">Beranda</a>
          <span aria-hidden="true">/</span>
          <span class="breadcrumb-current" data-i18n="nav_pricing">Harga</span>
        </nav>
```

KODE PENGGANTI:
```html
<nav class="breadcrumb" aria-label="Breadcrumb">
          <a href="../index.html" data-i18n="breadcrumb_home">Beranda</a>
          <span aria-hidden="true">/</span>
          <span class="breadcrumb-current" data-i18n="nav_pricing">Harga</span>
        </nav>
```
Yang diubah: bila Anda mengganti nama file halaman di folder `pages/`, perbarui seluruh atribut `href` di breadcrumb, header, footer, mobile menu, dan `sitemap.xml`.  
Pemeriksaan: klik setiap tautan breadcrumb dan pastikan mengarah ke halaman yang benar tanpa 404.

---

### Halaman: Lokasi & Lingkungan (`pages/lokasi.html`)

#### A. Title Tag — Lokasi & Lingkungan
File: `pages/lokasi.html`  
Cari dengan Ctrl+F: `<title>`

KODE SAAT INI:
```html
<title>Lokasi &amp; Lingkungan — Rumah Sela</title>
```

KODE PENGGANTI:
```html
<title>GANTI_DENGAN_JUDUL_UNIK_HALAMAN — GANTI_NAMA_BRAND</title>
```
Yang diubah: teks di antara `<title>` dan `</title>`. Jangan menghapus tag. **Penting:** sinkronkan juga nilai `meta_*_title` di `assets/js/translations.js` (ID dan EN) karena JavaScript memperbarui `document.title` saat bahasa diganti.  
Pemeriksaan: buka halaman di browser, cek judul tab, dan pastikan judul ID/EN muncul satu kali tanpa terpotong.

#### B. Meta Description — Lokasi & Lingkungan
File: `pages/lokasi.html`  
Cari dengan Ctrl+F: `name="description"`

KODE SAAT INI:
```html
<meta name="description" content="Peta lokasi Rumah Sela di Pogung Lor, Sleman, akses kampus dan perkantoran, transportasi umum, fasilitas sekitar, serta formulir survei demo.">
```

KODE PENGGANTI:
```html
<meta name="description" content="GANTI_DENGAN_DESKRIPSI_UNIK_HALAMAN_INI">
```
Yang diubah: hanya nilai atribut `content`. Sinkronkan juga `meta_*_desc` di `assets/js/translations.js`.  
Pemeriksaan: cek source halaman (`Ctrl+U`) dan pastikan hanya ada satu tag `meta name="description"`.

#### C. Canonical URL — Lokasi & Lingkungan
File: `pages/lokasi.html`  
Cari dengan Ctrl+F: `rel="canonical"`

KODE SAAT INI:
```html
<link rel="canonical" href="https://DOMAIN-FINAL-RUMAHSELA.example/pages/lokasi.html">
```

KODE PENGGANTI:
```html
<link rel="canonical" href="https://GANTI_DENGAN_DOMAIN_FINAL/pages/lokasi.html">
```
Yang diubah: ganti domain contoh `DOMAIN-FINAL-RUMAHSELA.example` dengan domain final HTTPS milik pelanggan.  
Pemeriksaan: pastikan URL canonical bisa dibuka dengan status `200 OK` setelah deploy.

#### D. Meta Robots — Lokasi & Lingkungan
File: `pages/lokasi.html`  
Cari dengan Ctrl+F: `name="robots"`

KODE SAAT INI:
```html
<meta name="robots" content="index, follow">
```

KODE PENGGANTI:
```html
<meta name="robots" content="index, follow">
```
Yang diubah: biarkan `index, follow` agar halaman dapat diindeks mesin pencari. Gunakan `noindex, follow` hanya jika halaman tertentu memang ingin disembunyikan.  
Pemeriksaan: pastikan tidak ada `noindex` tidak sengaja pada halaman produksi.

#### E. Open Graph — Lokasi & Lingkungan
File: `pages/lokasi.html`  
Cari dengan Ctrl+F: `property="og:title"`

KODE SAAT INI:
```html
<meta property="og:title" content="Lokasi &amp; Lingkungan — Rumah Sela">
<meta property="og:description" content="Akses peta Google Maps, jarak ke kampus/kantor, fasilitas sekitar, dan formulir rencana survei Rumah Sela.">
<meta property="og:type" content="website">
<meta property="og:url" content="https://DOMAIN-FINAL-RUMAHSELA.example/pages/lokasi.html">
<meta property="og:image" content="https://DOMAIN-FINAL-RUMAHSELA.example/assets/images/10-area-parkir-kanopi.jpg">
<meta property="og:locale" content="id_ID">
<meta property="og:locale:alternate" content="en_US">
```

KODE PENGGANTI:
```html
<meta property="og:title" content="GANTI_DENGAN_JUDUL_HALAMAN_FINAL">
<meta property="og:description" content="GANTI_DENGAN_DESKRIPSI_HALAMAN_FINAL">
<meta property="og:type" content="website">
<meta property="og:url" content="https://GANTI_DENGAN_DOMAIN_FINAL/pages/lokasi.html">
<meta property="og:image" content="https://GANTI_DENGAN_DOMAIN_FINAL/assets/images/10-area-parkir-kanopi.jpg">
<meta property="og:locale" content="id_ID">
<meta property="og:locale:alternate" content="en_US">
```
Yang diubah: nilai `content` pada `og:title`, `og:description`, `og:url`, dan domain/path pada `og:image`. Pastikan gambar preview berukuran lanskap jelas (misal 1200×630 atau gambar utama yang valid) dan dapat diakses publik lewat HTTPS.  
Pemeriksaan: uji URL setelah live dengan preview tautan WhatsApp / Open Graph Debugger.

#### F. Twitter / X Card — Lokasi & Lingkungan
File: `pages/lokasi.html`  
Cari dengan Ctrl+F: `name="twitter:card"`

KODE SAAT INI:
```html
<meta name="twitter:card" content="summary_large_image">
<meta name="twitter:title" content="Lokasi &amp; Lingkungan — Rumah Sela">
<meta name="twitter:description" content="Peta lokasi dan formulir survei hunian kos Rumah Sela di Pogung Lor, Sleman.">
<meta name="twitter:image" content="https://DOMAIN-FINAL-RUMAHSELA.example/assets/images/10-area-parkir-kanopi.jpg">
```

KODE PENGGANTI:
```html
<meta name="twitter:card" content="summary_large_image">
<meta name="twitter:title" content="GANTI_DENGAN_JUDUL_HALAMAN_FINAL">
<meta name="twitter:description" content="GANTI_DENGAN_DESKRIPSI_HALAMAN_FINAL">
<meta name="twitter:image" content="https://GANTI_DENGAN_DOMAIN_FINAL/assets/images/10-area-parkir-kanopi.jpg">
```
Yang diubah: sesuaikan `twitter:title`, `twitter:description`, dan URL HTTPS pada `twitter:image`. Pertahankan `summary_large_image`.  
Pemeriksaan: pastikan path gambar tidak 404 setelah dipublikasikan.

#### G. Heading Utama (H1 & H2) — Lokasi & Lingkungan
File: `pages/lokasi.html`  
Cari dengan Ctrl+F: `<h1`

KODE SAAT INI:
```html
<h1 class="display-page" data-i18n="loc_h1">Akses mudah ke kampus, kerja, dan kebutuhan harian.</h1>
<h2 class="heading-lg" style="margin-bottom:20px;" data-i18n="loc_access_h2">Perkiraan jangkauan dari Rumah Sela.</h2>
```

KODE PENGGANTI:
```html
<h1 class="display-page" data-i18n="loc_h1">GANTI_DENGAN_H1_UTAMA_HALAMAN</h1>
```
Yang diubah: teks di dalam `<h1>` dan `<h2>`, serta **wajib** perbarui key `data-i18n` yang sama di `assets/js/translations.js` (versi ID dan EN) agar teks tidak kembali ke teks demo saat halaman dimuat ulang. Pertahankan tepat satu `<h1>` per halaman.  
Pemeriksaan: periksa di DevTools / outline dokumen bahwa hanya ada satu `<h1>` utama dan hierarki `H1 -> H2 -> H3` rapi.

#### H. Gambar & Alt Text — Lokasi & Lingkungan
Halaman ini tidak memiliki tag `<img>` konten statis di luar logo header/footer.

#### I. Structured Data / JSON-LD — Lokasi & Lingkungan
**TIDAK DIGUNAKAN** pada `pages/lokasi.html` (schema `LodgingBusiness` utama ditempatkan terpusat di `index.html` agar tidak duplikatif).

#### J. Favicon — Lokasi & Lingkungan
File: `pages/lokasi.html`  
Cari dengan Ctrl+F: `rel="icon"`

KODE SAAT INI:
```html
<link rel="icon" type="image/svg+xml" href="../favicon.svg">
```

KODE PENGGANTI:
```html
<link rel="icon" type="image/svg+xml" href="../favicon.svg">
```
Yang diubah: ganti isi file `favicon.svg` di root folder (atau ubah `href` bila menggunakan nama file lain).  
Pemeriksaan: refresh browser dengan `Ctrl+F5` dan pastikan ikon tab browser sesuai brand final.

#### K. Breadcrumb & Tautan Internal — Lokasi & Lingkungan
File: `pages/lokasi.html`  
Cari dengan Ctrl+F: `class="breadcrumb"`

KODE SAAT INI:
```html
<nav class="breadcrumb" aria-label="Breadcrumb">
          <a href="../index.html" data-i18n="breadcrumb_home">Beranda</a>
          <span aria-hidden="true">/</span>
          <span class="breadcrumb-current" data-i18n="nav_location">Lokasi</span>
        </nav>
```

KODE PENGGANTI:
```html
<nav class="breadcrumb" aria-label="Breadcrumb">
          <a href="../index.html" data-i18n="breadcrumb_home">Beranda</a>
          <span aria-hidden="true">/</span>
          <span class="breadcrumb-current" data-i18n="nav_location">Lokasi</span>
        </nav>
```
Yang diubah: bila Anda mengganti nama file halaman di folder `pages/`, perbarui seluruh atribut `href` di breadcrumb, header, footer, mobile menu, dan `sitemap.xml`.  
Pemeriksaan: klik setiap tautan breadcrumb dan pastikan mengarah ke halaman yang benar tanpa 404.

---

### Halaman: Aturan Penghuni (`pages/aturan.html`)

#### A. Title Tag — Aturan Penghuni
File: `pages/aturan.html`  
Cari dengan Ctrl+F: `<title>`

KODE SAAT INI:
```html
<title>Aturan Penghuni — Rumah Sela</title>
```

KODE PENGGANTI:
```html
<title>GANTI_DENGAN_JUDUL_UNIK_HALAMAN — GANTI_NAMA_BRAND</title>
```
Yang diubah: teks di antara `<title>` dan `</title>`. Jangan menghapus tag. **Penting:** sinkronkan juga nilai `meta_*_title` di `assets/js/translations.js` (ID dan EN) karena JavaScript memperbarui `document.title` saat bahasa diganti.  
Pemeriksaan: buka halaman di browser, cek judul tab, dan pastikan judul ID/EN muncul satu kali tanpa terpotong.

#### B. Meta Description — Aturan Penghuni
File: `pages/aturan.html`  
Cari dengan Ctrl+F: `name="description"`

KODE SAAT INI:
```html
<meta name="description" content="Tata tertib penghuni Rumah Sela mencakup jam bertamu, kebersihan, keamanan, ketenangan malam, pembayaran, dan pengembalian deposit.">
```

KODE PENGGANTI:
```html
<meta name="description" content="GANTI_DENGAN_DESKRIPSI_UNIK_HALAMAN_INI">
```
Yang diubah: hanya nilai atribut `content`. Sinkronkan juga `meta_*_desc` di `assets/js/translations.js`.  
Pemeriksaan: cek source halaman (`Ctrl+U`) dan pastikan hanya ada satu tag `meta name="description"`.

#### C. Canonical URL — Aturan Penghuni
File: `pages/aturan.html`  
Cari dengan Ctrl+F: `rel="canonical"`

KODE SAAT INI:
```html
<link rel="canonical" href="https://DOMAIN-FINAL-RUMAHSELA.example/pages/aturan.html">
```

KODE PENGGANTI:
```html
<link rel="canonical" href="https://GANTI_DENGAN_DOMAIN_FINAL/pages/aturan.html">
```
Yang diubah: ganti domain contoh `DOMAIN-FINAL-RUMAHSELA.example` dengan domain final HTTPS milik pelanggan.  
Pemeriksaan: pastikan URL canonical bisa dibuka dengan status `200 OK` setelah deploy.

#### D. Meta Robots — Aturan Penghuni
File: `pages/aturan.html`  
Cari dengan Ctrl+F: `name="robots"`

KODE SAAT INI:
```html
<meta name="robots" content="index, follow">
```

KODE PENGGANTI:
```html
<meta name="robots" content="index, follow">
```
Yang diubah: biarkan `index, follow` agar halaman dapat diindeks mesin pencari. Gunakan `noindex, follow` hanya jika halaman tertentu memang ingin disembunyikan.  
Pemeriksaan: pastikan tidak ada `noindex` tidak sengaja pada halaman produksi.

#### E. Open Graph — Aturan Penghuni
File: `pages/aturan.html`  
Cari dengan Ctrl+F: `property="og:title"`

KODE SAAT INI:
```html
<meta property="og:title" content="Aturan Penghuni — Rumah Sela">
<meta property="og:description" content="Panduan lengkap jam bertamu, jam tenang, kebersihan dapur, keamanan, serta ketentuan deposit Rumah Sela.">
<meta property="og:type" content="website">
<meta property="og:url" content="https://DOMAIN-FINAL-RUMAHSELA.example/pages/aturan.html">
<meta property="og:image" content="https://DOMAIN-FINAL-RUMAHSELA.example/assets/images/04-kamar-mandi.jpg">
<meta property="og:locale" content="id_ID">
<meta property="og:locale:alternate" content="en_US">
```

KODE PENGGANTI:
```html
<meta property="og:title" content="GANTI_DENGAN_JUDUL_HALAMAN_FINAL">
<meta property="og:description" content="GANTI_DENGAN_DESKRIPSI_HALAMAN_FINAL">
<meta property="og:type" content="website">
<meta property="og:url" content="https://GANTI_DENGAN_DOMAIN_FINAL/pages/aturan.html">
<meta property="og:image" content="https://GANTI_DENGAN_DOMAIN_FINAL/assets/images/04-kamar-mandi.jpg">
<meta property="og:locale" content="id_ID">
<meta property="og:locale:alternate" content="en_US">
```
Yang diubah: nilai `content` pada `og:title`, `og:description`, `og:url`, dan domain/path pada `og:image`. Pastikan gambar preview berukuran lanskap jelas (misal 1200×630 atau gambar utama yang valid) dan dapat diakses publik lewat HTTPS.  
Pemeriksaan: uji URL setelah live dengan preview tautan WhatsApp / Open Graph Debugger.

#### F. Twitter / X Card — Aturan Penghuni
File: `pages/aturan.html`  
Cari dengan Ctrl+F: `name="twitter:card"`

KODE SAAT INI:
```html
<meta name="twitter:card" content="summary_large_image">
<meta name="twitter:title" content="Aturan Penghuni — Rumah Sela">
<meta name="twitter:description" content="Tata tertib penghuni Rumah Sela demi kenyamanan tinggal bersama.">
<meta name="twitter:image" content="https://DOMAIN-FINAL-RUMAHSELA.example/assets/images/04-kamar-mandi.jpg">
```

KODE PENGGANTI:
```html
<meta name="twitter:card" content="summary_large_image">
<meta name="twitter:title" content="GANTI_DENGAN_JUDUL_HALAMAN_FINAL">
<meta name="twitter:description" content="GANTI_DENGAN_DESKRIPSI_HALAMAN_FINAL">
<meta name="twitter:image" content="https://GANTI_DENGAN_DOMAIN_FINAL/assets/images/04-kamar-mandi.jpg">
```
Yang diubah: sesuaikan `twitter:title`, `twitter:description`, dan URL HTTPS pada `twitter:image`. Pertahankan `summary_large_image`.  
Pemeriksaan: pastikan path gambar tidak 404 setelah dipublikasikan.

#### G. Heading Utama (H1 & H2) — Aturan Penghuni
File: `pages/aturan.html`  
Cari dengan Ctrl+F: `<h1`

KODE SAAT INI:
```html
<h1 class="display-page" data-i18n="rules_h1">Tata tertib jelas agar semua merasa di rumah.</h1>
<h2 class="heading-lg" data-i18n="rules_cta_h2">Ada pertanyaan khusus sebelum masuk?</h2>
```

KODE PENGGANTI:
```html
<h1 class="display-page" data-i18n="rules_h1">GANTI_DENGAN_H1_UTAMA_HALAMAN</h1>
```
Yang diubah: teks di dalam `<h1>` dan `<h2>`, serta **wajib** perbarui key `data-i18n` yang sama di `assets/js/translations.js` (versi ID dan EN) agar teks tidak kembali ke teks demo saat halaman dimuat ulang. Pertahankan tepat satu `<h1>` per halaman.  
Pemeriksaan: periksa di DevTools / outline dokumen bahwa hanya ada satu `<h1>` utama dan hierarki `H1 -> H2 -> H3` rapi.

#### H. Gambar & Alt Text Contoh Utama — Aturan Penghuni
File: `pages/aturan.html`  
Cari dengan Ctrl+F: `data-photo-id=`

KODE SAAT INI:
```html
<img src="../assets/images/04-kamar-mandi.jpg" data-photo-id="photo-04" alt="Kamar mandi modern Rumah Sela keramik putih dengan shower kaca dan aksen grafit" width="1200" height="896">
```

KODE PENGGANTI:
```html
<img src="../assets/images/04-kamar-mandi.jpg" data-photo-id="photo-04" alt="GANTI_DENGAN_DESKRIPSI_FOTO_AKTUAL" width="1200" height="896">
```
Yang diubah: hanya nilai `alt` (dan `src` hanya jika nama file foto diganti). Pertahankan `loading`, `width`, `height`, dan `data-photo-id`. Jika memakai `data-photo-id`, perbarui juga properti `alt.id` dan `alt.en` pada `assets/js/data.js`.  
Pemeriksaan: buka halaman dan pastikan gambar tampil tajam, tidak pecah, dan alt text menggambarkan isi foto.

#### I. Structured Data / JSON-LD — Aturan Penghuni
**TIDAK DIGUNAKAN** pada `pages/aturan.html` (schema `LodgingBusiness` utama ditempatkan terpusat di `index.html` agar tidak duplikatif).

#### J. Favicon — Aturan Penghuni
File: `pages/aturan.html`  
Cari dengan Ctrl+F: `rel="icon"`

KODE SAAT INI:
```html
<link rel="icon" type="image/svg+xml" href="../favicon.svg">
```

KODE PENGGANTI:
```html
<link rel="icon" type="image/svg+xml" href="../favicon.svg">
```
Yang diubah: ganti isi file `favicon.svg` di root folder (atau ubah `href` bila menggunakan nama file lain).  
Pemeriksaan: refresh browser dengan `Ctrl+F5` dan pastikan ikon tab browser sesuai brand final.

#### K. Breadcrumb & Tautan Internal — Aturan Penghuni
File: `pages/aturan.html`  
Cari dengan Ctrl+F: `class="breadcrumb"`

KODE SAAT INI:
```html
<nav class="breadcrumb" aria-label="Breadcrumb">
          <a href="../index.html" data-i18n="breadcrumb_home">Beranda</a>
          <span aria-hidden="true">/</span>
          <span class="breadcrumb-current" data-i18n="nav_rules">Aturan Penghuni</span>
        </nav>
```

KODE PENGGANTI:
```html
<nav class="breadcrumb" aria-label="Breadcrumb">
          <a href="../index.html" data-i18n="breadcrumb_home">Beranda</a>
          <span aria-hidden="true">/</span>
          <span class="breadcrumb-current" data-i18n="nav_rules">Aturan Penghuni</span>
        </nav>
```
Yang diubah: bila Anda mengganti nama file halaman di folder `pages/`, perbarui seluruh atribut `href` di breadcrumb, header, footer, mobile menu, dan `sitemap.xml`.  
Pemeriksaan: klik setiap tautan breadcrumb dan pastikan mengarah ke halaman yang benar tanpa 404.
