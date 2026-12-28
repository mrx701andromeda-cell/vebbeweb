# README PANDUAN PENGGANTIAN WEBSITE — Avara Boutique (D039)

Panduan praktis berbahasa Indonesia ini disusun khusus mengikuti struktur file aktual website statis **Avara Boutique** (6 halaman HTML, 8 foto lokal, bilingual ID/EN) agar pemilik website atau tim VEBBEWEB dapat mengganti seluruh data demo menjadi data bisnis pelanggan tanpa menebak-nebak lokasi kode.

**Keterangan Status:**
- **WAJIB DIGANTI** — data contoh/demo yang harus diganti sebelum website dipakai secara komersial.
- **OPSIONAL** — dapat disesuaikan jika pelanggan memiliki preferensi/aset tambahan.
- **SUDAH DIKONFIGURASI** — sudah berfungsi dengan benar pada struktur statis.
- **BUTUH PIHAK KETIGA** — memerlukan akun/server/layanan eksternal di luar paket Basic.
- **TIDAK DIGUNAKAN** — tidak dipasang atau tidak termasuk dalam paket ini.

---

## 1. Ringkasan Tabel Penggantian Utama

| No | Item / Bagian | Status | Data yang Harus Disiapkan | Lokasi File Aktual | Cara Mengganti / Mengonfigurasi | Cara Memeriksa |
|---|---|---|---|---|---|---|
| 1 | Identitas & Nama Brand | WAJIB DIGANTI | Nama resmi hotel, deskripsi singkat | 6 file HTML (`index.html`, `pages/*.html`) + `assets/js/translations.js` (`AVARA_CONFIG.brandName`) | Cari `Avara Boutique` lalu ganti dengan nama hotel resmi | Pastikan tidak ada teks `Avara Boutique` tersisa di judul, header, footer, atau metadata |
| 2 | Monogram & Favicon | WAJIB DIGANTI | Logo/monogram SVG atau PNG resmi | `favicon.svg` + blok `<svg class="brand-monogram">` di 6 file HTML | Ganti file `favicon.svg` dan markup SVG di header/footer | Cek tab browser & logo header/footer pada semua halaman |
| 3 | Palet Warna & Tipografi | OPSIONAL | Kode warna HEX & font brand | `assets/css/style.css` (`:root`) & `<link href="https://fonts.googleapis.com/...">` di 6 HTML | Ubah nilai `--bg-sand`, `--bg-olive`, `--accent-terracotta` | Cek kontras teks & tampilan di desktop/HP |
| 4 | Seluruh Konten Teks ID & EN | WAJIB DIGANTI | Profil, visi, misi, penawaran, ulasan asli | `assets/js/translations.js` (`AVARA_TRANSLATIONS.id` & `.en`) + teks default di 6 HTML | Perbarui pasangan teks ID dan EN secara konsisten | Uji tombol `ID` dan `EN` di setiap halaman |
| 5 | Data Kamar & Harga Demo | WAJIB DIGANTI | Nama kategori, luas m², kapasitas, bed, lantai, fasilitas, tarif resmi | `assets/js/translations.js` (`window.AVARA_ROOMS`) | Edit setiap objek kamar (id, areaSqm, guestsMax, rateIdr, name, amenities, dll.) | Cek `pages/tipe-kamar.html` dan `pages/detail-kamar.html` |
| 6 | Data Menu Restoran & Harga | WAJIB DIGANTI | Daftar menu, kategori, bahan, alergen, harga, jam layanan | `assets/js/translations.js` (`window.AVARA_MENU`) | Edit objek pada array `AVARA_MENU` | Uji filter tab di `pages/restoran-dining.html` |
| 7 | Foto Properti (Tepat 8 File) | WAJIB DIGANTI | 8 foto hotel asli (bukan villa), ukuran ≥ 1200px, rasio sesuai | `assets/images/*.jpg` | Timpa file dengan nama sama (atau ubah path di HTML & `translations.js`) | Buka semua 6 halaman & galeri Beranda, pastikan tidak ada foto pecah/kosong |
| 8 | Nomor WhatsApp & Email | WAJIB DIGANTI | Nomor WA format internasional (`628...`) & email resmi | `assets/js/translations.js` (`AVARA_CONFIG`) + atribut `href` `wa.me`/`mailto:` di 6 HTML | Ganti `6281234567890` dan `reservations@avaraboutique.example` | Klik tombol WhatsApp & email dari header drawer, halaman, dan footer |
| 9 | Alamat & Google Maps | WAJIB DIGANTI | Alamat lengkap, URL Maps, kode iframe embed resmi | `pages/tentang.html` (`#lokasi`) + `assets/js/translations.js` | Ganti teks alamat, `href` tombol Maps, dan `src` pada `<iframe>` | Pastikan pin peta menunjuk alamat hotel asli |
| 10 | Media Sosial | WAJIB DIGANTI | URL akun Instagram & Facebook aktif | Footer 6 file HTML + `assets/js/translations.js` | Ganti `avaraboutique.demo` | Klik tautan sosial media dari footer |
| 11 | Kebijakan Menginap | WAJIB DIGANTI | Jam check-in/out, pembatalan, anak, hewan peliharaan | `pages/detail-kamar.html` & `assets/js/translations.js` (`detail.pol*`) | Edit teks pertanyaan/jawaban accordion | Klik buka/tutup tiap kebijakan di kedua bahasa |
| 12 | `sitemap.xml` & `robots.txt` | WAJIB DIGANTI | Domain final HTTPS (tanpa `.example`) | `sitemap.xml`, `robots.txt` | Ganti seluruh `https://www.avaraboutique.example` | Buka `/sitemap.xml` & `/robots.txt` di domain final |
| 13 | Formulir Reservasi (Backend) | BUTUH PIHAK KETIGA | Endpoint email/CRM/booking engine | `pages/detail-kamar.html` (`#reservation-inquiry-form`) & `assets/js/main.js` | Saat ini simulasi frontend-only menuju WhatsApp; tambahkan endpoint bila butuh kirim server | Isi form lalu periksa ringkasan & tautan WhatsApp |
| 14 | Google Analytics / GTM / Pixel | TIDAK DIGUNAKAN | Measurement ID resmi (jika diminta) | Tidak terpasang | Tambahkan manual bila klien menyediakan ID | Cek real-time analytics |
| 15 | Booking Otomatis / Payment / CMS / DB | TIDAK DIGUNAKAN | Tidak termasuk paket Basic | Tidak ada | Upgrade paket bila diperlukan | N/A |

---

## 2. Daftar Lengkap 8 Aset Foto Aktual (`assets/images/`)

Seluruh website ini dirancang memakai **tepat 8 file foto lokal** di `assets/images/`:

| No | Nama File Aktual | Fungsi di Website | Dimensi / Rasio Saat Ini | Catatan Penggantian |
|---|---|---|---|---|
| 1 | `assets/images/01-hero-lobby.jpg` | Hero `index.html`, Galeri 01, OG Image `index.html` | `1376×768` (16:9) | Foto lobi / fasad utama hotel resolusi tinggi |
| 2 | `assets/images/02-suite-deluxe.jpg` | Kamar Deluxe Heritage, Galeri 02, OG Image `tipe-kamar.html` | `1200×896` (4:3) | Foto kamar standar/deluxe terang |
| 3 | `assets/images/03-suite-signature.jpg` | Avara Signature Suite, Galeri 03, OG Image `detail-kamar.html` | `1200×896` (4:3) | Foto suite unggulan hotel |
| 4 | `assets/images/04-suite-bathroom.jpg` | Stone Bath Studio, Spa `fasilitas.html`, Galeri 04 | `1200×896` (4:3) | Foto kamar mandi batu alam / ruang spa |
| 5 | `assets/images/05-courtyard-pool.jpg` | Kolam Renang `index.html` & `fasilitas.html`, Galeri 05, OG Image `fasilitas.html` | `1376×768` (16:9) | Foto kolam renang hotel |
| 6 | `assets/images/06-restaurant-dining.jpg` | Restoran `restoran-dining.html`, Galeri 06, OG Image `restoran-dining.html` | `1376×768` (16:9) | Foto interior restoran hotel |
| 7 | `assets/images/07-courtyard-arches.jpg` | Cerita `tentang.html`, Courtyard Arch Suite, Galeri 07, OG Image `tentang.html` | `960×720` (4:3) | Saat ini berupa crop arsitektur dari `01-hero-lobby.jpg`; disarankan ganti dengan foto taman/koridor asli |
| 8 | `assets/images/08-dining-tableware.jpg` | Layanan kamar `restoran-dining.html`, Galeri 08 | `960×720` (4:3) | Saat ini berupa crop meja dari `06-restaurant-dining.jpg`; disarankan ganti dengan foto hidangan/meja makan asli |

**Catatan lisensi:** Ke-8 gambar demo di atas dibuat khusus untuk keperluan pratinjau portofolio ini. Sebelum publikasi komersial klien, pastikan pelanggan menggantinya dengan fotografi asli milik hotel atau foto stok berlisensi komersial yang terdokumentasi.

---

## 3. Pengaturan Bilingual (Bahasa Indonesia & Inggris)

- **Bahasa default**: Bahasa Indonesia (`"id"`). Diatur pada `window.AVARA_CONFIG.defaultLang` di `assets/js/translations.js`.
- **Penyimpanan pilihan pengunjung**: `localStorage` dengan key `avara_boutique_lang`.
- **PENTING tentang `<title>` dan `<meta name="description">`**: Saat pengguna membuka halaman atau mengganti bahasa, `assets/js/main.js` otomatis memperbarui `<title>` dan `<meta name="description">` menggunakan key `meta.<page>.title` dan `meta.<page>.desc` di `assets/js/translations.js`. **Jadi Anda WAJIB mengganti keduanya**: tag HTML statis di setiap file HTML (untuk crawler mesin pencari) **DAN** objek `meta.*` di `assets/js/translations.js` (untuk tampilan runtime ID/EN).

---

## 4. Panduan Penggantian SEO Lengkap — Potongan Kode HTML Asli

> **Penting:** Seluruh blok **KODE SAAT INI** di bawah disalin persis dari file HTML final proyek ini. Pertahankan struktur tag, atribut lain, `<link rel="stylesheet">`, dan `<script>` agar fungsi website, desain, dan sistem bilingual tetap berjalan normal.

---

### 4.1 Halaman 01 — Beranda (`index.html`)

#### A. Title Tag — `index.html`
- **File aktual**: `index.html`
- **Cari dengan Ctrl+F**: `<title>`

KODE SAAT INI:
```html
  <title>Avara Boutique — Hotel Butik &amp; Akomodasi Tenang di Jakarta Selatan</title>
```

KODE PENGGANTI:
```html
  <title>GANTI_NAMA_HOTEL — GANTI_TAGLINE_HOTEL di GANTI_KOTA</title>
```

Yang diubah: hanya teks di dalam `<title>...</title>` (maksimal ~60 karakter, unik untuk halaman Beranda). Juga perbarui `meta.home.title` di `assets/js/translations.js`.  
Pemeriksaan: buka source halaman (`Ctrl+U`) dan tab browser, pastikan judul baru muncul satu kali dan akurat.

#### B. Meta Description — `index.html`
- **File aktual**: `index.html`
- **Cari dengan Ctrl+F**: `name="description"`

KODE SAAT INI:
```html
  <meta name="description" content="Temukan Avara Boutique, hotel butik berarsitektur terakota, pasir hangat, dan zaitun gelap. 28 kamar &amp; suite tenang, kolam courtyard, serta Senja Dining." />
```

KODE PENGGANTI:
```html
  <meta name="description" content="GANTI_DENGAN_DESKRIPSI_UNIK_HOTEL_140_160_KARAKTER" />
```

Yang diubah: hanya nilai atribut `content`. Jangan hapus tag atau tanda penutup `/>`. Juga perbarui `meta.home.desc` di `assets/js/translations.js`.  
Pemeriksaan: buka source halaman dan pastikan hanya ada satu `meta name="description"` berisi deskripsi unik.

#### C. Meta Robots — `index.html` (sama pada ke-6 halaman)
- **File aktual**: `index.html`, `pages/tentang.html`, `pages/tipe-kamar.html`, `pages/detail-kamar.html`, `pages/fasilitas.html`, `pages/restoran-dining.html`
- **Cari dengan Ctrl+F**: `name="robots"`

KODE SAAT INI:
```html
  <meta name="robots" content="index, follow" />
```

KODE PENGGANTI (pertahankan untuk produksi publik; ganti ke `noindex, nofollow` hanya saat masih staging):
```html
  <meta name="robots" content="index, follow" />
```

Yang diubah: tidak perlu diubah untuk website publik agar dapat diindeks mesin pencari.  
Pemeriksaan: pastikan website live tidak memakai `noindex`.

#### D. Canonical URL — `index.html`
- **File aktual**: `index.html`
- **Cari dengan Ctrl+F**: `rel="canonical"`

KODE SAAT INI:
```html
  <link rel="canonical" href="https://www.avaraboutique.example/index.html" />
```

KODE PENGGANTI:
```html
  <link rel="canonical" href="https://GANTI_DENGAN_DOMAIN_FINAL/" />
```

Yang diubah: ganti `https://www.avaraboutique.example/index.html` dengan URL HTTPS resmi halaman Beranda.  
Pemeriksaan: pastikan URL canonical bisa dibuka langsung tanpa redirect berantai.

#### E. Open Graph — `index.html`
- **File aktual**: `index.html`
- **Cari dengan Ctrl+F**: `property="og:type"`

KODE SAAT INI:
```html
  <meta property="og:type" content="website" />
  <meta property="og:locale" content="id_ID" />
  <meta property="og:locale:alternate" content="en_US" />
  <meta property="og:site_name" content="Avara Boutique" />
  <meta property="og:title" content="Avara Boutique — Hotel Butik &amp; Akomodasi Tenang di Jakarta Selatan" />
  <meta property="og:description" content="Temukan Avara Boutique, hotel butik berarsitektur terakota, pasir hangat, dan zaitun gelap. 28 kamar &amp; suite tenang, kolam courtyard, serta Senja Dining." />
  <meta property="og:url" content="https://www.avaraboutique.example/index.html" />
  <meta property="og:image" content="https://www.avaraboutique.example/assets/images/01-hero-lobby.jpg" />
```

KODE PENGGANTI:
```html
  <meta property="og:type" content="website" />
  <meta property="og:locale" content="id_ID" />
  <meta property="og:locale:alternate" content="en_US" />
  <meta property="og:site_name" content="GANTI_NAMA_HOTEL" />
  <meta property="og:title" content="GANTI_NAMA_HOTEL — GANTI_TAGLINE_HOTEL di GANTI_KOTA" />
  <meta property="og:description" content="GANTI_DENGAN_DESKRIPSI_UNIK_HOTEL" />
  <meta property="og:url" content="https://GANTI_DENGAN_DOMAIN_FINAL/" />
  <meta property="og:image" content="https://GANTI_DENGAN_DOMAIN_FINAL/assets/images/01-hero-lobby.jpg" />
```

Yang diubah: `og:site_name`, `og:title`, `og:description`, `og:url`, dan domain pada `og:image`. Pastikan file gambar preview bisa diakses publik lewat HTTPS.  
Pemeriksaan: uji pratinjau tautan di WhatsApp / Facebook Sharing Debugger setelah online.

#### F. Twitter / X Card — `index.html`
- **File aktual**: `index.html`
- **Cari dengan Ctrl+F**: `name="twitter:card"`

KODE SAAT INI:
```html
  <meta name="twitter:card" content="summary_large_image" />
  <meta name="twitter:title" content="Avara Boutique — Hotel Butik &amp; Akomodasi Tenang" />
  <meta name="twitter:description" content="28 kamar &amp; suite tenang, kolam renang courtyard, dan restoran Senja Dining di Jakarta Selatan (data demo)." />
  <meta name="twitter:image" content="https://www.avaraboutique.example/assets/images/01-hero-lobby.jpg" />
```

KODE PENGGANTI:
```html
  <meta name="twitter:card" content="summary_large_image" />
  <meta name="twitter:title" content="GANTI_NAMA_HOTEL — GANTI_TAGLINE_SINGKAT" />
  <meta name="twitter:description" content="GANTI_DESKRIPSI_RINGKAS_UNTUK_SHARE_SOSIAL" />
  <meta name="twitter:image" content="https://GANTI_DENGAN_DOMAIN_FINAL/assets/images/01-hero-lobby.jpg" />
```

Yang diubah: `twitter:title`, `twitter:description`, dan URL `twitter:image`. Pertahankan `summary_large_image`.  
Pemeriksaan: cek URL gambar bisa dibuka langsung di tab baru tanpa error 404.

#### G. Favicon — `index.html`
- **File aktual**: `index.html` (pada sub-halaman di `pages/*.html` path-nya adalah `../favicon.svg`)
- **Cari dengan Ctrl+F**: `rel="icon"`

KODE SAAT INI (`index.html`):
```html
  <link rel="icon" type="image/svg+xml" href="./favicon.svg" />
```

KODE SAAT INI (`pages/tentang.html`, `pages/tipe-kamar.html`, `pages/detail-kamar.html`, `pages/fasilitas.html`, `pages/restoran-dining.html`):
```html
  <link rel="icon" type="image/svg+xml" href="../favicon.svg" />
```

KODE PENGGANTI (bila mengganti format ke PNG):
```html
  <link rel="icon" type="image/png" href="./assets/images/favicon-GANTI.png" />
```
Catatan: jika tetap menggunakan `favicon.svg`, cukup timpa file `/favicon.svg` tanpa mengubah tag HTML.  
Pemeriksaan: refresh keras (`Ctrl+Shift+R`) dan pastikan ikon baru tampil di tab browser.

#### H. Heading Utama (`<h1>`) — `index.html`
- **File aktual**: `index.html`
- **Cari dengan Ctrl+F**: `hero-cinema__title`

KODE SAAT INI:
```html
          <h1 class="display-xl hero-cinema__title" data-i18n="home.hero.title">Ruang singgah yang sunyi di balik lengkungan terakota.</h1>
```

KODE PENGGANTI:
```html
          <h1 class="display-xl hero-cinema__title" data-i18n="home.hero.title">GANTI_JUDUL_UTAMA_HOTEL_ANDA</h1>
```

Yang diubah: teks di dalam tag `<h1>` **DAN** nilai `home.hero.title` di `assets/js/translations.js` (versi ID dan EN). Jangan hapus atribut `data-i18n` atau `class`.  
Pemeriksaan: pastikan hanya ada tepat **1** tag `<h1>` di halaman ini dan teks sesuai saat berpindah bahasa ID/EN.

#### I. Gambar Hero & Alt Text — `index.html`
- **File aktual**: `index.html`
- **Cari dengan Ctrl+F**: `01-hero-lobby.jpg`

KODE SAAT INI:
```html
        <img src="./assets/images/01-hero-lobby.jpg" alt="Interior lobi utama Avara Boutique dengan dinding terakota, resepsionis batu travertine, sofa zaitun gelap, dan koridor lengkung kayu menuju taman dalam" data-i18n-alt="home.ch1.alt" width="1376" height="768" fetchpriority="high" />
```

KODE PENGGANTI:
```html
        <img src="./assets/images/01-hero-lobby.jpg" alt="GANTI_DESKRIPSI_FOTO_LOBI_ASLI_HOTEL" data-i18n-alt="home.ch1.alt" width="1376" height="768" fetchpriority="high" />
```

Yang diubah: hanya nilai `alt` (serta `home.ch1.alt` di `assets/js/translations.js`). Pertahankan `src`, `width`, `height`, dan `fetchpriority="high"`.  
Pemeriksaan: matikan sementara tampilan gambar atau inspeksi elemen di DevTools untuk memastikan atribut `alt` akurat.

#### J. Structured Data / JSON-LD (`Hotel`) — `index.html`
- **File aktual**: `index.html`
- **Cari dengan Ctrl+F**: `application/ld+json`

KODE SAAT INI:
```html
  <script type="application/ld+json">
  {
    "@context": "https://schema.org",
    "@type": "Hotel",
    "name": "Avara Boutique",
    "description": "Hotel butik berarsitektur terakota, pasir hangat, dan zaitun gelap dengan 28 kamar & suite tenang di Jakarta Selatan (data demo).",
    "url": "https://www.avaraboutique.example/index.html",
    "image": "https://www.avaraboutique.example/assets/images/01-hero-lobby.jpg",
    "telephone": "+62-812-3456-7890",
    "email": "reservations@avaraboutique.example",
    "checkinTime": "14:00",
    "checkoutTime": "12:00",
    "address": {
      "@type": "PostalAddress",
      "streetAddress": "Jl. Kemang Raya No. 48",
      "addressLocality": "Jakarta Selatan",
      "addressRegion": "DKI Jakarta",
      "postalCode": "12730",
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
    "name": "GANTI_NAMA_HOTEL",
    "description": "GANTI_DESKRIPSI_RESMI_HOTEL",
    "url": "https://GANTI_DENGAN_DOMAIN_FINAL/",
    "image": "https://GANTI_DENGAN_DOMAIN_FINAL/assets/images/01-hero-lobby.jpg",
    "telephone": "+62-GANTI_NOMOR_TELEPON",
    "email": "GANTI_EMAIL_RESMI",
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

Yang diubah: seluruh field nama, deskripsi, URL, telepon, email, jam check-in/out, dan alamat. **Jangan menambahkan rating, ulasan, atau harga fiktif.**  
Pemeriksaan: uji URL final atau salin blok JSON-LD ke alat Google Rich Results Test.

---

### 4.2 Halaman 02 — Tentang Hotel (`pages/tentang.html`)

#### A. Title Tag & Meta Description — `pages/tentang.html`
- **File aktual**: `pages/tentang.html`
- **Cari dengan Ctrl+F**: `<title>` dan `name="description"`

KODE SAAT INI:
```html
  <title>Tentang Hotel — Avara Boutique | Cerita, Filosofi &amp; Lokasi</title>
  <meta name="description" content="Pelajari kisah arsitektur, nilai keramahtamahan, visi, misi, dan lokasi strategis Avara Boutique di Kemang Raya, Jakarta Selatan." />
```

KODE PENGGANTI:
```html
  <title>Tentang Kami — GANTI_NAMA_HOTEL | Profil &amp; Lokasi</title>
  <meta name="description" content="GANTI_DESKRIPSI_PROFIL_VISI_MISI_DAN_LOKASI_HOTEL" />
```

Catatan: perbarui juga `meta.about.title` dan `meta.about.desc` di `assets/js/translations.js`.

#### B. Canonical, Open Graph & Twitter Card — `pages/tentang.html`
- **File aktual**: `pages/tentang.html`
- **Cari dengan Ctrl+F**: `rel="canonical"`

KODE SAAT INI:
```html
  <link rel="canonical" href="https://www.avaraboutique.example/pages/tentang.html" />
  <meta property="og:type" content="website" />
  <meta property="og:locale" content="id_ID" />
  <meta property="og:locale:alternate" content="en_US" />
  <meta property="og:site_name" content="Avara Boutique" />
  <meta property="og:title" content="Tentang Hotel — Avara Boutique | Cerita, Filosofi &amp; Lokasi" />
  <meta property="og:description" content="Pelajari kisah arsitektur, nilai keramahtamahan, visi, misi, dan lokasi strategis Avara Boutique di Kemang Raya, Jakarta Selatan." />
  <meta property="og:url" content="https://www.avaraboutique.example/pages/tentang.html" />
  <meta property="og:image" content="https://www.avaraboutique.example/assets/images/07-courtyard-arches.jpg" />
  <meta name="twitter:card" content="summary_large_image" />
  <meta name="twitter:title" content="Tentang Hotel — Avara Boutique" />
  <meta name="twitter:description" content="Kisah properti, visi, misi, nilai layanan, dan lokasi demo Avara Boutique di Kemang Raya." />
  <meta name="twitter:image" content="https://www.avaraboutique.example/assets/images/07-courtyard-arches.jpg" />
```

KODE PENGGANTI:
```html
  <link rel="canonical" href="https://GANTI_DENGAN_DOMAIN_FINAL/pages/tentang.html" />
  <meta property="og:type" content="website" />
  <meta property="og:locale" content="id_ID" />
  <meta property="og:locale:alternate" content="en_US" />
  <meta property="og:site_name" content="GANTI_NAMA_HOTEL" />
  <meta property="og:title" content="Tentang Kami — GANTI_NAMA_HOTEL | Profil &amp; Lokasi" />
  <meta property="og:description" content="GANTI_DESKRIPSI_PROFIL_DAN_LOKASI_HOTEL" />
  <meta property="og:url" content="https://GANTI_DENGAN_DOMAIN_FINAL/pages/tentang.html" />
  <meta property="og:image" content="https://GANTI_DENGAN_DOMAIN_FINAL/assets/images/07-courtyard-arches.jpg" />
  <meta name="twitter:card" content="summary_large_image" />
  <meta name="twitter:title" content="Tentang Kami — GANTI_NAMA_HOTEL" />
  <meta name="twitter:description" content="GANTI_DESKRIPSI_RINGKAS_HALAMAN_TENTANG" />
  <meta name="twitter:image" content="https://GANTI_DENGAN_DOMAIN_FINAL/assets/images/07-courtyard-arches.jpg" />
```

#### C. Heading Utama (`<h1>`) & Embed Google Maps — `pages/tentang.html`
- **File aktual**: `pages/tentang.html`
- **Cari dengan Ctrl+F**: `about.hero.title` dan `maps.google.com/maps`

KODE SAAT INI (`<h1>`):
```html
            <h1 class="display-xl mt-1" style="color:var(--ink-on-dark);" data-i18n="about.hero.title">Keramahtamahan yang dirasakan, bukan dipamerkan.</h1>
```

KODE PENGGANTI (`<h1>`):
```html
            <h1 class="display-xl mt-1" style="color:var(--ink-on-dark);" data-i18n="about.hero.title">GANTI_JUDUL_UTAMA_HALAMAN_TENTANG</h1>
```

KODE SAAT INI (`<iframe>` peta):
```html
            <iframe
              title="Peta lokasi demo Avara Boutique di Kemang Raya, Jakarta Selatan"
              src="https://maps.google.com/maps?q=Jl.%20Kemang%20Raya%20No.%2048,%20Jakarta%20Selatan&amp;t=&amp;z=15&amp;ie=UTF8&amp;iwloc=&amp;output=embed"
              loading="lazy"
              referrerpolicy="no-referrer-when-downgrade"
              allowfullscreen>
            </iframe>
```

KODE PENGGANTI:
```html
            <iframe
              title="Peta lokasi GANTI_NAMA_HOTEL"
              src="GANTI_URL_EMBED_GOOGLE_MAPS_RESMI"
              loading="lazy"
              referrerpolicy="no-referrer-when-downgrade"
              allowfullscreen>
            </iframe>
```

- **Structured Data / JSON-LD**: **TIDAK DIGUNAKAN** pada `pages/tentang.html` (schema utama `Hotel` berada di `index.html`).

---

### 4.3 Halaman 03 — Tipe Kamar (`pages/tipe-kamar.html`)

#### A. Title Tag & Meta Description — `pages/tipe-kamar.html`
- **Cari dengan Ctrl+F**: `<title>`

KODE SAAT INI:
```html
  <title>Tipe Kamar — Avara Boutique | Koleksi Kamar &amp; Suite</title>
  <meta name="description" content="Jelajahi empat kategori akomodasi Avara Boutique: Deluxe Heritage, Avara Signature Suite, Courtyard Arch Suite, dan Stone Bath Studio." />
```

KODE PENGGANTI:
```html
  <title>Tipe Kamar — GANTI_NAMA_HOTEL | Koleksi Kamar &amp; Suite</title>
  <meta name="description" content="GANTI_DESKRIPSI_DAFTAR_KATEGORI_KAMAR_HOTEL" />
```

#### B. Canonical, Open Graph & Twitter Card — `pages/tipe-kamar.html`
- **Cari dengan Ctrl+F**: `rel="canonical"`

KODE SAAT INI:
```html
  <link rel="canonical" href="https://www.avaraboutique.example/pages/tipe-kamar.html" />
  <meta property="og:type" content="website" />
  <meta property="og:locale" content="id_ID" />
  <meta property="og:locale:alternate" content="en_US" />
  <meta property="og:site_name" content="Avara Boutique" />
  <meta property="og:title" content="Tipe Kamar — Avara Boutique | Koleksi Kamar &amp; Suite" />
  <meta property="og:description" content="Jelajahi empat kategori akomodasi Avara Boutique: Deluxe Heritage, Avara Signature Suite, Courtyard Arch Suite, dan Stone Bath Studio." />
  <meta property="og:url" content="https://www.avaraboutique.example/pages/tipe-kamar.html" />
  <meta property="og:image" content="https://www.avaraboutique.example/assets/images/02-suite-deluxe.jpg" />
  <meta name="twitter:card" content="summary_large_image" />
  <meta name="twitter:title" content="Tipe Kamar — Avara Boutique" />
  <meta name="twitter:description" content="Bandingkan luas kamar, kapasitas tamu, konfigurasi tempat tidur, dan contoh tarif per malam di Avara Boutique." />
  <meta name="twitter:image" content="https://www.avaraboutique.example/assets/images/02-suite-deluxe.jpg" />
```

KODE PENGGANTI:
```html
  <link rel="canonical" href="https://GANTI_DENGAN_DOMAIN_FINAL/pages/tipe-kamar.html" />
  <meta property="og:type" content="website" />
  <meta property="og:locale" content="id_ID" />
  <meta property="og:locale:alternate" content="en_US" />
  <meta property="og:site_name" content="GANTI_NAMA_HOTEL" />
  <meta property="og:title" content="Tipe Kamar — GANTI_NAMA_HOTEL | Koleksi Kamar &amp; Suite" />
  <meta property="og:description" content="GANTI_DESKRIPSI_DAFTAR_KATEGORI_KAMAR_HOTEL" />
  <meta property="og:url" content="https://GANTI_DENGAN_DOMAIN_FINAL/pages/tipe-kamar.html" />
  <meta property="og:image" content="https://GANTI_DENGAN_DOMAIN_FINAL/assets/images/02-suite-deluxe.jpg" />
  <meta name="twitter:card" content="summary_large_image" />
  <meta name="twitter:title" content="Tipe Kamar — GANTI_NAMA_HOTEL" />
  <meta name="twitter:description" content="GANTI_DESKRIPSI_RINGKAS_HALAMAN_KAMAR" />
  <meta name="twitter:image" content="https://GANTI_DENGAN_DOMAIN_FINAL/assets/images/02-suite-deluxe.jpg" />
```

#### C. Heading Utama (`<h1>`) & Sumber Alt Text Kamar (via JavaScript)
- **Cari dengan Ctrl+F di `pages/tipe-kamar.html`**: `rooms.hero.title`

KODE SAAT INI:
```html
            <h1 class="display-xl mt-1" style="color:var(--ink-on-dark);" data-i18n="rooms.hero.title">Koleksi kamar yang dirancang mengikuti cahaya.</h1>
```

KODE PENGGANTI:
```html
            <h1 class="display-xl mt-1" style="color:var(--ink-on-dark);" data-i18n="rooms.hero.title">GANTI_JUDUL_HALAMAN_TIPE_KAMAR</h1>
```

Catatan penting: daftar kartu kamar dan atribut `alt` pada halaman `pages/tipe-kamar.html` maupun `pages/detail-kamar.html` dirender dari `window.AVARA_ROOMS` di **`assets/js/translations.js`**, bukan ditulis statis di HTML. Cari `"alt":` di `assets/js/translations.js` untuk mengganti teks alternatif foto kamar ID dan EN.

- **Structured Data / JSON-LD**: **TIDAK DIGUNAKAN** pada `pages/tipe-kamar.html`.

---

### 4.4 Halaman 04 — Detail Kamar (`pages/detail-kamar.html`)

#### A. Title Tag & Meta Description — `pages/detail-kamar.html`
- **Cari dengan Ctrl+F**: `<title>`

KODE SAAT INI:
```html
  <title>Detail Kamar — Avara Boutique | Spesifikasi, Harga &amp; Reservasi</title>
  <meta name="description" content="Lihat foto, kapasitas, luas kamar, fasilitas lengkap, kebijakan menginap, serta formulir pertanyaan reservasi Avara Boutique." />
```

KODE PENGGANTI:
```html
  <title>Detail Kamar — GANTI_NAMA_HOTEL | Spesifikasi &amp; Reservasi</title>
  <meta name="description" content="GANTI_DESKRIPSI_DETAIL_KAMAR_FASILITAS_DAN_KEBIJAKAN" />
```

#### B. Canonical, Open Graph & Twitter Card — `pages/detail-kamar.html`
- **Cari dengan Ctrl+F**: `rel="canonical"`

KODE SAAT INI:
```html
  <link rel="canonical" href="https://www.avaraboutique.example/pages/detail-kamar.html" />
  <meta property="og:type" content="website" />
  <meta property="og:locale" content="id_ID" />
  <meta property="og:locale:alternate" content="en_US" />
  <meta property="og:site_name" content="Avara Boutique" />
  <meta property="og:title" content="Detail Kamar — Avara Boutique | Spesifikasi, Harga &amp; Reservasi" />
  <meta property="og:description" content="Lihat foto, kapasitas, luas kamar, fasilitas lengkap, kebijakan menginap, serta formulir pertanyaan reservasi Avara Boutique." />
  <meta property="og:url" content="https://www.avaraboutique.example/pages/detail-kamar.html" />
  <meta property="og:image" content="https://www.avaraboutique.example/assets/images/03-suite-signature.jpg" />
  <meta name="twitter:card" content="summary_large_image" />
  <meta name="twitter:title" content="Detail Kamar — Avara Boutique" />
  <meta name="twitter:description" content="Rincian fasilitas kamar, konfigurasi tempat tidur, kebijakan menginap, dan formulir pertanyaan reservasi demo." />
  <meta name="twitter:image" content="https://www.avaraboutique.example/assets/images/03-suite-signature.jpg" />
```

KODE PENGGANTI:
```html
  <link rel="canonical" href="https://GANTI_DENGAN_DOMAIN_FINAL/pages/detail-kamar.html" />
  <meta property="og:type" content="website" />
  <meta property="og:locale" content="id_ID" />
  <meta property="og:locale:alternate" content="en_US" />
  <meta property="og:site_name" content="GANTI_NAMA_HOTEL" />
  <meta property="og:title" content="Detail Kamar — GANTI_NAMA_HOTEL | Spesifikasi &amp; Reservasi" />
  <meta property="og:description" content="GANTI_DESKRIPSI_DETAIL_KAMAR_FASILITAS_DAN_KEBIJAKAN" />
  <meta property="og:url" content="https://GANTI_DENGAN_DOMAIN_FINAL/pages/detail-kamar.html" />
  <meta property="og:image" content="https://GANTI_DENGAN_DOMAIN_FINAL/assets/images/03-suite-signature.jpg" />
  <meta name="twitter:card" content="summary_large_image" />
  <meta name="twitter:title" content="Detail Kamar — GANTI_NAMA_HOTEL" />
  <meta name="twitter:description" content="GANTI_DESKRIPSI_RINGKAS_DETAIL_KAMAR" />
  <meta name="twitter:image" content="https://GANTI_DENGAN_DOMAIN_FINAL/assets/images/03-suite-signature.jpg" />
```

#### C. Heading Utama (`<h1>`) — `pages/detail-kamar.html`
- **Cari dengan Ctrl+F**: `detail.hero.title`

KODE SAAT INI:
```html
            <h1 class="display-xl mt-1" data-i18n="detail.hero.title">Pelajari ruang, fasilitas, dan kebijakan menginap.</h1>
```

KODE PENGGANTI:
```html
            <h1 class="display-xl mt-1" data-i18n="detail.hero.title">GANTI_JUDUL_HALAMAN_DETAIL_KAMAR</h1>
```

- **Structured Data / JSON-LD**: **TIDAK DIGUNAKAN** pada `pages/detail-kamar.html`.

---

### 4.5 Halaman 05 — Fasilitas Hotel (`pages/fasilitas.html`)

#### A. Title Tag & Meta Description — `pages/fasilitas.html`
- **Cari dengan Ctrl+F**: `<title>`

KODE SAAT INI:
```html
  <title>Fasilitas Hotel — Avara Boutique | Kolam Renang, Spa &amp; Lounge</title>
  <meta name="description" content="Nikmati kolam renang halaman dalam, ruang perawatan botani, ruang baca &amp; kebugaran privat, ruang rapat kecil, serta parkir valet di Avara Boutique." />
```

KODE PENGGANTI:
```html
  <title>Fasilitas Hotel — GANTI_NAMA_HOTEL | Kolam, Spa &amp; Layanan</title>
  <meta name="description" content="GANTI_DESKRIPSI_FASILITAS_AKTUAL_HOTEL" />
```

#### B. Canonical, Open Graph & Twitter Card — `pages/fasilitas.html`
- **Cari dengan Ctrl+F**: `rel="canonical"`

KODE SAAT INI:
```html
  <link rel="canonical" href="https://www.avaraboutique.example/pages/fasilitas.html" />
  <meta property="og:type" content="website" />
  <meta property="og:locale" content="id_ID" />
  <meta property="og:locale:alternate" content="en_US" />
  <meta property="og:site_name" content="Avara Boutique" />
  <meta property="og:title" content="Fasilitas Hotel — Avara Boutique | Kolam Renang, Spa &amp; Lounge" />
  <meta property="og:description" content="Nikmati kolam renang halaman dalam, ruang perawatan botani, ruang baca &amp; kebugaran privat, ruang rapat kecil, serta parkir valet di Avara Boutique." />
  <meta property="og:url" content="https://www.avaraboutique.example/pages/fasilitas.html" />
  <meta property="og:image" content="https://www.avaraboutique.example/assets/images/05-courtyard-pool.jpg" />
  <meta name="twitter:card" content="summary_large_image" />
  <meta name="twitter:title" content="Fasilitas Hotel — Avara Boutique" />
  <meta name="twitter:description" content="Kolam renang courtyard 18 meter, spa botani privat, gym tenang, ruang rapat, serta layanan valet 24 jam." />
  <meta name="twitter:image" content="https://www.avaraboutique.example/assets/images/05-courtyard-pool.jpg" />
```

KODE PENGGANTI:
```html
  <link rel="canonical" href="https://GANTI_DENGAN_DOMAIN_FINAL/pages/fasilitas.html" />
  <meta property="og:type" content="website" />
  <meta property="og:locale" content="id_ID" />
  <meta property="og:locale:alternate" content="en_US" />
  <meta property="og:site_name" content="GANTI_NAMA_HOTEL" />
  <meta property="og:title" content="Fasilitas Hotel — GANTI_NAMA_HOTEL | Kolam, Spa &amp; Layanan" />
  <meta property="og:description" content="GANTI_DESKRIPSI_FASILITAS_AKTUAL_HOTEL" />
  <meta property="og:url" content="https://GANTI_DENGAN_DOMAIN_FINAL/pages/fasilitas.html" />
  <meta property="og:image" content="https://GANTI_DENGAN_DOMAIN_FINAL/assets/images/05-courtyard-pool.jpg" />
  <meta name="twitter:card" content="summary_large_image" />
  <meta name="twitter:title" content="Fasilitas Hotel — GANTI_NAMA_HOTEL" />
  <meta name="twitter:description" content="GANTI_DESKRIPSI_RINGKAS_FASILITAS_HOTEL" />
  <meta name="twitter:image" content="https://GANTI_DENGAN_DOMAIN_FINAL/assets/images/05-courtyard-pool.jpg" />
```

#### C. Heading Utama (`<h1>`) & Alt Foto Kolam — `pages/fasilitas.html`
- **Cari dengan Ctrl+F**: `fac.hero.title` dan `05-courtyard-pool.jpg`

KODE SAAT INI:
```html
            <h1 class="display-xl mt-1" style="color:var(--ink-on-dark);" data-i18n="fac.hero.title">Ruang untuk berenang, memulihkan tenaga, dan berhenti sejenak.</h1>
```

KODE PENGGANTI:
```html
            <h1 class="display-xl mt-1" style="color:var(--ink-on-dark);" data-i18n="fac.hero.title">GANTI_JUDUL_HALAMAN_FASILITAS</h1>
```

KODE SAAT INI (`<img>` kolam):
```html
            <img src="../assets/images/05-courtyard-pool.jpg" alt="Kolam renang courtyard Avara Boutique dengan pantulan lengkungan terakota dan lentera menyala di waktu senja" data-i18n-alt="fac.pool.alt" loading="lazy" width="1376" height="768" />
```

KODE PENGGANTI:
```html
            <img src="../assets/images/05-courtyard-pool.jpg" alt="GANTI_DESKRIPSI_FOTO_KOLAM_RENANG_HOTEL" data-i18n-alt="fac.pool.alt" loading="lazy" width="1376" height="768" />
```

- **Structured Data / JSON-LD**: **TIDAK DIGUNAKAN** pada `pages/fasilitas.html`.

---

### 4.6 Halaman 06 — Restoran & Dining (`pages/restoran-dining.html`)

#### A. Title Tag & Meta Description — `pages/restoran-dining.html`
- **Cari dengan Ctrl+F**: `<title>`

KODE SAAT INI:
```html
  <title>Restoran &amp; Dining — Avara Boutique | Senja Dining &amp; Layanan Kamar</title>
  <meta name="description" content="Cicipi sajian musiman Nusantara kontemporer di Senja Dining, lengkap dengan menu ringkas, jam layanan, dan fasilitas makan di kamar." />
```

KODE PENGGANTI:
```html
  <title>Restoran &amp; Dining — GANTI_NAMA_RESTORAN | GANTI_NAMA_HOTEL</title>
  <meta name="description" content="GANTI_DESKRIPSI_RESTORAN_JAM_LAYANAN_DAN_MENU" />
```

#### B. Canonical, Open Graph & Twitter Card — `pages/restoran-dining.html`
- **Cari dengan Ctrl+F**: `rel="canonical"`

KODE SAAT INI:
```html
  <link rel="canonical" href="https://www.avaraboutique.example/pages/restoran-dining.html" />
  <meta property="og:type" content="website" />
  <meta property="og:locale" content="id_ID" />
  <meta property="og:locale:alternate" content="en_US" />
  <meta property="og:site_name" content="Avara Boutique" />
  <meta property="og:title" content="Restoran &amp; Dining — Avara Boutique | Senja Dining &amp; Layanan Kamar" />
  <meta property="og:description" content="Cicipi sajian musiman Nusantara kontemporer di Senja Dining, lengkap dengan menu ringkas, jam layanan, dan fasilitas makan di kamar." />
  <meta property="og:url" content="https://www.avaraboutique.example/pages/restoran-dining.html" />
  <meta property="og:image" content="https://www.avaraboutique.example/assets/images/06-restaurant-dining.jpg" />
  <meta name="twitter:card" content="summary_large_image" />
  <meta name="twitter:title" content="Restoran &amp; Dining — Senja Dining at Avara Boutique" />
  <meta name="twitter:description" content="Menu harian musiman, jadwal sarapan–makan malam, serta layanan makan di kamar Avara Boutique." />
  <meta name="twitter:image" content="https://www.avaraboutique.example/assets/images/06-restaurant-dining.jpg" />
```

KODE PENGGANTI:
```html
  <link rel="canonical" href="https://GANTI_DENGAN_DOMAIN_FINAL/pages/restoran-dining.html" />
  <meta property="og:type" content="website" />
  <meta property="og:locale" content="id_ID" />
  <meta property="og:locale:alternate" content="en_US" />
  <meta property="og:site_name" content="GANTI_NAMA_HOTEL" />
  <meta property="og:title" content="Restoran &amp; Dining — GANTI_NAMA_RESTORAN | GANTI_NAMA_HOTEL" />
  <meta property="og:description" content="GANTI_DESKRIPSI_RESTORAN_JAM_LAYANAN_DAN_MENU" />
  <meta property="og:url" content="https://GANTI_DENGAN_DOMAIN_FINAL/pages/restoran-dining.html" />
  <meta property="og:image" content="https://GANTI_DENGAN_DOMAIN_FINAL/assets/images/06-restaurant-dining.jpg" />
  <meta name="twitter:card" content="summary_large_image" />
  <meta name="twitter:title" content="Restoran &amp; Dining — GANTI_NAMA_RESTORAN" />
  <meta name="twitter:description" content="GANTI_DESKRIPSI_RINGKAS_RESTORAN" />
  <meta name="twitter:image" content="https://GANTI_DENGAN_DOMAIN_FINAL/assets/images/06-restaurant-dining.jpg" />
```

#### C. Structured Data / JSON-LD (`Restaurant`) — `pages/restoran-dining.html`
- **File aktual**: `pages/restoran-dining.html`
- **Cari dengan Ctrl+F**: `application/ld+json`

KODE SAAT INI:
```html
  <script type="application/ld+json">
  {
    "@context": "https://schema.org",
    "@type": "Restaurant",
    "name": "Senja Dining — Avara Boutique",
    "servesCuisine": "Contemporary Indonesian",
    "url": "https://www.avaraboutique.example/pages/restoran-dining.html",
    "image": "https://www.avaraboutique.example/assets/images/06-restaurant-dining.jpg",
    "telephone": "+62-812-3456-7890",
    "openingHours": "Mo-Su 06:30-22:30",
    "address": {
      "@type": "PostalAddress",
      "streetAddress": "Jl. Kemang Raya No. 48",
      "addressLocality": "Jakarta Selatan",
      "addressRegion": "DKI Jakarta",
      "postalCode": "12730",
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
    "@type": "Restaurant",
    "name": "GANTI_NAMA_RESTORAN — GANTI_NAMA_HOTEL",
    "servesCuisine": "GANTI_JENIS_MASAKAN",
    "url": "https://GANTI_DENGAN_DOMAIN_FINAL/pages/restoran-dining.html",
    "image": "https://GANTI_DENGAN_DOMAIN_FINAL/assets/images/06-restaurant-dining.jpg",
    "telephone": "+62-GANTI_NOMOR_TELEPON",
    "openingHours": "Mo-Su 06:30-22:30",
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

#### D. Heading Utama (`<h1>`) — `pages/restoran-dining.html`
- **Cari dengan Ctrl+F**: `dining.hero.title`

KODE SAAT INI:
```html
            <h1 class="display-xl mt-1" style="color:var(--ink-on-dark);" data-i18n="dining.hero.title">Senja Dining — meja hangat dengan rasa Nusantara.</h1>
```

KODE PENGGANTI:
```html
            <h1 class="display-xl mt-1" style="color:var(--ink-on-dark);" data-i18n="dining.hero.title">GANTI_JUDUL_RESTORAN_HOTEL</h1>
```

---

## 5. Penggantian Technical SEO (`sitemap.xml` & `robots.txt`)

- **`sitemap.xml`**: Ganti semua kemunculan `https://www.avaraboutique.example` dengan domain final HTTPS (dan perbarui `<lastmod>`).
- **`robots.txt`**: Ganti `Sitemap: https://www.avaraboutique.example/sitemap.xml` menjadi URL domain final HTTPS.
- **Google Search Console**: Belum terhubung (membutuhkan akun & akses DNS/hosting pemilik). Setelah domain live, verifikasi properti lalu kirim URL `/sitemap.xml`. Website ini tidak menjanjikan peringkat Google tertentu.
