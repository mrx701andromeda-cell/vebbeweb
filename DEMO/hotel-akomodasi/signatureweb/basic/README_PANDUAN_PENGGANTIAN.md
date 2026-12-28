# Panduan Penggantian Konten, Aset & SEO — Nirmala Inn (D075)

Panduan praktis berbahasa Indonesia untuk mengganti seluruh data demo **Nirmala Inn** menjadi website hotel/akomodasi milik pelanggan. Setiap potongan **KODE SAAT INI** disalin langsung dari file aktual di dalam ZIP ini.

## Ringkasan Status Penggantian

| Item / Bagian | Status | Data yang Disiapkan | Lokasi File Aktual | Cara Mengganti | Pemeriksaan |
| --- | --- | --- | --- | --- | --- |
| Identitas brand, WA, email, alamat, sosmed | WAJIB DIGANTI | Nama brand, WA `628...`, email, alamat, link sosmed | `assets/js/translations.js` (`NIRMALA_CONFIG`) | Ubah nilai di dalam objek konfigurasi | Klik tombol WA, email, dan cek teks footer |
| Data 4 tipe kamar & harga estimasi | WAJIB DIGANTI | Nama, luas, kapasitas, ranjang, tarif, fasilitas | `assets/js/translations.js` (`NIRMALA_ROOMS`) | Sunting properti kamar ID & EN | Buka `pages/detail-kamar.html` dan uji kalkulator |
| Teks bilingual seluruh 8 halaman | WAJIB DIGANTI | Copy resmi Bahasa Indonesia & Inggris | `assets/js/translations.js` (`NIRMALA_I18N`) | Sunting pasangan kunci `id` dan `en` | Uji tombol `ID` ↔ `EN` di semua 8 halaman |
| 10 foto lokal hotel | WAJIB DIGANTI | 10 foto properti resmi / berlisensi | `assets/images/01-...` s/d `10-...` | Timpa file dengan nama sama (atau ubah path HTML & JS) | Cek tampilan di semua halaman & Lightbox |
| Google Maps Embed (`<iframe>`) | WAJIB DIGANTI | URL embed Google Maps resmi | `index.html`, `pages/pengalaman-aktivitas.html` | Ganti atribut `src` dan `title` | Cek pin peta di bagian `#kontak` |
| Meta SEO, OG, Twitter, Canonical & JSON-LD | WAJIB DIGANTI | Domain final, judul & deskripsi unik per halaman | 8 file HTML, `sitemap.xml`, `robots.txt` | Ikuti Bagian D & E verbatim di bawah | Periksa `<head>` dengan View Page Source |
| Favicon (`favicon.svg`) | OPSIONAL | Logo ikon SVG/PNG resmi | `favicon.svg` + 8 file HTML | Timpa `favicon.svg` | Refresh browser & cek tab ikon |
| Booking Engine / Payment Gateway | TIDAK DIGUNAKAN | Layanan pihak ketiga | Tidak ada di paket ini | Pengembangan tambahan terpisah | — |
| Google Analytics / Meta Pixel | TIDAK DIGUNAKAN | Measurement ID pemilik | Belum dipasang | Tambahkan snippet di `<head>` bila diperlukan | — |

## A. Penggantian Identitas, Kontak, Kamar & Bahasa (`assets/js/translations.js`)

### 1. `window.NIRMALA_CONFIG` (Kontak, WhatsApp, Alamat & Media Sosial)

- **Lokasi file:** `NIRMALA_INN_WEBSITE/assets/js/translations.js`

- **Cari dengan Ctrl+F:** `window.NIRMALA_CONFIG`

- **KODE SAAT INI:**
```js
window.NIRMALA_CONFIG = {
  brand: 'Nirmala Inn',
  whatsapp: '6281234567890',
  phoneDisplay: '+62 812-3456-7890',
  email: 'reservasi@nirmalainn.example',
  address: {
    id: 'Jl. Setiabudi No. 88, Bandung, Jawa Barat 40141 (Alamat Demo)',
    en: 'Jl. Setiabudi No. 88, Bandung, West Java 40141 (Demo Address)'
  },
  hours: {
    id: 'Resepsionis 24 Jam · Check-in 14.00 · Check-out 12.00',
    en: '24-Hour Front Desk · Check-in 2:00 PM · Check-out 12:00 PM'
  },
  socials: {
    instagram: 'https://instagram.com/nirmalainn.example',
    tiktok: 'https://tiktok.com/@nirmalainn.example',
    facebook: 'https://facebook.com/nirmalainn.example',
    maps: 'https://maps.google.com/?q=Setiabudi+Bandung'
  },
  waTemplates: {
    general: {
      id: 'Halo Nirmala Inn, saya ingin menanyakan ketersediaan kamar dan informasi menginap (demo).',
      en: 'Hello Nirmala Inn, I would like to ask about room availability and stay information (demo).'
    },
    dining: {
      id: 'Halo Nirmala Inn, saya ingin reservasi meja di Biru Bistro & Resto (demo).',
      en: 'Hello Nirmala Inn, I would like to reserve a table at Biru Bistro & Resto (demo).'
    },
    package: {
      id: 'Halo Nirmala Inn, saya tertarik dengan paket menginap yang tampil di website (demo).',
      en: 'Hello Nirmala Inn, I am interested in the stay packages featured on your website (demo).'
    },
    event: {
      id: 'Halo Nirmala Inn, saya ingin berdiskusi mengenai penggunaan ruang pertemuan atau acara (demo).',
      en: 'Hello Nirmala Inn, I would like to inquire about meeting room or event bookings (demo).'
    }
  }
};
```

- **Yang diganti:** `brand`, `whatsapp` (format angka saja, awalan `62`), `phoneDisplay`, `email`, `address`, `hours`, `socials`, dan pesan awal `waTemplates`. Jangan menghapus nama properti/kuncinya.

- **Pemeriksaan:** Muat ulang halaman lalu klik tombol WhatsApp di header, hero, kartu paket, dan footer.

### 2. Data 4 Tipe Kamar (`window.NIRMALA_ROOMS`) & Kamus Bilingual (`window.NIRMALA_I18N`)

- **Lokasi file:** `NIRMALA_INN_WEBSITE/assets/js/translations.js`

- **Cari dengan Ctrl+F:** `window.NIRMALA_ROOMS` dan `window.NIRMALA_I18N`

- **Aturan penting:** Pertahankan seluruh 4 kunci objek (`deluxe`, `twin`, `corner`, `suite`) dan pastikan setiap kunci teks di objek `id` juga ada di objek `en`. Jangan lupa menyelaraskan teks statis cadangan (fallback) pada `index.html`, `pages/tipe-kamar.html`, `pages/restoran-dining.html`, dan `pages/paket-menginap.html`.

## B. Penggantian 10 Aset Foto Lokal (`assets/images/`)

| No | Nama File | Fungsi Utama | Rasio Disarankan | Status |
| --- | --- | --- | --- | --- |
| 01 | `01-hero-hotel-lobby.jpg` | Hero Beranda & OG Image Tentang | 3:2 / 16:10 (1400×933) | WAJIB DIGANTI |
| 02 | `02-room-deluxe-king.jpg` | Nirmala Grand Suite & OG Paket | 4:3 (1200×900) | WAJIB DIGANTI |
| 03 | `03-room-twin-city.jpg` | Cobalt Twin Deluxe & OG Tipe Kamar | 4:3 (1200×900) | WAJIB DIGANTI |
| 04 | `04-room-executive-suite.jpg` | Skyline Deluxe King & OG Detail Kamar | 3:2 (1200×800) | WAJIB DIGANTI |
| 05 | `05-room-family-corner.jpg` | Signature Corner King | 4:3 (1200×900) | WAJIB DIGANTI |
| 06 | `06-facility-rooftop-pool.jpg` | Kolam Renang Malam & OG Fasilitas | 1:1 / 4:3 (1200×1200) | WAJIB DIGANTI |
| 07 | `07-facility-restaurant-dining.jpg` | Biru Bistro & Resto & OG Dining | 3:2 (1200×800) | WAJIB DIGANTI |
| 08 | `08-facility-spa-lounge.jpg` | Nala Wellness Spa & OG Pengalaman | 3:2 (1200×800) | WAJIB DIGANTI |
| 09 | `09-facility-fitness-gym.jpg` | Studio Kebugaran | 3:2 (1200×800) | WAJIB DIGANTI |
| 10 | `10-facility-meeting-hall.jpg` | Ruang Pertemuan Kota (Boardroom) | 4:3 (1200×900) | WAJIB DIGANTI |

Catatan lisensi: foto demo saat ini diunduh dari Unsplash (lisensi bebas pakai Unsplash License). Sebelum publikasi komersial pelanggan, disarankan mengganti seluruh file dengan foto properti asli milik pelanggan tanpa menambah jumlah melebihi batas **10 foto**.

## C. Penggantian Google Maps Embed & Favicon

### 1. Google Maps Embed (`<iframe>`)

- **Lokasi file:** `NIRMALA_INN_WEBSITE/index.html` dan `NIRMALA_INN_WEBSITE/pages/pengalaman-aktivitas.html`

- **Cari dengan Ctrl+F:** `maps.google.com/maps?q=Setiabudi`

- **KODE SAAT INI:**
```html
<iframe
                src="https://maps.google.com/maps?q=Setiabudi%20Bandung&amp;t=&amp;z=15&amp;ie=UTF8&amp;iwloc=&amp;output=embed"
                loading="lazy"
                referrerpolicy="no-referrer-when-downgrade"
                data-i18n-title="contact.mapTitle"
                title="Peta lokasi demo Nirmala Inn di kawasan Setiabudi, Bandung">
              </iframe>
```

- **Posisi pemasangan:** Ganti langsung di dalam `<div class="map-frame">` pada kedua file.

- **KODE PENGGANTI:**
```html
<iframe
                src="https://maps.google.com/maps?q=GANTI_DENGAN_ALAMAT_RESMI_HOTEL&amp;t=&amp;z=16&amp;ie=UTF8&amp;iwloc=&amp;output=embed"
                loading="lazy"
                referrerpolicy="no-referrer-when-downgrade"
                data-i18n-title="contact.mapTitle"
                title="Peta lokasi resmi GANTI_NAMA_HOTEL">
              </iframe>
```

- **Yang boleh / tidak boleh diubah:** Ganti `src` dan `title`; pertahankan `loading="lazy"` dan `referrerpolicy`.

- **Pemeriksaan:** Gulir ke bagian `#kontak` pada kedua halaman dan pastikan titik lokasi akurat.

### 2. Favicon

- **Lokasi file:** `NIRMALA_INN_WEBSITE/index.html` (pakai `./favicon.svg`) dan 7 file di `pages/*.html` (pakai `../favicon.svg`).

- **Cari dengan Ctrl+F:** `rel="icon"`

- **KODE SAAT INI (di `index.html`):**
```html
<link rel="icon" type="image/svg+xml" href="./favicon.svg" />
```

- **KODE PENGGANTI:**
```html
<link rel="icon" type="image/svg+xml" href="./favicon.svg" />
```

- **Yang diganti:** Timpa langsung file `NIRMALA_INN_WEBSITE/favicon.svg` dengan ikon SVG resmi pelanggan.

- **Pemeriksaan:** Muat ulang browser (`Ctrl+Shift+R`) dan pastikan ikon tab berubah.

## D. Panduan Penggantian SEO Lengkap per Halaman (Verbatim)

### Halaman 1 — Beranda Hotel — `NIRMALA_INN_WEBSITE/index.html`

#### Title, Meta Description, Robots, Canonical, Open Graph & Twitter Card

- **Lokasi file:** `NIRMALA_INN_WEBSITE/index.html`

- **Cari dengan Ctrl+F:** `<title>`

- **KODE SAAT INI:**
```html
<title>Nirmala Inn — Hotel &amp; Akomodasi Modern di Bandung</title>
  <meta name="description" content="Nirmala Inn adalah hotel butik modern di Bandung dengan 4 kategori kamar nyaman, kolam renang malam, restoran Biru Bistro, spa, gym, dan ruang pertemuan (template demo D075)." />
  <meta name="robots" content="index, follow" />
  <link rel="canonical" href="https://nirmalainn.example/" />

  <meta property="og:type" content="website" />
  <meta property="og:site_name" content="Nirmala Inn" />
  <meta property="og:title" content="Nirmala Inn — Hotel &amp; Akomodasi Modern di Bandung" />
  <meta property="og:description" content="Menginap hangat dalam ritme kota yang tenang. Kamar modern, kolam biru kobalt, restoran lokal, dan resepsionis 24 jam." />
  <meta property="og:url" content="https://nirmalainn.example/" />
  <meta property="og:image" content="https://nirmalainn.example/assets/images/01-hero-hotel-lobby.jpg" />
  <meta property="og:locale" content="id_ID" />

  <meta name="twitter:card" content="summary_large_image" />
  <meta name="twitter:title" content="Nirmala Inn — Hotel &amp; Akomodasi Modern di Bandung" />
  <meta name="twitter:description" content="Hotel butik modern bernuansa biru kobalt dengan fasilitas lengkap untuk perjalanan bisnis dan liburan akhir pekan." />
  <meta name="twitter:image" content="https://nirmalainn.example/assets/images/01-hero-hotel-lobby.jpg" />
```

- **Posisi pemasangan:** Di dalam tag `<head>` sebelum `<link rel="icon"`.

- **KODE PENGGANTI (sesuaikan judul, deskripsi & domain final):**
```html
<title>Nirmala Inn — Hotel &amp; Akomodasi Modern di Bandung</title>
  <meta name="description" content="Nirmala Inn adalah hotel butik modern di Bandung dengan 4 kategori kamar nyaman, kolam renang malam, restoran Biru Bistro, spa, gym, dan ruang pertemuan (template demo D075)." />
  <meta name="robots" content="index, follow" />
  <link rel="canonical" href="https://GANTI_DENGAN_DOMAIN_FINAL/" />

  <meta property="og:type" content="website" />
  <meta property="og:site_name" content="Nirmala Inn" />
  <meta property="og:title" content="Nirmala Inn — Hotel &amp; Akomodasi Modern di Bandung" />
  <meta property="og:description" content="Menginap hangat dalam ritme kota yang tenang. Kamar modern, kolam biru kobalt, restoran lokal, dan resepsionis 24 jam." />
  <meta property="og:url" content="https://GANTI_DENGAN_DOMAIN_FINAL/" />
  <meta property="og:image" content="https://GANTI_DENGAN_DOMAIN_FINAL/assets/images/01-hero-hotel-lobby.jpg" />
  <meta property="og:locale" content="id_ID" />

  <meta name="twitter:card" content="summary_large_image" />
  <meta name="twitter:title" content="Nirmala Inn — Hotel &amp; Akomodasi Modern di Bandung" />
  <meta name="twitter:description" content="Hotel butik modern bernuansa biru kobalt dengan fasilitas lengkap untuk perjalanan bisnis dan liburan akhir pekan." />
  <meta name="twitter:image" content="https://GANTI_DENGAN_DOMAIN_FINAL/assets/images/01-hero-hotel-lobby.jpg" />
```

- **Yang boleh / tidak boleh diubah:** Ganti teks `<title>`, nilai `content` pada meta description/OG/Twitter, dan domain `nirmalainn.example`. Jangan mengubah `index, follow` menjadi `noindex`, dan jangan menghapus atribut `property`/`name`.

- **Pemeriksaan:** Buka View Page Source, pastikan `<title>` unik, `<link rel="canonical">` mengarah ke URL final halaman ini, dan `og:image` dapat dibuka publik.

#### Heading Utama (`<h1>`)

- **Lokasi file:** `NIRMALA_INN_WEBSITE/index.html`

- **Cari dengan Ctrl+F:** `<h1`

- **KODE SAAT INI:**
```html
<h1 data-i18n-html="hero.title">Menginap hangat dalam ritme kota yang <em>tenang.</em></h1>
```

- **KODE PENGGANTI:** Pertahankan tag `<h1>` dan atribut `data-i18n*`, ubah teks cadangan di dalamnya **serta** kunci terjemahannya di `assets/js/translations.js`.
```html
<h1 data-i18n-html="hero.title">Menginap hangat dalam ritme kota yang <em>tenang.</em></h1>
```

- **Pemeriksaan:** Pastikan hanya ada tepat **1 elemen `<h1>`** pada halaman ini dan kontrasnya terbaca jelas.

#### Gambar Utama Hero (`<img>`)

- **Lokasi file:** `NIRMALA_INN_WEBSITE/index.html`

- **Cari dengan Ctrl+F:** `01-hero-hotel-lobby.jpg`

- **KODE SAAT INI:**
```html
<img src="./assets/images/01-hero-hotel-lobby.jpg" alt="Paviliun lobi utama Nirmala Inn saat senja biru kobalt menghadap kolam refleksi" width="1400" height="933" />
```

- **KODE PENGGANTI:**
```html
<img src="./assets/images/01-hero-hotel-lobby.jpg" alt="GANTI_DENGAN_DESKRIPSI_FOTO_LOBI_HOTEL_RESMI" width="1400" height="933" />
```

- **Yang boleh / tidak boleh diubah:** Ganti isi `alt` secara deskriptif; pertahankan `src`, `width`, dan `height` agar tidak terjadi pergeseran layout (CLS).

- **Pemeriksaan:** Pastikan gambar tampil utuh tanpa terpotong janggal di desktop dan HP.

#### Structured Data JSON-LD (`Hotel`)

- **Lokasi file:** `NIRMALA_INN_WEBSITE/index.html`

- **Cari dengan Ctrl+F:** `application/ld+json`

- **KODE SAAT INI:**
```html
<script type="application/ld+json">
  {
    "@context": "https://schema.org",
    "@type": "Hotel",
    "name": "Nirmala Inn",
    "url": "https://nirmalainn.example/",
    "image": "https://nirmalainn.example/assets/images/01-hero-hotel-lobby.jpg",
    "description": "Hotel butik modern dengan 4 kategori kamar, kolam renang, restoran Biru Bistro, spa, gym, dan ruang pertemuan di Bandung (data demo).",
    "telephone": "+62-812-3456-7890",
    "email": "reservasi@nirmalainn.example",
    "checkinTime": "14:00",
    "checkoutTime": "12:00",
    "address": {
      "@type": "PostalAddress",
      "streetAddress": "Jl. Setiabudi No. 88",
      "addressLocality": "Bandung",
      "addressRegion": "Jawa Barat",
      "postalCode": "40141",
      "addressCountry": "ID"
    }
  }
  </script>
```

- **KODE PENGGANTI:**
```html
<script type="application/ld+json">
  {
    "@context": "https://schema.org",
    "@type": "Hotel",
    "name": "Nirmala Inn",
    "url": "https://GANTI_DENGAN_DOMAIN_FINAL/",
    "image": "https://GANTI_DENGAN_DOMAIN_FINAL/assets/images/01-hero-hotel-lobby.jpg",
    "description": "Hotel butik modern dengan 4 kategori kamar, kolam renang, restoran Biru Bistro, spa, gym, dan ruang pertemuan di Bandung (data demo).",
    "telephone": "GANTI_TELEPON_RESMI",
    "email": "GANTI_EMAIL_RESMI",
    "checkinTime": "14:00",
    "checkoutTime": "12:00",
    "address": {
      "@type": "PostalAddress",
      "streetAddress": "GANTI_ALAMAT_RESMI",
      "addressLocality": "Bandung",
      "addressRegion": "Jawa Barat",
      "postalCode": "40141",
      "addressCountry": "ID"
    }
  }
  </script>
```

- **Yang boleh / tidak boleh diubah:** Pastikan JSON tetap valid (tanda kutip & koma rapi). Jangan memasukkan rating, bintang, atau review palsu.

- **Pemeriksaan:** Uji URL produksi menggunakan Google Rich Results Test.

### Halaman 2 — Tentang Hotel — `NIRMALA_INN_WEBSITE/pages/tentang-hotel.html`

#### Title, Meta Description, Robots, Canonical, Open Graph & Twitter Card

- **Lokasi file:** `NIRMALA_INN_WEBSITE/pages/tentang-hotel.html`

- **Cari dengan Ctrl+F:** `<title>`

- **KODE SAAT INI:**
```html
<title>Tentang Hotel — Nirmala Inn</title>
  <meta name="description" content="Profil, cerita properti, konsep hospitality modern, visi, misi, nilai layanan, dan keunggulan lokasi Nirmala Inn di Bandung (data demo)." />
  <meta name="robots" content="index, follow" />
  <link rel="canonical" href="https://nirmalainn.example/pages/tentang-hotel.html" />

  <meta property="og:type" content="website" />
  <meta property="og:site_name" content="Nirmala Inn" />
  <meta property="og:title" content="Tentang Hotel — Nirmala Inn" />
  <meta property="og:description" content="Kenali cerita, visi, misi, dan lokasi strategis Nirmala Inn." />
  <meta property="og:url" content="https://nirmalainn.example/pages/tentang-hotel.html" />
  <meta property="og:image" content="https://nirmalainn.example/assets/images/01-hero-hotel-lobby.jpg" />
```

- **Posisi pemasangan:** Di dalam tag `<head>` sebelum `<link rel="icon"`.

- **KODE PENGGANTI (sesuaikan judul, deskripsi & domain final):**
```html
<title>Tentang Hotel — Nirmala Inn</title>
  <meta name="description" content="Profil, cerita properti, konsep hospitality modern, visi, misi, nilai layanan, dan keunggulan lokasi Nirmala Inn di Bandung (data demo)." />
  <meta name="robots" content="index, follow" />
  <link rel="canonical" href="https://GANTI_DENGAN_DOMAIN_FINAL/pages/tentang-hotel.html" />

  <meta property="og:type" content="website" />
  <meta property="og:site_name" content="Nirmala Inn" />
  <meta property="og:title" content="Tentang Hotel — Nirmala Inn" />
  <meta property="og:description" content="Kenali cerita, visi, misi, dan lokasi strategis Nirmala Inn." />
  <meta property="og:url" content="https://GANTI_DENGAN_DOMAIN_FINAL/pages/tentang-hotel.html" />
  <meta property="og:image" content="https://GANTI_DENGAN_DOMAIN_FINAL/assets/images/01-hero-hotel-lobby.jpg" />
```

- **Yang boleh / tidak boleh diubah:** Ganti teks `<title>`, nilai `content` pada meta description/OG/Twitter, dan domain `nirmalainn.example`. Jangan mengubah `index, follow` menjadi `noindex`, dan jangan menghapus atribut `property`/`name`.

- **Pemeriksaan:** Buka View Page Source, pastikan `<title>` unik, `<link rel="canonical">` mengarah ke URL final halaman ini, dan `og:image` dapat dibuka publik.

#### Heading Utama (`<h1>`)

- **Lokasi file:** `NIRMALA_INN_WEBSITE/pages/tentang-hotel.html`

- **Cari dengan Ctrl+F:** `<h1`

- **KODE SAAT INI:**
```html
<h1 style="margin-top:0.9rem;" data-i18n-html="about.title">Hospitality yang ringan, rapi, dan penuh <em>perhatian kecil.</em></h1>
```

- **KODE PENGGANTI:** Pertahankan tag `<h1>` dan atribut `data-i18n*`, ubah teks cadangan di dalamnya **serta** kunci terjemahannya di `assets/js/translations.js`.
```html
<h1 style="margin-top:0.9rem;" data-i18n-html="about.title">Hospitality yang ringan, rapi, dan penuh <em>perhatian kecil.</em></h1>
```

- **Pemeriksaan:** Pastikan hanya ada tepat **1 elemen `<h1>`** pada halaman ini dan kontrasnya terbaca jelas.

- **Structured Data JSON-LD:** TIDAK DIGUNAKAN pada halaman ini (schema `Hotel` hanya dipasang di `index.html`).

### Halaman 3 — Tipe Kamar — `NIRMALA_INN_WEBSITE/pages/tipe-kamar.html`

#### Title, Meta Description, Robots, Canonical, Open Graph & Twitter Card

- **Lokasi file:** `NIRMALA_INN_WEBSITE/pages/tipe-kamar.html`

- **Cari dengan Ctrl+F:** `<title>`

- **KODE SAAT INI:**
```html
<title>Tipe Kamar — Nirmala Inn</title>
  <meta name="description" content="Daftar 4 kategori kamar Nirmala Inn lengkap dengan luas, kapasitas, tipe tempat tidur, ringkasan fasilitas, dan tarif referensi demo." />
  <meta name="robots" content="index, follow" />
  <link rel="canonical" href="https://nirmalainn.example/pages/tipe-kamar.html" />

  <meta property="og:type" content="website" />
  <meta property="og:site_name" content="Nirmala Inn" />
  <meta property="og:title" content="Tipe Kamar — Nirmala Inn" />
  <meta property="og:description" content="Temukan Skyline Deluxe King, Cobalt Twin Deluxe, Signature Corner King, dan Nirmala Grand Suite." />
  <meta property="og:url" content="https://nirmalainn.example/pages/tipe-kamar.html" />
  <meta property="og:image" content="https://nirmalainn.example/assets/images/03-room-twin-city.jpg" />
```

- **Posisi pemasangan:** Di dalam tag `<head>` sebelum `<link rel="icon"`.

- **KODE PENGGANTI (sesuaikan judul, deskripsi & domain final):**
```html
<title>Tipe Kamar — Nirmala Inn</title>
  <meta name="description" content="Daftar 4 kategori kamar Nirmala Inn lengkap dengan luas, kapasitas, tipe tempat tidur, ringkasan fasilitas, dan tarif referensi demo." />
  <meta name="robots" content="index, follow" />
  <link rel="canonical" href="https://GANTI_DENGAN_DOMAIN_FINAL/pages/tipe-kamar.html" />

  <meta property="og:type" content="website" />
  <meta property="og:site_name" content="Nirmala Inn" />
  <meta property="og:title" content="Tipe Kamar — Nirmala Inn" />
  <meta property="og:description" content="Temukan Skyline Deluxe King, Cobalt Twin Deluxe, Signature Corner King, dan Nirmala Grand Suite." />
  <meta property="og:url" content="https://GANTI_DENGAN_DOMAIN_FINAL/pages/tipe-kamar.html" />
  <meta property="og:image" content="https://GANTI_DENGAN_DOMAIN_FINAL/assets/images/03-room-twin-city.jpg" />
```

- **Yang boleh / tidak boleh diubah:** Ganti teks `<title>`, nilai `content` pada meta description/OG/Twitter, dan domain `nirmalainn.example`. Jangan mengubah `index, follow` menjadi `noindex`, dan jangan menghapus atribut `property`/`name`.

- **Pemeriksaan:** Buka View Page Source, pastikan `<title>` unik, `<link rel="canonical">` mengarah ke URL final halaman ini, dan `og:image` dapat dibuka publik.

#### Heading Utama (`<h1>`)

- **Lokasi file:** `NIRMALA_INN_WEBSITE/pages/tipe-kamar.html`

- **Cari dengan Ctrl+F:** `<h1`

- **KODE SAAT INI:**
```html
<h1 style="margin-top:0.9rem;max-width:760px;" data-i18n-html="rooms.title">Pilih ruang menginap sesuai <em>gaya perjalanan Anda.</em></h1>
```

- **KODE PENGGANTI:** Pertahankan tag `<h1>` dan atribut `data-i18n*`, ubah teks cadangan di dalamnya **serta** kunci terjemahannya di `assets/js/translations.js`.
```html
<h1 style="margin-top:0.9rem;max-width:760px;" data-i18n-html="rooms.title">Pilih ruang menginap sesuai <em>gaya perjalanan Anda.</em></h1>
```

- **Pemeriksaan:** Pastikan hanya ada tepat **1 elemen `<h1>`** pada halaman ini dan kontrasnya terbaca jelas.

- **Structured Data JSON-LD:** TIDAK DIGUNAKAN pada halaman ini (schema `Hotel` hanya dipasang di `index.html`).

### Halaman 4 — Detail Kamar — `NIRMALA_INN_WEBSITE/pages/detail-kamar.html`

#### Title, Meta Description, Robots, Canonical, Open Graph & Twitter Card

- **Lokasi file:** `NIRMALA_INN_WEBSITE/pages/detail-kamar.html`

- **Cari dengan Ctrl+F:** `<title>`

- **KODE SAAT INI:**
```html
<title>Detail Kamar — Nirmala Inn</title>
  <meta name="description" content="Foto besar kamar, kapasitas, konfigurasi tempat tidur, fasilitas, kebijakan check-in/out, dan simulasi estimasi menginap interaktif di Nirmala Inn." />
  <meta name="robots" content="index, follow" />
  <link rel="canonical" href="https://nirmalainn.example/pages/detail-kamar.html" />

  <meta property="og:type" content="website" />
  <meta property="og:site_name" content="Nirmala Inn" />
  <meta property="og:title" content="Detail Kamar — Nirmala Inn" />
  <meta property="og:description" content="Tinjau spesifikasi lengkap 4 tipe kamar dan simulasikan estimasi durasi menginap." />
  <meta property="og:url" content="https://nirmalainn.example/pages/detail-kamar.html" />
  <meta property="og:image" content="https://nirmalainn.example/assets/images/04-room-executive-suite.jpg" />
```

- **Posisi pemasangan:** Di dalam tag `<head>` sebelum `<link rel="icon"`.

- **KODE PENGGANTI (sesuaikan judul, deskripsi & domain final):**
```html
<title>Detail Kamar — Nirmala Inn</title>
  <meta name="description" content="Foto besar kamar, kapasitas, konfigurasi tempat tidur, fasilitas, kebijakan check-in/out, dan simulasi estimasi menginap interaktif di Nirmala Inn." />
  <meta name="robots" content="index, follow" />
  <link rel="canonical" href="https://GANTI_DENGAN_DOMAIN_FINAL/pages/detail-kamar.html" />

  <meta property="og:type" content="website" />
  <meta property="og:site_name" content="Nirmala Inn" />
  <meta property="og:title" content="Detail Kamar — Nirmala Inn" />
  <meta property="og:description" content="Tinjau spesifikasi lengkap 4 tipe kamar dan simulasikan estimasi durasi menginap." />
  <meta property="og:url" content="https://GANTI_DENGAN_DOMAIN_FINAL/pages/detail-kamar.html" />
  <meta property="og:image" content="https://GANTI_DENGAN_DOMAIN_FINAL/assets/images/04-room-executive-suite.jpg" />
```

- **Yang boleh / tidak boleh diubah:** Ganti teks `<title>`, nilai `content` pada meta description/OG/Twitter, dan domain `nirmalainn.example`. Jangan mengubah `index, follow` menjadi `noindex`, dan jangan menghapus atribut `property`/`name`.

- **Pemeriksaan:** Buka View Page Source, pastikan `<title>` unik, `<link rel="canonical">` mengarah ke URL final halaman ini, dan `og:image` dapat dibuka publik.

#### Heading Utama (`<h1>`)

- **Lokasi file:** `NIRMALA_INN_WEBSITE/pages/detail-kamar.html`

- **Cari dengan Ctrl+F:** `<h1`

- **KODE SAAT INI:**
```html
<h1 style="margin-top:0.9rem;max-width:760px;" data-i18n-html="detail.title">Tinjau fasilitas, kebijakan, dan <em>estimasi menginap.</em></h1>
```

- **KODE PENGGANTI:** Pertahankan tag `<h1>` dan atribut `data-i18n*`, ubah teks cadangan di dalamnya **serta** kunci terjemahannya di `assets/js/translations.js`.
```html
<h1 style="margin-top:0.9rem;max-width:760px;" data-i18n-html="detail.title">Tinjau fasilitas, kebijakan, dan <em>estimasi menginap.</em></h1>
```

- **Pemeriksaan:** Pastikan hanya ada tepat **1 elemen `<h1>`** pada halaman ini dan kontrasnya terbaca jelas.

- **Structured Data JSON-LD:** TIDAK DIGUNAKAN pada halaman ini (schema `Hotel` hanya dipasang di `index.html`).

### Halaman 5 — Fasilitas Hotel — `NIRMALA_INN_WEBSITE/pages/fasilitas-hotel.html`

#### Title, Meta Description, Robots, Canonical, Open Graph & Twitter Card

- **Lokasi file:** `NIRMALA_INN_WEBSITE/pages/fasilitas-hotel.html`

- **Cari dengan Ctrl+F:** `<title>`

- **KODE SAAT INI:**
```html
<title>Fasilitas Hotel — Nirmala Inn</title>
  <meta name="description" content="Kolam renang malam, restoran Biru Bistro, Nala Wellness Spa, studio kebugaran 24 jam, ruang pertemuan kota, dan parkir tamu di Nirmala Inn." />
  <meta name="robots" content="index, follow" />
  <link rel="canonical" href="https://nirmalainn.example/pages/fasilitas-hotel.html" />

  <meta property="og:type" content="website" />
  <meta property="og:site_name" content="Nirmala Inn" />
  <meta property="og:title" content="Fasilitas Hotel — Nirmala Inn" />
  <meta property="og:description" content="Nikmati kolam biru kobalt, spa aromaterapi, gym, restoran, serta ruang pertemuan modern." />
  <meta property="og:url" content="https://nirmalainn.example/pages/fasilitas-hotel.html" />
  <meta property="og:image" content="https://nirmalainn.example/assets/images/06-facility-rooftop-pool.jpg" />
```

- **Posisi pemasangan:** Di dalam tag `<head>` sebelum `<link rel="icon"`.

- **KODE PENGGANTI (sesuaikan judul, deskripsi & domain final):**
```html
<title>Fasilitas Hotel — Nirmala Inn</title>
  <meta name="description" content="Kolam renang malam, restoran Biru Bistro, Nala Wellness Spa, studio kebugaran 24 jam, ruang pertemuan kota, dan parkir tamu di Nirmala Inn." />
  <meta name="robots" content="index, follow" />
  <link rel="canonical" href="https://GANTI_DENGAN_DOMAIN_FINAL/pages/fasilitas-hotel.html" />

  <meta property="og:type" content="website" />
  <meta property="og:site_name" content="Nirmala Inn" />
  <meta property="og:title" content="Fasilitas Hotel — Nirmala Inn" />
  <meta property="og:description" content="Nikmati kolam biru kobalt, spa aromaterapi, gym, restoran, serta ruang pertemuan modern." />
  <meta property="og:url" content="https://GANTI_DENGAN_DOMAIN_FINAL/pages/fasilitas-hotel.html" />
  <meta property="og:image" content="https://GANTI_DENGAN_DOMAIN_FINAL/assets/images/06-facility-rooftop-pool.jpg" />
```

- **Yang boleh / tidak boleh diubah:** Ganti teks `<title>`, nilai `content` pada meta description/OG/Twitter, dan domain `nirmalainn.example`. Jangan mengubah `index, follow` menjadi `noindex`, dan jangan menghapus atribut `property`/`name`.

- **Pemeriksaan:** Buka View Page Source, pastikan `<title>` unik, `<link rel="canonical">` mengarah ke URL final halaman ini, dan `og:image` dapat dibuka publik.

#### Heading Utama (`<h1>`)

- **Lokasi file:** `NIRMALA_INN_WEBSITE/pages/fasilitas-hotel.html`

- **Cari dengan Ctrl+F:** `<h1`

- **KODE SAAT INI:**
```html
<h1 style="margin-top:0.9rem;max-width:780px;" data-i18n-html="fac.title">Ruang rekreasi, kebugaran, dan <em>pertemuan dalam satu atap.</em></h1>
```

- **KODE PENGGANTI:** Pertahankan tag `<h1>` dan atribut `data-i18n*`, ubah teks cadangan di dalamnya **serta** kunci terjemahannya di `assets/js/translations.js`.
```html
<h1 style="margin-top:0.9rem;max-width:780px;" data-i18n-html="fac.title">Ruang rekreasi, kebugaran, dan <em>pertemuan dalam satu atap.</em></h1>
```

- **Pemeriksaan:** Pastikan hanya ada tepat **1 elemen `<h1>`** pada halaman ini dan kontrasnya terbaca jelas.

- **Structured Data JSON-LD:** TIDAK DIGUNAKAN pada halaman ini (schema `Hotel` hanya dipasang di `index.html`).

### Halaman 6 — Restoran & Dining — `NIRMALA_INN_WEBSITE/pages/restoran-dining.html`

#### Title, Meta Description, Robots, Canonical, Open Graph & Twitter Card

- **Lokasi file:** `NIRMALA_INN_WEBSITE/pages/restoran-dining.html`

- **Cari dengan Ctrl+F:** `<title>`

- **KODE SAAT INI:**
```html
<title>Restoran &amp; Dining — Nirmala Inn</title>
  <meta name="description" content="Biru Bistro & Resto di Nirmala Inn: sarapan, makan siang, makan malam, layanan kamar 24 jam, dan reservasi meja (data demo)." />
  <meta name="robots" content="index, follow" />
  <link rel="canonical" href="https://nirmalainn.example/pages/restoran-dining.html" />

  <meta property="og:type" content="website" />
  <meta property="og:site_name" content="Nirmala Inn" />
  <meta property="og:title" content="Restoran &amp; Dining — Nirmala Inn" />
  <meta property="og:description" content="Pilihan sajian lokal dan kontinental, kopi sangrai pagi, serta room service 24 jam." />
  <meta property="og:url" content="https://nirmalainn.example/pages/restoran-dining.html" />
  <meta property="og:image" content="https://nirmalainn.example/assets/images/07-facility-restaurant-dining.jpg" />
```

- **Posisi pemasangan:** Di dalam tag `<head>` sebelum `<link rel="icon"`.

- **KODE PENGGANTI (sesuaikan judul, deskripsi & domain final):**
```html
<title>Restoran &amp; Dining — Nirmala Inn</title>
  <meta name="description" content="Biru Bistro & Resto di Nirmala Inn: sarapan, makan siang, makan malam, layanan kamar 24 jam, dan reservasi meja (data demo)." />
  <meta name="robots" content="index, follow" />
  <link rel="canonical" href="https://GANTI_DENGAN_DOMAIN_FINAL/pages/restoran-dining.html" />

  <meta property="og:type" content="website" />
  <meta property="og:site_name" content="Nirmala Inn" />
  <meta property="og:title" content="Restoran &amp; Dining — Nirmala Inn" />
  <meta property="og:description" content="Pilihan sajian lokal dan kontinental, kopi sangrai pagi, serta room service 24 jam." />
  <meta property="og:url" content="https://GANTI_DENGAN_DOMAIN_FINAL/pages/restoran-dining.html" />
  <meta property="og:image" content="https://GANTI_DENGAN_DOMAIN_FINAL/assets/images/07-facility-restaurant-dining.jpg" />
```

- **Yang boleh / tidak boleh diubah:** Ganti teks `<title>`, nilai `content` pada meta description/OG/Twitter, dan domain `nirmalainn.example`. Jangan mengubah `index, follow` menjadi `noindex`, dan jangan menghapus atribut `property`/`name`.

- **Pemeriksaan:** Buka View Page Source, pastikan `<title>` unik, `<link rel="canonical">` mengarah ke URL final halaman ini, dan `og:image` dapat dibuka publik.

#### Heading Utama (`<h1>`)

- **Lokasi file:** `NIRMALA_INN_WEBSITE/pages/restoran-dining.html`

- **Cari dengan Ctrl+F:** `<h1`

- **KODE SAAT INI:**
```html
<h1 style="margin-top:0.9rem;" data-i18n-html="dining.title">Rasa lokal yang ringan dan <em>kopi pagi yang hangat.</em></h1>
```

- **KODE PENGGANTI:** Pertahankan tag `<h1>` dan atribut `data-i18n*`, ubah teks cadangan di dalamnya **serta** kunci terjemahannya di `assets/js/translations.js`.
```html
<h1 style="margin-top:0.9rem;" data-i18n-html="dining.title">Rasa lokal yang ringan dan <em>kopi pagi yang hangat.</em></h1>
```

- **Pemeriksaan:** Pastikan hanya ada tepat **1 elemen `<h1>`** pada halaman ini dan kontrasnya terbaca jelas.

- **Structured Data JSON-LD:** TIDAK DIGUNAKAN pada halaman ini (schema `Hotel` hanya dipasang di `index.html`).

### Halaman 7 — Paket Menginap — `NIRMALA_INN_WEBSITE/pages/paket-menginap.html`

#### Title, Meta Description, Robots, Canonical, Open Graph & Twitter Card

- **Lokasi file:** `NIRMALA_INN_WEBSITE/pages/paket-menginap.html`

- **Cari dengan Ctrl+F:** `<title>`

- **KODE SAAT INI:**
```html
<title>Paket Menginap — Nirmala Inn</title>
  <meta name="description" content="Empat pilihan paket menginap demo di Nirmala Inn: Weekend Cobalt Escape, Work &amp; Rest Stay, Twin &amp; Dine Getaway, dan Suite &amp; Spa Retreat." />
  <meta name="robots" content="index, follow" />
  <link rel="canonical" href="https://nirmalainn.example/pages/paket-menginap.html" />

  <meta property="og:type" content="website" />
  <meta property="og:site_name" content="Nirmala Inn" />
  <meta property="og:title" content="Paket Menginap — Nirmala Inn" />
  <meta property="og:description" content="Paket stay akhir pekan, bisnis, sahabat, dan spa di Nirmala Inn Bandung (data demo)." />
  <meta property="og:url" content="https://nirmalainn.example/pages/paket-menginap.html" />
  <meta property="og:image" content="https://nirmalainn.example/assets/images/02-room-deluxe-king.jpg" />
```

- **Posisi pemasangan:** Di dalam tag `<head>` sebelum `<link rel="icon"`.

- **KODE PENGGANTI (sesuaikan judul, deskripsi & domain final):**
```html
<title>Paket Menginap — Nirmala Inn</title>
  <meta name="description" content="Empat pilihan paket menginap demo di Nirmala Inn: Weekend Cobalt Escape, Work &amp; Rest Stay, Twin &amp; Dine Getaway, dan Suite &amp; Spa Retreat." />
  <meta name="robots" content="index, follow" />
  <link rel="canonical" href="https://GANTI_DENGAN_DOMAIN_FINAL/pages/paket-menginap.html" />

  <meta property="og:type" content="website" />
  <meta property="og:site_name" content="Nirmala Inn" />
  <meta property="og:title" content="Paket Menginap — Nirmala Inn" />
  <meta property="og:description" content="Paket stay akhir pekan, bisnis, sahabat, dan spa di Nirmala Inn Bandung (data demo)." />
  <meta property="og:url" content="https://GANTI_DENGAN_DOMAIN_FINAL/pages/paket-menginap.html" />
  <meta property="og:image" content="https://GANTI_DENGAN_DOMAIN_FINAL/assets/images/02-room-deluxe-king.jpg" />
```

- **Yang boleh / tidak boleh diubah:** Ganti teks `<title>`, nilai `content` pada meta description/OG/Twitter, dan domain `nirmalainn.example`. Jangan mengubah `index, follow` menjadi `noindex`, dan jangan menghapus atribut `property`/`name`.

- **Pemeriksaan:** Buka View Page Source, pastikan `<title>` unik, `<link rel="canonical">` mengarah ke URL final halaman ini, dan `og:image` dapat dibuka publik.

#### Heading Utama (`<h1>`)

- **Lokasi file:** `NIRMALA_INN_WEBSITE/pages/paket-menginap.html`

- **Cari dengan Ctrl+F:** `<h1`

- **KODE SAAT INI:**
```html
<h1 style="margin-top:0.9rem;max-width:780px;" data-i18n-html="pkg.title">Pilihan paket menginap untuk <em>berbagai momen Anda.</em></h1>
```

- **KODE PENGGANTI:** Pertahankan tag `<h1>` dan atribut `data-i18n*`, ubah teks cadangan di dalamnya **serta** kunci terjemahannya di `assets/js/translations.js`.
```html
<h1 style="margin-top:0.9rem;max-width:780px;" data-i18n-html="pkg.title">Pilihan paket menginap untuk <em>berbagai momen Anda.</em></h1>
```

- **Pemeriksaan:** Pastikan hanya ada tepat **1 elemen `<h1>`** pada halaman ini dan kontrasnya terbaca jelas.

- **Structured Data JSON-LD:** TIDAK DIGUNAKAN pada halaman ini (schema `Hotel` hanya dipasang di `index.html`).

### Halaman 8 — Pengalaman & Aktivitas — `NIRMALA_INN_WEBSITE/pages/pengalaman-aktivitas.html`

#### Title, Meta Description, Robots, Canonical, Open Graph & Twitter Card

- **Lokasi file:** `NIRMALA_INN_WEBSITE/pages/pengalaman-aktivitas.html`

- **Cari dengan Ctrl+F:** `<title>`

- **KODE SAAT INI:**
```html
<title>Pengalaman &amp; Aktivitas — Nirmala Inn</title>
  <meta name="description" content="Aktivitas di dalam properti, panduan area sekitar Setiabudi Bandung, layanan tambahan, FAQ, serta informasi kontak dan lokasi Nirmala Inn." />
  <meta name="robots" content="index, follow" />
  <link rel="canonical" href="https://nirmalainn.example/pages/pengalaman-aktivitas.html" />

  <meta property="og:type" content="website" />
  <meta property="og:site_name" content="Nirmala Inn" />
  <meta property="og:title" content="Pengalaman &amp; Aktivitas — Nirmala Inn" />
  <meta property="og:description" content="Jelajahi aktivitas santai di Nirmala Inn, rekomendasi sekitar hotel, dan FAQ tamu." />
  <meta property="og:url" content="https://nirmalainn.example/pages/pengalaman-aktivitas.html" />
  <meta property="og:image" content="https://nirmalainn.example/assets/images/08-facility-spa-lounge.jpg" />
```

- **Posisi pemasangan:** Di dalam tag `<head>` sebelum `<link rel="icon"`.

- **KODE PENGGANTI (sesuaikan judul, deskripsi & domain final):**
```html
<title>Pengalaman &amp; Aktivitas — Nirmala Inn</title>
  <meta name="description" content="Aktivitas di dalam properti, panduan area sekitar Setiabudi Bandung, layanan tambahan, FAQ, serta informasi kontak dan lokasi Nirmala Inn." />
  <meta name="robots" content="index, follow" />
  <link rel="canonical" href="https://GANTI_DENGAN_DOMAIN_FINAL/pages/pengalaman-aktivitas.html" />

  <meta property="og:type" content="website" />
  <meta property="og:site_name" content="Nirmala Inn" />
  <meta property="og:title" content="Pengalaman &amp; Aktivitas — Nirmala Inn" />
  <meta property="og:description" content="Jelajahi aktivitas santai di Nirmala Inn, rekomendasi sekitar hotel, dan FAQ tamu." />
  <meta property="og:url" content="https://GANTI_DENGAN_DOMAIN_FINAL/pages/pengalaman-aktivitas.html" />
  <meta property="og:image" content="https://GANTI_DENGAN_DOMAIN_FINAL/assets/images/08-facility-spa-lounge.jpg" />
```

- **Yang boleh / tidak boleh diubah:** Ganti teks `<title>`, nilai `content` pada meta description/OG/Twitter, dan domain `nirmalainn.example`. Jangan mengubah `index, follow` menjadi `noindex`, dan jangan menghapus atribut `property`/`name`.

- **Pemeriksaan:** Buka View Page Source, pastikan `<title>` unik, `<link rel="canonical">` mengarah ke URL final halaman ini, dan `og:image` dapat dibuka publik.

#### Heading Utama (`<h1>`)

- **Lokasi file:** `NIRMALA_INN_WEBSITE/pages/pengalaman-aktivitas.html`

- **Cari dengan Ctrl+F:** `<h1`

- **KODE SAAT INI:**
```html
<h1 style="margin-top:0.9rem;max-width:780px;" data-i18n-html="exp.title">Aktivitas santai di hotel hingga <em>jelajah sekitar Bandung.</em></h1>
```

- **KODE PENGGANTI:** Pertahankan tag `<h1>` dan atribut `data-i18n*`, ubah teks cadangan di dalamnya **serta** kunci terjemahannya di `assets/js/translations.js`.
```html
<h1 style="margin-top:0.9rem;max-width:780px;" data-i18n-html="exp.title">Aktivitas santai di hotel hingga <em>jelajah sekitar Bandung.</em></h1>
```

- **Pemeriksaan:** Pastikan hanya ada tepat **1 elemen `<h1>`** pada halaman ini dan kontrasnya terbaca jelas.

- **Structured Data JSON-LD:** TIDAK DIGUNAKAN pada halaman ini (schema `Hotel` hanya dipasang di `index.html`).

## E. Penggantian Domain di `sitemap.xml` dan `robots.txt`

### 1. `NIRMALA_INN_WEBSITE/sitemap.xml`

- **Cari dengan Ctrl+F:** `nirmalainn.example`

- **KODE SAAT INI:**
```xml
<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
  <url>
    <loc>https://nirmalainn.example/</loc>
    <changefreq>weekly</changefreq>
    <priority>1.0</priority>
  </url>
  <url>
    <loc>https://nirmalainn.example/pages/tentang-hotel.html</loc>
    <changefreq>monthly</changefreq>
    <priority>0.8</priority>
  </url>
  <url>
    <loc>https://nirmalainn.example/pages/tipe-kamar.html</loc>
    <changefreq>weekly</changefreq>
    <priority>0.9</priority>
  </url>
  <url>
    <loc>https://nirmalainn.example/pages/detail-kamar.html</loc>
    <changefreq>weekly</changefreq>
    <priority>0.9</priority>
  </url>
  <url>
    <loc>https://nirmalainn.example/pages/fasilitas-hotel.html</loc>
    <changefreq>monthly</changefreq>
    <priority>0.8</priority>
  </url>
  <url>
    <loc>https://nirmalainn.example/pages/restoran-dining.html</loc>
    <changefreq>monthly</changefreq>
    <priority>0.8</priority>
  </url>
  <url>
    <loc>https://nirmalainn.example/pages/paket-menginap.html</loc>
    <changefreq>weekly</changefreq>
    <priority>0.8</priority>
  </url>
  <url>
    <loc>https://nirmalainn.example/pages/pengalaman-aktivitas.html</loc>
    <changefreq>monthly</changefreq>
    <priority>0.8</priority>
  </url>
</urlset>
```

- **KODE PENGGANTI:** Ganti seluruh `https://nirmalainn.example` dengan domain final HTTPS pelanggan, lalu kirim ke Google Search Console.

### 2. `NIRMALA_INN_WEBSITE/robots.txt`

- **Cari dengan Ctrl+F:** `Sitemap:`

- **KODE SAAT INI:**
```text
User-agent: *
Allow: /

Sitemap: https://nirmalainn.example/sitemap.xml
```

- **KODE PENGGANTI:**
```text
User-agent: *
Allow: /

Sitemap: https://GANTI_DENGAN_DOMAIN_FINAL/sitemap.xml
```

- **Pemeriksaan:** Setelah deploy, buka `https://DOMAIN_FINAL/sitemap.xml` dan `https://DOMAIN_FINAL/robots.txt` dan pastikan status HTTP `200 OK`.
