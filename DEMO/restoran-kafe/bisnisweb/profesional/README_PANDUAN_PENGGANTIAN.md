# README PANDUAN PENGGANTIAN — Lauk Loka (D062)

Panduan praktis berbahasa Indonesia untuk mengganti website demo **Lauk Loka** (paket **Business Web Professional — 10 halaman HTML, 6 file foto unik dalam batas konservatif 14 foto**) menjadi website pelanggan sebenarnya.

**Keterangan Status:**
- `WAJIB DIGANTI` — data demo/placeholder yang harus diganti sebelum publikasi.
- `OPSIONAL` — dapat diubah jika pelanggan memiliki aset/preferensi khusus.
- `SUDAH DIKONFIGURASI` — sudah berfungsi di sisi frontend dan tidak perlu dibuat ulang.
- `BUTUH PIHAK KETIGA` — memerlukan akun, server, atau layanan eksternal.
- `TIDAK DIGUNAKAN` — tidak diterapkan pada website statis ini.

---

## 1. Identitas dan Branding

| Item / Bagian | Status | Data yang Harus Disiapkan | Lokasi File Aktual | Cara Mengganti | Cara Memeriksa |
|---|---|---|---|---|---|
| Nama brand & hak cipta footer | `WAJIB DIGANTI` | Nama brand resmi pelanggan & tahun | 10 file HTML (`index.html`, `pages/*.html`) + `assets/js/translations.js` (`footer.rights`) | Cari `Lauk Loka` dengan `Ctrl+F` di seluruh file lalu ganti sesuai brand final | Buka semua halaman, cek header, tab browser, dan footer |
| Logo vektor (header & footer) | `OPSIONAL` | File SVG logo pelanggan | Blok `<svg viewBox="0 0 40 40">` di 10 file HTML | Ganti `<svg>` dengan `<img src="./assets/images/logo.svg" ...>` (atau `../assets/...` di `pages/`) | Pastikan logo tajam di desktop & HP |
| Favicon | `OPSIONAL` | Ikon merek persegi (SVG/PNG) | `favicon.svg` (direferensikan dari 10 file HTML) | Timpa file `favicon.svg` dengan ikon brand baru | Hard refresh browser, lihat ikon pada tab |
| Palet warna & tipografi | `OPSIONAL` | Kode hex warna brand & font pilihan | `assets/css/style.css` (`:root`: `--obsidian`, `--alabaster`, `--brass`, `--brass-ink`, `--font-display`, `--font-body`) | Ubah variabel CSS di baris paling atas `style.css` | Periksa keterbacaan & kontras teks di semua kartu |

---

## 2. Seluruh Konten Website (Bilingual ID & EN)

| Item / Bagian | Status | Data yang Harus Disiapkan | Lokasi File Aktual | Cara Mengganti | Cara Memeriksa |
|---|---|---|---|---|---|
| Seluruh teks antarmuka & paragraf | `WAJIB DIGANTI` | Copy final Bahasa Indonesia & Bahasa Inggris | `assets/js/translations.js` (objek `id` dan `en`) + teks fallback default di 10 file HTML | Ubah nilai string pada kunci yang sesuai di objek `id` dan `en`; samakan teks default di HTML agar SEO & tampilan awal sinkron | Klik `ID` dan `EN` di setiap halaman; pastikan tidak ada teks lama/bahasa tercampur |
| Testimoni pengunjung (contoh) | `WAJIB DIGANTI` | Kutipan asli, nama, peran (dengan izin pelanggan) | `index.html` (`.slider-track`) & `assets/js/translations.js` (`home.testi.*`) | Ganti 3 item ulasan contoh dengan testimoni nyata | Uji tombol panah `←` / `→` pada slider |
| Cerita brand & lini masa (contoh) | `WAJIB DIGANTI` | Sejarah singkat, nilai dapur, tahun berdiri asli | `pages/tentang.html` & `assets/js/translations.js` (`about.*`) | Edit narasi & tahun perjalanan di kedua bahasa | Baca ulang dalam mode ID dan EN |
| FAQ Beranda & Fasilitas | `WAJIB DIGANTI` | Pertanyaan & jawaban kebijakan restoran asli | `index.html`, `pages/fasilitas.html`, `assets/js/translations.js` (`home.faq.*`, `facilities.q*`) | Sesuaikan isi pertanyaan/jawaban | Klik buka/tutup setiap item accordion |

---

## 3. Foto, Ikon, dan Aset Visual

Total file foto saat ini: **6 foto lokal** (`.jpg`) di dalam `assets/images/`. Jumlah ini berada dalam batas konservatif **14 foto** paket. *(Catatan: gambar saat ini berasal dari aset visual demo hasil generasi AI khusus proyek ini; pelanggan wajib menggantinya dengan foto asli restoran atau aset berlisensi komersial yang sah sebelum rilis).*

| File Foto Aktual | Dimensi / Rasio | Dipakai di Halaman | Rekomendasi Penggantian | Status |
|---|---|---|---|---|
| `assets/images/lauk-loka-hero.jpg` | `1376 × 768` (16:9) | `index.html`, `pages/suasana-area.html` | Foto lanskap interior utama restoran (min. 1280px lebar) | `WAJIB DIGANTI` |
| `assets/images/lauk-loka-rendang.jpg` | `1200 × 896` (4:3) | `index.html`, `pages/tentang.html`, `pages/menu-makanan.html`, `pages/detail-menu.html`, `pages/paket-promo.html`, `pages/suasana-area.html` | Foto close-up sajian utama 1 (4:3) | `WAJIB DIGANTI` |
| `assets/images/lauk-loka-sate.jpg` | `1200 × 896` (4:3) | `index.html`, `pages/menu-makanan.html`, `pages/detail-menu.html`, `pages/suasana-area.html`, `pages/catering-acara.html` | Foto close-up sajian utama 2 (4:3) | `WAJIB DIGANTI` |
| `assets/images/lauk-loka-minuman.jpg` | `1200 × 896` (4:3) | `index.html`, `pages/menu-minuman.html`, `pages/paket-promo.html`, `pages/suasana-area.html` | Foto kopi / minuman andalan (4:3) | `WAJIB DIGANTI` |
| `assets/images/lauk-loka-ruang-privat.jpg` | `1376 × 768` (16:9) | `pages/tentang.html`, `pages/suasana-area.html`, `pages/fasilitas.html`, `pages/reservasi.html` | Foto ruang privat / area duduk VIP (16:9) | `WAJIB DIGANTI` |
| `assets/images/lauk-loka-catering.jpg` | `1376 × 768` (16:9) | `index.html`, `pages/menu-makanan.html`, `pages/paket-promo.html`, `pages/suasana-area.html`, `pages/catering-acara.html` | Foto jamuan meja / paket catering (16:9) | `WAJIB DIGANTI` |

- **Cara mengganti paling mudah:** simpan foto baru Anda dengan **nama file yang persis sama** di `assets/images/` agar seluruh path HTML dan Lightbox tetap utuh. Jika mengubah ekstensi ke `.webp`, perbarui seluruh referensi `.jpg` di 10 file HTML.

---

## 4. Informasi Bisnis & Kontak

| Item | Status | Data yang Harus Disiapkan | Lokasi File Aktual | Cara Mengganti | Cara Memeriksa |
|---|---|---|---|---|---|
| Nomor WhatsApp (`wa.me`) | `WAJIB DIGANTI` | Nomor aktif format internasional tanpa `+` (contoh `62812...`) | `assets/js/utils.js` (`DEMO_WA_PHONE`) + fallback `href="https://wa.me/6281234567890"` di 10 file HTML | Ganti konstanta `DEMO_WA_PHONE` dan seluruh tautan fallback | Klik tombol mengambang WhatsApp & tombol kirim di halaman Reservasi/Catering |
| Telepon, email, alamat, jam buka | `WAJIB DIGANTI` | Data operasional resmi | Footer di 10 file HTML, `assets/js/translations.js` (`footer.*`, `reserve.hours.*`), dan JSON-LD `index.html` | Ganti seluruh teks demo (`Jl. Taman Kemang Raya No. 48`, `halo@laukloka.example`, `+62 812-3456-7890`) | Cek konsistensi di semua halaman dan uji klik `tel:` / `mailto:` |
| Peta Google Maps | `WAJIB DIGANTI` | URL embed lokasi Google Maps resmi | `index.html` dan `pages/reservasi.html` (`<iframe class="map-frame">`) | Ganti atribut `src` iframe & tautan `Buka di Google Maps` | Pastikan pin peta berada di titik restoran yang benar |
| Media sosial | `OPSIONAL` | Tautan Instagram, TikTok, Facebook asli | Footer di 10 file HTML (`instagram.com/laukloka.id`, `tiktok.com/@laukloka.id`, `facebook.com`) & `translations.js` | Perbarui `href` dan teks handle | Klik tautan sosial media dari footer |

---

## 5. Data Khusus Kategori: Restoran & Kafe

| Data Khusus | Status | Lokasi File Aktual | Catatan |
|---|---|---|---|
| Daftar 9 menu makanan, harga & alergen | `WAJIB DIGANTI` | `pages/menu-makanan.html` + `assets/js/translations.js` (`menu.i1_*` – `menu.i9_*`) | Verifikasi alergen (kacang, ikan, gluten, telur) sebelum tampil ke publik |
| Harga dasar & tambahan Detail Menu | `WAJIB DIGANTI` | `pages/detail-menu.html` (`data-base-price`, `data-addon-price`) + `translations.js` (`detail.*`) | Pastikan nominal angka sesuai dengan teks label `+Rp ...` |
| Harga dasar minuman & selisih ukuran/suhu | `WAJIB DIGANTI` | `pages/menu-minuman.html` (`data-drink-price`) & `assets/js/utils.js` (`calculateDrinkPrice`) | Selisih default: Besar `+8000`, Dingin `+3000` |
| Paket makan, promo musiman & syarat | `WAJIB DIGANTI` | `pages/paket-promo.html` + `translations.js` (`packages.*`) | Perbarui tanggal berlaku promo sebelum tayang |
| Kapasitas area duduk & fasilitas | `WAJIB DIGANTI` | `pages/suasana-area.html`, `pages/fasilitas.html` + `translations.js` | Verifikasi ketersediaan musholla, parkir, QRIS, akses kursi roda |
| Tarif paket catering & kudapan pembuka | `WAJIB DIGANTI` | `assets/js/main.js` (`getCateringRate`), `assets/js/utils.js` (`calculateCateringEstimate`), `pages/catering-acara.html` | Default: buffet `165000`, family `195000`, box `78000`, canape `+28000` |

---

## 6. Bahasa Indonesia & Inggris

- **Status:** `SUDAH DIKONFIGURASI` (konten contoh perlu diganti sesuai bisnis pelanggan).
- **Lokasi kamus:** `assets/js/translations.js` (`id` sebagai default, `en` sebagai padanan Bahasa Inggris).
- **Mekanisme:** `assets/js/main.js` membaca `localStorage.getItem('lauk_loka_lang')` lalu menerapkan seluruh atribut `data-i18n`, `data-i18n-placeholder`, `data-i18n-aria`, dan metadata halaman aktif.
- **Cara mengubah bahasa default:** ubah nilai fallback `'id'` pada fungsi `normalizeLang` di `assets/js/utils.js` (hanya bila diperlukan).

---

## 7. SEO On-Page — Setiap Halaman

### 7A. Potongan Kode HTML Asli untuk Penggantian SEO

Seluruh potongan **KODE SAAT INI** di bawah disalin langsung dari file HTML aktual di proyek ini.

**Catatan `hreflang` di `index.html`:**
```html
<link rel="alternate" hreflang="id" href="https://laukloka.example/" />
<link rel="alternate" hreflang="x-default" href="https://laukloka.example/" />
```
Ganti `https://laukloka.example/` dengan domain final Anda (catatan: karena versi EN berjalan di sisi klien pada URL yang sama, jangan menambahkan URL `/en/` palsu sebelum halaman statis Bahasa Inggris terpisah benar-benar dibuat).

#### Halaman: Beranda Restoran (`index.html`)

**A. Title Tag**
File: `index.html`
Cari dengan Ctrl+F: `<title>`

KODE SAAT INI:
```html
<title>Lauk Loka — Restoran &amp; Kafe Nusantara Modern</title>
```

KODE PENGGANTI:
```html
<title>GANTI_DENGAN_JUDUL_HALAMAN_HOME — GANTI_DENGAN_NAMA_BRAND</title>
```
Yang diganti: teks di antara `<title>` dan `</title>` (unik untuk halaman ini, hindari menumpuk kata kunci). Catatan: judul juga diperbarui saat bahasa beralih via `assets/js/translations.js` pada kunci `meta.home.title`.
Pemeriksaan: buka halaman di browser, cek judul tab, dan lihat *View Page Source* pastikan hanya ada satu tag `<title>`.

**B. Meta Description**
File: `index.html`
Cari dengan Ctrl+F: `name="description"`

KODE SAAT INI:
```html
<meta name="description" content="Nikmati sajian lauk Nusantara modern, kopi gula aren, ruang privat hangat, dan layanan catering di Lauk Loka. Reservasi meja dengan mudah." />
```

KODE PENGGANTI:
```html
<meta name="description" content="GANTI_DENGAN_DESKRIPSI_UNIK_HALAMAN_HOME_MAKS_155_KARAKTER" />
```
Yang diganti: hanya nilai `content`. Perbarui juga kunci `meta.home.desc` di `assets/js/translations.js`.
Pemeriksaan: buka *View Page Source*, pastikan muncul satu kali dan sesuai isi halaman.

**C. Canonical URL**
File: `index.html`
Cari dengan Ctrl+F: `rel="canonical"`

KODE SAAT INI:
```html
<link rel="canonical" href="https://laukloka.example/" />
```

KODE PENGGANTI:
```html
<link rel="canonical" href="https://GANTI_DENGAN_DOMAIN_FINAL/" />
```
Yang diganti: domain `laukloka.example` menjadi domain produksi final Anda dengan HTTPS.
Pemeriksaan: pastikan URL canonical dapat dibuka dan mengarah ke halaman ini sendiri.

**D. Meta Robots**
File: `index.html`
Cari dengan Ctrl+F: `name="robots"`

KODE SAAT INI:
```html
<meta name="robots" content="index, follow" />
```

KODE PENGGANTI (tetap izinkan indeks untuk halaman produksi):
```html
<meta name="robots" content="index, follow" />
```
Yang diganti: jangan ubah menjadi `noindex` pada halaman produksi kecuali memang ingin menyembunyikan halaman tersebut dari mesin pencari.
Pemeriksaan: pastikan tidak ada kata `noindex` atau `nofollow` pada halaman publik.

**E. Open Graph**
File: `index.html`
Cari dengan Ctrl+F: `property="og:title"`

KODE SAAT INI:
```html
<meta property="og:type" content="website" />
<meta property="og:site_name" content="Lauk Loka" />
<meta property="og:title" content="Lauk Loka — Restoran &amp; Kafe Nusantara Modern" />
<meta property="og:description" content="Nikmati sajian lauk Nusantara modern, kopi gula aren, ruang privat hangat, dan layanan catering di Lauk Loka. Reservasi meja dengan mudah." />
<meta property="og:url" content="https://laukloka.example/" />
<meta property="og:image" content="https://laukloka.example/assets/images/lauk-loka-hero.jpg" />
<meta property="og:locale" content="id_ID" />
```

KODE PENGGANTI:
```html
<meta property="og:type" content="website" />
<meta property="og:site_name" content="GANTI_DENGAN_NAMA_BRAND" />
<meta property="og:title" content="GANTI_DENGAN_JUDUL_HALAMAN_HOME — GANTI_DENGAN_NAMA_BRAND" />
<meta property="og:description" content="GANTI_DENGAN_DESKRIPSI_UNIK_HALAMAN_HOME" />
<meta property="og:url" content="https://GANTI_DENGAN_DOMAIN_FINAL/" />
<meta property="og:image" content="https://GANTI_DENGAN_DOMAIN_FINAL/assets/images/lauk-loka-hero.jpg" />
<meta property="og:locale" content="id_ID" />
```
Yang diganti: nilai `content` pada setiap tag `og:*` (terutama domain dan nama brand). Gambar `og:image` wajib URL publik HTTPS.
Pemeriksaan: uji URL publik dengan pratinjau tautan WhatsApp / Facebook Sharing Debugger.

**F. Twitter/X Card**
File: `index.html`
Cari dengan Ctrl+F: `name="twitter:card"`

KODE SAAT INI:
```html
<meta name="twitter:card" content="summary_large_image" />
<meta name="twitter:title" content="Lauk Loka — Restoran &amp; Kafe Nusantara Modern" />
<meta name="twitter:description" content="Nikmati sajian lauk Nusantara modern, kopi gula aren, ruang privat hangat, dan layanan catering di Lauk Loka." />
<meta name="twitter:image" content="https://laukloka.example/assets/images/lauk-loka-hero.jpg" />
```

KODE PENGGANTI:
```html
<meta name="twitter:card" content="summary_large_image" />
<meta name="twitter:title" content="GANTI_DENGAN_JUDUL_HALAMAN_HOME — GANTI_DENGAN_NAMA_BRAND" />
<meta name="twitter:description" content="GANTI_DENGAN_DESKRIPSI_UNIK_HALAMAN_HOME" />
<meta name="twitter:image" content="https://GANTI_DENGAN_DOMAIN_FINAL/assets/images/lauk-loka-hero.jpg" />
```
Yang diganti: nilai `content` pada `twitter:title`, `twitter:description`, dan `twitter:image`. Pertahankan `summary_large_image`.
Pemeriksaan: pastikan URL gambar `twitter:image` dapat diakses di browser tanpa error 404.

**G. Heading Utama (H1)**
File: `index.html`
Cari dengan Ctrl+F: `<h1`

KODE SAAT INI:
```html
<h1 data-i18n="home.hero.title">Lauk Rumahan Naik Kelas, Diseduh Bersama Kopi Rempah</h1>
```

KODE PENGGANTI:
```html
<h1 data-i18n="home.hero.title">GANTI_DENGAN_HEADING_UTAMA_HALAMAN_HOME</h1>
```
Yang diganti: hanya teks di dalam tag `<h1>` (dan sinkronkan kunci `data-i18n` yang sama di `assets/js/translations.js` untuk ID & EN). Pertahankan satu `<h1>` per halaman.
Pemeriksaan: pastikan halaman hanya memiliki 1 elemen `<h1>` dan urutan heading `h1` → `h2` → `h3` logis.

**H. Gambar & Alt Text (Contoh Pertama di Halaman)**
File: `index.html`
Cari dengan Ctrl+F: `<img src="`

KODE SAAT INI:
```html
<img src="./assets/images/lauk-loka-hero.jpg" width="1376" height="768" alt="Suasana ruang makan utama Lauk Loka berdinding hangat dengan lampu gantung kuningan dan sajian Nusantara" loading="eager" decoding="async" />
```

KODE PENGGANTI:
```html
<img src="./assets/images/lauk-loka-hero.jpg" width="1376" height="768" alt="GANTI_DENGAN_DESKRIPSI_AKURAT_FOTO" loading="eager" decoding="async" />
```
Yang diganti: hanya nilai `alt` (dan `src` bila Anda mengganti nama file gambar). Pertahankan `width`, `height`, `loading`, dan `decoding`.
Pemeriksaan: pastikan gambar tampil normal dan teks `alt` menggambarkan isi foto secara akurat.

**I. Structured Data / JSON-LD (`Restaurant`)**
File: `index.html`
Cari dengan Ctrl+F: `application/ld+json`

KODE SAAT INI:
```html
<script type="application/ld+json">
      {
        "@context": "https://schema.org",
        "@type": "Restaurant",
        "name": "Lauk Loka",
        "servesCuisine": "Indonesian",
        "url": "https://laukloka.example/",
        "image": "https://laukloka.example/assets/images/lauk-loka-hero.jpg",
        "telephone": "+62-812-3456-7890",
        "email": "halo@laukloka.example",
        "priceRange": "$$",
        "address": {
          "@type": "PostalAddress",
          "streetAddress": "Jl. Taman Kemang Raya No. 48",
          "addressLocality": "Jakarta Selatan",
          "postalCode": "12730",
          "addressCountry": "ID"
        },
        "openingHoursSpecification": [
          {
            "@type": "OpeningHoursSpecification",
            "dayOfWeek": ["Sunday", "Monday", "Tuesday", "Wednesday", "Thursday"],
            "opens": "10:00",
            "closes": "22:30"
          },
          {
            "@type": "OpeningHoursSpecification",
            "dayOfWeek": ["Friday", "Saturday"],
            "opens": "10:00",
            "closes": "23:30"
          }
        ]
      }
    </script>
```

KODE PENGGANTI:
```html
<script type="application/ld+json">
  {
    "@context": "https://schema.org",
    "@type": "Restaurant",
    "name": "GANTI_DENGAN_NAMA_BRAND",
    "servesCuisine": "GANTI_DENGAN_JENIS_MASAKAN",
    "url": "https://GANTI_DENGAN_DOMAIN_FINAL/",
    "image": "https://GANTI_DENGAN_DOMAIN_FINAL/assets/images/lauk-loka-hero.jpg",
    "telephone": "GANTI_DENGAN_TELEPON_INTERNASIONAL",
    "email": "GANTI_DENGAN_EMAIL_BISNIS",
    "priceRange": "$$",
    "address": {
      "@type": "PostalAddress",
      "streetAddress": "GANTI_DENGAN_ALAMAT_JALAN",
      "addressLocality": "GANTI_DENGAN_KOTA",
      "postalCode": "GANTI_DENGAN_KODE_POS",
      "addressCountry": "ID"
    },
    "openingHoursSpecification": [
      {
        "@type": "OpeningHoursSpecification",
        "dayOfWeek": ["Sunday", "Monday", "Tuesday", "Wednesday", "Thursday"],
        "opens": "10:00",
        "closes": "22:30"
      },
      {
        "@type": "OpeningHoursSpecification",
        "dayOfWeek": ["Friday", "Saturday"],
        "opens": "10:00",
        "closes": "23:30"
      }
    ]
  }
</script>
```
Yang diganti: seluruh nilai nama, URL, telepon, email, alamat, dan jam buka agar persis sama dengan informasi nyata di halaman. Jangan menambahkan rating/review fiktif.
Pemeriksaan: tempelkan kode HTML ke *Google Rich Results Test* atau *Schema.org Validator* setelah rilis.

**J. Favicon**
File: `index.html`
Cari dengan Ctrl+F: `rel="icon"`

KODE SAAT INI:
```html
<link rel="icon" type="image/svg+xml" href="./favicon.svg" />
```

KODE PENGGANTI (bila mengganti nama/format favicon):
```html
<link rel="icon" type="image/svg+xml" href="./favicon.svg" />
```
Yang diganti: file `favicon.svg` di root folder (atau ubah `href` jika Anda memakai `.png`/`.ico`).
Pemeriksaan: cek ikon kecil di tab browser setelah melakukan hard refresh.

**K. Breadcrumb & Tautan Internal**
File: `index.html` — Beranda tidak memakai breadcrumb. Seluruh tautan menu internal berada di `<nav class="primary-nav">`, `<div class="mobile-drawer">`, dan `<footer>`.
#### Halaman: Tentang Restoran (`pages/tentang.html`)

**A. Title Tag**
File: `pages/tentang.html`
Cari dengan Ctrl+F: `<title>`

KODE SAAT INI:
```html
<title>Tentang Restoran — Lauk Loka</title>
```

KODE PENGGANTI:
```html
<title>GANTI_DENGAN_JUDUL_HALAMAN_ABOUT — GANTI_DENGAN_NAMA_BRAND</title>
```
Yang diganti: teks di antara `<title>` dan `</title>` (unik untuk halaman ini, hindari menumpuk kata kunci). Catatan: judul juga diperbarui saat bahasa beralih via `assets/js/translations.js` pada kunci `meta.about.title`.
Pemeriksaan: buka halaman di browser, cek judul tab, dan lihat *View Page Source* pastikan hanya ada satu tag `<title>`.

**B. Meta Description**
File: `pages/tentang.html`
Cari dengan Ctrl+F: `name="description"`

KODE SAAT INI:
```html
<meta name="description" content="Cerita brand, filosofi bumbu segar, perjalanan dapur, dan standar bahan pilihan Lauk Loka." />
```

KODE PENGGANTI:
```html
<meta name="description" content="GANTI_DENGAN_DESKRIPSI_UNIK_HALAMAN_ABOUT_MAKS_155_KARAKTER" />
```
Yang diganti: hanya nilai `content`. Perbarui juga kunci `meta.about.desc` di `assets/js/translations.js`.
Pemeriksaan: buka *View Page Source*, pastikan muncul satu kali dan sesuai isi halaman.

**C. Canonical URL**
File: `pages/tentang.html`
Cari dengan Ctrl+F: `rel="canonical"`

KODE SAAT INI:
```html
<link rel="canonical" href="https://laukloka.example/pages/tentang.html" />
```

KODE PENGGANTI:
```html
<link rel="canonical" href="https://GANTI_DENGAN_DOMAIN_FINAL/pages/tentang.html" />
```
Yang diganti: domain `laukloka.example` menjadi domain produksi final Anda dengan HTTPS.
Pemeriksaan: pastikan URL canonical dapat dibuka dan mengarah ke halaman ini sendiri.

**D. Meta Robots**
File: `pages/tentang.html`
Cari dengan Ctrl+F: `name="robots"`

KODE SAAT INI:
```html
<meta name="robots" content="index, follow" />
```

KODE PENGGANTI (tetap izinkan indeks untuk halaman produksi):
```html
<meta name="robots" content="index, follow" />
```
Yang diganti: jangan ubah menjadi `noindex` pada halaman produksi kecuali memang ingin menyembunyikan halaman tersebut dari mesin pencari.
Pemeriksaan: pastikan tidak ada kata `noindex` atau `nofollow` pada halaman publik.

**E. Open Graph**
File: `pages/tentang.html`
Cari dengan Ctrl+F: `property="og:title"`

KODE SAAT INI:
```html
<meta property="og:type" content="website" />
<meta property="og:site_name" content="Lauk Loka" />
<meta property="og:title" content="Tentang Restoran — Lauk Loka" />
<meta property="og:description" content="Cerita brand, filosofi bumbu segar, perjalanan dapur, dan standar bahan pilihan Lauk Loka." />
<meta property="og:url" content="https://laukloka.example/pages/tentang.html" />
<meta property="og:image" content="https://laukloka.example/assets/images/lauk-loka-ruang-privat.jpg" />
<meta property="og:locale" content="id_ID" />
```

KODE PENGGANTI:
```html
<meta property="og:type" content="website" />
<meta property="og:site_name" content="GANTI_DENGAN_NAMA_BRAND" />
<meta property="og:title" content="GANTI_DENGAN_JUDUL_HALAMAN_ABOUT — GANTI_DENGAN_NAMA_BRAND" />
<meta property="og:description" content="GANTI_DENGAN_DESKRIPSI_UNIK_HALAMAN_ABOUT" />
<meta property="og:url" content="https://GANTI_DENGAN_DOMAIN_FINAL/pages/tentang.html" />
<meta property="og:image" content="https://GANTI_DENGAN_DOMAIN_FINAL/assets/images/lauk-loka-ruang-privat.jpg" />
<meta property="og:locale" content="id_ID" />
```
Yang diganti: nilai `content` pada setiap tag `og:*` (terutama domain dan nama brand). Gambar `og:image` wajib URL publik HTTPS.
Pemeriksaan: uji URL publik dengan pratinjau tautan WhatsApp / Facebook Sharing Debugger.

**F. Twitter/X Card**
File: `pages/tentang.html`
Cari dengan Ctrl+F: `name="twitter:card"`

KODE SAAT INI:
```html
<meta name="twitter:card" content="summary_large_image" />
<meta name="twitter:title" content="Tentang Restoran — Lauk Loka" />
<meta name="twitter:description" content="Cerita brand, filosofi bumbu segar, perjalanan dapur, dan standar bahan pilihan Lauk Loka." />
<meta name="twitter:image" content="https://laukloka.example/assets/images/lauk-loka-ruang-privat.jpg" />
```

KODE PENGGANTI:
```html
<meta name="twitter:card" content="summary_large_image" />
<meta name="twitter:title" content="GANTI_DENGAN_JUDUL_HALAMAN_ABOUT — GANTI_DENGAN_NAMA_BRAND" />
<meta name="twitter:description" content="GANTI_DENGAN_DESKRIPSI_UNIK_HALAMAN_ABOUT" />
<meta name="twitter:image" content="https://GANTI_DENGAN_DOMAIN_FINAL/assets/images/lauk-loka-ruang-privat.jpg" />
```
Yang diganti: nilai `content` pada `twitter:title`, `twitter:description`, dan `twitter:image`. Pertahankan `summary_large_image`.
Pemeriksaan: pastikan URL gambar `twitter:image` dapat diakses di browser tanpa error 404.

**G. Heading Utama (H1)**
File: `pages/tentang.html`
Cari dengan Ctrl+F: `<h1`

KODE SAAT INI:
```html
<h1 data-i18n="about.title">Cerita Dapur yang Berangkat dari Rasa Rumah</h1>
```

KODE PENGGANTI:
```html
<h1 data-i18n="about.title">GANTI_DENGAN_HEADING_UTAMA_HALAMAN_ABOUT</h1>
```
Yang diganti: hanya teks di dalam tag `<h1>` (dan sinkronkan kunci `data-i18n` yang sama di `assets/js/translations.js` untuk ID & EN). Pertahankan satu `<h1>` per halaman.
Pemeriksaan: pastikan halaman hanya memiliki 1 elemen `<h1>` dan urutan heading `h1` → `h2` → `h3` logis.

**H. Gambar & Alt Text (Contoh Pertama di Halaman)**
File: `pages/tentang.html`
Cari dengan Ctrl+F: `<img src="`

KODE SAAT INI:
```html
<img src="../assets/images/lauk-loka-ruang-privat.jpg" width="1376" height="768" alt="Interior Ruang Privat Soga Lauk Loka dengan sofa beludru oxblood dan partisi rotan" loading="lazy" decoding="async" />
```

KODE PENGGANTI:
```html
<img src="../assets/images/lauk-loka-ruang-privat.jpg" width="1376" height="768" alt="GANTI_DENGAN_DESKRIPSI_AKURAT_FOTO" loading="lazy" decoding="async" />
```
Yang diganti: hanya nilai `alt` (dan `src` bila Anda mengganti nama file gambar). Pertahankan `width`, `height`, `loading`, dan `decoding`.
Pemeriksaan: pastikan gambar tampil normal dan teks `alt` menggambarkan isi foto secara akurat.

**I. Structured Data / JSON-LD**
File: `pages/tentang.html` — **TIDAK DIGUNAKAN** (schema utama `Restaurant` dipusatkan di `index.html`).

**J. Favicon**
File: `pages/tentang.html`
Cari dengan Ctrl+F: `rel="icon"`

KODE SAAT INI:
```html
<link rel="icon" type="image/svg+xml" href="../favicon.svg" />
```

KODE PENGGANTI (bila mengganti nama/format favicon):
```html
<link rel="icon" type="image/svg+xml" href="../favicon.svg" />
```
Yang diganti: file `favicon.svg` di root folder (atau ubah `href` jika Anda memakai `.png`/`.ico`).
Pemeriksaan: cek ikon kecil di tab browser setelah melakukan hard refresh.

**K. Breadcrumb & Tautan Internal**
File: `pages/tentang.html`
Cari dengan Ctrl+F: `class="breadcrumb"`

KODE SAAT INI:
```html
<nav class="breadcrumb" aria-label="Breadcrumb">
            <a href="../index.html" data-i18n="common.breadcrumb_home">Beranda</a>
            <span aria-hidden="true">/</span>
            <span data-i18n="nav.about">Tentang</span>
          </nav>
```

KODE PENGGANTI (pertahankan path relatif jika nama file tidak berubah):
```html
<nav class="breadcrumb" aria-label="Breadcrumb">
            <a href="../index.html" data-i18n="common.breadcrumb_home">Beranda</a>
            <span aria-hidden="true">/</span>
            <span data-i18n="nav.about">Tentang</span>
          </nav>
```
Yang diganti: hanya atribut `href` jika Anda mengubah nama file halaman di folder `pages/`.
Pemeriksaan: klik tautan breadcrumb dan pastikan kembali ke halaman tujuan tanpa error 404.
#### Halaman: Menu Makanan (`pages/menu-makanan.html`)

**A. Title Tag**
File: `pages/menu-makanan.html`
Cari dengan Ctrl+F: `<title>`

KODE SAAT INI:
```html
<title>Menu Makanan — Lauk Loka</title>
```

KODE PENGGANTI:
```html
<title>GANTI_DENGAN_JUDUL_HALAMAN_MENU — GANTI_DENGAN_NAMA_BRAND</title>
```
Yang diganti: teks di antara `<title>` dan `</title>` (unik untuk halaman ini, hindari menumpuk kata kunci). Catatan: judul juga diperbarui saat bahasa beralih via `assets/js/translations.js` pada kunci `meta.menu.title`.
Pemeriksaan: buka halaman di browser, cek judul tab, dan lihat *View Page Source* pastikan hanya ada satu tag `<title>`.

**B. Meta Description**
File: `pages/menu-makanan.html`
Cari dengan Ctrl+F: `name="description"`

KODE SAAT INI:
```html
<meta name="description" content="Jelajahi kategori sajian utama, lauk berbagi, kudapan hangat, informasi alergen, dan harga terbaru Lauk Loka." />
```

KODE PENGGANTI:
```html
<meta name="description" content="GANTI_DENGAN_DESKRIPSI_UNIK_HALAMAN_MENU_MAKS_155_KARAKTER" />
```
Yang diganti: hanya nilai `content`. Perbarui juga kunci `meta.menu.desc` di `assets/js/translations.js`.
Pemeriksaan: buka *View Page Source*, pastikan muncul satu kali dan sesuai isi halaman.

**C. Canonical URL**
File: `pages/menu-makanan.html`
Cari dengan Ctrl+F: `rel="canonical"`

KODE SAAT INI:
```html
<link rel="canonical" href="https://laukloka.example/pages/menu-makanan.html" />
```

KODE PENGGANTI:
```html
<link rel="canonical" href="https://GANTI_DENGAN_DOMAIN_FINAL/pages/menu-makanan.html" />
```
Yang diganti: domain `laukloka.example` menjadi domain produksi final Anda dengan HTTPS.
Pemeriksaan: pastikan URL canonical dapat dibuka dan mengarah ke halaman ini sendiri.

**D. Meta Robots**
File: `pages/menu-makanan.html`
Cari dengan Ctrl+F: `name="robots"`

KODE SAAT INI:
```html
<meta name="robots" content="index, follow" />
```

KODE PENGGANTI (tetap izinkan indeks untuk halaman produksi):
```html
<meta name="robots" content="index, follow" />
```
Yang diganti: jangan ubah menjadi `noindex` pada halaman produksi kecuali memang ingin menyembunyikan halaman tersebut dari mesin pencari.
Pemeriksaan: pastikan tidak ada kata `noindex` atau `nofollow` pada halaman publik.

**E. Open Graph**
File: `pages/menu-makanan.html`
Cari dengan Ctrl+F: `property="og:title"`

KODE SAAT INI:
```html
<meta property="og:type" content="website" />
<meta property="og:site_name" content="Lauk Loka" />
<meta property="og:title" content="Menu Makanan — Lauk Loka" />
<meta property="og:description" content="Jelajahi kategori sajian utama, lauk berbagi, kudapan hangat, informasi alergen, dan harga terbaru Lauk Loka." />
<meta property="og:url" content="https://laukloka.example/pages/menu-makanan.html" />
<meta property="og:image" content="https://laukloka.example/assets/images/lauk-loka-rendang.jpg" />
<meta property="og:locale" content="id_ID" />
```

KODE PENGGANTI:
```html
<meta property="og:type" content="website" />
<meta property="og:site_name" content="GANTI_DENGAN_NAMA_BRAND" />
<meta property="og:title" content="GANTI_DENGAN_JUDUL_HALAMAN_MENU — GANTI_DENGAN_NAMA_BRAND" />
<meta property="og:description" content="GANTI_DENGAN_DESKRIPSI_UNIK_HALAMAN_MENU" />
<meta property="og:url" content="https://GANTI_DENGAN_DOMAIN_FINAL/pages/menu-makanan.html" />
<meta property="og:image" content="https://GANTI_DENGAN_DOMAIN_FINAL/assets/images/lauk-loka-rendang.jpg" />
<meta property="og:locale" content="id_ID" />
```
Yang diganti: nilai `content` pada setiap tag `og:*` (terutama domain dan nama brand). Gambar `og:image` wajib URL publik HTTPS.
Pemeriksaan: uji URL publik dengan pratinjau tautan WhatsApp / Facebook Sharing Debugger.

**F. Twitter/X Card**
File: `pages/menu-makanan.html`
Cari dengan Ctrl+F: `name="twitter:card"`

KODE SAAT INI:
```html
<meta name="twitter:card" content="summary_large_image" />
<meta name="twitter:title" content="Menu Makanan — Lauk Loka" />
<meta name="twitter:description" content="Jelajahi kategori sajian utama, lauk berbagi, kudapan hangat, informasi alergen, dan harga terbaru Lauk Loka." />
<meta name="twitter:image" content="https://laukloka.example/assets/images/lauk-loka-rendang.jpg" />
```

KODE PENGGANTI:
```html
<meta name="twitter:card" content="summary_large_image" />
<meta name="twitter:title" content="GANTI_DENGAN_JUDUL_HALAMAN_MENU — GANTI_DENGAN_NAMA_BRAND" />
<meta name="twitter:description" content="GANTI_DENGAN_DESKRIPSI_UNIK_HALAMAN_MENU" />
<meta name="twitter:image" content="https://GANTI_DENGAN_DOMAIN_FINAL/assets/images/lauk-loka-rendang.jpg" />
```
Yang diganti: nilai `content` pada `twitter:title`, `twitter:description`, dan `twitter:image`. Pertahankan `summary_large_image`.
Pemeriksaan: pastikan URL gambar `twitter:image` dapat diakses di browser tanpa error 404.

**G. Heading Utama (H1)**
File: `pages/menu-makanan.html`
Cari dengan Ctrl+F: `<h1`

KODE SAAT INI:
```html
<h1 data-i18n="menu.title">Lauk Nusantara, Panggangan Bara &amp; Kudapan Hangat</h1>
```

KODE PENGGANTI:
```html
<h1 data-i18n="menu.title">GANTI_DENGAN_HEADING_UTAMA_HALAMAN_MENU</h1>
```
Yang diganti: hanya teks di dalam tag `<h1>` (dan sinkronkan kunci `data-i18n` yang sama di `assets/js/translations.js` untuk ID & EN). Pertahankan satu `<h1>` per halaman.
Pemeriksaan: pastikan halaman hanya memiliki 1 elemen `<h1>` dan urutan heading `h1` → `h2` → `h3` logis.

**H. Gambar & Alt Text (Contoh Pertama di Halaman)**
File: `pages/menu-makanan.html`
Cari dengan Ctrl+F: `<img src="`

KODE SAAT INI:
```html
<img src="../assets/images/lauk-loka-rendang.jpg" width="1200" height="896" alt="Rendang Sapi Kecombrang disajikan dengan daun singkong goreng" loading="lazy" decoding="async" />
```

KODE PENGGANTI:
```html
<img src="../assets/images/lauk-loka-rendang.jpg" width="1200" height="896" alt="GANTI_DENGAN_DESKRIPSI_AKURAT_FOTO" loading="lazy" decoding="async" />
```
Yang diganti: hanya nilai `alt` (dan `src` bila Anda mengganti nama file gambar). Pertahankan `width`, `height`, `loading`, dan `decoding`.
Pemeriksaan: pastikan gambar tampil normal dan teks `alt` menggambarkan isi foto secara akurat.

**I. Structured Data / JSON-LD**
File: `pages/menu-makanan.html` — **TIDAK DIGUNAKAN** (schema utama `Restaurant` dipusatkan di `index.html`).

**J. Favicon**
File: `pages/menu-makanan.html`
Cari dengan Ctrl+F: `rel="icon"`

KODE SAAT INI:
```html
<link rel="icon" type="image/svg+xml" href="../favicon.svg" />
```

KODE PENGGANTI (bila mengganti nama/format favicon):
```html
<link rel="icon" type="image/svg+xml" href="../favicon.svg" />
```
Yang diganti: file `favicon.svg` di root folder (atau ubah `href` jika Anda memakai `.png`/`.ico`).
Pemeriksaan: cek ikon kecil di tab browser setelah melakukan hard refresh.

**K. Breadcrumb & Tautan Internal**
File: `pages/menu-makanan.html`
Cari dengan Ctrl+F: `class="breadcrumb"`

KODE SAAT INI:
```html
<nav class="breadcrumb" aria-label="Breadcrumb">
            <a href="../index.html" data-i18n="common.breadcrumb_home">Beranda</a>
            <span aria-hidden="true">/</span>
            <span data-i18n="nav.menu">Menu</span>
          </nav>
```

KODE PENGGANTI (pertahankan path relatif jika nama file tidak berubah):
```html
<nav class="breadcrumb" aria-label="Breadcrumb">
            <a href="../index.html" data-i18n="common.breadcrumb_home">Beranda</a>
            <span aria-hidden="true">/</span>
            <span data-i18n="nav.menu">Menu</span>
          </nav>
```
Yang diganti: hanya atribut `href` jika Anda mengubah nama file halaman di folder `pages/`.
Pemeriksaan: klik tautan breadcrumb dan pastikan kembali ke halaman tujuan tanpa error 404.
#### Halaman: Detail Menu (`pages/detail-menu.html`)

**A. Title Tag**
File: `pages/detail-menu.html`
Cari dengan Ctrl+F: `<title>`

KODE SAAT INI:
```html
<title>Detail Menu — Lauk Loka</title>
```

KODE PENGGANTI:
```html
<title>GANTI_DENGAN_JUDUL_HALAMAN_DETAIL — GANTI_DENGAN_NAMA_BRAND</title>
```
Yang diganti: teks di antara `<title>` dan `</title>` (unik untuk halaman ini, hindari menumpuk kata kunci). Catatan: judul juga diperbarui saat bahasa beralih via `assets/js/translations.js` pada kunci `meta.detail.title`.
Pemeriksaan: buka halaman di browser, cek judul tab, dan lihat *View Page Source* pastikan hanya ada satu tag `<title>`.

**B. Meta Description**
File: `pages/detail-menu.html`
Cari dengan Ctrl+F: `name="description"`

KODE SAAT INI:
```html
<meta name="description" content="Komposisi rempah, tingkat kepedasan, porsi, pilihan tambahan, dan rekomendasi pasangan sajian unggulan Lauk Loka." />
```

KODE PENGGANTI:
```html
<meta name="description" content="GANTI_DENGAN_DESKRIPSI_UNIK_HALAMAN_DETAIL_MAKS_155_KARAKTER" />
```
Yang diganti: hanya nilai `content`. Perbarui juga kunci `meta.detail.desc` di `assets/js/translations.js`.
Pemeriksaan: buka *View Page Source*, pastikan muncul satu kali dan sesuai isi halaman.

**C. Canonical URL**
File: `pages/detail-menu.html`
Cari dengan Ctrl+F: `rel="canonical"`

KODE SAAT INI:
```html
<link rel="canonical" href="https://laukloka.example/pages/detail-menu.html" />
```

KODE PENGGANTI:
```html
<link rel="canonical" href="https://GANTI_DENGAN_DOMAIN_FINAL/pages/detail-menu.html" />
```
Yang diganti: domain `laukloka.example` menjadi domain produksi final Anda dengan HTTPS.
Pemeriksaan: pastikan URL canonical dapat dibuka dan mengarah ke halaman ini sendiri.

**D. Meta Robots**
File: `pages/detail-menu.html`
Cari dengan Ctrl+F: `name="robots"`

KODE SAAT INI:
```html
<meta name="robots" content="index, follow" />
```

KODE PENGGANTI (tetap izinkan indeks untuk halaman produksi):
```html
<meta name="robots" content="index, follow" />
```
Yang diganti: jangan ubah menjadi `noindex` pada halaman produksi kecuali memang ingin menyembunyikan halaman tersebut dari mesin pencari.
Pemeriksaan: pastikan tidak ada kata `noindex` atau `nofollow` pada halaman publik.

**E. Open Graph**
File: `pages/detail-menu.html`
Cari dengan Ctrl+F: `property="og:title"`

KODE SAAT INI:
```html
<meta property="og:type" content="website" />
<meta property="og:site_name" content="Lauk Loka" />
<meta property="og:title" content="Detail Menu — Lauk Loka" />
<meta property="og:description" content="Komposisi rempah, tingkat kepedasan, porsi, pilihan tambahan, dan rekomendasi pasangan sajian unggulan Lauk Loka." />
<meta property="og:url" content="https://laukloka.example/pages/detail-menu.html" />
<meta property="og:image" content="https://laukloka.example/assets/images/lauk-loka-rendang.jpg" />
<meta property="og:locale" content="id_ID" />
```

KODE PENGGANTI:
```html
<meta property="og:type" content="website" />
<meta property="og:site_name" content="GANTI_DENGAN_NAMA_BRAND" />
<meta property="og:title" content="GANTI_DENGAN_JUDUL_HALAMAN_DETAIL — GANTI_DENGAN_NAMA_BRAND" />
<meta property="og:description" content="GANTI_DENGAN_DESKRIPSI_UNIK_HALAMAN_DETAIL" />
<meta property="og:url" content="https://GANTI_DENGAN_DOMAIN_FINAL/pages/detail-menu.html" />
<meta property="og:image" content="https://GANTI_DENGAN_DOMAIN_FINAL/assets/images/lauk-loka-rendang.jpg" />
<meta property="og:locale" content="id_ID" />
```
Yang diganti: nilai `content` pada setiap tag `og:*` (terutama domain dan nama brand). Gambar `og:image` wajib URL publik HTTPS.
Pemeriksaan: uji URL publik dengan pratinjau tautan WhatsApp / Facebook Sharing Debugger.

**F. Twitter/X Card**
File: `pages/detail-menu.html`
Cari dengan Ctrl+F: `name="twitter:card"`

KODE SAAT INI:
```html
<meta name="twitter:card" content="summary_large_image" />
<meta name="twitter:title" content="Detail Menu — Lauk Loka" />
<meta name="twitter:description" content="Komposisi rempah, tingkat kepedasan, porsi, pilihan tambahan, dan rekomendasi pasangan sajian unggulan Lauk Loka." />
<meta name="twitter:image" content="https://laukloka.example/assets/images/lauk-loka-rendang.jpg" />
```

KODE PENGGANTI:
```html
<meta name="twitter:card" content="summary_large_image" />
<meta name="twitter:title" content="GANTI_DENGAN_JUDUL_HALAMAN_DETAIL — GANTI_DENGAN_NAMA_BRAND" />
<meta name="twitter:description" content="GANTI_DENGAN_DESKRIPSI_UNIK_HALAMAN_DETAIL" />
<meta name="twitter:image" content="https://GANTI_DENGAN_DOMAIN_FINAL/assets/images/lauk-loka-rendang.jpg" />
```
Yang diganti: nilai `content` pada `twitter:title`, `twitter:description`, dan `twitter:image`. Pertahankan `summary_large_image`.
Pemeriksaan: pastikan URL gambar `twitter:image` dapat diakses di browser tanpa error 404.

**G. Heading Utama (H1)**
File: `pages/detail-menu.html`
Cari dengan Ctrl+F: `<h1`

KODE SAAT INI:
```html
<h1 data-i18n="detail.title">Kenali Lebih Dekat Sajian Unggulan Kami</h1>
```

KODE PENGGANTI:
```html
<h1 data-i18n="detail.title">GANTI_DENGAN_HEADING_UTAMA_HALAMAN_DETAIL</h1>
```
Yang diganti: hanya teks di dalam tag `<h1>` (dan sinkronkan kunci `data-i18n` yang sama di `assets/js/translations.js` untuk ID & EN). Pertahankan satu `<h1>` per halaman.
Pemeriksaan: pastikan halaman hanya memiliki 1 elemen `<h1>` dan urutan heading `h1` → `h2` → `h3` logis.

**H. Gambar & Alt Text (Contoh Pertama di Halaman)**
File: `pages/detail-menu.html`
Cari dengan Ctrl+F: `<img src="`

KODE SAAT INI:
```html
<img src="../assets/images/lauk-loka-rendang.jpg" width="1200" height="896" alt="Foto detail Rendang Sapi Kecombrang Lauk Loka" loading="eager" decoding="async" />
```

KODE PENGGANTI:
```html
<img src="../assets/images/lauk-loka-rendang.jpg" width="1200" height="896" alt="GANTI_DENGAN_DESKRIPSI_AKURAT_FOTO" loading="eager" decoding="async" />
```
Yang diganti: hanya nilai `alt` (dan `src` bila Anda mengganti nama file gambar). Pertahankan `width`, `height`, `loading`, dan `decoding`.
Pemeriksaan: pastikan gambar tampil normal dan teks `alt` menggambarkan isi foto secara akurat.

**I. Structured Data / JSON-LD**
File: `pages/detail-menu.html` — **TIDAK DIGUNAKAN** (schema utama `Restaurant` dipusatkan di `index.html`).

**J. Favicon**
File: `pages/detail-menu.html`
Cari dengan Ctrl+F: `rel="icon"`

KODE SAAT INI:
```html
<link rel="icon" type="image/svg+xml" href="../favicon.svg" />
```

KODE PENGGANTI (bila mengganti nama/format favicon):
```html
<link rel="icon" type="image/svg+xml" href="../favicon.svg" />
```
Yang diganti: file `favicon.svg` di root folder (atau ubah `href` jika Anda memakai `.png`/`.ico`).
Pemeriksaan: cek ikon kecil di tab browser setelah melakukan hard refresh.

**K. Breadcrumb & Tautan Internal**
File: `pages/detail-menu.html`
Cari dengan Ctrl+F: `class="breadcrumb"`

KODE SAAT INI:
```html
<nav class="breadcrumb" aria-label="Breadcrumb">
            <a href="../index.html" data-i18n="common.breadcrumb_home">Beranda</a>
            <span aria-hidden="true">/</span>
            <a href="./menu-makanan.html" data-i18n="nav.menu">Menu</a>
            <span aria-hidden="true">/</span>
            <span data-i18n="nav.detail">Detail Menu</span>
          </nav>
```

KODE PENGGANTI (pertahankan path relatif jika nama file tidak berubah):
```html
<nav class="breadcrumb" aria-label="Breadcrumb">
            <a href="../index.html" data-i18n="common.breadcrumb_home">Beranda</a>
            <span aria-hidden="true">/</span>
            <a href="./menu-makanan.html" data-i18n="nav.menu">Menu</a>
            <span aria-hidden="true">/</span>
            <span data-i18n="nav.detail">Detail Menu</span>
          </nav>
```
Yang diganti: hanya atribut `href` jika Anda mengubah nama file halaman di folder `pages/`.
Pemeriksaan: klik tautan breadcrumb dan pastikan kembali ke halaman tujuan tanpa error 404.
#### Halaman: Menu Minuman (`pages/menu-minuman.html`)

**A. Title Tag**
File: `pages/menu-minuman.html`
Cari dengan Ctrl+F: `<title>`

KODE SAAT INI:
```html
<title>Menu Minuman — Lauk Loka</title>
```

KODE PENGGANTI:
```html
<title>GANTI_DENGAN_JUDUL_HALAMAN_DRINKS — GANTI_DENGAN_NAMA_BRAND</title>
```
Yang diganti: teks di antara `<title>` dan `</title>` (unik untuk halaman ini, hindari menumpuk kata kunci). Catatan: judul juga diperbarui saat bahasa beralih via `assets/js/translations.js` pada kunci `meta.drinks.title`.
Pemeriksaan: buka halaman di browser, cek judul tab, dan lihat *View Page Source* pastikan hanya ada satu tag `<title>`.

**B. Meta Description**
File: `pages/menu-minuman.html`
Cari dengan Ctrl+F: `name="description"`

KODE SAAT INI:
```html
<meta name="description" content="Pilihan kopi Nusantara, seduhan rempah hangat, mocktail tropis, ukuran gelas, serta opsi panas atau dingin." />
```

KODE PENGGANTI:
```html
<meta name="description" content="GANTI_DENGAN_DESKRIPSI_UNIK_HALAMAN_DRINKS_MAKS_155_KARAKTER" />
```
Yang diganti: hanya nilai `content`. Perbarui juga kunci `meta.drinks.desc` di `assets/js/translations.js`.
Pemeriksaan: buka *View Page Source*, pastikan muncul satu kali dan sesuai isi halaman.

**C. Canonical URL**
File: `pages/menu-minuman.html`
Cari dengan Ctrl+F: `rel="canonical"`

KODE SAAT INI:
```html
<link rel="canonical" href="https://laukloka.example/pages/menu-minuman.html" />
```

KODE PENGGANTI:
```html
<link rel="canonical" href="https://GANTI_DENGAN_DOMAIN_FINAL/pages/menu-minuman.html" />
```
Yang diganti: domain `laukloka.example` menjadi domain produksi final Anda dengan HTTPS.
Pemeriksaan: pastikan URL canonical dapat dibuka dan mengarah ke halaman ini sendiri.

**D. Meta Robots**
File: `pages/menu-minuman.html`
Cari dengan Ctrl+F: `name="robots"`

KODE SAAT INI:
```html
<meta name="robots" content="index, follow" />
```

KODE PENGGANTI (tetap izinkan indeks untuk halaman produksi):
```html
<meta name="robots" content="index, follow" />
```
Yang diganti: jangan ubah menjadi `noindex` pada halaman produksi kecuali memang ingin menyembunyikan halaman tersebut dari mesin pencari.
Pemeriksaan: pastikan tidak ada kata `noindex` atau `nofollow` pada halaman publik.

**E. Open Graph**
File: `pages/menu-minuman.html`
Cari dengan Ctrl+F: `property="og:title"`

KODE SAAT INI:
```html
<meta property="og:type" content="website" />
<meta property="og:site_name" content="Lauk Loka" />
<meta property="og:title" content="Menu Minuman — Lauk Loka" />
<meta property="og:description" content="Pilihan kopi Nusantara, seduhan rempah hangat, mocktail tropis, ukuran gelas, serta opsi panas atau dingin." />
<meta property="og:url" content="https://laukloka.example/pages/menu-minuman.html" />
<meta property="og:image" content="https://laukloka.example/assets/images/lauk-loka-minuman.jpg" />
<meta property="og:locale" content="id_ID" />
```

KODE PENGGANTI:
```html
<meta property="og:type" content="website" />
<meta property="og:site_name" content="GANTI_DENGAN_NAMA_BRAND" />
<meta property="og:title" content="GANTI_DENGAN_JUDUL_HALAMAN_DRINKS — GANTI_DENGAN_NAMA_BRAND" />
<meta property="og:description" content="GANTI_DENGAN_DESKRIPSI_UNIK_HALAMAN_DRINKS" />
<meta property="og:url" content="https://GANTI_DENGAN_DOMAIN_FINAL/pages/menu-minuman.html" />
<meta property="og:image" content="https://GANTI_DENGAN_DOMAIN_FINAL/assets/images/lauk-loka-minuman.jpg" />
<meta property="og:locale" content="id_ID" />
```
Yang diganti: nilai `content` pada setiap tag `og:*` (terutama domain dan nama brand). Gambar `og:image` wajib URL publik HTTPS.
Pemeriksaan: uji URL publik dengan pratinjau tautan WhatsApp / Facebook Sharing Debugger.

**F. Twitter/X Card**
File: `pages/menu-minuman.html`
Cari dengan Ctrl+F: `name="twitter:card"`

KODE SAAT INI:
```html
<meta name="twitter:card" content="summary_large_image" />
<meta name="twitter:title" content="Menu Minuman — Lauk Loka" />
<meta name="twitter:description" content="Pilihan kopi Nusantara, seduhan rempah hangat, mocktail tropis, ukuran gelas, serta opsi panas atau dingin." />
<meta name="twitter:image" content="https://laukloka.example/assets/images/lauk-loka-minuman.jpg" />
```

KODE PENGGANTI:
```html
<meta name="twitter:card" content="summary_large_image" />
<meta name="twitter:title" content="GANTI_DENGAN_JUDUL_HALAMAN_DRINKS — GANTI_DENGAN_NAMA_BRAND" />
<meta name="twitter:description" content="GANTI_DENGAN_DESKRIPSI_UNIK_HALAMAN_DRINKS" />
<meta name="twitter:image" content="https://GANTI_DENGAN_DOMAIN_FINAL/assets/images/lauk-loka-minuman.jpg" />
```
Yang diganti: nilai `content` pada `twitter:title`, `twitter:description`, dan `twitter:image`. Pertahankan `summary_large_image`.
Pemeriksaan: pastikan URL gambar `twitter:image` dapat diakses di browser tanpa error 404.

**G. Heading Utama (H1)**
File: `pages/menu-minuman.html`
Cari dengan Ctrl+F: `<h1`

KODE SAAT INI:
```html
<h1 data-i18n="drinks.title">Kopi Nusantara, Seduhan Rempah &amp; Segar Tropis</h1>
```

KODE PENGGANTI:
```html
<h1 data-i18n="drinks.title">GANTI_DENGAN_HEADING_UTAMA_HALAMAN_DRINKS</h1>
```
Yang diganti: hanya teks di dalam tag `<h1>` (dan sinkronkan kunci `data-i18n` yang sama di `assets/js/translations.js` untuk ID & EN). Pertahankan satu `<h1>` per halaman.
Pemeriksaan: pastikan halaman hanya memiliki 1 elemen `<h1>` dan urutan heading `h1` → `h2` → `h3` logis.

**H. Gambar & Alt Text (Contoh Pertama di Halaman)**
File: `pages/menu-minuman.html`
Cari dengan Ctrl+F: `<img src="`

KODE SAAT INI:
```html
<img src="../assets/images/lauk-loka-minuman.jpg" width="1200" height="896" alt="Kopi susu gula aren, wedang jahe serai hangat, dan pandan lime tonic Lauk Loka" loading="eager" decoding="async" />
```

KODE PENGGANTI:
```html
<img src="../assets/images/lauk-loka-minuman.jpg" width="1200" height="896" alt="GANTI_DENGAN_DESKRIPSI_AKURAT_FOTO" loading="eager" decoding="async" />
```
Yang diganti: hanya nilai `alt` (dan `src` bila Anda mengganti nama file gambar). Pertahankan `width`, `height`, `loading`, dan `decoding`.
Pemeriksaan: pastikan gambar tampil normal dan teks `alt` menggambarkan isi foto secara akurat.

**I. Structured Data / JSON-LD**
File: `pages/menu-minuman.html` — **TIDAK DIGUNAKAN** (schema utama `Restaurant` dipusatkan di `index.html`).

**J. Favicon**
File: `pages/menu-minuman.html`
Cari dengan Ctrl+F: `rel="icon"`

KODE SAAT INI:
```html
<link rel="icon" type="image/svg+xml" href="../favicon.svg" />
```

KODE PENGGANTI (bila mengganti nama/format favicon):
```html
<link rel="icon" type="image/svg+xml" href="../favicon.svg" />
```
Yang diganti: file `favicon.svg` di root folder (atau ubah `href` jika Anda memakai `.png`/`.ico`).
Pemeriksaan: cek ikon kecil di tab browser setelah melakukan hard refresh.

**K. Breadcrumb & Tautan Internal**
File: `pages/menu-minuman.html`
Cari dengan Ctrl+F: `class="breadcrumb"`

KODE SAAT INI:
```html
<nav class="breadcrumb" aria-label="Breadcrumb">
            <a href="../index.html" data-i18n="common.breadcrumb_home">Beranda</a>
            <span aria-hidden="true">/</span>
            <span data-i18n="nav.drinks">Minuman</span>
          </nav>
```

KODE PENGGANTI (pertahankan path relatif jika nama file tidak berubah):
```html
<nav class="breadcrumb" aria-label="Breadcrumb">
            <a href="../index.html" data-i18n="common.breadcrumb_home">Beranda</a>
            <span aria-hidden="true">/</span>
            <span data-i18n="nav.drinks">Minuman</span>
          </nav>
```
Yang diganti: hanya atribut `href` jika Anda mengubah nama file halaman di folder `pages/`.
Pemeriksaan: klik tautan breadcrumb dan pastikan kembali ke halaman tujuan tanpa error 404.
#### Halaman: Paket & Promo (`pages/paket-promo.html`)

**A. Title Tag**
File: `pages/paket-promo.html`
Cari dengan Ctrl+F: `<title>`

KODE SAAT INI:
```html
<title>Paket &amp; Promo — Lauk Loka</title>
```

KODE PENGGANTI:
```html
<title>GANTI_DENGAN_JUDUL_HALAMAN_PACKAGES — GANTI_DENGAN_NAMA_BRAND</title>
```
Yang diganti: teks di antara `<title>` dan `</title>` (unik untuk halaman ini, hindari menumpuk kata kunci). Catatan: judul juga diperbarui saat bahasa beralih via `assets/js/translations.js` pada kunci `meta.packages.title`.
Pemeriksaan: buka halaman di browser, cek judul tab, dan lihat *View Page Source* pastikan hanya ada satu tag `<title>`.

**B. Meta Description**
File: `pages/paket-promo.html`
Cari dengan Ctrl+F: `name="description"`

KODE SAAT INI:
```html
<meta name="description" content="Paket makan berbagi keluarga, bundling makan siang kantor, serta promo musiman beserta syarat dan periode berlaku." />
```

KODE PENGGANTI:
```html
<meta name="description" content="GANTI_DENGAN_DESKRIPSI_UNIK_HALAMAN_PACKAGES_MAKS_155_KARAKTER" />
```
Yang diganti: hanya nilai `content`. Perbarui juga kunci `meta.packages.desc` di `assets/js/translations.js`.
Pemeriksaan: buka *View Page Source*, pastikan muncul satu kali dan sesuai isi halaman.

**C. Canonical URL**
File: `pages/paket-promo.html`
Cari dengan Ctrl+F: `rel="canonical"`

KODE SAAT INI:
```html
<link rel="canonical" href="https://laukloka.example/pages/paket-promo.html" />
```

KODE PENGGANTI:
```html
<link rel="canonical" href="https://GANTI_DENGAN_DOMAIN_FINAL/pages/paket-promo.html" />
```
Yang diganti: domain `laukloka.example` menjadi domain produksi final Anda dengan HTTPS.
Pemeriksaan: pastikan URL canonical dapat dibuka dan mengarah ke halaman ini sendiri.

**D. Meta Robots**
File: `pages/paket-promo.html`
Cari dengan Ctrl+F: `name="robots"`

KODE SAAT INI:
```html
<meta name="robots" content="index, follow" />
```

KODE PENGGANTI (tetap izinkan indeks untuk halaman produksi):
```html
<meta name="robots" content="index, follow" />
```
Yang diganti: jangan ubah menjadi `noindex` pada halaman produksi kecuali memang ingin menyembunyikan halaman tersebut dari mesin pencari.
Pemeriksaan: pastikan tidak ada kata `noindex` atau `nofollow` pada halaman publik.

**E. Open Graph**
File: `pages/paket-promo.html`
Cari dengan Ctrl+F: `property="og:title"`

KODE SAAT INI:
```html
<meta property="og:type" content="website" />
<meta property="og:site_name" content="Lauk Loka" />
<meta property="og:title" content="Paket &amp; Promo — Lauk Loka" />
<meta property="og:description" content="Paket makan berbagi keluarga, bundling makan siang kantor, serta promo musiman beserta syarat dan periode berlaku." />
<meta property="og:url" content="https://laukloka.example/pages/paket-promo.html" />
<meta property="og:image" content="https://laukloka.example/assets/images/lauk-loka-catering.jpg" />
<meta property="og:locale" content="id_ID" />
```

KODE PENGGANTI:
```html
<meta property="og:type" content="website" />
<meta property="og:site_name" content="GANTI_DENGAN_NAMA_BRAND" />
<meta property="og:title" content="GANTI_DENGAN_JUDUL_HALAMAN_PACKAGES — GANTI_DENGAN_NAMA_BRAND" />
<meta property="og:description" content="GANTI_DENGAN_DESKRIPSI_UNIK_HALAMAN_PACKAGES" />
<meta property="og:url" content="https://GANTI_DENGAN_DOMAIN_FINAL/pages/paket-promo.html" />
<meta property="og:image" content="https://GANTI_DENGAN_DOMAIN_FINAL/assets/images/lauk-loka-catering.jpg" />
<meta property="og:locale" content="id_ID" />
```
Yang diganti: nilai `content` pada setiap tag `og:*` (terutama domain dan nama brand). Gambar `og:image` wajib URL publik HTTPS.
Pemeriksaan: uji URL publik dengan pratinjau tautan WhatsApp / Facebook Sharing Debugger.

**F. Twitter/X Card**
File: `pages/paket-promo.html`
Cari dengan Ctrl+F: `name="twitter:card"`

KODE SAAT INI:
```html
<meta name="twitter:card" content="summary_large_image" />
<meta name="twitter:title" content="Paket &amp; Promo — Lauk Loka" />
<meta name="twitter:description" content="Paket makan berbagi keluarga, bundling makan siang kantor, serta promo musiman beserta syarat dan periode berlaku." />
<meta name="twitter:image" content="https://laukloka.example/assets/images/lauk-loka-catering.jpg" />
```

KODE PENGGANTI:
```html
<meta name="twitter:card" content="summary_large_image" />
<meta name="twitter:title" content="GANTI_DENGAN_JUDUL_HALAMAN_PACKAGES — GANTI_DENGAN_NAMA_BRAND" />
<meta name="twitter:description" content="GANTI_DENGAN_DESKRIPSI_UNIK_HALAMAN_PACKAGES" />
<meta name="twitter:image" content="https://GANTI_DENGAN_DOMAIN_FINAL/assets/images/lauk-loka-catering.jpg" />
```
Yang diganti: nilai `content` pada `twitter:title`, `twitter:description`, dan `twitter:image`. Pertahankan `summary_large_image`.
Pemeriksaan: pastikan URL gambar `twitter:image` dapat diakses di browser tanpa error 404.

**G. Heading Utama (H1)**
File: `pages/paket-promo.html`
Cari dengan Ctrl+F: `<h1`

KODE SAAT INI:
```html
<h1 data-i18n="packages.title">Bundling Meja Bersama &amp; Promo Musiman</h1>
```

KODE PENGGANTI:
```html
<h1 data-i18n="packages.title">GANTI_DENGAN_HEADING_UTAMA_HALAMAN_PACKAGES</h1>
```
Yang diganti: hanya teks di dalam tag `<h1>` (dan sinkronkan kunci `data-i18n` yang sama di `assets/js/translations.js` untuk ID & EN). Pertahankan satu `<h1>` per halaman.
Pemeriksaan: pastikan halaman hanya memiliki 1 elemen `<h1>` dan urutan heading `h1` → `h2` → `h3` logis.

**H. Gambar & Alt Text (Contoh Pertama di Halaman)**
File: `pages/paket-promo.html`
Cari dengan Ctrl+F: `<img src="`

KODE SAAT INI:
```html
<img src="../assets/images/lauk-loka-rendang.jpg" width="1200" height="896" alt="Paket makan siang bertiga Meja Siang Lauk Loka" loading="lazy" decoding="async" />
```

KODE PENGGANTI:
```html
<img src="../assets/images/lauk-loka-rendang.jpg" width="1200" height="896" alt="GANTI_DENGAN_DESKRIPSI_AKURAT_FOTO" loading="lazy" decoding="async" />
```
Yang diganti: hanya nilai `alt` (dan `src` bila Anda mengganti nama file gambar). Pertahankan `width`, `height`, `loading`, dan `decoding`.
Pemeriksaan: pastikan gambar tampil normal dan teks `alt` menggambarkan isi foto secara akurat.

**I. Structured Data / JSON-LD**
File: `pages/paket-promo.html` — **TIDAK DIGUNAKAN** (schema utama `Restaurant` dipusatkan di `index.html`).

**J. Favicon**
File: `pages/paket-promo.html`
Cari dengan Ctrl+F: `rel="icon"`

KODE SAAT INI:
```html
<link rel="icon" type="image/svg+xml" href="../favicon.svg" />
```

KODE PENGGANTI (bila mengganti nama/format favicon):
```html
<link rel="icon" type="image/svg+xml" href="../favicon.svg" />
```
Yang diganti: file `favicon.svg` di root folder (atau ubah `href` jika Anda memakai `.png`/`.ico`).
Pemeriksaan: cek ikon kecil di tab browser setelah melakukan hard refresh.

**K. Breadcrumb & Tautan Internal**
File: `pages/paket-promo.html`
Cari dengan Ctrl+F: `class="breadcrumb"`

KODE SAAT INI:
```html
<nav class="breadcrumb" aria-label="Breadcrumb">
            <a href="../index.html" data-i18n="common.breadcrumb_home">Beranda</a>
            <span aria-hidden="true">/</span>
            <span data-i18n="nav.packages">Paket &amp; Promo</span>
          </nav>
```

KODE PENGGANTI (pertahankan path relatif jika nama file tidak berubah):
```html
<nav class="breadcrumb" aria-label="Breadcrumb">
            <a href="../index.html" data-i18n="common.breadcrumb_home">Beranda</a>
            <span aria-hidden="true">/</span>
            <span data-i18n="nav.packages">Paket &amp; Promo</span>
          </nav>
```
Yang diganti: hanya atribut `href` jika Anda mengubah nama file halaman di folder `pages/`.
Pemeriksaan: klik tautan breadcrumb dan pastikan kembali ke halaman tujuan tanpa error 404.
#### Halaman: Suasana & Area (`pages/suasana-area.html`)

**A. Title Tag**
File: `pages/suasana-area.html`
Cari dengan Ctrl+F: `<title>`

KODE SAAT INI:
```html
<title>Suasana &amp; Area — Lauk Loka</title>
```

KODE PENGGANTI:
```html
<title>GANTI_DENGAN_JUDUL_HALAMAN_AMBIANCE — GANTI_DENGAN_NAMA_BRAND</title>
```
Yang diganti: teks di antara `<title>` dan `</title>` (unik untuk halaman ini, hindari menumpuk kata kunci). Catatan: judul juga diperbarui saat bahasa beralih via `assets/js/translations.js` pada kunci `meta.ambiance.title`.
Pemeriksaan: buka halaman di browser, cek judul tab, dan lihat *View Page Source* pastikan hanya ada satu tag `<title>`.

**B. Meta Description**
File: `pages/suasana-area.html`
Cari dengan Ctrl+F: `name="description"`

KODE SAAT INI:
```html
<meta name="description" content="Galeri interaktif ruang makan indoor, teras kebun semi-outdoor, dan ruang privat Soga beserta kapasitas tamu." />
```

KODE PENGGANTI:
```html
<meta name="description" content="GANTI_DENGAN_DESKRIPSI_UNIK_HALAMAN_AMBIANCE_MAKS_155_KARAKTER" />
```
Yang diganti: hanya nilai `content`. Perbarui juga kunci `meta.ambiance.desc` di `assets/js/translations.js`.
Pemeriksaan: buka *View Page Source*, pastikan muncul satu kali dan sesuai isi halaman.

**C. Canonical URL**
File: `pages/suasana-area.html`
Cari dengan Ctrl+F: `rel="canonical"`

KODE SAAT INI:
```html
<link rel="canonical" href="https://laukloka.example/pages/suasana-area.html" />
```

KODE PENGGANTI:
```html
<link rel="canonical" href="https://GANTI_DENGAN_DOMAIN_FINAL/pages/suasana-area.html" />
```
Yang diganti: domain `laukloka.example` menjadi domain produksi final Anda dengan HTTPS.
Pemeriksaan: pastikan URL canonical dapat dibuka dan mengarah ke halaman ini sendiri.

**D. Meta Robots**
File: `pages/suasana-area.html`
Cari dengan Ctrl+F: `name="robots"`

KODE SAAT INI:
```html
<meta name="robots" content="index, follow" />
```

KODE PENGGANTI (tetap izinkan indeks untuk halaman produksi):
```html
<meta name="robots" content="index, follow" />
```
Yang diganti: jangan ubah menjadi `noindex` pada halaman produksi kecuali memang ingin menyembunyikan halaman tersebut dari mesin pencari.
Pemeriksaan: pastikan tidak ada kata `noindex` atau `nofollow` pada halaman publik.

**E. Open Graph**
File: `pages/suasana-area.html`
Cari dengan Ctrl+F: `property="og:title"`

KODE SAAT INI:
```html
<meta property="og:type" content="website" />
<meta property="og:site_name" content="Lauk Loka" />
<meta property="og:title" content="Suasana &amp; Area — Lauk Loka" />
<meta property="og:description" content="Galeri interaktif ruang makan indoor, teras kebun semi-outdoor, dan ruang privat Soga beserta kapasitas tamu." />
<meta property="og:url" content="https://laukloka.example/pages/suasana-area.html" />
<meta property="og:image" content="https://laukloka.example/assets/images/lauk-loka-hero.jpg" />
<meta property="og:locale" content="id_ID" />
```

KODE PENGGANTI:
```html
<meta property="og:type" content="website" />
<meta property="og:site_name" content="GANTI_DENGAN_NAMA_BRAND" />
<meta property="og:title" content="GANTI_DENGAN_JUDUL_HALAMAN_AMBIANCE — GANTI_DENGAN_NAMA_BRAND" />
<meta property="og:description" content="GANTI_DENGAN_DESKRIPSI_UNIK_HALAMAN_AMBIANCE" />
<meta property="og:url" content="https://GANTI_DENGAN_DOMAIN_FINAL/pages/suasana-area.html" />
<meta property="og:image" content="https://GANTI_DENGAN_DOMAIN_FINAL/assets/images/lauk-loka-hero.jpg" />
<meta property="og:locale" content="id_ID" />
```
Yang diganti: nilai `content` pada setiap tag `og:*` (terutama domain dan nama brand). Gambar `og:image` wajib URL publik HTTPS.
Pemeriksaan: uji URL publik dengan pratinjau tautan WhatsApp / Facebook Sharing Debugger.

**F. Twitter/X Card**
File: `pages/suasana-area.html`
Cari dengan Ctrl+F: `name="twitter:card"`

KODE SAAT INI:
```html
<meta name="twitter:card" content="summary_large_image" />
<meta name="twitter:title" content="Suasana &amp; Area — Lauk Loka" />
<meta name="twitter:description" content="Galeri interaktif ruang makan indoor, teras kebun semi-outdoor, dan ruang privat Soga beserta kapasitas tamu." />
<meta name="twitter:image" content="https://laukloka.example/assets/images/lauk-loka-hero.jpg" />
```

KODE PENGGANTI:
```html
<meta name="twitter:card" content="summary_large_image" />
<meta name="twitter:title" content="GANTI_DENGAN_JUDUL_HALAMAN_AMBIANCE — GANTI_DENGAN_NAMA_BRAND" />
<meta name="twitter:description" content="GANTI_DENGAN_DESKRIPSI_UNIK_HALAMAN_AMBIANCE" />
<meta name="twitter:image" content="https://GANTI_DENGAN_DOMAIN_FINAL/assets/images/lauk-loka-hero.jpg" />
```
Yang diganti: nilai `content` pada `twitter:title`, `twitter:description`, dan `twitter:image`. Pertahankan `summary_large_image`.
Pemeriksaan: pastikan URL gambar `twitter:image` dapat diakses di browser tanpa error 404.

**G. Heading Utama (H1)**
File: `pages/suasana-area.html`
Cari dengan Ctrl+F: `<h1`

KODE SAAT INI:
```html
<h1 data-i18n="ambiance.title">Tiga Ruang Berbeda untuk Beragam Ritme Kunjungan</h1>
```

KODE PENGGANTI:
```html
<h1 data-i18n="ambiance.title">GANTI_DENGAN_HEADING_UTAMA_HALAMAN_AMBIANCE</h1>
```
Yang diganti: hanya teks di dalam tag `<h1>` (dan sinkronkan kunci `data-i18n` yang sama di `assets/js/translations.js` untuk ID & EN). Pertahankan satu `<h1>` per halaman.
Pemeriksaan: pastikan halaman hanya memiliki 1 elemen `<h1>` dan urutan heading `h1` → `h2` → `h3` logis.

**H. Gambar & Alt Text (Contoh Pertama di Halaman)**
File: `pages/suasana-area.html`
Cari dengan Ctrl+F: `<img src="`

KODE SAAT INI:
```html
<img src="../assets/images/lauk-loka-hero.jpg" width="1376" height="768" alt="Ruang Makan Utama Lauk Loka saat cahaya sore di Kemang" loading="lazy" decoding="async" />
```

KODE PENGGANTI:
```html
<img src="../assets/images/lauk-loka-hero.jpg" width="1376" height="768" alt="GANTI_DENGAN_DESKRIPSI_AKURAT_FOTO" loading="lazy" decoding="async" />
```
Yang diganti: hanya nilai `alt` (dan `src` bila Anda mengganti nama file gambar). Pertahankan `width`, `height`, `loading`, dan `decoding`.
Pemeriksaan: pastikan gambar tampil normal dan teks `alt` menggambarkan isi foto secara akurat.

**I. Structured Data / JSON-LD**
File: `pages/suasana-area.html` — **TIDAK DIGUNAKAN** (schema utama `Restaurant` dipusatkan di `index.html`).

**J. Favicon**
File: `pages/suasana-area.html`
Cari dengan Ctrl+F: `rel="icon"`

KODE SAAT INI:
```html
<link rel="icon" type="image/svg+xml" href="../favicon.svg" />
```

KODE PENGGANTI (bila mengganti nama/format favicon):
```html
<link rel="icon" type="image/svg+xml" href="../favicon.svg" />
```
Yang diganti: file `favicon.svg` di root folder (atau ubah `href` jika Anda memakai `.png`/`.ico`).
Pemeriksaan: cek ikon kecil di tab browser setelah melakukan hard refresh.

**K. Breadcrumb & Tautan Internal**
File: `pages/suasana-area.html`
Cari dengan Ctrl+F: `class="breadcrumb"`

KODE SAAT INI:
```html
<nav class="breadcrumb" aria-label="Breadcrumb">
            <a href="../index.html" data-i18n="common.breadcrumb_home">Beranda</a>
            <span aria-hidden="true">/</span>
            <span data-i18n="nav.ambiance">Suasana</span>
          </nav>
```

KODE PENGGANTI (pertahankan path relatif jika nama file tidak berubah):
```html
<nav class="breadcrumb" aria-label="Breadcrumb">
            <a href="../index.html" data-i18n="common.breadcrumb_home">Beranda</a>
            <span aria-hidden="true">/</span>
            <span data-i18n="nav.ambiance">Suasana</span>
          </nav>
```
Yang diganti: hanya atribut `href` jika Anda mengubah nama file halaman di folder `pages/`.
Pemeriksaan: klik tautan breadcrumb dan pastikan kembali ke halaman tujuan tanpa error 404.
#### Halaman: Fasilitas Restoran (`pages/fasilitas.html`)

**A. Title Tag**
File: `pages/fasilitas.html`
Cari dengan Ctrl+F: `<title>`

KODE SAAT INI:
```html
<title>Fasilitas Restoran — Lauk Loka</title>
```

KODE PENGGANTI:
```html
<title>GANTI_DENGAN_JUDUL_HALAMAN_FACILITIES — GANTI_DENGAN_NAMA_BRAND</title>
```
Yang diganti: teks di antara `<title>` dan `</title>` (unik untuk halaman ini, hindari menumpuk kata kunci). Catatan: judul juga diperbarui saat bahasa beralih via `assets/js/translations.js` pada kunci `meta.facilities.title`.
Pemeriksaan: buka halaman di browser, cek judul tab, dan lihat *View Page Source* pastikan hanya ada satu tag `<title>`.

**B. Meta Description**
File: `pages/fasilitas.html`
Cari dengan Ctrl+F: `name="description"`

KODE SAAT INI:
```html
<meta name="description" content="Informasi Wi-Fi, area parkir, aksesibilitas kursi roda, ruang keluarga, metode pembayaran, dan pertanyaan umum." />
```

KODE PENGGANTI:
```html
<meta name="description" content="GANTI_DENGAN_DESKRIPSI_UNIK_HALAMAN_FACILITIES_MAKS_155_KARAKTER" />
```
Yang diganti: hanya nilai `content`. Perbarui juga kunci `meta.facilities.desc` di `assets/js/translations.js`.
Pemeriksaan: buka *View Page Source*, pastikan muncul satu kali dan sesuai isi halaman.

**C. Canonical URL**
File: `pages/fasilitas.html`
Cari dengan Ctrl+F: `rel="canonical"`

KODE SAAT INI:
```html
<link rel="canonical" href="https://laukloka.example/pages/fasilitas.html" />
```

KODE PENGGANTI:
```html
<link rel="canonical" href="https://GANTI_DENGAN_DOMAIN_FINAL/pages/fasilitas.html" />
```
Yang diganti: domain `laukloka.example` menjadi domain produksi final Anda dengan HTTPS.
Pemeriksaan: pastikan URL canonical dapat dibuka dan mengarah ke halaman ini sendiri.

**D. Meta Robots**
File: `pages/fasilitas.html`
Cari dengan Ctrl+F: `name="robots"`

KODE SAAT INI:
```html
<meta name="robots" content="index, follow" />
```

KODE PENGGANTI (tetap izinkan indeks untuk halaman produksi):
```html
<meta name="robots" content="index, follow" />
```
Yang diganti: jangan ubah menjadi `noindex` pada halaman produksi kecuali memang ingin menyembunyikan halaman tersebut dari mesin pencari.
Pemeriksaan: pastikan tidak ada kata `noindex` atau `nofollow` pada halaman publik.

**E. Open Graph**
File: `pages/fasilitas.html`
Cari dengan Ctrl+F: `property="og:title"`

KODE SAAT INI:
```html
<meta property="og:type" content="website" />
<meta property="og:site_name" content="Lauk Loka" />
<meta property="og:title" content="Fasilitas Restoran — Lauk Loka" />
<meta property="og:description" content="Informasi Wi-Fi, area parkir, aksesibilitas kursi roda, ruang keluarga, metode pembayaran, dan pertanyaan umum." />
<meta property="og:url" content="https://laukloka.example/pages/fasilitas.html" />
<meta property="og:image" content="https://laukloka.example/assets/images/lauk-loka-ruang-privat.jpg" />
<meta property="og:locale" content="id_ID" />
```

KODE PENGGANTI:
```html
<meta property="og:type" content="website" />
<meta property="og:site_name" content="GANTI_DENGAN_NAMA_BRAND" />
<meta property="og:title" content="GANTI_DENGAN_JUDUL_HALAMAN_FACILITIES — GANTI_DENGAN_NAMA_BRAND" />
<meta property="og:description" content="GANTI_DENGAN_DESKRIPSI_UNIK_HALAMAN_FACILITIES" />
<meta property="og:url" content="https://GANTI_DENGAN_DOMAIN_FINAL/pages/fasilitas.html" />
<meta property="og:image" content="https://GANTI_DENGAN_DOMAIN_FINAL/assets/images/lauk-loka-ruang-privat.jpg" />
<meta property="og:locale" content="id_ID" />
```
Yang diganti: nilai `content` pada setiap tag `og:*` (terutama domain dan nama brand). Gambar `og:image` wajib URL publik HTTPS.
Pemeriksaan: uji URL publik dengan pratinjau tautan WhatsApp / Facebook Sharing Debugger.

**F. Twitter/X Card**
File: `pages/fasilitas.html`
Cari dengan Ctrl+F: `name="twitter:card"`

KODE SAAT INI:
```html
<meta name="twitter:card" content="summary_large_image" />
<meta name="twitter:title" content="Fasilitas Restoran — Lauk Loka" />
<meta name="twitter:description" content="Informasi Wi-Fi, area parkir, aksesibilitas kursi roda, ruang keluarga, metode pembayaran, dan pertanyaan umum." />
<meta name="twitter:image" content="https://laukloka.example/assets/images/lauk-loka-ruang-privat.jpg" />
```

KODE PENGGANTI:
```html
<meta name="twitter:card" content="summary_large_image" />
<meta name="twitter:title" content="GANTI_DENGAN_JUDUL_HALAMAN_FACILITIES — GANTI_DENGAN_NAMA_BRAND" />
<meta name="twitter:description" content="GANTI_DENGAN_DESKRIPSI_UNIK_HALAMAN_FACILITIES" />
<meta name="twitter:image" content="https://GANTI_DENGAN_DOMAIN_FINAL/assets/images/lauk-loka-ruang-privat.jpg" />
```
Yang diganti: nilai `content` pada `twitter:title`, `twitter:description`, dan `twitter:image`. Pertahankan `summary_large_image`.
Pemeriksaan: pastikan URL gambar `twitter:image` dapat diakses di browser tanpa error 404.

**G. Heading Utama (H1)**
File: `pages/fasilitas.html`
Cari dengan Ctrl+F: `<h1`

KODE SAAT INI:
```html
<h1 data-i18n="facilities.title">Dirancang Nyaman dari Parkir Hingga Pembayaran</h1>
```

KODE PENGGANTI:
```html
<h1 data-i18n="facilities.title">GANTI_DENGAN_HEADING_UTAMA_HALAMAN_FACILITIES</h1>
```
Yang diganti: hanya teks di dalam tag `<h1>` (dan sinkronkan kunci `data-i18n` yang sama di `assets/js/translations.js` untuk ID & EN). Pertahankan satu `<h1>` per halaman.
Pemeriksaan: pastikan halaman hanya memiliki 1 elemen `<h1>` dan urutan heading `h1` → `h2` → `h3` logis.

**H. Gambar & Alt Text (Contoh Pertama di Halaman)**
File: `pages/fasilitas.html`
Cari dengan Ctrl+F: `<img src="`

KODE SAAT INI:
```html
<img src="../assets/images/lauk-loka-ruang-privat.jpg" width="1376" height="768" alt="Suasana Ruang Privat Soga dengan akses taman" loading="lazy" decoding="async" />
```

KODE PENGGANTI:
```html
<img src="../assets/images/lauk-loka-ruang-privat.jpg" width="1376" height="768" alt="GANTI_DENGAN_DESKRIPSI_AKURAT_FOTO" loading="lazy" decoding="async" />
```
Yang diganti: hanya nilai `alt` (dan `src` bila Anda mengganti nama file gambar). Pertahankan `width`, `height`, `loading`, dan `decoding`.
Pemeriksaan: pastikan gambar tampil normal dan teks `alt` menggambarkan isi foto secara akurat.

**I. Structured Data / JSON-LD**
File: `pages/fasilitas.html` — **TIDAK DIGUNAKAN** (schema utama `Restaurant` dipusatkan di `index.html`).

**J. Favicon**
File: `pages/fasilitas.html`
Cari dengan Ctrl+F: `rel="icon"`

KODE SAAT INI:
```html
<link rel="icon" type="image/svg+xml" href="../favicon.svg" />
```

KODE PENGGANTI (bila mengganti nama/format favicon):
```html
<link rel="icon" type="image/svg+xml" href="../favicon.svg" />
```
Yang diganti: file `favicon.svg` di root folder (atau ubah `href` jika Anda memakai `.png`/`.ico`).
Pemeriksaan: cek ikon kecil di tab browser setelah melakukan hard refresh.

**K. Breadcrumb & Tautan Internal**
File: `pages/fasilitas.html`
Cari dengan Ctrl+F: `class="breadcrumb"`

KODE SAAT INI:
```html
<nav class="breadcrumb" aria-label="Breadcrumb">
            <a href="../index.html" data-i18n="common.breadcrumb_home">Beranda</a>
            <span aria-hidden="true">/</span>
            <span data-i18n="nav.facilities">Fasilitas</span>
          </nav>
```

KODE PENGGANTI (pertahankan path relatif jika nama file tidak berubah):
```html
<nav class="breadcrumb" aria-label="Breadcrumb">
            <a href="../index.html" data-i18n="common.breadcrumb_home">Beranda</a>
            <span aria-hidden="true">/</span>
            <span data-i18n="nav.facilities">Fasilitas</span>
          </nav>
```
Yang diganti: hanya atribut `href` jika Anda mengubah nama file halaman di folder `pages/`.
Pemeriksaan: klik tautan breadcrumb dan pastikan kembali ke halaman tujuan tanpa error 404.
#### Halaman: Reservasi Meja (`pages/reservasi.html`)

**A. Title Tag**
File: `pages/reservasi.html`
Cari dengan Ctrl+F: `<title>`

KODE SAAT INI:
```html
<title>Reservasi Meja — Lauk Loka</title>
```

KODE PENGGANTI:
```html
<title>GANTI_DENGAN_JUDUL_HALAMAN_RESERVE — GANTI_DENGAN_NAMA_BRAND</title>
```
Yang diganti: teks di antara `<title>` dan `</title>` (unik untuk halaman ini, hindari menumpuk kata kunci). Catatan: judul juga diperbarui saat bahasa beralih via `assets/js/translations.js` pada kunci `meta.reserve.title`.
Pemeriksaan: buka halaman di browser, cek judul tab, dan lihat *View Page Source* pastikan hanya ada satu tag `<title>`.

**B. Meta Description**
File: `pages/reservasi.html`
Cari dengan Ctrl+F: `name="description"`

KODE SAAT INI:
```html
<meta name="description" content="Panduan reservasi, pilihan area duduk, jam layanan, lokasi peta, dan formulir permintaan reservasi meja Lauk Loka." />
```

KODE PENGGANTI:
```html
<meta name="description" content="GANTI_DENGAN_DESKRIPSI_UNIK_HALAMAN_RESERVE_MAKS_155_KARAKTER" />
```
Yang diganti: hanya nilai `content`. Perbarui juga kunci `meta.reserve.desc` di `assets/js/translations.js`.
Pemeriksaan: buka *View Page Source*, pastikan muncul satu kali dan sesuai isi halaman.

**C. Canonical URL**
File: `pages/reservasi.html`
Cari dengan Ctrl+F: `rel="canonical"`

KODE SAAT INI:
```html
<link rel="canonical" href="https://laukloka.example/pages/reservasi.html" />
```

KODE PENGGANTI:
```html
<link rel="canonical" href="https://GANTI_DENGAN_DOMAIN_FINAL/pages/reservasi.html" />
```
Yang diganti: domain `laukloka.example` menjadi domain produksi final Anda dengan HTTPS.
Pemeriksaan: pastikan URL canonical dapat dibuka dan mengarah ke halaman ini sendiri.

**D. Meta Robots**
File: `pages/reservasi.html`
Cari dengan Ctrl+F: `name="robots"`

KODE SAAT INI:
```html
<meta name="robots" content="index, follow" />
```

KODE PENGGANTI (tetap izinkan indeks untuk halaman produksi):
```html
<meta name="robots" content="index, follow" />
```
Yang diganti: jangan ubah menjadi `noindex` pada halaman produksi kecuali memang ingin menyembunyikan halaman tersebut dari mesin pencari.
Pemeriksaan: pastikan tidak ada kata `noindex` atau `nofollow` pada halaman publik.

**E. Open Graph**
File: `pages/reservasi.html`
Cari dengan Ctrl+F: `property="og:title"`

KODE SAAT INI:
```html
<meta property="og:type" content="website" />
<meta property="og:site_name" content="Lauk Loka" />
<meta property="og:title" content="Reservasi Meja — Lauk Loka" />
<meta property="og:description" content="Panduan reservasi, pilihan area duduk, jam layanan, lokasi peta, dan formulir permintaan reservasi meja Lauk Loka." />
<meta property="og:url" content="https://laukloka.example/pages/reservasi.html" />
<meta property="og:image" content="https://laukloka.example/assets/images/lauk-loka-ruang-privat.jpg" />
<meta property="og:locale" content="id_ID" />
```

KODE PENGGANTI:
```html
<meta property="og:type" content="website" />
<meta property="og:site_name" content="GANTI_DENGAN_NAMA_BRAND" />
<meta property="og:title" content="GANTI_DENGAN_JUDUL_HALAMAN_RESERVE — GANTI_DENGAN_NAMA_BRAND" />
<meta property="og:description" content="GANTI_DENGAN_DESKRIPSI_UNIK_HALAMAN_RESERVE" />
<meta property="og:url" content="https://GANTI_DENGAN_DOMAIN_FINAL/pages/reservasi.html" />
<meta property="og:image" content="https://GANTI_DENGAN_DOMAIN_FINAL/assets/images/lauk-loka-ruang-privat.jpg" />
<meta property="og:locale" content="id_ID" />
```
Yang diganti: nilai `content` pada setiap tag `og:*` (terutama domain dan nama brand). Gambar `og:image` wajib URL publik HTTPS.
Pemeriksaan: uji URL publik dengan pratinjau tautan WhatsApp / Facebook Sharing Debugger.

**F. Twitter/X Card**
File: `pages/reservasi.html`
Cari dengan Ctrl+F: `name="twitter:card"`

KODE SAAT INI:
```html
<meta name="twitter:card" content="summary_large_image" />
<meta name="twitter:title" content="Reservasi Meja — Lauk Loka" />
<meta name="twitter:description" content="Panduan reservasi, pilihan area duduk, jam layanan, lokasi peta, dan formulir permintaan reservasi meja Lauk Loka." />
<meta name="twitter:image" content="https://laukloka.example/assets/images/lauk-loka-ruang-privat.jpg" />
```

KODE PENGGANTI:
```html
<meta name="twitter:card" content="summary_large_image" />
<meta name="twitter:title" content="GANTI_DENGAN_JUDUL_HALAMAN_RESERVE — GANTI_DENGAN_NAMA_BRAND" />
<meta name="twitter:description" content="GANTI_DENGAN_DESKRIPSI_UNIK_HALAMAN_RESERVE" />
<meta name="twitter:image" content="https://GANTI_DENGAN_DOMAIN_FINAL/assets/images/lauk-loka-ruang-privat.jpg" />
```
Yang diganti: nilai `content` pada `twitter:title`, `twitter:description`, dan `twitter:image`. Pertahankan `summary_large_image`.
Pemeriksaan: pastikan URL gambar `twitter:image` dapat diakses di browser tanpa error 404.

**G. Heading Utama (H1)**
File: `pages/reservasi.html`
Cari dengan Ctrl+F: `<h1`

KODE SAAT INI:
```html
<h1 data-i18n="reserve.title">Susun Permintaan Reservasi Meja Anda</h1>
```

KODE PENGGANTI:
```html
<h1 data-i18n="reserve.title">GANTI_DENGAN_HEADING_UTAMA_HALAMAN_RESERVE</h1>
```
Yang diganti: hanya teks di dalam tag `<h1>` (dan sinkronkan kunci `data-i18n` yang sama di `assets/js/translations.js` untuk ID & EN). Pertahankan satu `<h1>` per halaman.
Pemeriksaan: pastikan halaman hanya memiliki 1 elemen `<h1>` dan urutan heading `h1` → `h2` → `h3` logis.

**H. Gambar & Alt Text (Contoh Pertama di Halaman)**
File: `pages/reservasi.html`
Cari dengan Ctrl+F: `<img src="`

KODE SAAT INI:
```html
<img src="../assets/images/lauk-loka-ruang-privat.jpg" width="1376" height="768" alt="Area Ruang Privat Soga untuk reservasi kelompok" loading="lazy" decoding="async" />
```

KODE PENGGANTI:
```html
<img src="../assets/images/lauk-loka-ruang-privat.jpg" width="1376" height="768" alt="GANTI_DENGAN_DESKRIPSI_AKURAT_FOTO" loading="lazy" decoding="async" />
```
Yang diganti: hanya nilai `alt` (dan `src` bila Anda mengganti nama file gambar). Pertahankan `width`, `height`, `loading`, dan `decoding`.
Pemeriksaan: pastikan gambar tampil normal dan teks `alt` menggambarkan isi foto secara akurat.

**I. Structured Data / JSON-LD**
File: `pages/reservasi.html` — **TIDAK DIGUNAKAN** (schema utama `Restaurant` dipusatkan di `index.html`).

**J. Favicon**
File: `pages/reservasi.html`
Cari dengan Ctrl+F: `rel="icon"`

KODE SAAT INI:
```html
<link rel="icon" type="image/svg+xml" href="../favicon.svg" />
```

KODE PENGGANTI (bila mengganti nama/format favicon):
```html
<link rel="icon" type="image/svg+xml" href="../favicon.svg" />
```
Yang diganti: file `favicon.svg` di root folder (atau ubah `href` jika Anda memakai `.png`/`.ico`).
Pemeriksaan: cek ikon kecil di tab browser setelah melakukan hard refresh.

**K. Breadcrumb & Tautan Internal**
File: `pages/reservasi.html`
Cari dengan Ctrl+F: `class="breadcrumb"`

KODE SAAT INI:
```html
<nav class="breadcrumb" aria-label="Breadcrumb">
            <a href="../index.html" data-i18n="common.breadcrumb_home">Beranda</a>
            <span aria-hidden="true">/</span>
            <span data-i18n="nav.reserve">Reservasi</span>
          </nav>
```

KODE PENGGANTI (pertahankan path relatif jika nama file tidak berubah):
```html
<nav class="breadcrumb" aria-label="Breadcrumb">
            <a href="../index.html" data-i18n="common.breadcrumb_home">Beranda</a>
            <span aria-hidden="true">/</span>
            <span data-i18n="nav.reserve">Reservasi</span>
          </nav>
```
Yang diganti: hanya atribut `href` jika Anda mengubah nama file halaman di folder `pages/`.
Pemeriksaan: klik tautan breadcrumb dan pastikan kembali ke halaman tujuan tanpa error 404.
#### Halaman: Catering & Acara (`pages/catering-acara.html`)

**A. Title Tag**
File: `pages/catering-acara.html`
Cari dengan Ctrl+F: `<title>`

KODE SAAT INI:
```html
<title>Catering &amp; Acara — Lauk Loka</title>
```

KODE PENGGANTI:
```html
<title>GANTI_DENGAN_JUDUL_HALAMAN_CATERING — GANTI_DENGAN_NAMA_BRAND</title>
```
Yang diganti: teks di antara `<title>` dan `</title>` (unik untuk halaman ini, hindari menumpuk kata kunci). Catatan: judul juga diperbarui saat bahasa beralih via `assets/js/translations.js` pada kunci `meta.catering.title`.
Pemeriksaan: buka halaman di browser, cek judul tab, dan lihat *View Page Source* pastikan hanya ada satu tag `<title>`.

**B. Meta Description**
File: `pages/catering-acara.html`
Cari dengan Ctrl+F: `name="description"`

KODE SAAT INI:
```html
<meta name="description" content="Paket catering modern, jamuan acara privat 20–250 tamu, pilihan susunan lauk, dan formulir permintaan penawaran." />
```

KODE PENGGANTI:
```html
<meta name="description" content="GANTI_DENGAN_DESKRIPSI_UNIK_HALAMAN_CATERING_MAKS_155_KARAKTER" />
```
Yang diganti: hanya nilai `content`. Perbarui juga kunci `meta.catering.desc` di `assets/js/translations.js`.
Pemeriksaan: buka *View Page Source*, pastikan muncul satu kali dan sesuai isi halaman.

**C. Canonical URL**
File: `pages/catering-acara.html`
Cari dengan Ctrl+F: `rel="canonical"`

KODE SAAT INI:
```html
<link rel="canonical" href="https://laukloka.example/pages/catering-acara.html" />
```

KODE PENGGANTI:
```html
<link rel="canonical" href="https://GANTI_DENGAN_DOMAIN_FINAL/pages/catering-acara.html" />
```
Yang diganti: domain `laukloka.example` menjadi domain produksi final Anda dengan HTTPS.
Pemeriksaan: pastikan URL canonical dapat dibuka dan mengarah ke halaman ini sendiri.

**D. Meta Robots**
File: `pages/catering-acara.html`
Cari dengan Ctrl+F: `name="robots"`

KODE SAAT INI:
```html
<meta name="robots" content="index, follow" />
```

KODE PENGGANTI (tetap izinkan indeks untuk halaman produksi):
```html
<meta name="robots" content="index, follow" />
```
Yang diganti: jangan ubah menjadi `noindex` pada halaman produksi kecuali memang ingin menyembunyikan halaman tersebut dari mesin pencari.
Pemeriksaan: pastikan tidak ada kata `noindex` atau `nofollow` pada halaman publik.

**E. Open Graph**
File: `pages/catering-acara.html`
Cari dengan Ctrl+F: `property="og:title"`

KODE SAAT INI:
```html
<meta property="og:type" content="website" />
<meta property="og:site_name" content="Lauk Loka" />
<meta property="og:title" content="Catering &amp; Acara — Lauk Loka" />
<meta property="og:description" content="Paket catering modern, jamuan acara privat 20–250 tamu, pilihan susunan lauk, dan formulir permintaan penawaran." />
<meta property="og:url" content="https://laukloka.example/pages/catering-acara.html" />
<meta property="og:image" content="https://laukloka.example/assets/images/lauk-loka-catering.jpg" />
<meta property="og:locale" content="id_ID" />
```

KODE PENGGANTI:
```html
<meta property="og:type" content="website" />
<meta property="og:site_name" content="GANTI_DENGAN_NAMA_BRAND" />
<meta property="og:title" content="GANTI_DENGAN_JUDUL_HALAMAN_CATERING — GANTI_DENGAN_NAMA_BRAND" />
<meta property="og:description" content="GANTI_DENGAN_DESKRIPSI_UNIK_HALAMAN_CATERING" />
<meta property="og:url" content="https://GANTI_DENGAN_DOMAIN_FINAL/pages/catering-acara.html" />
<meta property="og:image" content="https://GANTI_DENGAN_DOMAIN_FINAL/assets/images/lauk-loka-catering.jpg" />
<meta property="og:locale" content="id_ID" />
```
Yang diganti: nilai `content` pada setiap tag `og:*` (terutama domain dan nama brand). Gambar `og:image` wajib URL publik HTTPS.
Pemeriksaan: uji URL publik dengan pratinjau tautan WhatsApp / Facebook Sharing Debugger.

**F. Twitter/X Card**
File: `pages/catering-acara.html`
Cari dengan Ctrl+F: `name="twitter:card"`

KODE SAAT INI:
```html
<meta name="twitter:card" content="summary_large_image" />
<meta name="twitter:title" content="Catering &amp; Acara — Lauk Loka" />
<meta name="twitter:description" content="Paket catering modern, jamuan acara privat 20–250 tamu, pilihan susunan lauk, dan formulir permintaan penawaran." />
<meta name="twitter:image" content="https://laukloka.example/assets/images/lauk-loka-catering.jpg" />
```

KODE PENGGANTI:
```html
<meta name="twitter:card" content="summary_large_image" />
<meta name="twitter:title" content="GANTI_DENGAN_JUDUL_HALAMAN_CATERING — GANTI_DENGAN_NAMA_BRAND" />
<meta name="twitter:description" content="GANTI_DENGAN_DESKRIPSI_UNIK_HALAMAN_CATERING" />
<meta name="twitter:image" content="https://GANTI_DENGAN_DOMAIN_FINAL/assets/images/lauk-loka-catering.jpg" />
```
Yang diganti: nilai `content` pada `twitter:title`, `twitter:description`, dan `twitter:image`. Pertahankan `summary_large_image`.
Pemeriksaan: pastikan URL gambar `twitter:image` dapat diakses di browser tanpa error 404.

**G. Heading Utama (H1)**
File: `pages/catering-acara.html`
Cari dengan Ctrl+F: `<h1`

KODE SAAT INI:
```html
<h1 data-i18n="catering.title">Jamuan Acara Privat &amp; Catering Meja Nusantara</h1>
```

KODE PENGGANTI:
```html
<h1 data-i18n="catering.title">GANTI_DENGAN_HEADING_UTAMA_HALAMAN_CATERING</h1>
```
Yang diganti: hanya teks di dalam tag `<h1>` (dan sinkronkan kunci `data-i18n` yang sama di `assets/js/translations.js` untuk ID & EN). Pertahankan satu `<h1>` per halaman.
Pemeriksaan: pastikan halaman hanya memiliki 1 elemen `<h1>` dan urutan heading `h1` → `h2` → `h3` logis.

**H. Gambar & Alt Text (Contoh Pertama di Halaman)**
File: `pages/catering-acara.html`
Cari dengan Ctrl+F: `<img src="`

KODE SAAT INI:
```html
<img src="../assets/images/lauk-loka-catering.jpg" width="1376" height="768" alt="Meja jamuan catering Lauk Loka lengkap dengan tumpeng dan lauk berbagi" loading="lazy" decoding="async" />
```

KODE PENGGANTI:
```html
<img src="../assets/images/lauk-loka-catering.jpg" width="1376" height="768" alt="GANTI_DENGAN_DESKRIPSI_AKURAT_FOTO" loading="lazy" decoding="async" />
```
Yang diganti: hanya nilai `alt` (dan `src` bila Anda mengganti nama file gambar). Pertahankan `width`, `height`, `loading`, dan `decoding`.
Pemeriksaan: pastikan gambar tampil normal dan teks `alt` menggambarkan isi foto secara akurat.

**I. Structured Data / JSON-LD**
File: `pages/catering-acara.html` — **TIDAK DIGUNAKAN** (schema utama `Restaurant` dipusatkan di `index.html`).

**J. Favicon**
File: `pages/catering-acara.html`
Cari dengan Ctrl+F: `rel="icon"`

KODE SAAT INI:
```html
<link rel="icon" type="image/svg+xml" href="../favicon.svg" />
```

KODE PENGGANTI (bila mengganti nama/format favicon):
```html
<link rel="icon" type="image/svg+xml" href="../favicon.svg" />
```
Yang diganti: file `favicon.svg` di root folder (atau ubah `href` jika Anda memakai `.png`/`.ico`).
Pemeriksaan: cek ikon kecil di tab browser setelah melakukan hard refresh.

**K. Breadcrumb & Tautan Internal**
File: `pages/catering-acara.html`
Cari dengan Ctrl+F: `class="breadcrumb"`

KODE SAAT INI:
```html
<nav class="breadcrumb" aria-label="Breadcrumb">
            <a href="../index.html" data-i18n="common.breadcrumb_home">Beranda</a>
            <span aria-hidden="true">/</span>
            <span data-i18n="nav.catering">Catering &amp; Acara</span>
          </nav>
```

KODE PENGGANTI (pertahankan path relatif jika nama file tidak berubah):
```html
<nav class="breadcrumb" aria-label="Breadcrumb">
            <a href="../index.html" data-i18n="common.breadcrumb_home">Beranda</a>
            <span aria-hidden="true">/</span>
            <span data-i18n="nav.catering">Catering &amp; Acara</span>
          </nav>
```
Yang diganti: hanya atribut `href` jika Anda mengubah nama file halaman di folder `pages/`.
Pemeriksaan: klik tautan breadcrumb dan pastikan kembali ke halaman tujuan tanpa error 404.


---

## 8. Technical SEO & Search Engine

- **`sitemap.xml`:** `WAJIB DIGANTI` — Ganti seluruh `https://laukloka.example/` dengan domain final HTTPS.
- **`robots.txt`:** `WAJIB DIGANTI` — Ganti baris `Sitemap: https://laukloka.example/sitemap.xml` dengan domain final.
- **Google Search Console & Google Business Profile:** `BUTUH PIHAK KETIGA` — Belum terhubung. Verifikasi kepemilikan domain secara mandiri lalu kirim URL `sitemap.xml` final.

## 9. Analytics & Tracking

- **Google Analytics 4 / GTM / Meta Pixel:** `TIDAK DIGUNAKAN` pada website ini (tidak ada ID palsu yang dipasang).

## 10. Fitur, Formulir, dan Integrasi

- **Status Formulir Reservasi & Catering:** **Frontend-only / BELUM AKTIF sebagai booking otomatis.** Data tidak dikirim ke database atau email; skrip hanya menyusun ringkasan di layar untuk diteruskan manual lewat WhatsApp.
- Lihat rincian lengkap di `KONFIGURASI_DAN_INTEGRASI.md`.

## 11. Keamanan, Privasi & Legal

- Tidak ada kredensial, secret key, atau API key privat di file frontend.
- Pastikan SSL/HTTPS aktif pada hosting produksi.
- Halaman Kebijakan Privasi / Syarat & Ketentuan belum dibuat khusus karena tidak ada penyimpanan database pengguna; tambahkan draft resmi bila pelanggan mulai mengumpulkan data melalui layanan pihak ketiga.

## 12. Performa & Aksesibilitas

- Seluruh `<img>` dilengkapi atribut `width`, `height`, `alt`, `decoding="async"`, dan `loading="lazy"` (kecuali gambar utama *above-the-fold* yang menggunakan `loading="eager"`).
- Opsional: kompres atau konversi file `.jpg` di `assets/images/` ke `.webp` untuk kecepatan muat lebih optimal.
- Fokus keyboard (`:focus-visible`), `skip-link`, `aria-label`, dan `prefers-reduced-motion` sudah dikonfigurasi.

## 13. Domain, Hosting & Publikasi

- Daftar file yang wajib diperbarui saat domain berubah: seluruh **10 file HTML** (`canonical`, `og:url`, `og:image`, `twitter:image`, dan JSON-LD di `index.html`), `sitemap.xml`, serta `robots.txt`.
- Domain `.com` belum termasuk dalam paket; hosting mengikuti ketentuan paket resmi (gratis 3 bulan melalui layanan yang mendukung).

## 14. Pemeriksaan & Serah Terima

Gunakan daftar periksa lengkap di file `CHECKLIST_SEBELUM_PUBLIKASI.md` sebelum website diserahkan atau dipublikasikan.
