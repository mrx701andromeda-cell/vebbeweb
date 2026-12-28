# Panduan Penggantian Konten, Aset & SEO — Jelajah Sora (D041)

Panduan ini disusun mengikuti struktur file aktual di folder `JELAJAH_SORA_WEBSITE/`. Gunakan `Ctrl+F` pada editor teks (seperti VS Code) untuk menemukan lokasi penggantian dengan cepat.

---

## 1. Branding & Identitas Operator

| Elemen | File & Lokasi | Penanda Pencarian (`Ctrl+F`) | Nilai Saat Ini (Demo) | Yang Diganti | Catatan Penting |
|---|---|---|---|---|---|
| Nama Brand (Header/Footer) | Semua 6 file `.html` | `class="brand-name"` | `Jelajah Sora` | Nama resmi operator travel | Ubah sama persis di ke-6 halaman. |
| Favicon SVG | `favicon.svg` | `<svg` | Emblem daun-kompas oxblood & emas | Logo ikon sederhana merek | Pertahankan nama file `favicon.svg` dan rasio `viewBox` persegi. |
| Palet Warna Utama | `assets/css/style.css` | `:root {` | Oxblood `#4a1920`, Parchment `#f6f1e7`, Gold `#b29054` | Kode warna hex merek klien | Jaga kontras teks terang vs gelap tetap terbaca jelas. |
| Tipografi | Semua 6 file `.html` & `assets/css/style.css` | `Manrope` | Google Fonts `Manrope` (300–700) | Nama font bila diganti | Jika mengganti font, sesuaikan `<link>` di semua 6 HTML dan `--font-sans` di CSS. |
| Hak Cipta & Catatan Legal | Semua 6 HTML & `assets/js/translations.js` | `footer.copyright` / `footer.legalNote` | `© 2026 Jelajah Sora.` / catatan demo | Nama badan usaha & tahun | Perbarui di HTML dan kedua objek `id` & `en` di `translations.js`. |

---

## 2. Konten Halaman, Tim & Testimoni

| Bagian | File & Lokasi | Penanda Pencarian (`Ctrl+F`) | Catatan Penggantian |
|---|---|---|---|
| Judul & Narasi Hero Beranda | `index.html`, `assets/js/translations.js` | `home.heroTitle` / `home.heroLead` | `home.heroTitle` memakai `data-i18n-html="true"` untuk menyorot kata dengan tag `<em>...</em>`. |
| Statistik Ringkas | `index.html`, `assets/js/translations.js` | `home.s1Val` s.d. `home.s4Lbl` | Angka `8`, `4`, `12+`, `100%` adalah contoh. |
| Testimoni Tamu | `index.html`, `assets/js/translations.js` | `home.testiQuote` / `home.testiName` | Ganti `Raras & Bagus Pratama (Nama Contoh)` dengan testimoni asli. |
| Kisah & Tim Pendamping | `pages/tentang-operator.html`, `assets/js/translations.js` | `tentang.leadName` / `m1Name` / `m2Name` | Ganti `Sora Kinanti`, `Bayu Mahendra`, dan `Larasati Dewi` dengan profil asli. |
| Komitmen Wisata | `pages/tentang-operator.html`, `assets/js/translations.js` | `tentang.c1` s.d. `tentang.c3` | Sesuaikan dengan kebijakan keberlanjutan operator. |
| Catatan Demo Global | Semua HTML & `assets/js/translations.js` | `common.demoNotice` | Hapus kalimat demo setelah seluruh data resmi aktif. |

---

## 3. Data Khusus Travel & Wisata (Destinasi, Paket, Itinerary)

| Elemen Travel | File & Lokasi | Penanda Pencarian (`Ctrl+F`) | Nilai Demo Saat Ini | Catatan |
|---|---|---|---|---|
| Daftar 6 Destinasi & Filter | `pages/destinasi-wisata.html`, `assets/js/translations.js` | `data-filter-item="dest"` / `destinasi.d1Title` | Sumba, Flores, Yogyakarta, Ubud, Jamuan Kebun, Dataran Tinggi | Nilai `data-category` harus salah satu/kombinasi dari `hill`, `sea`, `culture`. |
| Info Praktis Lokasi | `pages/detail-destinasi.html`, `assets/js/translations.js` | `detailDest.info1Lbl` s.d. `info4Val` | Durasi `4–6 hari`, akses `DPS → WGP/LBJ`, musim `Mei–Oktober`, tingkat kenyamanan | Pastikan selaras di HTML & `translations.js` (`id` dan `en`). |
| 4 Aktivitas & 4 Tips | `pages/detail-destinasi.html`, `assets/js/translations.js` | `detailDest.a1`–`a4`, `t1`–`t4` | Aktivitas savana/teluk/tenun & tips perlengkapan | Ubah langsung di teks HTML dan `translations.js`. |
| Harga & Durasi 3 Paket | `index.html`, `pages/paket-perjalanan.html`, `assets/js/translations.js` | `paket.k1Price` / `k2Price` / `k3Price` | `Rp6.800.000`, `Rp7.900.000`, `Rp4.950.000` | Sinkronkan juga `home.p1Meta`, `home.p2Meta`, `home.p3Meta` di Beranda. |
| Termasuk / Belum Termasuk | `pages/paket-perjalanan.html`, `assets/js/translations.js` | `paket.y1`–`y5`, `paket.n1`–`n4` | 5 poin termasuk, 4 poin belum termasuk | Sesuaikan per kebijakan operator. |
| Rundown Itinerari 4H3M | `pages/detail-paket-itinerary.html`, `assets/js/translations.js` | `itinerary.day1Tag` s.d. `day4Body` | 4 hari perjalanan *Jejak Savana Sumba* | Hari 01 memakai kelas `is-open` agar terbuka saat halaman dimuat. |
| Opsi Rute Formulir | `pages/detail-paket-itinerary.html`, `assets/js/translations.js` | `id="tf-package"` / `itinerary.opt1`–`opt4` | Sumba, Flores, Yogyakarta, Privat Kustom | Jangan hapus `id="tf-package"` agar validasi `main.js` tetap berjalan. |

---

## 4. Inventaris & Penggantian Foto (Tepat 8 File)

Simpan foto pengganti di `assets/images/` dengan **nama file yang sama** agar tidak perlu mengubah jalur `src` di seluruh HTML.

| No | Nama File | Dimensi & Ukuran Saat Ini | Digunakan Di | Keterangan Subjek & Rasio Ideal |
|---|---|---|---|---|
| 1 | `photo-01-sumba-hero.jpg` | `1376x768` (~173 KB) | `index.html`, `destinasi-wisata.html`, `detail-destinasi.html`, `paket-perjalanan.html` | Lanskap utama hero & OG image Beranda (16:9). |
| 2 | `photo-02-bali-villa.jpg` | `1200x896` (~283 KB) | `index.html`, `destinasi-wisata.html`, `detail-paket-itinerary.html` | Akomodasi vila butik & OG image Paket (4:3 / 3:4 arch). |
| 3 | `photo-03-flores-phinisi.jpg` | `1376x768` (~188 KB) | `index.html`, `destinasi-wisata.html`, `detail-destinasi.html`, `paket-perjalanan.html` | Kapal kayu pinisi / bahari & OG image Destinasi (16:9 / 4:3). |
| 4 | `photo-04-jogja-sanctuary.jpg` | `1200x896` (~346 KB) | `index.html`, `destinasi-wisata.html`, `paket-perjalanan.html` | Situs warisan budaya / candi pagi hari (4:3). |
| 5 | `photo-05-evening-table.jpg` | `1200x896` (~212 KB) | `index.html`, `destinasi-wisata.html`, `detail-paket-itinerary.html` | Jamuan makan malam intim & OG image Itinerari (4:3 / 3:4 arch). |
| 6 | `photo-06-journey-host.jpg` | `896x1200` (~176 KB) | `index.html`, `tentang-operator.html` | Potret pemandu / pendiri & OG image Tentang (vertikal 3:4, `object-position: 50% 18%`). |
| 7 | `photo-07-botanical.jpg` | `1200x900` (~198 KB) | `index.html`, `tentang-operator.html` | Detail botani & sudut arsitektur alami (4:3). |
| 8 | `photo-08-horizon.jpg` | `1200x900` (~137 KB) | `index.html`, `destinasi-wisata.html`, `detail-destinasi.html` | Garis horizon savana & OG image Detail Destinasi (4:3 / 16:10). |

Jika rasio dimensi foto baru berbeda, perbarui atribut `width` dan `height` pada tag `<img>` terkait serta sesuaikan `object-position` bila menampilkan wajah.

---

## 5. Kontak, WhatsApp, Google Maps & Media Sosial

| Item | File & Lokasi | Penanda Pencarian (`Ctrl+F`) | Nilai Demo Saat Ini | Cara Mengganti |
|---|---|---|---|---|
| Nomor WhatsApp | Semua 6 HTML & `assets/js/translations.js` | `6281300004100` | `https://wa.me/6281300004100?text=...` | Gunakan format kode negara tanpa `+`, spasi, atau tanda `-` (mis. `6281234567890`). |
| Alamat Studio, Jam, Telp, Email | Semua 6 HTML & `assets/js/translations.js` | `footer.address` / `footer.phone` / `footer.email` | Ubud, Gianyar, Bali · `(0361) 555-0141` · `sapa@jelajahsora-demo.id` | Ganti di semua file HTML dan di `translations.js` (`id` & `en`). |
| Embed Google Maps | `index.html`, `pages/detail-paket-itinerary.html` | `maps.google.com/maps?q=` | `https://maps.google.com/maps?q=Ubud%20Gianyar%20Bali&t=&z=14&ie=UTF8&iwloc=&output=embed` | Buka lokasi asli di Google Maps → *Bagikan* → *Sematkan peta* → salin URL `src`. |
| Tautan Buka Google Maps | `index.html`, `pages/detail-paket-itinerary.html` | `maps.google.com/?q=` | `https://maps.google.com/?q=Ubud+Gianyar+Bali` | Ganti dengan tautan pendek *Bagikan* Google Maps klien. |
| Instagram / TikTok / YouTube | Semua 6 HTML | `jelajahsora.demo` / `jelajahsorademo` | `instagram.com/jelajahsora.demo`, `tiktok.com/@jelajahsora.demo`, `youtube.com/@jelajahsorademo` | Ganti URL pada bagian `.social-row` di footer ke-6 halaman. |

---

## 6. Sistem Bahasa (ID / EN)

| Aspek | File | Penanda Pencarian (`Ctrl+F`) | Catatan |
|---|---|---|---|
| Kunci penyimpanan | `assets/js/main.js` | `LANG_KEY` | Saat ini `'sora_lang'`. Tidak perlu diubah. |
| Teks ID & EN | `assets/js/translations.js` | `id: {` dan `en: {` | Pastikan setiap kunci `data-i18n*` di HTML ada di kedua bahasa. |
| Sinkronisasi Meta saat ganti bahasa | `assets/js/translations.js` | `meta: {` | Lihat Bagian **7A.7** di bawah untuk panduan verbatim. |

---

## 7. Analytics, Domain & Keamanan

- **Analytics (Google Analytics / GTM):** Tidak terpasang di paket ini. Jika dibutuhkan, tempel script resmi tepat sebelum `</head>` pada seluruh 6 file HTML setelah memperoleh Measurement ID klien.
- **Formulir Konsultasi (`#trip-form`):** Saat ini hanya validasi browser. Jangan menghapus atribut `novalidate`, `id="trip-form"`, `id="trip-feedback"`, atau `id="tf-*"` tanpa memperbarui `assets/js/main.js`.
- **Domain Resmi:** Ganti `https://jelajahsora-demo.id/` di **6 file HTML**, **`sitemap.xml`**, dan **`robots.txt`**.

---

## 7A. Panduan Penggantian SEO Verbatim per File (WAJIB)

Gunakan contoh domain pengganti **`https://domainresmianda.com/`** di bawah ini, lalu sesuaikan dengan domain HTTPS resmi klien.

### 7A.1. `index.html` (Root folder: `JELAJAH_SORA_WEBSITE/index.html`)

- **Penanda pencarian (`Ctrl+F`):** `<title>Jelajah Sora`
- **Posisi pemasangan:** Di dalam `<head>`, menggantikan blok meta SEO dan JSON-LD `TravelAgency` (baris 6–50).

**KODE SAAT INI (asli dari `index.html`):**
```html
  <title>Jelajah Sora — Kurasi Perjalanan Alam &amp; Budaya Nusantara</title>
  <meta name="description" content="Jelajah Sora merancang perjalanan kelompok kecil dan privat ke Sumba, Flores, Bali, dan Yogyakarta dengan tempo tenang, pemandu lokal, serta akomodasi pilihan." />
  <meta name="robots" content="index, follow" />
  <link rel="canonical" href="https://jelajahsora-demo.id/" />

  <meta property="og:type" content="website" />
  <meta property="og:locale" content="id_ID" />
  <meta property="og:locale:alternate" content="en_US" />
  <meta property="og:title" content="Jelajah Sora — Kurasi Perjalanan Alam &amp; Budaya Nusantara" />
  <meta property="og:description" content="Jelajah Sora merancang perjalanan kelompok kecil dan privat ke Sumba, Flores, Bali, dan Yogyakarta dengan tempo tenang, pemandu lokal, serta akomodasi pilihan." />
  <meta property="og:url" content="https://jelajahsora-demo.id/" />
  <meta property="og:image" content="https://jelajahsora-demo.id/assets/images/photo-01-sumba-hero.jpg" />

  <meta name="twitter:card" content="summary_large_image" />
  <meta name="twitter:title" content="Jelajah Sora — Kurasi Perjalanan Alam &amp; Budaya Nusantara" />
  <meta name="twitter:description" content="Jelajah Sora merancang perjalanan kelompok kecil dan privat ke Sumba, Flores, Bali, dan Yogyakarta dengan tempo tenang, pemandu lokal, serta akomodasi pilihan." />
  <meta name="twitter:image" content="https://jelajahsora-demo.id/assets/images/photo-01-sumba-hero.jpg" />

  <link rel="icon" type="image/svg+xml" href="./favicon.svg" />
  <link rel="preconnect" href="https://fonts.googleapis.com" />
  <link rel="preconnect" href="https://fonts.gstatic.com" crossorigin />
  <link href="https://fonts.googleapis.com/css2?family=Manrope:wght@300;400;500;600;700&display=swap" rel="stylesheet" />
  <link rel="stylesheet" href="./assets/css/style.css" />

  <script type="application/ld+json">
  {
    "@context": "https://schema.org",
    "@type": "TravelAgency",
    "name": "Jelajah Sora",
    "url": "https://jelajahsora-demo.id/",
    "logo": "https://jelajahsora-demo.id/favicon.svg",
    "image": "https://jelajahsora-demo.id/assets/images/photo-01-sumba-hero.jpg",
    "description": "Kurator perjalanan privat dan kelompok kecil ke Sumba, Flores, Bali, dan Yogyakarta (data demonstrasi).",
    "address": {
      "@type": "PostalAddress",
      "streetAddress": "Jl. Goutama Selatan No. 19, Ubud",
      "addressLocality": "Gianyar",
      "addressRegion": "Bali",
      "postalCode": "80571",
      "addressCountry": "ID"
    },
    "telephone": "+62-361-555-0141",
    "email": "sapa@jelajahsora-demo.id"
  }
  </script>
```

**KODE PENGGANTI (lengkap — ganti nilai contoh sesuai data klien):**
```html
  <title>Nama Travel Anda — Kurasi Perjalanan Alam &amp; Budaya Nusantara</title>
  <meta name="description" content="Deskripsi singkat 140–160 karakter tentang layanan perjalanan privat dan kelompok kecil Anda." />
  <meta name="robots" content="index, follow" />
  <link rel="canonical" href="https://domainresmianda.com/" />

  <meta property="og:type" content="website" />
  <meta property="og:locale" content="id_ID" />
  <meta property="og:locale:alternate" content="en_US" />
  <meta property="og:title" content="Nama Travel Anda — Kurasi Perjalanan Alam &amp; Budaya Nusantara" />
  <meta property="og:description" content="Deskripsi singkat 140–160 karakter tentang layanan perjalanan privat dan kelompok kecil Anda." />
  <meta property="og:url" content="https://domainresmianda.com/" />
  <meta property="og:image" content="https://domainresmianda.com/assets/images/photo-01-sumba-hero.jpg" />

  <meta name="twitter:card" content="summary_large_image" />
  <meta name="twitter:title" content="Nama Travel Anda — Kurasi Perjalanan Alam &amp; Budaya Nusantara" />
  <meta name="twitter:description" content="Deskripsi singkat 140–160 karakter tentang layanan perjalanan privat dan kelompok kecil Anda." />
  <meta name="twitter:image" content="https://domainresmianda.com/assets/images/photo-01-sumba-hero.jpg" />

  <link rel="icon" type="image/svg+xml" href="./favicon.svg" />
  <link rel="preconnect" href="https://fonts.googleapis.com" />
  <link rel="preconnect" href="https://fonts.gstatic.com" crossorigin />
  <link href="https://fonts.googleapis.com/css2?family=Manrope:wght@300;400;500;600;700&display=swap" rel="stylesheet" />
  <link rel="stylesheet" href="./assets/css/style.css" />

  <script type="application/ld+json">
  {
    "@context": "https://schema.org",
    "@type": "TravelAgency",
    "name": "Nama Travel Anda",
    "url": "https://domainresmianda.com/",
    "logo": "https://domainresmianda.com/favicon.svg",
    "image": "https://domainresmianda.com/assets/images/photo-01-sumba-hero.jpg",
    "description": "Deskripsi resmi operator travel Anda tanpa keterangan data demonstrasi.",
    "address": {
      "@type": "PostalAddress",
      "streetAddress": "Alamat Jalan Kantor Anda",
      "addressLocality": "Kota/Kabupaten",
      "addressRegion": "Provinsi",
      "postalCode": "Kode Pos",
      "addressCountry": "ID"
    },
    "telephone": "+62-XXX-XXXX-XXXX",
    "email": "kontak@domainresmianda.com"
  }
  </script>
```

- **Boleh diubah:** Teks di dalam `<title>`, `content="..."`, URL `href`/`og:url`/`og:image`/`twitter:image`, serta nilai properti JSON-LD (`name`, `url`, `logo`, `image`, `description`, `address`, `telephone`, `email`).
- **Tidak boleh diubah:** Nama atribut HTML (`property`, `name`, `rel`), jalur relatif `./favicon.svg` & `./assets/css/style.css`, kunci JSON-LD (`@context`, `@type`, `PostalAddress`), serta tanda kutip/koma JSON yang valid.
- **Pemeriksaan setelah penggantian:** Validasi JSON-LD di Rich Results Test, pastikan tidak ada sisa kata `jelajahsora-demo.id`, lalu periksa pratinjau `og:image` melalui HTTPS.

---

### 7A.2. `pages/tentang-operator.html` (`JELAJAH_SORA_WEBSITE/pages/tentang-operator.html`)

- **Penanda pencarian (`Ctrl+F`):** `<title>Tentang Operator`
- **Posisi pemasangan:** Di dalam `<head>` (baris 6–22).

**KODE SAAT INI:**
```html
  <title>Tentang Operator — Jelajah Sora</title>
  <meta name="description" content="Kenali filosofi perjalanan, tim pemandu lokal, spesialisasi destinasi Indonesia Timur hingga Jawa, dan komitmen wisata bertanggung jawab Jelajah Sora." />
  <meta name="robots" content="index, follow" />
  <link rel="canonical" href="https://jelajahsora-demo.id/pages/tentang-operator.html" />

  <meta property="og:type" content="website" />
  <meta property="og:locale" content="id_ID" />
  <meta property="og:locale:alternate" content="en_US" />
  <meta property="og:title" content="Tentang Operator — Jelajah Sora" />
  <meta property="og:description" content="Kenali filosofi perjalanan, tim pemandu lokal, spesialisasi destinasi Indonesia Timur hingga Jawa, dan komitmen wisata bertanggung jawab Jelajah Sora." />
  <meta property="og:url" content="https://jelajahsora-demo.id/pages/tentang-operator.html" />
  <meta property="og:image" content="https://jelajahsora-demo.id/assets/images/photo-06-journey-host.jpg" />

  <meta name="twitter:card" content="summary_large_image" />
  <meta name="twitter:title" content="Tentang Operator — Jelajah Sora" />
  <meta name="twitter:description" content="Kenali filosofi perjalanan, tim pemandu lokal, spesialisasi destinasi Indonesia Timur hingga Jawa, dan komitmen wisata bertanggung jawab Jelajah Sora." />
  <meta name="twitter:image" content="https://jelajahsora-demo.id/assets/images/photo-06-journey-host.jpg" />
```

**KODE PENGGANTI:**
```html
  <title>Tentang Operator — Nama Travel Anda</title>
  <meta name="description" content="Kenali filosofi perjalanan, tim pendamping lokal, spesialisasi destinasi, dan komitmen wisata bertanggung jawab Nama Travel Anda." />
  <meta name="robots" content="index, follow" />
  <link rel="canonical" href="https://domainresmianda.com/pages/tentang-operator.html" />

  <meta property="og:type" content="website" />
  <meta property="og:locale" content="id_ID" />
  <meta property="og:locale:alternate" content="en_US" />
  <meta property="og:title" content="Tentang Operator — Nama Travel Anda" />
  <meta property="og:description" content="Kenali filosofi perjalanan, tim pendamping lokal, spesialisasi destinasi, dan komitmen wisata bertanggung jawab Nama Travel Anda." />
  <meta property="og:url" content="https://domainresmianda.com/pages/tentang-operator.html" />
  <meta property="og:image" content="https://domainresmianda.com/assets/images/photo-06-journey-host.jpg" />

  <meta name="twitter:card" content="summary_large_image" />
  <meta name="twitter:title" content="Tentang Operator — Nama Travel Anda" />
  <meta name="twitter:description" content="Kenali filosofi perjalanan, tim pendamping lokal, spesialisasi destinasi, dan komitmen wisata bertanggung jawab Nama Travel Anda." />
  <meta name="twitter:image" content="https://domainresmianda.com/assets/images/photo-06-journey-host.jpg" />
```

- **Boleh diubah:** Teks judul, deskripsi, domain `https://domainresmianda.com/`, dan nama file `og:image` jika diganti.
- **Tidak boleh diubah:** Jalur relatif `/pages/tentang-operator.html` pada `canonical`/`og:url` (kecuali file dipindah), serta tag `rel="icon"` dan CSS `../assets/css/style.css` di bawah blok ini.
- **Pemeriksaan:** Buka *View Page Source* di browser dan pastikan `<link rel="canonical">` mengarah ke `https://domainresmianda.com/pages/tentang-operator.html`.

---

### 7A.3. `pages/destinasi-wisata.html` (`JELAJAH_SORA_WEBSITE/pages/destinasi-wisata.html`)

- **Penanda pencarian (`Ctrl+F`):** `<title>Destinasi Wisata`
- **Posisi pemasangan:** Di dalam `<head>` (baris 6–22).

**KODE SAAT INI:**
```html
  <title>Destinasi Wisata — Jelajah Sora</title>
  <meta name="description" content="Jelajahi daftar destinasi kurasi Jelajah Sora berdasarkan kategori alam perbukitan, pesisir pulau, dan budaya warisan beserta rekomendasi musim terbaik." />
  <meta name="robots" content="index, follow" />
  <link rel="canonical" href="https://jelajahsora-demo.id/pages/destinasi-wisata.html" />

  <meta property="og:type" content="website" />
  <meta property="og:locale" content="id_ID" />
  <meta property="og:locale:alternate" content="en_US" />
  <meta property="og:title" content="Destinasi Wisata — Jelajah Sora" />
  <meta property="og:description" content="Jelajahi daftar destinasi kurasi Jelajah Sora berdasarkan kategori alam perbukitan, pesisir pulau, dan budaya warisan beserta rekomendasi musim terbaik." />
  <meta property="og:url" content="https://jelajahsora-demo.id/pages/destinasi-wisata.html" />
  <meta property="og:image" content="https://jelajahsora-demo.id/assets/images/photo-03-flores-phinisi.jpg" />

  <meta name="twitter:card" content="summary_large_image" />
  <meta name="twitter:title" content="Destinasi Wisata — Jelajah Sora" />
  <meta name="twitter:description" content="Jelajahi daftar destinasi kurasi Jelajah Sora berdasarkan kategori alam perbukitan, pesisir pulau, dan budaya warisan beserta rekomendasi musim terbaik." />
  <meta name="twitter:image" content="https://jelajahsora-demo.id/assets/images/photo-03-flores-phinisi.jpg" />
```

**KODE PENGGANTI:**
```html
  <title>Destinasi Wisata — Nama Travel Anda</title>
  <meta name="description" content="Jelajahi daftar destinasi kurasi Nama Travel Anda berdasarkan kategori alam perbukitan, pesisir pulau, dan budaya beserta musim terbaik." />
  <meta name="robots" content="index, follow" />
  <link rel="canonical" href="https://domainresmianda.com/pages/destinasi-wisata.html" />

  <meta property="og:type" content="website" />
  <meta property="og:locale" content="id_ID" />
  <meta property="og:locale:alternate" content="en_US" />
  <meta property="og:title" content="Destinasi Wisata — Nama Travel Anda" />
  <meta property="og:description" content="Jelajahi daftar destinasi kurasi Nama Travel Anda berdasarkan kategori alam perbukitan, pesisir pulau, dan budaya beserta musim terbaik." />
  <meta property="og:url" content="https://domainresmianda.com/pages/destinasi-wisata.html" />
  <meta property="og:image" content="https://domainresmianda.com/assets/images/photo-03-flores-phinisi.jpg" />

  <meta name="twitter:card" content="summary_large_image" />
  <meta name="twitter:title" content="Destinasi Wisata — Nama Travel Anda" />
  <meta name="twitter:description" content="Jelajahi daftar destinasi kurasi Nama Travel Anda berdasarkan kategori alam perbukitan, pesisir pulau, dan budaya beserta musim terbaik." />
  <meta name="twitter:image" content="https://domainresmianda.com/assets/images/photo-03-flores-phinisi.jpg" />
```

- **Boleh diubah:** Teks judul, deskripsi, domain, dan file gambar OG/Twitter.
- **Tidak boleh diubah:** Atribut meta, struktur path `/pages/destinasi-wisata.html`, serta `data-page="destinasi"` pada `<body>`.
- **Pemeriksaan:** Pastikan URL `og:image` dapat dibuka langsung dan `title` tampil benar di tab browser.

---

### 7A.4. `pages/detail-destinasi.html` (`JELAJAH_SORA_WEBSITE/pages/detail-destinasi.html`)

- **Penanda pencarian (`Ctrl+F`):** `<title>Detail Destinasi:`
- **Posisi pemasangan:** Di dalam `<head>` (baris 6–22).

**KODE SAAT INI:**
```html
  <title>Detail Destinasi: Perbukitan Sumba &amp; Teluk Flores — Jelajah Sora</title>
  <meta name="description" content="Panduan lengkap highlight lokasi, aktivitas pilihan, durasi kunjungan ideal, akses transportasi, serta tips perjalanan ke Sumba dan Flores." />
  <meta name="robots" content="index, follow" />
  <link rel="canonical" href="https://jelajahsora-demo.id/pages/detail-destinasi.html" />

  <meta property="og:type" content="website" />
  <meta property="og:locale" content="id_ID" />
  <meta property="og:locale:alternate" content="en_US" />
  <meta property="og:title" content="Detail Destinasi: Perbukitan Sumba &amp; Teluk Flores — Jelajah Sora" />
  <meta property="og:description" content="Panduan lengkap highlight lokasi, aktivitas pilihan, durasi kunjungan ideal, akses transportasi, serta tips perjalanan ke Sumba dan Flores." />
  <meta property="og:url" content="https://jelajahsora-demo.id/pages/detail-destinasi.html" />
  <meta property="og:image" content="https://jelajahsora-demo.id/assets/images/photo-08-horizon.jpg" />

  <meta name="twitter:card" content="summary_large_image" />
  <meta name="twitter:title" content="Detail Destinasi: Perbukitan Sumba &amp; Teluk Flores — Jelajah Sora" />
  <meta name="twitter:description" content="Panduan lengkap highlight lokasi, aktivitas pilihan, durasi kunjungan ideal, akses transportasi, serta tips perjalanan ke Sumba dan Flores." />
  <meta name="twitter:image" content="https://jelajahsora-demo.id/assets/images/photo-08-horizon.jpg" />
```

**KODE PENGGANTI:**
```html
  <title>Detail Destinasi: Nama Lokasi Utama — Nama Travel Anda</title>
  <meta name="description" content="Panduan highlight lokasi, aktivitas pilihan, durasi ideal, akses transportasi, serta tips perjalanan bersama Nama Travel Anda." />
  <meta name="robots" content="index, follow" />
  <link rel="canonical" href="https://domainresmianda.com/pages/detail-destinasi.html" />

  <meta property="og:type" content="website" />
  <meta property="og:locale" content="id_ID" />
  <meta property="og:locale:alternate" content="en_US" />
  <meta property="og:title" content="Detail Destinasi: Nama Lokasi Utama — Nama Travel Anda" />
  <meta property="og:description" content="Panduan highlight lokasi, aktivitas pilihan, durasi ideal, akses transportasi, serta tips perjalanan bersama Nama Travel Anda." />
  <meta property="og:url" content="https://domainresmianda.com/pages/detail-destinasi.html" />
  <meta property="og:image" content="https://domainresmianda.com/assets/images/photo-08-horizon.jpg" />

  <meta name="twitter:card" content="summary_large_image" />
  <meta name="twitter:title" content="Detail Destinasi: Nama Lokasi Utama — Nama Travel Anda" />
  <meta name="twitter:description" content="Panduan highlight lokasi, aktivitas pilihan, durasi ideal, akses transportasi, serta tips perjalanan bersama Nama Travel Anda." />
  <meta name="twitter:image" content="https://domainresmianda.com/assets/images/photo-08-horizon.jpg" />
```

- **Boleh diubah:** Nama lokasi, judul, deskripsi, domain, dan file gambar OG/Twitter.
- **Tidak boleh diubah:** Format entitas `&amp;` jika memakai tanda `&`, nama atribut meta, dan `data-page="detailDest"` pada `<body>`.
- **Pemeriksaan:** Pastikan URL `canonical` dan `og:url` sama persis dan tidak memunculkan error 404.

---

### 7A.5. `pages/paket-perjalanan.html` (`JELAJAH_SORA_WEBSITE/pages/paket-perjalanan.html`)

- **Penanda pencarian (`Ctrl+F`):** `<title>Paket Perjalanan`
- **Posisi pemasangan:** Di dalam `<head>` (baris 6–22).

**KODE SAAT INI:**
```html
  <title>Paket Perjalanan — Jelajah Sora</title>
  <meta name="description" content="Bandingkan paket perjalanan privat dan kelompok kecil Jelajah Sora lengkap dengan durasi, harga indikatif demo, fasilitas termasuk/tidak termasuk, dan ketentuan." />
  <meta name="robots" content="index, follow" />
  <link rel="canonical" href="https://jelajahsora-demo.id/pages/paket-perjalanan.html" />

  <meta property="og:type" content="website" />
  <meta property="og:locale" content="id_ID" />
  <meta property="og:locale:alternate" content="en_US" />
  <meta property="og:title" content="Paket Perjalanan — Jelajah Sora" />
  <meta property="og:description" content="Bandingkan paket perjalanan privat dan kelompok kecil Jelajah Sora lengkap dengan durasi, harga indikatif demo, fasilitas termasuk/tidak termasuk, dan ketentuan." />
  <meta property="og:url" content="https://jelajahsora-demo.id/pages/paket-perjalanan.html" />
  <meta property="og:image" content="https://jelajahsora-demo.id/assets/images/photo-02-bali-villa.jpg" />

  <meta name="twitter:card" content="summary_large_image" />
  <meta name="twitter:title" content="Paket Perjalanan — Jelajah Sora" />
  <meta name="twitter:description" content="Bandingkan paket perjalanan privat dan kelompok kecil Jelajah Sora lengkap dengan durasi, harga indikatif demo, fasilitas termasuk/tidak termasuk, dan ketentuan." />
  <meta name="twitter:image" content="https://jelajahsora-demo.id/assets/images/photo-02-bali-villa.jpg" />
```

**KODE PENGGANTI:**
```html
  <title>Paket Perjalanan — Nama Travel Anda</title>
  <meta name="description" content="Bandingkan paket perjalanan privat dan kelompok kecil Nama Travel Anda lengkap dengan durasi, tarif terbaru, fasilitas termasuk/tidak termasuk, dan ketentuan." />
  <meta name="robots" content="index, follow" />
  <link rel="canonical" href="https://domainresmianda.com/pages/paket-perjalanan.html" />

  <meta property="og:type" content="website" />
  <meta property="og:locale" content="id_ID" />
  <meta property="og:locale:alternate" content="en_US" />
  <meta property="og:title" content="Paket Perjalanan — Nama Travel Anda" />
  <meta property="og:description" content="Bandingkan paket perjalanan privat dan kelompok kecil Nama Travel Anda lengkap dengan durasi, tarif terbaru, fasilitas termasuk/tidak termasuk, dan ketentuan." />
  <meta property="og:url" content="https://domainresmianda.com/pages/paket-perjalanan.html" />
  <meta property="og:image" content="https://domainresmianda.com/assets/images/photo-02-bali-villa.jpg" />

  <meta name="twitter:card" content="summary_large_image" />
  <meta name="twitter:title" content="Paket Perjalanan — Nama Travel Anda" />
  <meta name="twitter:description" content="Bandingkan paket perjalanan privat dan kelompok kecil Nama Travel Anda lengkap dengan durasi, tarif terbaru, fasilitas termasuk/tidak termasuk, dan ketentuan." />
  <meta name="twitter:image" content="https://domainresmianda.com/assets/images/photo-02-bali-villa.jpg" />
```

- **Boleh diubah:** Teks judul, deskripsi (hapus kata `demo`), domain, dan gambar OG/Twitter.
- **Tidak boleh diubah:** Atribut meta, path `/pages/paket-perjalanan.html`, dan `data-page="paket"` pada `<body>`.
- **Pemeriksaan:** Pastikan tidak ada kata `demo` atau `jelajahsora-demo.id` yang tersisa di `<head>`.

---

### 7A.6. `pages/detail-paket-itinerary.html` (`JELAJAH_SORA_WEBSITE/pages/detail-paket-itinerary.html`)

- **Penanda pencarian (`Ctrl+F`):** `<title>Detail Paket`
- **Posisi pemasangan:** Di dalam `<head>` (baris 6–22).

**KODE SAAT INI:**
```html
  <title>Detail Paket &amp; Itinerary — Jelajah Sora</title>
  <meta name="description" content="Simak jadwal perjalanan harian 4 hari 3 malam, titik kunjungan, pilihan akomodasi butik, serta formulir konsultasi perjalanan Jelajah Sora." />
  <meta name="robots" content="index, follow" />
  <link rel="canonical" href="https://jelajahsora-demo.id/pages/detail-paket-itinerary.html" />

  <meta property="og:type" content="website" />
  <meta property="og:locale" content="id_ID" />
  <meta property="og:locale:alternate" content="en_US" />
  <meta property="og:title" content="Detail Paket &amp; Itinerary — Jelajah Sora" />
  <meta property="og:description" content="Simak jadwal perjalanan harian 4 hari 3 malam, titik kunjungan, pilihan akomodasi butik, serta formulir konsultasi perjalanan Jelajah Sora." />
  <meta property="og:url" content="https://jelajahsora-demo.id/pages/detail-paket-itinerary.html" />
  <meta property="og:image" content="https://jelajahsora-demo.id/assets/images/photo-05-evening-table.jpg" />

  <meta name="twitter:card" content="summary_large_image" />
  <meta name="twitter:title" content="Detail Paket &amp; Itinerary — Jelajah Sora" />
  <meta name="twitter:description" content="Simak jadwal perjalanan harian 4 hari 3 malam, titik kunjungan, pilihan akomodasi butik, serta formulir konsultasi perjalanan Jelajah Sora." />
  <meta name="twitter:image" content="https://jelajahsora-demo.id/assets/images/photo-05-evening-table.jpg" />
```

**KODE PENGGANTI:**
```html
  <title>Detail Paket &amp; Itinerary — Nama Travel Anda</title>
  <meta name="description" content="Simak jadwal perjalanan harian 4 hari 3 malam, titik kunjungan, pilihan akomodasi butik, serta konsultasi rute bersama Nama Travel Anda." />
  <meta name="robots" content="index, follow" />
  <link rel="canonical" href="https://domainresmianda.com/pages/detail-paket-itinerary.html" />

  <meta property="og:type" content="website" />
  <meta property="og:locale" content="id_ID" />
  <meta property="og:locale:alternate" content="en_US" />
  <meta property="og:title" content="Detail Paket &amp; Itinerary — Nama Travel Anda" />
  <meta property="og:description" content="Simak jadwal perjalanan harian 4 hari 3 malam, titik kunjungan, pilihan akomodasi butik, serta konsultasi rute bersama Nama Travel Anda." />
  <meta property="og:url" content="https://domainresmianda.com/pages/detail-paket-itinerary.html" />
  <meta property="og:image" content="https://domainresmianda.com/assets/images/photo-05-evening-table.jpg" />

  <meta name="twitter:card" content="summary_large_image" />
  <meta name="twitter:title" content="Detail Paket &amp; Itinerary — Nama Travel Anda" />
  <meta name="twitter:description" content="Simak jadwal perjalanan harian 4 hari 3 malam, titik kunjungan, pilihan akomodasi butik, serta konsultasi rute bersama Nama Travel Anda." />
  <meta name="twitter:image" content="https://domainresmianda.com/assets/images/photo-05-evening-table.jpg" />
```

- **Boleh diubah:** Teks judul, deskripsi, durasi bila berbeda, domain, dan file gambar OG/Twitter.
- **Tidak boleh diubah:** Atribut meta, path `/pages/detail-paket-itinerary.html`, dan `data-page="itinerary"` pada `<body>`.
- **Pemeriksaan:** Uji accordion dan formulir konsultasi tetap berfungsi setelah mengedit `<head>`.

---

### 7A.7. Sinkronisasi Meta Bilingual di `assets/js/translations.js`

Karena `main.js` menimpa `<title>`, `meta[name="description"]`, `og:title`, dan `og:description` saat halaman dimuat dan saat tombol **ID / EN** diklik, perbarui juga objek `meta` di dalam `window.SORA_TRANSLATIONS.id` dan `window.SORA_TRANSLATIONS.en`.

- **Penanda pencarian (`Ctrl+F`):** `meta: {` (ada 2 kemunculan: baris 8 untuk `id` dan baris 315 untuk `en`).
- **Kunci yang tidak boleh diubah:** `home`, `tentang`, `destinasi`, `detailDest`, `paket`, `itinerary`, `title`, `description`.
- **Bagian yang boleh diubah:** Seluruh teks string di dalam tanda kutip `"..."` pada `title` dan `description`.
- **Pemeriksaan:** Muat ulang setiap halaman, tekan tombol **ID** dan **EN**, lalu pastikan judul tab browser ikut berganti tanpa error di Console.

---

### 7A.8. `sitemap.xml` dan `robots.txt` (Root folder)

- **Penanda pencarian (`Ctrl+F`):** `https://jelajahsora-demo.id/`
- Ganti seluruh `https://jelajahsora-demo.id/` di `sitemap.xml` dan `robots.txt` dengan `https://domainresmianda.com/` serta perbarui `<lastmod>` ke tanggal publikasi aktual (format `YYYY-MM-DD`).

---

### 7A.9. Daftar Fitur SEO/Tracking yang TIDAK DIGUNAKAN

Item berikut sengaja tidak dipasang di paket statis ini:
- Google Analytics (`gtag.js`) / Google Tag Manager
- Meta Pixel / TikTok Pixel
- Tag `google-site-verification`
- `hreflang` lintas domain terpisah (karena ID & EN berada di URL statis yang sama via `localStorage`)
- Plugin / middleware SEO server-side (karena paket ini HTML statis murni)
