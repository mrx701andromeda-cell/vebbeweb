# README PANDUAN PENGGANTIAN WEBSITE — Laras Boutique Stay (D087)

Panduan ini disusun khusus untuk mengganti website demo **Laras Boutique Stay** (Kategori: Hotel & Akomodasi · Paket: Signature Web Proficient) menjadi website produksi milik pelanggan. Seluruh nama file, folder, dan potongan kode di bawah **cocok 100%** dengan isi aktual ZIP `087_LARAS_BOUTIQUE_STAY_WEBSITE_FINAL.zip`.

---

## Ringkasan Status Penggantian

Keterangan status yang dipakai di dokumen ini:
- **WAJIB DIGANTI** — data demo/placeholder yang harus diganti dengan data resmi pelanggan sebelum tayang.
- **OPSIONAL** — dapat disesuaikan jika pelanggan memiliki preferensi khusus.
- **SUDAH DIKONFIGURASI** — struktur/fungsi frontend sudah aktif dan siap digunakan.
- **BUTUH PIHAK KETIGA** — memerlukan akun, domain, hosting, atau layanan backend eksternal.
- **TIDAK DIGUNAKAN** — tidak termasuk dalam cakupan paket Signature Web Proficient ini.

---

## 1. Identitas & Branding

| Item / Bagian | Status | Data yang Harus Disiapkan | Lokasi File Aktual | Cara Mengganti | Cara Memeriksa |
| --- | --- | --- | --- | --- | --- |
| Nama brand & wordmark | WAJIB DIGANTI | Nama hotel resmi & nama legal bila ada | Semua 10 file HTML (`index.html`, `pages/*.html`) dan `assets/js/translations.js` | Ganti teks `Laras Boutique Stay` pada header, footer, title, dan kunci `meta.brand` / `footer.rights`. | Cari `Laras Boutique Stay` di seluruh folder; pastikan tidak ada nama demo tersisa. |
| Logo monogram SVG | WAJIB DIGANTI | File logo SVG pelanggan (persegi / horizontal) | `favicon.svg`, `assets/icons/laras-monogram.svg`, dan SVG inline `<svg class="brand__mark">` di 10 file HTML | Ganti file SVG di root dan `assets/icons/`, lalu sesuaikan path `<svg class="brand__mark">` pada header & footer. | Buka di desktop & mobile; pastikan logo tajam dan sejajar. |
| Palet warna & tipografi | OPSIONAL | Kode warna HEX brand & font pilihan | `assets/css/style.css` (`:root`) | Ubah variabel `--plum-800`, `--rose-200`, `--charcoal-900`, `--font-display`, dan `--font-body`. | Cek kontras teks pada tombol, header, dan footer. |
| Domain final | WAJIB DIGANTI | Nama domain aktif HTTPS | 10 file HTML (`canonical`, `og:url`, `og:image`, `twitter:image`), `sitemap.xml`, `robots.txt` | Ganti `larasboutiquestay.example` menjadi domain final pelanggan. | Buka `sitemap.xml` & view-source setiap halaman. |

---

## 2. Seluruh Konten Website & Sistem Bilingual (ID / EN)

| Item / Bagian | Status | Data yang Harus Disiapkan | Lokasi File Aktual | Cara Mengganti | Cara Memeriksa |
| --- | --- | --- | --- | --- | --- |
| Teks Bahasa Indonesia (Default) | WAJIB DIGANTI | Copy resmi hotel (profil, kamar, fasilitas, menu, paket, promo, FAQ, ulasan) | `assets/js/translations.js` (objek `id`) + teks awal di `index.html` & `pages/*.html` | Edit setiap nilai di bawah objek `id: { ... }` dan samakan teks fallback di HTML. | Buka setiap halaman tanpa klik EN; pastikan seluruh teks sudah sesuai brand. |
| Teks Bahasa Inggris | WAJIB DIGANTI | Terjemahan Inggris natural untuk semua copy | `assets/js/translations.js` (objek `en`) | Edit setiap pasangan kunci yang sama di bawah `en: { ... }`. | Klik tombol **EN** di header; berpindah halaman dan refresh untuk memastikan bahasa tersimpan di `localStorage` (`laras_lang`). |
| Bahasa default website | SUDAH DIKONFIGURASI | Bahasa awal (`id` atau `en`) | `assets/js/main.js` (`const DEFAULT_LANG = "id";`) | Ubah `"id"` menjadi `"en"` hanya jika pelanggan ingin Bahasa Inggris sebagai tampilan pertama. | Buka website di mode Incognito dan cek bahasa awal. |

---

## 3. Daftar Lengkap 14 Foto & Aset Visual

Batas paket resmi **Signature Web Proficient** adalah **maksimal 14 foto**. Website ini menggunakan **tepat 14 file foto lokal** di folder `assets/images/`.

| No | Nama File Aktual | Fungsi / Penempatan | Sumber / Lisensi Demo | Status | Rekomendasi Penggantian |
| --- | --- | --- | --- | --- | --- |
| 01 | `assets/images/01-lobby-sanctuary.jpg` | Hero Beranda, Tentang, Galeri, OG Image | Aset visual AI kustom (demo) | WAJIB DIGANTI | JPG/WebP 16:9 atau 4:3, min. 1200px, foto lobi hotel asli pelanggan. |
| 02 | `assets/images/02-room-deluxe-king.jpg` | Kamar Deluxe King, Tipe/Detail Kamar, Promo, Galeri | Aset visual AI kustom (demo) | WAJIB DIGANTI | JPG/WebP 4:3, min. 1200px, kamar tipe Deluxe King. |
| 03 | `assets/images/03-room-premier-suite.jpg` | Premier Wellness Suite, Detail Kamar, Galeri | Aset visual AI kustom (demo) | WAJIB DIGANTI | JPG/WebP 4:3, min. 1200px, suite utama hotel. |
| 04 | `assets/images/04-room-courtyard-twin.jpg` | Courtyard Twin, Tipe/Detail Kamar, Galeri | Aset visual AI kustom (demo) | WAJIB DIGANTI | JPG/WebP 4:3, min. 1200px, kamar twin bed. |
| 05 | `assets/images/05-spa-sanctuary.jpg` | Laras Spa, Fasilitas, Paket Menginap, Promo, Galeri | Aset visual AI kustom (demo) | WAJIB DIGANTI | JPG/WebP 4:3, min. 1200px, fasilitas spa hotel. |
| 06 | `assets/images/06-restaurant-dining.jpg` | Rona Dining, Restoran, Promo, Galeri | Aset visual AI kustom (demo) | WAJIB DIGANTI | JPG/WebP 4:3, min. 1200px, area makan restoran hotel. |
| 07 | `assets/images/07-courtyard-pool.jpg` | Kolam Renang Courtyard, Fasilitas, Promo, Galeri | Unsplash (`photo-1551882547-ff40c63fe5fa`, cek lisensi sebelum komersial) | WAJIB DIGANTI | JPG/WebP 4:3, foto kolam hotel asli pelanggan. |
| 08 | `assets/images/08-suite-bathroom.jpg` | Kamar Mandi Suite, Detail Kamar, Pengalaman, Galeri | Unsplash (`photo-1620626011761-996317b8d101`, cek lisensi sebelum komersial) | WAJIB DIGANTI | JPG/WebP 4:3, foto kamar mandi suite hotel. |
| 09 | `assets/images/09-room-executive-suite.jpg` | Executive Lounge Suite, Tipe/Detail Kamar, Promo, Galeri | Unsplash (`photo-1590490360182-c33d57733427`, cek lisensi sebelum komersial) | WAJIB DIGANTI | JPG/WebP 4:3, foto kamar suite/executive. |
| 10 | `assets/images/10-yoga-experience.jpg` | Aktivitas Yoga, Pengalaman, Galeri | Unsplash (`photo-1544367567-0f2fcb009e0b`, cek lisensi sebelum komersial) | WAJIB DIGANTI | JPG/WebP 4:3, foto aktivitas tamu/wellness. |
| 11 | `assets/images/11-fitness-studio.jpg` | Studio Kebugaran, Fasilitas, Galeri | Unsplash (`photo-1534438327276-14e5300c3a48`, cek lisensi sebelum komersial) | WAJIB DIGANTI | JPG/WebP 4:3, foto gym hotel asli. |
| 12 | `assets/images/12-event-salon.jpg` | Ruang Acara & Pertemuan, Fasilitas, Galeri | Unsplash (`photo-1431540015161-0bf868a2d407`, cek lisensi sebelum komersial) | WAJIB DIGANTI | JPG/WebP 4:3, foto meeting room hotel asli. |
| 13 | `assets/images/13-coffee-breakfast.jpg` | Kopi Artisan & Sarapan, Dining, Pengalaman, Galeri | Unsplash (`photo-1495474472287-4d71bcdd2085`, cek lisensi sebelum komersial) | WAJIB DIGANTI | JPG/WebP 4:3, foto sarapan/kopi hotel asli. |
| 14 | `assets/images/14-hotel-facade-evening.jpg` | Fasad Hotel, Tentang, Pengalaman, Galeri | Unsplash (`photo-1542314831-068cd1dbfeeb`, cek lisensi sebelum komersial) | WAJIB DIGANTI | JPG/WebP 4:3 atau 16:9, foto tampak depan hotel. |

> Tips: Jika mengganti foto dengan **nama file yang sama persis**, seluruh 10 halaman HTML otomatis menampilkan foto baru tanpa perlu mengedit tag `<img>`. Pertahankan total tetap **≤ 14 foto** sesuai batas paket.

---

## 4. Informasi Bisnis, Kontak & Peta Lokasi

| Item / Bagian | Status | Data yang Harus Disiapkan | Lokasi File Aktual | Cara Mengganti | Cara Memeriksa |
| --- | --- | --- | --- | --- | --- |
| Nomor WhatsApp & tautan `wa.me` | WAJIB DIGANTI | Nomor aktif format internasional tanpa `+` (contoh `62812...`) | `assets/js/main.js` (`WA_DEMO_NUMBER`), footer 10 file HTML, dan `pages/restoran.html` | Ganti `6281200000870` di semua lokasi tersebut. | Klik tombol mengambang WhatsApp & kirim formulir reservasi; pastikan mengarah ke nomor asli. |
| Alamat, jam operasional, email | WAJIB DIGANTI | Alamat resmi, jam check-in/out, email reservasi | `assets/js/translations.js` (`footer.address`, `footer.hours`, `footer.email`, `about.loc_item4`) + 10 file HTML | Edit teks di `translations.js` dan fallback HTML. | Periksa footer di mode ID dan EN. |
| Google Maps embed & link | WAJIB DIGANTI | URL embed Google Maps & link lokasi hotel | `pages/tentang.html` (`<iframe src="...">`) dan footer 10 file HTML (`maps.google.com/?q=...`) | Bagikan peta dari Google Maps → Sematkan peta → salin URL `src` iframe. | Buka `pages/tentang.html` dan cek pin peta sesuai alamat. |
| Media sosial | OPSIONAL | Akun resmi Instagram & TikTok | Footer 10 file HTML | Ganti `larasboutiquestay.demo` dengan username pelanggan (atau hapus link jika tidak ada). | Klik setiap link sosial di tab baru. |

---

## 5. Data Khusus Kategori — Hotel & Akomodasi

| Item / Bagian | Status | Lokasi File Aktual | Catatan Penting |
| --- | --- | --- | --- |
| Tipe kamar, luas, kapasitas, ranjang, contoh tarif | WAJIB DIGANTI | `pages/tipe-kamar.html`, `pages/detail-kamar.html`, `assets/js/translations.js` (`rooms.*`, `rdetail.*`) | Pastikan harga contoh diganti dengan tarif resmi & kebijakan pajak hotel. |
| Kebijakan check-in, check-out, bebas rokok, pembatalan | WAJIB DIGANTI | `pages/detail-kamar.html` & `assets/js/translations.js` (`rdetail.pol*`) | Wajib disetujui manajemen hotel. |
| Fasilitas & jam operasional | WAJIB DIGANTI | `pages/fasilitas.html` & `assets/js/translations.js` (`fac.*`) | Hapus/ganti fasilitas yang tidak dimiliki properti pelanggan. |
| Menu restoran Rona Dining & harga | WAJIB DIGANTI | `pages/restoran.html` & `assets/js/translations.js` (`dining.*`) | Harga menu di HTML adalah data contoh. |
| Paket menginap & syarat ketentuan | WAJIB DIGANTI | `pages/paket-menginap.html` & `assets/js/translations.js` (`pkg.*`) | Perbarui periode berlaku & daftar benefit. |
| Aktivitas & pengalaman tamu | WAJIB DIGANTI | `pages/pengalaman.html` & `assets/js/translations.js` (`exp.*`) | Sesuaikan jadwal aktivitas dan layanan tambahan. |
| Penawaran khusus / promo | WAJIB DIGANTI | `pages/penawaran.html` & `assets/js/translations.js` (`off.*`) | Hapus promo kedaluwarsa secara berkala. |
| Ulasan tamu contoh | WAJIB DIGANTI | `index.html` & `assets/js/translations.js` (`home.t1_*`, `home.t2_*`, `home.t3_*`) | Ganti dengan ulasan nyata yang telah mendapat izin tamu. |

---

## 6. Analytics, Tracking & Formulir

- **Google Analytics 4 / GTM / Meta Pixel**: **TIDAK DIGUNAKAN** pada paket demo ini. Jika pelanggan membutuhkan pelacakan, pemilik akun harus membuat ID pengukuran sendiri dan menyisipkan skrip resmi di `<head>` setiap halaman setelah domain final siap.
- **Formulir Informasi Reservasi**: Berjalan sebagai **simulasi frontend (BELUM AKTIF ke database/server)**. Data yang diisi pengguna hanya divalidasi di browser dan disusun menjadi tautan draf WhatsApp (`wa.me`). Untuk booking otomatis atau pembayaran online diperlukan layanan pihak ketiga (Channel Manager / Booking Engine / Payment Gateway) di luar cakupan paket ini.

---

## 7A. Panduan Penggantian Kode SEO Asli (Per Halaman — Ctrl+F)

Seluruh potongan **KODE SAAT INI** di bawah diambil langsung dari file HTML aktual di dalam ZIP ini.

### Halaman: `index.html` (INDEX)

**Bagian: Title Tag — `index.html`**  
File: `index.html`  
Cari dengan Ctrl+F: `<title>`

KODE SAAT INI:
```html
<title>Laras Boutique Stay — Hotel Butik &amp; Wellness di Bandung</title>
```

KODE PENGGANTI:
```html
<title>GANTI_DENGAN_JUDUL_HALAMAN_UNIK — GANTI_DENGAN_NAMA_BRAND</title>
```
Yang diganti: teks di antara `<title>` dan `</title>`. Jaga agar unik untuk halaman ini dan tidak menumpuk kata kunci.  
Pemeriksaan: buka source halaman (`Ctrl+U`) atau tab browser, pastikan judul baru tampil satu kali dan sesuai isi halaman. *(Catatan: saat bahasa diganti di browser, `translations.js` juga memperbarui `document.title` secara dinamis — perbarui juga kunci `page.*.title` di `assets/js/translations.js`.)*

**Bagian: Meta Description — `index.html`**  
File: `index.html`  
Cari dengan Ctrl+F: `name="description"`

KODE SAAT INI:
```html
<meta name="description" content="Temukan ketenangan menginap di Laras Boutique Stay. Hotel butik 36 kamar dengan arsitektur hangat, Rona Dining, spa tenang, dan kolam courtyard.">
```

KODE PENGGANTI:
```html
<meta name="description" content="GANTI_DENGAN_DESKRIPSI_UNIK_HALAMAN_140_160_KARAKTER">
```
Yang diganti: hanya nilai `content="..."`. Jangan menghapus tag atau atribut `name="description"`.  
Pemeriksaan: cek `Ctrl+U`, pastikan meta description muncul satu kali dan sesuai topik halaman. Perbarui juga kunci `page.*.desc` di `assets/js/translations.js`.

**Bagian: Meta Robots — `index.html`**  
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
Yang diganti: gunakan `index, follow` agar halaman publik dapat diindeks mesin pencari. Gunakan `noindex, nofollow` hanya untuk halaman sementara/privat.  
Pemeriksaan: pastikan tidak ada nilai `noindex` yang tertinggal saat website sudah siap tayang.

**Bagian: Canonical URL & Hreflang — `index.html`**  
File: `index.html`  
Cari dengan Ctrl+F: `rel="canonical"`

KODE SAAT INI:
```html
<link rel="canonical" href="https://larasboutiquestay.example/">
<link rel="alternate" hreflang="id" href="https://larasboutiquestay.example/">
<link rel="alternate" hreflang="x-default" href="https://larasboutiquestay.example/">
```

KODE PENGGANTI:
```html
<link rel="canonical" href="https://GANTI_DENGAN_DOMAIN_FINAL/">
<link rel="alternate" hreflang="id" href="https://GANTI_DENGAN_DOMAIN_FINAL/">
<link rel="alternate" hreflang="x-default" href="https://GANTI_DENGAN_DOMAIN_FINAL/">
```
Yang diganti: ganti `larasboutiquestay.example` menjadi domain HTTPS final milik pelanggan. Jangan mengubah URL menjadi halaman lain. *(Catatan: switching ID/EN di website statis ini terjadi di sisi klien pada URL yang sama, sehingga hanya hreflang `id` dan `x-default` yang dipasang.)*  
Pemeriksaan: buka halaman lewat `Ctrl+U` dan pastikan canonical mengarah ke URL HTTPS final halaman itu sendiri.

**Bagian: Open Graph (Pratinjau Media Sosial) — `index.html`**  
File: `index.html`  
Cari dengan Ctrl+F: `property="og:type"`

KODE SAAT INI:
```html
<meta property="og:type" content="website">
<meta property="og:locale" content="id_ID">
<meta property="og:locale:alternate" content="en_US">
<meta property="og:title" content="Laras Boutique Stay — Hotel Butik &amp; Wellness di Bandung">
<meta property="og:description" content="Temukan ketenangan menginap di Laras Boutique Stay. Hotel butik 36 kamar dengan arsitektur hangat, Rona Dining, spa tenang, dan kolam courtyard.">
<meta property="og:url" content="https://larasboutiquestay.example/">
<meta property="og:image" content="https://larasboutiquestay.example/assets/images/01-lobby-sanctuary.jpg">
```

KODE PENGGANTI:
```html
<meta property="og:type" content="website">
<meta property="og:locale" content="id_ID">
<meta property="og:locale:alternate" content="en_US">
<meta property="og:title" content="GANTI_DENGAN_JUDUL_HALAMAN_UNIK">
<meta property="og:description" content="GANTI_DENGAN_DESKRIPSI_SINGKAT_HALAMAN">
<meta property="og:url" content="https://GANTI_DENGAN_DOMAIN_FINAL/">
<meta property="og:image" content="https://GANTI_DENGAN_DOMAIN_FINAL/assets/images/GANTI_NAMA_GAMBAR_OG.jpg">
```
Yang diganti: nilai `content` pada `og:title`, `og:description`, `og:url`, dan `og:image`. Pastikan file gambar `og:image` dapat diakses publik lewat HTTPS.  
Pemeriksaan: uji URL publik dengan Open Graph debugger (misalnya Facebook Sharing Debugger) setelah website tayang.

**Bagian: Twitter/X Card — `index.html`**  
File: `index.html`  
Cari dengan Ctrl+F: `name="twitter:card"`

KODE SAAT INI:
```html
<meta name="twitter:card" content="summary_large_image">
<meta name="twitter:title" content="Laras Boutique Stay — Hotel Butik &amp; Wellness di Bandung">
<meta name="twitter:description" content="Temukan ketenangan menginap di Laras Boutique Stay. Hotel butik 36 kamar dengan arsitektur hangat, Rona Dining, spa tenang, dan kolam courtyard.">
<meta name="twitter:image" content="https://larasboutiquestay.example/assets/images/01-lobby-sanctuary.jpg">
```

KODE PENGGANTI:
```html
<meta name="twitter:card" content="summary_large_image">
<meta name="twitter:title" content="GANTI_DENGAN_JUDUL_HALAMAN_UNIK">
<meta name="twitter:description" content="GANTI_DENGAN_DESKRIPSI_SINGKAT_HALAMAN">
<meta name="twitter:image" content="https://GANTI_DENGAN_DOMAIN_FINAL/assets/images/GANTI_NAMA_GAMBAR_OG.jpg">
```
Yang diganti: `twitter:title`, `twitter:description`, dan `twitter:image`. Pertahankan `summary_large_image`.  
Pemeriksaan: pastikan URL gambar mengarah ke file nyata yang dapat dibuka langsung di browser.

**Bagian: Favicon — `index.html`**  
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
Yang diganti: ganti file `favicon.svg` di root folder dengan logo ikon pelanggan (ukuran disarankan `64x64` persegi SVG). Jangan mengubah path relatif `favicon.svg` kecuali nama file diganti.  
Pemeriksaan: muat ulang halaman dengan cache dibersihkan (`Ctrl+Shift+R`) dan pastikan ikon tab browser berubah.

**Bagian: Heading Utama (H1) — `index.html`**  
File: `index.html`  
Cari dengan Ctrl+F: `<h1`

KODE SAAT INI:
```html
<h1 class="hero-home__title" data-i18n-html="home.hero_title">Ruang singgah yang <em>tenang, hangat,</em> dan terasa utuh.</h1>
```

KODE PENGGANTI:
```html
<!-- Pertahankan atribut class dan data-i18n/data-i18n-html agar bilingual tetap bekerja -->
<h1 class="hero-home__title" data-i18n-html="home.hero_title">GANTI_DENGAN_JUDUL_UTAMA_HALAMAN</h1>
```
Yang diganti: teks di dalam tag `<h1>` dan kunci `data-i18n` terkait di `assets/js/translations.js` (versi ID dan EN). Pastikan tetap ada tepat satu `<h1>` per halaman.  
Pemeriksaan: buka halaman dalam mode ID dan EN, pastikan judul H1 berubah sesuai bahasa dan hierarki heading tetap H1 → H2 → H3.

**Bagian: Gambar & Alt Text (Contoh Utama) — `index.html`**  
File: `index.html`  
Cari dengan Ctrl+F: `assets/images/`

KODE SAAT INI:
```html
<img src="assets/images/01-lobby-sanctuary.jpg" alt="Lobi Laras Boutique Stay dengan dinding plester lengkung rose lembut dan sofa velvet plum" width="1200" height="900">
```

KODE PENGGANTI:
```html
<img src="assets/images/01-lobby-sanctuary.jpg" alt="GANTI_DENGAN_DESKRIPSI_FOTO_YANG_AKURAT" width="1200" height="900">
```
Yang diganti: hanya nilai atribut `alt="..."` (dan nama file pada `src` jika file foto diganti). Pertahankan `loading`, `width`, `height`, dan class.  
Pemeriksaan: pastikan seluruh gambar tampil sempurna tanpa broken icon dan alt text menggambarkan isi foto secara akurat.

**Bagian: Structured Data (JSON-LD Hotel) — `index.html`**  
File: `index.html`  
Cari dengan Ctrl+F: `application/ld+json`

KODE SAAT INI:
```html
<script type="application/ld+json">
    {
      "@context": "https://schema.org",
      "@type": "Hotel",
      "name": "Laras Boutique Stay",
      "description": "Hotel butik kontemporer bernuansa wellness di Cihapit, Bandung dengan 36 kamar, spa tenang, kolam courtyard, dan Rona Dining.",
      "url": "https://larasboutiquestay.example/",
      "image": "https://larasboutiquestay.example/assets/images/01-lobby-sanctuary.jpg",
      "telephone": "+62-812-0000-0870",
      "checkinTime": "14:00",
      "checkoutTime": "12:00",
      "address": {
        "@type": "PostalAddress",
        "streetAddress": "Jl. Cendana No. 87, Cihapit",
        "addressLocality": "Bandung",
        "postalCode": "40114",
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
      "name": "GANTI_DENGAN_NAMA_HOTEL_ASLI",
      "description": "GANTI_DENGAN_DESKRIPSI_SINGKAT_HOTEL",
      "url": "https://GANTI_DENGAN_DOMAIN_FINAL/",
      "image": "https://GANTI_DENGAN_DOMAIN_FINAL/assets/images/01-lobby-sanctuary.jpg",
      "telephone": "GANTI_DENGAN_NOMOR_TELEPON_INTERNASIONAL",
      "checkinTime": "14:00",
      "checkoutTime": "12:00",
      "address": {
        "@type": "PostalAddress",
        "streetAddress": "GANTI_DENGAN_ALAMAT_LENGKAP",
        "addressLocality": "GANTI_DENGAN_KOTA",
        "postalCode": "GANTI_KODE_POS",
        "addressCountry": "ID"
      }
    }
    </script>
```
Yang diganti: seluruh nilai contoh (`name`, `description`, `url`, `image`, `telephone`, `checkinTime`, `checkoutTime`, dan blok `address`). Jangan memasukkan rating atau harga palsu.  
Pemeriksaan: validasi potongan JSON-LD dengan Google Rich Results Test atau Schema Markup Validator.

---

### Halaman: `pages/tentang.html` (TENTANG)

**Bagian: Title Tag — `pages/tentang.html`**  
File: `pages/tentang.html`  
Cari dengan Ctrl+F: `<title>`

KODE SAAT INI:
```html
<title>Tentang Hotel — Laras Boutique Stay</title>
```

KODE PENGGANTI:
```html
<title>GANTI_DENGAN_JUDUL_HALAMAN_UNIK — GANTI_DENGAN_NAMA_BRAND</title>
```
Yang diganti: teks di antara `<title>` dan `</title>`. Jaga agar unik untuk halaman ini dan tidak menumpuk kata kunci.  
Pemeriksaan: buka source halaman (`Ctrl+U`) atau tab browser, pastikan judul baru tampil satu kali dan sesuai isi halaman. *(Catatan: saat bahasa diganti di browser, `translations.js` juga memperbarui `document.title` secara dinamis — perbarui juga kunci `page.*.title` di `assets/js/translations.js`.)*

**Bagian: Meta Description — `pages/tentang.html`**  
File: `pages/tentang.html`  
Cari dengan Ctrl+F: `name="description"`

KODE SAAT INI:
```html
<meta name="description" content="Kenali profil, filosofi hospitality, cerita properti, lokasi, dan nilai layanan Laras Boutique Stay di Cihapit, Bandung.">
```

KODE PENGGANTI:
```html
<meta name="description" content="GANTI_DENGAN_DESKRIPSI_UNIK_HALAMAN_140_160_KARAKTER">
```
Yang diganti: hanya nilai `content="..."`. Jangan menghapus tag atau atribut `name="description"`.  
Pemeriksaan: cek `Ctrl+U`, pastikan meta description muncul satu kali dan sesuai topik halaman. Perbarui juga kunci `page.*.desc` di `assets/js/translations.js`.

**Bagian: Meta Robots — `pages/tentang.html`**  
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
Yang diganti: gunakan `index, follow` agar halaman publik dapat diindeks mesin pencari. Gunakan `noindex, nofollow` hanya untuk halaman sementara/privat.  
Pemeriksaan: pastikan tidak ada nilai `noindex` yang tertinggal saat website sudah siap tayang.

**Bagian: Canonical URL & Hreflang — `pages/tentang.html`**  
File: `pages/tentang.html`  
Cari dengan Ctrl+F: `rel="canonical"`

KODE SAAT INI:
```html
<link rel="canonical" href="https://larasboutiquestay.example/pages/tentang.html">
<link rel="alternate" hreflang="id" href="https://larasboutiquestay.example/pages/tentang.html">
<link rel="alternate" hreflang="x-default" href="https://larasboutiquestay.example/pages/tentang.html">
```

KODE PENGGANTI:
```html
<link rel="canonical" href="https://GANTI_DENGAN_DOMAIN_FINAL/pages/tentang.html">
<link rel="alternate" hreflang="id" href="https://GANTI_DENGAN_DOMAIN_FINAL/pages/tentang.html">
<link rel="alternate" hreflang="x-default" href="https://GANTI_DENGAN_DOMAIN_FINAL/pages/tentang.html">
```
Yang diganti: ganti `larasboutiquestay.example` menjadi domain HTTPS final milik pelanggan. Jangan mengubah URL menjadi halaman lain. *(Catatan: switching ID/EN di website statis ini terjadi di sisi klien pada URL yang sama, sehingga hanya hreflang `id` dan `x-default` yang dipasang.)*  
Pemeriksaan: buka halaman lewat `Ctrl+U` dan pastikan canonical mengarah ke URL HTTPS final halaman itu sendiri.

**Bagian: Open Graph (Pratinjau Media Sosial) — `pages/tentang.html`**  
File: `pages/tentang.html`  
Cari dengan Ctrl+F: `property="og:type"`

KODE SAAT INI:
```html
<meta property="og:type" content="website">
<meta property="og:locale" content="id_ID">
<meta property="og:locale:alternate" content="en_US">
<meta property="og:title" content="Tentang Hotel — Laras Boutique Stay">
<meta property="og:description" content="Kenali profil, filosofi hospitality, cerita properti, lokasi, dan nilai layanan Laras Boutique Stay di Cihapit, Bandung.">
<meta property="og:url" content="https://larasboutiquestay.example/pages/tentang.html">
<meta property="og:image" content="https://larasboutiquestay.example/assets/images/14-hotel-facade-evening.jpg">
```

KODE PENGGANTI:
```html
<meta property="og:type" content="website">
<meta property="og:locale" content="id_ID">
<meta property="og:locale:alternate" content="en_US">
<meta property="og:title" content="GANTI_DENGAN_JUDUL_HALAMAN_UNIK">
<meta property="og:description" content="GANTI_DENGAN_DESKRIPSI_SINGKAT_HALAMAN">
<meta property="og:url" content="https://GANTI_DENGAN_DOMAIN_FINAL/pages/tentang.html">
<meta property="og:image" content="https://GANTI_DENGAN_DOMAIN_FINAL/assets/images/GANTI_NAMA_GAMBAR_OG.jpg">
```
Yang diganti: nilai `content` pada `og:title`, `og:description`, `og:url`, dan `og:image`. Pastikan file gambar `og:image` dapat diakses publik lewat HTTPS.  
Pemeriksaan: uji URL publik dengan Open Graph debugger (misalnya Facebook Sharing Debugger) setelah website tayang.

**Bagian: Twitter/X Card — `pages/tentang.html`**  
File: `pages/tentang.html`  
Cari dengan Ctrl+F: `name="twitter:card"`

KODE SAAT INI:
```html
<meta name="twitter:card" content="summary_large_image">
<meta name="twitter:title" content="Tentang Hotel — Laras Boutique Stay">
<meta name="twitter:description" content="Kenali profil, filosofi hospitality, cerita properti, lokasi, dan nilai layanan Laras Boutique Stay di Cihapit, Bandung.">
<meta name="twitter:image" content="https://larasboutiquestay.example/assets/images/14-hotel-facade-evening.jpg">
```

KODE PENGGANTI:
```html
<meta name="twitter:card" content="summary_large_image">
<meta name="twitter:title" content="GANTI_DENGAN_JUDUL_HALAMAN_UNIK">
<meta name="twitter:description" content="GANTI_DENGAN_DESKRIPSI_SINGKAT_HALAMAN">
<meta name="twitter:image" content="https://GANTI_DENGAN_DOMAIN_FINAL/assets/images/GANTI_NAMA_GAMBAR_OG.jpg">
```
Yang diganti: `twitter:title`, `twitter:description`, dan `twitter:image`. Pertahankan `summary_large_image`.  
Pemeriksaan: pastikan URL gambar mengarah ke file nyata yang dapat dibuka langsung di browser.

**Bagian: Favicon — `pages/tentang.html`**  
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
Yang diganti: ganti file `favicon.svg` di root folder dengan logo ikon pelanggan (ukuran disarankan `64x64` persegi SVG). Jangan mengubah path relatif `../favicon.svg` kecuali nama file diganti.  
Pemeriksaan: muat ulang halaman dengan cache dibersihkan (`Ctrl+Shift+R`) dan pastikan ikon tab browser berubah.

**Bagian: Heading Utama (H1) — `pages/tentang.html`**  
File: `pages/tentang.html`  
Cari dengan Ctrl+F: `<h1`

KODE SAAT INI:
```html
<h1 class="page-hero__title" data-i18n="about.title">Dirancang seperti rumah singgah yang tenang di tengah kota.</h1>
```

KODE PENGGANTI:
```html
<!-- Pertahankan atribut class dan data-i18n/data-i18n-html agar bilingual tetap bekerja -->
<h1 class="page-hero__title" data-i18n="about.title">GANTI_DENGAN_JUDUL_UTAMA_HALAMAN</h1>
```
Yang diganti: teks di dalam tag `<h1>` dan kunci `data-i18n` terkait di `assets/js/translations.js` (versi ID dan EN). Pastikan tetap ada tepat satu `<h1>` per halaman.  
Pemeriksaan: buka halaman dalam mode ID dan EN, pastikan judul H1 berubah sesuai bahasa dan hierarki heading tetap H1 → H2 → H3.

**Bagian: Gambar & Alt Text (Contoh Utama) — `pages/tentang.html`**  
File: `pages/tentang.html`  
Cari dengan Ctrl+F: `assets/images/`

KODE SAAT INI:
```html
<img src="../assets/images/14-hotel-facade-evening.jpg" alt="Fasad eksterior Laras Boutique Stay dan kolam refleksi pada sore menjelang malam" width="1200" height="750">
```

KODE PENGGANTI:
```html
<img src="../assets/images/14-hotel-facade-evening.jpg" alt="GANTI_DENGAN_DESKRIPSI_FOTO_YANG_AKURAT" width="1200" height="750">
```
Yang diganti: hanya nilai atribut `alt="..."` (dan nama file pada `src` jika file foto diganti). Pertahankan `loading`, `width`, `height`, dan class.  
Pemeriksaan: pastikan seluruh gambar tampil sempurna tanpa broken icon dan alt text menggambarkan isi foto secara akurat.

**Bagian: Structured Data (JSON-LD) — `pages/tentang.html`**  
Status: **TIDAK DIGUNAKAN** pada halaman ini (schema `Hotel` hanya dipasang pada `index.html` sebagai halaman utama entitas properti agar tidak duplikat).

---

### Halaman: `pages/tipe-kamar.html` (TIPE-KAMAR)

**Bagian: Title Tag — `pages/tipe-kamar.html`**  
File: `pages/tipe-kamar.html`  
Cari dengan Ctrl+F: `<title>`

KODE SAAT INI:
```html
<title>Tipe Kamar — Laras Boutique Stay</title>
```

KODE PENGGANTI:
```html
<title>GANTI_DENGAN_JUDUL_HALAMAN_UNIK — GANTI_DENGAN_NAMA_BRAND</title>
```
Yang diganti: teks di antara `<title>` dan `</title>`. Jaga agar unik untuk halaman ini dan tidak menumpuk kata kunci.  
Pemeriksaan: buka source halaman (`Ctrl+U`) atau tab browser, pastikan judul baru tampil satu kali dan sesuai isi halaman. *(Catatan: saat bahasa diganti di browser, `translations.js` juga memperbarui `document.title` secara dinamis — perbarui juga kunci `page.*.title` di `assets/js/translations.js`.)*

**Bagian: Meta Description — `pages/tipe-kamar.html`**  
File: `pages/tipe-kamar.html`  
Cari dengan Ctrl+F: `name="description"`

KODE SAAT INI:
```html
<meta name="description" content="Jelajahi 4 kategori kamar &amp; suite di Laras Boutique Stay lengkap dengan kapasitas, luas kamar, tipe tempat tidur, dan ringkasan fasilitas.">
```

KODE PENGGANTI:
```html
<meta name="description" content="GANTI_DENGAN_DESKRIPSI_UNIK_HALAMAN_140_160_KARAKTER">
```
Yang diganti: hanya nilai `content="..."`. Jangan menghapus tag atau atribut `name="description"`.  
Pemeriksaan: cek `Ctrl+U`, pastikan meta description muncul satu kali dan sesuai topik halaman. Perbarui juga kunci `page.*.desc` di `assets/js/translations.js`.

**Bagian: Meta Robots — `pages/tipe-kamar.html`**  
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
Yang diganti: gunakan `index, follow` agar halaman publik dapat diindeks mesin pencari. Gunakan `noindex, nofollow` hanya untuk halaman sementara/privat.  
Pemeriksaan: pastikan tidak ada nilai `noindex` yang tertinggal saat website sudah siap tayang.

**Bagian: Canonical URL & Hreflang — `pages/tipe-kamar.html`**  
File: `pages/tipe-kamar.html`  
Cari dengan Ctrl+F: `rel="canonical"`

KODE SAAT INI:
```html
<link rel="canonical" href="https://larasboutiquestay.example/pages/tipe-kamar.html">
<link rel="alternate" hreflang="id" href="https://larasboutiquestay.example/pages/tipe-kamar.html">
<link rel="alternate" hreflang="x-default" href="https://larasboutiquestay.example/pages/tipe-kamar.html">
```

KODE PENGGANTI:
```html
<link rel="canonical" href="https://GANTI_DENGAN_DOMAIN_FINAL/pages/tipe-kamar.html">
<link rel="alternate" hreflang="id" href="https://GANTI_DENGAN_DOMAIN_FINAL/pages/tipe-kamar.html">
<link rel="alternate" hreflang="x-default" href="https://GANTI_DENGAN_DOMAIN_FINAL/pages/tipe-kamar.html">
```
Yang diganti: ganti `larasboutiquestay.example` menjadi domain HTTPS final milik pelanggan. Jangan mengubah URL menjadi halaman lain. *(Catatan: switching ID/EN di website statis ini terjadi di sisi klien pada URL yang sama, sehingga hanya hreflang `id` dan `x-default` yang dipasang.)*  
Pemeriksaan: buka halaman lewat `Ctrl+U` dan pastikan canonical mengarah ke URL HTTPS final halaman itu sendiri.

**Bagian: Open Graph (Pratinjau Media Sosial) — `pages/tipe-kamar.html`**  
File: `pages/tipe-kamar.html`  
Cari dengan Ctrl+F: `property="og:type"`

KODE SAAT INI:
```html
<meta property="og:type" content="website">
<meta property="og:locale" content="id_ID">
<meta property="og:locale:alternate" content="en_US">
<meta property="og:title" content="Tipe Kamar — Laras Boutique Stay">
<meta property="og:description" content="Jelajahi 4 kategori kamar &amp; suite di Laras Boutique Stay lengkap dengan kapasitas, luas kamar, tipe tempat tidur, dan ringkasan fasilitas.">
<meta property="og:url" content="https://larasboutiquestay.example/pages/tipe-kamar.html">
<meta property="og:image" content="https://larasboutiquestay.example/assets/images/02-room-deluxe-king.jpg">
```

KODE PENGGANTI:
```html
<meta property="og:type" content="website">
<meta property="og:locale" content="id_ID">
<meta property="og:locale:alternate" content="en_US">
<meta property="og:title" content="GANTI_DENGAN_JUDUL_HALAMAN_UNIK">
<meta property="og:description" content="GANTI_DENGAN_DESKRIPSI_SINGKAT_HALAMAN">
<meta property="og:url" content="https://GANTI_DENGAN_DOMAIN_FINAL/pages/tipe-kamar.html">
<meta property="og:image" content="https://GANTI_DENGAN_DOMAIN_FINAL/assets/images/GANTI_NAMA_GAMBAR_OG.jpg">
```
Yang diganti: nilai `content` pada `og:title`, `og:description`, `og:url`, dan `og:image`. Pastikan file gambar `og:image` dapat diakses publik lewat HTTPS.  
Pemeriksaan: uji URL publik dengan Open Graph debugger (misalnya Facebook Sharing Debugger) setelah website tayang.

**Bagian: Twitter/X Card — `pages/tipe-kamar.html`**  
File: `pages/tipe-kamar.html`  
Cari dengan Ctrl+F: `name="twitter:card"`

KODE SAAT INI:
```html
<meta name="twitter:card" content="summary_large_image">
<meta name="twitter:title" content="Tipe Kamar — Laras Boutique Stay">
<meta name="twitter:description" content="Jelajahi 4 kategori kamar &amp; suite di Laras Boutique Stay lengkap dengan kapasitas, luas kamar, tipe tempat tidur, dan ringkasan fasilitas.">
<meta name="twitter:image" content="https://larasboutiquestay.example/assets/images/02-room-deluxe-king.jpg">
```

KODE PENGGANTI:
```html
<meta name="twitter:card" content="summary_large_image">
<meta name="twitter:title" content="GANTI_DENGAN_JUDUL_HALAMAN_UNIK">
<meta name="twitter:description" content="GANTI_DENGAN_DESKRIPSI_SINGKAT_HALAMAN">
<meta name="twitter:image" content="https://GANTI_DENGAN_DOMAIN_FINAL/assets/images/GANTI_NAMA_GAMBAR_OG.jpg">
```
Yang diganti: `twitter:title`, `twitter:description`, dan `twitter:image`. Pertahankan `summary_large_image`.  
Pemeriksaan: pastikan URL gambar mengarah ke file nyata yang dapat dibuka langsung di browser.

**Bagian: Favicon — `pages/tipe-kamar.html`**  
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
Yang diganti: ganti file `favicon.svg` di root folder dengan logo ikon pelanggan (ukuran disarankan `64x64` persegi SVG). Jangan mengubah path relatif `../favicon.svg` kecuali nama file diganti.  
Pemeriksaan: muat ulang halaman dengan cache dibersihkan (`Ctrl+Shift+R`) dan pastikan ikon tab browser berubah.

**Bagian: Heading Utama (H1) — `pages/tipe-kamar.html`**  
File: `pages/tipe-kamar.html`  
Cari dengan Ctrl+F: `<h1`

KODE SAAT INI:
```html
<h1 class="page-hero__title" data-i18n="rooms.title">Empat kategori ruang untuk setiap kebutuhan singgah.</h1>
```

KODE PENGGANTI:
```html
<!-- Pertahankan atribut class dan data-i18n/data-i18n-html agar bilingual tetap bekerja -->
<h1 class="page-hero__title" data-i18n="rooms.title">GANTI_DENGAN_JUDUL_UTAMA_HALAMAN</h1>
```
Yang diganti: teks di dalam tag `<h1>` dan kunci `data-i18n` terkait di `assets/js/translations.js` (versi ID dan EN). Pastikan tetap ada tepat satu `<h1>` per halaman.  
Pemeriksaan: buka halaman dalam mode ID dan EN, pastikan judul H1 berubah sesuai bahasa dan hierarki heading tetap H1 → H2 → H3.

**Bagian: Gambar & Alt Text (Contoh Utama) — `pages/tipe-kamar.html`**  
File: `pages/tipe-kamar.html`  
Cari dengan Ctrl+F: `assets/images/`

KODE SAAT INI:
```html
<img src="../assets/images/02-room-deluxe-king.jpg" alt="Koleksi kamar dan suite di Laras Boutique Stay" width="1200" height="750">
```

KODE PENGGANTI:
```html
<img src="../assets/images/02-room-deluxe-king.jpg" alt="GANTI_DENGAN_DESKRIPSI_FOTO_YANG_AKURAT" width="1200" height="750">
```
Yang diganti: hanya nilai atribut `alt="..."` (dan nama file pada `src` jika file foto diganti). Pertahankan `loading`, `width`, `height`, dan class.  
Pemeriksaan: pastikan seluruh gambar tampil sempurna tanpa broken icon dan alt text menggambarkan isi foto secara akurat.

**Bagian: Structured Data (JSON-LD) — `pages/tipe-kamar.html`**  
Status: **TIDAK DIGUNAKAN** pada halaman ini (schema `Hotel` hanya dipasang pada `index.html` sebagai halaman utama entitas properti agar tidak duplikat).

---

### Halaman: `pages/detail-kamar.html` (DETAIL-KAMAR)

**Bagian: Title Tag — `pages/detail-kamar.html`**  
File: `pages/detail-kamar.html`  
Cari dengan Ctrl+F: `<title>`

KODE SAAT INI:
```html
<title>Detail Kamar &amp; Kebijakan — Laras Boutique Stay</title>
```

KODE PENGGANTI:
```html
<title>GANTI_DENGAN_JUDUL_HALAMAN_UNIK — GANTI_DENGAN_NAMA_BRAND</title>
```
Yang diganti: teks di antara `<title>` dan `</title>`. Jaga agar unik untuk halaman ini dan tidak menumpuk kata kunci.  
Pemeriksaan: buka source halaman (`Ctrl+U`) atau tab browser, pastikan judul baru tampil satu kali dan sesuai isi halaman. *(Catatan: saat bahasa diganti di browser, `translations.js` juga memperbarui `document.title` secara dinamis — perbarui juga kunci `page.*.title` di `assets/js/translations.js`.)*

**Bagian: Meta Description — `pages/detail-kamar.html`**  
File: `pages/detail-kamar.html`  
Cari dengan Ctrl+F: `name="description"`

KODE SAAT INI:
```html
<meta name="description" content="Informasi mendalam mengenai fasilitas kamar, konfigurasi tempat tidur, kebijakan check-in, dan referensi tarif demo Laras Boutique Stay.">
```

KODE PENGGANTI:
```html
<meta name="description" content="GANTI_DENGAN_DESKRIPSI_UNIK_HALAMAN_140_160_KARAKTER">
```
Yang diganti: hanya nilai `content="..."`. Jangan menghapus tag atau atribut `name="description"`.  
Pemeriksaan: cek `Ctrl+U`, pastikan meta description muncul satu kali dan sesuai topik halaman. Perbarui juga kunci `page.*.desc` di `assets/js/translations.js`.

**Bagian: Meta Robots — `pages/detail-kamar.html`**  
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
Yang diganti: gunakan `index, follow` agar halaman publik dapat diindeks mesin pencari. Gunakan `noindex, nofollow` hanya untuk halaman sementara/privat.  
Pemeriksaan: pastikan tidak ada nilai `noindex` yang tertinggal saat website sudah siap tayang.

**Bagian: Canonical URL & Hreflang — `pages/detail-kamar.html`**  
File: `pages/detail-kamar.html`  
Cari dengan Ctrl+F: `rel="canonical"`

KODE SAAT INI:
```html
<link rel="canonical" href="https://larasboutiquestay.example/pages/detail-kamar.html">
<link rel="alternate" hreflang="id" href="https://larasboutiquestay.example/pages/detail-kamar.html">
<link rel="alternate" hreflang="x-default" href="https://larasboutiquestay.example/pages/detail-kamar.html">
```

KODE PENGGANTI:
```html
<link rel="canonical" href="https://GANTI_DENGAN_DOMAIN_FINAL/pages/detail-kamar.html">
<link rel="alternate" hreflang="id" href="https://GANTI_DENGAN_DOMAIN_FINAL/pages/detail-kamar.html">
<link rel="alternate" hreflang="x-default" href="https://GANTI_DENGAN_DOMAIN_FINAL/pages/detail-kamar.html">
```
Yang diganti: ganti `larasboutiquestay.example` menjadi domain HTTPS final milik pelanggan. Jangan mengubah URL menjadi halaman lain. *(Catatan: switching ID/EN di website statis ini terjadi di sisi klien pada URL yang sama, sehingga hanya hreflang `id` dan `x-default` yang dipasang.)*  
Pemeriksaan: buka halaman lewat `Ctrl+U` dan pastikan canonical mengarah ke URL HTTPS final halaman itu sendiri.

**Bagian: Open Graph (Pratinjau Media Sosial) — `pages/detail-kamar.html`**  
File: `pages/detail-kamar.html`  
Cari dengan Ctrl+F: `property="og:type"`

KODE SAAT INI:
```html
<meta property="og:type" content="website">
<meta property="og:locale" content="id_ID">
<meta property="og:locale:alternate" content="en_US">
<meta property="og:title" content="Detail Kamar &amp; Kebijakan — Laras Boutique Stay">
<meta property="og:description" content="Informasi mendalam mengenai fasilitas kamar, konfigurasi tempat tidur, kebijakan check-in, dan referensi tarif demo Laras Boutique Stay.">
<meta property="og:url" content="https://larasboutiquestay.example/pages/detail-kamar.html">
<meta property="og:image" content="https://larasboutiquestay.example/assets/images/03-room-premier-suite.jpg">
```

KODE PENGGANTI:
```html
<meta property="og:type" content="website">
<meta property="og:locale" content="id_ID">
<meta property="og:locale:alternate" content="en_US">
<meta property="og:title" content="GANTI_DENGAN_JUDUL_HALAMAN_UNIK">
<meta property="og:description" content="GANTI_DENGAN_DESKRIPSI_SINGKAT_HALAMAN">
<meta property="og:url" content="https://GANTI_DENGAN_DOMAIN_FINAL/pages/detail-kamar.html">
<meta property="og:image" content="https://GANTI_DENGAN_DOMAIN_FINAL/assets/images/GANTI_NAMA_GAMBAR_OG.jpg">
```
Yang diganti: nilai `content` pada `og:title`, `og:description`, `og:url`, dan `og:image`. Pastikan file gambar `og:image` dapat diakses publik lewat HTTPS.  
Pemeriksaan: uji URL publik dengan Open Graph debugger (misalnya Facebook Sharing Debugger) setelah website tayang.

**Bagian: Twitter/X Card — `pages/detail-kamar.html`**  
File: `pages/detail-kamar.html`  
Cari dengan Ctrl+F: `name="twitter:card"`

KODE SAAT INI:
```html
<meta name="twitter:card" content="summary_large_image">
<meta name="twitter:title" content="Detail Kamar &amp; Kebijakan — Laras Boutique Stay">
<meta name="twitter:description" content="Informasi mendalam mengenai fasilitas kamar, konfigurasi tempat tidur, kebijakan check-in, dan referensi tarif demo Laras Boutique Stay.">
<meta name="twitter:image" content="https://larasboutiquestay.example/assets/images/03-room-premier-suite.jpg">
```

KODE PENGGANTI:
```html
<meta name="twitter:card" content="summary_large_image">
<meta name="twitter:title" content="GANTI_DENGAN_JUDUL_HALAMAN_UNIK">
<meta name="twitter:description" content="GANTI_DENGAN_DESKRIPSI_SINGKAT_HALAMAN">
<meta name="twitter:image" content="https://GANTI_DENGAN_DOMAIN_FINAL/assets/images/GANTI_NAMA_GAMBAR_OG.jpg">
```
Yang diganti: `twitter:title`, `twitter:description`, dan `twitter:image`. Pertahankan `summary_large_image`.  
Pemeriksaan: pastikan URL gambar mengarah ke file nyata yang dapat dibuka langsung di browser.

**Bagian: Favicon — `pages/detail-kamar.html`**  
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
Yang diganti: ganti file `favicon.svg` di root folder dengan logo ikon pelanggan (ukuran disarankan `64x64` persegi SVG). Jangan mengubah path relatif `../favicon.svg` kecuali nama file diganti.  
Pemeriksaan: muat ulang halaman dengan cache dibersihkan (`Ctrl+Shift+R`) dan pastikan ikon tab browser berubah.

**Bagian: Heading Utama (H1) — `pages/detail-kamar.html`**  
File: `pages/detail-kamar.html`  
Cari dengan Ctrl+F: `<h1`

KODE SAAT INI:
```html
<h1 class="page-hero__title" data-i18n="rdetail.title">Detail setiap kategori kamar dan kebijakan menginap.</h1>
```

KODE PENGGANTI:
```html
<!-- Pertahankan atribut class dan data-i18n/data-i18n-html agar bilingual tetap bekerja -->
<h1 class="page-hero__title" data-i18n="rdetail.title">GANTI_DENGAN_JUDUL_UTAMA_HALAMAN</h1>
```
Yang diganti: teks di dalam tag `<h1>` dan kunci `data-i18n` terkait di `assets/js/translations.js` (versi ID dan EN). Pastikan tetap ada tepat satu `<h1>` per halaman.  
Pemeriksaan: buka halaman dalam mode ID dan EN, pastikan judul H1 berubah sesuai bahasa dan hierarki heading tetap H1 → H2 → H3.

**Bagian: Gambar & Alt Text (Contoh Utama) — `pages/detail-kamar.html`**  
File: `pages/detail-kamar.html`  
Cari dengan Ctrl+F: `assets/images/`

KODE SAAT INI:
```html
<img src="../assets/images/03-room-premier-suite.jpg" alt="Interior Premier Wellness Suite Laras Boutique Stay" width="1200" height="750">
```

KODE PENGGANTI:
```html
<img src="../assets/images/03-room-premier-suite.jpg" alt="GANTI_DENGAN_DESKRIPSI_FOTO_YANG_AKURAT" width="1200" height="750">
```
Yang diganti: hanya nilai atribut `alt="..."` (dan nama file pada `src` jika file foto diganti). Pertahankan `loading`, `width`, `height`, dan class.  
Pemeriksaan: pastikan seluruh gambar tampil sempurna tanpa broken icon dan alt text menggambarkan isi foto secara akurat.

**Bagian: Structured Data (JSON-LD) — `pages/detail-kamar.html`**  
Status: **TIDAK DIGUNAKAN** pada halaman ini (schema `Hotel` hanya dipasang pada `index.html` sebagai halaman utama entitas properti agar tidak duplikat).

---

### Halaman: `pages/fasilitas.html` (FASILITAS)

**Bagian: Title Tag — `pages/fasilitas.html`**  
File: `pages/fasilitas.html`  
Cari dengan Ctrl+F: `<title>`

KODE SAAT INI:
```html
<title>Fasilitas Hotel — Laras Boutique Stay</title>
```

KODE PENGGANTI:
```html
<title>GANTI_DENGAN_JUDUL_HALAMAN_UNIK — GANTI_DENGAN_NAMA_BRAND</title>
```
Yang diganti: teks di antara `<title>` dan `</title>`. Jaga agar unik untuk halaman ini dan tidak menumpuk kata kunci.  
Pemeriksaan: buka source halaman (`Ctrl+U`) atau tab browser, pastikan judul baru tampil satu kali dan sesuai isi halaman. *(Catatan: saat bahasa diganti di browser, `translations.js` juga memperbarui `document.title` secara dinamis — perbarui juga kunci `page.*.title` di `assets/js/translations.js`.)*

**Bagian: Meta Description — `pages/fasilitas.html`**  
File: `pages/fasilitas.html`  
Cari dengan Ctrl+F: `name="description"`

KODE SAAT INI:
```html
<meta name="description" content="Temukan fasilitas Laras Boutique Stay: kolam courtyard, Laras Spa Sanctuary, studio kebugaran, ruang acara privat, restoran, dan area parkir.">
```

KODE PENGGANTI:
```html
<meta name="description" content="GANTI_DENGAN_DESKRIPSI_UNIK_HALAMAN_140_160_KARAKTER">
```
Yang diganti: hanya nilai `content="..."`. Jangan menghapus tag atau atribut `name="description"`.  
Pemeriksaan: cek `Ctrl+U`, pastikan meta description muncul satu kali dan sesuai topik halaman. Perbarui juga kunci `page.*.desc` di `assets/js/translations.js`.

**Bagian: Meta Robots — `pages/fasilitas.html`**  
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
Yang diganti: gunakan `index, follow` agar halaman publik dapat diindeks mesin pencari. Gunakan `noindex, nofollow` hanya untuk halaman sementara/privat.  
Pemeriksaan: pastikan tidak ada nilai `noindex` yang tertinggal saat website sudah siap tayang.

**Bagian: Canonical URL & Hreflang — `pages/fasilitas.html`**  
File: `pages/fasilitas.html`  
Cari dengan Ctrl+F: `rel="canonical"`

KODE SAAT INI:
```html
<link rel="canonical" href="https://larasboutiquestay.example/pages/fasilitas.html">
<link rel="alternate" hreflang="id" href="https://larasboutiquestay.example/pages/fasilitas.html">
<link rel="alternate" hreflang="x-default" href="https://larasboutiquestay.example/pages/fasilitas.html">
```

KODE PENGGANTI:
```html
<link rel="canonical" href="https://GANTI_DENGAN_DOMAIN_FINAL/pages/fasilitas.html">
<link rel="alternate" hreflang="id" href="https://GANTI_DENGAN_DOMAIN_FINAL/pages/fasilitas.html">
<link rel="alternate" hreflang="x-default" href="https://GANTI_DENGAN_DOMAIN_FINAL/pages/fasilitas.html">
```
Yang diganti: ganti `larasboutiquestay.example` menjadi domain HTTPS final milik pelanggan. Jangan mengubah URL menjadi halaman lain. *(Catatan: switching ID/EN di website statis ini terjadi di sisi klien pada URL yang sama, sehingga hanya hreflang `id` dan `x-default` yang dipasang.)*  
Pemeriksaan: buka halaman lewat `Ctrl+U` dan pastikan canonical mengarah ke URL HTTPS final halaman itu sendiri.

**Bagian: Open Graph (Pratinjau Media Sosial) — `pages/fasilitas.html`**  
File: `pages/fasilitas.html`  
Cari dengan Ctrl+F: `property="og:type"`

KODE SAAT INI:
```html
<meta property="og:type" content="website">
<meta property="og:locale" content="id_ID">
<meta property="og:locale:alternate" content="en_US">
<meta property="og:title" content="Fasilitas Hotel — Laras Boutique Stay">
<meta property="og:description" content="Temukan fasilitas Laras Boutique Stay: kolam courtyard, Laras Spa Sanctuary, studio kebugaran, ruang acara privat, restoran, dan area parkir.">
<meta property="og:url" content="https://larasboutiquestay.example/pages/fasilitas.html">
<meta property="og:image" content="https://larasboutiquestay.example/assets/images/07-courtyard-pool.jpg">
```

KODE PENGGANTI:
```html
<meta property="og:type" content="website">
<meta property="og:locale" content="id_ID">
<meta property="og:locale:alternate" content="en_US">
<meta property="og:title" content="GANTI_DENGAN_JUDUL_HALAMAN_UNIK">
<meta property="og:description" content="GANTI_DENGAN_DESKRIPSI_SINGKAT_HALAMAN">
<meta property="og:url" content="https://GANTI_DENGAN_DOMAIN_FINAL/pages/fasilitas.html">
<meta property="og:image" content="https://GANTI_DENGAN_DOMAIN_FINAL/assets/images/GANTI_NAMA_GAMBAR_OG.jpg">
```
Yang diganti: nilai `content` pada `og:title`, `og:description`, `og:url`, dan `og:image`. Pastikan file gambar `og:image` dapat diakses publik lewat HTTPS.  
Pemeriksaan: uji URL publik dengan Open Graph debugger (misalnya Facebook Sharing Debugger) setelah website tayang.

**Bagian: Twitter/X Card — `pages/fasilitas.html`**  
File: `pages/fasilitas.html`  
Cari dengan Ctrl+F: `name="twitter:card"`

KODE SAAT INI:
```html
<meta name="twitter:card" content="summary_large_image">
<meta name="twitter:title" content="Fasilitas Hotel — Laras Boutique Stay">
<meta name="twitter:description" content="Temukan fasilitas Laras Boutique Stay: kolam courtyard, Laras Spa Sanctuary, studio kebugaran, ruang acara privat, restoran, dan area parkir.">
<meta name="twitter:image" content="https://larasboutiquestay.example/assets/images/07-courtyard-pool.jpg">
```

KODE PENGGANTI:
```html
<meta name="twitter:card" content="summary_large_image">
<meta name="twitter:title" content="GANTI_DENGAN_JUDUL_HALAMAN_UNIK">
<meta name="twitter:description" content="GANTI_DENGAN_DESKRIPSI_SINGKAT_HALAMAN">
<meta name="twitter:image" content="https://GANTI_DENGAN_DOMAIN_FINAL/assets/images/GANTI_NAMA_GAMBAR_OG.jpg">
```
Yang diganti: `twitter:title`, `twitter:description`, dan `twitter:image`. Pertahankan `summary_large_image`.  
Pemeriksaan: pastikan URL gambar mengarah ke file nyata yang dapat dibuka langsung di browser.

**Bagian: Favicon — `pages/fasilitas.html`**  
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
Yang diganti: ganti file `favicon.svg` di root folder dengan logo ikon pelanggan (ukuran disarankan `64x64` persegi SVG). Jangan mengubah path relatif `../favicon.svg` kecuali nama file diganti.  
Pemeriksaan: muat ulang halaman dengan cache dibersihkan (`Ctrl+Shift+R`) dan pastikan ikon tab browser berubah.

**Bagian: Heading Utama (H1) — `pages/fasilitas.html`**  
File: `pages/fasilitas.html`  
Cari dengan Ctrl+F: `<h1`

KODE SAAT INI:
```html
<h1 class="page-hero__title" data-i18n="fac.title">Dirancang agar setiap kebutuhan tamu tersedia di dekat Anda.</h1>
```

KODE PENGGANTI:
```html
<!-- Pertahankan atribut class dan data-i18n/data-i18n-html agar bilingual tetap bekerja -->
<h1 class="page-hero__title" data-i18n="fac.title">GANTI_DENGAN_JUDUL_UTAMA_HALAMAN</h1>
```
Yang diganti: teks di dalam tag `<h1>` dan kunci `data-i18n` terkait di `assets/js/translations.js` (versi ID dan EN). Pastikan tetap ada tepat satu `<h1>` per halaman.  
Pemeriksaan: buka halaman dalam mode ID dan EN, pastikan judul H1 berubah sesuai bahasa dan hierarki heading tetap H1 → H2 → H3.

**Bagian: Gambar & Alt Text (Contoh Utama) — `pages/fasilitas.html`**  
File: `pages/fasilitas.html`  
Cari dengan Ctrl+F: `assets/images/`

KODE SAAT INI:
```html
<img src="../assets/images/07-courtyard-pool.jpg" alt="Kolam renang courtyard Laras Boutique Stay" width="1200" height="750">
```

KODE PENGGANTI:
```html
<img src="../assets/images/07-courtyard-pool.jpg" alt="GANTI_DENGAN_DESKRIPSI_FOTO_YANG_AKURAT" width="1200" height="750">
```
Yang diganti: hanya nilai atribut `alt="..."` (dan nama file pada `src` jika file foto diganti). Pertahankan `loading`, `width`, `height`, dan class.  
Pemeriksaan: pastikan seluruh gambar tampil sempurna tanpa broken icon dan alt text menggambarkan isi foto secara akurat.

**Bagian: Structured Data (JSON-LD) — `pages/fasilitas.html`**  
Status: **TIDAK DIGUNAKAN** pada halaman ini (schema `Hotel` hanya dipasang pada `index.html` sebagai halaman utama entitas properti agar tidak duplikat).

---

### Halaman: `pages/restoran.html` (RESTORAN)

**Bagian: Title Tag — `pages/restoran.html`**  
File: `pages/restoran.html`  
Cari dengan Ctrl+F: `<title>`

KODE SAAT INI:
```html
<title>Restoran &amp; Dining — Laras Boutique Stay</title>
```

KODE PENGGANTI:
```html
<title>GANTI_DENGAN_JUDUL_HALAMAN_UNIK — GANTI_DENGAN_NAMA_BRAND</title>
```
Yang diganti: teks di antara `<title>` dan `</title>`. Jaga agar unik untuk halaman ini dan tidak menumpuk kata kunci.  
Pemeriksaan: buka source halaman (`Ctrl+U`) atau tab browser, pastikan judul baru tampil satu kali dan sesuai isi halaman. *(Catatan: saat bahasa diganti di browser, `translations.js` juga memperbarui `document.title` secara dinamis — perbarui juga kunci `page.*.title` di `assets/js/translations.js`.)*

**Bagian: Meta Description — `pages/restoran.html`**  
File: `pages/restoran.html`  
Cari dengan Ctrl+F: `name="description"`

KODE SAAT INI:
```html
<meta name="description" content="Nikmati Rona Dining, layanan kamar, menu sarapan artisan, teh sore, dan pilihan kopi spesialti di Laras Boutique Stay.">
```

KODE PENGGANTI:
```html
<meta name="description" content="GANTI_DENGAN_DESKRIPSI_UNIK_HALAMAN_140_160_KARAKTER">
```
Yang diganti: hanya nilai `content="..."`. Jangan menghapus tag atau atribut `name="description"`.  
Pemeriksaan: cek `Ctrl+U`, pastikan meta description muncul satu kali dan sesuai topik halaman. Perbarui juga kunci `page.*.desc` di `assets/js/translations.js`.

**Bagian: Meta Robots — `pages/restoran.html`**  
File: `pages/restoran.html`  
Cari dengan Ctrl+F: `name="robots"`

KODE SAAT INI:
```html
<meta name="robots" content="index, follow">
```

KODE PENGGANTI:
```html
<meta name="robots" content="index, follow">
```
Yang diganti: gunakan `index, follow` agar halaman publik dapat diindeks mesin pencari. Gunakan `noindex, nofollow` hanya untuk halaman sementara/privat.  
Pemeriksaan: pastikan tidak ada nilai `noindex` yang tertinggal saat website sudah siap tayang.

**Bagian: Canonical URL & Hreflang — `pages/restoran.html`**  
File: `pages/restoran.html`  
Cari dengan Ctrl+F: `rel="canonical"`

KODE SAAT INI:
```html
<link rel="canonical" href="https://larasboutiquestay.example/pages/restoran.html">
<link rel="alternate" hreflang="id" href="https://larasboutiquestay.example/pages/restoran.html">
<link rel="alternate" hreflang="x-default" href="https://larasboutiquestay.example/pages/restoran.html">
```

KODE PENGGANTI:
```html
<link rel="canonical" href="https://GANTI_DENGAN_DOMAIN_FINAL/pages/restoran.html">
<link rel="alternate" hreflang="id" href="https://GANTI_DENGAN_DOMAIN_FINAL/pages/restoran.html">
<link rel="alternate" hreflang="x-default" href="https://GANTI_DENGAN_DOMAIN_FINAL/pages/restoran.html">
```
Yang diganti: ganti `larasboutiquestay.example` menjadi domain HTTPS final milik pelanggan. Jangan mengubah URL menjadi halaman lain. *(Catatan: switching ID/EN di website statis ini terjadi di sisi klien pada URL yang sama, sehingga hanya hreflang `id` dan `x-default` yang dipasang.)*  
Pemeriksaan: buka halaman lewat `Ctrl+U` dan pastikan canonical mengarah ke URL HTTPS final halaman itu sendiri.

**Bagian: Open Graph (Pratinjau Media Sosial) — `pages/restoran.html`**  
File: `pages/restoran.html`  
Cari dengan Ctrl+F: `property="og:type"`

KODE SAAT INI:
```html
<meta property="og:type" content="website">
<meta property="og:locale" content="id_ID">
<meta property="og:locale:alternate" content="en_US">
<meta property="og:title" content="Restoran &amp; Dining — Laras Boutique Stay">
<meta property="og:description" content="Nikmati Rona Dining, layanan kamar, menu sarapan artisan, teh sore, dan pilihan kopi spesialti di Laras Boutique Stay.">
<meta property="og:url" content="https://larasboutiquestay.example/pages/restoran.html">
<meta property="og:image" content="https://larasboutiquestay.example/assets/images/06-restaurant-dining.jpg">
```

KODE PENGGANTI:
```html
<meta property="og:type" content="website">
<meta property="og:locale" content="id_ID">
<meta property="og:locale:alternate" content="en_US">
<meta property="og:title" content="GANTI_DENGAN_JUDUL_HALAMAN_UNIK">
<meta property="og:description" content="GANTI_DENGAN_DESKRIPSI_SINGKAT_HALAMAN">
<meta property="og:url" content="https://GANTI_DENGAN_DOMAIN_FINAL/pages/restoran.html">
<meta property="og:image" content="https://GANTI_DENGAN_DOMAIN_FINAL/assets/images/GANTI_NAMA_GAMBAR_OG.jpg">
```
Yang diganti: nilai `content` pada `og:title`, `og:description`, `og:url`, dan `og:image`. Pastikan file gambar `og:image` dapat diakses publik lewat HTTPS.  
Pemeriksaan: uji URL publik dengan Open Graph debugger (misalnya Facebook Sharing Debugger) setelah website tayang.

**Bagian: Twitter/X Card — `pages/restoran.html`**  
File: `pages/restoran.html`  
Cari dengan Ctrl+F: `name="twitter:card"`

KODE SAAT INI:
```html
<meta name="twitter:card" content="summary_large_image">
<meta name="twitter:title" content="Restoran &amp; Dining — Laras Boutique Stay">
<meta name="twitter:description" content="Nikmati Rona Dining, layanan kamar, menu sarapan artisan, teh sore, dan pilihan kopi spesialti di Laras Boutique Stay.">
<meta name="twitter:image" content="https://larasboutiquestay.example/assets/images/06-restaurant-dining.jpg">
```

KODE PENGGANTI:
```html
<meta name="twitter:card" content="summary_large_image">
<meta name="twitter:title" content="GANTI_DENGAN_JUDUL_HALAMAN_UNIK">
<meta name="twitter:description" content="GANTI_DENGAN_DESKRIPSI_SINGKAT_HALAMAN">
<meta name="twitter:image" content="https://GANTI_DENGAN_DOMAIN_FINAL/assets/images/GANTI_NAMA_GAMBAR_OG.jpg">
```
Yang diganti: `twitter:title`, `twitter:description`, dan `twitter:image`. Pertahankan `summary_large_image`.  
Pemeriksaan: pastikan URL gambar mengarah ke file nyata yang dapat dibuka langsung di browser.

**Bagian: Favicon — `pages/restoran.html`**  
File: `pages/restoran.html`  
Cari dengan Ctrl+F: `rel="icon"`

KODE SAAT INI:
```html
<link rel="icon" type="image/svg+xml" href="../favicon.svg">
```

KODE PENGGANTI:
```html
<link rel="icon" type="image/svg+xml" href="../favicon.svg">
```
Yang diganti: ganti file `favicon.svg` di root folder dengan logo ikon pelanggan (ukuran disarankan `64x64` persegi SVG). Jangan mengubah path relatif `../favicon.svg` kecuali nama file diganti.  
Pemeriksaan: muat ulang halaman dengan cache dibersihkan (`Ctrl+Shift+R`) dan pastikan ikon tab browser berubah.

**Bagian: Heading Utama (H1) — `pages/restoran.html`**  
File: `pages/restoran.html`  
Cari dengan Ctrl+F: `<h1`

KODE SAAT INI:
```html
<h1 class="page-hero__title" data-i18n="dining.title">Hidangan musiman yang hangat, kopi seduh tangan, dan ruang bersantap tenang.</h1>
```

KODE PENGGANTI:
```html
<!-- Pertahankan atribut class dan data-i18n/data-i18n-html agar bilingual tetap bekerja -->
<h1 class="page-hero__title" data-i18n="dining.title">GANTI_DENGAN_JUDUL_UTAMA_HALAMAN</h1>
```
Yang diganti: teks di dalam tag `<h1>` dan kunci `data-i18n` terkait di `assets/js/translations.js` (versi ID dan EN). Pastikan tetap ada tepat satu `<h1>` per halaman.  
Pemeriksaan: buka halaman dalam mode ID dan EN, pastikan judul H1 berubah sesuai bahasa dan hierarki heading tetap H1 → H2 → H3.

**Bagian: Gambar & Alt Text (Contoh Utama) — `pages/restoran.html`**  
File: `pages/restoran.html`  
Cari dengan Ctrl+F: `assets/images/`

KODE SAAT INI:
```html
<img src="../assets/images/06-restaurant-dining.jpg" alt="Interior Rona Dining dan Tea Lounge" width="1200" height="750">
```

KODE PENGGANTI:
```html
<img src="../assets/images/06-restaurant-dining.jpg" alt="GANTI_DENGAN_DESKRIPSI_FOTO_YANG_AKURAT" width="1200" height="750">
```
Yang diganti: hanya nilai atribut `alt="..."` (dan nama file pada `src` jika file foto diganti). Pertahankan `loading`, `width`, `height`, dan class.  
Pemeriksaan: pastikan seluruh gambar tampil sempurna tanpa broken icon dan alt text menggambarkan isi foto secara akurat.

**Bagian: Structured Data (JSON-LD) — `pages/restoran.html`**  
Status: **TIDAK DIGUNAKAN** pada halaman ini (schema `Hotel` hanya dipasang pada `index.html` sebagai halaman utama entitas properti agar tidak duplikat).

---

### Halaman: `pages/paket-menginap.html` (PAKET-MENGINAP)

**Bagian: Title Tag — `pages/paket-menginap.html`**  
File: `pages/paket-menginap.html`  
Cari dengan Ctrl+F: `<title>`

KODE SAAT INI:
```html
<title>Paket Menginap — Laras Boutique Stay</title>
```

KODE PENGGANTI:
```html
<title>GANTI_DENGAN_JUDUL_HALAMAN_UNIK — GANTI_DENGAN_NAMA_BRAND</title>
```
Yang diganti: teks di antara `<title>` dan `</title>`. Jaga agar unik untuk halaman ini dan tidak menumpuk kata kunci.  
Pemeriksaan: buka source halaman (`Ctrl+U`) atau tab browser, pastikan judul baru tampil satu kali dan sesuai isi halaman. *(Catatan: saat bahasa diganti di browser, `translations.js` juga memperbarui `document.title` secara dinamis — perbarui juga kunci `page.*.title` di `assets/js/translations.js`.)*

**Bagian: Meta Description — `pages/paket-menginap.html`**  
File: `pages/paket-menginap.html`  
Cari dengan Ctrl+F: `name="description"`

KODE SAAT INI:
```html
<meta name="description" content="Pilihan paket menginap terkurasi di Laras Boutique Stay: Tenang Akhir Pekan, Retreat &amp; Spa, dan Perjalanan Bisnis.">
```

KODE PENGGANTI:
```html
<meta name="description" content="GANTI_DENGAN_DESKRIPSI_UNIK_HALAMAN_140_160_KARAKTER">
```
Yang diganti: hanya nilai `content="..."`. Jangan menghapus tag atau atribut `name="description"`.  
Pemeriksaan: cek `Ctrl+U`, pastikan meta description muncul satu kali dan sesuai topik halaman. Perbarui juga kunci `page.*.desc` di `assets/js/translations.js`.

**Bagian: Meta Robots — `pages/paket-menginap.html`**  
File: `pages/paket-menginap.html`  
Cari dengan Ctrl+F: `name="robots"`

KODE SAAT INI:
```html
<meta name="robots" content="index, follow">
```

KODE PENGGANTI:
```html
<meta name="robots" content="index, follow">
```
Yang diganti: gunakan `index, follow` agar halaman publik dapat diindeks mesin pencari. Gunakan `noindex, nofollow` hanya untuk halaman sementara/privat.  
Pemeriksaan: pastikan tidak ada nilai `noindex` yang tertinggal saat website sudah siap tayang.

**Bagian: Canonical URL & Hreflang — `pages/paket-menginap.html`**  
File: `pages/paket-menginap.html`  
Cari dengan Ctrl+F: `rel="canonical"`

KODE SAAT INI:
```html
<link rel="canonical" href="https://larasboutiquestay.example/pages/paket-menginap.html">
<link rel="alternate" hreflang="id" href="https://larasboutiquestay.example/pages/paket-menginap.html">
<link rel="alternate" hreflang="x-default" href="https://larasboutiquestay.example/pages/paket-menginap.html">
```

KODE PENGGANTI:
```html
<link rel="canonical" href="https://GANTI_DENGAN_DOMAIN_FINAL/pages/paket-menginap.html">
<link rel="alternate" hreflang="id" href="https://GANTI_DENGAN_DOMAIN_FINAL/pages/paket-menginap.html">
<link rel="alternate" hreflang="x-default" href="https://GANTI_DENGAN_DOMAIN_FINAL/pages/paket-menginap.html">
```
Yang diganti: ganti `larasboutiquestay.example` menjadi domain HTTPS final milik pelanggan. Jangan mengubah URL menjadi halaman lain. *(Catatan: switching ID/EN di website statis ini terjadi di sisi klien pada URL yang sama, sehingga hanya hreflang `id` dan `x-default` yang dipasang.)*  
Pemeriksaan: buka halaman lewat `Ctrl+U` dan pastikan canonical mengarah ke URL HTTPS final halaman itu sendiri.

**Bagian: Open Graph (Pratinjau Media Sosial) — `pages/paket-menginap.html`**  
File: `pages/paket-menginap.html`  
Cari dengan Ctrl+F: `property="og:type"`

KODE SAAT INI:
```html
<meta property="og:type" content="website">
<meta property="og:locale" content="id_ID">
<meta property="og:locale:alternate" content="en_US">
<meta property="og:title" content="Paket Menginap — Laras Boutique Stay">
<meta property="og:description" content="Pilihan paket menginap terkurasi di Laras Boutique Stay: Tenang Akhir Pekan, Retreat &amp; Spa, dan Perjalanan Bisnis.">
<meta property="og:url" content="https://larasboutiquestay.example/pages/paket-menginap.html">
<meta property="og:image" content="https://larasboutiquestay.example/assets/images/05-spa-sanctuary.jpg">
```

KODE PENGGANTI:
```html
<meta property="og:type" content="website">
<meta property="og:locale" content="id_ID">
<meta property="og:locale:alternate" content="en_US">
<meta property="og:title" content="GANTI_DENGAN_JUDUL_HALAMAN_UNIK">
<meta property="og:description" content="GANTI_DENGAN_DESKRIPSI_SINGKAT_HALAMAN">
<meta property="og:url" content="https://GANTI_DENGAN_DOMAIN_FINAL/pages/paket-menginap.html">
<meta property="og:image" content="https://GANTI_DENGAN_DOMAIN_FINAL/assets/images/GANTI_NAMA_GAMBAR_OG.jpg">
```
Yang diganti: nilai `content` pada `og:title`, `og:description`, `og:url`, dan `og:image`. Pastikan file gambar `og:image` dapat diakses publik lewat HTTPS.  
Pemeriksaan: uji URL publik dengan Open Graph debugger (misalnya Facebook Sharing Debugger) setelah website tayang.

**Bagian: Twitter/X Card — `pages/paket-menginap.html`**  
File: `pages/paket-menginap.html`  
Cari dengan Ctrl+F: `name="twitter:card"`

KODE SAAT INI:
```html
<meta name="twitter:card" content="summary_large_image">
<meta name="twitter:title" content="Paket Menginap — Laras Boutique Stay">
<meta name="twitter:description" content="Pilihan paket menginap terkurasi di Laras Boutique Stay: Tenang Akhir Pekan, Retreat &amp; Spa, dan Perjalanan Bisnis.">
<meta name="twitter:image" content="https://larasboutiquestay.example/assets/images/05-spa-sanctuary.jpg">
```

KODE PENGGANTI:
```html
<meta name="twitter:card" content="summary_large_image">
<meta name="twitter:title" content="GANTI_DENGAN_JUDUL_HALAMAN_UNIK">
<meta name="twitter:description" content="GANTI_DENGAN_DESKRIPSI_SINGKAT_HALAMAN">
<meta name="twitter:image" content="https://GANTI_DENGAN_DOMAIN_FINAL/assets/images/GANTI_NAMA_GAMBAR_OG.jpg">
```
Yang diganti: `twitter:title`, `twitter:description`, dan `twitter:image`. Pertahankan `summary_large_image`.  
Pemeriksaan: pastikan URL gambar mengarah ke file nyata yang dapat dibuka langsung di browser.

**Bagian: Favicon — `pages/paket-menginap.html`**  
File: `pages/paket-menginap.html`  
Cari dengan Ctrl+F: `rel="icon"`

KODE SAAT INI:
```html
<link rel="icon" type="image/svg+xml" href="../favicon.svg">
```

KODE PENGGANTI:
```html
<link rel="icon" type="image/svg+xml" href="../favicon.svg">
```
Yang diganti: ganti file `favicon.svg` di root folder dengan logo ikon pelanggan (ukuran disarankan `64x64` persegi SVG). Jangan mengubah path relatif `../favicon.svg` kecuali nama file diganti.  
Pemeriksaan: muat ulang halaman dengan cache dibersihkan (`Ctrl+Shift+R`) dan pastikan ikon tab browser berubah.

**Bagian: Heading Utama (H1) — `pages/paket-menginap.html`**  
File: `pages/paket-menginap.html`  
Cari dengan Ctrl+F: `<h1`

KODE SAAT INI:
```html
<h1 class="page-hero__title" data-i18n="pkg.title">Satu paket lengkap untuk ritme perjalanan Anda.</h1>
```

KODE PENGGANTI:
```html
<!-- Pertahankan atribut class dan data-i18n/data-i18n-html agar bilingual tetap bekerja -->
<h1 class="page-hero__title" data-i18n="pkg.title">GANTI_DENGAN_JUDUL_UTAMA_HALAMAN</h1>
```
Yang diganti: teks di dalam tag `<h1>` dan kunci `data-i18n` terkait di `assets/js/translations.js` (versi ID dan EN). Pastikan tetap ada tepat satu `<h1>` per halaman.  
Pemeriksaan: buka halaman dalam mode ID dan EN, pastikan judul H1 berubah sesuai bahasa dan hierarki heading tetap H1 → H2 → H3.

**Bagian: Gambar & Alt Text (Contoh Utama) — `pages/paket-menginap.html`**  
File: `pages/paket-menginap.html`  
Cari dengan Ctrl+F: `assets/images/`

KODE SAAT INI:
```html
<img src="../assets/images/05-spa-sanctuary.jpg" alt="Paket Retreat dan Spa Laras Boutique Stay" width="1200" height="750">
```

KODE PENGGANTI:
```html
<img src="../assets/images/05-spa-sanctuary.jpg" alt="GANTI_DENGAN_DESKRIPSI_FOTO_YANG_AKURAT" width="1200" height="750">
```
Yang diganti: hanya nilai atribut `alt="..."` (dan nama file pada `src` jika file foto diganti). Pertahankan `loading`, `width`, `height`, dan class.  
Pemeriksaan: pastikan seluruh gambar tampil sempurna tanpa broken icon dan alt text menggambarkan isi foto secara akurat.

**Bagian: Structured Data (JSON-LD) — `pages/paket-menginap.html`**  
Status: **TIDAK DIGUNAKAN** pada halaman ini (schema `Hotel` hanya dipasang pada `index.html` sebagai halaman utama entitas properti agar tidak duplikat).

---

### Halaman: `pages/pengalaman.html` (PENGALAMAN)

**Bagian: Title Tag — `pages/pengalaman.html`**  
File: `pages/pengalaman.html`  
Cari dengan Ctrl+F: `<title>`

KODE SAAT INI:
```html
<title>Pengalaman &amp; Aktivitas — Laras Boutique Stay</title>
```

KODE PENGGANTI:
```html
<title>GANTI_DENGAN_JUDUL_HALAMAN_UNIK — GANTI_DENGAN_NAMA_BRAND</title>
```
Yang diganti: teks di antara `<title>` dan `</title>`. Jaga agar unik untuk halaman ini dan tidak menumpuk kata kunci.  
Pemeriksaan: buka source halaman (`Ctrl+U`) atau tab browser, pastikan judul baru tampil satu kali dan sesuai isi halaman. *(Catatan: saat bahasa diganti di browser, `translations.js` juga memperbarui `document.title` secara dinamis — perbarui juga kunci `page.*.title` di `assets/js/translations.js`.)*

**Bagian: Meta Description — `pages/pengalaman.html`**  
File: `pages/pengalaman.html`  
Cari dengan Ctrl+F: `name="description"`

KODE SAAT INI:
```html
<meta name="description" content="Temukan aktivitas wellness, yoga pagi, tur jalan kaki kawasan Cihapit, dan layanan tambahan tamu di Laras Boutique Stay.">
```

KODE PENGGANTI:
```html
<meta name="description" content="GANTI_DENGAN_DESKRIPSI_UNIK_HALAMAN_140_160_KARAKTER">
```
Yang diganti: hanya nilai `content="..."`. Jangan menghapus tag atau atribut `name="description"`.  
Pemeriksaan: cek `Ctrl+U`, pastikan meta description muncul satu kali dan sesuai topik halaman. Perbarui juga kunci `page.*.desc` di `assets/js/translations.js`.

**Bagian: Meta Robots — `pages/pengalaman.html`**  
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
Yang diganti: gunakan `index, follow` agar halaman publik dapat diindeks mesin pencari. Gunakan `noindex, nofollow` hanya untuk halaman sementara/privat.  
Pemeriksaan: pastikan tidak ada nilai `noindex` yang tertinggal saat website sudah siap tayang.

**Bagian: Canonical URL & Hreflang — `pages/pengalaman.html`**  
File: `pages/pengalaman.html`  
Cari dengan Ctrl+F: `rel="canonical"`

KODE SAAT INI:
```html
<link rel="canonical" href="https://larasboutiquestay.example/pages/pengalaman.html">
<link rel="alternate" hreflang="id" href="https://larasboutiquestay.example/pages/pengalaman.html">
<link rel="alternate" hreflang="x-default" href="https://larasboutiquestay.example/pages/pengalaman.html">
```

KODE PENGGANTI:
```html
<link rel="canonical" href="https://GANTI_DENGAN_DOMAIN_FINAL/pages/pengalaman.html">
<link rel="alternate" hreflang="id" href="https://GANTI_DENGAN_DOMAIN_FINAL/pages/pengalaman.html">
<link rel="alternate" hreflang="x-default" href="https://GANTI_DENGAN_DOMAIN_FINAL/pages/pengalaman.html">
```
Yang diganti: ganti `larasboutiquestay.example` menjadi domain HTTPS final milik pelanggan. Jangan mengubah URL menjadi halaman lain. *(Catatan: switching ID/EN di website statis ini terjadi di sisi klien pada URL yang sama, sehingga hanya hreflang `id` dan `x-default` yang dipasang.)*  
Pemeriksaan: buka halaman lewat `Ctrl+U` dan pastikan canonical mengarah ke URL HTTPS final halaman itu sendiri.

**Bagian: Open Graph (Pratinjau Media Sosial) — `pages/pengalaman.html`**  
File: `pages/pengalaman.html`  
Cari dengan Ctrl+F: `property="og:type"`

KODE SAAT INI:
```html
<meta property="og:type" content="website">
<meta property="og:locale" content="id_ID">
<meta property="og:locale:alternate" content="en_US">
<meta property="og:title" content="Pengalaman &amp; Aktivitas — Laras Boutique Stay">
<meta property="og:description" content="Temukan aktivitas wellness, yoga pagi, tur jalan kaki kawasan Cihapit, dan layanan tambahan tamu di Laras Boutique Stay.">
<meta property="og:url" content="https://larasboutiquestay.example/pages/pengalaman.html">
<meta property="og:image" content="https://larasboutiquestay.example/assets/images/10-yoga-experience.jpg">
```

KODE PENGGANTI:
```html
<meta property="og:type" content="website">
<meta property="og:locale" content="id_ID">
<meta property="og:locale:alternate" content="en_US">
<meta property="og:title" content="GANTI_DENGAN_JUDUL_HALAMAN_UNIK">
<meta property="og:description" content="GANTI_DENGAN_DESKRIPSI_SINGKAT_HALAMAN">
<meta property="og:url" content="https://GANTI_DENGAN_DOMAIN_FINAL/pages/pengalaman.html">
<meta property="og:image" content="https://GANTI_DENGAN_DOMAIN_FINAL/assets/images/GANTI_NAMA_GAMBAR_OG.jpg">
```
Yang diganti: nilai `content` pada `og:title`, `og:description`, `og:url`, dan `og:image`. Pastikan file gambar `og:image` dapat diakses publik lewat HTTPS.  
Pemeriksaan: uji URL publik dengan Open Graph debugger (misalnya Facebook Sharing Debugger) setelah website tayang.

**Bagian: Twitter/X Card — `pages/pengalaman.html`**  
File: `pages/pengalaman.html`  
Cari dengan Ctrl+F: `name="twitter:card"`

KODE SAAT INI:
```html
<meta name="twitter:card" content="summary_large_image">
<meta name="twitter:title" content="Pengalaman &amp; Aktivitas — Laras Boutique Stay">
<meta name="twitter:description" content="Temukan aktivitas wellness, yoga pagi, tur jalan kaki kawasan Cihapit, dan layanan tambahan tamu di Laras Boutique Stay.">
<meta name="twitter:image" content="https://larasboutiquestay.example/assets/images/10-yoga-experience.jpg">
```

KODE PENGGANTI:
```html
<meta name="twitter:card" content="summary_large_image">
<meta name="twitter:title" content="GANTI_DENGAN_JUDUL_HALAMAN_UNIK">
<meta name="twitter:description" content="GANTI_DENGAN_DESKRIPSI_SINGKAT_HALAMAN">
<meta name="twitter:image" content="https://GANTI_DENGAN_DOMAIN_FINAL/assets/images/GANTI_NAMA_GAMBAR_OG.jpg">
```
Yang diganti: `twitter:title`, `twitter:description`, dan `twitter:image`. Pertahankan `summary_large_image`.  
Pemeriksaan: pastikan URL gambar mengarah ke file nyata yang dapat dibuka langsung di browser.

**Bagian: Favicon — `pages/pengalaman.html`**  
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
Yang diganti: ganti file `favicon.svg` di root folder dengan logo ikon pelanggan (ukuran disarankan `64x64` persegi SVG). Jangan mengubah path relatif `../favicon.svg` kecuali nama file diganti.  
Pemeriksaan: muat ulang halaman dengan cache dibersihkan (`Ctrl+Shift+R`) dan pastikan ikon tab browser berubah.

**Bagian: Heading Utama (H1) — `pages/pengalaman.html`**  
File: `pages/pengalaman.html`  
Cari dengan Ctrl+F: `<h1`

KODE SAAT INI:
```html
<h1 class="page-hero__title" data-i18n="exp.title">Aktivitas pelan di dalam properti maupun di sudut sekitar.</h1>
```

KODE PENGGANTI:
```html
<!-- Pertahankan atribut class dan data-i18n/data-i18n-html agar bilingual tetap bekerja -->
<h1 class="page-hero__title" data-i18n="exp.title">GANTI_DENGAN_JUDUL_UTAMA_HALAMAN</h1>
```
Yang diganti: teks di dalam tag `<h1>` dan kunci `data-i18n` terkait di `assets/js/translations.js` (versi ID dan EN). Pastikan tetap ada tepat satu `<h1>` per halaman.  
Pemeriksaan: buka halaman dalam mode ID dan EN, pastikan judul H1 berubah sesuai bahasa dan hierarki heading tetap H1 → H2 → H3.

**Bagian: Gambar & Alt Text (Contoh Utama) — `pages/pengalaman.html`**  
File: `pages/pengalaman.html`  
Cari dengan Ctrl+F: `assets/images/`

KODE SAAT INI:
```html
<img src="../assets/images/10-yoga-experience.jpg" alt="Aktivitas yoga dan peregangan pagi saat matahari terbit" width="1200" height="750">
```

KODE PENGGANTI:
```html
<img src="../assets/images/10-yoga-experience.jpg" alt="GANTI_DENGAN_DESKRIPSI_FOTO_YANG_AKURAT" width="1200" height="750">
```
Yang diganti: hanya nilai atribut `alt="..."` (dan nama file pada `src` jika file foto diganti). Pertahankan `loading`, `width`, `height`, dan class.  
Pemeriksaan: pastikan seluruh gambar tampil sempurna tanpa broken icon dan alt text menggambarkan isi foto secara akurat.

**Bagian: Structured Data (JSON-LD) — `pages/pengalaman.html`**  
Status: **TIDAK DIGUNAKAN** pada halaman ini (schema `Hotel` hanya dipasang pada `index.html` sebagai halaman utama entitas properti agar tidak duplikat).

---

### Halaman: `pages/galeri.html` (GALERI)

**Bagian: Title Tag — `pages/galeri.html`**  
File: `pages/galeri.html`  
Cari dengan Ctrl+F: `<title>`

KODE SAAT INI:
```html
<title>Galeri Properti — Laras Boutique Stay</title>
```

KODE PENGGANTI:
```html
<title>GANTI_DENGAN_JUDUL_HALAMAN_UNIK — GANTI_DENGAN_NAMA_BRAND</title>
```
Yang diganti: teks di antara `<title>` dan `</title>`. Jaga agar unik untuk halaman ini dan tidak menumpuk kata kunci.  
Pemeriksaan: buka source halaman (`Ctrl+U`) atau tab browser, pastikan judul baru tampil satu kali dan sesuai isi halaman. *(Catatan: saat bahasa diganti di browser, `translations.js` juga memperbarui `document.title` secara dinamis — perbarui juga kunci `page.*.title` di `assets/js/translations.js`.)*

**Bagian: Meta Description — `pages/galeri.html`**  
File: `pages/galeri.html`  
Cari dengan Ctrl+F: `name="description"`

KODE SAAT INI:
```html
<meta name="description" content="Lihat 14 foto terkurasi kamar hotel, lobi, spa, restoran Rona Dining, kolam courtyard, dan suasana Laras Boutique Stay.">
```

KODE PENGGANTI:
```html
<meta name="description" content="GANTI_DENGAN_DESKRIPSI_UNIK_HALAMAN_140_160_KARAKTER">
```
Yang diganti: hanya nilai `content="..."`. Jangan menghapus tag atau atribut `name="description"`.  
Pemeriksaan: cek `Ctrl+U`, pastikan meta description muncul satu kali dan sesuai topik halaman. Perbarui juga kunci `page.*.desc` di `assets/js/translations.js`.

**Bagian: Meta Robots — `pages/galeri.html`**  
File: `pages/galeri.html`  
Cari dengan Ctrl+F: `name="robots"`

KODE SAAT INI:
```html
<meta name="robots" content="index, follow">
```

KODE PENGGANTI:
```html
<meta name="robots" content="index, follow">
```
Yang diganti: gunakan `index, follow` agar halaman publik dapat diindeks mesin pencari. Gunakan `noindex, nofollow` hanya untuk halaman sementara/privat.  
Pemeriksaan: pastikan tidak ada nilai `noindex` yang tertinggal saat website sudah siap tayang.

**Bagian: Canonical URL & Hreflang — `pages/galeri.html`**  
File: `pages/galeri.html`  
Cari dengan Ctrl+F: `rel="canonical"`

KODE SAAT INI:
```html
<link rel="canonical" href="https://larasboutiquestay.example/pages/galeri.html">
<link rel="alternate" hreflang="id" href="https://larasboutiquestay.example/pages/galeri.html">
<link rel="alternate" hreflang="x-default" href="https://larasboutiquestay.example/pages/galeri.html">
```

KODE PENGGANTI:
```html
<link rel="canonical" href="https://GANTI_DENGAN_DOMAIN_FINAL/pages/galeri.html">
<link rel="alternate" hreflang="id" href="https://GANTI_DENGAN_DOMAIN_FINAL/pages/galeri.html">
<link rel="alternate" hreflang="x-default" href="https://GANTI_DENGAN_DOMAIN_FINAL/pages/galeri.html">
```
Yang diganti: ganti `larasboutiquestay.example` menjadi domain HTTPS final milik pelanggan. Jangan mengubah URL menjadi halaman lain. *(Catatan: switching ID/EN di website statis ini terjadi di sisi klien pada URL yang sama, sehingga hanya hreflang `id` dan `x-default` yang dipasang.)*  
Pemeriksaan: buka halaman lewat `Ctrl+U` dan pastikan canonical mengarah ke URL HTTPS final halaman itu sendiri.

**Bagian: Open Graph (Pratinjau Media Sosial) — `pages/galeri.html`**  
File: `pages/galeri.html`  
Cari dengan Ctrl+F: `property="og:type"`

KODE SAAT INI:
```html
<meta property="og:type" content="website">
<meta property="og:locale" content="id_ID">
<meta property="og:locale:alternate" content="en_US">
<meta property="og:title" content="Galeri Properti — Laras Boutique Stay">
<meta property="og:description" content="Lihat 14 foto terkurasi kamar hotel, lobi, spa, restoran Rona Dining, kolam courtyard, dan suasana Laras Boutique Stay.">
<meta property="og:url" content="https://larasboutiquestay.example/pages/galeri.html">
<meta property="og:image" content="https://larasboutiquestay.example/assets/images/01-lobby-sanctuary.jpg">
```

KODE PENGGANTI:
```html
<meta property="og:type" content="website">
<meta property="og:locale" content="id_ID">
<meta property="og:locale:alternate" content="en_US">
<meta property="og:title" content="GANTI_DENGAN_JUDUL_HALAMAN_UNIK">
<meta property="og:description" content="GANTI_DENGAN_DESKRIPSI_SINGKAT_HALAMAN">
<meta property="og:url" content="https://GANTI_DENGAN_DOMAIN_FINAL/pages/galeri.html">
<meta property="og:image" content="https://GANTI_DENGAN_DOMAIN_FINAL/assets/images/GANTI_NAMA_GAMBAR_OG.jpg">
```
Yang diganti: nilai `content` pada `og:title`, `og:description`, `og:url`, dan `og:image`. Pastikan file gambar `og:image` dapat diakses publik lewat HTTPS.  
Pemeriksaan: uji URL publik dengan Open Graph debugger (misalnya Facebook Sharing Debugger) setelah website tayang.

**Bagian: Twitter/X Card — `pages/galeri.html`**  
File: `pages/galeri.html`  
Cari dengan Ctrl+F: `name="twitter:card"`

KODE SAAT INI:
```html
<meta name="twitter:card" content="summary_large_image">
<meta name="twitter:title" content="Galeri Properti — Laras Boutique Stay">
<meta name="twitter:description" content="Lihat 14 foto terkurasi kamar hotel, lobi, spa, restoran Rona Dining, kolam courtyard, dan suasana Laras Boutique Stay.">
<meta name="twitter:image" content="https://larasboutiquestay.example/assets/images/01-lobby-sanctuary.jpg">
```

KODE PENGGANTI:
```html
<meta name="twitter:card" content="summary_large_image">
<meta name="twitter:title" content="GANTI_DENGAN_JUDUL_HALAMAN_UNIK">
<meta name="twitter:description" content="GANTI_DENGAN_DESKRIPSI_SINGKAT_HALAMAN">
<meta name="twitter:image" content="https://GANTI_DENGAN_DOMAIN_FINAL/assets/images/GANTI_NAMA_GAMBAR_OG.jpg">
```
Yang diganti: `twitter:title`, `twitter:description`, dan `twitter:image`. Pertahankan `summary_large_image`.  
Pemeriksaan: pastikan URL gambar mengarah ke file nyata yang dapat dibuka langsung di browser.

**Bagian: Favicon — `pages/galeri.html`**  
File: `pages/galeri.html`  
Cari dengan Ctrl+F: `rel="icon"`

KODE SAAT INI:
```html
<link rel="icon" type="image/svg+xml" href="../favicon.svg">
```

KODE PENGGANTI:
```html
<link rel="icon" type="image/svg+xml" href="../favicon.svg">
```
Yang diganti: ganti file `favicon.svg` di root folder dengan logo ikon pelanggan (ukuran disarankan `64x64` persegi SVG). Jangan mengubah path relatif `../favicon.svg` kecuali nama file diganti.  
Pemeriksaan: muat ulang halaman dengan cache dibersihkan (`Ctrl+Shift+R`) dan pastikan ikon tab browser berubah.

**Bagian: Heading Utama (H1) — `pages/galeri.html`**  
File: `pages/galeri.html`  
Cari dengan Ctrl+F: `<h1`

KODE SAAT INI:
```html
<h1 class="page-hero__title" data-i18n="gal.title">Sudut ruang, cahaya lembut, dan detail material kami.</h1>
```

KODE PENGGANTI:
```html
<!-- Pertahankan atribut class dan data-i18n/data-i18n-html agar bilingual tetap bekerja -->
<h1 class="page-hero__title" data-i18n="gal.title">GANTI_DENGAN_JUDUL_UTAMA_HALAMAN</h1>
```
Yang diganti: teks di dalam tag `<h1>` dan kunci `data-i18n` terkait di `assets/js/translations.js` (versi ID dan EN). Pastikan tetap ada tepat satu `<h1>` per halaman.  
Pemeriksaan: buka halaman dalam mode ID dan EN, pastikan judul H1 berubah sesuai bahasa dan hierarki heading tetap H1 → H2 → H3.

**Bagian: Gambar & Alt Text (Contoh Utama) — `pages/galeri.html`**  
File: `pages/galeri.html`  
Cari dengan Ctrl+F: `assets/images/`

KODE SAAT INI:
```html
<img src="../assets/images/01-lobby-sanctuary.jpg" alt="Lobi &amp; Resepsionis Lengkung" loading="lazy">
```

KODE PENGGANTI:
```html
<img src="../assets/images/01-lobby-sanctuary.jpg" alt="GANTI_DENGAN_DESKRIPSI_FOTO_YANG_AKURAT" loading="lazy">
```
Yang diganti: hanya nilai atribut `alt="..."` (dan nama file pada `src` jika file foto diganti). Pertahankan `loading`, `width`, `height`, dan class.  
Pemeriksaan: pastikan seluruh gambar tampil sempurna tanpa broken icon dan alt text menggambarkan isi foto secara akurat.

**Bagian: Structured Data (JSON-LD) — `pages/galeri.html`**  
Status: **TIDAK DIGUNAKAN** pada halaman ini (schema `Hotel` hanya dipasang pada `index.html` sebagai halaman utama entitas properti agar tidak duplikat).

---

### Halaman: `pages/penawaran.html` (PENAWARAN)

**Bagian: Title Tag — `pages/penawaran.html`**  
File: `pages/penawaran.html`  
Cari dengan Ctrl+F: `<title>`

KODE SAAT INI:
```html
<title>Penawaran Khusus — Laras Boutique Stay</title>
```

KODE PENGGANTI:
```html
<title>GANTI_DENGAN_JUDUL_HALAMAN_UNIK — GANTI_DENGAN_NAMA_BRAND</title>
```
Yang diganti: teks di antara `<title>` dan `</title>`. Jaga agar unik untuk halaman ini dan tidak menumpuk kata kunci.  
Pemeriksaan: buka source halaman (`Ctrl+U`) atau tab browser, pastikan judul baru tampil satu kali dan sesuai isi halaman. *(Catatan: saat bahasa diganti di browser, `translations.js` juga memperbarui `document.title` secara dinamis — perbarui juga kunci `page.*.title` di `assets/js/translations.js`.)*

**Bagian: Meta Description — `pages/penawaran.html`**  
File: `pages/penawaran.html`  
Cari dengan Ctrl+F: `name="description"`

KODE SAAT INI:
```html
<meta name="description" content="Promo menginap musiman, early bird, extended stay, dan benefit eksklusif pemesanan langsung di Laras Boutique Stay.">
```

KODE PENGGANTI:
```html
<meta name="description" content="GANTI_DENGAN_DESKRIPSI_UNIK_HALAMAN_140_160_KARAKTER">
```
Yang diganti: hanya nilai `content="..."`. Jangan menghapus tag atau atribut `name="description"`.  
Pemeriksaan: cek `Ctrl+U`, pastikan meta description muncul satu kali dan sesuai topik halaman. Perbarui juga kunci `page.*.desc` di `assets/js/translations.js`.

**Bagian: Meta Robots — `pages/penawaran.html`**  
File: `pages/penawaran.html`  
Cari dengan Ctrl+F: `name="robots"`

KODE SAAT INI:
```html
<meta name="robots" content="index, follow">
```

KODE PENGGANTI:
```html
<meta name="robots" content="index, follow">
```
Yang diganti: gunakan `index, follow` agar halaman publik dapat diindeks mesin pencari. Gunakan `noindex, nofollow` hanya untuk halaman sementara/privat.  
Pemeriksaan: pastikan tidak ada nilai `noindex` yang tertinggal saat website sudah siap tayang.

**Bagian: Canonical URL & Hreflang — `pages/penawaran.html`**  
File: `pages/penawaran.html`  
Cari dengan Ctrl+F: `rel="canonical"`

KODE SAAT INI:
```html
<link rel="canonical" href="https://larasboutiquestay.example/pages/penawaran.html">
<link rel="alternate" hreflang="id" href="https://larasboutiquestay.example/pages/penawaran.html">
<link rel="alternate" hreflang="x-default" href="https://larasboutiquestay.example/pages/penawaran.html">
```

KODE PENGGANTI:
```html
<link rel="canonical" href="https://GANTI_DENGAN_DOMAIN_FINAL/pages/penawaran.html">
<link rel="alternate" hreflang="id" href="https://GANTI_DENGAN_DOMAIN_FINAL/pages/penawaran.html">
<link rel="alternate" hreflang="x-default" href="https://GANTI_DENGAN_DOMAIN_FINAL/pages/penawaran.html">
```
Yang diganti: ganti `larasboutiquestay.example` menjadi domain HTTPS final milik pelanggan. Jangan mengubah URL menjadi halaman lain. *(Catatan: switching ID/EN di website statis ini terjadi di sisi klien pada URL yang sama, sehingga hanya hreflang `id` dan `x-default` yang dipasang.)*  
Pemeriksaan: buka halaman lewat `Ctrl+U` dan pastikan canonical mengarah ke URL HTTPS final halaman itu sendiri.

**Bagian: Open Graph (Pratinjau Media Sosial) — `pages/penawaran.html`**  
File: `pages/penawaran.html`  
Cari dengan Ctrl+F: `property="og:type"`

KODE SAAT INI:
```html
<meta property="og:type" content="website">
<meta property="og:locale" content="id_ID">
<meta property="og:locale:alternate" content="en_US">
<meta property="og:title" content="Penawaran Khusus — Laras Boutique Stay">
<meta property="og:description" content="Promo menginap musiman, early bird, extended stay, dan benefit eksklusif pemesanan langsung di Laras Boutique Stay.">
<meta property="og:url" content="https://larasboutiquestay.example/pages/penawaran.html">
<meta property="og:image" content="https://larasboutiquestay.example/assets/images/07-courtyard-pool.jpg">
```

KODE PENGGANTI:
```html
<meta property="og:type" content="website">
<meta property="og:locale" content="id_ID">
<meta property="og:locale:alternate" content="en_US">
<meta property="og:title" content="GANTI_DENGAN_JUDUL_HALAMAN_UNIK">
<meta property="og:description" content="GANTI_DENGAN_DESKRIPSI_SINGKAT_HALAMAN">
<meta property="og:url" content="https://GANTI_DENGAN_DOMAIN_FINAL/pages/penawaran.html">
<meta property="og:image" content="https://GANTI_DENGAN_DOMAIN_FINAL/assets/images/GANTI_NAMA_GAMBAR_OG.jpg">
```
Yang diganti: nilai `content` pada `og:title`, `og:description`, `og:url`, dan `og:image`. Pastikan file gambar `og:image` dapat diakses publik lewat HTTPS.  
Pemeriksaan: uji URL publik dengan Open Graph debugger (misalnya Facebook Sharing Debugger) setelah website tayang.

**Bagian: Twitter/X Card — `pages/penawaran.html`**  
File: `pages/penawaran.html`  
Cari dengan Ctrl+F: `name="twitter:card"`

KODE SAAT INI:
```html
<meta name="twitter:card" content="summary_large_image">
<meta name="twitter:title" content="Penawaran Khusus — Laras Boutique Stay">
<meta name="twitter:description" content="Promo menginap musiman, early bird, extended stay, dan benefit eksklusif pemesanan langsung di Laras Boutique Stay.">
<meta name="twitter:image" content="https://larasboutiquestay.example/assets/images/07-courtyard-pool.jpg">
```

KODE PENGGANTI:
```html
<meta name="twitter:card" content="summary_large_image">
<meta name="twitter:title" content="GANTI_DENGAN_JUDUL_HALAMAN_UNIK">
<meta name="twitter:description" content="GANTI_DENGAN_DESKRIPSI_SINGKAT_HALAMAN">
<meta name="twitter:image" content="https://GANTI_DENGAN_DOMAIN_FINAL/assets/images/GANTI_NAMA_GAMBAR_OG.jpg">
```
Yang diganti: `twitter:title`, `twitter:description`, dan `twitter:image`. Pertahankan `summary_large_image`.  
Pemeriksaan: pastikan URL gambar mengarah ke file nyata yang dapat dibuka langsung di browser.

**Bagian: Favicon — `pages/penawaran.html`**  
File: `pages/penawaran.html`  
Cari dengan Ctrl+F: `rel="icon"`

KODE SAAT INI:
```html
<link rel="icon" type="image/svg+xml" href="../favicon.svg">
```

KODE PENGGANTI:
```html
<link rel="icon" type="image/svg+xml" href="../favicon.svg">
```
Yang diganti: ganti file `favicon.svg` di root folder dengan logo ikon pelanggan (ukuran disarankan `64x64` persegi SVG). Jangan mengubah path relatif `../favicon.svg` kecuali nama file diganti.  
Pemeriksaan: muat ulang halaman dengan cache dibersihkan (`Ctrl+Shift+R`) dan pastikan ikon tab browser berubah.

**Bagian: Heading Utama (H1) — `pages/penawaran.html`**  
File: `pages/penawaran.html`  
Cari dengan Ctrl+F: `<h1`

KODE SAAT INI:
```html
<h1 class="page-hero__title" data-i18n="off.title">Benefit pilihan untuk kunjungan yang lebih berkesan.</h1>
```

KODE PENGGANTI:
```html
<!-- Pertahankan atribut class dan data-i18n/data-i18n-html agar bilingual tetap bekerja -->
<h1 class="page-hero__title" data-i18n="off.title">GANTI_DENGAN_JUDUL_UTAMA_HALAMAN</h1>
```
Yang diganti: teks di dalam tag `<h1>` dan kunci `data-i18n` terkait di `assets/js/translations.js` (versi ID dan EN). Pastikan tetap ada tepat satu `<h1>` per halaman.  
Pemeriksaan: buka halaman dalam mode ID dan EN, pastikan judul H1 berubah sesuai bahasa dan hierarki heading tetap H1 → H2 → H3.

**Bagian: Gambar & Alt Text (Contoh Utama) — `pages/penawaran.html`**  
File: `pages/penawaran.html`  
Cari dengan Ctrl+F: `assets/images/`

KODE SAAT INI:
```html
<img src="../assets/images/07-courtyard-pool.jpg" alt="Promo menginap spesial di Laras Boutique Stay" width="1200" height="750">
```

KODE PENGGANTI:
```html
<img src="../assets/images/07-courtyard-pool.jpg" alt="GANTI_DENGAN_DESKRIPSI_FOTO_YANG_AKURAT" width="1200" height="750">
```
Yang diganti: hanya nilai atribut `alt="..."` (dan nama file pada `src` jika file foto diganti). Pertahankan `loading`, `width`, `height`, dan class.  
Pemeriksaan: pastikan seluruh gambar tampil sempurna tanpa broken icon dan alt text menggambarkan isi foto secara akurat.

**Bagian: Structured Data (JSON-LD) — `pages/penawaran.html`**  
Status: **TIDAK DIGUNAKAN** pada halaman ini (schema `Hotel` hanya dipasang pada `index.html` sebagai halaman utama entitas properti agar tidak duplikat).

---

## 8. Technical SEO (`sitemap.xml` & `robots.txt`)

- **File `sitemap.xml`** (Status: WAJIB DIGANTI): Cari `https://larasboutiquestay.example/` dengan Ctrl+F dan ganti seluruh 10 entri `<loc>` ke domain HTTPS final pelanggan. Perbarui `<lastmod>` sesuai tanggal perubahan.
- **File `robots.txt`** (Status: WAJIB DIGANTI): Ganti baris `Sitemap: https://larasboutiquestay.example/sitemap.xml` ke domain final. Pastikan `Allow: /` tetap aktif agar halaman publik dapat dirayapi.
- **Google Search Console & Google Business Profile**: **BUTUH PIHAK KETIGA** — verifikasi kepemilikan domain dan pengiriman `sitemap.xml` dilakukan oleh pemilik website setelah website online.

---

## 9. Keamanan, Privasi, Performa & Publikasi

- Website ini sepenuhnya statis (HTML, CSS, JS) tanpa kunci API, token rahasia, atau database di sisi frontend.
- Pastikan hosting mengaktifkan **SSL/HTTPS** serta pengalihan otomatis `http://` ke `https://`.
- Disarankan mengompres foto pengganti ke format WebP/JPG ringan (< 300 KB per foto) dengan mempertahankan `loading="lazy"`, `width`, dan `height`.
- Sesuai spesifikasi paket **Signature Web Proficient**, domain `.com` belum termasuk, hosting gratis 3 bulan mengikuti layanan pendukung, dan revisi minor maksimal 6x.
